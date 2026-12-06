const path = require('path');
const fs = require('fs');
function get(f) {
  const s = fs.readFileSync(f, 'utf8');
  const a = s.indexOf('const TESTS = [');
  const b = s.indexOf('];', a);
  const t = s.slice(a, b);
  return [...t.matchAll(/\["([^"]+)","([^"]+)"\]/g)].map(m => m[1]);
}
const A = get(path.join(__dirname, '..', 'test-jawi.js'));
const B = get(path.join(__dirname, '..', '..', 'jawi-converter.html'));
console.log('test-jawi', A.length, 'deliverable', B.length);
const sb = new Set(B);
console.log('hilang dalam deliverable:', A.filter(w => !sb.has(w)).join(', ') || 'tiada');
const sa = new Set(A);
console.log('hilang dalam test-jawi:', B.filter(w => !sa.has(w)).join(', ') || 'tiada');
