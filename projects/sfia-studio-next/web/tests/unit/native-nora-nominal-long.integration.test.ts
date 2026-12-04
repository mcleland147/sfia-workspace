/**
 * More than eight SDK turns through generateNoraReply, without a campaign.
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

const TEST_KEY = "sk-test-native-nominal-long-gggg";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Poursuivre après plusieurs tours",
  projectIntention: "",
  desiredOutcome: "Une synthèse",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Synthèse après neuf tours hors campagne.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
};

describe("nominal Nora past eight turns", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("stops naturally at nine generations under the catalog output bound", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      delete process.env.SFIA_G_LIVE_API;
      delete process.env.SFIA_G_WEB_PUBLIC;
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      try {
        let responses = 0;
        let counts = 0;
        let maxOutput = 0;
        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          expect(getActiveCampaignEnvelope()).toBeNull();
          expect(currentCognitiveResourceGuard()).not.toBeNull();
          if (url.includes("/input_tokens")) {
            counts += 1;
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 40 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          const body = JSON.parse(String(init?.body ?? "{}")) as { max_output_tokens?: number };
          maxOutput = Number(body.max_output_tokens ?? 0);
          expect(maxOutput).toBeLessThanOrEqual(128_000);
          const text = responses < 9 ? "" : JSON.stringify(QUALIFICATION);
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
              id: `resp_nominal_long_${responses}`,
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output,
              output_text: text,
              usage: { input_tokens: 40, output_tokens: 12 },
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
            pilotId: "pilot_nominal_long",
            preparationId: "prep_nominal_long",
            operationId: "op_nominal_long",
          },
        });
        expect(counts).toBe(9);
        expect(responses).toBe(9);
        expect(maxOutput).toBe(128_000);
        expect(result.qualification.status).toBe("QUALIFIED");
        expect(result.content).toContain("hors campagne");
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
