const words = process.argv.slice(2);

const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ');
const cleanHead = s => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim().replace(/\s+\d+$/, '');

(async () => {
  const base = 'https://kamus.dbp.gov.my';
  const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };
  const r1 = await fetch(base + '/', { headers: H });
  const home = await r1.text();
  const token = (home.match(/name="_token" value="([^"]+)"/) || [])[1];
  const cookie = r1.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');

  for (const w of words) {
    const body = new URLSearchParams({ _token: token, query: w });
    const res = await fetch(base + '/carian', {
      method: 'POST',
      headers: { ...H, 'content-type': 'application/x-www-form-urlencoded', cookie },
      body
    });
    const page = await res.text();
    const parts = page.split(/<h3[^>]*>/).slice(1);
    const cards = [];
    for (const part of parts) {
      const end = part.indexOf('</h3>');
      if (end < 0) continue;
      const rumi = cleanHead(part.slice(0, end));
      const after = part.slice(end + 5);
      const jm = after.match(/<p[^>]*>([^<]*[\u0600-\u06FF][^<]*)<\/p>/);
      const pm = after.match(/\[([^\]]+)\]/);
      if (jm) cards.push({ rumi, jawi: decode(jm[1]).trim(), sebut: pm ? pm[1] : '' });
    }
    const exact = cards.filter(c => c.rumi.toLowerCase() === w.toLowerCase());
    console.log(`\n## ${w}`);
    if (!exact.length) console.log('   (tiada padanan tepat)', cards.slice(0, 2));
    else exact.slice(0, 3).forEach(c => console.log(`   ${c.rumi} → ${c.jawi}  [${c.sebut}]`));
    await new Promise(r => setTimeout(r, 120));
  }
})().catch(e => { console.error(e); process.exit(1); });
