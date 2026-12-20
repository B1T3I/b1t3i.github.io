import { defineConfig } from '@playwright/test'
const baseURL = 'http://127.0.0.1:3217'
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60000,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL,
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
  },
  webServer: process.env.CS_STATIC_TEST
    ? undefined
    : {
        command: 'npm run start -- -H 127.0.0.1 -p 3217',
        url: baseURL,
        reuseExistingServer: false,
        timeout: 90000,
      },
})
