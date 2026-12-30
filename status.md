# Status kerja

Diperbarui oleh `infrabot` setiap task selesai. Jangan hapus baris; ubah status + tambah bukti.

## Ringkasan live (snapshot terakhir)

| Item | Nilai | Dicek |
|---|---|---|
| Commit situs ter-deploy (`vm-landing`) | `bbadc7a` | 2026-12-30 20:02 WIB |
| URL 200 dari `urls.txt` | **21 / 21** | 2026-12-30 20:02 WIB |
| Sitemap | **22 URL · 43 gambar** | 2026-12-30 20:02 WIB |
| Footer identik | 1 hash (25 template) | 2026-12-30 20:02 WIB |

**Protokol wajib tiap task:** kerjakan → jalankan acceptance (lokal + live) → simpan `evidence/<ID>-verify.txt` → perbarui baris task **dan snapshot di atas** (commit + waktu cek) → commit/push → `git pull` di `vm-landing` → verifikasi live → catat di log. Status tidak boleh lebih baru dari verifikasi live, dan tidak boleh lebih lama dari pekerjaan.

**Ringkas keputusan:** selesai = A1/A2/A5/A6, B1/B3/B4/B5/B6/B9/B10/B10b, B2(kategori, bukan SKU)/B7/B8, T2–T7/T9, F1/F4/F5/F6/F1b/F8/F5b/F6b/F4b, O1–O3. Menunggu input/akses = IN-1 (SKU & harga), IN-3 (NAP), IN-4 (foto topik baru), IN-5/ACC-4 (GTM), ACC-1 (Cloudflare purge/1-hop), ACC-3 (GSC/Bing), nama penulis (artikel), O4 (siap, menunggu perintah).

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| EMAIL Kontak Videotron Bandung | DONE | [Verifikasi](evidence/EMAIL-verify.txt) | 36 referensi di 25 template, termasuk 3 mailto dan 3 referensi JSON-LD. Tidak ada alamat lama. Tautan email diuji pada lebar 320–1280 px. Chromium 360×800, satu uji live tanpa pihak ketiga, LCP 668 ms, CLS 0, estimasi INP sesi buka/tutup menu 24 ms. INP p75 lapangan belum tersedia untuk rilis ini. |
| PALET V-Piksel | DONE | [Verifikasi](evidence/PALET-verify.txt) · [390 px](evidence/PALET-390.png) · [1280 px](evidence/PALET-1280.png) · [Kontak](evidence/PALET-cta.png) | 25 template memuat kedua CSS baru. Kontras tombol putih di biru 7,04:1 dan navy di sian 9,67:1. Chromium 360×800, satu uji live tanpa pihak ketiga, LCP 508 ms, CLS 0, estimasi INP sesi buka/tutup menu 16 ms. INP p75 lapangan belum tersedia untuk rilis ini. |
| LOGO V-Piksel | DONE | [Verifikasi](evidence/LOGO-verify.txt) · [360 px](evidence/LOGO-360.png) · [1280 px](evidence/LOGO-1280.png) · [Footer](evidence/LOGO-footer.png) | 50 logo pada 25 template, 24 HTTP 200 dan 1 uji HTTP 404. SVG dan favicon cocok dengan sumber deploy. Chromium 360×800, satu uji live tanpa pihak ketiga, LCP 576 ms, CLS 0, estimasi INP sesi buka/tutup menu 32 ms. INP p75 pengguna belum tersedia untuk rilis ini. Pada 320 px bagian teks beranda melebar 35 px sebelum dan sesudah perubahan. |
| A1 Discovery & peta repo | DONE | `discovery.md`; `evidence/A1-*` | Situs statis di shared hosting fresh.co.id (LiteSpeed) + Cloudflare; tanpa build step; sumber ditarik ke `site/` |
| A2 `www` 301 + HSTS | DONE | `evidence/REVIEW-B-2026-12-21.txt`; verifikasi 11:29Z | Live: `https://www.` → `301` apex, `http://` → `301` https (nginx origin, bukan Cloudflare Rule). Satu hop untuk `https://www`; `http://www` tetap 2 hop (bisa dirapikan lewat CF bila ACC-1 tersedia) |
| A3 robots + sitemap multi-URL | DONE (kecuali submit) | `site/sitemap.xml`; `evidence/S4-verify.txt` | Live **21 URL + 40 gambar**, semua `image:loc` 200. Submit ke GSC/Bing tetap **BLOCKED (ACC-3)** |
| A4 GA4 + GTM + 4 event | BLOCKED | `evidence/A1-tags.txt`; `site/assets/tracking.js` | Tidak ada tag sama sekali; butuh IN-5/ACC-4. `tracking.js` siap dan **sengaja belum ditautkan** (push tanpa GTM tidak mengirim data). Wajib Consent Mode v2 default denied (tidak ada CMP) |
| A5 Header keamanan + kompresi | DONE | `evidence/REVIEW-B-2026-12-21.txt`; verifikasi 11:29Z | Live: `Strict-Transport-Security: max-age=31536000; includeSubDomains`, `Permissions-Policy`, `nosniff`, `SAMEORIGIN`, `Referrer-Policy`; Brotli aktif. `preload` belum (butuh persetujuan pemilik) |
| A6 404 + normalisasi URL | DONE | `evidence/REVIEW-B-2026-12-21.txt`; verifikasi 11:29Z | Live: `/layanan/instalasi-videotron/` → `301` tanpa slash; `/index.html` → `301` `/`; URL acak → `404` halaman kustom. Versi lokal kustom 404 kini memuat 3 tautan + WA + footer |
| A7 Head hygiene + OG image | WIP | `site/index.html`; `evidence/REVIEW-B-2026-12-21.txt` | Live: `meta keywords` sudah tidak ada, title 56 char, meta homepage dipotong 159→131 char, klaim "gratis/tanpa biaya" dihapus. Sisa: `og:image` foto 1200×630 (IN-4) |
| A8 Search Console + Bing | BLOCKED | `evidence/A1-dns.txt` | TXT/MX kosong, 0 meta verifikasi; butuh ACC-1 (TXT) atau ACC-2 (file) + ACC-3 |
| A9 Baseline GSC/PSI/crawl | BLOCKED | `evidence/A1-assets.txt` | Snapshot crawl/bobot sudah ada; ekspor GSC butuh ACC-3. PSI bisa jalan tanpa akses bila diminta |
| B1 `/service-videotron-bandung` | DONE | live + `site/service-videotron-bandung.html` | Live 200, title 58/meta 110, 5 FAQ, schema Service+FAQPage+Breadcrumb valid, CTA hero `wa`+`call`. Section biaya menunggu IN-1 (tanpa klaim "gratis") |
| B2 `/sparepart` + 2 kategori | **DONE** | `evidence/S1-verify.txt`, `S2-verify.txt`, `S3-verify.txt` | 3 halaman live: hub + videotron + control-system. 0 `Rp <angka>`, 0 klaim "resmi/termurah/terbaik", 0 `Product`/`Offer`, "Bandung" tidak ada di title. Merek Unilumin/Lampro & Colorlight/Magnimage di H3/isi, bukan title. SKU per produk tetap **BLOCKED (S5/S6, harga satuan)** |
| B3 `/pengadaan-videotron` | WIP | `site/pengadaan-videotron.html` | Dibangun: 6 lingkup, 3 jenis layar + H3 `running text` & `wall display` (masing-masing 1 paragraf 100+ kata), alur 5 langkah, FAQ 5, schema Service+FAQPage+Breadcrumb. Dokumen legal (`TODO(IN-4)`) dan tautan `/proyek` sengaja tidak ditayangkan. Meta memakai "penawaran tertulis" sampai IN-3 |
| B4 `/layanan/maintenance-videotron` | WIP | live + `site/layanan/maintenance-videotron.html` | Live 200. Perbaikan Review B: 3 placeholder "menyusul" dihapus (kartu paket kini tanpa janji angka), kalimat SLA dirapikan — **menunggu deploy**. Isi paket/SLA tetap menunggu IN-6 |
| B5 `/layanan/instalasi-videotron` | DONE | live + `site/layanan/instalasi-videotron.html` | Live 200, 4 FAQ, schema Service+FAQPage+Breadcrumb valid, footer kini identik dengan halaman lain. Galeri sengaja ditahan sampai IN-4 |
| B6 `/layanan/konsultasi-videotron` | WIP | `site/layanan/konsultasi-videotron.html` | Dibangun: 3 masalah, 4 bentuk konsultasi, 3 informasi awal, FAQ 4, schema Service+FAQPage+Breadcrumb. Lead magnet PDF diganti CTA "Diskusikan Kebutuhan via WhatsApp" (jangan minta kontak untuk file yang belum ada) |
| B7 `/harga-videotron-bandung` | **DONE** | `evidence/B7-verify.txt` | Live 200, `index,follow`, 0 angka Rupiah, 0 "termurah/terbaik", 1 H1, title 45 / meta 143, schema Service+FAQPage+Breadcrumb (tanpa Offer). Kalimat wajib kebijakan harga tayang |
| B8 `/proyek` + 6 studi kasus | **DONE** | `evidence/B8-verify.txt` | Hub + 6 studi kasus live (pasteur, kodiklat, sudirman, lembang, jakarta, video-wall). Schema CollectionPage+ItemList / CreativeWork+ImageObject. Tanpa nama klien ("kawasan Kodiklat" sebagai lokasi). Foto pylon `8cd240ae` tidak dipakai. Ukuran/pitch/tahun tidak dikarang |
| B9 `/area-layanan` | WIP | `site/area-layanan.html` | Siap deploy: 9 H3 kota + catatan geografis (tanpa estimasi respons — `CONFIRM`), schema LocalBusiness `@id`+`areaServed`+Breadcrumb, footer identik. Live masih 404; bukti proyek per kota menunggu IN-7 |
| B10 `/kontak` + B10b `/tentang` | WIP | `site/kontak.html`; `site/tentang.html`; `site/assets/contact-form.js` | Siap deploy: `/kontak` (WA utama+kedua, telepon, email, form penyusun pesan WA tanpa backend, tanpa placeholder terlihat) dan `/tentang` (AboutPage+Organization `@id`+Breadcrumb, tanpa klaim sertifikasi/angka proyek). Live masih 404; alamat/jam menunggu IN-3 |
| B11 Blog hub + 2 artikel | WIP | `site/blog.html`; `site/blog/*.html` | Hub `/blog` indexable (schema Blog+Breadcrumb). Artikel 1 (937 kata) & 2 (925 kata) lengkap dengan tabel; keduanya **`noindex,follow`** dan **tidak masuk sitemap** karena belum ada penulis bernama (syarat E-E-A-T, 02 §B11). Tinggal: nama penulis + `author` Person → hapus noindex dan masukkan sitemap |
| C1 Product schema + Merchant Center | BLOCKED | — | menunggu IN-1, IN-2 |
| C2 Template SKU | BLOCKED | — | menunggu IN-1 |
| C3 Alur order WA + form | TODO | — | — |
| D1 Konversi iklan | TODO | — | setelah A4 |
| D2 QA gate | TODO | — | — |
| D3 Laporan bulanan | TODO | — | opsional |

