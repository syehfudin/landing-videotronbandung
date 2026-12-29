# 14 — PERBAIKAN GA4: urutan kerja sampai data mengalir

| Field | Isi |
|---|---|
| Tujuan | `page_view` masuk ke GA4, lalu 4 event konversi terkirim |
| Titik awal (29 Des) | GTM termuat (`GTM-P62TP63W`), tetapi Tag Assistant: **"Google Tag not found"**; 0 request `collect` |
| Prinsip | Perbaiki satu lapisan, verifikasi, baru naik ke lapisan berikutnya. Jangan mengerjakan event sebelum `page_view` sehat |

---

## FASE 1 — Google tag harus fire (target: 10 menit)

### 1.1 Pastikan tag ada di versi yang TERPUBLIKASI

GTM → **Versions** → klik versi teratas → tab **Tags**.

| Hasil | Arti | Lanjut ke |
|---|---|---|
| Ada tag `Google Analytics G-6R2DBWWRXK` | Tag ikut terpublish | 1.2 |
| Tidak ada | Tag hanya di draft | 1.2, lalu Publish ulang |

### 1.2 Buat ulang tag (menghapus semua salah-setelan)

Tags → buka `Google Analytics G-6R2DBWWRXK` → **Delete**. Lalu:

```
Tags → New → Google tag
  Tag ID            : G-6R2DBWWRXK
  Triggering        : Initialization - All Pages
  Consent Settings  : No additional consent required
  [v] Send a page view event when this configuration loads
  Nama tag          : GA4 - Google tag (G-6R2DBWWRXK)
Save
```

**Alasan menghapus, bukan mengedit:** tiga penyebab paling mungkin (tag type salah, consent per-tag, trigger hilang) semuanya hilang dengan membuat ulang. Mengedit satu per satu berisiko melewatkan satu.

### 1.3 Publish

**Submit → Publish** → nama versi `GA4 page_view fix` → **Publish**.

### 1.4 Verifikasi (dua alat, dua sudut pandang)

**A. Tag Assistant (Preview)**

```
GTM → Preview → https://videotronbandung.com → Connect
```

| Sebelum | Target |
|---|---|
| `Google Tag: ... not found` | `Google tags found: 1` + ID `G-6R2DBWWRXK` |

**B. Jaringan browser**

F12 → Network → filter `collect` → refresh halaman → klik satu CTA.

| Target | Nilai |
|---|---|
| Request | `google-analytics.com/g/collect?...tid=G-6R2DBWWRXK` |
| Status | 204 (normal) |

**C. GA4 Realtime** → 1 active user dalam 30 detik → banner *"No data received"* hilang.

### 1.5 Kalau Fase 1 gagal — aturan berhenti

| Gejala setelah 1.4 | Penyebab | Tindakan |
|---|---|---|
| Tag Assistant tetap "not found" | Tag tidak ada di versi live | Ulangi 1.1, pastikan Publish benar-benar menaikkan versi |
| Tag Assistant connect gagal | Browser tidak bisa memuat `gtm.js` | Uji dari HP data seluler; ganti jaringan |
| Tag "Fired" tapi 0 `collect` | CSP/dns/ekstensi memblokir | Cek Console untuk error; matikan adblock |
| Semua di atas gagal | GTM tidak dapat diandalkan di lingkungan ini | **Plan B** (1.6) |

### 1.6 Plan B — kirim page_view tanpa GTM

Ganti isi `site/assets/gtm.js` dengan:

```js
(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('consent','default',{
    ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied',
    analytics_storage:'denied', functionality_storage:'granted', security_storage:'granted',
    wait_for_update:500
  });
  var s=document.createElement('script');
  s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id=G-6R2DBWWRXK';
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config','G-6R2DBWWRXK');
})();
```

Bump `?v=20261229a` di semua template, deploy.

**Aturan:** Plan B hanya boleh dipakai bila **tidak ada** Google tag di GTM. Dua-duanya aktif = `page_view` ganda.

---

## FASE 2 — 4 event konversi (target: 25 menit, setelah Fase 1 lulus)

### 2.1 Variabel (5)

Variables → New → **Data Layer Variable**:

| Nama | Data Layer Variable Name |
|---|---|
| `DLV - cta_service` | `cta_service` |
| `DLV - cta_location` | `cta_location` |
| `DLV - page_path` | `page_path` |
| `DLV - form_name` | `form_name` |
| `DLV - sku` | `sku` |

### 2.2 Trigger (4)

Triggers → New → **Custom Event** (regex matching OFF):

`wa_click` · `call_click` · `form_submit` · `wa_sparepart`

### 2.3 Tag (4)

Tags → New → **Google Analytics: GA4 Event**, Measurement ID `G-6R2DBWWRXK`:

| Nama tag | Event Name di GA4 | Parameter | Trigger |
|---|---|---|---|
| `GA4 - wa_click` | `wa_click` | cta_service, cta_location, page_path | `wa_click` |
| `GA4 - call_click` | `call_click` | cta_service, cta_location, page_path | `call_click` |
| `GA4 - wa_form_submit` | **`wa_form_submit`** | + form_name | `form_submit` |
| `GA4 - wa_sparepart` | `wa_sparepart` | + sku | `wa_sparepart` |

**Nama event `wa_form_submit` wajib** — `form_submit` sudah dipakai enhanced measurement GA4 dan akan terhitung dua kali.

### 2.4 Publish + uji

Publish → Preview → uji 4 aksi:

| Halaman | Aksi | Event di Preview |
|---|---|---|
| `/` | klik CTA WhatsApp hero | `wa_click` |
| `/kontak` | klik nomor telepon | `call_click` |
| `/kontak` | kirim form | `wa_form_submit` + `form_name` |
| `/sparepart/videotron` | klik CTA | `wa_sparepart` + `sku` |

---

## FASE 3 — Key event + pengukuran

1. GA4 → Admin → Key events → **New key event**: `wa_click`, `call_click`, `wa_form_submit`
2. DebugView: pastikan ketiganya berbadge **Key event**
3. Tunggu 24–48 jam → Reports → Engagement → Events terisi

---

## Ringkasan urutan

```
1.1 cek versi publish → 1.2 buat ulang tag → 1.3 publish
   → 1.4 Preview + collect + Realtime
      → lulus? lanjut Fase 2
      → gagal? 1.5 diagnosa, atau 1.6 Plan B
2. 5 DLV → 4 trigger → 4 tag → publish → uji 4 aksi
3. 3 key event → DebugView → laporan
```

**Jangan lompat ke Fase 2 sebelum Fase 1 lulus.** Event hanya bisa terkirim kalau Google tag berjalan; tanpa itu, semua tag event akan "Fired" di Preview tetapi tidak menghasilkan laporan apa pun.
