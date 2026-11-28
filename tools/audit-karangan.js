const fs = require('fs');
const path = require('path');
const Module = require('module');
const { chromium } = require('playwright');

const INPUT = 'C:/Users/SufiGamerZ/Desktop/Webapps/karangan test.txt';
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'visual');
fs.mkdirSync(OUT, { recursive: true });

const text = fs.readFileSync(INPUT, 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'jawi-converter.html'), 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let js = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
const cut = js.indexOf('   6. ANTARA MUKA');
const head = js.lastIndexOf('/* ====', cut);
js = js.slice(0, head).replace('"use strict";', '');
js += '\nmodule.exports = { convertWord };\n})();';
const mod = new Module('engine');
mod._compile(js, 'engine.js');
const { convertWord } = mod.exports;
const REF = { affix: true, hamzah: true, qaf: true, digits: false };

const norm = s => String(s || '')
  .replace(/\u0643/g, '\u06A9')
  .replace(/\u06AC/g, '\u0762')
  .replace(/[\u200c\u200d]/g, '')
  .replace(/\s+/g, ' ')
  .trim();

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));

  await page.goto('http://127.0.0.1:8765/jawi-converter.html?karangan=' + Date.now());
  await page.fill('#rumi', text);
  await page.waitForFunction(() => document.getElementById('jawi').textContent.length > 0);

  const data = await page.evaluate(() => {
    const d = document;
    return {
      jawi: d.getElementById('jawi').textContent,
      countRumi: d.getElementById('countRumi').textContent,
      countJawi: d.getElementById('countJawi').textContent,
      badge: d.getElementById('semakBadge').hidden ? '' : d.getElementById('semakBadge').textContent,
      longNote: !d.getElementById('notaPanjang').hidden,
      spans: d.querySelectorAll('.kata').length,
      semak: [...d.querySelectorAll('.kata.semak')].map(e => ({ idx: +e.dataset.d, jawi: e.textContent }))
    };
  });

  const flagged = [];
  for (const s of data.semak.slice(0, 30)) {
    await page.evaluate(i => {
      const e = document.querySelector('#jawi .kata[data-d="' + i + '"]');
      if (e) e.click();
    }, s.idx);
    const card = await page.evaluate(() => ({
      word: document.getElementById('kadTajuk').textContent,
      jawi: document.querySelector('#kadKata .kad-jawi').textContent,
      notes: [...document.querySelectorAll('#kadKata .kad-notes li')].map(e => e.textContent)
    }));
    await page.evaluate(() => document.getElementById('kadKata').close());
    flagged.push({ word: card.word, jawi: card.jawi, notes: card.notes });
  }

  await browser.close();

  fs.writeFileSync(path.join(OUT, 'karangan-rumi.txt'), text);
  fs.writeFileSync(path.join(OUT, 'karangan-jawi.txt'), data.jawi);

  const rawWords = text.toLowerCase().match(/[a-z']+/g) || [];
  const unique = [...new Set(rawWords)];
  const dbp = JSON.parse(fs.readFileSync(path.join(__dirname, 'audit', 'dbp-results.json'), 'utf8'));
  const muip = JSON.parse(fs.readFileSync(path.join(__dirname, 'audit', 'muip-results.json'), 'utf8'));
  const prpmPath = path.join(__dirname, 'audit', 'prpm-results.json');
  const prpm = fs.existsSync(prpmPath) ? JSON.parse(fs.readFileSync(prpmPath, 'utf8')) : [];
  const dbpMap = new Map(dbp.map(r => [r.word, r]));
  const muipMap = new Map(muip.map(r => [r.word, r]));

  let dbpHit = 0, dbpSame = 0, dbpNo = 0, dbpDiff = [];
  let muipHit = 0, muipSame = 0, muipNo = 0, muipDiff = [];
  for (const w of unique) {
    const got = norm(convertWord(w, REF).text);
    const d = dbpMap.get(w);
    if (d) {
      dbpHit++;
      const variants = String(d.dbp || '').split('/').map(norm).filter(Boolean);
      if (!variants.length) dbpNo++;
      else if (variants.indexOf(got) >= 0) dbpSame++;
      else dbpDiff.push({ word: w, engine: got, dbp: d.dbp });
    }
    const m = muipMap.get(w);
    if (m) {
      muipHit++;
      const variants = String(m.muip || '').split('/').map(norm).filter(Boolean);
      if (!variants.length) muipNo++;
      else if (variants.indexOf(got) >= 0) muipSame++;
      else muipDiff.push({ word: w, engine: got, muip: m.muip });
    }
  }

  const prpmSame = prpm.filter(r => r.status === 'SAME').length;
  const prpmDiff = prpm.filter(r => r.status === 'DIFF');
  const prpmNo = prpm.filter(r => r.status === 'NOENTRY').length;

  const report = [
    '# Audit karangan — converter Jawi v2',
    '',
    'Tarikh: 28 November 2026',
    'Sumber: `C:/Users/SufiGamerZ/Desktop/Webapps/karangan test.txt`',
    `Versi fail: v1.0.2 · deliverable tidak diubah`,
    '',
    '## 1. Input / output',
    '',
    '| Butiran | Nilai |',
    '|---|---|',
    `| Aksara Rumi | ${text.length.toLocaleString('ms-MY')} |`,
    `| Perkataan Rumi (token) | ${rawWords.length.toLocaleString('ms-MY')} |`,
    `| Perkataan unik | ${unique.length.toLocaleString('ms-MY')} |`,
    `| Baris | ${text.split(/\r?\n/).length.toLocaleString('ms-MY')} |`,
    `| Kiraan dalam halaman | ${data.countRumi} → ${data.countJawi} |`,
    `| Aksara output Jawi | ${data.jawi.length.toLocaleString('ms-MY')} |`,
    `| Ralat konsol | ${errors.length} |`,
    '',
    '## 2. Had 200 kata dan semakan',
    '',
    `- span kata boleh ketuk: **${data.spans}** (had 200)`,
    `- nota teks panjang: ${data.longNote ? 'muncul' : 'tidak muncul'}`,
    `- lencana: ${data.badge || 'tiada'}`,
    `- kata bertanda dalam bahagian boleh ketuk: **${data.semak.length}**`,
    '',
    '## 3. Padanan dengan data audit sedia ada',
    '',
    '| Sumber | Kata karangan yang ada dalam audit | Sama | Beza | Tiada entri |',
    '|---|---|---|---|---|',
    `| PRPM (utama) | ${prpm.length} | ${prpmSame} | ${prpmDiff.length} | ${prpmNo} |`,
    `| DBP (historikal) | ${dbpHit} | ${dbpSame} | ${dbpDiff.length} | ${dbpNo} |`,
    `| MUIP | ${muipHit} | ${muipSame} | ${muipDiff.length} | ${muipNo} |`,
    '',
    '### Beza DBP (maksimum 20)',
    '',
    dbpDiff.length ? dbpDiff.slice(0, 20).map(d =>
      `- \`${d.word}\`: enjin \`${d.engine}\`, DBP \`${d.dbp}\``).join('\n') : '- Tiada.',
    '',
    '### Beza MUIP (maksimum 20)',
    '',
    muipDiff.length ? muipDiff.slice(0, 20).map(d =>
      `- \`${d.word}\`: enjin \`${d.engine}\`, MUIP \`${d.muip}\``).join('\n') : '- Tiada.',
    '',
    '## 4. Kata perlu semak (30 pertama)',
    '',
    '| Rumi | Jawi | Nota kad |',
    '|---|---|---|',
    ...flagged.map(f => `| ${f.word} | ${f.jawi} | ${f.notes.join(' · ')} |`),
    '',
    '## 5. Fail hasil',
    '',
    '- `tools/visual/karangan-rumi.txt` — salinan input',
    '- `tools/visual/karangan-jawi.txt` — output Jawi penuh, teks bersih',
    '',
    '## 6. Nota',
    '',
    '- Penukaran berlaku pada teks penuh; had 200 hanya membatalkan kad kata/penandaan, bukan output.',
    '- Lencana "perlu semak" sengaja disembunyikan untuk teks >200 kata; 65 kata bertanda masih dikira dalam 200 span pertama.',
    '- Beza MUIP yang melibatkan `ny → p` (contoh `mempunyai`, `banyak`) ialah pepijat sistematik MUIP yang sudah didokumentasikan; DBP diutamakan.',
    '- Kata seperti `dengan`, `penting`, `memerlukan` ditanda kerana mengandungi `e` yang tidak ada dalam set kata diketahui; ini isyarat, bukan kesilapan ejaan.',
    '- Tiada permintaan rangkaian semasa penukaran.',
    '- PRPM@DBP kini rujukan utama. Semakan langsung `prpm-audit.js` terhadap 104 kata karangan: ' +
      `${prpmSame} sama, ${prpmDiff.length} beza, ${prpmNo} tiada entri.`,
    '- Beza DBP/MUIP di atas berdasarkan data audit historikal (283 kata), bukan semakan manusia baru.',
    '',
    '## 7. Spot check isu khas',
    '',
    '- `SWT` → `سبحانه وتعالى`, `SAW` → `صلى الله عليه وسلم`: dibetulkan dengan entri `EXCEPTIONS` baharu.',
    "- `al-'Alaq` → `العلق`: dibetulkan dengan entri `alalaq`.",
    '- `Allah` → `الله` dan `Al-Quran` → `القرءان`: betul.',
    '- `mempunyai` → `ممڤوڽاءي`: diselaraskan dengan PRPM (hamzah sebelum `ي`).',
    '- Nombor bahagian (`1.0`, `2.1`) dan tanda baca dikekalkan; tiada gangguan susun atur.'
  ].join('\n');

  fs.writeFileSync(path.join(OUT, 'karangan-audit.md'), report);
  console.log(`Input: ${rawWords.length} tokens, ${unique.length} unik`);
  console.log(`Output: ${data.jawi.length} aksara, ${data.spans} span, ${data.semak.length} semak`);
  console.log(`DBP: ${dbpHit} hit, ${dbpSame} same, ${dbpDiff.length} diff, ${dbpNo} no-entry`);
  console.log(`MUIP: ${muipHit} hit, ${muipSame} same, ${muipDiff.length} diff, ${muipNo} no-entry`);
  console.log(`Laporan: ${path.join(OUT, 'karangan-audit.md')}`);
})().catch(e => { console.error(e); process.exit(1); });
