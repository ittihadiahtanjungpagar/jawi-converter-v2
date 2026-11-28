const fs = require('fs');
const path = require('path');
const Module = require('module');

const BASE = 'https://prpm.dbp.gov.my/cari1?keyword=';
const DIR = __dirname;
const FILE = path.join(DIR, '..', '..', 'jawi-converter.html');
const OUT = path.join(DIR, 'prpm-results.json');
const DELAY = 120;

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
const REF = { affix: true, hamzah: true, qaf: true, digits: false };

const decode = s => String(s)
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ');

const norm = s => decode(s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .replace(/[\u0000-\u001f\u007f-\u009f]/g, '')
  .replace(/\s+/g, ' ')
  .trim();

function jawiFromPage(page) {
  const matches = [...page.matchAll(/<font class=['"]cadr['"]>([^<]+)<\/font>/g)]
    .map(m => norm(m[1]))
    .filter(Boolean);
  return [...new Set(matches)];
}

async function lookup(word) {
  let page = null;
  for (let k = 0; k < 3 && page === null; k++) {
    try {
      const res = await fetch(BASE + encodeURIComponent(word), {
        headers: {
          'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/142.0.0.0 Safari/537.36'
        }
      });
      if (res.ok) page = await res.text();
    } catch (e) {
      await new Promise(r => setTimeout(r, 400));
    }
  }
  return page ? jawiFromPage(page) : [];
}

const args = process.argv.slice(2);
const envFile = process.env.AUDIT_FILE;
let words;
if (args.length) {
  words = args;
} else if (envFile) {
  words = fs.readFileSync(envFile, 'utf8').toLowerCase().match(/[a-z']+/g) || [];
} else {
  const dbp = JSON.parse(fs.readFileSync(path.join(DIR, 'dbp-results.json'), 'utf8'));
  words = dbp.map(r => r.word);
}
words = [...new Set(words.map(w => w.toLowerCase()))];

(async () => {
  const out = new Array(words.length);
  const CONCURRENCY = 4;
  for (let start = 0; start < words.length; start += CONCURRENCY) {
    const batch = words.slice(start, start + CONCURRENCY);
    await Promise.all(batch.map(async (word, j) => {
      const variants = await lookup(word);
      const engine = norm(convertWord(word, REF).text);
      let status;
      if (!variants.length) status = 'NOENTRY';
      else if (variants.some(v => v === engine)) status = 'SAME';
      else status = 'DIFF';
      out[start + j] = { word, engine, prpm: variants, status };
    }));
    if ((start + batch.length) % 20 === 0 || start + batch.length === words.length) {
      console.log('  ...', start + batch.length, '/', words.length);
    }
    await new Promise(r => setTimeout(r, DELAY));
  }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2));
  const count = {};
  for (const o of out) count[o.status] = (count[o.status] || 0) + 1;
  console.log('\nPRPM ringkasan:', JSON.stringify(count));
  const diffs = out.filter(o => o.status === 'DIFF');
  console.log('\nBEZA (' + diffs.length + '):');
  for (const d of diffs.slice(0, 40)) {
    console.log(d.word.padEnd(20), 'enjin:', d.engine.padEnd(18), 'PRPM:', d.prpm.join(' / '));
  }
  console.log('\nFail:', OUT);
})().catch(e => { console.error(e); process.exit(1); });
