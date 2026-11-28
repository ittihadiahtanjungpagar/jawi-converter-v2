const path = require('path');
const fs = require('fs');
const Module = require('module');

const FILE = path.join(__dirname, '..', '..', 'jawi-converter.html');
const html = fs.readFileSync(FILE, 'utf8');

const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let js = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
if (!js) throw new Error('blok skrip enjin tidak dijumpai');
const cut = js.indexOf('   6. ANTARA MUKA');
const head = js.lastIndexOf('/* ====', cut);
js = js.slice(0, head).replace('"use strict";', '');
js += '\nmodule.exports = { convertWord, OPTIONS };\n})();';
const mod = new Module('engine');
mod._compile(js, 'engine.js');
const { convertWord, OPTIONS } = mod.exports;

const WORDS = [
  // asas
  'bapa','nama','mata','kata','saya','cuba','sekolah','buku','guru','rumah',
  'makan','orang','datang','selamat','dunia','hanya','raja','raya','baca','rasa',
  'sapa','raba','mana','sama','baka','raga','neraka','ramai','pulau','ibu',
  'ubi','ekor','obor','sempit','hampir','kiri','biru','soto','sate','empat',
  'abu','sampan','wang','dewan','mewah','tewas','tengok','tiga','kita','mereka',
  'jika','juga','pada','suka','lima','ini','itu','dan','ada','membaca',
  'makanan','keempat','nasi','teh','lemak','minum','tarik','banyak','tidak','rumahnya',
  'membacakan','pelajar','seorang','keadaan','bermain','malaysia','melayu','pergi','belajar','menulis',
  'mengambil','bertanya','kerajaan',
  // imbuhan + terbitan
  'pembacaan','dibaca','terbaca','bacaan','penulis','penulisan','tulisan','ditulis','tertulis','mengajar',
  'pengajaran','sekolahnya','pemerintah','pemerintahan','memerintah','berita','khabar','akhbar','masyarakat','keadaannya',
  'kewangan','kemajuan','pembangunan','membangun','bangunan','pekerja','pekerjaan','bekerja','permainan','mainan',
  'minuman','masakan','memasak','jualan','menjual','penjual','membeli','pembeli','surat','suratkhabar',
  'komputer','telefon','televisyen','radio','internet','bahasa','budaya','sejarah','sains','matematik',
  'negara','indonesia','singapura','thailand','china','india','arab','inggeris','cina','manusia',
  'lelaki','perempuan','kanak-kanak','adik','abang','kakak','keluarga','kampung','bandar','jalan',
  'kereta','basikal','kapal','terbang','pakaian','baju','seluar','kasut','warna','merah',
  'hijau','kuning','hitam','putih','besar','kecil','tinggi','rendah','panjang','pendek',
  'cepat','lambat','panas','sejuk','baru','lama','baik','buruk','senang','susah',
  'mudah','sukar','penting','cantik','bersih','kotor','kaya','miskin','kuat','lemah',
  'sihat','sakit','gembira','sedih','marah','takut','benci','cinta','sayang','harap',
  'mahu','boleh','perlu','mesti','sudah','belum','sedang','akan','pernah','bukan',
  'jangan','memberikan','mengadakan','diadakan','mengubah','menggunakan','mengikuti','mempunyai','mempelajari','memerlukan',
  'menyebabkan','menyampaikan','pertandingan','perlawanan','peraturan','kebersihan','kesihatan','keahlian','kebangsaan','ketua',
  'menteri','faham','kafir','filem','visa','van','zaman','zakat','izin','syarat',
  'syarikat','khas','akhir','ghaib','loghat','quran','qari','wuduk','zalim','pantai',
  'sungai','pisau','harimau','kerbau','laut','daun','kaum','maaf','saat','sila',
  'bila','dia','semua','antara','kepada','daripada','kerana','tetapi','atau','sahaja',
  'sangat','agak','selalu','sering','kadang-kadang','memahami','pemahaman','persahabatan','sahabat','kawan'
];

const normalize = s => s ? s.replace(/\u0643/g, '\u06A9').replace(/[\u200c\u200d]/g, '') : s;
const cleanHead = s => s.replace(/\s+/g, ' ').replace(/\s+\d+$/, '').trim();
const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").trim();

async function main() {
  const base = 'https://kamus.dbp.gov.my';
  const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };
  const r1 = await fetch(base + '/', { headers: H });
  const home = await r1.text();
  const token = (home.match(/name="_token" value="([^"]+)"/) || [])[1];
  const cookie = r1.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');
  if (!token) throw new Error('token tidak ditemui');

  const results = [];
  for (let i = 0; i < WORDS.length; i++) {
    const w = WORDS[i];
    const body = new URLSearchParams({ _token: token, query: w });
    const res = await fetch(base + '/carian', {
      method: 'POST',
      headers: { ...H, 'content-type': 'application/x-www-form-urlencoded', cookie },
      body
    });
    const page = await res.text();
    const cards = [];
    const re = /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]{0,700}?)<p class="[^"]*">([^<]*[\u0600-\u06FF][^<]*)<\/p>/g;
    let m;
    while ((m = re.exec(page))) {
      cards.push({ rumi: cleanHead(decode(m[1].replace(/<[^>]+>/g, ''))), jawi: decode(m[3]) });
    }
    const exact = cards.find(c => c.rumi.toLowerCase() === w.toLowerCase()) || null;
    const engine = convertWord(w, OPTIONS).text;
    results.push({ word: w, engine, dbp: exact ? exact.jawi : null, first: cards[0] || null });
    if ((i + 1) % 20 === 0) {
      process.stderr.write(`  ${i + 1}/${WORDS.length}\n`);
      fs.writeFileSync(path.join(__dirname, 'dbp-results.json'), JSON.stringify(results, null, 2), 'utf8');
    }
    await new Promise(r => setTimeout(r, 100));
  }

  fs.writeFileSync(path.join(__dirname, 'dbp-results.json'), JSON.stringify(results, null, 2), 'utf8');

  const mismatches = results.filter(r => r.dbp && normalize(r.engine) !== normalize(r.dbp));
  console.log(`\n${results.length} kata · ${results.filter(r => r.dbp).length} ada entri · ${mismatches.length} beza\n`);
  for (const r of mismatches) {
    console.log(`${r.word.padEnd(18)} enjin: ${r.engine.padEnd(16)} DBP: ${r.dbp}`);
  }
  const missing = results.filter(r => !r.dbp);
  console.log(`\nTiada padanan tepat: ${missing.map(r => r.word).join(', ')}`);
}

main().catch(e => { console.error(e); process.exit(1); });
