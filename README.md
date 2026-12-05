# Kamus Jawi v2

Kemas kini: 6 Disember 2026. Versi pakej dan penerbitan semasa: `1.3.0`. Rekod perubahan penuh ada dalam `CHANGELOG.md`.

## 1. Apa projek ini

`jawi-converter.html` ialah aplikasi **satu fail** yang menukar teks Rumi kepada tulisan Jawi mengikut peraturan PEJYD dan DBP. Semua kod, gaya, fon dan ujian tertanam di dalam fail itu. Aplikasi ini **berfungsi sepenuhnya luar talian**: tiada CDN, tiada alamat `http`, tiada pelayan, dan tiada data dihantar keluar dari peranti.

Kegunaan utama: guru menghantar fail ini melalui WhatsApp kepada pelajar. Pelajar membukanya dengan Chrome di telefon, sama ada terus dari WhatsApp atau dari folder `Downloads`. Tiada pemasangan dan tiada perkhidmatan hos diperlukan.

Fail yang dihantar kepada pengguna ialah **`jawi-converter.html`**.

## 2. Cara menggunakan

### 2.1 Untuk pelajar

1. Terima fail `jawi-converter.html` daripada guru melalui WhatsApp.
2. Buka fail itu dengan Chrome. Jika WhatsApp memaparkannya secara dalaman, tekan `⋮` kemudian pilih **Buka dengan Chrome** (`Open with Chrome` pada sesetengah telefon) atau **Buka dalam pelayar** (`Open in browser`).
3. Pada tab **Tukar**, taip atau tampal teks Rumi. Hasil Jawi muncul serta-merta di sebelah kanan (di bawah, pada telefon).
4. Tekan mana-mana perkataan Jawi untuk membuka **kad kata**: ejaan besar, suku kata, contoh ayat dan butiran teknikal yang boleh dilipat.
5. Guna butang **Salin** untuk membawa hasil Jawi ke papan klip. Jika salinan biasa gagal pada iOS, aplikasi membuka dialog **Salin Jawi** dengan teks sedia dipilih; tekan **Salin** sekali lagi.
6. Guna butang **Muat turun fail teks** untuk menyimpan hasil sebagai fail `.txt`.
7. Pada tab **Latihan**, pilih mod **Tulis** (menaip Jawi), **Baca** (memilih Rumi yang betul) atau **Ejaan betul** (memilih Jawi yang betul daripada ejaan janaan). Tekan **Semak** atau **Langkau**. Pilih **Kaedah** untuk satu topik dan **Soalan** untuk 5, 10 atau 20 soalan. Skor terbaik dan senarai kata yang salah disimpan pada peranti; butang **Latih kata yang salah** muncul selepas sesi pertama.
8. Jika telefon tiada papan kekunci Jawi, tekan **Papan kekunci Jawi** untuk membuka papan kekunci dalam aplikasi. Ia hadir dalam mod **Tulis** dan dalam tab **Jawi > Rumi**.
9. Pada tab **Nota**, baca asas membaca Jawi, lapan kaedah ejaan PEJYD dengan contoh, dan langkah mengeja untuk pemula.
10. Pada tab **Jawi > Rumi**, tampal teks Jawi lalu tekan **Tukar**. Label **anggaran** bermaksud padanan itu tidak unik dan mungkin mempunyai beberapa alternatif.

Guna bar navigasi bawah pada telefon atau bar tepi pada komputer untuk bertukar tab. Tukar tema terang dan gelap dengan ikon bulan atau matahari di penjuru kanan atas.

### 2.2 Untuk guru — menghantar melalui WhatsApp

1. Muat turun `jawi-converter.html` daripada penerbitan GitHub atau guna fail di repo ini.
2. Hantar fail itu ke kumpulan WhatsApp pelajar sebagai **lampiran fail** (`document`), bukan sebagai teks sembang.
3. Kekalkan nama fail dengan akhiran `.html`. Jangan tukar kepada `.txt`.
4. Beritahu pelajar supaya **membuka dengan Chrome**, bukan paparan dalaman WhatsApp.
5. Selepas dibuka, aplikasi kekal berfungsi walaupun internet diputuskan.

Ayat contoh untuk dihantar:

