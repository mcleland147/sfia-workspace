import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import {
  maxTurnsForPolicy,
  noteSubstitutedProviderTransport,
} from "@/domains/conversation/cognitive-policy";
import type { CognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { carryUnconsumedProbeResources } from "@/domains/conversation/run-nora-cognitive-turn";
import {
  beginCampaignEnvelope,
  bindCognitiveResourceGuard,
  commitProviderEmission,
  currentCognitiveResourceGuard,
  markProviderEmissionUncertain,
  releaseProviderEmission,
  reserveHttpEmission,
  runWithProviderEmissionStore,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-cognitive-guard-bbbbbbbbbbbb";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function reserve(
  env: NodeJS.ProcessEnv,
  body: Record<string, unknown> = {},
) {
  return reserveHttpEmission({
    url: "https://api.openai.com/v1/responses",
    method: "POST",
    body: JSON.stringify({
      model: "gpt-6-luna",
      reasoning: { effort: "medium" },
      sfia_native_input_tokens: 80,
      max_output_tokens: 40,
      ...body,
    }),
    env,
  });
}

describe("experimental SDK turn ceiling", () => {
  const policy = {
    budgets: { maxProviderCalls: 8 },
  } as CognitivePolicy;

  afterEach(() => {
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    noteSubstitutedProviderTransport(false);
  });

  it("keeps the historical ceiling unless 32 is confined to a substituted transport", () => {
    expect(maxTurnsForPolicy(policy)).toBe(8);
    process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS = "32";
    expect(maxTurnsForPolicy(policy)).toBe(8);
    noteSubstitutedProviderTransport(true);
    expect(maxTurnsForPolicy(policy)).toBe(32);
    noteSubstitutedProviderTransport(false);
    expect(maxTurnsForPolicy(policy)).toBe(8);
  });
});

describe("cognitive resource guard on the operational emission path", () => {
  const prev = {
    lane: process.env.STUDIO_LANE,
    key: process.env.OPENAI_API_KEY,
    fp: process.env.SFIA_OPENAI_EXPECTED_KEY_FP,
  };

  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    if (prev.lane === undefined) delete process.env.STUDIO_LANE;
    else process.env.STUDIO_LANE = prev.lane;
    if (prev.key === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = prev.key;
    if (prev.fp === undefined) delete process.env.SFIA_OPENAI_EXPECTED_KEY_FP;
    else process.env.SFIA_OPENAI_EXPECTED_KEY_FP = prev.fp;
  });

  it("refuses a new emission once the historical 2M ceiling is already consumed", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({
        inputTokens: 2_000_000,
        outputTokens: 0,
        segmentCalls: 3,
      });
      return reserve(process.env);
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("GLOBAL_TOKEN_BUDGET_EXHAUSTED");
  });

  it("holds the restitution reserve instead of spending it on another emission", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({
        inputTokens: 1_990_000,
        outputTokens: 0,
        segmentCalls: 2,
      });
      const refused = reserve(process.env);
      return { refused, guard: currentCognitiveResourceGuard() };
    });
    expect(result.refused.ok).toBe(false);
    if (!result.refused.ok) expect(result.refused.reason).toBe("RESTITUTION_RESERVE_HELD");
    expect(result.guard?.reevalNoted).toBe(true);
    expect(result.guard?.measuredThisRun).toBe(0);
  });

  it("keeps the 120 segment ceiling without converting it into requests", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({
        inputTokens: 10,
        outputTokens: 10,
        segmentCalls: 120,
      });
      return reserve(process.env);
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("GLOBAL_SEGMENT_BUDGET_EXHAUSTED");
  });

  it("does not treat an unmeasured commit as zero, and blocks the next emission", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 20, segmentCalls: 1 });
      const first = reserve(process.env);
      if (first.ok) {
        commitProviderEmission({
          attemptId: first.attemptId,
          reservedSlots: 1,
        });
      }
      return { first, second: reserve(process.env), guard: currentCognitiveResourceGuard() };
    });
    expect(result.first.ok).toBe(true);
    expect(result.second.ok).toBe(false);
    if (!result.second.ok) expect(result.second.reason).toBe("COGNITIVE_USAGE_UNKNOWN");
    expect(result.guard?.measuredThisRun).toBe(0);
  });

  it("treats a one-sided measure as partial and keeps it across a rebind", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 0, segmentCalls: 1 });
      const first = reserve(process.env);
      if (first.ok) {
        commitProviderEmission({
          attemptId: first.attemptId,
          reservedSlots: 1,
          measuredInputTokens: 40,
        });
      }
      bindCognitiveResourceGuard({ inputTokens: 200, outputTokens: 0, segmentCalls: 1 });
      return { second: reserve(process.env), guard: currentCognitiveResourceGuard() };
    });
    expect(result.second.ok).toBe(false);
    if (!result.second.ok) expect(result.second.reason).toBe("COGNITIVE_USAGE_PARTIAL");
    expect(result.guard?.measuredThisRun).toBe(40);
    expect(result.guard?.committedTokens).toBe(200);
  });

  it("refuses a generation whose size is not opposably bounded", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 20, segmentCalls: 1 });
      const missing = reserveHttpEmission({
        url: "https://api.openai.com/v1/responses",
        method: "POST",
        body: JSON.stringify({
          model: "gpt-6-luna",
          reasoning: { effort: "medium" },
          sfia_estimated_input_tokens: 500,
          max_output_tokens: 40,
        }),
        env: process.env,
      });
      return { missing, guard: currentCognitiveResourceGuard() };
    });
    expect(result.missing.ok).toBe(false);
    if (!result.missing.ok) {
      expect(result.missing.reason).toBe("COGNITIVE_BOUNDS_UNAVAILABLE");
    }
    expect(result.guard?.inFlight).toBe(0);
  });

  it("holds the reserve when the predicted emission would enter it", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({
        inputTokens: 1_970_000,
        outputTokens: 0,
        segmentCalls: 2,
      });
      const refused = reserve(process.env, {
        sfia_native_input_tokens: 15_000,
        max_output_tokens: 8_000,
      });
      return { refused, guard: currentCognitiveResourceGuard() };
    });
    expect(result.refused.ok).toBe(false);
    if (!result.refused.ok) expect(result.refused.reason).toBe("RESTITUTION_RESERVE_HELD");
    expect(result.guard?.inFlight).toBe(0);
  });

  it("does not let an input token count settle a generation slot", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 20, segmentCalls: 1 });
      const generation = reserve(process.env);
      const generationInFlight = currentCognitiveResourceGuard()?.inFlight ?? null;
      const count = reserveHttpEmission({
        kind: "http.input_tokens_count",
        url: "https://api.openai.com/v1/responses/input_tokens",
        method: "POST",
        body: JSON.stringify({ model: "gpt-6-luna", input: "bonjour" }),
        env: process.env,
        skipModelAdmission: true,
      });
      if (!count.ok || !generation.ok) {
        return { generationOk: generation.ok, countOk: count.ok };
      }
      const releasedCount = reserveHttpEmission({
        kind: "http.input_tokens_count",
        url: "https://api.openai.com/v1/responses/input_tokens",
        method: "POST",
        body: JSON.stringify({ model: "gpt-6-luna", input: "encore" }),
        env: process.env,
        skipModelAdmission: true,
      });
      if (releasedCount.ok) {
        releaseProviderEmission({
          attemptId: releasedCount.attemptId,
          reservedSlots: 1,
          contacted: false,
        });
      }
      const afterCountRelease = currentCognitiveResourceGuard()?.inFlight ?? null;
      commitProviderEmission({ attemptId: count.attemptId, reservedSlots: 1 });
      markProviderEmissionUncertain({ attemptId: count.attemptId });
      const afterCountCommit = currentCognitiveResourceGuard()?.inFlight ?? null;
      const unknown = currentCognitiveResourceGuard()?.unknownUnreconciled ?? null;
      releaseProviderEmission({
        attemptId: generation.attemptId,
        reservedSlots: 1,
        contacted: false,
      });
      return {
        generationOk: true,
        countOk: true,
        generationInFlight,
        afterCountRelease,
        afterCountCommit,
        unknown,
        afterGenerationRelease: currentCognitiveResourceGuard()?.inFlight ?? null,
      };
    });
    expect(result).toEqual({
      generationOk: true,
      countOk: true,
      generationInFlight: 1,
      afterCountRelease: 1,
      afterCountCommit: 1,
      unknown: false,
      afterGenerationRelease: 0,
    });
  });

  it("marks an uncertain generation as unknown and frees its slot", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 20, segmentCalls: 1 });
      const generation = reserve(process.env);
      if (generation.ok) markProviderEmissionUncertain({ attemptId: generation.attemptId });
      const second = reserve(process.env);
      return { second, guard: currentCognitiveResourceGuard() };
    });
    expect(result.second.ok).toBe(false);
    if (!result.second.ok) expect(result.second.reason).toBe("COGNITIVE_USAGE_UNKNOWN");
    expect(result.guard?.inFlight).toBe(0);
    expect(result.guard?.measuredThisRun).toBe(0);
  });

  it("does not leave an in-flight slot when the campaign refuses before contact", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      beginCampaignEnvelope({
        campaignId: "cognitive-guard-no-slot",
        required: true,
        maxHttpAttempts: 0,
        requireNativeInputBound: false,
      });
      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 20, segmentCalls: 1 });
      const refused = reserve(process.env);
      return { refused, guard: currentCognitiveResourceGuard() };
    });
    expect(result.refused.ok).toBe(false);
    expect(result.guard?.inFlight).toBe(0);
    expect(result.guard?.unknownUnreconciled).toBe(false);
  });
});

