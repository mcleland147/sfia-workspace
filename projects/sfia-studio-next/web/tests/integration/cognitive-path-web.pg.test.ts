/**
 * Product path with the scripted public-web service.
 * A search discovers a page. An open outside that discovery is denied.
 * Nora restitutes once. Studio does not open another generation.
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

const TEST_KEY = "sk-test-path-web-ffff";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("integrated public web termination", () => {
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("stops after an honest restitution when a page open is denied", async () => {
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
    delete process.env.SFIA_G_LIVE_API;
    delete process.env.SFIA_G_WEB_PUBLIC;
    let responses = 0;
    const calls: string[] = [];
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 32 });
        }
        responses += 1;
        const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string; input?: unknown };
        const asked = JSON.stringify(body.input ?? "");
        if (responses === 1) {
          calls.push("search");
          return json({
            id: "resp_web_search",
            object: "response",
            status: "completed",
            model: body.model,
            output: [
              {
                type: "function_call",
                call_id: "call_search",
                name: "public_web_search",
                arguments: JSON.stringify({ query: "versions postgresql maintenues" }),
              },
            ],
            usage: { input_tokens: 32, output_tokens: 10 },
          });
        }
        if (responses === 2) {
          expect(asked).toContain("example.invalid/scripted-doc");
          expect(asked).not.toContain("DATABASE_URL");
          calls.push("open");
          return json({
            id: "resp_web_open",
            object: "response",
            status: "completed",
            model: body.model,
            output: [
              {
                type: "function_call",
                call_id: "call_open",
                name: "public_web_open_page",
                arguments: JSON.stringify({ url: "https://example.invalid/not-in-discovery" }),
              },
            ],
            usage: { input_tokens: 40, output_tokens: 12 },
          });
        }
        calls.push("final");
        const qualification = {
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: "Versions PostgreSQL",
          projectIntention: "",
          desiredOutcome: "Une restitution honnête",
          initialScope: "",
          proposedProjectName: "",
          intents: [],
          replyDraft:
            "La page demandée n'a pas pu être ouverte. Seule une source découverte est disponible, pas une page consultée.",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          cognitiveWorkRelation: "INDEPENDENT",
        };
        const text = JSON.stringify(qualification);
        return json({
          id: "resp_web_final",
          object: "response",
          status: "completed",
          model: body.model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
          output_text: text,
          usage: { input_tokens: 48, output_tokens: 18 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("path-web", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      const key = `path_web_${preparation.id}`;
      const posted = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Recherche les versions maintenues de PostgreSQL et ouvre la page utile.",
        { clientTurnKey: key },
      );
      expect(calls).toEqual(["search", "open", "final"]);
      expect(responses).toBe(3);
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === posted.assistantMessageId);
      expect(assistant?.content).toContain("n'a pas pu être ouverte");
      const works = await db
        .select({ status: cognitiveWorks.status })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works).toHaveLength(1);
      expect(works[0]?.status).not.toBe("RUNNING");
      await postUserMessageAndNora(session.pilotId, preparation.id, "Recherche les versions maintenues de PostgreSQL et ouvre la page utile.", {
        clientTurnKey: key,
      });
      expect(responses).toBe(3);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);
});
