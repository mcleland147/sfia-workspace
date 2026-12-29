import { defineConfig } from "@playwright/test";

const port = 3310;
const runtime = process.env.CI_DATABASE_RUNTIME === "github-actions" ? "github-actions" : "local";
const databaseUrl = process.env.DATABASE_URL ?? "";

export default defineConfig({
  testDir: "tests/continuous-integration",
  testMatch: "**/*.browser.ts",
  fullyParallel: false,
  retries: 0,
  timeout: 60_000,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
  },
  webServer: {
    command: [
      "env", "-i",
      `PATH=${process.env.PATH ?? ""}`,
      `HOME=${process.env.HOME ?? ""}`,
      "SFIA_CI_DATABASE_ISOLATION=synthetic",
      `CI_DATABASE_RUNTIME=${runtime}`,
      `DATABASE_URL=${databaseUrl}`,
      "STUDIO_LANE=CI",
      "SFIA_COG_PROFILE_TYPE=TEST_BOUNDARY",
      "SFIA_CURSOR_EFFECT_MODE=SCRIPTED",
      "STUDIO_GITHUB_PROVIDER=scripted",
      "SFIA_WEB_SEARCH_ENABLED=0",
      "SFIA_WEB_SEARCH_LIVE=0",
      "SFIA_BOOT_DEFER_NORA=0",
      "SFIA_ADMIN_USAGE_COLLECTOR=0",
      "CURSOR_API_KEY=synthetic-ci-not-a-credential",
      "OPENAI_API_KEY=",
      "GITHUB_TOKEN=",
      "GH_TOKEN=",
      "GITHUB_CLIENT_ID=",
      "GITHUB_CLIENT_SECRET=",
      "BETTER_AUTH_SECRET=synthetic-ci-better-auth-not-a-secret",
      "BETTER_AUTH_URL=http://127.0.0.1:3310",
      "SFIA_EXTRACTION_CONTAINER=sfia-next-extraction-ci",
      "npx", "next", "start", "-H", "127.0.0.1", "-p", String(port),
    ].join(" "),
    url: `http://127.0.0.1:${port}/login`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
