import { defineConfig, devices } from '@playwright/test';

// Step 11: run the release checks against the DEPLOYED site (no local server).
//   LIVE_URL=https://work-radar-one.vercel.app npx playwright test -c playwright.live.config.ts
const baseURL = process.env.LIVE_URL ?? 'https://work-radar-one.vercel.app';
export default defineConfig({
  testDir: './tests/live',
  timeout: 120000,
  retries: 1,
  workers: 1,
  reporter: [['list'], ['json', { outputFile: 'local-audits/step11/live-results.json' }]],
  use: { baseURL, trace: 'off', screenshot: 'off' },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'android-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'iphone-safari', use: { ...devices['iPhone 13'] } },
  ],
});
