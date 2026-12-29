# 15 — PERBAIKAN KONTRAK TRACKING SEBELUM FASE 2

Ditemukan 29 Des saat audit atribut: 13 elemen memakai data-cta="form" padahal bukan form.
Kalau tag GA4 Event orm_submit dibuat tanpa perbaikan ini, setiap klik navigasi
akan tercatat sebagai konversi. Data konversi jadi palsu dan tidak bisa dipakai.

## Daftar temuan
| Halaman | Elemen | Tujuan href |
|---|---|---|
| /pengadaan-videotron | a data-cta=form (hero) | /kontak |
| /pengadaan-videotron | a data-cta=form (footer) | /kontak |
| /layanan/konsultasi-videotron | a data-cta=form (footer) | /kontak |
| /harga-videotron-bandung | a data-cta=form (hero) | /kontak |
| /harga-videotron-bandung | a data-cta=form (footer) | /kontak |
| /sparepart | a data-cta=form (hero) | /kontak |
| /sparepart/videotron | a data-cta=form | /sparepart/control-system |
| /sparepart/control-system | a data-cta=form (footer) | /sparepart |
| /area-layanan | a data-cta=form (footer) | /kontak |
| /tentang | a data-cta=form (footer) | /kontak |
| /tentang | a data-cta=form (footer) | /area-layanan |
| /blog | a data-cta=form | /layanan/konsultasi-videotron |
| /proyek | a data-cta=form | /layanan/instalasi-videotron |
| /kontak | button type=submit data-cta=form | submit form (dobel dengan listener submit) |

## Perbaikan (infrabot)
1. Hapus atribut data-cta="form" dari SEMUA elemen <a> di 12 lokasi di atas.
2. Hapus data-cta="form" dari <button type=submit> di /kontak.
   -> form_submit hanya dikirim oleh listener submit di assets/tracking.js.
3. data-service dan data-location boleh tetap (tidak memicu event).

## Acceptance
  grep data-cta="form" di site/ = 0
  klik link navigasi  -> dataLayer tidak bertambah
  submit form /kontak -> tepat 1 event form_submit dengan form_name=kontak-penawaran

## Catatan data-sku
  data-sku = 0 di semua halaman. wa_sparepart akan terkirim tanpa sku.
  Wajar selama halaman SKU belum ada (IN-1). Tag GTM tetap menyertakan parameter sku (kosong).
