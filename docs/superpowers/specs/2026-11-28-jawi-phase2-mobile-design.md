# Fasa 2 — Latihan, Papan Kekunci Jawi, Jawi→Rumi

Tarikh: 28 November 2026

## 1. Niat

Fail HTML ini akan dihantar melalui WhatsApp dan dibuka oleh pelajar di telefon. Kegunaan sebenar: pelajar membuka fail dari WhatsApp/Downloads dengan Chrome Android, tanpa hosting, tanpa rangkaian. Fasa 1 sudah menukar Rumi→Jawi dengan kad kata, isyarat semak, audio, dan contoh. Fasa 2 perlu menambah latihan ejaan, bantuan menaip Jawi di telefon, dan rujukan songsang Jawi→Rumi.

PWA **tidak** dibina: service worker tidak boleh didaftarkan dari `file://` atau lampiran WhatsApp, jadi "pasang seperti app" tidak boleh dicapai oleh cara pengedaran ini. PWA kekal ditangguh kecuali aplikasi dihos pada HTTPS — di luar skop.

## 2. Matlamat

- Kekalkan **satu fail HTML**, ≤ 307,200 bait, tiada CDN/`http`, buka terus dari telefon.
- Mod latihan: 10 kata rawak daripada `TESTS`, pelajar menaip Jawi, Semak membanding dengan enjin, skor dipaparkan.
- Papan kekunci Jawi pada telefon: tekan aksara terus masuk ke kotak jawapan latihan.
- Jawi→Rumi: peta songsang best-effort daripada data yang sudah ada; tanda "anggaran" bila padanan tidak unik.
- Kekalkan ujian sedia ada: Node `720/720`, halaman `709/709`, UI smoke `21/21` (akan ditambah).

## 3. Bukan matlamat / Anti-matlamat

- PWA, service worker, manifest, hosting, atau URL khas.
- Sebutan Jawi rakaman; audio kekal Rumi melalui Web Speech API seperti fasa 1.
- Reverse transliterasi yang sempurna untuk Jawi arbitrari — `e` pepet/taling, hamzah dan konsonan saksi tidak boleh dipulihkan dengan tepat.
- Mengubah output atau peraturan enjin Rumi→Jawi.
- Penyimpanan senarai kata baharu yang memerlukan audit DBP/MUIP baharu.

## 4. Kekangan

- Satu fail, luar talian, `lang="ms"`, UI Melayu.
- Telefon: sasaran sentuhan ≥ 44px, input ≥ 16px, tiada limpahan mendatar, dialog sebagai bottom sheet ≤ 620px.
- Tiada git; checkpoint salinan fail dalam `tools/checkpoints/`; ledger di `.superpowers/sdd/`.
- `build.js` tidak boleh dijalankan.
- Butang dan status mesti boleh dicapai pembaca skrin.

## 5. Pendekatan dipertimbangkan

### A. Semua ciri dalam satu fail (dipilih)

Tambah dua `<details>` panel baharu — `Latihan` dan `Jawi → Rumi` — serta papan kekunci dalam panel latihan. Semua data dan logik sudah ada dalam fail; tiada fail baharu. Sesuai untuk WhatsApp. Kos: fail membesar dan UI menjadi lebih padat, perlu susun dengan kemas.

### B. PWA + fail berasingan (ditolak)

`sw.js`, `manifest.webmanifest`, ikon. Memberi "Add to Home Screen" hanya bila dihos HTTPS. Tidak berguna untuk lampiran WhatsApp dan melanggar janji satu fail. Kos: pengedaran jadi rumit untuk pelajar.

### C. Versi Hos + versi fail (ditolak)

Dua edisi perlu diselenggara; risiko jurang ciri. Kos: kerja dua kali, bukan keperluan pelajar.

## 6. Reka bentuk — bahagian yang sudah diputuskan

### 6.1 Mod latihan

- Panel `<details id="latih">` dalam `<main>`, selepas panel kawalan.
- Sumber soalan: `TESTS` (691 pasangan Rumi→Jawi yang diaudit). Pilih 10 unik secara rawak dengan `Math.random()` semasa mula.
- Paparan: `Soalan 3 / 10`, perkataan Rumi besar, kotak input Jawi, butang `Semak`, `Langkau`, `Mula semula`.
- Perbandingan: normalisasi jawapan — buang ruang, tukar U+0643→U+06A9, U+06AC→U+0762, buang ZWNJ/ZWJ — kemudian banding dengan `convertWord(rumi, REF_OPTIONS).text` yang dinormalisasi sama. `REF_OPTIONS = { affix:true, hamzah:true, qaf:true, digits:false }` (sama seperti `runTests()`), supaya skor tidak berubah bila pelajar mengubah suis di panel utama. Ini keputusan pembina: latihan menguji ejaan rujukan DBP, bukan tetapan semasa.
- Maklum balas: betul/salah, ejaan betul, dan sebab ringkas bila ada nota enjin. Skor `n / 10`.
- Best score disimpan `jawi-practice-best` dalam `localStorage`; ralat storage diabaikan.
- `aria-live` mengumumkan soalan dan keputusan.