## Rekomendasi teknis `03-REKOMENDASI-TEKNIS.md` (T1–T12)

Commit deploy: **`024f3ed`** (dipush ke `origin/main`, di-pull + `docker compose restart web` di `vm-landing`).

| Task | Prioritas | Status | Bukti | Catatan |
|---|---|---|---|---|
| T1 GTM + GA4 + tautkan `tracking.js` | P0 | **BLOCKED** | `evidence/REVIEW-C-2026-12-21.txt` (gtag/GTM/dataLayer = 0) | Butuh **IN-5** (container GTM). Snippet + Consent Mode v2 hanya bisa ditulis setelah ID ada; `tracking.js` siap dan sengaja belum ditautkan |
| T2 CTA tanpa `data-cta` | P0 | **DONE** | `evidence/T2-verify.txt` — 0 anchor `#kontak`, 5 `data-cta` (`wa/kontak/nav`, `wa/service/hero`, `wa/instalasi/mid`, `wa/kontak/mid` ×2) | Hero + "Minta Survei Lokasi" kini langsung ke WhatsApp, bukan anchor |
| T3 `og:image` 1200×630 per halaman | P1 | **DONE** | `evidence/T3-verify.txt` — 10 halaman `og-home/service/instalasi/maintenance/pengadaan/konsultasi/area/kontak/tentang/blog` + 2 artikel memakai `og-artikel-*`, semua `1200x630 image/jpeg` 28–51 KB, HTTP 200 | Dibuat dengan template brand (teks di area aman). TODO(IN-4) dihapus; foto proyek nanti tinggal menimpa `og-instalasi`/`og-home` |
| T4 Cross-link kontekstual antar layanan | P1 | **DONE** | `evidence/T4-verify.txt` — tiap halaman layanan punya 2 link saudara di body (footer dikecualikan) | Anchor deskriptif: "jasa instalasi videotron Bandung", "kontrak maintenance videotron", "maintenance berkala setelah instalasi", "service & perbaikan videotron", "perbaikan darurat videotron". Maintenance→`/sparepart` ditunda sampai B2 |
| T5 Landmark `<main>` + aria | P2 | **DONE** | `evidence/T5-verify.txt` — `main=1` di 10 URL, `aria-label` nav + footer | `<main id="main">` membungkus breadcrumb+sections; 404 juga punya |
| T6 Navbar halaman layanan | P2 | **DONE** | `evidence/T6-verify.txt` — navbar 10 halaman: Service · Instalasi · Maintenance · Area Layanan · Kontak · WhatsApp; 0 anchor `/#layanan` | Opsi B (3 link langsung) dipilih; breadcrumb tetap memakai `/#layanan` kontekstual |
| T7 `/index` → 301 | P3 | **DONE** | `evidence/T7-verify.txt` — `/index` 301 → `/`, `/index.html` 301 → `/`, `/` 200 | Aturan `location = /index` di `nginx/default.conf`; container di-restart agar konf memuat |
| T8 HSTS `preload` | P3 | **BLOCKED** | — | Butuh **persetujuan tertulis pemilik** untuk submit ke hstspreload.org (sulit dibatalkan). Header saat ini `max-age=31536000; includeSubDomains` |
| T9 `AboutPage.mainEntity` | P3 | **DONE** | `evidence/T9-verify.txt` — `mainEntity.@id = https://videotronbandung.com/#localbusiness` | Sudah ada sejak `1167dcd`; diverifikasi live, bukan perubahan baru |
| T10 Percepatan indexing | P1 | **BLOCKED** (sebagian) | `evidence/REVIEW-C-2026-12-21.txt` | Bagian `infrabot` yang bisa: `lastmod` sitemap hanya diubah saat konten berubah (dipatuhi), artikel B11 dibuat. Sisa butuh pemilik/akses: submit Bing & GSC, request indexing, link dari `temankita.id`, isi GBP |
| T11 Kedalaman konten komersial | P2 | **BLOCKED** | — | Butuh **IN-6** (isi paket & SLA maintenance). Sub-bagian instalasi/tentang bisa dikerjakan tanpa IN-6, tetapi tidak menutup acceptance ≥700 kata → ditandai BLOCKED |
| T12 NAP `/kontak` & `/tentang` | P1 | **BLOCKED** | `TODO(IN-3)` di 2 halaman | Butuh **IN-3** (alamat/entitas legal, jam operasional, GBP) sebelum mengisi schema `streetAddress`/`openingHoursSpecification` |

