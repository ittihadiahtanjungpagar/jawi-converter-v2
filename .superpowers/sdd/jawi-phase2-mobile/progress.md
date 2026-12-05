# SDD ledger — plan: C:/Users/SufiGamerZ/Desktop/Webapps/jawiconverterv2/docs/superpowers/plans/2026-11-28-jawi-phase2-mobile.md

Ruling: tiada git dalam folder ini — checkpoint salinan fail dalam tools/checkpoints/ menggantikan commit — kos jika salah: rollback manual, bukan git revert.

Spec: docs/superpowers/specs/2026-11-28-jawi-phase2-mobile-design.md

Pre-flight scan (antara muka dikongsi)

- Task 1 → Task 2: Task 1 produces `PRACTICE`, `normalizeJawi()`, `#latihJawab`; Task 2 consumes kedua-duanya untuk sisip aksara. Selaras.
- Task 2 → Task 3: tiada antara muka dikongsi; papan kekunci hanya di latihan.
- Task 1/3 → data: kedua-duanya guna `TESTS`/`EXCEPTIONS` tanpa mengubahnya. Selaras.
- Task 1: Ruling: pemilihan soalan guna `Math.floor(Math.random()*n)` dengan rawak sifar menghasilkan turutan 0,1,2,…; ini menjadikan ujian deterministik — kos jika salah: ujian tidak boleh diulang.
- Tiada perubahan enjin; Node kekal 720/720, halaman 709/709, UI smoke sebelum ini 21/21.

Task 1: Ruling: ujian `skor kekal walaupun suis ditogol` mesti menetapkan semula `#optAffix` kepada `true` secara eksplisit — `localStorage` dikongsi satu origin, jadi nilai `was` yang tercemar menulis `affix:false` dan merombak output penukar; kos jika salah: regresi palsu pada ujian kad dan output halaman.

Task 1: complete (checkpoint 10-fasa2.html, tests: `node tools/test-jawi.js` → 720/720; `tools/ui-smoke.html` → 23/23, 2 latihan RED→GREEN; halaman 709/709)

Task 2: complete (tests: `tools/ui-smoke.html` → 25/25, 2 papan kekunci RED→GREEN; Node 720/720; 360px tiada limpahan; 44 kekunci dari data)

Task 3: complete (tests: `tools/ui-smoke.html` → 28/28, 3 songsang RED→GREEN; Node 720/720; halaman 709/709; 0 ralat konsol; 360px tiada limpahan dengan kedua-dua panel terbuka)

Final review: subagent segar, 0 Critical, 5 Important, 4 Minor.

Final: fixed stale feedback — `langkau tidak tinggalkan maklum balas lama` RED → GREEN; `paparSoalan(keepMaklum)` kini mengosongkan maklum untuk soalan baharu.

Final: fixed best-score path — `skor terbaik disimpan bila langkau akhir` RED (storan null) → GREEN (`3`); `selesaiLatihan()` dikongsi oleh `semakJawapan()` dan `paparSoalan()`.

Final: fixed toggle smoke — ujian kini benar-benar menogol `#optAffix` kepada `false`; kod sudah guna `REF_OPTIONS`, jadi ujian lulus.

Final: fixed accessibility — `soalan diumumkan` RED → GREEN; `#latihSoal` ada `aria-live="polite"`.

Final: fixed keypad gaps — `papan kekunci ada ruang dan hamzah` RED → GREEN; 46 kekunci termasuk ruang dan `ؤ`.

Final: minor (deferred): `focus()` pada setiap soalan buka papan kekunci asli di telefon dan menutup kekunci Jawi.

Final: minor (deferred): sebab ringkas daripada nota enjin tidak dipaparkan pada jawapan salah.

Final: minor (deferred): 46 kekunci dalam satu `flex-wrap`, bukan tiga baris boleh skrol seperti spec.

Final: minor (deferred): frasa dengan tanda baca di hujung (`بسم الله،`) masih menghasilkan `? ?`.

Final: Ruling: 14 tingkah laku reviewer set aside diterima — PWA, perfect reverse, tiada perubahan enjin, grading REF_OPTIONS, varian `ك/ڬ`, kursor, `سنة`/`بسم الله`, token `?`, ruang diabaikan dalam `normalizeJawi`, digit Arab, `localStorage` disekat, bias `Math.random`, dedupe `REVERSE`, checkpoint/docs — semuanya sama ada dikehendaki spec, di luar skop, atau kesan kecil kepada pengguna; kos jika salah: satu kes tepi tidak dikawal.

Task 4: complete (checkpoint 10-fasa2.html, tests: Node 720/720; halaman 709/709; UI 32/32; 0 ralat konsol; 360px tiada limpahan; 259,682 bait; 0 rujukan rangkaian)

Susulan v1.0.1 (4 minor dibaiki):

