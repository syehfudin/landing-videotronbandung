# 08 — ARSITEKTUR DUA DOMAIN (videotronbandung.com ↔ temankita.id)

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Executor | agent `infrabot` (bagian videotron) |
| Tanggal | 2026-12-22 |
| Dasar | Instruksi pemilik: layanan pendukung videotron & seluruh layanan non-videotron dikerjakan **Temankita**; `temankita.id` disetup **setelah** videotronbandung selesai |
| Fungsi dokumen | Mencegah kanibalisasi antar-domain & mencegah klaim layanan di domain yang salah |

---

## 1. Bukti kondisi saat ini

### 1.1 `temankita.id`

| Item | Nilai |
|---|---|
| Halaman | **1 halaman** (belum ada struktur layanan) |
| Title | `Temankita — Videotron, IT Infrastructure & CCTV` |
| H1 | `Videotron, IT Infrastructure & CCTV` |
| H2/H3 | Layanan Kami · Videotron · IT Infrastructure · CCTV · Unit Bisnis · Videotron Bandung - Teman Kita |
| Link internal | hanya aset (belum ada halaman layanan) |
| Link ke videotronbandung | 7 |

**Temuan penting:** title & H1 `temankita.id` **mengandung kata "Videotron"**. Artinya kedua domain menargetkan topik yang sama. Saat ini dampaknya kecil (temankita.id hanya 1 halaman, otoritas rendah), tetapi akan menjadi kanibalisasi nyata begitu videotronbandung.com naik.

### 1.2 `videotronbandung.com`

| Pemeriksaan | Hasil |
|---|---|
| Kemunculan `cctv`, `server`, `mikrotik`, `live streaming`, `video produksi`, `pembuatan video`, `vj`, `multimedia` | **0** di 10 halaman |
| Kemunculan `jaringan` | 2× di `/service-videotron-bandung` (konteks kabel/controller), 1× di `/tentang` (dukungan tim) |
| Link ke `temankita.id` | 2 per halaman (footer + inline) |
| Schema `parentOrganization` → Temankita | ✅ sudah ada |

**Kesimpulan:** belum ada penyimpangan lingkup. Dokumen ini menjaga agar tidak terjadi.

---

## 2. Aturan batas domain (mengikat)

Satu topik = satu domain. Tidak ada pengecualian tanpa persetujuan tertulis.

| Topik | Domain pemilik | Contoh keyword yang **hanya** boleh dikejar di sana |
|---|---|---|
| LED videotron, video wall | **videotronbandung.com** | videotron bandung, jasa instalasi videotron, harga videotron, videotron mati sebagian |
| Sparepart videotron & control system | **videotronbandung.com** | sparepart videotron, modul videotron p4, controller videotron |
| Maintenance & operasional konten layar | **videotronbandung.com** | maintenance videotron, kontrak service videotron |
| Pengadaan & konsultasi videotron | **videotronbandung.com** | pengadaan videotron, vendor videotron instansi |
| **Jaringan / networking** | temankita.id | jasa jaringan kantor, instalasi jaringan sekolah, setting mikrotik |
| **Server & IT infrastruktur** | temankita.id | jasa setup server, maintenance server, jasa IT support |
| **CCTV + penyimpanan** | temankita.id | jasa pasang CCTV, CCTV sekolah, CCTV kantor, server CCTV |
| **Produksi video / konten** | temankita.id | jasa pembuatan video, video company profile, konten videotron |
| **Multimedia event** (kamera, VJ, operator LED/proyektor) | temankita.id | jasa operator LED, VJ event, sewa kamera (lihat catatan) |
| **Live streaming** | temankita.id | jasa live streaming, live streaming event |

**Catatan "sewa kamera":** itu layanan Temankita, bukan videotronbandung. Jangan dipindahkan ke sini hanya karena berhubungan dengan layar.

---

## 3. Larangan di `videotronbandung.com`

**Jangan** membuat halaman, section, atau title/meta yang menargetkan:

