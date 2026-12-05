const path = require('path');
const fs = require('fs');
const html = fs.readFileSync(path.join(__dirname, '..', '..', 'jawi-converter.html'), 'utf8');
const start = html.indexOf('const EXCEPTIONS = {');
const end = html.indexOf('};', start);
const block = html.slice(start, end);
const entries = [...block.matchAll(/([a-z]+):"([^"]+)"/g)].map(m => [m[1], m[2]]);
const map = new Map(entries);
const batch2 = require('./batch2.json');
const already = [], conflict = [], fresh = [];
for (const [k, v] of Object.entries(batch2)) {
  if (!map.has(k)) { fresh.push(k); continue; }
  (map.get(k) === v ? already : conflict).push([k, map.get(k), v]);
}
console.log('batch2:', Object.keys(batch2).length, '| sedia ada:', entries.length);
console.log('baharu:', fresh.length);
console.log('sudah sama:', already.length, already.map(a => a[0]).join(' '));
console.log('konflik:', conflict.length);
for (const [k, a, b] of conflict) console.log('  ', k, 'sedia:', a, 'baharu:', b);
