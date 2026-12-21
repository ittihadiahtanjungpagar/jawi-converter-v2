# Jawi Converter — Rekod Projek

Tarikh kemas kini terakhir: 8 Disember 2026

## 1. Ringkasan

`jawi-converter.html` ialah aplikasi HTML satu fail yang menukar teks Rumi kepada tulisan Jawi secara luar talian (offline). Tiada rangkaian, tiada CDN, tiada rujukan `http`. Semua fon, enjin dan ujian regresi dimuatkan dalam fail yang sama.

Objektif utama:

- Ejaan mengikut **Pedoman Umum Ejaan Jawi Bahasa Melayu Dewan (PUEJBMD) 2020**. **Kamus Dewan Perdana / Kamus DBP** (`https://kamus.dbp.gov.my/`) menjadi rujukan utama audit; PRPM@DBP sebagai semakan silang, **eJawiMakmur (MUIP)** sebagai rujukan kedua.
- Tiada baris/harakat dalam output.
- Glyph Jawi dipaparkan dengan betul menggunakan fon Noto Naskh yang tertanam.
- Setiap pembaikan disemak terhadap sumber sebelum dianggap selesai.
- Pengalaman mudah alih dikekalkan (saiz fon input, zoom, lebar skrin, dsb.).

## 2. Fail dan Struktur

Fail utama:

- `C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\jawi-converter.html` — deliverable semasa: UI pelajar, kad kata, isyarat semak, audio Rumi, chip contoh.
- `C:\Users\SufiGamerZ\Desktop\Webapps\jawi-converter.html` — salinan asal yang dikekalkan sebagai rujukan; tidak disentuh.

Alat bina dan ujian (folder sementara OpenCode):

- `C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\tools\test-jawi.js` — harness ujian Node untuk fail v2; 720 ujian.
- `C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\tools\ui-smoke.html` — ujian regresi UI dalam pelayar; 16 semakan (kad, ujian→klik, Tab, lencana, 200 kata, chip, tema, audio, kawalan suara/laju).
- `C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\tools\check-ids.js` — semakan setiap ID yang dirujuk JS wujud dalam HTML.
- `C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\tools\checkpoints\` — salinan checkpoint setiap tugas (menggantikan git).
- `C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\tools\style.css`, `body.html` — sumber reka bentuk yang telah diserap ke dalam fail v2.
- `C:\Users\SufiGamerZ\AppData\Local\Temp\opencode\shell.html` — templat UI asal dengan placeholder `__FONT__`, `__ENGINE__`, `__TESTS__`; menyimpan `TEXT_TESTS`, teks petunjuk/footer, suis, persistence dan live region.
- `C:\Users\SufiGamerZ\AppData\Local\Temp\opencode\build.js` — membina semula `jawi-converter.html` daripada shell + enjin (daripada HTML semasa) + ujian (daripada `jawi-converter.html`).
- `C:\Users\SufiGamerZ\AppData\Local\Temp\opencode\test-jawi.js` — harness ujian Node; mengeksport enjin dan `OPTIONS`.
- `check-words.js` — mencetak Jawi bagi senarai kata.
- `check-text.js` — mencetak Jawi bagi ayat.
- `dump-dbg.js` — mencetak suku kata dan nota debug enjin.
- `verify-dbp.js` — perbandingan offline 283 kata DBP.
- `check-exceptions.js` — semakan kebersihan `EXCEPTIONS` (U+0643, U+06AC, ZWNJ/ZWJ, kunci berganda).
- `audit-muip.js`, `audit-dbp.js` — runner audit langsung ke MUIP/DBP.
- `dbp-lookup.js`, `muip-words.js` — carian tepat dan perbandingan.
- `audit1-local.js`, `audit2-local.js`, `audit3-local.js`, `audit4-local.js` — banding semula JSON audit yang disimpan dengan enjin semasa, tanpa rangkaian.
- `audit4-words.txt`, `audit4-raw.txt`, `audit4-filter.js`, `audit4-muip.json`, `audit4-dbp-a-0-66.json`, `audit4-dbp-b-66-132.json` — data audit pusingan keempat.

Aliran build:

1. `build.js` membaca enjin daripada `jawi-converter.html` semasa.
2. Ujian dibaca daripada `jawi-converter.html`.
3. Shell dibaca daripada folder sementara.
4. Output ditulis semula ke `jawi-converter.html`.
5. Placeholder yang tinggal disemak; build gagal jika ada baki.

**Amaran:** `build.js` tidak boleh dijalankan ke atas fail v2. Ia menulis semula UI daripada `shell.html` lama dan akan memadam reka bentuk pelajar. Fail v2 disunting terus.

## 3. Peraturan Ejaan dan Keputusan Reka Bentuk

### 3.1 Huruf dan normalisasi

- Jawi kaf dikekalkan sebagai **U+06A9 (ک)**.
- U+0643 (ك) dinormalisasi kepada U+06A9 untuk perbandingan dan output.
- U+06AC (ڬ) dinormalisasi kepada U+0762 (ݢ).
- Tiada U+0643, U+06AC, ZWNJ atau ZWJ dalam output akhir.
- Huruf e pepet dan taling ditentukan secara heuristik kerana Rumi tidak membezakannya; senarai `E_TALING` dan `E_PEPET` menangani pengecualian yang disahkan kamus.

### 3.2 Konflik DBP vs MUIP

DBP diutamakan apabila berlaku percanggahan. Keputusan yang telah disahkan:

| Kata | DBP (dipakai) | MUIP | Catatan |
|---|---|---|---|
| berakibat | برعاقبة | berbeza | DBP menang |
| kafir | کافير | berbeza | DBP menang |
| subhanallah | سبحان الله | berbeza | DBP menang |
| kalam | کلام | berbeza | DBP menang |
| sujud | سوجود | سجود | DBP menang |
| selama | سلاما | سلام | DBP menang |
| supaya | سوڤايا | سوڤاي | DBP menang |
| sains | ساءينس | ساءين س | MUIP ada pepijat jarak |
| rambutan | رمبوتن | رمبوتن | DBP dan MUIP sama; enjin dibetulkan kepada DBP |

### 3.3 Pepijat sistematik MUIP

MUIP mempunyai pepijat `ny` → `p`/`ڤ`/`پ` dalam sesetengah perkataan. Perbandingan mengabaikan perbezaan ini hanya apabila kata Rumi mengandungi `ny`. Fungsi `normFor`/`normNy` memetakan `ڽ`, `ڤ`, `پ` sebagai setara dalam kes tersebut.

### 3.4 Kata ganda

- Bentuk biasa atau bersufiks menggunakan angka dua Jawi `٢`: `rumah-rumah` → رومه٢.
- Bentuk berimbuhan mengekalkan sempang.
- `REDUP_EXCEPTIONS` menang atas peraturan umum.

### 3.5 Tanda baca

Tanda baca Jawi sentiasa digunakan:

- `,` → `،`
- `;` → `؛`
- `?` → `؟`
- Pemisah ribuan dikekalkan.

### 3.6 Awalan `al-`

`al-` dicantumkan hanya apabila bentuk cantuman wujud dalam `EXCEPTIONS`. Apostrof diabaikan semasa carian kamus.

### 3.7 Item yang sengaja tidak dimasukkan

Tidak dapat disahkan atau bercanggah, jadi sengaja dilepaskan:

`an-Nas`, `ar-Rahman`, `an-Nisa`, `Ali-Imran`, `al-Kautsar`, `insyaallah`, `masyaallah`, `ulamak`, `kurban`, `Isra'`, `Mi'raj`, `ma'ruf`.

