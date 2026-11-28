const path = require('path');
const fs = require('fs');
const DIR = __dirname;
const get = f => new Set(fs.readFileSync(DIR + '/' + f, 'utf8').toLowerCase().split(/[^a-z']+/).filter(w => /^[a-z]{3,}$/.test(w)));
const a = get('audit-words.txt');
const b = get('audit2-words.txt');
const overlap = [...a].filter(w => b.has(w));
console.log('audit1', a.size, 'audit2', b.size, 'overlap', overlap.length);
console.log('contoh overlap:', overlap.slice(0, 30).join(', '));
