# Penukar Jawi untuk Pelajar — Pelan Pelaksanaan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tambah lapisan belajar (kad kata, isyarat semak, audio, contoh) pada penukar Jawi satu fail tanpa mengubah enjin ejaan.

**Architecture:** Enjin dan UI kekal dalam satu IIFE dalam `jawi-converter.html`. Enjin menandakan setiap unit kata dengan penanda PUA semasa penukaran; UI menukar penanda kepada `span` boleh ketik. Fungsi semakan kata baharu menggunakan set kata diketahui yang dibina daripada `EXCEPTIONS`, `E_TALING`, `E_PEPET` dan `TESTS`.

**Tech Stack:** HTML, CSS, JavaScript tanpa rangkaian. Node untuk ujian enjin. Pelayar untuk ujian halaman.

**Spec:** `docs/superpowers/specs/2026-11-27-jawi-converter-student-redesign-design.md`

## Global Constraints

- Satu fail kerja: `jawiconverterv2\jawi-converter.html`. Salinan asal Desktop tidak disentuh.
- Tiada `http`, CDN, atau fail luaran baharu dalam deliverable.
- Enjin mesti kekal lulus 710 ujian sedia ada; output teks awam mestilah sama bait demi bait.
- Jumlah ujian Node selepas kerja: 718 (710 + 8 `needsReview`).
- Bahasa UI: Melayu. Nada mesra pelajar.
- Tiada git dalam folder ini. Ganti "commit" dengan salinan pusat pemeriksaan ke `tools/checkpoints/`.
- `build.js` tidak dijalankan. Ia akan menulis ganti UI daripada `shell.html` yang lama.

## Review Focus

1. Teks lebih 200 kata: output mesti betul sepenuhnya dan salin mesti bersih tanpa penanda.
2. URL dan e-mel: mesti kekal asal, tidak ditanda, dan tidak dipecahkan kepada span kata.
3. Kata ganda dan `al-`: satu penanda untuk satu unit output, bukan penanda bersarang.
4. Teks kosong atau hanya ruang: keadaan kosong muncul, tiada dialog basi.
5. Aksara bukan Latin (emoji, Cina, Arab) dan tanda baca: passthrough tanpa ralat konsol.

## Task 1: Ruang kerja dan baseline

**Files:**
- Create: `tools/test-jawi.js`
- Create: `tools/checkpoints/01-baseline.html`

**Interfaces:**
- Consumes: tiada.
- Produces: `node tools/test-jawi.js` yang menunjuk ke fail kerja; checkpoint baseline.

- [ ] **Step 1: Salin harness dan tunjuk ke fail kerja**

Salin `C:\Users\SufiGamerZ\AppData\Local\Temp\opencode\test-jawi.js` ke `tools/test-jawi.js`. Tukar baris 2 kepada:

```js
const path = 'C:/Users/SufiGamerZ/Desktop/Webapps/jawiconverterv2/jawi-converter.html';
```

- [ ] **Step 2: Jalankan baseline**

Run: `node tools/test-jawi.js`
Expected: baris akhir `710/710` dan sampel Jawi betul.

- [ ] **Step 3: Simpan checkpoint**

Salin `jawi-converter.html` ke `tools/checkpoints/01-baseline.html`.

## Task 2: Fungsi semak ejaan

**Files:**
- Modify: `jawi-converter.html` — pindahkan `var TESTS` dan `var TEXT_TESTS` ke atas tajuk `6. ANTARA MUKA`; tambah seksyen `5.5 SEMAK EJAAN` selepas `convert()`.
- Modify: `tools/test-jawi.js` — tambah 8 ujian dan eksport.

**Interfaces:**
- Consumes: `EXCEPTIONS`, `E_TALING`, `E_PEPET`, `PREFIXES`, `SUFFIXES`, `TESTS`.
- Produces: `needsReview(word: string): boolean`; `KNOWN: Set<string>`.

- [ ] **Step 1: Tambah ujian yang gagal**

Dalam `tools/test-jawi.js`, selepas ujian digit dan sebelum ringkasan akhir, tambah:

```js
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
}
console.log('Semak: ' + rpass + '/' + REVIEW_TESTS.length);
```

Tambah jumlah `+ rpass` dan `+ REVIEW_TESTS.length` pada ringkasan jumlah. Tukar baris eksport kepada:

```js
js += '\nmodule.exports = { convertWord, OPTIONS, convert, needsReview };\n})();';
```

