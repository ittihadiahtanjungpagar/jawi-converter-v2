# Reka Bentuk: Penukar Jawi untuk Pelajar

Tarikh: 27 November 2026
Fail: `jawi-converter.html`
Status: menunggu kelulusan

## 1. Niat dan Sebab

Aplikasi sekarang berfungsi sebagai alat tukar teks. Enjinnya kuat: 710 ujian
lulus, 1,271 kata diaudit terhadap DBP dan MUIP. Tetapi pelajar membuka,
menukar, menyalin, kemudian menutup. Tiada apa-apa yang mengajar mereka
*kenapa* ejaan itu begini, dan tiada sebab untuk kembali.

Matlamat: kekalkan penukar satu fail yang laju, kemudian tambah lapisan
belajar yang kecil dan jujur, supaya pelajar guna sebagai rujukan berulang.

## 2. Apa yang Kajian Kata

- Kajian *Dunia Belajar Jawi* (IJMOE, 2025): gamifikasi dengan maklum balas
  segera menaikkan skor penguasaan 25%; pelajar suka interaksi, respons
  segera dan estetik.
- Kajian *Elements of Multimedia in Jawi Mobile Application* (2025): aplikasi
  Jawi sedia ada banyak teks dan imej, tetapi kurang audio dan video.
- Kajian *i-Jawi* (Fuzzy Delphi, 2023): masalah utama ialah murid tidak
  menguasai huruf dan ejaan; aplikasi perlu bimbingan langkah demi langkah.
- Konteks sekolah: jaringan lemah dan peranti sendiri. Satu fail offline
  ialah kelebihan, bukan kekangan.
- Addon komersial Jawi Converter menjadikan "tanda kata luar kamus" sebagai
  ciri utama. Pelajar memang perlukan isyarat keyakinan.

Rujukan penuh disimpan dalam bahagian 11.

## 3. Matlamat dan Bukan Matlamat

Matlamat:

1. Pelajar faham pecahan satu kata dalam dua ketikan.
2. Pelajar tahu bila ejaan perlu disemak, tanpa menakutkan mereka.
3. Aliran utama kekal pantas: taip, baca, salin.
4. Visual nampak seperti alat pelajar 2026, bukan dokumen cetak.
5. Kekal satu fail HTML, offline, tiada CDN, tiada rangkaian.

Bukan matlamat (fasa ini):

- Mod latihan, skor, streak, arkaid.
- Jawi ke Rumi.
- Kamus penuh atau carian kamus.
- Akaun, awan, telemetri.
- Mengubah logik ejaan atau menambah entri kamus.

Anti-matlamat:

- Menjadikan halaman lebih lambat atau lebih berat daripada 300 KB.
- Menyembunyikan penukar di bawah teks pemasaran.
- Menandakan kata biasa sebagai "salah".
- Memecahkan satu-fail atau menambah permintaan rangkaian.

## 4. Kekangan

- Satu fail, tiada fail sampingan, tiada `http` luaran.
- Enjin tidak diubah maksudnya. Semua 710 ujian Node dan 709 ujian halaman
  mesti kekal lulus.
- Fon Jawi tertanam (Noto Naskh, kira-kira 219 KB) dikekalkan.
- Mesti berfungsi dari `file://` dan pelayar mudah alih.
- Bahasa antara muka: Melayu. Nada: mesra pelajar, bukan teknikal.

## 5. Pendekatan yang Dipertimbangkan

**A. Polish visual sahaja.** Cepat dan selamat, tetapi tidak menjawab sebab
pelajar perlu kembali.

**B. Penukar + lapisan belajar (dipilih).** Kekal satu fail. Tambah kad kata
boleh ketik, isyarat "perlu semak", audio sebutan, contoh pantas, dan
ringkaskan panel pembangun. Menggunakan enjin sedia ada tanpa menulis semula
peraturan ejaan.

**C. Aplikasi belajar penuh.** Modul, arkaid, kamus dua hala, lembaran kerja.
Kerja besar, berisiko pada enjin, dan bercanggah dengan janji satu fail.

Dipilih B kerana nisbah nilai/risiko terbaik dan ia menjaga kekuatan enjin.

## 6. Reka Bentuk Antara Muka

Prinsip: alat dahulu. Pelajar sampai dari pautan WhatsApp atau Google
Classroom dan mahu menukar dalam dua saat. Tiada hero pemasaran besar.

### 6.1 Susun atur

1. **Bar atas ringkas.** Tanda jenama, nama, satu baris kecil
   "Rumi kepada Jawi · PEJYD/DBP", suis tema.
