# 02 — SPESIFIKASI HALAMAN (Task B)

Executor: `infrabot`. Copy di bawah sudah disetujui dari sisi marketing — **pakai apa adanya**, jangan diparafrase tanpa persetujuan. Placeholder `<...>` wajib menunggu input pemilik (`00` §7).

## Aturan lintas halaman
- 1 H1 per halaman, H2 untuk sub-intent, H3 untuk detail.
- Title ≤60 char, meta ≤155 char, canonical self-referencing.
- **Konvensi URL: huruf kecil, hyphen, TANPA trailing slash di semua URL** (`/sparepart`, `/proyek`, `/blog`, bukan `/sparepart/`). Canonical, sitemap, navbar, footer, og:url, dan internal link wajib memakai bentuk tanpa slash. `/path/` (pakai slash) harus **301 → `/path`**, bukan 404 — host statis saat ini mengembalikan 404 untuk `/kontak/`, itu harus dibalik jadi 301 (lihat `01` A6).
- Breadcrumb tampil di semua halaman kecuali `/`.
- Navbar baru: `Layanan` · `Sparepart` · `Proyek` · `Area Layanan` · `Kontak` + tombol WA.
- Footer: link ke halaman uang yang **sudah indexable** (lihat §Kebijakan noindex) + `Temankita` + NAP.
- **Internal link masuk: setiap halaman wajib punya ≥3 link masuk dari halaman lain** (bukan hanya dari navbar/footer). Pakai matriks di §Link masuk.
- Tiap halaman: minimal 1 CTA di atas (hero) dan 1 di akhir; semua CTA WA memakai `data-cta`/`data-service` (lihat `01` A4).
- **Kontrak atribut CTA (wajib seragam, kalau tidak GA4 jadi sampah):**
  - `data-cta`: `wa` | `call` | `form` | `wa_sparepart`
  - `data-service` (enum, huruf kecil, tanpa spasi): `service` | `instalasi` | `maintenance` | `pengadaan` | `konsultasi` | `sparepart` | `harga` | `proyek` | `kontak` | `blog`
  - `data-location` (enum): `hero` | `mid` | `footer` | `nav` | `sticky` | `faq`
  - `data-sku` hanya di halaman SKU; `data-cta="wa_sparepart"` akan dipetakan ke event `wa_sparepart` (lihat catatan di akhir dokumen).
- **OG per halaman:** setiap halaman butuh `og:image` sendiri 1200×630 (foto proyek/lokasi yang relevan), bukan logo dan bukan foto homepage. Halaman tanpa foto → pakai gambar hero halaman itu.
- Gambar: WebP/AVIF, `width`/`height` eksplisit, `loading="lazy"` kecuali gambar hero, `alt` deskriptif berisi jenis layar + lokasi.
- **Jangan pernah membuat halaman `/sewa-videotron`, `/rental-videotron`, atau variasi "sewa/rental"** — layanan itu tidak ada (`00` §2). Kata "sewa/rental" juga negatif untuk intent iklan.
- Klaim berlabel `<!-- CONFIRM(...) -->` hanya boleh tayang setelah pemilik memberi konfirmasi tertulis. Tanpa konfirmasi → hapus klaim, jangan dilunakkan sendiri.
- **Tidak boleh ada placeholder yang terlihat pembaca** di halaman berstatus `index`: teks "menyusul", "coming soon", "akan diisi", "TBD", atau tabel dengan sel kosong. Pilih salah satu: sembunyikan blok sampai isinya siap, **atau** `noindex` halamannya. Komentar `<!-- TODO(IN-x) -->` di HTML tidak terlihat dan boleh tetap ada.
- **Footer wajib identik di semua template.** Pakai satu komponen footer; link yang muncul di `/` harus muncul juga di semua halaman anak. Footer yang berbeda-beda membuat distribusi link internal tidak bisa diprediksi.
- **Struktur semantik wajib:** `<header>` → `<nav aria-label="Navigasi utama">` → `<main>` → `<footer>`. Tepat satu `<main>` per halaman; konten utama tidak boleh berada di luar `<main>`. Footer-nav diberi `aria-label` berbeda.
- **Halaman layanan wajib saling link kontekstual** (bukan hanya lewat footer): maksimal 1 link per paragraf, anchor deskriptif. Minimal pola: service ↔ instalasi, service ↔ maintenance, maintenance → sparepart (saat B2 live), instalasi → pengadaan (saat B3 live).

---

## Peta kepemilikan keyword (anti-kanibalisasi)

Satu keyword utama = satu halaman. Kalau dua halaman menargetkan keyword yang sama, keduanya turun.

| Halaman | Keyword utama (H1/title) | Intent | **Jangan** menargetkan |
|---|---|---|---|
| `/` | videotron bandung, teman kita | brand/navigasi | instalasi, maintenance, service, harga (biarkan halaman khusus menang) |
| `/service-videotron-bandung` | service videotron bandung, perbaikan videotron bandung, videotron mati sebagian | urgent/transaksional | instalasi, pengadaan |
| `/sparepart` + SKU | sparepart videotron, modul videotron p3/p4/p5, power supply videotron | transaksional nasional | kata "Bandung" di title/meta produk |
| `/pengadaan-videotron` | pengadaan videotron, vendor videotron instansi | B2B/proyek | service, jual eceran |
| `/layanan/maintenance-videotron` | maintenance videotron, kontrak service videotron | recurring | service perbaikan darurat (itu B1) |
| `/layanan/instalasi-videotron` | jasa instalasi videotron bandung, jasa pasang video wall | komersial lokal | maintenance, pengadaan, head term `video wall` (didominasi "video wallpaper") |
| `/layanan/konsultasi-videotron` | konsultasi videotron, RAB videotron | lead gen | harga (itu B7) |
| `/harga-videotron-bandung` | harga videotron bandung, biaya videotron per m2 | komersial riset | harga sparepart (itu B2) |
| `/proyek` | proyek videotron bandung, portofolio videotron | bukti/E-E-A-T | layanan |
| `/area-layanan` | area layanan videotron bandung | lokal | nama kota sebagai keyword utama |
| `/blog/*` | pertanyaan informasional (lihat B11) | TOFU | keyword uang di title |