- [ ] **Step 2: Jalankan dan pastikan gagal**

Run: `node tools/test-jawi.js`
Expected: ralat `needsReview is not a function` atau 0/8.

- [ ] **Step 3: Pindahkan data ujian ke atas seksyen 6**

Potong blok `var TESTS = [...]` dan `var TEXT_TESTS = [...]` daripada bahagian UI dan tampal di awal seksyen `5.5 SEMAK EJAAN`, sebelum `KNOWN`. Kekalkan nama dan kandungan. `runTests()` masih boleh membacanya.

- [ ] **Step 4: Laksana `needsReview`**

Dalam seksyen baharu `5.5 SEMAK EJAAN`, selepas `convert()`:

```js
const KNOWN = new Set(Object.keys(EXCEPTIONS));
E_TALING.forEach(function (w) { KNOWN.add(w); });
E_PEPET.forEach(function (w) { KNOWN.add(w); });
TESTS.forEach(function (t) { KNOWN.add(t[0].toLowerCase()); });

function findKnownStem(key) {
  for (const [p] of PREFIXES) {
    if (key.startsWith(p) && KNOWN.has(key.slice(p.length))) return true;
  }
  for (const [s] of SUFFIXES) {
    if (key.endsWith(s) && KNOWN.has(key.slice(0, -s.length))) return true;
  }
  return false;
}

function needsReview(word) {
  const key = String(word).toLowerCase();
  if (KNOWN.has(key)) return false;
  if (/e/.test(key) && !findKnownStem(key)) return true;
  if (!/[aeiou]/.test(key) && !findKnownStem(key)) return true;
  return false;
}
```

Nota: `SUFFIXES` mesti sudah ditakrifkan sebelum blok ini. Jika tidak, pindahkan blok ke selepas takrifan `SUFFIXES`.

- [ ] **Step 5: Jalankan ujian**

Run: `node tools/test-jawi.js`
Expected: `710/710`, `Semak: 8/8`, jumlah `718/718`.

- [ ] **Step 6: Checkpoint**

Salin fail kerja ke `tools/checkpoints/02-semak.html`.

## Task 3: Mod teks bertanda

**Files:**
- Modify: `jawi-converter.html` — `convert()` dalam seksyen 5.
- Modify: `tools/test-jawi.js` — ujian penanda.

**Interfaces:**
- Consumes: `LAST_DEBUG`.
- Produces: `convert(text: string, opts?: {marked?: boolean}): string`. Tanpa `marked`, output sama seperti dahulu. Dengan `marked`, setiap unit kata dibalut `\uE100` + aksara indeks (`0xE200 + LAST_DEBUG.length - 1`) + `\uE101` di hadapan dan `\uE102` di belakang.

- [ ] **Step 1: Tambah ujian penanda**

Selepas ujian `needsReview`:

```js
function stripMarked(s) {
  return s.replace(/[\uE100-\uE102]/g, '').replace(/[\uE200-\uE8FF]/g, '');
}
const MARK_SRC = "Rumah saya di Al-Quran; kanak-kanak bermain. Emel ali@contoh.com, layari https://dbp.gov.my. Kata 😀 dan 中文.";
const plain = convert(MARK_SRC, OPTIONS);
const marked = convert(MARK_SRC, { marked: true });
console.log('PASS/FAIL penanda: ' + (stripMarked(marked) === plain));
console.log('PASS/FAIL penanda ada: ' + /\uE100/.test(marked));
```

Kira dua ujian ini dalam jumlah akhir.

- [ ] **Step 2: Jalankan dan pastikan gagal**

Run: `node tools/test-jawi.js`
Expected: `false` untuk kedua-dua baris penanda.

- [ ] **Step 3: Laksana penanda**

Dalam `convert(text, opts)`, tetapkan `const marked = !!(opts && opts.marked);` dan pembantu:

```js
function markOut(text, idx) {
  return "\uE100" + String.fromCharCode(0xE200 + idx) + "\uE101" + text + "\uE102";
}
```

Balut setiap hasil yang telah menolak entri ke `dbgList`:

- Ganti `al-`: selepas `dbgList.push(...)`, pulangkan `markOut(EXCEPTIONS[key], dbgList.length - 1)` jika `marked`.
- Kata ganda: balut nilai pulangan setiap cabang dengan `markOut(...)` menggunakan indeks entri debug yang sepadan.
- Kata biasa dalam `src.replace(/[A-Za-z']+/g, ...)`: selepas `dbgList.push(r.dbg)`, pulangkan `marked ? markOut(r.text, dbgList.length - 1) : r.text`.

