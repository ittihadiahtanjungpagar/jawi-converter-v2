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

const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ');
const cleanHead = s => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim().replace(/\s+\d+$/, '');
const norm = s => (s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .trim();

const raw = fs.readFileSync(process.env.AUDIT_FILE || (DIR + '/audit-words.txt'), 'utf8').toLowerCase();
const words = [...new Set(raw.split(/[^a-z']+/).filter(w => /^[a-z]{3,}$/.test(w)))];
const startArg = parseInt(process.env.AUDIT_START || '0', 10);
const endArg = parseInt(process.env.AUDIT_END || String(words.length), 10);
const slice = words.slice(startArg, endArg);
console.log('kata:', slice.length, '(dari', startArg, 'hingga', Math.min(endArg, words.length) + ')');

const base = 'https://kamus.dbp.gov.my';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };

const out = [];
(async () => {
  const r1 = await fetch(base + '/', { headers: H });
  const home = await r1.text();
  const token = (home.match(/name="_token" value="([^"]+)"/) || [])[1];
  const cookie = r1.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');
  if (!token) throw new Error('token DBP tidak dijumpai');

  for (let i = 0; i < slice.length; i++) {
    const w = slice[i];
    let page = null;
    for (let k = 0; k < 3 && page === null; k++) {
      try {
        const body = new URLSearchParams({ _token: token, query: w });
        const res = await fetch(base + '/carian', {
          method: 'POST',
          headers: { ...H, 'content-type': 'application/x-www-form-urlencoded', cookie },
          body
        });
        page = await res.text();
      } catch (e) { await new Promise(r => setTimeout(r, 500)); }
    }
    const cards = [];
    if (page) {
      const parts = page.split(/<h3[^>]*>/).slice(1);
      for (const part of parts) {
        const end = part.indexOf('</h3>');
        if (end < 0) continue;
        const rumi = cleanHead(part.slice(0, end));
        const after = part.slice(end + 5);
        const jm = after.match(/<p[^>]*>([^<]*[\u0600-\u06FF][^<]*)<\/p>/);
        if (jm) cards.push({ rumi, jawi: decode(jm[1]).trim() });
      }
    }
    const exact = cards.filter(c => c.rumi.toLowerCase() === w.toLowerCase());
    const variants = [...new Set(exact.map(c => c.jawi))];
    const got = convertWord(w, OPTIONS).text;
    let status;
    if (!variants.length) status = 'NOENTRY';
    else if (variants.length > 1) status = variants.some(v => norm(v) === norm(got)) ? 'MULTI_SAME' : 'MULTI';
    else status = norm(variants[0]) === norm(got) ? 'SAME' : 'DIFF';
    out.push({ word: w, engine: got, variants, status });
    if ((i + 1) % 50 === 0) console.log('  ...', startArg + i + 1, '/', words.length);
    await new Promise(r => setTimeout(r, 110));
  }

  const tag = startArg + '-' + endArg;
  const prefix = process.env.AUDIT_TAG || 'audit-dbp';
  fs.writeFileSync(DIR + '/' + prefix + '-' + tag + '.json', JSON.stringify(out, null, 1));
  const counts = {};
  for (const o of out) counts[o.status] = (counts[o.status] || 0) + 1;
  console.log('\nRingkasan DBP [' + tag + ']:', JSON.stringify(counts));
  const diffs = out.filter(o => o.status === 'DIFF');
  console.log('\nBEZA (' + diffs.length + '):');
  for (const d of diffs) console.log(d.word.padEnd(20), 'enjin:', d.engine.padEnd(18), 'DBP:', d.variants.join(' / '));
  const multi = out.filter(o => o.status === 'MULTI');
  console.log('\nBERBILANG (' + multi.length + '):');
  for (const d of multi) console.log(d.word.padEnd(20), 'enjin:', d.engine.padEnd(18), 'DBP:', d.variants.join(' / '));
})().catch(e => { console.error(e); process.exit(1); });
