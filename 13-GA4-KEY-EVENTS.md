# 13 — MENANDAI KEY EVENT DI GA4

| Field | Isi |
|---|---|
| Untuk | Pemilik (tindakan di UI GA4) |
| Tanggal | 2026-12-28 |
| Prasyarat | 4 tag GA4 Event sudah **dipublish** di container `GTM-P62TP63W` |
| Tujuan | `wa_click`, `call_click`, `wa_form_submit` dihitung sebagai konversi, bukan sekadar event |

---

## 1. Aturan yang menentukan urutan

| Aturan | Konsekuensi |
|---|---|
| **Key event TIDAK berlaku surut** | Event yang terjadi sebelum penandaan tidak dihitung konversi. Tandai **sebelum** trafik masuk |
| Nama harus **persis** | `wa_click`, bukan `WA_Click` atau `wa click`. GA4 membedakan huruf besar/kecil |
| Event harus benar-benar terkirim oleh tag | `dataLayer.push` saja tidak membuat event GA4. Tanpa tag, tidak ada yang bisa ditandai |
| Maksimum 30 key event per properti | Jangan tandai `page_view`, `scroll`, `session_start` |
| Per properti, bukan per stream | `G-6R2DBWWRXK` punya satu daftar key event |

---

## 2. Cara A — buat key event dari nol (dipakai sekarang)

Cara ini bekerja **walau event belum pernah terkirim**. Karena keempat event baru akan dibuat, pakai cara ini lebih dulu.

1. GA4 → **Admin** (ikon gerigi kiri bawah).
2. Kolom **Data display** → **Key events**.
   (Di UI lama bernama **Conversions**.)
3. Klik **New key event** (tombol biru kanan atas).
4. Isi **Event name** persis: `wa_click` → **Save**.
5. Ulangi untuk: `call_click`, lalu **`wa_form_submit`**.
6. Opsional: `wa_sparepart` — hanya jika inquiry sparepart ingin diukur sebagai konversi terpisah.

Hasil: tiga baris di tabel Key events dengan status aktif. Event belum muncul di laporan sampai tag mengirimkannya.

> **Jangan** membuat key event bernama `form_submit`. Nama itu dipakai enhanced measurement GA4. Gunakan `wa_form_submit` sesuai spesifikasi tag.

---

## 3. Cara B — tandai dari daftar event (setelah data masuk)

Dipakai untuk memverifikasi, atau menandai event yang sudah mengalir.

1. GA4 → **Admin → Data display → Events**.
2. Tabel menampilkan event 28 hari terakhir. Cari `wa_click`.
3. Pada kolom kanan, aktifkan toggle **Mark as key event**.
4. Ulangi untuk `call_click` dan `wa_form_submit`.

Kalau event belum muncul di tabel ini, berarti tag belum dipublish atau belum ada yang menekan CTA — bukan masalah penandaan.

---

## 4. Verifikasi

| Kapan | Di mana | Yang harus terlihat |
|---|---|---|
| Segera setelah klik CTA | **Admin → DebugView** | event `wa_click` dengan badge **Key event**, parameter `cta_service`, `cta_location`, `page_path` |
| < 30 detik | **Reports → Realtime** | `wa_click` muncul di kartu "Event count by Event name" (tanpa badge konversi) |
| 24–48 jam | **Reports → Engagement → Events** | kolom **Key events** terisi untuk ketiga event |
| 24–48 jam | **Reports → Acquisition** | baris "Key events" pada laporan trafik |

Realtime **tidak** menampilkan status key event — itu sebabnya DebugView dipakai untuk verifikasi tanda konversi.

---

## 5. Kesalahan yang paling sering terjadi

| Kesalahan | Akibat | Pencegahan |
|---|---|---|
| Menandai `form_submit` (bukan `wa_form_submit`) | Konversi tercampur dengan event otomatis enhanced measurement | Pakai nama sesuai §2 |
| Menandai setelah 2 minggu trafik | Konversi 2 minggu itu hilang dari laporan (tidak surut) | Tandai sekarang, sebelum tag aktif |
| Salah properti | Key event muncul di properti lain | Pastikan properti `videotronbandung.com` / `G-6R2DBWWRXK` |
| Typo/spasi | Key event tidak pernah cocok dengan event | Copy-paste nama dari GTM |
| Menandai `wa_sparepart` sebagai konversi utama | Funnel sparepart dan funnel jasa tercampur dalam satu angka | Tandai hanya jika ingin diukur terpisah |
| Mengira key event = tujuan iklan | Belum tentu | Untuk Google Ads, key event harus di-*import* di sisi Ads |

---

## 6. Setelah ketiganya ditandai

1. Buka `/`, klik CTA WhatsApp di hero → DebugView menampilkan `wa_click` **bertanda Key event**.
2. Buka `/kontak`, submit form → `wa_form_submit` (bukan `form_submit`).
3. Klik nomor telepon → `call_click`.
4. Buka `/sparepart/videotron`, klik CTA → `wa_sparepart` + parameter `sku`.

