import { defineConfig, devices } from '@playwright/test';

// The example runs against a local mock server (see mock-server/server.js), started by Playwright
// below. Point BASE_URL at a real app to run the same specs against it.
const PORT = Number(process.env.PORT) || 3100;
const baseURL = process.env.BASE_URL ?? `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  // Start the mock automatically unless BASE_URL points elsewhere.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'node mock-server/server.js',
        url: `http://127.0.0.1:${PORT}/deposit`,
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
});
