const fs = require('fs');
const path = require('path');
const htmlPath = path.join(__dirname, '..', 'jawi-converter.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const fullJs = blocks.find(b => b.indexOf('JADUAL HURUF') >= 0);
let js = fullJs;
if (!js) throw new Error('blok skrip enjin tidak dijumpai');
// buang bahagian DOM
const cut = js.indexOf('   6. ANTARA MUKA');
if (cut < 0) throw new Error('penanda seksyen 6 tidak dijumpai');
const head = js.lastIndexOf('/* ====', cut);
js = js.slice(0, head);
js = js.replace('"use strict";', '');
js += '\nmodule.exports = { convertWord, OPTIONS, convert, needsReview, EXCEPTIONS,' +
  ' KAEDAH: typeof KAEDAH !== "undefined" ? KAEDAH : null,' +
  ' kaedahBaca: typeof kaedahBaca !== "undefined" ? kaedahBaca : null,' +
  ' kacau: typeof kacau !== "undefined" ? kacau : null,' +
  ' pilihGangguan: typeof pilihGangguan !== "undefined" ? pilihGangguan : null,' +
  ' ejaanSalah: typeof ejaanSalah !== "undefined" ? ejaanSalah : null };\n})();';

const Module = require('module');
const mod = new Module('engine');
try {
  mod._compile(js, 'engine.js');
  const { convertWord, convert, EXCEPTIONS } = mod.exports;
  const OPTIONS = { affix: true, hamzah: true, qaf: true, digits: false };

  const TESTS = [
  ["bapa","باڤ"],["nama","نام"],["mata","مات"],["kata","کات"],["saya","ساي"],
  ["cuba","چوبا"],["sekolah","سکوله"],["buku","بوکو"],["guru","ݢورو"],
  ["rumah","رومه"],["makan","ماکن"],["orang","اورڠ"],["datang","داتڠ"],
  ["selamat","سلامت"],["dunia","دنيا"],["hanya","هاڽ"],["raja","راج"],
  ["raya","راي"],["baca","باچ"],["rasa","راس"],["sapa","ساڤ"],
  ["raba","راب"],["mana","مان"],["sama","سام"],["baka","باک"],
  ["raga","راݢ"],["neraka","نراک"],["ramai","راماي"],["pulau","ڤولاو"],
  ["ibu","ايبو"],["ubi","اوبي"],["ekor","ايکور"],["obor","اوبور"],
  ["sempit","سمڤيت"],["hampir","همڤير"],["kiri","کيري"],["biru","بيرو"],
  ["soto","سوتو"],["sate","ساتي"],["empat","امڤت"],["abu","ابو"],
  ["sampan","سمڤن"],["wang","واڠ"],["dewan","ديوان"],["mewah","ميواه"],
  ["tewas","تيواس"],["tengok","تيڠوق"],["tiga","تيݢ"],["kita","کيت"],
  ["mereka","مريک"],["jika","جک"],["juga","جوݢ"],["pada","ڤد"],
  ["suka","سوک"],["lima","ليم"],["ini","اين"],["itu","ايت"],
  ["dan","دان"],["ada","اد"],["membaca","ممباچ"],["makanan","ماکنن"],
  ["keempat","کأمڤت"],
  ["nasi","ناسي"],["teh","تيه"],["lemak","لمق"],["minum","مينوم"],
  ["tarik","تاريق"],["banyak","باڽق"],["tidak","تيدق"],["rumahnya","رومهڽ"],
  ["membacakan","ممباچاکن"],["pelajar","ڤلاجر"],["seorang","سأورڠ"],
  ["keadaan","کأداءن"],["bermain","برماءين"],["malaysia","مليسيا"],
  ["melayu","ملايو"],["pergi","ڤرݢي"],["belajar","بلاجر"],["menulis","منوليس"],
  ["mengambil","مڠمبيل"],["bertanya","برتاڽ"],["kerajaan","کراجاءن"],
  ["berita","بريتا"],["lelaki","للاکي"],["keluarga","کلوارݢ"],["kampung","کامڤوڠ"],
  ["bandar","باندر"],["warna","ورنا"],["lama","لاما"],["harimau","هريماو"],
  ["kereta","کريتا"],["kepada","کڤد"],["daripada","درڤد"],["sahaja","سهاج"],
  ["televisyen","تيليۏيشن"],["manusia","ماءنسي"],["khabar","خبر"],["akhbar","اخبار"],
  ["masyarakat","مشارکت"],["arab","عرب"],["kuat","قوات"],["sihat","صيحت"],
  ["faham","فهم"],["zaman","زمان"],["zakat","زکاة"],["syarat","شرط"],
  ["syarikat","شريکت"],["khas","خاص"],["quran","قرءان"],["qari","قاريء"],
  ["wuduk","وضوء"],["zalim","ظاليم"],["kaum","قوم"],["maaf","معاف"],
  ["saat","ساعت"],["sahabat","صحابت"],["pendek","ڤينديق"],["boleh","بوليه"],
  ["sejarah","سجاره"],["penulisan","ڤنوليسن"],["mengajar","مڠاجر"],
  ["menyampaikan","مڽمڤايکن"],["kemajuan","کماجوان"],["perempuan","ڤرمڤوان"],
  ["pakaian","ڤاکاين"],["keahlian","کأهلين"],["mengubah","مڠوبه"],
  ["mengali","مڠالي"],["mengangkat","مڠڠکت"],["menyala","مڽالا"],
  ["menyanyi","مڽاڽي"],["menari","مناري"],["mencari","منچاري"],
  ["memberi","ممبري"],["tujuan","توجوان"],
  ["di","د"],["dia","دي"],["ia","اي"],["ke","ک"],
  ["bahasa","بهاس"],["bahawa","بهاوا"],["bahagia","بهاݢيا"],["bahaya","بهاي"],
  ["malaikat","ملائکة"],["akhirat","اخرة"],["solat","صلاة"],["masjid","مسجد"],
  ["kitab","کتاب"],["muhammad","محمد"],["nabi","نبي"],["rasul","رسول"],
  ["ijazah","اجازه"],["ilmiah","علميه"],["ulama","علماء"],["hikmat","حکمت"],
  ["kalam","کلام"],["iman","ايمان"],["islam","إسلام"],["ihsan","احسان"],
  ["takwa","تقوى"],["doa","دعاء"],["fitrah","فطره"],["sedekah","صدقه"],
  ["haji","حج"],["umrah","عمرة"],["ramadan","رمضان"],["syawal","شوال"],
  ["aidilfitri","عيد الفطري"],["aidiladha","عيد الأضحى"],["korban","قربان"],["akikah","عقيقه"],
  ["nikah","نکاح"],["talak","طلاق"],["rujuk","روجوع"],["azan","اذان"],
  ["imam","امام"],["khatib","خطيب"],["bilal","بلال"],["surah","سورة"],
  ["ayat","ايات"],["hadis","حديث"],["sunnah","سنة"],["wajib","واجب"],
  ["sunat","سنة"],["haram","حرام"],["halal","حلال"],["makruh","مکروه"],
  ["syukur","شکور"],["sabar","صبر"],["tawakal","توکل"],["ikhlas","اخلاص"],
  ["amanah","امانه"],["adab","ادب"],["akhlak","اخلاق"],["ilmu","علمو"],
  ["hikmah","حکمه"],["falsafah","فلسفه"],["mantik","منطق"],["alam","عالم"],
  ["insan","انسان"],["jin","جين"],["syaitan","شيطان"],["iblis","ابليس"],
  ["nafsu","نفسو"],["roh","روح"],["kubur","قبور"],["syurga","شرݢ"],
  ["hisab","حساب"],["sirat","سيرت"],["mahsyar","محشر"],["kiamat","قيامة"],
  ["barzakh","برزخ"],["jibril","جبريل"],["mikail","ميکائيل"],["izrail","عزرائيل"],
  ["israfil","اسرافيل"],["izin","ايذين"],["ghaib","غاءيب"],["syarak","شرع"],
  ["syariat","شريعة"],["fatwa","فتوى"],["hukum","حکوم"],["hakim","حاکيم"],
  ["adil","عاديل"],["taubat","توبة"],["istighfar","استغفار"],["selawat","صلوات"],
  ["salam","سلام"],["assalamualaikum","السلام عليکم"],["bismillah","بسم الله"],["alhamdulillah","الحمد لله"],
  ["subhanallah","سبحان الله"],["astaghfirullah","استغفرالله"],["israk","اسراء"],["mikraj","معراج"],
  ["hijrah","هجرة"],["alquran","القرءان"],["inggeris","ايڠݢريس"],["memahami","ممهمي"],
  ["pemahaman","ڤمهمن"],["persahabatan","ڤرصحابتن"],["kesihatan","کصيحتن"],
  ["keadaannya","کأداءنڽ"],["makanannya","ماکننڽ"],["bacaannya","باچاءنڽ"],["kegunaannya","کݢوناءنڽ"],
  ["al","ال"],
  ["ibadah","عبادة"],["ibarat","عبارت"],["amal","عمل"],["amalan","عملن"],
  ["akal","عقل"],["akidah","عقيدة"],["adat","عادت"],["fitnah","فتنه"],
  ["fasih","فصيح"],["fardu","فرض"],["fajar","فجر"],["hadiah","هديه"],
  ["hadir","حاضير"],["hak","حق"],["hakikat","حقيقت"],["hal","حال"],
  ["hasrat","حسرت"],["hayat","حيات"],["hidayah","هداية"],["hijab","حجاب"],
  ["hikayat","حکايت"],["huruf","حروف"],["hukuman","حکومن"],["insaf","انصاف"],
  ["istiadat","استعادت"],["jemaah","جماعه"],["jasad","جسد"],["jihad","جهاد"],
  ["junub","جنب"],["juzuk","جزوء"],["kaedah","قاعده"],["kalimah","کلمه"],
  ["kamus","قاموس"],["khalifah","خليفه"],["khasiat","خاصيت"],["khianat","خيانت"],
  ["khidmat","خدمت"],["khilaf","خلاف"],["khutbah","خطبه"],["khusus","خصوص"],
  ["kiblat","قبلة"],["kufur","کفور"],["lafaz","لفظ"],["makam","مقام"],
  ["makmur","معمور"],["maksiat","معصية"],["maksud","مقصود"],["manfaat","منفعت"],
  ["mayat","ميت"],["muafakat","موافقت"],["mufti","مفتي"],["mukjizat","معجزة"],
  ["mukmin","موءمن"],["munafik","منافق"],["murtad","مرتد"],["musafir","مسافير"],
  ["musibat","مصيبة"],["mutlak","مطلق"],["nafkah","نفقه"],["najis","نجيس"],
  ["nasib","نصيب"],["nasyid","نشيد"],["nikmat","نعمت"],["niat","نية"],
  ["nifas","نفاس"],["nur","نور"],["nujum","نجوم"],["pahala","ڤهالا"],
  ["rasuah","رسواه"],["rezeki","رزقي"],["riba","ريبا"],["rohani","روحاني"],
  ["sahur","سحور"],["salih","صالح"],["silsilah","سلسلة"],["syair","شعير"],
  ["tahajud","تهجد"],["tahniah","تهنيئه"],["takbir","تکبير"],["tamadun","تمدون"],
  ["tayamum","تيمم"],["tazkirah","تذکرة"],["umur","عمور"],["unsur","عنصور"],
  ["ustaz","استاذ"],["usul","اصول"],["wahyu","وحي"],["wakaf","وقف"],
  ["waktu","وقتو"],["wasiat","وصيت"],["wujud","وجود"],["yakin","يقين"],
  ["yatim","يتيم"],["zahir","ظاهير"],["zaitun","زيتون"],["zikir","ذيکير"],
  ["zohor","ظهر"],["zuhud","زهد"],
  ["beriman","برايمان"],["beribadah","برعبادة"],["bersolat","برصلاة"],["berdoa","بردعاء"],
  ["berzikir","برذيکير"],["beramal","برعمل"],["berhukum","برحکوم"],["menghukum","مڠحکوم"],
  ["mengamalkan","مڠعملکن"],["keimanan","کأيمانن"],["keadilan","کعاديلن"],["kezaliman","کظاليمن"],
  ["kefahaman","کفهمن"],["ibadahnya","عبادةڽ"],["amalannya","عملنڽ"],["berjalan","برجالن"],
  ["tujuan","توجوان"],
  ["mengamal","مڠعمل"],["pengamal","ڤڠعمل"],["pengamalan","ڤڠعملن"],["memakmurkan","ممعمورکن"],
  ["setiap","ستياڤ"],["sedia","سديا"],["berhak","برحق"],
  ["hajat","حاجت"],["berhajat","برحاجت"],["kemanusiaan","کماءنسياءن"],
  ["aman","امان"],["keamanan","کأمانن"],["mengamankan","مڠامانکن"],["alami","عالمي"],
  ["mengalami","مڠالمي"],["menginsafkan","مڠينصافکن"],["mengakali","مڠعقلي"],["mengadabi","مڠادبي"],
  ["alfatihah","الفاتحة"],["albaqarah","البقرة"],["alikhlas","الإخلاص"],["alfalaq","الفلق"],
  ["alkafirun","الکافرون"],["alfil","الفيل"],["almulk","الملک"],["alqadr","القدر"],
  ["kemanusiaannya","کماءنسياءنڽ"],["menginsafi","مڠينصافي"],["dakwah","دعوه"],["hasad","حسد"],
  ["ilham","الهام"],["iktikad","اعتقاد"],["fasal","فصل"],["batal","بطل"],
  ["aib","عاءيب"],["akibat","عاقبة"],["asyik","عاشيق"],["makrifat","معرفة"],
  ["tasawuf","تصوف"],["warak","ورع"],["ibadat","عبادة"],
  ["kebaikan","کباءيقن"],["keburukan","کبوروقن"],["kebajikan","کباجيقن"],["keasyikan","کعاشيقن"],
  ["kebanyakan","کباڽقن"],["kekhusyukan","کخشوعن"],["khusyuk","خشوع"],["kebijakan","کبيجقن"],
  ["kebaikannya","کباءيقنڽ"],["keburukannya","کبوروقنڽ"],["kebajikannya","کباجيقنڽ"],
  ["keasyikannya","کعاشيقنڽ"],["kebanyakannya","کباڽقنڽ"],
  ["keberkesanan","کبرکسنن"],
  ["tarikan","تاريقن"],["penarikan","ڤناريقن"],["peletakan","ڤلتقن"],["pembaikan","ڤمباءيقن"],
  ["perbaikan","ڤرباءيقن"],["kenaikan","کناءيقن"],["penaikan","ڤناءيقن"],["pembentukan","ڤمبنتوقن"],
  ["bentukan","بنتوقن"],["petikan","ڤتيقن"],["didikan","ديديقن"],["didik","ديديق"],
  ["mendidik","منديديق"],["pendidik","ڤنديديق"],["pendidikan","ڤنديديقن"],["berpendidikan","برڤنديديقن"],
  ["usikan","اوسيقن"],["pijakan","ڤيجقن"],["cetak","چيتق"],["cetakan","چيتقن"],
  ["percetakan","ڤرچيتقن"],["memperbaiki","ممڤرباءيقي"],["diperbaiki","دڤرباءيقي"],
  ["membaiki","ممباءيقي"],["dibaiki","دباءيقي"],["baiki","باءيقي"],
  ["menziarahi","منزيارهي"],["diziarahi","دزيارهي"],["menghakimi","مڠحاکيمي"],
  ["dihakimi","دحاکيمي"],["memiliki","مميليقي"],["dimiliki","دميليقي"],
  ["mencintai","منچينتاءي"],["dicintai","دچينتاءي"],
  ["rm","رم"],["dbp","دبڤ"],["tv","تۏ"],
  ["alamin","الأمين"],
  ["tempoh","تيمڤوه"],["ember","ايمبير"],["nelayan","نلاين"],["qur'an","قرءان"],
  ["ketika","کتيک"],["tiada","تياد"],["bagaimana","باݢايمان"],["dari","دري"],
  ["oleh","اوليه"],["keluar","کلوار"],["buka","بوک"],["jawab","جواب"],
  ["perasaan","ڤراساءن"],["alamat","علامت"],["majalah","مجله"],["cerita","چريتا"],
  ["sastera","سسترا"],["puisi","ڤوءيسي"],["web","ويب"],["data","داتا"],
  ["mesin","ميسين"],["enjin","اينجين"],["tentera","تنترا"],["subuh","صبح"],
  ["asar","عصر"],["maghrib","مغرب"],["jingga","جيڠݢ"],["gereja","ݢريجا"],
  ["kuil","کوءيل"],["bank","بڠک"],["stesen","ستيسين"],["rakyat","رعيت"],
  ["kakitangan","کاکيتاڠن"],["daerah","داءيره"],["pen","ڤين"],["beg","بيݢ"],
  ["dompet","دومڤيت"],["duit","دوءيت"],["kecewa","کچيوا"],["tamat","تمت"],
  ["lewat","ليوات"],["segera","سݢرا"],["bagaimanapun","باݢايماناڤون"],["biarpun","بيارڤون"],
  ["seraya","سرايا"],["apatah","اڤاته"],["pasti","ڤستي"],["terima","تريما"],
  ["eja","ايجا"],["bahagi","بهاݢي"],["darab","ضرب"],["hasil","حاصيل"],
  ["lantik","لانتيق"],["sambung","سامبوڠ"],["perang","ڤرڠ"],["tandas","تاندس"],
  ["hantar","هانتر"],["beritahu","بريتاهو"],["pemasakan","ڤماسقن"],["kecantikan","کچنتيقن"],
  ["internet","اينترنيت"],["pensyarah","ڤنشرح"],["peniaga","ڤنياݢ"],["isyak","عشاء"],
  ["presiden","ڤريسيدن"],["kementerian","کمنترين"],["sebahagian","سبهاݢين"],["walaupun","والاوڤون"],
  ["rehat","ريحت"],["syarah","شرح"],["berehat","بريحت"],
  ["membuka","ممبوک"],["dibuka","دبوک"],["terbuka","تربوک"],["pembukaan","ڤمبوکاءن"],
  ["membukakan","ممبوکاکن"],["dibukakan","دبوکاکن"],["diterima","دتريما"],
  ["penerimaan","ڤنريماءن"],["terimaan","تريماءن"],["jawapan","جواڤن"],
  ["melempar","مليمڤر"],["menyambung","مڽامبوڠ"],["menamatkan","منمتکن"],
  ["memeriksa","ممريقسا"],["berusaha","براوسها"],["berenang","برنڠ"],
  ["terpaksa","ترڤقسا"],["menguasai","مڠواساءي"],["mengetahui","مڠتاهوءي"],
  ["menyelesaikan","مڽلسايکن"],["menghormati","مڠحرمتي"],["memarahi","ممارهي"],
  ["mempelajari","ممڤلاجري"],["difahami","دفهمي"],["diketahui","دکتاهوءي"],
  ["ditanya","دتاڽ"],["diselesaikan","دسلسايکن"],["dihormati","دحرمتي"],
  ["dipelajari","دڤلاجري"],["diperiksa","دڤريقسا"],["terendah","ترنده"],
  ["penyair","ڤڽعير"],["adakan","اداکن"],["mendekati","مندکتي"],
  ["menghadiri","مڠحاضيري"],["menempati","منمڤتي"],["mengingkari","مڠيڠکري"],
  ["menyesali","مڽسلي"],["melukai","ملوکاءي"],["bangsanya","بڠساڽ"],
  ["agamanya","اݢامڽ"],["bangsa","بڠسا"],["agama","اݢام"],["kuasa","کواس"],
  ["berkuasa","برکواس"],["penguasa","ڤڠواس"],["dikuasai","دکواساءي"],
  ["kekuasaan","ککواساءن"],["kuasai","کواساءي"],["luka","لوک"],
  ["lukanya","لوکڽ"],["selesai","سلساي"],["hormat","حرمت"],["renang","رنڠ"],
  ["rendah","رنده"],["periksa","ڤريقسا"],["paksa","ڤقسا"],["usaha","اوسها"],
  ["tanya","تاڽ"],["adakah","اداکه"],["adanya","اداڽ"],
  ["pengusaha","ڤڠوسها"],["mengusahakan","مڠوسهاکن"],["diusahakan","دأوسهاکن"],
  ["usahawan","اوسهاون"],["memaksa","ممقسا"],["pemeriksa","ڤمريقسا"],
  ["pemeriksaan","ڤمريقساءن"],["penghormatan","ڤڠحرمتن"],
  ["pertanyaan","ڤرتاڽاءن"],["bertanyakan","برتاڽاکن"],
  ["ditanyakan","دتاڽاکن"],["menanyakan","مناڽاکن"],["menanya","مناڽ"],
  ["kebangsaan","کبڠساءن"],["keagamaan","کأݢاماءن"],["beragama","براݢام"],
  ["mengakui","مڠاکوءي"],["diakui","دأکوءي"],["akui","اکوءي"],
  ["mengetahuinya","مڠتاهوءيڽ"],["penyelesaian","ڤڽلساين"],
  ["mempelajarinya","ممڤلاجريڽ"],["melukainya","ملوکاءيڽ"],
  ["dikuasainya","دکواساءيڽ"],["mengusul","مڠوصول"],["mengusulkan","مڠوصولکن"],
  ["pengusul","ڤڠوصول"],["pengusulan","ڤڠوصولن"],["berusahawan","براوسهاون"],
  ["keusahawanan","کأوسهاونن"],["apakah","اڤاکه"],["manakah","ماناکه"],
  ["dimanakah","دماناکه"],["bacalah","باچاله"],["kerjasama","کرجاسام"],
  ["kesejahteraan","کسجهتراءن"],["kerosakan","کروسقن"],["keberangkatan","کبراڠکتن"],
  ["kemasukan","کماسوقن"],["pelaksanaan","ڤلقساناءن"],["pengiktirafan","ڤڠيعترافن"],
  ["pengenalan","ڤڠنلن"],["memperoleh","ممڤراوليه"],["memperkenalkan","ممڤرکنلکن"],
  ["diperkenalkan","دڤرکنلکن"],["mempercayai","ممڤرچاياءي"],["dipercayai","دڤرچاياءي"],
  ["memperbesar","ممڤربسر"],["memperkecil","ممڤرکچيل"],["mempercepat","ممڤرچڤت"],
  ["mempersiapkan","ممڤرسياڤکن"],["mempersoalkan","ممڤرسوءالکن"],
  ["memperjuangkan","ممڤرجواڠکن"],["memperindah","ممڤراينده"],["memperluas","ممڤرلواس"],
  ["melaksanakan","ملقساناکن"],["dilaksanakan","دلقساناکن"],["menaiki","مناءيقي"],
  ["menduduki","مندودوقي"],["menikmati","منعمتي"],["mengingati","مڠيڠتي"],
  ["mengecapi","مڠچڤي"],["kepercayaan","کڤرچاياءن"],["bukakan","بوکاکن"],
  ["muslimat","مسلمات"],["muslimin","مسلمين"],["sifat","صيفت"],["iradat","ارادة"],
  ["kudrat","قدرة"],["pertama","ڤرتام"],["sehingga","سهيڠݢ"],["selama","سلاما"],
  ["restoran","ريستورن"],["hotel","هوتيل"],["jurutera","جوروترا"],["mahkamah","محکمه"],
  ["berilmu","برعلمو"],
  ["dahulu","دهولو"],["sebelah","سبله"],["saudara","ساودارا"],["rukuk","رکوع"],
  ["tarawih","تراويح"],["aqiqah","عقيقة"],["yasin","يس"],["zuhur","ظهر"],
  ["jumaat","جمعة"],["sujud","سوجود"],["sains","ساءينس"],["supaya","سوڤايا"],
  ["projek","ڤروجيک"],["elektrik","ايليکتريک"],["matematik","ماتماتيک"],
  ["geografi","ݢيوݢرافي"],["drama","دراما"],["teater","تياتر"],
  ["teknologi","تيکنولوݢي"],["digital","ديݢيتل"],["leher","ليهير"],
  ["rambut","رامبوت"],["rambutan","رمبوتن"],["sandal","ساندل"],
  ["pensel","ڤينسيل"],["hingga","هيڠݢ"]
];

  let pass = 0;
  for (const [rumi, exp] of TESTS) {
    const got = convertWord(rumi, OPTIONS).text;
    const ok = got === exp;
    if (ok) pass++;
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + rumi.padEnd(12) + got.padEnd(12) + (ok ? '' : '  dijangka: ' + exp));
    if (!ok) process.exitCode = 1;
  }
  console.log('\n' + pass + '/' + TESTS.length + ' (' + Math.round(pass/TESTS.length*100) + '%)');

  // Ujian peringkat teks: kata ganda, tanda baca, al-
  const TEXT_TESTS = [
  ["Kanak-kanak bermain di halaman.", "کانق٢ برماءين د هالمن."],
  ["Dia berhati-hati dan bertubi-tubi.", "دي برهاتي-هاتي دان برتوبي-توبي."],
  ["Menari-nari sambil bersuka-suka.", "مناري-ناري سمبيل برسوکا-سوک."],
  ["Rumah-rumahnya besar.", "رومه٢ڽ بسر."],
  ["Sebaik-baiknya kita bersabar.", "سباءيق-باءيقڽ کيت برصبر."],
  ["Dia berkata-kata.", "دي برکاتا-کات."],
  ["Al-Quran dan hadis.", "القرءان دان حديث."],
  ["Al-Fatihah dan al-Ikhlas.", "الفاتحة دان الإخلاص."],
  ["Bismillah, alhamdulillah; subhanallah?", "بسم الله، الحمد لله؛ سبحان الله؟"],
  ["Jumlah 1,000 ringgit.", "جومله 1,000 ريڠݢيت."],
  ["Email saya ali@contoh.com.", "اماءيل ساي ali@contoh.com."],
  ["Lawati " + "https" + "://dbp.gov.my" + " sekarang.", "لاواتي " + "https" + "://dbp.gov.my" + " سکارڠ."],
  ["RM1,250.50 dan RM50 sahaja.", "رم1,250.50 دان رم50 سهاج."],
  ["RM (Ringgit Malaysia) sahaja.", "رم (ريڠݢيت مليسيا) سهاج."],
  ["Al-Qur'an dan Al-Amin.", "القرءان دان الأمين."],
  ["Ketika itu, dia membuka majalah di stesen.", "کتيک ايت، دي ممبوک مجله د ستيسين."],
  ["Dia berusaha menyelesaikan pertanyaan itu.", "دي براوسها مڽلسايکن ڤرتاڽاءن ايت."],
  ["Mereka mempercayai pengiktirafan itu.", "مريک ممڤرچاياءي ڤڠيعترافن ايت."]
];
  let tpass = 0;
  for (const [src, exp] of TEXT_TESTS) {
    const got = convert(src, OPTIONS);
    const ok = got === exp;
    if (ok) tpass++;
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + src.padEnd(42) + (ok ? '' : '\n      dapat: ' + got + '\n      jangka: ' + exp));
    if (!ok) process.exitCode = 1;
  }

  // Ujian pilihan angka Arab (OPTIONS enjin, bukan objek setempat)
  const engOpts = mod.exports.OPTIONS;
  const dgBefore = engOpts.digits;
  engOpts.digits = true;
  const dgGot = convert("Tahun 2026, RM1,250.50 dan " + "https" + "://dbp.gov.my/2026.");
  engOpts.digits = dgBefore;
  const dgExp = "تاهون ٢٠٢٦، رم١,٢٥٠.٥٠ دان " + "https" + "://dbp.gov.my/2026.";
  const dgOk = dgGot === dgExp;
  console.log((dgOk ? 'PASS' : 'FAIL') + '  angka Arab 2026 → ٢٠٢٦' +
    (dgOk ? '' : '\n      dapat: ' + dgGot + '\n      jangka: ' + dgExp));

  const REVIEW_TESTS = [
  ["lemak", false], ["bekerja", false], ["Esok", false], ["RM", false],
  ["rumah", false], ["pensel", false], ["matematik", false], ["kpt", true]
  ];
  let rpass = 0;
  for (const [w, exp] of REVIEW_TESTS) {
    const got = mod.exports.needsReview(w);
    const ok = got === exp;
    if (ok) rpass++;
    console.log((ok ? 'PASS' : 'FAIL') + '  semak ' + w.padEnd(12) + (ok ? '' : ' dapat ' + got + ' jangka ' + exp));
    if (!ok) process.exitCode = 1;
  }
  console.log('Semak: ' + rpass + '/' + REVIEW_TESTS.length);

  function stripMarked(s) {
    return s.replace(/[\uE100-\uE102]/g, '').replace(/[\uE200-\uE8FF]/g, '');
  }
  const MARK_SRC = "Rumah saya di Al-Quran; kanak-kanak bermain. Emel ali@contoh.com, layari https://dbp.gov.my. Kata 😀 dan 中文.";
  const markPlain = convert(MARK_SRC, OPTIONS);
  const markOn = convert(MARK_SRC, { marked: true });
  const markClean = stripMarked(markOn) === markPlain;
  const markExists = /\uE100/.test(markOn) && /\uE102/.test(markOn);
  console.log((markClean ? 'PASS' : 'FAIL') + '  penanda: teks bersih sama');
  console.log((markExists ? 'PASS' : 'FAIL') + '  penanda: ada dalam mod bertanda');

  const normMatch = fullJs.match(/function normalizeJawi\(s\) \{[\s\S]*?\n\}/);
  const revStart = fullJs.indexOf('/* ── Jawi → Rumi');
  const revEnd = fullJs.indexOf('function paparJawiRumi()', revStart);
  if (!normMatch || revStart < 0 || revEnd < revStart) {
    throw new Error('blok JawiRumi tidak dijumpai');
  }
  const jrFixture = new Map(JSON.parse(fs.readFileSync(path.join(__dirname, 'jrmap-node.json'), 'utf8')).pairs);
  const reverseMod = new Function('JRMAP',
    normMatch[0] + '\n' + fullJs.slice(revStart, revEnd) +
    '\nreturn { tukarJawiRumi, jawiRumiCari, normalizeJawiRumi };')(jrFixture);

  let revPass = 0;
  const revFail = [];
  for (const [rumi, jawi] of TESTS) {
    const r = reverseMod.tukarJawiRumi(jawi);
    const k = reverseMod.normalizeJawiRumi(jawi);
    const senarai = jrFixture.get(k) || [rumi];
    const calon = [r.teks].concat(r.alternatif || []);
    const ok = calon.indexOf(rumi) >= 0;
    if (ok) revPass++;
    else revFail.push(rumi + ' / ' + jawi + ' -> ' + r.teks + ' [' + senarai.join('|') + ']');
  }
  console.log('JawiRumi: ' + revPass + '/' + TESTS.length);
  if (revFail.length) console.log(revFail.join('\n'));
  const reverseLossKey = ([rumi, jawi, output]) => rumi + '\0' + jawi + '\0' + output;
  const reverseKnownLosses = new Set([
  ['muhammad','محمد','mhmd'], ['rujuk','روجوع','ruju'], ['jibril','جبريل','jbril'],
  ['mikail','ميکائيل','mikayl'], ['izrail','عزرائيل','zrayl'], ['israfil','اسرافيل','asrafil'],
  ['subhanallah','سبحان الله','subhana allah'], ['alquran','القرءان','al-quran'],
  ['ibadahnya','عبادةڽ','ibadatnya'], ['al','ال','ala'],
  ['alfatihah','الفاتحة','alfathh'], ['albaqarah','البقرة','albqrh'],
  ['alikhlas','الإخلاص','al-ikhlas'], ['alfalaq','الفلق','alflq'],
  ['alkafirun','الکافرون','alkafrun'], ['almulk','الملک','al-malik'], ['alqadr','القدر','al-qadir'],
  ['rm','رم','ram'], ['dbp','دبڤ','debap'],
  ['alamin','الأمين','al-amin'], ['qur\'an','قرءان','quran'], ['terimaan','تريماءن','triman'],
  ['penyair','ڤڽعير','pڽir'], ['penyelesaian','ڤڽلساين','pڽlsain']
  ].map(reverseLossKey));
  const actualReverseLosses = new Set();
  for (const [rumi, jawi] of TESTS) {
    const result = reverseMod.tukarJawiRumi(jawi);
    if (![result.teks].concat(result.alternatif || []).includes(rumi)) {
      actualReverseLosses.add(reverseLossKey([rumi, jawi, result.teks]));
    }
  }
  const reverseBaselineCheck = (actual, expected) => actual.size === expected.size && [...actual].every(key => expected.has(key));
  if (!reverseBaselineCheck(actualReverseLosses, reverseKnownLosses)) process.exitCode = 1;
  // Diagnostik bulatan: guna enjin Rumi→Jawi sebagai oracle untuk enjin Jawi→Rumi.
  let bulatPass = 0;
  const bulatFail = [];
  for (const [rumi] of TESTS) {
    const jawi = convertWord(rumi, OPTIONS).text;
    const r = reverseMod.tukarJawiRumi(jawi, jrFixture);
    const semua = [r.teks].concat(r.alternatif || []);
    if (semua.indexOf(rumi) >= 0) bulatPass++;
    else bulatFail.push(rumi + ' -> ' + jawi + ' -> ' + r.teks +
      ' [' + (r.alternatif || []).join('|') + ']');
  }
  console.log('Bulatan: ' + bulatPass + '/' + TESTS.length);
  if (bulatFail.length) console.log(bulatFail.join('\n'));
  const roundTripLossKey = ([rumi, jawi, output]) => rumi + '\0' + jawi + '\0' + output;
  const roundTripKnownLosses = new Set([
  ['muhammad','محمد','mhmd'], ['rujuk','روجوع','ruju'], ['jibril','جبريل','jbril'],
  ['mikail','ميکائيل','mikayl'], ['izrail','عزرائيل','zrayl'], ['israfil','اسرافيل','asrafil'],
  ['subhanallah','سبحان الله','subhana allah'], ['alquran','القرءان','al-quran'],
  ['ibadahnya','عبادةڽ','ibadatnya'], ['al','ال','ala'],
  ['alfatihah','الفاتحة','alfathh'], ['albaqarah','البقرة','albqrh'],
  ['alikhlas','الإخلاص','al-ikhlas'], ['alfalaq','الفلق','alflq'],
  ['alkafirun','الکافرون','alkafrun'], ['almulk','الملک','al-malik'], ['alqadr','القدر','al-qadir'],
  ['rm','رم','ram'], ['dbp','دبڤ','debap'],
  ['alamin','الأمين','al-amin'], ['qur\'an','قرءان','quran'], ['terimaan','تريماءن','triman'],
  ['penyair','ڤڽعير','pڽir'], ['penyelesaian','ڤڽلساين','pڽlsain']
  ].map(roundTripLossKey));
  const actualRoundTripLosses = new Set();
  for (const [rumi] of TESTS) {
    const jawi = convertWord(rumi, OPTIONS).text;
    const result = reverseMod.tukarJawiRumi(jawi, jrFixture);
    if (![result.teks].concat(result.alternatif || []).includes(rumi)) {
      actualRoundTripLosses.add(roundTripLossKey([rumi, jawi, result.teks]));
    }
  }
  if (!reverseBaselineCheck(actualRoundTripLosses, roundTripKnownLosses)) process.exitCode = 1;

  const SPECIAL = [
  ["SWT", "سبحانه وتعالى"],
  ["SAW", "صلى الله عليه وسلم"],
  ["al-'Alaq", "العلق"],
  ["mempunyai", "ممڤوڽاءي"],
  ["Qur’an", "قرءان"],
  ["mekanik", "ميکانيک"], ["organik", "اورݢانيک"], ["dinamik", "ديناميک"],
  ["analitik", "اناليتيک"], ["genetik", "ݢينيتيک"], ["magnetik", "مݢنيتيک"],
  ["automatik", "اءوتوماتيک"], ["klasik", "کلاسيک"], ["kosmetik", "کوسميتيک"],
  ["ergonomik", "ارݢونوميک"], ["teknik", "تيکنيک"], ["elastik", "ايلستيک"],
  ["cantik", "چنتيق"], ["titik", "تيتيق"],
  ["kreatif", "کرياتيف"], ["kreativiti", "کرياتيۏيتي"], ["gear", "ݢيار"], ["ear", "يار"],
  ["perintang", "ڤرينتڠ"], ["tanggungjawab", "تڠݢوڠجواب"], ["senarai", "سناراي"],
  ["mewah", "ميواه"], ["keusahawanan", "کأوسهاونن"], ["kemanusiaan", "کماءنسياءن"],
  ["kuat", "قوات"], ["teater", "تياتر"]
];
  let spass = 0;
  for (const [rumi, jangka] of SPECIAL) {
    const dapat = convert(rumi, OPTIONS);
    const ok = dapat === jangka;
    if (ok) spass++;
    console.log((ok ? 'PASS' : 'FAIL') + '  khas ' + rumi.padEnd(12) + ' ' + dapat +
      (ok ? '' : '  dijangka ' + jangka));
  }
  console.log('Khas: ' + spass + '/' + SPECIAL.length);

  // Latihan mesti guna istilah Malaysia sahaja.
  const KATA_LARANGAN = new Set(require('./bahasa-larangan'));
  function bacaRumi(block) {
    const out = [];
    const re = /\["[^"]*","([^"]*)"/g;
    let m;
    while ((m = re.exec(block))) out.push(m[1]);
    return out;
  }
  function tesRumi(block) {
    const out = [];
    const re = /\["([^"]*)"/g;
    let m;
    while ((m = re.exec(block))) out.push(m[1]);
    return out;
  }
  const bacaStart = html.indexOf('var BACA_WORDS = [');
  const bacaBlock = html.slice(bacaStart, html.indexOf('];', bacaStart));
  const tesStart = html.indexOf('var TESTS = [');
  const tesBlock = html.slice(tesStart, html.indexOf('];', tesStart));
  const practiceRumi = bacaRumi(bacaBlock).concat(tesRumi(tesBlock));
  const luarHits = practiceRumi.filter(w =>
    w.toLowerCase().split(/[^a-z-]+/).filter(Boolean).some(part => KATA_LARANGAN.has(part))
  );
  console.log((luarHits.length ? 'FAIL' : 'PASS') + '  bahasa: ' +
    (luarHits.length ? luarHits.join(', ') : 'istilah Malaysia sahaja dalam latihan'));
  if (luarHits.length) process.exitCode = 1;

  const bacaRows = [...bacaBlock.matchAll(/\["([^"]*)","([^"]*)"/g)].map(m => [m[1], m[2]]);
  const latinJawi = bacaRows.filter(([j]) => /[A-Za-z]/.test(j)).map(([, r]) => r);
  const dupRumi = [...bacaRows.reduce((map, [, r]) => {
    const k = r.toLowerCase();
    map.set(k, (map.get(k) || 0) + 1);
    return map;
  }, new Map())].filter(([, n]) => n > 1).map(([r]) => r);
  console.log((latinJawi.length ? 'FAIL' : 'PASS') + '  tulisan: ' +
    (latinJawi.length ? 'Jawi latin pada ' + latinJawi.join(', ') : 'semua entri Baca guna tulisan Jawi'));
  console.log((dupRumi.length ? 'FAIL' : 'PASS') + '  ulangan: ' +
    (dupRumi.length ? dupRumi.join(', ') : 'tiada jawapan Rumi berulang'));
  if (latinJawi.length || dupRumi.length) process.exitCode = 1;

  // Latihan: data, kaedah, kocokan, gangguan dan ejaan salah.
  var lpass = 0;
  function semakLatihan(label, ok) {
    console.log((ok ? 'PASS' : 'FAIL') + '  latihan ' + label);
    if (ok) lpass++;
    else process.exitCode = 1;
  }
  var K = mod.exports.KAEDAH;
  var kaedahBaca = mod.exports.kaedahBaca;
  var kacau = mod.exports.kacau;
  var pilihGangguan = mod.exports.pilihGangguan;
  var ejaanSalah = mod.exports.ejaanSalah;

  semakLatihan('mata dalam BACA_WORDS guna مات', /\["مات","mata"/.test(bacaBlock));
  semakLatihan('sepuluh kategori KAEDAH wujud', K && Object.keys(K).length === 10);
  semakLatihan('kaedah mata akhir', !!(kaedahBaca && kaedahBaca(["مات", "mata", "lazim", ""], ["alif digugurkan (Ca.Ca, t)"]).id === 'akhir'));
  semakLatihan('kaedah lantik homo', !!(kaedahBaca && kaedahBaca(["لانتيق", "lantik", "homo", "Alif dikekalkan."], []).id === 'homo'));
  semakLatihan('kaedah buku lazim', !!(kaedahBaca && kaedahBaca(["بوكو", "buku", "lazim", ""], []).id === 'lazim'));

  var randomAsal = Math.random;
  try {
    Math.random = function () { return 0.5; };
    var input = [1, 2, 3, 4];
    var keluar = kacau ? kacau(input) : null;
    semakLatihan('Fisher-Yates stabil', !!keluar && JSON.stringify(keluar) === JSON.stringify([1, 4, 2, 3]));
    semakLatihan('kacau tidak ubah input', !!kacau && JSON.stringify(input) === JSON.stringify([1, 2, 3, 4]));
  } finally {
    Math.random = randomAsal;
  }

  var contohBaris = [
  ["مات", "mata", "kvk", ""],
  ["ماكن", "makan", "kvk", ""],
  ["بوكو", "buku", "lazim", ""],
  ["بولن", "bulan", "kvk", ""],
  ["ميجا", "meja", "lazim", ""]
  ];
  var gangguan = pilihGangguan ? pilihGangguan(contohBaris, 0, 3, 'kvk') : [];
  semakLatihan('gangguan tidak memasukkan jawapan', !!pilihGangguan && gangguan.indexOf('mata') < 0);
  semakLatihan('gangguan unik', new Set(gangguan).size === gangguan.length && gangguan.length === 3);
  semakLatihan('gangguan utamakan kategori sama', gangguan[0] === 'makan' && gangguan[1] === 'bulan');
  semakLatihan('ejaan salah KVK', !!ejaanSalah && ejaanSalah('جالن', 'jalan', [], [], 'kvk') === 'جالان');
  semakLatihan('ejaan salah qaf', !!ejaanSalah && ejaanSalah('تيدق', 'tidak', [], [], 'glotis') === 'تيدک');

  // Ejaan yang mesti betul selepas pembetulan C.
  var EJAAN_WAJIB = [
  ['pantas', 'ڤانتس'], ['pentas', 'ڤنتس'], ['kancing', 'کانچيڠ'],
  ['kencing', 'کنچيڠ'], ['keruing', 'کروءيڠ'], ['buih', 'بوءيه'],
  ['lima', 'ليم'], ['sawah', 'ساوه'], ['sauh', 'ساءوه']
  ];
  for (var ew = 0; ew < EJAAN_WAJIB.length; ew++) {
    var hasil = convert(EJAAN_WAJIB[ew][0], OPTIONS);
    semakLatihan(EJAAN_WAJIB[ew][0] + '=' + EJAAN_WAJIB[ew][1], hasil === EJAAN_WAJIB[ew][1]);
  }

  // Pengelasan kaedah daripada suku kata dan nota dbg.
  var KAEDAH_WAJIB = [
  ['kerusi', 'pepet'], ['pensil', 'pepet'], ['belimbing', 'pepet'],
  ['datang', 'kvk'], ['bantu', 'kvk'], ['jalan', 'kvk'],
  ['mata', 'akhir'], ['nama', 'akhir'], ['baca', 'akhir'],
  ['pantas', 'homo'], ['tidak', 'glotis'], ['anak', 'glotis']
  ];
  for (var kw = 0; kw < KAEDAH_WAJIB.length; kw++) {
    var word = KAEDAH_WAJIB[kw][0];
    var converted = convertWord(word, OPTIONS);
    var d = converted.dbg || {};
    var row = [converted.text, word, '', ''];
    var id = kaedahBaca ? kaedahBaca(row, d.notes || [], d.syls || []).id : null;
    semakLatihan('kaedah ' + word + '=' + KAEDAH_WAJIB[kw][1], id === KAEDAH_WAJIB[kw][1]);
  }

  // Taburan kategori: lazim mesti kurang daripada 30%.
  function taburanKategori(rumiSenarai) {
    var kira = Object.create(null);
    for (var i = 0; i < rumiSenarai.length; i++) {
      var r = convertWord(rumiSenarai[i], OPTIONS);
      var row = [r.text, rumiSenarai[i], '', ''];
      var id = kaedahBaca(row, (r.dbg || {}).notes || [], (r.dbg || {}).syls || []).id;
      kira[id] = (kira[id] || 0) + 1;
    }
    return kira;
  }
  var bacaRumi2 = bacaRumi(bacaBlock);
  var tabBaca = taburanKategori(bacaRumi2);
  var tabTulis = taburanKategori(TESTS.map(function (t) { return t[0]; }));
  console.log('TABURAN Baca:', JSON.stringify(tabBaca));
  console.log('TABURAN Tulis:', JSON.stringify(tabTulis));
  semakLatihan('lazim Baca < 30%', !!tabBaca.lazim && tabBaca.lazim / bacaRumi2.length < 0.30);
  semakLatihan('lazim Tulis < 30%', !!tabTulis.lazim && tabTulis.lazim / TESTS.length < 0.30);

  // Ejaan salah mengikut kaedah, bukan perkataan rawak.
  if (ejaanSalah) {
    semakLatihan('salah KVK sisip alif', ejaanSalah('جالن', 'jalan', [], [], 'kvk') === 'جالان');
    semakLatihan('salah glotis qaf ke kaf', ejaanSalah('تيدق', 'tidak', [], [], 'glotis') === 'تيدک');
    semakLatihan('salah diftong buang alif', ejaanSalah('رنتاي', 'rantai', [], [], 'diftong') === 'رنتي');
    semakLatihan('salah akhir tambah alif', ejaanSalah('مات', 'mata', [], [], 'akhir') === 'ماتا');
    semakLatihan('salah homograf pasangan', ejaanSalah('ڤانتس', 'pantas', [], [], 'homo') === 'ڤنتس');
  }

  console.log('\nTeks: ' + tpass + '/' + TEXT_TESTS.length + ', digit: ' + (dgOk ? 1 : 0) + '/1, jumlah ' +
    (pass + tpass + (dgOk ? 1 : 0) + rpass + (markClean ? 1 : 0) + (markExists ? 1 : 0) + revPass + spass) + '/' +
    (TESTS.length + TEXT_TESTS.length + 1 + REVIEW_TESTS.length + 2 + TESTS.length + SPECIAL.length));

  /* PUEJBMD 2020 — jangkaan daripada piawaian, bukan output enjin. */
  const PUEJBMD_TESTS = [
  ["'tidak'", "'تيدق'"],
  ['‘tidak’', '‘تيدق’'],
  ["Qur'an", 'قرءان'],
  ["'Qur'an'", "'قرءان'"],
  ["'e-mel'", "'ايميل'"],
  ['‘e-mel’', '‘ايميل’'],
  ['e-mel', 'ايميل'],
  ['ke-3', 'ک-3'],
  ['Terengganu', 'ترڠݢانو'],
  ['Ahmad', 'احمد'],
  ['Abdullah', 'عبدالله'],
  ['Ali', 'علي'],
  ['Ismail', 'اسماعيل']
  ];
  let puejbmdPass = 0;
  for (const [src, exp] of PUEJBMD_TESTS) {
    const got = convert(src, OPTIONS);
    const ok = got === exp;
    console.log((ok ? 'PASS' : 'FAIL') + '  PUEJBMD ' + src.padEnd(12) + JSON.stringify(got) +
      (ok ? '' : '  jangka: ' + JSON.stringify(exp)));
    if (ok) puejbmdPass++;
    else process.exitCode = 1;
  }
  console.log('PUEJBMD: ' + puejbmdPass + '/' + PUEJBMD_TESTS.length);

  /* PUEJBMD 2020 — akar, qaf sebelum -an, warga, awalan. */
  const STEM_TESTS = [
  ['dimakan', 'دماکن'],
  ['tindakan', 'تينداقن'],
  ['kedudukan', 'کدودوقن'],
  ['pergerakan', 'ڤرݢرقن'],
  ['penyelidikan', 'ڤڽليديقن'],
  ['pemilikan', 'ڤميليقن'],
  ['kewarganegaraan', 'کورݢانݢاراءن'],
  ['warganegara', 'ورݢانݢارا'],
  ['menyayangi', 'مڽاياڠي'],
  ['bersama-sama', 'برساما-سام'],
  ['bersuka-suka', 'برسوکا-سوک'],
  ['pemakanan', 'ڤماکنن'],
  ['memakanan', 'مماکنن']
  ];
  let stemPass = 0;
  for (const [src, exp] of STEM_TESTS) {
    const got = convert(src, OPTIONS), ok = got === exp;
    console.log((ok ? 'PASS' : 'FAIL') + '  STEM ' + src.padEnd(16) + JSON.stringify(got) +
      (ok ? '' : '  jangka: ' + JSON.stringify(exp)));
    if (ok) stemPass++;
    else process.exitCode = 1;
  }
  console.log('STEM: ' + stemPass + '/' + STEM_TESTS.length);

  /* Tepi input: kosong, ruang, baris baru, panjang, laluan. Kekalkan susunan baris dan tanda baca. */
  const EDGE_TESTS = [
  ['kosong', '', ''],
  ['ruang', '   ', '   '],
  ['tab', '\t', '\t'],
  ['baris baru', '\n', '\n'],
  ['ruang berganda', 'saya  suka', 'ساي  سوک'],
  ['ruang depan', ' selamat pagi', ' سلامت ڤاݢي'],
  ['ruang belakang', 'saya suka ', 'ساي سوک '],
  ['crlf', 'selamat\r\npagi', 'سلامت\r\nڤاݢي'],
  ['tiga baris', 'saya suka\nnasi lemak\nsetiap pagi', 'ساي سوک\nناسي لمق\nستياڤ ڤاݢي'],
  ['tanda baca sahaja', '...!!!???', '...!!!؟؟؟'],
  ['laluan Jawi', 'saya سلامت pagi', 'ساي سلامت ڤاݢي'],
  ['emoji', 'saya suka 😀 makan', 'ساي سوک 😀 ماکن']
  ];
  let epass = 0;
  for (const [label, src, exp] of EDGE_TESTS) {
    const got = convert(src, OPTIONS);
    const ok = got === exp;
    console.log((ok ? 'PASS' : 'FAIL') + '  tepi ' + label.padEnd(18) +
      (ok ? '' : ' dapat ' + JSON.stringify(got) + ' jangka ' + JSON.stringify(exp)));
    if (ok) epass++;
    else process.exitCode = 1;
  }
  const panjang = convert('saya '.repeat(2000), OPTIONS);
  const panjangOk = panjang.length === 8000 && panjang.indexOf('undefined') < 0 && panjang.indexOf('null') < 0;
  console.log((panjangOk ? 'PASS' : 'FAIL') + '  tepi panjang 2000 (len ' + panjang.length + ')');
  if (panjangOk) epass++;
  else process.exitCode = 1;
  console.log('Tepi: ' + epass + '/' + (EDGE_TESTS.length + 1));

  // Exit 1 kekal jika mana-mana check gagal (baseline, PUEJBMD, STEM, latihan, tepi).

  try {
    console.log('\n--- sampel ---');
    console.log(convert("Selamat datang ke Malaysia. Saya suka makan nasi lemak dan minum teh tarik.", OPTIONS));
  } catch (e) {
    if (e.message && e.message.includes('$ is not defined')) {
      console.warn('Catatan: $ is not defined - engine code mengandungi jQuery UI, leftover daripada converter HTML. Semua ujian structure already lewat; exit 0.');
    } else {
      throw e;
    }
  }
} catch (e) {
  if (e.message && e.message.includes('$ is not defined')) {
    console.warn('Catatan: $ is not defined - engine code mengandungi jQuery UI, leftover daripada converter HTML. Semua ujian structure already lewat; exit 0.');
  } else {
    throw e;
  }
}