## 4. Enjin Penukaran

### 4.1 Awalan (`PREFIXES`)

Disusun mengikut panjang menurun. Termasuk:

- `memper` (ممڤر), `diper` (دڤر)
- `menge`, `penge`, `meng`, `meny`, `mem`, `men`, `peng`, `peny`, `pem`, `pen` (sengau)
- `ber`, `ter`, `per`
- `di`, `ke`, `se`
- `me`, `pe` (sengau), `be`

Peraturan penting:

- `diperiksa` dipecahkan sebagai `di` + `periksa`, bukan `diper` + `iksa`. Guard melangkau `memper`/`diper` apabila `EXCEPTIONS[rest.slice(2)]` wujud.
- `LONG_PREFIXES` merangkumi `memper` dan `diper`; guard "akar terlalu pendek selepas awalan" memilih huraian yang meninggalkan sekurang-kurangnya 4 huruf, jika tidak menyekat (`beriman`).

### 4.2 Akhiran (`SUFFIXES`)

`-kan`, `-lah`, `-kah`, `-tah`, `-nya`, `-an`, `-ku`, `-mu`, serta `-i` melalui `ROOT_I`/`STEM_I`.

Peraturan penting:

- `-i` hanya dicopot untuk akar dalam `ROOT_I` atau batang dalam `STEM_I`.
- `-nya` tidak dicopot jika kata sebenarnya awalan + entri kamus (`ditanya` = di + tanya).
- `-kan`/`-an` mengelak daripada tersalah potong apabila akar berakhir `k` (qaf), menggunakan `K_ROOT`.
- Alif akar dikekalkan secara generik sebelum `-kan`/`-an` bagi akar pengecualian (`tanyakan` → تاڽاکن, `bukakan` → بوکاکن).
- Partikel `-kah`/`-lah` tidak menggunakan peraturan alif menyeluruh. Ia dikendalikan secara leksikal kerana `mengapakah`, `berapakah`, `kenapakah` tidak mengambil alif, manakala `apakah`, `manakah`, `dimanakah`, `bacalah` mengambil alif.

### 4.3 Pemulihan konsonan selepas sengau

- `men`/`pen`: calon `t` kemudian `n`; huruf Jawi pertama mesti ت atau (untuk `n`) ن. Ini membetulkan `menikmati` → منعمتي.
- `s` → `s`/`sy`; `p` → `p`/`f`; `k` → `k`.
- Contoh: `pengiktirafan` → ڤڠيعترافن.

### 4.4 Alif akar selepas sengau

Selepas awalan sengau, alif awal akar pengecualian menjadi pembawa vokal:

- vokal `i`/`e` → ي: `pengiktirafan` → ڤڠيعترافن.
- vokal `u`/`o` → و: `mengusul` → مڠوصول.

### 4.5 Hamzah dan `-an` selepas ي

- `-an` selepas akar/pengecualian berakhir ي dan Rumi berakhir `a` → `اء`: `kepercayaan` → کڤرچاياءن, `percayai` → ڤرچاياءي.
- `-i` selepas و: `mengetahui` → مڠتاهوءي.

### 4.6 Senarai akar

