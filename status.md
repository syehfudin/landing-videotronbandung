# Status kerja

Diperbarui oleh `infrabot` setiap task selesai. Jangan hapus baris; ubah status + tambah bukti.

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| A1 Discovery & peta repo | DONE | `discovery.md`; `evidence/A1-*` | Situs statis di shared hosting fresh.co.id (LiteSpeed) + Cloudflare; tanpa build step; sumber ditarik ke `site/` |
| A2 `www` 301 + HSTS | DONE | `evidence/REVIEW-B-2026-12-21.txt`; verifikasi 11:29Z | Live: `https://www.` → `301` apex, `http://` → `301` https (nginx origin, bukan Cloudflare Rule). Satu hop untuk `https://www`; `http://www` tetap 2 hop (bisa dirapikan lewat CF bila ACC-1 tersedia) |
| A3 robots + sitemap multi-URL | WIP | `site/sitemap.xml`; `evidence/REVIEW-B-2026-12-21.txt` | Repo 7 URL (semua halaman ada), live masih 4 URL → unggah bersamaan dengan deploy berikut. Submit GSC tetap butuh ACC-3 |
| A4 GA4 + GTM + 4 event | BLOCKED | `evidence/A1-tags.txt`; `site/assets/tracking.js` | Tidak ada tag sama sekali; butuh IN-5/ACC-4. `tracking.js` siap dan **sengaja belum ditautkan** (push tanpa GTM tidak mengirim data). Wajib Consent Mode v2 default denied (tidak ada CMP) |
| A5 Header keamanan + kompresi | DONE | `evidence/REVIEW-B-2026-12-21.txt`; verifikasi 11:29Z | Live: `Strict-Transport-Security: max-age=31536000; includeSubDomains`, `Permissions-Policy`, `nosniff`, `SAMEORIGIN`, `Referrer-Policy`; Brotli aktif. `preload` belum (butuh persetujuan pemilik) |
| A6 404 + normalisasi URL | DONE | `evidence/REVIEW-B-2026-12-21.txt`; verifikasi 11:29Z | Live: `/layanan/instalasi-videotron/` → `301` tanpa slash; `/index.html` → `301` `/`; URL acak → `404` halaman kustom. Versi lokal kustom 404 kini memuat 3 tautan + WA + footer |
| A7 Head hygiene + OG image | WIP | `site/index.html`; `evidence/REVIEW-B-2026-12-21.txt` | Live: `meta keywords` sudah tidak ada, title 56 char, meta homepage dipotong 159→131 char, klaim "gratis/tanpa biaya" dihapus. Sisa: `og:image` foto 1200×630 (IN-4) |
| A8 Search Console + Bing | BLOCKED | `evidence/A1-dns.txt` | TXT/MX kosong, 0 meta verifikasi; butuh ACC-1 (TXT) atau ACC-2 (file) + ACC-3 |
| A9 Baseline GSC/PSI/crawl | BLOCKED | `evidence/A1-assets.txt` | Snapshot crawl/bobot sudah ada; ekspor GSC butuh ACC-3. PSI bisa jalan tanpa akses bila diminta |
| B1 `/service-videotron-bandung` | DONE | live + `site/service-videotron-bandung.html` | Live 200, title 58/meta 110, 5 FAQ, schema Service+FAQPage+Breadcrumb valid, CTA hero `wa`+`call`. Section biaya menunggu IN-1 (tanpa klaim "gratis") |
| B2 `/sparepart/` + SKU | BLOCKED | — | menunggu IN-1, IN-2 |
| B3 `/pengadaan-videotron` | WIP | `site/pengadaan-videotron.html` | Dibangun: 6 lingkup, 3 jenis layar + H3 `running text` & `wall display` (masing-masing 1 paragraf 100+ kata), alur 5 langkah, FAQ 5, schema Service+FAQPage+Breadcrumb. Dokumen legal (`TODO(IN-4)`) dan tautan `/proyek` sengaja tidak ditayangkan. Meta memakai "penawaran tertulis" sampai IN-3 |
| B4 `/layanan/maintenance-videotron` | WIP | live + `site/layanan/maintenance-videotron.html` | Live 200. Perbaikan Review B: 3 placeholder "menyusul" dihapus (kartu paket kini tanpa janji angka), kalimat SLA dirapikan — **menunggu deploy**. Isi paket/SLA tetap menunggu IN-6 |
| B5 `/layanan/instalasi-videotron` | DONE | live + `site/layanan/instalasi-videotron.html` | Live 200, 4 FAQ, schema Service+FAQPage+Breadcrumb valid, footer kini identik dengan halaman lain. Galeri sengaja ditahan sampai IN-4 |
| B6 `/layanan/konsultasi-videotron` | WIP | `site/layanan/konsultasi-videotron.html` | Dibangun: 3 masalah, 4 bentuk konsultasi, 3 informasi awal, FAQ 4, schema Service+FAQPage+Breadcrumb. Lead magnet PDF diganti CTA "Diskusikan Kebutuhan via WhatsApp" (jangan minta kontak untuk file yang belum ada) |
| B7 `/harga-videotron-bandung` | BLOCKED | — | menunggu IN-1 |
| B8 `/proyek/` + 3 studi kasus | BLOCKED | — | menunggu foto + izin klien |
| B9 `/area-layanan` | WIP | `site/area-layanan.html` | Siap deploy: 9 H3 kota + catatan geografis (tanpa estimasi respons — `CONFIRM`), schema LocalBusiness `@id`+`areaServed`+Breadcrumb, footer identik. Live masih 404; bukti proyek per kota menunggu IN-7 |
| B10 `/kontak` + B10b `/tentang` | WIP | `site/kontak.html`; `site/tentang.html`; `site/assets/contact-form.js` | Siap deploy: `/kontak` (WA utama+kedua, telepon, email, form penyusun pesan WA tanpa backend, tanpa placeholder terlihat) dan `/tentang` (AboutPage+Organization `@id`+Breadcrumb, tanpa klaim sertifikasi/angka proyek). Live masih 404; alamat/jam menunggu IN-3 |
| B11 Blog hub + 2 artikel | WIP | `site/blog.html`; `site/blog/*.html` | Hub `/blog` indexable (schema Blog+Breadcrumb). Artikel 1 (937 kata) & 2 (925 kata) lengkap dengan tabel; keduanya **`noindex,follow`** dan **tidak masuk sitemap** karena belum ada penulis bernama (syarat E-E-A-T, 02 §B11). Tinggal: nama penulis + `author` Person → hapus noindex dan masukkan sitemap |
| C1 Product schema + Merchant Center | BLOCKED | — | menunggu IN-1, IN-2 |
| C2 Template SKU | BLOCKED | — | menunggu IN-1 |
| C3 Alur order WA + form | TODO | — | — |
| D1 Konversi iklan | TODO | — | setelah A4 |
| D2 QA gate | TODO | — | — |
| D3 Laporan bulanan | TODO | — | opsional |

