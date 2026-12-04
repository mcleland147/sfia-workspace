import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  assertSdkInvocationAdmission,
  attachConfiguredLiveCampaignFromEnv,
  beginCampaignEnvelope,
  campaignHttpSlotsRemaining,
  assertDirectOpenAllowed,
  commitDirectOpen,
  commitProviderEmission,
  buildInputTokenCountPayload,
  conservativeBodyTokenEstimate,
  createFrontierAwareFetch,
  enableHttpMetaCaptureForTests,
  endProcessCampaign,
  getActiveCampaignEnvelope,
  getCampaignEnvelopeMetrics,
  getEmissionsObservedForTests,
  getFrontierAlsStore,
  getHttpAttempt,
  getHttpBodiesObservedForTests,
  HOSTED_BOUND_REQUIRES_MAX_TOOL_CALLS,
  inputCountPayloadFingerprint,
  ProviderEmissionRefusedError,
  releaseProviderEmission,
  reserveHttpEmission,
  runWithProviderEmissionStore,
  runWithProviderEmissionStoreAsync,
  suspendCampaignEnvelope,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-frontier-aaaaaaaaaaaaaaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const laneEnv = {
  STUDIO_LANE: "DEV",
  OPENAI_API_KEY: TEST_KEY,
  SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
} as unknown as NodeJS.ProcessEnv;

function withLaneEnv(fn: () => void | Promise<void>) {
  const prev: Record<string, string | undefined> = {};
  for (const k of Object.keys(laneEnv)) {
    prev[k] = process.env[k];
    process.env[k] = laneEnv[k as keyof typeof laneEnv] as string;
  }
  return Promise.resolve(fn()).finally(() => {
    for (const k of Object.keys(laneEnv)) {
      if (prev[k] === undefined) delete process.env[k];
      else process.env[k] = prev[k]!;
    }
  });
}

