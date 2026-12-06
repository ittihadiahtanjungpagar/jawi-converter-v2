const { convert } = require('./load-engine').loadEngine();
const OPTIONS = { affix: true, hamzah: true, qaf: true };
for (const t of process.argv.slice(2)) {
  console.log(t.padEnd(46), '→', convert(t, OPTIONS));
}
