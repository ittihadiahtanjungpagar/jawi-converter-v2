# Audit ketepatan Rumi → Jawi

Folder ini menyimpan alat dan data audit yang sebelum ini berada di folder sementara OpenCode. Semua laluan telah ditukar kepada laluan relatif repo, jadi skrip boleh dijalankan dari mana-mana direktori.

## 1. Sumber rujukan

### Kamus DBP — rujukan utama (main)

- `GET https://kamus.dbp.gov.my/` — ambil token CSRF `_token` dan cookie sesi.
- `POST https://kamus.dbp.gov.my/carian`
  - Content-Type: `application/x-www-form-urlencoded`
  - Body: `_token=<token>&query=<rumi>`
  - Header: cookie daripada `GET /`
- Jawi dibaca daripada kad hasil carian (`<h3>` untuk Rumi, `<p>` untuk Jawi).
- Satu carian boleh memberi beberapa variasi; semua variasi diterima sebagai padanan sah.
- Digunakan untuk data audit 283 kata (`dbp-results.json`) dan semakan langsung `audit-dbp.js`.
- `npm run audit:dbp` menjalankan semakan utama ini.

### PRPM — rujukan silang

- `GET https://prpm.dbp.gov.my/cari1?keyword=<rumi-url-encoded>`
- Balasan HTML ASP.NET. Jawi diekstrak daripada `<font class="cadr">…</font>` dalam panel **Kamus Bahasa Melayu**.
- Berguna untuk variasi Kamus Dewan Edisi Keempat, Kampus Pelajar dan Kamus Dewan Perdana, tetapi **bukan sumber utama**.

### MUIP — rujukan kedua

- `GET https://ebayt.muip.gov.my/jawi/libjawi.php?rumi=<rumi-url-encoded>`
- Balasan JSON: `{ "jawi": "..." }`
- Variasi ejaan dipisahkan dengan `/`.
- Pepijat sistematiknya (`ny → p`, jarak `sains`) sudah didokumentasikan.

Apabila sumber berbeza, **Kamus DBP diutamakan**. PRPM digunakan sebagai semakan silang dan MUIP sebagai rujukan kedua.

## 2. Kategori skrip

### Audit luar talian (disyorkan)

| Skrip | Tujuan |
|---|---|
| `verify-dbp.js` | Semak 283 kata DBP daripada `dbp-results.json`. |
| `audit1-local.js` | Banding semula audit #1 (620 kata asas). |
| `audit2-local.js` | Audit #2 (402 bentuk berimbuhan). |
| `audit3-local.js` | Audit #3 (210 kata baharu). |
| `audit4-local.js` | Audit #4 (132 kata harian). |
| `check-exceptions.js` | Kebersihan `EXCEPTIONS`: U+0643, U+06AC, ZWNJ/ZWJ, kunci berganda. |
| `check-words.js <kata...>` | Cetak Jawi bagi kata yang diberikan. |
| `check-text.js <ayat>` | Cetak Jawi bagi ayat. |
| `dump-dbg.js <kata>` | Tunjuk suku kata dan nota enjin. |
| `load-engine.js` | Pemuat enjin dikongsi; ganti salinan `JADUAL HURUF` + `Module._compile`. |
| `test-alat.js` | Ujian kesihatan 18 alat luar talian yang tidak menulis fail (`npm run audit:alat`). |

### Audit langsung (perlu internet)

| Skrip | Tujuan | Env |
|---|---|---|
| `audit-dbp.js` | **Utama.** Semakan langsung ke Kamus DBP, tulis `audit-dbp-*.json`. | `AUDIT_FILE`, `AUDIT_TAG`, `AUDIT_START`, `AUDIT_END` |
| `prpm-audit.js` | Semakan silang PRPM@DBP; `npm run audit:prpm`. | `AUDIT_FILE` atau senarai kata sebagai argumen |
| `audit-muip.js` | Pertanyaan langsung ke MUIP. | `AUDIT_FILE`, `AUDIT_TAG` |
| `dbp-lookup.js <kata...>` | Carian DBP satu atau beberapa kata. | — |
| `muip-lookup.js <kata...>` | Carian MUIP satu atau beberapa kata. | — |
| `dbp-compare.js`, `muip-compare.js` | Banding dan tulis `*-results.json`. | — |
| `audit-merge.js`, `audit2-merge.js` | Gabungkan JSON audit menjadi CSV. | — |
| `audit3-filter.js`, `audit4-filter.js` | Tapiskan kata baharu daripada pusingan sebelum. | — |

