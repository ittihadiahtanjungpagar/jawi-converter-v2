const path = require('path');
const fs = require('fs');
const DIR = __dirname;
const MUIP_FILE = process.env.MUIP_FILE || 'audit2-muip.json';
const DBP_PREFIX = process.env.DBP_PREFIX || 'audit2-dbp-';

const norm = s => (s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .trim();
const normNy = (w, s) => /ny/.test(w)
  ? norm(s).replace(/[\u06BD\u06A4\u067E]/g, 'X')
  : norm(s);

const muip = JSON.parse(fs.readFileSync(DIR + '/' + MUIP_FILE, 'utf8'));
const dbp = [];
for (const f of fs.readdirSync(DIR)) {
  if (f.startsWith(DBP_PREFIX) && f.endsWith('.json'))
    dbp.push(...JSON.parse(fs.readFileSync(DIR + '/' + f, 'utf8')));
}
const dbpMap = new Map();
for (const d of dbp) dbpMap.set(d.word, d);

const rows = [];
for (const m of muip) {
  const d = dbpMap.get(m.word) || { variants: [], status: 'NOENTRY' };
  const mv = (m.variants || []).filter(v => !/^\*/.test(v) && /[\u0600-\u06FF]/.test(v));
  const dv = d.variants || [];
  const e = m.engine;
  const mHas = mv.length > 0, dHas = dv.length > 0;
  const mSame = mHas && mv.some(v => normNy(m.word, v) === normNy(m.word, e));
  const dSame = dHas && dv.some(v => norm(v) === norm(e));
  let cat;
  if (!dHas && !mHas) cat = 'TIADA';
  else if (dSame && (mSame || !mHas)) cat = 'OK';
  else if (dSame && mHas) cat = 'MUIP_BEZAKAH';
  else if (!dHas && mSame) cat = 'OK';
  else if (!dHas && mHas) cat = 'MUIP_SAHAJA';
  else if (dHas && !mHas) cat = dv.length === 1 ? 'DBP_SAHAJA' : 'DBP_SAHAJA_MULTI';
  else {
    const agree = dv.some(v => mv.some(x => normNy(m.word, v) === normNy(m.word, x)));
    cat = agree ? 'KEDUA_SETUJU' : 'SUMBER_BERCANGGAH';
  }
  rows.push({ word: m.word, engine: e, dbp: dv, muip: mv, cat });
}

const order = ['KEDUA_SETUJU', 'DBP_SAHAJA', 'DBP_SAHAJA_MULTI', 'MUIP_SAHAJA',
  'SUMBER_BERCANGGAH', 'MUIP_BEZAKAH', 'OK', 'TIADA'];
const counts = {};
for (const r of rows) counts[r.cat] = (counts[r.cat] || 0) + 1;
console.log('Kategori:');
for (const k of order) if (counts[k]) console.log('  ' + k.padEnd(18), counts[k]);

for (const cat of order) {
  const set = rows.filter(r => r.cat === cat);
  if (!set.length || cat === 'OK' || cat === 'TIADA') continue;
  console.log('\n=== ' + cat + ' (' + set.length + ') ===');
  for (const r of set) {
    console.log(r.word.padEnd(22), 'enjin:', r.engine.padEnd(20),
      'DBP:', (r.dbp.join(' / ') || '-').padEnd(26), 'MUIP:', r.muip.join(' / ') || '-');
  }
}

const esc = s => '"' + String(s).replace(/"/g, '""') + '"';
const csv = ['kata,enjin,dbp,muip,kategori'];
for (const r of rows.sort((a, b) => a.word.localeCompare(b.word)))
  csv.push([r.word, r.engine, r.dbp.join(' / '), r.muip.join(' / '), r.cat].map(esc).join(','));
fs.writeFileSync(DIR + '/audit2-gabung.csv', csv.join('\n'));
console.log('\nCSV: audit2-gabung.csv (' + rows.length + ' baris)');
