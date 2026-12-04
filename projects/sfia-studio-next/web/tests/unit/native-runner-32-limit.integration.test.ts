/**
 * Abnormal tool loop against the experimental 32-turn ceiling.
 * Own file so the Agents SDK default client is not reused from another test.
 * Substituted transport. Not an operational policy.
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

const TEST_KEY = "sk-test-native-32-loop-ffffffffffffff";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

describe("experimental SDK ceiling stop", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("stops an abnormal tool loop at 32 substituted responses", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      try {
        assertSdkInvocationAdmission({
          kind: "internal.qualification",
          modelId: "gpt-6.1-terra",
          effort: "medium",
          env: process.env,
        });
        const turns = maxTurnsForPolicy({
          budgets: { maxProviderCalls: 8 },
        } as CognitivePolicy);
        expect(turns).toBe(32);
        let responsesN = 0;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 12 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responsesN += 1;
          return new Response(
            JSON.stringify({
              id: `resp_loop_${responsesN}`,
              object: "response",
              status: "completed",
              model: "gpt-6.1-terra",
              output: [
                {
                  type: "function_call",
                  call_id: `call_loop_${responsesN}`,
                  name: "qualify_fixture_source",
                  arguments: JSON.stringify({ ref: "doc://qual/planning-a" }),
                },
              ],
              usage: { input_tokens: 12, output_tokens: 4 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: createFrontierAwareFetch(transport),
          maxRetries: 0,
        });
        const { Agent, tool, run } = await import("@openai/agents");
        const qualifyFixtureSource = tool({
          name: "qualify_fixture_source",
          description: "Read a qualification fixture source id",
          parameters: {
            type: "object",
            properties: { ref: { type: "string" } },
            required: ["ref"],
            additionalProperties: false,
          },
          execute: async (input: unknown) =>
            JSON.stringify({ ref: String((input as { ref?: string }).ref ?? "") }),
        });
        const agent = new Agent({
          name: "NoraLoop",
          instructions: "Keep calling the tool.",
          model: "gpt-6.1-terra",
          tools: [qualifyFixtureSource],
        });
        await expect(
          run(agent, "Boucle anormale.", { maxTurns: turns } as never),
        ).rejects.toThrow(/max(?:imum)? turns/i);
        expect(responsesN).toBe(32);
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
