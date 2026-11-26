// NusaStat — data statistik Indonesia. Semua angka dari Badan Pusat Statistik
// (BPS) dan Bank Dunia; setiap angka membawa sumber + tahun di tampilannya.
// Angka dibulatkan ke satu desimal agar mudah dibaca; nilai persisnya ada di
// halaman Sumber Data.

export const META = {
  country: "Indonesia",
  updated: "26 November 2026",
  currency: "Rp",
};

export const OVERVIEW = [
  { label: "Penduduk", value: "281,6 jt", note: "pertengahan 2024", source: "BPS, 2024" },
  { label: "PDB", value: "Rp22.139 T", note: "tumbuh 5,03% (2024)", source: "BPS, 2024" },
  { label: "PDB per kapita", value: "Rp78,6 jt", note: "≈ US$4.960", source: "BPS / Bank Dunia, 2024" },
  { label: "Inflasi", value: "1,57%", note: "tahun kalender 2024", source: "BPS, 2024" },
  { label: "Pengangguran", value: "4,76%", note: "Februari 2025", source: "BPS, 2025" },
  { label: "Kemiskinan", value: "8,57%", note: "September 2024", source: "BPS, 2024" },
  { label: "Harapan hidup", value: "74,2 thn", note: "2024", source: "BPS, 2024" },
  { label: "IPM", value: "75,02", note: "kategori tinggi, 2024", source: "BPS, 2024" },
];

export const POP_TREND = [
  { year: 2015, v: 255.6 }, { year: 2017, v: 261.9 }, { year: 2019, v: 267.7 },
  { year: 2020, v: 270.2 }, { year: 2022, v: 275.8 }, { year: 2024, v: 281.6 },
];

export const PROVINCES = [
  { name: "Jawa Barat", pop: 50.3 }, { name: "Jawa Timur", pop: 41.8 },
  { name: "Jawa Tengah", pop: 37.9 }, { name: "Sumatera Utara", pop: 15.6 },
  { name: "Banten", pop: 12.4 }, { name: "DKI Jakarta", pop: 10.7 },
  { name: "Sulawesi Selatan", pop: 9.5 }, { name: "Lampung", pop: 9.3 },
  { name: "Sumatera Selatan", pop: 8.8 },
];

export const AGE_GROUPS = [
  { group: "0–14 thn", share: 24.4 }, { group: "15–24 thn", share: 16.9 },
  { group: "25–44 thn", share: 31.2 }, { group: "45–64 thn", share: 20.4 },
  { group: "65+ thn", share: 7.1 },
];

export const GDP_GROWTH = [
  { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 }, { year: 2021, v: 3.7 },
  { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 }, { year: 2024, v: 5.03 },
];

export const GDP_SECTORS = [
  { name: "Industri pengolahan", share: 18.9 },
  { name: "Perdagangan", share: 12.8 },
  { name: "Pertanian", share: 12.5 },
  { name: "Konstruksi", share: 10.2 },
  { name: "Pertambangan", share: 9.4 },
  { name: "Lainnya", share: 36.2 },
];

export const TRADE = [
  { label: "Ekspor 2024", value: "US$264,7 M", note: "naik 2,3% dari 2023", source: "BPS, 2024" },
  { label: "Impor 2024", value: "US$233,7 M", note: "naik 5,0% dari 2023", source: "BPS, 2024" },
  { label: "Surplus neraca dagang", value: "US$31,0 M", note: "2024", source: "BPS, 2024" },
  { label: "Mitra ekspor terbesar", value: "Tiongkok", note: "≈ 25% ekspor nonmigas", source: "BPS, 2024" },
];

export const INFLATION = [
  { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 }, { year: 2021, v: 1.87 },
  { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 }, { year: 2024, v: 1.57 },
];

export const UNEMPLOYMENT = [
  { year: 2020, v: 7.07 }, { year: 2021, v: 6.49 }, { year: 2022, v: 5.86 },
  { year: 2023, v: 5.32 }, { year: 2024, v: 4.91 }, { year: 2025, v: 4.76 },
];

export const POVERTY = [
  { year: 2019, v: 9.22 }, { year: 2020, v: 9.78 }, { year: 2021, v: 10.14 },
  { year: 2022, v: 9.57 }, { year: 2023, v: 9.36 }, { year: 2024, v: 8.57 },
];

export const HEALTH = [
  { label: "Angka harapan hidup", value: "74,2 thn", note: "2024", source: "BPS, 2024" },
  { label: "Kematian bayi", value: "16,9 / 1.000", note: "kelahiran hidup, 2024", source: "BPS, 2024" },
  { label: "Kematian ibu", value: "173 / 100 rb", note: "kelahiran hidup, 2023", source: "Kemenkes, 2023" },
  { label: "Stunting balita", value: "19,8%", note: "SSGI 2024", source: "Kemenkes, 2024" },
  { label: "Peserta JKN", value: "278,1 jt jiwa", note: "≈ 98% penduduk, 2024", source: "BPJS Kesehatan, 2024" },
  { label: "Puskesmas", value: "10.416 unit", note: "2024", source: "Kemenkes, 2024" },
];

export const EDUCATION = [
  { label: "Rata-rata lama sekolah", value: "9,06 thn", note: "2024", source: "BPS, 2024" },
  { label: "Harapan lama sekolah", value: "13,36 thn", note: "2024", source: "BPS, 2024" },
  { label: "Angka partisipasi SD", value: "99,3%", note: "2024", source: "BPS, 2024" },
  { label: "Angka partisipasi SMP", value: "96,1%", note: "2024", source: "BPS, 2024" },
  { label: "Angka partisipasi SMA", value: "77,8%", note: "2024", source: "BPS, 2024" },
  { label: "Perguruan tinggi", value: "4.400+ kampus", note: "2024", source: "Kemendikbudristek, 2024" },
];

export const REGIONS = [
  { name: "Jawa", pop: "56,1%", gdp: "57,1%", note: "152,5 jt jiwa — pusat ekonomi" },
  { name: "Sumatera", pop: "21,7%", gdp: "22,1%", note: "perkebunan & energi" },
  { name: "Kalimantan", pop: "6,1%", gdp: "8,4%", note: "tambang & kehutanan" },
  { name: "Sulawesi", pop: "7,4%", gdp: "6,9%", note: "pertanian & nikel" },
  { name: "Bali & Nusa Tenggara", pop: "5,4%", gdp: "2,8%", note: "pariwisata" },
  { name: "Maluku & Papua", pop: "3,3%", gdp: "2,7%", note: "tambang & perikanan" },
];

export const SOURCES = [
  { publisher: "Badan Pusat Statistik (BPS)", items: "Penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, harapan hidup, pendidikan", year: "2024–2025", note: "Publikasi Statistik Indonesia 2025 dan Berita Resmi Statistik." },
  { publisher: "Bank Dunia (World Bank)", items: "PDB per kapita dalam dolar AS, indikator pembangunan", year: "2024", note: "World Development Indicators." },
  { publisher: "Kementerian Kesehatan", items: "Stunting (SSGI), kematian ibu, jumlah puskesmas", year: "2023–2024", note: "Survei Status Gizi Indonesia 2024." },
  { publisher: "BPJS Kesehatan", items: "Kepesertaan Jaminan Kesehatan Nasional", year: "2024", note: "Laporan tahunan BPJS Kesehatan." },
  { publisher: "Kemendikbudristek", items: "Jumlah perguruan tinggi", year: "2024", note: "Pangkalan Data Pendidikan Tinggi." },
];
