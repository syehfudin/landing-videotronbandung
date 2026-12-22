# 06 — KATALOG SPAREPART (dua kategori + kebijakan merek)

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor | agent `infrabot` |
| Tanggal | 2026-12-22 |
| Menggantikan | `02` §B2 (versi lama satu daftar SKU campur) |
| Basis keputusan pemilik | *"Kita bisa menyediakan Sparepart dari Merk yang ada di Indonesia seperti Colorlight, Lampro, Unilumin, Magnimage dll"* + *"Pisahkan antara Sparepart Videotron dan Sparepart Control System"* |
| Status data | Merek: ✅ ada. SKU satuan + harga: ❌ belum ada |

---

## 1. Keputusan arsitektur: dua kategori, bukan satu

Ini bukan sekadar pengelompokan tampilan — ini dua intent berbeda dengan pembeli berbeda.

| | **Sparepart Videotron** | **Sparepart Control System** |
|---|---|---|
| Yang dibeli | Modul LED, power supply, receiver card, cabinet, kabel & konektor | Controller, sending card, video processor, software/lisensi |
| Pembeli | Teknisi lapangan, pemilik layar, kontraktor | Integrator, teknisi kontrol, vendor audio visual |
| Masalah | "modul saya mati 3 keping, ada stok P4?" | "processor saya tidak baca input HDMI, ada Magnimage?" |
| Siklus beli | Cepat, berdasarkan kecocokan fisik | Lebih lambat, berdasarkan kompatibilitas & fitur |
| Keyword utama | `sparepart videotron`, `modul videotron p4`, `power supply videotron` | `controller videotron`, `colorlight`, `magnimage`, `sending card` |

Mencampur keduanya dalam satu halaman membuat keduanya lemah: pembeli modul tidak butuh penjelasan processor, dan pembeli processor tersesat di daftar PSU.

---

## 2. Struktur URL (lean: 3 halaman dulu, bukan 9)

```
/sparepart                         ← hub, 2 kartu kategori
/sparepart/videotron               ← kategori: modul, PSU, receiver card, cabinet, kabel
/sparepart/control-system          ← kategori: controller, sending card, video processor
/sparepart/<kategori>/<sku>        ← template SKU, dibuat saat data SKU tersedia
```

**Jangan** membuat 9–12 halaman SKU sekarang. Tanpa SKU nyata, halaman itu jadi halaman kosong berisi "hubungi kami" — persis jenis halaman yang tidak diindeks Google dan merusak kredibilitas domain. Bangun 3 halaman + 1 template, lalu isi SKU satu per satu saat stok terkonfirmasi.

### Judul & meta (tanpa kata "Bandung" — pasar nasional)

**`/sparepart` (hub)**
- Title: `Sparepart Videotron & Control System | Modul, PSU, Controller` <!-- 57 -->
- H1: `Sparepart Videotron & Control System`
- Meta: `Sparepart LED videotron (modul, power supply, receiver card) dan control system (Colorlight, Magnimage). Cek kompatibilitas & stok via WhatsApp.` <!-- 149 -->

**`/sparepart/videotron`**
- Title: `Sparepart Videotron: Modul LED, Power Supply, Receiver Card` <!-- 57 -->
- H1: `Sparepart Videotron`
- Meta: `Modul LED P3–P5, power supply, receiver card, cabinet, dan kabel untuk perbaikan videotron. Sebutkan merek panel agar kompatibilitas bisa dicek.` <!-- 148 -->

**`/sparepart/control-system`**
- Title: `Sparepart Control System: Controller & Video Processor` <!-- 52 -->
- H1: `Sparepart Control System`
- Meta: `Controller, sending card, dan video processor untuk layar LED. Tersedia merek Colorlight, Magnimage, dan merek lain sesuai ketersediaan.` <!-- 142 -->

---

## 3. Kebijakan merek (baca sebelum menulis apa pun)