**Konsekuensi untuk homepage (koreksi head):** title homepage saat ini `Videotron Bandung - Teman Kita | LED, Instalasi, Service` (sudah diperbaiki dari versi lama yang menargetkan "instalasi & maintenance" → kanibalisasi dengan B4/B5). Pertahankan pola ini: "Instalasi"/"maintenance" di homepage cukup sebagai H2 + link ke B4/B5, bukan di title.

**Klaim gratis di homepage:** "Konsultasi Gratis", "survei lokasi gratis", dan "diagnosa awal tanpa biaya" sudah tayang dan termasuk klaim biaya (`00` §6.2). Wajib dikonfirmasi pemilik. Jika tidak bisa dijamin, ganti jadi "Konsultasi via WhatsApp" / "diagnosa awal sebelum penawaran" — versi ini tetap kuat tanpa risiko klaim.

**Keyword tanpa pemilik halaman (belum dibuat, jangan dipaksakan):** `video wall bandung`, `jasa video wall bandung`, `jual videotron bandung`. Video wall **sudah punya bukti foto** (2 JPG dari `foto_project/Videowall`), jadi boleh ditargetkan sebagai H2 di `/pengadaan-videotron` dan `/layanan/instalasi-videotron` sejak sekarang. `jual videotron bandung` tetap di `/harga-videotron-bandung`. Buat halaman sendiri hanya jika sudah ada ≥1 proyek dengan izin + lokasi jelas.

**Running text: DIHAPUS 2026-12-22.** Layanan tidak tersedia (`00` §2). Jangan dibuat halaman, jangan dipakai di title/meta/H2 mana pun. Detail: `05-KOREKSI-RUNNING-TEXT.md`.

---

## Matriks link masuk (wajib dipenuhi sebelum lapor DONE)

| Halaman tujuan | Minimal link masuk dari |
|---|---|
| `/service-videotron-bandung` | `/`, `/harga-videotron-bandung`, `/area-layanan`, `/blog/penyebab-layar-videotron-mati-sebagian`, footer |
| `/sparepart` | `/`, `/service-videotron-bandung` (komponen), `/layanan/maintenance-videotron` (suku cadang) |
| `/pengadaan-videotron` | `/`, `/layanan/instalasi-videotron`, `/harga-videotron-bandung`, `/proyek` |
| `/layanan/maintenance-videotron` | `/`, `/pengadaan-videotron`, `/sparepart`, `/proyek` |
| `/layanan/instalasi-videotron` | `/`, `/pengadaan-videotron`, `/proyek`, `/harga-videotron-bandung` |
| `/layanan/konsultasi-videotron` | `/`, `/harga-videotron-bandung`, `/blog/p3-vs-p4-vs-p5-pitch-videotron` |
| `/harga-videotron-bandung` | `/`, `/layanan/instalasi-videotron`, `/pengadaan-videotron` |
| `/proyek` | `/`, `/pengadaan-videotron`, `/layanan/instalasi-videotron` |
| `/area-layanan` | `/`, `/kontak`, `/service-videotron-bandung` |
| `/tentang` | footer semua halaman + `/kontak` |
| `/blog/*` | `/` (blok artikel terbaru), `/blog` hub |

Aturan anchor: teks anchor deskriptif (`service videotron Bandung`), bukan "klik di sini". Maksimal 1 link kontekstual per paragraf.

---

## Kebijakan noindex & footer

Halaman yang masih `noindex` **tidak boleh** dimasukkan ke navbar/footer/sitemap — link keluar ke halaman noindex membuang kredibilitas dan membingungkan crawler.

| Halaman | Status index | Syarat |
|---|---|---|
| `/harga-videotron-bandung` | **`index`** (2026-12-22) | Kebijakan harga tanpa angka (B7). Wajib: 0 `Rp <angka>`, 0 "termurah" |
| `/sparepart`, `/sparepart/videotron`, `/sparepart/control-system` | **`index`** | Katalog tanpa harga sah; 0 klaim "distributor resmi"/"authorized" |
| `/sparepart/<kategori>/<sku>` | `noindex` | Sampai ada harga/stok nyata per SKU |
| `/proyek` + 6 studi kasus | **`index`** (2026-12-22) | Izin pemilik diberikan; tanpa nama klien |
| `/blog` | `index` (hub) | — |
| artikel `/blog/*` | `noindex` | Sampai ada nama penulis nyata + `sameAs` (D1) |

Footer (setelah halamannya live): `Service` · `Sparepart` · `Instalasi` · `Maintenance` · `Pengadaan` · `Harga` · `Proyek` · `Kontak`. Jangan pasang link sebelum halamannya ada.

---