2. **Ruang kerja.** Input Rumi di kiri, output Jawi di kanan pada desktop;
   bertindan pada mudah alih. Output diberi berat visual lebih: saiz fon
   lebih besar, latar lebih terang.
3. **Chip contoh** dalam keadaan kosong: "Selamat pagi", "Saya suka nasi
   lemak", "Alhamdulillah". Satu ketikan mengisi input.
4. **Bar tindakan output.** Saiz teks, salin, muat turun. Butang salin kekal
   utama.
5. **Tetapan ejaan** dalam satu baris chip suis yang boleh dilipat pada
   mudah alih. Label kekal jelas: kenal imbuhan, hamzah, kaf jadi qaf, angka
   Arab.
6. **Kad kata** muncul sebagai dialog bawah apabila satu kata Jawi diketuk.
7. **Nota** kekal di footer, diringkaskan.
8. **Panel ujian** berpindah ke footer sebagai "Tentang enjin", tertutup.
   Ia bukti kredibiliti, bukan kandungan pelajar. Paparkan satu baris kecil:
   "710 ujian lulus · 1,271 kata diaudit".

### 6.2 Visual

- Palet dikekalkan: kertas hangat, dakwat gelap, aksen emas dan biru malam.
  Ini sudah membezakan aplikasi daripada templat putih generik.
- Serif hanya untuk jenama dan tajuk kecil. UI guna sans. Jawi guna fon
  tertanam.
- Naikkan kontras teks malap kepada sekurang-kurangnya 4.5:1.
- Sudut dan bayang lebih lembut; satu sistem radius, bukan campuran.
- Gerakan: dialog naik 180 ms, keluar 140 ms. `prefers-reduced-motion`
  mematikan gerakan.
- Tiada imej stok, tiada emoji hiasan, tiada kad berderetan.

### 6.3 Mudah alih

- Satu lajur. Input dahulu, output di bawah.
- Sasaran ketik sekurang-kurangnya 44×44 px.
- Tiada zoom automatik: input kekal 16 px ke atas.
- Dialog kata menjadi lembaran bawah dengan tinggi maksimum 70dvh dan
  kandungan boleh skrol.
- Tiada scroll mendatar pada 360 px.

### 6.4 Kebolehcapaian

- Dialog guna elemen `<dialog>` asli: fokus terperangkap, Esc menutup,
  fokus kembali ke kata asal.
- Setiap kata Jawi ialah `span` boleh ketik, bukan butang dalam urutan tab.
  Untuk papan kekunci, butang "Senarai kata" dalam kepala output membuka
  dialog yang sama dengan semua kata dalam teks (terhad 200). Lencana
  "perlu semak" membuka dialog itu dengan penapis aktif. Satu komponen,
  dua pintu masuk.
- `aria-live` sedia ada dikekalkan untuk hasil penukaran.
- Semua ikon ada label teks atau `aria-label`.
- Kontras disemak dalam tema terang dan gelap.

## 7. Ciri, Tingkah Laku dan Teks

### 7.1 Kad kata

Bila kata Jawi diketuk:

- Tajuk: kata Rumi asal.
- Jawi besar, boleh disalin.
- Chip suku kata daripada pecahan enjin.
- "Cara ejaan": satu hingga tiga ayat mesra pelajar, diterjemah daripada
  nota enjin.
- Lencana jika kata itu perlu disemak (7.2).
- Butang "Dengar" dan "Salin".
- Butang tutup.

Pemetaan nota enjin kepada ayat pelajar (contoh):

| Nota enjin | Ayat pelajar |
|---|---|
| `pengecualian PEJYD` | Ejaan ini diambil terus daripada kamus DBP. |
| `alif digugurkan (Ca.Ca, x)` | Alif akhir digugurkan kerana pola Ca.Ca dan konsonan PEJYD. |
| `hamzah hiat aa` | Hamzah ditulis antara dua vokal. |
| `kata ganda penuh` | Kata ganda penuh ditulis dengan angka ٢. |
| `alif awal akar digugurkan selepas nasal` | Alif akar digugurkan selepas awalan sengau. |
| `imbuhan` | Kata ini dipecahkan kepada awalan, akar dan akhiran. |

Nota yang tiada padanan dipaparkan di bawah "Butiran teknikal" yang
boleh dilipat, bukan sebagai teks utama.

### 7.2 Isyarat "perlu semak"

Tujuan: kejujuran, bukan amaran palsu. Warna kuning lembut, bukan merah.
Teks: "Semak ejaan" dan sebab.

