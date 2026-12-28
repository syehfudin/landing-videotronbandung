# Analisis GSC — ekspor 2026-12-28

| Field | Isi |
|---|---|
| Sumber | `seo/baseline/videotronbandung.com-Performance-on-Search-2026-12-28.zip` |
| Periode data | 21–26 Des 2026 (6 hari; 27–28 belum muncul karena lag GSC 2–3 hari) |
| Properti | Domain property (mencakup http + https) |
| Catatan | Ini **GSC**, bukan GA4. Untuk GA4, ekspornya dari Reports → Engagement |

## Angka

| Metrik | Nilai |
|---|---|
| Klik | **3** |
| Impresi | **25** |
| CTR | 12% |
| Posisi rata-rata | 3,24 |

| Device | Klik | Impresi | CTR | Posisi |
|---|---|---|---|---|
| Desktop | 2 | 10 | **20%** | 2,5 |
| Mobile | 1 | 15 | **6,67%** | 3,73 |

| Query | Klik | Impresi | Posisi |
|---|---|---|---|
| av solution bandung | 0 | 1 | 1,0 |
| service videotron | 0 | 2 | 2,0 |
| videotron | 0 | 5 | 4,8 |
| videotron bandung | 0 | 3 | 6,0 |
| maintenance videotron | 0 | 2 | 6,0 |

## Temuan

### 1. Impresi terbelah dua URL — 53,6% masih di `http://`

| URL | Klik | Impresi | CTR | Posisi |
|---|---|---|---|---|
| `https://videotronbandung.com/` | 2 | 13 | 15,38% | 4,0 |
| `http://videotronbandung.com/` | 1 | 15 | 6,67% | **2,8** |

URL **http justru peringkat lebih baik dan impresinya lebih banyak** daripada https. Redirect 301 http→https sudah aktif (diverifikasi 22 Des), tetapi Google masih mengaitkan impresi ke URL http — biasanya karena redirect relatif baru dan konsolidasi butuh 2–6 minggu.

Dampak: otoritas terbelah, CTR terbelah, dan kalau redirect putus, trafik hilang.

**Aksi:**
1. GSC → URL Inspection → tempel `http://videotronbandung.com/` → lihat **"Google-selected canonical"**. Kalau menunjuk https, konsolidasi sedang berjalan — tunggu.
2. URL Inspection `https://videotronbandung.com/` → **Request indexing**.
3. Pastikan tidak ada link internal/eksternal yang menunjuk `http://`.
4. Periksa lagi 2 minggu lagi. Kalau masih terbelah, pindahkan redirect dari origin nginx ke **Cloudflare "Always Use HTTPS"** agar terjadi di edge, bukan setelah request masuk.

### 2. Halaman dalam belum dapat satu pun impresi

`Pages.csv` hanya memuat 2 URL — keduanya homepage. 19 halaman lain (service, instalasi, maintenance, sparepart, proyek, blog, area, kontak, tentang) **belum pernah muncul di hasil pencarian**.

Setelah 6 hari ini masih normal, tetapi harus dipantau: kalau 3 minggu tetap nol, berarti belum terindeks.

**Aksi:** GSC → URL Inspection → request indexing 10 URL/hari, prioritas:
`/service-videotron-bandung` → `/layanan/instalasi-videotron` → `/layanan/maintenance-videotron` → `/harga-videotron-bandung` → `/sparepart` → `/proyek` → sisanya.

### 3. CTR mobile 3× lebih buruk daripada desktop

Desktop 20%, mobile 6,67%. Pola ini biasanya berarti **title terpotong di layar ponsel** (sekitar 50–55 karakter yang terlihat) atau snippet tidak informatif.

`service videotron` sudah di posisi 2,0 — artinya Google menilai halaman relevan, tapi tidak ada yang mengklik. Dengan 2 impresi, ini belum bisa disimpulkan; catat sebagai hipotesis.

**Aksi (setelah data ≥100 impresi):** uji title lebih pendek untuk halaman uang, taruh pembeda di depan. Contoh:
- sekarang: `Service Videotron Bandung | Perbaikan & Diagnosa Cepat` (58)
- usulan: `Service Videotron Bandung | Perbaikan Cepat` (45)

Jangan ubah sekarang — sampel 2 impresi tidak cukup untuk menilai.

## Kesimpulan

Volume 25 impresi/6 hari (≈4/hari) berarti **data ini belum bisa dipakai untuk keputusan optimasi**. Yang bisa diambil sekarang hanya 3 hal: perbaiki pemisahan http/https, kejar indexasi halaman dalam, dan pastikan tracking konversi hidup.

Untuk menaikkan volume, tuas tercepat bukan SEO on-page, melainkan:
1. Google Business Profile aktif + ulasan (map pack)
2. Link kontekstual dari `temankita.id`
3. 2 artikel blog dilepas dari `noindex` (butuh nama penulis)
4. Iklan berbayar sebagai akselerator, dengan konversi WA yang sudah terukur
