import { defineConfig } from '@playwright/test';

const PREVIEW = 'http://localhost:4332';

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  // There is one spec file, so without this its tests would run one at a time.
  // Few workers, because several tests time real playback.
  fullyParallel: true,
  workers: 5,
  reporter: 'list',
  // Uses the installed Google Chrome, so no browser download is needed.
  use: { baseURL: PREVIEW, channel: 'chrome' },
  webServer: [
    { command: 'npx astro build && npx astro preview --port 4332 --ignore-lock', url: PREVIEW },
  ],
});
