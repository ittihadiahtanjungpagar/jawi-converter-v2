// Jana jrmap Jawi→Rumi daripada kamus audit. Build time sahaja; tiada rangkaian.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.join(__dirname, '..');
const TSV = path.join(ROOT, 'rumijawi.tsv');
const CACHE = path.join(__dirname, 'audit', 'rumijawi-cache.json');
const REPORT = path.join(__dirname, 'audit', 'rumijawi-report.json');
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
const report = JSON.parse(fs.readFileSync(REPORT, 'utf8'));

function rank(rumi, jawi) {
  const c = cache[rumi];
  if (c && c.dbp && c.dbp.indexOf(jawi) >= 0) return 0;
  if (c && c.muip && c.muip.indexOf(jawi) >= 0) return 1;
  return 2;
}

const map = new Map();
function add(rumiRaw, jawiRaw) {
  const rumi = String(rumiRaw || '').trim();
  const jawi = normJawi(jawiRaw);
  if (!rumi || !jawi) return;
  if (!map.has(jawi)) map.set(jawi, []);
  const list = map.get(jawi);
  if (list.some(x => x.rumi === rumi)) return;
  list.push({ rumi, r: rank(rumi, String(jawiRaw || '').trim()) });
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

const pairs = [...map].map(([jawi, list]) => {
  list.sort((a, b) => a.r - b.r);
  return [jawi, list.map(x => x.rumi)];
});
const compact = pairs.map(([j, rs]) => j + '|' + rs.join(',')).join('\n');
const gz = zlib.gzipSync(Buffer.from(compact, 'utf8'), { level: 9 });
const b64 = gz.toString('base64');

fs.writeFileSync(FIXTURE, JSON.stringify({ count: pairs.length, pairs }, null, 1), 'utf8');

let html = fs.readFileSync(HTML, 'utf8');
const assign = 'var JRMAP_GZIP = "' + b64 + '";';
if (/var JRMAP_GZIP = "[^"]*";/.test(html)) {
  html = html.replace(/var JRMAP_GZIP = "[^"]*";/, assign);
} else {
  if (!html.includes(MARK)) throw new Error('penanda blok Jawi→Rumi tidak dijumpai');
  html = html.replace(MARK, assign + '\n\n' + MARK);
}
fs.writeFileSync(HTML, html, 'utf8');

console.log('pasangan TSV:', report.barisBaru, 'cache:', report.entriCache);
console.log('jrmap Jawi unik:', pairs.length, 'compact:', Buffer.byteLength(compact), 'gzip:', gz.length, 'base64:', b64.length);
for (const w of ['ڤولاو', 'تولق', 'کلينيک', 'ساودارا', 'سمبيلن', 'عابد', 'عبيد']) {
  console.log(w, JSON.stringify(map.get(normJawi(w)) || null));
}