## Dokumentasi foto proyek `04-FOTO-PROYEK.md` (F1–F7)

Commit: **`807158e`** (aset + galeri + image sitemap), **`6e62686`** (nama OG baru untuk menembus cache).

| Task | Prioritas | Status | Bukti | Catatan |
|---|---|---|---|---|
| F1 Normalisasi aset | P0 | **DONE** | `evidence/F1-verify.txt`, `evidence/F1-exif.txt` | 25 foto unik (2 duplikat dibuang) → **84 berkas / 5,5 MB**: `.webp` 67 (1600/1200/600) + `.jpg` 17 (OG 1200×630). Nama lowercase-hyphen, 0 file >200 KB, EXIF/GPS **hilang** (sharp re-encode). Kodiklat hanya 1200+600 sesuai audit resolusi |
| F2 `/proyek` hub | P0 | **BLOCKED** | `evidence/F2-F3-F7-blocked.txt` | **IN-4**: izin publikasi tertulis per klien. Live `/proyek` = 404 |
| F3 5 halaman studi kasus | P1 | **BLOCKED** | sama | IN-4 + ukuran/pitch/tahun `TODO(IN-4)`. Tidak ada halaman per-lokasi (doorway) |
| F4 Image sitemap | P0 | **DONE (cakupan galeri)** | `evidence/F4-verify.txt` | 5 `image:image` pada 3 halaman yang benar-benar menampilkan foto; semua `image:loc` 200 + `Content-Type: image/webp`; tiap `image:loc` cocok dengan `<img src>` halamannya. Entri `/proyek/*` menyusul setelah F2/F3 |
| F5 Galeri di halaman layanan | P2 | **DONE** | `evidence/F5-verify.txt` | instalasi 3 foto, service 1, maintenance 1; semua punya `alt`, `width`, `height`, `loading="lazy"`. Tautan `/proyek` sengaja **belum** dipasang (target 404) — `TODO(F2)` di HTML |
| F6 OG dari foto asli | P1 | **DONE** | `evidence/F6-verify.txt` | `og-home-foto.jpg` (crop Pasteur, 69.598 B) & `og-instalasi-foto.jpg` (crop Sudirman, 70.616 B). Nama baru dipakai karena `og-home.jpg` lama masih tersaji dari cache `immutable` Cloudflare (butuh ACC-1 untuk purge) |
| F7 Paket GBP 10 foto | P2 | **BLOCKED** | `evidence/F2-F3-F7-blocked.txt` | Butuh izin klien sebelum dipakai di kanal eksternal |

