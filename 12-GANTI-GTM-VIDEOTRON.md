# 12 — GANTI CONTAINER GTM (videotron saja, temankita dikosongkan)

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor | agent `infrabot` |
| Tanggal | 2026-12-28 |
| Instruksi pemilik | Pakai `GTM-P62TP63W` untuk `videotronbandung.com`; **jangan** pakai GTM di `temankita.id` |
| Status eksekusi | Menunggu dikerjakan |

---

## 1. Status saat ini

| Domain | Container | Berkas | Keterangan |
|---|---|---|---|
| `videotronbandung.com` | `GTM-N2G3BBMV` | `/assets/gtm.js` (loader lokal, Consent Mode v2) | aktif di 21 halaman |
| `temankita.id` | — | — | **sudah kosong**, tidak ada `gtm.js`, `tracking.js`, `dataLayer`, maupun `gtag(` |

**Bagian "kosongkan temankita" sudah terpenuhi.** Diverifikasi 28 Des:

```
/                gtm=0 tracking=0 dataLayer=0 gtag=0 google-analytics=0
/kontak          gtm=0 tracking=0 dataLayer=0 gtag=0 google-analytics=0
/layanan/cctv    gtm=0 tracking=0 dataLayer=0 gtag=0 google-analytics=0
CSP temankita    : script-src 'self'   (tanpa googletagmanager/google-analytics)
```

Tidak ada yang perlu dihapus di temankita. Jangan menambahkan GTM ke sana.

---

## 2. JANGAN menempel snippet ini apa adanya

Snippet yang diberikan:

```html
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P62TP63W"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
```

Tiga alasan tidak boleh ditempel:

| # | Masalah | Bukti |
|---|---|---|
| 1 | **Inline `<script>` diblokir CSP** | `script-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://static.cloudflareinsights.com` — tanpa `'unsafe-inline'`. Blok kedua tidak akan dieksekusi, dan muncul CSP violation baru |
| 2 | **Tanpa Consent Mode v2** | Snippet tidak memuat `gtag('consent','default',{...denied})`, sehingga GA4 akan berjalan seolah consent diberikan — melanggar kebijakan consent yang sudah dibangun |
| 3 | **Muat ganda** | `/assets/gtm.js` sudah memuat GTM. Menambah snippet = dua container dimuat → `page_view` dan event terkirim dua kali, sesi dan konversi jadi tidak bisa dipercaya |

---

## 3. Perubahan yang benar (1 baris)

**File:** `site/assets/gtm.js`

```diff
- /* Google Tag Manager + Consent Mode v2 (default denied).
-    Satu container untuk videotronbandung.com dan temankita.id: GTM-N2G3BBMV.
+ /* Google Tag Manager + Consent Mode v2 (default denied).
+    Container khusus videotronbandung.com: GTM-P62TP63W. Temankita tidak memakai GTM.
     Dimuat sebagai file lokal (bukan inline) agar kompatibel dengan CSP script-src 'self'. */
```

```diff
- })(window, document, 'script', 'dataLayer', 'GTM-N2G3BBMV');
+ })(window, document, 'script', 'dataLayer', 'GTM-P62TP63W');
```

**Lalu bump versi aset** di semua template: `assets/gtm.js?v=20261222a` → `?v=20261228a`, supaya cache `immutable` 7 hari tidak menyajikan loader lama.

Tidak ada perubahan CSP yang diperlukan: `googletagmanager.com` dan `google-analytics.com` sudah diizinkan.

---

## 4. Yang akan berhenti bekerja setelah ID diganti

Container lama (`N2G3BBMV`) **berhenti total**. Kalau di dalamnya sudah ada:

| Isi container lama | Akibat |
|---|---|
| Tag konfigurasi GA4 (`G-6R2DBWWRXK`) | `page_view` **berhenti** — GA4 tidak menerima apa pun |
| 4 GA4 Event tag (kalau sudah dibuat) | `wa_click`, `call_click`, `form_submit`, `wa_sparepart` berhenti |

