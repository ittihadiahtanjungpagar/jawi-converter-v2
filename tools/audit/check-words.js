const { convertWord } = require('./load-engine').loadEngine();
const OPTIONS = { affix: true, hamzah: true, qaf: true };

const words = process.argv.slice(2);
for (const w of words) {
  const r = convertWord(w, OPTIONS);
  console.log(w.padEnd(18), r.text, '  <-', r.dbg.notes.join('; '));
}