Aset siap pakai: `site/assets/proyek/{bandung-pasteur,bandung-kodiklat,bandung-sudirman,jakarta,lembang-floating-market,kolase}/`. File mentah `foto_project/` **di-gitignore** (berat + EXIF GPS), turunan ada di repo.

### Lanjutan dari `LAPORAN-AFFILIATE-2026-12-22.md` (F1b–F8) — commit `0c0c1c0`

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| F1b 4 file baru | **DONE** | `evidence/F1b-verify.txt` | Paket sosial `kolase-auditorium-01` (1600/1200) + `kolase-event-01` (1600/1200) di `seo/sosial/` — **tidak** disajikan situs (kolase event: jangan untuk situs). `service-lapangan-01` → 1600/1200/600 + OG crop. **`...8cd240ae.jpg` tidak diproses** (nama/alamat/telepon klien): 0 file dilarang di `site/assets` |
| F8 ekstraksi panel | **DONE** | `evidence/F8-verify.txt` | 3 panel dari `kolase-auditorium` (gutter terdeteksi: kolom 1426–1453; baris kiri 1255–1318; kanan 965–992 & 1901–1928) → `auditorium-01` teknisi di tangga, `02` wiring/rangka, `03` layar final menyala, masing-masing 1600/1200/600 (native 1369 px, tanpa upscale) |
| F6b OG v2 | **DONE** | `evidence/F6b-verify.txt` | `og-service-v2.jpg` (service lapangan, 68.980 B), `og-tentang-v2.jpg` (panel 01, 59.675 B), `og-area-v2.jpg` (panel 03, 53.097 B) — semua 200 `image/jpeg`. **Nama baru, tidak menimpa**; berkas lama tetap ada |
| F5b galeri `/service` | **DONE** | `evidence/F4b-verify.txt` | Galeri kini 2 foto (Kodiklat 01 + service lapangan 01); alt/width/height/lazy lengkap |
| F4b image sitemap | **DONE** | `evidence/F4b-verify.txt` | `image:image` 5 → **6**; semua `image:loc` 200 `image/webp`; entri baru cocok dengan `<img src>` halaman `/service-videotron-bandung` |
| F2/F3/F7 | **BLOCKED** | `evidence/F2-F3-F7-blocked.txt` | tetap IN-4 (izin tertulis per klien) |

## Koreksi `05-KOREKSI-RUNNING-TEXT.md` (R1, W1–W4) — commit `c1a9e87`

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| R1 hapus klaim running text | **DONE** | `evidence/R1-verify.txt` | 14 kemunculan di **5 file** (bukan 7 seperti di dokumen) → **0** di `site/` dan **0 di live** untuk `/`, `/pengadaan-videotron`, `/tentang`, `/area-layanan`, artikel pitch. Kartu "Running Text" diganti **"Sparepart & Komponen"** (link ke `/service-videotron-bandung`, bukan `/sparepart`); centang "Wall Display & Running Text" → "Video Wall multi-panel". Grid layanan tetap **6 kartu** |
| W1 aset video wall | **DONE** | `evidence/W1-verify.txt`, `W1-exif.txt` | 2 JPG → 8 berkas: `video-wall-01/02` × (1600/1200/600 webp + og.jpg). 12–91 KB, EXIF hilang, nama lowercase-hyphen |
| W2 OG + galeri H2 | **DONE** | `evidence/W2-verify.txt` | `og-videowall.jpg` (81.541 B, nama **baru**, tidak menimpa) dipakai `og:image` `/layanan/instalasi-videotron`; H2 **Video wall** + 2 `<img>` (`alt` verbatim dari 05 §4, `width`/`height`, `loading="lazy"`), live 200 `image/webp` |
| W3 image sitemap | **DONE** | `evidence/W3-verify.txt` | `image:image` 6 → **8** (2 entri video wall di URL `/layanan/instalasi-videotron`); semua `image:loc` 200 `image/webp` |
| W4 3 file DNG | **BLOCKED(DNG)** | 3 file: `PXL_20240509_080008200.dng`, `PXL_20240509_130208854.dng`, `PXL_20240509_130219102.dng` | RAW tidak bisa diproses tanpa konverter (tidak ada darktable/Adobe/libraw; ImageMagick tidak terpasang). **Tidak dipaksa.** Mohon pemilik ekspor JPEG dari Google Photos/kamera ke `foto_project/Videowall/` |

