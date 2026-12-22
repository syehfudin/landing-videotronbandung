# 07 — OPERASIONAL KONTEN & PLAYLIST BERBASIS CLOUD

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor | agent `infrabot` |
| Tanggal | 2026-12-22 |
| Dasar | Instruksi pemilik: *"Kita bisa menyediakan dan membantu untuk mengoperasionalkan titik videotron anda dengan penjadwalan konten, dan pengelolaan playlist iklan berbasis cloud yang aman dan cepat"* |
| Sifat | Lini layanan baru (recurring) → menambah copy, bukan mengganti layanan lama |

---

## 1. Keputusan arsitektur: **jangan buat halaman sendiri (belum)**

Saya cek permintaan pasar lebih dulu, dan hasilnya menentukan rekomendasi:

| Query | Hasil autocomplete | Arti |
|---|---|---|
| `penjadwalan konten videotron` | **kosong** | Tidak ada yang mencarinya |
| `manajemen konten videotron` | **kosong** | Tidak ada |
| `playlist iklan videotron` | **kosong** | Tidak ada |
| `digital signage cloud` | **kosong** | Tidak ada |
| `cloud signage` | 9 saran, tapi mengarah ke produk asing ("cloud signage pro", "for google drive") | Bukan pasar kita |
| `software videotron` | 6 saran (indoor, operator, setting, mapping, led) | Ada, tapi intent = **cari software/setting**, bukan jasa |
| `aplikasi videotron` | 9 saran, termasuk "gratis", "pc", "android" | Intent = **software gratis** — bukan pembeli jasa |
| `jasa digital signage` | 2 saran ("jasa pembuatan digital signage") | Kecil, dan mengarah ke hardware |
| `digital signage` | didominasi **hardware** (55 inch, touch screen, harga, samsung) | Pasar berbeda (display komersial) |

**Kesimpulan:** layanan ini **tidak punya permintaan pencarian** dalam bahasa Indonesia. Halaman sendiri akan menjadi halaman tanpa trafik, dan berisiko kanibalisasi dengan `/sparepart/control-system` serta `/layanan/maintenance-videotron`.

**Beda dengan video wall:** video wall punya 1 saran autocomplete + bukti foto. Ini nol permintaan. Jadi perlakuan berbeda.

**Yang tetap dilakukan sekarang:** jual layanannya lewat **section di halaman yang sudah punya trafik** (maintenance & pengadaan), plus homepage card. Itu menjangkau pembeli yang tepat tanpa membuat halaman kosong.

**Buka halaman `/layanan/operasional-konten` hanya jika salah satu terpenuhi:**
1. ≥3 klien berlangganan aktif (bukti layanan berjalan), **atau**
2. GSC menunjukkan impresi untuk `software operator videotron` / `penjadwalan konten` / `playlist iklan` (bukti permintaan), **atau**
3. Anda ingin halaman ini murni sebagai **sales asset** untuk dikirim via WhatsApp/proposal — sadar bahwa trafik organiknya ~0.

---

## 2. Copy yang dipakai sekarang (3 tempat)

### 2.1 Kartu homepage `Controller & Playlist` → ganti isi

```html
<!-- LAMA -->
<h3>Controller &amp; Playlist</h3>
<p>Setup sistem kontrol, penjadwalan konten, dan pengelolaan playlist iklan.</p>
<ul class="checks">
  <li>Konfigurasi controller &amp; jaringan</li>
  <li>Playlist &amp; jadwal tayang</li>
  <li>Remote update konten</li>
</ul>
```

```html
<!-- BARU -->
<h3>Operasional Konten &amp; Playlist</h3>
<p>Kami bantu mengoperasikan titik videotron Anda: penjadwalan konten dan pengelolaan playlist iklan lewat platform cloud — tanpa perlu ke lokasi setiap kali ganti materi.</p>
<ul class="checks">
  <li>Penjadwalan tayang otomatis</li>
  <li>Playlist iklan per titik layar</li>
  <li>Update konten dari jarak jauh</li>
</ul>
<p><a class="link" href="/layanan/maintenance-videotron#operasional-konten">Operasional konten videotron</a></p>
```

