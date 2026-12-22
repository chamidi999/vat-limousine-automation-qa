
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Test directory
  testDir: './tests',

  // Test execution settings
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,

  // Test reporting
  reporter: 'html',

  // Shared browser settings
  use: {
    trace: 'off',
    serviceWorkers: 'block',
  },

  // Browser configuration
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

});
