# Senarai semak ujian peranti sebenar

Tujuan: sahkan fail `jawi-converter.html` yang dihantar melalui WhatsApp berfungsi pada telefon sebenar. Tandakan `PASS`, `FAIL`, atau `N/A`.

## Maklumat ujian

| Butiran | Isi |
|---|---|
| Peranti 1 | |
| OS / versi | |
| Pelayar | Chrome Android / Safari iOS / lain |
| Peranti 2 | |
| OS / versi | |
| Pelayar | |
| Versi fail | `v1.5.0` |
| Tarikh ujian | |
| Penguji | |

## A. Terima dan buka dari WhatsApp

- [ ] Fail diterima sebagai dokumen `.html`, bukan `.txt`.
- [ ] WhatsApp membenarkan **Open with Chrome** (Android) atau **Open in Safari** (iOS).
- [ ] Jika terbuka dalam paparan WhatsApp, butang `⋮ → Open in browser` berfungsi.
- [ ] Tajuk halaman: **Kamus Jawi: Rumi kepada Jawi (PUEJBMD)**.
- [ ] Subtitle: **Tukar Rumi ke Jawi mengikut PUEJBMD 2020.**
- [ ] Ujian dalam halaman tersembunyi; tiada jadual besar muncul.

## B. Penukaran

- [ ] Taip `Selamat pagi.` → `سلامت ڤاݢي.`
- [ ] `Kanak-kanak bermain di halaman.` → `کانق٢ برماءين د هالمن.`
- [ ] Tiada suis ejaan. Hasil konsisten mengikut PUEJBMD 2020.
- [ ] Teks 250 kata masih ditukar penuh; nota "Teks panjang" muncul.
- [ ] Tiada skrol mendatar.

## C. Kad kata dan semakan

- [ ] Ketik kata Jawi → kad terbuka dengan Rumi, Jawi besar, suku kata, "cara ejaan".
- [ ] `Esc` dan butang Tutup menutup kad; fokus kembali.
- [ ] `Zebra dan pensel.` → lencana **1 kata perlu semak** dengan petunjuk "Tekan untuk sebab", dan `زبرا` bertanda.
- [ ] `Senarai kata` membuka senarai; klik item membuka kad yang betul.
- [ ] Butang `Salin` melekat di atas nav bawah. Hasil salinan Jawi bersih, tanpa penanda.
- [ ] Notis `Sudah disalin. Teks ada pada papan klip.` muncul selepas salin berjaya.
- [ ] Jika clipboard gagal, dialog **Salin Jawi** muncul dengan teks sedia dipilih.
- [ ] `Padam semua teks` kosongkan input, dan toast **Undo** pulihkan teks dalam tujuh saat.
- [ ] Taip teks, tutup fail, buka semula: draft teks masih ada.
- [ ] Dialog manual boleh ditutup dengan `Tutup`, `Esc`, atau klik backdrop.
- [ ] `Muat turun` menghasilkan `jawi.txt`.

## D. Audio

- [ ] Buka kad kata mana-mana, butang **Dengar** wujud.
- [ ] Pemilih **Suara** menyenaraikan suara peranti.
- [ ] Jika suara `ms-*` tersedia, ia dipilih automatik.
- [ ] Jika tiada, aplikasi masih berbunyi dengan suara lalai (bunyi Inggeris diharapkan).
- [ ] Slider **Laju** berubah dan kekal selepas tutup/buka kad.
- [ ] Klik **Dengar** tiga kali berturut — tiada bunyi bertindih.

## E. Latihan dan papan kekunci

- [ ] Tab **Latihan Jawi** terbuka; tekan **Mula semula**.
- [ ] Soalan 1/10 muncul.
- [ ] Papan kekunci Jawi terbuka sebagai bottom sheet di atas nav bawah (atau togol melalui butang).
- [ ] Baris kekunci kerap guna glif terakhir dan paling kerap.
- [ ] Petunjuk Rumi kecil kelihatan di bawah setiap glif.
- [ ] Tekan kekunci → aksara masuk pada kedudukan kursor; kekunci itu naik ke baris kerap.
- [ ] Ruang dan `⌫` kekal nampak walaupun senarai kekunci diskrol.
- [ ] `Semak` menunjukkan betul/salah + Jawi betul + sebab ringkas.
- [ ] `Langkau` tidak meninggalkan maklum balas lama.
- [ ] Selepas 10 soalan, skor akhir dan skor terbaik dipaparkan.
- [ ] Skor terbaik kekal selepas tutup/buka semula fail.
- [ ] Papan kekunci asli telefon tidak menutup papan kekunci Jawi.