Alasan perubahan judul: "Controller & Playlist" terdengar seperti jual alat. "Operasional Konten & Playlist" terdengar seperti jasa yang berulang — itu yang sebenarnya dijual.

### 2.2 `/layanan/maintenance-videotron` — H2 baru (paling penting)

Tempatkan **setelah** section "Apa yang dicek", sebelum "Pilihan paket".

```html
<h2 id="operasional-konten">Operasional konten &amp; playlist</h2>
<p>
  Layar yang sudah terpasang tetap butuh diisi. Kami membantu mengoperasikan titik videotron Anda:
  menyusun jadwal tayang, mengelola playlist iklan per titik, dan memperbarui materi dari jarak jauh
  melalui platform cloud — sehingga pergantian konten tidak selalu berarti kunjungan teknisi.
</p>
<ul class="checks">
  <li>Jadwal tayang per jam dan per hari</li>
  <li>Playlist terpisah untuk tiap titik layar</li>
  <li>Update materi tanpa ke lokasi</li>
  <li>Pendampingan operator di sisi Anda</li>
</ul>
<p><a class="link" href="https://wa.me/6281910216679?text=Halo%2C%20saya%20ingin%20membahas%20operasional%20konten%20videotron"
      data-cta="wa" data-service="maintenance" data-location="mid">Diskusikan Operasional Konten</a></p>
```

Ini bukan sekadar tambahan — ini **alasan kontrak maintenance diperpanjang**. Layar yang tidak pernah diisi konten akan dimatikan pemiliknya.

### 2.3 `/pengadaan-videotron` — tambahan di lingkup pekerjaan

Tambahkan satu baris di daftar lingkup (bukan section baru):

```html
<li>Operasional konten: penjadwalan tayang dan playlist iklan lewat platform cloud setelah serah terima</li>
```

Alasannya: pembeli pengadaan sering lupa bertanya "setelah selesai, siapa yang mengisi layarnya?". Menjawabnya di halaman pengadaan menutup keberatan sebelum muncul.

### 2.4 `/sparepart/control-system` — satu paragraf pembeda

Di akhir section pengantar, tambahkan:

```html
<p class="muted">
  Perlu dibedakan: <strong>controller dan processor</strong> adalah perangkat keras yang kami sediakan,
  sedangkan <strong>penjadwalan konten dan playlist</strong> adalah layanan operasional berbasis cloud.
  <a href="/layanan/maintenance-videotron#operasional-konten">Lihat layanan operasional konten</a>.
</p>
```

Tanpa pemisahan ini, pengunjung halaman control system akan mengira keduanya satu paket.

---

## 3. Kebijakan klaim (penting)

Anda menulis "aman dan cepat". Dua kata itu **klaim yang tidak bisa dibuktikan** dari luar, dan justru yang pertama ditanyakan pembeli teknis.

| Jangan tulis | Tulis ini |
|---|---|
| "aman" (tanpa penjelasan) | "akses per pengguna" / "jejak aktivitas" — **hanya jika** platform memang punya fitur itu (konfirmasi dulu) |
| "cepat" | "update tanpa ke lokasi" (fakta operasional, bukan klaim performa) |
| "cloud terbaik" / "teraman" | "berbasis cloud" |
| "tanpa batas titik" | sebutkan batas nyata atau tidak menyebut sama sekali |
| "software kami" (bila platform pihak ketiga) | "platform cloud" — jangan klaim kepemilikan software bila memakai platform merek lain (mis. Colorlight) |

**Klarifikasi 2026-12-22:** dukungan **jaringan** untuk layanan ini dilakukan tim **Temankita** (`temankita.id`), bukan tim videotron. Karena itu kalimat `Didukung tim infrastruktur IT dari Temankita` **boleh** dipakai — dan itu satu-satunya sebutan yang diizinkan (`08` §4).

**Perlu konfirmasi pemilik sebelum tayang:**

