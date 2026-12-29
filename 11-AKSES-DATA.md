# 11 — AKSES DATA: Search Console & GA4 untuk analisis agent

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor setup | agent `infrabot` (+ tindakan pemilik untuk pemberian akses) |
| Tanggal | 2026-12-28 |
| Tujuan | Memungkinkan agent menarik data GSC/GA4, menganalisis, dan memberi rekomendasi terjadwal |

---

## 1. Jawaban singkat

| Pertanyaan | Jawaban |
|---|---|
| Bisa agent mengakses laporan GSC/GA4? | **Bisa**, lewat API resmi — bukan lewat login browser |
| Bisa sekarang tanpa setup? | **Bisa**, kalau pemilik mengekspor CSV dan menaruhnya di `seo/baseline/` |
| Yang tidak bisa | Login memakai akun Google pribadi (tidak ada sesi browser milik agent), dan menyimpan kredensial di dalam repo |
| Yang menghalangi saat ini | Belum ada service account, belum ada kredensial lokal, `gcloud` tidak terpasang |

---

## 2. Kondisi yang sudah ada

| Item | Status | Bukti |
|---|---|---|
| Verifikasi GSC | ✅ sudah | DNS TXT `google-site-verification=LcDbAafAPR0zidx6kltTkGo3zR7AhHLb-FQFLv2Ie14` |
| GTM terpasang | ✅ | `assets/gtm.js` di semua halaman |
| GA4 menerima `page_view` | ✅ | `G-6R2DBWWRXK`, `gcs=G100` |
| **GA4 Event tag** (`wa_click`, `call_click`, `form_submit`, `wa_sparepart`) | ❌ **belum** | Container hanya berisi tag konfigurasi; event berhenti di `dataLayer` |
| Data GSC terkumpul | ~6 hari (sejak 22 Des) | Terlalu awal untuk tren, cukup untuk cek indexasi |

**Konsekuensi:** selama GA4 Event tag belum dibuat, analisis GA4 hanya bisa menjawab "berapa kunjungan", bukan "berapa yang menghubungi". Untuk bisnis ini, angka kedua yang menentukan.

---

## 3. Tiga jalur akses

### Jalur A — Ekspor CSV manual (bisa hari ini, tanpa kredensial)

Pemilik mengekspor, agent menganalisis.

**GSC**
1. Search Console → **Performance** → periode **16 bulan** → tab **Queries** → **Export** → CSV.
2. Ulangi untuk tab **Pages**.
3. Search Console → **Indexing → Pages** → Export CSV.
4. Simpan ke `seo/baseline/` dengan nama: `gsc-queries-YYYYMMDD.csv`, `gsc-pages-YYYYMMDD.csv`, `gsc-index-YYYYMMDD.csv`.

**GA4**
1. GA4 → **Reports → Acquisition → Traffic acquisition** → Export CSV.
2. GA4 → **Reports → Engagement → Landing page** → Export CSV.
3. (Setelah GAP1 selesai) **Reports → Engagement → Events** → Export CSV.
4. Nama: `ga4-acq-YYYYMMDD.csv`, `ga4-landing-YYYYMMDD.csv`, `ga4-events-YYYYMMDD.csv`.

Cocok untuk audit bulanan. Tidak butuh akses apa pun selain login pemilik.

### Jalur B — Service account + API (rekomendasi untuk rutin mingguan)

**Langkah pemilik (sekali, ~15 menit):**

1. Buat project di `console.cloud.google.com`.
2. **APIs & Services → Library** → aktifkan:
   - `Google Search Console API`
   - `Google Analytics Data API`
3. **IAM & Admin → Service Accounts** → Create → nama `agent-reports` → selesai.
4. Klik service account → **Keys → Add key → JSON** → unduh.
5. Simpan di **luar repo**: `C:\Users\cafs-dev-02\secrets\ga-gsc-sa.json`
6. **GSC** → pilih properti → **Settings → Users and permissions → Add user** → tempel email service account (`agent-reports@<project>.iam.gserviceaccount.com`) → permission **Full** (Restricted cukup untuk baca, tetapi Full menghindari error izin pada sebagian endpoint).
7. **GA4** → **Admin → Property access management → Add user** → email service account yang sama → role **Viewer**.
8. Catat **GA4 Property ID** (angka, bukan `G-...`): Admin → **Property settings** → Property ID.

