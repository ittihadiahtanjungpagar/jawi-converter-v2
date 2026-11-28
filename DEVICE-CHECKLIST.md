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
| Versi fail | `v1.0.1` |
| Tarikh ujian | |
| Penguji | |

## A. Terima dan buka dari WhatsApp

- [ ] Fail diterima sebagai dokumen `.html`, bukan `.txt`.
- [ ] WhatsApp membenarkan **Open with Chrome** (Android) atau **Open in Safari** (iOS).
- [ ] Jika terbuka dalam paparan WhatsApp, butang `⋮ → Open in browser` berfungsi.
- [ ] Tajuk halaman: **Penukar Jawi: Rumi kepada Jawi (PEJYD)**.
- [ ] Ujian dalam halaman tersembunyi; tiada jadual besar muncul.

## B. Penukaran

- [ ] Taip `Selamat pagi.` → `سلامت ڤاݢي.`
- [ ] `Kanak-kanak bermain di halaman.` → `کانق٢ برماءين د هالمن.`
- [ ] Suis **Kenal imbuhan / Hamzah / Kaf akhir / Angka Arab** bertukar hasil dengan betul.
- [ ] Teks 250 kata masih ditukar penuh; nota "Teks panjang" muncul.
- [ ] Tiada skrol mendatar.

## C. Kad kata dan semakan

- [ ] Ketik kata Jawi → kad terbuka dengan Rumi, Jawi besar, suku kata, "cara ejaan".
- [ ] `Esc` dan butang Tutup menutup kad; fokus kembali.
- [ ] `Zebra dan pensel.` → lencana **1 perlu semak**, dan `زبرا` bertanda.
- [ ] `Senarai kata` membuka senarai; klik item membuka kad yang betul.
- [ ] `Salin` menghasilkan Jawi bersih, tanpa penanda. Jika clipboard gagal, dialog **Salin Jawi** muncul dengan teks sedia dipilih.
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

- [ ] Panel **Latihan ejaan** terbuka; tekan **Mula semula**.
- [ ] Soalan 1/10 muncul.
- [ ] Papan kekunci Jawi kelihatan pada telefon (atau togol melalui butang).
- [ ] Tekan kekunci → aksara masuk pada kedudukan kursor.
- [ ] `⌫` memadam satu aksara.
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
- [ ] Pilihan suis dan laju audio kekal selepas muat semula.
- [ ] Aktifkan **Airplane mode**; semua fungsi di atas masih berfungsi.
- [ ] Tiada mesej ralat rangkaian.

## H. Laporan ringkas

```
Peranti:
OS/Pelayar:
Versi fail: v1.0.1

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
