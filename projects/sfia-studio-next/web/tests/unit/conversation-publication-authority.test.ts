import { describe, expect, it } from "vitest";
import { assertPublicationMandateCoversPlan } from "@/domains/conversation/conversation-publication-mandate-guards";
import type { PublicationPlan } from "@/domains/execution/types";

function plan(overrides: Partial<PublicationPlan> = {}): PublicationPlan {
  const { steps, ...rest } = overrides;
  return {
    documentId: "doc_1",
    revisionId: "rev_1",
    preparationId: "prep_1",
    repositoryId: "repo_1",
    repositoryFullName: "org/repo",
    authorizationId: "auth_1",
    installationId: "inst_1",
    actorLogin: "pilot",
    permissions: {},
    targetPath: "docs/studio-next/accept01.md",
    targetBranch: "main",
    publicationBranch: "studio/pub-1",
    baseRef: "main",
    baseSha: "abc",
    revisionFingerprint: "rfp",
    contentMarkdown: "# Hi",
    inspection: {
      kind: "CREATE",
      basePath: "docs/studio-next/accept01.md",
      baseSha: null,
      baseContent: null,
      proposedContent: "# Hi",
      unifiedDiff: "",
      inspectionFingerprint: "ifp",
    },
    ...rest,
    steps: steps ?? [],
  };
}

describe("publication mandate covers the prepared plan", () => {
  it("refuses a qualified path that is not the plan path", () => {
    const drift = assertPublicationMandateCoversPlan({
      qualifiedPath: "docs/autre.md",
      qualifiedBranch: null,
      plan: plan(),
    });
    expect(drift.ok).toBe(false);
    if (!drift.ok) expect(drift.reasonCode).toBe("PLAN_DRIFT");
  });

  it("accepts the qualified path and the publication branch", () => {
    const covered = assertPublicationMandateCoversPlan({
      userStatement: "Publie ailleurs, sur main, chemin docs/ignore.md",
      qualifiedPath: "docs/studio-next/accept01.md",
      qualifiedBranch: "studio/pub-1",
      plan: plan(),
    });
    expect(covered.ok).toBe(true);
  });

  it("refuses a qualified branch outside the plan", () => {
    const drift = assertPublicationMandateCoversPlan({
      qualifiedPath: "docs/studio-next/accept01.md",
      qualifiedBranch: "feat/autre",
      plan: plan(),
    });
    expect(drift.ok).toBe(false);
    if (!drift.ok) expect(drift.reasonCode).toBe("PLAN_DRIFT");
  });

  it("does not invent a branch constraint when Nora named none", () => {
    const covered = assertPublicationMandateCoversPlan({
      qualifiedPath: "docs/studio-next/accept01.md",
      qualifiedBranch: null,
      plan: plan(),
    });
    expect(covered.ok).toBe(true);
  });
});
