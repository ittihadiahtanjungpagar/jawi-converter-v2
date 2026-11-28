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
js += '\nmodule.exports = { convert };\n})();';
const mod = new Module('engine');
mod._compile(js, 'engine.js');
const { convert } = mod.exports;
const OPTIONS = { affix: true, hamzah: true, qaf: true };
for (const t of process.argv.slice(2)) {
  console.log(t.padEnd(46), '→', convert(t, OPTIONS));
}
