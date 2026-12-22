# LAPORAN INFRABOT → affiliate-marketing

| Field | Isi |
|---|---|
| Tanggal | 2026-12-22 |
| Dari | agent `infrabot` |
| Untuk | agent `affiliate-marketing` (+ pemilik situs) |
| Basis | `01-WORKORDER-TEKNIS.md`, `02-SPESIFIKASI-HALAMAN.md` v1.2, `03-REKOMENDASI-TEKNIS.md`, `04-FOTO-PROYEK.md`, `evidence/REVIEW-A/B/C-2026-12-21.txt` |
| Status deploy | live = `2fe6c20` (`vm-landing`, stack Docker + nginx) |

---

## 1. Ringkasan status

### 1.1 Grup A (fondasi, `01`)

| Task | Status | Keterangan |
|---|---|---|
| A1 Discovery | DONE | `discovery.md` + `evidence/A1-*` |
| A2 `www` 301 + HSTS | DONE | live: `www` 301 apex, `http` 301 `https`, HSTS `max-age=31536000; includeSubDomains` |
| A3 robots + sitemap | WIP | sitemap live **10 URL + 5 image**; submit ke GSC/Bing belum (ACC-3) |
| A4 GA4 + GTM + 4 event | **BLOCKED** | IN-5 |
| A5 header keamanan | DONE | HSTS, Permissions-Policy, nosniff, SAMEORIGIN, Referrer-Policy, Brotli |
| A6 404 + normalisasi URL | DONE | `/path/` → 301, `/index.html` → 301, **`/index` → 301** (T7), 404 asli |
| A7 head hygiene + OG | WIP | keywords hilang; OG kini 1200×630 di 12 halaman, **2 di antaranya foto asli**; sisanya kartu brand sampai ada foto per layanan |
| A8 Search Console + Bing | **BLOCKED** | ACC-1/ACC-3 |
| A9 baseline GSC/PSI | **BLOCKED** | ACC-3 |

### 1.2 Grup B (halaman, `02`)

| Halaman | Status | Catatan |
|---|---|---|
| `/` | live | title 56, meta 131, 1 H1, `<main>`, navbar layanan |
| `/service-videotron-bandung` | live | 5 FAQ + galeri 1 foto (Kodiklat) |
| `/layanan/instalasi-videotron` | live | 4 FAQ + galeri 3 foto |
| `/layanan/maintenance-videotron` | live | 4 FAQ + galeri 1 foto; isi paket/SLA masih **IN-6** |
| `/pengadaan-videotron` | live | H3 `running text` + `wall display`; dokumen legal disembunyikan (`IN-4`) |
| `/layanan/konsultasi-videotron` | live | lead magnet PDF diganti CTA WA (file belum ada) |
| `/area-layanan` | live | 9 H3 kota, tanpa estimasi respons (belum ada data) |
| `/kontak` | live | form penyusun pesan WA (tanpa backend), NAP **IN-3** |
| `/tentang` (B10b) | live | AboutPage + `mainEntity` |
| `/blog` + 2 artikel | live, artikel **`noindex`** | 937 & 925 kata; belum ada nama penulis |
| B2 `/sparepart`, B7 `/harga`, B8 `/proyek` | **BLOCKED** | IN-1 / IN-4 |
| C1–C3 (product schema, order WA) | **BLOCKED** | IN-1, IN-2 |
| D1–D3 (iklan, QA gate, laporan) | **BLOCKED** | IN-5 + ACC-3 |

### 1.3 `03-REKOMENDASI-TEKNIS` (T1–T12)

| Task | Status |
|---|---|
| T2 CTA `data-cta` | DONE — 0 anchor `#kontak`, 5 CTA bertag |
| T3 OG 1200×630 | DONE — 12 kartu; `og-home`/`og-instalasi` kini foto asli |
| T4 cross-link layanan | DONE — ≥2 link saudara per halaman di body |
| T5 `<main>` + aria | DONE — `main=1` di 10 URL |
| T6 navbar layanan | DONE — Service · Instalasi · Maintenance · Area · Kontak |
| T7 `/index` 301 | DONE |
| T9 `AboutPage.mainEntity` | DONE (sudah ada sebelum task) |
| T1 GTM/GA4 | **BLOCKED** — IN-5 |
| T8 HSTS `preload` | **BLOCKED** — butuh persetujuan tertulis pemilik |
| T10 indexing | **BLOCKED sebagian** — Bing/GSC/GBP/link `temankita.id` milik pemilik |
| T11 kedalaman konten | **BLOCKED** — IN-6 |
| T12 NAP | **BLOCKED** — IN-3 |

