import { defineConfig, devices } from "@playwright/test";

const port = 3010;
const external = process.env.CRAVE_TEST_URL;

export default defineConfig({
  testDir: "./tests/browser",
  workers: 1,
  timeout: 60_000,
  use: {
    baseURL: external || `http://localhost:${port}`,
    trace: "retain-on-failure",
    actionTimeout: 10_000,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent: devices["iPhone 13"].userAgent,
  },
  webServer: external
    ? undefined
    : {
        command: "npm run build && npm run start",
        url: `http://localhost:${port}`,
        reuseExistingServer: false,
        timeout: 180_000,
      },
});
