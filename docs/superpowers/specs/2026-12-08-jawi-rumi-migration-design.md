# Jawi → RumiMigration — reka bentuk

## Intent
Tukar enjin Jawi → Rumi dalam `jawi-converter.html` daripada `REVERSE` kecil (~1,100 entri daripada `TESTS` + `EXCEPTIONS`) kepada kamus hibrid luar talian. Sumber: `rumijawi.tsv` (66,667 pasangan, 65,953 kata Rumi unik, 64,449 Jawi unik) + `tools/audit/rumijawi-cache.json` + `tools/audit/rumijawi-report.json`. Enjin Rumi → Jawi dan UI sedia ada tidak berubah.

## Goals
- Liputan penuh kamus, bukan sekadar `TESTS`.
- Priority ejaan: **DBP > MUIP > pasangan asal**, semua variasi Jawi bagi satu Rumi jadi calon.
- Offline mutlak: tiada `fetch`, tiada API rangkaian, tiada fail luar semasa menaip. `DecompressionStream` API terbina dalam dibenarkan untuk membuka data gzip yang ditanam.
- Kekalkan ID: `jawiRumiMasukan`, `jawiRumiButang`, `jawiRumiKeluaran`, `panel-jawiRumi`, papan kekunci Jawi, tema, navigasi.
- Lulus kes penerimaan: `ڤولاو→pulau`, `تولق→tolak`, `کلينيک→klinik`, `ساودارا→saudara`, `سمبيلن→sambilan|sembilan`, `عابد/عبيد→abid`, `دابادي→di abadi`, ZWNJ + tanda baca tidak ranap.
- `سمبيلن`: dua calon dikekalkan; turutan ditentukan priority DBP > MUIP > asal.

## Non-goals / anti-goals
- Jangan guna `C:\Users\SufiGamerZ\Desktop\Webapps\Sajejer\jawi-converter (5).html`.
- Jangan ubah `convertWord`, `convert`, `EXC_RJ`, `KAEDAH`, jadual Rumi → Jawi, atau `REVERSE` lama sebagai sumber Jawi → Rumi.
- Jangan tambah pautan rangkaian atau fail runtime luar.
- Jangan tukar paparan Rumi → Jawi, latihan, audio, papan kekunci, tema, `OPTIONS`.
- Jangan dakwa ejaan `gold`; tiada `gold.csv`. Label sumber `[peraturan]` atau `[tekaan]` sahaja; `perlu semak` ialah status, bukan label sumber.

## Constraints
- Satu fail HTML. `rumijawi.tsv` = 1,566,277 bait; map padat = 1,542,551 bait; gzip = 450,841 bait; base64 gzip = 601,124 aksara.
- Fail semasa = 457,959 bait. Had CI dinaikkan daripada `524288` kepada `1500000` bait. Anggaran fail akhir ~1.06 MB.
- `rumijawi-cache.json` = 4,958,850 bait; tidak disalin mentah ke HTML. Diguna semasa build sahaja.
- `normalizeJawi()` sedia ada dikongsi oleh latihan dan semakan ejaan; **dibiarkan tidak berubah**. Fungsi baharu `normalizeJawiRumi()` melakukan: `ك→ک`, `گ/ڬ→ݢ`, `ى→ي`, `أإؤئ→ء`, buang ZWNJ/ZWJ.
- Tanda baca `،؛؟` ditangani oleh `AJ_PUNCT` sebelum lookup; tidak dilipat ke kunci kamus.
- Mekanisme token klik Rumi → Jawi terikat pada `data-d`/`LAST_DEBUG`; guna semula akan mengganggu reka bentuk.

## Approaches
1. **JRMAP terindeks termampat + fallback peraturan (pilih).** Jana sekali semasa build: Jawi ternormalisasi → senarai Rumi dengan susunan DBP > MUIP > asal. Kodkan gzip-base64 inline, buka dengan `DecompressionStream` semasa muat. Runtime lookup terus. Fallback peraturan hanya untuk OOV. Kos: ~600 KB base64, CI limit dinaikkan, async init.
2. Map padat tak termampat. Lebih mudah, tetapi fail ~2 MB dan CI pasti gagal. Ditolak.
3. Fail TSV luar dimuat dengan `fetch`. Melanggar offline dan satu-fail. Ditolak.

