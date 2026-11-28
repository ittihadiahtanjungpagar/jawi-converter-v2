(async () => {
  const base = 'https://kamus.dbp.gov.my';
  const h = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };
  const r1 = await fetch(base + '/', { headers: h });
  const html = await r1.text();
  const token = (html.match(/name="_token" value="([^"]+)"/) || [])[1];
  const cookies = r1.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');
  console.log('status', r1.status, 'token', token ? token.slice(0, 8) : null, 'cookies', cookies.slice(0, 60));
  const body = new URLSearchParams({ _token: token, query: 'makan' });
  const r2 = await fetch(base + '/carian', { method: 'POST', headers: { ...h, 'content-type': 'application/x-www-form-urlencoded', cookie: cookies }, body, redirect: 'follow' });
  const html2 = await r2.text();
  console.log('post', r2.status, r2.url.slice(0, 60), 'len', html2.length);
  const m = html2.match(/<h3[^>]*>\s*makan[\s\S]{0,400}?<p[^>]*>([^<]*[\u0600-\u06FF][^<]*)<\/p>/);
  console.log('jawi', m ? m[1].trim() : null);
})();