CCTV · jaringan kantor/sekolah · mikrotik · router · server · maintenance server · live streaming · jasa pembuatan video · editor video · VJ · operator event · kamera · multimedia event.

Alasan (bukan sekadar preferensi):

1. **Kanibalisasi antar-domain.** Dua domain satu pemilik yang mengejar keyword sama akan saling menekan. Google memilih satu, dan biasanya yang salah.
2. **Intent pembeli berbeda.** Pembeli CCTV tidak sedang mencari videotron. Menyatukan keduanya menurunkan relevansi keduanya.
3. **Topical dilution.** Situs videotron yang berisi 10 halaman fokus lebih mudah dipercaya untuk topik videotron daripada situs campuran.
4. **Klaim layanan di domain yang salah.** Pengunjung yang menghubungi videotronbandung untuk CCTV akan kecewa, dan itu merusak kepercayaan yang dipakai untuk menjual videotron.

---

## 4. Yang **boleh** disebut sebagai layanan pendukung

Menyebut, bukan menjual. Aturannya:

| Aturan | Nilai |
|---|---|
| Tempat | maksimal **4 titik**: `/` (blok keunggulan), `/layanan/maintenance-videotron` (operasional konten), `/pengadaan-videotron` (lingkup), `/tentang` |
| Panjang | maksimal 1 kalimat atau 1 butir daftar per titik |
| Anchor | **branding**: `Tim Temankita`, `Temankita` |
| Dilarang | anchor keyword non-videotron ("jasa CCTV", "jasa jaringan kantor") |
| Link | maksimal **1** ke `temankita.id` per halaman |
| Kalimat contoh | `Didukung tim infrastruktur IT dari Temankita untuk jaringan dan operasional konten.` |
| Kalimat terlarang | `Kami juga melayani pemasangan CCTV dan jaringan kantor.` ← klaim layanan di domain salah |

**Sudah sesuai:** homepage punya butir `Didukung tim infrastruktur IT dari Temankita`. Pertahankan pola ini; jangan diperluas.

---

## 5. Rencana `temankita.id` (dikerjakan **setelah** videotron selesai)

Jangan dikerjakan sekarang. Ini cetak biru agar tidak mengulang kesalahan yang sama.

### 5.1 Perbaikan wajib sebelum menambah halaman

| Item | Sekarang | Ganti jadi |
|---|---|---|
| Title | `Temankita — Videotron, IT Infrastructure & CCTV` | `Temankita — Jaringan, Server & CCTV untuk Sekolah & Kantor` |
| H1 | `Videotron, IT Infrastructure & CCTV` | `Jaringan, Server, dan CCTV untuk Sekolah, Kantor, dan Bisnis` |
| Section Videotron | H2 penuh tentang videotron | 1 blok ringkas + **1 link** ke `https://videotronbandung.com` (anchor: `Videotron Bandung`) |

Alasan: menghapus "Videotron" dari title/H1 memindahkan kepemilikan topik ke domain yang tepat.

### 5.2 Peta halaman (prioritas)

| Prioritas | URL | Keyword utama |
|---|---|---|
| 1 | `/layanan/jaringan` | jasa jaringan kantor, instalasi jaringan sekolah, setting mikrotik |
| 2 | `/layanan/cctv` | jasa pasang cctv, cctv sekolah, cctv kantor |
| 3 | `/layanan/server` | jasa setup server, maintenance server |
| 4 | `/layanan/multimedia-event` | jasa operator led, vj event, multimedia event |
| 5 | `/layanan/live-streaming` | jasa live streaming |
| 6 | `/layanan/video-content` | jasa pembuatan video, konten videotron |
| 7 | `/portofolio`, `/kontak` | — |

Jangan buat halaman kota kembar di Temankita juga — aturan `00` §6.5 berlaku lintas domain.

### 5.3 Pemisahan yang harus dijaga

| Di Temankita | Di videotronbandung |
|---|---|
| "konten video untuk layar" sebagai layanan produksi | "operasional konten" sebagai bagian kontrak maintenance layar |
| jaringan sebagai layanan mandiri | jaringan hanya sebagai **dukungan** operasional konten |