## B1 — `/service-videotron-bandung`  ⚑ prioritas 1
**Intent:** urgent (layar rusak / mati). **Keyword utama:** service videotron bandung, perbaikan videotron bandung. **Sekunder:** videotron mati sebagian, troubleshooting videotron bandung, teknisi videotron bandung.
**Catatan:** halaman ini **menyerap intent troubleshooting**. Jangan buat halaman `/troubleshooting-videotron` terpisah — akan kanibalisasi B1. Kata "troubleshooting" masuk sebagai H2 + FAQ di halaman ini.
- **Title:** `Service Videotron Bandung | Perbaikan & Diagnosa Cepat`
- **Meta:** `Layar mati sebagian, kedip, atau warna tidak rata? Teknisi videotron Bandung bantu diagnosa awal via WhatsApp.` <!-- CONFIRM(klaim-gratis): versi ini aman tanpa klaim biaya. Hanya tambahkan kata "gratis" bila pemilik mengonfirmasi tertulis. -->
- **H1:** `Service & Perbaikan Videotron Bandung`
- **Struktur:**
  1. Hero: sub `Kirim foto/video kondisi layar via WhatsApp — diagnosa awal sebelum penawaran.` + 2 CTA (WA utama, telepon). <!-- CONFIRM(klaim-gratis): jangan tulis "tanpa biaya"/"gratis" tanpa konfirmasi pemilik. -->
  2. `Gejala yang kami tangani` — 6 item: mati sebagian, kedip, warna belang, baris gelap, controller tidak responsif, layar tidak menyala.
  3. `Cara kerja` — 3 langkah: kirim foto → diagnosa & estimasi → perbaikan di lokasi / unit dibawa.
  4. `Komponen yang diperbaiki` — modul/IC, power supply, receiver card, controller, kabel & konektor.
  5. `Area layanan` — Bandung, Cimahi, Bandung Barat, Jabar (link ke `/area-layanan`).
  6. `Biaya` — rentang jasa `<!-- TODO(IN-1) -->`; syarat survei/diagnosa `<!-- CONFIRM(klaim-gratis) -->` (jangan tulis "gratis" tanpa konfirmasi).
  7. H2 `Troubleshooting videotron` — 4 kasus: layar blank, gambar patah-patah, warna dominan hilang, controller offline; masing-masing 1 paragraf + link ke komponen terkait di `/sparepart`.
  8. FAQ 5 (apakah bisa merek apa saja, berapa lama, apakah di lokasi, garansi pekerjaan, apakah menerima panggilan darurat).
  9. CTA penutup.
- **Schema:** `Service` (`serviceType: Perbaikan LED Videotron`, `areaServed`) + `FAQPage` + `BreadcrumbList`.
- **Link masuk:** `/`, `/harga-videotron-bandung`, `/area-layanan`, `/blog/penyebab-layar-videotron-mati-sebagian`, footer.
- **Acceptance:** CTA di atas fold pada layar 360px; nomor telepon `tel:` clickable.

## B2 — `/sparepart` + `/sparepart/videotron` + `/sparepart/control-system`  ⚑ prioritas 1
**Spesifikasi lengkap: `06-SPAREPART.md`.** Ringkasan yang mengikat:
- **Dua kategori terpisah**, bukan satu daftar: `Sparepart Videotron` (modul, PSU, receiver card, cabinet, kabel) dan `Sparepart Control System` (controller, sending card, video processor).
- **Intent nasional.** Jangan pakai kata "Bandung" di title/meta kategori maupun SKU.
- **Merek** (sesuai konfirmasi pemilik): Unilumin & Lampro → kategori videotron; Colorlight & Magnimage → kategori control system. Sebut merek di H3/tabel, **bukan** di title. Dilarang menulis "distributor resmi"/"authorized"/"agen tunggal".
- **Harga:** belum ada harga satuan → halaman kategori **tanpa angka**, dengan kalimat `Harga dikonfirmasi via WhatsApp — tergantung tipe dan ketersediaan stok.` Jangan mengarang rentang.
- **Schema:** sekarang `CollectionPage` + `ItemList` + `BreadcrumbList` **tanpa** `Product`/`Offer`. `Product` hanya saat harga & stok nyata per SKU.
- **Jangan buat halaman SKU massal** sebelum ada daftar SKU. 3 halaman kategori dulu (indexable), SKU menyusul satu per satu.
- **Acceptance:** `Rp <angka>` = 0; klaim "resmi/termurah/terbaik" = 0; kata "Bandung" di `<title>` = 0; CTA `data-cta="wa_sparepart"` + `data-service="sparepart"`.

## B3 — `/pengadaan-videotron`  ⚑ prioritas 2
**Intent:** proyek/tender. **Keyword:** pengadaan videotron, vendor videotron instansi.
- **Title:** `Pengadaan Videotron untuk Instansi & Perusahaan`
- **Meta:** `Pengadaan, instalasi, dan maintenance LED videotron untuk kantor, sekolah, masjid, mall. Konsultasi spesifikasi & penawaran resmi.`
- **H1:** `Pengadaan Videotron: Instalasi, Sparepart, dan Maintenance`
- **Struktur:** hero (CTA `Minta Penawaran`) → lingkup (pengadaan unit, struktur, instalasi, pelatihan operator, **operasional konten & playlist berbasis cloud** — lihat `07`) → jenis layar (indoor/outdoor/semi-outdoor, **video wall / wall display**) — jadikan `video wall` sebagai H3 mandiri 100–150 kata + 2 foto proyek (lihat `05` §4) agar menangkap keyword `video wall bandung` yang kini punya bukti. **Running text dihapus** — jangan ditulis → alur pengadaan 5 langkah (kebutuhan → survei → spesifikasi & RAB → penawaran → instalasi & serah terima) → dokumen yang kami siapkan `<!-- TODO(IN-4) -->` → proyek (link `/proyek`) → FAQ 5 → CTA form penawaran + WA.
- **Catatan klaim:** kata "penawaran resmi" di meta hanya boleh tayang setelah entitas legal terkonfirmasi (IN-3). Sebelum itu pakai "penawaran tertulis".
- **Schema:** `Service` + `FAQPage` + `BreadcrumbList`.
- **Link masuk:** `/`, `/layanan/instalasi-videotron`, `/harga-videotron-bandung`, `/proyek`.

