// Bekukan snapshot luar skop sebelum/selepas ubah Rumi→Jawi.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'jawi-converter.html'), 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const fullJs = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
if (!fullJs) throw new Error('blok skrip enjin tidak dijumpai');

let js = fullJs;
const cut = js.indexOf('   6. ANTARA MUKA');
const head = js.lastIndexOf('/* ====', cut);
js = js.slice(0, head).replace('"use strict";', '');
js += '\nmodule.exports = { convertWord, convert, needsReview, EXCEPTIONS };\n})();';
const Module = require('module');
const mod = new Module('engine');
mod._compile(js, 'engine.js');
const { needsReview, EXCEPTIONS } = mod.exports;

// TESTS diasingkan daripada HTML untuk input snapshot yang stabil.
const tStart = fullJs.indexOf('var TESTS = [');
const tEnd = fullJs.indexOf('];', tStart);
const testsBlock = fullJs.slice(tStart, tEnd);
const TESTS = [...testsBlock.matchAll(/\["([^"]*)","([^"]*)"\]/g)].map(m => [m[1], m[2]]);

const normMatch = fullJs.match(/function normalizeJawi\(s\) \{[\s\S]*?\n\}/);
const revStart = fullJs.indexOf('/* ── Jawi → Rumi');
const revEnd = fullJs.indexOf('$("jawiRumiButang")', revStart);
if (!normMatch || revStart < 0 || revEnd < revStart) throw new Error('blok JawiRumi tidak dijumpai');
const jrFixture = new Map(JSON.parse(fs.readFileSync(path.join(__dirname, 'jrmap-node.json'), 'utf8')).pairs);
const reverseMod = new Function('JRMAP',
  normMatch[0] + '\n' + fullJs.slice(revStart, revEnd) +
  '\nreturn { tukarJawiRumi, jawiRumiCari, normalizeJawiRumi };')(jrFixture);

const kStart = fullJs.indexOf('var JAWI_KEYS = (function () {');
const kEnd = fullJs.indexOf('})();', kStart);
if (kStart < 0 || kEnd < kStart) throw new Error('JAWI_KEYS tidak dijumpai');
const JAWI_KEYS = new Function('TESTS', 'EXCEPTIONS',
  fullJs.slice(kStart, kEnd + 5) + '\nreturn JAWI_KEYS;')(TESTS, EXCEPTIONS);

const mode = process.argv[2] || 'before';
if (mode !== 'before' && mode !== 'after') throw new Error('guna: node tools/snapshot-rj.js before|after');

const tukar = TESTS.slice(0, 300).map(t => {
  const jawi = t[1];
  return { jawi, rumi: reverseMod.tukarJawiRumi(jawi, jrFixture) };
});
const review = TESTS.slice(0, 300).map(t => ({ rumi: t[0], perluSemak: needsReview(t[0]) }));

const data = {
  mode,
  tukar,
  keys: JAWI_KEYS.slice(),
  review
};
const dir = path.join(__dirname, 'snapshots');
fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, 'rj-' + mode + '.json');
fs.writeFileSync(out, JSON.stringify(data, null, 1), 'utf8');
console.log(mode + ': tukar=' + tukar.length + ' keys=' + JAWI_KEYS.length + ' review=' + review.length + ' -> ' + path.relative(ROOT, out));