**Pindahkan dulu, baru ganti ID:**

1. Buka container `N2G3BBMV` → **Admin → Export Container** → unduh JSON.
2. Buka container `P62TP63W` → **Admin → Import Container** → pilih file → **Merge** (bukan Overwrite) → konfirmasi.
3. Di `P62TP63W`, pastikan ada: tag konfigurasi GA4 `G-6R2DBWWRXK` + 4 tag GA4 Event + 4 trigger + 5 Data Layer Variable.
4. **Publish** container baru.
5. Baru ganti ID di `site/assets/gtm.js` dan deploy.

Kalau dibalik (ganti ID dulu), akan ada jeda tanpa data sama sekali.

---

## 5. Verifikasi container ID sebelum deploy

Format `GTM-P62TP63W` tidak lazim (kebanyakan `GTM-XXXXXXX`). Konfirmasi di UI:

- GTM → pilih container → pojok kanan atas menampilkan **Container ID**. Harus **persis** `GTM-P62TP63W`.
- Kalau ID itu berasal dari panel **GA4 → Admin → Data streams → Install Google Tag**, itu *Google Tag ID* (`GT-...`), bukan container — jangan dimasukkan ke `gtm.js?id=`.

**Catatan lingkungan:** workstation ini tidak bisa memverifikasi ID karena DNS mengembalikan `0.0.0.0` untuk `googletagmanager.com` (diblokir). Verifikasi harus dari jaringan normal atau dari UI GTM.

---

## 6. Acceptance

```powershell
# 1) ID baru ada di loader & seluruh halaman
$g=(Invoke-WebRequest "https://videotronbandung.com/assets/gtm.js?v=20261228a" -UseBasicParsing).Content
"ID di loader : " + ([regex]::Matches($g,'GTM-P62TP63W')).Count        # target 1
"ID lama      : " + ([regex]::Matches($g,'GTM-N2G3BBMV')).Count        # target 0

# 2) consent tetap ada
"consent denied: " + ($g -match "denied")                              # target True
"wait_for_update: " + ($g -match "wait_for_update")                     # target True

# 3) tidak ada snippet inline baru (CSP bersih)
$h=(Invoke-WebRequest "https://videotronbandung.com/" -UseBasicParsing).Content
"gtm.js inline : " + ([regex]::Matches($h,'<script[^>]*>.*gtm\.js')).Count   # target 0
"loader lokal  : " + ([regex]::Matches($h,'assets/gtm\.js')).Count           # target 1

# 4) temankita tetap kosong
foreach($p in @("/","/kontak")){
  $t=(Invoke-WebRequest ("https://temankita.id"+$p) -UseBasicParsing).Content
  "{0} gtm={1}" -f $p,([regex]::Matches($t,'googletagmanager|dataLayer')).Count   # target 0
}
```

Lalu dari **jaringan normal** (bukan workstation ini, bukan vm-landing):

1. Buka `videotronbandung.com` → DevTools → Network → cari `gtm.js?id=GTM-P62TP63W` (200).
2. GTM **Preview** → klik CTA WA → pastikan event `wa_click` muncul.
3. GA4 **Realtime** → `page_view` masuk dalam 30 detik.

---

## 7. Risiko yang perlu disadari

| Risiko | Pencegahan |
|---|---|
| ID salah ketik → 0 data, tanpa error terlihat | Verifikasi §5 sebelum deploy; cek Realtime setelahnya |
| Tag lama tidak dimigrasi → page_view mati | §4: export → import → publish → baru ganti ID |
| Dua container termuat | Jangan tempel snippet; hanya ubah ID di loader lokal |
| Cache menyajikan loader lama | Bump `?v=20261228a` di semua template |

---

## 8. KLARIFIKASI 28 Des 14:12 — nama container vs Container ID

