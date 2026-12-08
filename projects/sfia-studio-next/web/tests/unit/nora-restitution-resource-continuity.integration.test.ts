/**
 * The facts restitution uses the same emission guard as a cognitive work.
 * Substituted transport. Not a LIVE wording proof.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { cognitiveContinueFromFacts } from "@/domains/conversation/mission-continuity";
import {
  beginCampaignEnvelope,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-nora-restitution-continuity-aaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";

describe("Nora restitution resource continuity", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  async function withTransport(
    run: (seen: { responses: number; sawFacts: boolean }) => Promise<void>,
  ) {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "4",
      });
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
      try {
        beginCampaignEnvelope({
          campaignId: "nora-restitution-continuity",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 20,
          maxInputTokenCountAttempts: 40,
          maxInputTokens: 2_000_000,
          maxOutputTokens: 60_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        const seen = { responses: 0, sawFacts: false };
        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          const body = typeof init?.body === "string" ? init.body : "";
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 40 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          seen.responses += 1;
          seen.sawFacts = body.includes("### Faits applicatifs confirmés");
          return new Response(
            JSON.stringify({
              id: "resp_restitution",
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output: [
                {
                  type: "message",
                  role: "assistant",
                  content: [
                    {
                      type: "output_text",
                      text: JSON.stringify({
                        schemaVersion: "ml4c-sem-qual-v1",
                        status: "QUALIFIED",
                        goal: "Restituer",
                        projectIntention: "",
                        desiredOutcome: "",
                        initialScope: "",
                        proposedProjectName: "",
                        intents: [],
                        replyDraft: "Le document est disponible.",
                        workDisposition: "COMPLETE",
                        investigationSufficiency: "UNKNOWN",
                        cognitiveWorkRelation: "CONTINUE",
                      }),
                    },
                  ],
                },
              ],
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
        await run(seen);
      } finally {
        Object.assign(process.env, prev);
      }
    });
  }

  it("holds the existing reserve and still admits one restitution when room remains", async () => {
    await withTransport(async (seen) => {
      const ceiling = await cognitiveContinueFromFacts({
        userText: "Dis-moi ce qui a été enregistré.",
        factsBlock: "document act=CREATE status=AVAILABLE documentId=doc_1 revisionNumber=1",
        contextSnippets: [],
        cognitiveWorkId: "cw_restitution_ceiling",
        segmentIndex: 4,
        workResources: { inputTokens: 2_000_000, outputTokens: 0, segmentCalls: 4 },
      });
      expect(seen.responses).toBe(0);
      expect(ceiling.status).not.toBe("COMPLETE");
      expect(ceiling.content).not.toContain("Le document est disponible.");

      // 1 990 000 leaves 10 000 under the 2 000 000 ceiling.
      // The restitution may spend the 12 000 reserve, and only that remainder.
      const tight = await cognitiveContinueFromFacts({
        userText: "Dis-moi ce qui a été enregistré.",
        factsBlock: "document act=CREATE status=AVAILABLE documentId=doc_1 revisionNumber=1",
        contextSnippets: [],
        cognitiveWorkId: "cw_restitution_reserve",
        segmentIndex: 4,
        workResources: { inputTokens: 1_990_000, outputTokens: 0, segmentCalls: 4 },
      });
      expect(seen.responses).toBe(1);
      expect(tight.content).toContain("Le document est disponible.");

      const room = await cognitiveContinueFromFacts({
        userText: "Dis-moi ce qui a été enregistré.",
        factsBlock: "document act=CREATE status=AVAILABLE documentId=doc_1 revisionNumber=1",
        contextSnippets: [],
        cognitiveWorkId: "cw_restitution_room",
        segmentIndex: 1,
        workResources: { inputTokens: 1_000, outputTokens: 200, segmentCalls: 1 },
      });
      expect(seen.responses).toBe(2);
      expect(seen.sawFacts).toBe(true);
      expect(room.status).toBe("COMPLETE");
      expect(room.content).toContain("Le document est disponible.");
    });
  });
});