### 6.2 Papan kekunci Jawi

- Baris kekunci muncul di bawah kotak jawapan latihan, hanya bila peranti sentuh atau bila butang `Papan kekunci Jawi` ditekan.
- Aksara: kesemua aksara yang muncul dalam jawapan `TESTS` dan `EXCEPTIONS` (termasuk `ک`, `ع`, `ح`, `ص`, `أ`, `ط`, `ض`, `ظ`, `ى`, `إ`, di samping nilai `CONS`/`DIGRAPH`, matres `ا و ي`, hamzah `ء ئ ؤ`, `ة`, `٢`) serta tanda baca `، ؛ ؟`. Set ini dikira sekali semasa muat dari data sedia ada; setiap kekunci ≥ 44px pada peranti sentuh, susun dalam tiga baris boleh skrol. Ini keputusan pembina: jangan tapis soalan yang tidak boleh ditaip.
- Tekan kekunci menyisip aksara pada kedudukan kursor input; butang `⌫` memadam satu aksara.
- Papan kekunci tidak muncul di panel penukar utama — hanya di latihan, supaya tidak mengganggu penulisan Rumi.

### 6.3 Jawi→Rumi

- Panel `<details id="jawiRumi">` dalam `<main>`.
- Input Jawi, butang `Tukar`, output Rumi.
- Bina `REVERSE` sekali semasa muat: untuk setiap pasangan dalam `TESTS` dan setiap kunci `EXCEPTIONS`, peta `normalize(jawi)` → senarai Rumi unik mengikut turutan kemasukan. Pasangan penuh diutamakan, jadi `ماکنن` → `makanan` dan `دبوک` → `dibuka`, bukan sekadar akar.
- Untuk input dengan ruang, cuba padanan frasa paling panjang (maksimum 4 token) terhadap kunci `REVERSE` dahulu — ini menangani `بسم الله`, `عيد الفطري`, dll. Keputusan pembina: frasa yang sepadan tidak dipecahkan.
- Token yang tinggal ditukar satu per satu:
  1. cuba padanan tepat dalam `REVERSE`;
  2. jika gagal, cuba buang akhiran Jawi diketahui (`ڽ`, `ن`, `اکن`) atau awalan (`بر`, `د`, `ڤم`, `من`) lalu cuba padanan semula; hasil ini dikira **anggaran** kerana imbuhan Rumi asal tidak boleh dipulihkan dengan pasti;
  3. jika masih gagal, kekalkan token dengan tanda `?`.
- Jika mana-mana token ada > 1 padanan atau gagal, paparan diberi label **anggaran**. Padanan utama ialah Rumi pertama dalam senarai `REVERSE`; alternatif dipaparkan dalam `<details>` kecil mengikut turutan yang sama. Ini keputusan pembina: `سنة` memaparkan `sunnah`, dengan `sunat` sebagai alternatif.
- Tanda baca Jawi `، ؛ ؟` ditukar semula ke `, ; ?`. Tiada angka Arab ditukar (pilihan `optDigits` tidak mempengaruhi songsang).

### 6.4 Integrasi dan ujian

- Tiada perubahan pada enjin `convert`/`convertWord`; hanya fungsi UI baharu.
- UI smoke `tools/ui-smoke.html` ditambah: latihan 10 soalan + skor, papan kekunci menyisip aksara, `Jawi→Rumi` tepat untuk `سلامت`, padanan frasa `بسم الله`, label anggaran untuk `سنة` → `sunnah` dengan alternatif `sunat`, tiada ralat konsol.
- Checkpoint `10-fasa2.html`; `jawiconverter.md` dan ledger dikemas kini.

## 7. Serah kepada pembina

- Susun panel baharu supaya tidak menolak footer terlalu jauh di telefon; gunakan `<details>` tertutup secara lalai.
- Namakan ID: `latih`, `latihSoal`, `latihJawab`, `latihPapan`, `latihSemak`, `latihLangkau`, `latihMula`, `latihSkor`, `songsang`, `songsangIn`, `songsangOut`, `songsangButang`.
- Fungsi: `mulakanLatihan()`, `semakJawapan()`, `tulisJawi(ch)`, `tukarJawiKeRumi(text)`.
- Simpan kiraan `SEMAK_*` sedia ada; jangan guna semula nama `needsReview`.
