# Migrasi UI test: Puppeteer → Playwright

Tarikh: 28 November 2026  
Commit: `0ef5101`  
Tag/release semasa: `v1.0.2` (tidak berubah — deliverable tidak disunting)

## 1. Kenapa ditukar

Runner UI smoke asal guna `puppeteer-core`. Ia berfungsi, tetapi:

- Perlu kesan laluan Chrome secara manual (`/usr/bin/google-chrome`, `C:\Program Files\...`, atau `CHROME_PATH`).
- Tiada test runner, reporter, assertion, atau pengurusan web server yang tersedia secara terbina.
- Konfigurasi dan logik bercampur dalam satu skrip `tools/ui-smoke.ci.js`.

Playwright (`@playwright/test`) memberi test runner, assertion, reporter, konfigurasi web server, dan pengurusan browser yang konsisten antara mesin tempatan dan CI.

## 2. Keadaan sebelum

| Butiran | Sebelum |
|---|---|
| Dependency | `puppeteer-core@24.43.1` |
| Skrip UI | `node tools/ui-smoke.ci.js` |
| Browser | Sistem Chrome tempatan; tiada browser diurus oleh runner |
| Server | Dibina dalam skrip JS yang sama |
| Assert | `if (result !== '36/36') throw` |
| CI | `npm ci` → `node tools/ui-smoke.ci.js` |

## 3. Keadaan selepas

| Butiran | Selepas |
|---|---|
| Dependency | `@playwright/test@1.65.1` (0 vulnerability) |
| Skrip UI | `npm run test:ui` → `playwright test` |
| Browser | Chromium `159.0.8154.6` (Playwright `chromium-1255`), dipasang dengan `npx playwright install chromium` |
| Server | `node tools/serve.js 8765`, diurus oleh `playwright.config.js` (`webServer`) |
| Assert | `expect(result).toBe('38/38')` dan `expect(errors).toEqual([])` |
| CI | `npm ci` → `npx playwright install --with-deps chromium` → `npm run test:ui` |

Puppeteer dibuang sepenuhnya: `npm ls` tidak menunjukkan `puppeteer-core`, dan `package-lock.json` tidak mengandungi rentetan `puppeteer`.

## 4. Fail baharu / diubah

| Fail | Peranan |
|---|---|
| `playwright.config.js` | `testDir: ./tools`, `testMatch: ui-smoke.spec.js`, Chromium headless, `baseURL = http://127.0.0.1:8765`, `webServer` automatik. `reuseExistingServer` hanya apabila bukan CI. |
| `tools/ui-smoke.spec.js` | Satu ujian Playwright: buka `/tools/ui-smoke.html`, tunggu `#results[data-results]` bukan `running`, baca hasil, cetak log, assert `38/38`, assert tiada `pageerror`. |
| `tools/serve.js` | Pelayan statik minimum untuk repo; guna port `8765` secara lalai. Juga tersedia sebagai `npm run serve`. |
| `.github/workflows/test.yml` | Tambah langkah pasang Chromium dan jalankan `npm run test:ui`. |
| `package.json` | `version` → `1.0.2`; `test:ui` → `playwright test`; `serve` ditambah; dependency ditukar. |
| `package-lock.json` | Dijana semula oleh `npm install` / `npm ci`. |
| `.gitignore` | `test-results/` dan `playwright-report/` diabaikan. |
| `tools/ui-smoke.ci.js` | **Dibuang** — digantikan oleh spec Playwright. |

## 5. `tools/ui-smoke.html` tidak berubah

Harness dalam pelayar tetap menjadi sumber kebenaran. Ia menjalankan 38 semakan dan menulis `data-results="38/38"` pada `#results`. Playwright hanya membuka halaman ini dan membaca hasilnya. Endpoint `data-results` menjadikan ujian stabil dan tidak bergantung pada pemasa tetap.

## 6. Cara jalankan

### Tempatan

```powershell
npm ci
npx playwright install chromium
npm test
npm run test:ui
```

Atau jika mahu buka harness secara manual:

```powershell
npm run serve
# http://127.0.0.1:8765/tools/ui-smoke.html
```

### CI

```yaml
- run: npm ci
- run: npx playwright install --with-deps chromium
- run: npm run test:ui
```

`--with-deps` memasang pakej sistem yang diperlukan pada runner Ubuntu.

## 7. Pengesahan selepas migrasi

| Semakan | Hasil |
|---|---|
| `npm ls --depth=0` | `@playwright/test@1.65.1` sahaja |
| `package-lock.json` | 0 kemunculan `puppeteer` |
| `npm test` | `Songsang: 691/691`, `jumlah 1411/1411` |
| `node tools/check-ids.js` | `missing: (none)` |
| `npm run test:ui` | `1 passed`, log `38 / 38 lulus` |
| Halaman | `709 / 709 lulus · 100%`, 0 ralat konsol |
| Rujukan rangkaian | 0 |
| Saiz deliverable | 261,302 bait |
| `npm audit --omit=dev` | 0 vulnerability |
| CI `46140254714` | `success`, commit `0ef5101...` |

## 8. Sesuai ke?

**Ya, sesuai.** Sebab:

- Ujian kini guna test runner rasmi dengan assertion, reporter, dan ralat yang jelas.
- Browser diurus oleh Playwright — tiada lagi cabaran laluan Chrome pada Windows/Linux.
- Konfigurasi web server berada di satu tempat dan boleh diguna semula.
- CI lebih mudah dibaca dan lebih stabilize.
- Boleh ditambah Firefox/WebKit kemudian tanpa ubah harness, kalau perlu.
- Deliverable `jawi-converter.html` tidak berubah langsung — risiko kepada pelajar sifar.

Kosnya:

- Muat turun Chromium sekali (~ratusan MB) pada mesin/CI.
- `node_modules` lebih kecil selepas Puppeteer dibuang (daripada 81 pakej kepada 3).
- Perlu `npx playwright install chromium` selepas `npm ci` pada mesin baharu.

## 9. Rollback (jika perlu)

```powershell
git revert 0ef5101
npm install -D puppeteer-core
npm run test:ui
```

Atau guna commit sebelum ini: `git checkout ab78182 -- package.json package-lock.json .github/workflows/test.yml tools/ui-smoke.ci.js`.

Rollback hanya menjejaskan alatan ujian; fail deliverable kekal sama.

## 10. Kesimpulan

Migrasi lengkap, disahkan secara tempatan dan di CI. Tiada perubahan pada ciri atau ejaan. Tiada sebab teknikal untuk kekalkan Puppeteer.
