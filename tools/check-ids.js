const fs = require('fs');
const path = require('path');
const h = fs.readFileSync(path.join(__dirname, '..', 'jawi-converter.html'), 'utf8');
const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const refs = new Set([
  ...[...h.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)].map(m => m[1]),
  ...[...h.matchAll(/(?<![\w.])\$\(['"]([^'"]+)['"]\)/g)].map(m => m[1]),
]);
const miss = [...refs].filter(r => !ids.has(r));
console.log('ids:', ids.size, 'refs:', refs.size);
console.log('missing:', miss.join(', ') || '(none)');
