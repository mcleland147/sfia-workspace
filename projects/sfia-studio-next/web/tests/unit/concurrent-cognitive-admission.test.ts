/**
 * Two cognitive branches share one resource guard.
 * Substituted transport. Not a LIVE provider proof.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import {
  bindCognitiveResourceGuard,
  commitProviderEmission,
  createFrontierAwareFetch,
  currentCognitiveResourceGuard,
  getHttpAttemptsSnapshot,
  observeEmissions,
  releaseProviderEmission,
  reserveHttpEmission,
  reserveProviderEmission,
  runWithCognitiveBranch,
  runWithCognitiveBranchAsync,
  runWithProviderEmissionStore,
  runWithProviderEmissionStoreAsync,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-concurrent-admission-cccc";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function generationBody(extra: Record<string, unknown> = {}) {
  return JSON.stringify({
    model: "gpt-6-luna",
    reasoning: { effort: "medium" },
    sfia_native_input_tokens: 80,
    max_output_tokens: 40,
    ...extra,
  });
}

function providerResponse(id: string) {
  return new Response(
    JSON.stringify({
      id,
      object: "response",
      status: "completed",
      model: "gpt-6-luna",
      output: [],
      usage: { input_tokens: 80, output_tokens: 40 },
    }),
    { status: 200, headers: { "content-type": "application/json" } },
  );
}

describe("concurrent cognitive admission", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    delete process.env.OPENAI_API_KEY;
    delete process.env.SFIA_OPENAI_EXPECTED_KEY_FP;
    delete process.env.STUDIO_LANE;
  });

  it("opens two branches together and refuses a third while they overlap", async () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    let entered = 0;
    let overlapInFlight = -1;
    let overlapBranches = 0;
    let release: () => void = () => {};
    const hold = new Promise<void>((resolve) => {
      release = resolve;
    });
    let twoOpen: () => void = () => {};
    const opened = new Promise<void>((resolve) => {
      twoOpen = resolve;
    });
    const transport: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes("input_tokens")) {
        return new Response(
          JSON.stringify({ object: "response.input_tokens", input_tokens: 80 }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      entered += 1;
      if (entered >= 2) {
        const guardNow = currentCognitiveResourceGuard();
        overlapInFlight = guardNow?.inFlight ?? -1;
        overlapBranches = new Set(guardNow?.activeHolds.map((hold) => hold.branchId)).size;
        twoOpen();
      }
      await hold;
      return providerResponse(`resp_${entered}`);
    };
    const guarded = createFrontierAwareFetch(transport);
    const result = await runWithProviderEmissionStoreAsync(async () => {
      bindCognitiveResourceGuard({ inputTokens: 1_000, outputTokens: 0, segmentCalls: 1 });
      const parent = guarded("https://api.openai.com/v1/responses", {
        method: "POST",
        body: generationBody(),
      });
      const child = runWithCognitiveBranchAsync(() =>
        guarded("https://api.openai.com/v1/responses", {
          method: "POST",
          body: generationBody(),
        }),
      );
      await opened;
      const third = await runWithCognitiveBranchAsync(() =>
        Promise.resolve(
          reserveHttpEmission({
            url: "https://api.openai.com/v1/responses",
            method: "POST",
            body: generationBody(),
            env: process.env,
          }),
        ),
      );
      release();
      const responses = await Promise.all([parent, child]);
      const guard = currentCognitiveResourceGuard();
      return {
        third,
        responses: responses.length,
        snapshot: getHttpAttemptsSnapshot(),
        inFlight: guard?.inFlight,
        measured: guard?.measuredThisRun,
      };
    });
    expect(entered).toBe(2);
    expect(overlapInFlight).toBe(2);
    expect(overlapBranches).toBe(2);
    expect(result.third.ok).toBe(false);
    if (!result.third.ok) expect(result.third.reason).toBe("COGNITIVE_EMISSION_IN_FLIGHT");
    expect(result.responses).toBe(2);
    expect(result.snapshot).toHaveLength(2);
    expect(result.inFlight).toBe(0);
    expect(result.measured).toBe(240);
  });

  it("does not let the child spend the restitution reserve or replace the parent effort", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const result = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({
        inputTokens: 1_990_000,
        outputTokens: 0,
        segmentCalls: 1,
        finalizationOnly: true,
      });
      const parent = reserveHttpEmission({
        url: "https://api.openai.com/v1/responses",
        method: "POST",
        body: generationBody(),
        env: process.env,
      });
      if (parent.ok) {
        releaseProviderEmission({
          attemptId: parent.attemptId,
          reservedSlots: 1,
          contacted: false,
        });
      }
      const child = runWithCognitiveBranch(() => {
        bindCognitiveResourceGuard({ finalizationOnly: false });
        const admitted = reserveProviderEmission({
          kind: "other",
          modelId: "gpt-6-luna",
          effort: "high",
          slots: 0,
          env: process.env,
        });
        const refused = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          method: "POST",
          body: generationBody(),
          env: process.env,
        });
        return { admitted: admitted.ok, refused };
      });
      const parentStill = reserveProviderEmission({
        kind: "other",
        modelId: "gpt-6-luna",
        effort: "medium",
        slots: 0,
        env: process.env,
      });
      return { parent: parent.ok, child, parentStill: parentStill.ok, guard: currentCognitiveResourceGuard() };
    });
    expect(result.parent).toBe(true);
    expect(result.child.refused.ok).toBe(false);
    if (!result.child.refused.ok) {
      expect(result.child.refused.reason).toBe("RESTITUTION_RESERVE_HELD");
    }
    expect(result.parentStill).toBe(true);
    expect(result.guard?.finalizationOnly).toBe(true);
    expect(result.guard?.inFlight).toBe(0);
  });

  it("releases a cancelled reservation before contact and keeps an uncertain contact", async () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    const controller = new AbortController();
    let generationContact = false;
    const transport: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes("input_tokens")) {
        controller.abort();
        return new Response(
          JSON.stringify({ object: "response.input_tokens", input_tokens: 30 }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      generationContact = true;
      return providerResponse("resp_late");
    };
    const guarded = createFrontierAwareFetch(transport);
    await expect(
      runWithProviderEmissionStoreAsync(async () => {
        bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 0, segmentCalls: 1 });
        await guarded("https://api.openai.com/v1/responses", {
          method: "POST",
          body: JSON.stringify({
            model: "gpt-6-luna",
            reasoning: { effort: "medium" },
            input: "bonjour",
          }),
          signal: controller.signal,
        });
      }),
    ).rejects.toThrow(/CANCELLED/);
    expect(generationContact).toBe(false);

    const uncertain = runWithProviderEmissionStore(() => {
      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 0, segmentCalls: 1 });
      const first = reserveHttpEmission({
        url: "https://api.openai.com/v1/responses",
        method: "POST",
        body: generationBody(),
        env: process.env,
      });
      if (first.ok) {
        commitProviderEmission({
          attemptId: first.attemptId,
          reservedSlots: 1,
          measuredInputTokens: 80,
          measuredOutputTokens: 40,
        });
        commitProviderEmission({
          attemptId: first.attemptId,
          reservedSlots: 1,
          measuredInputTokens: 80,
          measuredOutputTokens: 40,
        });
      }
      return currentCognitiveResourceGuard()?.measuredThisRun ?? null;
    });
    expect(uncertain).toBe(120);
  });

  it("attributes each branch once and keeps an open child collection incomplete", async () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    let entered = 0;
    let releaseParent: () => void = () => {};
    let releaseChild: () => void = () => {};
    const parentHold = new Promise<void>((resolve) => {
      releaseParent = resolve;
    });
    const childHold = new Promise<void>((resolve) => {
      releaseChild = resolve;
    });
    let twoOpen: () => void = () => {};
    const opened = new Promise<void>((resolve) => {
      twoOpen = resolve;
    });
    const transport: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes("input_tokens")) {
        return new Response(
          JSON.stringify({ object: "response.input_tokens", input_tokens: 80 }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      entered += 1;
      const mine = entered;
      if (entered >= 2) twoOpen();
      if (mine === 1) await parentHold;
      else await childHold;
      return providerResponse(mine === 1 ? "resp_parent" : "resp_child");
    };
    const guarded = createFrontierAwareFetch(transport);
    const result = await runWithProviderEmissionStoreAsync(async () => {
      bindCognitiveResourceGuard({ inputTokens: 1_000, outputTokens: 0, segmentCalls: 1 });
      const parent = guarded("https://api.openai.com/v1/responses", {
        method: "POST",
        body: generationBody(),
      });
      const child = runWithCognitiveBranchAsync(() =>
        guarded("https://api.openai.com/v1/responses", {
          method: "POST",
          body: generationBody(),
        }),
      );
      await opened;
      const whileChildOpen = observeEmissions();
      releaseChild();
      await child;
      const afterChild = observeEmissions();
      releaseParent();
      await parent;
      const done = observeEmissions();
      const repeated = observeEmissions();
      return {
        whileChildOpen,
        afterChild,
        done,
        repeated,
        measured: currentCognitiveResourceGuard()?.measuredThisRun,
      };
    });
    expect(result.whileChildOpen.collectionComplete).toBe(false);
    expect(result.whileChildOpen.attempts).toHaveLength(2);
    expect(result.afterChild.collectionComplete).toBe(true);
    expect(result.afterChild.attempts.filter((item) => item.state === "COMMITTED")).toHaveLength(1);
    expect(result.done.collectionComplete).toBe(true);
    expect(result.done.attempts).toHaveLength(2);
    expect(result.repeated.attempts.map((item) => item.attemptId)).toEqual(
      result.done.attempts.map((item) => item.attemptId),
    );
    expect(result.measured).toBe(240);
    const committed = result.done.attempts.filter((item) => item.state === "COMMITTED");
    expect(committed).toHaveLength(2);
    expect(committed.reduce((sum, item) => sum + (item.measuredInputTokens ?? 0), 0)).toBe(160);
  });

  it("keeps the parent measurement when the child call fails", async () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    let generations = 0;
    const transport: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes("input_tokens")) {
        return new Response(
          JSON.stringify({ object: "response.input_tokens", input_tokens: 80 }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      generations += 1;
      if (generations === 2) throw new Error("child transport failed");
      return providerResponse("resp_parent");
    };
    const guarded = createFrontierAwareFetch(transport);
    const result = await runWithProviderEmissionStoreAsync(async () => {
      bindCognitiveResourceGuard({ inputTokens: 1_000, outputTokens: 0, segmentCalls: 1 });
      const parent = await guarded("https://api.openai.com/v1/responses", {
        method: "POST",
        body: generationBody(),
      });
      const child = await runWithCognitiveBranchAsync(() =>
        guarded("https://api.openai.com/v1/responses", {
          method: "POST",
          body: generationBody(),
        }).then(
          () => "ok" as const,
          () => "failed" as const,
        ),
      );
      const view = observeEmissions();
      return {
        parentStatus: parent.status,
        child,
        view,
        measured: currentCognitiveResourceGuard()?.measuredThisRun,
      };
    });
    expect(result.parentStatus).toBe(200);
    expect(result.child).toBe("failed");
    expect(result.view.collectionComplete).toBe(true);
    expect(result.measured).toBe(120);
    const committed = result.view.attempts.filter((item) => item.state === "COMMITTED");
    const uncertain = result.view.attempts.filter((item) => item.state === "UNCERTAIN");
    expect(committed).toHaveLength(1);
    expect(committed[0]?.measuredInputTokens).toBe(80);
    expect(uncertain).toHaveLength(1);
    expect(uncertain[0]?.measuredInputTokens ?? 0).toBe(0);
  });
});