1. Platform cloud-nya milik sendiri, atau memakai platform merek (Colorlight/Magnimage/dll)? → menentukan boleh/tidak menulis "software kami". (Dukungan jaringan sudah jelas: Temankita.)
2. Apakah ada kontrol akses per pengguna dan riwayat perubahan? → menentukan boleh menulis "akses per pengguna".
3. Berapa titik layar yang sudah dikelola? → hanya jika ingin menulis angka (jangan dikarang).
4. Apakah layanan ini berdiri sendiri (berlangganan) atau hanya bagian dari kontrak maintenance? → menentukan apakah halaman sendiri layak dibuat nanti.

Sampai konfirmasi turun, pakai copy §2 apa adanya — semuanya faktual tanpa klaim keamanan.

---

## 4. SEO: apa yang realistis

| Strategi | Realistis? |
|---|---|
| Halaman menargetkan `penjadwalan konten videotron` | ❌ nol permintaan |
| Halaman menargetkan `software videotron` | ❌ intent = cari software gratis, bukan jasa |
| Section di halaman maintenance menangkap `jasa maintenance videotron` + menaikkan konversi kontrak | ✅ ya |
| **Artikel blog** menangkap `software operator videotron`, `software mapping videotron`, `software setting videotron` (6 varian autocomplete) lalu mengarahkan ke layanan | ✅ **paling masuk akal** |

**Rekomendasi artikel (B11 berikutnya):**
`Software operator videotron: apa yang perlu dikuasai staf Anda`
- Target: `software operator videotron`, `software setting videotron`, `software mapping videotron`
- Struktur: apa itu software operator → 3 hal yang harus bisa dilakukan staf (mapping, jadwal, playlist) → kesalahan umum → kapan sebaiknya diserahkan ke pihak lain → CTA operasional konten
- Internal link: `/layanan/maintenance-videotron#operasional-konten`, `/sparepart/control-system`
- Ini menangkap permintaan yang **sudah ada** (6 varian), bukan mengarang permintaan baru.

---

## 5. Acceptance

```powershell
# 1) kartu homepage berubah judul, tanpa klaim "aman/cepat/terbaik"
$h=(Invoke-WebRequest "https://videotronbandung.com/" -UseBasicParsing).Content
"Operasional Konten = " + ([regex]::Matches($h,'Operasional Konten')).Count        # target >=1
"Controller & Playlist = " + ([regex]::Matches($h,'Controller &amp; Playlist')).Count  # target 0
"klaim terlarang = " + ([regex]::Matches($h,'(?i)teraman|tercepat|cloud terbaik')).Count  # target 0

# 2) anchor #operasional-konten ada dan tujuannya ada
$m=(Invoke-WebRequest "https://videotronbandung.com/layanan/maintenance-videotron" -UseBasicParsing).Content
"id operasional-konten = " + ([regex]::Matches($m,'id="operasional-konten"')).Count   # target 1

# 3) H2 baru di maintenance, H1 tetap 1
"H2 = " + ([regex]::Matches($m,'<h2')).Count + " H1 = " + ([regex]::Matches($m,'<h1')).Count
```

---

## 6. Task untuk `infrabot`

| ID | Task | Prioritas | File |
|---|---|---|---|
| **O1** | Ganti kartu homepage `Controller & Playlist` → `Operasional Konten & Playlist` (§2.1) | P1 | `site/index.html` |
| **O2** | Tambah H2 `Operasional konten & playlist` + `id="operasional-konten"` (§2.2) | **P1** | `site/layanan/maintenance-videotron.html` |
| **O3** | Tambah 1 baris lingkup di pengadaan (§2.3) | P2 | `site/pengadaan-videotron.html` |
| **O4** | Tambah paragraf pembeda hardware vs layanan (§2.4) | P2 | `site/sparepart/control-system.html` (setelah S3 live) |
| **O5** | Tulis artikel `software-operator-videotron` (§4) | P2 | `site/blog/` — tetap `noindex` sampai ada penulis |

**Jangan** membuat `/layanan/operasional-konten` sebelum salah satu syarat §1 terpenuhi.

**Jangan** menulis "aman", "cepat", "teraman", "tanpa batas" sampai konfirmasi §3 dijawab pemilik.