| Aturan | Boleh | Dilarang |
|---|---|---|
| Menyebut merek yang benar-benar disediakan | "Tersedia merek Colorlight, Magnimage, Unilumin, Lampro" | Menambah merek yang belum dikonfirmasi (mis. Novastar) tanpa bukti |
| Status hubungan | "menyediakan", "tersedia", "bisa kami carikan" | "distributor resmi", "authorized dealer", "agen tunggal", "resmi" |
| Keaslian barang | "original" **hanya** untuk barang yang jelas original | "original" untuk barang compatible/OEM |
| Klaim kualitas | sebutkan spesifikasi (pitch, tegangan, antarmuka) | "kualitas terbaik", "paling awet", "termurah" |
| Logo merek | boleh tampil jika memang menjual produknya | memakai logo untuk kesan afiliasi resmi |

**Pemetaan merek (konfirmasi ke pemilik sebelum tayang):**

| Merek | Umumnya di kategori | Catatan |
|---|---|---|
| Unilumin | Sparepart Videotron | Produsen panel LED |
| Lampro | Sparepart Videotron | Produsen/pemasok panel & display LED |
| Colorlight | Control System | Sending card, controller, processor |
| Magnimage | Control System | Video processor, switcher |
| *merek lain* | sesuai ketersediaan | tulis "dan merek lain sesuai stok" — jangan daftar nama yang belum pasti |

Kalau pemilik mengonfirmasi Novastar/Absen/dll, baru ditambahkan. **Jangan mengarang daftar merek** — itu klaim yang mudah dibantah.

---

## 4. Isi halaman kategori (tanpa harga)

Karena belum ada harga satuan, halaman kategori harus **berguna tanpa harga**. Struktur:

**`/sparepart/videotron`**
1. Pengantar 2 kalimat: apa yang tersedia, untuk siapa.
2. Tabel komponen: **Komponen · Fungsi · Yang perlu dicocokkan** (merek panel, pitch, ukuran modul, konektor, tegangan). Tanpa kolom harga.
3. H3 `Modul LED` — pitch yang tersedia (P2.5/P3/P3.9/P4/P5, indoor/outdoor), yang perlu dicek: scan mode, hub, ukuran kabinet.
4. H3 `Power supply` — tegangan output (5V umum), daya, dimensi, proteksi.
5. H3 `Receiver card` — antarmuka (Hub75 dsb.), kompatibilitas controller.
6. H3 `Cabinet & kabel` — ukuran kabinet, konektor daya/data.
7. `Cara cek kompatibilitas` — 3 langkah: kirim foto label modul → sebutkan merek panel & pitch → kami cocokkan stok.
8. FAQ 4: apakah bisa kirim luar kota, apakah menerima pembelian satuan, apakah ada garansi tukar, berapa lama pencarian barang.
9. CTA WA dengan template pesan berisi merek + pitch + jumlah.

**`/sparepart/control-system`**
1. Pengantar: control system untuk layar LED yang sudah terpasang maupun baru.
2. Tabel: **Perangkat · Fungsi · Yang perlu dicocokkan** (jumlah port, resolusi maksimum, antarmuka input, software).
3. H3 `Controller / sending card` — Colorlight.
4. H3 `Video processor` — Magnimage.
5. H3 `Software & konfigurasi` — setup, mapping, backup konfigurasi.
6. `Cara cek kompatibilitas` — merek controller lama, jumlah kabinet, resolusi layar, input yang dipakai.
7. FAQ 4.
8. CTA WA (`data-service="sparepart"`, `data-cta="wa_sparepart"`).

**Aturan copy:** setiap kali menyebut harga, tulis `Harga dikonfirmasi via WhatsApp — tergantung tipe dan ketersediaan stok.` Jangan menaruh angka, jangan menaruh "mulai dari Rp…".

---

## 5. Schema (kondisional)

| Kondisi | Schema |
|---|---|
| Sekarang (tanpa harga & SKU) | `CollectionPage` + `ItemList` (daftar komponen) + `BreadcrumbList`. **Tanpa** `Product`/`Offer` |
| SKU tersedia dengan harga | `Product` + `Offer` (`price`, `priceCurrency: IDR`, `availability`) + `BreadcrumbList` per halaman SKU |
| SKU tersedia tanpa harga | `Product` tanpa `offers` — boleh, tapi **tidak** akan dapat rich result harga. Jangan isi `price: 0` |

**Dilarang:** `AggregateRating`/`Review` tanpa ulasan nyata; `price` karangan; `availability: InStock` untuk barang yang belum dicek.

Karena `Product` tanpa harga tidak menghasilkan rich result, **jangan memaksa** semua SKU jadi halaman. Prioritas: 3 halaman kategori dulu (indexable, informatif), SKU menyusul.

