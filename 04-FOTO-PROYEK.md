# 04 — SKEMA DOKUMENTASI FOTO PROYEK (Marketing + SEO)

| Field | Isi |
|---|---|
| Disusun oleh | Agent `affiliate-marketing` |
| Executor | Agent `infrabot` |
| Tanggal | 2026-12-22 |
| Basis | Audit 27 file di `foto_project/` + crawl 7 URL live |
| Manifest per file | `seo/foto-manifest.csv` (27 baris, sudah dipetakan) |
| Blocker | `IN-4` — izin tertulis klien per proyek |

Tujuan: mengubah 27 foto mentah menjadi **(a) bukti E-E-A-T di `/proyek`**, **(b) aset image search**, **(c) bahan OG/GBP/sosial**. Bukan sekadar galeri.

---

## 1. Hasil audit folder (fakta, bukan asumsi)

| Proyek | Folder | File | Resolusi | Kondisi |
|---|---|---|---|---|
| Bandung — Pasteur | `Installasi_LED Bandung_Pasteur` | 5 | 4208×3120 | Siap semua ukuran |
| Bandung — Kodiklat | `Installasi_LED_Bandung_Kodiklat` | 8 | 1600×1200 (WhatsApp, sudah dikompres) | **Galeri saja** |
| Bandung — Jl. Sudirman | `Installasi_LED_Bandung_Sudirman` | 3 | 4208×3120 | Siap semua ukuran |
| Jakarta | `Installasi_LED_Jakarta` | 6 | 4208×3120 / 5648×2976 | Siap; **di luar area layanan** |
| Bandung Barat — Lembang Floating Market | `Installasi_LED_Lembang_FloatingMarket` | 4 | 4208×3120 | Siap semua ukuran |
| Service lapangan | `Service` | 2 | 1600×900 · 719×1600 | 1 layak (galeri/OG), 1 **tidak dipakai** |
| Kolase auditorium | root | 1 | 2880×2880 | **Bagus** — sumber panel + sosial |
| Kolase event | root | 1 | 2046×1034 | **Jangan untuk situs** |
| Kolase instalasi (lama) | root | 1 | 2160×3240 | Sosial saja |
| **Video wall** | `Videowall` | 5 | 4032×2268 (2 JPG) · 3 **DNG/RAW** | 2 JPG siap; 3 DNG butuh ekspor |
| **Total** | | **36** | | |

**5 proyek nyata** → syarat minimal B8 (≥3 studi kasus) **terpenuhi dari sisi jumlah**.

### Masalah yang harus dibereskan sebelum publish

| # | Temuan | Tindakan |
|---|---|---|
| 1 | Nama folder salah eja: `Installasi` | Ganti jadi `instalasi` (slug URL wajib benar) |
| 2 | Nama file tidak deskriptif (`IMG_20221128_183621.jpg`, `WhatsApp Image ...`) | Rename sesuai kolom `nama_baru` di manifest |
| 3 | Nama file mengandung spasi & kurung | Ganti hyphen + huruf kecil |
| 4 | Duplikat: `WhatsApp Image 2026-11-13 at 08.32.41-.jpeg` vs `...08.32.41.jpeg` (226 KB keduanya) | Buang satu |
| 5 | Duplikat: `IMG_20230129_114039 - Copy.jpg` | Buang |
| 6 | Foto Kodiklat 1600×1200 sudah dikompres WhatsApp | **Jangan** dipakai hero/OG — hanya galeri ≤1200 px |
| 7 | Tidak ada foto **"sebelum"** | Jangan bikin klaim before/after. Pakai label "proses" & "hasil" |
| 8 | Foto Jakarta di luar area layanan | Tampil sebagai bukti kapabilitas nasional, **bukan** halaman `/jakarta` |
| 9 | Ada kemungkinan logo/nama klien & wajah/plat terlihat | Perlu izin tertulis + blur bila perlu |
| 10 | `Service/...8cd240ae.jpg` menampilkan **nama, alamat, dan nomor telepon klien** (papan pylon) | **Jangan publikasi.** 719×1600 juga di bawah minimum 1200 px |
| 11 | `Service/...9c2791ea.jpg` gelap, terhalang scaffolding, ada orang | Boleh: crop ke area layar saja. Jangan dipakai utuh |

