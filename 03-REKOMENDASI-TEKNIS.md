# 03 — REKOMENDASI TEKNIS (tindak lanjut audit marketing)

| Field | Isi |
|---|---|
| Disusun oleh | Agent `affiliate-marketing` |
| Executor | Agent `infrabot` |
| Tanggal | 2026-12-22 |
| Basis | Crawl live `https://videotronbandung.com` (7 URL), `evidence/REVIEW-A/B/C-2026-12-21.txt` |
| Sifat | Tambahan untuk `01-WORKORDER-TEKNIS.md`. **Tidak mengubah copy** di `02-SPESIFIKASI-HALAMAN.md` |
| Aturan | Jika sebuah rekomendasi bertentangan dengan `02`, `02` menang. Tandai `BLOCKED` jangan dikarang |

Legenda prioritas:
- **P0** = tanpa ini tidak ada data/konversi terukur
- **P1** = memengaruhi peringkat & konversi langsung
- **P2** = kualitas teknis & UX
- **P3** = kebersihan, boleh menyusul

---

## T1 — GTM + GA4 + tautkan `tracking.js`  · P0 · BLOCKED (IN-5)

**Kondisi:** 0 kemunculan `googletagmanager`/`gtag`/`dataLayer` di 7 halaman. `assets/tracking.js` sudah ada dan benar (mapping `wa`/`call`/`wa_sparepart`/`form` + `sku`), tetapi **tidak ditautkan**. Ini satu-satunya hal yang menghalangi penilaian seluruh pekerjaan.

**Langkah:**
1. Minta container ID (`GTM-XXXXXXX`) via IN-5.
2. Sisipkan snippet GTM di `<head>` semua template + `<noscript>` setelah `<body>`.
3. Aktifkan **Consent Mode v2** dengan default `denied` untuk `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`. Tulis `gtag('consent','default',{...})` **sebelum** GTM load. Tanpa CMP, jangan aktifkan `granted` otomatis.
4. Tag GA4 Configuration + 4 event dari trigger Custom Event: `wa_click`, `call_click`, `form_submit`, `wa_sparepart`.
5. Tambahkan di semua template, tepat sebelum `</body>`:
   ```html
   <script src="/assets/tracking.js" defer></script>
   ```
6. Pastikan tidak ada PII di payload (sudah aman: hanya `cta_service`, `cta_location`, `page_path`, `sku`, `form_name`).

**Acceptance:** GA4 DebugView menampilkan 4 event dengan parameter terisi; `page_view` terkirim setelah consent; tidak ada data sebelum consent.

**Verify:** klik 1 CTA WA, 1 tombol telepon, 1 submit form di `/kontak`, lalu cek DebugView. Sertakan screenshot ke `evidence/T1-debugview.png`.

---

## T2 — CTA tanpa atribut `data-cta` (lubang pengukuran)  · P0 · bisa dikerjakan sekarang

**Temuan:** CTA utama di hero **tidak punya** `data-cta`, sehingga tidak akan pernah mengirim event meski T1 selesai.

```html
<!-- sekarang -->
<a href="#kontak" class="btn btn--primary btn--lg">Konsultasi via WhatsApp</a>
<a href="#kontak" class="btn btn--primary">Minta Survei Lokasi</a>
```

**Langkah:** ubah agar langsung ke WhatsApp (bukan anchor) dan beri atribut sesuai enum `02`:

```html
<a href="https://wa.me/6281910216679?text=Halo%2C%20saya%20butuh%20service%20videotron"
   class="btn btn--primary btn--lg" target="_blank" rel="noopener"
   data-cta="wa" data-service="service" data-location="hero">Konsultasi via WhatsApp</a>
```

Terapkan juga untuk `Minta Survei Lokasi` di section keunggulan:
`data-cta="wa" data-service="instalasi" data-location="mid"`.

**Kenapa anchor `#kontak` jelek:** user harus scroll dulu, dan klik-nya tidak terhitung sebagai minat. Konversi WA langsung lebih tinggi dan terukur.

**Acceptance:** 0 anchor CTA ke `#kontak` yang tidak punya `data-cta`; semua `data-service` memakai nilai enum (`service|instalasi|maintenance|pengadaan|konsultasi|sparepart|harga|proyek|kontak|blog`).

**Verify:**
```powershell
$h=(Invoke-WebRequest "https://videotronbandung.com/" -UseBasicParsing).Content
[regex]::Matches($h,'<a[^>]*href="#kontak"[^>]*>') | ForEach-Object { $_.Value }
# target: 0 hasil, atau setiap hasil punya data-cta
```

---

## T3 — `og:image` 1200×630 per halaman  · P1 · bisa dikerjakan tanpa foto proyek

