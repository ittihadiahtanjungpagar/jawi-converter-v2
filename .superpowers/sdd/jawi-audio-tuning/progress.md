# SDD ledger — plan: C:/Users/SufiGamerZ/Desktop/Webapps/jawiconverterv2/docs/superpowers/plans/2026-11-28-jawi-audio-tuning.md

Ruling: tiada git dalam folder ini — checkpoint salinan fail dalam tools/checkpoints/ menggantikan commit — kos jika salah: rollback manual, bukan git revert.

Spec: docs/superpowers/specs/2026-11-28-jawi-audio-tuning-design.md

Pre-flight scan (antara muka dikongsi)

- Task 1 → Task 2: Task 1 produces `AUDIO`, `bestVoice()`, `loadAudioOpts()`, `saveAudioOpts()`, dan `speakRumi(word)` yang guna `AUDIO.rate` serta `bestVoice()`; Task 2 consumes melalui kad kata `[data-voice]`, `[data-rate]`, `[data-dengar]`. Selaras.
- Task 1 → Task 2: `bestVoice()` mesti baca `speechSynthesis.getVoices()` secara langsung supaya suara lewat dan stub ujian nampak; `AUDIO.voices` hanya untuk senarai pemilih. Ruling: baca terus dalam `bestVoice()` — kos jika salah: pemilih ada tapi suara tidak dipakai.
- Task 1 → Task 2: kunci storan `jawi-voice` dan `jawi-rate` ditulis oleh Task 2, dibaca oleh Task 1. Ruling: `loadAudioOpts()` dipanggil semasa muat dan selepas perubahan storan oleh ujian — kos jika salah: tetapan hilang selepas muat semula.
- Tiada perubahan enjin ejaan; Node kekal 720/720 dan halaman 709/709.

Task 1: Ruling: `tools/ui-smoke.html` memaksa `?v=<timestamp>` pada iframe — cache pelayar menyaji HTML lama walaupun selepas `reload` — kos jika salah: ujian hijau palsu terhadap kod lama.

Task 1: Ruling: ujian suara ganti `SpeechSynthesisUtterance` dengan pembina ringan semasa `getVoices()` distub — objek suara tiruan tidak boleh diberi kepada utterance asli dalam Chromium, jadi stub perlu di peringkat API luaran — kos jika salah: ujian gagal walaupun logik pemilihan betul, atau tiada ujian langsung.

Task 1: complete (checkpoint 09-audio.html, tests: `node tools/test-jawi.js` → 720/720; `tools/ui-smoke.html` → 11/11, 3 audio checks RED→GREEN)

Task 2: Ruling: `bestVoice()` memanggil `loadAudioOpts()` setiap kali — ujian `suara tersimpan yang hilang` perlu melihat perubahan storan selepas muat, dan ini juga menghalang URI lama digunakan — kos jika salah: tetapan suara hilang atau suara tidak wujud dipakai.

Task 2: Ruling: ujian `Dengar berulang tidak bertindih` menggabungkan tiga klik dengan slider `1.35` kerana versi lama sudah memanggil `cancel()`; tanpa slider ujian itu hijau sebelum implementation — kos jika salah: tiada bukti regresi untuk kadar pada klik berturut.

Task 2: complete (checkpoint 09-audio.html, tests: `node tools/test-jawi.js` → 720/720; halaman 709/709, 0 ralat konsol; `tools/ui-smoke.html` → 16/16, 5 kawalan RED→GREEN; 360px kad 345×466 tanpa limpahan)

Final review: subagent segar, 0 Critical, 2 Important, 4 Minor.

Final: fixed blocked-storage reset — `storan rosak tidak memadam tetapan` RED (rate 1) → GREEN (rate 1.2), suite `720/720`, smoke `21/21`.

Final: fixed test gap — tambah `laju storan rosak jadi 1.0`, `laju storan 0 diklam ke 0.8`, `laju storan 9 diklam ke 1.4`, `suara lewat mengemas kini pemilih`; 4 ujian lulus, tiada kod tambahan diperlukan kerana klaim sudah betul.

Final: minor (deferred): `voiceschanged` bina semula `<select>` di luar `try` — webview separa boleh menggagalkan `openKata()`.

Final: minor (deferred): `<select>` dipaparkan walaupun tiada suara — satu kawalan kosong kelihatan.

Final: minor (deferred): fokus hilang jika pemilih dibina semula waktu fokus — pengguna klik semula.

Final: minor (deferred): klip `0.8`–`1.4` diduplikasi di dua tapak — perlu diubah dua tempat jika julat berubah.

Final: Ruling: 12 tingkah laku yang reviewer set aside diterima — fallback `en-US`, `pitch/volume`, `cancel` sebelum `speak`, stub utterance dalam ujian, `AUDIO.voices` snapshot, kadar lalai 1.0, tiada TTS tertanam/rangkaian, `.btn` pada `<select>`, storage bukan step-snapped, tiada `aria-valuetext`, Node/halaman tidak berubah — semuanya sama ada dikehendaki spec, di luar skop, atau tidak memberi kesan kepada pengguna; kos jika salah: satu kes tepi tidak dikawal.

Final: complete (checkpoint 09-audio.html, tests: `node tools/test-jawi.js` → 720/720; halaman 709/709; `tools/ui-smoke.html` → 21/21; 0 ralat konsol; 247,798 bait)
