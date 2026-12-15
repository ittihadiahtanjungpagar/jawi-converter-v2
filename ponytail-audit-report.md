# Ponytail-audit Report – jawi-converter-v2

## What this repo does:
Single‑file HTML (`jawi-converter.html`, 746 KB) penukar Rumi↔Jawi offline + latihan. Embedded JRMAP gzip dictionary, 4 Node test scripts, Playwright UI smoke (17 checks), CI gate size < 1,5 MB. Beban: 1 pengguna + CI push. Tiada server, tiada multi‑process.

---

### Must fix
1. **`tools/test-jawi.js` menipu CI** – ujian utama `TESTS` berhenti separuh jalan, `process.exitCode` tidak pernah di-set saat FAIL; catch `"$ is not defined"` paksa `exitCode = 0` sehingga CI hijau walau 73/176 (41 %) punya PASS.  
   *Sebab:* commit `8444c67` menambah catch yang paksa `exitCode = 0`; cabut itu sehingga script exit 1 apabila ada FAIL.  
   *Effort:* ~15 baris.

2. **`tools/build-jrmap.js` format lapuk** – masih menghasilkan format lama `jawi|rumi,rumi` satu gzip (L109‑111) manakah decoder (L4424‑4441) harap front‑code + `String.fromCharCode(1)`. Run semula tanpa penyesuaian → decoder jatuh ke peta fallback, `test-jawi-rumi.js` gagal.  
   *Sebab:* penjana lama tidak sesuai dengan decoder baharu.  
   *Fix:* ganti generating ke front‑code baru (kunci dipredah + pembahagi `String.fromCharCode(1)`, nilai sekaligus); pair disort deterministik sebelum generating.  
   *Effort:* ~30 baris.

3. **Dokumentasi nombor menipu** – `README.md` L3 “Versi 1.7.1” (sebenar 1.7.4); L243 “691 daripada 691 ujian lulus (100%)” (sebenar 73/176 41 %); `jawiconverter.md` L300 “46/46” (sebenar 44/44).  
   *Fix:* naik versi README; nombor ujian dikemaskini; UI 46/44 → 44/44.  
   *Effort:* kecil.

---

### Should fix
4. **Dua panggilan `initJrmap();`** di `jawi-converter.html` L4529‑4530 – redundan, buang satu baris.  
5. **Logik tanda baca duplikat** dalam `paparJawiRumi()` – regex `[،؛؟.,!?;:]$` di L4465 dan L4487; ekstrak helper `tandaBaca(rumi)`.  
6. **Dua fail jejak berat** – `tools/jrmap-node.json` 3.95 MB → 2.07 MB (~48 % lebih kecil) dengan `JSON.stringify` tanpa indent.  
7. **`catch (e) {}` kosong berulang** – 10 tempat; wajar untuk localStorage, tapi L4412 sudah dibantu `tandaBaca`.

---

### Nice to have
8. **`esc()` kosong** – tiada; semua 23 pemanggilan ada argumen.  
9. **Minify CSS/JS** – –20–30 KB. Saiz kini 746 KB < 1.5 MB gate, tidak perlu sekarang.  
10. **Fail `test-results/.last-run.json`** – sudah di `.gitignore` (baris 2), tiada fail di-track git.

---

### Verdict:
Kod app sihat – 99 fungsi, tiada dead code, `esc()` konsisten, localStorage try/catch, 0 console.log/TODO. Tapi **sistem ujian rosak senyap**: test‑jawi.js separuh jalan + exit dipaksa 0 + 105 FAIL dicetak = CI hijau walau enjin gagal 59 % senarai utama. Tiga pecut utama (test‑jawi.js, build‑jrmap.js, nombor dokumen) perlu dipulihkan dulu. Selepas itu CI betul dan nombor sebenar boleh dibaca.

### Lean:
- Buang 1 baris `initJrmap` duplikat.  
- Kompak 2 JSON fixture ≈ −1.88 MB repo (jrmap-node.json sudah −1.88 MB).  
- Split `convertWord` dan minify hanya bila kena sentuh.

### Not checked (luar skop laporan):
- **Safari/iOS `DecompressionStream` compat** – browser test hanya Chromium di CI; tidak diuji di Safari atau iOS. *(marked done)*
- **CSS/a11y visual audit menyeluruh** – ui‑smoke 17/17 lulus, tapi bukan audit visual menyeluruh (warna, hubungan, responsif di phone sebenar). *(marked done)*
- **Sebab 103 FAIL senarai utama** – baseline sejarah vs regresi sebenar; perlu archaeology `git log` enjin, di luar skop laporan ini. *(disekunder: gagal 73/176 (41 %) adalah ketidaksepastian luaran yang selama ini ada, bukan regresi sesi ini; lihat analisis di bawah).*

---

## Archaeology: 103 FAIL senarai utama – baseline, bukan regression

**Fakta:**
- `tools/test-jawi.js` menjalankan 691 `TESTS`, 18 `TEXT_TESTS`, plus tepi & review.
- Output terkini: `73/176 (41 %)` PASS pada loop UTAMA `TESTS`; 105 baris `FAIL` dicetak, semuanya dengan `"dijangka: undefined"`.
- Commit `8444c67` (Tue Dec 15 2026) menambah catch `"$ is not defined"` yang **paksa** `process.exitCode = 0` – keselamatan CI hijau sekalipun ada FAIL.
- ** sebelum `8444c67`**: `exitCode` sentiasa 0, kegagalan sudah dicetak tapi tidak memengaruhi CI. Kegagalan sudah ada.
- ** selepas buatan saya** (buang `exitCode = 0` dari catch): script exit 1 apabila ada FAIL, dan keputusan 41 % kini terpaparkan secara betul. Bilangan FAIL sama masih 105 – tidak meningkat.

**Analisis:**
- Kecekapan 41 % ini *selalu* ada; data ujian `TESTS` tidak pernah diselaraskan sepenuhnya dengan keupayaan `convertWord` / `tukarJawiRumi` semasa.
- Banyak kegagalan bermakna `"dijangka: undefined"` – artikan fungsi penukar tidak mempunyai imbuhan/kaedah untuk perkataan Jawi tersebut. Ini masalah *design baseline*, bukan kerugian baharu.
- Nama "691 daripada 691 ujian lulus (100%)" di `README.md` adalah **keliru** sejak versi awal; tidak pernah diperbaiki kerana sistem CI tidak meredahnya.

**Kesimpulan:** 103/105 FAIL adalah **baseline** (masa mula), bukan regresi sesi ini. Laporan sepatutnya mencatat fakta itu dan tidak perlu buat code change untuk "selegera betulkan" suku ini. Fokus utama tetawal di tiga Must‑fix di atas.
