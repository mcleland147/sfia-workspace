/**
 * Nora generate path, real Agents SDK, substituted transport, cognitive guard.
 * Not an operational 32-turn policy and not a LIVE call.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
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

const TEST_KEY = "sk-test-native-nora-integrated-cccc";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";

const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Saluer le Pilote",
  projectIntention: "",
  desiredOutcome: "Une phrase de salutation",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Bonjour. La demande simple est traitée.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
  cognitiveProfileHint: "simple",
};

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function messageResponse(id: string, text: string): Response {
  return jsonResponse({
    id,
    object: "response",
    status: "completed",
    model: "gpt-6-luna",
    output: [
      {
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text }],
      },
    ],
    output_text: text,
    usage: { input_tokens: 48, output_tokens: 24 },
  });
}

describe("Nora generate under the experimental ceiling", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;

  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("qualifies a simple request through generateNoraReply with the guard bound", async () => {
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
        beginCampaignEnvelope({
          campaignId: "integrated-native-foundation",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 40,
          maxInputTokenCountAttempts: 80,
          maxInputTokens: 600_000,
          maxOutputTokens: 60_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        let responses = 0;
        let counts = 0;
        let guardSeen = false;
        let requestedModel = "";
        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          if (currentCognitiveResourceGuard()) guardSeen = true;
          if (url.includes("/input_tokens")) {
            counts += 1;
            return jsonResponse({
              object: "response.input_tokens",
              input_tokens: 48,
            });
          }
          responses += 1;
          try {
            const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
            if (body.model) requestedModel = body.model;
          } catch {
            /* body already counted by the frontier */
          }
          return messageResponse(`resp_simple_${responses}`, JSON.stringify(QUALIFICATION));
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const policy = buildCognitivePolicy("Dis bonjour en une phrase.");
        expect(policy.modelRequested).toBe("gpt-6-luna");
        expect(policy.effortRequested).toBe("medium");
        const result = await generateNoraReply({
          userText: "Dis bonjour en une phrase.",
          contextSnippets: [],
          policyOverride: policy,
          workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
        });
        expect(guardSeen).toBe(true);
        expect(counts).toBeGreaterThan(0);
        expect(responses).toBeGreaterThan(0);
        expect(responses).toBeLessThan(32);
        expect(requestedModel).toBe("gpt-6-luna");
        expect(result.modelRequested).toBe("gpt-6-luna");
        expect(result.qualification.status).toBe("QUALIFIED");
        expect(result.content).toContain("Bonjour");
        expect(result.qualification.workDisposition).toBe("COMPLETE");
      } finally {
        for (const key of Object.keys(process.env)) {
          if (!(key in prev)) delete process.env[key];
        }
        Object.assign(process.env, prev);
      }
    });
  });

});
