/**
 * Nominal Nora generate without a qualification campaign.
 * The cognitive guard must count the payload and cap output from the
 * authorized envelope. A campaign must not be required.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  getActiveCampaignEnvelope,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-nominal-aaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Saluer le Pilote",
  projectIntention: "",
  desiredOutcome: "Une phrase",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Bonjour. Réponse nominale sans campagne.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
};

describe("nominal Nora without a campaign", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("counts the payload, caps output from the envelope, and qualifies", async () => {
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
      delete process.env.SFIA_G_LIVE_API;
      delete process.env.SFIA_G_WEB_PUBLIC;
      try {
        let responses = 0;
        let counts = 0;
        let maxOutput = 0;
        let guardSeen = false;
        let campaignSeen = false;
        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          if (getActiveCampaignEnvelope()) campaignSeen = true;
          if (currentCognitiveResourceGuard()) guardSeen = true;
          if (url.includes("/input_tokens")) {
            counts += 1;
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 36 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          const body = JSON.parse(String(init?.body ?? "{}")) as {
            max_output_tokens?: number;
            sfia_native_input_tokens?: number;
          };
          maxOutput = Number(body.max_output_tokens ?? 0);
          expect(body.sfia_native_input_tokens).toBeUndefined();
          return new Response(
            JSON.stringify({
              id: "resp_nominal",
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output: [
                {
                  type: "message",
                  role: "assistant",
                  content: [
                    { type: "output_text", text: JSON.stringify(QUALIFICATION) },
                  ],
                },
              ],
              output_text: JSON.stringify(QUALIFICATION),
              usage: { input_tokens: 36, output_tokens: 20 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const policy = buildCognitivePolicy("Dis bonjour.");
        const result = await generateNoraReply({
          userText: "Dis bonjour.",
          contextSnippets: [],
          policyOverride: policy,
          workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
        });
        expect(campaignSeen).toBe(false);
        expect(guardSeen).toBe(true);
        expect(counts).toBe(1);
        expect(responses).toBe(1);
        expect(maxOutput).toBeGreaterThan(0);
        expect(maxOutput).toBeLessThan(2_000_000);
        expect(result.modelRequested).toBe("gpt-6-luna");
        expect(result.qualification.status).toBe("QUALIFIED");
        expect(result.content).toContain("nominale");
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
