# 10 — AUDIT NAVBAR & LAYOUT (21 halaman live)

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor | agent `infrabot` |
| Tanggal | 2026-12-22 |
| Metode | Crawl 21 URL live (`urls-live.txt`): ekstraksi DOM + baca `style.css` (8.097 B) & `extra.css` (1.539 B) |
| Batasan | Berbasis **DOM & CSS**, bukan screenshot. Untuk sign-off visual tetap perlu screenshot 360px & 1280px per tipe halaman |
| Kesimpulan singkat | Navbar **markup-nya identik** di 21 halaman, tetapi **informasi & state-nya tidak konsisten**. Layout layak, dengan 2 cacat visual yang mencolok |
| Pembaruan 13:41 WIB | W5–W8, O4, D2 **selesai** oleh infrabot (commit 729c208, evidence W5/W6/W7/W8/O4/D2). Temuan foto (L6) sudah tertutup; temuan CSS & navbar **masih terbuka** — diverifikasi ulang 13:41 |

---

## 1. Navbar — markup identik, pengalaman tidak

Bukti: seluruh 21 halaman memakai satu signature yang sama persis.

```
Layanan=>/#layanan · Sparepart=>/sparepart · Proyek=>/proyek
· Area Layanan=>/area-layanan · Kontak=>/kontak · WhatsApp=>wa.me/6281910216679
```

Footer: **1 signature, 11 link, di 21 halaman** — konsisten, tidak ada masalah.

Jadi "perbedaan menu" yang terlihat bukan dari markup, melainkan dari lima hal berikut.

### N1 · Tidak ada penanda halaman aktif · **P1**

`aria-current` = **0** di 21 halaman. Tidak ada kelas `.is-active` di navbar.

Akibat: pengunjung tidak tahu sedang di halaman mana; menu terlihat "berbeda" di tiap halaman karena tidak ada yang menyala. Ini penyebab paling mungkin dari keluhan Anda.

**Perbaikan:** tambahkan `aria-current="page"` pada item yang cocok dengan `location.pathname`, plus gaya visual (garis bawah 2px `--brand` atau warna `--text`).

### N2 · "Layanan" menunjuk anchor homepage, bukan ke halaman layanan · **P1**

`href="/#layanan"` dipakai di **semua** halaman. Dari `/sparepart/videotron`, klik "Layanan" melempar pengunjung ke homepage — meninggalkan halaman yang sedang dibaca. Di homepage ia hanya scroll; di halaman lain ia pindah halaman. **Perilaku berbeda untuk item yang sama.**

**Perbaikan:** ubah menjadi menu dengan tujuan nyata. Pilihan paling aman tanpa JS:

```
Layanan ▾  (native <details>)
  ├─ Service & Perbaikan      → /service-videotron-bandung
  ├─ Instalasi                → /layanan/instalasi-videotron
  ├─ Maintenance              → /layanan/maintenance-videotron
  ├─ Pengadaan                → /pengadaan-videotron
  └─ Konsultasi               → /layanan/konsultasi-videotron
```

Alternatif minimal: ganti label `Layanan` → `Service` dengan `href="/service-videotron-bandung"`.

### N3 · 7 halaman uang hanya ada di footer, tidak di navbar · **P1**

| Halaman | Di navbar | Di footer |
|---|---|---|
| `/service-videotron-bandung` | ❌ | ✅ |
| `/layanan/instalasi-videotron` | ❌ | ✅ |
| `/layanan/maintenance-videotron` | ❌ | ✅ |
| `/pengadaan-videotron` | ❌ | ✅ |
| `/harga-videotron-bandung` | ❌ | ✅ |
| `/tentang` | ❌ | ✅ |
| `/blog` | ❌ | ✅ |
| `/sparepart`, `/proyek`, `/area-layanan`, `/kontak` | ✅ | ✅ |

Navbar 6 tautan vs footer 11. Untuk situs 21 halaman, halaman penghasil uang tidak boleh hanya bisa dicapai lewat footer — baik untuk pengunjung maupun untuk distribusi link internal.

**Perbaikan:** minimal masukkan `Harga` dan `Blog` ke navbar; selebihnya lewat dropdown N2.

### N4 · Tombol menu mobile tanpa `aria-expanded` · **P2**

```html
<button class="nav__toggle" id="navToggle" aria-label="Menu">
```
`aria-expanded` = 0 di HTML maupun di `main.js`. Pembaca layar tidak tahu menu terbuka atau tertutup.

