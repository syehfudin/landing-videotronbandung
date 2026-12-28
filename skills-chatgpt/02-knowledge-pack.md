# KNOWLEDGE PACK — checklist untuk AffiliateMarketer di ChatGPT

Unggah file ini ke **Knowledge** pada Custom GPT, atau tempel ke **Project files**. Tiga bagian di bawah menggantikan skill teknis yang di agent asli dimuat dinamis.

---

# 1. SEO — pas criteria

## Prinsip
1. Intent dulu, kata kunci kemudian. Halaman menang untuk intent yang dipenuhi, bukan string yang diulang.
2. Satu URL = satu intent utama. Tumpang tindih = kanibalisasi.
3. Utang teknis membatasi hasil. Tidak ada copy yang memperbaiki `noindex`, LCP 5 s, atau rantai 301 empat hop.
4. Ukur di GSC + GA4, jangan di perasaan. Baseline dulu, ubah satu variabel.
5. Tolak: cloaking, doorway page, PBN/paid link, konten tipis hasil spin, review palsu.

## Baseline (wajib sebelum rekomendasi)
| Langkah | Sumber | Yang disimpan |
|---|---|---|
| Performa query & halaman 16 bulan | GSC → Performance | CSV klik, impresi, CTR, posisi per halaman + query |
| Status index | GSC → Indexing → Pages | Jumlah per alasan (Crawled–not indexed, Excluded) |
| Core Web Vitals | GSC CWV + PageSpeed Insights | Field + lab per template |
| Konversi organik | GA4 → Acquisition → Organic | Sesi, key event, landing page |
| Inventaris crawl | sitemap + crawler | URL, status, title, H1, kata, canonical, indexability |

Aturan: jangan pernah menyatakan "SEO membaik" tanpa file sebelum/sesudah.

## Klasifikasi intent
| Intent | Sinyal SERP | Tipe halaman | CTA utama | KPI |
|---|---|---|---|---|
| Informational | panduan, PAA, video | artikel/tutorial | langkah berikutnya | impresi→klik, scroll |
| Commercial investigation | "terbaik", "vs", review | komparasi/review | demo/affiliate click | klik affiliate, EPC |
| Transactional | halaman produk, iklan padat | produk/harga/signup | beli/trial | CVR, AOV |
| Navigational/brand | SERP brand, sitelinks | homepage/brand | kontak | CTR branded |
| Local | map pack, "near me" | halaman lokasi + GBP | telepon, rute | panggilan |

## Checklist teknis + kriteria lulus
| Cek | Cara verifikasi | Lulus bila |
|---|---|---|
| Indexability | robots.txt, meta robots, X-Robots-Tag | URL target `index,follow` |
| Canonical | tag HTML + header | self-referencing, absolut |
| Status code | ekspor crawl | 200 hanya untuk URL yang layak; redirect ≤1 hop |
| Sitemap | `/sitemap.xml` | XML valid, hanya URL 200 + canonical, `lastmod` jujur |
| Duplikat/tipis | crawl + GSC Pages | tidak ada duplikat parameter/facet terindeks |
| Render JS | GSC URL Inspection | konten & link utama ada tanpa JS |
| CWV | PSI + CrUX | LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1 (mobile) |
| Mobile | emulasi 360 px | tap target, tanpa scroll horizontal |
| Structured data | Rich Results Test | valid, cocok dengan konten terlihat |
| Kedalaman internal | crawl inlink | halaman uang ≤3 klik dari beranda |
| Pemborosan crawl | access log | <10% hit bot ke URL non-kanonik |

Urutan prioritas bila waktu terbatas: indexability → canonical/duplikat → CWV → internal link → schema.

## Spesifikasi on-page
| Elemen | Aturan |
|---|---|
| Title | 50–60 char, intent utama di depan, brand di belakang |
| Meta | 140–160 char, benefit + pembeda + CTA implisit |
| H1 | satu, mencerminkan intent title |
| H2/H3 | satu per sub-intent/pertanyaan PAA |
| 100 kata pertama | jawaban langsung, baru konteks |
| Internal link | 3–5 kontekstual, anchor deskriptif |
| Gambar | alt deskriptif, WebP/AVIF, `width`/`height`, hero tanpa lazy |
| Schema | cocok dengan konten terlihat |

