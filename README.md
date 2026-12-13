# Kamus Jawi — Penukar Rumi ke Jawi

**Versi 1.7.0** · [Sejarah perubahan](CHANGELOG.md)

Aplikasi satu fail (`jawi-converter.html`) untuk menukar teks Rumi kepada tulisan Jawi. Ia boleh dihantar melalui WhatsApp dan digunakan **tanpa internet** selepas dimuat turun.

---

## Untuk pelajar sekolah menengah

### Apa aplikasi ini buat?

Bayangkan kamu ada telefon, ada WhatsApp, tapi **tiada internet** untuk cari kamus Jawi. Aplikasi ini selesaikan masalah itu:

1. Guru hantar satu fail — `jawi-converter.html`
2. Kamu simpan fail itu dan buka dengan Chrome
3. Taip ayat Rumi (contoh: "selamat pagi saya suka makan nasi lemak")
4. Hasil Jawi muncul terus — **tanpa perlu wifi**

Semua perkara berikut ada dalam **satu fail sahaja**:
- Enjin penukaran Rumi → Jawi
- Fon Jawi (Noto Naskh)
- Data kamus dan latihan
- Papan kekunci Jawi

> **Maksud "luar talian" (offline):** Teks yang kamu taip **tidak dihantar ke mana-mana pelayan**. Semua pemprosesan berlaku dalam pelayar telefon kamu. Privasi terjamin.

### Cara guna (langkah demi langkah)

**Langkah 1: Terima fail**
- Guru atau rakan hantar `jawi-converter.html` melalui WhatsApp sebagai **dokumen/fail** (bukan sebagai teks sembang).

**Langkah 2: Simpan dan buka**
- Simpan fail ke telefon.
- Buka dengan **Chrome** (digalakkan) atau pelayar lain yang menyokong HTML dan JavaScript.
- **Penting:** Buka sebagai fail, bukan preview WhatsApp.

**Langkah 3: Tukar Rumi → Jawi**
- Pada tab **Rumi > Jawi**, taip atau tampal teks Rumi.
- Hasil Jawi muncul serta-merta di sebelah kanan.

**Langkah 4: Tekan perkataan Jawi**
- Tekan mana-mana perkataan Jawi untuk lihat **kad kata**.
- Kad kata tunjuk: suku kata, cara ejaan, dan butiran lain.
- Ada button **Semak di DBP** — buka laman PRPM DBP untuk semak ejaan dengan sumber rasmi.

**Langkah 5: Salin atau simpan hasil**
- Tekan **Salin** untuk salin hasil Jawi ke papan klip.
- Tekan **Muat turun fail teks** untuk simpan hasil sebagai fail `.txt`.

**Langkah 6: Latihan Jawi**
- Buka tab **Latihan Jawi**.
- Pilih mod: **Tulis**, **Baca**, atau **Ejaan betul**.
- Mod Tulis guna papan kekunci Jawi dalam aplikasi (tidak perlu pasang papan kekunci Jawi pada telefon).
- Latihan menyimpan skor pada peranti kamu.

**Langkah 7: Jawi → Rumi**
- Buka tab **Jawi > Rumi**.
- Taip atau tampal teks Jawi untuk anggaran bacaan Rumi.
- **Peringatan:** Hasilnya adalah *anggaran*. Beberapa ejaan Jawi boleh mempunyai lebih daripada satu bacaan Rumi yang sah.

**Langkah 8: Baca Nota**
- Tab **Nota** ada panduan membaca Jawi, maklumat ejaan, dan batas enjin.

### Kenapa ada perkataan ditanda "perlu semak"?

Jika enjin tidak pasti tentang satu perkataan, ia tandakan dengan **perlu semak**. Ini **bukan bermaksud ejaan salah** — ia bermaksud enjin cadangkan kamu semak sendiri dengan sumber rujukan:

- Tekan button **Semak di DBP** dalam kad kata
- Banding dengan **Pedoman Umum Ejaan Jawi Bahasa Melayu Dewan (PUEJBMD) 2020**
- Gunakan Kamus Dewan atau PRPM DBP dalam talian

### Sumber ejaan

Enjin mengikut keutamaan ini:

| Keutamaan | Sumber |
|-----------|--------|
| 1 (pedoman) | PUEJBMD 2020 |
| 2 (bentuk kata) | Kamus Dewan Perdana (KDP 2020) |
| 3 (daftar kata) | Daftar Kata Bahasa Melayu: Rumi-Sebutan-Jawi (DKBM 2016) |
| 4 (dalam talian) | PRPM DBP — `https://prpm.dbp.gov.my/` |

