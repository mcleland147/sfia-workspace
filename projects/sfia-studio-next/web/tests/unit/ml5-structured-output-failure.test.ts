/**
 * AtelierFlux anomaly 04 — real Agents SDK final-output boundary.
 * The model is in-process. No network and no historical payload.
 */
import { describe, expect, it } from "vitest";
import { Agent, run, setTracingDisabled } from "@openai/agents";
import {
  bindLiveStructuredOutputGuard,
  SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
} from "@/domains/conversation/nora-adapter";
import {
  LIVE_PROSE_HARD_MAX,
  NoraTurnQualificationLiveOutputSchema,
  prepareLiveStructuredOutput,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import { terminalObjectiveActivity } from "@/domains/conversation/activity-projection";
import {
  isTechnicalQualificationFailure,
} from "@/domains/conversation/run-nora-cognitive-turn";
import { restoreWorkAfterTechnicalFailure } from "@/domains/conversation/cognitive-conductor-terminal";
import { summarizeFailedEmissionUsage } from "@/domains/conversation/provider-emission-frontier";
import type { HttpAttemptSnapshot } from "@/domains/conversation/provider-emission-frontier";

setTracingDisabled(true);

function validBody(extra: Record<string, unknown> = {}) {
  return JSON.stringify({
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    replyDraft: "Réponse courte.",
    cognitiveWorkRelation: "CONTINUE",
    workDisposition: "AWAIT_PILOT",
    ...extra,
  });
}

function modelReturning(text: string) {
  return {
    async getResponse() {
      return {
        usage: {
          requests: 1,
          inputTokens: 11,
          outputTokens: 7,
          totalTokens: 18,
          inputTokensDetails: [],
          outputTokensDetails: [],
        },
        output: [
          {
            type: "message",
            role: "assistant",
            status: "completed",
            content: [{ type: "output_text", text }],
          },
        ],
      };
    },
    async *getStreamedResponse() {
      yield* [];
    },
  };
}

async function runGuarded(text: string) {
  const agent = new Agent({
    name: "Nora",
    instructions: "Réponds par l'objet de qualification.",
    model: modelReturning(text) as never,
    outputType: NoraTurnQualificationLiveOutputSchema,
    tools: [],
  });
  const capture = bindLiveStructuredOutputGuard(agent);
  try {
    const result = await run(agent, "message pilote", { maxTurns: 2 });
    return { ok: true as const, result, capture, error: null };
  } catch (error) {
    return { ok: false as const, result: null, capture, error };
  }
}

describe("structured output failure boundary", () => {
  it("accepts a valid qualification through the SDK", async () => {
    const outcome = await runGuarded(validBody());
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.locallyValid).toBe(true);
    expect(outcome.capture.recoveredLocallyValid).toBe(false);
  });

  it("keeps the reply when the qualification status is unusable", async () => {
    const outcome = await runGuarded(validBody({ status: 4 }));
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.path).toBe("status");
    expect(outcome.capture.recoveredLocallyValid).toBe(true);
    const output = outcome.result?.finalOutput as { replyDraft?: string; intents?: unknown[] };
    expect(output.replyDraft).toContain("Réponse");
    expect(output.intents).toEqual([]);
  });

  it("still rejects a final output that has no reply", async () => {
    const outcome = await runGuarded(validBody({ replyDraft: 4 }));
    expect(outcome.ok).toBe(false);
    expect(outcome.error).toBeInstanceOf(Error);
  });

  it("keeps a qualification when the provider schema sends a null assessment", async () => {
    const outcome = await runGuarded(
      validBody({
        preparationAssessment: null,
        preparationAssessmentExplanation: "Appréciation non retenue.",
      }),
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.detachedAssessment).toBe(true);
    expect(outcome.capture.recoveredLocallyValid).toBe(false);
    const output = outcome.result?.finalOutput as {
      preparationAssessment?: string;
      preparationAssessmentExplanation?: string;
      cognitiveWorkRelation?: string;
    };
    expect(output.preparationAssessment).toBeUndefined();
    expect(output.preparationAssessmentExplanation).toBeUndefined();
    expect(output.cognitiveWorkRelation).toBe("CONTINUE");
  });

  it("omits an assessment outside the enum without inventing a label", async () => {
    const outcome = await runGuarded(
      validBody({ preparationAssessment: "NOT_AN_ENUM" }),
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.detachedAssessment).toBe(true);
    const output = outcome.result?.finalOutput as { preparationAssessment?: string };
    expect(output.preparationAssessment).toBeUndefined();
  });

  it("preserves an admitted preparation assessment", async () => {
    const outcome = await runGuarded(
      validBody({ preparationAssessment: "BASE_SUFFICIENTE" }),
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.detachedAssessment).toBe(false);
    const output = outcome.result?.finalOutput as { preparationAssessment?: string };
    expect(output.preparationAssessment).toBe("BASE_SUFFICIENTE");
  });

  it("keeps the reply when status is invalid even if an assessment was detached", async () => {
    const outcome = await runGuarded(
      validBody({ preparationAssessment: null, status: 4 }),
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.path).toBe("status");
    expect(outcome.capture.recoveredLocallyValid).toBe(true);
  });

  it("does not let a non-string preparation title fail the qualification", async () => {
    const outcome = await runGuarded(
      validBody({ suggestedPreparationTitle: 12 }),
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.detachedTitle).toBe(true);
  });

  it("still refuses an effect intent the canonical validator rejects", () => {
    const parsed = NoraTurnQualificationLiveOutputSchema.parse(
      JSON.parse(
        validBody({
          intents: [
            {
              id: "i1",
              capabilityId: "d6.human_decision",
              mode: "REQUEST_EFFECT",
              parameters: {},
            },
          ],
        }),
      ),
    );
    const verdict = validateNoraTurnQualification(parsed);
    expect(verdict.ok).toBe(true);
    if (verdict.ok) {
      expect(verdict.value.intentAdmissionRefusals?.[0]?.reason).toBe(
        "PILOTAGE_OPERATION_REQUIRED:i1",
      );
      expect(verdict.value.intents[0]?.id).toBe("i1");
    }
  });

  it("does not treat a completed qualification as a technical failure", () => {
    expect(
      isTechnicalQualificationFailure({
        status: "COMPLETE",
        qualification: { status: "QUALIFIED" },
      }),
    ).toBe(false);
    expect(
      isTechnicalQualificationFailure({
        status: "UNKNOWN",
        qualification: { status: "UNAVAILABLE" },
      }),
    ).toBe(true);
  });

  it("maps an unknown reply to an uncertain activity line", () => {
    expect(
      terminalObjectiveActivity({
        replyStatus: "UNKNOWN",
        suspended: false,
        suspendReason: null,
      }),
    ).toEqual({
      nature: "UNCERTAIN",
      status: "UNKNOWN",
      summary: "Résultat du tour inconnu",
    });
    expect(
      terminalObjectiveActivity({
        replyStatus: "COMPLETE",
        suspended: false,
        suspendReason: null,
      }).nature,
    ).toBe("COMPLETED");
  });

  it("restores an open work instead of completing it", () => {
    expect(
      restoreWorkAfterTechnicalFailure({
        status: "OPEN",
        interruptCause: "AWAIT_PILOT",
        createdThisTurn: false,
      }),
    ).toEqual({ status: "OPEN", interruptCause: "AWAIT_PILOT" });
  });

  it("keeps unknown consumption unknown and sums only complete measurements", () => {
    const base = {
      state: "COMMITTED" as const,
      campaignId: null,
      modelHint: "gpt-6.1-terra",
      urlHost: "api.openai.com",
      providerResponseId: null,
      measuredCachedInputTokens: null,
      measuredReasoningTokens: null,
    };
    const unknown: HttpAttemptSnapshot = {
      ...base,
      attemptId: "att_unknown",
      kind: "http.responses",
      usageState: "ABSENT",
      measuredInputTokens: null,
      measuredOutputTokens: null,
      measuredTotalTokens: null,
    };
    expect(summarizeFailedEmissionUsage([unknown])).toEqual({
      emitted: true,
      contact: "COMMITTED",
      measured: null,
    });
    const measured: HttpAttemptSnapshot = {
      ...base,
      attemptId: "att_measured",
      kind: "http.responses",
      usageState: "MEASURED",
      measuredInputTokens: 20,
      measuredOutputTokens: 5,
      measuredTotalTokens: 25,
      measuredCachedInputTokens: 4,
      measuredReasoningTokens: 1,
    };
    expect(summarizeFailedEmissionUsage([measured]).measured).toMatchObject({
      inputTokens: 20,
      outputTokens: 5,
      totalTokens: 25,
      providerRequests: 1,
    });
    expect(summarizeFailedEmissionUsage([])).toEqual({
      emitted: false,
      contact: "NONE",
      measured: null,
    });
    const uncertain: HttpAttemptSnapshot = {
      ...unknown,
      attemptId: "att_uncertain",
      state: "UNCERTAIN",
    };
    expect(summarizeFailedEmissionUsage([uncertain]).contact).toBe("UNCERTAIN");
    expect(summarizeFailedEmissionUsage([measured, uncertain]).contact).toBe("UNCERTAIN");
    expect(summarizeFailedEmissionUsage([measured, uncertain]).measured).toBeNull();
    const released: HttpAttemptSnapshot = { ...measured, state: "RELEASED" };
    expect(summarizeFailedEmissionUsage([released])).toEqual({
      emitted: false,
      contact: "NONE",
      measured: null,
    });
    const counted: HttpAttemptSnapshot = {
      ...measured,
      attemptId: "att_count",
      kind: "http.input_tokens_count",
    };
    expect(summarizeFailedEmissionUsage([counted])).toEqual({
      emitted: false,
      contact: "NONE",
      measured: null,
    });
  });

  it("recovers a locally valid qualification when the SDK rejects it", () => {
    const agent = {
      processFinalOutput(_output: string): unknown {
        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
      },
    };
    const capture = bindLiveStructuredOutputGuard(agent);
    const value = agent.processFinalOutput(validBody());
    expect(capture.recoveredLocallyValid).toBe(true);
    expect(capture.rule).toBe("sdk_rejected_locally_valid");
    expect(validateNoraTurnQualification(value).ok).toBe(true);

    const refusing = {
      processFinalOutput(_output: string): unknown {
        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
      },
    };
    const refused = bindLiveStructuredOutputGuard(refusing);
    const recoveredReply = refusing.processFinalOutput(validBody({ status: 4 }));
    expect(refused.recoveredLocallyValid).toBe(true);
    expect(validateNoraTurnQualification(recoveredReply).ok).toBe(true);
    expect(() => refusing.processFinalOutput(validBody({ replyDraft: 4 }))).toThrow(
      SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
    );
  });

  it("trims sourceEvidence cardinality before schema validation", () => {
    const items = Array.from({ length: 9 }, (_, index) => `proof-${index}`);
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: "ok",
      cognitiveWorkRelation: "INDEPENDENT",
      workDisposition: "AWAIT_PILOT",
      sourceEvidence: items,
      intents: [
        {
          id: "i1",
          capabilityId: "d4.create_document",
          mode: "REQUEST_EFFECT",
          summary: "Créer",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: items,
        },
      ],
    });
    expect(prepared.adjusted).toBe(true);
    const record = prepared.value as { sourceEvidence?: string[]; intents?: Array<{ sourceEvidence?: string[] }> };
    expect(record.sourceEvidence).toHaveLength(8);
    expect(record.intents?.[0]?.sourceEvidence).toHaveLength(8);
    expect(validateNoraTurnQualification(prepared.value).ok).toBe(true);
  });

  it("drops invalid sourceEvidence types without fabricating proof text", () => {
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: "ok",
      cognitiveWorkRelation: "INDEPENDENT",
      workDisposition: "AWAIT_PILOT",
      intents: [
        {
          id: "i1",
          capabilityId: "d4.create_document",
          mode: "REQUEST_EFFECT",
          summary: "Créer",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: ["valid", 42, "also-valid"],
        },
      ],
    });
    expect(prepared.adjusted).toBe(true);
    expect(
      (prepared.value as { intents?: Array<{ sourceEvidence?: string[] }> }).intents?.[0]
        ?.sourceEvidence,
    ).toEqual(["valid", "also-valid"]);
    expect(validateNoraTurnQualification(prepared.value).ok).toBe(true);
  });

  it("trims oversize sourceEvidence before schema validation", () => {
    const long = "x".repeat(LIVE_PROSE_HARD_MAX + 400);
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: "ok",
      cognitiveWorkRelation: "INDEPENDENT",
      workDisposition: "AWAIT_PILOT",
      sourceEvidence: [long],
      intents: [
        {
          id: "i1",
          capabilityId: "d4.create_document",
          mode: "REQUEST_EFFECT",
          summary: "Créer",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: [long],
        },
      ],
    });
    expect(prepared.adjusted).toBe(true);
    const record = prepared.value as { sourceEvidence?: string[]; intents?: Array<{ sourceEvidence?: string[] }> };
    expect(record.sourceEvidence?.[0]?.length).toBe(LIVE_PROSE_HARD_MAX);
    expect(record.intents?.[0]?.sourceEvidence?.[0]?.length).toBe(LIVE_PROSE_HARD_MAX);
    expect(validateNoraTurnQualification(prepared.value).ok).toBe(true);
  });
});
