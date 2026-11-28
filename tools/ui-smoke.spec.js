const { test, expect } = require('@playwright/test');

const EXPECTED = '39/39';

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