> Enjin melaksanakan **sebahagian** kaedah PUEJBMD 2020. Ia bukan pengganti kamus rasmi.

---

## Untuk guru

### Hantar fail kepada pelajar

1. Hantar `jawi-converter.html` sebagai **dokumen/fail** WhatsApp, bukan teks sembang.
2. Minta pelajar simpan fail dan buka dengan Chrome.
3. Selepas fail dimuat turun, aplikasi berfungsi **tanpa internet**.

### Apa yang enjin boleh dan tidak boleh buat

**Boleh:**
- Tukar teks Rumi kepada Jawi mengikut peraturan asas PUEJBMD 2020
- Tangani alif suku kata terbuka, dua belas konsonan (بتڤسݢنڽچکجمي), konsonan saksi, dan imbuhan
- Tulis kata ganda penuh dengan tanda ٢ (contoh: kanak-kanak → کانق٢)
- Tanda baca Jawi: ، ؛ ؟
- Latihan tiga mod dengan rekod skor
- Anggaran Jawi → Rumi

**Tidak boleh:**
- Menggantikan semakan kamus DBP secara langsung
- Memulihkan semua ejaan Jawi kepada satu bentuk Rumi sahaja (sesetengah ejaan memang ambiguous)
- Memaksa papan kekunci sistem telefon bertukar kepada Jawi
- Memasang sebagai aplikasi (bukan PWA)

---

## Ciri utama

- **Rumi > Jawi:** penukaran langsung, kad kata, perkataan perlu semak, salin dan muat turun.
- **Latihan Jawi:** tiga mod (Tulis, Baca, Ejaan betul), latihan mengikut kaedah, petunjuk, rekod skor pada peranti.
- **Papan kekunci Jawi:** kekunci dalam aplikasi untuk menaip tanpa perlu pasang papan kekunci Jawi pada telefon.
- **Jawi > Rumi:** carian kamus tertanam dan anggaran bacaan.
- **Semak di DBP:** button dalam kad kata membuka PRPM DBP untuk semakan ejaan rasmi.
- **Audio:** menggunakan suara yang tersedia pada peranti (suara Melayu mungkin tiada pada sesetengah peranti).
- **Tema terang dan gelap**, draf disimpan dalam storan pelayar.

---

## Privasi dan batasan

- **Tiada akaun, tiada pelayan, tiada CDN, tiada internet** diperlukan selepas fail diterima.
- Teks diproses dalam pelayar sahaja. Draft dan skor latihan disimpan dalam storan pelayar pada peranti.
- Paparan Jawi, audio, dan papan klip bergantung pada pelayar dan sistem operasi peranti.
- Jika perkataan ditanda **perlu semak**, semak dengan sumber rujukan. Penanda itu bukan pengesahan ejaan salah.
- Jawi > Rumi memberi anggaran kerana ejaan Jawi tidak sentiasa menentukan satu bacaan Rumi sahaja.

---

## Untuk penyumbang (developer)

### Struktur project

```
jawi-converter.html      ← aplikasi utama (satu fail, ~1MB)
package.json             ← konfigurasi npm dan skrip
playwright.config.js     ← konfigurasi ujian UI
rumijawi.tsv             ← data kamus Rumi-Jawi (sumber)
contohkarangan.txt       ← fixture audit (karangan contoh)
contohkarangan2.txt      ← fixture audit (karangan contoh 2)

tools/
  test-jawi.js           ← ujian enjin utama (691 ujian)
  test-jawi-rumi.js      ← ujian Jawi → Rumi (44 ujian)
  check-ids.js           ← semakan ID HTML yang dirujuk JS
  serve.js               ← pelayan ujian setempat
  bahasa-larangan.js     ← data kata larangan (require oleh ujian)
  build-jrmap.js         ← bina peta Jawi → Rumi
  audit-karangan-rumi.js ← audit karangan contoh
  ui-smoke.html          ← halaman ujian UI
  ui-smoke.spec.js       ← ujian Playwright UI
  jrmap-node.json        ← peta Jawi → Rumi (terbina)
  jr-varian.json         ← varian ejaan Jawi
  visual/
    karangan-rumi.txt    ← korpus kekerapan untuk ranking
  audit/
    load-engine.js       ← pemuat enjin untuk skrip Node
    audit-words.txt      ← senarai kata lazim
    rumijawi-cache.json  ← cache jawapan DBP/MUIP
    rumijawi-report.json ← statistik laporan build
    README.md            ← dokumentasi audit dan build
```

### Jalankan ujian

