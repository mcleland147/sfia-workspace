import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "qa-cognitive-ack-loss.spec.ts",
  fullyParallel: false,
  retries: 0,
  workers: 1,
  timeout: 180_000,
  use: {
    baseURL: "http://127.0.0.1:3198",
    trace: "off",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "bash tests/e2e/helpers/qa-ack-server.sh",
    url: "http://127.0.0.1:3198/login",
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