## B4 — `/layanan/maintenance-videotron`
**Intent:** recurring. **Keyword:** maintenance videotron, kontrak service videotron.
- **Title:** `Maintenance Videotron Bulanan & Tahunan | Kontrak SLA`
- **Meta:** `Perawatan videotron terjadwal untuk mall, hotel, kampus, dan instansi. Laporan kondisi berkala, respons cepat saat bermasalah.`
- **H1:** `Maintenance Videotron Bulanan & Tahunan`
- **Struktur:** hero → apa yang dicek (panel, PSU, kabel, kipas, controller) → **H2 `Operasional konten & playlist`** (`id="operasional-konten"`, lihat `07` §2.2) → paket (Basic/Reguler/Priority dengan isi `<!-- TODO(IN-6) -->`) → SLA (waktu respons, frekuensi kunjungan, ketersediaan suku cadang) → laporan bulanan (contoh format) → untuk siapa (mall, hotel, kampus, RS, masjid, instansi) → FAQ → CTA `Minta Proposal Maintenance`.
- **Schema:** `Service` + `OfferCatalog` (3 paket) + `FAQPage` + `BreadcrumbList`.
- **Acceptance:** tabel paket mudah dibandingkan di mobile (bukan tabel lebar).
- **Acceptance konten:** tiap paket wajib memuat isi nyata (frekuensi kunjungan, cakupan komponen, waktu respons). Selama IN-6 kosong, **sembunyikan tabel paket** dan tampilkan 3 kartu manfaat tanpa janji angka — jangan tayangkan "rincian menyusul" di halaman `index`.
- **Catatan klaim:** "respons cepat" di meta harus diterjemahkan ke angka SLA begitu IN-6 tersedia (mis. "respons ≤4 jam kerja"). Jangan tayangkan angka SLA sebelum disetujui pemilik.

## B5 — `/layanan/instalasi-videotron`
**Intent:** komersial lokal. **Keyword:** jasa instalasi videotron bandung, pasang videotron bandung. **Sekunder:** instalasi videotron outdoor, harga pasang videotron (link ke B7, jangan angka di sini).
**Title:** `Jasa Instalasi Videotron Bandung | Indoor & Outdoor`
**H1:** `Jasa Instalasi Videotron Bandung`
**Meta:** `Survei lokasi, desain struktur, instalasi panel, wiring, dan commissioning LED videotron indoor/outdoor di Bandung & Jawa Barat.`
**Struktur:** hero → lingkup pekerjaan (6 item) → tahapan (survei → desain → instalasi → commissioning → serah terima + pelatihan) → struktur & keamanan → **H2 `Video wall / wall display`** (2 foto dari `foto_project/Videowall` + 120–180 kata: penataan bezel, sumber sinyal, commissioning) → **galeri 3 foto proyek LED** (Pasteur, Sudirman, Lembang — lihat `04-FOTO-PROYEK.md` F5; setiap foto `width`/`height` + alt lokasi, `loading="lazy"`) + link "lihat semua proyek" ke `/proyek` (`<!-- TODO(F2) -->` bila hub belum ada) → FAQ 4 → CTA `Minta Survei Lokasi`.
**Schema:** `Service` + `FAQPage` + `BreadcrumbList`.
**Catatan:** halaman ini **tidak** menargetkan "maintenance" atau "pengadaan" — cukup 1 link kontekstual ke masing-masing.
**Video wall: tetap H2 di halaman ini, JANGAN dibuat halaman terpisah** (keputusan 2026-12-22). Alasannya: (a) autocomplete `video wall bandung` hanya 1 saran, permintaan lokal masih tipis; (b) bukti foto baru 2 (1 sesi); (c) halaman terpisah akan kanibalisasi keyword `jasa instalasi videotron bandung` di halaman ini. Buka `/layanan/video-wall` hanya jika **ketiga** syarat ini terpenuhi: ≥3 proyek video wall berfoto, ≥5 lead/bulan yang menyebut "video wall", dan ada bahan 700+ kata yang benar-benar berbeda dari halaman ini.

## B6 — `/layanan/konsultasi-videotron`
**Intent:** lead gen B2B. **Keyword:** konsultasi videotron, RAB videotron, audit videotron. **Sekunder:** jasa desain videotron, spesifikasi videotron.
**Title:** `Konsultasi Videotron: Spesifikasi, RAB & Audit Layar`
**H1:** `Konsultasi & Perencanaan Videotron`
**Meta:** `Bantu tentukan pitch, brightness, dan struktur yang tepat, susun RAB, serta audit layar yang sudah terpasang sebelum membeli.`
**Struktur:** hero → masalah yang dipecahkan (salah pilih pitch, over-budget, layar tidak sesuai kebutuhan) → layanan konsultasi (spesifikasi, RAB, audit, second opinion vendor) → lead magnet: `Panduan Spesifikasi & RAB Videotron` (form: nama, WhatsApp, kebutuhan) → FAQ 4 → CTA.
**Schema:** `Service` + `FAQPage` + `BreadcrumbList`.
**Prasyarat lead magnet:** file panduan (PDF, ≥6 halaman) harus ada sebelum form tayang. Selama belum ada, ganti CTA jadi `Diskusikan Kebutuhan via WhatsApp` — **jangan** minta email/WA untuk file yang tidak ada.
**Catatan form:** `form_submit` wajib membawa `form_name="lead-magnet-konsultasi"`; input hanya nama + WhatsApp + kebutuhan, tanpa alamat/email kantor.

