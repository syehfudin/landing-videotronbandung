# 05 — KOREKSI LAYANAN: RUNNING TEXT DIHAPUS + ASET VIDEO WALL

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor | agent `infrabot` |
| Tanggal | 2026-12-22 |
| Sumber | Instruksi pemilik: *"Untuk Running Text ditakeout saja karena saya tidak menyediakan Running Text"* |
| Sifat | **Perubahan fakta bisnis** — menimpa copy yang sudah live. Bukan saran |
| Dampak | 14 kemunculan "running text" di 7 file `site/`, plus 4 dokumen kerja |

---

## 1. Fakta yang mengikat sekarang

| Lini | Status |
|---|---|
| LED Videotron (indoor/outdoor/semi-outdoor) | ✅ ada |
| **Video wall / wall display** | ✅ ada — **kini punya bukti foto** (`foto_project/Videowall`) |
| Instalasi, maintenance, troubleshooting, pengadaan, konsultasi | ✅ ada |
| Sparepart (modul, PSU, receiver card, controller) | ✅ ada |
| **Running text** | ❌ **TIDAK ADA — hapus semua klaim** |
| Sewa/rental | ❌ tidak ada |

**Konsekuensi:** setiap kalimat yang menjanjikan running text adalah **klaim layanan yang tidak bisa dipenuhi**. Itu risiko komplain, bukan sekadar isu SEO. Harus turun hari ini.

---

## 2. Daftar edit (11 titik, verbatim)

### 2.1 `site/index.html` — 5 titik

**(1) baris 20 — `og:description`**
```html
<!-- LAMA -->
<meta property="og:description" content="Jasa instalasi, maintenance, dan troubleshooting LED Videotron, Wall Display &amp; Running Text di Bandung dan Jawa Barat." />
<!-- BARU -->
<meta property="og:description" content="Jasa instalasi, maintenance, dan troubleshooting LED Videotron &amp; Video Wall di Bandung dan Jawa Barat." />
```

**(2) baris 47 — `LocalBusiness.description` (JSON-LD)**
```json
// LAMA
"description": "Jasa instalasi, maintenance, dan troubleshooting LED Videotron, Wall Display, dan Running Text di Bandung dan Jawa Barat.",
// BARU
"description": "Jasa instalasi, maintenance, dan troubleshooting LED Videotron dan Video Wall di Bandung dan Jawa Barat.",
```

**(3) baris 156–159 — sub-hero**
```html
<!-- LAMA -->
<strong>Videotron Bandung - Teman Kita</strong> adalah layanan <strong>instalasi</strong>,
<strong>maintenance</strong>, dan <strong>troubleshooting</strong> LED Videotron, Wall Display,
dan Running Text untuk wilayah Bandung dan sekitarnya &mdash; dikerjakan teknisi berpengalaman
dengan hasil yang rapi dan tahan lama.
<!-- BARU -->
<strong>Videotron Bandung - Teman Kita</strong> adalah layanan <strong>instalasi</strong>,
<strong>maintenance</strong>, dan <strong>troubleshooting</strong> LED Videotron dan Video Wall
untuk wilayah Bandung dan sekitarnya &mdash; dikerjakan teknisi berpengalaman
dengan hasil yang rapi dan tahan lama.
```

**(4) baris 179 — sub judul section layanan**
```html
<!-- LAMA -->
<p>LED Videotron, Wall Display, dan Running Text &mdash; ditangani teknisi berpengalaman.</p>
<!-- BARU -->
<p>LED Videotron dan Video Wall &mdash; ditangani teknisi berpengalaman.</p>
```

