import { defineConfig, devices } from "@playwright/test";

const port = 3125;
const baseURL = `http://localhost:${port}`;

// Runs against the production build. Run `npm run build` first.
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: 3, // each page draws full-screen pictures without a graphics card
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: `npm run start -- -p ${port}`,
    url: `${baseURL}/robots.txt`,
    reuseExistingServer: false,
    // Private messages are kept as files for the tests (production has no store until one is connected).
    env: { MESSAGE_STORE: "file", MESSAGE_DATA_DIR: ".data/e2e" },
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "desktop-webkit", use: { ...devices["Desktop Safari"] } },
    { name: "phone-webkit", use: { ...devices["iPhone 13"] } },
  ],
});
