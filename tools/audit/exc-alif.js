const path = require('path');
const fs = require('fs');
const s = fs.readFileSync(path.join(__dirname, '..', '..', 'jawi-converter.html'), 'utf8');
const a = s.indexOf('const EXCEPTIONS = {');
const b = s.indexOf('};', a);
const block = s.slice(a, b);
const re = /(?:^|[\s,{])([a-z']+):"([^"]*)"/g;
let m;
const rows = [];
while ((m = re.exec(block))) {
  if (m[2].charAt(0) === '\u0627') rows.push([m[1], m[2]]);
}
console.log('jumlah:', rows.length);
for (const [k, v] of rows) console.log(k.padEnd(20), v);
