# 09 — SETUP REPO TEMANKITA (di luar workspace videotron)

| Field | Isi |
|---|---|
| Disusun oleh | agent `affiliate-marketing` |
| Tanggal | 2026-12-22 |
| Untuk | `infrabot` (dan pemilik) |
| Tujuan | Menaruh repo `temankita.id` agar bisa dikerjakan terpisah tanpa mengganggu repo videotron |

---

## 1. Lokasi & status

| Item | Nilai |
|---|---|
| Path | `C:\Users\cafs-dev-02\Documents\temankita` |
| Hubungan | **saudara** folder videotron (`..\temankita`), **bukan** subfolder |
| Repo | `https://github.com/syehfudin/landing-temankita.git` |
| Branch | `main` |
| Commit awal | `743e994` — *first commit: landing page temankita.id (holding: videotron, IT infrastructure, CCTV)* |
| Isi | `site/` (index.html, 404.html, robots.txt, sitemap.xml, assets), `nginx/default.conf`, `docker-compose.yml`, `.env.example`, `README.md` |
| Port compose | `8090` (image `local/nginx-unprivileged:1.29-hardened`) |

**Kenapa di luar, bukan di dalam `videotronbandung/`:**

1. Dua repo Git di dalam satu folder kerja = repo bersarang. Parent akan menganggapnya folder untracked, dan setiap `git status`/commit berisiko salah sasaran.
2. Deploy berbeda: videotron memakai `vm-landing` port 8080-an, Temankita port `8090`. Mencampur folder memperbesar risiko salah deploy.
3. Agent Manager membuat worktree dari repo induk. Folder yang di-ignore **tidak ikut** ke worktree, sehingga infrabot akan bekerja pada folder kosong tanpa sadar.

---

## 2. Cara membuka untuk infrabot

| Kebutuhan | Cara |
|---|---|
| VS Code | buka `videotronbandung.code-workspace` → sekarang berisi 2 root: `videotronbandung` + `temankita` |
| Sesi **infrabot baru** untuk Temankita | arahkan sesi ke `C:\Users\cafs-dev-02\Documents\temankita` (root folder itu sendiri), **jangan** dari worktree videotron |
| Kalau memakai worktree | buat worktree dari repo `landing-temankita`, bukan dari `landing-videotronbandung` |

**Jangan** menyalin isi `temankita/site/` ke dalam `videotronbandung/site/`. Dua situs berbeda, dua repo berbeda.

---

## 3. Kondisi halaman saat ini (satu halaman)

| Item | Nilai |
|---|---|
| Halaman | **1** (`index.html`) + 404 |
| Title | `Temankita — Videotron, IT Infrastructure & CCTV` |
| H1 | `Videotron, IT Infrastructure & CCTV` |
| Section | Layanan Kami · Videotron · IT Infrastructure · CCTV · Unit Bisnis · Temankita |
| Sitemap | ada (1 URL) |

**Masalah yang sudah dicatat di `08`:** title & H1 memuat kata "Videotron" → bersaing dengan `videotronbandung.com`. Perbaikan ini **dikerjakan saat Temankita disetup**, bukan sekarang.

---

## 4. Urutan kerja (mengikuti instruksi pemilik)

**Temankita disetup setelah videotronbandung selesai.** Sampai itu, repo ini hanya disimpan — jangan diubah.

Saat waktunya, kerjakan berurutan:

| # | Task | Rujukan |
|---|---|---|
| T1 | Ganti title & H1 (hapus "Videotron" dari title/H1) | `08` §5.1 |
| T2 | Section "Videotron" jadi 1 blok + 1 link ke `https://videotronbandung.com` | `08` §5.1 |
| T3 | Bangun `/layanan/jaringan` + `/layanan/cctv` | `08` §5.2 |
| T4 | Bangun `/layanan/server` + `/layanan/multimedia-event` | `08` §5.2 |
| T5 | Bangun `/layanan/live-streaming` + `/layanan/video-content` | `08` §5.2 |
| T6 | Schema `Organization` + `sameAs` — **jangan** `LocalBusiness` | `08` §7 |
| T7 | Samakan standar teknis: canonical, sitemap, `<main>`, OG 1200×630, CTA `data-cta` | `03`, `02` |

---

## 5. Aturan yang tidak boleh dilanggar

1. **Jangan** membuat halaman videotron di Temankita (`/videotron`, `/jasa-videotron`, dsb.). Videotron milik `videotronbandung.com`.
2. **Jangan** memakai `LocalBusiness` di Temankita. Pakai `Organization`. NAP sama boleh, tipe entitas harus beda.
3. **Jangan** menargetkan keyword yang sudah dimiliki videotronbandung: `videotron bandung`, `harga videotron`, `sparepart videotron`, `maintenance videotron`.
4. **Jangan** membuat halaman kota kembar (aturan `00` §6.5 berlaku lintas domain).
5. Konten video di Temankita = **jasa produksi**. Konten di videotronbandung = **operasional layar**. Jangan dicampur.
6. Foto proyek videotron **jangan** dipakai sebagai portofolio Temankita tanpa pemisahan yang jelas — kalau dipakai, sebut sebagai "proyek videotron oleh Tim Videotron Bandung" dengan link balik.

---

## 6. Hubungan dokumen

| Dokumen | Berlaku untuk |
|---|---|
| `08-ARSITEKTUR-DUA-DOMAIN.md` | batas topik & cross-link **kedua** domain |
| `00`–`07` | hanya `videotronbandung.com` |
| `09` (dokumen ini) | setup repo & urutan kerja Temankita |

Kalau nanti Temankita punya work order sendiri, buat `10-...` di repo Temankita, **jangan** di repo videotron — supaya tiap repo mandiri.
