# Audit dan build Jawi → Rumi

Folder ini menyimpan data rujukan yang digunakan oleh `tools/build-jrmap.js` untuk menjana peta Jawi → Rumi (`tools/jrmap-node.json` + `JRMAP_GZIP` dalam `jawi-converter.html`).

Tiada skrip di sini membuat permintaan rangkaian. Semua data sudah tersimpan dalam repo.

## Fail

| Fail | Kegunaan |
|---|---|
| `load-engine.js` | Pemuat enjin: baca `jawi-converter.html`, ekstrak blok skrip enjin, eksport `convert`, `convertWord`, `needsReview`, dll. untuk skrip Node. |
| `audit-words.txt` | Senarai kata lazim. Digunakan untuk ranking supaya kata harian diutamakan. |
| `rumijawi-cache.json` | Cache jawapan DBP/MUIP bagi setiap kata Rumi. Digunakan untuk ranking sumber (DBP > MUIP > TSV). |
| `rumijawi-report.json` | Statistik laporan build (bilangan baris TSV, entri cache). Untuk paparan log sahaja. |
| `../visual/karangan-rumi.txt` | Korpus karangan untuk kira kekerapan kata. |

Fail nota: string Jawi dalam `rumijawi-cache.json` disimpan dalam pengekodan legasi MUIP (`O3U...`), bukan teks Jawi biasa. `build-jrmap.js` menormalkan bentuk ini sebelum digunakan, jadi jangan taip semula fail tersebut secara manual.

## Cara guna

Dari root repo:

```sh
node tools/build-jrmap.js
```

Skrip ini:

1. Baca `rumijawi.tsv` (kamus utama) dan `rumijawi-cache.json` (DBP/MUIP).
2. Kira ranking: DBP dahulu, kemudian MUIP, kemudian TSV.
3. Tambah bobot kekerapan daripada korpus dan senarai kata lazim.
4. Guna alias manual daripada `tools/jr-varian.json`.
5. Tulis `tools/jrmap-node.json` dan kemas kini `JRMAP_GZIP` dalam `jawi-converter.html`.

Selepas build, jalankan ujian:

```sh
node tools/test-jawi-rumi.js
node tools/test-jawi.js
```

## Muat enjin dalam skrip sendiri

```js
const { loadEngine } = require('./load-engine.js');
const e = loadEngine();
const opts = { affix: true, hamzah: true, qaf: true, digits: false };
console.log(e.convertWord('selamat', opts).text); // سلامت
console.log(e.convert('Selamat pagi.', opts));    // سلامت ڤاݢي.
```

`loadEngine(['namaFungsiLain'])` boleh mengeksport fungsi tambahan daripada enjin.