Sebelum `LAST_DEBUG = dbgList;`, jika tidak `marked`, buang semua penanda:

```js
if (!marked) out = out.replace(/[\uE100-\uE102]/g, '').replace(/[\uE200-\uE8FF]/g, '');
```

- [ ] **Step 4: Jalankan semua ujian**

Run: `node tools/test-jawi.js`
Expected: `710/710`, `Semak: 8/8`, dua ujian penanda lulus, jumlah `720/720`.

- [ ] **Step 5: Semak output halaman tidak berubah**

Buka fail dalam pelayar, tekan butang ujian dalaman, atau jalankan `runTests()` melalui konsol.
Expected: `709/709`.

- [ ] **Step 6: Checkpoint**

Salin fail kerja ke `tools/checkpoints/03-penanda.html`.

## Task 4: Rupa dan susun atur pelajar

**Files:**
- Modify: `jawi-converter.html` — blok `<style>`, `<header>`, `<main>`, footer.

**Interfaces:**
- Consumes: token CSS sedia ada.
- Produces: `#contoh` (chip contoh), `#senaraiKata` (butang), `#semakBadge` (lencana), `#notaPanjang` (nota had), `#tentangEnjin` (details footer).

- [ ] **Step 1: Kemas kini token dan tipografi**

Dalam `:root` dan `[data-theme="dark"]`:

- Naikkan `--muted` kepada nilai yang lulus 4.5:1 pada `--bg` dan `--surface`.
- Tambah `--warn:#8A5E0A`, `--warn-soft:#F5EAD2` (tema gelap: `#F0C060`, `#2B2415`).
- Kekalkan radius, bayang, palet. Jangan tambah font atau imej.

- [ ] **Step 2: Ganti kop dengan bar ringkas**

Buang hero besar jika ada. Kekalkan `.topbar` dengan jenama, satu baris kecil, dan suis tema. Tambah satu baris kecil di bawah topbar:

```html
<p class="lead">Tukar, faham, salin. Semua dalam pelayar anda.</p>
```

- [ ] **Step 3: Tambah chip contoh dalam keadaan kosong**

Dalam `#jawi` empty state, tambah:

```html
<div id="contoh" class="chips">
  <button class="chip" type="button" data-contoh="Selamat pagi.">Selamat pagi.</button>
  <button class="chip" type="button" data-contoh="Saya suka nasi lemak.">Saya suka nasi lemak.</button>
  <button class="chip" type="button" data-contoh="Alhamdulillah.">Alhamdulillah.</button>
</div>
```

- [ ] **Step 4: Susun semula kepala output dan footer**

Kepala output: `Tulisan Jawi`, kiraan, butang `#semakBadge` (tersembunyi secara lalai), butang `#senaraiKata`, butang salin ikon.

Footer: pindahkan `<details id="tests">` ke dalam footer, namakan semula `Tentang enjin`, kekalkan `<div id="testOut">` tetapi tambah `hidden` pada bekas paparan. Butang `Jalankan ujian` membuang `hidden` dan menatal ke jadual. Tambah satu baris:

```html
<p class="engine-line">710 ujian lulus · 1,271 kata diaudit DBP &amp; MUIP</p>
```

- [ ] **Step 5: Responsif dan aksesibiliti**

- `@media (max-width:620px)`: satu lajur, chip membalut, butang 44 px.
- Pastikan `textarea#rumi` kekal 16 px pada peranti sentuh.
- Tambah `.kata` (span kata) dan `.semak` (garis bawah putus-putus kuning).
- Semua butang baharu ada label atau `aria-label`.
- `prefers-reduced-motion` kekal.

- [ ] **Step 6: Semak visual dalam pelayar**

Buka fail pada 360 px dan 1280 px. Expected: tiada scroll mendatar, tiada ralat konsol, ujian halaman `709/709`.

- [ ] **Step 7: Checkpoint**

Salin fail kerja ke `tools/checkpoints/04-rupa.html`.

## Task 5: Kad kata dan senarai kata

**Files:**
- Modify: `jawi-converter.html` — HTML dialog baharu, seksyen 6 UI, CSS.