---

## 1b. Kebijakan kolase (keputusan per file)

Pemilik melampirkan kolase agar satu gambar mewakili beberapa layanan. Untuk **sosial/GBP/penawaran** itu efisien. Untuk **SEO** tidak: Google Images dan `ImageObject` butuh satu subjek, dan kolase tidak bisa diberi `alt` yang akurat untuk semua panelnya sekaligus.

| File | Verdict | Boleh dipakai untuk | Alasan |
|---|---|---|---|
| `20231005_105146-COLLAGE.jpg` (2880×2880) | ✅ **Pakai** | Sosial, GBP, deck **+ sumber panel** | Kualitas baik, tanpa data klien (brand sendiri "Teman Kita"), menunjukkan proses + hasil. 2 kolom × 1440 px → panel layak diekstrak untuk galeri & OG `/tentang` |
| `IMG_20221123_031823-COLLAGE.jpg` (2046×1034) | ⚠️ **Sosial saja, jangan di situs** | Instagram/GBP/Temankita | 3 kolom di 2046 px = ~682 px/panel (di bawah minimum). Isinya control room + kerumunan + booth event → berkesan **event/rental**, bertentangan dengan posisi non-rental. Kerumunan juga berisiko privasi |
| `IMG_20230120_091551-COLLAGE.jpg` (2160×3240) | ⚠️ Arsip sosial | Sosial | Vertikal 1:2 — tidak bisa dipakai OG/hero |

**Aturan kolase:**
1. **Jangan** jadikan kolase sebagai `og:image` — rasio 1:1/portrait akan ter-crop jelek di kartu 1.91:1 dan teks di dalamnya jadi tidak terbaca.
2. **Jangan** jadikan kolase sebagai `ImageObject` utama halaman studi kasus — caption jadi ambigu ("proyek mana?").
3. **Boleh** diekstrak jadi panel **hanya jika** panel ≥1200 px lebar. Setelah diekstrak, perlakukan sebagai foto biasa (rename, alt, width/height).
4. Untuk sosial, kolase justru **lebih baik** daripada 4 foto terpisah: 1 unggahan = 1 cerita proses→hasil.
5. Jangan pakai kolase yang sama di dua halaman berbeda.

---

## 1c. Foto yang masih dibutuhkan (rekomendasi untuk pemilik)

Kolase menutup kebutuhan **instalasi indoor** dan sebagian **/tentang**. Yang belum ada sama sekali:

| # | Kebutuhan | Dipakai di | Spesifikasi minimal |
|---|---|---|---|
| 1 | Close-up **modul / power supply / receiver card** sedang dicek atau diganti (tangan teknisi terlihat) | OG + hero `/service-videotron-bandung` | landscape ≥1600×900, terang, tanpa wajah jelas |
| 2 | Teknisi **membersihkan panel / kipas** atau memegang alat ukur | OG + hero `/layanan/maintenance-videotron` | landscape ≥1600×900 |
| 3 | ~~Running text~~ | — | **DIBATALKAN 2026-12-22** — layanan running text tidak ada (`05`) |
| 4 | ~~Video wall~~ | — | ✅ **SELESAI** — `foto_project/Videowall` (2 JPG 4032×2268) |
| 5 | **Tim/teknisi di lokasi kerja** (bukan pose, sedang bekerja) | OG `/tentang` + `/kontak` | landscape ≥1600×900, wajah boleh blur |
| 6 | Foto **"sebelum"** untuk 1–2 proyek yang sudah ada | Klaim before/after di studi kasus | sama sudut dengan foto "sesudah" |
| 7 | Ekspor **JPEG** dari 3 file `.dng` di `Videowall` | Galeri video wall | JPEG kualitas asli, ≥2000 px lebar |

