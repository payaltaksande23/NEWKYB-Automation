import { defineConfig, devices } from '@playwright/test';

const ENV = process.env.ENV || 'qa';

const envConfig: Record<string, { baseURL: string }> = {
  qa: {
    baseURL: 'https://qa.knowyourbuilding.com/'
  },
  staging: {
    baseURL: 'https://staging.knowyourbuilding.com/'
  },
  prod: {
    baseURL: 'https://enlite.knowyourbuilding.com/'
  }
};

export default defineConfig({
  testDir: './tests',

  /* Global timeout for a single test */
  timeout: 60 * 1000,

  /* Expect timeout */
  expect: {
    timeout: 15 * 1000
  },

  /* Retry on CI to avoid flaky UI failures */
  retries: process.env.CI ? 2 : 0,

  /* Run tests in parallel */
  fullyParallel: true,

  /* Reporters */
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }]
  ],

  /* Shared settings */
  use: {
    baseURL: envConfig[ENV].baseURL,
    headless: false,                     // Visible browser for local debugging
    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000
  },

  /* Browsers we support */
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],

  /* Folder for test artifacts */
  outputDir: 'test-results'
});
