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

const words = [
  'ibadah','ibarat','amal','amalan','ahli','akal','akhir','akidah','adat',
  'fikir','fikiran','fitnah','fasih','fardu','fajar','hadiah','hadir','hak',
  'hakikat','hal','hasrat','hayat','hidayah','hijab','hikayat','huruf','hukuman',
  'insaf','istiadat','jemaah','jasad','jihad','jubah','jumlah','junub','juzuk',
  'kafan','kaedah','kalimah','kamus','keramat','khalifah','khasiat','khianat',
  'khidmat','khilaf','khutbah','khusus','kiblat','kikir','kufur','lafaz','lahir',
  'lazim','majlis','makam','makbul','makmur','maksiat','maksud','manfaat','masyhur',
  'mayat','mesyuarat','miskin','muafakat','mufti','mukjizat','mukmin','munafik',
  'mungkar','murtad','musafir','musibat','mutlak','nafkah','najis','nasib','nasyid',
  'nikmat','niat','nifas','nur','nujum','pahala','rasuah','ratib','rezeki','reda',
  'riba','rohani','rukun','sahur','salih','silsilah','syair','tahajud','tahniah',
  'takbir','takdir','tamadun','tayamum','tazkirah','umur','unsur','ustaz','usul',
  'wadah','wahyu','wajah','wakaf','wakil','waktu','wali','wasiat','wujud','yakin',
  'yatim','zahir','zaitun','zikir','zinah','zohor','zuhud'
];

const BASE = 'https://ebayt.muip.gov.my/jawi/libjawi.php';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };
const norm = s => (s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .trim();

(async () => {
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    let j = null;
    for (let k = 0; k < 3 && j === null; k++) {
      try {
        const res = await fetch(BASE + '?rumi=' + encodeURIComponent(w), { headers: H });
        j = await res.json();
      } catch (e) { await new Promise(r => setTimeout(r, 500)); }
    }
    const muip = (j && j.jawi) || '';
    const got = convertWord(w, OPTIONS).text;
    out.push({ word: w, engine: got, muip });
    if ((i + 1) % 25 === 0) process.stderr.write(`  ${i + 1}/${words.length}\n`);
    await new Promise(r => setTimeout(r, 105));
  }
  fs.writeFileSync(path.join(__dirname, 'muip-batch2.json'), JSON.stringify(out, null, 2), 'utf8');

  const diffs = out.filter(r => {
    const first = (r.muip || '').split('/')[0].trim();
    if (!first || /^\*/.test(first)) return false;
    return norm(r.engine) !== norm(first);
  });
  console.log(`\n${out.length} kata · ${diffs.length} beza (yang ada entri MUIP)\n`);
  for (const r of diffs) console.log(`${r.word.padEnd(14)} enjin: ${r.engine.padEnd(16)} MUIP: ${r.muip}`);
})();
