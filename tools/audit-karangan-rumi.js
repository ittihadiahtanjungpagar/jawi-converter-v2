// Audit Jawi -> Rumi peringkat karangan.
// Input: contohkarangan.txt (Jawi). Rujukan: contohkarangan2.txt (Rumi).
// Muat enjin sebenar daripada jawi-converter.html dan peta tools/jrmap-node.json.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const argInput = process.argv[2];
const argExpected = process.argv[3];
const INPUT = argInput ? path.resolve(argInput) : path.join(ROOT, 'contohkarangan.txt');
const EXPECTED = argExpected ? path.resolve(argExpected) : path.join(ROOT, 'contohkarangan2.txt');
const suffix = argInput ? '-' + path.basename(INPUT, path.extname(INPUT)) : '';
const OUT_MD = path.join(__dirname, 'visual', 'karangan-rumi-audit' + suffix + '.md');
const OUT_TXT = path.join(__dirname, 'visual', 'karangan-rumi-output' + suffix + '.txt');

const html = fs.readFileSync(path.join(ROOT, 'jawi-converter.html'), 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const fullJs = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
const start = fullJs ? fullJs.indexOf('/* ── Jawi → Rumi') : -1;
const end = start >= 0 ? fullJs.indexOf('$("jawiRumiButang")', start) : -1;
if (start < 0 || end < start) throw new Error('blok Jawi->Rumi tidak dijumpai');

const src = fullJs.slice(start, end);
const engine = new Function('JRMAP', src +
  '\nreturn { normalizeJawiRumi, jawiRumiCari, tukarJawiRumi, jrTeka, jrCariAffix };')(new Map());

const rawMap = JSON.parse(fs.readFileSync(path.join(__dirname, 'jrmap-node.json'), 'utf8'));
const JRMAP = new Map(rawMap.pairs.map(([k, v]) => [engine.normalizeJawiRumi(k), v]));

const input = fs.readFileSync(INPUT, 'utf8');
const expected = fs.readFileSync(EXPECTED, 'utf8');

const result = engine.tukarJawiRumi(input, JRMAP);
fs.writeFileSync(OUT_TXT, result.teks, 'utf8');

// ---------- normalisasi untuk perbandingan ----------
const clean = s => String(s || '')
  .replace(/[\u200C\u200D]/g, '')
  .replace(/[’‘`]/g, "'")
  .replace(/[“”]/g, '"')
  .replace(/[–—]/g, '-')
  .replace(/\s+/g, ' ')
  .trim();
const key = w => w.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
const words = s => clean(s).split(' ').filter(Boolean);

const expWords = words(expected);
const expKeys = expWords.map(key);

// flatten output + metadata per word
const actWords = [], actMeta = [];
for (const p of result.perkataan) {
  const ws = words(p.rumi);
  for (const w of ws) { actWords.push(w); actMeta.push(p); }
}
const actKeys = actWords.map(key);
const n = expKeys.length, m = actKeys.length;

// LCS
const W = m + 1;
const lcs = new Uint16Array((n + 1) * W);
for (let i = n - 1; i >= 0; i--) {
  for (let j = m - 1; j >= 0; j--) {
    lcs[i * W + j] = expKeys[i] === actKeys[j]
      ? lcs[(i + 1) * W + j + 1] + 1
      : Math.max(lcs[(i + 1) * W + j], lcs[i * W + j + 1]);
  }
}

// align -> runs
const pairs = [];
let i = 0, j = 0;
while (i < n && j < m) {
  if (expKeys[i] === actKeys[j]) { pairs.push({ exp: i, act: j, same: true }); i++; j++; continue; }
  if (lcs[(i + 1) * W + j] >= lcs[i * W + j + 1]) pairs.push({ exp: i, act: -1 });
  else pairs.push({ exp: -1, act: j });
  if (pairs[pairs.length - 1].exp === i) i++; else j++;
}
while (i < n) pairs.push({ exp: i++, act: -1 });
while (j < m) pairs.push({ exp: -1, act: j++ });

const diffRuns = [];
let cur = null;
for (const p of pairs) {
  if (p.same) { cur = null; continue; }
  if (!cur) { cur = { exp: [], act: [] }; diffRuns.push(cur); }
  if (p.exp >= 0) cur.exp.push(p.exp);
  if (p.act >= 0) cur.act.push(p.act);
}

// ---------- klasifikasi ----------
function classify(run) {
  const acts = run.act.map(idx => actMeta[idx]);
  const actKeysHere = new Set(run.act.map(idx => actKeys[idx]));
  const expKeysHere = run.exp.map(idx => expKeys[idx]);
  const srcs = acts.map(a => a.sumber);
  if (expKeysHere.every(k => [...actKeysHere].includes(k))) return 'susunan';
  // jawapan rujukan ada dalam alternatif token yang dipilih?
  for (const a of acts) {
    if ((a.alternatif || []).some(x => expKeysHere.includes(key(x)))) return 'pemilihan homograf';
  }
  if (srcs.length && srcs.every(s => s === 'tekaan')) return 'OOV/tekaan';
  if (srcs.includes('imbuhan')) return 'imbuhan';
  if (srcs.includes('tekaan')) return 'OOV+lain';
  return 'peta/ejaan';
}

const classCount = {};
const classWords = {};
const classSamples = {};
for (const run of diffRuns) {
  const c = classify(run);
  classCount[c] = (classCount[c] || 0) + 1;
  classWords[c] = (classWords[c] || 0) + Math.max(run.exp.length, run.act.length);
  if (!classSamples[c]) classSamples[c] = [];
  if (classSamples[c].length < 40) classSamples[c].push({
    exp: run.exp.map(idx => expWords[idx]).join(' '),
    act: run.act.map(idx => actWords[idx]).join(' '),
    jawi: [...new Set(run.act.map(idx => actMeta[idx].jawi))].join(' ')
  });
}

// ---------- token stats ----------
const tokenStats = { ok: 0, homograf: 0, imbuhan: 0, tekaan: 0 };
const tekaanList = new Map();
let altHasExpected = 0, altTotal = 0;
for (const p of result.perkataan) {
  if (p.sumber === 'kamus' && p.status === 'ok') tokenStats.ok++;
  else if (p.sumber === 'kamus') tokenStats.homograf++;
  else if (p.sumber === 'imbuhan') tokenStats.imbuhan++;
  else {
    tokenStats.tekaan++;
    tekaanList.set(p.jawi, (tekaanList.get(p.jawi) || 0) + 1);
  }
  if (p.alternatif && p.alternatif.length) {
    altTotal++;
    const chosen = key(p.rumi);
    if (p.alternatif.some(x => key(x) === chosen)) altHasExpected++;
  }
}

// ---------- punca OOV ringkas: tanda baca hujung + varian ejaan ----------
const punctTrail = /[.,!?;:"')\]}]+$/;
let oovPunct = 0, oovPunctFixed = 0;
const punctFixed = [];
for (const p of result.perkataan) {
  if (p.sumber !== 'tekaan' || !punctTrail.test(p.jawi)) continue;
  oovPunct++;
  const core = engine.normalizeJawiRumi(p.jawi.replace(punctTrail, ''));
  if (JRMAP.has(core)) {
    oovPunctFixed++;
    if (punctFixed.length < 12) punctFixed.push([p.jawi, JRMAP.get(core).join('/')]);
  }
}

const varRules = [
  ['buang titik hujung', s => s.replace(punctTrail, '')],
  ['buang ا medial', s => s.replace(/([^ ])ا(?=[^ ])/g, '$1')],
  ['buang ا akhir', s => s.replace(/ا$/, '')],
  ['tambah ا akhir', s => s + 'ا'],
  ['buang ي selepas konsonan', s => s.replace(/([^ايوى])ي(?=[^ايوى])/g, '$1')],
  ['tambah ي selepas konsonan pertama', s => s.replace(/^([^ايوى])/, '$1ي')],
  ['تambah ي selepas konsonan', s => s.replace(/([^ايوى])(?=[^ايوى])/g, '$1ي')],
  ['ق→ک', s => s.replace(/ق/g, 'ک')],
  ['ک→ق', s => s.replace(/ک/g, 'ق')],
  ['ذ→ز', s => s.replace(/ذ/g, 'ز')],
  ['ز→ذ', s => s.replace(/ز/g, 'ذ')],
  ['ص→س', s => s.replace(/ص/g, 'س')],
  ['ث→س', s => s.replace(/ث/g, 'س')],
  ['ط→ت', s => s.replace(/ط/g, 'ت')],
  ['ض→د', s => s.replace(/ض/g, 'د')],
  ['ة→ه', s => s.replace(/ة/g, 'ه')],
  ['ه→ة', s => s.replace(/ه/g, 'ة')],
  ['buang ء', s => s.replace(/ء/g, '')],
  ['tambah ء', s => s.replace(/ا/g, 'اء')],
  ['٢→ganda', s => s.replace(/٢$/, '')],
  ['buang و', s => s.replace(/و/g, '')],
  ['tambah و', s => s.replace(/([^ ])(?=[^ ])/g, '$1و')]
];
const varHits = {};
const varSamples = [];
let variantFixed = 0;
for (const p of result.perkataan) {
  if (p.sumber !== 'tekaan') continue;
  const core = engine.normalizeJawiRumi(p.jawi.replace(punctTrail, ''));
  if (JRMAP.has(core)) continue; // sudah dikira sebagai punctFixed
  for (const [name, fn] of varRules) {
    const v = engine.normalizeJawiRumi(fn(core));
    if (v !== core && JRMAP.has(v)) {
      variantFixed++;
      varHits[name] = (varHits[name] || 0) + 1;
      if (varSamples.length < 20) varSamples.push([p.jawi, JRMAP.get(v).join('/'), name]);
      break;
    }
  }
}

// ---------- cadangan pembetulan untuk OOV: edit distance <= 2 ke kunci kamus ----------
function lev2(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      cur.push(v);
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
const dictKeys = [...JRMAP.keys()];
const oovSuggest = [];
for (const [k, count] of [...tekaanList.entries()].sort((a, b) => b[1] - a[1])) {
  const cands = [];
  for (const dk of dictKeys) {
    if (Math.abs(dk.length - k.length) > 2) continue;
    if (lev2(k, dk, 2) <= 2) cands.push(dk);
    if (cands.length >= 4) break;
  }
  oovSuggest.push({ k, count, cands: cands.map(c => ({ jawi: c, rumi: JRMAP.get(c) })) });
}

const pct = (a, b) => b ? (100 * a / b).toFixed(1) : '0.0';
const md = [];
md.push('# Audit Jawi → Rumi: contohkarangan');
md.push('');
md.push(`- Input: \`contohkarangan.txt\` (${input.length} aksara Jawi, ${input.trim().split(/\s+/).length} token)`);
md.push(`- Rujukan: \`contohkarangan2.txt\` (${expected.length} aksara Rumi, ${n} perkataan)`);
md.push(`- Output enjin: \`${path.relative(ROOT, OUT_TXT)}\``);
md.push('');
md.push('## Ringkasan');
md.push('');
md.push('| Metrik | Nilai |');
md.push('|---|---|');
md.push(`| Perkataan rujukan | ${n} |`);
md.push(`| Perkataan output | ${m} |`);
md.push(`| Perkataan sepadan (LCS) | ${lcs[0]} |`);
md.push(`| Ketepatan perkataan | **${pct(lcs[0], n)}%** |`);
md.push(`| Blok beza | ${diffRuns.length} |`);
md.push(`| Teks penuh sama | ${expKeys.join(' ') === actKeys.join(' ') ? 'ya' : 'tidak'} |`);
md.push('');
md.push('## Status token enjin');
md.push('');
md.push('| Sumber | Bilangan | Peratus token |');
md.push('|---|---|---|');
const totalTok = result.perkataan.length;
md.push(`| kamus, satu calon (ok) | ${tokenStats.ok} | ${pct(tokenStats.ok, totalTok)}% |`);
md.push(`| kamus, banyak calon (homograf) | ${tokenStats.homograf} | ${pct(tokenStats.homograf, totalTok)}% |`);
md.push(`| imbuhan | ${tokenStats.imbuhan} | ${pct(tokenStats.imbuhan, totalTok)}% |`);
md.push(`| tekaan (OOV) | ${tokenStats.tekaan} | ${pct(tokenStats.tekaan, totalTok)}% |`);
md.push('');
md.push('## Punca beza (dikelaskan)');
md.push('');
md.push('| Punca | Blok | Perkataan terlibat |');
md.push('|---|---|---|');
for (const [c, v] of Object.entries(classCount).sort((a, b) => b[1] - a[1])) {
  md.push(`| ${c} | ${v} | ${classWords[c]} |`);
}
md.push('');
md.push('## Unjuran pembetulan');
md.push('');
md.push('Anggaran: setiap blok yang dibetulkan memulihkan semua perkataan dalam blok itu.');
md.push('');
const cap = v => Math.min(n, v);
const p1 = cap(lcs[0] + oovPunctFixed);
const p2 = cap(p1 + (classWords['imbuhan'] || 0));
const p3 = cap(p2 + (classWords['pemilihan homograf'] || 0));
const p4 = cap(p3 + (classWords['OOV/tekaan'] || 0) + (classWords['OOV+lain'] || 0) + (classWords['peta/ejaan'] || 0));
md.push('| Langkah | Perkataan sepadan (anggaran) | Ketepatan |');
md.push('|---|---|---|');
md.push(`| Asas | ${lcs[0]} | ${pct(lcs[0], n)}% |`);
md.push(`| + buang tanda baca hujung (${oovPunctFixed} token; pasti) | ${p1} | ${pct(p1, n)}% |`);
md.push(`| + gabung imbuhan tanpa ruang + betulkan nilai awalan (${classWords['imbuhan'] || 0} perkataan) | ${p2} | ${pct(p2, n)}% |`);
md.push(`| + ranking homograf ikut konteks/kekerapan (${classWords['pemilihan homograf'] || 0} perkataan) | ${p3} | ${pct(p3, n)}% |`);
md.push(`| + varian ejaan + entri kamus baharu (${(classWords['OOV/tekaan'] || 0) + (classWords['OOV+lain'] || 0) + (classWords['peta/ejaan'] || 0)} perkataan) | ${p4} | ${pct(p4, n)}% |`);
md.push('');
md.push(`Peraturan varian ejaan menjumpai calon kamus untuk ${variantFixed} token, tetapi sebahagian calon itu salah ` +
  '(contoh `ماساله` → `masukilah`, `دواس` → `dos`). Varian mesti diberi skor, bukan dipilih secara membuta.');
md.push('');
md.push('## Tanda baca hujung');
md.push('');
md.push(`- Token OOV yang berakhir dengan tanda baca: ${oovPunct}`);
md.push(`- Pulih hanya dengan membuang tanda baca sebelum carian kamus: ${oovPunctFixed}`);
for (const [a, b] of punctFixed) md.push(`- \`${a}\` → \`${b}\``);
md.push('');
md.push('## Varian ejaan (OOV selepas tanda baca dibuang)');
md.push('');
md.push(`- Token pulih dengan satu peraturan varian: ${variantFixed}`);
for (const [name, count] of Object.entries(varHits).sort((a, b) => b[1] - a[1])) {
  md.push(`- ${name}: ${count}`);
}
for (const [a, b, rule] of varSamples) md.push(`- \`${a}\` → \`${b}\` (${rule})`);
md.push('');
for (const [c, list] of Object.entries(classSamples)) {
  md.push(`### ${c}`);
  md.push('');
  for (const s of list) md.push(`- Jawi \`${s.jawi}\` → rujukan \`${s.exp}\` / enjin \`${s.act}\``);
  md.push('');
}
md.push('## Token tekaan (OOV) + calon kamus terdekat');
md.push('');
for (const s of oovSuggest) {
  const cand = s.cands.length
    ? s.cands.map(c => `\`${c.jawi}\`=${c.rumi.join('/')}`).join(', ')
    : 'tiada calon ≤2 edit';
  md.push(`- ${s.count}× \`${s.k}\` → ${cand}`);
}
md.push('');
fs.mkdirSync(path.dirname(OUT_MD), { recursive: true });
fs.writeFileSync(OUT_MD, md.join('\n'), 'utf8');

console.log(`perkataan rujukan=${n} output=${m} LCS=${lcs[0]} (${pct(lcs[0], n)}%)`);
console.log(`token: ok=${tokenStats.ok} homograf=${tokenStats.homograf} imbuhan=${tokenStats.imbuhan} tekaan=${tokenStats.tekaan} jumlah=${totalTok}`);
console.log(`blok beza=${diffRuns.length}`);
console.log('punca:', JSON.stringify(classCount));
console.log(`laporan: ${path.relative(ROOT, OUT_MD)}`);
