# Round-trip test Rumi → Jawi → Rumi — reka bentuk ringkas

## Intent
Guna enjin Rumi → Jawi sedia ada sebagai oracle untuk menguji enjin Jawi → Rumi. Ini test sahaja; tiada perubahan produksi.

## Goals
- Bagi setiap pasangan `TESTS` (691), jana Jawi dengan `convertWord(rumi, OPTIONS).text`, then tukar balik dengan `tukarJawiRumi(jawi, jrFixture)`.
- Lulus jika Rumi asal muncul sebagai `teks` pertama ATAU dalam `alternatif`.
- Lapor bilangan lulus/gagal dan contoh gagal; **diagnostik sahaja, `exitCode` tidak diubah**. CI kekal hijau kerana 33 kegagalan dijangka daripada batasan kamus.

## Non-goals / anti-goals
- Jangan ubah `jawi-converter.html`, enjin, UI, fixture atau docs produksi.
- Jangan ubah kriteria sedia ada dalam `tools/test-jawi.js`.
- Jangan tambah fail baharu atau script npm; verification guna `node` terus.

## Approaches
1. **Seksyen baharu dalam `tools/test-jawi.js` (pilih).** `convertWord` dan `reverseMod` sudah dimuat; tiada ekstrak enjin duplikat. Kos: satu gelung ≈15 baris.
2. Fail baharu `tools/test-bulatan.js`. Perlu ekstrak dua enjin semula; duplikat kod. Ditolak.
3. Tambah dalam `tools/test-jawi-rumi.js`. Perlu muat enjin Rumi→Jawi pula; lebih perubahan dari perlu. Ditolak.

## How
- Letak selepas blok JawiRumi sedia ada (selepas `revFail` dicetak).
- Guna `OPTIONS` setempat dalam harness (sudah ada di baris 27) untuk `convertWord`.
- Hasil Jawi mungkin mengandungi tanda petik/bahagian khas; feed terus ke `tukarJawiRumi` tanpa normalisasi tambahan — itu yang diuji.
- `all = [r.teks].concat(r.alternatif || [])`; `ok = all.indexOf(rumi) >= 0`.
- Cetak `Bulatan: N/691`, then `revFail`-style senarai maks 8.
- Jangan set `process.exitCode`. Ini diagnostik; kegagalan dilaporkan tetapi tidak menggagalkan `node tools/test-jawi.js`.

## Risks
- Enjin Rumi→Jawi menghasilkan Jawi dengan petik/apostrof atau ruang khas yang tiada dalam `jrmap`; enjin Jawi→Rumi jatuh ke `[tekaan]`. Ini memang yang mahu dikesan.
- Turutan priority DBP > MUIP bermakna Rumi asal sering jadi calon kedua; kriteria "dalam calon" mengelak false fail.
