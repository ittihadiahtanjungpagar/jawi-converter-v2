// REGRESI: banding snapshot sebelum/selepas. EMAS ditangguh (tiada gold.csv).
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'snapshots');
const BEFORE = path.join(DIR, 'rj-before.json');
const AFTER = path.join(DIR, 'rj-after.json');

function load(f) {
  if (!fs.existsSync(f)) throw new Error('snapshot tidak wujud: ' + path.basename(f));
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}

/* Senarai input yang dibenarkan berubah oleh Task 3-5. */
const DIBENARKAN = new Set([
  "'tidak'", "‘tidak’", "Qur'an", "'Qur'an'", "e-mel", "ke-3",
  "Terengganu", "Ahmad", "Abdullah", "Ali", "Ismail",
  "dimakan", "tindakan", "kedudukan", "pergerakan", "penyelidikan",
  "pemilikan", "kewarganegaraan", "warganegara", "menyayangi",
  "bersama-sama", "bersuka-suka"
]);

function banding() {
  const a = load(BEFORE), b = load(AFTER);
  const keyDiff = a.keys.filter((k, i) => k !== b.keys[i]);
  const reviewDiff = a.review.filter((r, i) => r.perluSemak !== b.review[i].perluSemak);
  const tukarDiff = [];
  for (let i = 0; i < a.tukar.length; i++) {
    const x = a.tukar[i], y = b.tukar[i];
    if (!y || JSON.stringify(x) !== JSON.stringify(y)) {
      tukarDiff.push({ jawi: x.jawi, dibenarkan: DIBENARKAN.has(x.rumi) ||
        Object.values(x.rumi).some(s => typeof s === 'string' && DIBENARKAN.has(s.replace(/[،؛؟.!:"()]/g, ''))) });
    }
  }
  const luar = keyDiff.length + reviewDiff.length + tukarDiff.filter(d => !d.dibenarkan).length;
  return { keyDiff, reviewDiff, tukarDiff, luar };
}

function labelSumber() {
  return [
    "[peraturan] PUEJBM 2005/2020 — petikan, e-mel, ke-3, nama khas, awalan/akhiran, qaf akar, kata ganda",
    "[tekaan] tiada dimasukkan kamus; ditanda 'perlu semak'",
    "[gold] EMAS ditangguh — gold.csv tidak wujud"
  ];
}

function semakRegresi() {
  const r = banding();
  console.log('REGRESI: keys=' + r.keyDiff.length + ' review=' + r.reviewDiff.length +
    ' tukar=' + r.tukarDiff.length + ' beza luar skop=' + r.luar);
  labelSumber().forEach(x => console.log('  ' + x));
  return r;
}

module.exports = { banding, labelSumber, semakRegresi };

if (require.main === module) {
  const r = semakRegresi();
  if (r.luar > 0) { console.error('GAGAL: beza luar skop'); process.exit(1); }
}