describe("S2/A — HTTP provider emission frontier", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("refuses N+1 HTTP emission when campaign max is N (oracle = substituted fetch)", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({ campaignId: "camp-http", maxHttpAttempts: 2, required: true });
      enableHttpMetaCaptureForTests();
      const calls: string[] = [];
      const fakeFetch = (async (input: RequestInfo | URL) => {
        calls.push(String(input));
        return new Response(JSON.stringify({ id: "resp", output: [] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const body = JSON.stringify({
          model: "gpt-6.1-terra",
          max_output_tokens: 100,
          reasoning: { effort: "medium" },
          sfia_estimated_input_tokens: 1000,
        });
        await gated("https://api.openai.com/v1/responses", { method: "POST", body });
        await gated("https://api.openai.com/v1/responses", { method: "POST", body });
        await expect(
          gated("https://api.openai.com/v1/responses", { method: "POST", body }),
        ).rejects.toBeInstanceOf(ProviderEmissionRefusedError);
      });
      expect(calls).toHaveLength(2);
      expect(getEmissionsObservedForTests()).toBe(2);
      expect(campaignHttpSlotsRemaining()).toBe(0);
      expect(getHttpBodiesObservedForTests()).toHaveLength(2);
      expect(getHttpBodiesObservedForTests()[0]?.model).toBe("gpt-6.1-terra");
    });
  });

  it("propagates SDK effort hint across ALS to HTTP (no ephemeral store loss)", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({ maxHttpAttempts: 1, required: true });
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        // Body without effort — must reuse ALS hint
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 50,
            sfia_estimated_input_tokens: 500,
          }),
        });
        expect(r.ok).toBe(true);
      });
    });
  });

  it("refuses payload effort that differs from admitted when not itself admitted", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({ maxHttpAttempts: 2, required: true });
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 50,
            reasoning: { effort: "xhigh" },
            sfia_estimated_input_tokens: 500,
          }),
        });
        expect(r.ok).toBe(false);
        if (r.ok) throw new Error("r");
        expect(r.reasonCode).toBe("MODEL_EFFORT_NOT_ADMITTED");
      });
    });
  });

  it("refuses campaign emission when output is unbounded without per-request ceiling", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 5,
        maxOutputTokens: 50_000,
        // no maxOutputTokensPerRequest → cannot reserve without payload bound
        required: true,
      });
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "campaign.probe",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            reasoning: { effort: "medium" },
            sfia_estimated_input_tokens: 100,
          }),
          effort: "medium",
        });
        expect(r.ok).toBe(false);
        if (r.ok) throw new Error("r");
        expect(r.reason).toContain("OUTPUT_UNBOUNDED");
      });
    });
  });

  it("reserves using campaign per-request output ceiling when payload omits max_output_tokens", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 5,
        maxOutputTokensPerRequest: 1000,
        required: true,
      });
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "campaign.probe",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            reasoning: { effort: "medium" },
            sfia_estimated_input_tokens: 100,
          }),
          effort: "medium",
        });
        expect(r.ok).toBe(true);
        if (!r.ok) throw new Error("r");
        expect(r.reservedOutputTokens).toBe(1000);
      });
    });
  });

  it("releases unused reservation so a later attempt can proceed", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({ maxHttpAttempts: 1, required: true });
      await withLaneEnv(() => {
        const a = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 10,
            sfia_estimated_input_tokens: 100,
          }),
          effort: "medium",
        });
        expect(a.ok).toBe(true);
        if (!a.ok) throw new Error("a");
        releaseProviderEmission({ ...a, contacted: false });
        expect(getHttpAttempt(a.attemptId)?.state).toBe("RELEASED");
        expect(campaignHttpSlotsRemaining()).toBe(1);
        const b = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 10,
            sfia_estimated_input_tokens: 100,
          }),
          effort: "medium",
        });
        expect(b.ok).toBe(true);
        if (!b.ok) throw new Error("b");
        commitProviderEmission(b);
        expect(getEmissionsObservedForTests()).toBe(1);
        releaseProviderEmission({ ...b, contacted: false });
        expect(getHttpAttempt(b.attemptId)?.state).toBe("COMMITTED");
      });
    });
  });

  it("blocks after suspend even if slots remain", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({ maxHttpAttempts: 5, required: true });
      suspendCampaignEnvelope("TEST_SUSPEND");
      await withLaneEnv(() => {
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 10,
            sfia_estimated_input_tokens: 100,
          }),
          effort: "medium",
        });
        expect(r.ok).toBe(false);
        if (r.ok) throw new Error("r");
        expect(r.reasonCode).toBe("CAMPAIGN_SUSPENDED");
        expect(getActiveCampaignEnvelope()?.suspendReason).toBe("TEST_SUSPEND");
      });
    });
  });

  it("refuses incorrect lane configuration before emission", () => {
    runWithProviderEmissionStore(() => {
      const r = reserveHttpEmission({
        url: "https://api.openai.com/v1/responses",
        body: JSON.stringify({ model: "gpt-6.1-terra", max_output_tokens: 10 }),
        effort: "medium",
        env: { STUDIO_LANE: "DEV" } as unknown as NodeJS.ProcessEnv,
      });
      expect(r.ok).toBe(false);
      if (r.ok) throw new Error("r");
      expect(r.reasonCode).toBe("LANE_GUARD_FAILED");
    });
  });

  it("fails closed when required campaign latch is active but ALS campaign is absent", () => {
    runWithProviderEmissionStore(() => {
      beginCampaignEnvelope({ campaignId: "camp-latch", maxHttpAttempts: 3, required: true });
    });
    // Outside ALS — latch still active
    const r = reserveHttpEmission({
      url: "https://api.openai.com/v1/responses",
      body: JSON.stringify({ model: "gpt-6.1-terra", max_output_tokens: 10 }),
      effort: "medium",
      env: laneEnv,
    });
    expect(r.ok).toBe(false);
    if (r.ok) throw new Error("r");
    expect(r.reasonCode).toBe("CAMPAIGN_REQUIRED_MISSING");
    __resetProviderEmissionFrontierForTests();
  });

  it("does not treat non-OpenAI URLs as provider emissions", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({ maxHttpAttempts: 1, required: true });
      let hit = 0;
      const fakeFetch = (async () => {
        hit += 1;
        return new Response("ok");
      }) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await gated("https://example.com/public");
      expect(hit).toBe(1);
      expect(getEmissionsObservedForTests()).toBe(0);
      expect(campaignHttpSlotsRemaining()).toBe(1);
    });
  });

  it("enforces maxDirectOpens on campaign and commits successful opens", () => {
    runWithProviderEmissionStore(() => {
      beginCampaignEnvelope({ maxDirectOpens: 1, required: true });
      expect(assertDirectOpenAllowed().ok).toBe(true);
      commitDirectOpen();
      expect(getActiveCampaignEnvelope()?.directOpensCommitted).toBe(1);
      const blocked = assertDirectOpenAllowed();
      expect(blocked.ok).toBe(false);
      if (blocked.ok) throw new Error("blocked");
      expect(blocked.reasonCode).toBe("CAMPAIGN_ENVELOPE_EXHAUSTED");
    });
  });

  it("reserves hosted search when web_search tool appears and maxHostedSearches is set", async () => {
    const { createHash } = await import("node:crypto");
    const key = "sk-test-frontier-aaaaaaaaaaaaaaaa";
    const fp = createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16);
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 2,
        maxHostedSearches: 1,
        required: true,
      });
      enableHttpMetaCaptureForTests();
      const body = JSON.stringify({
        model: "gpt-6.1-terra",
        max_output_tokens: 50,
        reasoning: { effort: "medium" },
        sfia_estimated_input_tokens: 100,
        tools: [{ type: "web_search" }],
      });
      const fakeFetch = (async () =>
        new Response(JSON.stringify({ id: "r" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        })) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        await gated("https://api.openai.com/v1/responses", { method: "POST", body });
        expect(getActiveCampaignEnvelope()?.hostedSearchesCommitted).toBe(1);
        await expect(
          gated("https://api.openai.com/v1/responses", { method: "POST", body }),
        ).rejects.toBeInstanceOf(ProviderEmissionRefusedError);
      });
    });
  });

  it("body-length estimate is indication only — never a strict campaign guarantee", () => {
    const bodyObj = {
      model: "gpt-6.1-terra",
      input: [{ type: "text", text: "x".repeat(6000) }],
    };
    const estimate = conservativeBodyTokenEstimate(bodyObj);
    expect(estimate).not.toBeNull();
    expect(estimate).not.toBe(100_000);
    expect(buildInputTokenCountPayload(bodyObj)).toEqual({
      model: "gpt-6.1-terra",
      input: bodyObj.input,
    });
  });

  it("refuses INPUT_UNBOUNDED when campaign requires native count and none is available", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 5,
        maxInputTokens: 10_000,
        maxOutputTokensPerRequest: 500,
        requireNativeInputBound: true,
        required: true,
      });
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "campaign.probe",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 50,
            reasoning: { effort: "medium" },
            input: [{ type: "text", text: "hello" }],
            // estimate must NOT satisfy requireNativeInputBound
            sfia_estimated_input_tokens: 12,
          }),
          effort: "medium",
        });
        expect(r.ok).toBe(false);
        if (r.ok) throw new Error("r");
        expect(r.reasonCode).toBe("INPUT_UNBOUNDED");
      });
    });
  });

  it("native input_tokens count then Responses emission — no recursion as generation", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 3,
        maxInputTokenCountAttempts: 4,
        maxInputTokens: 50_000,
        maxInputTokensPerRequest: 10_000,
        maxOutputTokensPerRequest: 500,
        requireNativeInputBound: true,
        required: true,
      });
      enableHttpMetaCaptureForTests();
      const bodyObj = {
        model: "gpt-6.1-terra",
        reasoning: { effort: "medium" },
        input: [{ type: "message", role: "user", content: "count-me" }],
        tools: [
          {
            type: "function",
            name: "lookup",
            parameters: { type: "object", properties: {} },
          },
        ],
      };
      const fingerprint = inputCountPayloadFingerprint(bodyObj);
      expect(fingerprint).toBeTruthy();
      const urls: string[] = [];
      const fakeFetch = (async (input: RequestInfo | URL) => {
        const u = String(input);
        urls.push(u);
        if (u.includes("/input_tokens")) {
          return new Response(
            JSON.stringify({ object: "response.input_tokens", input_tokens: 128 }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }
        return new Response(JSON.stringify({ id: "resp", output: [] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "campaign.probe",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        await gated("https://api.openai.com/v1/responses", {
          method: "POST",
          body: JSON.stringify(bodyObj),
        });
        expect(urls.some((u) => u.includes("/input_tokens"))).toBe(true);
        expect(urls.some((u) => /\/v1\/responses$/.test(u.replace(/\/+$/, "")) || u.endsWith("/v1/responses"))).toBe(
          true,
        );
        expect(getActiveCampaignEnvelope()?.inputTokenCountAttemptsCommitted).toBe(1);
        expect(getActiveCampaignEnvelope()?.httpAttemptsCommitted).toBe(1);
        expect(getActiveCampaignEnvelope()?.inputTokensReserved).toBe(128);
        const bodies = getHttpBodiesObservedForTests();
        expect(bodies.some((b) => b.kind === "http.input_tokens_count")).toBe(true);
        expect(bodies.some((b) => b.kind === "http.responses" && b.maxOutputTokens === 500)).toBe(
          true,
        );
      });
    });
  });

  it("refuses when native count exceeds maxInputTokensPerRequest", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 5,
        maxInputTokens: 500_000,
        maxInputTokensPerRequest: 50,
        maxOutputTokensPerRequest: 500,
        requireNativeInputBound: true,
        required: true,
      });
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "campaign.probe",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 50,
            reasoning: { effort: "medium" },
            input: [{ type: "text", text: "z".repeat(500) }],
            sfia_native_input_tokens: 200,
          }),
          effort: "medium",
        });
        expect(r.ok).toBe(false);
        if (r.ok) throw new Error("r");
        expect(r.reasonCode).toBe("CAMPAIGN_ENVELOPE_EXHAUSTED");
        expect(getActiveCampaignEnvelope()?.suspendReason).toBe(
          "INPUT_TOKENS_PER_REQUEST_EXCEEDED",
        );
      });
    });
  });

  it("refuses hosted web_search without max_tool_calls when maxHostedSearches set", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 2,
        maxHostedSearches: 1,
        required: true,
      });
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 50,
            reasoning: { effort: "medium" },
            tools: [{ type: "web_search" }],
            // no max_tool_calls — ASSUMED_1 forbidden
          }),
          effort: "medium",
        });
        expect(r.ok).toBe(false);
        if (r.ok) throw new Error("r");
        expect(r.reason).toContain(HOSTED_BOUND_REQUIRES_MAX_TOOL_CALLS);
      });
    });
  });

  it("injects max_tool_calls=1 for hosted campaign Responses via frontier fetch", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 2,
        maxHostedSearches: 2,
        required: true,
      });
      enableHttpMetaCaptureForTests();
      let wireBody: Record<string, unknown> | null = null;
      const fakeFetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
        wireBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
        return new Response(JSON.stringify({ id: "r" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        await gated("https://api.openai.com/v1/responses", {
          method: "POST",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 50,
            reasoning: { effort: "medium" },
            tools: [{ type: "web_search" }],
          }),
        });
        expect(wireBody?.max_tool_calls).toBe(1);
        // Envelope consumes max_tool_calls; billable measure remains UNKNOWN (not ASSUMED_1).
        expect(getActiveCampaignEnvelope()?.hostedSearchesCommitted).toBe(1);
        expect(getActiveCampaignEnvelope()?.hostedSearchesMeasured).toBeNull();
        expect(getActiveCampaignEnvelope()?.hostedSearchMeasureStatus).toBe(
          "UNKNOWN",
        );
        const meta = getHttpBodiesObservedForTests().find(
          (b) => b.kind === "http.responses",
        );
        expect(meta?.maxToolCalls).toBe(1);
      });
    });
  });

  it("UNKNOWN then MEASURED yields PARTIAL aggregate (never silent promote)", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 4,
        maxHostedSearches: 5,
        required: true,
      });
      let call = 0;
      const fakeFetch = (async () => {
        call += 1;
        if (call === 1) {
          // No tool_usage ⇒ UNKNOWN
          return new Response(JSON.stringify({ id: "r1" }), {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        }
        return new Response(
          JSON.stringify({
            id: "r2",
            tool_usage: { web_search: { num_requests: 1 } },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const body = JSON.stringify({
          model: "gpt-6.1-terra",
          max_output_tokens: 50,
          reasoning: { effort: "medium" },
          tools: [{ type: "web_search" }],
          max_tool_calls: 1,
        });
        await gated("https://api.openai.com/v1/responses", {
          method: "POST",
          body,
        });
        expect(getActiveCampaignEnvelope()?.hostedSearchMeasureStatus).toBe(
          "UNKNOWN",
        );
        await gated("https://api.openai.com/v1/responses", {
          method: "POST",
          body,
        });
        expect(getActiveCampaignEnvelope()?.hostedSearchMeasureStatus).toBe(
          "PARTIAL",
        );
      });
    });
  });

  it("commits hosted searches from tool_usage.num_requests when present", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        maxHttpAttempts: 2,
        maxHostedSearches: 5,
        required: true,
      });
      enableHttpMetaCaptureForTests();
      const fakeFetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
        return new Response(
          JSON.stringify({
            id: "resp_measured",
            tool_usage: { web_search: { num_requests: 2 } },
            usage: { input_tokens: 10, output_tokens: 3, total_tokens: 13 },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await withLaneEnv(async () => {
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        await gated("https://api.openai.com/v1/responses", {
          method: "POST",
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            max_output_tokens: 50,
            reasoning: { effort: "medium" },
            tools: [{ type: "web_search" }],
            max_tool_calls: 2,
          }),
        });
        const camp = getActiveCampaignEnvelope();
        expect(camp?.hostedSearchesCommitted).toBe(2);
        expect(camp?.hostedSearchesMeasured).toBe(2);
        expect(camp?.hostedSearchMeasureStatus).toBe("MEASURED");
        const obs = getFrontierAlsStore()?.responseUsageObserved ?? [];
        expect(obs.some((o) => o.hostedStatus === "MEASURED" && o.hostedNumRequests === 2)).toBe(
          true,
        );
      });
    });
  });

  it("refuses approximate openai hostname (no fuzzy host match)", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({ maxHttpAttempts: 1, required: true });
      let hit = 0;
      const fakeFetch = (async () => {
        hit += 1;
        return new Response("ok");
      }) as typeof fetch;
      const gated = createFrontierAwareFetch(fakeFetch);
      await gated("https://evil-openai.com/v1/responses", {
        method: "POST",
        body: JSON.stringify({ model: "gpt-6.1-terra" }),
      });
      expect(hit).toBe(1);
      expect(getEmissionsObservedForTests()).toBe(0);
    });
  });
});

