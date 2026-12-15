import { beforeAll, describe, expect, it, vi } from "vitest";
import type { CognitiveWorkRow } from "@/domains/conversation/cognitive-work";

const listCognitiveWorksForPreparation = vi.fn();

vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/conversation/cognitive-work")>();
  return {
    ...actual,
    listCognitiveWorksForPreparation,
  };
});

function saturatedWork(): CognitiveWorkRow {
  return {
    id: "cgw_sat",
    ownerPilotId: "pilot",
    preparationId: "prep",
    projectId: "proj",
    conversationId: null,
    status: "RUNNING",
    revision: 3,
    ownerToken: null,
    leaseUntil: null,
    objective: "Investigation",
    expectedOutcome: "",
    state: {
      intentSummary: "Synthèse",
      desiredOutcome: "",
      constraints: [],
      risks: [],
      profileHint: "analyse",
      questions: [],
      sources: [{ ref: "git:projects/foo.md", coverage: "CONSULTED", kind: "GIT_FILE" }],
      contradictions: [],
      exclusions: [],
      remainingWork: [],
      sufficiency: "SUFFICIENT",
      contractReady: false,
    },
    resources: { segmentCalls: 8, inputTokens: 1_950_000, outputTokens: 40_000 },
    production: { kind: "REPLY", status: "COMPLETE", parts: [] },
    interruptCause: null,
    parentWorkId: null,
  };
}

describe("resolveCognitiveWorkAttachment integration", () => {
  let resolveCognitiveWorkAttachment: typeof import("@/domains/conversation/run-nora-cognitive-turn").resolveCognitiveWorkAttachment;

  beforeAll(async () => {
    process.env.DATABASE_URL = process.env.DATABASE_URL || "postgresql://localhost:5432/sfia_test_lane";
    ({ resolveCognitiveWorkAttachment } = await import("@/domains/conversation/run-nora-cognitive-turn"));
  });

  it("forks instead of continuing a saturated work proposed after attachment probe", async () => {
    listCognitiveWorksForPreparation.mockResolvedValue([saturatedWork()]);
    const decision = await resolveCognitiveWorkAttachment({
      pilotId: "pilot",
      preparationId: "prep",
      projectId: "proj",
      attachmentProbePass: true,
      qualification: {
        schemaVersion: "ml4c-sem-qual-v1",
        status: "QUALIFIED",
        goal: "",
        projectIntention: "",
        desiredOutcome: "",
        initialScope: "",
        proposedProjectName: "",
        intents: [],
        clarifications: [],
        replyDraft: "",
        cognitiveWorkRelation: "CONTINUE",
        proposedCognitiveWorkId: "cgw_sat",
      },
    });
    expect(decision.forceNew).toBe(true);
    expect(decision.reason).toBe("NEW_PRODUCTION_FROM_PRIOR_ACQUIS");
    expect(decision.parentWorkId).toBe("cgw_sat");
  });

  it("rejects explicit resume of an ineligible orphan prep work inside a project", async () => {
    listCognitiveWorksForPreparation.mockResolvedValue([
      {
        ...saturatedWork(),
        id: "cgw_orphan",
        projectId: null,
        status: "OPEN",
        resources: { segmentCalls: 1, inputTokens: 1000, outputTokens: 200 },
      },
      { ...saturatedWork(), id: "cgw_live" },
    ]);
    const decision = await resolveCognitiveWorkAttachment({
      pilotId: "pilot",
      preparationId: "prep",
      projectId: "proj",
      workId: "cgw_orphan",
    });
    expect(decision.needsClarify).toBe(true);
    expect(decision.reason).toBe("EXPLICIT_WORK_OUT_OF_SCOPE");
  });
});