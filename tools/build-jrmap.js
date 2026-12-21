// Jana jrmap Jawi→Rumi daripada kamus audit. Build time sahaja; tiada rangkaian.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.join(__dirname, '..');
const TSV = path.join(ROOT, 'rumijawi.tsv');
const CACHE = path.join(__dirname, 'audit', 'rumijawi-cache.json');
const REPORT = path.join(__dirname, 'audit', 'rumijawi-report.json');
const COMMON = path.join(__dirname, 'audit', 'audit-words.txt');
const CORPUS = path.join(__dirname, 'visual', 'karangan-rumi.txt');
const CORPUS_FALLBACK = [
  path.join(ROOT, 'contohkarangan.txt'),
  path.join(ROOT, 'contohkarangan2.txt')
];
const ALIAS = path.join(__dirname, 'jr-varian.json');
const HTML = path.join(ROOT, 'jawi-converter.html');
const FIXTURE = path.join(__dirname, 'jrmap-node.json');
const MARK = '/* ── Jawi → Rumi ───────────────────────────────────────────────────── */';

function normJawi(s) {
  return String(s || '')
    .replace(/[\u200C\u200D]/g, '')
    .replace(/ك/g, 'ک')
    .replace(/[گڬ]/g, 'ݢ')
    .replace(/ى/g, 'ي')
    .replace(/[أإؤئ]/g, 'ء');
}

const tsv = fs.readFileSync(TSV, 'utf8').split(/\r?\n/).filter(Boolean).slice(1);
const cache = JSON.parse(fs.readFileSync(CACHE, 'utf8'));
const report = fs.existsSync(REPORT) ? JSON.parse(fs.readFileSync(REPORT, 'utf8')) : {};

function rank(rumi, jawi) {
  const c = cache[rumi];
  if (c && c.dbp && c.dbp.indexOf(jawi) >= 0) return 0;
  if (c && c.muip && c.muip.indexOf(jawi) >= 0) return 1;
  return 2;
}

// Kekerapan daripada korpus tempatan + susunan senarai perkataan lazim.
// Ayat rujukan audit sengaja tidak digunakan: itu akan jadi overfit.
const commonRank = new Map();
const commonText = fs.readFileSync(COMMON, 'utf8')
  .toLowerCase().match(/[a-z']+/g) || [];
for (const w of commonText) if (!commonRank.has(w)) commonRank.set(w, commonRank.size);

const kekerapan = new Map();
const corpusFiles = [CORPUS].concat(CORPUS_FALLBACK).filter(f => fs.existsSync(f));
const corpus = corpusFiles
  .map(f => fs.readFileSync(f, 'utf8'))
  .join('\n')
  .toLowerCase().match(/[a-z']+/g) || [];
for (const w of corpus) kekerapan.set(w, (kekerapan.get(w) || 0) + 1);

// Bacaan pilihan apabila dua calon sama sumber dan sama kekerapan.
// "bismillahi" ialah variasi panjang; bentuk lazim dalam teks ialah "bismillah".
const PILIHAN = new Set(['bismillah']);

function skor(rumi, r) {
  let s = rumi.length - r;
  if (PILIHAN.has(rumi)) s += 600;
  s += Math.min(kekerapan.get(rumi) || 0, 50) * 10;
  const lazim = commonRank.get(rumi);
  if (lazim !== undefined) s += 500 - Math.min(lazim, 499);
  return s;
}

const map = new Map();
function add(rumiRaw, jawiRaw) {
  const rumi = String(rumiRaw || '').trim();
  const jawi = normJawi(jawiRaw);
  if (!rumi || !jawi) return;
  if (!map.has(jawi)) map.set(jawi, []);
  const list = map.get(jawi);
  if (list.some(x => x.rumi === rumi)) return;
  const r = rank(rumi, String(jawiRaw || '').trim());
  list.push({ rumi, r, s: skor(rumi, r) });
}

for (const line of tsv) {
  const p = line.split('\t');
  if (p.length < 2) continue;
  add(p[0], p[1]);
}
Object.keys(cache).forEach(rumi => {
  const c = cache[rumi];
  (c.dbp || []).forEach(j => add(rumi, j));
  (c.muip || []).forEach(j => add(rumi, j));
});

// Alias ejaan Jawi yang tidak sepadan dengan entri kamus.
// fail ini hasil audit karangan; tambah baris apabila ada karangan baharu.
const alias = JSON.parse(fs.readFileSync(ALIAS, 'utf8'));
for (const [jawiRaw, rumi] of Object.entries(alias)) {
  const k = normJawi(jawiRaw);
  const list = map.get(k) || [];
  const i = list.findIndex(x => x.rumi === rumi);
  if (i > 0) list.unshift(list.splice(i, 1)[0]);
  else if (i < 0) list.unshift({ rumi, r: -1, s: 100000 });
  map.set(k, list);
}

const pairs = [...map].map(([jawi, list]) => {
  list.sort((a, b) => b.s - a.s || b.rumi.length - a.rumi.length || a.r - b.r ||
    (a.rumi < b.rumi ? -1 : a.rumi > b.rumi ? 1 : 0));
  return [jawi, list.map(x => x.rumi)];
});
// Sort pairs by Jawi key for deterministic front‑coding
pairs.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));

// Front‑code keys: each line starts with charCode(prefixLen+32) then the key
let keyTxt = '';
let prevKey = '';
for (const [j] of pairs) {
  let p = 0;
  while (p < prevKey.length && p < j.length && prevKey[p] === j[p]) p++;
  keyTxt += String.fromCharCode(p + 32) + j.slice(p) + '\n';
  prevKey = j;
}

// Front‑code values: each line is rumi list joined by comma, with same scheme
let valTxt = '';
let prevVal = '';
for (const [, rs] of pairs) {
  const val = rs.join(',');
  let p = 0;
  while (p < prevVal.length && p < val.length && prevVal[p] === val[p]) p++;
  valTxt += String.fromCharCode(p + 32) + val.slice(p) + '\n';
  prevVal = val;
}

// Tiada newline akhir: decoder split('\n') akan hasilkan entri kosong.
keyTxt = keyTxt.replace(/\n$/, '');
valTxt = valTxt.replace(/\n$/, '');
const combined = keyTxt + String.fromCharCode(1) + valTxt;
const gz = zlib.gzipSync(Buffer.from(combined, 'utf8'), { level: 9 });
const b64 = gz.toString('base64');

fs.writeFileSync(FIXTURE, JSON.stringify({ count: pairs.length, pairs }), 'utf8');

let html = fs.readFileSync(HTML, 'utf8');
const assign = 'var JRMAP_GZIP = "' + b64 + '";';
if (/var JRMAP_GZIP = "[^"]*";/.test(html)) {
  html = html.replace(/var JRMAP_GZIP = "[^"]*";/, assign);
} else {
  if (!html.includes(MARK)) throw new Error('penanda blok Jawi→Rumi tidak dijumpai');
  html = html.replace(MARK, assign + '\n\n' + MARK);
}
fs.writeFileSync(HTML, html, 'utf8');

console.log('pasangan TSV:', report.barisBaru || tsv.length, 'cache:', report.entriCache || Object.keys(cache).length);
console.log('jrmap Jawi unik:', pairs.length, 'compact:', Buffer.byteLength(combined), 'gzip:', gz.length, 'base64:', b64.length);
for (const w of ['ڤولاو', 'تولق', 'کلينيک', 'ساودارا', 'سمبيلن', 'عابد', 'عبيد']) {
  console.log(w, JSON.stringify(map.get(normJawi(w)) || null));
}
