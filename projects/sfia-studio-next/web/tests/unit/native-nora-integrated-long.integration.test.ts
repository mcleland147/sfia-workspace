/**
 * More than eight SDK turns through generateNoraReply.
 * Own file so the Agents SDK client is not reused from another test.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  beginCampaignEnvelope,
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-long-dddddddd";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";
const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Poursuivre après plusieurs tours",
  projectIntention: "",
  desiredOutcome: "Une synthèse",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Synthèse après neuf tours du parcours Nora.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
};

describe("Nora generate past eight turns", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("returns a qualified synthesis before 32 turns", async () => {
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
          campaignId: "integrated-native-foundation-long",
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
        let guardSeen = false;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (currentCognitiveResourceGuard()) guardSeen = true;
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 48 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          const text =
            responses < 9
              ? ""
              : JSON.stringify(QUALIFICATION);
          const output =
            responses < 9
              ? [
                  {
                    type: "function_call",
                    call_id: `call_${responses}`,
                    name: "search_project_resources",
                    arguments: JSON.stringify({ query: "dossier" }),
                  },
                ]
              : [
                  {
                    type: "message",
                    role: "assistant",
                    content: [{ type: "output_text", text }],
                  },
                ];
          return new Response(
            JSON.stringify({
              id: `resp_long_${responses}`,
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output,
              output_text: text,
              usage: { input_tokens: 48, output_tokens: 16 },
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
          userText: "Investigation plus longue que huit tours.",
          contextSnippets: [],
          policyOverride: buildCognitivePolicy("Investigation plus longue que huit tours."),
          workResources: { inputTokens: 1_000, outputTokens: 200, segmentCalls: 1 },
          toolScope: {
            pilotId: "pilot_integrated_long",
            preparationId: "prep_integrated_long",
            projectId: "proj_integrated_long",
            operationId: "op_integrated_long",
          },
        });
        expect(responses).toBe(9);
        expect(result.qualification.status).toBe("QUALIFIED");
        expect(result.content).toContain("neuf tours");
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