Catatan: 5 dari 6 foto di atas **tidak butuh proyek baru** — cukup diambil saat kunjungan service/maintenance berikutnya. Itu jalur termurah untuk melengkapi OG per topik.

---

## 2. Struktur folder produksi

```
site/assets/proyek/
├── bandung-pasteur/
│   ├── bandung-pasteur-01-1600.webp      hero   1600×900   ≤180 KB
│   ├── bandung-pasteur-01-1200.webp      galeri 1200×800   ≤120 KB
│   ├── bandung-pasteur-01-600.webp       thumb   600×400   ≤40 KB
│   ├── bandung-pasteur-01-og.jpg         og     1200×630   ≤200 KB
│   └── bandung-pasteur-02..05 (pola sama)
├── bandung-kodiklat/        (galeri + thumb saja, tanpa hero/og)
├── bandung-sudirman/
├── jakarta/
└── lembang-floating-market/
```

Aturan:
- **Satu foto = satu slug**, dipakai lintas halaman dengan URL yang sama (jangan duplikasi file per halaman — bikin duplikat gambar & boros crawl).
- WebP q80 untuk halaman, **JPG untuk OG** (kompatibilitas preview WA/FB paling aman).
- Simpan `width`/`height` di atribut `<img>` untuk mencegah CLS.
- Hero: `loading="eager"` + `fetchpriority="high"`. Galeri: `loading="lazy"`.
- Strip EXIF GPS (privasi lokasi klien). Simpan file asli di luar `site/`.
- **Cache aset `immutable` 7 hari:** mengganti isi file di URL yang sama tidak akan terlihat sampai TTL habis. Karena itu, saat mengganti gambar, **pakai nama berversi** (`-v2`) lalu perbarui referensi. Jangan menimpa file lama.

---

## 3. Aturan alt text & caption (jangan dikarang)

Formula alt (≤125 char):

```
{jenis layar} di {lokasi}, {kota} — {konteks pemasangan}
```

Contoh yang benar (aman, tanpa fakta yang belum diketahui):

- `"Videotron LED di Pasteur, Bandung — pemasangan oleh teknisi Videotron Bandung"`
- `"Videotron LED di Kodiklat, Bandung — instalasi indoor"`
- `"Videotron LED di Jl. Sudirman, Bandung — pemasangan outdoor"`

Yang **tidak boleh**:
- `"videotron bandung videotron bandung videotron bandung"` (keyword stuffing → abaikan)
- `"videotron P3 4x6 outdoor resolusi 4K"` bila pitch/ukuran tidak diketahui → **isi `TODO(IN-4)` dulu**
- Alt identik di 5 proyek (Google membaca alt sebagai konteks, duplikasi = tidak berguna)
- Alt kosong atau hanya `"foto"`

Caption (`<figcaption>`) 1 kalimat, boleh lebih deskriptif daripada alt, tetap tanpa klaim yang belum terverifikasi.

---

## 4. Arsitektur halaman

### 4.1 `/proyek` (hub) — F2

- Struktur: hero ringkas → **grid 5 kartu** (thumb 600×400, judul proyek, lokasi, jenis layar, tahun) → filter sederhana per jenis (indoor/outdoor) → CTA `Diskusikan Proyek Anda`.
- Title/meta sudah ditetapkan di `02` B8.
- Schema: `CollectionPage` + `ItemList` (5 `ListItem` → URL studi kasus) + `BreadcrumbList`.
- Setiap kartu: `<a>` membungkus gambar + `alt` = alt foto thumb.

### 4.2 Halaman studi kasus — F3

Satu halaman per proyek:

