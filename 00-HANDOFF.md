# 00 — HANDOFF: SEO & Marketing Implementation, videotronbandung.com

| Field | Isi |
|---|---|
| Dokumen | Paket serah terima (handoff) pekerjaan website |
| Disusun oleh | Agent `affiliate-marketing` (marketing & SEO review) |
| Dieksekusi oleh | Agent `infrabot` (implementasi teknis) |
| Tanggal audit | 2026-12-21, crawl langsung `https://videotronbandung.com` |
| Status | READY — menunggu input pemilik (lihat §7) untuk task B2, B7, C1–C3 |
| Versi | 1.0 |

Baca file dalam urutan ini: **00 → 01 → 02 → 03 → 04 → 05 → 06**. Jangan mulai Task B sebelum Task A selesai (A adalah fondasi pengukuran; tanpa itu hasil kerja tidak bisa dinilai).

---

## 1. Protokol serah terima antar-agent

Tidak ada kanal pesan langsung antar-agent di lingkungan ini. Mekanisme yang dipakai:

1. **File-based handoff (utama).** Folder ini adalah kontrak kerja. `infrabot` mengerjakan task, menulis bukti ke `evidence/`, lalu memperbarui tabel status di `status.md`.
2. **Agent Manager (manual, oleh pemilik).** Jika `infrabot` dijalankan sebagai sesi Agent Manager, pemilik menempelkan path file ini ke prompt sesi tersebut.
3. **Board (tidak tersedia).** Board saat ini hanya berisi sesi `affiliate-marketing`; `infrabot` bukan partisipan, jadi tidak bisa dipanggil lewat board.

Aturan: perubahan copy/klaim marketing **tidak** diputuskan oleh `infrabot`. Jika spesifikasi terasa salah, `infrabot` menandai `BLOCKED` + alasan di `status.md`, bukan mengarang sendiri.

---

## 2. Fakta bisnis (mengikat, jangan diubah)

| Lini | Ada? | Konsekuensi teknis |
|---|---|---|
| Pengadaan / penjualan unit videotron | ✅ | Butuh halaman proyek + dokumen penawaran, bukan halaman "sewa" |
| Sparepart (modul, PSU, receiver card, controller) | ✅ | Butuh katalog produk + `Product` schema + Merchant Center; **nasional**, judul tanpa kata "Bandung" |
| Instalasi | ✅ | Halaman layanan lokal, landing page kampanye |
| Maintenance bulanan/tahunan | ✅ | Halaman kontrak + SLA; recurring, bukan transaksional |
| Troubleshooting | ✅ | Intent urgent; halaman terpisah, CTA telepon/WA di atas |
| Konsultasi / spesifikasi / RAB | ✅ | Halaman konsultasi + lead magnet |
| Video wall / wall display | ✅ | Lini nyata, **punya bukti foto** (`foto_project/Videowall`, 2 JPG siap + 3 DNG) — layak ditargetkan sebagai keyword |
| **Running text** | ❌ **TIDAK ADA** (dihapus 2026-12-22 atas instruksi pemilik) | Jangan diklaim di copy, jangan dibuat halamannya, jangan ditargetkan sebagai keyword. Langkah penghapusan: `05-KOREKSI-RUNNING-TEXT.md` |
| **Sewa / rental videotron** | ❌ **TIDAK ADA** | Kata "sewa/rental" = negatif di iklan; jangan dibuat halamannya |

Brand: "Videotron Bandung - Teman Kita", bagian dari Temankita (`https://temankita.id/`). NAP dan nama entitas harus identik di situs, schema, dan Google Business Profile.

---

## 3. Audit kondisi saat ini (bukti crawl)

