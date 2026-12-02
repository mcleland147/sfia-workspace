/**
 * DEV v0.2 starts on Luna. A structured proposal is what the next segment receives.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";

const openOrResumeCognitiveWork = vi.fn();
const heartbeatCognitiveWork = vi.fn();
const checkpointCognitiveWork = vi.fn();
const releaseCognitiveWorkLease = vi.fn();
const listCognitiveWorksForPreparation = vi.fn();
const getCognitiveWork = vi.fn();

vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/conversation/cognitive-work")>();
  return {
    ...actual,
    openOrResumeCognitiveWork: (...args: unknown[]) => openOrResumeCognitiveWork(...args),
    heartbeatCognitiveWork: (...args: unknown[]) => heartbeatCognitiveWork(...args),
    checkpointCognitiveWork: (...args: unknown[]) => checkpointCognitiveWork(...args),
    releaseCognitiveWorkLease: (...args: unknown[]) => releaseCognitiveWorkLease(...args),
    listCognitiveWorksForPreparation: (...args: unknown[]) =>
      listCognitiveWorksForPreparation(...args),
    getCognitiveWork: (...args: unknown[]) => getCognitiveWork(...args),
  };
});

function reply(partial: {
  model?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol";
  effort?: "low" | "medium" | "high";
  disposition?: "CONTINUE" | "COMPLETE";
}): NoraGenerateResult {
  return {
    content: "Réponse du segment.",
    status: "COMPLETE",
    generationId: "gen_alloc",
    mode: "deterministic-fixture",
    modelRequested: "gpt-6-luna",
    modelApplied: null,
    effortRequested: "medium",
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    observedToolSources: [],
    qualification: {
      schemaVersion: "ml4c-sem-qual-v1",
      status: "QUALIFIED",
      goal: "Répondre",
      projectIntention: "",
      desiredOutcome: "",
      initialScope: "",
      proposedProjectName: "",
      intents: [],
      clarifications: [],
      replyDraft: "Réponse du segment.",
      cognitiveWorkRelation: "INDEPENDENT",
      workDisposition: partial.disposition ?? "COMPLETE",
      investigationSufficiency: partial.disposition === "CONTINUE" ? "INSUFFICIENT" : "SUFFICIENT",
      proposedCognitiveModel: partial.model,
      proposedCognitiveEffort: partial.effort,
    },
  } as unknown as NoraGenerateResult;
}

describe("DEV Luna-first allocation path", () => {
  const prev: Record<string, string | undefined> = {};

  beforeEach(() => {
    vi.clearAllMocks();
    for (const key of [
      "STUDIO_LANE",
      "SFIA_COG_PROFILE_TYPE",
      "SFIA_COGNITIVE_ADMISSION_MODE",
      "SFIA_COG_PROVISIONAL_POLICY",
    ]) {
      prev[key] = process.env[key];
    }
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROFILE_TYPE = "TEST_BOUNDARY";
    process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    listCognitiveWorksForPreparation.mockResolvedValue([]);
    getCognitiveWork.mockResolvedValue(null);
    heartbeatCognitiveWork.mockResolvedValue(true);
    releaseCognitiveWorkLease.mockResolvedValue(undefined);
    const works = new Map<string, Record<string, unknown>>();
    openOrResumeCognitiveWork.mockImplementation(async () => {
      const work = {
        id: "cgw_luna",
        ownerPilotId: "pilot",
        preparationId: "prep",
        projectId: "proj",
        conversationId: "conv",
        status: "RUNNING",
        revision: 1,
        ownerToken: "tok",
        leaseUntil: new Date(Date.now() + 60_000),
        objective: "Répondre",
        expectedOutcome: "",
        state: createEmptyInvestigation("Répondre"),
        resources: { segmentCalls: 0 },
        production: { kind: "NONE", status: "IDLE", parts: [] },
        interruptCause: null,
      };
      works.set(work.id, work);
      return { work, resumed: false, ownerToken: "tok" };
    });
    checkpointCognitiveWork.mockImplementation(async (input: {
      workId: string;
      expectedRevision: number;
      state: unknown;
      resources: unknown;
    }) => {
      const next = {
        ...works.get(input.workId),
        revision: input.expectedRevision + 1,
        state: input.state,
        resources: input.resources,
        status: "RUNNING",
      };
      works.set(input.workId, next);
      return next;
    });
  });

  afterEach(() => {
    for (const [key, value] of Object.entries(prev)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  async function turn(generate: (input: NoraGenerateInput) => Promise<NoraGenerateResult>) {
    const { runNoraCognitiveTurn } = await import(
      "@/domains/conversation/run-nora-cognitive-turn"
    );
    return runNoraCognitiveTurn({
      pilotId: "pilot",
      preparationId: "prep",
      projectId: "proj",
      conversationId: "conv",
      turnCommandId: "tcmd_alloc",
      userText: "Quelle heure est-il à Paris ?",
      contextSnippets: [],
      knowledgeSnippets: [],
      pilotageSnippets: [],
      generateReply: generate,
      maxSegmentsThisInvocation: 2,
    });
  }

  it("passes a Terra proposal to the next generation and holds Luna when omitted", async () => {
    const seen: string[] = [];
    await turn(async (input) => {
      const policy = input.policyOverride;
      seen.push(`${policy?.modelRequested}@${policy?.effortRequested}`);
      if (seen.length === 1) {
        expect(policy?.reasonCodes).toContain("COG_INITIAL_LUNA_FIRST_DEV");
        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
      }
      return reply({ disposition: "COMPLETE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);

    seen.length = 0;
    await turn(async (input) => {
      seen.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      if (seen.length === 1) return reply({ disposition: "CONTINUE" });
      return reply({ disposition: "COMPLETE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6-luna@medium"]);
  });

  it("accepts a Luna low descalation and does not apply a refused Luna high", async () => {
    const seen: string[] = [];
    await turn(async (input) => {
      seen.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      if (seen.length === 1) {
        return reply({ model: "gpt-6-luna", effort: "low", disposition: "CONTINUE" });
      }
      return reply({ disposition: "COMPLETE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6-luna@low"]);

    seen.length = 0;
    await turn(async (input) => {
      seen.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      if (seen.length === 1) {
        return reply({ model: "gpt-6-luna", effort: "high", disposition: "CONTINUE" });
      }
      return reply({ disposition: "COMPLETE" });
    });
    expect(seen[0]).toBe("gpt-6-luna@medium");
    expect(seen[1]).toBe("gpt-6-luna@medium");
  });
});
