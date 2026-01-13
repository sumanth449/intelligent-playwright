import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';


dotenv.config();

export default defineConfig({
  // globalSetup: './tests/auth/setup',
  testDir: './tests',
  timeout: 120000,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['allure-playwright']
  ],
  use: {
    baseURL: process.env.BASE_URL!,
    // storageState: 'auth.json',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    permissions: ['clipboard-read', 'clipboard-write'],
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } }
  ]
});