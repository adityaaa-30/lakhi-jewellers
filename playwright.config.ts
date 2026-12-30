import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL: "http://127.0.0.1:3100", channel: "chrome" },
  projects: [
    { name: "unit", testMatch: "**/*.unit.ts" },
    { name: "desktop", testMatch: "**/*.browser.ts", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "mobile", testMatch: "**/*.browser.ts", use: { ...devices["iPhone 13"], browserName: "chromium", channel: "chrome" } },
  ],
  webServer: {
    // Production mode can run alongside the developer's Next.js dev server.
    command: "npm run build && npm run start -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});