**Langkah infrabot:**

1. Tambahkan ke `.gitignore`:
   ```
   secrets/
   *.service-account.json
   application_default_credentials.json
   ```
2. Buat `tools/pull-reports.js` (Node, paket `googleapis`):
   - Auth: `new google.auth.GoogleAuth({ keyFile: process.env.GA_GSC_SA, scopes: [...] })`
   - Scope: `https://www.googleapis.com/auth/webmasters.readonly` + `https://www.googleapis.com/auth/analytics.readonly`
   - Output CSV ke `seo/baseline/`, nama ber-tanggal.
   - Jangan menulis kredensial ke log.
3. Jadwalkan mingguan (Task Scheduler di Windows atau cron di host), Senin pagi.
4. Commit **hanya CSV**, bukan key.

### Jalur C — OAuth dengan akun pemilik

Bisa, tetapi butuh login interaktif sekali + refresh token, dan melanggar prinsip least-privilege karena memakai akun manusia. **Tidak disarankan** selama Jalur B memungkinkan.

---

## 4. Query yang akan dijalankan agent

**GSC — query & halaman (28 hari terakhir):**
```json
POST https://searchconsole.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query
{
  "startDate": "2026-12-01", "endDate": "2026-12-28",
  "dimensions": ["query","page"],
  "rowLimit": 25000,
  "dimensionFilterGroups": [{ "filters": [
    { "dimension": "country", "operator": "equals", "expression": "idn" }
  ]}]
}
```

**GA4 — sesi & event per halaman:**
```json
POST https://analyticsdata.googleapis.com/v1beta/properties/{propertyId}:runReport
{
  "dateRanges": [{ "startDate": "28daysAgo", "endDate": "today" }],
  "dimensions": [{ "name": "pagePath" }, { "name": "eventName" }],
  "metrics": [{ "name": "sessions" }, { "name": "eventCount" }],
  "limit": 10000
}
```

---

## 5. Laporan yang dihasilkan (5, bukan 20)

| # | Laporan | Sumber | Keputusan yang dihasilkan |
|---|---|---|---|
| 1 | **Indexasi & coverage** | GSC Pages | Halaman mana yang belum index, dan mengapa |
| 2 | **Query → halaman** | GSC query+page | Deteksi kanibalisasi (2 URL untuk 1 query) |
| 3 | **CTR gap** | GSC (impresi tinggi, CTR rendah) | Tulis ulang title/meta — dalam batas 60/155 |
| 4 | **Hampir menang** (posisi 5–15) | GSC | Tambah 3 link masuk + 1 sub-bagian, bukan artikel baru |
| 5 | **Funnel pencarian → kontak** | GSC + GA4 event | Halaman mana yang menghasilkan klik WA/form |

Format keluaran: tabel + backlog berprioritas (dampak × usaha) + brief konten bila perlu.

---

## 6. Batasan yang harus diterima

