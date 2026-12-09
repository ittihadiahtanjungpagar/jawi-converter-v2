'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'tools', 'test-jawi.js');
const tempPath = path.join(root, 'tools', '.gate-regression-tmp.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const needle = "['muhammad','محمد','mhmd'],";
if (!source.includes(needle)) throw new Error('Baseline muhammad tidak dijumpai');

try {
  fs.writeFileSync(tempPath, source.replace(needle, "['muhammad','محمد','SENTINEL'],"), 'utf8');
  const result = spawnSync(process.execPath, [tempPath], { cwd: root, encoding: 'utf8' });
  if (result.status !== 1) {
    throw new Error('Perubahan output baseline tidak menggagalkan ujian (status=' + result.status + ')');
  }
  console.log('gate-regression: 1/1 lulus');
} finally {
  fs.rmSync(tempPath, { force: true });
}