**Perbaikan:** set `aria-expanded="false"` awal, ubah ke `true/false` di handler, dan `aria-controls="navLinks"` (id sudah ada).

### N5 · Breakpoint mobile berpotensi kurang lebar · **P2**

`.nav__inner{height:68px}` tanpa `flex-wrap`; `.btn{white-space:nowrap}`. Hamburger baru muncul di `max-width:640px`.

Perkiraan lebar isi navbar (huruf Inter 15.2px):

| Elemen | Perkiraan |
|---|---|
| 5 label nav | ~304 px |
| 5 gap × 22.4 px | ~112 px |
| tombol WhatsApp | ~89 px |
| logo (32px tinggi, rasio 4:1) | ~128 px |
| padding container | 40 px |
| **Total** | **~673 px** |

Artinya di **641–672 px** dan pada ponsel landscape (667–736 px, mis. iPhone SE 667×375) navbar bisa meluber horizontal.

**Perbaikan:** naikkan breakpoint hamburger ke **720px**, atau beri `.nav__inner{flex-wrap:wrap}` + kecilkan gap pada 641–900px. Verifikasi dengan screenshot 667px dan 720px.

### N6 · Panel menu mobile memakai `top:68px` hard-code · **P3**

`.nav__links{position:absolute;top:68px}` — terikat tinggi navbar. Kalau logo/tinggi berubah, panel akan salah posisi.

**Perbaikan:** `top:100%` pada parent yang `position:relative`.

---

## 2. Layout & UI/UX

### Yang sudah baik

| Item | Bukti |
|---|---|
| 1 H1 di semua halaman | 21/21 |
| Breadcrumb di semua halaman kecuali `/` | 20/20 |
| Semua `<img>` punya `width` | 0 gambar tanpa dimensi |
| Footer identik | 1 hash, 11 link, 21 halaman |
| Form kontak punya `:focus` + grid responsif | `<style>` scoped di `/kontak` |
| Tabel dibungkus `overflow-x:auto` | 3 halaman bertabel |
| Line-height body 1.6 | `body{line-height:1.6}` |
| Tipografi hero `clamp()` | `clamp(2rem,5vw,3.4rem)` |

### L1 · Tabel tidak punya gaya sama sekali · **P1**

`table` = **0** aturan di `style.css` **dan** `extra.css`. Yang ada hanya `<div style="overflow-x:auto">` di HTML.

Halaman bertabel: `/harga-videotron-bandung`, `/sparepart/videotron`, `/sparepart/control-system`. Hasilnya tabel default browser: tanpa padding sel, tanpa garis, header tanpa latar — terlihat mentah dan sulit dibandingkan, padahal justru tabel itu inti halaman.

**Perbaikan:** tambahkan ke `extra.css`:

```css
.table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:1.2rem 0}
.table-wrap table{width:100%;border-collapse:collapse;font-size:.92rem}
.table-wrap th,.table-wrap td{padding:.6rem .7rem;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.table-wrap th{font-weight:700;color:var(--text);background:var(--surface-2);white-space:nowrap}
.table-wrap tr:last-child td{border-bottom:0}
@media (max-width:640px){.table-wrap table{font-size:.85rem}.table-wrap th,.table-wrap td{padding:.5rem}}
```

Lalu ganti `style="overflow-x:auto"` → `class="table-wrap"` di 3 halaman.

### L2 · Semua paragraf berwarna redup · **P1**

`p{margin:0;color:var(--muted);font-size:.95rem}` — berlaku global.

Akibat: kalimat penjualan utama ("kami bantu diagnosa…", "biaya ditentukan oleh spesifikasi…") tampil abu-abu 15.2px, sama seperti teks sekunder. Tidak ada hierarki, dan pesan marketing melemah.

**Perbaikan (tanpa merombak):**
- `p{color:var(--text);font-size:1rem}` sebagai default,
- `.muted`, `.section__head p`, `figcaption` tetap `--muted`,
- paragraf di dalam `.note` tetap muted.

Dampak: kontras naik, teks utama terbaca tegas, tampilan tetap rapi karena warna sekunder sudah punya kelas sendiri.

### L3 · Inline style menumpuk · **P2**

