# DISCOVERY — videotronbandung.com (Task A1)

| Field | Isi |
|---|---|
| Task | A1 — Discovery & peta repo (`01-WORKORDER-TEKNIS.md`) |
| Tanggal | 2026-12-21, 11:00–11:25 UTC (18:00–18:25 WIB) |
| Executor | `infrabot` |
| Metode | Read-only: DNS, HTTP header/status matrix, crawl HTML, CT log publik, inventory CLI lokal |
| Status | **DONE** (discovery selesai) — eksekusi A2–A8 **BLOCKED: akses** (lihat §5) |
| Bukti | `evidence/A1-*.txt`, `evidence/A1-*.html` (daftar di §10) |

---

## 1. Ringkasan (5 output wajib A1)

| # | Yang diminta | Jawaban singkat |
|---|---|---|
| 1 | Sumber situs | **Bukan** repo/Pages/Worker. Situs statis di **shared hosting fresh.co.id** (cPanel/LiteSpeed, IP `194.163.42.64`), di belakang **Cloudflare** (NS `ken`/`kimora.ns.cloudflare.com`). Sumber lokal tidak ada → sudah ditarik ke `site/` (§8). |
| 2 | Cara deploy | Upload file ke `public_html` via **cPanel File Manager / FTP**. **Tanpa build step**, tanpa CI. Tidak ada `wrangler`/Pages (bukti: `Server-Timing … cfOrigin`, `Last-Modified` per file, `CF-Cache-Status: DYNAMIC` untuk HTML). |
| 3 | Daftar file | §4 — 10 file live + `404` handler; tidak ada `favicon.ico`, tidak ada halaman produk. |
| 4 | Pemilik akses | **Tidak tersedia untuk agent.** Tidak ada token/CLI/kredensial Cloudflare, cPanel, GSC, GTM di workstation (§5). |
| 5 | Risiko | §7 — utama: **tidak ada version control di origin**, `www` & `/index.html` duplikat, aset `immutable` 7 hari. |

---

## 2. Stack