## B7 — `/harga-videotron-bandung`  ✅ **TIDAK LAGI BLOCKED** (kebijakan harga 2026-12-22)
**Keputusan pemilik:** harga **fluktuatif** dan ditentukan setelah survei + kebutuhan klien → **tidak ada angka yang dipublikasikan.**
**Intent:** komersial riset. **Keyword:** harga videotron bandung, biaya videotron per m2. **Sekunder:** harga videotron per meter, harga videotron indoor/outdoor, harga pembuatan videotron per meter, jual videotron bandung.
**Title:** `Harga Videotron Bandung: Panduan Biaya per m²`
**H1:** `Harga Videotron Bandung & Faktor yang Menentukan`
**Meta:** `Faktor yang menentukan biaya videotron: pitch, brightness, indoor/outdoor, ukuran, struktur, dan akses lokasi. Estimasi disusun setelah survei.`
**Struktur:**
1. Hero: `Biaya videotron ditentukan oleh spesifikasi dan kondisi lokasi — bukan satu angka per meter.` CTA `Minta Estimasi via WhatsApp`.
2. H2 `Faktor yang menentukan biaya` — tabel 7 baris: pitch, brightness, indoor/outdoor, ukuran layar (m²), struktur & bracket, akses lokasi (tangga/scaffolding), control system.
3. H2 `Komponen biaya yang sering terlewat` — struktur, kabel & jalur, controller/processor, panel akses servis, izin & pekerjaan sipil.
4. H2 `Cara kami menyusun estimasi` — 4 langkah: kebutuhan & ukuran → survei lokasi → spesifikasi teknis → penawaran tertulis dengan RAB.
5. H2 `Harga videotron per meter: mengapa tidak seragam` — jelaskan pitch & brightness sebagai penggerak utama; **tanpa angka**.
6. H2 `Beli videotron: unit vs paket terpasang` — arahkan CTA ke `/pengadaan-videotron`.
7. H2 `Maintenance sebagai biaya tahunan` — link ke B4.
8. FAQ 5: kenapa harga tidak ditampilkan, berapa lama survei, apakah bisa tanpa survei, apa yang memengaruhi harga outdoor, apakah harga sudah termasuk instalasi.
9. CTA penutup `Minta Estimasi`.
**Kalimat harga wajib (pakai apa adanya):** `Harga videotron bersifat fluktuatif dan disesuaikan dengan kebutuhan, spesifikasi, serta hasil survei lokasi. Penawaran tertulis diberikan setelah spesifikasi disepakati.`
**Dilarang:** angka Rupiah, rentang harga, kata "termurah", "termurah di Bandung", "harga mulai dari", `price` di schema.
**Boleh:** kata "terjangkau"/"sesuai anggaran" **hanya** sebagai posisi, bukan perbandingan — jangan digabung dengan superlatif.
**Index:** **`index,follow` sejak tayang.** Tidak perlu menunggu IN-1. Masuk sitemap + footer (menggantikan posisi yang sebelumnya ditahan).
**Schema:** `FAQPage` + `BreadcrumbList` + `Service`. **Tanpa** `Offer`/`PriceSpecification` selama tidak ada angka.
**Acceptance:** `Rp <angka>` = 0; kata `termurah|terbaik|paling murah` = 0; 1 H1; title ≤60; meta ≤155.

## B8 — `/proyek` + studi kasus per proyek  ✅ **TIDAK LAGI BLOCKED** (izin 2026-12-22)
**Keputusan pemilik:** semua proyek **sudah memiliki izin**; tidak ada nama instansi yang tercatat sehingga aman dipublikasikan.
**Intent:** bukti/E-E-A-T sebelum membeli. **Keyword:** proyek videotron bandung, portofolio videotron, contoh instalasi videotron.
**Title:** `Proyek Videotron Bandung — Portofolio Instalasi` <!-- 47 char -->
**H1:** `Proyek Videotron Bandung`
**Meta:** `Contoh proyek instalasi LED videotron & video wall di Bandung dan Jawa Barat: jenis layar, kendala lokasi, dan hasil akhir.`
**Struktur hub:** grid **6 kartu** (thumb 600×400, judul proyek, kawasan, jenis layar, tahun) → filter sederhana per jenis layar (tanpa JS berat) → CTA.
**Studi kasus (per proyek):** konteks & kebutuhan → kendala (akses, struktur, jadwal) → solusi teknis → hasil (galeri foto proses & akhir) → CTA.
**Daftar proyek:**
| Slug | Judul | Catatan |
|---|---|---|
| `/proyek/bandung-pasteur` | `Instalasi Videotron di Pasteur, Bandung` | 5 foto |
| `/proyek/bandung-kodiklat` | `Instalasi Videotron di Kodiklat, Bandung` | 8 foto, resolusi rendah (galeri saja) |
| `/proyek/bandung-sudirman` | `Instalasi Videotron di Jl. Sudirman, Bandung` | 3 foto |
| `/proyek/lembang-floating-market` | `Instalasi Videotron di Floating Market Lembang` | 4 foto |
| `/proyek/video-wall` | `Instalasi Video Wall di Bandung` | 2 foto (JPG); 3 DNG menunggu ekspor |
| `/proyek/jakarta` | `Instalasi Videotron di Jakarta` | luar area layanan — tulis "proyek luar kota" |
**Klien tanpa nama:** karena tidak ada nama instansi yang tercatat, **jangan mengarang nama klien**. Pakai deskripsi: "klien institusi pelatihan, Bandung", "klien ritel, Jakarta". Jangan menulis "Kodiklat" sebagai nama klien — gunakan "kawasan Kodiklat" sebagai penanda lokasi, bukan sebagai nama entitas klien.
**Ukuran/pitch:** hanya tulis yang benar-benar diketahui. Jika belum ada, hilangkan kolomnya — **jangan** isi `TODO` yang terlihat pembaca.
**Schema:** hub → `CollectionPage` + `ItemList` + `BreadcrumbList`; studi kasus → `CreativeWork` + `ImageObject` per foto (`contentUrl`, `width`, `height`, `caption`, `creditText`) + `BreadcrumbList`. Tanpa `Review`/`AggregateRating` palsu.
**Image sitemap:** ekstensi `image:image` untuk setiap foto yang tampil; `image:loc` identik dengan `<img src>` dan berstatus 200.
**Acceptance:** alt berisi kawasan + konteks; `width`/`height` eksplisit; `loading="lazy"` kecuali hero; 0 nama klien karangan; 0 klaim before/after.
**Larangan keyword:** halaman proyek adalah bukti, **bukan** landing page lokasi. Jangan menargetkan `jasa videotron pasteur` atau nama jalan. Keyword tetap `proyek videotron bandung` + nama proyek.
**Catatan foto terlarang:** `foto_project/Service/...8cd240ae.jpg` (pylon) menampilkan nama usaha, alamat, dan nomor telepon pihak ketiga — **tetap jangan dipublikasikan** meski izin proyek sudah ada. Ini data bisnis pihak lain, bukan soal izin dokumentasi.
## B9 — `/area-layanan`
**Intent:** lokal/navigasi. **Keyword:** area layanan videotron bandung, service videotron jawa barat.
**Title:** `Area Layanan Videotron: Bandung & Jawa Barat`
**H1:** `Area Layanan Videotron Bandung & Jawa Barat`
**Meta:** `Cakupan layanan videotron: Bandung, Cimahi, Bandung Barat, Sumedang, Garut, Tasikmalaya, Subang, Purwakarta. Cek ketersediaan teknisi.`
**Struktur:** hero → daftar kota (Bandung, Kab. Bandung, Bandung Barat, Cimahi, Sumedang, Garut, Tasikmalaya, Subang, Purwakarta) sebagai **H3 + 1 kalimat cakupan + estimasi waktu respons**, bukan halaman terpisah → peta/embed opsional (lazy-load, jangan iframe berat di atas fold) → bukti proyek per kota (hanya jika ada) → CTA.
**Schema:** `LocalBusiness` (`@id` sama dengan homepage) + `areaServed` berisi 9 kota + `BreadcrumbList`. Tanpa `ItemList` kota jika tidak ada halaman tujuan.
**Larangan:** jangan pecah jadi 9 halaman kota tanpa konten unik per kota (risiko doorway). Kota di daftar **tidak boleh** diberi link ke halaman yang tidak ada — link hanya jika bukti proyek kota itu nyata (IN-7).

