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
const { convert } = mod.exports;
const OPTIONS = { affix: true, hamzah: true, qaf: true };

const norm = s => (s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .trim();

const words = process.argv.slice(2);
const BASE = 'https://ebayt.muip.gov.my/jawi/libjawi.php';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };

(async () => {
  let same = 0, diff = 0, unknown = 0;
  for (const w of words) {
    let j = null;
    for (let k = 0; k < 3 && j === null; k++) {
      try {
        const res = await fetch(BASE + '?rumi=' + encodeURIComponent(w), { headers: H });
        j = await res.json();
      } catch (e) { await new Promise(r => setTimeout(r, 500)); }
    }
    const muip = (j && j.jawi) || '';
    const got = convert(w, OPTIONS);
    const first = muip.split('/')[0].trim();
    const unk = !first || /^\*/.test(first);
    if (unk) { unknown++; console.log(`TIADA ${w.padEnd(24)} enjin: ${got}`); }
    else if (norm(got) === norm(first)) { same++; console.log(`OK    ${w.padEnd(24)} ${got}`); }
    else { diff++; console.log(`BEZA  ${w.padEnd(24)} enjin: ${got.padEnd(22)} MUIP: ${muip}`); }
    await new Promise(r => setTimeout(r, 105));
  }
  console.log(`\n${words.length} frasa · ${same} sama · ${diff} beza · ${unknown} tiada entri`);
})();