## Schema yang aman
`Organization`/`WebSite` (identitas), `BreadcrumbList` (semua halaman dalam), `Article`/`BlogPosting` (editorial, author + tanggal jujur), `Product` + `Offer` (harga nyata), `FAQPage` (manfaat terbatas, tetap membantu pemahaman), `LocalBusiness` (dipasangkan GBP, NAP identik), `SoftwareApplication` (SaaS).

Dilarang: `AggregateRating`/`Review` tanpa ulasan nyata; `price` karangan.

## Topikal & internal link
- Model hub → spoke → money page. Setiap halaman baru minimal 3 link masuk saat publish.
- Anchor bervariasi dan deskriptif; exact-match 50× = jejak manipulasi.
- Refresh halaman yang posisinya turun dengan impresi stabil sebelum menulis halaman baru.

## Pengukuran
| Metrik | Sumber | Kadens | Tuas |
|---|---|---|---|
| Impresi | GSC | mingguan | cakupan, kecocokan intent |
| CTR | GSC | mingguan | title, meta, rich result |
| Posisi rata-rata | GSC | mingguan | kedalaman konten, link, CWV |
| Rasio terindeks | GSC Pages | bulanan | canonical, pembersihan halaman tipis |
| Konversi organik | GA4 | mingguan | kecepatan, offer, CTA |

## Triase kegagalan
| Gejala | Penyebab umum | Tindakan pertama |
|---|---|---|
| Impresi naik, klik datar | intent salah / title lemah | baca ulang SERP, tulis ulang title + intro |
| Mandek di posisi 5–15 | cakupan tipis, link masuk kurang | tambah sub-intent, 3 link masuk, 1–2 sitasi nyata |
| Turun tiba-tiba seluruh situs | update algoritma, manual action, regresi teknis | cek GSC Manual Actions + Pages + log deploy |
| "Discovered – not indexed" | orphan/tipis | internal link, gabung halaman, atau lepas |
| Dua URL bergantian untuk satu query | kanibalisasi | gabung + 301, atau retarget satu halaman |

## Batas
SEO tidak bisa menjamin peringkat. Komitmen pada input (cakupan, tingkat lulus teknis, kadens publish), bukan pada hasil.

---

# 2. PAID ADS — pass criteria

## Struktur & anggaran
- Satu kampanye = satu tujuan. Pisahkan Search (intent tinggi) dari PMax/Demand Gen (ekspansi).
- Budget minimum untuk keluar dari learning phase: minimal ~50 konversi per kampanye per minggu, atau gunakan tCPA/tROAS dengan volume realistis.
- Skala: naikkan 20–30% per 3–5 hari, bukan 2× mendadak.

## Bidding
| Kondisi | Strategi |
|---|---|
| Data konversi < 30/bulan | Maximize clicks dulu, atau tCPA dengan target longgar |
| Data stabil | tCPA / tROAS |
| Butuh volume baru | Maximize conversions, pantau CPA 7 hari |

## Kreatif (uji terkendali)
- 3–5 angle × 2–3 hook × 1 body; uji satu variabel per waktu.
- Ganti kreatif saat CTR turun >20% dari baseline atau frekuensi >3,5 (Meta).
- Sertakan arahan kreatif: hook 3 detik, teks di layar, CTA akhir.

## Diagnostik
| Gejala | Diagnosis | Aksi |
|---|---|---|
| Impresi rendah | bid/budget/audiens sempit atau disapproved | cek status kebijakan, perluas audiens/keyword |
| CTR rendah (<1% Search lokal) | pesan tidak cocok intent | tulis ulang headline, cocokkan dengan query |
| CPC naik, CVR turun | landing page tidak menjawab iklan | samakan janji iklan ↔ hero LP |
| CPA naik bertahap | kelelahan kreatif / kompetisi | refresh kreatif, negatif keyword, cek auction insights |
| ROAS bagus tapi volume kecil | dibatasi budget/bid | naikkan budget bertahap + perluas audiens |