Kata ditandakan apabila:

1. Mengandungi huruf `e` dan tidak ada dalam set "e diketahui" (8.3).
   Sebab: Rumi tidak membezakan e pepet dan taling.
2. Tiada vokal langsung (singkatan). Sebab: ejaan bergantung pada bacaan.

Perbandingan guna huruf kecil, jadi `Esok` dan `esok` sama. Kata yang
melalui imbuhan disemak pada akarnya, jadi `bekerja` tidak ditanda jika
`kerja` diketahui.

Kata biasa tidak ditandakan. Kiraan muncul dalam kepala output:
"3 perlu semak". Mengetik membuka senarai yang ditapis kepada kata
bertanda. Mengetik satu item membuka kad kata.

Batas: maksimum 200 kata ditanda. Teks lebih panjang masih ditukar penuh,
tetapi hanya 200 kata pertama boleh diketuk dan disemak. Nota kecil muncul:
"Teks panjang: kad kata dimatikan selepas 200 kata." Kiraan "perlu semak"
mengira hanya bahagian yang ditanda. Ini menjaga taip kekal laju.

### 7.3 Audio

- Butang "Dengar" menyebut kata Rumi, bukan Jawi, kerana tiada suara Jawi
  yang boleh dipercayai.
- Guna Web Speech API, `lang = ms-MY`, kadar 0.9.
- Jika API tiada, butang disembunyikan sepenuhnya.
- Jika tiada suara Melayu, cuba suara lalai dengan `lang` yang sama; jika
  gagal, senyap tanpa ralat.

### 7.4 Contoh pantas

Tiga chip dalam keadaan kosong. Setiap satu mengisi input, fokus input,
dan mengumumkan hasil. Contoh pendek, dekat dengan kehidupan pelajar.

### 7.5 Footer

- Nota sumber dikekalkan tetapi dipendekkan kepada 2 perenggan.
- "Tentang enjin" mengandungi kiraan audit, ujian, dan butang "Jalankan
  ujian" untuk mereka yang mahu bukti. Jadual penuh tidak kelihatan sehingga
  butang ditekan.
- `runTests()` masih berjalan semasa muat ke dalam bekas tersembunyi
  (`hidden`), supaya harness halaman dan kiraan satu baris terus berfungsi.
  Ini bukan paparan utama dan tidak mengambil ruang.
- Satu baris privasi: "Semua pemprosesan berlaku dalam pelayar anda."

### 7.6 PWA dan papan kekunci Jawi

Kedua-duanya ditangguh, dengan sebab:

- Service worker mesti fail berasingan. Itu memecahkan janji satu fail dan
  tidak perlu kerana halaman sudah berfungsi offline dari `file://`.
- Papan kekunci Jawi hanya berguna apabila ada latihan menaip. Ia masuk
  fasa 2 bersama mod latihan, bukan sekarang.

## 8. Perubahan Teknikal

### 8.1 Penanda kata

`convert(text)` mesti kekal memulangkan teks bersih. Tambah satu mod
dalaman:

- Semasa penukaran, setiap unit kata ditandakan dengan penanda peribadi
  Unicode: `\uE100` + aksara indeks + `\uE101` sebelum kata, dan `\uE102`
  selepas kata.
- Indeks merujuk `LAST_DEBUG`.
- Selepas semua penggantian, `convert` membuang penanda untuk hasil awam.
- `convert(text, { marked: true })` memulangkan teks bertanda untuk UI.
- UI membina `span.kata` daripada penanda. Teks tanpa penanda kekal sebagai
  simpul teks biasa supaya jarak, tanda baca dan arah RTL tidak berubah.
- Salinan dan muat turun terus guna `LAST` bersih, bukan HTML.

Ujian regresi memanggil `convert` tanpa opsyen, jadi output mesti sama
bait demi bait.

### 8.2 Data kad

`LAST_DEBUG` sudah menyimpan `{ word, syls, notes }`. Setiap `span` membawa
indeks ke `LAST_DEBUG`. Kad dibina atas permintaan, bukan semasa menaip.

### 8.3 Penandaan semak

Set "kata diketahui" dibina sekali semasa muat:

1. Semua kunci `EXCEPTIONS`.
2. Semua `E_TALING` dan `E_PEPET`.
3. Semua kata dalam `TESTS` (691 kata yang telah diaudit).

Untuk kata berimbuhan, buang awalan dan akhiran yang dikenali (`PREFIXES`,
`SUFFIXES`) dan semak akar terhadap set itu. Maksimum satu pusingan buang,
bukan berulang.