Catatan tambahan: `video-wall-01-og.jpg` tetap tersimpan di `site/assets/proyek/video-wall/` (sesuai `05` §4); `og-videowall.jpg` adalah salinan crop yang dipakai halaman. Galeri H3 "Wall display" di `/pengadaan-videotron` belum diisi foto (di luar W1–W3) — siap memakai `video-wall-02-1200.webp` bila diminta.

## Operasional konten `07-OPERASIONAL-KONTEN.md` (O1–O5) — commit `16bba60`

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| O1 kartu homepage | **DONE** | `evidence/O1-verify.txt` | Kartu `Controller & Playlist` → **`Operasional Konten & Playlist`** (copy §2.1 apa adanya), link ke `/layanan/maintenance-videotron#operasional-konten`. Live: 1 kemunculan, 0 "Controller & Playlist", 0 klaim terlarang, kartu tetap 6 |
| O2 H2 + anchor maintenance | **DONE** | `evidence/O2-verify.txt` | `<h2 id="operasional-konten">` + paragraf + 4 bullet + CTA `wa/maintenance/mid`, ditempatkan setelah "Apa yang dicek" sebelum "Pilihan paket". Live: id=1, H2=8, H1=1 |
| O3 baris lingkup pengadaan | **DONE** | `evidence/O3-verify.txt` | 1 baris `<li>Operasional konten: …</li>` di dalam section lingkup (bukan section baru). Live: 1, tanpa klaim terlarang |
| O4 paragraf pembeda control-system | **DONE** | `evidence/O4-verify.txt` | Paragraf §2.4 tayang (hardware vs layanan cloud) + link anchor; live: 1 frasa, 1 link, 0 klaim terlarang. Commit `c9bb78d` |
| O5 artikel software operator | **BLOCKED** | — | Menunggu nama penulis nyata (sama dengan B11 D1) |

Aturan yang dipatuhi: **tidak** membuat `/layanan/operasional-konten` (live = 404), **tidak** menulis "aman/cepat/teraman/tercepat/tanpa batas/cloud terbaik" di copy baru. Catatan: "jalur tercepat" pada `/kontak` adalah copy `02` B10 yang sudah ada sebelumnya, bukan bagian O1–O3.

## Lanjutan visual & QA (W5–W8, D2)

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| D2 QA gate per template | **DONE** | `evidence/D2-qa.csv`, `evidence/D2-verify.txt` | 16 URL mewakili semua template: status **16/16 200**, canonical self **16/16**, H1=1 **16/16**, JSON-LD invalid **0**, klaim terlarang **0**, robots index **16/16**, **48 link internal unik → 0 × 404**. Perbaikan selama gate: "jalur tercepat" → "jalur utama" (/kontak); `email_off` level body di 24 template agar Cloudflare tidak mengubah email menjadi `/cdn-cgi/l/email-protection` (404). Commit `729c208` |
| W8 foto bukti homepage + LCP | **DONE** | `evidence/W8-verify.txt` | Foto Pasteur di section "Bukti pekerjaan" (bawah fold) dengan `loading="lazy"`, tanpa `fetchpriority`; 0 gambar eager. **LCP 0,95 s** (Lighthouse mobile, simulate throttling) — PSI publik 429 (kuota IP). Image sitemap 42 → **43**. Commit `77718ac` |
| W7 foto di tentang & area | **DONE** | `evidence/W7-verify.txt` | `/tentang` → `auditorium-01-1200` (alt sesuai perintah); `/area-layanan` → `auditorium-03-1200`. `auditorium-02-*` (3 berkas) **dihapus** agar tidak orphan (live 404). Image sitemap 41 → **42**. Commit `c6c5792` |
| W6 OG per halaman | **DONE** | `evidence/W6-verify.txt` | Instalasi → `og-instalasi-foto.jpg` (Sudirman, 70.616 B); Pengadaan → `og-videowall.jpg` (81.541 B); alt diperbarui; keduanya 200 image/jpeg. Commit `a2a7a8f` |
| W5 foto wall display di pengadaan | **DONE** | `evidence/W5-verify.txt` | `video-wall-02-1200` di bawah H3 Wall display; alt/width/height/lazy lengkap; image sitemap 40 → **41**. Commit `dada696` |

