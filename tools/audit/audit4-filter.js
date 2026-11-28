const path = require('path');
const fs = require('fs');
const DIR = __dirname;
const read = f => fs.readFileSync(DIR + '/' + f, 'utf8').toLowerCase();
const wordsOf = s => new Set(s.split(/[^a-z'-]+/).filter(w => /^[a-z]{3,}$/.test(w)));

const raw = wordsOf(read('audit4-raw.txt'));
const old = new Set([...wordsOf(read('audit-words.txt')),
  ...wordsOf(read('audit2-words.txt')), ...wordsOf(read('audit3-words.txt'))]);
const fresh = [...raw].filter(w => !old.has(w));
console.log('mentah:', raw.size, '| bertindih:', raw.size - fresh.length, '| baharu:', fresh.length);
fs.writeFileSync(DIR + '/audit4-words.txt', fresh.join('\n') + '\n');
console.log(fresh.join(' '));
