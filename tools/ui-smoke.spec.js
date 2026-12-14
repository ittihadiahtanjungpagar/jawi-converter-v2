const { test, expect } = require('@playwright/test');
const KATA_LARANGAN = require('./bahasa-larangan');

const EXPECTED = '46/46';

test('UI smoke melalui Chromium', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));

  await page.goto('/tools/ui-smoke.html');

  await expect.poll(async () => {
    return page.locator('#results').getAttribute('data-results');
  }).not.toBe('running');

  const result = await page.locator('#results').getAttribute('data-results');
  const text = await page.locator('#results').innerText();
  console.log(text);

  expect(result).toBe(EXPECTED);
  expect(errors).toEqual([]);
});

test('kawasan sentuh slider saiz mencukupi', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  const h = await page.locator('#optSize').evaluate(el => el.getBoundingClientRect().height);
  expect(h).toBeGreaterThanOrEqual(20);
});

test('Jawi → Rumi: id #jawiRumi dan keluaran langsung', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="jawiRumi"]').click();
  await expect(page.locator('#jawiRumi')).toBeVisible();
  await expect(page.locator('#songsang')).toHaveCount(0);

  const inp = page.locator('#jawiRumiMasukan');
  await inp.fill('سلامت');
  await expect(page.locator('#jawiRumiKeluaran')).toContainText('selamat');

  await page.locator('#jawiRumiButang').click();
  await expect(page.locator('#jawiRumiKeluaran')).toContainText('selamat');
});

test('Jawi → Rumi: kamus penuh dimuat dan kes penerimaan', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  const fullKamus = await page.evaluate(() =>
    typeof DecompressionStream === 'function' && typeof Blob === 'function');
  await expect.poll(() => page.evaluate((penuh) =>
    window.JRMAP_READY === true && !!window.JRMAP &&
    (!penuh || window.JRMAP.size > 60000), fullKamus
  )).toBe(true);

  await page.locator('#navRail [data-tab="jawiRumi"]').click();
  const inp = page.locator('#jawiRumiMasukan');
  for (const [jawi, rumi] of [
    ['ڤولاو', 'pulau'], ['تولق', 'tolak'], ['كلينيک', 'klinik'], ['دابادي', 'di abadi']
  ]) {
    await inp.fill(jawi);
    await expect(page.locator('#jawiRumiKeluaran')).toContainText(rumi);
  }
});

test('Jawi → Rumi: alternatif kata boleh dipilih pengguna', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="jawiRumi"]').click();
  const inp = page.locator('#jawiRumiMasukan');
  await inp.fill('سنة');
  await expect(page.locator('#jawiRumiKeluaran')).toContainText('sanat');

  // Kata beralternatif jadi butang klik
  const kata = page.locator('#jawiRumiKeluaran .jawi-rumi-teks .kata-alt');
  await expect(kata).toHaveCount(1);
  await kata.first().click();

  // Senarai pilihan muncul
  const pilihan = page.locator('#jawiRumiKeluaran .alt-pilih .btn');
  await expect(pilihan).not.toHaveCount(0);

  // Pilih alternatif: teks utama bertukar
  await pilihan.filter({ hasText: 'sunnah' }).click();
  const teks = page.locator('#jawiRumiKeluaran .jawi-rumi-teks');
  await expect(teks).toContainText('sunnah');
  await expect(teks).not.toContainText('sanat');
});

test('teks antara muka guna istilah Malaysia', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  let text = '';
  for (const tab of ['tukar', 'latih', 'jawiRumi', 'nota']) {
    await page.locator(`#navRail [data-tab="${tab}"]`).click();
    if (tab === 'nota') {
      const summaries = page.locator('#panel-nota details summary');
      for (let i = 0; i < await summaries.count(); i++) await summaries.nth(i).click();
    }
    text += '\n' + await page.locator(`#panel-${tab}`).innerText();
  }
  const hits = KATA_LARANGAN.filter(word => new RegExp('\\b' + word + '\\b', 'i').test(text));
  expect(hits).toEqual([]);
});