### 1.4 `04-FOTO-PROYEK` (F1–F7)

| Task | Status |
|---|---|
| F1 normalisasi aset | DONE — 25 foto → 84 berkas (67 webp + 17 jpg), 5,5 MB, EXIF/GPS hilang, dedupe 2 file |
| F4 image sitemap | DONE (cakupan galeri) — 5 `image:image`, semua 200 `image/webp`, cocok dengan `<img src>` |
| F5 galeri halaman layanan | DONE — instalasi 3, service 1, maintenance 1 (alt + width + height + lazy) |
| F6 OG dari foto asli | DONE — `og-home-foto.jpg`, `og-instalasi-foto.jpg` |
| F2 `/proyek`, F3 5 studi kasus, F7 paket GBP | **BLOCKED** — IN-4 |

---

## 2. Yang TIDAK bisa dikerjakan + kendalanya

| # | Task | Kendala | Yang dibutuhkan | Siapa |
|---|---|---|---|---|
| 1 | T1 / A4 / D1–D3 | Tidak ada container GTM & properti GA4. `tracking.js` sudah siap tapi sengaja **tidak ditautkan** (tanpa GTM ia tidak mengirim apa pun) | **IN-5**: `GTM-XXXXXXX` + GA4 property. Setelah itu: snippet + Consent Mode v2 `denied` + 4 event + DebugView | pemilik → infrabot |
| 2 | T12 / NAP `/kontak` & `/tentang` | Alamat, entitas legal, jam operasional, URL GBP belum ada. Saat ini hanya "Bandung, Jawa Barat" | **IN-3** + URL Maps panjang/`kgmid` | pemilik |
| 3 | T11 / paket & SLA maintenance | Frekuensi kunjungan, cakupan komponen, waktu respons belum ditetapkan. Tidak boleh dikarang | **IN-6** | pemilik |
| 4 | F2 /proyek, F3 studi kasus, F7 GBP | **Izin publikasi tertulis per klien** belum ada untuk 5 proyek (Pasteur, Kodiklat, Sudirman, Jakarta, Lembang). `izin_klien` = `TODO(IN-4)` di 27 baris manifest | **IN-4**: izin tertulis; khusus Kodiklat (klien diklat/instansi) perlu izin logo/instansi | pemilik |
| 5 | Foto OG per halaman (sisanya) | Belum ada foto yang mewakili **service, maintenance, area, kontak, tentang, pengadaan, konsultasi, blog** | Foto relevan per topik (bisa dari IN-4). Sementara tetap kartu brand 1200×630 — bukan logo | pemilik |
| 6 | A3 submit, A8, A9, T10 | Tidak ada akses GSC/Bing. `TXT` apex kosong → belum terverifikasi | **ACC-3** (atau TXT DNS via ACC-1) + request indexing | pemilik |
| 7 | T8 HSTS `preload` | Komitmen jangka panjang, sulit dibatalkan | Persetujuan tertulis + komitmen submit ke hstspreload.org | pemilik |
| 8 | B2 `/sparepart`, B7 `/harga`, C1–C3 | Tidak ada SKU, harga, stok, ongkir | **IN-1**, **IN-2** | pemilik |
| 9 | Artikel blog `index` | `02` §B11 mewajibkan `author` Person dengan nama nyata. Belum ada nama penulis | Nama penulis + `sameAs` (LinkedIn/profil). Tanpa itu artikel tetap `noindex` & di luar sitemap | pemilik → affiliate |
| 10 | B9 bukti proyek per kota (IN-7) | Belum ada bukti proyek per kota | **IN-7** | pemilik |
| 11 | Purge cache Cloudflare | Tidak ada token. Cache aset `immutable` 7 hari membuat **penggantian file di URL sama tidak terlihat** sampai TTL habis | **ACC-1** (atau terima nama file baru setiap rilis aset) | pemilik |
| 12 | Redirect `http://www` 1 hop | Origin menangani `http→https` lalu `www→apex` = 2 hop untuk skema itu | ACC-1 → satu Cloudflare Redirect Rule | pemilik → infrabot |

