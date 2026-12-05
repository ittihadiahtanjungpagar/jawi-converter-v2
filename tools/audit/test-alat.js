// Ujian kesihatan alat audit luar talian yang tidak menulis fail.
const { spawnSync } = require('child_process');
const path = require('path');

const DIR = __dirname;
const SENARAI = [
  ['audit1-local.js', []],
  ['audit2-local.js', []],
  ['audit3-local.js', []],
  ['audit4-local.js', []],
  ['batch2-diff.js', []],
  ['check-exceptions.js', []],
  ['check-text.js', ['selamat datang ke Malaysia']],
  ['check-words.js', ['selamat', 'rumah']],
  ['dbg-taling.js', []],
  ['dbp-analyze.js', []],
  ['diff-tests.js', []],
  ['dump-dbg.js', ['mata']],
  ['exc-alif.js', []],
  ['exc-check.js', []],
  ['find-kaf.js', []],
  ['muip-special-compare.js', []],
  ['overlap.js', []],
  ['verify-dbp.js', []]
];

let pass = 0;
for (const [fail, args] of SENARAI) {
  const r = spawnSync(process.execPath, [path.join(DIR, fail)].concat(args), {
    cwd: path.join(DIR, '..', '..'), encoding: 'utf8', timeout: 60000, maxBuffer: 8 * 1024 * 1024
  });
  const ok = !r.error && r.status === 0;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + fail);
  if (ok) pass++;
  else if (r.error) console.log('       ' + r.error.message);
  else console.log('       ' + String(r.stderr || '').split(/\r?\n/).slice(0, 3).join('\n       '));
}
console.log('\nAlat audit luar talian: ' + pass + '/' + SENARAI.length);
if (pass !== SENARAI.length) process.exitCode = 1;
