import { describe, expect, it } from "vitest";
import { assertPublicationMandateCoversPlan } from "@/domains/conversation/conversation-publication-mandate-guards";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  projectStudioEffects,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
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

  it("does not authorize a conditional publication", () => {
    const validated = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Publier",
      replyDraft: "Publication conditionnelle.",
      cognitiveWorkRelation: "MATERIAL_CHANGE",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [
        {
          id: "pub",
          capabilityId: "d7.prepare_publication",
          mode: "REQUEST_EFFECT",
          summary: "Publier après revue",
          parameters: {
            publicationPath: "docs/a.md",
            effectCondition: "après revue",
            effectConditionStatus: "OPEN",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    const publication = projectStudioEffects(validated.value).publication;
    expect(publication.mayPrepare).toBe(true);
    expect(publication.mayAuthorize).toBe(false);
    expect(publication.conditionStatus).toBe("OPEN");
    const omitted = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Publier",
      replyDraft: "Publication sans statut de condition.",
      cognitiveWorkRelation: "MATERIAL_CHANGE",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [
        {
          id: "pub",
          capabilityId: "d7.prepare_publication",
          mode: "REQUEST_EFFECT",
          summary: "Publier",
          parameters: { publicationPath: "docs/a.md", repositoryFullName: "org/repo", baseBranch: "develop" },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(omitted.ok).toBe(true);
    if (omitted.ok) {
      const projected = projectStudioEffects(omitted.value).publication;
      expect(projected.conditionStatus).toBe("UNQUALIFIED");
      expect(projected.mayAuthorize).toBe(false);
      expect(projected.repositoryHint).toBe("org/repo");
      expect(projected.targetBranch).toBe("develop");
    }
    const satisfied = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Publier",
      replyDraft: "Condition déclarée satisfaite.",
      cognitiveWorkRelation: "MATERIAL_CHANGE",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [
        {
          id: "pub",
          capabilityId: "d7.dispatch_publication",
          mode: "REQUEST_EFFECT",
          summary: "Publier",
          parameters: {
            publicationPath: "docs/a.md",
            effectCondition: "revue faite",
            effectConditionStatus: "SATISFIED",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(satisfied.ok).toBe(true);
    if (satisfied.ok) {
      expect(projectStudioEffects(satisfied.value).publication.mayAuthorize).toBe(false);
    }
    const prepareOnly = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Préparer",
      replyDraft: "Préparation seule.",
      cognitiveWorkRelation: "MATERIAL_CHANGE",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [
        {
          id: "pub",
          capabilityId: "d7.prepare_publication",
          mode: "PREPARE",
          summary: "Préparer la publication",
          parameters: { publicationPath: "docs/a.md", effectConditionStatus: "NONE" },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(prepareOnly.ok).toBe(true);
    if (prepareOnly.ok) {
      const projected = projectStudioEffects(prepareOnly.value).publication;
      expect(projected.mayPrepare).toBe(false);
      expect(projected.mayAuthorize).toBe(false);
      expect(projected.wantsPublish).toBe(false);
    }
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
