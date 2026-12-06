# Rumi → Jawi PUEJBM Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Baiki penukaran Rumi → Jawi dalam `jawi-converter.html` mengikut PUEJBM 2005/2020 tanpa mengubah mana-mana fungsi atau data di luar seksyen yang dibenarkan.

**Architecture:** Simpan snapshot sebelum. Baiki punca stemmer dalam seksyen `1. JADUAL HURUF`–`5. PEMPROSESAN TEKS`. Letak kes ragu dalam `EXC_RJ` yang tidak disuap ke `KNOWN`/`JAWI_KEYS`/`REVERSE`/`TESTS`. Banding snapshot selepas; sebarang beza luar Rumi→Jawi = revert.

**Tech Stack:** Satu fail HTML, JavaScript tulen, Node untuk harness ujian. Tiada dependensi baharu.

**Spec:** `docs/superpowers/specs/2026-12-07-rumi-jawi-puejbm-design.md`

## Global Constraints

- Piawaian: **PUEJBM 2005/2020** sahaja; jangan campur PEJYD.
- EMAS ditangguh kerana `gold.csv` tidak wujud; jangan tulis jangkaan EMAS daripada output enjin.
- Label sumber wajib: `[gold]`, `[peraturan]`, atau `[tekaan]`. `[tekaan]` tidak masuk kamus; tanda `perlu semak`.
- Ubah hanya seksyen `1. JADUAL HURUF` hingga `5. PEMPROSESAN TEKS` dan fungsi/jadual yang disenaraikan dalam spec.
- Jangan sentuh `REVERSE`, `AJ_*`, `cariTerbalik`, `tukarJawiKeRumi`, `paparJawiRumi`, HTML/CSS/UI, tab, tema, papan kekunci, latihan, audio, `KNOWN`, `needsReview`, `runTests`.
- `OPTIONS`: angka kekal `1,2,3`.
- `EXC_RJ` tidak disuap ke `KNOWN` (2368-2371), `JAWI_KEYS` (3882), `REVERSE` (4096) atau `TESTS`.
- Kekalkan ID elemen, nama fungsi awam, gaya kod, sifat satu-fail luar talian.
- `bersuka-suka` dibenarkan berubah.

## Review Focus

- Nama khas huruf besar dalam ayat: `Terengganu` mesti `ترڠݢانو`, bukan diderivasi `ter+ang+anu`. Family name `Ahmad/Abdullah/Ali/Ismail` mesti ejaan Arab, bukan fonetik. Test: Task 3.
- Susunan imbuhan: `dimakan` mesti copot `-kan` dulu then `di-` → `دماکن`. Test: Task 4.
- Akar `k` sebelum `-an`: `tindakan/kedudukan/pergerakan/penyelidikan/pemilikan` mesti qaf pada akar. Test: Task 4.
- Petikan/apostrof: `'tidak'`/`‘tidak’` petikan kekal; `Qur'an` apostrof dalaman; `e-mel`, `ke-3` tidak rosak. Test: Task 3.
- Hidden coupling: `EXC_RJ` tersalah suap ke `KNOWN`/`JAWI_KEYS`/`REVERSE` akan mengubah Jawi→Rumi dan papan kekunci. Test: Task 6 snapshot.

---

### Task 1: Bekukan snapshot sebelum

**Files:**
- Create: `tools/snapshot-rj.js`
- Create: `tools/snapshots/rj-before.json`
- Modify: tiada

**Interfaces:**
- Consumes: `tools/test-jawi.js` enum/enjin, `jawi-converter.html`.
- Produces: `tools/snapshots/rj-before.json` dengan `tukarJawiKeRumi` 300 input, `JAWI_KEYS`, `needsReview` 300 kata.

- [ ] **Step 1: Tulis `tools/snapshot-rj.js`**
  Guna `new Function` seperti `tools/test-jawi.js` untuk keluarkan `convertWord`, `convert`, `needsReview`, `EXCEPTIONS`, `OPTIONS`; untuk `JAWI_KEYS`, evaluasi IIFE asal dengan `TESTS`, `EXCEPTIONS`, `JAWI_CUE`; untuk `tukarJawiKeRumi`, guna `revStart` hingga `$("jawiRumiButang")`.