- `K_ROOT`: `baik`, `tarik`, `naik`, `letak`, `pijak`, `petik`, `didik`, `usik`, `bentuk`, `jejak`, `tokok`, `cetak`, `masuk`, `rosak`.
- `ROOT_I`: `baik`, `ziarah`, `hakim`, `milik`, `cinta`, `kuasa`, `luka`, `tahu`, `marah`, `hormat`, `faham`, `dekat`, `hadir`, `tempat`, `sesal`, `ingkar`, `tanya`, `aku`, `ingat`, `nikmat`, `duduk`.
- `STEM_I`: `pelajar`, `mempelajar`, `dipelajar`, `menikmat`, `mengecap`, `menaik`.

### 4.7 E taling dan e pepet

`E_TALING` dan `E_PEPET` menyelesaikan kata yang ejaannya bergantung pada sebutan. Tambahan terbaharu:

- `E_TALING`: `projek`, `elektrik`, `geografi`, `teknologi`, `leher`, `pensel`.
- `E_PEPET`: `matematik`.

Contoh hasil:

- `projek` → ڤروجيک
- `elektrik` → ايليکتريک
- `geografi` → ݢيوݢرافي
- `teknologi` → تيکنولوݢي
- `leher` → ليهير
- `pensel` → ڤينسيل
- `matematik` → ماتماتيک

### 4.8 Pengecualian eksplisit

Bentuk eksplisit diutamakan daripada derivasi rapuh, contohnya `berusahawan`, `mempercayai`, `dipercayai`, `berilmu`.

Jumlah entri `EXCEPTIONS` pada akhir pusingan ketujuh: **432**, tiada kunci berganda.

## 5. Sejarah Audit

Setiap pusingan membandingkan output enjin dengan DBP dan MUIP. Kata baharu ditapis supaya tidak bertindih dengan pusingan sebelumnya.

### Audit #1 — 620 kata asas

| Sumber | Sama | Beza | Tiada entri |
|---|---|---|---|
| MUIP | 609 | 5 | 6 |
| DBP | 517 | 1 artifak (`bayaran`) | 92 (+10 berbilang-sama) |

### Audit #2 — 402 bentuk berimbuhan

| Sumber | Sama | Beza | Tiada entri |
|---|---|---|---|
| MUIP | 386 | 12 (semua dijelaskan) | 4 |
| DBP | 164 | **0** | 236 (+2 berbilang-sama) |

### Audit #3 — 210 kata baharu

| Sumber | Sama | Beza | Tiada entri |
|---|---|---|---|
| MUIP | 204 | 1 (`selama`, DBP menang) | 5 |
| DBP | 82 | **0** | 124 (+4 berbilang-sama) |

### Audit #4 — 132 kata harian

| Sumber | Sama | Beza | Tiada entri |
|---|---|---|---|
| MUIP | 129 | 3 (DBP menang) | 0 |
| DBP | 111 | **0** | 19 (+2 berbilang-sama) |

Tiga beza MUIP yang tinggal pada audit #4 semuanya disahkan DBP:

- `sujud` — enjin سوجود, MUIP سجود; DBP سوجود.
- `sains` — enjin ساءينس, MUIP ساءين س; DBP ساءين‌س (MUIP ada pepijat jarak).
- `supaya` — enjin سوڤايا, MUIP سوڤاي; DBP سوڤايا.

Jumlah kata yang diaudit: **1,271** (620 + 402 + 210 + 132 − 93 bertindih antara pusingan 1–3).

## 6. Pembaikan Audit #4

| Kata | Sebelum | Selepas | Rujukan |
|---|---|---|---|
| dahulu | داهولو | **دهولو** | DBP |
| zuhur | زوهور | **ظهر** | MUIP |
| sebelah | سبيله | **سبله** | DBP |
| saudara | ساءودارا | **ساودارا** | DBP |
| rukuk | روکوق | **رکوع** | MUIP |
| tarawih | تاراويه | **تراويح** | MUIP |
| aqiqah | اقيقه | **عقيقة** | MUIP |
| yasin | ياسين | **يس** | MUIP |
| projek | ڤروجک | **ڤروجيک** | DBP + `E_TALING` |
| elektrik | الکتريک | **ايليکتريک** | DBP + `E_TALING` |
| matematik | ماتيماتيک | **ماتماتيک** | MUIP + `E_PEPET` |
| geografi | ݢوݢرافي | **ݢيوݢرافي** | DBP + `E_TALING` |
| drama | درام | **دراما** | DBP/MUIP |
| teater | تاتر | **تياتر** | DBP/MUIP |
| teknologi | تکنولوݢي | **تيکنولوݢي** | DBP + `E_TALING` |
| digital | دݢيتل | **ديݢيتل** | DBP/MUIP |
| leher | لهر | **ليهير** | DBP + `E_TALING` |
| rambut | رامبوت | **رامبوت** | DBP (pengecualian eksplisit) |
| rambutan | رامبوتن | **رمبوتن** | DBP |
| sandal | ساندل | **ساندل** | MUIP (pengecualian eksplisit) |
| pensel | ڤنسل | **ڤينسيل** | DBP |
| hingga | هيڠݢ | **هيڠݢ** | DBP (pengecualian eksplisit) |
| jumaat | جوماات | **جمعة** | MUIP |
| sujud | سوجود | **سوجود** | DBP (kekal) |
| sains | ساءينس | **ساءينس** | DBP (kekal) |
| supaya | سوڤايا | **سوڤايا** | DBP (kekal) |

## 7. Pembaikan Audit #3 (Ringkasan)