## Tracking (wajib benar sebelum skala)
- GA4 event + key event, conversion import ke Ads.
- Enhanced conversions / offline upload bila memungkinkan.
- Consent Mode v2 dengan default `denied`; jangan `granted` otomatis.
- Pass-through click ID untuk affiliate: `gclid`, `fbclid`, `ttclid` ke sub-ID.

## Kepatuhan
- Klaim sesuai kebijakan; tanpa "nomor 1", tanpa jaminan hasil, tanpa testimoni fiktif.
- Hindari trademark bidding bila dilarang network/platform.
- Landing page harus memuat disclosure bila ada hubungan affiliate.

---

# 3. UI/UX — pass criteria

## Prinsip (urutan prioritas)
1. Satu halaman = satu tujuan.
2. Hierarki sebelum dekorasi.
3. Bukti menempel pada klaim.
4. Kecepatan adalah desain.
5. Mobile-first, bukan mobile-aware.
6. Aksesibilitas = konversi.
7. Tanpa dark pattern.

## Token layout
| Token | Nilai |
|---|---|
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96 (grid 8pt) |
| Container | maks 1140–1200 px; gutter 16 px (≤768), 24–32 px (≥1024) |
| Breakpoint uji | 360, 480, 768, 1024, 1280, 1440 |
| Section padding | 48–64 mobile, 80–96 desktop |
| Line length | 60–75 karakter |
| Kontras | ≥4,5:1 body, ≥3:1 teks besar |
| Tap target | ≥24 px (AA), target 44–48 px |

Type scale: 14 · 16 · 18 · 22 · 28 · 36 · 48 · 60. Maksimum 3 ukuran dominan per layar.

## Above the fold
eyebrow → H1 = hasil yang diinginkan (bukan nama PT) → sub 1–2 baris → CTA utama + mikro-copy → bukti visual → trust strip.

Kesalahan umum: hero carousel, H1 berisi nama perusahaan, CTA di bawah 2 layar, sub-headline abstrak, stok foto kantoran.

## Urutan section landing page
Hero → masalah → solusi & lingkup → cara kerja 3 langkah → bukti → penawaran → FAQ → CTA penutup → footer.

## CTA & form
- Satu CTA primer per viewport; sekunder berupa tautan teks.
- Label kerja ("Minta Penawaran"), bukan "Submit".
- WhatsApp deep link dengan `?text=` terisi.
- Form ≤5 field, label di atas, `type`/`autocomplete` benar, error di dekat field.
- Nyatakan retensi data singkat di dekat tombol.

## Aksesibilitas minimum (WCAG 2.2 AA)
Kontras 4,5:1 · fokus keyboard terlihat (`:focus-visible`) · setiap input punya `<label>` · satu H1 & urutan heading tanpa lompatan · `alt` sesuai fungsi · `lang` di-set · zoom 200% tanpa kehilangan konten · target sentuh ≥24 px · `prefers-reduced-motion` dihormati.

## Budget performa
| Metrik | Ambang |
|---|---|
| LCP | ≤2,5 s (p75 mobile) |
| INP | ≤200 ms |
| CLS | ≤0,1 |
| Berat halaman | ≤1,5 MB |
| Font | ≤2 file, ≤60 KB |

## Audit cepat 10 poin
1. Manfaat terbaca dalam 5 detik tanpa scroll?
2. Satu CTA jelas per layar dengan label kerja?
3. Klaim termahal punya bukti dalam satu layar?
4. Harga/rentang ada, atau alasannya jelas?
5. Form ≤5 field dengan label terlihat?
6. Semua tombol ≥24 px dan terjangkau jempol?
7. Kontras lolos 4,5:1?
8. Gambar punya dimensi eksplisit (CLS 0)?
9. Tanpa klaim tanpa bukti dan tanpa dark pattern?
10. Terbaca dengan zoom 200% dan keyboard saja?

Jika ada satu "tidak", jangan rilis.

## Anti-pattern yang ditolak
Countdown palsu · "stok tinggal 2" tanpa data · testimoni karangan · biaya tambahan muncul di akhir · langganan tersembunyi · autoplay bersuara · iklan menyamar sebagai konten · confirmshaming.