> Assalamualaikum. Ini fail Kamus Jawi. Buka dengan Chrome, bukan paparan WhatsApp. Taip Rumi, terus keluar Jawi. Tekan perkataan Jawi untuk lihat suku katanya. Ada latihan Tulis dan Baca, serta papan kekunci Jawi. Tak perlu internet.

### 2.3 Ringkasan tab

| Tab | Fungsi |
|---|---|
| **Tukar** | Menukar Rumi kepada Jawi; kad kata, isyarat `perlu semak`, senarai kata, salin dan muat turun. |
| **Latihan Jawi** | Tiga mod: **Tulis** (691 soalan), **Baca** (266 soalan) dan **Ejaan betul** (ejaan salah janaan automatik). Pilihan kaedah dan 5/10/20 soalan; 10 soalan lalai. |
| **Jawi > Rumi** | Menukar Jawi kembali kepada Rumi secara sedaya upaya; hasil tidak unik dilabel **anggaran**. |
| **Nota** | Asas Jawi, kaedah ejaan PEJYD, langkah pembelajaran dan had enjin. |

Semua butang utama menggunakan bahasa Melayu Malaysia: **Mula**, **Semak**, **Langkau**, **Mula semula**, **Salin**, **Muat turun fail teks**, **Padam semua teks**, **Jalankan ujian**.

## 3. Ciri lengkap

### Penukaran Rumi ke Jawi

- Enjin mengikut tetapan rujukan DBP: imbuhan, hamzah, qaf akhir. Angka kekal dalam tulisan Rumi.
- Ejaan disemak terhadap **Kamus DBP** sebagai rujukan utama, **PRPM@DBP** sebagai semakan silang, dan **eJawiMakmur MUIP** sebagai rujukan kedua.
- Entri khas untuk singkatan dan frasa Arab: `SWT`, `SAW`, `al-'Alaq`.
- Kata ganda penuh menggunakan angka `٢`; tanda baca Jawi `، ؛ ؟`.
- 691 ujian kata, 18 ujian ayat, 1 ujian digit, 8 ujian semak dan 2 ujian penanda.

### Kad kata dan bantuan membaca

- Setiap perkataan Jawi boleh ditekan untuk melihat ejaan besar, suku kata, ayat mesra pelajar dan butiran teknikal.
- Isyarat **perlu semak** muncul untuk `e` yang tidak dapat ditentukan atau kata tanpa vokal. Lencana itu membuka senarai kata yang terjejas.
- Had 200 kata: hanya 200 unit pertama ditanda dan boleh ditekan. Teks lebih panjang tetap ditukar sepenuhnya dengan nota penerangan.
- Cip **Contoh** muncul ketika ruang masih kosong.
- Teks kekal dalam pelayar; tiada sejarah dihantar ke mana-mana pelayan.

### Latihan

- Mod **Tulis**: pelajar menaip jawapan Jawi; penilaian menggunakan tetapan tetap `REF_OPTIONS`. Jawapan salah disertakan huruf pertama yang berbeza; butang **Petunjuk** memaparkan nama kaedah dan huruf pertama.
- Mod **Baca**: pelajar membaca Jawi besar dan memilih ejaan Rumi betul daripada empat pilihan. Pilihan salah diutamakan daripada kategori yang sama, kemudian panjang dan huruf pertama yang hampir.
- Mod **Ejaan betul**: Rumi dipaparkan, pelajar memilih Jawi betul daripada tiga ejaan salah yang dijana dengan menokok alif, menukar qaf kepada kaf atau membuang hamzah.
- Kedua-dua bank mempunyai lebih 200 soalan: `Tulis` 691 entri, `Baca` 266 entri. Pengelas kaedah kini guna suku kata dan nota `dbg` daripada enjin, bukan tekaan regex pada Rumi. Kategori: KVK, akhir (Ca.Ca), pepet, glotis, diftong, hamzah, geluncuran, homograf, ejaan kamus dan lazim. Taburan: Baca 67 lazim / 266 (25%), Tulis 29 lazim / 691 (4%).
- Penapis **Kaedah** membenarkan guru menghadkan sesi kepada satu kategori. Bilangan soalan boleh 5, 10 atau 20; paparan menyesuaikan diri jika kumpulan terpilih lebih kecil.
- Skor terbaik disimpan sebagai peratus dengan kunci berasingan untuk Tulis, Baca dan Ejaan betul; dipaparkan sebagai `Terbaik: N%`. Senarai kata yang salah disimpan, dan butang **Latih kata yang salah** mengulang hanya kata itu. Kata yang dijawab betul dibuang daripada senarai ulangan. Jika penapis menghasilkan 0 kata, mesej jelas dipaparkan.
- Ringkasan hujung sesi menyenaraikan kata yang salah beserta Jawi betul, nama kaedah dan sebab. Butang **Dengar** muncul selepas setiap jawapan dalam mod pilihan ganda.
- Semua kocokan guna Fisher–Yates, bukan `sort(() => Math.random() - 0.5)`.
- Papan kekunci Jawi mempunyai 45 kekunci yang dikira daripada abjad dalam data ujian, dengan sisipan pada kursor, padam, ruang dan kekunci yang kerap digunakan.