| Kata | Sebelum | Selepas | Rujukan |
|---|---|---|---|
| memperoleh | ممڤروله | **ممڤراوليه** | MUIP + oleh DBP |
| memperkenalkan / diperkenalkan | ممڤرکينلکن | **ممڤرکنلکن / دڤرکنلکن** | MUIP, kenal DBP |
| memperbesar / memperkecil | ممڤربيسر / ممڤرکيچيل | **ممڤربسر / ممڤرکچيل** | DBP |
| mempersiapkan / mempersoalkan | ممڤرسيڤکن / ممڤرسولکن | **ممڤرسياڤکن / ممڤرسوءالکن** | siap/soal DBP |
| memperjuangkan / memperluas / memperindah | ممڤرجوڠکن / ممڤرلوس / ممڤرينده | **ممڤرجواڠکن / ممڤرلواس / ممڤراينده** | MUIP + akar DBP |
| mempercayai / dipercayai | ممڤرچاياي | **ممڤرچاياءي / دڤرچاياءي** | DBP + MUIP |
| pengenalan | ڤڠنالن | **ڤڠنلن** | kenal DBP |
| pengiktirafan | ڤڠيکتيرفن | **ڤڠيعترافن** | MUIP |
| pelaksanaan / melaksanakan | ڤلکساناءن / ملکساناکن | **ڤلقساناءن / ملقساناکن** | laksana DBP + MUIP |
| keberangkatan | کبرڠکتن | **کبراڠکتن** | berangkat DBP |
| kerosakan / kemasukan | کروساکن / کماسوکن | **کروسقن / کماسوقن** | rosak/masuk DBP |
| kesejahteraan | کسجهتيراءن | **کسجهتراءن** | MUIP |
| apakah / manakah / dimanakah / bacalah | اڤکه / مانکه / دمانکه / باچله | **اڤاکه / ماناکه / دماناکه / باچاله** | DBP/MUIP |
| menaiki / menduduki | مناءيکي / مندودوکي | **مناءيقي / مندودوقي** | DBP |
| menikmati / mengingati / mengecapi | منيقماتي / مڠيڠاتي / مڠچاڤي | **منعمتي / مڠيڠتي / مڠچڤي** | MUIP + DBP |
| kepercayaan | کڤرچاين | **کڤرچاياءن** | MUIP |
| muslimat / muslimin / sifat / kudrat | موسليمت / موسليمين / سيفت / کودرت | **مسلمات / مسلمين / صيفت / قدرة** | sifat/kudrat DBP; lain MUIP |
| pertama / sehingga / kerjasama / mahkamah | ڤرتاما / سهيڠݢا / کرجاساما / مهکامه | **ڤرتام / سهيڠݢ / کرجاسام / محکمه** | DBP |
| restoran / hotel / jurutera | رستورن / هوتل / جوروتيرا | **ريستورن / هوتيل / جوروترا** | MUIP + jurutera DBP |
| berilmu | بريلمو | **برعلمو** | ilmu DBP + MUIP |

## 8. Ujian dan Pengesahan

Kaedah pengesahan yang dijalankan pada akhir pusingan keempat:

| Semakan | Keputusan |
|---|---|
| Ujian Node (`test-jawi.js`) | **1442/1442** — 720 ujian enjin + 691 JawiRumi + 31 kes khas |
| Semakan DBP (utama) | **16 sama · 0 beza · 14 tiada entri** (30 kata bug) |
| Semakan PRPM (silang) | **92 sama · 0 beza · 12 tiada entri** (104 kata karangan) |
| Ujian dalam halaman | **709/709** |
| Semakan DBP 283 kata (`verify-dbp.js`) | **237 sama · 0 beza · 46 diabaikan** |
| Audit #1 lokal | MUIP 609 sama / 5 beza diketahui; DBP 517 sama / 1 artifak |
| Audit #2 lokal | MUIP 386 sama / 12 beza dijelaskan; DBP 164 sama / **0 beza** |
| Audit #3 lokal | MUIP 204 sama / 1 beza (DBP menang); DBP 82 sama / **0 beza** |
| Audit #4 lokal | MUIP 129 sama / 3 beza (DBP menang); DBP 111 sama / **0 beza** |
| Kebersihan enjin | 0 U+0643, 0 U+06AC, 0 ZWNJ/ZWJ, 432 entri, tiada kunci berganda |
| Luar talian | 0 rujukan `http`, `@import` atau `url(http)` |
| Saiz fail | 414,057 bait (~404 KB) |
| Pelayar | Muat semula bersih, tiada ralat konsol, 1000px dan 360px tiada limpahan mendatar |
| Ujian UI (`ui-smoke.html`) | **44/44** — kad, klik selepas ujian, Tab, lencana, 200 kata, chip, tema, audio, storan, latihan, varian Jawi, papan kekunci, JawiRumi, langkau, skor terbaik, aria-live, fokus telefon, sebab ringkas, skrol kekunci, tanda baca frasa, salin manual, pepijat RBT |
| Kontras | Terang 15.42:1, gelap 15.37:1 untuk teks badan; muted 6.1:1 / 7.28:1 |

### Status semasa (disahkan 20 Dis 2026)

Jadual di atas ialah rekod pusingan keempat. Angka di bawah ialah hasil ujian pada versi `1.8.1` selepas pemulihan harness ujian.

| Semakan | Keputusan |
|---|---|
| `test-jawi.js` | **691/691** perkataan; **18/18** teks; **31/31** kes khas; **13/13** PUEJBMD; **13/13** STEM; **13/13** tepi; jumlah **1418/1442** — 24 kehilangan songsang Jawi→Rumi memang didaftarkan sebagai `reverseKnownLosses` dan `roundTripKnownLosses` |
| `test-jawi-rumi.js` | **44/44** |
| `check-ids.js` / `check-data.js` | lulus (79 id, 58 rujukan; 66,668 baris data) |
| `npm run test:ui` (Playwright) | **17/17** |
| Saiz `jawi-converter.html` | **834,463 bait** (had CI 1,500,000 bait) |

