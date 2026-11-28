# Changelog

Semua perubahan penting dicatat di sini. Format mengikut semangat [Keep a Changelog](https://keepachangelog.com/).

## [1.0.5] - 2026-11-28

### Changed

- Ayat panel Nota ditulis semula dengan gaya yang lebih terus dan profesional. Tiada perubahan pada enjin atau ujian.

## [1.0.4] - 2026-11-28

### Changed

- PRPM@DBP (`https://prpm.dbp.gov.my/`) kini rujukan utama untuk semakan jawi; `kamus.dbp.gov.my` menjadi data historikal.
- `mempunyai` → `ممڤوڽاءي` mengikut PRPM.
- `prpm-audit.js` mengabaikan aksara kawalan U+0081 daripada HTML PRPM semasa perbandingan.

## [1.0.3] - 2026-11-28

### Added

- Tiga entri `EXCEPTIONS`: `swt` → `سبحانه وتعالى`, `saw` → `صلى الله عليه وسلم`, `alalaq` → `العلق`.
- Ujian Node untuk ketiga-tiga kes khas dan satu ujian UI tambahan.

## [1.0.2] - 2026-11-28

### Added

- Dialog **Salin Jawi** sebagai fallback apabila `navigator.clipboard` dan `document.execCommand` gagal — keadaan biasa untuk fail `file://` pada iOS Safari. Teks dipaparkan dalam textarea sedia dipilih.
- Dua ujian UI baharu: salin manual bila clipboard gagal, dan salin biasa tidak terjejas bila clipboard berjaya.

## [Unreleased]

### Removed

- `tools/audit/check-models-in.json`, senarai model AI yang tidak berkaitan dengan projek.
- `tools/audit/engine.txt`, salinan enjin lama yang sudah ada dalam checkpoint.
- Folder `test-results/` yang dijana oleh Playwright.

### Added

- Folder `tools/audit/` dengan 35 skrip audit dan 28 fail data daripada folder sementara OpenCode. Laluan ditukar kepada relatif repo. `tools/audit/README.md` mendokumentasikan endpoint dan cara guna.
- `tools/audit-karangan.js` untuk audit karangan `.txt` melalui Playwright; hasil disimpan dalam `tools/visual/`.
- `tools/audit/prpm-audit.js` — semakan langsung PRPM@DBP sebagai rujukan utama; `npm run audit:prpm`.
- Skrip npm: `audit:verify`, `audit:local`, `audit:exceptions`.

### Changed

- UI smoke CI ditukar daripada Puppeteer kepada `@playwright/test` + Chromium. `tools/ui-smoke.ci.js` dibuang; `tools/ui-smoke.spec.js`, `playwright.config.js`, dan `tools/serve.js` ditambah. Tiada perubahan pada deliverable. Butiran: `docs/PLAYWRIGHT-MIGRATION.md`.

## [1.0.1] - 2026-11-28

### Fixed

- Mod latihan tidak lagi memfokuskan kotak jawapan secara automatik pada peranti sentuh, supaya papan kekunci asli tidak menutup papan kekunci Jawi.
- Jawapan salah kini memaparkan sebab ringkas daripada nota enjin.
- 46 kekunci Jawi kini berada dalam bekas 150px boleh skrol, bukan satu `flex-wrap` panjang.
- Songsang Jawi→Rumi membuang tanda baca daripada hujung frasa sebelum padanan: `بسم الله،` → `bismillah,`.
- Harness ujian Node dan semakan ID guna laluan relatif `__dirname`, supaya CI boleh dijalankan di Linux.

### Added

- Ujian regresi UI dalam CI melalui Puppeteer (`tools/ui-smoke.ci.js`).
- Ujian songsang ke atas kesemua 691 pasangan `TESTS` dalam harness Node.
- Laporan Lighthouse dan screenshot pengesahan rupa dalam `tools/visual/`.

## [1.0.0] - 2026-11-28

### Added

- Penukar Rumi→Jawi satu fail, luar talian, untuk fail WhatsApp/telefon.
- Kad kata: Rumi, Jawi, suku kata, cara ejaan, butiran teknikal.
- Isyarat "perlu semak" dengan lencana dan senarai tertapis.
- Had 200 kata dengan nota teks panjang.
- Audio Rumi melalui Web Speech API: auto-suara `ms-*`, pemilih suara, slider laju.
- Chip contoh dan panel ujian di footer.
- Mod latihan 10 kata dengan skor terbaik.
- Papan kekunci Jawi 46 kekunci untuk telefon.
- Panel Jawi→Rumi dengan padanan frasa dan label anggaran.
- Repo GitHub, README, dan GitHub Actions.

### Tests

- Node: 720/720 (then 1411/1411 dengan ujian songsang).
- Halaman: 709/709.
- UI smoke: 36/36.
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100.

[1.0.5]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.5
[1.0.4]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.4
[1.0.3]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.3
[1.0.2]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.2
[1.0.1]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.1
[1.0.0]: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.0.0