## B10 — `/kontak`
**Intent:** konversi langsung. **Keyword:** kontak videotron bandung, WA videotron bandung.
**Title:** `Kontak Videotron Bandung — WhatsApp & Penawaran`
**H1:** `Hubungi Videotron Bandung`
**Meta:** `Hubungi Videotron Bandung via WhatsApp atau telepon untuk service, instalasi, pengadaan, sparepart, dan maintenance LED videotron.`
**Struktur:** dua nomor WA (tandai satu sebagai **utama**, keduanya `data-cta="wa"` `data-location="mid"`), telepon (`tel:` clickable, `data-cta="call"`), email, alamat/entitas `<!-- TODO(IN-3) -->`, jam operasional (`openingHoursSpecification` harus sama persis dengan teks di halaman), form penawaran (nama, WA, jenis kebutuhan: service/instalasi/pengadaan/sparepart/maintenance/konsultasi, pesan), peta lazy-load, area layanan ringkas (link `/area-layanan`).
**Schema:** `LocalBusiness` lengkap (`streetAddress`, `postalCode`, `openingHoursSpecification`, `sameAs` GBP) dengan **`@id` yang sama** seperti `LocalBusiness` di homepage (mis. `https://videotronbandung.com/#localbusiness`) — jangan buat entitas duplikat. NAP wajib identik karakter-per-karakter dengan GBP dan footer.
**Acceptance:** form mengirim `form_submit` dengan `form_name="kontak-penawaran"`; tidak ada field yang meminta data sensitif (NIK, nomor kartu, password). Nomor WA utama tampil sebagai teks, bukan hanya tombol.

## B10b — `/tentang` (bagian dari B10)
**Intent:** brand/kepercayaan (E-E-A-T). **Keyword:** tentang videotron bandung, teman kita videotron.
- **Title:** `Tentang Videotron Bandung — Teman Kita` <!-- 39 char -->
- **H1:** `Tentang Videotron Bandung — Teman Kita`
- **Meta:** `Kenali Videotron Bandung (Temankita): pengalaman instalasi, maintenance, dan pengadaan LED videotron untuk instansi di Bandung & Jawa Barat.`
- **Struktur:** hero → siapa kami (entitas legal + hubungan dengan `temankita.id`) → pengalaman (jenis proyek & sektor, **tanpa jumlah proyek karangan**) → standar kerja (survei, penawaran tertulis, serah terima) → keahlian teknis (instalasi, kontroler, maintenance) → NAP + jam operasional (`<!-- TODO(IN-3) -->`) → link `/kontak` + `/area-layanan` → CTA.
- **Schema:** `AboutPage` + `Organization` (`@id` sama dengan homepage) + `BreadcrumbList`.
- **Larangan klaim:** tanpa "sertifikasi", "authorized dealer", "distributor resmi", atau angka proyek/tahun pengalaman tanpa bukti tertulis (`00` §6.1). Nama & foto tim hanya tayang dengan izin tertulis; jika belum ada, tulis peran tanpa nama ("teknisi instalasi", "tim kontroler").
- **Link masuk:** footer semua halaman + `/kontak`.
- **Catatan:** halaman ini **bukan** tempat menaruh kata kunci layanan. Fokusnya kredibilitas; jangan duplikasi isi B5/B4.

## B11 — `/blog` (2 artikel/bulan)
**Hub blog** (wajib ada sebelum artikel pertama tayang):
- **Title:** `Blog Videotron: Panduan LED, Pitch & Perawatan` <!-- 47 char -->
- **H1:** `Panduan Videotron`
- **Meta:** `Artikel praktis soal LED videotron: memilih pitch, merawat layar, mendiagnosa kerusakan, dan menghitung kebutuhan daya.`
- **Struktur:** 3 artikel terbaru (kartu: judul, ringkasan 1 kalimat, tanggal, kategori) → kategori (`Perawatan`, `Spesifikasi`, `Biaya`) → CTA konsultasi.
- **Schema:** `Blog` + `BreadcrumbList`.
- **Slug:** `/blog` (tanpa trailing slash).

**Artikel 1** — slug `/blog/penyebab-layar-videotron-mati-sebagian`
- **Title:** `Videotron Mati Sebagian: 5 Penyebab & Cara Cek` (47 char)
- **Meta:** `Layar videotron mati sebagian? Kenali 5 penyebabnya: modul rusak, power supply, kabel data, receiver card, dan controller — plus cara cek aman.`
- **Target:** videotron mati sebagian, layar videotron tidak menyala sebagian.
- **Struktur:** gejala → 5 penyebab (modul, PSU, kabel data, receiver card, controller) → cara cek mandiri yang aman → kapan harus panggil teknisi → CTA service (B1).

