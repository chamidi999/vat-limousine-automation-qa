
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,

  reporter: 'html',

  use: {
    trace: 'off',
    screenshot: 'off',
    video: 'off',
    serviceWorkers: 'block',
    offline: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

});
