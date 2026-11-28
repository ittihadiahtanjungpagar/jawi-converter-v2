const path = require('path');
const fs = require('fs');
const Module = require('module');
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

const rows = JSON.parse(fs.readFileSync(path.join(__dirname, 'dbp-results.json'), 'utf8'));
const norm = s => s ? s
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '') : s;

// padanan palsu: DBP mempunyai beberapa entri untuk kata yang sama
const FALSE = new Set(['cuba', 'pada', 'lima', 'kanak-kanak']);

let same = 0, diff = 0, skip = 0;
const diffs = [];
for (const r of rows) {
  if (!r.dbp) { skip++; continue; }
  const got = convertWord(r.word, OPTIONS).text;
  if (norm(got) === norm(r.dbp)) { same++; continue; }
  if (FALSE.has(r.word)) { skip++; continue; }
  diff++;
  diffs.push({ word: r.word, got, dbp: r.dbp });
}
console.log(`${same} sama · ${diff} beza · ${skip} diabaikan (tiada entri / entri berbilang)\n`);
for (const d of diffs) {
  const cp = s => [...s].map(c => c.codePointAt(0).toString(16)).join(' ');
  console.log(`${d.word.padEnd(16)} ${d.got.padEnd(16)} | ${d.dbp.padEnd(16)} [${cp(d.got)}] [${cp(d.dbp)}]`);
}