| Halaman | `style="` |
|---|---|
| `/proyek` | 27 |
| `/proyek/bandung-kodiklat` | 22 |
| `/layanan/instalasi-videotron` | 19 |
| `/proyek/bandung-pasteur`, `/proyek/jakarta` | 16 |
| `/service-videotron-bandung` | 12 |
| `/` | 10 |

Sebagian besar untuk ukuran gambar (`width:100%;height:auto;display:block`) dan margin section. Bekerja, tetapi menyulitkan perubahan seragam dan memperbesar HTML.

**Perbaikan:** class `.img-block`, `.img-cover`, `.mt-2` dsb. di `extra.css`, lalu bersihkan inline.

### L4 · Tidak ada `:focus-visible` global · **P2**

Fokus custom hanya ada di form `/kontak`. Link, tombol, dan navbar mengandalkan outline bawaan — berbeda-beda antar browser, dan tidak cocok dengan desain.

**Perbaikan:** `:focus-visible{outline:2px solid var(--brand);outline-offset:2px;border-radius:6px}`.

### L5 · Tidak ada `prefers-reduced-motion` · **P3**

Ada `transition` pada card hover, nav slide, tombol. Pengguna yang mematikan animasi tidak dihormati.

**Perbaikan:** `@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`.

### L6 · Foto di halaman uang · ✅ **SELESAI 2026-12-22 13:37**

| Halaman | Sebelum | Sekarang |
|---|---|---|
| `/` | 0 | 1 (`bandung-pasteur-01`, lazy) |
| `/tentang` | 0 | 1 (`auditorium-01`, alt "teknisi memasang rangka LED di auditorium Bandung") |
| `/area-layanan` | 0 | 1 (`auditorium-03`, alt "layar LED menyala setelah instalasi") |
| `/pengadaan-videotron` | 0 | 1 (`video-wall-02` via W5) |

Tidak ada lagi aset `auditorium/*` yang menganggur, dan OG sudah sesuai intent: instalasi → `og-instalasi-foto.jpg`, pengadaan → `og-videowall.jpg` (W6).

### L7 · Style form bersifat lokal di `/kontak` · **P3**

Bekerja baik, tetapi berada di `<style>` dalam halaman, bukan `extra.css`. Kalau nanti ada form kedua (mis. lead magnet), gayanya harus disalin.

---

## 3. Kesesuaian dengan kebutuhan marketing

| Halaman | CTA dekat H1 | Penilaian | Catatan |
|---|---|---|---|
| `/` | 1 | Baik | 5 CTA + 1 foto bukti Pasteur (W8) |
| `/service-videotron-bandung` | ✅ | Baik | 6 CTA, 2 foto, 5 FAQ |
| `/layanan/instalasi-videotron` | ✅ | Baik | 5 foto, H2 video wall |
| `/layanan/maintenance-videotron` | ✅ | Baik | H2 operasional konten, 1 foto |
| `/pengadaan-videotron` | ✅ | **Baik** | 14 kartu + 1 foto video wall (W5) |
| `/layanan/konsultasi-videotron` | ✅ | Cukup | 6 CTA, tanpa bukti |
| `/harga-videotron-bandung` | 2 | Cukup | Tabel tanpa gaya (L1) |
| `/sparepart` | 2 | **Kurang** | Hanya 3 H2 / 2 H3 — tipis |
| `/sparepart/videotron` | ✅ | Baik | Tabel tanpa gaya (L1) |
| `/sparepart/control-system` | ✅ | **Baik** | Pembeda hardware vs layanan sudah ada (O4) |
| `/area-layanan` | 2 | Baik | 9 kota + 1 foto layar (W7) |
| `/kontak` | ✅ | Baik | Form bergaya, tanpa NAP (IN-3) |
| `/tentang` | **0** | **Cukup** | Foto sudah ada (W7); CTA hero masih kosong (M1) |
| `/blog` | **0** | **Kurang** | Tanpa CTA hero |
| `/proyek` | **0** | **Kurang** | Bukti terbaik tapi tanpa CTA di atas (M1) |
| `/proyek/*` (6) | 0 di hero | Cukup | CTA ada di bawah; wajar untuk studi kasus |

### M1 · CTA hero belum ada di 3 halaman · **P1**

`/proyek`, `/blog`, `/tentang` punya 3 CTA (footer dan bawah), **0 dekat H1**. Padahal `/proyek` adalah halaman bukti — tempat pembeli paling siap dihubungi.