- [ ] **Step 2: Jalankan dan simpan**
  Run: `node tools/snapshot-rj.js before`
  Expected: `tools/snapshots/rj-before.json` wujud, `tukar:300`, `keys:>0`, `review:300`.

- [ ] **Step 3: Commit snapshot**
  `git add tools/snapshot-rj.js tools/snapshots/rj-before.json`
  Commit: `test: freeze Rumi→Jawi snapshot before PUEJBM fixes`.

---

### Task 2: Asas ujian REGRESI dan label sumber

**Files:**
- Create: `tools/regresi-rj.js`
- Modify: `tools/test-jawi.js` — tambah `require('./regresi-rj')` dan papar ringkasan [peraturan]/[tekaan].

**Interfaces:**
- Consumes: snapshot Task 1.
- Produces: `semakRegresi()` yang banding snapshot `before` vs `after`, `labelSumber()`.

- [ ] **Step 1: Tulis ujian gagal**
  Assert `tools/snapshots/rj-before.json` wujud dan `tukar` panjang 300. Jalankan `node tools/regresi-rj.js`; expect FAIL "snapshots not loaded" jika belum dibina.

- [ ] **Step 2: Implementasi `semakRegresi()`**
  Kira beza `tukar`, `keys`, `review`. `keys`/`review` mesti kosong beza; `tukar` hanya beza untuk input yang disenaraikan dalam senarai perubahan tingkah laku Task 3-5.

- [ ] **Step 3: Jalankan**
  Run: `node tools/regresi-rj.js`
  Expected: `beza luar skop: 0`.

- [ ] **Step 4: Commit**

---

### Task 3: Petikan, e-mel, `ke-3`, nama khas

**Files:**
- Modify: `jawi-converter.html` seksyen `1. JADUAL HURUF`–`5. PEMPROSESAN TEKS`.
- Test: `tools/test-jawi.js`.

**Interfaces:**
- Consumes: `convertWord`, `convert`, `EXC_RJ`, `LOAN`, helper `namaKhas()` dalam seksyen.
- Produces: output tetap untuk input di bawah.

- [ ] **Step 1: Tulis ujian gagal dalam `tools/test-jawi.js`**
  ```
  ["'tidak'", "'تيدق'"]
  ["‘tidak’", "‘تيدق’"]
  ["Qur'an", "قرءان"]
  ["'Qur'an'", "'قرءان'"]
  ["e-mel", "ايميل"]
  ["ke-3", "ک-3"]
  ["Terengganu", "ترڠݢانو"]
  ["Ahmad", "احمد"]
  ["Abdullah", "عبدالله"]
  ["Ali", "علي"]
  ["Ismail", "اسماعيل"]
  ```
  Run: `node tools/test-jawi.js`; expect FAIL pada kes ini.

- [ ] **Step 2: Implementasi minimum**
  Dalam `toUnits`/`convert`/`renderRoot`: lindungi petikan tunggal dengan `KEEP`; jangan tukar apostrof dalaman; jangan pecah `Terengganu` dan nama Arab; `e-mel`/`ke-3` guna `EXC_RJ` (label `[peraturan]`).

- [ ] **Step 3: Ujian lulus**
  Run: `node tools/test-jawi.js`
  Expected: `FAIL` 0, `jumlah` increased.

- [ ] **Step 4: Commit**

---

### Task 4: Stemmer dipandu leksikon akar

**Files:**
- Modify: `jawi-converter.html`: `baseOf`, `rootOf`, `kTail`, `renderRoot`, `NO_SUFFIX`, `NO_PREFIX`, `K_ROOT`, `ROOT_I`, `STEM_I`, `REDUP_EXCEPTIONS`.
- Test: `tools/test-jawi.js`.

**Interfaces:**
- Consumes: `EXC_RJ`, `KNOWN` tidak diubah, `convertWord`.
- Produces: akhiran dicopot dulu, qaf akar sebelum `-an`, `w` dikekalkan.