**Kondisi:** 7 halaman memakai `logo.png` 810×202. Semua share WA/FB/IG tampil logo memanjang — buruk untuk kanal distribusi utama bisnis ini (WA).

**Langkah:**
1. Buat 1 template 1200×630: latar brand, nama layanan besar, kota, dan 1 kalimat nilai. Aman dari crop: teks di area 1080×560 tengah.
2. Ekspor **satu kartu per halaman berindeks** (10 halaman + 2 artikel), WebP/JPEG ≤200 KB. <!-- update 2026-12-22: infrabot sudah membuat 12 kartu di site/assets/og/ -->
   - `og-home.webp` — "Videotron Bandung — Instalasi, Service, Maintenance"
   - `og-service.webp` — "Service & Perbaikan Videotron Bandung"
   - `og-instalasi.webp` — "Jasa Instalasi Videotron Bandung"
   - `og-maintenance.webp` — "Maintenance Videotron Bulanan & Tahunan"
   - `og-area.webp` — "Area Layanan: Bandung & Jawa Barat"
   - `og-kontak.webp` — "Hubungi Videotron Bandung"
   - `og-tentang.webp` — "Tentang Videotron Bandung - Teman Kita"
3. Ganti di setiap halaman: `og:image`, `og:image:width=1200`, `og:image:height=630`, `og:image:type`, `og:image:alt`, `twitter:image`.
4. Hapus komentar `<!-- TODO(IN-4) -->` di blok og hanya untuk halaman yang sudah diganti.
5. Saat foto proyek asli tersedia (IN-4), ganti `og-instalasi` dan `og-home` dengan foto.

**Acceptance:** Facebook Sharing Debugger & preview WA menampilkan kartu 1.91:1 dengan teks layanan, bukan logo.

> **Update 2026-12-22:** 12 file OG sudah dibuat di `site/assets/og/`. Untuk `og-home.jpg` dan `og-instalasi.jpg`, ganti dengan crop 1200×630 dari foto proyek asli — lihat F6 di `04-FOTO-PROYEK.md`.

**Verify:** `https://developers.facebook.com/tools/debug/` → Scrape Again untuk 7 URL.

---

## T4 — Cross-link kontekstual antar halaman layanan  · P1

**Temuan:** di dalam body, ketiga halaman layanan hanya link ke `/`, `/area-layanan`, `/kontak`. Link ke saudara layanan **hanya ada di footer**. Footer link tidak membawa konteks topikal.

**Langkah:** tambahkan tepat 1 link kontekstual per arah, di dalam paragraf yang relevan (bukan daftar link):

| Dari | Ke | Anchor yang disarankan |
|---|---|---|
| `/service-videotron-bandung` | `/layanan/instalasi-videotron` | "jasa instalasi videotron Bandung" |
| `/service-videotron-bandung` | `/layanan/maintenance-videotron` | "kontrak maintenance videotron" |
| `/layanan/instalasi-videotron` | `/service-videotron-bandung` | "service & perbaikan videotron" |
| `/layanan/instalasi-videotron` | `/layanan/maintenance-videotron` | "maintenance berkala setelah instalasi" |
| `/layanan/maintenance-videotron` | `/service-videotron-bandung` | "perbaikan darurat videotron" |
| `/layanan/maintenance-videotron` | `/sparepart` | **tunda** sampai B2 live |

**Acceptance:** setiap halaman layanan punya ≥2 link kontekstual ke saudara layanan di dalam body; maksimal 1 link per paragraf; tidak ada anchor "klik di sini".

**Verify:**
```powershell
foreach($p in @("/service-videotron-bandung","/layanan/instalasi-videotron","/layanan/maintenance-videotron")){
  $h=(Invoke-WebRequest ("https://videotronbandung.com"+$p) -UseBasicParsing).Content
  $body=($h -replace '(?s)<footer.*?</footer>',' ')
  "{0}: {1}" -f $p, ((([regex]::Matches($body,'href="/layanan/[^"]+"|href="/service-videotron-bandung"') | ForEach-Object { $_.Value }) | Sort-Object -Unique) -join ' ')
}
```

---

## T5 — Landmark `<main>` + label navigasi  · P2

**Temuan:** `<main` = 0 di 7 halaman. Konten utama tidak punya landmark.

**Langkah:**
1. Bungkus konten utama (semua `<section>` setelah `<header>` sampai sebelum `<footer>`) dengan `<main id="main">`.
2. `<nav class="nav__links">` → tambah `aria-label="Navigasi utama"`.
3. `<nav class="footer__links">` → tambah `aria-label="Navigasi footer"`.
4. Opsional: link "Lewati ke konten" ke `#main` sebagai elemen pertama `<body>`.