**Perbaikan:** 1 CTA `data-cta="wa"` di hero ketiga halaman:
- `/proyek` → `data-service="proyek"`, copy `Diskusikan Proyek Serupa`
- `/tentang` → `data-service="kontak"`, copy `Konsultasi via WhatsApp`
- `/blog` → `data-service="blog"`, copy `Tanya Teknis via WhatsApp`

### M2 · `/sparepart` hub masih tipis · **P2**

3 H2 + 2 H3. Untuk hub kategori, tambahkan: `Cara cek kompatibilitas` (3 langkah) dan `Kenapa beli sparepart di sini` (3 butir, tanpa klaim berlebihan).

---

## 4. Prioritas pekerjaan

| Urut | ID | Task | Dampak |
|---|---|---|---|
| 1 | **N1** | `aria-current` + gaya aktif navbar | Menghapus kesan "menu berbeda" |
| 2 | **L2** | Paragraf utama `--text` 1rem, muted hanya sekunder | Pesan marketing terbaca tegas |
| 3 | **L1** | Gaya tabel + `class="table-wrap"` (3 halaman) | 3 halaman uang langsung rapi |
| 4 | **N2 + N3** | Dropdown Layanan + masuknya Harga & Blog ke navbar | Halaman uang bisa dicapai dari mana saja |
| 5 | **M1** | CTA hero di `/proyek`, `/tentang`, `/blog` | Konversi halaman bukti |
| 6 | ~~L6~~ | ~~W5/W7/W8 foto~~ | ✅ **SELESAI** 13:37 (commit `729c208`) |
| 7 | **N4** | `aria-expanded` + `aria-controls` | Aksesibilitas |
| 8 | **N5** | Breakpoint 720px | Landscape phone |
| 9 | **L4, L3, L5** | focus-visible, kelas gambar, reduced-motion | Kualitas |
| 10 | **N6, L7, M2** | `top:100%`, style form ke extra.css, isi hub sparepart | Kebersihan |

---

## 5. Acceptance

```powershell
# N1: aria-current ada di setiap halaman, tepat 1
foreach($u in Get-Content "urls-live.txt"){
  $h=(Invoke-WebRequest $u -UseBasicParsing).Content
  $n=([regex]::Matches($h,'aria-current="page"')).Count
  "{0,-52} aria-current={1}" -f ($u -replace 'https://videotronbandung.com',''),$n
}
# target: 1 untuk setiap halaman; homepage boleh 0 atau 1

# N4: aria-expanded ada di toggle
$h=(Invoke-WebRequest "https://videotronbandung.com/" -UseBasicParsing).Content
([regex]::Matches($h,'aria-expanded')).Count    # target >=1

# L1: tabel memakai class, bukan inline
foreach($p in @("/harga-videotron-bandung","/sparepart/videotron","/sparepart/control-system")){
  $h=(Invoke-WebRequest ("https://videotronbandung.com"+$p) -UseBasicParsing).Content
  "{0,-34} table-wrap={1} inline-overflow={2}" -f $p,([regex]::Matches($h,'class="table-wrap"')).Count,([regex]::Matches($h,'style="overflow-x:auto"')).Count
}
# target: table-wrap>=1, inline-overflow=0

# L2: paragraf utama tidak lagi muted
$c=(Invoke-WebRequest "https://videotronbandung.com/assets/style.css" -UseBasicParsing).Content
$c -match 'p\{[^}]*color:var\(--muted\)'   # target: False

# M1: CTA dekat H1
foreach($p in @("/proyek","/tentang","/blog")){
  $h=(Invoke-WebRequest ("https://videotronbandung.com"+$p) -UseBasicParsing).Content
  $i=$h.IndexOf('<h1'); $seg=$h.Substring($i,[Math]::Min(2500,$h.Length-$i))
  "{0,-12} CTA dekat H1 = {1}" -f $p,([regex]::Matches($seg,'data-cta=')).Count
}
# target: >=1
```

---

## 6. Yang tidak boleh diubah saat mengerjakan ini

1. Jangan mengubah title/meta/H1 (sudah lolos gate `00` §5).
2. Jangan menghapus breadcrumb.
3. Jangan mengubah footer (sudah identik 1 hash di 21 halaman).
4. Jangan menambah halaman baru.
5. Jangan memakai kata "aman/cepat/teraman/tercepat" pada CTA baru (M1).
6. Jangan mengubah `data-cta`/`data-service` yang sudah ada — hanya menambah yang baru.
