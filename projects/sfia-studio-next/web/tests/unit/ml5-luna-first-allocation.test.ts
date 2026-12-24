/**
 * DEV v0.2 starts on Luna. A structured proposal is what the next segment receives.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { qualifiedAttachment } from "@/domains/conversation/cognitive-work-attachment";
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

function attachmentOnly(): NoraGenerateResult {
  return {
    content: "",
    status: "COMPLETE",
    generationId: "gen_attach",
    mode: "deterministic-fixture",
    modelRequested: "gpt-6-luna",
    modelApplied: null,
    effortRequested: "medium",
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    observedToolSources: [],
    qualification: qualifiedAttachment({ relation: "INDEPENDENT" }),
  } as unknown as NoraGenerateResult;
}

function reply(partial: {
  model?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol";
  effort?: "low" | "medium" | "high";
  disposition?: "CONTINUE" | "COMPLETE";
  requested?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol";
  content?: string;
}): NoraGenerateResult {
  return {
    content: partial.content ?? "Réponse du segment.",
    status: "COMPLETE",
    generationId: "gen_alloc",
    mode: "deterministic-fixture",
    modelRequested: partial.requested ?? "gpt-6-luna",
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
      replyDraft: partial.content ?? "Réponse du segment.",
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
    getCognitiveWork.mockImplementation(async (input: { workId: string }) => works.get(input.workId) ?? null);
    heartbeatCognitiveWork.mockResolvedValue(true);
    releaseCognitiveWorkLease.mockResolvedValue(undefined);
    const works = new Map<string, Record<string, unknown>>();
    openOrResumeCognitiveWork.mockImplementation(async (args: { workId?: string | null }) => {
      const existing = args.workId ? works.get(args.workId) : undefined;
      if (existing) return { work: existing, resumed: true, ownerToken: "tok" };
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

  async function turn(
    generate: (input: NoraGenerateInput) => Promise<NoraGenerateResult>,
    workId?: string,
    maxSegments = 2,
  ) {
    const { runNoraCognitiveTurn } = await import(
      "@/domains/conversation/run-nora-cognitive-turn"
    );
    return runNoraCognitiveTurn({
      pilotId: "pilot",
      preparationId: "prep",
      projectId: "proj",
      conversationId: "conv",
      workId,
      turnCommandId: "tcmd_alloc",
      userText: "Quelle heure est-il à Paris ?",
      contextSnippets: [],
      knowledgeSnippets: [],
      pilotageSnippets: [],
      generateReply: async (input) => {
        if (input.attachmentQualificationOnly) return attachmentOnly();
        return generate(input);
      },
      maxSegmentsThisInvocation: maxSegments,
    });
  }

  it("holds the current couple when the proposal is refused", async () => {
    const seen: string[] = [];
    const result = await turn(async (input) => {
      seen.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      return reply({ model: "gpt-6-luna", effort: "high", disposition: "CONTINUE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium"]);
    expect(result.conductor?.suspended).toBe(false);
  });

  it("resumes the admitted couple without replaying the proposal", async () => {
    const first: string[] = [];
    await turn(async (input) => {
      first.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      if (first.length === 1) {
        return reply({
          model: "gpt-6.1-terra",
          effort: "medium",
          disposition: "CONTINUE",
          requested: "gpt-6-luna",
        });
      }
      return reply({ disposition: "COMPLETE", requested: "gpt-6.1-terra" });
    });
    expect(first).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);
    listCognitiveWorksForPreparation.mockResolvedValue([
      {
        id: "cgw_luna",
        status: "RUNNING",
        ownerPilotId: "pilot",
        preparationId: "prep",
        state: createEmptyInvestigation("Répondre"),
        resources: {
          segmentCalls: 1,
          modelRequested: "gpt-6.1-terra",
          effortRequested: "medium",
          inputTokens: 0,
          outputTokens: 0,
        },
      },
    ]);
    const second: string[] = [];
    await turn(async (input) => {
      second.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      return reply({ disposition: "COMPLETE", requested: "gpt-6.1-terra" });
    }, "cgw_luna");
    expect(second).toEqual(["gpt-6.1-terra@medium"]);
  });

  it("finishes a simple request on Luna without a second call", async () => {
    const seen: string[] = [];
    const result = await turn(async (input) => {
      seen.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      return reply({ disposition: "COMPLETE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium"]);
    expect(result.content).toBe("Réponse du segment.");
    expect(result.status).toBe("COMPLETE");
  });

  it("does not publish an empty attachment qualification as the answer", async () => {
    const result = await turn(async () =>
      reply({ disposition: "COMPLETE", content: "" }),
    );
    expect(result.content).toBe("");
    expect(result.status).not.toBe("COMPLETE");
  });

  it("keeps the admitted couple when the reply continues without a new proposal", async () => {
    const seen: string[] = [];
    await turn(async (input) => {
      seen.push(
        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
      );
      if (seen.length === 1) {
        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
      }
      return reply({ disposition: "CONTINUE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);
  });

  it("admits a Terra proposal for the segment that still has work", async () => {
    const seen: string[] = [];
    await turn(async (input) => {
      const policy = input.policyOverride;
      seen.push(`${policy?.modelRequested}@${policy?.effortRequested}`);
      if (seen.length === 1) {
        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
      }
      return reply({ disposition: "COMPLETE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);
  });

  it("applies an effort-only proposal on the next segment of the same turn", async () => {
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
  });

  it("does not open a segment when the proposal has no remaining work", async () => {
    const seen: string[] = [];
    await turn(async (input) => {
      seen.push(`${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`);
      return reply({ model: "gpt-6.2-sol", effort: "high", disposition: "COMPLETE" });
    });
    expect(seen).toEqual(["gpt-6-luna@medium"]);
  });

  it("de-escalates Sol to Luna on the following segment", async () => {
    const seen: string[] = [];
    await turn(async (input) => {
      const model = input.policyOverride?.modelRequested;
      seen.push(`${model}@${input.policyOverride?.effortRequested}`);
      if (seen.length === 1) {
        return reply({ model: "gpt-6.2-sol", effort: "high", disposition: "CONTINUE" });
      }
      return reply({ model: "gpt-6-luna", effort: "medium", disposition: "CONTINUE" });
    }, undefined, 3);
    expect(seen).toEqual([
      "gpt-6-luna@medium",
      "gpt-6.2-sol@high",
      "gpt-6-luna@medium",
    ]);
  });
});