**Acceptance:** tepat 1 `<main>` per halaman; 0 `<section>` yang berada di luar `<header>/<main>/<footer>`.

**Verify:** `(Invoke-WebRequest $u -UseBasicParsing).Content -match '<main'` untuk 7 URL → semua `True`, dan hitungan `<main` = 1.

---

## T6 — Navbar: halaman layanan jadi link nyata  · P2

**Temuan:** navbar berisi `Layanan` → `/#layanan` (anchor ke section homepage). Dari halaman anak, user dilempar ke homepage, bukan ke halaman layanan. Tiga halaman uang hanya bisa dicapai lewat footer.

**Langkah (pilih salah satu):**
- **A (disarankan, tanpa JS):** ganti `Layanan` menjadi dropdown native `<details><summary>Layanan</summary>` berisi Service / Instalasi / Maintenance / Pengadaan (saat B3 live) / Konsultasi (saat B6 live).
- **B (paling murah):** tambah 3 link langsung: `Service` · `Instalasi` · `Maintenance` di samping `Area Layanan`.

**Acceptance:** dari `/service-videotron-bandung`, 3 halaman layanan lain dapat dicapai dalam 1 klik navbar; tidak ada `href="/#layanan"` yang tersisa di navbar halaman anak.

---

## T7 — `/index` mengembalikan 200 (duplikat)  · P3

**Temuan:** `https://videotronbandung.com/index` → **200 OK**, menyajikan seluruh konten homepage. Canonical menunjuk `/`, jadi risiko tertahan, tapi ini tetap URL duplikat yang bisa di-crawl dan di-index.

Catatan: varian lain **sudah benar** — `/index.html`, `/path.html`, `/path/` semuanya 301 satu hop; `/Index` dan `/INDEX` 404.

**Langkah:** tambahkan rewrite 301 `^/index$` → `/` (setara aturan `/index.html` yang sudah ada). Jangan 404 — bisa memutus tautan lama.

**Acceptance:**
```powershell
curl.exe -s -o NUL -D - "https://videotronbandung.com/index" | Select-String "^HTTP/|^location:"
# target: HTTP 301 + location: https://videotronbandung.com/
```

---

## T8 — HSTS `preload`  · P3 · hanya jika pemilik setuju

**Kondisi:** `Strict-Transport-Security: max-age=31536000; includeSubDomains` sudah ada, tanpa `preload`.

**Langkah:** tambah `; preload` **hanya jika** pemilik setuju untuk mendaftar ke `hstspreload.org`. Ini komitmen jangka panjang dan sulit dibatalkan cepat.

**Acceptance:** header memuat `preload`; apex + `www` redirect 301 tetap jalan setelah perubahan.

---

## T9 — `AboutPage` di `/tentang` merujuk organisasi  · P3

**Temuan:** `/tentang` memakai `@id` `#localbusiness` tetapi node `AboutPage` tidak punya properti `mainEntity`/`about` ke organisasi.

**Langkah:** tambahkan pada objek `AboutPage`:
```json
"mainEntity": { "@id": "https://videotronbandung.com/#localbusiness" }
```

**Acceptance:** validator schema.org 0 error; `@id` konsisten dengan homepage, `/area-layanan`, `/kontak`.
**Status 2026-12-22:** `mainEntity` sudah ada sejak commit `1167dcd` — task ini **no-op verified**, bukan pekerjaan baru.

---

## T10 — Percepatan indexing (bukan jaminan)  · P1

**Konteks:** teknis sudah bersih — Googlebot/Bingbot dapat `200`, `robots: index,follow` di 7/7, canonical self, sitemap 7 `<loc>` semua 200, `/index.html` & trailing slash 301, 404 berstatus 404 + `noindex`. Bing sudah menampilkan 6 blok hasil. Jadi yang kurang adalah sinyal otoritas/kesegaran, bukan akses.

**Langkah yang bisa dikerjakan `infrabot`:**
1. Pastikan `lastmod` sitemap hanya berubah saat konten halaman itu benar-benar berubah (jangan stamp ulang semua URL).
2. Submit sitemap ke **Bing Webmaster Tools** (import dari GSC) — butuh ACC pemilik.
3. **Link dari `temankita.id`** (sudah ada 7, tapi cek apakah mengarah ke halaman layanan atau hanya homepage). Minta ditambah 1 link kontekstual dari halaman/artikel relevan di situs induk ke:
   - `https://videotronbandung.com/service-videotron-bandung`
   - `https://videotronbandung.com/layanan/maintenance-videotron`
4. Bangun B11 (2 artikel) — situs 7 halaman statis jarang di-crawl ulang; artikel baru memberi alasan crawl.
5. **Bukan tugas `infrabot`:** request indexing 7 URL di GSC (URL Inspection → Request indexing) dan mengisi field Situs web di Google Business Profile. Itu dilakukan pemilik.

