/**
 * Final reception checks: attachment is not invented, a real document
 * excerpt survives a structured failure, and an opened page stays untrusted.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import { boundedDocumentReadNote } from "@/domains/conversation/d4-read-tools";
import {
  composeTechnicalBoundaryReply,
  type NoraGenerateResult,
} from "@/domains/conversation/nora-adapter";
import { resolveCognitiveWorkTerminalStatus } from "@/domains/conversation/cognitive-conductor-terminal";
import { openPageReadLimits } from "@/domains/conversation/public-web-search-frontier";
import {
  ATTACHMENT_PROBE_CANDIDATE_CONTRACT,
  ATTACHMENT_PROBE_INSTRUCTIONS,
  attachmentDecisionFromOutput,
  attachmentResumeChoices,
} from "@/domains/conversation/cognitive-work-attachment";
import {
  buildTurnProjection,
  resolveActionableProjections,
} from "@/domains/conversation/turn-projection";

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

const OPEN_ID = "cgw_open_existing";

function openWork() {
  return {
    id: OPEN_ID,
    ownerPilotId: "pilot",
    preparationId: "prep",
    projectId: null,
    conversationId: "conv",
    status: "OPEN" as const,
    revision: 3,
    ownerToken: "tok",
    leaseUntil: new Date(Date.now() + 60_000),
    objective: "Suivre les interventions",
    expectedOutcome: "",
    state: createEmptyInvestigation("Suivre les interventions"),
    resources: { segmentCalls: 1 },
    production: { kind: "NONE" as const, status: "IDLE" as const, parts: [] },
    interruptCause: "AWAIT_PILOT",
  };
}

function reply(over: Record<string, unknown>): NoraGenerateResult {
  return {
    content: "Réponse.",
    status: "COMPLETE",
    generationId: "gen_probe",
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
      goal: "Suivre les interventions",
      projectIntention: "",
      desiredOutcome: "",
      initialScope: "",
      proposedProjectName: "",
      intents: [],
      clarifications: [],
      replyDraft: "Réponse.",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      ...over,
    },
  } as unknown as NoraGenerateResult;
}

describe("final reception checks", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    const current = openWork();
    listCognitiveWorksForPreparation.mockResolvedValue([current]);
    getCognitiveWork.mockResolvedValue(current);
    heartbeatCognitiveWork.mockResolvedValue(true);
    releaseCognitiveWorkLease.mockResolvedValue(undefined);
    openOrResumeCognitiveWork.mockImplementation(async (args: { workId?: string | null; forceNew?: boolean }) => ({
      work: { ...current, id: args.forceNew ? "cgw_new" : args.workId || "cgw_new", revision: 4 },
      resumed: !args.forceNew,
      ownerToken: "tok",
    }));
    checkpointCognitiveWork.mockImplementation(async (input: { workId: string }) => ({
      ...current,
      id: input.workId,
      revision: 5,
    }));
  });

  async function turn(
    generate: (input?: { attachmentQualificationOnly?: boolean; policyOverride?: { toolAllowlist?: string[] } }) => Promise<NoraGenerateResult>,
  ) {
    const { runNoraCognitiveTurn } = await import("@/domains/conversation/run-nora-cognitive-turn");
    return runNoraCognitiveTurn({
      pilotId: "pilot",
      preparationId: "prep",
      userText: "Recherche les bonnes pratiques publiques de maintenance.",
      contextSnippets: [],
      knowledgeSnippets: [],
      pilotageSnippets: [],
      generateReply: async (input) => generate(input),
    });
  }

  it("does not attach a failed qualification to the only open work", async () => {
    const failed = reply({});
    failed.status = "UNKNOWN";
    failed.qualification = { ...failed.qualification, status: "UNAVAILABLE", goal: "" };
    const result = await turn(async (input) => {
      if (input?.attachmentQualificationOnly === true) return failed;
      throw new Error("conductor must not run after failed attachment probe");
    });
    expect(result.conductor?.workId ?? "").not.toBe(OPEN_ID);
    expect(openOrResumeCognitiveWork).not.toHaveBeenCalled();
    expect(result.qualification.status).toBe("UNAVAILABLE");
    expect(result.qualification.workDisposition).toBe("AWAIT_PILOT");
    expect(result.qualification.continueChoices?.some((choice) => choice.forceNewCognitiveWork === true)).toBe(true);
  });

  it("does not turn a clarify relation into an attachment", async () => {
    const result = await turn(async (input) => {
      if (input?.attachmentQualificationOnly === true) {
        return reply({
          cognitiveWorkRelation: "CLARIFY",
          proposedCognitiveWorkId: OPEN_ID,
        });
      }
      throw new Error("conductor must not run after clarify probe");
    });
    expect(openOrResumeCognitiveWork).not.toHaveBeenCalled();
    expect(result.qualification.status).toBe("NEEDS_CLARIFICATION");
    expect(result.qualification.cognitiveWorkRelation).toBe("CLARIFY");
    expect(result.qualification.continueChoices?.some((choice) => choice.cognitiveWorkId === OPEN_ID)).toBe(true);
  });

  it("reaches the conductor with ordinary tools after a valid independent relation", async () => {
    const seen: Array<{ attachment?: boolean; tools?: string[] }> = [];
    listCognitiveWorksForPreparation.mockResolvedValue(
      Array.from({ length: 6 }, (_, index) => ({ ...openWork(), id: `cgw_open_${index}` })),
    );
    await turn(async (input) => {
      seen.push({
        attachment: input?.attachmentQualificationOnly,
        tools: input?.policyOverride?.toolAllowlist,
      });
      if (input?.attachmentQualificationOnly === true) {
        return reply({ cognitiveWorkRelation: "INDEPENDENT", workDisposition: "COMPLETE" });
      }
      return reply({ cognitiveWorkRelation: "INDEPENDENT", workDisposition: "COMPLETE" });
    });
    expect(seen[0]?.attachment).toBe(true);
    expect(seen[0]?.tools).toEqual([]);
    expect(seen[1]?.attachment).not.toBe(true);
    expect(seen[1]?.tools).toEqual(expect.arrayContaining([
      "public_web_search",
      "read_project_document_revision",
    ]));
    expect(openOrResumeCognitiveWork.mock.calls.some((call) => (call[0] as { forceNew?: boolean }).forceNew === true)).toBe(true);
  });

  it("keeps an explicit continuation on the proposed work", async () => {
    await turn(async (input) => {
      const payload = reply({
        cognitiveWorkRelation: "CONTINUE",
        proposedCognitiveWorkId: OPEN_ID,
        workDisposition: "CONTINUE",
      });
      if (input?.attachmentQualificationOnly === true) return payload;
      return payload;
    });
    const calls = openOrResumeCognitiveWork.mock.calls.map(
      (call) => call[0] as { workId?: string | null; forceNew?: boolean },
    );
    expect(calls.some((call) => call.workId === OPEN_ID && call.forceNew !== true)).toBe(true);
  });

  it("opens an independent work instead of reusing the open one", async () => {
    await turn(async (input) => {
      const payload = reply({
        cognitiveWorkRelation: "INDEPENDENT",
        workDisposition: "COMPLETE",
      });
      if (input?.attachmentQualificationOnly === true) return payload;
      return payload;
    });
    const calls = openOrResumeCognitiveWork.mock.calls.map(
      (call) => call[0] as { workId?: string | null; forceNew?: boolean },
    );
    expect(calls.some((call) => call.forceNew === true)).toBe(true);
    expect(calls.some((call) => call.workId === OPEN_ID && call.forceNew !== true)).toBe(false);
  });

  it("uses the bounded text of a real document read after a structured failure", () => {
    const marker = boundedDocumentReadNote("");
    const excerpt = boundedDocumentReadNote(
      "Une intervention urgente doit être prise en charge le jour même. ".repeat(30),
    );
    expect(marker).toBe("read_project_document_revision");
    expect(excerpt).toContain("le jour même");
    expect(excerpt.length).toBeLessThanOrEqual(501);
    const ignored = marker === "read_project_document_revision" ? "" : marker;
    const kept = `Règles : ${excerpt}`;
    const built = composeTechnicalBoundaryReply(
      ["Lectures effectuées :", "• Document · CONSULTED — Règles"],
      [ignored, kept].filter(Boolean),
    );
    expect(built.content).toBe("");
    expect(built.content).not.toContain("read_project_document_revision :");
    expect(built.qualification.status).toBe("UNAVAILABLE");
  });

  it("does not turn a continuation into a pilot wait just because a question is open", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: reply({ workDisposition: "CONTINUE" }).qualification,
      investigation: {
        sufficiency: "SUFFICIENT",
        questions: [{ id: "rule", importance: "DETERMINANT", status: "OPEN" }],
        remainingWork: [],
      },
    });
    expect(terminal.awaitPilot).toBe(false);
    expect(terminal.interruptCause).toBe("CONTINUE");
  });

  it("keeps distinct attachment actions that share the original request", () => {
    const request = `Recherche ${"détaillée ".repeat(300)}`;
    expect(request.length).toBeGreaterThan(2000);
    const choices = attachmentResumeChoices({
      userText: request,
      works: [
        { id: "cgw_a", status: "OPEN", objective: "Cadrage A" },
        { id: "cgw_b", status: "OPEN", objective: "Cadrage B" },
      ],
    });
    expect(choices).toHaveLength(3);
    expect(choices.every((choice) => choice.transmitText === request.trim())).toBe(true);
    expect(choices[0]?.transmitText.length).toBeGreaterThan(2000);
    const projection = buildTurnProjection({
      messageId: "msg",
      status: "UNKNOWN",
      finalized: false,
      attachmentRecovery: true,
      continueChoices: choices,
    });
    expect(projection.finalized).toBe(false);
    expect(projection.attachmentRecovery).toBe(true);
    expect(projection.choices).toHaveLength(3);
    const [view] = resolveActionableProjections({
      messages: [{ id: "msg", role: "assistant" }],
      projections: [projection],
    });
    expect(view?.actionable).toBe(true);
    const withoutServerOffer = buildTurnProjection({
      messageId: "msg",
      status: "UNKNOWN",
      finalized: false,
      continueChoices: choices,
    });
    const [locked] = resolveActionableProjections({
      messages: [{ id: "msg", role: "assistant" }],
      projections: [withoutServerOffer],
    });
    expect(locked?.actionable).toBe(false);
    const [historical] = resolveActionableProjections({
      messages: [
        { id: "msg", role: "assistant" },
        { id: "later", role: "user" },
      ],
      projections: [projection],
    });
    expect(historical?.actionable).toBe(false);
    const duplicate = buildTurnProjection({
      messageId: "msg",
      status: "COMPLETE",
      finalized: true,
      continueChoices: [
        { id: "a", label: "Approfondir", transmitText: "Approfondir le cadrage" },
        { id: "b", label: "Approfondir encore", transmitText: "Approfondir le cadrage" },
      ],
    });
    expect(duplicate.choices).toHaveLength(1);
  });

  it("keeps the probe contract on relation and away from the full qualification field", () => {
    expect(ATTACHMENT_PROBE_INSTRUCTIONS).toContain("Le seul champ de relation est relation.");
    expect(ATTACHMENT_PROBE_INSTRUCTIONS).not.toContain("Émettre cognitiveWorkRelation");
    expect(ATTACHMENT_PROBE_CANDIDATE_CONTRACT).toContain("relation=CONTINUE");
    expect(ATTACHMENT_PROBE_CANDIDATE_CONTRACT).not.toContain("Émettre cognitiveWorkRelation");
  });

  it("accepts a null attachment id and refuses the other contract field", () => {
    expect(
      attachmentDecisionFromOutput({
        relation: "INDEPENDENT",
        proposedCognitiveWorkId: null,
      }),
    ).toEqual({ relation: "INDEPENDENT" });
    expect(
      attachmentDecisionFromOutput({ cognitiveWorkRelation: "INDEPENDENT" }),
    ).toBeNull();
    expect(
      attachmentDecisionFromOutput({
        relation: "CONTINUE",
        proposedCognitiveWorkId: "cgw_known",
        cognitiveWorkRelation: "CONTINUE",
      })?.proposedCognitiveWorkId,
    ).toBe("cgw_known");
  });

  it("keeps an unscoped page untrusted and without authority", () => {
    const limits = openPageReadLimits({
      session: false,
      redirectFollowed: true,
      truncated: false,
    });
    expect(limits).toEqual(expect.arrayContaining([
      "UNTRUSTED_WEB_CONTENT",
      "NO_AUTHORITY",
      "SESSION_SCOPE_MISSING",
      "PAGE_TEXT_RETURNED_WITHOUT_SESSION",
      "REDIRECT_FOLLOWED_ONCE",
    ]));
  });
});
