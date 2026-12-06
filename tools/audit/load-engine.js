// Shared loader for scripts in tools/audit. Reads the single-file app once.
const fs = require('fs');
const path = require('path');
const Module = require('module');

const FILE = path.join(__dirname, '..', '..', 'jawi-converter.html');
const NAMES = [
  'convertWord', 'OPTIONS', 'convert', 'needsReview', 'EXCEPTIONS', 'KNOWN',
  'TESTS', 'REDUP_EXCEPTIONS', 'KAEDAH', 'kaedahBaca', 'kacau', 'pilihGangguan', 'ejaanSalah'
];

function loadEngine(extraExports) {
  const html = fs.readFileSync(FILE, 'utf8');
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const block = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
  if (!block) throw new Error('blok skrip enjin tidak dijumpai');
  const cut = block.indexOf('   6. ANTARA MUKA');
  const head = block.lastIndexOf('/* ====', cut);
  let js = block.slice(0, head).replace('"use strict";', '');
  const names = NAMES.concat(extraExports || []);
  js += '\nmodule.exports = {' + names.join(',') + '};\n})();';
  const mod = new Module('engine');
  mod._compile(js, 'engine.js');
  return mod.exports;
}

module.exports = { loadEngine, FILE };
module.exports.loadEngine = loadEngine;