- Ruling: ujian `telefon tidak auto-focus` perlu membuka `<details id="latih">` — elemen tersembunyi tidak boleh menjadi `activeElement`, jadi ujian asal lulus palsu — kos jika salah: auto-focus kekal di telefon.
- Ruling: ujian `skor terbaik` dan `sebab ringkas` guna fixture literal (`alif digugurkan`), dan storage best dipadam sebelum iframe muat — kos jika salah: ujian bergantung pada keadaan sebelumnya.
- `tiada auto-focus pada coarse pointer`, `sebab ringkas dipaparkan`, `papan kekunci tiga baris boleh skrol`, `songsang tanda baca frasa` — semua RED→GREEN.
- Final susulan: `tools/ui-smoke.html` → 36/36; Node 720/720; halaman 709/709; 360px kekunci 150px boleh skrol, tiada limpahan; saiz 260,136 bait.

Pengesahan rupa: headless Chrome 1000px dan 360px melalui `tools/visual-check.html`; tangkapan `tools/visual/desktop.png` dan `tools/visual/mobile-full.png`; susun atur kemas, tiada limpahan, papan kekunci tiga baris kelihatan.

Lighthouse: Accessibility 100, Best Practices 100, SEO 100, 0 failure. Laporan `tools/visual/lighthouse.json`.

Susulan ujian/docs: `tools/test-jawi.js` kini mengekstrak blok songsang dari HTML dan menguji semua 691 pasangan — `Songsang: 691/691`, `jumlah 1411/1411`. Ruling: ujian songsang dibenarkan guna `new Function` ke atas blok HTML kerana fungsi itu dalam IIFE dan tiada API awam; kos jika salah: blok ditukar nama dan harness gagal. UI smoke masuk CI melalui `tools/ui-smoke.ci.js` + `puppeteer-core` (`npm ci`). `CHANGELOG.md` dan `DEMO.md` ditambah. `DEVICE-CHECKLIST.md` ditambah untuk ujian WhatsApp/telefon sebenar dan panduan suara Melayu Android/iOS/Windows. `tools/visual/CHROME-CHECK-REPORT.md` merekod ujian Chrome desktop: semua item boleh diuji PASS, tiada FAIL; item telefon/WhatsApp kekal N/A.

v1.0.2: Ruling: ujian fallback salin perlu `navigator.clipboard = undefined` dan `execCommand = false` secara segera — stub `Promise.reject` hanya selesai selepas `run()` tamat, jadi assert synchronously nampak dialog belum terbuka — kos jika salah: ujian gagal walaupun ciri betul. `salinManual()` RED→GREEN; UI 38/38; `tools/ui-smoke.ci.js` dikemas kini.

Ruling: tukar runner UI daripada Puppeteer kepada Playwright atas permintaan pengguna — `puppeteer-core` dibuang, `@playwright/test` dipasang, Chromium dimuat turun, `tools/ui-smoke.ci.js` diganti dengan `tools/ui-smoke.spec.js` + `playwright.config.js` + `tools/serve.js`; kos jika salah: CI gagal kerana browser tidak dipasang, dicegah dengan `npx playwright install --with-deps chromium`. Deliverable tidak berubah. Nota penuh: `docs/PLAYWRIGHT-MIGRATION.md`.

Ruling: pindahkan alat audit daripada folder sementara ke `tools/audit/` — 35 skrip + 30 fail data — dan tukar semua path tetap `C:/Users/...` kepada `__dirname`/`path.join`. Kos jika salah: skrip gagal dibuka semula pada mesin lain. `verify-dbp.js`, `audit1–4-local.js`, `check-exceptions.js`, `check-words.js` diuji dari root repo dan hasil sepadan dengan rekod audit. `build.js` sengaja tidak disalin.

Audit karangan pengguna (`C:/Users/SufiGamerZ/Desktop/Webapps/karangan test.txt`, 36,313 aksara / 4,575 token): `tools/audit-karangan.js` menjalankan penukaran penuh melalui Playwright, menyimpan `tools/visual/karangan-jawi.txt` dan `karangan-audit.md`. Ruling: `dbp:null` dalam data audit dikira "tiada entri", bukan beza; variasi MUIP dipisah `/` diterima jika mana-mana variasi sepadan — kos jika salah: laporan beza palsu. Hasil: DBP 87 sama / 1 beza (`pada`) / 16 tiada entri; MUIP 98 sama / 6 beza. Isu khas: `SWT`→`سوت`, `SAW`→`سو`, `al-'Alaq`→`ال-ءالق`.

v1.0.3: Ruling: tiga entri khas ditambah ke `EXCEPTIONS` hasil audit karangan — `swt`, `saw`, `alalaq` — bukan perubahan peraturan ejaan umum, tetapi data pengecualian; kos jika salah: `al-'Alaq` kekal `ال-ءالق`. Ujian RED→GREEN: `Khas: 0/3` → `3/3`, Node 1414/1414, UI 39/39, halaman 709/709. Checkpoint `12-singkatan.html`.

Ruling: PRPM (`https://prpm.dbp.gov.my/cari1?keyword=`) dijadikan rujukan utama untuk semakan langsung, menggantikan `kamus.dbp.gov.my` yang kekal sebagai data historikal. Kos jika salah: endpoint WebForms berubah dan `prpm-audit.js` perlu dikemas kini. `tools/audit/prpm-audit.js` ditambah dengan concurrency 4; `prpm-words.txt` (104 kata daripada karangan) digunakan untuk semakan. Deliverable kekal offline — tiada permintaan rangkaian daripada aplikasi.