describe("probe consumption carried into the next guard", () => {
  it("adds a live probe once when it is not the segment reply", () => {
    const carried = carryUnconsumedProbeResources({
      workInputTokens: 1_000,
      workOutputTokens: 200,
      workSegmentCalls: 2,
      probeContacted: true,
      probeConsumed: false,
      probeInputTokens: 40,
      probeOutputTokens: 10,
    });
    expect(carried.inputTokens).toBe(1_040);
    expect(carried.outputTokens).toBe(210);
    expect(carried.addedInputTokens).toBe(40);
    expect(carried.unknownUnreconciled).toBe(false);
  });

  it("does not add a probe that is already the consumed reply", () => {
    const carried = carryUnconsumedProbeResources({
      workInputTokens: 1_000,
      workOutputTokens: 200,
      workSegmentCalls: 2,
      probeContacted: true,
      probeConsumed: true,
      probeInputTokens: 40,
      probeOutputTokens: 10,
    });
    expect(carried.inputTokens).toBe(1_000);
    expect(carried.addedInputTokens).toBe(0);
  });

  it("does not turn an unknown probe contact into zero", () => {
    const carried = carryUnconsumedProbeResources({
      workInputTokens: 1_000,
      workOutputTokens: 200,
      workSegmentCalls: 2,
      probeContacted: true,
      probeConsumed: false,
      probeInputTokens: null,
      probeOutputTokens: null,
    });
    expect(carried.inputTokens).toBe(1_000);
    expect(carried.unknownUnreconciled).toBe(true);
    expect(carried.addedInputTokens).toBe(0);
  });
});
