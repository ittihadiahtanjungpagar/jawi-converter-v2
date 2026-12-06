# Rumi → Jawi: pembetulan PUEJBM 2005/2020 — reka bentuk ringkas

## Intent
Baiki hanya penukaran Rumi → Jawi dalam `jawi-converter.html`. Punca yang dibaiki: petikan tunggal, susunan copot akhiran/awalan, qaf akar sebelum `-an`, nama khas, `w` dalam `warganegara`, e-mel/`ke-3`, nama Arab, dan kata ganda berimbuhan. Output mesti kekal satu fail luar talian.

## Goals
- Piawaian tunggal: **PUEJBM 2005/2020**. Jangan campur PEJYD.
- Elak perubahan senyap di luar Rumi → Jawi.
- Setiap ejaan baharu ada label: `[gold]` (jika `gold.csv` dibekalkan), `[peraturan]` (nama pedoman + bahagian), atau `[tekaan]`.
- `[tekaan]` tidak masuk kamus; ditanda `perlu semak`.
- Ujian dibahagikan: REGRESI (snapshot dibekukan) dan EMAS (ditangguh kerana `gold.csv` tiada).

## Non-goals
- Jawi → Rumi: `REVERSE`, `AJ_*`, `cariTerbalik`, `tukarJawiKeRumi`, `paparJawiRumi`.
- HTML/CSS/UI, tab, tema, papan kekunci (`JAWI_KEYS`, `JAWI_CUE`, `papanKey`, `isiPapan`), latihan, audio, `KNOWN`, `needsReview`, `runTests` paparan.
- `OPTIONS`: angka kekal `1,2,3`.
- Nama fungsi awam, ID elemen, gaya kod.

## Constraints
- Ubah hanya seksyen `1. JADUAL HURUF` hingga `5. PEMPROSESAN TEKS`: `toUnits`, `mergeDiphthong`, `syllabify`, `isLoanWord`, `consOut`, `isTaling`, `renderRoot`, `baseOf`, `rootOf`, `kTail`, `convertWord`, `convert`, dan jadual `EXCEPTIONS`, `E_TALING`, `E_PEPET`, `LOAN`, `NO_SUFFIX`, `NO_PREFIX`, `K_ROOT`, `ROOT_I`, `STEM_I`, `REDUP_EXCEPTIONS`.
- `KNOWN` (2368-2371), `JAWI_KEYS` (3882), `REVERSE` (4096) berada di luar seksyen. Jangan suap jadual baharu ke sana.
- Jadual baharu `EXC_RJ` diletak dalam seksyen yang dibenarkan dan **tidak** dibaca oleh `KNOWN`/`JAWI_KEYS`/`REVERSE`/`TESTS`.
- Pembantu baharu hanya dalam seksyen yang sama, tidak di luar.

## Approaches
1. **Punca + jadual terasing (pilih).** Baiki `renderRoot`/`baseOf`/`rootOf`/`kTail`, tambah leksikon akar dan kawalan nama khas; letak kes tidak pasti dalam `EXC_RJ`. Risiko terkawal oleh snapshot gate.
2. Pengecualian satu per satu. Cepat, tetapi bukan punca dan mudah terlepas kes seangkatan. Ditolak.
3. Tulis semula enjin. Risiko besar kepada snapshot Jawi→Rumi/KNOWN/papan kekunci. Ditolak.

## How (decided)
- Snapshot sebelum: output `tukarJawiKeRumi` untuk 300 input, `JAWI_KEYS`, `needsReview` untuk 300 kata. Simpan dalam `tools/...` semasa ujian.
- Stemmer dipandu leksikon akar: akhiran dicopot dulu, then awalan; semak semula dengan `convertWord(akal+akhiran+awalan)`.
- `k` akar sebelum `-an` → `ق` apabila akar dalam leksikon.
- Nama khas dengan huruf besar dalam ayat dikecualikan daripada pemecahan.
- Petikan tunggal `'`/`‘`/`’` kekal; apostrof hanya dalam perkataan seperti `Qur'an`.
- `bersuka-suka` berubah daripada `برسوک-سوک` kepada bentuk dengan alif pada unsur pertama; kebenaran sudah diberi.
- Selepas ubah, banding snapshot. Sebarang beza di luar Rumi → Jawi = gagal, revert.

## Left to builder
- Lokasi tetap `EXC_RJ`, senarai akar, dan ujian REGRESI/EMAS ditentukan dalam pelan selepas dokumen ini diluluskan.
