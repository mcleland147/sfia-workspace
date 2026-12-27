import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  test: {
    environment: "node",
    include: ["tests/continuous-integration/**/*.test.ts"],
    fileParallelism: false,
    testTimeout: 120_000,
    sequence: { concurrent: false },
    setupFiles: [path.resolve(__dirname, "tests/continuous-integration/setup.ts")],
    env: {
      SFIA_CI_DATABASE_ISOLATION: "synthetic",
      STUDIO_LANE: "CI",
      SFIA_COG_PROFILE_TYPE: "TEST_BOUNDARY",
      SFIA_CURSOR_EFFECT_MODE: "SCRIPTED",
      STUDIO_GITHUB_PROVIDER: "scripted",
      SFIA_WEB_SEARCH_ENABLED: "0",
      SFIA_WEB_SEARCH_LIVE: "0",
      SFIA_BOOT_DEFER_NORA: "0",
      SFIA_ADMIN_USAGE_COLLECTOR: "0",
      CURSOR_API_KEY: "synthetic-ci-not-a-credential",
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
