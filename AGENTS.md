# AGENTS.md — Workspace videotronbandung

Konteks proyek untuk semua agent Kilo yang dibuka di folder ini.

## Proyek
- Situs: `https://videotronbandung.com` (static HTML, `index.html` + `assets/`, di belakang Cloudflare).
- Bisnis: pengadaan unit videotron, sparepart, instalasi, maintenance bulanan/tahunan, troubleshooting, konsultasi. **Tidak menyewakan** videotron.
- Induk: `https://temankita.id`.

## Peran agent
| Agent | Peran | Batas |
|---|---|---|
| `affiliate-marketing` | Strategi marketing, SEO, copy, spec halaman, KPI | Hanya menulis `.md/.txt/.csv`; tidak menyentuh kode situs |
| `infrabot` | Implementasi teknis: HTML/CSS/JS, redirect, sitemap, tracking, schema, deploy | Tidak mengubah klaim/copy marketing tanpa spec di `02-SPESIFIKASI-HALAMAN.md` |

## Peta folder
```
00-HANDOFF.md              konteks, audit, gate, guardrail
01-WORKORDER-TEKNIS.md     task A (fondasi), C (katalog), D (verifikasi)
02-SPESIFIKASI-HALAMAN.md  task B1–B11: URL, title, meta, H1, struktur, schema
status.md                  tabel status task + bukti
evidence/                  output perintah verifikasi, screenshot, commit hash
seo/baseline/              ekspor GSC, PSI, crawl sebelum perubahan
site/                      (opsional) salinan kerja situs jika di-deploy dari repo ini
```

## Aturan kerja
1. Satu task = satu branch/commit, pesan commit `A2: www 301 + HSTS`.
2. Bukti wajib: output perintah verifikasi apa adanya ke `evidence/<TASK>-*.txt`.
3. Jangan mengarang harga, stok, testimoni, sertifikat, atau nomor legal.
4. Jangan index halaman yang kontennya belum siap (`<meta name="robots" content="noindex">`).
5. Jangan membuat halaman kota kembar; satu `/area-layanan` cukup.
6. Setiap perubahan head wajib menjaga: title ≤60 char, meta ≤155 char, canonical self-referencing, 1 H1.
7. Setelah deploy, ukur ulang LCP/INP/CLS dan catat di `status.md`.

## Perintah berguna (PowerShell 5.1)
```powershell
# status + redirect
Invoke-WebRequest "https://videotronbandung.com/" -Method Head -UseBasicParsing | Select-Object StatusCode
# audit head semua URL
Get-Content .\urls.txt | ForEach-Object {
  $h = (Invoke-WebRequest $_ -UseBasicParsing).Content
  $t = [regex]::Match($h,'<title>(.*?)</title>').Groups[1].Value
  "{0} | title={1} ({2})" -f $_, $t, $t.Length
}
```