## F. Jawi → Rumi

- [ ] `سلامت` → `selamat`, tanpa label anggaran.
- [ ] `بسم الله` → `bismillah`.
- [ ] `بسم الله،` → `bismillah,`.
- [ ] `سنة` → `sunnah` dengan label **anggaran** dan alternatif `sunat`.

## G. Persistensi, tema, luar talian

- [ ] Tukar tema gelap/terang; teks masih jelas.
- [ ] Saiz teks, laju audio, draft, dan kekunci terakhir kekal selepas muat semula.
- [ ] Aktifkan **Airplane mode**; semua fungsi di atas masih berfungsi.
- [ ] Tiada mesej ralat rangkaian.

## G2. Safari iOS khusus

- [ ] Fail dibuka dari WhatsApp melalui **Share → Open in Safari**, atau dari **Files**.
- [ ] Bar bawah dan bar `Salin` tidak bertindih dengan home indicator.
- [ ] Mengetik kekunci Jawi tidak mengezoom halaman (input berada pada 16px atau lebih).
- [ ] Papan kekunci sistem iOS tidak muncul secara automatik menimpa bottom sheet.
- [ ] `Salin` pada `file://` sama ada berjaya, atau dialog **Salin Jawi** muncul dengan teks boleh dipilih.
- [ ] Dalam dialog manual, tekan lama teks → **Copy** berfungsi.
- [ ] Kad kata, senarai kata, dan dialog manual boleh ditutup dengan butang Tutup. Safari versi lama tanpa `<dialog>` perlu dilaporkan sebagai FAIL.
- [ ] Butang **Dengar** hanya berbunyi selepas tekanan pengguna. Jika senarai suara tiada `ms-MY`, sebutan Inggeris adalah batasan peranti.
- [ ] Tukar tema gelap; teks, garisan dan ikon masih jelas.
- [ ] Airplane mode dihidupkan; tiada permintaan rangkaian dan tiada ralat konsol.

## H. Laporan ringkas

```
Peranti:
OS/Pelayar:
Versi fail: v1.5.0

PASS:
FAIL:
Isu paling serius:
Cadangan:
```

---

## Panduan suara Melayu

Aplikasi guna senarai suara yang **disediakan oleh pelayar**, bukan terus senarai suara sistem. Pemilih **Suara** dalam kad kata ialah sumber kebenaran: jika tiada pilihan `ms-...`, bermaksud pelayar tidak nampak suara Melayu.

### Android (Chrome)

1. Buka **Settings** → **Accessibility** → **Text-to-speech output**.
   - Pada sesetengah versi: **Language & input** → **Text-to-speech output**.
2. Pilih enjin **Google Text-to-speech** sebagai *Preferred engine*.
3. Tekan ikon gear bersebelahan enjin → **Voice data** / **Install voice data**.
4. Tekan `+`, cari **Malay (Malaysia)** / **Bahasa Melayu**, muat turun.
5. Tutup dan buka semula Chrome.
6. Dalam kad kata, pilih suara yang menunjukkan `ms-MY`.

Nota: muat turun voice data memerlukan internet sekali. Selepas itu audio boleh berfungsi luar talian.

### iPhone / iPad (Safari)

1. Buka **Settings** → **Accessibility**.
2. Pilih **Read & Speak** (iOS 26+) atau **Spoken Content** (versi lama).
3. Tekan **Voices**.
4. Pilih **Bahasa Melayu (Malaysia)** / **Malay**, kemudian muat turun variasi Compact/Enhanced.
5. Tutup dan buka semula Safari.
6. Dalam kad kata, pilih suara `ms-MY` jika tersedia.

Jika tiada suara Melayu, aplikasi tetap berfungsi dengan suara lalai; sebutan akan kedengaran Inggeris. Ini batasan peranti, bukan bug enjin.

### Windows (untuk guru / desktop)

1. **Settings** → **Time & language** → **Speech** → **Add voices**.
2. Pilih **Malay** → tambah **Rizwan** (`ms-MY`).
3. Tutup dan buka semula pelayar.

Rujukan: [Google Text-to-speech](https://support.google.com/accessibility/android/answer/6006983), [Apple Spoken Content](https://support.apple.com/guide/iphone/hear-whats-on-the-screen-or-typed-iph96b214f0/ios).