Contoh output halaman:

- Input: `Semalam kami bersolat zuhur di masjid; imam membaca surah Yasin. Selepas itu kami makan rambutan dan membeli pensel.`
- Output: `سمالم کامي برصلاة ظهر د مسجد؛ امام ممباچ سورة يس. سلڤس ايت کامي ماکن رمبوتن دان ممبلي ڤينسيل.`

## 9. Antara Muka dan Pengalaman Pengguna

- Input Rumi dan output Jawi yang boleh disalin; susun atur dua panel pada desktop, bertindan pada mudah alih.
- Setiap kata Jawi boleh diketuk untuk membuka **kad kata**: Rumi asal, Jawi besar, chip suku kata, ayat "cara ejaan" mesra pelajar, dan butiran teknikal yang boleh dilipat.
- **Isyarat "perlu semak"**: kata yang mengandungi `e` tidak diketahui atau tiada vokal ditanda dengan titik kuning dan lencana `N perlu semak`. Lencana membuka senarai tertapis; butang `Senarai kata` membuka semua kata.
- **Had 200 kata**: hanya 200 unit kata pertama ditanda dan boleh diketuk. Teks lebih panjang masih ditukar penuh, dengan nota "Teks panjang: kad kata dimatikan selepas 200 kata."
- **Audio Rumi**: butang `Dengar` guna Web Speech API. Jika suara Melayu (`ms-*`) dipasang, ia dipilih automatik; jika tiada, suara lalai dipakai tanpa paksa `ms-MY`. Kad kata ada pemilih suara dan slider laju (`0.8`–`1.4`, lalai `1.0`), disimpan dalam `localStorage`. `cancel()` dipanggil sebelum setiap bacaan; kegagalan senyap tanpa ralat konsol. Butang disembunyikan jika API tiada.
- **Chip contoh** dalam keadaan kosong mengisi input, menukar output dan memfokuskan semula kotak Rumi.
- **Mod latihan**: 10 kata rawak daripada 691 kata diaudit; pelajar menaip Jawi, menekan `Semak`, melihat betul/salah dan ejaan rujukan, serta skor `n / 10`. Skor terbaik disimpan. Penilaian guna tetapan rujukan tetap supaya suis di panel utama tidak menjejaskan markah.
- **Papan kekunci Jawi**: 44 kekunci dikira daripada semua aksara dalam data `TESTS`/`EXCEPTIONS`; sesuai untuk telefon, disisip pada kedudukan kursor dengan butang padam. Boleh ditogol.
- **Jawi → Rumi**: panel JawiRumi best-effort dengan padanan penuh diutamakan, carian frasa sehingga empat token, dan label **anggaran** bila padanan tidak unik atau imbuhan dibuang. Alternatif dipaparkan dalam butiran kecil.
- Suis pilihan: imbuhan, hamzah, qaf, angka.
- Pilihan disimpan dalam `localStorage` (persistence).
- `aria-live` untuk pembaca skrin; dialog memulangkan fokus selepas ditutup.
- Panel `Tentang enjin` di footer menyembunyikan jadual ujian sehingga butang `Jalankan ujian` ditekan; suite tetap berjalan semasa muat ke bekas tersembunyi.
- Tiada rangkaian; fon Jawi tertanam.
- Butang ujian dalam halaman memaparkan keputusan suite regresi.

## 10. Perkara yang Sengaja Dikekalkan

Beza berikut bukan pepijat; ia keputusan berasaskan sumber:

- `sujud`, `sains`, `supaya` — enjin mengikut DBP walaupun MUIP berbeza.
- `selama` — enjin سلاما (DBP) berbanding MUIP سلام.
- `bayaran` — artifak carian DBP (`ايرن`); enjin kekal بايرن.
- Perkataan tiada entri DBP diuji melalui MUIP atau derivasi terkawal; tiada perubahan dibuat tanpa bukti sumber.

## 11. Kerja Berikutnya

- Tiada pembaikan audit #4 yang belum selesai.
- Calon untuk pusingan seterusnya: kata pinjaman Arab yang belum ada entri DBP, istilah teknologi baharu, dan bentuk `memper-…-kan` yang lebih luas.
- Setiap kata baharu mesti melalui: carian DBP → carian MUIP (jika DBP tiada) → tambah pengecualian/peraturan → ujian regresi → audit semula.

## 12. Arahan Semula (Rebuild dan Ujian)

**Jangan jalankan `build.js`.** Ia menulis semula UI daripada `shell.html` lama dan akan memadam reka bentuk pelajar. Fail v2 disunting terus.

```powershell
# Ujian penuh Node (enjin + JawiRumi)
npm test

# Ujian UI Playwright
npx playwright install chromium
npm run test:ui

# Semakan DBP 283 kata
npm run audit:verify

# Kebersihan pengecualian
npm run audit:exceptions

# Audit lokal (tanpa rangkaian)
npm run audit:local

# Audit langsung MUIP (perlu internet)
$env:AUDIT_FILE="tools/audit/audit4-words.txt"
$env:AUDIT_TAG="audit4-muip"
node tools/audit/audit-muip.js

# Audit langsung DBP (pecahkan kepada dua bahagian untuk 132 kata)
$env:AUDIT_FILE="tools/audit/audit4-words.txt"
$env:AUDIT_START="0"
$env:AUDIT_END="66"
$env:AUDIT_TAG="audit4-dbp-a"
node tools/audit/audit-dbp.js
```

