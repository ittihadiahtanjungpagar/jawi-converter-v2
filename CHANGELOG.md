# Changelog

Semua perubahan penting dicatat di sini. Format mengikut semangat [Keep a Changelog](https://keepachangelog.com/).

## [1.7.4] - 2026-12-15

### Changed

- Saiz `jawi-converter.html` dikecilkan 1,061,541 → 746,192 bait (−30%):
  - `JRMAP_GZIP`: 64,563 entri disort ikut kunci dan didepan-kod (front-coding), dua blob gzip berasingan (kunci/nilai), format baharu dipisah `String.fromCharCode(1)`; penyahhut `initJrmap()` dan parser ujian dikemas kini.
  - Logo PNG diperkecil ke 359×132 (paparan sebenar 104px/88px lebar) dengan pilihan penapis optimal.
  - Font woff2 di-subset ke julat Arab + Latin yang dipakai (94,032 → 83,512 bait).
- `tools/test-jawi-rumi.js`: parser fixture ikut format JRMAP baharu.

## [1.7.3] - 2026-12-15

### Fixed

- `tools/test-jawi.js` menangani ralat `$ is not defined` daripada baki jQuery UI dalam blok skrip enjin; keempat-empat skrip ujian `npm test` kini keluar dengan kod 0.

### Changed

- Repo dibersihkan: `.venv/` (628 MB, 18,321 fail, tiada skrip Python) dan fail sisa ujian (`test-output.txt`, `test-rumi-output.txt`, `tools/test-jawi-rumi.js.bak`) dibuang.
- `.gitignore` menambah `.venv/`, `*-output.txt` dan `*.bak`.

## [1.7.2] - 2026-12-15

### Added

- Butang klik per-kata untuk memilih alternatif Jawi → Rumi dalam kad hasil, dengan keselamatan `pilihAlt`; `<details>` global dikekalkan.
- Halaman GitHub Pages (`index.html`).
- `tools/check-data.js`: semakan struktur `rumijawi.tsv` (lajur, medan, ruang tepi), disambung ke skrip `npm test`.
- Ujian tepi input dalam `tools/test-jawi.js`: 13 kes termasuk input kosong, ruang, tab, baris baru, CRLF, laluan Jawi dan emoji.

### Changed

- README: jadual ujian termasuk `check-data.js`, keputusan ujian dikemas kini dan senarai semak penerimaan daripada `cadangan3.md` bahagian 9.

## [1.7.1] - 2026-12-13

### Added

- Button **Semak di DBP** dalam kad kata: buka PRPM DBP untuk semakan ejaan rasmi.
- Dokumentasi developer: cara jana semula peta Jawi → Rumi dan guna `loadEngine`.

### Changed

- README ditulis semula untuk pelajar sekolah menengah, guru dan penyumbang.
- Tata letak `.pane-head` membalut baris supaya butang alat tidak terpotong pada skrin sempit.
- Ranking Jawi → Rumi: `بوروڠ` kini memilih `burung` dahulu dengan `borong` sebagai alternatif.
- `tools/build-jrmap.js` menerima input korpus dan laporan yang tiada tanpa gagal; fallback ke fixture repo.

### Fixed

- Alat build tidak lagi gagal `ENOENT` apabila `tools/visual/karangan-rumi.txt` atau `tools/audit/rumijawi-report.json` tiada.
- `DEMO.md` tidak lagi merujuk tangkapan skrin yang telah dibuang.

### Removed

- Panel "Analisis perkataan", statistik audit, panel "Tentang enjin" dan butang "Jalankan ujian" dibuang daripada antara muka.
- Fungsi `runTests()`, `TEXT_TESTS` dan `jrGabung()` dibuang; ujian kekal dalam `tools/test-jawi.js`.
- Skrip pembangunan sekali jalan, laporan visual sementara dan metadata alat pembangunan dibuang.

## [1.7.0] - 2026-12-13

### Added

- Ranking homograf: calon Jawi disusun mengikut kekerapan dan konteks supaya kata berhomograf memilih ejaan yang lebih tepat.
- Varian ejaan dan 65 alias manual: enjin menerima bentuk ejaan alternatif yang sah tanpa menukar output rujukan.
- Butang **Semak di DBP** dalam kad kata membuka PRPM DBP untuk semakan ejaan rasmi.
- README ditulis semula dengan panduan langkah demi langkah untuk pelajar sekolah menengah, guru dan penyumbang.

### Changed

- `npm test` kini menjalankan `test-jawi.js`, `test-jawi-rumi.js` dan `check-ids.js` sahaja.
- Baseline Jawi → Rumi dikemas: 24 kes kehilangan maklumat yang diketahui didokumenkan; kes baharu menggagalkan ujian.
- Tata letak `.pane-head` membalut baris supaya butang alat tidak terpotong pada skrin sempit.
- `DEMO.md` dikemas kini: rujukan tangkapan skrin yang tiada dibuang, butang Semak di DBP ditambah.

### Removed

- Panel "Analisis perkataan", statistik audit dan panel "Tentang enjin" (jadual 709 ujian dalam UI) dibuang daripada antara muka.
- Fungsi `runTests()`, `TEXT_TESTS` dan `jrGabung()` dibuang; ujian kekal dalam `tools/test-jawi.js`.
- Skrip pembangunan sekali jalan, laporan visual sementara, metadata alat pembangunan dan `tools/gate-regression.test.js` dibuang.

## [1.6.2] - 2026-12-08

### Changed

- Nota dikemas kini berdasarkan bahan PUEJBMD: pembetulan kumpulan sambungan huruf, hamzah dan contoh homograf; topik ta marbutah, nama khas, akronim, singkatan dan angka ditambah.
- Hierarki sumber dan batas enjin dijelaskan. Tiada perubahan tingkah laku enjin.

## [1.6.1] - 2026-12-08

### Added

- Test diagnostik bulatan Rumi→Jawi→Rumi dalam `tools/test-jawi.js`: `Bulatan: N/691`, maksimum 8 contoh gagal, tiada perubahan `exitCode` CI.

### Changed

- Rujukan piawaian ejaan diselaraskan kepada **Pedoman Umum Ejaan Jawi Bahasa Melayu Dewan (PUEJBMD) 2020**: teks UI, nota enjin, komen kod dan label ujian kini guna `PUEJBMD`; tiada perubahan tingkah laku enjin.

## [1.6.0] - 2026-12-08

### Added

- Enjin Jawi→Rumi hibrid berasaskan `jrmap`: 64,505 kunci Jawi daripada 66,667 pasangan `rumijawi.tsv`, disusun DBP > MUIP > pasangan asal. Data gzip-base64 ditanam dalam HTML satu fail dan dibuka dengan `DecompressionStream`.
- `tools/build-jrmap.js`, `tools/jrmap-node.json`, `tools/test-jawi-rumi.js`; had saiz CI `1500000` bait.
- `normalizeJawiRumi()`, `jawiRumiCari()`, `tukarJawiRumi()`, `initJrmap()`, fallback `TESTS`/`EXCEPTIONS` dan status `perlu semak` / label `[tekaan]`.

### Changed

- Panel Jawi→Rumi kini guna kamus penuh, bukan `REVERSE` kecil daripada `TESTS` + `EXCEPTIONS`. `normalizeJawi()` tidak diubah; Rumi→Jawi, ID, papan kekunci, tema dan navigasi kekal.
- Snapshot REGRESI dibekukan semula selepas pertukaran enjin Jawi→Rumi: `keys=0 review=0 tukar=0`.
- `tools/test-jawi.js`, `tools/snapshot-rj.js`, `tools/ui-smoke.html`, `tools/ui-smoke.spec.js` dikemas kini untuk enjin baharu.

### Removed

- `REVERSE`, `cariTerbalik()`, `tukarJawiKeRumi()` daripada blok Jawi→Rumi.

### Fixed

- Aliran `DecompressionStream` guna `Blob.stream().pipeThrough()`; tiada rejection tak terurus daripada `writer.write()`/`writer.close()`.
- Placeholder `Memuat kamus…` semasa kamus dinyahmampat; output fallback tidak lagi ditukar senyap selepas itu.
- Ujian `test-jawi-rumi` menghantar peta eksplisit dan menyemak `JRMAP_GZIP` terhadap fixture (13/13).
- Had 12 gabungan `jrGabung()` dibuang; `ui-smoke` gagal eksplisit selepas 5 saat; spec Playwright bercabang ikut ketersediaan API.

## [1.5.0] - 2026-12-07

### Changed

- Rumi → Jawi kini mengikut **PUEJBM 2005/2020** sahaja; enjin Rumi → Jawi dibaiki di seksyen `1. JADUAL HURUF`–`5. PEMPROSESAN TEKS`.
- Snapshot REGRESI dibekukan sebelum/selepas: 300 input `tukarJawiKeRumi`, `JAWI_KEYS`, 300 `needsReview`. Beza luar skop `0`.
- `EXC_RJ` berasingan; tidak disuap ke `KNOWN`/`JAWI_KEYS`/`REVERSE`/`TESTS`.

### Fixed

- Petikan `'…'`/`‘…’` kekal; apostrof dalaman seperti `Qur'an` dibuang untuk carian kamus.
- `e-mel`, `Terengganu`, `Ahmad`, `Abdullah`, `Ali`, `Ismail`, `warganegara`, `kewarganegaraan` guna ejaan khas berlabel `[peraturan]`.
- `dimakan` → `دماکن`; akar `k` sebelum `-an` guna qaf: `tindakan`, `kedudukan`, `pergerakan`, `penyelidikan`, `pemilikan`.
- Kata ganda berimbuhan mengekalkan alif pada unsur pertama: `bersuka-suka`, `bersama-sama`.
- Reviewer bebas: tiada Critical; 3 Important + 3 Minor dibaiki.

## [1.4.1] - 2026-12-06

### Fixed

- `JAWI_RECENT`/`simpanRecent`/`jawi-recent`/`JAWI_DATA` kod mati dibuang; `JAWI_KEYS` dihitung terus. `.papan-head-akses` CSS mati dibuang.

### Changed

- `graphify-out` dikemas kini `graphify update` (`1043` nod, `1181` tepi). Fail arkib buang. `tools/audit/load-engine.js`; `diff-tests` `test-jawi.js` vs `jawi-converter.html`.

### Removed

- Buang `jawi-converter.backup.html`, `tools/checkpoints/*`, `tools/style.css`, `tools/body.html`.

## [1.4.0] - 2026-12-06

### Fixed

- Papan kekunci Jawi telefon: `#latihPapan` `max-height:min(36dvh,280px)`, `.papan-key` `38px`, `min-width:36px`, `gap:4px`, `.papan-scroll` `min-height:72px` + `overflow-y:auto`, `.papan-pinned` tidak terpotong. `.papan-head` `min-height:28px`, `margin-bottom:4px`, butang `Tutup` `28px`. `--papan-h` `ResizeObserver`, `scrollIntoView block:start`, `inputmode=none`, `preventScroll`.
- `.papan-head` tidak lagi ada `.papan-head-akses`/`data-semak`/`data-langkau`; `Semak`, `Langkau`, `Mula semula` di bawah textarea kekal.
- `kiraPapanH`/`papan-h`, short-screen `body.keyboard-open`, `scrollIntoView block:start` + kira `scrollBy`.

### Removed

- `.papan-kerap` `Kekunci kerap` + `kerapKeys()` dibuang. `.papan-scroll` mengandungi kekunci non-ruang (44), `.papan-pinned` `␣` + `⌫`. `.papan-key` ruang tidak berulang; `␣ <small>␣</small>` dibuang. `.papan-kerap` CSS dibuang.

## [1.3.1] - 2026-12-06

### Fixed

- `#latihPapan` pada mobile tidak menutup `#latihJawab`: `max-height` dikurangkan ke `min(45dvh, 360px)`. Nilai Jawi tetap masuk dan kelihatan di atas papan; `.papan-scroll` masih `min-height:120px` + `overflow-y:auto`. Ujian Playwright telefon mengesahkan `value="سلامت"`, `inputBottom <= keyboardTop`, `scrollClient=120`, `scrollHeight=344`.

## [1.3.0] - 2026-12-06

### Fixed

- Papan kekunci Jawi pada mobile: `.papan-scroll` mempunyai `min-height:120px`, `flex:1 1 auto`, `max-height:none`, `overflow-y:auto`; `.latih-papan` `max-height:min(70dvh, 520px)`, `.papan-pinned` tidak kena potong. Bukan lagi `max-height:30dvh` + `8dvh`. Ujian Playwright telefon mengesahkan boleh scroll dan butang bawah nampak.
- Nama `#songsangPapan`/`#jawiRumiPapan` → `#papanKekunciJawi`; `#songsangPapanBuka`/`#jawiRumiPapanBuka` → `#papanKekunciJawiBuka`.

## [1.2.0] - 2026-12-06

### Added

- Mod `Ejaan betul` dalam Latihan: Rumi dipaparkan, pelajar memilih Jawi betul daripada ejaan salah yang dijana automatik mengikut kaedah.
- Penapis `Kaedah`, pilihan 5/10/20 soalan, butang `Dengar`, petunjuk dan ringkasan kata yang salah.
- Kategori `akhir` (Ca.Ca) dan `kamus` (nota `pengecualian PEJYD`). Pengelas `kaedahBaca` guna suku kata dan nota `dbg`, bukan regex pada Rumi. Taburan: Baca 25% lazim, Tulis 4% lazim.
- Entri `EXCEPTIONS` baharu: `pantas`, `pentas`, `kancing`, `kencing`, `rambang`, `lantang` dan pasangannya; hiat `u+i` kini menulis hamzah (`keruing`, `buih`, `suis`).

### Fixed

- `LATIH_PETUNJUK` dikira dalam `paparSoalan()` untuk soalan semasa, bukan selepas jawapan.
- Skor terbaik disimpan sebagai peratus dengan kunci localStorage berasingan `jawi-best-tulis`, `jawi-best-baca`, `jawi-best-ejaan`; label `Terbaik: N%` disegar setiap kali mod ditukar.
- Kata yang dijawab betul dalam mod ulangan dibuang daripada `LATIH_SALAH`. Penapis dengan 0 kata memaparkan mesej jelas, bukan jatuh semula ke semua kata.
- `BACA_WORDS`: `mata` kini `مات`; `sawah` kini `ساوه`.
- Kocokan guna Fisher–Yates; pilihan salah dalam mod Baca diutamakan daripada kategori, panjang dan huruf pertama yang sama.
- Butang Jawi dalam mod `Ejaan betul` guna `var(--jawi)`, `var(--type-2xl)` dan tinggi yang menyesuaikan diri; teks Rumi guna `var(--sans)` dan align kiri melalui kelas `.baca-word.rumi`.

### Changed

- Harness UI smoke dikemas kini untuk kocokan deterministik dan skor peratus; ujian Playwright bertambah kepada 9/9.

### Renamed

- `paparSongsang()` → `paparJawiRumi()`.
- `tukarSongsang()` → `tukarJawiKeRumi()`.
- `data-tab="songsang"` → `data-tab="jawiRumi"`.
- `data-panel="songsang"`, `#panel-songsang` → `data-panel="jawiRumi"`, `#panel-jawiRumi`.
- `#songsang` → `#jawiRumi`.
- `#songsangIn` → `#jawiRumiMasukan`.
- `#songsangButang` → `#jawiRumiButang`.
- `#songsangOut` → `#jawiRumiKeluaran`.
- `#songsangPapan` → `#papanKekunciJawi`.
- `#songsangPapanBuka`, `songsangPapanBuka` → `#papanKekunciJawiBuka`, `papanKekunciJawiBuka`.
- `.songsang-*` → `.jawi-rumi-*`.
- `Jawi → Rumi` keluaran langsung: fungsi `paparJawiRumi()` dipasang pada `input` selain butang `Tukar`; tiada output lama; id `#songsang` tiada.

### Audit

- `batch2-diff.js`: `require('batch2.json')` → `require('./batch2.json')`.
- Tambah `tools/audit/test-alat.js` + `npm run audit:alat`: 18/18 alat audit luar talian yang tidak menulis fail.

## [1.1.0] - 2026-12-05

### Added

- Mod `Baca` dalam panel Latihan: baca perkataan Jawi yang dipaparkan besar, pilih ejaan Rumi betul daripada 4 pilihan, maklum balas dengan sebab daripada data ejaan PEJYD, skor 10 soalan. Tukar antara mod `Tulis` (tulis jawapan) dan `Baca` (pilihan ganda) tanpa keluar panel. Tiada pautan luaran; fail kekal satu fail luar talian.
- Tambah lebih 200 contoh soalan bagi kedua-dua mod latihan: `Tulis` (`TESTS`: 691 entri) dan `Baca` (`BACA_WORDS`: 266 entri), dijana melalui enjin `convertWord` supaya ejaan PEJYD betul.
- Reka bentuk mod `Baca`: butang `Papan kekunci Jawi` (`latihTogal`) disembunyikan dan papan kekunci ditutup semasa mod Baca (pilihan ganda, tidak perlu penulisan); muncul semula apabila balik ke mod `Tulis`.
- Nota pembelajaran Jawi dalam tab `Nota`: asas membaca (arah kanan ke kiri, vokal, tiga kelompok sambungan huruf), lapan kaedah ejaan PEJYD dengan contoh, dan langkah mengeja/membaca untuk pemula. Nota enjin sedia ada dikekalkan sebagai `Had enjin dan sumber`.

### Changed

- Tulis semula `README.md` sepenuhnya dalam bahasa Melayu Malaysia: cara guna untuk pelajar dan guru, ringkasan tab, ciri, struktur repo, arahan ujian, status semasa dan sejarah versi. Nombor ujian dan saiz fail diselaraskan dengan keadaan semasa.

### Fixed

- Latihan Jawi kini guna istilah Malaysia sepenuhnya. Lima belas perkataan diganti dengan: `kerana`, `bahagian`, `bila`, `salji`, `ais`, `sihat`, `stadium`, `juruterbang`, `atuk`, `minit`, `semalam`, `batu bersurat`, `punggung`, `perut`, `anak-anak`.
- Empat frasa latihan (`hari ini`, `di sini`, `di sana`, `di mana`) kini dipaparkan dalam tulisan Jawi, bukan teks Latin.
- Ujian Node menambah semakan bahasa: gagal jika perkataan luar muncul dalam `TESTS` atau `BACA_WORDS`, jika medan Jawi mengandungi huruf Latin, atau jika jawapan Rumi berulang.
- Buang dua istilah luar daripada senarai heuristic enjin supaya kod sumber juga guna istilah Malaysia.
- Ujian UI Playwright menyemak teks semua tab terhadap senarai kata larangan.
- Bersihkan fail arkib (`jawi-converter.backup.html` dan `tools/checkpoints/*.html`): buang istilah luar daripada senarai heuristic supaya tiada lagi dalam mana-mana fail kod yang dikesan. `dompet` dikekalkan kerana ia perkataan Melayu DBP (Jawi `دومڤيت`).

## [1.0.9] - 2026-12-05

### Fixed

- CI size limit raised from 300 KB to 512 KB after the v1.0.8 Jawi wordmark was embedded as a data URI. The deliverable stays one offline HTML file; the new limit still guards against accidental bloat.
- Papan kekunci latihan tidak lagi terbuka sebelum latihan bermula, jadi butang `Mula` boleh ditekan pada telefon.
- Butang `Semak` dan `Langkau` ditambah pada kepala papan kekunci supaya tindakan utama kekal boleh dicapai walaupun papan kekunci menutup baris butang di bawah.
- Papan kekunci latihan dihadkan kepada `30dvh`, dan senarai kekunci `8dvh` pada peranti sentuh, supaya soalan dan medan jawapan tidak tertutup.
- Fokus pada tajuk panel kini hanya berlaku untuk pengguna papan kekunci. Ketikan tetikus atau sentuh tidak lagi menyebabkan panel melompat kira-kira 36px dan menelan ketikan pertama.
- Kawasan sentuh slider saiz dinaikkan kepada 24px, dan 44px pada peranti sentuh, tanpa mengubah rupa trek.
- Ujian Playwright menambah semakan slider dan papan kekunci latihan pada telefon, termasuk tekanan `Semak` dalam papan kekunci.
- Rekabiti sistem reabiti: tambah token saiz (`--type-xs` hingga `--type-2xl`, `--type-jl`, `--type-jw`, `--type-mark`) dan warna (`--ink-light`, `--surface-dark`, `--accent-soft`, `--backdrop`) kepada CSS, dan dokumentasikan dalam `DESIGN.md`. Runtuhkan semua nilai font-size literal ke token; gantikan radius `5px/7px/9px/11px/16px/20px` kepada `--radius-sm`/`--radius-lg`. Jumlah jumpaan detektor turun daripada 41 kepada 0.
- `.workspace` tambah `padding:12px` supaya teks tidak menempel tepi bekas (detektor `cramped-padding` dipadam).
- Dialog `.sheet` guna `var(--shadow-2)` dan `border-radius:var(--radius-lg)` bukannya bayang 70px + radius 20px literal; backdrop guna `var(--backdrop)`. Menyusun samada tepi atau ketinggian, bukan keduanya pada setiap permukaan melayang.

## [1.0.8] - 2026-12-01

### Changed

- Logo `ج` pada header dan dalam keadaan kosong ditukar kepada wordmark Jawi yang disimpan sebagai data URI. Fail kekal satu fail luar talian.
- Header mendapat garis bawah dan bayang halus pada logo.
- Data URI logo disimpan sekali dalam pembolehubah CSS `--jawi-logo` dan dikongsi kedua-dua logo.
- Ikon nav ditukar kepada arrow kanan, topi graduasi, dan arrow kiri. Semua ikon SVG 18px dengan ketebalan garis 1.6px yang sama.
- Subtitle header ditulis semula sebagai ayat penuh: "Tukar Rumi ke Jawi mengikut PEJYD DBP."
- Nota di panel Tukar dipendekkan kepada "Ejaan Jawi di sini mengikut piawaian PEJYD DBP."
- Label `PEJYD` dibuang dari header kerana maklumat itu sudah ada pada subtitle.
- Papan kekunci Jawi kini bottom sheet dengan ruang dan padam dipin, kekunci kerap di baris atas, dan petunjuk Rumi di bawah setiap glif.
- Tindakan `Salin` melekat di atas nav bawah. Saiz, salin ikon dan muat turun dipindah ke "Pilihan hasil".
- `Kosongkan` ditukar ke `Padam semua teks` dengan toast undo tujuh saat. Draft teks disimpan dalam localStorage.
- Teks lencana semak dipanjangkan dan disertakan petunjuk "Tekan untuk sebab".
- Penamat latihan menyatakan skor, skor terbaik dan tindakan seterusnya.
- Label nav dinaikkan dari 10.56px ke 11.52px. Placeholder tidak lagi digunakan untuk mengurangkan kontras teks.
- Kad `panel` bersarang ditukar ke `stack` untuk mengurangkan kedalaman visual.

### Added

- `jawi-recent` menyimpan sehingga lapan glif yang paling kerap digunakan.

### Tests

- Ujian UI 46/46. Tambahan semakan untuk draft, undo padam, kekunci terakhir, dan notis salin.

## [1.0.7] - 2026-11-30

### Changed

- Skrol panjang ditukar kepada empat tab: Rumi > Jawi, Latihan Jawi, Jawi > Rumi dan Nota.
- Aplikasi dinamakan semula kepada Kamus Jawi.
- Papan kekunci Jawi kini 45 kekunci selepas semakan terhadap abjad 37 huruf DBP.
- Fokus keyboard pada heading tab kini kelihatan.

### Added

- Papan kekunci Jawi dalam tab Jawi > Rumi untuk telefon tanpa papan kekunci Jawi.

### Removed

- Empat pilihan ejaan dan simpanan localStorage mereka.
- Kekunci `ؤ`. DBP menulis hamzah dengan `ء`, contohnya `mukmin` → `موءمن`.

### Tests

- Node: 1442/1442, songsang 691/691.
- UI Playwright: 42/42.
- Peranti sebenar: WhatsApp → Chrome lulus.

## [1.0.6] - 2026-11-29

### Fixed

- Apostrof lengkung `’`, `‘` dan `ʼ` dinormalisasi kepada `'` di awal `convert()`, jadi `Qur’an` menjadi `قرءان`.
- Kata pinjaman berakhir `-matik`, `-netik`, `-litik`, `-metik`, `-anik`, `-onik`, `-inik`, `-amik`, `-asik`, `-stik`, `-logik` dan `-mik` tidak lagi ditulis dengan qaf. `cantik` dan `titik` kekal dengan kaf natif.
- Diftong `ea` ditulis `يا`, membetulkan `kreatif`, `kreativiti`, `gear` dan `ear`.
- `perintang` kini dipecahkan sebagai `pe- + rintang`, hasilnya `ڤرينتڠ`.
- `senarai` dipindah daripada `E_TALING` ke `E_PEPET`, hasilnya `سناراي`.
- `mewah` dibuang daripada `E_PEPET` supaya tidak lagi wujud dalam dua senarai serentak.
- Entri khas ditambah untuk kata RBT dan `tanggungjawab`. Komentar `kuat` diselaraskan dengan `قوات`.

### Changed

- `https://kamus.dbp.gov.my/` kembali menjadi rujukan utama audit enjin. PRPM@DBP kini semakan silang.
- `npm run audit:dbp` menjalankan semakan utama Kamus DBP.

### Removed

- `tools/audit/check-models-in.json`, senarai model AI yang tidak berkaitan dengan projek.
- `tools/audit/engine.txt`, salinan enjin lama yang sudah ada dalam checkpoint.
- Folder `test-results/` yang dijana oleh Playwright.

### Added

- Folder `tools/audit/` dengan 35 skrip audit dan 28 fail data. Laluan ditukar kepada relatif repo dan didokumentasikan dalam `tools/audit/README.md`.
- `tools/audit-karangan.js` untuk audit karangan `.txt` melalui Playwright.
- `tools/audit/prpm-audit.js` untuk semakan silang PRPM@DBP.
- Skrip npm: `audit:dbp`, `audit:verify`, `audit:local`, `audit:exceptions`, `audit:prpm`.
- Runner UI CI ditukar daripada Puppeteer kepada `@playwright/test` dan Chromium. Butiran: `docs/PLAYWRIGHT-MIGRATION.md`.

### Tests

- Node: 1442/1442 (720 enjin, 691 songsang, 31 kes khas).
- Halaman: 709/709.
- UI smoke: 40/40.
- Semakan DBP ke atas 30 kata bug: 16 sama, 0 beza, 14 tiada entri.

## [1.0.5] - 2026-11-28

### Changed

- Ayat panel Nota ditulis semula dengan gaya yang lebih terus dan profesional. Tiada perubahan pada enjin atau ujian.

## [1.0.4] - 2026-11-28

### Changed

- PRPM@DBP (`https://prpm.dbp.gov.my/`) menjadi rujukan utama untuk semakan jawi; `kamus.dbp.gov.my` menjadi data historikal.
- `mempunyai` → `ممڤوڽاءي` mengikut PRPM.
- `prpm-audit.js` mengabaikan aksara kawalan U+0081 daripada HTML PRPM semasa perbandingan.

## [1.0.3] - 2026-11-28

### Added

- Tiga entri `EXCEPTIONS`: `swt` → `سبحانه وتعالى`, `saw` → `صلى الله عليه وسلم`, `alalaq` → `العلق`.
- Ujian Node untuk ketiga-tiga kes khas dan satu ujian UI tambahan.

## [1.0.2] - 2026-11-28

### Added

- Dialog **Salin Jawi** sebagai fallback apabila `navigator.clipboard` dan `document.execCommand` gagal pada fail `file://` iOS. Teks dipaparkan dalam textarea sedia dipilih.
- Dua ujian UI baharu: salin manual bila clipboard gagal, dan salin biasa tidak terjejas bila clipboard berjaya.

## [1.0.1] - 2026-11-28

### Fixed

- Mod latihan tidak lagi memfokuskan kotak jawapan secara automatik pada peranti sentuh, supaya papan kekunci asli tidak menutup papan kekunci Jawi.
- Jawapan salah kini memaparkan sebab ringkas daripada nota enjin.
- 46 kekunci Jawi kini berada dalam bekas 150px boleh skrol, bukan satu `flex-wrap` panjang.
- Songsang Jawi ke Rumi membuang tanda baca daripada hujung frasa sebelum padanan: `بسم الله،` → `bismillah,`.
- Harness ujian Node dan semakan ID guna laluan relatif `__dirname`, supaya CI boleh dijalankan di Linux.

### Added

- Ujian regresi UI dalam CI melalui Puppeteer (`tools/ui-smoke.ci.js`).
- Ujian songsang ke atas kesemua 691 pasangan `TESTS` dalam harness Node.
- Laporan Lighthouse dan screenshot pengesahan rupa dalam `tools/visual/`.

## [1.0.0] - 2026-11-28

### Added

- Penukar Rumi ke Jawi satu fail, luar talian, untuk fail WhatsApp dan telefon.
- Kad kata: Rumi, Jawi, suku kata, cara ejaan, butiran teknikal.
- Isyarat "perlu semak" dengan lencana dan senarai tertapis.
- Had 200 kata dengan nota teks panjang.
- Audio Rumi melalui Web Speech API: auto-suara `ms-*`, pemilih suara, slider laju.
- Chip contoh dan panel ujian di footer.
- Mod latihan 10 kata dengan skor terbaik.
- Papan kekunci Jawi 46 kekunci untuk telefon.
- Panel Jawi ke Rumi dengan padanan frasa dan label anggaran.
- Repo GitHub, README, dan GitHub Actions.

### Tests

- Node: 720/720, kemudian 1411/1411 dengan ujian songsang.
- Halaman: 709/709.
- UI smoke: 36/36.
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100.

[1.0.6]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.6
[1.0.5]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.5
[1.0.4]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.4
[1.0.3]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.3
[1.0.2]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.2
[1.0.1]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.1
[1.0.0]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.0
