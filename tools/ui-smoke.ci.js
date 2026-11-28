const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const EXPECTED = '36/36';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
};

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  return candidates.find(p => fs.existsSync(p));
}

function serve() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://local').pathname);
      const rel = urlPath === '/' ? '/README.md' : urlPath;
      const file = path.resolve(ROOT, '.' + rel);
      if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
        res.writeHead(403).end('forbidden');
        return;
      }
      fs.readFile(file, (err, data) => {
        if (err) {
          res.writeHead(404).end('not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

(async () => {
  const executablePath = chromePath();
  if (!executablePath) throw new Error('Chrome tidak dijumpai; tetapkan CHROME_PATH');

  const server = await serve();
  const port = server.address().port;
  let browser;

  try {
    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
    });
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/tools/ui-smoke.html`, { waitUntil: 'load' });
    await page.waitForFunction(() => {
      const el = document.getElementById('results');
      return el && el.getAttribute('data-results') !== 'running';
    }, { timeout: 60000 });

    const result = await page.$eval('#results', el => el.getAttribute('data-results'));
    const text = await page.$eval('#results', el => el.innerText);
    console.log(text);
    if (result !== EXPECTED) {
      throw new Error(`UI smoke ${result}, dijangka ${EXPECTED}`);
    }
    console.log(`UI smoke: ${result} lulus`);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
})().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
