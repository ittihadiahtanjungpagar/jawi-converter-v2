# Laporan ujian Chrome — DEVICE-CHECKLIST

Tarikh: 28 November 2026  
Pelayar: Chrome/152.0.7977.167 (Electron 44.9.1), Windows 10  
Versi fail: `v1.0.1`  
Sumber: `http://127.0.0.1:8765/jawi-converter.html`

Ini ialah sebahagian senarai semak yang boleh dijalankan dalam Chrome desktop. Item telefon/WhatsApp sebenar kekal untuk ujian manusia.

## A. WhatsApp / telefon

| Item | Status | Nota |
|---|---|---|
| Terima `.html` dari WhatsApp | N/A | Perlu telefon sebenar |
| Open with Chrome | N/A | Perlu telefon sebenar |
| Open with Safari (iOS) | N/A | Perlu iPhone |
| Tajuk halaman betul | PASS | `Penukar Jawi: Rumi kepada Jawi (PEJYD)` |
| Tiada jadual ujian besar | PASS | `#testOut` tersembunyi semasa muat |

## B. Penukaran

| Item | Status | Hasil |
|---|---|---|
| `Selamat pagi.` | PASS | `سلامت ڤاݢي.` |
| `Kanak-kanak bermain di halaman.` | PASS | `کانق٢ برماءين د هالمن.` |
| Suis `optAffix` dimatikan | PASS | `کانق٢ برماءين د هالامن.` |
| Suis `optAffix` dihidupkan semula | PASS | `کانق٢ برماءين د هالمن.` |
| Teks 250 kata | PASS | 200 span, nota panjang muncul, output 999 aksara |
| Tiada skrol mendatar | PASS | 1056px dan 360px |

## C. Kad kata dan semakan

| Item | Status | Hasil |
|---|---|---|
| `Zebra dan pensel.` | PASS | Lencana `1 perlu semak`, 1 perkataan bertanda |
| Kad kata `Zebra` | PASS | Tajuk `Zebra`, Jawi `زبرا`, suku kata `ز`, `برا` |
| Senarai kata | PASS | 3 item; klik item membuka kad `Zebra` |
| Salin | PASS | Toast `Jawi disalin ke papan klip`; fallback dialog diuji oleh UI smoke (`38/38`) |
| Muat turun | PASS | `jawi.txt`, 20 bait, kandungan `سلامت ڤاݢي.` |
| Esc / fokus | PASS | Diuji oleh UI smoke (`36/36`) |

## D. Audio

| Item | Status | Hasil |
|---|---|---|
| Butang Dengar wujud | PASS | Ya |
| Pemilih suara wujud | PASS | 3 suara `en-US` pada mesin ini |
| Auto suara `ms-*` | N/A | Tiada suara Melayu dipasang; fallback `en-US` seperti direka |
| Slider laju | PASS | `1.15` dipaparkan dan disimpan; kekal selepas reload |
| Klik Dengar 3x | PASS | `cancel=3`, `speak=3` — tiada pertindihan |
| Kualiti sebutan didengar | N/A | Chrome headless tiada output audio fizikal |

## E. Latihan dan papan kekunci

| Item | Status | Hasil |
|---|---|---|
| Mula latihan | PASS | `Soalan 1 / 10 · bapa` |
| Sisip aksara pada kursor | PASS | `ab` + `ک` pada indeks 1 → `aکb` |
| Backspace | PASS | `aکb` → `ab` |
| Bilangan kekunci | PASS | 46 |
| Kekunci 360px | PASS | 150px tinggi, boleh skrol |
| Semak jawapan betul | PASS | `Betul!`, skor `1 / 10` |
| Maklum balas salah + sebab | PASS | `Salah. Jawi betul: ... Sebab: ...` (UI smoke) |
| Skor terbaik disimpan | PASS | UI smoke: `4` tersimpan |

## F. Jawi → Rumi

| Item | Status | Hasil |
|---|---|---|
| `سلامت` | PASS | `selamat` |
| `بسم الله` | PASS | `bismillah` |
| `بسم الله،` | PASS | `bismillah,` |
| `سنة` | PASS | `sunnah`, label `anggaran`, alternatif `sunat` |
| Semua 691 pasangan | PASS | `Songsang: 691/691` dalam Node |

## G. Persistensi, tema, luar talian

| Item | Status | Hasil |
|---|---|---|
| Tema gelap/terang | PASS | `dark` → `light` |
| Suis kekal selepas reload | PASS | `affix:true, hamzah:true, qaf:true, digits:false` |
| Laju audio kekal | PASS | `1.15` |
| Ujian halaman | PASS | `709 / 709 lulus · 100%` |
| Ralat konsol | PASS | 0 |
| Permintaan luar | PASS | 0 — hanya dokumen localhost + fon `data:` |
| Airplane mode sebenar | N/A | Perlu telefon; tiada permintaan luar mengesahkan secara logik |

## Kesimpulan

Semua item yang boleh dijalankan dalam Chrome desktop **PASS**. Tiada FAIL.

Masih perlukan telefon sebenar:

1. WhatsApp → Chrome/Safari open flow.
2. Sebutan audio didengar pada peranti dengan suara Melayu.
3. Clipboard dan muat turun pada Android/iOS.
4. Airplane mode fizikal.