## Blocker aktif

**Akses (blocking seluruh Grup A, dari `discovery.md` §5)**
- ACC-1 akses Cloudflare zone `videotronbandung.com` (DNS, Redirect Rules, SSL/TLS, purge cache) → A3 (TXT), A8, purge cache aset
- ACC-2 ✅ deploy sudah berjalan oleh pemilik: stack Docker/nginx live, 4 URL terverifikasi 2026-12-21 11:29Z. Halaman baru (`/kontak`, `/area-layanan`, `/tentang`) hanya perlu di-pull/di-recreate di host
- ACC-3 akses Google Search Console + Bing Webmaster → A3 submit, A8, A9
- ACC-4 akses GA4 + GTM (= IN-5) → A4, D1
- ACC-5 ✅ remote repo terpasang: `github.com/syehfudin/landing-videotronbandung` (branch `main`); deploy = stack Docker + nginx di repo, bukan cPanel

**Input pemilik**
- IN-1 daftar SKU + harga + stok
- IN-2 ongkir + ekspedisi
- IN-3 alamat/entitas legal + jam operasional
- IN-4 dokumen legal + foto proyek (termasuk foto OG 1200x630) + izin logo klien
- IN-5 akses GA4/GTM
- IN-6 isi SLA maintenance
- IN-7 bukti proyek per kota

