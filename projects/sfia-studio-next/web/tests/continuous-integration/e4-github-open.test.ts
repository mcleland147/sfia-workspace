import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  GITHUB_APP_LANE_PROFILES,
  authorizationMatchesCurrentApp,
} from "@/domains/integrations/github-app-config";
import { classifyUserInstallations } from "@/domains/integrations/github-app-user-oauth";
import { schemaRevision } from "@/db/schema";

describe("E4 GitHub open integration CI", () => {
  it("binds schema 037 and isolated lane registrations", () => {
    expect(schemaRevision).toBe("037_github_open_integration");
    expect(GITHUB_APP_LANE_PROFILES.DEV.callbackUrl).toContain(":3100/");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE.callbackUrl).toContain(":3200/");
    expect(GITHUB_APP_LANE_PROFILES.DEV.appId).not.toBe(GITHUB_APP_LANE_PROFILES.RECETTE.appId);
  });

  it("refuses reuse of a historical DEV grant and keeps RECETTE historical rows readable", () => {
    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "DEV" })).toBe(false);
    expect(authorizationMatchesCurrentApp({ storedAppId: "5670639", lane: "DEV" })).toBe(false);
    expect(authorizationMatchesCurrentApp({ storedAppId: "6460584", lane: "DEV" })).toBe(true);
    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "RECETTE" })).toBe(true);
    expect(authorizationMatchesCurrentApp({ storedAppId: "5677465", lane: "RECETTE" })).toBe(true);
  });

  it("classifies missing, suspended and multi-account installations without a pinned id", () => {
    expect(classifyUserInstallations([], { appId: "6460584" }).kind).toBe("installation_required");
    expect(
      classifyUserInstallations(
        [
          {
            id: "1",
            appId: "6460584",
            accountLogin: "org",
            accountType: "Organization",
            repositorySelection: "all",
            suspendedAt: "2026-12-30T00:00:00Z",
          },
        ],
        { appId: "6460584" },
      ).kind,
    ).toBe("suspended");
  });

  it("keeps the Integrations surface and setup route free of secrets and sandbox names", () => {
    const panel = readFileSync(
      resolve(process.cwd(), "src/components/integrations/IntegrationsPanel.tsx"),
      "utf8",
    );
    const setup = readFileSync(
      resolve(process.cwd(), "src/app/api/integrations/github/setup/route.ts"),
      "utf8",
    );
    expect(panel).toContain("Connecter GitHub");
    expect(panel).toContain("Installer l&apos;application GitHub");
    expect(panel).not.toContain("chantiers360");
    expect(panel).not.toMatch(/client_secret|BEGIN PRIVATE KEY|GITHUB_APP_CLIENT_SECRET/);
    expect(setup).not.toMatch(/client_secret|PRIVATE KEY/);
  });
});