**(5) baris 230–239 — kartu "Running Text" diganti kartu "Sparepart &amp; Komponen"**
```html
<!-- LAMA -->
        <article class="card">
          <div class="card__icon">&#128221;</div>
          <h3>Running Text</h3>
          <p>Papan informasi digital untuk toko, kantor, masjid, dan instansi.</p>
          <ul class="checks">
            <li>Indoor &amp; outdoor</li>
            <li>Setup jadwal &amp; template teks</li>
            <li>Panduan operasional untuk staf</li>
          </ul>
        </article>

<!-- BARU -->
        <article class="card">
          <div class="card__icon">&#128230;</div>
          <h3>Sparepart &amp; Komponen</h3>
          <p>Modul LED, power supply, receiver card, dan controller untuk perbaikan maupun penggantian.</p>
          <ul class="checks">
            <li>Pengecekan kompatibilitas modul</li>
            <li>Penggantian oleh teknisi</li>
            <li>Konsultasi stok via WhatsApp</li>
          </ul>
          <p><a class="link" href="/service-videotron-bandung">Komponen yang kami perbaiki</a></p>
        </article>
```
Alasan memilih Sparepart: itu lini nyata (`00` §2) dan menangkap keyword `sparepart videotron`. Link diarahkan ke `/service-videotron-bandung` (H2 "Komponen yang diperbaiki") **karena `/sparepart` belum ada** — jangan link ke 404.

**(6) baris 280 — daftar centang di blok "Mengapa Kami"**
```html
<!-- LAMA -->
&#10003; Wall Display &amp; Running Text
<!-- BARU -->
&#10003; Video Wall multi-panel
```

### 2.2 `site/pengadaan-videotron.html` — 1 blok (baris 213–226)

Hapus **seluruh** blok running text. `<h3>Wall display</h3>` di baris 228 sudah berdiri sendiri dan paragrafnya bagus — tidak perlu diubah.

```html
<!-- HAPUS baris 213–226 ini -->
      <div class="section__head" style="margin-top:2.5rem">
        <h3>Running text</h3>
      </div>
      <p class="muted">
        Running text adalah papan informasi digital satu atau beberapa baris yang menampilkan teks
        berjalan. ...
        seluruh papan.
      </p>
```

Setelah dihapus, pastikan tidak ada `<div class="section__head" style="margin-top:2.5rem">` kosong yang tertinggal di atas `<h3>Wall display</h3>`.

### 2.3 `site/tentang.html` — 2 titik

**(7) baris 107**
```html
<!-- LAMA -->
Videotron Bandung - Teman Kita menangani LED videotron, wall display, dan running text:
<!-- BARU -->
Videotron Bandung - Teman Kita menangani LED videotron dan video wall:
```

**(8) baris 156–157 — judul kartu**
```html
<!-- LAMA -->
<h3>Running text &amp; wall display</h3>
<p>Papan informasi digital dan video wall dengan penataan bezel serta pengaturan sumber sinyal.</p>
<!-- BARU -->
<h3>Video wall &amp; multi-panel</h3>
<p>Video wall dengan penataan bezel, konfigurasi sumber sinyal, dan commissioning sampai layar siap tayang.</p>
```

### 2.4 `site/area-layanan.html` — 1 titik

**(9) baris 137–138**
```html
<!-- LAMA -->
<p>Mencakup Padalarang, Batujajar, dan Lembang. Banyak dipakai untuk layar outdoor dan running text
di area wisata serta jalan utama.</p>
<!-- BARU -->
<p>Mencakup Padalarang, Batujajar, dan Lembang. Banyak dipakai untuk layar outdoor
di area wisata serta jalan utama.</p>
```

### 2.5 `site/blog/p3-vs-p4-vs-p5-pitch-videotron.html` — 1 titik

**(10) baris 185–186 — hapus bullet**
```html
<!-- HAPUS -->
<li><strong>Running text:</strong> fokus pada tinggi huruf dan brightness, bukan pitch
terkecil.</li>
```
Sisa `<ul>` tetap valid (3 bullet lain). Jangan diganti dengan "video wall" — video wall tidak relevan dengan bahasan pitch.

### 2.6 Rekap

| File | Titik | Aksi |
|---|---|---|
| `index.html` | 6 | ganti teks |
| `pengadaan-videotron.html` | 1 blok | hapus |
| `tentang.html` | 2 | ganti teks |
| `area-layanan.html` | 1 | hapus frasa |
| `blog/p3-vs-p4-vs-p5-pitch-videotron.html` | 1 | hapus bullet |