test('nota: asas dan kaedah PUEJBMD', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="nota"]').click();
  const panel = page.locator('#panel-nota');
  await panel.locator('#notaAsas summary').click();
  await expect(panel.locator('#notaAsas')).toContainText('AB');
  await expect(panel.locator('#notaAsas')).toContainText('تنتىڽ');
  await panel.locator('#notaKaedah summary').click();
  await expect(panel.locator('#notaKaedah')).toContainText('كوءيني');
  await expect(panel.locator('#notaKaedah')).toContainText('إيه');
  await expect(panel.locator('#notaKaedah')).not.toContainText('Lapan kaedah');
});

test('nota: topik PUEJBMD baharu', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="nota"]').click();
  const panel = page.locator('#panel-nota');
  for (const id of ['notaHamzah', 'notaNamaKhas', 'notaAkronim']) {
    await expect(panel.locator('#' + id)).toHaveCount(1);
  }
  for (const title of ['Hamzah dan ta marbutah', 'Kata nama khas', 'Akronim, singkatan dan angka']) {
    await expect(panel.locator('summary', { hasText: title })).toHaveCount(1);
  }
  await expect(panel).toContainText('عاقبت');
  await expect(panel).toContainText('عبد الله');
  await expect(panel).toContainText('دي.بي.ڤي.');
});

test('nota: sumber dan had enjin', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="nota"]').click();
  const panel = page.locator('#panel-nota');
  const semua = panel.locator('details summary');
  for (let i = 0; i < await semua.count(); i++) await semua.nth(i).click();
  await expect(panel.locator('#nota')).toContainText('PUEJBMD 2020');
  await expect(panel.locator('#nota')).toContainText('KDP 2020');
  await expect(panel.locator('#nota')).toContainText('DKBM 2016');
  await expect(panel.locator('#nota')).toContainText('PRPM');
});

test('kawalan latihan: kategori, bilangan dan mod ejaan', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="latih"]').click();

  await expect(page.locator('#latihKategori option')).toHaveCount(11);
  await expect(page.locator('#latihBilangan option')).toHaveText(['5', '10', '20']);
  await expect(page.locator('.btn-mode[data-mode="ejaan"]')).toBeVisible();

  await page.locator('#latihBilangan').selectOption('5');
  await page.locator('#latihKategori').selectOption('kvk');
  await page.locator('.btn-mode[data-mode="baca"]').click();
  await page.locator('#latihMula').click();

  await expect(page.locator('#latihSoal')).toContainText('/ 5');
  await page.locator('#bacaOpts .btn').first().click();
  await expect(page.locator('#bacaMaklum')).toContainText('KVK');
  await expect(page.locator('#bacaDengar')).toBeVisible();
});

test('bilangan soalan ikut saiz kumpulan terpilih', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.locator('#navRail [data-tab="latih"]').click();
  await page.locator('#latihBilangan').selectOption('20');
  await page.locator('#latihKategori').selectOption('homo');
  await page.locator('.btn-mode[data-mode="baca"]').click();
  await expect(page.locator('#latihSoal')).toContainText('/ 4');
  expect(await page.locator('#bacaOpts .btn').count()).toBeGreaterThanOrEqual(2);
});

test('skor terbaik mengikut mod dan peratus', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.evaluate(() => {
    localStorage.setItem('jawi-best-tulis', '80');
    localStorage.setItem('jawi-best-baca', '60');
    localStorage.setItem('jawi-best-ejaan', '40');
  });
  await page.reload();
  await page.locator('#navRail [data-tab="latih"]').click();
  await expect(page.locator('#latihBest')).toHaveText('Terbaik: 80%');
  await page.locator('.btn-mode[data-mode="baca"]').click();
  await expect(page.locator('#latihBest')).toHaveText('Terbaik: 60%');
  await page.locator('.btn-mode[data-mode="ejaan"]').click();
  await expect(page.locator('#latihBest')).toHaveText('Terbaik: 40%');
});

test('petunjuk tersedia sebelum jawab dan kumpulan kosong dimaklumkan', async ({ page }) => {
  await page.goto('/jawi-converter.html');
  await page.evaluate(() => localStorage.setItem('jawi-practice-wrong', JSON.stringify(['buku'])));
  await page.reload();
  await page.locator('#navRail [data-tab="latih"]').click();
  await page.locator('#latihSalah').click();
  await page.locator('#latihKategori').selectOption('homo');
  await expect(page.locator('#latihSoal')).toContainText('Tiada kata');

  await page.locator('#latihKategori').selectOption('');
  await page.locator('#latihSalah').click();
  await page.locator('.btn-mode[data-mode="tulis"]').click();
  await page.locator('#latihPetunjuk').click();
  await expect(page.locator('#latihMaklum')).toContainText('Petunjuk:');
});

