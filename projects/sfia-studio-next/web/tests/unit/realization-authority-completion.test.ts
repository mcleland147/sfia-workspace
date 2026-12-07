import { describe, expect, it, vi } from "vitest";
import { executionRefusalRecorded } from "@/domains/execution/attempt-observation";
import { resolveCursorAdapterMode } from "@/domains/execution/cursor-sdk-adapter";
import {
  applyCommonRestitution,
  gitBaseSatisfied,
} from "@/domains/execution/restitution-obligations";
import { projectRealizationFollowup } from "@/components/figma/realization-followup";
import { resolveConfiguredEffectProviderMode } from "@/domains/integrations/github-provider";
import {
  listAuthorizedInstallations,
  listUserInstallationRepos,
} from "@/domains/integrations/github-app-user-oauth";
import { RealGitHubReadProvider } from "@/domains/integrations/real-github-provider";
import { GITHUB_APP_EXPECTED_APP_ID } from "@/domains/integrations/github-app-config";
import type { TechnicalContractBody } from "@/domains/execution/types";

function body(git: TechnicalContractBody["gitScope"]): TechnicalContractBody {
  return {
    title: "Mission",
    engagements: {
      willDo: "Observer",
      willNotDo: "Ne pas élargir le mandat",
      expectedResult: "Un constat",
      pilotControl: "Le Pilote autorise",
    },
    volets: {
      mission: "Observer",
      perimeter: "borné",
      capabilitiesAuthority: "Cursor",
      stopConditions: "STOP",
      proofsSources: "sources",
      integrity: "empreinte",
    },
    instructionText: "Observer.",
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["constat"], expectedProofs: ["note"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: [],
    gitScope: git,
  };
}

describe("realization authority completion", () => {
  it("does not treat an absent or unknown provider mode as scripted", () => {
    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "SCRIPTED" })).toBe("SCRIPTED");
    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "LIVE" })).toBe("LIVE");
    expect(() => resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "" })).toThrow(/absent/);
    expect(() => resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "MAYBE" })).toThrow(/inconnu/);
    const previous = process.env.STUDIO_GITHUB_PROVIDER;
    delete process.env.STUDIO_GITHUB_PROVIDER;
    expect(() => resolveConfiguredEffectProviderMode()).toThrow(/absent/);
    process.env.STUDIO_GITHUB_PROVIDER = "banana";
    expect(() => resolveConfiguredEffectProviderMode()).toThrow(/inconnu/);
    process.env.STUDIO_GITHUB_PROVIDER = previous;
  });

  it("keeps a Git read free of publication operations", () => {
    const enriched = applyCommonRestitution(
      body({ required: true, gitEffect: "read", baseRef: "main" }),
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        workBranch: "qualif/lecture",
        publicationOps: ["commit", "push"],
        contradictory: false,
      },
      "rctr_read",
    );
    expect(enriched.gitScope?.publicationOps).toEqual([]);
    expect(enriched.gitScope?.businessMutation).toBe(false);
  });

  it("does not accept a SHA seen only on another ref", () => {
    const sha = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    expect(
      gitBaseSatisfied(
        { baseRef: "main", baseSha: sha },
        {
          incompleteCoverage: false,
          refs: [{ name: "feature", sha }],
        },
      ),
    ).toBe(false);
    expect(
      gitBaseSatisfied(
        { baseRef: "main", baseSha: sha },
        {
          incompleteCoverage: false,
          refs: [{ name: "main", sha }],
        },
      ),
    ).toBe(true);
  });

  it("shows a refusal only from the recorded refusal fact", () => {
    const refused = projectRealizationFollowup({
      status: "CANCELLED",
      refused: true,
      authorized: false,
    });
    expect(refused.headline).toBe("Réalisation refusée");
    const cancelled = projectRealizationFollowup({
      status: "CANCELLED",
      refused: false,
      authorized: false,
    });
    expect(cancelled.headline).not.toBe("Réalisation refusée");
    expect(
      executionRefusalRecorded({
        status: "CANCELLED",
        decisionId: "hdec_1",
        effectConditions: JSON.stringify({ kind: "CURSOR_EXECUTION_REFUSAL" }),
      }),
    ).toBe(true);
    expect(
      executionRefusalRecorded({
        status: "CANCELLED",
        decisionId: "hdec_1",
        effectConditions: JSON.stringify({ kind: "OTHER" }),
      }),
    ).toBe(false);
  });

  it("pages an installation inventory and keeps another app out", async () => {
    const page = Array.from({ length: 100 }, (_, index) => ({
      id: index + 1,
      full_name: `acme/repo-${index}`,
      default_branch: "main",
      private: false,
    }));
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("&page=1")) {
        return new Response(JSON.stringify({ repositories: page }), { status: 200 });
      }
      return new Response(
        JSON.stringify({
          repositories: [
            { id: 999, full_name: "acme/last", default_branch: "main", private: false },
          ],
        }),
        { status: 200 },
      );
    });
    const repos = await listUserInstallationRepos("user-token", "77", fetchImpl as unknown as typeof fetch);
    expect(repos).toHaveLength(101);
    expect(repos.at(-1)?.fullName).toBe("acme/last");
    expect(() =>
      listAuthorizedInstallations(
        [
          {
            id: "8",
            appId: "not-this-app",
            accountLogin: "acme",
            accountType: "Organization",
            repositorySelection: "all",
            suspendedAt: null,
          },
        ],
        { appId: GITHUB_APP_EXPECTED_APP_ID },
      ),
    ).toThrow(/Aucune installation/);
  });

  it("does not read with the installation token after a user denial", async () => {
    const calls: string[] = [];
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      calls.push(url);
      return new Response(JSON.stringify({ message: "no" }), { status: 403 });
    });
    const provider = new RealGitHubReadProvider(
      {
        appId: GITHUB_APP_EXPECTED_APP_ID,
        installationId: "1",
        privateKeyPem: "unused",
        allowedFullName: "acme/private",
        allowedFullNames: ["acme/private"],
        allowedWriteFullNames: [],
        expectedOwner: "acme",
        lane: "DEV",
        meta: { source: "test" },
      } as never,
      fetchImpl as unknown as typeof fetch,
    );
    provider.userTokenForTests = async () => "user-token";
    await expect(provider.getRefSha("pilot-a", "acme/private", "main")).rejects.toThrow(/FORBIDDEN|403/);
    expect(calls.some((url) => url.includes("/access_tokens"))).toBe(false);
    expect(calls.some((url) => url.includes("user-token"))).toBe(false);
    expect(calls.length).toBe(1);
  });
});
