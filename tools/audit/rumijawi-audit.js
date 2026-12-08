// Audit Rumi-Jawi TSV: DBP (utama) -> MUIP (kedua) -> nilai asal.
// Guna endpoint dan normalisasi yang sama seperti tools/audit/dbp-lookup.js
// dan tools/audit/muip-lookup.js.
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const DEFAULT_INPUT = 'C:/Users/SufiGamerZ/Downloads/rumi-jawi.tsv';
const DEFAULT_OUTPUT = path.join(DIR, '..', '..', 'rumijawi.tsv');
const CACHE = path.join(DIR, 'rumijawi-cache.json');
const REPORT = path.join(DIR, 'rumijawi-report.json');

const args = process.argv.slice(2);
const arg = (name, def) => {
  const i = args.indexOf('--' + name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const INPUT = arg('input', DEFAULT_INPUT);
const OUTPUT = arg('output', DEFAULT_OUTPUT);
const LIMIT = parseInt(arg('limit', '0'), 10);
const CONCURRENCY = Math.max(1, parseInt(arg('concurrency', '8'), 10));
const DELAY = Math.max(0, parseInt(arg('delay', '30'), 10));
const REFRESH = arg('refresh', '');
const DRY = args.includes('--dry-run');

const H = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
    '(KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'
};

const cleanHead = s => String(s || '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/\s+/g, ' ').trim().replace(/\s+\d+$/, '');

const norm = s => String(s || '')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/\u0643/g, '\u06A9')      // Arabic kaf -> Jawi kaf
  .replace(/\u06AC/g, '\u0762')      // kaf with dot -> Jawi gaf
  .replace(/[\u200c\u200d]/g, '')    // ZWNJ / ZWJ
  .replace(/[\u0000-\u001f\u007f-\u009f]/g, '')
  .replace(/\s+/g, ' ')
  .trim();

const nyFix = (word, s) => /ny/i.test(word)
  ? norm(s).replace(/[\u06A4\u067E]/g, '\u06BD')
  : norm(s);

function usableJawi(s) {
  return /[\u0600-\u06FF]/.test(s) && !/^\*/.test(s);
}

function splitVariants(s) {
  return String(s || '')
    .split(/[\/،,؛;]+/)
    .map(x => x.trim())
    .filter(usableJawi);
}

function uniqueVariants(list) {
  return [...new Set(list.map(norm).filter(Boolean))];
}

function readJson(file) {
  if (!fs.existsSync(file)) return null;
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (e) { console.error('JSON rosak:', path.basename(file), e.message); return null; }
}

function seedFromHistory(cache) {
  let seeded = 0;
  const dbpFiles = fs.readdirSync(DIR).filter(f => /dbp.*\.json$/i.test(f));
  const muipFiles = fs.readdirSync(DIR).filter(f => /muip.*\.json$/i.test(f));

  for (const file of dbpFiles) {
    const data = readJson(path.join(DIR, file));
    if (!Array.isArray(data)) continue;
    for (const r of data) {
      const w = String(r.word || '').toLowerCase();
      if (!w) continue;
      const raw = r.variants || (r.dbp ? splitVariants(r.dbp) : (r.first && r.first.jawi ? [r.first.jawi] : []));
      const variants = uniqueVariants((Array.isArray(raw) ? raw : [raw]).flatMap(splitVariants));
      if (!variants.length) continue;
      const e = cache[w] || (cache[w] = {});
      if (!e.dbp || !e.dbp.length) { e.dbp = variants; seeded++; }
    }
  }

  for (const file of muipFiles) {
    const data = readJson(path.join(DIR, file));
    if (!Array.isArray(data)) continue;
    for (const r of data) {
      const w = String(r.word || '').toLowerCase();
      if (!w) continue;
      const raw = r.variants || (r.muip ? splitVariants(r.muip) : []);
      const variants = uniqueVariants((Array.isArray(raw) ? raw : [raw]).flatMap(splitVariants).map(v => nyFix(w, v)));
      if (!variants.length) continue;
      const e = cache[w] || (cache[w] = {});
      if (!e.muip || !e.muip.length) { e.muip = variants; seeded++; }
    }
  }
  return seeded;
}

function readTsv(file) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const header = lines[0];
  const rows = [];
  for (const line of lines.slice(1)) {
    if (!line) continue;
    const parts = line.split('\t');
    if (parts.length < 2) continue;
    rows.push({ rumi: parts[0], jawi: parts.slice(1).join('\t') });
  }
  return { header, rows };
}

