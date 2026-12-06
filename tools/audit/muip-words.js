const path = require('path');
const fs = require('fs');
const { convertWord } = require('./load-engine').loadEngine();
const OPTIONS = { affix: true, hamzah: true, qaf: true };

const norm = s => (s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .trim();

const words = process.argv.slice(2);
const BASE = 'https://ebayt.muip.gov.my/jawi/libjawi.php';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };

(async () => {
  for (const w of words) {
    let j = null;
    for (let k = 0; k < 3 && j === null; k++) {
      try {
        const res = await fetch(BASE + '?rumi=' + encodeURIComponent(w), { headers: H });
        j = await res.json();
      } catch (e) { await new Promise(r => setTimeout(r, 500)); }
    }
    const muip = (j && j.jawi) || '';
    const got = convertWord(w, OPTIONS).text;
    const first = muip.split('/')[0].trim();
    const unknown = !first || /^\*/.test(first);
    const same = !unknown && norm(got) === norm(first);
    console.log(`${same ? 'OK  ' : 'BEZA'} ${w.padEnd(18)} enjin: ${got.padEnd(18)} MUIP: ${muip}${unknown ? '  [tiada entri]' : ''}`);
    await new Promise(r => setTimeout(r, 105));
  }
})();