Screenshot "Edit container" dari pemilik menunjukkan:

| Field | Nilai | Arti |
|---|---|---|
| Container **name** | `GTM-N2G3BBMV` | **label bebas** yang diketik manusia, bukan ID |
| Container **IDs** | `GTM-P62TP63W` (Allowed tags: All) | **ID sebenarnya** yang dipakai di `gtm.js?id=` |

**Kesimpulan:**

1. `GTM-P62TP63W` **valid** — format `GTM-P…` memang ada. Kekhawatiran di §5 selesai.
2. Nama container sengaja/salah diisi dengan string yang mirip ID. Ini sumber kebingungan: situs memuat `?id=GTM-N2G3BBMV` (nama), bukan `GTM-P62TP63W` (ID).
3. Artinya: **kemungkinan besar GTM belum pernah memuat container ini sama sekali.** Kalau sebuah string bukan Container ID, `gtm.js?id=…` tidak akan menjalankan tag apa pun.

**Cara memastikan dalam 2 menit (dari jaringan normal):**

1. GTM → **Preview** → masukkan `https://videotronbandung.com` → Connect.
2. Kalau muncul "Container not found" / halaman tidak terhubung → terbukti ID yang dimuat salah.
3. Buka DevTools → Network → cari `gtm.js?id=` → lihat string yang diminta.

**Perbaikan (tetap 1 baris, §3):**

```diff
- })(window, document, 'script', 'dataLayer', 'GTM-N2G3BBMV');
+ })(window, document, 'script', 'dataLayer', 'GTM-P62TP63W');
```

**Higiene wajib:** ganti **Container name** menjadi `videotronbandung.com` agar nama tidak lagi menyerupai ID. Jangan beri nama container dengan format `GTM-…`.

**Konsekuensi positif:** karena `temankita.id` tidak memakai GTM, properti GA4 `G-6R2DBWWRXK` kini hanya menerima trafik videotron. Peringatan "satu property dua domain" di `11-AKSES-DATA.md` §3 tidak berlaku lagi — tidak perlu filter hostname.

---

## 9. File loader final (verbatim, siap ganti utuh)

`site/assets/gtm.js` — satu-satunya perubahan dari versi live adalah ID container dan komentar header.

```js
/* Google Tag Manager + Consent Mode v2 (default denied).
   Container khusus videotronbandung.com: GTM-P62TP63W.
   Dimuat sebagai file lokal (bukan inline) agar kompatibel dengan CSP script-src 'self'. */
(function () {
  'use strict';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);

  window.tkConsent = function (granted) {
    var analytics = granted ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: analytics,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    try { localStorage.setItem('tk_consent_analytics', analytics); } catch (e) {}
  };
  try {
    if (localStorage.getItem('tk_consent_analytics') === 'granted') window.tkConsent(true);
  } catch (e) {}

  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var f = d.getElementsByTagName(s)[0];
    var j = d.createElement(s);
    var dl = l !== 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, 'script', 'dataLayer', 'GTM-P62TP63W');
})();
```

Tag di template (bentuk tidak berubah, hanya versi):

```html
<script src="/assets/gtm.js?v=20261228a"></script>
```

### Verifikasi

| # | Cek | Lulus bila |
|---|---|---|
| 1 | DevTools → Network | `gtm.js?id=GTM-P62TP63W` → 200 |
| 2 | GTM Preview → Connect | halaman terhubung (bukan "container not found") |
| 3 | GA4 Realtime | `page_view` < 30 detik |
| 4 | Klik CTA WhatsApp | `wa_click` muncul di Preview |
| 5 | Console | 0 CSP violation baru |

### Larangan

1. Jangan menempel snippet `gtm.js` inline — diblokir CSP, dan memuat GTM dua kali.
2. Jangan menghapus blok `gtag('consent','default',…)`.
3. Jangan memberi nama container dengan format `GTM-…`.