async function getSession() {
  const res = await fetch('https://kamus.dbp.gov.my/', { headers: H });
  const home = await res.text();
  const token = (home.match(/name="_token" value="([^"]+)"/) || [])[1];
  const cookie = (res.headers.getSetCookie ? res.headers.getSetCookie() : [])
    .map(c => c.split(';')[0]).join('; ');
  if (!token) throw new Error('token DBP tidak dijumpai');
  return { token, cookie };
}

async function dbpLookup(word, session) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const body = new URLSearchParams({ _token: session.token, query: word });
      const res = await fetch('https://kamus.dbp.gov.my/carian', {
        method: 'POST',
        headers: { ...H, 'content-type': 'application/x-www-form-urlencoded', cookie: session.cookie },
        body
      });
      const page = await res.text();
      const cards = [];
      for (const part of page.split(/<h3[^>]*>/).slice(1)) {
        const end = part.indexOf('</h3>');
        if (end < 0) continue;
        const rumi = cleanHead(part.slice(0, end));
        const after = part.slice(end + 5);
        const jm = after.match(/<p[^>]*>([^<]*[\u0600-\u06FF][^<]*)<\/p>/);
        if (jm && rumi.toLowerCase() === word.toLowerCase()) cards.push(cleanHead(jm[1]));
      }
      return uniqueVariants(cards.flatMap(splitVariants));
    } catch (e) {
      await new Promise(r => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  return [];
}

async function muipLookup(word) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch('https://ebayt.muip.gov.my/jawi/libjawi.php?rumi=' + encodeURIComponent(word), { headers: H });
      const j = await res.json();
      return uniqueVariants(splitVariants(j.jawi).map(v => nyFix(word, v)));
    } catch (e) {
      await new Promise(r => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  return [];
}

async function main() {
  const { header, rows } = readTsv(INPUT);
  const unique = [...new Set(rows.map(r => r.rumi.toLowerCase()))];
  let cache = readJson(CACHE) || {};
  for (const [w, e] of Object.entries(cache)) {
    if (e.dbp) e.dbp = uniqueVariants(e.dbp.flatMap(splitVariants));
    if (e.muip) e.muip = uniqueVariants(e.muip.flatMap(splitVariants).map(v => nyFix(w, v)));
  }
  const seeded = seedFromHistory(cache);
  console.log('TSV:', rows.length, 'baris ·', unique.length, 'kata unik');
  console.log('Cache sejarah:', seeded, 'entri ditambah ·', Object.keys(cache).length, 'jumlah entri');

  const todo = unique.filter(w => !cache[w] || !cache[w].dbp || !cache[w].dbp.length);
  const refreshWords = REFRESH && fs.existsSync(REFRESH)
    ? [...new Set(fs.readFileSync(REFRESH, 'utf8').split(/\r?\n/).map(x => x.trim().toLowerCase()).filter(Boolean))]
    : [];
  const refreshSet = new Set(refreshWords);
  const target = refreshWords.length ? refreshWords : (LIMIT ? todo.slice(0, LIMIT) : todo);
  console.log('Perlu lookup langsung:', todo.length, refreshWords.length ? '(refresh: ' + refreshWords.length + ')' : '', DRY ? '(dry-run: ' + target.length + ')' : '');

  if (!DRY && target.length) {
    let session = await getSession();
    let done = 0;
    let cursor = 0;
    let dbpHits = 0, muipHits = 0, misses = 0;

    async function worker() {
      while (cursor < target.length) {
        const w = target[cursor++];
        let dbp = await dbpLookup(w, session);
        if (refreshSet.has(w) && dbp.length) {
          dbp = uniqueVariants([...(cache[w] && cache[w].dbp ? cache[w].dbp : []), ...dbp]);
        }
        let muip = [];
        if (dbp.length) dbpHits++;
        else {
          muip = await muipLookup(w);
          if (muip.length) muipHits++; else misses++;
        }
        const e = cache[w] || (cache[w] = {});
        if (dbp.length) e.dbp = dbp;
        if (muip.length) e.muip = muip;
        e.checked = new Date().toISOString();
        done++;
        if (done % 250 === 0) {
          fs.writeFileSync(CACHE, JSON.stringify(cache));
          console.log('  ...', done, '/', target.length,
            'DBP', dbpHits, 'MUIP', muipHits, 'tiada', misses);
        }
        if (DELAY) await new Promise(r => setTimeout(r, DELAY));
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    fs.writeFileSync(CACHE, JSON.stringify(cache));
    console.log('Lookup selesai: DBP', dbpHits, '· MUIP', muipHits, '· tiada', misses);
  }

  const before = new Map();
  for (const r of rows) {
    const k = r.rumi + '\t' + r.jawi;
    if (!before.has(k)) before.set(k, 0);
    before.set(k, before.get(k) + 1);
  }

  const out = [header];
  const seen = new Set();
  let changedRows = 0, dbpUsed = 0, muipUsed = 0, originalUsed = 0, newPairs = 0;
  const diffs = [];
  for (const r of rows) {
    const w = r.rumi.toLowerCase();
    const e = cache[w] || {};
    let variants;
    let source;
    if (e.dbp && e.dbp.length) { variants = e.dbp; source = 'DBP'; dbpUsed++; }
    else if (e.muip && e.muip.length) { variants = e.muip.map(v => nyFix(w, v)); source = 'MUIP'; muipUsed++; }
    else { variants = [r.jawi]; source = 'asal'; originalUsed++; }

    const current = uniqueVariants([r.jawi]);
    if (source !== 'asal' && JSON.stringify(current) !== JSON.stringify(variants)) {
      changedRows++;
      if (diffs.length < 100) diffs.push({ rumi: r.rumi, lama: r.jawi, baru: variants, sumber: source });
    }
    for (const v of variants) {
      const k = r.rumi + '\t' + v;
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(k);
      if (!before.has(k)) newPairs++;
    }
  }

  const report = {
    tarikh: new Date().toISOString(),
    input: INPUT,
    output: OUTPUT,
    barisAsal: rows.length,
    barisBaru: out.length - 1,
    kataUnik: unique.length,
    entriCache: Object.keys(cache).length,
    lookupLangsung: target.length,
    sumber: { DBP: dbpUsed, MUIP: muipUsed, asal: originalUsed },
    barisDiubah: changedPairsCount(diffs, changedRows),
    pasanganBaru: newPairs,
    contohPerubahan: diffs.slice(0, 40)
  };

  function changedPairsCount(list, total) { return total; }

  if (!DRY) {
    fs.writeFileSync(OUTPUT, out.join('\n') + '\n');
    fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  }
  console.log('\nRingkasan:', JSON.stringify({
    barisAsal: rows.length, barisBaru: out.length - 1,
    sumber: report.sumber, barisDiubah: changedRows, pasanganBaru: newPairs
  }));
  console.log('Output:', DRY ? '(dry-run, tiada fail ditulis)' : OUTPUT);
  console.log('Laporan:', DRY ? '(dry-run)' : REPORT);
}

main().catch(e => { console.error(e); process.exit(1); });