### Audio

- Butang **Dengar** menggunakan Web Speech API.
- Suara Melayu `ms-*` dipilih secara automatik apabila tersedia. Jika tiada, suara lalai peranti digunakan berserta `lang` suara itu.
- Pemilih suara dan slider laju `0.8`–`1.4` (lalai `1.0`) tersedia dalam kad kata; tetapan disimpan dalam `localStorage`.
- Bacaan sebelumnya dibatalkan sebelum bacaan baharu. Kegagalan audio tidak menghasilkan ralat konsol.

### Jawi ke Rumi

- Peta JawiRumi dibina daripada `TESTS` dan `EXCEPTIONS`.
- Padanan penuh diutamakan, diikuti padanan frasa sehingga empat token.
- Padanan tidak unik atau imbuhan yang dibuang dilabel **anggaran** bersama alternatif.
- Token tidak dikenali kekal dengan tanda `?`.

### Ujian dalam halaman

- Panel **Tentang enjin** di bahagian bawah tertutup. Jadual penuh hanya muncul selepas **Jalankan ujian**.
- Suite ujian tetap dijalankan sekali semasa muatan dalam bekas tersembunyi untuk pengesahan automatik.

## 4. Struktur repo

| Fail | Tujuan |
|---|---|
| `jawi-converter.html` | **Deliverable utama**. Satu fail luar talian; semua CSS, JS, fon dan ujian tertanam. |
| `jawiconverter.md` | Rekod projek: sejarah audit, peraturan ejaan, keputusan reka bentuk dan log versi. |
| `jawi-converter.backup.html` | Salinan lama yang menyimpan senarai `TESTS` untuk aliran bina lama. |
| `CHANGELOG.md` | Rekod perubahan mengikut versi. |
| `README.md` | Dokumen ini. |
| `DESIGN.md`, `PRODUCT.md` | Token reka bentuk dan konteks produk. |
| `DEMO.md` | Demo ringkas, contoh input dan output, serta ayat WhatsApp. |
| `DEVICE-CHECKLIST.md` | Senarai semak ujian WhatsApp dan telefon, serta panduan suara Melayu. |
| `tools/test-jawi.js` | Rangka ujian Node: menyalin enjin dari `jawi-converter.html`, kemudian menjalankan 720 ujian enjin, 691 ujian JawiRumi dan 31 kes khas. |
| `tools/bahasa-larangan.js` | Senarai perkataan larangan untuk ujian bahasa. Digunakan oleh ujian Node dan Playwright; bukan bahasa aplikasi. |
| `tools/ui-smoke.html` | Ujian regresi dalam pelayar: 46 semakan (kad kata, audio, latihan, papan kekunci, JawiRumi, salinan manual). |
| `tools/ui-smoke.spec.js` | Ujian Playwright yang menjalankan rangka UI itu dalam Chromium dan menyemak teks semua tab. |
| `tools/check-ids.js` | Menyemak setiap ID yang dirujuk oleh JS wujud dalam HTML. |
| `tools/serve.js` | Pelayan statik tempatan untuk Playwright (`npm run serve`). |
| `tools/visual-check.html` | Pembantu tangkapan skrin dengan lebar 360px. |
| `tools/audit-karangan.js` | Audit karangan `.txt` melalui Playwright; laporan disimpan dalam `tools/visual/`. |
| `tools/audit/` | Skrip audit DBP dan MUIP bersama data sejarah. Baca `tools/audit/README.md`. |
| `tools/visual/` | Tangkapan skrin, laporan Lighthouse, laporan Chrome dan audit karangan. |
| `tools/checkpoints/` | Salinan fail pada setiap titik semakan (01–15) sebelum repo git wujud. |
| `tools/style.css`, `tools/body.html` | Sumber reka bentuk lama yang telah diserap ke dalam deliverable. **Jangan guna untuk bina semula.** |
| `package.json`, `package-lock.json` | Skrip `npm test` dan `npm run test:ui`; `@playwright/test` hanya untuk ujian dan CI. |
| `playwright.config.js` | Tetapan Playwright: Chromium, `baseURL` dan pelayan web automatik. |
| `docs/superpowers/specs/` | Tiga dokumen reka bentuk yang diluluskan. |
| `docs/superpowers/plans/` | Tiga pelan pelaksanaan mengikut tugas. |
| `docs/PLAYWRIGHT-MIGRATION.md` | Nota perpindahan pelari ujian UI daripada Puppeteer kepada Playwright. |
| `.superpowers/sdd/` | Rekod keputusan dan senarai tugas siap bagi setiap pelan. |

