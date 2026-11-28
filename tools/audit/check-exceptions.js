const path = require('path');
const fs = require('fs');
const FILE = path.join(__dirname, '..', '..', 'jawi-converter.html');
const html = fs.readFileSync(FILE, 'utf8');
const start = html.indexOf('const EXCEPTIONS = {');
const end = html.indexOf('};', start);
const block = html.slice(start, end);
const bad = { kaf0643: [], ga06AC: [], zwnj: [] };
for (const ch of block) {
  const cp = ch.codePointAt(0);
  if (cp === 0x0643) bad.kaf0643.push(ch);
  if (cp === 0x06AC) bad.ga06AC.push(ch);
  if (cp === 0x200C || cp === 0x200D) bad.zwnj.push(ch);
}
console.log('kaf U+0643 :', bad.kaf0643.length);
console.log('ga  U+06AC :', bad.ga06AC.length);
console.log('zwnj/zwj   :', bad.zwnj.length);
console.log('entri       :', (block.match(/:"/g) || []).length);

const dup = {};
for (const m of block.matchAll(/([a-z]+):"/g)) {
  dup[m[1]] = (dup[m[1]] || 0) + 1;
}
console.log('kunci berganda:', Object.entries(dup).filter(([, n]) => n > 1).map(([k]) => k).join(', ') || 'tiada');
