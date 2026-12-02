import { assertApprovedCiDatabaseUrl } from "@/lib/ci-database-gate";

for (const name of [
  "OPENAI_API_KEY",
  "GITHUB_TOKEN",
  "GH_TOKEN",
  "STUDIO_E2E",
  "STUDIO_VISUAL_REFERENCE",
  "STUDIO_DEV_AUTO_SESSION",
  "STUDIO_DEV_TEST_LOGIN",
  "SFIA_G_LIVE_API",
  "SFIA_G_WEB_PUBLIC",
  "SFIA_REALIZATION_ANALYSIS_LIVE",
  "STUDIO_FORCE_NORA_FIXTURE",
  "STUDIO_NORA_SIMULATED_PROVIDER",
  "SFIA_WEB_SEARCH_ISOLATION_PROVEN",
]) {
  delete process.env[name];
}
process.env.SFIA_CI_DATABASE_ISOLATION = "synthetic";
if (!process.env.CI_DATABASE_RUNTIME) process.env.CI_DATABASE_RUNTIME = "local";
process.env.STUDIO_LANE = "CI";
process.env.SFIA_COG_PROFILE_TYPE = "TEST_BOUNDARY";
process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
process.env.STUDIO_GITHUB_PROVIDER = "scripted";
process.env.CURSOR_API_KEY = "synthetic-ci-not-a-credential";

if (!process.env.DATABASE_URL) {
  throw new Error("CI_DATABASE_URL_MISSING");
}
assertApprovedCiDatabaseUrl(process.env.DATABASE_URL);