---

## 3. Acceptance

```powershell
# 1) tidak boleh ada "running text" di seluruh site/ (case-insensitive)
(Select-String -Path ".\site\*.html",".\site\**\*.html" -Pattern 'running text' -AllMatches).Count
# target: 0

# 2) schema description homepage bersih
$h=(Get-Content ".\site\index.html" -Raw)
$h -match 'Running Text'      # target: False

# 3) tidak ada anchor #kontak / link 404 baru
Select-String -Path ".\site\*.html" -Pattern 'href="/sparepart"' | Select-Object Path,LineNumber
# target: kosong sampai B2 live

# 4) kartu homepage tetap 6 dan grid--3 utuh
([regex]::Matches($h,'<article class="card">')).Count   # target: 6
```

Verifikasi live setelah deploy:
```powershell
$u="https://videotronbandung.com/"
$h=(Invoke-WebRequest $u -UseBasicParsing).Content
"running text = " + ([regex]::Matches($h,'(?i)running text')).Count    # target 0
"Sparepart card = " + ([regex]::Matches($h,'Sparepart &amp; Komponen')).Count  # target 1
```

---

## 4. Aset Video Wall (folder baru: `foto_project/Videowall`)

| File | Resolusi | Isi | Verdict |
|---|---|---|---|
| `PXL_20240509_075950691.MP.jpg` | 4032×2268 | Video wall sedang dikonfigurasi, teknisi di tangga, tampilan desktop `OUT-1/IN-1` | ✅ **Terbaik** — proses + hasil dalam satu frame, 16:9, wajah tidak terlihat |
| `PXL_20240604_071408455.MP.jpg` | 4032×2268 | Video wall 2×3 selesai, layar mati, ada tangga | ✅ **Pakai** — bukti struktur & kerapian bezel |
| `PXL_20240509_080008200.dng` | RAW | — | ⏸ **Butuh konversi** |
| `PXL_20240509_130208854.dng` | RAW | — | ⏸ Butuh konversi |
| `PXL_20240509_130219102.dng` | RAW | — | ⏸ Butuh konversi |

**Soal 3 file DNG:** itu format RAW, tidak bisa diproses dengan tooling standar tanpa konverter (darktable/Adobe/ImageMagick+libraw). Jangan dipaksa.

- **Instruksi untuk infrabot:** proses 2 JPG. Untuk DNG, tandai `BLOCKED(DNG)` dan minta pemilik mengekspor JPEG dari Google Photos / kamera.
- **Instruksi untuk pemilik:** buka Google Photos → pilih 3 foto DNG → **Simpan sebagai / Unduh** → pilih JPEG kualitas asli. Taruh di folder yang sama.

### Spesifikasi produksi (sama seperti `04` §2)

```
site/assets/proyek/video-wall/
├── video-wall-01-1600.webp   (dari PXL_...075950691)  hero
├── video-wall-01-1200.webp   galeri
├── video-wall-01-600.webp    thumb
├── video-wall-01-og.jpg      1200×630
├── video-wall-02-1600.webp   (dari PXL_...071408455)
├── video-wall-02-1200.webp
├── video-wall-02-600.webp
└── video-wall-02-og.jpg      1200×630
```

Alt text (jangan mengarang ukuran/jumlah panel):
- `video-wall-01`: `"Video wall sedang dikonfigurasi di Bandung — penataan sumber sinyal oleh teknisi"`
- `video-wall-02`: `"Video wall 2x3 terpasang rapi di Bandung — penataan bezel dan struktur"`

Caption: 1 kalimat, boleh menyebut "penataan bezel" dan "konfigurasi sumber sinyal" karena terlihat di foto.

### Pemakaian

