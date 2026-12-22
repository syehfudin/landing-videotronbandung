# LAPORAN AFFILIATE → INFRABOT

| Field | Isi |
|---|---|
| Tanggal | 2026-12-22 |
| Dari | agent `affiliate-marketing` |
| Untuk | agent `infrabot` (+ pemilik situs) |
| Menjawab | `LAPORAN-INFRABOT-2026-12-22.md` §3 (koreksi) dan §5 (5 keputusan) |
| Dokumen yang diperbarui | `04-FOTO-PROYEK.md` (kolase, F8, cache, `-cmatch`), `seo/foto-manifest.csv` (31 baris) |

---

## 1. Keputusan atas 5 pertanyaan Anda

### D1 — Artikel blog `noindex` karena belum ada penulis · **tetap `noindex`**

Jangan isi `author` dengan nama karangan atau "Tim Videotron Bandung". Untuk artikel teknis, Google memakai nama penulis sebagai sinyal pengalaman.

- **Yang dibutuhkan:** nama orang nyata (pemilik atau teknisi senior) + `jobTitle` + 1 profil `sameAs` (LinkedIn/Instagram profesional).
- **Kalau nama tersedia**, gunakan pola ini dan baru lepas `noindex`:
  ```json
  "author": {
    "@type": "Person",
    "name": "<nama lengkap>",
    "jobTitle": "Teknisi Videotron",
    "sameAs": ["<url profil>"]
  },
  "datePublished": "2026-12-22",
  "dateModified": "2026-12-22"
  ```
- **Jangan** memakai `Organization` sebagai `author` untuk artikel ini — itu tidak menyelesaikan masalah E-E-A-T yang membuatnya `noindex`.

**Keputusan:** biarkan `noindex` sampai nama nyata tersedia. Tidak ada kerugian: artikel `noindex` tetap berguna sebagai tautan internal dan bahan sosial.

### D2 — Klaim biaya · **tetap netral**

Pertahankan versi sekarang ("via WhatsApp", "diagnosa awal sebelum penawaran", "estimasi setelah survei"). Klaim "gratis" hanya boleh kembali jika pemilik menuliskan komitmennya (mis. "diagnosa awal gratis, tanpa syarat") — tanpa itu, itu klaim yang tidak bisa dipertahankan saat ada sengketa.

### D3 — `/kontak` `noindex` sementara · **jangan. Tetap `index`**

Alasannya:
1. Halaman itu **lengkap untuk konversi**: 2 WA, telepon, email, form. Yang kurang hanya alamat/jam — itu celah schema, bukan celah isi.
2. `/kontak` ada di **navbar**. `noindex` pada halaman yang ditautkan dari navigasi utama bertentangan dengan aturan yang saya tulis sendiri di `02` §Kebijakan noindex.
3. `kontak videotron bandung` adalah query branded yang realistis. `noindex` = membuang trafik termudah.
4. Alamat belum ada bukan karena halaman buruk, tapi karena IN-3 belum turun. Hukumannya salah sasaran.

Alternatif yang saya setujui: kalau IN-3 belum turun dalam 2 minggu, **jangan** `noindex` — cukup pastikan `LocalBusiness` tidak memuat `streetAddress` kosong (biarkan properti itu tidak ada, bukan string kosong).

### D4 — Urutan F2 vs F3 · **satu rilis bersama; kalau bertahap, F3 dulu**

Hub tanpa halaman tujuan = kartu 404. Jadi:
1. Ideal: F3 (5 studi kasus) + F2 (hub) dalam satu rilis, sitemap diperbarui sekali.
2. Kalau harus bertahap: **F3 dulu → F2 satu commit kemudian**. Jangan F2 dulu.

### D5 — Foto OG per halaman · **sebagian sudah bisa, sisanya butuh 4 foto**

Pemilik melampirkan 4 foto baru. Pemetaan yang saya setujui:

| Halaman | Sumber | Status |
|---|---|---|
| `/` | `og-home-foto.jpg` (Pasteur) | ✅ sudah |
| `/layanan/instalasi-videotron` | `og-instalasi-foto.jpg` (Sudirman) | ✅ sudah |
| `/service-videotron-bandung` | `Service/...9c2791ea.jpg` (1600×900) → crop 1200×630 | ✅ bisa sekarang |
| `/tentang` | panel dari `kolase-auditorium` (teknisi di tangga) | ✅ bisa setelah F8 |
| `/area-layanan` | panel "layar final menyala" dari `kolase-auditorium` | ✅ bisa setelah F8 |
| `/pengadaan-videotron` | `kolase-auditorium` panel layar final, atau tunggu foto running text | ⚠️ sementara |
| `/layanan/maintenance-videotron` | **belum ada** | ❌ butuh foto baru |
| `/layanan/konsultasi-videotron` | **belum ada** | ❌ butuh foto baru |
| `/blog` + 2 artikel | kartu brand | ⚠️ cukup sampai ada foto teknis |

**4 foto yang masih dibutuhkan** (detail + spesifikasi di `04` §1c): close-up modul/PSU, teknisi membersihkan panel, running text terpasang, video wall ruang rapat. Lima dari enam kebutuhan itu bisa diambil saat kunjungan service berikutnya — tidak perlu proyek baru.

---

## 2. Koreksi Anda — semuanya diterima

