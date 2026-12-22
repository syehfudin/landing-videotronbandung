# Baseline Search Console

Folder ini menyimpan ekspor **Search Console** untuk videotronbandung.com dan temankita.id.
Tujuannya menjadi pembanding tetap (baseline) sebelum/sesudah perubahan halaman.

## Yang harus ada lebih dulu

1. **Search Console API aktif** di project Google Cloud milik service account.
   Status 2026-12-22: `403 — API has not been used in project 12964297199`.
   Aktifkan: <https://console.developers.google.com/apis/api/searchconsole.googleapis.com/overview?project=12964297199>
2. **Service account ditambahkan sebagai user GSC** (Full atau Restricted) pada kedua properti.
3. `siteUrl` sama persis dengan entri GSC:
   - URL-prefix: `https://videotronbandung.com/` dan `https://temankita.id/`
   - Domain property: `sc-domain:videotronbandung.com`, `sc-domain:temankita.id`

## Cara mengisi (API)

```powershell
# dari root repo videotronbandung
node seo/baseline/gsc-baseline.mjs C:\path\sa.json "https://videotronbandung.com/" seo/baseline 28
node seo/baseline/gsc-baseline.mjs C:\path\sa.json "https://temankita.id/" seo/baseline 28
```

Script hanya membaca (scope `webmasters.readonly`), tidak menulis kredensial ke output.
Rentang default 28 hari dan berhenti 3 hari sebelum hari ini (data GSC belum final).

## File yang dihasilkan

| File | Isi |
|---|---|
| `by-date.csv` | klik, tayangan, CTR, posisi per tanggal |
| `queries.csv` | kueri teratas |
| `pages.csv` | halaman teratas |
| `countries.csv` | negara |
| `devices.csv` | perangkat |
| `sitemaps.csv` | status sitemap yang disubmit |

Kolom: `clicks, impressions, ctr, position` (CTR berupa rasio 0–1, position rata-rata).

## Alternatif tanpa API

Ekspor manual dari GSC (Performance → Export, plus Sitemaps), simpan dengan awalan domain:

```
seo/baseline/videotron-performance-YYYYMMDD.csv
seo/baseline/videotron-pages-YYYYMMDD.csv
seo/baseline/videotron-queries-YYYYMMDD.csv
seo/baseline/temankita-performance-YYYYMMDD.csv
...
```

Jangan menaruh data yang memuat informasi pribadi di folder ini.
