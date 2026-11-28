const path = require('path');
const words = [
  'malaikat','akhirat','solat','sembahyang','masjid','surau','kitab','allah','muhammad',
  'nabi','rasul','ijazah','ilmiah','ulama','ulamak','hikmat','kalam','iman','islam',
  'ihsan','takwa','doa','fitrah','umat','sedekah','haji','umrah','puasa','ramadan',
  'syawal','aidilfitri','aidiladha','kurban','korban','akikah','nikah','talak','rujuk',
  'wuduk','azan','imam','khatib','bilal','surah','ayat','hadis','sunnah','wajib',
  'sunat','haram','halal','makruh','syukur','sabar','tawakal','ikhlas','amanah','adab',
  'akhlak','ilmu','hikmah','falsafah','mantik','alam','insan','jin','syaitan','iblis',
  'nafsu','roh','nyawa','kubur','syurga','neraka','hisab','sirat','mahsyar','kiamat',
  'barzakh','jibril','mikail','izrail','israfil','izin','kafir','ghaib','loghat','kiamat',
  'israk','mikraj','hijrah','syarak','syariat','fatwa','hukum','hakim','adil','zalim',
  'sabar','syukur','taubat','istighfar','selawat','salam','assalamualaikum','bismillah',
  'alhamdulillah','insyaallah','subhanallah','masyaallah','astaghfirullah'
];
const BASE = 'https://ebayt.muip.gov.my/jawi/libjawi.php';
const H = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36' };
const cp = s => [...s].map(c => c.codePointAt(0).toString(16)).join(' ');

(async () => {
  const out = [];
  for (const w of words) {
    let j = null;
    for (let k = 0; k < 3 && j === null; k++) {
      try {
        const res = await fetch(BASE + '?rumi=' + encodeURIComponent(w), { headers: H });
        j = await res.json();
      } catch (e) { await new Promise(r => setTimeout(r, 500)); }
    }
    const jawi = (j && j.jawi) || '';
    out.push({ word: w, jawi });
    console.log(`${w.padEnd(18)} ${jawi}`);
    await new Promise(r => setTimeout(r, 110));
  }
  require('fs').writeFileSync(path.join(__dirname, 'muip-special.json'), JSON.stringify(out, null, 2), 'utf8');
})();
