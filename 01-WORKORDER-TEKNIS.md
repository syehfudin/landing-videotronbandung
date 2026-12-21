# 01 — WORK ORDER TEKNIS (Task A, C, D)

Executor: `infrabot`. Baca `00-HANDOFF.md` §5–§7 dulu.
Legenda status: `TODO` / `WIP` / `DONE` / `BLOCKED`.

---

## Grup A — Fondasi (blocking, kerjakan lebih dulu)

### A1 — Discovery & peta repo
**Tujuan:** pastikan cara deploy sebelum mengubah apa pun.
**Langkah:**
1. Temukan sumber situs: repo git, Cloudflare Pages, Worker, atau origin server. Catat path `index.html`, `assets/`.
2. Catat cara deploy (push ke branch / upload / `wrangler pages deploy`), dan apakah ada build step.
3. Cek akses: akun Cloudflare (DNS + Rules), Google Search Console, GA4, GTM.
**Output:** `discovery.md` berisi: stack, perintah deploy, daftar file, pemilik akses, risiko.
**Acceptance:** `discovery.md` ada dan menyebut 5 hal di atas. Jika akses tidak ada → `BLOCKED` + nama akses yang kurang.

### A2 — `www` resolve + redirect kanonik
**Masalah:** `www.videotronbandung.com` → NXDOMAIN.
**Langkah:**
1. Cloudflare DNS: tambah `CNAME www → videotronbandung.com` (proxied ON), atau `A` ke IP origin.
2. Cloudflare Rules → Redirect Rules: `www.*` → `https://videotronbandung.com/<path>` status **301**, preserve query string.
3. Aktifkan **Always Use HTTPS** (SSL/TLS → Edge Certificates).
**Acceptance:**
- `https://www.videotronbandung.com/` → 301 ke apex, path utuh.
- `http://videotronbandung.com/` → 301 ke `https://`.
- Hanya satu hop.
**Verify:**
```powershell
$ProgressPreference='SilentlyContinue'
foreach ($u in @("https://www.videotronbandung.com/","http://videotronbandung.com/")) {
  try { Invoke-WebRequest $u -MaximumRedirection 0 -UseBasicParsing -ErrorAction Stop | Out-Null }
  catch { $r=$_.Exception.Response; "$u -> $([int]$r.StatusCode) -> $($r.Headers.Location)" }
}
```

### A3 — `robots.txt` + `sitemap.xml` multi-URL
**Langkah:**
1. `robots.txt`: `User-agent: * / Allow: /` + `Sitemap: https://videotronbandung.com/sitemap.xml`.
2. `sitemap.xml` dibuat dari daftar URL final (bukan manual satu per satu): hanya URL 200 + canonical, `lastmod` = tanggal konten benar-benar berubah.
3. Submit di GSC (Sitemaps) dan Bing Webmaster.
**Acceptance:** semua `<loc>` merespons 200; tidak ada URL `noindex`; `<lastmod>` tidak di masa depan.
**Verify:** jumlah `<loc>` = jumlah baris `urls.txt`; tiap URL status 200.

### A4 — GA4 + GTM + kontrak event
**Langkah:**
1. Snippet GTM di `<head>` semua template + `<noscript>` setelah `<body>`. Placeholder `GTM-XXXXXXX` sampai IN-5 tersedia.
2. Tag GA4 Configuration (page_view) + 4 event tag dari trigger Custom Event.
3. Tambahkan atribut pada CTA (tanpa mengubah tampilan):
```html
<a href="https://wa.me/6281910216679?text=Halo%2C%20saya%20butuh%20service%20videotron"
   class="btn btn--primary" data-cta="wa" data-service="service" data-location="hero">Konsultasi Gratis</a>
```
4. Satu file `assets/tracking.js` (defer) berisi:
```js
// Pemetaan data-cta -> event GA4. Kontrak enum: lihat 02-SPESIFIKASI-HALAMAN.md.
var CTA_EVENT = {
  wa: 'wa_click',
  call: 'call_click',
  wa_sparepart: 'wa_sparepart',   // wajib membawa parameter sku
  form: 'form_submit'
};

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-cta]');
  if (!el) return;
  var type = el.getAttribute('data-cta');
  var payload = {
    event: CTA_EVENT[type] || 'cta_click',
    cta_service: el.getAttribute('data-service') || 'unknown',
    cta_location: el.getAttribute('data-location') || 'unknown',
    page_path: location.pathname
  };
  var sku = el.getAttribute('data-sku');
  if (sku) payload.sku = sku;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
});

// Form: <form data-form-name="kontak-penawaran"> -> form_submit + form_name
document.addEventListener('submit', function (e) {
  var form = e.target.closest('form[data-form-name]');
  if (!form) return;
  var el = form.querySelector('[data-service]');
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'form_submit',
    form_name: form.getAttribute('data-form-name'),
    cta_service: (el && el.getAttribute('data-service')) || 'unknown',
    page_path: location.pathname
  });
});
```
   Catatan revisi: cabang `wa_sparepart` wajib eksplisit — tanpa itu event `wa_sparepart` tidak pernah terkirim dan parameter `sku` hilang (temuan review `affiliate-marketing` 2026-12-21).