Kalau keempatnya muncul dengan parameter lengkap, pengukuran konversi selesai dan laporan funnel bisa dibuat.

---

## 7. JANGAN pakai menu "Create an event"

Screenshot pemilik (28 Des) menunjukkan dialog **Admin → Events → Create an event** dengan:

- Event name: `wa_click`
- "Create without code" → trigger: `page_view` + `URL contains` (kosong, error)

**Ini bukan tempat menandai key event.** Dialog itu untuk **menurunkan event baru dari event yang sudah ada**. Kalau dilanjutkan, hasilnya:

> Setiap `page_view` yang cocok dengan URL tersebut akan **disintesis menjadi `wa_click`** — konversi palsu, dan angkanya akan tampak bagus tanpa satu pun orang menghubungi Anda.

Toggle "Mark as key event" di dialog itu berlaku untuk event **baru** yang sedang dibuat, bukan untuk event yang dikirim GTM.

### Perbedaan dua menu

| Menu | Fungsi | Dipakai untuk kasus ini? |
|---|---|---|
| Admin → **Events** → **Create an event** | Membuat event turunan dari event lain (mis. `page_view` + URL mengandung `/harga` → `view_harga`) | ❌ **Tidak** |
| Admin → **Key events** → **New key event** | Mendaftarkan nama event sebagai konversi, tanpa syarat trigger | ✅ **Ya** |

Pembagian tugasnya: **GTM yang membuat event**, **GA4 hanya menandainya sebagai konversi**. GA4 tidak perlu tahu dari mana event berasal.

### Langkah yang benar

1. Klik **Cancel** / **X** pada dialog "Create an event". Jangan isi URL.
2. GA4 → **Admin** (gerigi kiri bawah).
3. Kolom **Data display** → klik **Key events**.
   (UI lama: **Conversions**.)
4. Klik **New key event** (kanan atas). Dialognya hanya berisi satu kolom nama.
5. Isi `wa_click` → **Create/Save**.
6. Ulangi untuk `call_click` dan `wa_form_submit`.

Kalau tombol **New key event** tidak ada di properti Anda: tunggu event pertama masuk (setelah 4 tag GTM dipublish), lalu GA4 → **Admin → Events** → cari `wa_click` di tabel → aktifkan toggle **Mark as key event** pada barisnya.

### Tanda Anda sudah benar

| Layar | Yang terlihat kalau benar |
|---|---|
| Key events | 3 baris: `wa_click`, `call_click`, `wa_form_submit` |
| Dialog New key event | hanya 1 kolom nama — **tidak ada** pilihan trigger/URL |
| DebugView setelah tag live | event + badge **Key event** |

Kalau dialog yang muncul masih menampilkan "Choose how to create an event", berarti Anda masih di menu **Events**, bukan **Key events**.

---

## 8. Kalau menu "Key events" tidak muncul di Data display

Screenshot 28 Des: properti "Videotron Bandung", panel **Data display** berisi Events, Network settings, Audiences, Annotations, Comparisons, Segments, Custom definitions, Channel groups, Reporting identity, DebugView — **tanpa Key events / Conversions**.

Penyebab yang mungkin, berurutan:

| # | Kemungkinan | Cara memastikan | Solusi |
|---|---|---|---|
| 1 | Panel terpotong / urutan menu berbeda antar-versi UI | Scroll panel Data display sampai bawah | Cari baris **Key events** (UI baru) atau **Conversions** (UI lama) |
| 2 | Menu tidak ada di kolom kiri karena layout baru | **Pakai kotak pencarian di atas** (yang bertuliskan `Try searching "Data Streams"`) → ketik `key events` | Klik hasil "Key events" — ini melewati perbedaan layout |
| 3 | Role akun kurang | Admin → **Property access management** → lihat role Anda | Perlu **Administrator** atau **Editor**. Viewer/Analyst tidak melihat menu ini |
| 4 | Event belum pernah diterima | Admin → **Events** → tabel kosong untuk `wa_click` | Publish 4 tag GTM dulu, picu satu event, lalu tandai dari tabel Events |

### Jalur alternatif yang selalu tersedia: lewat tabel Events

Setelah 4 tag GTM dipublish dan minimal satu CTA diklik:

1. Admin → **Data display → Events**
2. Cari baris `wa_click` (event 28 hari terakhir)
3. Pada baris tersebut, aktifkan toggle **Mark as key event**
4. Ulangi `call_click` dan `wa_form_submit`

Konsekuensi: konversi sebelum penandaan tidak dihitung (key event tidak surut). Karena itu jalur ini hanya dipakai bila menu Key events benar-benar tidak bisa diakses.

### Jalur terakhir: API Admin GA4

Bila UI tetap tidak menyediakan, key event bisa dibuat lewat **Google Analytics Admin API** (`properties.keyEvents.create`) memakai service account yang sudah direncanakan di `11-AKSES-DATA.md`. Ini pekerjaan `infrabot`, bukan klik manual.
