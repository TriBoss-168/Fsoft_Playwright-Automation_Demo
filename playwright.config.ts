import { defineConfig, devices } from '@playwright/test';

const commonUse = {
  baseURL: 'https://fptshop.com.vn/',
  headless: true,
  screenshot: { mode: 'only-on-failure' as const },
  video: { mode: 'retain-on-failure' as const },
  trace: { mode: 'on-first-retry' as const },
  actionTimeout: 90 * 1000,
  navigationTimeout: 90 * 1000,
  storageState: 'state/auth.json',
};

export default defineConfig({
  testDir: './src/tests',
  timeout: 180 * 1000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'on-failure' }], ['allure-playwright']],

  use: commonUse, //defalut config, all projects will inherit

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'], // merge more device
        ...commonUse,
      },
    },
    // {
    //     name: 'firefox',
    //     use: {
    //         ...devices['Desktop Firefox'],
    //         ...commonUse,
    //     },
    // },
    // {
    //     name: 'webkit',
    //     use: {
    //         ...devices['Desktop Safari'],
    //         ...commonUse,
    //     },
    // },
  ],
});