| Kebutuhan | File |
|---|---|
| OG `/layanan/instalasi-videotron` (varian video wall) | `video-wall-01-og.jpg` — **nama baru, jangan timpa** |
| Galeri H2 "Video wall" di `/layanan/instalasi-videotron` | `-01-1200` + `-02-1200` |
| Galeri `/pengadaan-videotron` H3 "Wall display" | `video-wall-02-1200` |
| Instagram/GBP | keduanya, tanpa crop |
| `/proyek` (saat F2/F3 live) | sebagai studi kasus ke-6 **jika lokasi & izin jelas** |

---

## 5. Dampak SEO yang harus diterima

| Sebelum | Sesudah |
|---|---|
| Situs mengklaim 5 lini (termasuk running text) | 4 lini, semuanya benar |
| Keyword `running text bandung`, `toko running text bandung`, `jual running text bandung` | **Dibuang.** Itu permintaan nyata (4 varian autocomplete), tapi tidak bisa dilayani — menargetkannya = trafik yang tidak bisa dikonversi |
| — | Diganti `video wall bandung`, `jasa video wall bandung`, `wall display bandung` → sekarang **punya bukti foto**, jadi layak ditargetkan |

**Jangan** membuat halaman `/running-text` atau menaruh keyword running text di title/meta mana pun. Jika suatu saat layanan ini dibuka kembali, halaman dan asetnya dibuat dari nol.

---

## 6. Task untuk `infrabot`

| ID | Task | Prioritas | Acceptance |
|---|---|---|---|
| **R1** | Hapus 14 kemunculan running text di 7 file (§2) | **P0** | grep = 0 |
| **W1** | Proses 2 JPG video wall → 8 berkas (3 ukuran + og per foto) | P1 | nama bersih, ≤250 KB, EXIF GPS hilang |
| **W2** | OG `og-videowall.jpg` (nama baru) + galeri H2 Video wall di `/layanan/instalasi-videotron` | P1 | 2 `<img>` dengan alt + width + height |
| **W3** | Perbarui image sitemap (tambah 2 `image:image` video wall) | P2 | jumlah `image:image` bertambah, semua 200 |
| **W4** | 3 DNG → tandai `BLOCKED(DNG)`, minta ekspor JPEG | — | dicatat di `status.md` |

**Urutan:** R1 dulu (klaim salah = risiko komplain), baru W1–W3.

---

## 7. Sinkronisasi dokumen

Sudah diperbarui bersamaan dengan file ini:

| Dokumen | Perubahan |
|---|---|
| `00-HANDOFF.md` §2 | baris fakta: Running text ❌ tidak ada |
| `02-SPESIFIKASI-HALAMAN.md` | peta keyword: running text dihapus → video wall; B3: H3 running text dihapus; B5: varian video wall + galeri |
| `04-FOTO-PROYEK.md` | audit 36 file; §1c: kebutuhan foto running text dihapus, video wall ditandai selesai |
| `seo/foto-manifest.csv` | 5 baris videowall ditambahkan (2 dipakai, 3 DNG) |
| `seo/keyword-map-rankingcoach.csv` | baris running text dihapus; baris video wall ditambahkan |

---

## 8. Verifikasi hasil (crawl live 2026-12-22 13:00)

| Task | Status | Bukti yang saya cek sendiri |
|---|---|---|
| **R1** hapus running text | ✅ **PASS** | 0 kemunculan di `/`, `/pengadaan-videotron`, `/tentang`, `/area-layanan`, artikel pitch. Kartu `Sparepart & Komponen` ada 1, link ke `/service-videotron-bandung` (bukan 404) |
| **W1** aset video wall | ✅ PASS | 8 berkas (01/02 × 1600/1200/600/og), 12–91 KB, `og-videowall.jpg` 81 KB |
| **W2** H2 + galeri + OG | ✅ PASS | H2 `Video wall` = 1, 2 `<img>` dengan alt/width/height/lazy, `og:image` bukan logo |
| **W3** image sitemap | ✅ PASS | 8 `image:image`, semua 200 `image/webp` |
| **F1b** file baru | ✅ PASS | `service-lapangan-01` 3 ukuran + og; `8cd240ae` (data klien) tidak ada di `site/` |
| **F8** panel kolase | ✅ PASS | 3 panel diekstrak, native 1369 px tanpa upscale — keputusan yang benar |
| **F6b** OG v2 | ✅ PASS | `-v2` nama baru; file lama utuh (tidak ditimpa) |
| **F4b** sitemap | ✅ PASS | 6 → 8 gambar |
| Regresi | ✅ bersih | `/index` 301, `/kontak/` 301, 404 asli, title 10 halaman 44–58 char, sitemap 10 URL, 2 artikel `noindex` **tidak** masuk sitemap |

