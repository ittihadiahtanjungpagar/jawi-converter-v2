const path = require('path');
﻿const fs = require('fs');
const Module = require('module');
const DIR = __dirname;
const FILE = path.join(__dirname, '..', '..', 'jawi-converter.html');
const html = fs.readFileSync(FILE, 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let js = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
const cut = js.indexOf('   6. ANTARA MUKA');
const head = js.lastIndexOf('/* ====', cut);
js = js.slice(0, head).replace('"use strict";', '');
js += '\nmodule.exports = { convertWord };\n})();';
const mod = new Module('engine');
mod._compile(js, 'engine.js');
const { convertWord } = mod.exports;
const OPTIONS = { affix: true, hamzah: true, qaf: true };

const norm = s => (s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .trim();
const normNy = (w, s) => /ny/.test(w)
  ? norm(s).replace(/[\u06BD\u06A4\u067E]/g, 'X')
  : norm(s);

const muip = JSON.parse(fs.readFileSync(DIR + '/audit4-muip.json', 'utf8'));
const dbp = [
  ...JSON.parse(fs.readFileSync(DIR + '/audit4-dbp-a-0-66.json', 'utf8')),
  ...JSON.parse(fs.readFileSync(DIR + '/audit4-dbp-b-66-132.json', 'utf8'))
];

let mSame = 0, mDiff = 0, mNo = 0;
const mDiffs = [];
for (const m of muip) {
  const got = convertWord(m.word, OPTIONS).text;
  const mv = (m.variants || []).filter(v => !/^\*/.test(v) && /[\u0600-\u06FF]/.test(v));
  if (!mv.length) { mNo++; continue; }
  if (mv.some(v => normNy(m.word, v) === normNy(m.word, got))) mSame++;
  else { mDiff++; mDiffs.push([m.word, got, mv.join(' / ')]); }
}
let dSame = 0, dMulti = 0, dDiff = 0, dNo = 0;
const dDiffs = [];
for (const d of dbp) {
  const got = convertWord(d.word, OPTIONS).text;
  const dv = d.variants || [];
  if (!dv.length) { dNo++; continue; }
  if (dv.length > 1) {
    if (dv.some(v => norm(v) === norm(got))) dMulti++;
    else { dDiff++; dDiffs.push([d.word, got, dv.join(' / ')]); }
    continue;
  }
  if (norm(dv[0]) === norm(got)) dSame++;
  else { dDiff++; dDiffs.push([d.word, got, dv.join(' / ')]); }
}

console.log('MUIP: sama', mSame, '| beza', mDiff, '| tiada', mNo);
for (const [w, g, v] of mDiffs) console.log('  ', w.padEnd(20), 'enjin:', g.padEnd(18), 'MUIP:', v);
console.log('DBP : sama', dSame, '| berbilang-sama', dMulti, '| beza', dDiff, '| tiada', dNo);
for (const [w, g, v] of dDiffs) console.log('  ', w.padEnd(20), 'enjin:', g.padEnd(18), 'DBP:', v);