| # | Temuan | Bukti | Dampak |
|---|---|---|---|
| 1 | Hanya **1 URL** terindeks-able | `sitemap.xml` berisi 1 `<url>`; seluruh navigasi anchor (`#layanan`) | Tidak bisa menargetkan >1 intent; tanpa graf internal |
| 2 | Tidak ada analytics produk | HTML tidak memuat GA4/GTM/Meta Pixel; hanya beacon Cloudflare Insights | Semua kampanye tidak terukur |
| 3 | `www.` tidak resolve | `Resolve-DnsName www.videotronbandung.com` → *DNS name does not exist* | Klik iklan/ketik manual via `www` gagal total |
| 4 | `og:image` = logo 810×202 | `<meta property="og:image" content=".../assets/logo.png">` | Preview share WA/FB jelek; tidak ada foto proyek |
| 5 | `meta keywords` masih ada | `<meta name="keywords" ...>` | Tidak dipakai Google; noise |
| 6 | Tidak ada HSTS | Header `Strict-Transport-Security` absen | Minor |
| 7 | HTML tanpa kompresi | 17.431 byte, `Content-Encoding` kosong | Minor (bisa Brotli) |
| 8 | Schema dasar sudah ada | `LocalBusiness`, `FAQPage`, `OfferCatalog` | Baik; kurang `streetAddress`, `openingHours`, `Service` per layanan |
| 9 | Aset ringan | CSS 8,1 + 1,5 + 9,2 KB; JS 1,4 KB; logo 15,8 KB | Fondasi performa sehat |
| 10 | Tidak ada bukti sosial | 0 foto proyek, 0 testimoni, 0 logo klien | Konversi & E-E-A-T lemah |
| 11 | Tidak ada sinyal harga | Halaman harga tidak ada | Lead tidak tersaring |
| 12 | Canonical & title/meta | Benar, self-referencing | Pertahankan pola ini di semua halaman baru |

---

## 4. Urutan eksekusi (dependency)

```
A (fondasi: redirect, sitemap, tracking, header, 404, head hygiene)
 └─> B1 service-urgent  ──> kampanye iklan 1 (bisa jalan)
 └─> B2 sparepart hub + SKU ──> C (Product schema + Merchant Center)
 └─> B3 pengadaan ──> B5 instalasi
 └─> B4 maintenance
 └─> B6 konsultasi, B7 harga, B8 proyek, B9 area, B10 kontak
 └─> B11 blog (2 artikel/bulan)
 └─> D (verifikasi pengukuran, QA gate)
```

Jangan menunda A karena menunggu foto/harga. A bisa jalan hari ini dengan data yang sudah ada.

---

## 5. Definition of Done global (gate sebelum lapor selesai)

| Kriteria | Ambang | Cara cek |
|---|---|---|
| Title unik ≤60 char, meta ≤155 char | 100% halaman | `01` §7 skrip 1 |
| Canonical self-referencing, 1 H1/halaman | 100% | skrip 1 + review HTML |
| Schema valid | 0 error di validator | `https://validator.schema.org/validate` |
| Sitemap hanya URL 200 + canonical | 0 entri salah | `Invoke-WebRequest /sitemap.xml` |
| `www` → apex 301, `http` → `https` 301 | lolos | skrip 2 |
| HSTS aktif | header ada | skrip 2 |
| LCP ≤2,5 s (mobile, p75), INP ≤200 ms, CLS ≤0,1 | per template | PageSpeed Insights |
| Budget aset | HTML ≤60 KB, CSS total ≤30 KB, JS ≤20 KB, hero ≤120 KB | skrip 3 |
| Event GA4 | `wa_click`, `call_click`, `form_submit` terkirim dengan parameter | GA4 DebugView |
| Internal link | tiap halaman baru punya ≥3 link masuk dari halaman lain | skrip 4 |
| Tanpa klaim fiktif | 0 harga/testimoni/sertifikat karangan | review manual |

---

## 6. Guardrail (larangan untuk `infrabot`)