5. Event wajib: `wa_click` (param `cta_service`, `cta_location`), `call_click`, `form_submit` (param `form_name`), `wa_sparepart` (param `sku`).
**Acceptance:** GA4 DebugView menampilkan keempat event dengan parameter terisi; tidak ada PII terkirim.
**Catatan:** jika belum ada CMP, pakai Consent Mode v2 default (`analytics_storage: denied` sampai user setuju) — jangan kirim data sebelum consent.

### A5 — Header keamanan & kompresi
**Langkah (Cloudflare Pages):** buat `_headers`:
```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
/assets/*
  Cache-Control: public, max-age=604800, immutable
/*.html
  Cache-Control: public, max-age=0, must-revalidate
```
Jika bukan Pages: set ekuivalen via Cloudflare Transform Rules / konfigurasi origin, dan pastikan Brotli aktif.
**Acceptance:** HSTS ada; HTML merespons dengan `Content-Encoding: br` atau `gzip`; `Cache-Control` aset 7 hari.
**Verify:** `Invoke-WebRequest url -Method Head -UseBasicParsing | % Headers`.

### A6 — Halaman 404 + normalisasi URL
**Langkah:**
1. `404.html` berisi: pesan singkat, 3 link utama (`/`, `/service-videotron-bandung`, `/sparepart/`), tombol WA.
2. Konvensi URL: huruf kecil, hyphen, **tanpa** trailing slash; canonical tanpa slash; semua internal link mengikuti konvensi.
3. Pastikan `/path/` → 301 ke `/path` (atau sebaliknya, pilih satu dan konsisten).
**Acceptance:** URL acak mengembalikan **status 404** (bukan 200) dan menampilkan halaman 404; tidak ada internal link 3xx.

### A7 — Higiene `<head>` + OG image
**Langkah:**
1. Hapus `<meta name="keywords">`.
2. Ganti `og:image` dengan foto proyek 1200×630 (WebP/JPEG ≤200 KB), tambah `og:image:width/height/type`, dan `twitter:image`. Logo hanya untuk header/footer.
3. Tambah favicon PNG 32/180 (apple-touch-icon) di samping SVG inline.
4. Pertahankan: canonical, `robots`, `lang="id"`, geo meta, OG locale, `theme-color`.
**Acceptance:** preview share (Facebook Sharing Debugger / WA) menampilkan foto, bukan logo; tidak ada `meta keywords`.

### A8 — Verifikasi Search Console & Bing
**Langkah:** properti Domain di GSC via TXT DNS (bukan hanya prefix URL), verifikasi Bing (import dari GSC), submit sitemap, aktifkan email alert.
**Acceptance:** properti "Verified"; sitemap status "Success"; screenshot ke `evidence/A8-*`.

### A9 — Baseline sebelum perubahan
**Langkah:** simpan ke `seo/baseline/<YYYYMMDD>/`: ekspor GSC (Queries, Pages, 16 bulan), screenshot Core Web Vitals, daftar URL hasil crawl, PSI JSON mobile untuk `/`.
**Acceptance:** 4 artefak ada; dipakai sebagai pembanding laporan bulanan.

---

## Grup C — Katalog sparepart (butuh IN-1, IN-2)