## Audit navbar & layout `10-AUDIT-NAVBAR-LAYOUT.md` (N1–N3, L1, L2, M1)

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| N1 aria-current + gaya aktif | **DONE** | `evidence/N1-verify.txt` | `aria-current="page"` tepat **1** di semua halaman yang punya item nav; `/` dan `/tentang` = 0 (tidak ada item nav — Tentang footer-only sesuai 10 §N3). Gaya: warna `--text` + garis bawah `--brand`; dropdown juga disorot |
| L2 paragraf utama `--text` 1rem | **DONE** | `evidence/L2-verify.txt` | `p{color:var(--text);font-size:1rem}`; `.muted`, `.section__head p`, `.card p`, `.cta p`, `figcaption` tetap muted |
| L1 tabel bergaya | **DONE** | `evidence/L1-verify.txt` | `.table-wrap` di `extra.css` (border, padding, header `--surface-2`, scroll sentuh); 3 halaman uang: `table-wrap=1`, inline `overflow-x:auto` = **0** |
| N2+N3 dropdown & link uang di navbar | **DONE** | `evidence/N2-N3-verify.txt` | Dropdown native `<details>` berisi 5 layanan; **Harga** & **Blog** masuk navbar; `/#layanan` di navbar = **0**; breakpoint hamburger dinaikkan ke **820px** (bagian dari N5, agar navbar 11 item tidak meluber) |
| M1 CTA hero `/proyek`,`/tentang`,`/blog` | **DONE** | `evidence/M1-verify.txt` | 1 CTA dekat H1 masing-masing: proyek `wa/proyek/hero`, tentang `wa/kontak/hero`, blog `wa/blog/hero`; copy sesuai §3, 0 klaim terlarang |

Catatan teknis: perubahan CSS tidak terlihat di URL lama karena header `immutable` Cloudflare → semua template kini memuat `style.css?v=20261222b` dan `extra.css?v=20261222b`. Purge URL tanpa versi tetap butuh ACC-1.

Belum dikerjakan (di luar batch ini): N4 (aria-expanded), N5 lanjutan/verifikasi visual, N6, L3, L4, L5, L7, M2.

## Pasca REVIEW-D — Navbar Opsi A (videotron + temankita)

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| Opsi A videotron | **DONE** | `evidence/NAV-OPSI-A.txt` + 6 screenshot | Navbar: `Layanan ▾` (details, 5 layanan) · Sparepart · Harga · Proyek · Area Layanan · Kontak · WhatsApp = **6 tautan + tombol**, muat di 1024/1280/1440. **Blog keluar dari navbar** (tetap di footer). `/#layanan` = 0, `aria-current` tetap 1/halaman. Commit `c1f651e` |
| Panel mobile scroll | **DONE** | `evidence/nav-open-360x740.png` | `.nav__links{max-height:calc(100vh - 68px);overflow-y:auto}` di `extra.css`; panel terbuka 360×740 menampilkan semua item + WhatsApp tanpa terpotong |
| Temankita pola sama | **DONE** | `evidence/temankita-nav-*.png` + `NAV-OPSI-A.txt` | `Layanan ▾` (6 layanan) · Area Layanan · Tentang · Kontak · WhatsApp; max-height panel ditambahkan; CSS `?v=20261222b`. Commit `5a8bd69` (repo `landing-temankita`) |
| Fix huruf anomali /kontak | **DONE** | `evidence/KONTAK-FIX.txt`, `kontak-top-1280.png` (sebelum), `kontak-top-1280-fixed.png` (sesudah) | Teks literal `` `n `` di `<head>` bocor ke `<body>` dan tampil di atas header; dihapus. Text node pertama kini "Layanan". Commit `2efb23a` |
| Favicon PNG (dua situs) | **DONE** | `evidence/Favicon-setup.txt` | Sumber `favicon.png` tetap di **root repo** (ter-track, identik dengan aset); aset teroptimasi di `site/assets/`.  `favicon.png` (Teman Kita cube) → turunan 32/180/192; semua halaman memakai `rel="icon"` ×3 + `apple-touch-icon`, **0 data-URI** (videotron 24 template, temankita 11). Live 200 `image/png`. Versi hash `?v=` mengikuti pola cache-bust. Commit `8f26a8f` / temankita `4ac47b1` |
| Verifikasi screenshot | **DONE** | `nav-1024/1280/1440/360x740.png`, `nav-dropdown-1280.png`, `nav-open-360x740.png`, `temankita-nav-*` (6) | Diambil via Chrome CDP + `Emulation.setDeviceMetricsOverride` (Chrome headless biasa mengunci lebar ≥500 px) |

Tidak diubah: title/meta/H1 (title home & H1 diverifikasi sama), breadcrumb, footer (1 hash, 11 link), dan task DONE sebelumnya.

## Pasca REVIEW-E — GAP 2, GAP 3, D2b

| Item | Status | Bukti | Catatan |
|---|---|---|---|
| GAP 2 CSP Cloudflare Insights | **DONE** | `evidence/GAP2-CSP-verify.txt` | `script-src` + `https://static.cloudflareinsights.com`, `connect-src` + `https://cloudflareinsights.com`; nginx di-restart. Uji CDP: **0 CSP violation** di console. (Analytics tetap gagal di lingkungan uji karena DNS diblokir — error jaringan, bukan CSP.) Commit `0ff5281` |
| GAP 3 dropdown klik luar / Escape | **DONE** | `evidence/GAP3-dropdown-verify.txt` | `main.js`: tutup saat klik di luar, klik tautan dropdown, dan **Escape** (fokus kembali ke summary). Uji CDP: `open=false` pada kedua kasus. `main.js?v=20261222e`. Commit `3bd3647` |
| GAP 4 / D2b performa pasca-GTM | **DONE** | `evidence/D2b-verify.txt` | Lighthouse mobile 360×740: beranda **LCP 0,94 s** · layanan **2,02 s** · sparepart **2,03 s** · proyek **2,02 s**; **CLS 0** semua. Semua ≤ 2,5 s |
| GAP 1 GA4 Event tags | **SERAHKAN PEMILIK** | `REVIEW-E` §GAP1 | Tag GTM **tidak disentuh**. Butuh akses container untuk 4 Custom Event trigger + 4 GA4 Event tag |

Tidak diubah: title/meta/H1, footer, struktur navbar (Layanan▾ + 5 tautan + WA), dan GTM tag di UI.

