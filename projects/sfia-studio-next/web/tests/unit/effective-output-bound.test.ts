import { describe, expect, it } from "vitest";
import {
  effectiveResponsesOutputBound,
  type CognitiveResourceGuard,
} from "@/domains/conversation/provider-emission-frontier";

function guard(committed: number): CognitiveResourceGuard {
  return {
    committedTokens: committed,
    measuredThisRun: 0,
    inFlight: 0,
    activeHolds: [],
    sharedAttempts: [],
    openChildScopes: 0,
    uncertainTokens: 0,
    durableHoldsApplied: false,
    unknownUnreconciled: false,
    partialUnreconciled: false,
    restitutionSpent: false,
    finalizationOnly: false,
    reevalNoted: false,
    maxTokens: 2_000_000,
    reevalTokens: 1_000_000,
    maxSegments: 120,
    reserve: 12_000,
    segmentCalls: 1,
  };
}

describe("effective Responses output bound", () => {
  it("uses the catalog output maximum when the envelope is wide open", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 36,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 128_000 });
  });

  it("uses the envelope residual when it is tighter than the catalog", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 1_000,
      explicitOutput: null,
      guard: guard(1_970_000),
    });
    expect(decided).toEqual({ ok: true, tokens: 16_999 });
  });

  it("keeps an explicit bound that is already lower", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 36,
      explicitOutput: 4_000,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 4_000 });
  });

  it("does not raise an explicit bound above the catalog", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6.1-terra",
      nativeInput: 36,
      explicitOutput: 200_000,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 128_000 });
  });

  it("uses the context window when input leaves less room than the output maximum", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 1_040_000,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 10_000 });
  });

  it("refuses a Sol input above the declared native input maximum", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6.2-sol",
      nativeInput: 923_000,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: false, reason: "COGNITIVE_INPUT_ABOVE_DECLARED" });
  });

  it("refuses an unknown model instead of inventing a fallback", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-unknown",
      nativeInput: 36,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: false, reason: "COGNITIVE_MODEL_UNKNOWN" });
  });

  it("holds the reserve when the residual cannot fund an output", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 36,
      explicitOutput: null,
      guard: guard(1_990_000),
    });
    expect(decided).toEqual({ ok: false, reason: "RESTITUTION_RESERVE_HELD" });
  });

  it("lets a final restitution spend the reserve without crossing 2M", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 36,
      explicitOutput: null,
      guard: { ...guard(1_990_000), finalizationOnly: true },
    });
    expect(decided.ok).toBe(true);
  });
});