## 5. Ujian dan pengesahan

Jalankan arahan berikut dari folder repo:

```powershell
# Pasang kebergantungan ujian UI (sekali sahaja)
npm ci

# Ujian enjin dan JawiRumi
npm test
# Jangkaan: "jumlah 1442/1442", "Khas: 31/31",
# "bahasa: istilah Malaysia sahaja dalam latihan"

# Semakan ID DOM
node tools/check-ids.js
# Jangkaan: "missing: (none)"

# Pasang Chromium untuk Playwright (sekali sahaja)
npx playwright install chromium

# Ujian UI automatik
npm run test:ui
# Jangkaan: 4 passed, termasuk "46/46" dari rangka UI

# Audit ketepatan luar talian
npm run audit:verify
npm run audit:local
npm run audit:exceptions

# Semakan PRPM (memerlukan internet)
npm run audit:prpm

# Ujian UI secara manual dalam pelayar
npm run serve
# Buka http://127.0.0.1:8765/tools/ui-smoke.html
# Jangkaan: 46 / 46 lulus
```

Status semasa:

| Semakan | Keputusan |
|---|---|
| Ujian Node | 1442/1442 (720 enjin + 691 JawiRumi + 31 kes khas) |
| Ujian dalam halaman | 709/709 |
| Ujian UI Playwright | 8/8 |
| Rangka UI dalam pelayar | 46/46 |
| Bahasa latihan dan antara muka | Istilah Malaysia sahaja; disemak oleh ujian Node dan Playwright |
| Semakan DBP utama | 16 sama · 0 beza · 14 tiada entri (30 kata semakan) |
| Semakan PRPM | 92 sama · 0 beza · 12 tiada entri (104 kata) |
| Ralat konsol | 0 |
| Limpahan mendatar pada 360px | Tiada |
| Rujukan rangkaian | 0 |
| Saiz fail | 452,326 bait (~442 KB) |

CI GitHub Actions (`.github/workflows/test.yml`) berjalan pada setiap tolakan dan permintaan tarik ke `main`. Ia menjalankan ujian enjin, semakan ID, `npm ci`, pemasangan Chromium, ujian UI Playwright, semakan luar talian dan semakan saiz dengan had 512 KB.

Pengesahan rupa dibuat dengan Chrome tanpa antara muka pada lebar 1000px dan 360px. Tiada limpahan mendatar; papan kekunci kelihatan dalam tiga baris yang boleh digulir. Tangkapan skrin disimpan dalam `tools/visual/`.

Lighthouse mencatat **Accessibility 100 · Best Practices 100 · SEO 100** tanpa kegagalan. Laporan: `tools/visual/lighthouse.json`.

## 6. Seni bina ringkas

