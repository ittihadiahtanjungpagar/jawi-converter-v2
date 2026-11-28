const path = require('path');
const fs = require('fs');
const p = path.join(__dirname, '..', '..', 'jawi-converter.html');
let s = fs.readFileSync(p, 'utf8');
const before = '\u0645\u0627\u0643\u0646';   // م ا ك ن  (kaf Arab U+0643)
const after  = '\u0645\u0627\u06A9\u0646';   // م ا ک ن  (kaf Jawi U+06A9)
const n = s.split(before).length - 1;
s = s.split(before).join(after);
fs.writeFileSync(p, s, 'utf8');
console.log('diganti:', n, '| baki U+0643:', [...s].filter(c => c.codePointAt(0) === 0x643).length);