| Batasan | Dampak |
|---|---|
| GA4 gratis menyimpan **14 bulan**, GSC **16 bulan** | Export sekarang; data lama hilang permanen |
| Consent Mode default `denied`, tanpa CMP | Jumlah event akurat; metrik user/sesi perkiraan; audiens remarketing tidak terbentuk |
| GA4 Event tag belum ada | Funnel ke WhatsApp belum terukur |
| Volume trafik rendah | Butuh ~100 sesi/halaman untuk rasio; ~100 konversi untuk keputusan A/B |
| API punya kuota harian | Cukup untuk 1 properti + 2 domain; jangan polling tiap jam |
| Agent tidak boleh menyimpan key di repo | Key di `C:\Users\cafs-dev-02\secrets\`, di luar git |

---

## 7. Temuan teknis saat pemeriksaan 28 Des (perlu diperbaiki)

| # | Temuan | Bukti | Perbaikan |
|---|---|---|---|
| 1 | `/.well-known/security.txt` **403** | `location ~ /\. { deny all; }` memblokir seluruh path berawalan titik | Tambahkan **sebelum** aturan deny: `location ^~ /.well-known/ { try_files $uri =404; }` |
| 2 | `/favicon.ico` **404** | Hanya `/assets/favicon-*.png` yang ada | Tambah `location = /favicon.ico { try_files /assets/favicon-32.png =404; }` atau biarkan (browser memakai `<link rel=icon>`) |
| 3 | 2 artikel blog masih `noindex` | menunggu nama penulis | Isi penulis nyata + `sameAs`, lalu lepas `noindex` dan masukkan sitemap |

---

## 8. Urutan kerja

1. **Pemilik:** selesaikan GA4 Event tag di GTM (4 trigger + 4 tag) — tanpa ini laporan #5 kosong.
2. **`infrabot`:** perbaiki `security.txt` (1 baris nginx) + favicon.
3. **Pemilik:** buat service account, beri akses GSC & GA4, kirim GA4 Property ID.
4. **`infrabot`:** buat `tools/pull-reports.js` + jadwal mingguan; commit hanya CSV.
5. **`affiliate-marketing`:** audit pertama setelah **14 hari** data — atau segera setelah CSV Jalur A tersedia.

---

## 9. Jalur D — MCP (Model Context Protocol)

MCP **bukan** akses baru: ia pembungkus di atas API GA4 yang sama. Yang berubah hanya ergonomi — agent bisa memanggil laporan sebagai tool, bukan lewat skrip.

### Status di mesin ini

`C:\Users\cafs-dev-02\.config\kilo\kilo.jsonc` hanya memuat satu MCP: `playwright`. Belum ada MCP Google Analytics.

### Paket yang tersedia

`mcp-google-analytics` v1.3.1 (npm, komunitas — bukan resmi Google):

| Aspek | Isi |
|---|---|
| Fungsi | jalankan report & funnel (Data API), audit setup (custom dimension, key event), kirim event server-side (Measurement Protocol v2) |
| Auth | `google-auth-library` → service account JSON |
| Catatan | **bisa menulis** (mengirim event). Untuk analisis saja, batasi scope ke `analytics.readonly` |

### Konfigurasi yang perlu ditambahkan

```jsonc
"mcp": {
  "playwright": { "...": "..." },
  "google-analytics": {
    "type": "local",
    "command": ["npx", "-y", "mcp-google-analytics"],
    "environment": {
      "GOOGLE_APPLICATION_CREDENTIALS": "C:\\Users\\cafs-dev-02\\secrets\\ga4-sa.json",
      "GA_PROPERTY_ID": "571345698"
    },
    "enabled": true
  }
}
```

Nama variabel environment mengikuti README paket — periksa sebelum dipakai.

### Prasyarat (sama dengan Jalur B)

1. GCP project → aktifkan **Google Analytics Data API** (+ Admin API bila memakai fitur audit)
2. Service account → key JSON di `C:\Users\cafs-dev-02\secrets\` (di luar repo)
3. GA4 → Admin → Property access management → tambahkan email service account sebagai **Viewer**
4. Restart Kilo agar MCP dimuat dan tool-nya muncul

### Batasan penting

| Hal | Kenyataan |
|---|---|
| Bisa memperbaiki data kosong? | **Tidak.** Kalau GA4 belum menerima hit, semua tool mengembalikan nol |
| Bisa lihat Realtime? | Tergantung tool yang diekspos server; Data API punya `runRealtimeReport`, tidak semua MCP membungkusnya |
| Risiko | kredensial di disk + server yang bisa menulis. Pakai read-only, rotasi key, jangan commit |
| Alternatif lebih ringan | ekspor CSV (nol setup) atau skrip Node sekali pakai |