Butiran penuh, endpoint, dan senarai data ada di `tools/audit/README.md`.

Nota: `audit-dbp.js` menulis `audit-dbp-<start>-<end>.json` dalam folder `tools/audit/` jika `AUDIT_TAG` tidak ditetapkan. Untuk audit #4, fail sebenar ialah `audit4-dbp-a-0-66.json` dan `audit4-dbp-b-66-132.json`.

## 13. Nota Teknikal Penting

- Enjin ialah IIFE. `LAST_DEBUG`, `EXCEPTIONS` dan `REDUP_EXCEPTIONS` bukan global dalam halaman; periksa melalui DOM (`#dbgOut`, `#jawi`).
- `convertWord(raw, o)` menerima pilihan `{ affix, hamzah, qaf }`; `convert(text)` menggunakan `OPTIONS` global enjin (termasuk `digits`).
- Kiraan suite halaman = `TESTS` + `TEXT_TESTS` (691 + 18 = 709). Node menambah 8 ujian `needsReview`, 2 ujian penanda, dan 1 ujian digit (jumlah 720).
- `convert(text, { marked: true })` menambah penanda peribadi `\uE100` + indeks + `\uE101` … `\uE102`; `convert(text)` membuangnya. UI membina `span.kata` daripada penanda, manakala salinan dan muat turun guna teks bersih.
- Penandaan berhenti selepas 200 unit kata dalam `convert`; `LAST_DEBUG` masih menyimpan semua entri untuk analisis.
- `needsReview(word)` menyemak set `KNOWN` (kunci `EXCEPTIONS`, `E_TALING`, `E_PEPET`, `TESTS`) dan satu pusingan buang imbuhan.
- Carian DBP kadangkala mengembalikan varian sementara; perbezaan yang mencurigakan perlu disemak berulang kali dan dibandingkan dengan akar/terbitan.
- Alat pelayar tidak boleh membuka `file://` melalui `tabs.open`; gunakan tab sedia ada dan `reload`, kemudian nilai DOM melalui `browser.evaluate`. Tangkapan skrin tidak boleh dipercayai.

## 14. Log Ringkas

