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
js += '\nmodule.exports = { convertWord, convert };\n})();';
const mod = new Module('engine');
mod._compile(js, 'engine.js');
const { convertWord } = mod.exports;
const OPTIONS = { affix: true, hamzah: true, qaf: true };
for (const w of process.argv.slice(2)) {
  const r = convertWord(w, OPTIONS);
  console.log(w.padEnd(20), r.text || '(kosong)');
  console.log('   syls :', JSON.stringify(r.dbg.syls));
  console.log('   nota :', JSON.stringify(r.dbg.notes));
}
