import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import {
  assertSdkInvocationAdmission,
  bindProviderContinuityContext,
  createFrontierAwareFetch,
  getFrontierAlsStore,
  runWithProviderEmissionStoreAsync,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import {
  executePublicWebSearch,
  interpretResponsesWebSearch,
} from "@/domains/conversation/public-web-search-frontier";

const TEST_KEY = "sk-test-web-admission-aaaaaaaaaaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function body(model: string) {
  return JSON.stringify({
    model,
    reasoning: { effort: "medium" },
    max_output_tokens: 80,
    sfia_estimated_input_tokens: 400,
    input: "public query only",
  });
}

async function withLane<T>(fn: () => Promise<T>): Promise<T> {
  const keys = [
    "STUDIO_LANE",
    "OPENAI_API_KEY",
    "SFIA_OPENAI_EXPECTED_KEY_FP",
    "SFIA_PROVIDER_CONTINUITY_MODE",
    "SFIA_WEB_SEARCH_ENABLED",
    "SFIA_WEB_SEARCH_LIVE",
  ] as const;
  const prev: Record<string, string | undefined> = {};
  for (const k of keys) prev[k] = process.env[k];
  process.env.STUDIO_LANE = "DEV";
  process.env.OPENAI_API_KEY = TEST_KEY;
  process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
  process.env.SFIA_PROVIDER_CONTINUITY_MODE = "native";
  try {
    return await fn();
  } finally {
    for (const k of keys) {
      if (prev[k] === undefined) delete process.env[k];
      else process.env[k] = prev[k];
    }
  }
}

