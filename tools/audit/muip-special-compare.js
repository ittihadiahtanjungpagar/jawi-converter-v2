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

const norm = s => (s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .trim();

const rows = JSON.parse(fs.readFileSync(path.join(__dirname, 'muip-special.json'), 'utf8'));

let same = 0;
const diffs = [];
for (const r of rows) {
  const got = convertWord(r.word, OPTIONS).text;
  const first = (r.jawi || '').split('/')[0].trim();
  const unknown = /^\*/.test(first);
  if (!unknown && norm(got) === norm(first)) { same++; continue; }
  diffs.push({ word: r.word, engine: got, muip: r.jawi, unknown });
}
console.log(`${same} sama · ${diffs.length} berbeza / tidak pasti\n`);
for (const d of diffs) {
  console.log(`${d.word.padEnd(18)} enjin: ${d.engine.padEnd(18)} MUIP: ${d.muip}${d.unknown ? '  [tiada entri]' : ''}`);
}
