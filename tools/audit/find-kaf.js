const path = require('path');
const fs = require('fs');
const html = fs.readFileSync(path.join(__dirname, '..', '..', 'jawi-converter.html'), 'utf8');
const start = html.indexOf('const EXCEPTIONS = {');
const end = html.indexOf('};', start);
const block = html.slice(start, end);
const entries = [...block.matchAll(/([a-z]+):"([^"]+)"/g)];
for (const [, k, v] of entries) {
  if (v.includes('\u0643')) console.log('U+0643:', k, '=', v);
}
console.log('jumlah entri:', entries.length);
