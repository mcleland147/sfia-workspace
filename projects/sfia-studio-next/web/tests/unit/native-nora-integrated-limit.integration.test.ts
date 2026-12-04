/**
 * Abnormal loop and restitution hold through generateNoraReply.
 * Separate cases stay in one file only if each owns the SDK client.
 * This file runs the ceiling stop. The reserve case is beside it only
 * after the client is reinstalled; if order matters, keep one case.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  beginCampaignEnvelope,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-limit-eeeeeeee";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";

describe("Nora generate SDK ceiling", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("stops the abnormal loop at 32 substituted responses", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
      try {
        beginCampaignEnvelope({
          campaignId: "integrated-native-foundation-loop",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 80,
          maxInputTokenCountAttempts: 160,
          maxInputTokens: 600_000,
          maxOutputTokens: 500_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        let responses = 0;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 24 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          return new Response(
            JSON.stringify({
              id: `resp_loop_${responses}`,
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output: [
                {
                  type: "function_call",
                  call_id: `call_loop_${responses}`,
                  name: "search_project_resources",
                  arguments: JSON.stringify({ query: "boucle" }),
                },
              ],
              usage: { input_tokens: 24, output_tokens: 8 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const result = await generateNoraReply({
          userText: "Boucle anormale.",
          contextSnippets: [],
          policyOverride: buildCognitivePolicy("Boucle anormale."),
          workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
          toolScope: {
            pilotId: "pilot_integrated_loop",
            preparationId: "prep_integrated_loop",
            projectId: "proj_integrated_loop",
            operationId: "op_integrated_loop",
          },
        });
        expect(responses).toBe(32);
        expect(result.qualification.status).toBe("UNAVAILABLE");
        expect(result.content).toContain("Limite technique");
        expect(result.qualification.workDisposition).toBeUndefined();
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
