import { defineConfig } from '@playwright/test';

const PORT = 3310;

/** Runs against the production build, so `npm run build` comes first. */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  // localhost and *.localhost need no internet; nothing here calls an outside service.
  // PW_CHANNEL=msedge uses the browser already on a Windows computer instead of the downloaded one.
  use: {
    baseURL: `http://localhost:${PORT}`,
    reducedMotion: 'reduce',
    channel: process.env.PW_CHANNEL,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/en`,
    reuseExistingServer: !process.env.CI,
  },
});
