const path = require('path');
const fs = require('fs');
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

// MUIP has a systematic ny → p (ڽ → ڤ) bug in some words.
// Treat ڽ and ڤ as equivalent only when the Rumi source contains "ny".
function normFor(word, s) {
  const n = norm(s);
  return /ny/.test(word) ? n.replace(/[\u06BD\u06A4\u067E]/g, 'X') : n;
}

const raw = fs.readFileSync(process.env.AUDIT_FILE || (DIR + '/audit-words.txt'), 'utf8').toLowerCase();
const words = [...new Set(raw.split(/[^a-z']+/).filter(w => /^[a-z]{3,}$/.test(w)))];
console.log('kata unik:', words.length);

const BASE = 'https://ebayt.muip.gov.my/jawi/libjawi.php';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };

const out = [];
(async () => {
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    let j = null;
    for (let k = 0; k < 3 && j === null; k++) {
      try {
        const res = await fetch(BASE + '?rumi=' + encodeURIComponent(w), { headers: H });
        j = await res.json();
      } catch (e) { await new Promise(r => setTimeout(r, 400)); }
    }
    const muip = (j && j.jawi) || '';
    const got = convertWord(w, OPTIONS).text;
    const variants = muip.split('/').map(s => s.trim()).filter(Boolean);
    const usable = variants.filter(v => !/^\*/.test(v) && /[\u0600-\u06FF]/.test(v));
    let status;
    if (!usable.length) status = 'NOENTRY';
    else if (usable.some(v => normFor(w, v) === normFor(w, got))) status = 'SAME';
    else status = 'DIFF';
    out.push({ word: w, engine: got, muip, variants, status });
    if ((i + 1) % 50 === 0) console.log('  ...', i + 1, '/', words.length);
    await new Promise(r => setTimeout(r, 80));
  }
  fs.writeFileSync(DIR + '/' + (process.env.AUDIT_TAG || 'audit-muip') + '.json', JSON.stringify(out, null, 1));
  const counts = {};
  for (const o of out) counts[o.status] = (counts[o.status] || 0) + 1;
  console.log('\nRingkasan MUIP:', JSON.stringify(counts));
  const diffs = out.filter(o => o.status === 'DIFF');
  console.log('\nBEZA (' + diffs.length + '):');
  for (const d of diffs) console.log(d.word.padEnd(20), 'enjin:', d.engine.padEnd(18), 'MUIP:', d.muip);
})().catch(e => { console.error(e); process.exit(1); });