Ujian memerlukan **Node.js**. PowerShell mungkin halang `npm`/`npx` — guna `node tools/*.js` langsung jika berlaku.

```sh
# Pasang dependencies (sekali sahaja)
npm ci

# Ujian enjin + Jawi→Rumi + semakan ID
node tools/test-jawi.js
node tools/test-jawi-rumi.js
node tools/check-ids.js

# Atau guna npm
npm test

# Ujian UI dengan Playwright (memerlukan Chromium)
npx playwright install chromium
npm run test:ui
```

**Keputusan dijangka:**
- `test-jawi.js`: 691/691 ujian lulus, 100%
- `test-jawi-rumi.js`: 44/44 ujian lulus
- `check-ids.js`: 76 ID, 0 tiada

### Jana semula peta Jawi → Rumi

Jika `rumijawi.tsv`, cache audit atau `jr-varian.json` berubah:

```sh
node tools/build-jrmap.js
```

Skrip ini menulis `tools/jrmap-node.json` dan mengemas kini `JRMAP_GZIP` dalam `jawi-converter.html`. Jalankan ujian selepas build. Butiran ada dalam [`tools/audit/README.md`](tools/audit/README.md).

### Pelayan ujian setempat

```sh
node tools/serve.js 8765
```

Buka `http://localhost:8765/jawi-converter.html` dalam pelayar.

### Ujian peranti sebenar

Ujian Playwright berjalan dalam Chromium sahaja. Ia tidak menggantikan ujian pada telefon sebenar atau Safari iOS. Gunakan [`DEVICE-CHECKLIST.md`](DEVICE-CHECKLIST.md) sebagai panduan ujian peranti.

---

## Fail penting

| Fail | Kegunaan |
|------|----------|
| `jawi-converter.html` | Aplikasi satu fail yang dihantar kepada pengguna. |
| `tools/test-jawi.js` | Ujian enjin, latihan, dan carian Jawi → Rumi. |
| `tools/test-jawi-rumi.js` | Ujian khusus fungsi Jawi → Rumi. |
| `tools/ui-smoke.spec.js` | Ujian antara muka Playwright. |
| `tools/check-ids.js` | Memastikan ID HTML yang dirujuk skrip wujud. |
| `tools/audit/` | Alat dan data audit ejaan; lihat `tools/audit/README.md`. |
| `CHANGELOG.md` | Sejarah perubahan mengikut versi. |
| `DESIGN.md` | Panduan reka bentuk aplikasi. |
| `PRODUCT.md` | Maklumat produk dan pengguna sasaran. |
| `DEVICE-CHECKLIST.md` | Senarai semak ujian pada peranti sebenar. |
| `DEMO.md` | Panduan demo ringkas. |

---

## Soalan lazim (FAQ)

**Saya buka fail dalam WhatsApp tapi nampak pelik. Kenapa?**
> Buka fail sebagai **dokumen**, bukan teks sembang. Simpan fail ke telefon, kemudian buka dengan Chrome. Preview WhatsApp tidak menyokong HTML dan JavaScript.

**Hasil Jawi nampak seperti kotak kosong. Kenapa?**
> Peranti kamu mungkin tiada fon Jawi. Aplikasi sudah tertanam fon Noto Naskh, tetapi sesetengah pelayar lama mungkin tidak menyokong. Cuba guna Chrome versi terkini.

**Boleh guna tanpa internet?**
> Ya. Selepas fail dimuat turun, semua pemprosesan berlaku dalam pelayar kamu. Tiada sambungan internet diperlukan.

**Saya nampak tanda "perlu semak". Ejaan salah ke?**
> Tidak semestinya. Tanda itu bermaksud enjin tidak pasti. Tekan button **Semak di DBP** dalam kad kata untuk semak dengan PRPM DBP.

**Boleh tambah perkataan baharu ke kamus?**
> Enjin guna data kamus tertanam. Untuk perkataan baharu, semak dengan PUEJBMD 2020 atau Kamus DBP dahulu, kemudian boleh cadangkan tambahan melalui sumbangan.

---

## Lesen dan sumber

- Fon: **Noto Naskh** oleh Google (lesen SIL OFL)
- Pedoman ejaan: **PUEJBMD 2020** oleh Dewan Bahasa dan Pustaka
- Sumber semakan: [PRPM DBP](https://prpm.dbp.gov.my/)

Aplikasi ini tidak berkaitan secara rasmi dengan DBP. Ejaan enjin adalah anggaran berdasarkan pedoman; semakan rasmi sentiasa dirujuk kepada DBP.