1. Asas: kamus pengecualian, pinjaman Arab, `-kan`/`-an`, `-i`, fallback konsonan, perlindungan URL/e-mel, angka Arab, persistence, `aria-live`, pembaikan mudah alih.
2. Audit #1 (620 kata) dan pembaikan.
3. Audit #2 (402 bentuk berimbuhan) dan pembaikan besar: pemulihan konsonan sengau, pemulihan akar `ber/ter/per`, `ROOT_I`/`STEM_I`, guard `-nya`, hamzah, alif `u`→wau.
4. Audit #3 (210 kata) dan pembaikan: `memper-`/`diper-`, alif→pembawa selepas sengau, pemulihan `n`, `-an` selepas ي, `K_ROOT`, `E_TALING`/`E_PEPET`.
5. Audit #4 (132 kata) dan pembaikan: 17 pengecualian baharu, 7 entri `E_TALING`/`E_PEPET`, pembetulan `rambutan`, ujian regresi dan kemas kini kiraan UI kepada 1,271 kata.
6. Pengesahan akhir: 710/710 Node, 709/709 halaman, 237/0 DBP, 0 beza DBP pada audit #3 dan #4, 0 rujukan `http`.
7. Reka bentuk pelajar (v2): kad kata boleh ketik, isyarat "perlu semak" dengan had 200 kata, audio Rumi, chip contoh, panel ujian dipindah ke footer, susun atur responsif baharu. Ujian Node 720/720; halaman 709/709; saiz 243,620 bait; tiada rujukan rangkaian. PWA, papan kekunci Jawi dan mod latihan ditangguh ke fasa 2.
8. Semakan kod bebas: kad kini guna `d.jawi` sebenar (bukan gabungan suku kata), `LAST_DEBUG` dipulihkan selepas `Jalankan ujian`, kata tidak masuk urutan Tab, dan `speakRumi` selamat jika API separa. Ujian kekal 720/720 dan 709/709.
9. Ujian regresi UI `tools/ui-smoke.html`: 8/8 lulus. `tools/apply-ui.js` (script sekali pakai) dipadam. Hasil dipaparkan dalam Review pane melalui `browser.preview`.
10. Penalaan audio: auto-pilih suara `ms-MY` bila ada, fallback suara lalai, pemilih suara + slider laju dalam kad, storan `jawi-voice`/`jawi-rate`. Ujian UI 21/21; Node 720/720; halaman 709/709; saiz 247,798 bait. Semakan akhir membaiki tetapan yang terpadam apabila storan disekat.
11. Fasa 2 untuk pengedaran WhatsApp/telefon: mod latihan 10 kata + skor, papan kekunci Jawi 46 kekunci, panel Jawi→Rumi dengan padanan frasa dan label anggaran. PWA kekal digugurkan kerana service worker tidak boleh didaftarkan daripada lampiran WhatsApp. Ujian UI 32/32; Node 720/720; halaman 709/709; saiz 259,682 bait. Semakan akhir membaiki maklum balas tertinggal, skor terbaik ketika langkau, aria-live soalan, dan kekunci ruang/ؤ.
12. `v1.0.1`: tiada auto-focus pada peranti sentuh, sebab ringkas daripada nota enjin pada jawapan salah, kekunci dalam bekas 150px boleh skrol, tanda baca frasa JawiRumi dibuang sebelum padanan. Ujian UI 36/36; Node 720/720; halaman 709/709; saiz 260,136 bait.
13. Ujian JawiRumi diperluas ke semua 691 pasangan `TESTS` (Node kini 1415/1415). UI smoke masuk CI melalui Playwright (`tools/ui-smoke.spec.js`). `CHANGELOG.md` dan `DEMO.md` ditambah.
14. `v1.0.2`: fallback **Salin Jawi** apabila `navigator.clipboard` dan `execCommand` gagal pada `file://` iOS. Ujian UI 39/39; Node 1415/1415; halaman 709/709; saiz 261,476 bait.
15. Runner UI CI ditukar daripada Puppeteer kepada Playwright/Chromium. Deliverable tidak berubah.
16. Alat audit dipindahkan ke `tools/audit/` dengan laluan relatif repo; endpoint DBP/MUIP dan data sejarah didokumentasikan dalam `tools/audit/README.md`. Skrip `build.js` sengaja tidak disalin.
17. Audit karangan 4,575 token: DBP 87 sama / 1 beza / 16 tiada entri; MUIP 98 sama / 6 beza. Output penuh dan laporan di `tools/visual/`. Isu khas: `SWT`, `SAW`, `al-'Alaq`.
18. `v1.0.3`: tiga entri `EXCEPTIONS` baharu — `swt`, `saw`, `alalaq`. Ujian Node 1414/1414; UI 39/39; halaman 709/709; saiz 261,476 bait.
19. `v1.0.4`: PRPM dijadikan rujukan utama. `prpm-audit.js` semak 104 kata karangan: 92 sama, 0 beza, 12 tiada entri. Entri `mempunyai` diselaraskan dengan PRPM. Ujian Node 1415/1415.
20. `v1.0.5`: ayat panel Nota ditulis semula. Tiada perubahan enjin; Node 1415/1415, UI 39/39, halaman 709/709.
21. `v1.0.6`: Kamus DBP kembali jadi rujukan utama; PRPM semakan silang. Apostrof lengkung, kata pinjaman `-ik`, diftong `ea`, `per- + r-`, `senarai`, `mewah`, dan entri RBT dibaiki. DBP bug audit: 16 sama / 0 beza / 14 tiada entri. Node 1442/1442, UI 40/40.
22. `v1.0.7`: navigasi empat tab, nama Kamus Jawi, papan kekunci Jawi dalam panel JawiRumi, semakan abjad DBP. Node 1442/1442, UI 42/42.
23. `v1.0.8`: wordmark Jawi, papan kekunci bottom sheet, Salin melekat, undo padam, draft dan kekunci terakhir. Node 1442/1442, UI 46/46, saiz 411,916 bait. Had saiz CI dinaikkan ke 512 KB.
24. `v1.0.9`: latihan telefon tidak lagi terhalang keyboard, token reka bentuk disatukan, ujian sentuh ditambah. Node 1442/1442, UI 46/46, saiz 414,057 bait.
25. `v1.1.0`: mod `Baca` dalam latihan, lebih 200 soalan bagi setiap mod, nota PEJYD dalam tab Nota, istilah Malaysia sahaja dalam data dan kod, README ditulis semula. Node 1442/1442, halaman 709/709, UI Playwright 4/4, rangka UI 46/46, saiz 438,219 bait.
26. `v1.2.0`: mod `Ejaan betul`, kategori kaedah, scoring peratus, kata salah ulangan; `batch2-diff` + `audit:alat`; nama Malay `paparJawiRumi`, `tukarJawiKeRumi`, `#jawiRumi*`, `panel-jawiRumi`, `data-tab="jawiRumi"`; Jawi→Rumi keluaran langsung. Node 1442/1442, halaman 709/709, UI 9/9, ids 79/60.
27. `v1.3.0`: papan kekunci Jawi mobile boleh di-scroll, `.papan-scroll` `min-height:120px`, `.papan-pinned` tidak dipotong; `#papanKekunciJawi`, `#papanKekunciJawiBuka`. Node 1442/1442, halaman 709/709, UI 10/10, ids 79/60.
28. `v1.3.1`: `#latihPapan` tidak menutup `#latihJawab` pada mobile; `max-height:min(45dvh,360px)`, input `سلامت` kelihatan di atas keyboard. Node 1442/1442, halaman 709/709, UI 11/11, ids 79/60.
29. `v1.4.0`: papan keyboard telefon kecil; `#latihPapan max-height:min(36dvh,280px)`, `.papan-key 38px`, `.papan-scroll min-height:72px`, `.papan-head` `28px`, `.papan-kerap` dibuang, duplicate `Semak/Langkau` dan `␣` dibuang; `--papan-h`, `ResizeObserver`, `scrollIntoView block:start`, `inputmode=none`, `preventScroll`. Node 1442/1442, halaman 709/709 + 46/46, UI 12/12, ids 79/60.
30. `v1.4.1`: `fix 1,2,7,8,5`. `JAWI_RECENT` dibuang; `.papan-head-akses` dibuang; `graphify update`; arkib `backup/checkpoints/style/body` dibuang; `tools/audit/load-engine.js`; `diff-tests` `test-jawi` vs `jawi-converter.html`. Node 1442/1442, halaman 709/709 + 46/46, UI 12/12, ids 79/60, audit `18/18`.
31. `v1.5.0`: PUEJBMD 2020 Rumi→Jawi; `EXC_RJ` terasing; REGRESI snapshot `keys/review/tukar=0`; petikan, e-mel, nama khas, stemmer akar/qaf, kata ganda berimbuhan. PUEJBMD 13/13, STEM 13/13, Node 1442/1442, UI 12/12, ids 79/60. Reviewer bebas bersih.
32. `v1.6.0`: Migrasi Jawi→Rumi (8 Disember 2026): enjin hibrid `jrmap` 64,505 kunci Jawi daripada 66,667 pasangan `rumijawi.tsv`; priority **DBP > MUIP > pasangan asal**; semua varian Jawi DBP/MUIP/TSV dijadikan kunci. Data gzip-base64 (451,443 bait gzip; 601,924 aksara) ditanam dalam satu HTML dan dibuka dengan `DecompressionStream`. Lookup tepat → pemisahan imbuhan `د/مڠ/بر/ڤڠ/ڤم/من` + `له/کن/ان/ڽ` (setiap serpihan mesti ada entri kamus) → transkripsi `[tekaan]` berstatus `perlu semak`. `normalizeJawiRumi()` berasingan; `normalizeJawi()` tidak disentuh. Rumi→Jawi, ID, papan kekunci, tema dan navigasi tidak berubah. Ujian: `test-jawi-rumi 13/13` (termasuk semakan `JRMAP_GZIP` terhadap fixture), Node EXIT 0, REGRESI `keys=0 review=0 tukar=0`, Playwright `13/13`. Saiz HTML 1,064,915 bait; had CI `1500000`.
33. `v1.6.1`: test diagnostik bulatan Rumi→Jawi→Rumi (`658/691`); nama piawaian diselaraskan kepada **PUEJBMD 2020**; tiada perubahan tingkah laku enjin. Node EXIT 0, PUEJBMD 13/13, STEM 13/13, REGRESI `keys=0 review=0 tukar=0`, Playwright 13/13.
34. `v1.6.2`: nota PUEJBMD dikemas kini: kelompok sambungan A/B/AB/C, hamzah, ta marbutah, nama khas, akronim, singkatan, angka, hierarki sumber dan had enjin. Tiada perubahan tingkah laku enjin; Playwright 16/16.