---

## 6. SEO: apa yang realistis

| Keyword | Status halaman | Realistis? |
|---|---|---|
| `sparepart videotron` | `/sparepart` | Ya — kompetisi sedang, intent jelas |
| `sparepart led videotron` | `/sparepart/videotron` | Ya |
| `modul videotron p4` / `p5 outdoor` / `p3.9` | SKU (belum ada) | Ya, tapi butuh halaman SKU nyata + harga |
| `power supply videotron` | `/sparepart/videotron` (H3) | Ya |
| `controller videotron` | `/sparepart/control-system` | Ya |
| `colorlight` / `magnimage` | kategori (sebutan merek) | **Hati-hati** — ini query navigational. Anda hanya bisa muncul jika benar-benar menjual dan punya halaman spesifik. Jangan taruh merek di title halaman kategori utama; cukup di H3 dan tabel |
| `unilumin` / `lampro` | kategori produk | Sama — sebutan merek, bukan keyword utama |

**Jangan** memakai nama merek di title/meta halaman hub kecuali memang fokus jualan merek itu. Merek di title = klaim afiliasi yang tidak perlu.

---

## 7. Alur order (tanpa backend)

1. CTA WA prefilled: `Halo, saya butuh sparepart videotron: merek panel <...>, pitch <...>, komponen <modul/PSU/receiver>, jumlah <...>.`
2. Untuk control system: `... controller/processor merek <...>, jumlah port <...>, input <HDMI/DVI/...>.`
3. Atribut wajib: `data-cta="wa_sparepart"` `data-service="sparepart"` `data-sku` (bila halaman SKU) `data-location`.
4. Event `wa_sparepart` harus membawa `sku` — sudah didukung `assets/tracking.js`, tetapi **belum aktif** sampai GTM terpasang (IN-5).

---

## 8. Acceptance

```powershell
# 1) tiga halaman hidup, 200
foreach($p in @("/sparepart","/sparepart/videotron","/sparepart/control-system")){
  "{0,-34} {1}" -f $p,(curl.exe -s -o NUL -w "%{http_code}" "https://videotronbandung.com$p" --max-time 20)
}

# 2) tidak ada angka harga karangan
$h=(Invoke-WebRequest "https://videotronbandung.com/sparepart/videotron" -UseBasicParsing).Content
"angka Rupiah = " + ([regex]::Matches($h,'Rp\s?\d')).Count      # target 0

# 3) tidak ada klaim distribusi resmi
"klaim resmi = " + ([regex]::Matches($h,'(?i)distributor resmi|authorized|agen tunggal|termurah|terbaik')).Count   # target 0

# 4) schema tidak memuat Product/Offer tanpa harga
"product-schema = " + ([regex]::Matches($h,'"@type"\s*:\s*"Product"')).Count   # target 0 selama belum ada harga

# 5) kata "Bandung" tidak ada di title produk/kategori
(Select-String -Path ".\site\sparepart\*.html" -Pattern '<title>.*Bandung' ).Count   # target 0
```

---

## 9. Task untuk `infrabot`

| ID | Task | Prioritas | Blocker |
|---|---|---|---|
| **S1** | `/sparepart` hub + 2 kartu kategori | P1 | — |
| **S2** | `/sparepart/videotron` (tabel + 3 H3 + FAQ + CTA) | P1 | — |
| **S3** | `/sparepart/control-system` (tabel + 3 H3 + FAQ + CTA) | P1 | — |
| **S4** | Sitemap + internal link: hub dari `/`, footer, `/service-videotron-bandung` ("Komponen yang diperbaiki"), `/layanan/maintenance-videotron` | P1 | S1–S3 |
| **S5** | Template halaman SKU (tanpa publish) | P2 | daftar SKU |
| **S6** | Isi SKU + `Product` schema | P2 | harga/stok per SKU |

**Jangan** menaruh link `/sparepart` di navbar sampai S1–S3 live (hindari link 404).

**Prasyarat tayang:** konfirmasi merek yang benar-benar tersedia (tabel §3) dan apakah ada kebijakan garansi/tukar. Tanpa itu, halaman tetap boleh live sebagai katalog informatif, tetapi **jangan** mencantumkan merek yang belum dikonfirmasi.