- Semua kod berada dalam satu IIFE di dalam `jawi-converter.html`.
- Enjin: `convertWord(raw, opts)` untuk satu perkataan; `convert(text, opts)` untuk ayat.
- `LAST_DEBUG` menyimpan `{ word, jawi, syls, notes }` bagi setiap perkataan. Kad kata guna `d.jawi`, bukan gabungan suku kata.
- Mod bertanda `convert(text, { marked:true })` menyisip penanda `\uE100` + indeks + `\uE101` … `\uE102`. UI membina `span.kata`, manakala salinan dan muat turun guna teks bersih.
- Penandaan berhenti selepas 200 unit kata.
- `AUDIO` menyimpan suara dan laju; `bestVoice()` membaca `getVoices()` dan mengutamakan `ms-*`.
- `PRACTICE` menyimpan turutan soalan, indeks, skor dan skor terbaik.
- `REVERSE` ialah peta Jawi ternormalisasi kepada senarai Rumi unik.

## 7. Keputusan penting

- **PWA tidak dibina.** Pekerja perkhidmatan tidak boleh didaftarkan dari `file://` atau lampiran WhatsApp. PWA hanya mungkin jika dihos melalui HTTPS, di luar skop pengedaran ini.
- Jangan jalankan `build.js` ke atas fail v2; ia akan menulis semula UI daripada `shell.html` lama dan memadam reka bentuk pelajar.
- Latihan guna `REF_OPTIONS = { affix:true, hamzah:true, qaf:true, digits:false }`, bukan suis semasa, supaya markah kekal konsisten.
- Jawi ke Rumi ialah usaha sedaya upaya, bukan transliterasi sempurna. `e` pepet, `e` taling dan hamzah tidak boleh dipulihkan dengan tepat.
- Sebelum repo git wujud, salinan titik semakan digunakan sebagai ganti komit. Rekod keputusan ada di `.superpowers/sdd/`.
- Istilah dalam aplikasi, data latihan dan ujian ialah bahasa Melayu Malaysia. `dompet` dikekalkan kerana ia perkataan Melayu DBP (Jawi `دومڤيت`). Senarai dalam `tools/bahasa-larangan.js` hanya pola pengesan ujian.

## 8. Batasan dan kerja tertangguh

- Audio bergantung pada suara yang dipasang pada peranti. Tanpa suara Melayu, sebutan kekal menggunakan suara lalai.
- Ujian pada peranti sebenar untuk WhatsApp ke Chrome lulus pada 30 November 2026. Safari belum diuji.
- PWA, papan kekunci sistem dan transliterasi JawiRumi sempurna tidak termasuk dalam skop semasa.

## 9. Sejarah ringkas

1. Asas enjin dan audit DBP serta MUIP.
2. Reka bentuk semula untuk pelajar: kad kata, isyarat semak, had 200 kata, cip contoh, audio dan footer.
3. Semakan kod bebas: pembetulan `d.jawi`, `LAST_DEBUG`, susunan tab dan audio selamat.
4. Penalaan audio: pemilihan suara automatik, pemilih suara, slider laju dan storan selamat.
5. Fasa 2 untuk WhatsApp dan telefon: latihan, papan kekunci Jawi, Jawi ke Rumi (`v1.0.0`).
6. Repo git dicipta dengan komit awal yang membawa semua konteks ini.
7. `v1.0.1`–`v1.0.4`: pembetulan telefon, dialog salinan manual, entri khas Arab dan PRPM sebagai rujukan utama.
8. `v1.0.5`–`v1.0.6`: kemas kini nota dan pembetulan semakan ejaan RBT, apostrof, diftong dan imbuhan.
9. `v1.0.7`–`v1.0.8`: navigasi empat tab, papan kekunci Jawi dalam Jawi ke Rumi, papan kekunci bentuk helaian bawah, pembatalan padam dan notis salin.
10. `v1.0.9`: pembetulan latihan telefon, penyatuan token reka bentuk dan ujian sentuh tambahan. Had saiz CI dinaikkan kepada 512 KB.
11. Perubahan belum dikeluarkan: mod **Baca**, lebih 200 soalan bagi setiap mod latihan, nota PEJYD, pembersihan istilah dan pengujian bahasa automatik.

---

Nota: repo ini menggunakan identiti komit tempatan `OpenCode Agent <opencode@local>` kerana tiada konfigurasi git global pada mesin ini.
