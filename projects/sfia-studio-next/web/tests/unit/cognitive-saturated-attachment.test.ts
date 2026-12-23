import { beforeAll, describe, expect, it } from "vitest";

type Helpers = typeof import("@/domains/conversation/run-nora-cognitive-turn");
type CognitiveWorkRow = import("@/domains/conversation/cognitive-work").CognitiveWorkRow;

function work(partial: Partial<CognitiveWorkRow> & { id: string }): CognitiveWorkRow {
  return {
    id: partial.id,
    ownerPilotId: "pilot",
    preparationId: "prep",
    projectId: "proj",
    conversationId: null,
    status: partial.status ?? "COMPLETE",
    revision: partial.revision ?? 1,
    ownerToken: null,
    leaseUntil: null,
    objective: partial.objective ?? "Investigation",
    expectedOutcome: "",
    state: partial.state ?? {
      intentSummary: "",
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
    resources: partial.resources ?? { segmentCalls: 1, inputTokens: 200_000, outputTokens: 10_000 },
    production: partial.production ?? { kind: "REPLY", status: "COMPLETE", parts: [] },
    interruptCause: partial.interruptCause ?? null,
    parentWorkId: null,
  };
}

describe("saturated cognitive work attachment helpers", () => {
  let mod: Helpers;

  beforeAll(async () => {
    process.env.DATABASE_URL = process.env.DATABASE_URL || "postgresql://localhost:5432/sfia_test_lane";
    mod = await import("@/domains/conversation/run-nora-cognitive-turn");
  });

  it("detects saturation on RUNNING works above the floor", () => {
    const row = work({ id: "w1", resources: { segmentCalls: 3, inputTokens: 195_000, outputTokens: 5_000 } });
    expect(mod.isWorkEnvelopeSaturated(row, 190_000)).toBe(true);
    expect(mod.cognitiveWorkUsageTotal(row)).toBe(200_000);
  });

  it("recognises documentary production from a structured proposal without intents", () => {
    expect(
      mod.qualificationSignalsDocumentProduction({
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
        documentProposal: { title: "Dossier", contentMarkdown: "# Titre\n\nCorps." },
      }),
    ).toBe(true);
  });
});