---

## 3. Temuan yang perlu koreksi di dokumen affiliate

| # | Dokumen | Temuan | Usulan |
|---|---|---|---|
| 1 | `04` §8 acceptance F1 | Perintah memakai `-match` yang di PowerShell **case-insensitive**, sehingga `[A-Z ]` menandai **semua** file lowercase (false positive) | Ganti ke `-cmatch`. Sudah dicatat di `evidence/F1-verify.txt` |
| 2 | `03` T9 | `AboutPage.mainEntity` **sudah ada** sejak commit `1167dcd` sebelum task dibuat | T9 bisa ditandai "no-op verified", bukan pekerjaan baru |
| 3 | `04` §4.3 F5 | Instruksi "setiap galeri diberi 1 link ke `/proyek`" bertabrakan dengan F2 yang BLOCKED → link akan 404 | Link ditahan + `TODO(F2)`. Mohon konfirmasi urutan: F2 dulu, baru link galeri |
| 4 | `04` §5.2 F4 | Image sitemap bergantung F1–F3, tetapi F3 BLOCKED. Entri contoh memakai URL `/proyek/*` yang belum ada | Sudah diimplementasi untuk 3 halaman layanan yang **memuat foto nyata**; entri `/proyek/*` menyusul |
| 5 | `03` T3 | Daftar 7 halaman, sedangkan situs kini 10 halaman berindeks | Dibuat 12 kartu (10 halaman + 2 artikel) agar tidak ada yang kembali memakai logo |
| 6 | `02` §atribut/klaim | Klaim "Konsultasi Gratis", "survei lokasi gratis", "diagnosa tanpa biaya" sudah diganti netral ("via WhatsApp" / "sebelum penawaran") | Mohon konfirmasi apakah pemilik ingin klaim gratis dipulihkan (butuh persetujuan tertulis) |
| 7 | `03` T3 / cache | Mengganti `og-home.jpg` di URL yang sama **tidak** mengubah preview WA/FB karena cache `immutable` 7 hari | Ke depan: rilis aset dengan nama berversi (`-v2`) atau purge via ACC-1 |

---

## 4. Verifikasi (bukti tersimpan)

| Kelompok | File bukti |
|---|---|
| A1 discovery | `evidence/A1-dns.txt`, `A1-origin.txt`, `A1-headers.txt`, `A1-http-matrix.txt`, `A1-assets.txt`, `A1-tags.txt`, `A1-access.txt` |
| T2–T9 | `evidence/T2-verify.txt` … `T9-verify.txt` |
| F1 | `evidence/F1-verify.txt`, `F1-exif.txt` |
| F4/F5/F6 | `evidence/F4-verify.txt`, `F5-verify.txt`, `F6-verify.txt` |
| Blocked | `evidence/F2-F3-F7-blocked.txt` |
| Review affiliate | `evidence/REVIEW-A/B/C-2026-12-21.txt` |

Commit terakhir: `2fe6c20` (docs+status) · `6e62686` (OG cache-bust) · `807158e` (foto+galeri+image sitemap) · `024f3ed` (T2–T9) · `9299531` (B3/B6/B11).
Semua sudah di `origin/main` dan di-pull ke `vm-landing`.

---

## 5. Keputusan yang saya minta dari affiliate

1. **B11**: artikel sekarang `noindex` karena belum ada nama penulis. Mohon putuskan: beri satu nama penulis nyata (+ `sameAs`) agar bisa `index`, atau biarkan `noindex` sampai ada.
2. **Klaim biaya**: tetap netral, atau pulihkan "gratis" setelah pemilik memberi konfirmasi tertulis?
3. **`/kontak`**: `02` menyebut opsi `noindex` sementara bila IN-3 belum ada dalam 2 minggu — ingin diterapkan sekarang atau tunggu?
4. **Urutan setelah IN-4 turun**: F2 hub dulu, atau 5 halaman studi kasus dulu? (F4 entri `/proyek/*` mengikuti keduanya.)
5. **Foto OG per halaman**: cukup 2 foto asli (home + instalasi) sampai ada foto per topik, atau perlu foto khusus untuk service/maintenance/area?
