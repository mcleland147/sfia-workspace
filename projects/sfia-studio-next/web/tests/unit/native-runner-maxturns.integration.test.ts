/**
 * Real Agents SDK Runner, substituted transport, no LIVE network.
 * maxTurns is the installed SDK's own stop. Product budgets are not changed here.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { maxTurnsForPolicy } from "@/domains/conversation/cognitive-policy";
import type { CognitivePolicy } from "@/domains/conversation/cognitive-policy";
import {
  assertSdkInvocationAdmission,
  createFrontierAwareFetch,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-maxturns-dddddddddddd";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

describe("native Runner maxTurns", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("stops at maxTurns while the tool keeps being requested", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      });
      try {
        assertSdkInvocationAdmission({
          kind: "internal.qualification",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        let responsesN = 0;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 30 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responsesN += 1;
          return new Response(
            JSON.stringify({
              id: `resp_turn_${responsesN}`,
              object: "response",
              status: "completed",
              model: "gpt-6.1-terra",
              output: [
                {
                  type: "function_call",
                  call_id: `call_${responsesN}`,
                  name: "qualify_fixture_source",
                  arguments: JSON.stringify({ ref: "doc://qual/planning-a" }),
                },
              ],
              usage: { input_tokens: 20, output_tokens: 10 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const { Agent, tool, run, setDefaultOpenAIClient } = await import("@openai/agents");
        const OpenAI = (await import("openai")).default;
        setDefaultOpenAIClient(
          new OpenAI({
            apiKey: TEST_KEY,
            fetch: createFrontierAwareFetch(transport),
            maxRetries: 0,
          }) as never,
        );
        const qualifyFixtureSource = tool({
          name: "qualify_fixture_source",
          description: "Read a qualification fixture source id",
          parameters: {
            type: "object",
            properties: { ref: { type: "string" } },
            required: ["ref"],
            additionalProperties: false,
          },
          execute: async (input: { ref: string }) => JSON.stringify({ ref: input.ref }),
        });
        const agent = new Agent({
          name: "NoraMaxTurns",
          instructions: "Keep calling the tool.",
          model: "gpt-6.1-terra",
          tools: [qualifyFixtureSource],
        });
        await expect(
          run(agent, "Continue until the technical turn limit.", { maxTurns: 2 } as never),
        ).rejects.toThrow(/max(?:imum)? turns/i);
        expect(responsesN).toBeGreaterThan(0);
        expect(responsesN).toBeLessThanOrEqual(2);
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