Fungsi tulen `needsReview(word)`:

```
key = word.toLowerCase()
if (KNOWN.has(key)) return false
if (/e/.test(key) && !findKnownStem(key)) return true
if (!/[aeiou]/.test(key) && !findKnownStem(key)) return true
return false
```

Ujian unit ditambah untuk `lemak`, `bekerja`, `Esok`, `RM`, `rumah`,
`pensel`, `matematik`.

### 8.4 Ujian dan fail sasaran

- Fail kerja: `jawiconverterv2\jawi-converter.html`. Salinan asal di
  `Webapps\jawi-converter.html` tidak disentuh.
- Harness Node sedia ada di
  `C:\Users\SufiGamerZ\AppData\Local\Temp\opencode\test-jawi.js` dan
  `build.js`. Kedua-duanya menunjuk ke fail asal; satu salinan dalam
  `jawiconverterv2\tools\` akan diubah suai untuk menunjuk ke fail kerja.
- Baseline disahkan: **710/710** lulus sebelum sebarang perubahan.
- Ujian `needsReview` ialah suite berasingan (8 ujian), ditambah 2 ujian
  penanda. Kriteria "710/710" bermaksud 710 ujian sedia ada mesti kekal
  lulus; jumlah keseluruhan menjadi 720.
- Ujian halaman 709 dijalankan melalui pelayar: buka fail kerja, nilai
  `#testOut` atau baca kiraan tersembunyi.

### 8.5 Prestasi

- Maksimum 200 kata ditanda; selebihnya teks biasa.
- Kad dibina hanya bila dibuka.
- Tiada mutation observer, tiada rangkaian, tiada font baharu.

## 9. Risiko dan Pengurangan

| Risiko | Pengurangan |
|---|---|
| Penanda merosakkan output | Ujian 710/709 dijalankan sebelum dan selepas; penanda dibuang sebelum pulangan awam |
| Kad kata lambat pada teks panjang | Had 200 kata; kad dibina atas permintaan |
| Suara Melayu tiada | Butang disembunyikan; tiada ralat konsol |
| `e` ditandakan terlalu kerap | Hanya kata tanpa entri kamus; teks "Semak", bukan "Salah" |
| Dialog pecah pada iOS lama | `<dialog>` asli; fallback `open` attribute dan latar penuh |
| Visual jadi lebih berat | Tiada imej; hanya CSS dan SVG sedia ada |

## 10. Kriteria Terima

1. `node tools/test-jawi.js` lulus 710/710 ujian sedia ada, ditambah 8
   ujian `needsReview` dan 2 ujian penanda (jumlah 720/720).
2. Ujian halaman lulus 709/709.
3. Tiada rujukan `http` luaran dalam fail.
4. Mengetik kata Jawi membuka kad dengan Rumi, Jawi, suku kata dan nota
   mesra pelajar.
5. Kata `e` tanpa entri kamus ditanda; kata biasa tidak.
6. Butang dengar tidak menimbulkan ralat jika API tiada.
7. Salin menghasilkan teks bersih tanpa penanda dan tanpa HTML.
8. Esc menutup dialog; fokus kembali ke kata asal.
9. Tiada scroll mendatar pada 360 px; sasaran ketik 44 px.
10. Tema terang dan gelap lulus kontras 4.5:1 untuk teks badan.
11. Saiz fail kekal di bawah 300 KB.
12. Panel ujian tidak lagi mengambil ruang utama.

## 11. Rujukan

- Malik et al. (2025). *User Performance and Acceptance of Dunia Belajar
  Jawi*. IJMOE 7(24), 991–1003.
- Ahmad, Lazim & Che Din (2025). *Elements of Multimedia Used in the Jawi
  Mobile Application*. Idealogy Journal 10(1), 196–205.
- *Kesepakatan Pakar Terhadap Reka Bentuk Aplikasi Mudahalih I-Jawi*
  (2023). Journal of Communication, Language and Culture 3(2).
- KPM (1992). *Surat Pekeliling Ikhtisas Bil. 1/1992: Pelaksanaan PEJYD*.
- Jawi Converter, Google Workspace Marketplace (2025): ciri tanda kata
  luar kamus.

## 12. Kerja Yang Diserahkan kepada Pembina

- Nilai tepat warna, jarak dan saiz fon dalam token sedia ada.
- Bentuk akhir kad kata dan animasi, selagi kriteria terima dipatuhi.
- Susunan butang dalam bar tindakan output pada skrin sempit.
- Sama ada chip contoh perlu empat atau tiga.
