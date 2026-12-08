# Nota PUEJBMD Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Naik taraf bahagian Nota `jawi-converter.html` supaya tepat dengan PUEJBMD 2020, tanpa mengubah enjin atau JS.

**Architecture:** Semua perubahan adalah kandungan statik dalam `#panel-nota`. Tiga panel sedia ada dibetulkan; tiga panel baharu ditambah menggunakan `details.panel` dan kelas jadual sedia ada. Satu ujian Playwright baharu per tugas mengunci tajuk dan contoh utama.

**Tech Stack:** HTML satu fail, Playwright, Node harness sedia ada.

**Spec:** `docs/superpowers/specs/2026-12-08-nota-puejbmd-design.md`

## Global Constraints

- Satu fail HTML luar talian; tiada `fetch`, CDN atau aset baharu.
- Tiada perubahan pada enjin, JS, ID sedia ada atau data kamus.
- Guna istilah Malaysia; jangan guna perkataan dalam `tools/bahasa-larangan.js` (contoh: `delapan`, `yaitu`, `bisa`).
- Contoh Jawi ialah contoh pedoman, bukan jaminan output enjin.
- Saiz HTML kekal < `1500000` bait.
- Jangan ubah kiraan `709 ujian` atau `1,271 kata diaudit` melainkan data berubah.

## Review Focus

- Accordion dibuka pada telefon: jadual mesti kekal dalam `.tbl-wrap` dan boleh di-scroll.
- Teks Jawi RTL dalam sel tidak terpotong atau tersusun terbalik.
- Ujian istilah Malaysia mesti kekal bersih selepas teks baharu ditambah.
- Panel `#dbg`, `#tests`, `#nota` mesti kekal berfungsi; tiada ID bertindih.
- Contoh pedoman tidak boleh dibaca sebagai dakwaan bahawa enjin sentiasa menghasilkan ejaan itu.

---

### Task 1: Betulkan panel Asas dan Kaedah

**Files:**
- Modify: `jawi-converter.html` (`#notaAsas`, `#notaKaedah`)
- Test: `tools/ui-smoke.spec.js`

**Interfaces:**
- Consumes: `#panel-nota`, `#notaAsas`, `#notaKaedah` sedia ada.
- Produces: tiada eksport; kandungan HTML yang diuji melalui Playwright.

- [x] **Step 1: Tulis ujian yang gagal**

Tambah selepas ujian `teks antara muka guna istilah Malaysia`:

```js
test('nota: asas dan kaedah PUEJBMD', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="nota"]').click();
  await page.locator('#panel-nota details summary').first().click();
  const panel = page.locator('#panel-nota');
  await expect(panel.locator('#notaAsas')).toContainText('AB');
  await expect(panel.locator('#notaAsas')).toContainText('تنتىڽ');
  await expect(panel.locator('#notaKaedah')).toContainText('كوءيني');
  await expect(panel.locator('#notaKaedah')).toContainText('إيه');
  await expect(panel.locator('#notaKaedah')).not.toContainText('Lapan kaedah');
});
```

- [x] **Step 2: Jalankan ujian, pastikan gagal**

Run: `npx.cmd playwright test tools/ui-smoke.spec.js -g "asas dan kaedah"`
Expected: FAIL; `تنتىڽ`, `كوءيني` atau `إيه` tiada.

- [x] **Step 3: Betulkan `#notaAsas`**

Ikut spesifikasi bahagian 1:

- Jadual sambungan jadi empat baris: A (`ا ة د ذ ر ز و ۏ`), B (huruf bersambung dua arah), AB (`ي ى ڽ`), C (`ء`).
- Tambah ayat ye: `ي` boleh bersambung apabila menerima akhiran, contoh `تنتىڽ` (tantenya).
- Tambah ringkasan tiga prinsip (ekonomi, kepastian, ramai pengguna) dan tiga kelompok kata (Melayu jati, serapan Arab, serapan Inggeris).
- Kekalkan arah kanan ke kiri dan jadual vokal sedia ada.

- [x] **Step 4: Betulkan `#notaKaedah`**

Ikut spesifikasi bahagian 2:

- Tajuk: `Kaedah ejaan PUEJBMD`; hint kekal ringkas.
- Kekalkan baris ejaan lazim, KVK, e pepet, hentian glotis/qaf dan diftong.
- Baris hamzah guna pasangan `ai, ao, au, ui, oi, ué, ue` dan contoh `كوءيني`, `ڤوءيسي`, `کونستيتوءن`, `فريکوءنسي`.
- Ganti baris homograf dengan `ايه` (ayah) vs `إيه` (eh), `اين` (ini) vs `إين` (inn), `اوڠ` (Awang) vs `أوڠ` (Ong).
- Tambah ayat qaf: konvensyen Melayu jati yang digunakan enjin; istilah Arab kekal ejaan asal.

- [x] **Step 5: Jalankan ujian, pastikan lulus**

Run: `npx.cmd playwright test tools/ui-smoke.spec.js -g "asas dan kaedah"`
Expected: PASS.

- [x] **Step 6: Commit**

```bash
git add jawi-converter.html tools/ui-smoke.spec.js
git commit -m "docs(nota): betulkan asas dan kaedah PUEJBMD"
```

