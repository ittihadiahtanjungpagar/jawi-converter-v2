const w = process.argv[2] || 'mengikuti';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };
(async () => {
  const base = 'https://kamus.dbp.gov.my';
  const r1 = await fetch(base + '/', { headers: H });
  const home = await r1.text();
  const token = (home.match(/name="_token" value="([^"]+)"/) || [])[1];
  const cookie = r1.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');
  const res = await fetch(base + '/carian', { method: 'POST', headers: { ...H, 'content-type': 'application/x-www-form-urlencoded', cookie }, body: new URLSearchParams({ _token: token, query: w }) });
  const page = await res.text();
  const text = page.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const i = text.indexOf('Hasil Carian');
  console.log('status', res.status, 'len', page.length, 'h3', (page.match(/<h3/g) || []).length);
  console.log(text.slice(i >= 0 ? i : 0, (i >= 0 ? i : 0) + 1500));
})();