**Interfaces:**
- Consumes: `convert(text, {marked:true})`, `LAST_DEBUG`, `esc()`.
- Produces: `renderKataHTML(marked: string): string`; `openKata(index: number)`; `openSenarai(mode: "semua" | "semak")`; dialog `#kadKata`, `#senaraiKataDialog`.

- [ ] **Step 1: Tambah dialog dalam HTML**

```html
<dialog id="kadKata" class="sheet" aria-labelledby="kadTajuk"></dialog>
<dialog id="senaraiKataDialog" class="sheet" aria-labelledby="senaraiTajuk"></dialog>
```

- [ ] **Step 2: Bina HTML output daripada penanda**

Tambah fungsi tanpa `innerHTML` separa:

```js
function renderKataHTML(marked) {
  var re = /\uE100([\uE200-\uE8FF])\uE101/g;
  var out = "", last = 0, m;
  while ((m = re.exec(marked))) {
    out += esc(marked.slice(last, m.index));
    var i = m[1].charCodeAt(0) - 0xE200;
    var d = LAST_DEBUG[i];
    var cls = "kata" + (d && needsReview(d.word) ? " semak" : "");
    var start = re.lastIndex;
    var end = marked.indexOf("\uE102", start);
    if (end < 0) end = marked.length;
    out += '<span class="' + cls + '" data-d="' + i + '" role="button" tabindex="-1">' +
      esc(marked.slice(start, end)) + '</span>';
    last = end + 1;
    re.lastIndex = last;
  }
  out += esc(marked.slice(last));
  return out;
}
```

`\uE102` sentiasa ditulis oleh `markOut`, jadi `end` tidak sepatutnya -1; jaga fallback sahaja.

- [ ] **Step 3: Papar output sebagai span**

Dalam `render()`:

```js
var marked = convert(txt, { marked: true });
LAST = convert(txt);
output.innerHTML = renderKataHTML(marked);
```

Kekalkan kiraan aksara dan `announce()`.

- [ ] **Step 4: Kad kata**

`openKata(i)` membina kandungan:

- `<h2 id="kadTajuk">` + `d.word`
- Jawi besar daripada `output` atau `d.syls.join("")`
- Chip suku kata
- Senarai ayat mesra pelajar hasil pemetaan nota (jadual dalam spec, seksyen 7.1)
- Butang `Dengar`, `Salin`, `Tutup`

Guna `dialog.showModal()`, `dialog.close()` pada butang dan klik backdrop. Simpan `document.activeElement` sebelum buka dan pulangkan fokus selepas tutup.

- [ ] **Step 5: Delegasi klik dan papan kekunci**

```js
output.addEventListener("click", function (e) {
  var el = e.target.closest(".kata");
  if (el) openKata(+el.dataset.d);
});
```

`#senaraiKata` membuka `openSenarai("semua")`. Lencana `#semakBadge` membuka `openSenarai("semak")`. Dialog senarai memaparkan kata, Jawi, dan tanda semak; klik item menutup senarai dan membuka kad kata.

- [ ] **Step 6: Semak dalam pelayar**

- Ketik kata: kad muncul dengan Rumi, Jawi, suku kata.
- Kata ganda (`kanak-kanak`) membuka satu kad, bukan dua serpihan.
- Esc: kad menutup, fokus kembali.
- `#senaraiKata`: boleh dicapai dengan Tab, membuka semua kata.
- Salin: teks bersih tanpa tag dan tanpa penanda.
- `709/709`.

- [ ] **Step 7: Checkpoint**

Salin fail kerja ke `tools/checkpoints/05-kad.html`.

## Task 6: Isyarat semak dan had 200 kata

**Files:**
- Modify: `jawi-converter.html` — `renderKataHTML`, `render()`, CSS.

**Interfaces:**
- Consumes: `needsReview`, `renderKataHTML`.
- Produces: `KATA_LIMIT = 200`; kiraan `#semakBadge`; nota `#notaPanjang`.

- [ ] **Step 1: Kira dan papar lencana**

Selepas `LAST_DEBUG` dikemas kini, kira kata unik yang `needsReview`. Jika `> 0` dan bilangan kata `<= 200`, tunjuk `#semakBadge` dengan teks `N perlu semak`, buka `openSenarai("semak")` apabila diklik. Jika tiada, sembunyikan.

- [ ] **Step 2: Had 200 kata**