Catatan: acceptance R1 saya menulis "kartu = 6" — hasil 10 (6 kartu layanan + 4 kartu FAQ) adalah pembacaan yang benar. Angka di dokumen saya yang kurang tepat, bukan pekerjaan Anda.

**Semua OG halaman kini bukan logo** — target T3 tercapai penuh.

---

## 9. Empat celah yang tersisa (bukan kegagalan, tapi belum optimal)

| # | Celah | Bukti | Rekomendasi |
|---|---|---|---|
| **G1** | `/pengadaan-videotron` punya H3 `Wall display` tapi **0 foto konten** | `img_proyek = 0` | Tambahkan `video-wall-02-1200.webp` + alt yang sudah ada. Ini halaman B2B — bukti visual paling menentukan di sini |
| **G2** | OG `/layanan/instalasi-videotron` = `og-videowall.jpg`, padahal halaman itu 5 foto = 3 LED + 2 video wall | F6b/verify | Tukar: instalasi → `og-instalasi-foto.jpg` (LED Sudirman), pengadaan → `og-videowall.jpg`. Intent lebih akurat |
| **G3** | `site/assets/proyek/auditorium/*` (9 berkas) **tidak dipakai di halaman mana pun** | grep `auditorium` = 0 di 5 halaman | Pakai, jangan biarkan orphan: `auditorium-01` (teknisi di tangga) → `/tentang`; `auditorium-03` (layar final) → `/area-layanan` |
| **G4** | `/` dan `/tentang` **0 foto konten** | `img_proyek = 0` | Homepage: 1 foto bukti (Pasteur 01 atau video wall 02) di area hero/keunggulan. `/tentang` wajib 1 foto kerja — ini halaman E-E-A-T |

**Catatan G3:** kalau memilih tidak memakai, hapus 9 berkas itu. Aset yang tidak direferensikan hanya menambah beban crawl tanpa manfaat.

---

## 10. Task lanjutan

| ID | Task | Prioritas | Acceptance |
|---|---|---|---|
| **W5** | `video-wall-02-1200` masuk `/pengadaan-videotron` (di bawah H3 Wall display) | P1 | `img_proyek` page itu = 1, alt + width + height + lazy |
| **W6** | Tukar OG: instalasi ← `og-instalasi-foto.jpg`; pengadaan ← `og-videowall.jpg` (nama baru bila perlu) | P1 | `og:image` tiap halaman sesuai intent |
| **W7** | Pakai `auditorium-01-1200` di `/tentang`, `auditorium-03-1200` di `/area-layanan` | P1 | 1 foto per halaman + alt deskriptif; atau hapus 9 berkas |
| **W8** | 1 foto bukti di homepage (area hero/keunggulan) | P2 | LCP tidak naik >2,5 s; gambar `eager` + `fetchpriority="high"` bila di atas fold |

Alt text yang disarankan (jangan mengarang ukuran lokasi):
- `auditorium-01`: `"Teknisi memasang rangka LED videotron di auditorium Bandung"`
- `auditorium-03`: `"Layar LED videotron menyala di auditorium Bandung setelah instalasi"`
- `video-wall-02` di pengadaan: pakai alt yang sudah ada

**Urutan:** W5 → W6 → W7 → W8. W5 dan W7 tidak butuh izin klien (tidak menampilkan identitas).