## Deploy GTM & nginx (G1–G3)

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| G2 security.txt 403 | **DONE** | `evidence/G2-verify.txt` | `location ^~ /.well-known/ { try_files $uri =404; }` sebelum deny dotfile; nginx -t OK; container **restart**. Live: security.txt **200**, robots/sitemap 200, `/.git/config` 403, `..%2fetc/passwd` 400. Commit `374d611` + `25f9f8e` (newline) |
| G3 favicon.ico 404 | **DONE** | `evidence/G3-verify.txt` | `location = /favicon.ico { try_files /assets/favicon-32.png =404; }`; origin **200 image/png 2.217 B**; edge tanpa query masih 404 karena cache negatif lama (dengan `?cb=` 200) — purge butuh ACC-1. Commit `008a798` |
| G1b sisa ID lama | **DONE** | `evidence/G1b-verify.txt` | `GTM-N2G3BBMV` di komentar + iframe noscript 24 template → `GTM-P62TP63W`. Lokal/host/live: N2G3BBMV = **0**, P62TP63W = **49** (24×2 + 1 loader). Tidak ada bump `?v=` (tidak ada aset berubah). Commit `f22235c` |
| G1 container GTM | **DONE** | `evidence/G1-verify.txt` | Loader `12 §9` dipakai verbatim; `GTM-P62TP63W` = 1, `GTM-N2G3BBMV` = 0; `gtag(consent,default)` dipertahankan; `gtm.js?v=20261228a` di **24/24** template (404 ikut), 0 sisa v=20261222a, 0 inline. Commit `497c45e` + `351147b` (koreksi komentar header) |

## Kontrak tracking (15)

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| 15 kontrak tracking | **DONE** | `evidence/15-verify.txt` | `data-cta=form` dihapus dari **22** elemen (21 `<a>` + 1 `<button>`); `contact-form.js` tidak lagi push `form_submit` (hanya `tracking.js`). Live: klik nav -> dataLayer CTA 0->0; submit `/kontak` -> **1** `form_submit` (`kontak-penawaran`). Commit `32b4687` |

## Consent & privasi (C1-C3)

