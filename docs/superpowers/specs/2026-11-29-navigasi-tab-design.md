# Reka bentuk: navigasi tab/segment untuk Penukar Jawi v2

Tarikh: 29 November 2026

## Intent

Pelajar menerima `jawi-converter.html` melalui WhatsApp dan membukanya dengan Chrome di telefon. Susunan sekarang ialah skrol panjang: ruang kerja, empat suis, lima panel `<details>`, footer. Pelajar perlu skrol jauh untuk sampai ke latihan atau Jawi → Rumi. Matlamatnya: tukar corak navigasi kepada empat destinasi tetap supaya setiap fungsi satu tekan, tanpa menambah rangkaian, dependency, atau fail baharu.

## Goals

- Telefon: bar navigasi bawah tetap dengan empat destinasi — **Tukar**, **Latihan**, **Songsang**, **Nota**.
- Desktop (≥880px): navigasi jadi rail tepi kiri; ruang kerja kekal dua panel bersebelahan.
- Kekalkan deliverable satu fail, luar talian, tanpa CDN.
- Enjin hanya menghasilkan ejaan rujukan DBP: `affix: true, hamzah: true, qaf: true, digits: false`.
- Kekalkan semua ID yang dirujuk JS dan ujian (`rumi`, `jawi`, `latih*`, `songsang*`, `dbgOut`, `test*`, dll.) kecuali ID suis yang dibuang.

## Non-goals

- Tidak menukar algoritma penukaran, kamus, `TESTS`, `EXCEPTIONS`, atau skor latihan.
- Tidak menambah animasi kompleks, pustaka luaran, atau modular fail.
- Tidak menambah pilihan ejaan alternatif.

## Anti-goals

- Suis yang membenarkan output di luar rujukan DBP (ق → ک, hamzah digugur, imbuhan tak diproses, angka Arab-Indic).
- Skrol panjang untuk fungsi sekunder.
- Bar bawah yang menghalang kandungan atau hilang di iOS (`safe-area-inset-bottom`).

## Constraints

- `jawi-converter.html` mesti kekal satu fail; CSS dan JS tertanam.
- `tools/test-jawi.js` menyalin enjin dari HTML dan guna objek pilihan tetap; ujian digit menogol `digits` secara eksplisit.
- `tools/ui-smoke.html` ada semakan yang menogol `#optAffix` dan menetapkan `#latih.open = true`; semakan ini perlu dikemas kini semasa navigasi ditukar.
- `tools/check-ids.js` menyemak ID yang dirujuk JS wujud dalam HTML.

## Approaches

- **A — Segment atas, melekat.** Empat tab di bawah header. Mudah, tapi ambil ruang skrin telefon dan jauh dari jari.
- **B — Bar bawah + rail tepi (dipilih).** Di telefon, bar bawah tetap dekat jari, skrol hanya dalam panel. Di desktop, rail tepi kiri. Satu tekan untuk mana-mana destinasi; corak biasa pada aplikasi telefon.
- **C — Dua level (Tukar / Belajar).** Dua tab utama, latihan/songsang jadi sub-tab. Kurang sesak, tapi latihan perlu dua tekan.

Pilihan: **B**, atas permintaan pengguna. A dan C ditolak kerana B memberi akses satu tekan dan rasa aplikasi yang dikehendaki.

## Design

### Struktur

- `.app` kekal, tetapi `<main>` dibahagikan kepada empat `<section data-panel="...">` dengan `hidden` untuk panel bukan aktif.
- Satu `<nav class="bottom">` hanya untuk telefon; satu `<aside class="rail">` hanya untuk desktop. Kedua-duanya guna button dengan `data-tab` dan `aria-current="page"`.
- `show(tab)` menogol `hidden` pada panel dan `aria-current` pada button; fokus dipindah ke `<h2>` panel selepas tukar.
- Panel:
  - **Tukar** — `<section class="workspace">` (dua pane, `swap` disorok ≤880px), jadual/senarai hasil, dan status "perlu semak". Suis dibuang; enjin guna tetapan rujukan.
  - **Latihan** — kandungan `#latih` sekarang dipindah ke panel (ID dalaman `latihSoal`, `latihJawab`, `latihPapan`, `latihSkor`, butang kekal).
  - **Songsang** — kandungan `#songsang` sekarang (ID `songsangIn`, `songsangOut`, `songsangButang` kekal).
  - **Nota** — `#nota`, `#dbg` (Analisis perkataan) dan `#tests` (Tentang enjin + Jalankan ujian) sebagai `<details>` dalam satu panel.
- Footer `.colophon` dipindah ke dalam panel Nota; garis versi/enjin kekal di situ.

### Penyingkiran suis

- Buang empat `<label class="switch">` dan CSS `.switch`/`.track`/`.thumb` yang tidak lagi digunakan.
- Buang listener `optAffix`/`optHamzah`/`optQaf`/`optDigits`, `loadOpts`, `saveOpts`, dan kunci `localStorage` bagi opsyen itu.
- `OPTIONS` jadi tetapan rujukan tetap; `convertWord(raw, o)` masih terima objeks pilihan supaya ujian (termasuk ujian digit) tidak berubah.
- Nota dalam panel Tukar menyatakan ejaan mengikut rujukan DBP, tanpa pilihan alternatif.

### Responsif dan aksesibiliti

- Telefon: bar bawah `position:fixed` dengan `padding-bottom: env(safe-area-inset-bottom, 0px)`; `.screen` ada `padding-bottom` secukupnya; sasaran sentuhan ≥44px; input teks ≥16px (elak zoom iOS).
- Desktop ≥880px: rail kiri 88–100px; `workspace` dua kolum; bar bawah disorok.
- `prefers-reduced-motion` kekal dihormati; tiada transisi wajib.
- Panel guna `role="tabpanel"`, nav guna `role="tablist"`/`role="tab"` dengan `aria-selected`, atau `aria-current="page"` untuk nav — pilih satu konsisten semasa pelaksanaan.

## Ujian

- `npm test` — 1442/1442 + songsang 691/691 mesti kekal (enjin tidak berubah).
- `node tools/check-ids.js` — `missing: (none)`.
- `npm run test:ui` — kemas kini dua semakan dalam `tools/ui-smoke.html`: gantikan togol `#optAffix` dengan semakan bahawa output rujukan kekal (contoh `bapa` → `باڤ`), dan gantikan `panel.open = true` dengan `show('latih')` / klik button tab Latihan.
- Semak manual di Chrome telefon 360px: bar bawah tidak bertindih kandungan, empat tab boleh diketuk, latihan masih berfungsi.

## What's left to the builder

- Pilih teknik penandaan ARIA yang konsisten dan laksanakan `show(tab)`.
- Pastikan semua ID lama yang masih dirujuk JS/ujian wujud.
- Jalankan empat pemeriksaan di atas sebelum melaporkan siap.
