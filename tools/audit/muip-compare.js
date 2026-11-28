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
  .replace(/^\*+|\*+$/g, '')
  .trim();

const rows = JSON.parse(fs.readFileSync(path.join(__dirname, 'dbp-results.json'), 'utf8'));
const BASE = 'https://ebayt.muip.gov.my/jawi/libjawi.php';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };

(async () => {
  const out = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    let muip = null;
    for (let attempt = 0; attempt < 3 && muip === null; attempt++) {
      try {
        const res = await fetch(BASE + '?rumi=' + encodeURIComponent(r.word), { headers: H });
        const j = await res.json();
        muip = j.jawi || '';
      } catch (e) {
        await new Promise(s => setTimeout(s, 600));
      }
    }
    const got = convertWord(r.word, OPTIONS).text;
    out.push({ word: r.word, engine: got, dbp: r.dbp, muip });
    if ((i + 1) % 25 === 0) {
      process.stderr.write(`  ${i + 1}/${rows.length}\n`);
      fs.writeFileSync(path.join(__dirname, 'muip-results.json'), JSON.stringify(out, null, 2), 'utf8');
    }
    await new Promise(s => setTimeout(s, 110));
  }
  fs.writeFileSync(path.join(__dirname, 'muip-results.json'), JSON.stringify(out, null, 2), 'utf8');

  const diffs = out.filter(r => norm(r.muip) && norm(r.engine) !== norm(r.muip));
  console.log(`\n${out.length} kata · ${out.filter(r => norm(r.muip)).length} ada output MUIP · ${diffs.length} beza enjin vs MUIP\n`);
  for (const r of diffs) {
    console.log(`${r.word.padEnd(16)} enjin: ${r.engine.padEnd(16)} MUIP: ${r.muip.padEnd(16)} DBP: ${r.dbp || '-'}`);
  }
})();
