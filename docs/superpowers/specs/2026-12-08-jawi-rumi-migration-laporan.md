# Laporan migrasi Jawi → Rumi — 8 Disember 2026

## Hasil

Migrasi siap. Enjin Jawi → Rumi dalam `jawi-converter.html` kini guna kamus hibrid luar talian, bukan `REVERSE` kecil. Rumi → Jawi, UI, ID, papan kekunci, tema dan navigasi tidak berubah.

## Fail diubah / ditambah

| Fail | Perubahan |
|---|---|
| `jawi-converter.html` | `JRMAP_GZIP` (gzip-base64), `JRMAP`, `initJrmap()`, `jrmapFallback()`, `normalizeJawiRumi()`, `jrMap()`, `jrGabung()`, `jrUnik()`, `jrCariAffix()`, `jrTeka()`, `jawiRumiCari()`, `tukarJawiRumi()`, `paparJawiRumi()`; had saiz CI `1500000` |
| `rumijawi.tsv` | 66,667 pasangan Rumi→Jawi (sumber kamus) |
| `tools/build-jrmap.js` | Penjana `jrmap` build-time |
| `tools/jrmap-node.json` | Fixture ujian Node, 64,505 pasangan |
| `tools/test-jawi-rumi.js` | 11 ujian penerimaan Jawi → Rumi |
| `tools/test-jawi.js` | Harness Jawi → Rumi guna enjin baharu + fixture |
| `tools/snapshot-rj.js` | Snapshot guna `tukarJawiRumi` |
| `tools/snapshots/rj-before.json`, `rj-after.json` | Re-baseline selepas tukar enjin |
| `tools/ui-smoke.html` | Tunggu `JRMAP_READY`; jangkaan calon `سنة` ikut DBP |
| `tools/ui-smoke.spec.js` | Ujian kamus penuh dimuat + kes penerimaan |
| `tools/audit/rumijawi-audit.js`, `rumijawi-cache.json`, `rumijawi-report.json` | Data audit sumber |
| `tools/audit/regresi-rj.js` | Alias laluan verification |
| `.github/workflows/test.yml` | Had saiz `1500000` |
| `jawiconverter.md`, `DESIGN.md`, `CHANGELOG.md` | Dokumentasi sumber, priority, batasan |
| `docs/superpowers/specs/2026-12-08-jawi-rumi-migration-design.md` | Design diluluskan |
| `docs/superpowers/plans/2026-12-08-jawi-rumi-migration.md` | Pelan pelaksanaan |

## Bilangan entri jrmap dimuat

- Sumber: 66,667 pasangan TSV; 65,953 kata Rumi unik; 66,015 entri cache DBP/MUIP.
- Selepas normalisasi: **64,505 kunci Jawi unik**.
- Compact: 1,543,990 bait. Gzip: 451,443 bait. Base64: 601,924 aksara.
- HTML akhir: **1,064,915 bait** (had CI 1,500,000). Rujukan rangkaian: **0**.
- Priority calon: DBP (`r=0`) → MUIP (`r=1`) → pasangan asal TSV (`r=2`). Semua varian Jawi DBP/MUIP/TSV jadi kunci carian.
- Contoh: `سمبيلن` → `sembilan | sambilan`; `عابد` dan `عبيد` → `abid`.

## Keputusan paparan alternatif

Kekalkan `<details class="jawi-rumi-alt"><summary>Alternatif</summary>...` dengan **semua** calon. Mekanisme token boleh klik milik Rumi → Jawi (`data-d`/`LAST_DEBUG`); guna semula akan mengganggu reka bentuk itu. Kos: calon alternatif tidak boleh diklik untuk menggantikan jawapan.

Label: `anggaran` bila >1 calon atau calon rule-only; `perlu semak` dipaparkan berasingan; `[tekaan]` hanya untuk transkripsi OOV. Tiada `[gold]` kerana `gold.csv` tidak wujud.

## Hasil ujian