| Slug | Judul | Catatan |
|---|---|---|
| `/proyek/bandung-pasteur` | `Instalasi Videotron di Pasteur, Bandung` | dalam area |
| `/proyek/bandung-kodiklat` | `Instalasi Videotron di Kodiklat, Bandung` | 8 foto, resolusi rendah |
| `/proyek/bandung-sudirman` | `Instalasi Videotron di Jl. Sudirman, Bandung` | 3 foto |
| `/proyek/lembang-floating-market` | `Instalasi Videotron di Floating Market Lembang` | Bandung Barat |
| `/proyek/jakarta` | `Instalasi Videotron di Jakarta` | luar area — tulis "proyek luar kota" |

Struktur wajib per halaman (`02` B8): konteks & kebutuhan → kendala (akses/struktur/jadwal) → solusi teknis → hasil (galeri + ukuran/pitch `TODO(IN-4)`) → testimoni asli `TODO(IN-4)` → CTA.

**Larangan penting:** halaman ini adalah **bukti proyek**, bukan landing page lokasi. Jangan menargetkan keyword `jasa videotron pasteur`, `videotron sudirman`, dst. — itu pintu masuk doorway. Keyword halaman = `proyek videotron bandung`, `contoh instalasi videotron`.

### 4.3 Galeri di halaman layanan — F5

| Halaman | Foto | Posisi |
|---|---|---|
| `/layanan/instalasi-videotron` | 3 (Pasteur 01, Sudirman 01, Lembang 01) | setelah "Tahapan instalasi" |
| `/service-videotron-bandung` | 1 (Kodiklat 01) | setelah "Komponen yang diperbaiki" |
| `/layanan/maintenance-videotron` | 1 (Kodiklat 02) | setelah "Apa yang dicek" |

Link "lihat semua proyek" ke `/proyek` **ditahan** sampai F2 live (`<!-- TODO(F2) -->`) — jangan menaruh link yang 404.

### 4.4 OG image dari foto asli — F6

`site/assets/og/` sudah berisi 12 OG sintetis. Ganti **2** dengan foto nyata:
- `og-home.jpg` → crop 1200×630 dari `bandung-pasteur-01`
- `og-instalasi.jpg` → crop 1200×630 dari `bandung-sudirman-01`

Sisanya tetap sintetis. Alasan: preview WA dengan foto nyata jauh lebih dipercaya daripada kartu teks, tapi jangan semua halaman pakai foto yang sama.

---

## 5. Schema & image sitemap

### 5.1 `ImageObject` per halaman studi kasus

```json
{
  "@context": "https://schema.org",
  "@type": "ImageObject",
  "contentUrl": "https://videotronbandung.com/assets/proyek/bandung-pasteur/bandung-pasteur-01-1200.webp",
  "width": 1200,
  "height": 800,
  "caption": "Pemasangan videotron di Pasteur, Bandung.",
  "creditText": "Videotron Bandung - Teman Kita",
  "creator": { "@id": "https://videotronbandung.com/#localbusiness" },
  "copyrightNotice": "© Videotron Bandung - Teman Kita",
  "acquireLicensePage": "https://videotronbandung.com/kontak"
}
```

`contentUrl` wajib dapat di-crawl (jangan diblokir `robots.txt`, jangan butuh cookie).

### 5.2 Image sitemap — F4

Tambahkan ekstensi image di `sitemap.xml` (namespace `http://www.google.com/schemas/sitemap-image/1.1`):

```xml
<url>
  <loc>https://videotronbandung.com/proyek/bandung-pasteur</loc>
  <lastmod>2026-12-22</lastmod>
  <image:image>
    <image:loc>https://videotronbandung.com/assets/proyek/bandung-pasteur/bandung-pasteur-01-1200.webp</image:loc>
    <image:title>Instalasi videotron di Pasteur, Bandung</image:title>
    <image:caption>Pemasangan videotron di Pasteur, Bandung.</image:caption>
  </image:image>
</url>
```

Aturan: maksimal **1.000 gambar per sitemap**, hanya gambar yang benar-benar tampil di halaman itu. Jangan masukkan foto yang tidak ada di halaman (`image:loc` wajib cocok dengan `<img src>`).

