# Kamus Jawi

Versi pakej: `1.6.2`
Sejarah perubahan: [`CHANGELOG.md`](CHANGELOG.md)

## Apa fungsi aplikasi ini?

`jawi-converter.html` ialah aplikasi satu fail untuk menukar teks Rumi bahasa Melayu kepada Jawi. Aplikasi ini turut menyediakan latihan, kad penerangan perkataan dan carian Jawi kepada Rumi.

Hantar fail HTML ini melalui WhatsApp sebagai dokumen. Selepas dimuat turun, aplikasi boleh digunakan tanpa internet. Kod, fon dan data aplikasi ada dalam fail itu; teks yang ditaip tidak dihantar ke pelayan.

Ejaan Rumi kepada Jawi berasaskan **Pedoman Umum Ejaan Jawi Bahasa Melayu Dewan (PUEJBMD) 2020**. Enjin menggunakan peraturan dan data rujukan yang disimpan dalam aplikasi. Ia tidak menyemak kamus DBP secara langsung semasa digunakan.

## Mula menggunakan

### Untuk pelajar

1. Terima `jawi-converter.html` sebagai dokumen WhatsApp.
2. Simpan fail, kemudian buka dengan Chrome atau pelayar yang menyokong HTML dan JavaScript.
3. Pada tab **Rumi > Jawi**, taip atau tampal teks Rumi. Hasil Jawi muncul serta-merta.
4. Tekan perkataan Jawi untuk melihat kad kata, suku kata dan nota ejaan.
5. Tekan **Salin** untuk menyalin hasil. Gunakan **Muat turun fail teks** untuk menyimpan hasil sebagai `.txt`.
6. Buka **Latihan Jawi** untuk memilih mod **Tulis**, **Baca** atau **Ejaan betul**. Mod Tulis menerima jawapan melalui papan kekunci Jawi dalam aplikasi.
7. Buka **Jawi > Rumi** untuk anggaran bacaan teks Jawi. Semak hasilnya: beberapa ejaan Jawi boleh mempunyai lebih daripada satu bacaan Rumi.
8. Buka **Nota** untuk panduan membaca dan maklumat tentang ejaan serta batas enjin.

### Untuk guru: menghantar fail

1. Hantar `jawi-converter.html` sebagai **dokumen/fail**, bukan sebagai teks sembang.
2. Minta pelajar simpan fail dan buka dengan Chrome atau pelayar yang sesuai.
3. Selepas fail dimuat turun, aplikasi boleh digunakan di luar talian.

## Ciri utama

- **Rumi > Jawi:** penukaran langsung, kad kata, perkataan yang perlu disemak, salin dan muat turun.
- **Latihan Jawi:** tiga mod, latihan mengikut kaedah, petunjuk dan rekod skor pada peranti.
- **Papan kekunci Jawi:** kekunci dalam aplikasi untuk menaip pada peranti tanpa papan kekunci Jawi.
- **Jawi > Rumi:** carian dalam kamus tertanam dan anggaran bacaan. Hasilnya tidak semestinya memulihkan Rumi asal dengan tepat.
- **Audio:** menggunakan suara yang tersedia pada peranti. Suara Melayu mungkin tiada pada sesetengah peranti.
- **Tema terang dan gelap**, draft dan tetapan tertentu yang disimpan dalam storan pelayar.

## Privasi dan batasan

- Aplikasi tidak memerlukan akaun, pelayan, CDN atau sambungan internet selepas fail diterima.
- Teks diproses dalam pelayar. Draft dan tetapan latihan tertentu disimpan dalam storan pelayar pada peranti.
- Paparan Jawi, audio dan papan klip bergantung pada pelayar dan sistem operasi.
- Jika perkataan ditanda **perlu semak**, semak ejaan dengan sumber rujukan. Penanda itu bukan pengesahan bahawa ejaan salah.
- Jawi > Rumi memberi anggaran kerana ejaan Jawi tidak sentiasa menentukan satu bacaan Rumi sahaja.
- Aplikasi tidak memasang PWA dan tidak boleh memaksa papan kekunci sistem bertukar kepada Jawi.

## Jalankan ujian

Ujian memerlukan Node.js. Ujian antara muka memerlukan Playwright dan Chromium.

```sh
npm ci
npm test
node tools/check-ids.js
npx playwright install chromium
npm run test:ui
```

`npm test` menguji penukaran, data latihan, ejaan rujukan dan carian Jawi > Rumi. Beberapa ejaan Jawi memang tidak boleh dipulihkan kepada satu bentuk Rumi sahaja. Kes kehilangan maklumat yang diketahui disenaraikan; kehilangan baharu menyebabkan ujian gagal.

Ujian Playwright berjalan dalam Chromium. Ia tidak menggantikan ujian fail pada telefon sebenar atau Safari iOS. Gunakan [`DEVICE-CHECKLIST.md`](DEVICE-CHECKLIST.md) sebagai panduan ujian peranti.

## Fail penting

| Fail | Kegunaan |
|---|---|
| `jawi-converter.html` | Aplikasi satu fail yang dihantar kepada pengguna. |
| `tools/test-jawi.js` | Ujian enjin, latihan dan carian Jawi > Rumi. |
| `tools/test-jawi-rumi.js` | Ujian khusus fungsi Jawi > Rumi. |
| `tools/ui-smoke.html`, `tools/ui-smoke.spec.js` | Ujian antara muka dalam pelayar dan Playwright. |
| `tools/check-ids.js` | Memastikan ID HTML yang dirujuk skrip wujud. |
| `tools/audit/` | Alat dan data audit ejaan; lihat `tools/audit/README.md`. |
| `CHANGELOG.md` | Sejarah perubahan mengikut versi. |
| `PRODUCT.md`, `DESIGN.md` | Maklumat produk dan panduan reka bentuk. |
| `DEVICE-CHECKLIST.md` | Senarai semak ujian pada peranti. |

## Jalankan pelayan ujian setempat

```sh
npm ci
npm run serve
```

Kemudian buka `http://127.0.0.1:8765/tools/ui-smoke.html`. Pelayan ini untuk pembangunan dan ujian setempat; ia bukan syarat untuk menggunakan fail aplikasi.
