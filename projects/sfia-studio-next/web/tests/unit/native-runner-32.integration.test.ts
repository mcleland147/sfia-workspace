/**
 * Experimental 32-turn ceiling through the real Agents SDK and the product
 * maxTurns function. Substituted transport. Not an operational policy.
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

const TEST_KEY = "sk-test-native-32-eeeeeeeeeeeeeeee";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

describe("experimental 32 SDK turns", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("passes eight historical turns and returns before 32", async () => {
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
              JSON.stringify({ object: "response.input_tokens", input_tokens: 30 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responsesN += 1;
          const output =
            responsesN < 9
              ? [
                  {
                    type: "function_call",
                    call_id: `call_${responsesN}`,
                    name: "qualify_fixture_source",
                    arguments: JSON.stringify({ ref: "doc://qual/planning-a" }),
                  },
                ]
              : [
                  {
                    type: "message",
                    role: "assistant",
                    content: [{ type: "output_text", text: "Synthèse après neuf tours." }],
                  },
                ];
          return new Response(
            JSON.stringify({
              id: `resp_long_${responsesN}`,
              object: "response",
              status: "completed",
              model: "gpt-6.1-terra",
              output,
              usage: { input_tokens: 20, output_tokens: 10 },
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
          name: "NoraLong",
          instructions: "Call the tool, then answer.",
          model: "gpt-6.1-terra",
          tools: [qualifyFixtureSource],
        });
        const result = await run(agent, "Investigation plus longue que huit tours.", {
          maxTurns: turns,
        } as never);
        expect(String(result.finalOutput)).toContain("Synthèse");
        expect(responsesN).toBeGreaterThan(8);
        expect(responsesN).toBeLessThan(32);
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
