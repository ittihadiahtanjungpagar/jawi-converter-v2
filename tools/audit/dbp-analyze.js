const path = require('path');
const fs = require('fs');
const rows = JSON.parse(fs.readFileSync(path.join(__dirname, 'dbp-results.json'), 'utf8'));
const norm = s => s ? s
  .replace(/\u0643/g, '\u06A9')   // kaf Arab -> kaf Jawi
  .replace(/\u06AC/g, '\u0762')   // ga varian -> ga Jawi
  .replace(/[\u200c\u200d]/g, '') : s;

const diffs = rows.filter(r => r.dbp && norm(r.engine) !== norm(r.dbp));
console.log(`${rows.length} kata, ${rows.filter(r => r.dbp).length} entri, ${diffs.length} beza selepas normalisasi\n`);
for (const r of diffs) {
  const cp = s => [...s].map(c => c.codePointAt(0).toString(16)).join(' ');
  console.log(`${r.word.padEnd(18)} ${r.engine.padEnd(16)} | ${r.dbp.padEnd(16)}  [${cp(r.engine)}] [${cp(r.dbp)}]`);
}