### 5.3 Peran image search

Query gambar yang realistis dimenangkan: `videotron indoor`, `videotron lobby kantor`, `video wall kantor`, `videotron outdoor bandung`. Ini kanal tambahan bersifat **pelengkap**, bukan pengganti pencarian web. Jangan mengukur keberhasilan dari image search saja.

---

## 6. Distribusi non-SEO (nilai marketing langsung)

| Kanal | Aksi | Frekuensi |
|---|---|---|
| **Google Business Profile** | Upload 3–5 foto per minggu, campur: hasil instalasi, tim bekerja, proses. Foto GBP memicu klik "Rute"/"Telepon" | mingguan |
| **WhatsApp** | 1 foto + 1 kalimat konteks saat follow-up penawaran ("ini hasil di Pasteur, ukuran serupa") | per lead |
| **Instagram/TikTok** | carousel 3–5 foto per proyek, tanpa klaim harga | 2×/minggu |
| **Penawaran B2B** | sisipkan 2 foto proyek paling mirip ke deck/RAB | per proposal |
| **Marketplace/direktori** | foto yang sama, nama file sudah deskriptif (membantu unduhan & pengenalan) | sekali setup |

Aturan: **jangan pakai foto proyek klien A di penawaran klien B secara eksplisit** dengan menyebut nama klien A. Sebut "proyek serupa di Bandung" kecuali ada izin.

---

## 7. Izin & kepatuhan (blocker IN-4)

| Item | Aturan |
|---|---|
| Izin publikasi | Wajib tertulis per klien. Tanpa izin → `noindex` halaman proyek itu, foto tidak dipakai |
| Nama/logo klien | Hanya dengan izin. Tanpa izin → "klien institusi pelatihan, Bandung" |
| Wajah & plat nomor | Blur bila terlihat, kecuali ada izin |
| Lokasi presisi | Jangan tulis alamat lengkap; cukup nama kawasan (Pasteur, Sudirman) |
| Klaim | Tanpa ukuran/pitch/tahun yang dikarang. Isi `TODO(IN-4)` |
| Foto "sebelum" | Tidak ada → jangan membuat klaim before/after |
| Foto AI/stock | **Dilarang** dipakai sebagai dokumentasi proyek |

**Kodiklat** perlu perhatian khusus: jika klien adalah lembaga pemerintah/diklat, minta izin tertulis tertutama untuk logo instansi. Sampai izin ada, halaman Kodiklat `noindex`.

---

## 8. Task untuk `infrabot`

| ID | Task | Prioritas | Blocker |
|---|---|---|---|
| **F1** | Normalisasi aset: dedupe, rename sesuai manifest, konversi 3 ukuran + OG, strip EXIF GPS, pindah ke `site/assets/proyek/` | P0 | — (bisa jalan sekarang) |
| **F2** | `/proyek` hub: 5 kartu + `CollectionPage`/`ItemList` + link masuk dari `/`, `/layanan/instalasi-videotron`, `/pengadaan-videotron` | P0 | izin per proyek |
| **F3** | 5 halaman studi kasus + `CreativeWork` + `ImageObject` | P1 | izin per proyek |
| **F4** | Image sitemap (`image:image`) + submit ulang | P0 | F1–F3 |
| **F5** | Galeri di 3 halaman layanan (5 foto) + link ke `/proyek` | P2 | F1 |
| **F6** | Ganti `og-home.jpg` & `og-instalasi.jpg` dengan crop foto asli | P1 | F1 |
| **F7** | Paket GBP: 10 foto siap upload, nama file deskriptif, ukuran ≤1 MB | P2 | izin |
| **F8** | Ekstrak panel dari `kolase-auditorium` (2880×2880) menjadi 3–4 foto mandiri ≥1200 px: (a) teknisi di tangga + rangka, (b) wiring/rangka belakang, (c) layar final menyala | P1 | — |

