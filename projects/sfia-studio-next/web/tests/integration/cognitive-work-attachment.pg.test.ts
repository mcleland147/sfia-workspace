/**
 * An open work no longer lets the attachment probe answer the request.
 * The relation is qualified without tools. The conductor then receives them.
 * Substituted transport. No billable call.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks } from "@/db/schema";
import { createDevTestSession } from "@/domains/identity/session";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { openOrResumeCognitiveWork } from "@/domains/conversation/cognitive-work";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import {
  ensureFrontierOpenAIClientInstalled,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-attachment-ffff";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("attachment probe then conductor", () => {
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("searches from the conductor after an independent relation", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = { ...process.env };
    Object.assign(process.env, {
      STUDIO_LANE: "DEV",
      OPENAI_API_KEY: TEST_KEY,
      SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      SFIA_COG_PROFILE_TYPE: "OPERATIONAL_PROVISIONAL",
      SFIA_COG_PROVISIONAL_POLICY: "v0.2",
      SFIA_COGNITIVE_ADMISSION_MODE: "operational",
      SFIA_WEB_SEARCH_ENABLED: "1",
      SFIA_WEB_SEARCH_LIVE: "0",
    });
    delete process.env.STUDIO_E2E;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
    let responses = 0;
    const bodies: string[] = [];
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 20 });
        }
        responses += 1;
        const raw = String(init?.body ?? "{}");
        bodies.push(raw);
        const body = JSON.parse(raw) as { model?: string };
        if (responses === 1) {
          return json({
            id: "resp_attach",
            object: "response",
            status: "completed",
            model: body.model,
            output: [
              {
                type: "message",
                role: "assistant",
                content: [{ type: "output_text", text: JSON.stringify({ relation: "INDEPENDENT" }) }],
              },
            ],
            output_text: JSON.stringify({ relation: "INDEPENDENT" }),
            usage: { input_tokens: 40, output_tokens: 12 },
          });
        }
        if (responses === 2) {
          return json({
            id: "resp_search",
            object: "response",
            status: "completed",
            model: body.model,
            output: [
              {
                type: "function_call",
                call_id: "call_search",
                name: "public_web_search",
                arguments: JSON.stringify({ query: "maintenance multisite bonnes pratiques" }),
              },
            ],
            usage: { input_tokens: 30, output_tokens: 8 },
          });
        }
        const qualification = {
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: "Bonnes pratiques de maintenance",
          projectIntention: "",
          desiredOutcome: "Une synthèse sourcée",
          initialScope: "",
          proposedProjectName: "",
          intents: [],
          replyDraft: "La recherche scriptée a fourni une source publique. Le travail déjà ouvert n'a pas été repris.",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          cognitiveWorkRelation: "INDEPENDENT",
        };
        const text = JSON.stringify(qualification);
        return json({
          id: "resp_final",
          object: "response",
          status: "completed",
          model: body.model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
          output_text: text,
          usage: { input_tokens: 48, output_tokens: 20 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("attach-web", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      const prior = await openOrResumeCognitiveWork({
        pilotId: session.pilotId,
        preparationId: preparation.id,
        objective: "Cadrage déjà ouvert",
        forceNew: true,
      });
      const posted = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Recherche les bonnes pratiques publiques de maintenance multisite.",
        { clientTurnKey: `attach_${preparation.id}` },
      );
      expect(bodies[0]).not.toContain("public_web_search");
      expect(bodies[1]).toContain("public_web_search");
      expect(responses).toBeGreaterThanOrEqual(3);
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === posted.assistantMessageId);
      expect(assistant?.content).toContain("recherche scriptée");
      expect(assistant?.content?.toLowerCase()).not.toContain("pas accès");
      const priorRow = (
        await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, prior.work.id))
      )[0];
      expect(priorRow?.objective).toBe("Cadrage déjà ouvert");
      const works = await db
        .select({ id: cognitiveWorks.id })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works.length).toBeGreaterThan(1);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);
});
