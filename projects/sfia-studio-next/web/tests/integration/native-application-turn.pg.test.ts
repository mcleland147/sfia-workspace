/**
 * Application path: postUserMessageAndNora → runNoraCognitiveTurn →
 * generateNoraReply, substituted transport, PostgreSQL e2e.
 * No qualification campaign. No fixture Nora.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks } from "@/db/schema";
import { createDevTestSession } from "@/domains/identity/session";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import {
  ensureFrontierOpenAIClientInstalled,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-application-bbbb";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Saluer le Pilote",
  projectIntention: "",
  desiredOutcome: "Une phrase durable",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Bonjour. Résultat durable du socle nominal.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
  cognitiveWorkRelation: "INDEPENDENT",
};

describe("native application turn", () => {
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("persists a qualified reply and does not generate again for the same key", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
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
    let responses = 0;
    try {
      const transport = (async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return new Response(
            JSON.stringify({ object: "response.input_tokens", input_tokens: 28 }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }
        responses += 1;
        const text = JSON.stringify(QUALIFICATION);
        return new Response(
          JSON.stringify({
            id: `resp_app_${responses}`,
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
            usage: { input_tokens: 28, output_tokens: 18 },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("nominal", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      const key = `turn_nominal_${preparation.id}`;
      const first = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Dis bonjour.",
        { clientTurnKey: key },
      );
      const afterFirst = responses;
      expect(afterFirst).toBeGreaterThan(0);
      expect(first.assistantMessageId).toBeTruthy();
      expect(first.noraMode).toContain("openai-agents-sdk");
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === first.assistantMessageId);
      expect(assistant?.content).toContain("durable");
      const works = await db
        .select({ id: cognitiveWorks.id, status: cognitiveWorks.status, revision: cognitiveWorks.revision })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works.length).toBe(1);
      expect(works[0]?.status).not.toBe("RUNNING");
      const second = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Dis bonjour.",
        { clientTurnKey: key },
      );
      expect(second.assistantMessageId).toBe(first.assistantMessageId);
      expect(responses).toBe(afterFirst);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 30_000);
});