test.describe('telefon', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('papan kekunci tidak menutup butang latihan', async ({ page }) => {
    await page.goto('/jawi-converter.html');
    await page.locator('[data-tab="latih"]').first().click();
    await page.locator('#latihMula').click();
    const papan = await page.locator('#latihPapan').boundingBox();
    const semak = await page.locator('#latihSemak').boundingBox();
    expect(papan).not.toBeNull();
    expect(semak).not.toBeNull();
    expect(semak.y + semak.height).toBeLessThanOrEqual(844);
    await page.locator('#latihSemak').click();
    await expect(page.locator('#latihMaklum')).toContainText('Salah');
  });

  test('menaip Jawi pada papan mobile: nilai betul dan input tidak ditutup', async ({ page }) => {
    await page.goto('/jawi-converter.html');
    await page.locator('[data-tab="latih"]').first().click();
    await page.locator('#latihMula').click();

    const box = page.locator('#latihJawab');
    for (const ch of ['س', 'ل', 'ا', 'م', 'ت']) {
      await page.locator('#latihPapan [data-jawi="' + ch + '"]').first().click();
    }

    await expect(box).toHaveValue('سلامت');

    const info = await page.evaluate(() => {
      const inp = document.querySelector('#latihJawab');
      const pap = document.querySelector('#latihPapan');
      const r = inp.getBoundingClientRect();
      const k = pap.getBoundingClientRect();
      return {
        inputBottom: r.bottom,
        keyboardTop: k.top,
        inputVisible: r.height > 0 && r.top >= 0 && r.bottom <= k.top + 1,
        value: inp.value
      };
    });
    expect(info.value).toBe('سلامت');
    expect(info.inputVisible).toBe(true);
    expect(info.inputBottom).toBeLessThanOrEqual(info.keyboardTop + 1);
  });

  test('papan kerap dibuang', async ({ page }) => {
    await page.goto('/jawi-converter.html');
    await page.locator('[data-tab="latih"]').first().click();
    await page.locator('#latihMula').click();

    await expect(page.locator('#latihPapan .papan-kerap')).toHaveCount(0);
    await expect(page.locator('#latihPapan .papan-scroll [data-jawi]')).not.toHaveCount(0);
  });

  test('papan kekunci Jawi mobile boleh di-scroll dan butang bawah nampak', async ({ page }) => {
    await page.goto('/jawi-converter.html');
    await page.locator('[data-tab="jawiRumi"]').first().click();
    await page.locator('#papanKekunciJawiBuka').evaluate(el => { el.open = true; });

    const papan = page.locator('#papanKekunciJawi');
    await expect(papan.locator('[data-jawi]')).not.toHaveCount(0);

    const info = await papan.evaluate(el => {
      const scroll = el.querySelector('.papan-scroll');
      const pinned = el.querySelector('.papan-pinned');
      return {
        count: el.querySelectorAll('[data-jawi]').length,
        scrollClient: scroll.clientHeight,
        scrollHeight: scroll.scrollHeight,
        overflowY: getComputedStyle(scroll).overflowY,
        scrollTop: scroll.scrollTop,
        pinnedBottom: pinned.getBoundingClientRect().bottom,
        papanBottom: el.getBoundingClientRect().bottom,
        lastKey: el.querySelectorAll('[data-jawi]')[el.querySelectorAll('[data-jawi]').length - 1].textContent
      };
    });

    expect(info.count).toBeGreaterThan(40);
    expect(info.overflowY).toBe('auto');
    expect(info.scrollClient).toBeGreaterThanOrEqual(40);
    expect(info.scrollHeight).toBeGreaterThan(info.scrollClient);
    expect(info.pinnedBottom).toBeLessThanOrEqual(info.papanBottom + 1);

    const canScroll = await papan.locator('.papan-scroll').evaluate(el => {
      el.scrollTop = el.scrollHeight;
      return el.scrollTop > 0;
    });
    expect(canScroll).toBe(true);
  });
});
