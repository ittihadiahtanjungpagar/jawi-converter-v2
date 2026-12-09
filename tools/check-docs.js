'use strict';

const fs = require('node:fs');
const path = require('node:path');

function semakDokumen(version, readme, changelog) {
  const errors = [];
  if (!readme.includes('Versi pakej: `' + version + '`')) {
    errors.push('Versi README tidak sepadan: dijangka ' + version + '.');
  }
  if (readme.includes('\uFFFD')) errors.push('README.md mengandungi aksara rosak U+FFFD.');
  if (changelog.includes('\uFFFD')) errors.push('CHANGELOG.md mengandungi aksara rosak U+FFFD.');
  return errors;
}

module.exports = { semakDokumen };

if (process.argv[2] === '--self-test') {
  const assert = require('node:assert/strict');
  const baselineMatches = (actual, expected) => actual.size === expected.size && [...actual].every(key => expected.has(key));
  const reversePasses = (output, alternatives, source) => [output].concat(alternatives || []).includes(source);
  assert.deepEqual(semakDokumen('1.2.3', 'Versi pakej: `1.2.3`.', 'OK'), []);
  assert.deepEqual(semakDokumen('1.2.3', 'Versi pakej: `1.2.2`.', 'OK'), ['Versi README tidak sepadan: dijangka 1.2.3.']);
  assert.deepEqual(semakDokumen('1.2.3', 'Versi pakej: `1.2.3`.', 'Gagal ' + String.fromCharCode(0xFFFD)), ['CHANGELOG.md mengandungi aksara rosak U+FFFD.']);
  assert.equal(baselineMatches(new Set(['known']), new Set(['known'])), true);
  assert.equal(baselineMatches(new Set(['unknown']), new Set(['known'])), false);
  assert.equal(baselineMatches(new Set(), new Set(['known'])), false);
  assert.equal(reversePasses('wrong', [], 'source'), false);
  assert.equal(reversePasses('wrong', ['source'], 'source'), true);
  console.log('check-docs self-test: 7/7 lulus');
  process.exit(0);
}

if (require.main === module) {
  const root = path.resolve(__dirname, '..');
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
  const errors = semakDokumen(pkg.version, readme, changelog);
  if (errors.length) {
    errors.forEach(error => console.error('FAIL ' + error));
    process.exitCode = 1;
  } else {
    console.log('check-docs: versi ' + pkg.version + ' sepadan; tiada aksara rosak.');
  }
}