| Arahan | Hasil |
|---|---|
| `node tools/test-jawi.js` | EXIT 0. Node 1416/1442 (jumlah WW+teks+digit); Semak 8/8; PUEJBM 13/13; STEM 13/13; JawiRumi 665/691 |
| `node tools/test-jawi-rumi.js` | EXIT 0. **13/13** — 8 kes penerimaan + `JRMAP_GZIP` sepadan fixture (2) + normalisasi + ZWNJ/punca + OOV |
| `node tools/audit/test-alat.js` | EXIT 0. Alat audit luar talian **18/18** |
| `node tools/audit/regresi-rj.js` | EXIT 0. **keys=0 review=0 tukar=0 beza luar skop=0** |
| `node tools/check-ids.js` | EXIT 0. ids 79, refs 60 |
| `npx.cmd playwright test` | EXIT 0. **13 passed** |

Nota `JawiRumi 665/691` dalam `tools/test-jawi.js`: 26 entri `TESTS` (nama khas dan kata agama seperti `muhammad`, `jibril`, `subhanallah`, `مڠعمل`) tiada kunci Jawi dalam `jrmap`, jadi jatuh ke transkripsi `[tekaan]`. Harness itu bersifat maklumat dan tidak menetapkan `exitCode`; kes penerimaan rasmi ada dalam `tools/test-jawi-rumi.js` (13/13).

Snapshot REGRESI dibekukan semula (`tools/snapshot-rj.js before` then `after`) kerana pertukaran enjin Jawi → Rumi disengajakan. `keys` (JAWI_KEYS) dan `review` (needsReview) kekal sama — enjin Rumi → Jawi tidak berubah.

## Pembetulan reviewer

Reviewer bebas: **tiada Critical**. Important dibaiki: aliran `DecompressionStream` guna `Blob.stream().pipeThrough()` supaya tiada `writer.write()`/`writer.close()` rejection tak terurus; placeholder `Memuat kamus…` dipaparkan semasa decode; ujian menghantar peta secara eksplisit dan menyemak `JRMAP_GZIP` terhadap fixture. Minor dibaiki: had 12 gabungan `jrGabung()` dibuang, spec Playwright bercabang ikut ketersediaan API, `ui-smoke.html` gagal eksplisit selepas 5 saat, dan docs diselaraskan dengan skop sebenar `jrTeka()`.

## Batasan

1. `DecompressionStream` diperlukan untuk liputan penuh. Pelayar tanpa API itu mendapat fallback `TESTS`/`EXCEPTIONS` (~1,100 entri) dan `JRMAP_READY` ditetapkan dengan data terhad.
2. Transkripsi `[tekaan]` ialah pemetaan huruf tetap + dftong `ai/au/oi` + pilihan `w/y` lawan `u/i` mengikut jiran vokal. Ia bukan analisis suku kata penuh (hamzah, qaf/kaf, ta marbutah tidak diterapkan sebagai aturan berasingan) dan bukan ejaan rasmi; kata luar kamus, nama khas dan pinjaman perlu semakan manusia.
3. Pemisahan imbuhan hanya jika **setiap** serpihan ada entri `jrmap`. `د` + `ابادي` → `di abadi` berfungsi; `مڠ` tiada entri berdiri sendiri jadi awalan itu tidak dipisahkan automatik.
4. `سمبيلن` mengekalkan dua calon dengan turutan DBP (`sembilan`) then MUIP (`sambilan`), seperti keputusan pengguna.
5. `سنة` calon pertama ialah `sanat` (DBP), bukan `sunnah` (MUIP); jangkaan `tools/ui-smoke.html` dikemas kini.
6. Paparan alternatif tidak boleh diklik; tiada mekanisme ganti jawapan seperti token Rumi → Jawi.
7. Tiada `gold.csv`; label `[gold]` tidak didakwa.
8. `normalizeJawi()` sengaja tidak disentuh kerana dikongsi oleh latihan dan semakan ejaan. `normalizeJawiRumi()` digunakan untuk arah Jawi → Rumi sahaja.

## Commit

- `06bb69b` — test: Jawi→Rumi acceptance RED
- `56a0035` — build: jrmap Jawi→Rumi dari rumijawi.tsv + cache
- `d88ce8e` — feat: enjin hibrid Jawi→Rumi
- `318ead0` — ui: integrasi jrmap async
- (commit ini) — docs: laporan migrasi Jawi→Rumi

Release `v1.6.0`: https://github.com/ittihadiahtanjungpagar/jawi-converter-v2/releases/tag/v1.6.0