Garis pemisahnya: **Temankita memproduksi/mengelola infrastruktur; videotronbandung mengelola layarnya.**

---

## 6. Rencana cross-link (setelah Temankita siap)

| Arah | Jumlah | Anchor | Tempat |
|---|---|---|---|
| videotron → temankita | 1 per halaman, maksimal 4 halaman | `Temankita` | footer + blok dukungan |
| temankita → videotron | **1 link utama** di homepage + 1 di setiap halaman layanan yang relevan | `Videotron Bandung` | section/blok, bukan footer penuh |

Aturan: jangan memasang tautan silang di 100% halaman dengan anchor keyword yang sama — pola berulang seperti itu terlihat seperti link scheme, meski satu pemilik.

---

## 7. Konsistensi entitas & NAP

| Item | Aturan |
|---|---|
| `LocalBusiness` | hanya di `videotronbandung.com` (`@id: https://videotronbandung.com/#localbusiness`) |
| `Organization` Temankita | di `temankita.id`; videotron cukup merujuk lewat `parentOrganization` (sudah ✅) |
| **Jangan** | membuat `LocalBusiness` kedua di temankita.id dengan NAP yang sama → entitas duplikat, membingungkan Google |
| NAP | telepon/email boleh sama; **tipe entitas harus beda** (LocalBusiness vs Organization) |
| `sameAs` | masing-masing menunjuk profil resminya; jangan silang ke GBP yang sama di dua domain |

---

## 8. Dampak & prioritas

| Waktu | Dampak kanibalisasi | Aksi |
|---|---|---|
| Sekarang | Kecil — temankita.id 1 halaman, otoritas rendah | Jangan tambah apa pun. Cukup jaga batas |
| Saat videotron naik peringkat | Naik — dua title bersaing untuk "videotron" | Perbaiki title/H1 temankita.id (§5.1) |
| Setelah videotron selesai | Nyata bila Temankita dibangun tanpa batas | Ikuti §5 saat membangun |

Sesuai instruksi Anda, **Temankita disetup setelah videotron selesai**. Sampai itu, satu-satunya pekerjaan adalah menjaga `videotronbandung.com` tidak melebar.

---

## 9. Task

### 9.1 Sekarang — `videotronbandung.com` (kecil)

| ID | Task | Prioritas |
|---|---|---|
| **V1** | Pastikan hanya 4 titik yang menyebut Temankita sebagai pendukung (§4); tidak ada tambahan baru | P3 |
| **V2** | Jangan menambah halaman/section CCTV, jaringan, server, live streaming, video, event | — (larangan) |

Tidak ada pekerjaan baru yang mendesak. Dokumen ini berfungsi sebagai **pagar**, bukan work order.

### 9.2 Nanti — `temankita.id` (jangan dikerjakan sekarang)

| ID | Task |
|---|---|
| **T1** | Ganti title & H1 (§5.1) |
| **T2** | Bangun `/layanan/jaringan` + `/layanan/cctv` |
| **T3** | Bangun `/layanan/server` + `/layanan/multimedia-event` |
| **T4** | Bangun `/layanan/live-streaming` + `/layanan/video-content` |
| **T5** | `Organization` schema + `sameAs`; **jangan** `LocalBusiness` |
| **T6** | Samakan pola teknis: canonical, sitemap, `<main>`, OG 1200×630, CTA `data-cta` |

---

## 10. Ringkasan satu paragraf

`videotronbandung.com` menjual **layar** (unit, instalasi, perbaikan, sparepart, pengadaan, operasional konten layar). `temankita.id` menjual **infrastruktur dan produksi** (jaringan, server, CCTV, video, event, live streaming). Keduanya boleh saling menyebut sebagai mitra, tidak boleh saling menjual layanan yang sama, dan tidak boleh menargetkan keyword yang sama. Sampai Temankita dibangun, jaga pagar ini.
