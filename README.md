# Kamus Jawi v2 — repo projek

Tarikh: 28 November 2026

## 1. Apa projek ini

Aplikasi HTML **satu fail** untuk menukar teks Rumi kepada tulisan Jawi mengikut peraturan PEJYD/DBP. Ia berfungsi **sepenuhnya luar talian** di dalam pelayar — tiada CDN, tiada `http`, tiada pelayan, tiada data dihantar keluar.

Kegunaan utama: fail ini dihantar melalui **WhatsApp** kepada pelajar, kemudian pelajar membukanya dengan Chrome di telefon (dari WhatsApp atau folder Downloads). Tidak perlu hosting, tidak perlu pemasangan.

Deliverable: **`jawi-converter.html`**.

## 2. Cara guna (untuk pelajar)

1. Terima fail `jawi-converter.html` through WhatsApp.
2. Pilih **Open with Chrome** / buka dari Downloads using Chrome.
3. Taip Rumi dalam tab **Tukar**; Jawi muncul di panel kanan.
4. Ketik mana-mana kata Jawi untuk membuka **kad kata** (Rumi, Jawi, suku kata, cara ejaan).
5. Butang **Senarai kata** atau lencana **perlu semak** membuka senarai kata.
6. Tab **Latihan**: 10 kata rawak. Mod **Tulis** menaip Jawi; mod **Baca** memilih ejaan Rumi betul daripada 4 pilihan. Skor dipaparkan.
7. Tab **Nota**: asas membaca Jawi, lapan kaedah ejaan PEJYD dengan contoh, dan langkah mengeja untuk pemula.
8. Papan kekunci Jawi tersedia dalam latihan dan dalam Jawi > Rumi (boleh dibuka); sesuai untuk telefon tanpa papan kekunci Jawi.
9. Tab **Songsang**: masukkan Jawi, tekan **Tukar**. Label **anggaran** bermaksud padanan tidak unik.

Guna bar bawah (telefon) atau rail tepi (desktop) untuk bertukar antara Rumi > Jawi, Latihan Jawi, Jawi > Rumi dan Nota.

Tukar tema terang/gelap dengan ikon bulan/matahari di penjuru kanan atas.

### Panduan guru — hantar melalui WhatsApp

1. Muat turun `jawi-converter.html` daripada release GitHub (atau guna fail dalam repo ini).
2. Hantar fail itu ke kumpulan WhatsApp pelajar sebagai **document**, bukan teks.
3. Kekalkan nama fail berakhir `.html`. Jangan tukar kepada `.txt`.
4. Beritahu pelajar: **buka dengan Chrome**, bukan paparan dalaman WhatsApp.
   - Android: tekan fail → `⋮` → **Open in Chrome** / **Open with Chrome**.
   - Jika terus terbuka dalam WhatsApp, tekan `⋮` → **Open in browser**.
5. Selepas dibuka, aplikasi berfungsi tanpa internet.

Ayat contoh untuk dihantar:

> Assalamualaikum. Ini fail Kamus Jawi. Buka dengan Chrome, bukan preview WhatsApp. Taip Rumi di kiri, Jawi di kanan. Tekan kata Jawi untuk lihat suku kata. Ada latihan 10 kata dan papan kekunci Jawi. Tak perlu internet.

## 3. Ciri lengkap

### Penukaran
- Enjin mengikut tetapan rujukan DBP (imbuhan, hamzah, qaf akhir; angka kekal Rumi). Tiada suis pilihan ejaan.
- Ejaan disemak terhadap **Kamus Dewan Perdana / Kamus DBP** (rujukan utama), **PRPM@DBP** (semakan silang) dan **eJawiMakmur MUIP** (rujukan kedua).
- Entri khas untuk singkatan dan frasa Arab: `SWT`, `SAW`, `al-'Alaq`.
- Kata ganda penuh guna angka `٢`; tanda baca Jawi `، ؛ ؟`.
- 691 ujian kata + 18 ujian ayat + 1 ujian digit + 8 ujian semak + 2 ujian penanda.

