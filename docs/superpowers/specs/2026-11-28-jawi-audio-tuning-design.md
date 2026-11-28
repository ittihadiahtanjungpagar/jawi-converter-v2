# Reka bentuk ringkas — Audio bacaan lebih jelas

Tarikh: 28 November 2026

## Niat

Bacaan "Dengar" lambat dan sebutan tidak tepat. Punca: pelayar ujian hanya ada tiga suara `en-US` (David, Mark, Zira). Tiada suara `ms-MY`, jadi `SpeechSynthesisUtterance` dengan `lang = "ms-MY"` jatuh kepada suara Inggeris yang membaca kata Melayu. `rate = 0.9` pula melambatkannya.

## Matlamat

- Pilih suara Melayu secara automatik bila ia dipasang.
- Beri pengguna kawalan suara dan kelajuan bila tiada suara Melayu.
- Kekalkan satu fail HTML, luar talian, tiada CDN/`http`.
- Enjin ejaan dan ujian sedia ada tidak berubah.

## Bukan matlamat

- Rakaman audio tertanam, perkhidmatan TTS luar talian/rangkaian, kamus sebutan besar, atau papan kekunci Jawi.
- Menukar output Jawi atau kiraan ujian enjin.

## Pendekatan dipilih

Pilihan 2: kawalan peringkat aplikasi.

## Butiran

### Pemilihan suara

- `bestVoice()` guna suara tersimpan yang masih ada, kemudian `ms-*` dengan `localService = true`, kemudian mana-mana `ms-*`, kemudian suara lalai, kemudian suara pertama.
- `speechRumi(word)`:
  - `cancel()` sebelum `speak()` supaya bacaan tidak bertindih.
  - Jika ada suara dipilih: `u.voice = voice; u.lang = voice.lang;` — jangan paksa `ms-MY` pada suara Inggeris.
  - Jika tiada suara: kekalkan `u.lang = "ms-MY"`.
  - `u.rate` daripada tetapan (lalai `1.0`, julat `0.8`–`1.4`), `pitch = 1`, `volume = 1`.
  - Bina `SpeechSynthesisUtterance` di dalam `try`; gagal = senyap, tiada ralat konsol.
- Dengar `voiceschanged` untuk mengemas kini senarai bila suara tersedia lewat.

### Antara muka dalam kad kata

- Baris kecil selepas butang `Dengar`:
  - `<select>` senarai suara (`nama · lang`), hanya dipaparkan jika ada suara.
  - `<input type="range">` laju dengan `<output>` angka, lalai `1.0`.
- Butang `Dengar` dipaparkan jika API wujud; jika tiada langsung, disembunyikan seperti sekarang.
- Pilihan disimpan dalam `localStorage` (`jawi-voice`, `jawi-rate`); ralat storage diabaikan.
- Susun atur kekal sesuai di 360px; tanpa suara Melayu, pengguna masih boleh pilih suara Inggeris yang paling jelas dan laju.

### Pengesahan

- `node tools/test-jawi.js` → `720/720`.
- Halaman → `709/709`, 0 ralat konsol.
- `tools/ui-smoke.html` ditambah semakan: kad ada pemilih suara bila suara wujud; slider laju berubah dan disimpan; `Dengar` tidak mencetuskan ralat.
- Checkpoint `tools/checkpoints/09-audio.html`; ledger dan `jawiconverter.md` dikemas kini.

## Serah kepada pembina

- Saiz kerja: kecil. Satu set suntingan JS + markup kad + kemas kini ujian UI.
- Jika suara Melayu dipasang kemudian (Windows → Settings → Time & language → Speech → Add voices → Malay / Rizwan), aplikasi akan mengambilnya tanpa suntingan kod.