describe("process-level LIVE campaign attach", () => {
  it("restores cumulative counters after process restart (full envelope file)", () => {
    const campaignId = "camp-restart-restore";
    const statePath = join(process.cwd(), ".sfia-evidence", "live-campaign-state.json");
    mkdirSync(join(process.cwd(), ".sfia-evidence"), { recursive: true });
    writeFileSync(
      statePath,
      JSON.stringify({
        campaignId,
        pid: process.pid - 1,
        createdAtMs: Date.now(),
        envelope: {
          campaignId,
          required: true,
          maxHttpAttempts: 3,
          maxInputTokenCountAttempts: null,
          maxInputTokens: null,
          maxOutputTokens: null,
          maxInputTokensPerRequest: null,
          maxOutputTokensPerRequest: null,
          maxHostedSearches: null,
          maxDirectOpens: null,
          requireNativeInputBound: false,
          httpAttemptsReserved: 2,
          httpAttemptsCommitted: 2,
          httpAttemptsReleased: 0,
          inputTokenCountAttemptsReserved: 0,
          inputTokenCountAttemptsCommitted: 0,
          inputTokenCountAttemptsReleased: 0,
          inputTokensReserved: 100,
          inputTokensCommitted: 100,
          outputTokensReserved: 10,
          outputTokensCommitted: 10,
          hostedSearchesCommitted: 0,
          hostedSearchesMeasured: null,
          hostedSearchMeasureStatus: "NONE",
          hostedSearchMeasureLimits: [],
          directOpensCommitted: 0,
          suspended: true,
          suspendReason: "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED",
        },
      }),
      "utf8",
    );
    try {
      runWithProviderEmissionStore(() => {
        const c = beginCampaignEnvelope({
          campaignId,
          maxHttpAttempts: 3,
          required: true,
        });
        expect(c.httpAttemptsCommitted).toBe(2);
        expect(c.inputTokensCommitted).toBe(100);
        expect(c.suspended).toBe(true);
        expect(c.suspendReason).toBe("CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED");
      });
    } finally {
      endProcessCampaign(campaignId);
      __resetProviderEmissionFrontierForTests();
    }
  });

  it("refuses legacy pid-only state without restorable counters", () => {
    const campaignId = "camp-restart-guard";
    const statePath = join(process.cwd(), ".sfia-evidence", "live-campaign-state.json");
    mkdirSync(join(process.cwd(), ".sfia-evidence"), { recursive: true });
    writeFileSync(
      statePath,
      JSON.stringify({
        campaignId,
        pid: process.pid - 1,
        createdAtMs: Date.now(),
      }),
      "utf8",
    );
    try {
      runWithProviderEmissionStore(() => {
        expect(() =>
          beginCampaignEnvelope({
            campaignId,
            maxHttpAttempts: 3,
            required: true,
          }),
        ).toThrow(ProviderEmissionRefusedError);
      });
      endProcessCampaign(campaignId);
      runWithProviderEmissionStore(() => {
        const c = beginCampaignEnvelope({
          campaignId,
          maxHttpAttempts: 3,
          required: true,
        });
        expect(c.campaignId).toBe(campaignId);
        expect(c.httpAttemptsReserved).toBe(0);
      });
    } finally {
      endProcessCampaign(campaignId);
      __resetProviderEmissionFrontierForTests();
    }
  });

  it("never renews counters for suspended campaign under SFIA_QUALIFY_MODE", () => {
    process.env.SFIA_QUALIFY_MODE = "1";
    process.env.STUDIO_LANE = "DEV";
    const campaignId = "camp-no-qualify-renew";
    try {
      runWithProviderEmissionStore(() => {
        const c = beginCampaignEnvelope({
          campaignId,
          maxHttpAttempts: 2,
          required: true,
        });
        const r = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-5.1",
            max_output_tokens: 50,
            sfia_estimated_input_tokens: 20,
          }),
          skipModelAdmission: true,
          env: laneEnv,
        });
        expect(r.ok).toBe(true);
        if (r.ok) commitProviderEmission(r);
        suspendCampaignEnvelope("CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED");
        expect(c.suspended).toBe(true);
        expect(c.httpAttemptsCommitted).toBe(1);
      });
      runWithProviderEmissionStore(() => {
        const c = beginCampaignEnvelope({
          campaignId,
          maxHttpAttempts: 2,
          required: true,
        });
        expect(c.suspended).toBe(true);
        expect(c.httpAttemptsCommitted).toBe(1);
        const blocked = reserveHttpEmission({
          url: "https://api.openai.com/v1/responses",
          body: JSON.stringify({
            model: "gpt-5.1",
            max_output_tokens: 50,
            sfia_estimated_input_tokens: 20,
          }),
          skipModelAdmission: true,
          env: laneEnv,
        });
        expect(blocked.ok).toBe(false);
        if (!blocked.ok) expect(blocked.reasonCode).toBe("CAMPAIGN_SUSPENDED");
      });
    } finally {
      delete process.env.SFIA_QUALIFY_MODE;
      endProcessCampaign(campaignId);
      __resetProviderEmissionFrontierForTests();
    }
  });

  it("refuses LIVE attach when native input bound escape is set to 0", () => {
    const prev = process.env.SFIA_G_LIVE_API;
    const prevLane = process.env.STUDIO_LANE;
    const prevBound = process.env.SFIA_LIVE_REQUIRE_NATIVE_INPUT_BOUND;
    process.env.SFIA_G_LIVE_API = "1";
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_LIVE_REQUIRE_NATIVE_INPUT_BOUND = "0";
    process.env.SFIA_LIVE_CAMPAIGN_ID = "g-live-native-refuse";
    try {
      runWithProviderEmissionStore(() => {
        expect(() => attachConfiguredLiveCampaignFromEnv()).toThrow(
          ProviderEmissionRefusedError,
        );
      });
    } finally {
      if (prev === undefined) delete process.env.SFIA_G_LIVE_API;
      else process.env.SFIA_G_LIVE_API = prev;
      if (prevLane === undefined) delete process.env.STUDIO_LANE;
      else process.env.STUDIO_LANE = prevLane;
      if (prevBound === undefined) delete process.env.SFIA_LIVE_REQUIRE_NATIVE_INPUT_BOUND;
      else process.env.SFIA_LIVE_REQUIRE_NATIVE_INPUT_BOUND = prevBound;
      delete process.env.SFIA_LIVE_CAMPAIGN_ID;
      endProcessCampaign();
      __resetProviderEmissionFrontierForTests();
    }
  });

  it("exports scrubbed frontier metrics distinct from studio turns", () => {
    runWithProviderEmissionStore(() => {
      beginCampaignEnvelope({
        campaignId: "camp-metrics-export",
        maxHttpAttempts: 4,
        required: true,
      });
      const r = reserveHttpEmission({
        url: "https://api.openai.com/v1/responses",
        body: JSON.stringify({
          model: "gpt-5.1",
          max_output_tokens: 40,
          sfia_estimated_input_tokens: 10,
        }),
        skipModelAdmission: true,
        env: laneEnv,
      });
      expect(r.ok).toBe(true);
      if (r.ok) commitProviderEmission(r);
      const m = getCampaignEnvelopeMetrics("camp-metrics-export");
      expect(m).not.toBeNull();
      expect(m?.httpAttemptsCommitted).toBe(1);
      expect(m?.campaignId).toBe("camp-metrics-export");
    });
    endProcessCampaign("camp-metrics-export");
    __resetProviderEmissionFrontierForTests();
  });

  it("reattaches the same counters across ALS boundaries", async () => {
    const {
      runWithProviderEmissionStore,
      beginCampaignEnvelope,
      getActiveCampaignEnvelope,
      reserveHttpEmission,
      commitProviderEmission,
      endProcessCampaign,
      attachConfiguredLiveCampaignFromEnv,
      __resetProviderEmissionFrontierForTests,
    } = await import(
      "@/domains/conversation/provider-emission-frontier"
    );
    __resetProviderEmissionFrontierForTests();
    endProcessCampaign();
    runWithProviderEmissionStore(() => {
      const c = beginCampaignEnvelope({
        campaignId: "camp-reattach-test",
        maxHttpAttempts: 5,
        required: true,
      });
      const r = reserveHttpEmission({
        url: "https://api.openai.com/v1/responses",
        body: JSON.stringify({
          model: "gpt-5.1",
          max_output_tokens: 100,
          sfia_estimated_input_tokens: 50,
        }),
        skipModelAdmission: true,
        env: laneEnv,
      });
      expect(r.ok).toBe(true);
      if (r.ok) commitProviderEmission(r);
      expect(c.httpAttemptsCommitted).toBe(1);
    });
    // New ALS — same campaignId must reuse counters.
    runWithProviderEmissionStore(() => {
      const c = beginCampaignEnvelope({
        campaignId: "camp-reattach-test",
        maxHttpAttempts: 5,
        required: true,
      });
      expect(c.httpAttemptsCommitted).toBe(1);
      expect(getActiveCampaignEnvelope()?.campaignId).toBe("camp-reattach-test");
    });
    const prev = process.env.SFIA_G_LIVE_API;
    const prevLane = process.env.STUDIO_LANE;
    process.env.SFIA_G_LIVE_API = "1";
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_LIVE_CAMPAIGN_ID = "g-live-env-test";
    process.env.SFIA_LIVE_MAX_HTTP_ATTEMPTS = "3";
    try {
      runWithProviderEmissionStore(() => {
        const c = attachConfiguredLiveCampaignFromEnv();
        expect(c?.campaignId).toBe("g-live-env-test");
        expect(c?.maxHttpAttempts).toBe(3);
      });
    } finally {
      if (prev === undefined) delete process.env.SFIA_G_LIVE_API;
      else process.env.SFIA_G_LIVE_API = prev;
      if (prevLane === undefined) delete process.env.STUDIO_LANE;
      else process.env.STUDIO_LANE = prevLane;
      delete process.env.SFIA_LIVE_CAMPAIGN_ID;
      delete process.env.SFIA_LIVE_MAX_HTTP_ATTEMPTS;
      endProcessCampaign();
      __resetProviderEmissionFrontierForTests();
    }
  });

  it("arms the public web proof envelope from explicit env", async () => {
    const {
      runWithProviderEmissionStore,
      attachConfiguredLiveCampaignFromEnv,
      injectMaxToolCallsForHostedCampaign,
      endProcessCampaign,
      __resetProviderEmissionFrontierForTests,
    } = await import(
      "@/domains/conversation/provider-emission-frontier"
    );
    __resetProviderEmissionFrontierForTests();
    const env = {
      STUDIO_LANE: "DEV",
      SFIA_G_WEB_PUBLIC: "1",
      SFIA_LIVE_CAMPAIGN_ID: "g-web-public-20261202-proof",
      SFIA_LIVE_MAX_HTTP_ATTEMPTS: "12",
      SFIA_LIVE_MAX_HOSTED_SEARCHES: "3",
      SFIA_LIVE_MAX_DIRECT_OPENS: "4",
      SFIA_LIVE_MAX_INPUT_TOKENS: "500000",
      SFIA_LIVE_MAX_OUTPUT_TOKENS: "60000",
      SFIA_LIVE_MAX_INPUT_TOKENS_PER_REQ: "100000",
      SFIA_LIVE_MAX_OUTPUT_TOKENS_PER_REQ: "10000",
    };
    try {
      runWithProviderEmissionStore(() => {
        const c = attachConfiguredLiveCampaignFromEnv(env);
        expect(c?.campaignId).toBe("g-web-public-20261202-proof");
        expect(c?.maxHttpAttempts).toBe(12);
        expect(c?.maxHostedSearches).toBe(3);
        expect(c?.maxDirectOpens).toBe(4);
        expect(c?.maxInputTokens).toBe(500_000);
        expect(c?.maxOutputTokens).toBe(60_000);
        expect(c?.maxInputTokensPerRequest).toBe(100_000);
        expect(c?.maxOutputTokensPerRequest).toBe(10_000);
        expect(c?.suspended).toBe(false);
        const body = injectMaxToolCallsForHostedCampaign(
          { model: "gpt-6.1-terra", tools: [{ type: "web_search" }] },
          c,
          1,
        );
        expect(body.max_tool_calls).toBe(1);
      });
    } finally {
      endProcessCampaign("g-web-public-20261202-proof");
      __resetProviderEmissionFrontierForTests();
    }
  });

  it("arms the final public web proof envelope at 120000 output tokens", async () => {
    const {
      runWithProviderEmissionStore,
      attachConfiguredLiveCampaignFromEnv,
      injectMaxToolCallsForHostedCampaign,
      endProcessCampaign,
      __resetProviderEmissionFrontierForTests,
    } = await import(
      "@/domains/conversation/provider-emission-frontier"
    );
    __resetProviderEmissionFrontierForTests();
    const env = {
      STUDIO_LANE: "DEV",
      SFIA_G_WEB_PUBLIC: "1",
      SFIA_LIVE_CAMPAIGN_ID: "g-web-public-20261202-final-proof",
      SFIA_LIVE_MAX_HTTP_ATTEMPTS: "12",
      SFIA_LIVE_MAX_HOSTED_SEARCHES: "3",
      SFIA_LIVE_MAX_DIRECT_OPENS: "4",
      SFIA_LIVE_MAX_INPUT_TOKENS: "500000",
      SFIA_LIVE_MAX_OUTPUT_TOKENS: "120000",
      SFIA_LIVE_MAX_INPUT_TOKENS_PER_REQ: "100000",
      SFIA_LIVE_MAX_OUTPUT_TOKENS_PER_REQ: "10000",
      SFIA_LIVE_MAX_INPUT_TOKEN_COUNT_ATTEMPTS: "48",
      SFIA_LIVE_REQUIRE_NATIVE_INPUT_BOUND: "1",
    };
    try {
      runWithProviderEmissionStore(() => {
        const c = attachConfiguredLiveCampaignFromEnv(env);
        expect(c?.campaignId).toBe("g-web-public-20261202-final-proof");
        expect(c?.maxHttpAttempts).toBe(12);
        expect(c?.maxHostedSearches).toBe(3);
        expect(c?.maxDirectOpens).toBe(4);
        expect(c?.maxInputTokens).toBe(500_000);
        expect(c?.maxOutputTokens).toBe(120_000);
        expect(c?.maxInputTokensPerRequest).toBe(100_000);
        expect(c?.maxOutputTokensPerRequest).toBe(10_000);
        expect(c?.maxInputTokenCountAttempts).toBe(48);
        expect(c?.requireNativeInputBound).toBe(true);
        expect(c?.suspended).toBe(false);
        const hosted = injectMaxToolCallsForHostedCampaign(
          { model: "gpt-6.1-terra", tools: [{ type: "web_search" }] },
          c,
          1,
        );
        expect(hosted.max_tool_calls).toBe(1);
        const plain = injectMaxToolCallsForHostedCampaign(
          { model: "gpt-6-luna", tools: [{ type: "function" }] },
          c,
          1,
        );
        expect(plain.max_tool_calls).toBeUndefined();
      });
    } finally {
      endProcessCampaign("g-web-public-20261202-final-proof");
      __resetProviderEmissionFrontierForTests();
    }
  });
});
