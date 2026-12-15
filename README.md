# Kamus Jawi — Penukar Rumi kepada Jawi

**Versi 1.7.4** · [Lihat sejarah perubahan](CHANGELOG.md)

Kamus Jawi ialah aplikasi ringkas untuk menukar tulisan Rumi kepada tulisan Jawi. Aplikasi ini dibina dalam **satu fail HTML sahaja**, iaitu `jawi-converter.html`.

Anda boleh menghantar fail ini kepada pelajar atau rakan melalui WhatsApp. Selepas fail dimuat turun ke peranti, aplikasi boleh digunakan **tanpa sambungan internet**.

**Cuba dalam talian:** [ittihadiahtanjungpagar.github.io/jawi-converter-v2](https://ittihadiahtanjungpagar.github.io/jawi-converter-v2/)

**Muat turun untuk luar talian:** [jawi-converter.html](https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/latest/download/jawi-converter.html)

---

## Untuk pelajar

### Apakah kegunaan aplikasi ini?

Bayangkan anda mahu menukar ayat Rumi kepada Jawi, tetapi pada masa itu tiada internet untuk mencari kamus. Dengan aplikasi ini, anda boleh membuat penukaran terus melalui telefon atau komputer.

Cara mudah menggunakannya:

1. Terima fail `jawi-converter.html` daripada guru atau rakan.
2. Simpan fail tersebut pada telefon atau komputer.
3. Buka fail menggunakan Google Chrome atau pelayar yang menyokong HTML dan JavaScript.
4. Taip atau tampal ayat dalam tulisan Rumi.
5. Hasil tulisan Jawi akan dipaparkan secara terus.

**Tidak perlu log masuk, memasang aplikasi tambahan atau menggunakan Wi-Fi selepas fail diterima.**

Semua komponen utama disertakan dalam satu fail:

- Enjin penukaran Rumi kepada Jawi.
- Fon Jawi Noto Naskh.
- Data kamus dan bahan latihan.
- Papan kekunci Jawi dalam aplikasi.

> **Apakah maksud luar talian?** Semua teks yang ditaip diproses terus dalam pelayar pada peranti anda. Teks tersebut tidak dihantar ke pelayan luar.

### Panduan penggunaan

**1. Terima fail**

Guru atau rakan perlu menghantar `jawi-converter.html` melalui WhatsApp sebagai **dokumen atau fail**, bukan menyalin kandungannya ke ruang sembang.

**2. Simpan dan buka fail**

- Muat turun dan simpan fail ke dalam peranti.
- Buka fail menggunakan Google Chrome (digalakkan) atau pelayar lain yang menyokong HTML dan JavaScript.
- Jangan gunakan paparan pratonton WhatsApp. Buka fail yang telah disimpan.

**3. Tukar Rumi kepada Jawi**

- Pilih tab **Rumi > Jawi**.
- Taip atau tampal perkataan dan ayat Rumi.
- Hasil Jawi akan muncul secara automatik di sebelah kanan.

**4. Lihat maklumat sesuatu perkataan**

Tekan mana-mana perkataan Jawi yang dipaparkan untuk membuka **kad kata**. Kad ini memaparkan maklumat seperti suku kata, cara ejaan dan butiran berkaitan.

Jika mahu menyemak ejaan melalui sumber DBP, tekan butang **Semak di DBP**. Butang ini akan membuka laman PRPM DBP.

**5. Salin atau simpan hasil**

- Tekan **Salin** untuk menyalin hasil Jawi.
- Tekan **Muat turun fail teks** untuk menyimpan hasil dalam format `.txt`.

**6. Buat latihan Jawi**

Buka tab **Latihan Jawi** dan pilih salah satu daripada tiga mod:

- **Tulis** — taip jawapan menggunakan papan kekunci Jawi dalam aplikasi.
- **Baca** — latihan membaca tulisan Jawi.
- **Ejaan betul** — latihan mengenal pasti ejaan yang betul.

Anda tidak perlu memasang papan kekunci Jawi pada telefon untuk menggunakan mod Tulis. Skor latihan disimpan pada peranti yang digunakan.

**7. Tukar Jawi kepada Rumi**

- Buka tab **Jawi > Rumi**.
- Taip atau tampal teks Jawi.
- Aplikasi akan memberikan anggaran bacaan dalam Rumi.

**Penting:** Hasil Jawi kepada Rumi ialah anggaran, bukan semestinya satu-satunya bacaan yang betul. Sesetengah ejaan Jawi boleh mempunyai lebih daripada satu bacaan Rumi.

**8. Rujuk nota**

Tab **Nota** menyediakan panduan membaca Jawi, penerangan tentang ejaan dan maklumat mengenai batas keupayaan enjin penukaran.

### Mengapa ada perkataan ditandakan "perlu semak"?

Tanda **perlu semak** muncul apabila enjin tidak cukup pasti tentang ejaan sesuatu perkataan. Tanda ini **tidak bermaksud perkataan itu semestinya salah**. Ia ialah peringatan supaya pengguna membuat semakan lanjut.

Anda boleh:

- Tekan butang **Semak di DBP** pada kad kata.
- Rujuk **Pedoman Umum Ejaan Jawi Bahasa Melayu Dewan (PUEJBMD) 2020**.
- Semak melalui Kamus Dewan atau portal PRPM DBP.

### Rujukan ejaan yang digunakan

Enjin menggunakan sumber rujukan mengikut keutamaan berikut:

| Keutamaan | Sumber rujukan | Kegunaan |
|---|---|---|
| 1 | PUEJBMD 2020 | Pedoman ejaan Jawi |
| 2 | Kamus Dewan Perdana (KDP 2020) | Rujukan bentuk kata |
| 3 | Daftar Kata Bahasa Melayu: Rumi-Sebutan-Jawi (DKBM 2016) | Rujukan daftar kata |
| 4 | PRPM DBP — https://prpm.dbp.gov.my/ | Semakan dalam talian |

Enjin ini melaksanakan **sebahagian kaedah PUEJBMD 2020**. Oleh itu, aplikasi ini ialah alat bantuan dan bukan pengganti kamus atau semakan rasmi DBP.

---

## Untuk guru

### Cara berkongsi aplikasi dengan pelajar

1. Hantar fail `jawi-converter.html` melalui WhatsApp sebagai **dokumen atau fail**.
2. Minta pelajar memuat turun dan menyimpan fail tersebut.
3. Minta pelajar membuka fail menggunakan Google Chrome.
4. Selepas dimuat turun, aplikasi boleh digunakan tanpa internet.

### Keupayaan dan batasan enjin

**Perkara yang boleh dilakukan:**

- Menukar teks Rumi kepada Jawi berdasarkan peraturan asas PUEJBMD 2020.
- Mengendalikan alif bagi suku kata terbuka, dua belas konsonan (بتڤسݢنڽچکجمي), konsonan saksi dan imbuhan.
- Menulis kata ganda penuh menggunakan tanda ٢, contohnya `kanak-kanak` menjadi `کانق٢`.
- Memaparkan tanda baca Jawi seperti ، ؛ ؟
- Menyediakan latihan dalam tiga mod berserta rekod skor.
- Memberikan anggaran bacaan daripada Jawi kepada Rumi.

**Perkara yang tidak boleh dilakukan:**

- Menggantikan semakan kamus atau pengesahan rasmi DBP.
- Menentukan satu bacaan Rumi yang tepat bagi semua perkataan Jawi, kerana sesetengah ejaan boleh mempunyai lebih daripada satu bacaan.
- Menukar papan kekunci sistem telefon secara automatik kepada Jawi.
- Dipasang sebagai aplikasi telefon melalui kaedah PWA.

### Ciri-ciri utama aplikasi

- **Rumi > Jawi:** Menukar teks secara langsung, memaparkan kad kata dan perkataan yang perlu disemak, serta menyediakan fungsi salin dan muat turun.
- **Latihan Jawi:** Tiga mod latihan — Tulis, Baca dan Ejaan betul — dengan petunjuk serta rekod skor pada peranti.
- **Papan kekunci Jawi:** Membolehkan pengguna menaip Jawi terus dalam aplikasi tanpa memasang papan kekunci Jawi tambahan.
- **Jawi > Rumi:** Menggunakan data kamus terbina dalam untuk memberikan anggaran bacaan Rumi.
- **Semak di DBP:** Membuka PRPM DBP untuk membantu pengguna menyemak ejaan.
- **Audio:** Menggunakan suara yang tersedia pada peranti. Suara Bahasa Melayu mungkin tidak tersedia pada sesetengah peranti.
- **Tema paparan:** Menyokong tema terang dan gelap. Draf teks disimpan dalam storan pelayar.

### Privasi dan perkara yang perlu diketahui

- Aplikasi tidak memerlukan akaun pengguna, pelayan, CDN atau sambungan internet selepas fail diterima.
- Teks diproses dalam pelayar pada peranti pengguna.
- Draf dan skor latihan disimpan dalam storan pelayar pada peranti tersebut.
- Paparan tulisan Jawi, fungsi audio dan fungsi papan klip bergantung pada sokongan pelayar serta sistem operasi.
- Tanda **perlu semak** bermaksud enjin tidak pasti; tanda tersebut bukan pengesahan bahawa ejaan itu salah.
- Fungsi Jawi > Rumi memberikan anggaran kerana satu ejaan Jawi mungkin mempunyai lebih daripada satu bacaan Rumi.

---

## Untuk penyumbang dan pembangun

Bahagian ini menerangkan struktur fail projek dan cara menjalankan ujian teknikal.

### Struktur projek

```text
jawi-converter.html      ← Aplikasi utama dalam satu fail (~1 MB)
package.json             ← Konfigurasi npm dan skrip projek
playwright.config.js     ← Konfigurasi ujian antara muka
rumijawi.tsv             ← Data kamus Rumi-Jawi (sumber)
contohkarangan.txt       ← Teks contoh untuk audit
contohkarangan2.txt      ← Teks contoh kedua untuk audit

tools/
  test-jawi.js           ← Ujian utama enjin (691 ujian)
  test-jawi-rumi.js      ← Ujian fungsi Jawi → Rumi (44 ujian)
  check-ids.js           ← Semakan ID HTML yang digunakan oleh JavaScript
  check-data.js          ← Semakan struktur rumijawi.tsv (lajur, medan, ruang tepi)
  serve.js               ← Pelayan untuk ujian setempat
  bahasa-larangan.js     ← Data kata larangan yang digunakan oleh ujian
  build-jrmap.js         ← Skrip membina peta Jawi → Rumi
  audit-karangan-rumi.js ← Skrip audit teks contoh
  ui-smoke.html          ← Halaman ujian antara muka
  ui-smoke.spec.js       ← Ujian antara muka menggunakan Playwright
  jrmap-node.json        ← Fail peta Jawi → Rumi yang dijana
  jr-varian.json         ← Data varian ejaan Jawi
  visual/
    karangan-rumi.txt    ← Data kekerapan perkataan untuk proses susunan
  audit/
    load-engine.js       ← Pemuat enjin untuk skrip Node
    audit-words.txt      ← Senarai perkataan lazim untuk audit
    rumijawi-cache.json  ← Cache jawapan DBP/MUIP
    rumijawi-report.json ← Statistik laporan build
    README.md            ← Dokumentasi proses audit dan build
```

### Menjalankan ujian

Ujian teknikal memerlukan **Node.js**.

Jika PowerShell menghalang arahan `npm` atau `npx`, cuba jalankan skrip menggunakan arahan `node` seperti contoh di bawah.

**1. Pasang kebergantungan projek**

Jalankan sekali sahaja selepas mendapatkan projek:

```sh
npm ci
```

**2. Jalankan ujian enjin dan semakan ID**

```sh
node tools/test-jawi.js
node tools/test-jawi-rumi.js
node tools/check-ids.js
node tools/check-data.js
```

Anda juga boleh menjalankan ujian utama menggunakan:

```sh
npm test
```

**3. Jalankan ujian antara muka**

Ujian ini menggunakan Playwright dan memerlukan Chromium:

```sh
npx playwright install chromium
npm run test:ui
```

**Keputusan ujian yang dijangka dalam projek ini:**

| Skrip ujian | Keputusan dijangka |
|---|---|
| `test-jawi.js` | 73 daripada 176 ujian lulus (41%) — loop UTAMA; lengkapnya lihat `tools/test-jawi.js` |
| `test-jawi-rumi.js` | 44 daripada 44 ujian lulus |
| `check-ids.js` | 76 ID diperiksa, tiada ID yang hilang |
| `check-data.js` | 66,668 baris data sah, 714 pendua Rumi (laporan sahaja) |

Keputusan di atas ialah keputusan yang dijangka berdasarkan konfigurasi projek. Jalankan ujian semula selepas membuat perubahan untuk mengetahui keputusan sebenar.

## 9. Senarai semak penerimaan

- [ ] Pengguna baharu boleh mengenal pasti langkah pertama tanpa membaca semua topik.
- [ ] Kandungan dibahagi antara asas membaca, kaedah ejaan, tutorial aplikasi dan semakan hasil.
- [ ] Setiap contoh Jawi/Rumi telah diperiksa oleh penyemak yang berkelayakan dan mempunyai rujukan.
- [ ] Penerangan membezakan pedoman rasmi daripada sokongan sebenar enjin.
- [ ] Label "perlu semak" diterangkan dengan tepat.
- [ ] Tutorial luar talian dan privasi sepadan dengan tingkah laku aplikasi yang sebenar.
- [ ] Semua fungsi yang disebut masih wujud dan nama tab/butang sepadan dengan UI sebenar.
- [ ] Nota boleh digunakan pada telefon, dengan papan kekunci dan teknologi bantuan.
- [ ] Tiada dakwaan prestasi, ketepatan, bilangan ujian atau ciri yang tidak disahkan.

### Membina semula peta Jawi kepada Rumi

Jika fail `rumijawi.tsv`, cache audit atau `jr-varian.json` diubah, jana semula peta Jawi kepada Rumi dengan arahan:

```sh
node tools/build-jrmap.js
```

Skrip ini akan:

- Menghasilkan fail `tools/jrmap-node.json`.
- Mengemas kini data `JRMAP_GZIP` dalam `jawi-converter.html`.

Selepas proses ini selesai, jalankan semula ujian untuk memastikan perubahan tidak menjejaskan fungsi aplikasi.

Penerangan lanjut boleh didapati dalam [`tools/audit/README.md`](tools/audit/README.md).

### Menjalankan pelayan ujian setempat

Untuk membuka aplikasi melalui pelayan setempat, jalankan:

```sh
node tools/serve.js 8765
```

Kemudian buka alamat berikut dalam pelayar:

```text
http://localhost:8765/jawi-converter.html
```

### Menguji pada peranti sebenar

Ujian Playwright dijalankan menggunakan Chromium. Ujian ini tidak menggantikan ujian pada telefon sebenar atau Safari untuk iOS.

Gunakan [`DEVICE-CHECKLIST.md`](DEVICE-CHECKLIST.md) sebagai panduan semasa menguji aplikasi pada peranti sebenar.

### Fail penting dalam projek

| Fail | Penerangan |
|---|---|
| `jawi-converter.html` | Aplikasi utama yang dikongsi dengan pengguna. |
| `tools/test-jawi.js` | Ujian enjin, latihan dan carian Jawi > Rumi. |
| `tools/test-jawi-rumi.js` | Ujian khusus bagi fungsi Jawi > Rumi. |
| `tools/ui-smoke.spec.js` | Ujian antara muka menggunakan Playwright. |
| `tools/check-ids.js` | Memastikan ID HTML yang dirujuk oleh skrip memang wujud. |
| `tools/check-data.js` | Memastikan struktur `rumijawi.tsv` sah (lajur, medan, ruang tepi). |
| `tools/audit/` | Mengandungi alat dan data audit ejaan. Rujuk `tools/audit/README.md`. |
| `CHANGELOG.md` | Rekod perubahan bagi setiap versi. |
| `DESIGN.md` | Panduan reka bentuk aplikasi. |
| `PRODUCT.md` | Penerangan produk dan kumpulan pengguna sasaran. |
| `DEVICE-CHECKLIST.md` | Senarai semak ujian pada peranti sebenar. |
| `DEMO.md` | Panduan untuk membuat demonstrasi ringkas. |

---

## Soalan lazim (FAQ)

**Saya buka fail melalui WhatsApp, tetapi paparannya kelihatan pelik. Mengapa?**

Jangan buka fail melalui pratonton WhatsApp. Muat turun fail sebagai dokumen, simpan pada peranti dan buka menggunakan Chrome.

**Tulisan Jawi kelihatan seperti kotak kosong. Apa yang perlu saya buat?**

Kemungkinan pelayar atau peranti tidak memaparkan fon Jawi dengan betul. Aplikasi telah menyertakan fon Noto Naskh, tetapi sesetengah pelayar lama mungkin tidak menyokongnya sepenuhnya. Cuba gunakan versi Google Chrome yang terkini.

**Bolehkah aplikasi digunakan tanpa internet?**

Ya. Selepas fail dimuat turun, proses penukaran dan latihan berlaku dalam pelayar pada peranti. Sambungan internet tidak diperlukan untuk penggunaan asas aplikasi.

**Saya nampak tanda "perlu semak". Adakah ejaan itu salah?**

Tidak semestinya. Tanda tersebut menunjukkan bahawa enjin tidak pasti tentang ejaan berkenaan. Buka kad kata dan tekan **Semak di DBP** untuk membuat semakan melalui PRPM DBP.

**Bolehkah saya mencadangkan perkataan baharu untuk dimasukkan ke dalam kamus?**

Boleh. Semak dahulu ejaan perkataan tersebut berdasarkan PUEJBMD 2020 atau sumber DBP. Selepas itu, anda boleh mengemukakan cadangan penambahan melalui saluran sumbangan projek.

---

## Lesen dan sumber rujukan

- **Fon:** Noto Naskh oleh Google, menggunakan lesen SIL Open Font License (OFL).
- **Pedoman ejaan:** Pedoman Umum Ejaan Jawi Bahasa Melayu Dewan (PUEJBMD 2020), Dewan Bahasa dan Pustaka.
- **Portal semakan:** [Pusat Rujukan Persuratan Melayu (PRPM), DBP](https://prpm.dbp.gov.my/).

Aplikasi ini **bukan produk rasmi Dewan Bahasa dan Pustaka (DBP)** dan tidak mempunyai hubungan rasmi dengan DBP. Hasil penukaran ialah cadangan berdasarkan kaedah dan data yang dimasukkan ke dalam enjin. Untuk kepastian ejaan, rujuk sumber rasmi DBP.