| Task | Status | Bukti | Catatan |
|---|---|---|---|
| C1 consent default | **DONE** | `evidence/C1-C3-verify.txt` | `analytics_storage: granted`; ad_* tetap denied; `tkConsent`/localStorage utuh. `gtm.js?v=20261229d` di **25/25** template (v=c ter-cache lama di edge). Commit `c907c5c` + `731991e` |
| C2 kebijakan privasi | **DONE** | `evidence/C1-C3-verify.txt` | `/kebijakan-privasi` live 200: title 37, meta 130, 1 H1, schema WebPage+Breadcrumb, OG card. Link footer "Kebijakan Privasi" di 25/25 halaman (footer tetap 1 hash), sitemap 22 URL. Commit `c907c5c` |
| C3 verifikasi | **DONE** | `evidence/C1-C3-verify.txt` | 1 container (GTM-P62TP63W), 0 Measurement ID di site/, collect **gcs=G101** (bukan G100), `_ga` ada, 0 network failure. Temuan: 2 measurement ID aktif di GTM (G-D24LTMZNZY, G-NW9H25J0SF) — perbaikan di UI GTM |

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
| 2026-12-22 | 03 T2–T9 | T2 CTA `data-cta` + langsung WA, T3 OG 1200×630 (12 kartu), T4 cross-link layanan, T5 `<main>` + aria, T6 navbar layanan, T7 `/index` 301, T9 `AboutPage.mainEntity` (sudah ada). Deploy `024f3ed` ke vm-landing + restart web; verifikasi live tersimpan di `evidence/T2–T9-verify.txt`. T1/T8/T10/T11/T12 BLOCKED |
| 2026-12-22 | 04 F1/F4/F5/F6 | 25 foto proyek dinormalisasi ke 84 aset WebP/JPG (EXIF dibuang, duplikat dibuang, nama sesuai manifest), galeri 5 foto di 3 halaman layanan, image sitemap 5 entri (semua 200 image/webp), og-home/og-instalasi dari foto asli dengan nama baru (cache bust). F2/F3/F7 BLOCKED (IN-4). Deploy 807158e + 6e62686 |
| 2026-12-22 | 04 F1b/F8/F5b/F6b/F4b | Paket sosial (auditorium+event) di seo/sosial, 3 panel auditorium diekstrak, foto service lapangan masuk galeri /service, OG v2 (service/tentang/area) tanpa menimpa, image sitemap 6 entri. File 8cd240ae (data klien) tidak diproses. Deploy 0c0c1c0 |
| 2026-12-22 | 05 R1/W1-W3 | Running text dihapus total (14 → 0, 5 file; kartu diganti Sparepart), 8 aset video wall, og-videowall.jpg baru, H2 Video wall + galeri 2 foto, image sitemap 8 entri. 3 DNG BLOCKED. Deploy c1a9e87 |
| 2026-12-22 | 06 B7/S1-S4/B8 | /harga-videotron-bandung (0 angka, indexable), /sparepart + /sparepart/videotron + /sparepart/control-system (CollectionPage+ItemList, tanpa Product/Offer), /proyek + 6 studi kasus (CreativeWork+ImageObject), navbar/footer 02 diseragamkan di 24 template, sitemap 21 URL/40 gambar. Deploy 683776b |
| 2026-12-22 | 07 O1-O3 | Kartu homepage jadi Operasional Konten & Playlist, H2 id=operasional-konten di maintenance, 1 baris lingkup di pengadaan. Tanpa halaman baru, tanpa klaim aman/cepat. Deploy 16bba60 |
| 2026-12-22 | Status | Tambah blok *Ringkasan live* + protokol update (snapshot 21/21 URL, 21 URL/40 gambar, HEAD dd77843 @13:29 WIB). A3 dikoreksi jadi DONE (submit tetap ACC-3) |
| 2026-12-22 | O4 | Paragraf pembeda hardware (controller/processor) vs layanan operasional cloud di /sparepart/control-system + link anchor. Deploy c9bb78d |
| 2026-12-22 | W5 | Foto video wall (video-wall-02) di bawah H3 Wall display /pengadaan-videotron + entri image sitemap. Deploy dada696 |
| 2026-12-22 | W6 | OG instalasi kembali ke foto LED Sudirman (og-instalasi-foto.jpg), pengadaan ke og-videowall.jpg; alt disesuaikan isi foto. Deploy a2a7a8f |
| 2026-12-22 | W7 | Foto auditorium dipakai di /tentang (panel 01) dan /area-layanan (panel 03), image sitemap +2; auditorium-02 dihapus (orphan). Deploy c6c5792 |
| 2026-12-22 | W8 | Foto bukti pekerjaan di homepage (lazy, bawah fold), image sitemap +1; LCP mobile 0,95 s via Lighthouse (PSI 429). Deploy 77718ac |
| 2026-12-22 | D2 | QA gate 16 template: 0 gagal status/canonical/H1/schema/klaim/404. Netralkan 'jalur tercepat', email_off body di 24 template. Deploy 729c208 |
| 2026-12-22 | 10 N1/L1/L2/N2-N3/M1 | Navbar dropdown + aria-current, tabel .table-wrap, paragraf --text, CTA hero 3 halaman; CSS cache-bust v=20261222b. Deploy df3442f |
| 2026-12-22 | 10 N4/L4/L5/N6/L7 | aria-expanded+aria-controls 23 template (handler di main.js), :focus-visible, prefers-reduced-motion, panel nav top:100%, CSS form kontak pindah ke extra.css (inline `<style>` 0). Cache-bust v=20261222c. Deploy f26586d + 4bfcd19; bukti `evidence/10-N4-L7-verify.txt` |
| 2026-12-22 | GTM/GA4 | DONE sebagian — container `GTM-N2G3BBMV` + `assets/gtm.js` (Consent Mode v2 default denied) + `tracking.js` ditautkan di 24 template; GA4 `G-6R2DBWWRXK` mengirim page_view `gcs=G100`; dataLayer `wa_click/call_click/form_submit/wa_sparepart` terverifikasi. Deploy b3249ca. **Sisa:** container belum punya Custom Event trigger/GA4 Event tag — event belum masuk GA4. Bukti `evidence/GTM-verify.txt`. **Update:** temankita.id dilepas dari GTM (hanya videotron) |
| 2026-12-22 | GSC baseline | KIT SIAP (`seo/baseline/gsc-baseline.mjs` + README) tetapi data belum bisa ditarik: Search Console API 403 (belum aktif di project 12964297199) dan service account belum jadi user GSC. Bukti `evidence/GSC-baseline-blocked.txt` |
| 2026-12-22 | Nav Opsi A | Videotron: 5 layanan ke details + Sparepart/Harga/Proyek/Area/Kontak + WA (Blog ke footer), panel mobile max-height, CSS v=d. Temankita: max-height panel, CSS v=b. Screenshot 4 ukuran ×2 situs + dropdown/mobile-open. c1f651e / 5a8bd69 |
| 2026-12-22 | Fix kontak | Hapus literal backtick-n yang bocor ke body (huruf di atas header). Verifikasi CDP text-node + screenshot. Deploy 2efb23a |
| 2026-12-22 | REVIEW-E | GAP2 CSP izinkan cloudflareinsights (0 violation), GAP3 dropdown tutup Escape/klik luar (main.js v=e), GAP4 Lighthouse mobile 360 LCP 0,94-2,03 s CLS 0. GAP1 diserahkan ke pemilik. 0ff5281 / 3bd3647 |
| 2026-12-23 | Favicon | favicon.png (182×181) → 32/180/192 + apple-touch di videotron (24) & temankita (11); 0 data-URI; live 200 image/png. Rebase lokal di atas 3 commit keamanan pemilik. 8f26a8f / 4ac47b1 |
| 2026-12-23 | Favicon sync | Berkas sumber avicon.png dikembalikan ke root repo (ter-track) sementara aset 32/180/192 tetap di site/assets/; lokal == origin == host (b700a92); temankita 4ac47b1 |
| 2026-12-28 | G2+G3 | .well-known diizinkan (security.txt 200), favicon.ico -> PNG 32 (origin 200), nginx -t OK + restart web; deny dotfile & traversal tetap 403/400. 374d611/25f9f8e/008a798 |
| 2026-12-28 | G1b | Sisa GTM-N2G3BBMV (komentar + noscript iframe) di 24 template diganti P62TP63W; total 49 (48 template + 1 loader), 0 ID lama. f22235c |
| 2026-12-29 | 15 | Hapus data-cta=form (22 elemen), form_submit tunggal dari tracking.js; verifikasi CDP: nav 0 event, submit 1 event. 32b4687 |
| 2026-12-29 | C1-C3 | analytics_storage granted (gcs G101), halaman kebijakan privasi + link footer 25/25, 1 container GTM, 0 Measurement ID. Integrasi perubahan host (G4 favicon) sebagai af2b389. 731991e |