Endpoint boleh berubah; jika skrip gagal, semak HTML/JSON balasan sebelum menyimpulkan enjin salah.

## 3. Cara jalankan

Dari root repo:

```powershell
node tools/audit/verify-dbp.js
node tools/audit/audit1-local.js
node tools/audit/audit2-local.js
node tools/audit/audit3-local.js
node tools/audit/audit4-local.js
node tools/audit/check-exceptions.js
node tools/audit/check-words.js selamat rumah
```

Atau guna skrip npm:

```powershell
npm run audit:local
npm run audit:verify
npm run audit:exceptions
npm run audit:dbp
npm run audit:prpm
```

Audit langsung lain:

```powershell
$env:AUDIT_FILE="tools/audit/audit4-words.txt"
$env:AUDIT_TAG="audit4-muip"
node tools/audit/audit-muip.js
```

## 4. Data sejarah

| Fail | Kandungan |
|---|---|
| `audit-words.txt`, `audit2-words.txt`, `audit3-words.txt`, `audit4-words.txt` | Senarai kata setiap pusingan. |
| `audit-muip.json`, `audit2-muip.json`, `audit3-muip.json`, `audit4-muip.json` | Balasan MUIP. |
| `audit-dbp-*.json`, `audit2-dbp-*.json`, `audit3-dbp-*.json`, `audit4-dbp-*.json` | Balasan DBP (separuh kerana had carian). |
| `audit-gabung.csv`, `audit2-gabung.csv` | Gabungan DBP + MUIP. |
| `dbp-results.json`, `muip-results.json` | Hasil perbandingan 283/282 kata (historikal). |
| `prpm-results.json` | Hasil semakan PRPM terhadap 104 kata daripada karangan pengguna. |
| `dbp-bug-words.txt`, `bugcheck-0-30.json` | 30 kata bug dan hasil semakan DBP selepas pembetulan: 0 beza. |
| `prpm-words.txt` | 104 kata daripada karangan yang ada dalam data audit 283 kata. |
| `muip-special.json`, `muip-batch2.json`, `batch2.json` | Kes khas dan batch tambahan. |
| `verify.json`, `retest.json`, `mismatch.txt` | Hasil pengesahan dan senarai beza. |

## 5. Ringkasan hasil

| Pusingan | Kata | MUIP sama / beza | DBP sama / beza |
|---|---|---|---|
| #1 | 620 | 609 / 5 | 517 / 1 artifak |
| #2 | 402 | 386 / 12 | 164 / 0 |
| #3 | 210 | 204 / 1 | 82 / 0 |
| #4 | 132 | 129 / 3 | 111 / 0 |

`verify-dbp.js`: **237 sama · 0 beza · 46 diabaikan**.

## 6. Amaran

- Skrip audit langsung membuat permintaan rangkaian. Deliverable `jawi-converter.html` **tidak** membuat permintaan rangkaian.
- `build.js` sengaja tidak disalin ke repo ini. Ia menulis semula UI daripada `shell.html` lama dan akan memadam reka bentuk pelajar.
- Enjin v2 mengekalkan tingkah laku ejaan yang diaudit; keputusan lokal di atas masih sepadan dengan dokumentasi.

## 7. Pemindahan

Skrip asal ada di `C:/Users/SufiGamerZ/AppData/Local/Temp/opencode`. Salinan di sini telah ditukarkan:

- `DIR` → `__dirname`
- laluan fail enjin → `path.join(__dirname, '..', '..', 'jawi-converter.html')`
- laluan data relatif → `path.join(__dirname, '<fail>')`

Tiada lagi path tetap `C:/Users/...` dalam skrip.
