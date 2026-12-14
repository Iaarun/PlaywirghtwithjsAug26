// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    headless:false,
    browserName:'chromium',
    baseURL: 'https://demowebshop.tricentis.com/',
    trace: 'retain-on-failure',
    screenshot:'on',
    video: 'retain-on-failure'
  },

});

