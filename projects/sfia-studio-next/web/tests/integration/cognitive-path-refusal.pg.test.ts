/**
 * A known model refused by the active policy does not leave the product turn.
 * Terra high is in the catalogue and is not admitted. The parent still answers.
 * No billable call.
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

const TEST_KEY = "sk-test-path-refusal-gggg";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("integrated resource refusal", () => {
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("does not emit Terra high from the product turn", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = { ...process.env };
    Object.assign(process.env, {
      STUDIO_LANE: "DEV",
      OPENAI_API_KEY: TEST_KEY,
      SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      SFIA_COG_PROFILE_TYPE: "OPERATIONAL_PROVISIONAL",
      SFIA_COG_PROVISIONAL_POLICY: "v0.2",
      SFIA_COGNITIVE_ADMISSION_MODE: "operational",
      SFIA_WEB_SEARCH_ENABLED: "0",
      SFIA_WEB_SEARCH_LIVE: "0",
    });
    delete process.env.STUDIO_E2E;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
    delete process.env.SFIA_G_LIVE_API;
    delete process.env.SFIA_G_WEB_PUBLIC;
    const models: string[] = [];
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 24 });
        }
        const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
        const model = String(body.model ?? "");
        models.push(model);
        if (models.length === 1) {
          return json({
            id: "resp_refuse_call",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "function_call",
                call_id: "call_refused",
                name: "consulter_specialiste_lecture",
                arguments: JSON.stringify({
                  objective: "Lire avec une ressource non admise",
                  expectedResult: "Rien ne doit partir",
                  scope: "analysis",
                  allowedRefs: [],
                  proposedModelId: "gpt-6.1-terra",
                  proposedEffort: "high",
                }),
              },
            ],
            usage: { input_tokens: 24, output_tokens: 8 },
          });
        }
        const qualification = {
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: "Répondre sans la ressource refusée",
          projectIntention: "",
          desiredOutcome: "Une réponse sur la ressource admise",
          initialScope: "",
          proposedProjectName: "",
          intents: [],
          replyDraft: "La ressource demandée n'est pas admise. Je réponds avec le couple déjà admis.",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          cognitiveWorkRelation: "INDEPENDENT",
        };
        const text = JSON.stringify(qualification);
        return json({
          id: "resp_refuse_final",
          object: "response",
          status: "completed",
          model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
          output_text: text,
          usage: { input_tokens: 28, output_tokens: 12 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("path-refuse", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      const posted = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Lis la note, mais seulement si la ressource plus forte est admise.",
        { clientTurnKey: `path_refuse_${preparation.id}` },
      );
      expect(models.length).toBeGreaterThan(0);
      expect(models.every((model) => model === "gpt-6-luna")).toBe(true);
      expect(models).not.toContain("gpt-6.1-terra");
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === posted.assistantMessageId);
      expect(assistant?.content).toContain("n'est pas admise");
      const works = await db
        .select({ status: cognitiveWorks.status })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works[0]?.status).not.toBe("RUNNING");
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);
});