## How (decided)
- Build-time `tools/build-jrmap.js`:
  - baca `rumijawi.tsv`, `rumijawi-cache.json`, `rumijawi-report.json`;
  - untuk setiap pasangan Rumi → Jawi dalam TSV dan setiap varian `cache[rumi].dbp` / `cache[rumi].muip`, masukkan kunci Jawi ternormalisasi ke `jrmap`;
  - kumpulkan semua calon Rumi per kunci Jawi;
  - susun calon: `cache[rumi].dbp` → `cache[rumi].muip` → pasangan asal TSV;
  - hasilkan string padat `jawi|rumi1,rumi2\n...`, gzip, base64, tulis ke blok dalam HTML.
- Runtime:
  - `normalizeJawiRumi()` — fungsi baharu sahaja;
  - tokenisasi mengekalkan `-` dan tanda baca;
  - lookup tepat `jrmap[key]`;
  - pemisahan imbuhan Jawi: `د`, `مڠ`, `بر`, `ڤڠ`, `ڤم`, `من` + akhiran `له`, `کن`, `ان`, `ڽ`; setiap serpihan mesti ada entri jrmap;
  - fallback rule-based untuk OOV dengan label sumber `[tekaan]` dan status `perlu semak`;
  - paparkan `anggaran` apabila >1 calon atau calon rule-only.
- Paparan alternatif: **kekalkan `<details> "Alternatif"` dengan semua calon**. Sebab: mekanisme token klik milik Rumi → Jawi; mengubahnya menjejaskan reka bentuk. Kos: alternatif tidak boleh diklik terus.
- Async init: jrmap dimuat sebelum input diterima. `paparJawiRumi()` showing placeholder ringkas semasa belum siap, kemudian jalan semula selepas `jrmapReady`. `runTests()` dalam halaman perlu menunggu readiness atau guna jrmap yang sudah dimuat.
- Ujian: `tools/test-jawi-rumi.js` — lookup, imbuhan, normalisasi, ambiguity, OOV, ZWNJ, tanda baca; plus `tools/test-jawi.js`, `tools/audit/test-alat.js`, `tools/audit/regresi-rj.js` guna `node` terus.
- Docs: `jawiconverter.md`, `DESIGN.md`, `CHANGELOG.md` — sumber kamus, priority DBP/MUIP, batasan aturan.

## Builder-check — keputusan
- DecompressionStream dibenarkan pengguna. Map termampat dipilih.
- Turutan calon `سمبيلن`: ikut priority DBP; kedua-dua calon dikekalkan.
- "Semua variasi Jawi" = varian cache DBP/MUIP + pasangan TSV, semuanya jadi kunci Jawi → Rumi.
- `normalizeJawi()` tidak disentuh; `normalizeJawiRumi()` sahaja.
- Set imbuhan Jawi bertukar mengikut permintaan; UI/Rumi→Jawi tidak berubah.
- Label sumber `[tekaan]`, status `perlu semak` dipaparkan berasingan.
- Had CI `1500000` bait.

## Left to builder
- Lokasi blok data, nama fungsi dalaman, saiz akhir `jrmap`, senarai OOV yang gagal, dan formulasi rule fallback ditentukan dalam pelan pelaksanaan.

## Risks
- `DecompressionStream` tidak tersedia pada pelayar lama → fallback ke `TESTS`/`EXCEPTIONS` sahaja; kurang liputan.
- Normilisasi hamzah boleh menggabungkan kata berbeza; perlu ujian `عابد`/`عبيد`.
- Imbuhan Jawi boleh salah belah; setiap serpihan mesti disahkan kamus.
- Had saiz CI perlu dinaikkan; otherwise push gagal.
- Takrif "Rumi → Jawi engine unchanged" tidak termasuk jadual dalaman yang dikongsi; hanya `convertWord`/`convert`/UI yang dikunci.