### Pembelajaran
- **Kad kata** setiap perkataan: Jawi besar, suku kata, ayat mesra pelajar, butiran teknikal boleh lipat.
- **Isyarat "perlu semak"** untuk `e` yang tidak diketahui atau kata tanpa vokal; lencana membuka senarai tertapis.
- **Had 200 kata**: hanya 200 unit pertama ditanda/boleh diketuk; teks lebih panjang tetap ditukar penuh dengan nota.
- **Chip contoh** dalam keadaan kosong.
- **Salin pada telefon**: jika `navigator.clipboard` dan `execCommand` gagal (biasa pada `file://` iOS), aplikasi membuka dialog **Salin Jawi** dengan teks sedia dipilih — pelajar hanya tekan Copy / Salin.
- **Mod latihan**: 10 kata dari `TESTS`, penilaian guna `REF_OPTIONS` tetap (skor tidak berubah bila suis utama ditogol), skor terbaik dalam `localStorage`.
- **Papan kekunci Jawi**: 45 kekunci dikira dari semua aksara dalam `TESTS`/`EXCEPTIONS`, sisip pada kursor, ada padam. Tersedia dalam latihan dan dalam Jawi > Rumi.

### Audio
- Butang **Dengar** guna Web Speech API.
- Suara `ms-*` dipilih automatik bila dipasang; jika tiada, suara lalai dipakai dengan `lang` suara itu (bukan paksa `ms-MY`).
- Pemilih suara dan slider laju (`0.8`–`1.4`, lalai `1.0`) dalam kad kata; disimpan dalam `localStorage`.
- `cancel()` sebelum setiap bacaan; kegagalan senyap tanpa ralat konsol.

### Jawi → Rumi
- Peta songsang dari `TESTS` dan `EXCEPTIONS`.
- Padanan penuh diutamakan (`ماکنن` → `makanan`), kemudian padanan frasa sehingga 4 token (`بسم الله` → `bismillah`).
- Jika padanan tidak unik atau imbuhan dibuang, hasil dilabel **anggaran** dengan alternatif.
- Token tidak dikenali kekal dengan tanda `?`.

### Ujian dalam halaman
- Panel `Tentang enjin` di footer tertutup; jadual penuh hanya muncul selepas **Jalankan ujian**.
- Suite tetap dijalankan semasa muat ke bekas tersembunyi untuk pengesahan automatik.

## 4. Struktur repo

| Fail | Tujuan |
|---|---|
| `jawi-converter.html` | **Deliverable utama**. Satu fail, luar talian, semua CSS/JS/fon/ujian tertanam. |
| `jawiconverter.md` | Rekod projek: sejarah audit, peraturan ejaan, keputusan reka bentuk, log versi. |
| `jawi-converter.backup.html` | Salinan asal lama; menyimpan senarai `TESTS` untuk aliran build lama. |
| `tools/test-jawi.js` | Harness ujian Node. Menyalin enjin dari `jawi-converter.html`; menjalankan 720 ujian enjin + 691 ujian songsang = 1411. |
| `tools/ui-smoke.html` | Ujian regresi UI dalam pelayar: 38 semakan (kad, audio, latihan, papan kekunci, songsang, salin manual, dll.). |
| `tools/ui-smoke.spec.js` | Ujian Playwright yang membuka harness UI smoke dalam Chromium. |
| `tools/serve.js` | Pelayan statik tempatan untuk Playwright (`npm run serve`). |
| `playwright.config.js` | Konfigurasi Playwright: Chromium, `baseURL`, web server automatik. |
| `tools/check-ids.js` | Semakan setiap ID yang dirujuk JS wujud dalam HTML. |
| `tools/visual-check.html` | Pembantu screenshot: iframe 360px dengan panel latihan/songsang dibuka. |
| `tools/audit-karangan.js` | Audit karangan `.txt` melalui Playwright; output dan laporan disimpan dalam `tools/visual/`. |
| `tools/audit/` | Skrip audit DBP/MUIP + data sejarah. `README.md` dalam folder ini menerangkan endpoint dan cara guna. |
| `tools/visual/` | Tangkapan skrin, Lighthouse, laporan Chrome, dan audit karangan: `desktop.png`, `mobile-full.png`, `lighthouse.json`, `CHROME-CHECK-REPORT.md`, `karangan-audit.md`, `karangan-*.txt`. |
| `package.json`, `package-lock.json` | Skrip `npm test` dan `npm run test:ui`; `@playwright/test` untuk CI sahaja. |
| `CHANGELOG.md` | Rekod perubahan mengikut versi. |
| `DEMO.md` | Demo ringkas, contoh input/output, dan ayat WhatsApp. |
| `DEVICE-CHECKLIST.md` | Senarai semak ujian WhatsApp/telefon + panduan suara Melayu Android/iOS/Windows. |
| `tools/style.css`, `tools/body.html` | Sumber reka bentuk yang telah diserap ke dalam deliverable. **Jangan guna untuk build semula.** |
| `tools/checkpoints/` | Salinan fail pada setiap checkpoint (01–10) sebagai ganti commit sebelum repo git wujud. |
| `docs/superpowers/specs/` | Tiga dokumen reka bentuk yang diluluskan. |
| `docs/PLAYWRIGHT-MIGRATION.md` | Nota terperinci migrasi runner UI daripada Puppeteer kepada Playwright. |
| `docs/superpowers/plans/` | Tiga pelan pelaksanaan task-by-task. |
| `.superpowers/sdd/` | Ledger keputusan (rulings) dan rekod siap untuk setiap pelan. |

