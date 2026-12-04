import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { maxTurnsForPolicy } from "@/domains/conversation/cognitive-policy";
import type { CognitivePolicy } from "@/domains/conversation/cognitive-policy";
import {
  bindCognitiveResourceGuard,
  commitProviderEmission,
  currentCognitiveResourceGuard,
  reserveHttpEmission,
  runWithProviderEmissionStore,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-cognitive-guard-bbbbbbbbbbbb";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function reserve(env: NodeJS.ProcessEnv) {
  return reserveHttpEmission({
    url: "https://api.openai.com/v1/responses",
    method: "POST",
    body: JSON.stringify({ model: "gpt-6-luna", reasoning: { effort: "medium" } }),
    env,
  });
}

describe("experimental SDK turn ceiling", () => {
  const policy = {
    budgets: { maxProviderCalls: 8 },
  } as CognitivePolicy;

  afterEach(() => {
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("keeps the historical ceiling unless the experimental value is exactly 32", () => {
    expect(maxTurnsForPolicy(policy)).toBe(8);
    process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS = "16";
    expect(maxTurnsForPolicy(policy)).toBe(8);
    process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS = "32";
    expect(maxTurnsForPolicy(policy)).toBe(32);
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
});