## Log perubahan
| Tanggal | Task | Ringkasan |
|---|---|---|
| 2026-12-21 | — | Paket handoff dibuat (dokumen 00–02) |
| 2026-12-21 | A1 | Discovery selesai: stack statis + LiteSpeed/fresh.co.id + Cloudflare, tanpa build step, tanpa version control. Koreksi audit: `www` resolve 200 (bukan NXDOMAIN), kompresi br/gzip sudah aktif. Sumber ditarik ke `site/` (index, assets, 404, robots, sitemap); draft A6/A7 + `.htaccess.proposed` siap, belum di-deploy |
| 2026-12-21 | A4/A6/A7 | Tindak lanjut review affiliate v1.1: `01` A4 diperbaiki (cabang `wa_sparepart` + `sku`, listener `form_submit`/`form_name`), `site/assets/tracking.js` dibuat (belum ditautkan), title homepage diganti (de-kanibalisasi, 56 char) + og:title, atribut `data-cta/service/location` dipasang, aturan `/path/`→301 dan `/index.html`→`/` ditambahkan ke `nginx/default.conf` |
| 2026-12-21 | B1 | Halaman `/service-videotron-bandung` dibangun: hero 2 CTA, 6 gejala, 3 langkah, 5 komponen, troubleshooting 4 kasus, biaya `TODO(IN-1)` tanpa klaim gratis, 5 FAQ; schema Service+FAQPage+BreadcrumbList; nginx `try_files $uri $uri.html` + sembunyikan `.html`; homepage menaut + `@id` LocalBusiness; sitemap 2 URL |
| 2026-12-21 | B4/B5 | Halaman `/layanan/instalasi-videotron` dan `/layanan/maintenance-videotron` dibangun (masing-masing 4 FAQ, schema Service+FAQPage+Breadcrumb; maintenance + OfferCatalog 3 paket). Link masuk 3–4 halaman lain, sitemap 4 URL, footer lintas-halaman diperbarui. Paket/SLA menunggu IN-6, galeri menunggu IN-4 |
| 2026-12-21 | B9/B10 | Halaman `/area-layanan` (9 H3 kota, schema LocalBusiness `@id`+areaServed) dan `/kontak` (4 kanal kontak, form penyusun pesan WA via `contact-form.js`, schema LocalBusiness tanpa field IN-3) dibangun. Footer lintas-halaman distandardisasi, sitemap 6 URL, 0 link mati |
| 2026-12-21 | Review B | Tindak lanjut `evidence/REVIEW-B-2026-12-21.txt` + `02` v1.2: halaman `/tentang` (B10b) dibuat; navbar & footer **identik di 8 template** (7 halaman + 404); placeholder "menyusul"/"belum ditampilkan" dihapus; klaim "Konsultasi Gratis"/"survei gratis"/"tanpa biaya" diganti (homepage meta 159→131 char); sitemap 7 URL; A2/A5/A6 diverifikasi live |
| 2026-12-21 | B3/B6/B11 | Build lokal: `/pengadaan-videotron`, `/layanan/konsultasi-videotron`, hub `/blog` + 2 artikel (937 & 925 kata, `noindex` menunggu penulis). Footer 11 tautan identik di 13 template, sitemap 10 URL (artikel dikecualikan), 0 link mati, 0 placeholder/klaim biaya |
