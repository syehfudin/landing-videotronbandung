# Status kerja

Diperbarui oleh `infrabot` setiap task selesai. Jangan hapus baris; ubah status + tambah bukti.

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| A1 Discovery & peta repo | DONE | `discovery.md`; `evidence/A1-*` | Situs statis di shared hosting fresh.co.id (LiteSpeed) + Cloudflare; tanpa build step; sumber ditarik ke `site/` |
| A2 `www` 301 + HSTS | BLOCKED | `evidence/A1-http-matrix.txt` | `www` sudah resolve & jawab 200 (bukan NXDOMAIN); butuh ACC-1 (Redirect Rule) + ACC-2 (HSTS) |
| A3 robots + sitemap multi-URL | BLOCKED | `evidence/A1-robots.txt`, `A1-sitemap.xml` | robots/sitemap sudah ada (1 URL); update menunggu URL B1+ dan ACC-2 (upload) + ACC-3 (submit) |
| A4 GA4 + GTM + 4 event | BLOCKED | `evidence/A1-tags.txt`; `site/assets/tracking.js` | Tidak ada tag sama sekali; butuh IN-5/ACC-4. `tracking.js` sudah disiapkan (mapping `wa/call/wa_sparepart/form` + `sku`, `form_submit`+`form_name`) dan belum ditautkan sampai GTM ada. Wajib Consent Mode v2 default denied (tidak ada CMP) |
| A5 Header keamanan + kompresi | BLOCKED | `evidence/A1-headers.txt`; `site/.htaccess.proposed` | Kompresi br/gzip sudah aktif; HSTS absen. Draft `.htaccess.proposed` siap (HSTS tanpa `preload`), butuh ACC-2 + merge dengan `.htaccess` origin |
| A6 404 + normalisasi URL | BLOCKED | `evidence/A1-404.html`; `site/404.html`; `site/.htaccess.proposed` | 404 custom status benar tapi tanpa 3 link/WA; draft v2 siap. `/kontak/` → 404 (konfirmasi review affiliate); aturan `/path/`→301 dan `/index.html`→`/` sudah ditulis di `.htaccess.proposed`. Butuh ACC-2 |
| A7 Head hygiene + OG image | WIP | `site/index.html` (diff 13 baris) | `meta keywords` dihapus, `twitter:image` ditambah, title homepage dide-kannibalisasi jadi `Videotron Bandung - Teman Kita | LED, Instalasi, Service` (56 char) per review affiliate; foto 1200x630 masih IN-4; butuh ACC-2 |
| A8 Search Console + Bing | BLOCKED | `evidence/A1-dns.txt` | TXT/MX kosong, 0 meta verifikasi; butuh ACC-1 (TXT) atau ACC-2 (file) + ACC-3 |
| A9 Baseline GSC/PSI/crawl | BLOCKED | `evidence/A1-assets.txt` | Snapshot crawl/bobot sudah ada; ekspor GSC butuh ACC-3. PSI bisa jalan tanpa akses bila diminta |
| B1 `/service-videotron-bandung` | WIP | `site/service-videotron-bandung.html`; `site/sitemap.xml` | Halaman dibuat (1 H1, 3 JSON-LD valid: Service+FAQPage+Breadcrumb, CTA hero `wa`+`call`, 5 FAQ). Belum deploy (ACC-2); biaya menunggu IN-1; link masuk baru 2 (card + footer homepage), menunggu B7/B9/blog |
| B2 `/sparepart/` + SKU | BLOCKED | — | menunggu IN-1, IN-2 |
| B3 `/pengadaan-videotron` | TODO | — | butuh IN-4 untuk dokumen |
| B4 `/layanan/maintenance-videotron` | WIP | `site/layanan/maintenance-videotron.html` | Halaman dibuat: 6 cakupan pemeriksaan, 3 paket (isi `TODO(IN-6)`), SLA tanpa angka, format laporan, 4 FAQ. Schema Service+OfferCatalog+FAQPage+Breadcrumb valid. Belum deploy (ACC-2); angka paket/SLA menunggu IN-6 |
| B5 `/layanan/instalasi-videotron` | WIP | `site/layanan/instalasi-videotron.html` | Halaman dibuat: 6 lingkup, 5 tahap, struktur & keamanan, 4 FAQ. Galeri ditahan `TODO(IN-4)` (tanpa gambar placeholder). Schema Service+FAQPage+Breadcrumb valid. Belum deploy (ACC-2) |
| B6 `/layanan/konsultasi-videotron` | TODO | — | — |
| B7 `/harga-videotron-bandung` | BLOCKED | — | menunggu IN-1 |
| B8 `/proyek/` + 3 studi kasus | BLOCKED | — | menunggu foto + izin klien |
| B9 `/area-layanan` | WIP | `site/area-layanan.html` | 9 kota/kabupaten sebagai H3 + catatan geografis (tanpa estimasi waktu respons — `CONFIRM`), layanan terkait, schema LocalBusiness `@id` + `areaServed` 9 area + Breadcrumb. Bukti proyek per kota menunggu IN-7. Belum deploy (ACC-2) |
| B10 `/kontak` + `/tentang` | WIP | `site/kontak.html`; `site/assets/contact-form.js` | `/kontak` dibuat: WA utama+kedua, telepon, email, form (nama/WA/kebutuhan/pesan) yang menyusun pesan WA tanpa backend, `form_submit` tanpa PII. Alamat & jam `TODO(IN-3)` (schema belum `streetAddress`/`openingHours`). `/tentang` belum ada spesifikasi di `02` v1.1 |
| B11 Blog 2 artikel | TODO | — | — |
| C1 Product schema + Merchant Center | BLOCKED | — | menunggu IN-1, IN-2 |
| C2 Template SKU | BLOCKED | — | menunggu IN-1 |
| C3 Alur order WA + form | TODO | — | — |
| D1 Konversi iklan | TODO | — | setelah A4 |
| D2 QA gate | TODO | — | — |
| D3 Laporan bulanan | TODO | — | opsional |

## Blocker aktif

**Akses (blocking seluruh Grup A, dari `discovery.md` §5)**
- ACC-1 akses Cloudflare zone `videotronbandung.com` (DNS, Redirect Rules, SSL/TLS, purge cache) → A2, A3, A5, A8
- ACC-2 akses host deploy stack Docker/nginx (atau keputusan tetap memakai shared hosting fresh.co.id) → A3, A4, A5, A6, A7, deploy B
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