## 5. Ujian dan pengesahan

```powershell
# Pasang dependency untuk ujian UI (sekali)
npm ci

# Ujian enjin + songsang
npm test
# Jangkaan: "jumlah 1442/1442", "Songsang: 691/691"

# Semakan ID DOM
node tools/check-ids.js
# Jangkaan: "missing: (none)"

# Pasang Chromium untuk Playwright (sekali)
npx playwright install chromium

# Ujian UI automatik (Playwright)
npm run test:ui
# Jangkaan: 1 passed, log "38 / 38 lulus"

# Audit ketepatan (offline)
npm run audit:verify
npm run audit:local
npm run audit:exceptions

# Semakan PRPM (utama, perlu internet)
npm run audit:prpm

# Ujian UI secara manual dalam pelayar
npm run serve
# Buka http://127.0.0.1:8765/tools/ui-smoke.html
# Jangkaan: 38 / 38 lulus
```

Status semasa:

| Semakan | Keputusan |
|---|---|
| Ujian Node | 1442/1442 (720 enjin + 691 songsang + 31 kes khas) |
| Ujian dalam halaman | 709/709 |
| Ujian UI | 46/46 |
| Bahasa latihan | Tiada perkataan Indonesia (disemak oleh ujian Node) |
| Semakan DBP utama | 16 sama · 0 beza · 14 tiada entri (30 kata bug) |
| Semakan PRPM | 92 sama · 0 beza · 12 tiada entri (104 kata) |
| Ralat konsol | 0 |
| Limpahan mendatar 360px | Tiada |
| Rujukan rangkaian | 0 |
| Saiz fail | 438,245 bait (~428 KB) |

CI GitHub Actions (`.github/workflows/test.yml`) berjalan pada setiap push dan pull request ke `main`. Ia menjalankan ujian enjin + songsang, semakan ID, `npm ci`, `npx playwright install --with-deps chromium`, ujian UI Playwright, semakan luar talian, dan semakan saiz (had 512 KB).

Pengesahan rupa telah dibuat dengan headless Chrome pada 1000px dan 360px. Tiada limpahan mendatar; papan kekunci kelihatan dalam tiga baris boleh skrol. Tangkapan skrin disimpan dalam `tools/visual/`.

Lighthouse: **Accessibility 100 · Best Practices 100 · SEO 100**, tiada failure. Laporan: `tools/visual/lighthouse.json`.

## 6. Seni bina ringkas

- Semua kod dalam satu IIFE di dalam `jawi-converter.html`.
- Enjin: `convertWord(raw, opts)` untuk satu kata, `convert(text, opts)` untuk ayat.
- `LAST_DEBUG` menyimpan `{ word, jawi, syls, notes }` bagi setiap kata; kad kata guna `d.jawi`, bukan gabungan suku kata.
- Mod bertanda `convert(text, { marked:true })` menyisip penanda PUA `\uE100` + indeks + `\uE101` … `\uE102`; UI membina `span.kata`, manakala salinan/muat turun guna teks bersih.
- Penandaan berhenti selepas 200 unit kata.
- `AUDIO` menyimpan suara dan laju; `bestVoice()` membaca `getVoices()`, mengutamakan `ms-*`.
- `PRACTICE` menyimpan turutan soalan, indeks, skor dan skor terbaik.
- `REVERSE` ialah peta Jawi ternormalisasi → senarai Rumi unik.