1. Jangan mengarang harga, stok, testimoni, nama klien, sertifikat, atau nomor legal.
2. Jangan menulis klaim "termurah", "terbaik", "bergaransi resmi" kecuali pemilik memberi bukti tertulis.
3. Jangan mengubah copy headline/CTA yang sudah disetujui di `02` tanpa persetujuan `affiliate-marketing`.
4. Jangan meng-index halaman placeholder/kosong (pakai `noindex` sampai konten siap).
5. Jangan membuat halaman kota kembar (Cimahi/Garut/Tasikmalaya) — risiko doorway. Satu halaman `/area-layanan` saja.
6. Jangan memasang tag yang mengirim PII tanpa consent; hormati UU PDP.
7. Jangan mengubah desain/branding global, font, atau struktur visual di luar yang diminta.
8. Jangan menyentuh `assets/logo.png` sebagai `og:image` setelah diganti — file logo tetap dipakai di header.
9. Sparepart: jangan tulis "original" bila barang compatible; nyatakan apa adanya.

---

## 7. Input yang wajib dari pemilik (blocking)

| ID | Dibutuhkan untuk | Isi |
|---|---|---|
| IN-1 | B2, C1–C3 | Daftar SKU + harga satuan + status stok + kebijakan garansi/tukar. **Status 2026-12-22:** merek tersedia (Colorlight, Lampro, Unilumin, Magnimage) ✅; **harga = kebijakan tanpa angka** (B7 unblocked) ✅; SKU + harga satuan per item ❌ |
| IN-2 | B2, C3 | Cakupan kirim (dalam/luar kota), ekspedisi yang dipakai |
| IN-3 | B10, A6(schema) | Alamat/entitas legal, jam operasional, nomor WA utama, email resmi |
| IN-4 | B3, B8 | **✅ SELESAI 2026-12-22** — izin publikasi proyek diberikan; tidak ada nama instansi yang tercatat. Sisa: dokumen legal untuk B3 (opsional) |
| IN-5 | A4 | Akses GA4 property + GTM container (atau izin membuat baru) |
| IN-6 | B4 | Isi SLA: waktu respons, frekuensi kunjungan, cakupan suku cadang |
| IN-7 | B9 | Bukti proyek per kota (jika ingin halaman area lebih dari satu) |

Sampai input tersedia: buat halaman dengan bagian bertanda `<!-- TODO(IN-x) -->` dan `noindex` bila >30% konten kosong.

---

## 8. Format laporan balik

Tulis `status.md` di folder ini dengan tabel:

| Task | Status | Bukti (path file / URL / screenshot) | Catatan / blocker |
|---|---|---|---|
| A2 | DONE | `evidence/A2-headers.txt` | www 301 aktif |
| B2 | BLOCKED | — | menunggu IN-1 (harga SKU) |

Aturan bukti: sertakan output perintah verifikasi apa adanya (bukan ringkasan), screenshot untuk perubahan visual, dan commit hash untuk setiap task.

---

## 9. Indeks file

| File | Isi |
|---|---|
| `00-HANDOFF.md` | Dokumen ini: konteks, protokol, audit, gate, guardrail |
| `01-WORKORDER-TEKNIS.md` | Task A (fondasi), C (katalog/Merchant), D (verifikasi) — lengkap dengan acceptance + perintah verifikasi |
| `02-SPESIFIKASI-HALAMAN.md` | Task B1–B11: URL, title, meta, H1, struktur bagian, schema, CTA, internal link |
| `03-REKOMENDASI-TEKNIS.md` | Tindak lanjut audit 2026-12-22 (T1–T12): GTM/GA4, lubang tracking CTA, OG image per halaman, cross-link, `<main>`, navbar, `/index` 301, percepatan indexing. Baca setelah `02` |
| `04-FOTO-PROYEK.md` | Skema dokumentasi foto proyek (F1–F7): normalisasi aset, `/proyek` + studi kasus, `ImageObject`, image sitemap, galeri, distribusi GBP. Manifest: `seo/foto-manifest.csv` |
| LAPORAN-AFFILIATE-2026-12-22.md | Balasan atas laporan infrabot: keputusan D1–D5, koreksi  4, penilaian foto kolase, task F1b/F8/F6b/F5b/F4b |