function fakeFetch(seen: string[]) {
  return (async (_input: RequestInfo | URL, init?: RequestInit) => {
    seen.push(typeof init?.body === "string" ? init.body : "");
    return new Response(JSON.stringify({ id: "resp", output: [] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
}

async function post(
  gated: typeof fetch,
  model: string,
) {
  return gated("https://api.openai.com/v1/responses", {
    method: "POST",
    body: body(model),
  });
}

describe("provider admission across Nora and the web service", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
  });

  it("keeps Luna admitted after the web service is admitted on Terra", async () => {
    const seen: string[] = [];
    await withLane(async () => {
      await runWithProviderEmissionStoreAsync(async () => {
        bindProviderContinuityContext({
          studio: {
            workId: "cgw-parent",
            acquisFingerprint: null,
            sourceVersions: [],
            checkpointId: "ckpt",
            budgets: {
              tokensConsumed: 0,
              tokensBudget: null,
              restitutionsRemaining: null,
            },
            rightsOk: true,
          },
          chain: {
            previousResponseId: "resp_parent_private",
            boundWorkId: "cgw-parent",
            boundLane: "DEV",
            boundAcquisFingerprint: null,
            boundSourceVersions: [],
            createdAtMs: 1,
          },
        });
        const gated = createFrontierAwareFetch(fakeFetch(seen));
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6-luna",
          effort: "medium",
        });
        await post(gated, "gpt-6-luna");
        await runWithProviderEmissionStoreAsync(async () => {
          assertSdkInvocationAdmission({
            kind: "public_web.isolated_search",
            modelId: "gpt-6.1-terra",
            effort: "medium",
          });
          await post(gated, "gpt-6.1-terra");
          expect(getFrontierAlsStore()?.modelHint).toBe("gpt-6.1-terra");
          expect(getFrontierAlsStore()?.continuity.chain).toBeNull();
        });
        expect(getFrontierAlsStore()?.modelHint).toBe("gpt-6-luna");
        await post(gated, "gpt-6-luna");
      });
    });
    expect(seen).toHaveLength(3);
    const payloads = seen.map((raw) => JSON.parse(raw) as { model: string; previous_response_id?: string });
    expect(payloads.map((p) => p.model)).toEqual([
      "gpt-6-luna",
      "gpt-6.1-terra",
      "gpt-6-luna",
    ]);
    expect(payloads[0]?.previous_response_id).toBe("resp_parent_private");
    expect(payloads[1]?.previous_response_id).toBeUndefined();
    expect(payloads[2]?.previous_response_id).toBe("resp_parent_private");
  });

  it("still admits three Terra calls on the same invocation", async () => {
    const seen: string[] = [];
    await withLane(async () => {
      await runWithProviderEmissionStoreAsync(async () => {
        const gated = createFrontierAwareFetch(fakeFetch(seen));
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6.1-terra",
          effort: "medium",
        });
        await post(gated, "gpt-6.1-terra");
        await post(gated, "gpt-6.1-terra");
        await post(gated, "gpt-6.1-terra");
      });
    });
    expect(seen).toHaveLength(3);
  });

  it("refuses a model that is not admitted", async () => {
    await withLane(async () => {
      await runWithProviderEmissionStoreAsync(async () => {
        const refused = assertSdkInvocationAdmission({
          kind: "public_web.isolated_search",
          modelId: "gpt-6-luna",
          effort: "high",
        });
        expect(refused.ok).toBe(false);
        if (!refused.ok) expect(refused.reasonCode).toBe("MODEL_EFFORT_NOT_ADMITTED");
      });
    });
  });

  it("restores the parent admission when the child throws", async () => {
    const seen: string[] = [];
    await withLane(async () => {
      await runWithProviderEmissionStoreAsync(async () => {
        const gated = createFrontierAwareFetch(fakeFetch(seen));
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6-luna",
          effort: "medium",
        });
        await expect(
          runWithProviderEmissionStoreAsync(async () => {
            assertSdkInvocationAdmission({
              kind: "public_web.isolated_search",
              modelId: "gpt-6.1-terra",
              effort: "medium",
            });
            throw new Error("child failed");
          }),
        ).rejects.toThrow("child failed");
        expect(getFrontierAlsStore()?.modelHint).toBe("gpt-6-luna");
        await post(gated, "gpt-6-luna");
      });
    });
    expect(JSON.parse(seen[0]!).model).toBe("gpt-6-luna");
  });

  it("does not let concurrent children overwrite each other or the parent", async () => {
    const seen: string[] = [];
    await withLane(async () => {
      await runWithProviderEmissionStoreAsync(async () => {
        const gated = createFrontierAwareFetch(fakeFetch(seen));
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6-luna",
          effort: "medium",
        });
        await Promise.all([
          runWithProviderEmissionStoreAsync(async () => {
            assertSdkInvocationAdmission({
              kind: "public_web.isolated_search",
              modelId: "gpt-6.1-terra",
              effort: "medium",
            });
            await post(gated, "gpt-6.1-terra");
          }),
          runWithProviderEmissionStoreAsync(async () => {
            assertSdkInvocationAdmission({
              kind: "public_web.isolated_search",
              modelId: "gpt-6.1-terra",
              effort: "medium",
            });
            await post(gated, "gpt-6.1-terra");
          }),
        ]);
        expect(getFrontierAlsStore()?.modelHint).toBe("gpt-6-luna");
        await post(gated, "gpt-6-luna");
      });
    });
    const models = seen.map((raw) => (JSON.parse(raw) as { model: string }).model);
    expect(models.filter((model) => model === "gpt-6.1-terra")).toHaveLength(2);
    expect(models).toContain("gpt-6-luna");
  });
});

const OFFICIAL_RESPONSE = {
  id: "resp_test",
  object: "response",
  status: "completed",
  output: [
    {
      type: "web_search_call",
      id: "ws_1",
      status: "completed",
      action: { type: "search", query: "usb-c union europeenne" },
    },
    {
      type: "message",
      id: "msg_1",
      status: "completed",
      role: "assistant",
      content: [
        {
          type: "output_text",
          text: "La directive s'applique depuis le 28 décembre 2024.",
          annotations: [
            {
              type: "url_citation",
              start_index: 0,
              end_index: 52,
              url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32022L2380",
              title: "Directive (UE) 2022/2380",
            },
          ],
        },
      ],
    },
  ],
  usage: {
    input_tokens: 100,
    output_tokens: 40,
    total_tokens: 140,
    input_tokens_details: { cached_tokens: 0 },
    output_tokens_details: { reasoning_tokens: 10 },
    tool_usage: { web_search: { num_requests: 1 } },
  },
};