---

### Task 2: Tambah tiga panel PUEJBMD

**Files:**
- Modify: `jawi-converter.html` (`#panel-nota`, selepas `#notaKaedah`)
- Test: `tools/ui-smoke.spec.js`

**Interfaces:**
- Consumes: `details.panel`, `.tbl-wrap`, `.j`, `.hint` sedia ada.
- Produces: tiga `details` baharu dengan ID `notaHamzah`, `notaNamaKhas`, `notaAkronim`.

- [x] **Step 1: Tulis ujian yang gagal**

Tambah selepas ujian Task 1:

```js
test('nota: topik PUEJBMD baharu', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="nota"]').click();
  const panel = page.locator('#panel-nota');
  for (const id of ['notaHamzah', 'notaNamaKhas', 'notaAkronim']) {
    await expect(panel.locator('#' + id)).toHaveCount(1);
  }
  for (const title of ['Hamzah dan ta marbutah', 'Kata nama khas', 'Akronim, singkatan dan angka']) {
    await expect(panel.locator('summary', { hasText: title })).toHaveCount(1);
  }
  await expect(panel).toContainText('عاقبت');
  await expect(panel).toContainText('عبد الله');
  await expect(panel).toContainText('دي.بي.ڤي.');
});
```

- [x] **Step 2: Jalankan ujian, pastikan gagal**

Run: `npx.cmd playwright test tools/ui-smoke.spec.js -g "topik PUEJBMD baharu"`
Expected: FAIL; tiga panel tiada.

- [x] **Step 3: Tambah `#notaHamzah`**

Selepas `#notaKaedah`, tambah panel `Hamzah dan ta marbutah` mengikut spesifikasi bahagian 3. Guna `.tbl-wrap` dan `<table>`.

- [x] **Step 4: Tambah `#notaNamaKhas`**

Tambah panel `Kata nama khas` mengikut spesifikasi bahagian 4. Bahagikan kepada dua jadual: Arab dan Inggeris.

- [x] **Step 5: Tambah `#notaAkronim`**

Tambah panel `Akronim, singkatan dan angka` mengikut spesifikasi bahagian 5. Sertakan contoh `ڤلوس`, `يونيسکو`, `اسيان`, `دي.بي.ڤي.`, `يو.ڤي.عيم.` dan nota angka `0–9`.

- [x] **Step 6: Jalankan ujian, pastikan lulus**

Run: `npx.cmd playwright test tools/ui-smoke.spec.js -g "topik PUEJBMD baharu"`
Expected: PASS.

- [x] **Step 7: Commit**

```bash
git add jawi-converter.html tools/ui-smoke.spec.js
git commit -m "docs(nota): tambah topik PUEJBMD"
```

---

### Task 3: Kemas kini cara mengeja dan sumber

**Files:**
- Modify: `jawi-converter.html` (`#notaCara`, `#nota`)
- Test: `tools/ui-smoke.spec.js`

**Interfaces:**
- Consumes: `#notaCara`, `#nota` sedia ada.
- Produces: tiada eksport.

- [x] **Step 1: Tulis ujian yang gagal**

Tambah selepas ujian Task 2:

```js
test('nota: sumber dan had enjin', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="nota"]').click();
  const panel = page.locator('#panel-nota');
  const semua = panel.locator('details summary');
  for (let i = 0; i < await semua.count(); i++) await semua.nth(i).click();
  await expect(panel.locator('#nota')).toContainText('PUEJBMD 2020');
  await expect(panel.locator('#nota')).toContainText('KDP 2020');
  await expect(panel.locator('#nota')).toContainText('DKBM 2016');
  await expect(panel.locator('#nota')).toContainText('PRPM');
});
```

- [x] **Step 2: Jalankan ujian, pastikan gagal**

Run: `npx.cmd playwright test tools/ui-smoke.spec.js -g "sumber dan had"`
Expected: FAIL; `KDP 2020` atau `DKBM 2016` tiada.

- [x] **Step 3: Kemas kini `#notaCara`**

Ikut spesifikasi bahagian 6: tambah langkah mengenal kelompok kata dan menyemak sumber. Kekalkan contoh `بوكو` dan `ماكن`.

- [x] **Step 4: Kemas kini `#nota`**

Ikut spesifikasi bahagian 7: tulis hierarki PUEJBMD 2020 → KDP 2020 → DKBM 2016 → PRPM; nyatakan had e pepet/taling, nama khas/akronim dan status `[tekaan]`/`perlu semak`.

- [x] **Step 5: Jalankan ujian, pastikan lulus**

Run: `npx.cmd playwright test tools/ui-smoke.spec.js -g "sumber dan had"`
Expected: PASS.

- [x] **Step 6: Jalankan verifikasi penuh**

Run:

```bash
node tools/test-jawi.js
node tools/test-jawi-rumi.js
node tools/audit/test-alat.js
node tools/audit/regresi-rj.js
node tools/check-ids.js
npx.cmd playwright test
```

Expected: semua lulus; `test-jawi` EXIT 0; Playwright semua lulus.

- [x] **Step 7: Commit**

```bash
git add jawi-converter.html tools/ui-smoke.spec.js
git commit -m "docs(nota): kemas kini sumber dan cara belajar"
```