- [ ] **Step 1: Tulis ujian gagal**
  ```
  ["dimakan", "دماکن"]
  ["tindakan", "تينداقن"]
  ["kedudukan", "کدودوکن"]
  ["pergerakan", "ڤرڬرقن"]
  ["penyelidikan", "ڤڽليديقن"]
  ["pemilikan", "ڤميليقن"]
  ["kewarganegaraan", "کورݢانݢاراءن"]
  ["warganegara", "ورݢانݢارا"]
  ["menyayangi", "مڽاياڠي"]
  ```

- [ ] **Step 2: Implementasi**
  `baseOf` cuba akhiran dulu (`-kan`,`-i`,`-an`,`-lah`,`-kah`,`-tah`,`-nya`), then awalan penuh (`memper`,`diper`,`menge`,`meng`,`meny`,`mem`,`men`,`me`,`penge`,`peng`,`peny`,`pem`,`pen`,`pel`,`pe`,`ber`,`be`,`bel`,`ter`,`te`,`per`,`di`,`se`,`ke`). `kTail` tukar `k`→`ق` hanya jika root dalam leksikon. `kewarganegaraan` jangan hilangkan `w`.

- [ ] **Step 3: Ujian lulus**
  Run: `node tools/test-jawi.js`
  Expected: 0 FAIL.

- [ ] **Step 4: Commit**

---

### Task 5: Kata ganda berimbuhan

**Files:**
- Modify: `jawi-converter.html`: `REDUP_EXCEPTIONS`, `renderRoot`, `convert`.
- Test: `tools/test-jawi.js` + `TEXT_TESTS` `bersuka-suka`.

**Interfaces:**
- Consumes: `REDUP_EXCEPTIONS`.
- Produces: alif dikembalikan pada unsur pertama.

- [ ] **Step 1: Update jangkaan `bersuka-suka`**
  `_TEXT_TESTS` entry `bersuka-suka` jangkaan `برسوک-سوک` → `برسوکا-سوک`. Tulis ujian baru `bersama-sama → برساما-سام`. Run; expect 1 FAIL.

- [ ] **Step 2: Implementasi**
  Dalam `renderRoot`, untuk pola `X-X` dengan awalan, alif pada unsur pertama dikekalkan. Jangan sentuh `JAWI_KEYS`.

- [ ] **Step 3: Ujian lulus**
  Run: `node tools/test-jawi.js`
  Expected: 0 FAIL.

- [ ] **Step 4: Commit**

---

### Task 6: Snapshot selepas, laporan, tiada regresi luar skop

**Files:**
- Create: `tools/snapshots/rj-after.json`
- Create: `docs/.../puejbm-2005-2020-laporan.md`

**Interfaces:**
- Consumes: snapshot Task 1, `semakRegresi()` Task 2.
- Produces: laporan perbezaan + status EMAS "ditangguh".

- [ ] **Step 1: Jalankan snapshot**
  `node tools/snapshot-rj.js after`
  Expected: `tools/snapshots/rj-after.json`.

- [ ] **Step 2: Banding**
  `node tools/regresi-rj.js`
  Expected: `beza luar skop: 0`; `keys` dan `review` kosong. Jika ada beza, revert Task yang berkenaan.

- [ ] **Step 3: Tulis laporan**
  Senaraikan perubahan tingkah laku dengan label `[peraturan]`/nama bahagian PUEJBM. Nyatakan EMAS ditangguh, REGRESI `1442/1442` + kes baru.

- [ ] **Step 4: Commit laporan**

---

### Task 7: Verifikasi penuh

**Files:**
- Modify: tiada

- [ ] **Step 1: Jalankan semua**
  ```
  node tools/test-jawi.js
  node tools/check-ids.js
  npx playwright test
  npm run audit:alat
  ```
  Expected: `jumlah` increased with 0 FAIL; ids `79/60`; UI `12/12`; audit `18/18`.

- [ ] **Step 2: Semak offline/saiz**
  `grep` 0 `src="http|href="http|@import|url(http`; `wc -c jawi-converter.html` < 524288.

- [ ] **Step 3: Serah**
  Nyatakan diff, laporan snapshot, REGRESI, EMAS ditangguh, senarai perubahan + label sumber.