Dalam `convert`, hentikan penandaan selepas 200 unit kata: simpan pembilang; unit ke-201 dan seterusnya dipulangkan sebagai teks biasa. Kiraan unit = entri `dbgList` bagi kata, bukan aksara.

Dalam `render()`, jika bilangan unit > 200, tunjuk `#notaPanjang`:

```html
<p id="notaPanjang" class="hint">Teks panjang: kad kata dimatikan selepas 200 kata.</p>
```

- [ ] **Step 3: Semak tingkah laku**

Uji tiga teks:

- `Saya suka nasi lemak.` → tiada lencana, `lemak` tidak bertanda.
- `Zebra dan pensel.` → `Zebra` bertanda, `pensel` tidak.
- Teks 250 kata → output penuh, nota muncul, 200 kata pertama boleh diketuk, salin bersih.

- [ ] **Step 4: Checkpoint**

Salin fail kerja ke `tools/checkpoints/06-semak.html`.

## Task 7: Audio, contoh, dan teks footer

**Files:**
- Modify: `jawi-converter.html` — JS UI dan HTML footer.

**Interfaces:**
- Consumes: `openKata`, `#contoh`.
- Produces: `speakRumi(word: string): boolean`; pengendali chip contoh.

- [ ] **Step 1: Audio**

```js
function speakRumi(word) {
  if (!window.speechSynthesis) return false;
  var u = new SpeechSynthesisUtterance(word);
  u.lang = "ms-MY";
  u.rate = 0.9;
  try { speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { return false; }
  return true;
}
```

Butang `Dengar` dalam kad kata hanya dipaparkan jika `window.speechSynthesis` wujud. Jika `speak` gagal, sembunyikan butang tanpa ralat konsol.

- [ ] **Step 2: Chip contoh**

Delegasi klik pada `#contoh`:

```js
document.addEventListener("click", function (e) {
  var chip = e.target.closest("[data-contoh]");
  if (!chip) return;
  input.value = chip.getAttribute("data-contoh");
  render();
  input.focus();
});
```

- [ ] **Step 3: Footer dan privasi**

Pastikan footer mengandungi:

- Nota ringkas 2 perenggan.
- `Tentang enjin` tertutup dengan kiraan ujian dan butang `Jalankan ujian`.
- `Semua pemprosesan berlaku dalam pelayar anda.`

- [ ] **Step 4: Semak**

- Butang Dengar menyebut perkataan Rumi (atau tiada butang jika API tiada).
- Chip mengisi input dan output.
- Tiada ralat konsol.

- [ ] **Step 5: Checkpoint**

Salin fail kerja ke `tools/checkpoints/07-audio.html`.

## Task 8: Pengesahan akhir dan rekod

**Files:**
- Modify: `jawiconverter.md` — seksyen UI dan log.
- Create: `tools/checkpoints/08-final.html`

**Interfaces:**
- Consumes: semua tugas sebelum.
- Produces: rekod projek dikemas kini.

- [ ] **Step 1: Ujian enjin**

Run: `node tools/test-jawi.js`
Expected: `710/710`, `Semak: 8/8`, penanda lulus, jumlah `720/720`.

- [ ] **Step 2: Tiada rangkaian dan saiz**

Run:

```powershell
Select-String -Path 'jawi-converter.html' -Pattern 'src="http|href="http|@import|url\(http'
(Get-Item 'jawi-converter.html').Length
```

Expected: tiada atribut rangkaian; saiz di bawah 307200 bait (~300 KB).

- [ ] **Step 3: Ujian halaman dan visual**

Buka dalam pelayar:

- Ujian halaman `709/709`.
- 360 px: tiada scroll mendatar.
- Tema gelap dan terang: teks badan lulus kontras.
- Kad kata, senarai, Esc, fokus.
- Salin dan muat turun: teks bersih.
- Teks 250 kata: nota muncul, output penuh.

- [ ] **Step 4: Kemas kini `jawiconverter.md`**

Tambah di bawah seksyen antara muka: kad kata, isyarat semak, had 200 kata, audio, chip contoh, panel ujian di footer. Tambah log ringkas dan kiraan ujian baharu.

- [ ] **Step 5: Checkpoint akhir**

Salin fail kerja ke `tools/checkpoints/08-final.html`.

- [ ] **Step 6: Lapor**

Ringkaskan: fail sasaran, ujian, had, dan apa yang ditangguh (PWA, papan kekunci Jawi, latihan fasa 2).