describe("direct public web service", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
  });

  it("reads citations from the official response shape without calling them a page read", () => {
    const interpreted = interpretResponsesWebSearch(OFFICIAL_RESPONSE);
    expect(interpreted.report).toMatch(/28 décembre 2024/);
    expect(interpreted.items[0]?.url).toContain("CELEX:32022L2380");
    expect(interpreted.items[0]?.title).toBe("Directive (UE) 2022/2380");
    expect(interpreted.items[0]?.snippet).toMatch(/28 décembre 2024/);
  });

  it("sends only the public query through Responses web_search and lets Luna resume", async () => {
    const seen: Array<{ url: string; body: string }> = [];
    const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      seen.push({ url, body: typeof init?.body === "string" ? init.body : "" });
      return new Response(JSON.stringify(OFFICIAL_RESPONSE), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }) as typeof fetch;

    await withLane(async () => {
      process.env.SFIA_WEB_SEARCH_ENABLED = "1";
      process.env.SFIA_WEB_SEARCH_LIVE = "1";
      await runWithProviderEmissionStoreAsync(async () => {
        const gated = createFrontierAwareFetch(fakeFetch([]));
        assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: "gpt-6-luna",
          effort: "medium",
        });
        await post(gated, "gpt-6-luna");
        const result = await executePublicWebSearch({
          query: "obligation port USB-C Union européenne",
          transport,
        });
        expect(result.status).toBe("AVAILABLE");
        expect(result.mode).toBe("LIVE");
        expect(result.report).toMatch(/28 décembre 2024/);
        expect(result.items[0]?.url).toContain("eur-lex.europa.eu");
        expect(result.limits).toContain("WEB_RESPONSES_DIRECT");
        expect(result.limits).toContain("PROVIDER_REPORTED_NOT_PAGE_READ");
        expect(result.limits).toContain("PAGE_NOT_OPENED");
        expect(result.limits).not.toContain("PAGES_NOT_READ_OPEN_REQUIRED");
        expect(getFrontierAlsStore()?.modelHint).toBe("gpt-6-luna");
        await post(gated, "gpt-6-luna");
      });
    });

    expect(seen).toHaveLength(1);
    expect(seen[0]?.url).toContain("/responses");
    const payload = JSON.parse(seen[0]!.body) as {
      model: string;
      input: string;
      tools: Array<{ type: string; search_context_size?: string }>;
      previous_response_id?: string;
    };
    expect(payload.model).toBe("gpt-6.1-terra");
    expect(payload.input).toBe("obligation port USB-C Union européenne");
    expect(payload.tools).toEqual([
      { type: "web_search", search_context_size: "low" },
    ]);
    expect(payload.previous_response_id).toBeUndefined();
    expect(seen[0]!.body).not.toContain("gpt-6-luna");
  });

  it("still refuses the hosted tool on Luna", async () => {
    await withLane(async () => {
      process.env.SFIA_WEB_SEARCH_ENABLED = "1";
      process.env.SFIA_WEB_SEARCH_LIVE = "1";
      process.env.SFIA_WEB_SEARCH_MODEL = "gpt-6-luna";
      const result = await executePublicWebSearch({
        query: "obligation port USB-C",
        transport: (async () => {
          throw new Error("transport must not be called");
        }) as typeof fetch,
      });
      delete process.env.SFIA_WEB_SEARCH_MODEL;
      expect(result.status).toBe("ERROR");
      expect(result.limits).toContain("WEB_SEARCH_HOSTED_TOOL_INCOMPATIBLE_MODEL");
    });
  });
});