| Lapis | Terukur | Bukti |
|---|---|---|
| DNS/edge | Cloudflare (NS `ken.ns.cloudflare.com`, `kimora.ns.cloudflare.com`), proxy aktif, HTTP/3 (`alt-svc: h3`), Brotli aktif | `A1-dns.txt`, `A1-headers.txt` |
| Origin | LiteSpeed di shared hosting **fresh.co.id**; hostname sementara `videotronbandung.com.fresh.co.id` → `500` + `Server: LiteSpeed`; IP origin `194.163.42.64` (rentang Contabo) | `A1-origin.txt` |
| Aplikasi | HTML/CSS/JS statis. Tanpa framework, tanpa bundler, tanpa PHP yang terlihat | `A1-tags.txt` |
| Bobot | HTML **17.431 B** · CSS 8.097 + 1.539 + 9.212 = **18.848 B** · JS **1.389 B** · font woff2 48.368 B · logo 15.799 B | `A1-assets.txt` |
| Kompresi | HTML `Content-Encoding: br`, CSS/JS `gzip` — **aktif** (temuan audit #7 keliru, lihat §6) | `A1-headers.txt` |
| Cache | Aset: `Cache-Control: public, max-age=604800, immutable`, `CF-Cache-Status: HIT`. HTML: `DYNAMIC` (tidak di-cache) | `A1-headers.txt` |
| Keamanan header | Ada `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `X-XSS-Protection` (dari origin). **HSTS tidak ada** | `A1-headers.txt` |
| Analitik | Tidak ada GTM/GA4/Meta Pixel. Hanya beacon **Cloudflare Insights** yang disuntik edge (bukan milik pemilik, tidak bisa dipakai sebagai GA4) | `A1-tags.txt` |
| Schema | 2 blok `ld+json`: `LocalBusiness`, `Organization`, `OfferCatalog`, `Offer`, `Service`, `FAQPage`, `Question/Answer`, `PostalAddress`, `GeoCoordinates`, `City`, `AdministrativeArea` | `A1-tags.txt` |

## 3. Alur deploy (kondisi nyata vs yang dibutuhkan)

```
Sekarang : edit file (entah di cPanel) → upload ke public_html → Cloudflare (proxy, cache aset 7 hari)
           Tidak ada commit, tidak ada rollback, tidak ada staging.
Target   : repo (site/) → commit → upload/rsync ke public_html → purge cache aset bila CSS/JS berubah
```

| Item | Kondisi |
|---|---|
| Build step | Tidak ada (file statis apa adanya) |
| Deploy command tersedia | Tidak ada. Kandidat: `lftp`/`WinSCP` (FTP), `rsync` via SSH (belum diketahui apakah SSH hosting aktif), atau cPanel File Manager |
| Cache invalidation | HTML tidak di-cache (aman). CSS/JS `immutable` 7 hari → setiap perubahan **wajib** ganti nama file atau `?v=` / purge Cloudflare |
| Waktu konten terakhir berubah | `Last-Modified: 2026-12-21 07:25:51 GMT` (HTML), `04:14:12 GMT` (style.css); `sitemap lastmod 2026-12-21` |

## 4. Peta file live

| Path | Ukuran | Catatan |
|---|---|---|
| `/index.html` | 17.431 B | Satu-satunya halaman. `canonical` → `/` |
| `/assets/style.css` | 8.097 B | — |
| `/assets/extra.css` | 1.539 B | — |
| `/assets/fonts.css` | 9.212 B | — |
| `/assets/main.js` | 1.389 B | — |
| `/assets/logo.png` | 15.799 B | 810×202, dipakai sebagai `og:image` (harus diganti foto, A7) |
| `/assets/fonts/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2` | 48.368 B | di-`preload` |
| `/robots.txt` | 74 B | `Allow: /` + `Sitemap:` — benar |
| `/sitemap.xml` | 272 B | 1 `<loc>` (sesuai keterbatasan saat ini) |
| halaman 404 | 1.305 B | Custom, status **404** benar, tapi tanpa 3 link utama & WA (A6). **Path file-nya tidak dapat diakses langsung** (`/404.html`, `/404.shtml`, `/404`, `/404.php` semua 404) → konfigurasi `ErrorDocument` di sisi hosting perlu dilihat saat akses ada |
| `favicon.ico` | 404 | Hanya favicon SVG inline (`data:` URI) |

Temuan path terlindungi (baik, tidak perlu ditindak): `/.git/config` 403, `/.env` 403, `/assets/` 403 (directory listing mati).

## 5. Akses — matrix (penyebab BLOCKED)

| ID | Akses | Status | Bukti | Dibutuhkan untuk |
|---|---|---|---|---|
| `ACC-1` | **Cloudflare** zone `videotronbandung.com` (DNS, Redirect Rules, SSL/TLS, Transform Rules, purge cache) | ❌ belum ada — tidak ada token/CLI (`wrangler`, `cloudflared` tidak terpasang; env `CLOUDFLARE_API_TOKEN` kosong) | `A1-access.txt` | **A2**, A3 (TXT), A5 (header edge), A8, purge cache |
| `ACC-2` | **Hosting fresh.co.id** — cPanel/FTP `public_html` | ❌ belum ada kredensial | `A1-origin.txt` | A3, A4, A5, A6, A7, seluruh deploy B |
| `ACC-3` | **Google Search Console** (properti Domain) + **Bing Webmaster** | ❌ belum terverifikasi: 0 meta verification, TXT apex kosong, `_dmarc` kosong | `A1-dns.txt`, `A1-tags.txt` | A3 submit, A8, A9 |
| `ACC-4` | **GA4 + GTM** (= `IN-5`) | ❌ tidak ada tag di halaman, tidak ada env ID | `A1-tags.txt`, `A1-access.txt` | A4, D1 |
| `ACC-5` | **Repo remote** (GitHub/Gitea) untuk `site/` | ✅ **tersedia** — `https://github.com/syehfudin/landing-videotronbandung.git`, branch `main`, commit awal `6c5d8e3`, berisi `site/` + `nginx/` + `docker-compose.yml` | `git ls-remote` / `git ls-tree origin/main` | version control, deploy berbasis repo, D2 evidence commit hash |

Catatan: `MX` dan `TXT` domain **kosong** → domain ini tidak dipakai untuk email. Verifikasi GSC harus lewat **TXT DNS di Cloudflare** (ACC-1) atau **file HTML** di `public_html` (ACC-2); tidak bisa lewat email.

## 6. Koreksi audit `00-HANDOFF.md` §3 (berdasarkan pengukuran ulang)

| # | Klaim audit | Kondisi terukur 2026-12-21 11:00Z | Dampak |
|---|---|---|---|
| 3 | `www` **NXDOMAIN** | `www` **sudah resolve** (A `172.67.139.232`, `104.21.62.227`; AAAA `2606:4700:…`) dan menjawab **200**, bukan 301 | A2 berubah dari "buat record" → "buat **Redirect Rule** + pastikan satu hop". Duplikat host aktif sekarang |
| 7 | HTML tanpa kompresi | **Salah ukur.** Dengan `Accept-Encoding: br, gzip` → HTML `br`, CSS/JS `gzip` | A5 tidak perlu mengejar kompresi; fokus HSTS + Permissions-Policy |
| 12 | Canonical benar | Benar untuk `/`, tetapi `/index.html` juga **200** (duplikat URL) dengan canonical ke `/` | Tambah normalisasi `/index.html` → `/` (301) di A6 |
| 8 | Schema dasar ada | Terkonfirmasi: 11 tipe schema, tetapi `streetAddress`, `postalCode`, `openingHoursSpecification` belum ada (menunggu `IN-3`) | A6/B10 schema |
| — | (tidak ada di audit) | `title` 60 char mentah / **56** setelah entitas `&amp;`; meta description 159 mentah / **151** render → **lolos** gate 60/155 | Tidak ada tindakan |
| — | (tidak ada di audit) | 404 custom ada tetapi **tanpa** 3 link internal + WA | A6 draft sudah disiapkan |
| — | (tidak ada di audit) | Tidak ada CMP/consent | A4 wajib Consent Mode v2 default `denied` |

## 7. Risiko & mitigasi

| # | Risiko | Level | Mitigasi |
|---|---|---|---|
| R1 | **Origin tanpa version control** — setiap edit langsung ke produksi, tanpa rollback | 🔴 Tinggi | Salinan sudah ditarik ke `site/` (byte-identik). **Commit baseline wajib sebelum upload pertama.** |
| R2 | `www` menjawab 200 (duplikat host) | ⚠️ Sedang | Canonical sudah menunjuk apex (mitigasi parsial) → A2 Redirect Rule 301 |
| R3 | `/index.html` 200 (duplikat URL) | ⚠️ Sedang | 301 ke `/` di A6 |
| R4 | Aset `immutable` 7 hari — perubahan CSS/JS tidak terlihat pengguna lama | ⚠️ Sedang | Versioning `?v=<hash>` atau purge Cloudflare tiap rilis |
| R5 | Menimpa `.htaccess` origin (yang sudah berisi header keamanan + cache) akan **menghapus** konfigurasi tak terlihat | 🔴 Tinggi | Paket disimpan sebagai `site/.htaccess.proposed`; wajib salin-merge, bukan timpa (§8) |
| R6 | Cloudflare + origin dua-duanya melakukan redirect → 2 hop, melanggar acceptance A2 | ⚠️ Sedang | Pilih **satu** titik: Redirect Rule di Cloudflare; blok rewrite di `.htaccess.proposed` dibiarkan nonaktif |
| R7 | `og:image` masih logo → preview share buruk | ⚠️ Sedang | Butuh foto 1200×630 (`IN-4`); `twitter:image` sudah disiapkan menunjuk aset yang sama |
| R8 | Akses terpusat pada satu orang (bus factor) | ⚠️ Sedang | Minta akses Cloudflare berbasis **member/API token scoped**, bukan password bersama |

## 8. Yang sudah disiapkan lokal (belum di-deploy)

| File | Isi | Task | Status |
|---|---|---|---|
| `site/index.html` | Salinan byte-identik + 4 perubahan: `meta keywords` dihapus, `twitter:image` + alt ditambahkan, 3 link email dikembalikan ke `mailto:` (sebelumnya di-obfuscate Cloudflare), beacon Cloudflare & `email-decode.min.js` dibuang | A7 (parsial) | siap, belum upload |
| `site/404.html` | 404 v2: 3 link internal + tombol WA + `tel:` | A6 | siap, belum upload |
| `site/.htaccess.proposed` | HSTS (tanpa `preload`), `Permissions-Policy`, cache, deflate, `ErrorDocument`, deny dotfiles; blok www→apex dinonaktifkan | A5/A6 | usulan, **jangan** timpa `.htaccess` asli |
| `site/robots.txt`, `site/sitemap.xml` | Salinan apa adanya (belum diubah; menunggu URL B) | A3 | belum diubah |
| `urls.txt` | Daftar URL untuk skrip verifikasi `01` §7 | A3/A9 | 1 URL |

Verifikasi salinan: `site/index.html` = 16.648 B, 0 sisa `cdn-cgi`/`cloudflareinsights`/`data-cfemail`, 3 `mailto:`, 1 `<h1>`, diff hanya pada 7 baris yang dimaksud.

## 9. Langkah berikutnya (butuh keputusan pemilik)

1. **ACC-1** — undang `infrabot` sebagai member Cloudflare (role *DNS* + *Rules*) atau terbitkan **API token** scoped: `Zone.DNS:Edit`, `Zone.Ruleset:Edit`, `Zone.Settings:Edit`, `Zone.Cache Purge:Purge` untuk zone ini saja. Tanpa ini A2/A5/A8 tidak bisa diverifikasi.
2. **ACC-2** — kredensial cPanel/FTP (atau aktifkan SSH + kunci) untuk `public_html`.
3. **ACC-5** — tentukan remote repo (Gitea/GitHub) + izin commit baseline `site/`.
4. **IN-3** — alamat/entitas legal, jam operasional (untuk schema `LocalBusiness` lengkap dan `/kontak`).
5. **IN-4** — foto proyek 1200×630 (A7) dan foto proyek untuk galeri.
6. **IN-5** — GA4 property + GTM container (A4).

Urutan eksekusi yang disarankan setelah akses ada: **A2 → A5 (HSTS) → A6 (404 + `/index.html` normalisasi) → A3 (sitemap setelah B1) → A4 → A8 → A9**, lalu B1.

## 10. Indeks bukti

| File | Isi |
|---|---|
| `evidence/A1-dns.txt` | A/AAAA/NS/SOA/MX/TXT apex, www, temp hostname, temankita.id |
| `evidence/A1-http-matrix.txt` | Matriks status/redirect 12 URL (`AllowAutoRedirect=false`) |
| `evidence/A1-headers.txt` | Header lengkap `/`, CSS, JS, PNG dengan `Accept-Encoding: br, gzip` |
| `evidence/A1-assets.txt` | Bobot tiap file + `CF-Cache-Status` |
| `evidence/A1-origin.txt` | Subdomain scan, CT log, identifikasi LiteSpeed via hostname hosting |
| `evidence/A1-tags.txt` | Inventory `<head>`, schema, CTA, internal link, aset |
| `evidence/A1-access.txt` | CLI lokal, credential store, env token, status git |
| `evidence/A1-homepage.html` / `A1-index-html.html` / `A1-404.html` | Snapshot apa adanya (termasuk injeksi Cloudflare) |
| `evidence/A1-robots.txt` / `A1-sitemap.xml` | Snapshot apa adanya |

---

## 11. Tindak lanjut review `affiliate-marketing` v1.1 (2026-12-21)

Review affiliate (`evidence/REVIEW-A-2026-12-21.txt`, `02` v1.1) dikonfirmasi dengan pengukuran sendiri dan sebagian sudah dieksekusi lokal:

| Rekomendasi affiliate | Status | Bukti / catatan |
|---|---|---|
| `/kontak/` → 404, harus 301 ke `/kontak` | dikonfirmasi (404) + aturan 301 disiapkan | `evidence/A1-http-matrix.txt`; `site/.htaccess.proposed` blok "A6: normalisasi URL" |
| `www` 200, belum 301 | dikonfirmasi | `evidence/A1-http-matrix.txt` — butuh ACC-1 (Redirect Rule) |
| HSTS belum ada | dikonfirmasi | `evidence/A1-headers.txt` — draft ada, belum deploy |
| `meta keywords` + `og:image` logo | keywords dihapus lokal; og:image tetap menunggu IN-4 | `site/index.html` |
| Title homepage kanibalisasi B4/B5 | **diterapkan**: `Videotron Bandung - Teman Kita | LED, Instalasi, Service` (56 char), og:title disamakan | `site/index.html` |
| Kontrak `data-cta`/`data-service`/`data-location` | diterapkan pada 2 CTA WA homepage (`wa`/`kontak`/`mid`) | `site/index.html` |
| `tracking.js` tidak punya cabang `wa_sparepart` | **diperbaiki di `01` A4** + file `site/assets/tracking.js` dibuat (membawa `sku`, listener `form_submit`+`form_name`); belum ditautkan karena GTM belum ada | `01-WORKORDER-TEKNIS.md`; `site/assets/tracking.js` |
| `og:image` per halaman 1200×630 | belum bisa — butuh IN-4 | `TODO(IN-4)` di `site/index.html` |
| Enum `data-service` untuk halaman lain | belum relevan (halaman B belum ada) | — |

Catatan: title homepage berubah dari `… | Instalasi & Maintenance` → `… | LED, Instalasi, Service`; perubahan ini **belum tayang** karena deploy masih tertahan ACC-2.

---

## 12. Koreksi model deploy (2026-12-21, setelah repo ditemukan)

Remote `github.com/syehfudin/landing-videotronbandung` (branch `main`, commit awal `6c5d8e3`) **bukan** repo kosong: isinya sudah `site/` (sumber asli tanpa injeksi Cloudflare), `nginx/default.conf`, `docker-compose.yml`, `.env.example`, `README.md`.

| Asumsi awal (§3) | Kondisi sebenarnya |
|---|---|
| Deploy = upload ke `public_html` via cPanel/FTP | Repo menyediakan stack **Docker + nginx-unprivileged** (port `8091` → `8080`), `site/` di-mount read-only. Deploy = `docker compose up -d` di host tujuan |
| Tidak ada version control | Ada: repo GitHub, `main`. Workspace lokal kini ter-attach (`origin`), branch `main` mengikuti `origin/main` |
| `.htaccess` origin adalah target konfigurasi | Konfigurasi yang benar = **`nginx/default.conf`** di repo. `site/.htaccess.proposed` (draft cPanel) **dibatalkan** dan diganti perubahan nginx |
| Origin produksi = LiteSpeed (terbukti) | Produksi **masih** LiteSpeed di fresh.co.id; stack nginx/Docker ini adalah target deploy berikutnya → perubahan nginx **belum menyentuh produksi** |

Perubahan yang sudah diterapkan pada stack repo (belum di-deploy):

| Item | File | Isi |
|---|---|---|
| A2 | `nginx/default.conf` | `www.videotronbandung.com` → `301 https://videotronbandung.com$request_uri` (origin-level; Cloudflare rule tetap disarankan agar 1 hop) |
| A5 | `nginx/default.conf` | `Strict-Transport-Security "max-age=31536000; includeSubDomains"` (tanpa `preload`) + `Permissions-Policy`; header keamanan diulang di `location` aset karena `add_header` memutus pewarisan |
| A6 | `nginx/default.conf` | `/index.html` → `301 /`; `/path/` → `301 /path`; blok legacy 410 dipindah **sebelum** aturan trailing slash |
| A6 | `site/404.html` | Versi baru: 3 link internal + CTA WA + `tel:` (halaman lama hanya 1 tombol) |
| A7 | `site/index.html` | title de-kanibalisasi (56 char), `meta keywords` dihapus, `twitter:image` + alt, `data-cta/service/location` pada 2 CTA |
| A4 | `site/assets/tracking.js` | Kontrak event lengkap (`wa_sparepart` + `sku`, `form_submit` + `form_name`); belum ditautkan |

Konsekuensi untuk blocker: **ACC-2 berubah bentuk** — bukan lagi kredensial cPanel, melainkan akses host tempat stack Docker dijalankan (atau keputusan untuk tetap memakai shared hosting). Docker belum terpasang di workstation ini (`docker: not found`), sehingga verifikasi header/redirect nginx belum bisa dijalankan lokal; perlu `nginx -t` + uji di host tujuan.
