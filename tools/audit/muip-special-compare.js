const path = require('path');
const fs = require('fs');
const { convertWord } = require('./load-engine').loadEngine();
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