**Acceptance:** `Bing Webmaster → Site Explorer` menunjukkan URL ter-submit; minimal 2 link kontekstual baru dari `temankita.id` (verifikasi dengan `curl` + grep); 2 artikel B11 live dan masuk sitemap.

---

## T11 — Kedalaman konten halaman komersial  · P2 · sebagian BLOCKED

**Temuan (kata, teks terlihat):** `/layanan/maintenance-videotron` 465 kata, `/tentang` 412, `/layanan/instalasi-videotron` 487. Untuk halaman komersial yang bersaing dengan vendor lain, ini tipis.

**Langkah:**
1. Maintenance: isi tabel paket dengan isi nyata (frekuensi kunjungan, cakupan komponen, waktu respons) → **butuh IN-6**. Tanpa itu, jangan tambah kata pengganti — tambah bukti, bukan kalimat.
2. Instalasi: tambah sub-bagian "apa yang membuat instalasi gagal" (struktur, jalur kabel, ventilasi, akses service) — ini E-E-A-T tanpa klaim baru.
3. Tentang: tambah standar kerja (survei → penawaran tertulis → serah terima) dan keahlian teknis spesifik.

**Acceptance:** masing-masing ≥700 kata teks terlihat, tanpa mengulang paragraf, tanpa klaim yang butuh bukti.

**Verify:** hitung kata setelah strip `<script>/<style>/<tag>`.

---

## T12 — NAP di `/kontak` & `/tentang`  · P1 · BLOCKED (IN-3)

**Kondisi:** `TODO(IN-3)` aktif di dua halaman. Keduanya indexable tanpa alamat/jam. Schema `LocalBusiness` di homepage juga belum punya `streetAddress`/`postalCode`/`openingHoursSpecification`.

**Langkah setelah IN-3 tersedia:**
1. Isi alamat, jam operasional, telepon utama di `/kontak` + `/tentang` + footer.
2. Lengkapi `LocalBusiness` di `/` (dan rujuk `@id` yang sama di halaman lain).
3. Samakan karakter-per-karakter dengan Google Business Profile.
4. Naikkan `sameAs` dari `https://maps.app.goo.gl/...` (short link) ke **URL Maps panjang** atau `kgmid`, karena short link bisa kedaluwarsa.

**Acceptance:** NAP identik di situs, schema, dan GBP; 0 `TODO(IN-3)` tersisa.

---

## Ringkasan urutan kerja

| Urut | Task | Blocker | Dampak |
|---|---|---|---|
| 1 | T2 CTA tracking gap | — | Bisa dikerjakan hari ini |
| 2 | T1 GTM/GA4 + `tracking.js` | IN-5 | Membuka seluruh pengukuran |
| 3 | T3 OG image 7 halaman | — | Share WA/FB langsung membaik |
| 4 | T4 cross-link layanan | — | Sinyal topikal |
| 5 | T10 indexing | ACC pemilik untuk Bing/GSC | Penemuan halaman |
| 6 | T5 `<main>` + aria | — | Kualitas teknis |
| 7 | T6 navbar layanan | — | UX + distribusi link |
| 8 | T11 kedalaman konten | IN-6 (sebagian) | Peringkat |
| 9 | T12 NAP | IN-3 | Local SEO |
| 10 | T7 `/index` 301, T8 preload, T9 AboutPage | — | Kebersihan |

---

## Yang **tidak** boleh dikerjakan (saran tool eksternal yang bertentangan)

| Saran yang sering muncul | Kenapa ditolak |
|---|---|
| Tambah `meta keywords` | Sudah dihapus di A7; Google mengabaikannya |
| Buat halaman `/sewa-videotron` karena volumenya besar | Layanan tidak ada (`00` §2) |
| Buat 9 halaman kota kembar | Doorway (`00` §6.5); satu `/area-layanan` sudah cukup |
| Tambah `AggregateRating` / `Review` tanpa ulasan nyata | Markup palsu, risiko manual action |
| Naikkan keyword density di title | Title sudah 44–58 char dan lolos gate `00` §5 |
| Pakai jasa "index instan" / backlink PBN | Spam signal |

---

## File yang kemungkinan disentuh

```
site/index.html
site/service-videotron-bandung.html
site/layanan/instalasi-videotron.html
site/layanan/maintenance-videotron.html
site/area-layanan.html
site/kontak.html
site/tentang.html
site/assets/tracking.js        (tidak diubah — hanya ditautkan)
site/assets/og/*.webp          (baru)
site/.htaccess                 (T7: /index → 301)
```