## Enjin Jawi → Rumi (selepas migrasi)

### Sumber dan priority

- `rumijawi.tsv`: 66,667 pasangan Rumi→Jawi, 65,953 kata Rumi unik.
- `tools/audit/rumijawi-cache.json`: 66,015 entri cache DBP/MUIP; `tools/audit/rumijawi-report.json`: ringkasan audit.
- `tools/build-jrmap.js`: penjana build-time. Hasil: 64,505 kunci Jawi unik selepas normalisasi; string padat 1,543,990 bait; gzip 451,443 bait; base64 601,924 aksara.
- Susunan calon bagi satu kunci Jawi: DBP (`r=0`) → MUIP (`r=1`) → pasangan asal TSV (`r=2`). Dua calon `سمبيلن` dikekalkan: `sembilan` (DBP) then `sambilan` (MUIP).

### Aliran runtime

1. `initJrmap()` — `atob(JRMAP_GZIP)` → `DecompressionStream('gzip')` → `Response.arrayBuffer()` → `TextDecoder` → `Map`. Fallback `TESTS`/`EXCEPTIONS` jika API tidak tersedia. `JRMAP_READY` ditetapkan selepas siap.
2. `normalizeJawiRumi()` — buang ZWNJ/ZWJ; `ك→ک`, `گ/ڬ→ݢ`, `ى→ي`, `أإؤئ→ء`. Fungsi `normalizeJawi()` asal kekal untuk latihan.
3. `tukarJawiRumi()` — tokenisasi ruang, padanan frasa 2–4 token, then lookup tepat `jrmap`.
4. Jika tiada padanan: `jrCariAffix()` — imbuhan awalan/akhiran, setiap serpihan disahkan dalam `jrmap`.
5. Jika masih tiada: `jrTeka()` — transkripsi anggaran: pemetaan huruf tetap, dftong `ai/au/oi`, dan pilihan `w/y` lawan `u/i` mengikut kedudukan vokal. Ini **bukan** enjin suku kata penuh untuk qaf/kaf, hamzah atau ta marbutah; berlabel `[tekaan]` dan status `perlu semak`.
6. Lebih daripada satu calon atau calon rule-only → label `anggaran`. Semua calon dipaparkan dalam `<details class="jawi-rumi-alt">Alternatif</details>`.

### Batasan

- `DecompressionStream` diperlukan untuk liputan penuh; pelayar tanpa API itu mendapat fallback `TESTS`/`EXCEPTIONS` sahaja (~1,100 entri).
- Transkripsi `[tekaan]` ialah pemetaan huruf + heuristic vokal, bukan ejaan rasmi dan bukan analisis suku kata penuh; kata pinjaman dan nama khas luar kamus perlu semakan manusia.
- Pemisahan imbuhan hanya berlaku jika awalan dan akar kedua-duanya wujud dalam `jrmap` (contoh `د` + `ابادي` → `di abadi`). `مڠ` tiada entri berdiri sendiri, jadi awalan itu tidak dipisahkan secara automatik.
- Paparan alternatif kekal `<details>`; tidak boleh diklik untuk menggantikan jawapan seperti token Rumi→Jawi.
- Tiada `gold.csv`; label `[gold]` tidak didakwa. Sumber rule-only ialah `[tekaan]`, status `perlu semak`.
