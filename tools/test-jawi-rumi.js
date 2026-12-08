// Ujian penerimaan Jawi → Rumi. Jangkaan daripada spec, bukan output enjin.
const fs = require('fs');
const path = require('path');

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
  const fixture = JSON.parse(fs.readFileSync(fixturePath, 'utf8'));
  const map = new Map(fixture.pairs);
  const src = fullJs.slice(start, end);
  engine = new Function('JRMAP', src +
    '\nreturn { normalizeJawiRumi, jawiRumiCari, tukarJawiRumi };')(map);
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

const KES = [
  ['ڤولاو', 'pulau'],
  ['تولق', 'tolak'],
  ['کلينيک', 'klinik'],
  ['ساودارا', 'saudara'],
  ['سمبيلن', 'sambilan', 'sembilan'],
  ['عابد', 'abid'],
  ['عبيد', 'abid'],
  ['دابادي', 'di', 'abadi']
];
for (const k of KES) {
  const r = engine.tukarJawiRumi(k[0], new Map());
  const all = [r.teks].concat(r.alternatif || []);
  ok('lookup ' + k[0], all[0] === k[1] && k.slice(2).every(x => all.indexOf(x) >= 0), JSON.stringify(r));
}

ok('normalisasi kaf Arab',
  engine.normalizeJawiRumi('كلينيک') === engine.normalizeJawiRumi('کلينيک'),
  JSON.stringify(engine.normalizeJawiRumi('كلينيک')));

const zwnj = engine.tukarJawiRumi('ساودارا\u200C،', new Map());
ok('ZWNJ + tanda baca', zwnj.teks === 'saudara,', JSON.stringify(zwnj));

const oov = engine.tukarJawiRumi('ززز', new Map());
ok('OOV ditanda', !!oov.teks && (oov.perkataan || []).some(p => p.status === 'perlu semak'), JSON.stringify(oov));

console.log('JawiRumi: ' + pass + '/' + (KES.length + 3));