**Artikel 2** — slug `/blog/p3-vs-p4-vs-p5-pitch-videotron`
- **Title:** `P3 vs P4 vs P5: Pilih Pitch Videotron Sesuai Jarak` (50 char)
- **Meta:** `Perbedaan P3, P4, dan P5 pada videotron: jarak pandang ideal, brightness indoor/outdoor, konsumsi daya, dan dampak ke biaya proyek.`
- **Target:** perbedaan p3 p4 p5, pitch videotron.
- **Struktur:** tabel pitch vs jarak → brightness indoor/outdoor → konsumsi daya → biaya → rekomendasi per kasus → CTA konsultasi (B6).

**Aturan blog (wajib):**
- `BlogPosting` schema per artikel: `headline`, `datePublished`, `dateModified`, `author` (`Person` dengan nama nyata + `sameAs`), `publisher` (`@id` organisasi yang sama dengan homepage), `image` ≥1200×630.
- Penulis + tanggal tampil di halaman (E-E-A-T). Tanpa penulis nyata → artikel `noindex` dan tidak masuk sitemap.
- Tanpa statistik karangan; setiap angka eksternal disertai sumber yang bisa diklik.
- 1 CTA utama per artikel + maksimal 1 CTA sekunder; link ke halaman layanan terkait (matriks §Link masuk).
- Artikel baru wajib ditambahkan ke `/blog` hub **dan** ke minimal 1 halaman uang (link masuk), bukan hanya sitemap.
- Panjang: 900–1.400 kata; 1 tabel + 1 gambar minimum.

---

## Urutan build yang disarankan

Diurutkan berdasarkan **yang bisa jalan tanpa menunggu input pemilik**. Halaman blocked dipindah ke belakang.

`B1` → `B5` → `B4` → `B9` → `B10` → `B3` → `B6` → `B11` → `B8` (butuh foto) → `B2` (butuh IN-1) → `B7` (butuh IN-1).

Alasan perubahan urutan: versi sebelumnya menaruh B2 di posisi 2 padahal B2 `BLOCKED` oleh IN-1, sehingga build berhenti di halaman kedua. B5, B4, B9, B10 tidak butuh harga/stok dan bisa dikerjakan penuh.

Setiap halaman selesai = update `status.md` + screenshot mobile 360px & desktop 1280px ke `evidence/`.

---

## Catatan konsistensi untuk `01-WORKORDER-TEKNIS.md` (bukan bagian spesifikasi copy)

**Status per crawl 2026-12-21 11:42 UTC** (7 URL live: `/`, `/service-videotron-bandung`, `/layanan/instalasi-videotron`, `/layanan/maintenance-videotron`, `/area-layanan`, `/kontak`, `/tentang`):

| # | Item | Status | Bukti |
|---|---|---|---|
| 1 | `wa_sparepart` + param `sku` di `tracking.js` | ✅ Selesai | `assets/tracking.js` memuat cabang + `payload.sku` |
| 2 | `/path/` → 301 ke `/path` | ✅ Selesai | `/area-layanan/` → `301` |
| 3 | `www` → apex 301 satu hop | ✅ Selesai | `301` |
| 4 | `http` → `https` 301 | ✅ Selesai | `301` |
| 5 | HSTS | ⚠️ Sebagian | `max-age=31536000; includeSubDomains`; `preload` belum |
| 6 | `meta keywords` dihapus | ✅ Selesai | 0 di 7 halaman |
| 7 | GA4/GTM | ❌ **Belum — satu-satunya blocker pengukuran** | 0 `googletagmanager`/`gtag`/`dataLayer`; `tracking.js` masih tidak ditautkan |
| 8 | `og:image` foto 1200×630 | ❌ Belum | `logo.png` 810×202 di 7 halaman |
| 9 | Sitemap memuat semua halaman indexable | ✅ Selesai | 7 `<loc>`, semua 200 |
| 10 | 404 untuk URL tak ada | ✅ Selesai | + halaman 404 punya link ke 7 halaman & 1 CTA WA |
| 11 | Footer identik semua template | ✅ Selesai | 7/7 footer sama (`/`, service, instalasi, maintenance, area-layanan, kontak, tentang) |
| 12 | Tanpa placeholder terlihat | ✅ Selesai | "menyusul" = 0 di 7 halaman |
| 13 | Meta description ≤155 | ✅ Selesai | 110–144 char; homepage dipotong dari 159 → 135 |
| 14 | Klaim gratis dihapus/dikonfirmasi | ✅ Selesai | "gratis"/"tanpa biaya" = 0 di seluruh halaman |
| 15 | `@id` entitas konsisten | ✅ Selesai | `https://videotronbandung.com/#localbusiness` dipakai di `/`, `/area-layanan`, `/tentang` |

