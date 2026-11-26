// charts.js — grafik SVG murni, tanpa pustaka. Semua grafik digambar dari data.js
// sehingga angka di layar selalu sama dengan angka di sumber data.

const NS = "http://www.w3.org/2000/svg";
const INK = "#0f4c5c";
const ACCENT = "#e36414";
const SOFT = "#2a9d8f";
const GRID = "#dfe7e5";

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function fmt(v) {
  return String(v).replace(".", ",");
}

// Grafik batang vertikal. rows: [{label, v}], unit: satuan di sumbu nilai.
export function barChart(rows, { unit = "", max = null, height = 260 } = {}) {
  const w = 640, h = height, padL = 44, padB = 34, padT = 18;
  const top = max ?? Math.max(...rows.map((r) => r.v)) * 1.08;
  const svg = svgEl("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": "Grafik batang" });
  const bw = (w - padL - 12) / rows.length;
  for (let i = 0; i <= 4; i++) {
    const y = padT + ((h - padB - padT) * i) / 4;
    const val = top * (1 - i / 4);
    svg.appendChild(svgEl("line", { x1: padL, y1: y, x2: w - 8, y2: y, stroke: GRID, "stroke-width": 1 }));
    const t = svgEl("text", { x: padL - 6, y: y + 4, "text-anchor": "end", "font-size": 11, fill: "#5b6b68" });
    t.textContent = fmt(Math.round(val * 10) / 10) + unit;
    svg.appendChild(t);
  }
  rows.forEach((r, i) => {
    const bh = ((h - padB - padT) * r.v) / top;
    const x = padL + i * bw + bw * 0.18;
    const y = h - padB - bh;
    const rect = svgEl("rect", { x, y, width: bw * 0.64, height: bh, rx: 4, fill: i % 2 ? SOFT : INK });
    svg.appendChild(rect);
    const val = svgEl("text", { x: x + bw * 0.32, y: y - 6, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: INK });
    val.textContent = fmt(r.v) + unit;
    svg.appendChild(val);
    const lab = svgEl("text", { x: x + bw * 0.32, y: h - 12, "text-anchor": "middle", "font-size": 11, fill: "#33423f" });
    lab.textContent = r.label;
    svg.appendChild(lab);
  });
  return svg;
}

// Grafik garis dengan titik. points: [{label, v}]
export function lineChart(points, { unit = "", height = 260, color = ACCENT } = {}) {
  const w = 640, h = height, padL = 48, padB = 34, padT = 22;
  const min = Math.min(0, ...points.map((p) => p.v));
  const max = Math.max(...points.map((p) => p.v));
  const span = (max - min) * 1.12 || 1;
  const x = (i) => padL + ((w - padL - 16) * i) / (points.length - 1);
  const y = (v) => padT + ((h - padB - padT) * (max - v)) / span;
  const svg = svgEl("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": "Grafik garis" });
  for (let i = 0; i <= 4; i++) {
    const yy = padT + ((h - padB - padT) * i) / 4;
    const val = max - (span * i) / 4;
    svg.appendChild(svgEl("line", { x1: padL, y1: yy, x2: w - 8, y2: yy, stroke: GRID, "stroke-width": 1 }));
    const t = svgEl("text", { x: padL - 6, y: yy + 4, "text-anchor": "end", "font-size": 11, fill: "#5b6b68" });
    t.textContent = fmt(Math.round(val * 100) / 100) + unit;
    svg.appendChild(t);
  }
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  svg.appendChild(svgEl("path", { d: path, fill: "none", stroke: color, "stroke-width": 3, "stroke-linejoin": "round" }));
  points.forEach((p, i) => {
    svg.appendChild(svgEl("circle", { cx: x(i), cy: y(p.v), r: 4.5, fill: "#fff", stroke: color, "stroke-width": 2.5 }));
    const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
    const lx = i === 0 ? x(i) + 8 : i === points.length - 1 ? x(i) - 8 : x(i);
    const val = svgEl("text", { x: lx, y: y(p.v) - 10, "text-anchor": anchor, "font-size": 12, "font-weight": 700, fill: INK });
    val.textContent = fmt(p.v) + unit;
    svg.appendChild(val);
    const lab = svgEl("text", { x: x(i), y: h - 12, "text-anchor": "middle", "font-size": 11, fill: "#33423f" });
    lab.textContent = p.label;
    svg.appendChild(lab);
  });
  return svg;
}

// Batang horizontal untuk peringkat (mis. provinsi). rows: [{label, v}]
export function hbarChart(rows, { unit = "", max = null } = {}) {
  const w = 640, rowH = 34, padL = 132, padR = 64, h = rowH * rows.length + 14;
  const top = max ?? Math.max(...rows.map((r) => r.v)) * 1.05;
  const svg = svgEl("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": "Grafik batang horizontal" });
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = ((w - padL - padR) * r.v) / top;
    const lab = svgEl("text", { x: padL - 8, y: y + 17, "text-anchor": "end", "font-size": 12, fill: "#33423f" });
    lab.textContent = r.label;
    svg.appendChild(lab);
    svg.appendChild(svgEl("rect", { x: padL, y: y + 3, width: bw, height: 18, rx: 4, fill: i % 2 ? SOFT : INK }));
    const val = svgEl("text", { x: padL + bw + 8, y: y + 17, "font-size": 12, "font-weight": 700, fill: INK });
    val.textContent = fmt(r.v) + unit;
    svg.appendChild(val);
  });
  return svg;
}
