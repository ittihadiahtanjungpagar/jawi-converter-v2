// Semak struktur rumijawi.tsv: lajur, medan kosong, ruang tepi = gagal (exit 1).
// Pendua Rumi berkonflik = laporan sahaja (exit 0) — mungkin homograf sah.
// Guna: node tools/check-data.js [fail.tsv]
const fs = require("fs");

const file = process.argv[2] || "rumijawi.tsv";
const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);

let gagal = 0;
function fail(msg) {
  console.log("FAIL  " + msg);
  gagal++;
}

if (lines[0] !== "rumi\tjawi") fail("header salah: " + JSON.stringify(lines[0]));

const seen = new Map();
let pendua = 0;
const konflik = [];

for (let i = 1; i < lines.length; i++) {
  const raw = lines[i];
  if (raw === "") continue; // baris kosong akhir fail dibenarkan
  const p = raw.split("\t");
  if (p.length !== 2) {
    fail("baris " + (i + 1) + ": " + p.length + " lajur (jangka 2): " + JSON.stringify(raw.slice(0, 60)));
    continue;
  }
  const [r, j] = p;
  if (!r) fail("baris " + (i + 1) + ": medan rumi kosong");
  if (!j) fail("baris " + (i + 1) + ": medan jawi kosong");
  if (r !== r.trim()) fail("baris " + (i + 1) + ": ruang tepi rumi: " + JSON.stringify(r));
  if (j !== j.trim()) fail("baris " + (i + 1) + ": ruang tepi jawi: " + JSON.stringify(j));
  const key = r.toLowerCase();
  if (seen.has(key)) {
    pendua++;
    if (seen.get(key) !== j && konflik.length < 10) konflik.push('  "' + r + '": "' + seen.get(key) + '" vs "' + j + '"');
  } else {
    seen.set(key, j);
  }
}

// jr-varian.json — struktur sahaja
const vr = "tools/jr-varian.json";
if (fs.existsSync(vr)) {
  let v;
  try {
    v = JSON.parse(fs.readFileSync(vr, "utf8"));
  } catch (e) {
    fail("jr-varian.json: JSON rosak: " + e.message);
    v = null;
  }
  if (v) {
    for (const k of Object.keys(v)) {
      if (!k || k !== k.trim()) fail("jr-varian.json: kunci berangkai: " + JSON.stringify(k));
      if (!v[k] || typeof v[k] !== "string" || !v[k].trim()) fail("jr-varian.json: nilai kosong untuk: " + JSON.stringify(k));
    }
  }
}

console.log("Data: " + (lines.length - 1) + " baris, " + pendua + " pendua Rumi (laporan sahaja)");
konflik.forEach(c => console.log(c));
console.log(gagal ? "check-data: " + gagal + " ralat struktur" : "check-data: OK");
if (gagal) process.exitCode = 1;