**Urutan F2 vs F3 (menjawab pertanyaan infrabot §5.4):** kerjakan **satu rilis bersama** — 5 studi kasus (F3) + hub `/proyek` (F2). Kartu di hub wajib punya tujuan; hub yang live tanpa halaman studi kasus berarti kartu 404. Kalau harus bertahap: **F3 dulu, hub 1 commit setelahnya**, jangan sebaliknya.

### Acceptance F1

```powershell
# semua gambar ada, webp, ukuran wajar
Get-ChildItem "site\assets\proyek" -Recurse -File | Group-Object Extension |
  Select-Object Name, Count
# target: .webp = 3x jumlah foto terpakai, .jpg = jumlah halaman OG

# tidak ada nama file berspasi / huruf besar
Get-ChildItem "site\assets\proyek" -Recurse -File |
  Where-Object { $_.Name -cmatch '[A-Z ]' } | Select-Object Name
# target: 0 hasil

# ukuran
Get-ChildItem "site\assets\proyek" -Recurse -File |
  Where-Object { $_.Length -gt 200KB } | Select-Object Name, Length
# target: 0 hasil
```

### Acceptance F4

```powershell
$sm=[xml](Invoke-WebRequest "https://videotronbandung.com/sitemap.xml").Content
$ns=New-Object System.Xml.XmlNamespaceManager($sm.NameTable)
$ns.AddNamespace('s','http://www.sitemaps.org/schemas/sitemap/0.9')
$ns.AddNamespace('image','http://www.google.com/schemas/sitemap-image/1.1')
$sm.SelectNodes('//image:image',$ns).Count   # target: >= jumlah foto galeri
$sm.SelectNodes('//image:loc',$ns) | ForEach-Object { $_.InnerText }
```

Lalu cek tiap `image:loc` → status 200 dan `Content-Type: image/webp`.

### Acceptance F2/F3

```powershell
# gambar punya alt + width + height
foreach($u in @("/proyek","/proyek/bandung-pasteur")){
  $h=(Invoke-WebRequest ("https://videotronbandung.com"+$u) -UseBasicParsing).Content
  $imgs=[regex]::Matches($h,'<img [^>]*>')
  "{0}: img={1} alt={2} width={3}" -f $u,$imgs.Count,
    ([regex]::Matches($h,'<img [^>]*alt="[^"]+"')).Count,
    ([regex]::Matches($h,'<img [^>]*width=')).Count
}
```

---

## 9. Dampak yang bisa dijanjikan (dan yang tidak)

| Bisa | Tidak bisa |
|---|---|
| `/proyek` memenuhi syarat index (5 > 3 proyek) sehingga B8 bisa lepas dari `BLOCKED` | Menjamin foto muncul di Google Images posisi 1 |
| E-E-A-T: klaim "berpengalaman" jadi punya bukti visual | Menggantikan kebutuhan ulasan Google |
| OG image nyata menaikkan CTR share WA/FB | Menaikkan peringkat `videotron bandung` sendirian |
| Galeri menambah waktu di halaman + turunkan bounce | Menggantikan backlink |
| Image sitemap mempercepat penemuan 27 gambar | — |

---

## 10. Ringkasan: satu foto, empat kanal

```
foto mentah
   └─> normalisasi (F1)
        ├─> /proyek + studi kasus  ......... SEO (bukti, long-tail, E-E-A-T)
        ├─> galeri halaman layanan ......... konversi (meyakinkan yang ragu)
        ├─> og:image ....................... distribusi (CTR share WA/FB)
        ├─> image sitemap .................. penemuan (image search)
        └─> GBP + WA + sosial .............. leads langsung
```

Tanpa izin klien (IN-4), jalur SEO-nya ditahan. F1, F5, dan F6 tetap bisa dikerjakan sekarang karena tidak butuh izin — hanya F2/F3/F7 yang menunggu.
