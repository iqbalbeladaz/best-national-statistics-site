# NusaStat — Portal Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/iqbalbeladaz/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/iqbalbeladaz/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Portal statistik Indonesia yang independen: penduduk, ekonomi, kesehatan, pendidikan,
dan perbandingan antar-daerah — dengan angka resmi yang setiap satunya menampilkan
sumber dan tahunnya. Dibangun untuk bounty
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
di [make.fun](https://make.fun).

## Yang ada di situs ini

- **Beranda** — delapan angka kunci Indonesia (penduduk 281,6 jt, PDB Rp22.139 T,
  inflasi 1,57%, pengangguran 4,76%, kemiskinan 8,57%, harapan hidup 74,2 tahun,
  IPM 75,02) plus tren penduduk 2015–2024.
- **Penduduk** — tren penduduk, 9 provinsi terpadat, dan struktur umur 2024.
- **Ekonomi** — pertumbuhan PDB 2019–2024, PDB per lapangan usaha, perdagangan luar
  negeri, dan inflasi.
- **Kesehatan** — harapan hidup, kematian bayi/ibu, stunting, JKN, dan puskesmas.
- **Pendidikan** — rata-rata dan harapan lama sekolah, partisipasi tiap jenjang.
- **Daerah** — perbandingan enam kawasan, tren pengangguran dan kemiskinan.
- **Sumber Data** — daftar lengkap penerbit dan metodologi.

## Data

Semua angka berasal dari publikasi resmi: Badan Pusat Statistik (BPS, 2024–2025),
Bank Dunia (2024), Kementerian Kesehatan (SSGI 2024), BPJS Kesehatan (2024), dan
Kemendikbudristek (2024). Angka dibulatkan ke satu desimal; nilai persisnya ada di
publikasi sumber yang tercantum di halaman Sumber Data.

## Teknologi

Situs statis murni tanpa build step dan tanpa permintaan jaringan apa pun:
`app/index.html` + CSS + modul ES (`data.js`, `charts.js`, `views.js`, `main.js`).
Grafik digambar sebagai SVG oleh `charts.js` dari data yang sama dengan yang
ditampilkan, jadi angka di grafik dan di kartu tidak pernah berbeda. Berjalan di
desktop maupun ponsel.

Jalankan lokal:

```sh
node serve.ts        # http://localhost:8080
```

## Entri make.fun

- Bounty: https://make.fun/bounty/best-national-statistics-site-20261126-0539
- Deadline: 29 November 2026, 12:39 WIB
- `main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis
  `dossier.json` dengan pustaka `vendor/makefun-frontend.ts` dari kit.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
