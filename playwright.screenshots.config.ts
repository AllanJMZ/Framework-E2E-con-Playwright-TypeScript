import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './scripts',
  workers: 1,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 2,
  },
  projects: [
    {
      name: 'screenshots-chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
