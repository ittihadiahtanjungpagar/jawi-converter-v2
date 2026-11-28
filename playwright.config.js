const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tools',
  testMatch: 'ui-smoke.spec.js',
  timeout: 60000,
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:8765',
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1000, height: 900 },
  },
  webServer: {
    command: 'node tools/serve.js 8765',
    url: 'http://127.0.0.1:8765/jawi-converter.html',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