v1.0.4: Ruling: aksara kawalan U+0081 dalam HTML PRPM dibuang semasa normalisasi — `juga` dan `keluarga` awalnya dilaporkan BEZA walaupun ejaan sama — kos jika salah: beza palsu. Ruling: `mempunyai` diselaraskan dengan PRPM (`ممڤوڽاءي`) — kos jika salah: hamzah hilang berbanding rujukan utama. Hasil akhir PRPM 104 kata: 92 SAME, 0 DIFF, 12 NOENTRY. Node 1415/1415. Checkpoint `13-prpm.html`.

v1.0.5: Ruling: ayat panel Nota ditulis semula dengan humanizer — ayat asal ada pasif ("dipadankan", "ditentukan"), kontras "hanya isyarat, bukan keputusan muktamad", dan penutup berulang ("Tiada teks dihantar...") selepas "Semua pemprosesan berlaku..." — kos jika salah: nada masih seperti teks automatik. Proses sahaja; enjin dan ujian tidak berubah. Checkpoint `14-nota.html`.

v1.0.6: Ruling: `https://kamus.dbp.gov.my/` dikembalikan sebagai rujukan utama atas permintaan pengguna; PRPM kekal semakan silang — kos jika salah: sumber variasi hilang. Diagnosis 30 kata bug: DBP awal 13 SAME / 3 DIFF (`gear`, `perintang`, `senarai`) / 14 NOENTRY; PRPM dipakai sebagai silang untuk kata NOENTRY. Ruling: `keusahawanan`, `manusia`/`kemanusiaan`, `mewah`, `kuat` tidak diubah kerana DBP/PRPM menyokong output semasa; hanya komentar `kuat`, keahlian `mewah`, dan `senarai` dibetulkan. Ruling: `ea → يا` dilaksanakan untuk semua kedudukan, bukan hanya hujung kata, kerana `kreatif` dan `kreativiti` ada `ea` di tengah — kos jika salah: `teater` berubah, tetapi ujian `teater` kekal lulus. Selepas pembetulan DBP 30 kata: 16 SAME / 0 DIFF / 14 NOENTRY. Node 1442/1442, UI 40/40. Checkpoint `15-rbt.html`.

Integriti 2026-12-02: Ruling: had saiz CI dinaikkan daripada 307200 kepada 524288 bait — wordmark Jawi v1.0.8 ditanam sebagai data URI PNG dan fail sah cabaran 411916 bait; kos jika salah: CI kekal merah walaupun semua ujian lulus. Deliverable kekal satu fail offline. Ruling: versi lama `v1.0.7`/`v1.0.8` dari sesi lain diterima tanpa rollback kerana UI smoke 46/46 dan Node 1442/1442 masih lulus.

v1.0.7/v1.0.8 susulan (impeccable critique 2026-12-04): `jawi-converter.html`, `DESIGN.md`, `CHANGELOG.md` ditukar (commit `c5c8fe9`, CI success run `47317268861`). Tambah token saiz `--type-xs` hingga `--type-2xl` dan warna `--ink-light`, `--surface-dark`, `--accent-soft`, `--backdrop` kepada CSS; dokumentasikan dalam `DESIGN.md` (colors + typography.typeScale). Runtuhkan kira-kira 30 nilai font-size literal ke token; gantikan radius `5px/7px/9px/11px/16px/20px` kepada `--radius-sm`/`--radius-lg`. `.workspace` tambah `padding:12px` (hapuskan jumpaan detektor `cramped-padding`). Dialog `.sheet` guna `var(--shadow-2)` + `border-radius:var(--radius-lg)`, backdrop `var(--backdrop)`. Detektor turun 41 → 6 (semua saiz paparan Jawi disengaja / ukuran input `px`). Ujian: Node `1442/1442`, UI `3/3`, halaman `709/709`, Lighthouse `100/100/100`, 0 ralat konsol, saiz `414,057` bait, 0 rujukan rangkaian.


v1.0.9/v1.1.0 susulan (gabung idea fail `Latihan Eja dan Baca Jawi (PEJYD).html`, 2026-12-05): tambah mod `Baca` dalam panel Latihan — baca ayat Jawi besar, pilih ejaan Rumi betul daripada 4 pilihan, maklum balas dengan sebab, skor 10 soalan; tukar antara mod `Tulis` dan `Baca` tanpa keluar panel. Data `BACA_WORDS` (jawi/rumi/kategori/sebab) dari file pembelajaran; tiada pautan luaran (`fonts.googleapis` dibuang), fail kekal satu fail luar talian. CSS `.latih-baca`, `.baca-word`, `.baca-opts`, `.btn-mode`. Detektor 0 jumpaan. Ujian: Node `1442/1442`, UI `3/3`, halaman `709/709`, Lighthouse `100/100/100`, 0 ralat konsol, saiz `422,585` bait, 0 rujukan rangkaian, ID `70`/`54`, tiada missing.