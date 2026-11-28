const words = process.argv.slice(2);
const BASE = 'https://ebayt.muip.gov.my/jawi/libjawi.php';

const cp = s => [...s].map(c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' ');

(async () => {
  for (const w of words) {
    const url = BASE + '?rumi=' + encodeURIComponent(w);
    let out = null;
    try {
      const res = await fetch(url, {
        headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' }
      });
      const j = await res.json();
      out = j.jawi;
      console.log(`${w.padEnd(18)} ${String(out).padEnd(20)} [${cp(out)}]  (${j.time})`);
    } catch (e) {
      console.log(`${w.padEnd(18)} RALAT: ${e.message}`);
    }
    await new Promise(r => setTimeout(r, 150));
  }
})();
