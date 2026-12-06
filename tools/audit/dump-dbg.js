const { convertWord } = require('./load-engine').loadEngine();
const OPTIONS = { affix: true, hamzah: true, qaf: true };
for (const w of process.argv.slice(2)) {
  const r = convertWord(w, OPTIONS);
  console.log(w.padEnd(20), r.text || '(kosong)');
  console.log('   syls :', JSON.stringify(r.dbg.syls));
  console.log('   nota :', JSON.stringify(r.dbg.notes));
}
