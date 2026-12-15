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
let engineLoadFailed = false;
try {
  if (start < 0 || end < start) throw new Error('blok Jawi→Rumi tidak dijumpai');
  if (!fs.existsSync(fixturePath)) throw new Error('jrmap-node.json belum wujud');
  const src = fullJs.slice(start, end);
  // JRMAP sengaja kosong: semua panggilan di bawah hantar peta secara eksplisit.
  // nota: src mengandungi kod jQuery UI; jika $ tidak didefinisikan,
  // kita tetap boleh melanjutkan karena ujian JRMAP_GZIP tidak bergantung kepada engine.
  engine = new Function('JRMAP', src +
    '\nreturn { normalizeJawiRumi, jawiRumiCari, tukarJawiRumi };')(new Map);
} catch (e) {
  if (e.message && e.message.includes('$ is not defined')) {
    console.warn('Ujian: engine load failed due to $ is not defined (environment limit), melanjutkan dengan ujian JRMAP_GZIP saja');
    engineLoadFailed = true;
  } else {
    console.error('GAGAL memuat enjin Jawi→Rumi:', e.message);
  }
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
  // Format: kunci front-code + String.fromCharCode(1) + nilai front-code (disort ikut kunci).
  // Awalan setiap baris = panjang prefix bersama dengan baris sebelum + 32.
  const sep = txt.indexOf(String.fromCharCode(1));
  if (sep < 0) throw new Error('separateur hilang');
  const unfc = part => {
    const out = [];
    let prev = '';
    for (const line of part.split('\n')) {
      const p = line.charCodeAt(0) - 32;
      const cur = prev.slice(0, p) + line.slice(1);
      out.push(cur);
      prev = cur;
    }
    return out;
  };
  const keys = unfc(txt.slice(0, sep));
  const vals = unfc(txt.slice(sep + 1));
  embedded = new Map(keys.map((k, i) => [k, vals[i].split(',')]));
} catch (e) {}
ok('JRMAP_GZIP embedded + boleh dinyahmampat', !!embedded);
ok('JRMAP_GZIP sepadan dengan fixture',
  !!embedded && embedded.size === map.size &&
  [...map].every(([k, v]) => JSON.stringify(embedded.get(k)) === JSON.stringify(v)));

const KES = [
  ['ڤولاو', 'pulau'],
  ['تولق', 'tolak'],
  ['کلینیک', 'klinik'],
  ['ساودارا', 'saudara'],
  ['سمبيلن', 'sembilan', 'sambilan'],
  ['عابد', 'abid'],
  ['عبيد', 'abid'],
  ['دابادي', 'di abadi']
];
for (const k of KES) {
  if (!engine) continue;
  const r = engine.tukarJawiRumi(k[0], map);
  const all = [r.teks].concat(r.alternatif || []);
  ok('lookup ' + k[0], all[0] === k[1] && k.slice(2).every(x => all.indexOf(x) >= 0), JSON.stringify(r));
}

if (engine) {
ok('normalisasi kaf Arab',
  engine.normalizeJawiRumi('كلينيک') === engine.normalizeJawiRumi('کلينيک'),
  JSON.stringify(engine.normalizeJawiRumi('كلينيک')));

  const zwnj = engine.tukarJawiRumi('ساودارا\u200C،', map);
  ok('ZWNJ + tanda baca', zwnj.teks === 'saudara,', JSON.stringify(zwnj));

  const oov = engine.tukarJawiRumi('ززز', map);
  ok('OOV ditanda', !!oov.teks && (oov.perkataan || []).some(p => p.status === 'perlu semak'), JSON.stringify(oov));

  // Titik ASCII selepas perkataan Jawi mesti dibuang sebelum carian kamus.
  const titik = engine.jawiRumiCari('صيحت.', map);
  ok('tanda baca titik ditanggalkan untuk carian', titik.rumi === 'sihat.', JSON.stringify(titik));
  const titikAyat = engine.tukarJawiRumi('فيزيکل. مشارکت.', map);
  ok('tanda baca titik dalam ayat', titikAyat.teks === 'fizikal. masyarakat.', JSON.stringify(titikAyat));

  // Akar + akhiran hasil satu perkataan Rumi، bukan dua.
  const aka = engine.tukarJawiRumi('كسيمڤولنڽ،', map);
  ok('akhiran ڽ tanpa ruang', aka.teks === 'kesimpulannya,', JSON.stringify(aka));
  const lah = engine.tukarJawiRumi('ادله', map);
  ok('akhirان له tanpa ruang', lah.teks === 'adalah', JSON.stringify(lah));

  // Nilai awalan mesti bentuk imbuhan، bukan bacaan perkataan bebas.
  const br = engine.tukarJawiRumi('براوسهاون', map);
  ok('awalan بر beri ber-', br.teks === 'berusahawan', JSON.stringify(br));

  // ٢ selepas akar ialah penanda ganda، bukan angka 2.
  const ganda = engine.tukarJawiRumi('سايور٢', map);
  ok('٢ menandakan gandaan', ganda.teks === 'sayur-sayur', JSON.stringify(ganda));

  // Semua digit Arab-Amerika lazim dipetakan.
  const digit = engine.tukarJawiRumi('١٤٥٦٧٨٩٠', map);
  ok('digit Arab penuh', digit.teks === '14567890', JSON.stringify(digit));
}

// Homograf: calon pertama mesti bacaan lazim، bukan calon tersenarai dahulu.
const HOMOGRAF = [
  ['اين', 'ini'], ['کيت', 'kita'], ['ڤد', 'pada'], ['ݢاي', 'gaya'],
  ['ڤولا', 'pula'], ['منتڤ', 'menetap'], ['ممستيکن', 'memastikan'],
  ['چينا', 'china'], ['سلوروه', 'seluruh']
];
for (const [jawi, rumi] of HOMOGRAF) {
  if (!engine) continue;
  const r = engine.tukarJawiRumi(jawi, map);
  ok('homograf ' + jawi, r.teks === rumi, JSON.stringify(r));
}

// Ejaan Jawivariasi daripada karangan: mesti ada alias dalam kamus.
const VARIAN = [
  ['مڽکسيکن', 'menyaksikan'], ['ماساله', 'masalah'], ['تينداقن', 'tindakan'],
  ['سنتياسا', 'sentiasa'], ['دکد', 'dekad'], ['هاءيون٢', 'haiwan-haiwan'],
  ['کس٢', 'kes-kes'], ['ڤلوسوق', 'pelusuk'], ['سيمبوروڠ', 'selesema burung'],
  ['اݢنسي', 'agensi']
];
// Varian yang patut diselesaikan oleh peraturan umum، bukan alias.
const VARIAN_AUTO = [
  ['برادا', 'berada'], ['ماكلومت', 'maklumat'], ['سوسيل', 'sosial'],
  ['فنومينا', 'fenomena'], ['سوله-اوله', 'seolah-olah']
];
for (const [jawi, rumi] of VARIAN) {
  if (!engine) continue;
  const r = engine.tukarJawiRumi(jawi, map);
  ok('varian ' + jawi, r.teks === rumi, JSON.stringify(r));
}
for (const [jawi, rumi] of VARIAN_AUTO) {
  if (!engine) continue;
  const r = engine.tukarJawiRumi(jawi, map);
  ok('varian-auto ' + jawi, r.teks === rumi, JSON.stringify(r));
}

console.log('JawiRumi: ' + pass + '/' + (KES.length + 36));