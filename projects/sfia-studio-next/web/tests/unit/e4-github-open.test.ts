import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  GITHUB_APP_HISTORICAL_DEV,
  GITHUB_APP_LANE_PROFILES,
  githubAppInstallUrl,
} from "@/domains/integrations/github-app-config";
import { classifyUserInstallations } from "@/domains/integrations/github-app-user-oauth";
import { mapOauthCallbackError } from "@/domains/integrations/oauth-return-path";
import { StudioError } from "@/lib/http-errors";

describe("E4 open GitHub integration contracts", () => {
  it("separates DEV and RECETTE registrations and drops nominal sandbox identity", () => {
    expect(GITHUB_APP_LANE_PROFILES.DEV.appId).toBe("6460584");
    expect(GITHUB_APP_LANE_PROFILES.DEV.slug).toBe("sfia-studio-dev");
    expect(GITHUB_APP_LANE_PROFILES.DEV.clientId).toBe("Iv23liXYkvr68U7B2mo9");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE.appId).toBe("6462862");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE.slug).toBe("sfia-studio-recette");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE.clientId).toBe("Iv23liMjI5irMXcYXuot");
    expect(GITHUB_APP_LANE_PROFILES.DEV.appId).not.toBe(GITHUB_APP_LANE_PROFILES.RECETTE.appId);
    expect(GITHUB_APP_HISTORICAL_DEV.appId).toBe("5670639");
    expect(githubAppInstallUrl(GITHUB_APP_LANE_PROFILES.DEV)).toBe(
      "https://github.com/apps/sfia-studio-dev/installations/new",
    );
    const config = readFileSync(
      resolve(process.cwd(), "src/domains/integrations/github-app-config.ts"),
      "utf8",
    );
    expect(config).toContain("GITHUB_APP_HISTORICAL_DEV");
    expect(GITHUB_APP_LANE_PROFILES.DEV).not.toHaveProperty("installationId");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE).not.toHaveProperty("installationId");
  });

  it("does not treat the first installation as a global authority", () => {
    const classified = classifyUserInstallations(
      [
        {
          id: "11",
          appId: "6460584",
          accountLogin: "pilot-a",
          accountType: "User",
          repositorySelection: "selected",
          suspendedAt: null,
        },
        {
          id: "22",
          appId: "6460584",
          accountLogin: "org-b",
          accountType: "Organization",
          repositorySelection: "all",
          suspendedAt: null,
        },
      ],
      { appId: "6460584" },
    );
    expect(classified.kind).toBe("active");
    expect(classified.active.map((item) => item.id)).toEqual(["11", "22"]);
  });

  it("maps identity divergence without inventing CONNECTED", () => {
    expect(
      mapOauthCallbackError(
        new StudioError("ACCESS_DENIED", "GitHub user ID divergent de l'identité Studio D1"),
      ),
    ).toBe("identity_conflict");
  });

  it("keeps setup URL distinct from the OAuth callback and ignores browser installation_id", () => {
    const setup = readFileSync(
      resolve(process.cwd(), "src/app/api/integrations/github/setup/route.ts"),
      "utf8",
    );
    const callback = readFileSync(
      resolve(process.cwd(), "src/app/api/integrations/github/callback/route.ts"),
      "utf8",
    );
    expect(setup).toContain("installation_id is ignored");
    expect(setup).toContain("/settings/integrations?setup=1");
    expect(setup).toContain("/login");
    expect(setup).not.toContain("completeGitHubAuthorization");
    expect(callback).toContain("ignore scripted=1 and installation_id");
    expect(callback).toContain("installation_required");
  });

  it("documents additive migration 037 without destructive statements", () => {
    const sql = readFileSync(
      resolve(process.cwd(), "src/db/migrations/037_github_open_integration.sql"),
      "utf8",
    );
    expect(sql).toContain("ADD COLUMN IF NOT EXISTS app_id text");
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|UPDATE integration_authorizations/i);
    const migrate = readFileSync(resolve(process.cwd(), "scripts/db-migrate.sh"), "utf8");
    expect(migrate).toContain("037_github_open_integration.sql");
  });
});