### C1 — `Product` schema + Merchant Center
**Langkah:**
1. Schema per SKU (wajib `sku`, `brand`, `offers.price`, `priceCurrency`, `availability`, `itemCondition`, `image` ≥1):
```json
{"@context":"https://schema.org","@type":"Product",
 "name":"Modul Videotron P3 Indoor 320x160mm",
 "sku":"MOD-P3-320x160",
 "brand":{"@type":"Brand","name":"<merek sesuai barang>"},
 "image":["https://videotronbandung.com/assets/produk/modul-p3-1.webp"],
 "description":"Modul LED P3 indoor, pitch 3 mm, ukuran 320x160 mm. Sebutkan merek panel untuk cek kompatibilitas.",
 "offers":{"@type":"Offer","url":"https://videotronbandung.com/sparepart/modul-videotron-p3",
   "priceCurrency":"IDR","price":"<isi>","availability":"https://schema.org/InStock",
   "itemCondition":"https://schema.org/NewCondition",
   "shippingDetails":{"@type":"OfferShippingDetails","shippingRate":{"@type":"MonetaryAmount","value":"<isi>","currency":"IDR"}}}}
```
2. Feed Merchant Center (XML) minimal: `id, title, description, link, image_link, availability, price, brand, condition, shipping`. Daftarkan **free listings** dulu, Shopping Ads belakangan.
**Acceptance:** feed "Approved" tanpa `disapproved`; halaman produk lolos Rich Results Test.
**Verify:** Merchant Center → Products → All → filter "Not approved".

### C2 — Template halaman SKU
Field wajib per halaman: nama produk, harga/rentang, stok, tabel kompatibilitas (merek panel, pitch, scan, konektor), isi paket, garansi/tukar, ongkir & estimasi, CTA WA dengan template pesan, 3 FAQ.
**Acceptance:** semua field terisi atau ditandai `<!-- TODO(IN-x) -->`; halaman `noindex` bila harga & stok kosong.

### C3 — Alur order
WA prefilled `?text=` berisi SKU + jumlah + kota; fallback form (nama, WA, kota, SKU, jumlah) untuk desktop; event `wa_sparepart` membawa `sku`.
**Acceptance:** klik dari halaman SKU mengirim event dengan `sku` benar (uji 3 SKU berbeda).

---

## Grup D — Verifikasi & QA

### D1 — Event & konversi iklan
Import konversi dari GA4 ke Google Ads (atau gtag `conversion` langsung), beri **nilai** berbeda per jenis lead (service < instalasi < pengadaan < kontrak maintenance) sesuai `00` §5.
**Acceptance:** 4 konversi muncul di Google Ads dengan status "Recording"; nilai terbaca.

### D2 — QA gate
Jalankan seluruh checklist `00` §5 pada 1 URL per template; simpan PSI JSON + screenshot ke `evidence/`.
**Acceptance:** tidak ada item gagal tanpa penjelasan tertulis.

### D3 — Laporan bulanan (opsional, otomatis)
Script PowerShell/Node yang menarik GSC Search Analytics + GA4 (atau ekspor manual) ke `seo/report/<YYYY-MM>.md`: klik, impresi, CTR, posisi, lead per halaman, LCP p75.
**Acceptance:** file laporan terbentuk tanpa error.

---

## Perintah verifikasi bersama
```powershell
# 1. Audit title/meta/canonical semua URL
Get-Content .\urls.txt | ForEach-Object {
  $h=(Invoke-WebRequest $_ -UseBasicParsing).Content
  $t=[regex]::Match($h,'<title>(.*?)</title>').Groups[1].Value
  $d=[regex]::Match($h,'name="description" content="(.*?)"').Groups[1].Value
  $c=[regex]::Match($h,'rel="canonical" href="(.*?)"').Groups[1].Value
  $h1=([regex]::Matches($h,'<h1')).Count
  "{0}`n  title({1}) {2}`n  desc({3}) {4}`n  canonical {5}`n  h1={6}" -f $_,$t.Length,$t,$d.Length,$c,$h1
}

# 2. Header + redirect
Invoke-WebRequest "https://videotronbandung.com/" -Method Head -UseBasicParsing |
  Select-Object StatusCode,@{n='HSTS';e={$_.Headers['Strict-Transport-Security']}},
                        @{n='Enc';e={$_.Headers['Content-Encoding']}}

# 3. Bobot aset
@("/","/assets/style.css","/assets/extra.css","/assets/main.js") | ForEach-Object {
  $r=Invoke-WebRequest ("https://videotronbandung.com"+$_) -UseBasicParsing
  "{0,-20} {1,8} B" -f $_,$r.RawContentLength
}

# 4. Internal link masuk per halaman (grep sederhana)
Get-ChildItem -Recurse -Filter *.html | Select-String -Pattern 'href="/service-videotron-bandung"' | Group-Object Path
```
