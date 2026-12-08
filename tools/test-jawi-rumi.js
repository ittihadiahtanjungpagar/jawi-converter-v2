// Ujian penerimaan Jawi → Rumi. Jangkaan daripada spec, bukan output enjin.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'jawi-converter.html'), 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const fullJs = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
const start = fullJs ? fullJs.indexOf('/* ── Jawi → Rumi') : -1;
const end = start >= 0 ? fullJs.indexOf('$("jawiRumiButang")', start) : -1;
const fixturePath = path.join(__dirname, 'jrmap-node.json');

let engine = null;
try {
  if (start < 0 || end < start) throw new Error('blok Jawi→Rumi tidak dijumpai');
  if (!fs.existsSync(fixturePath)) throw new Error('jrmap-node.json belum wujud');
  const src = fullJs.slice(start, end);
  // JRMAP sengaja kosong: semua panggilan di bawah hantar peta secara eksplisit.
  engine = new Function('JRMAP', src +
    '\nreturn { normalizeJawiRumi, jawiRumiCari, tukarJawiRumi };')(new Map());
} catch (e) {
  console.error('GAGAL memuat enjin Jawi→Rumi:', e.message);
  process.exit(1);
}

let pass = 0;
function ok(label, cond, detail) {
  console.log((cond ? 'PASS' : 'FAIL') + '  ' + label + (cond ? '' : '  ' + detail));
  if (cond) pass++;
  else process.exitCode = 1;
}

const fixture = JSON.parse(fs.readFileSync(fixturePath, 'utf8'));
const map = new Map(fixture.pairs);

const gzMatch = html.match(/var JRMAP_GZIP = "([^"]*)";/);
let embedded = null;
try {
  if (!gzMatch) throw new Error('JRMAP_GZIP tiada');
  const txt = zlib.gunzipSync(Buffer.from(gzMatch[1], 'base64')).toString('utf8');
  embedded = new Map(txt.split('\n').filter(Boolean).map(line => {
    const i = line.indexOf('|');
    return [line.slice(0, i), line.slice(i + 1).split(',')];
  }));
} catch (e) {}
ok('JRMAP_GZIP embedded + boleh dinyahmampat', !!embedded);
ok('JRMAP_GZIP sepadan dengan fixture',
  !!embedded && embedded.size === map.size &&
  [...map].every(([k, v]) => JSON.stringify(embedded.get(k)) === JSON.stringify(v)));

const KES = [
  ['ڤولاو', 'pulau'],
  ['تولق', 'tolak'],
  ['کلينيک', 'klinik'],
  ['ساودارا', 'saudara'],
  ['سمبيلن', 'sembilan', 'sambilan'],
  ['عابد', 'abid'],
  ['عبيد', 'abid'],
  ['دابادي', 'di abadi']
];
for (const k of KES) {
  const r = engine.tukarJawiRumi(k[0], map);
  const all = [r.teks].concat(r.alternatif || []);
  ok('lookup ' + k[0], all[0] === k[1] && k.slice(2).every(x => all.indexOf(x) >= 0), JSON.stringify(r));
}

ok('normalisasi kaf Arab',
  engine.normalizeJawiRumi('كلينيک') === engine.normalizeJawiRumi('کلينيک'),
  JSON.stringify(engine.normalizeJawiRumi('كلينيک')));

const zwnj = engine.tukarJawiRumi('ساودارا\u200C،', map);
ok('ZWNJ + tanda baca', zwnj.teks === 'saudara,', JSON.stringify(zwnj));

const oov = engine.tukarJawiRumi('ززز', map);
ok('OOV ditanda', !!oov.teks && (oov.perkataan || []).some(p => p.status === 'perlu semak'), JSON.stringify(oov));

console.log('JawiRumi: ' + pass + '/' + (KES.length + 5));