## 7. Keputusan penting

- **PWA tidak dibina.** Service worker tidak boleh didaftarkan dari `file://` atau lampiran WhatsApp. PWA hanya mungkin jika dihos pada HTTPS — di luar skop pengedaran ini.
- `build.js` **jangan dijalankan** ke atas fail v2; ia akan menulis semula UI daripada `shell.html` lama dan memadam reka bentuk pelajar.
- Latihan guna `REF_OPTIONS = { affix:true, hamzah:true, qaf:true, digits:false }`, bukan suis semasa, supaya markah konsisten.
- Jawi→Rumi ialah **best-effort**, bukan transliterasi sempurna; `e` pepet/taling dan hamzah tidak boleh dipulihkan dengan tepat.
- Sebelum repo git wujud, checkpoint salinan fail digunakan sebagai ganti commit. Ledger `.superpowers/sdd/` menyimpan semua rulings.

## 8. Batasan dan kerja tertangguh

- Audio bergantung pada suara yang dipasang pada peranti; tanpa suara Melayu, sebutan kekal Inggeris.
- Ujian peranti sebenar WhatsApp → Chrome lulus pada 30 November 2026; Safari belum diuji.
- PWA, papan kekunci sistem, dan transliterasi songsang sempurna tidak termasuk.

## 9. Sejarah ringkas

1. Asas enjin + audit DBP/MUIP (#1–#4).
2. Reka bentuk semula pelajar: kad kata, isyarat semak, had 200 kata, chip, audio, footer.
3. Semakan kod bebas: pembetulan `d.jawi`, `LAST_DEBUG`, tab order, audio selamat.
4. Penalaan audio: auto-suara, pemilih suara, slider laju, storan selamat.
5. Fasa 2 untuk WhatsApp/telefon: latihan, papan kekunci Jawi, Jawi→Rumi, semakan akhir (`v1.0.0`).
6. Repo git dicipta dan commit awal dibuat dengan semua konteks ini.
7. `v1.0.1`: empat pembetulan telefon/UI — tiada auto-focus pada peranti sentuh, sebab ringkas pada jawapan salah, kekunci dalam bekas 150px boleh skrol, tanda baca frasa songsang. Ujian UI 36/36.
8. `v1.0.2`: dialog **Salin Jawi** sebagai fallback apabila clipboard gagal pada `file://` iOS. Ujian UI 38/38.
9. `v1.0.3`: entri khas `SWT`, `SAW`, `al-'Alaq` ditambah hasil audit karangan. Ujian Node 1414/1414; UI 39/39.
10. `v1.0.4`: PRPM@DBP jadi rujukan utama. Semakan 104 kata: 92 sama, 0 beza. Entri `mempunyai` diselaraskan dengan PRPM. Node 1415/1415.
11. `v1.0.5`: ayat panel Nota dikemas kini dengan gaya yang lebih jelas dan profesional.
12. `v1.0.6`: Kamus DBP kembali jadi rujukan utama. 9 pepijat ejaan RBT/apostrof/diftong/imbuhan dibetulkan. Node 1442/1442, UI 40/40.
13. `v1.0.7`: Navigasi empat tab, nama Kamus Jawi, papan kekunci Jawi dalam Jawi > Rumi, dan semakan kekunci terhadap abjad DBP. Node 1442/1442, UI 42/42, ujian telefon lulus.
14. `v1.0.8`: Papan kekunci bottom sheet, `Salin` melekat, undo padam, draft recovery, kekunci terakhir, dan notis salin. Node 1442/1442, UI 46/46.
15. Had saiz CI dinaikkan daripada 300 KB kepada 512 KB selepas wordmark Jawi ditanam sebagai data URI. Deliverable kekal satu fail luar talian.
16. `v1.0.9`: pembetulan latihan telefon, token reka bentuk disatukan, dan ujian sentuh tambahan. Node 1442/1442, UI 46/46, saiz 414,057 bait.

---

Nota: repo ini menggunakan identiti commit tempatan `OpenCode Agent <opencode@local>` kerana tiada konfigurasi git global pada mesin ini.
