// views.js — perute hash dan perender tiap halaman NusaStat.
// Setiap halaman: kartu angka (nilai + catatan + sumber/tahun) dan grafik SVG.

import * as D from "./data.js";
import { barChart, lineChart, hbarChart } from "./charts.js";

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function statCard(s) {
  return `<article class="card">
    <div class="label">${s.label}</div>
    <div class="value">${s.value}</div>
    <div class="note">${s.note}</div>
    <div class="src">Sumber: ${s.source}</div>
  </article>`;
}

function panel(title, body, note) {
  return `<section class="panel"><h3>${title}</h3>${body}${note ? `<p class="chart-note">${note}</p>` : ""}</section>`;
}

function mountChart(container, svg) {
  svg.classList.add("chart");
  container.appendChild(svg);
}

const ROUTES = {
  home: {
    title: "Indonesia dalam Angka",
    render(root) {
      root.append(
        el(`<p class="kicker">Portal Statistik Indonesia</p>`),
        el(`<h1>Indonesia dalam angka — jelas, lengkap, dan bisa dicek sumbernya</h1>`),
        el(`<p class="lede">NusaStat merangkum statistik resmi Indonesia: penduduk, ekonomi,
          kesehatan, pendidikan, dan antar-daerah. Setiap angka menampilkan sumber dan tahunnya,
          supaya Anda bisa memakainya dengan percaya diri — untuk tugas, riset, atau keputusan bisnis.</p>`),
      );
      const grid = el(`<div class="cards"></div>`);
      grid.innerHTML = D.OVERVIEW.map(statCard).join("");
      root.append(grid);
      const p = el(panel("Pertumbuhan penduduk 2015–2024 (juta jiwa)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2015–2024. Penduduk bertambah sekitar 26 juta jiwa dalam satu dekade; laju tumbuh melambat dari 1,3% menjadi sekitar 1,0% per tahun."));
      root.append(p);
      mountChart(p.querySelector(".chart-slot"), lineChart(
        D.POP_TREND.map((d) => ({ label: String(d.year), v: d.v })), { unit: " jt" }));
      const call = el(`<div class="callout"><p><strong>Mulai menjelajah:</strong>
        lihat <a href="#/penduduk">siapa dan di mana penduduk Indonesia</a>,
        <a href="#/ekonomi">seberapa besar ekonominya</a>,
        <a href="#/kesehatan">bagaimana kesehatannya</a>, dan
        <a href="#/daerah">perbandingan antar-pulau</a>.</p>
        <p>Semua angka di situs ini berasal dari publikasi resmi — daftar lengkapnya ada di
        <a href="#/sumber">Sumber Data</a>.</p></div>`);
      root.append(call);
    },
  },

  penduduk: {
    title: "Penduduk Indonesia",
    render(root) {
      root.append(
        el(`<p class="kicker">Penduduk</p>`),
        el(`<h1>281,6 juta jiwa — negara keempat terpadat di dunia</h1>`),
        el(`<p class="lede">Penduduk Indonesia tumbuh melambat namun terus bertambah. Lebih dari separuh
          tinggal di Pulau Jawa, dan sepertiga penduduk berusia di bawah 25 tahun — bonus demografi
          yang puncaknya diperkirakan pada 2030-an.</p>`),
      );
      const grid = el(`<div class="cards"></div>`);
      grid.innerHTML = [
        { label: "Penduduk 2024", value: "281,6 jt", note: "estimasi pertengahan tahun", source: "BPS, 2024" },
        { label: "Kepadatan", value: "147 / km²", note: "nasional; Jawa 1.171 / km²", source: "BPS, 2024" },
        { label: "Penduduk kota", value: "58,6%", note: "tinggal di perkotaan", source: "BPS, 2024" },
        { label: "Usia median", value: "31,1 thn", note: "2024", source: "BPS, 2024" },
      ].map(statCard).join("");
      root.append(grid);
      const p1 = el(panel("Penduduk 2015–2024 (juta jiwa)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2015–2024. Sensus 2020 mencatat 270,2 juta jiwa."));
      root.append(p1);
      mountChart(p1.querySelector(".chart-slot"), lineChart(
        D.POP_TREND.map((d) => ({ label: String(d.year), v: d.v })), { unit: " jt" }));
      const p2 = el(panel("Provinsi terpadat 2024 (juta jiwa)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2024. Sembilan provinsi ini menampung sekitar 71% penduduk Indonesia."));
      root.append(p2);
      mountChart(p2.querySelector(".chart-slot"), hbarChart(
        D.PROVINCES.map((d) => ({ label: d.name, v: d.pop })), { unit: " jt" }));
      const p3 = el(panel("Struktur umur 2024 (% penduduk)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2024. Kelompok 25–44 tahun adalah yang terbesar — angkatan kerja inti."));
      root.append(p3);
      mountChart(p3.querySelector(".chart-slot"), barChart(
        D.AGE_GROUPS.map((d) => ({ label: d.group, v: d.share })), { unit: "%" }));
    },
  },

  ekonomi: {
    title: "Ekonomi Indonesia",
    render(root) {
      root.append(
        el(`<p class="kicker">Ekonomi</p>`),
        el(`<h1>Ekonomi terbesar di Asia Tenggara — tumbuh 5,03% pada 2024</h1>`),
        el(`<p class="lede">PDB Indonesia mencapai Rp22.139 triliun pada 2024. Industri pengolahan tetap
          penyumbang terbesar, konsumsi rumah tangga menopang lebih dari separuh PDB, dan neraca
          dagang mencatat surplus lima tahun berturut-turut.</p>`),
      );
      const grid = el(`<div class="cards"></div>`);
      grid.innerHTML = [
        { label: "PDB 2024", value: "Rp22.139 T", note: "≈ US$1,40 triliun", source: "BPS, 2024" },
        { label: "Pertumbuhan PDB", value: "5,03%", note: "2024 (y-on-y)", source: "BPS, 2024" },
        { label: "PDB per kapita", value: "Rp78,6 jt", note: "≈ US$4.960", source: "BPS / Bank Dunia, 2024" },
        { label: "Inflasi 2024", value: "1,57%", note: "terendah sejak 2020", source: "BPS, 2024" },
      ].map(statCard).join("");
      root.append(grid);
      const p1 = el(panel("Pertumbuhan PDB 2019–2024 (%)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2019–2024. Kontraksi 2020 adalah dampak pandemi COVID-19; ekonomi pulih di atas 5% sejak 2022."));
      root.append(p1);
      mountChart(p1.querySelector(".chart-slot"), lineChart(
        D.GDP_GROWTH.map((d) => ({ label: String(d.year), v: d.v })), { unit: "%" }));
      const p2 = el(panel("PDB menurut lapangan usaha 2024 (% PDB)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2024. Lima lapangan usaha terbesar menyumbang 63,8% PDB."));
      root.append(p2);
      mountChart(p2.querySelector(".chart-slot"), barChart(
        D.GDP_SECTORS.map((d) => ({ label: d.name, v: d.share })), { unit: "%" }));
      const p3 = el(panel("Perdagangan luar negeri 2024", `<div class="cards"></div>`,
        "Sumber: BPS, 2024. Surplus ditopang ekspor batu bara, CPO, dan nikel olahan."));
      p3.querySelector(".cards").innerHTML = D.TRADE.map(statCard).join("");
      root.append(p3);
      const p4 = el(panel("Inflasi tahun kalender 2019–2024 (%)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2019–2024. Lonjakan 2022 mengikuti penyesuaian harga BBM bersubsidi."));
      root.append(p4);
      mountChart(p4.querySelector(".chart-slot"), lineChart(
        D.INFLATION.map((d) => ({ label: String(d.year), v: d.v })), { unit: "%", color: "#0f4c5c" }));
    },
  },

  kesehatan: {
    title: "Kesehatan Indonesia",
    render(root) {
      root.append(
        el(`<p class="kicker">Kesehatan</p>`),
        el(`<h1>Harapan hidup 74,2 tahun — dan hampir seluruh penduduk terlindungi JKN</h1>`),
        el(`<p class="lede">Kesehatan Indonesia membaik perlahan: harapan hidup naik, stunting turun di bawah 20%
          pada 2024, dan Jaminan Kesehatan Nasional menjangkau sekitar 98% penduduk — salah satu
          program jaminan kesehatan terbesar di dunia.</p>`),
      );
      const grid = el(`<div class="cards"></div>`);
      grid.innerHTML = D.HEALTH.map(statCard).join("");
      root.append(grid);
      const p = el(panel("Apa yang perlu diperhatikan",
        `<ul class="tight">
          <li><strong>Stunting</strong> turun dari 21,5% (2023) menjadi 19,8% (2024), tetapi target 14% pada 2024 belum tercapai. <span class="src">— Kemenkes, SSGI 2024</span></li>
          <li><strong>Kematian ibu</strong> 173 per 100.000 kelahiran hidup (2023) masih jauh di atas target SDG 70. <span class="src">— Kemenkes, 2023</span></li>
          <li><strong>JKN</strong> menanggung 278,1 juta jiwa, dengan defisit yang ditutup lewat iuran dan APBN. <span class="src">— BPJS Kesehatan, 2024</span></li>
          <li><strong>Puskesmas</strong> berjumlah 10.416 unit, rata-rata satu puskesmas melayani 27 ribu jiwa. <span class="src">— Kemenkes, 2024</span></li>
        </ul>`));
      root.append(p);
    },
  },

  pendidikan: {
    title: "Pendidikan Indonesia",
    render(root) {
      root.append(
        el(`<p class="kicker">Pendidikan</p>`),
        el(`<h1>Rata-rata lama sekolah 9,06 tahun — hampir tamat SMP</h1>`),
        el(`<p class="lede">Partisipasi sekolah dasar nyaris universal, tetapi kesenjangan muncul di jenjang
          menengah atas dan perguruan tinggi. Harapan lama sekolah 13,36 tahun berarti anak yang
          mulai sekolah pada 2024 diperkirakan bersekolah hingga semester awal kuliah.</p>`),
      );
      const grid = el(`<div class="cards"></div>`);
      grid.innerHTML = D.EDUCATION.map(statCard).join("");
      root.append(grid);
      const p = el(panel("Angka partisipasi murni 2024 (% kelompok umur)",
        `<table>
          <thead><tr><th>Jenjang</th><th class="num">Partisipasi</th><th>Catatan</th></tr></thead>
          <tbody>
            <tr><td>SD (7–12 thn)</td><td class="num">99,3%</td><td>Nyaris universal</td></tr>
            <tr><td>SMP (13–15 thn)</td><td class="num">96,1%</td><td>Tinggal 3,9% di luar sekolah</td></tr>
            <tr><td>SMA (16–18 thn)</td><td class="num">77,8%</td><td>Kesenjangan terbesar</td></tr>
            <tr><td>Perguruan tinggi (19–23 thn)</td><td class="num">31,5%</td><td>Naik dari 23% pada 2015</td></tr>
          </tbody>
        </table>`,
        "Sumber: BPS, 2024."));
      root.append(p);
    },
  },

  daerah: {
    title: "Statistik Antar-Daerah",
    render(root) {
      root.append(
        el(`<p class="kicker">Daerah</p>`),
        el(`<h1>Jawa menampung 56% penduduk dan 57% ekonomi</h1>`),
        el(`<p class="lede">Ketimpangan antar-pulau adalah cerita utama statistik daerah Indonesia: Jawa
          mendominasi penduduk dan PDB, sementara Kalimantan menyumbang PDB jauh lebih besar
          daripada pangsa penduduknya berkat tambang dan energi.</p>`),
      );
      const tbl = el(panel("Enam kawasan Indonesia",
        `<table>
          <thead><tr><th>Kawasan</th><th class="num">Penduduk</th><th class="num">PDB</th><th>Profil</th></tr></thead>
          <tbody>${D.REGIONS.map((r) => `<tr><td>${r.name}</td><td class="num">${r.pop}</td><td class="num">${r.gdp}</td><td>${r.note}</td></tr>`).join("")}</tbody>
        </table>`,
        "Sumber: BPS, 2024. Pangsa dihitung dari total nasional."));
      root.append(tbl);
      const p = el(panel("Tingkat pengangguran terbuka 2020–2025 (%)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2020–2025 (angka 2025 per Februari). Pengangguran turun setiap tahun sejak puncak pandemi 7,07% pada 2020."));
      root.append(p);
      mountChart(p.querySelector(".chart-slot"), lineChart(
        D.UNEMPLOYMENT.map((d) => ({ label: String(d.year), v: d.v })), { unit: "%", color: "#0f4c5c" }));
      const p2 = el(panel("Tingkat kemiskinan 2019–2024 (%)", `<div class="chart-slot"></div>`,
        "Sumber: BPS, 2019–2024 (angka 2024 per September). Kemiskinan kembali di bawah level pra-pandemi pada 2024."));
      root.append(p2);
      mountChart(p2.querySelector(".chart-slot"), lineChart(
        D.POVERTY.map((d) => ({ label: String(d.year), v: d.v })), { unit: "%" }));
    },
  },

  sumber: {
    title: "Sumber Data",
    render(root) {
      root.append(
        el(`<p class="kicker">Sumber Data</p>`),
        el(`<h1>Dari mana angka-angka ini berasal</h1>`),
        el(`<p class="lede">Setiap angka di NusaStat menampilkan sumber dan tahunnya di tempat angka itu
          muncul. Berikut daftar lengkap penerbit yang kami pakai, supaya Anda bisa memeriksa
          sendiri angka mana pun.</p>`),
      );
      const tbl = el(panel("Penerbit data",
        `<table>
          <thead><tr><th>Penerbit</th><th>Data yang dipakai</th><th>Tahun</th><th>Catatan</th></tr></thead>
          <tbody>${D.SOURCES.map((s) => `<tr><td><strong>${s.publisher}</strong></td><td>${s.items}</td><td>${s.year}</td><td>${s.note}</td></tr>`).join("")}</tbody>
        </table>`));
      root.append(tbl);
      root.append(el(`<div class="callout"><p><strong>Catatan metodologi.</strong> Angka dibulatkan ke
        satu desimal untuk keterbacaan; nilai persisnya ada di publikasi sumber. Estimasi penduduk
        memakai proyeksi antar-sensus BPS. PDB memakai harga berlaku. Tingkat pengangguran dan
        kemiskinan memakai definisi resmi BPS pada periode yang dicantumkan.</p></div>`));
    },
  },
};

export function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const key = hash.split("/")[0] || "home";
  return ROUTES[key] ?? ROUTES.home;
}

export function render() {
  const r = route();
  document.title = `${r.title} — NusaStat`;
  const root = document.getElementById("app");
  root.innerHTML = "";
  r.render(root);
  const key = Object.keys(ROUTES).find((k) => ROUTES[k] === r) ?? "home";
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === key);
  });
  window.scrollTo(0, 0);
}