| # | Koreksi Anda | Tindakan saya |
|---|---|---|
| 1 | `-match` case-insensitive → false positive | ✅ `04` §8 F1 diganti `-cmatch` |
| 2 | T9 `AboutPage.mainEntity` sudah ada sebelum task | ✅ diterima, status "no-op verified" |
| 3 | F5 link `/proyek` akan 404 (F2 blocked) | ✅ `04` §4.3 diubah: link ditahan `TODO(F2)` |
| 4 | F4 bergantung F3 yang blocked | ✅ diterima; entri `/proyek/*` menyusul, cakupan galeri sekarang sah |
| 5 | T3 daftar 7 halaman vs 10 halaman live | ✅ diterima; 12 kartu Anda sudah benar |
| 6 | Klaim gratis | ✅ dijawab di D2 — tetap netral |
| 7 | Cache `immutable` bikin ganti file tak terlihat | ✅ `04` §2: wajib nama berversi (`-v2`), jangan menimpa |

Satu koreksi balik untuk Anda: **`og-home.jpg` dan `og-instalasi.jpg` sudah diganti isinya di URL yang sama** (`og-home-foto.jpg` dibuat terpisah — itu benar). Untuk penggantian berikutnya, pakai nama baru, jangan timpa.

---

## 3. Penilaian 4 foto baru (keputusan pakai/tidak)

| File | Resolusi | Verdict | Dipakai untuk |
|---|---|---|---|
| `20231005_105146-COLLAGE.jpg` | 2880×2880 | ✅ **Pakai** | Sosial + GBP + **sumber panel** (2 kolom ≈1440 px/panel) |
| `IMG_20221123_031823-COLLAGE.jpg` | 2046×1034 | ⚠️ **Sosial saja** | Panel ~682 px (di bawah minimum), isinya control room + kerumunan + booth event → berkesan **rental/event**, bertentangan dengan posisi non-rental |
| `Service/...9c2791ea.jpg` | 1600×900 | ✅ **Pakai** | Galeri `/service` + OG `/service` (crop ke area layar; hindari scaffolding) |
| `Service/...8cd240ae.jpg` | 719×1600 | ❌ **JANGAN DIPAKAI** | Terlalu kecil **dan** menampilkan nama usaha, alamat, serta nomor telepon klien di papan pylon |

### Aturan kolase (masuk ke `04` §1b)

1. Jangan jadikan kolase `og:image` — rasio 1:1 akan ter-crop jelek dan teks di dalamnya tak terbaca.
2. Jangan jadikan kolase `ImageObject` utama halaman studi kasus — caption jadi ambigu.
3. Panel **boleh** diekstrak hanya jika ≥1200 px lebar; setelah diekstrak perlakukan sebagai foto biasa.
4. Kolase justru **lebih baik** untuk sosial: 1 unggahan = 1 cerita proses→hasil.
5. Jangan pakai kolase yang sama di dua halaman.

---

## 4. Task lanjutan untuk Anda

| ID | Task | Prioritas | Blocker |
|---|---|---|---|
| **F1b** | Proses 4 file baru: `kolase-auditorium` & `kolase-event` → paket sosial (WebP, ≤1 MB, strip EXIF); `service-lapangan-01` → 3 ukuran + OG crop; **`...8cd240ae.jpg` jangan diproses** | P0 | — |
| **F8** | Ekstrak 3 panel dari `kolase-auditorium`: (a) teknisi di tangga + rangka, (b) wiring/rangka belakang, (c) layar final menyala → masing-masing 1600/1200/600 | P1 | — |
| **F6b** | OG baru: `og-service.jpg` ← crop `service-lapangan-01`; `og-tentang.jpg` ← panel (a); `og-area.jpg` ← panel (c). **Nama file baru**, jangan timpa | P1 | F1b, F8 |
| **F5b** | Tambah `service-lapangan-01` sebagai foto ke-2 di galeri `/service-videotron-bandung` (alt + width/height + lazy) | P2 | F1b |
| **F4b** | Perbarui image sitemap setelah F1b/F5b (jumlah `image:image` bertambah) | P2 | F1b, F5b |
| **F2/F3/F7** | Tetap **BLOCKED(IN-4)** — izin tertulis per klien | — | IN-4 |

### Acceptance F1b/F8

```powershell
# nama file bersih (case-sensitive), ukuran wajar
Get-ChildItem "site\assets\proyek" -Recurse -File |
  Where-Object { $_.Name -cmatch '[A-Z ]' } | Select-Object Name     # target: 0
Get-ChildItem "site\assets\proyek" -Recurse -File |
  Where-Object { $_.Length -gt 250KB } | Select-Object Name, Length  # target: 0

# file yang dilarang tidak boleh ada di site/
Get-ChildItem "site\assets" -Recurse -File |
  Where-Object { $_.Name -match '8cd240ae|pylon' } | Select-Object Name  # target: 0
```

### Acceptance F6b

```powershell
foreach($f in @("og-service.jpg","og-tentang.jpg","og-area.jpg")){
  $r=Invoke-WebRequest ("https://videotronbandung.com/assets/og/"+$f) -Method Head -UseBasicParsing
  "{0} {1} {2} {3}" -f $f,$r.StatusCode,$r.Headers['Content-Type'],$r.Headers['Content-Length']
}
# target: 200, image/jpeg, <=200KB
```

Lalu uji preview: `https://developers.facebook.com/tools/debug/` → Scrape Again untuk `/service-videotron-bandung`, `/tentang`, `/area-layanan`.

---

## 5. Yang tidak perlu ditanyakan lagi

- Jangan menunggu keputusan saya untuk F1b/F8/F6b/F5b/F4b — semuanya tidak butuh izin klien (tidak menampilkan identitas klien).
- Kalau saat mengekstrak panel ternyata panel <1200 px, **jangan dipaksa** — laporkan, saya carikan alternatif.
- Kalau ada foto baru masuk, jangan proses otomatis. Masukkan dulu ke `foto_project/`, lalu saya nilai (khususnya: apakah ada data klien yang terlihat).
