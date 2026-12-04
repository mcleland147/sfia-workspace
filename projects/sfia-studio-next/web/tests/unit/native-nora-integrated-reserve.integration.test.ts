/**
 * Restitution hold through generateNoraReply when the work is already
 * inside the historical 12k reserve. Substituted transport.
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

const TEST_KEY = "sk-test-native-nora-reserve-ffffffff";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";

describe("Nora restitution hold", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("does not open a generation once the reserve is already entered", async () => {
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
          campaignId: "integrated-native-foundation-reserve",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 20,
          maxInputTokenCountAttempts: 40,
          maxInputTokens: 2_000_000,
          maxOutputTokens: 60_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        let responses = 0;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 30 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          return new Response(
            JSON.stringify({
              id: "resp_should_not",
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output: [
                {
                  type: "message",
                  role: "assistant",
                  content: [{ type: "output_text", text: "ne pas émettre" }],
                },
              ],
              usage: { input_tokens: 30, output_tokens: 8 },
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
          userText: "Restitue sans nouvelle consultation.",
          contextSnippets: [],
          policyOverride: buildCognitivePolicy("Restitue sans nouvelle consultation."),
          workResources: { inputTokens: 1_990_000, outputTokens: 0, segmentCalls: 4 },
        });
        expect(responses).toBe(0);
        expect(result.qualification.status).toBe("UNAVAILABLE");
        expect(result.content).toContain("Limite technique");
        expect(result.qualification.workDisposition).toBeUndefined();
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
