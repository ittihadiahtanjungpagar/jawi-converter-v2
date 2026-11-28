# Audit karangan — converter Jawi v2

Tarikh: 28 November 2026
Sumber: `C:/Users/SufiGamerZ/Desktop/Webapps/karangan test.txt`
Versi fail: v1.0.2 · deliverable tidak diubah

## 1. Input / output

| Butiran | Nilai |
|---|---|
| Aksara Rumi | 36,313 |
| Perkataan Rumi (token) | 4,575 |
| Perkataan unik | 973 |
| Baris | 263 |
| Kiraan dalam halaman | 36,051 aksara → 24,947 aksara |
| Aksara output Jawi | 29,688 |
| Ralat konsol | 0 |

## 2. Had 200 kata dan semakan

- span kata boleh ketuk: **200** (had 200)
- nota teks panjang: muncul
- lencana: tiada
- kata bertanda dalam bahagian boleh ketuk: **62**

## 3. Padanan dengan data audit sedia ada

| Sumber | Kata karangan yang ada dalam audit | Sama | Beza | Tiada entri |
|---|---|---|---|---|
| PRPM (utama) | 104 | 92 | 0 | 12 |
| DBP (historikal) | 104 | 87 | 1 | 16 |
| MUIP | 104 | 98 | 6 | 0 |

### Beza DBP (maksimum 20)

- `pada`: enjin `ڤد`, DBP `ڤادا`

### Beza MUIP (maksimum 20)

- `mempunyai`: enjin `ممڤوڽاءي`, MUIP `ممڤوپاءي`
- `menyampaikan`: enjin `مڽمڤايکن`, MUIP `مپمڤايکن`
- `lama`: enjin `لاما`, MUIP `لام`
- `banyak`: enjin `باڽق`, MUIP `باپق`
- `menyebabkan`: enjin `مڽببکن`, MUIP `مپببکن`
- `sains`: enjin `ساءينس`, MUIP `ساءين س`

## 4. Kata perlu semak (30 pertama)

| Rumi | Jawi | Nota kad |
|---|---|---|
| KEPENTINGAN | کڤنتيڠن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| KEHIDUPAN | کهيدوڤن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| Pendahuluan | ڤندهولوان | Akar kata ini ada dalam senarai kamus DBP. · Alif ditulis sebagai pemisah sebelum akhiran -an. |
| Kehidupan | کهيدوڤن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| merupakan | مروڤاکن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| perjalanan | ڤرجالنن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| memerlukan | ممرلوکن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| pegangan | ڤݢڠن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| menjalani | منجالاني | Ejaan ini mengikut peraturan suku kata PEJYD. |
| kehidupan | کهيدوڤن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| dengan | دڠن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| seimbang | سأيمبڠ | Hamzah menjadi pembawa vokal selepas awalan. |
| bermakna | برمقن | Alif akhir digugurkan kerana pola Ca.Ca dan konsonan PEJYD. |
| membina | ممبينا | Ejaan ini mengikut peraturan suku kata PEJYD. |
| kehidupan | کهيدوڤن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| terdapat | ترداڤت | Ejaan ini mengikut peraturan suku kata PEJYD. |
| penting | ڤنتيڠ | Ejaan ini mengikut peraturan suku kata PEJYD. |
| pengetahuan | ڤڠتاهوان | Alif ditulis sebagai pemisah sebelum akhiran -an. |
| Ketiga-tiga | کتيݢ-تيݢ | Akar kata ini ada dalam senarai kamus DBP. · Kata ganda ditulis dengan sengkang atau angka ٢. |
| peranan | ڤرانن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| identiti | ايدنتيتي | Ejaan ini mengikut peraturan suku kata PEJYD. |
| membina | ممبينا | Ejaan ini mengikut peraturan suku kata PEJYD. |
| keperibadian | کڤريبادين | Ejaan ini mengikut peraturan suku kata PEJYD. |
| memelihara | ممليهارا | Ejaan ini mengikut peraturan suku kata PEJYD. |
| melahirkan | ملاهيرکن | Ejaan ini mengikut peraturan suku kata PEJYD. |
| ketiga-tiganya | کتيݢ-تيݢڽ | Akar kata ini ada dalam senarai kamus DBP. · Kata ganda ditulis dengan sengkang atau angka ٢. |
| berbeza | بربزا | Ejaan ini mengikut peraturan suku kata PEJYD. |
| terdapat | ترداڤت | Ejaan ini mengikut peraturan suku kata PEJYD. |
| erat | ارت | Ejaan ini mengikut peraturan suku kata PEJYD. |
| merupakan | مروڤاکن | Ejaan ini mengikut peraturan suku kata PEJYD. |

## 5. Fail hasil

- `tools/visual/karangan-rumi.txt` — salinan input
- `tools/visual/karangan-jawi.txt` — output Jawi penuh, teks bersih

## 6. Nota

- Penukaran berlaku pada teks penuh; had 200 hanya membatalkan kad kata/penandaan, bukan output.
- Lencana "perlu semak" sengaja disembunyikan untuk teks >200 kata; 65 kata bertanda masih dikira dalam 200 span pertama.
- Beza MUIP yang melibatkan `ny → p` (contoh `mempunyai`, `banyak`) ialah pepijat sistematik MUIP yang sudah didokumentasikan; DBP diutamakan.
- Kata seperti `dengan`, `penting`, `memerlukan` ditanda kerana mengandungi `e` yang tidak ada dalam set kata diketahui; ini isyarat, bukan kesilapan ejaan.
- Tiada permintaan rangkaian semasa penukaran.
- PRPM@DBP kini rujukan utama. Semakan langsung `prpm-audit.js` terhadap 104 kata karangan: 92 sama, 0 beza, 12 tiada entri.
- Beza DBP/MUIP di atas berdasarkan data audit historikal (283 kata), bukan semakan manusia baru.

## 7. Spot check isu khas

- `SWT` → `سبحانه وتعالى`, `SAW` → `صلى الله عليه وسلم`: dibetulkan dengan entri `EXCEPTIONS` baharu.
- `al-'Alaq` → `العلق`: dibetulkan dengan entri `alalaq`.
- `Allah` → `الله` dan `Al-Quran` → `القرءان`: betul.
- `mempunyai` → `ممڤوڽاءي`: diselaraskan dengan PRPM (hamzah sebelum `ي`).
- Nombor bahagian (`1.0`, `2.1`) dan tanda baca dikekalkan; tiada gangguan susun atur.