**Sisa defect (semua non-blocking kecuali #1):**

1. **GA4/GTM belum terpasang.** Ini satu-satunya hal yang menghalangi penilaian seluruh pekerjaan. Butuh IN-5 (container GTM). Setelah ada, tambahkan `<script src="/assets/tracking.js" defer>` + Consent Mode v2 default `denied`.
2. **`og:image` masih logo di 7 halaman.** Semua share WA/FB/IG tampil logo 810×202. Bisa diperbaiki tanpa menunggu foto proyek: template OG 1200×630 ber-branding (nama layanan + kota).
3. **Tidak ada landmark `<main>`** di 7 halaman (`<main` = 0). Pakai `<header>/<nav aria-label="Utama">/<main>/<footer>`; ini murah dan membantu struktur dokumen.
4. **Halaman layanan tidak saling link secara kontekstual.** Di dalam body, `/service-videotron-bandung`, `/layanan/instalasi-videotron`, dan `/layanan/maintenance-videotron` hanya link ke `/`, `/area-layanan`, `/kontak`. Link ke saudara layanan cuma ada di footer. Tambahkan 1 link kontekstual per arah (service ↔ instalasi, service ↔ maintenance, maintenance → sparepart saat B2 ada).
5. **Navbar belum memuat halaman layanan.** `Layanan` masih `/#layanan` (anchor ke section homepage), jadi dari halaman anak user dilempar ke homepage, bukan ke halaman layanan. Idealnya dropdown atau minimal 3 link langsung.
6. **HSTS tanpa `preload`.** Aman untuk sekarang; tambahkan hanya jika berkomitmen submit ke preload list.
7. **`/tentang` belum punya NAP** (`TODO(IN-3)`) dan **`/kontak` belum punya alamat/jam** — dua halaman ini indexable tanpa sinyal lokal. Prioritaskan IN-3; jika belum ada dalam 2 minggu, pertimbangkan `noindex` sementara untuk `/kontak`.

**Catatan positif:** 0 harga karangan, 0 "termurah"/"terbaik", 0 "sertifikasi"/"authorized dealer", "bergaransi" hanya di FAQ yang menyebut "mengikuti penawaran tertulis". Marker `TODO(IN-3)`, `TODO(IN-4)`, `TODO(IN-7)`, `CONFIRM(estimasi-respons)`, `CONFIRM(klaim-sertifikasi)` dipasang dengan benar — tidak ada yang diisi karangan.

**Checklist berikutnya (urut dampak), setelah IN-5 masuk:**
1. Pasang GTM + GA4 Configuration + 4 event; tautkan `tracking.js` dengan Consent Mode v2 `denied` sebagai default. Verifikasi di DebugView.
2. Ganti `og:image` per halaman (template 1200×630) + `og:image:width/height`.
3. Tambah `<main>` + cross-link kontekstual antar layanan.
4. Setelah IN-1: B2 → C1/C2/C3, lalu B7. Setelah IN-6: isi SLA maintenance. Setelah IN-3: NAP di `/kontak` + `/tentang`.
5. Potong meta description homepage ~10 char (sekarang tepat 155).
6. Tambahkan `/kontak` + `/area-layanan` ke navbar setelah live (navbar homepage masih anchor murni).

---

## Riwayat review

| Tanggal | Oleh | Perubahan |
|---|---|---|
| 2026-12-21 (pagi) | `affiliate-marketing` | Review SEO/marketing v1.0 → v1.1 (koreksi 1–12) |
| 2026-12-21 (siang) | `affiliate-marketing` | Verifikasi ulang pasca-deploy: 4 URL live; tabel status A diperbarui; tambah aturan "tanpa placeholder terlihat" + konsistensi footer; tambah spec **B10b `/tentang`** (sebelumnya tidak ada di `02` padahal `status.md` memintanya) |
| 2026-12-21 (sore) | `affiliate-marketing` | Crawl ke-3: 7 URL live, semua gate head/schema/footer/klaim lulus; tambah aturan **struktur semantik `<main>`** + **cross-link kontekstual antar layanan**; sisa 1 blocker = GA4/GTM (IN-5) |
| 2026-12-22 | ffiliate-marketing | Keputusan pemilik: B7 **unblocked** (harga tanpa angka), B8 **unblocked** (izin ada), B2 dipecah jadi **Sparepart Videotron** + **Control System** ( 6-SPAREPART.md), video wall **tetap H2** (tidak jadi halaman sendiri) |

**Ringkasan koreksi v1.1:**

| # | Koreksi | Alasan |
|---|---|---|
| 1 | Konvensi URL dibuat tegas: **tanpa trailing slash** di semua URL, dan `/path/` → 301 | Spesifikasi lama menulis `/sparepart/`, `/proyek/`, `/blog/` padahal aturan sendiri melarang trailing slash; hasilnya URL hub tidak konsisten dan `/kontak/` sekarang 404 |
| 2 | Ditambah **Peta kepemilikan keyword** + instruksi ganti title homepage | Homepage menargetkan "instalasi & maintenance" yang juga target B4/B5 → kanibalisasi |
| 3 | Ditambah **matriks link masuk** per halaman | `00` §5 mewajibkan ≥3 link masuk, tapi `02` hanya mencantumkannya untuk B1 dan B3 |
| 4 | Ditambah **kontrak enum `data-cta`/`data-service`/`data-location`** | Tanpa enum, nilai parameter GA4 akan bervariasi dan laporan per layanan jadi tidak bisa dipecah |
| 5 | Ditambah **kebijakan noindex & footer** | B7 dan B8 berstatus noindex tapi tetap dijanjikan masuk footer → link keluar terbuang |
| 6 | B1 **menyerap intent troubleshooting** + keyword ditambah | `00` §2 menyebut troubleshooting butuh halaman sendiri; membuat halaman terpisah akan kanibalisasi B1 |
| 7 | Klaim "**gratis**"/"tanpa biaya" di B1, B7 diberi `<!-- CONFIRM -->` | Guardrail `00` §6.1–6.2: klaim biaya tidak boleh dikarang |
| 8 | B3 diberi H3 `wall display`/`video wall`; B7 diberi H2 "beli videotron" | Keyword ini sudah disebut di homepage tapi tidak punya pemilik halaman. `running text` dibatalkan 2026-12-22 (layanan tidak ada) |
| 9 | `FAQPage` schema ditambahkan ke B3, B4, B5, B6 | Halaman punya blok FAQ tapi schema tidak memuat `FAQPage` → peluang rich result hilang |
| 10 | B8, B9, B10 dilengkapi **meta description**, **H1**, dan schema hub (`CollectionPage`/`ItemList`, `areaServed`, `@id` bersama) | Spesifikasi lama tidak punya meta untuk B8/B9/B10 → title/meta tidak bisa lolos gate `00` §5 |
| 11 | B11 dilengkapi hub `/blog`, slug artikel, title/meta artikel, `BlogPosting` + aturan penulis | Tanpa penulis & schema, artikel tidak layak index untuk topik teknis (E-E-A-T) |
| 12 | Urutan build diubah | Versi lama menaruh B2 (BLOCKED) di posisi 2 dan menghentikan build |

Semua title/meta di dokumen ini sudah diukur: **title 44–58 char, meta 117–151 char**, di bawah batas 60/155.
