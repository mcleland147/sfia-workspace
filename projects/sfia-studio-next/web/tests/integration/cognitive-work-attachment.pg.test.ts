/**
 * An open work no longer lets the attachment probe answer the request.
 * The relation is qualified without tools. The conductor then receives them.
 * Substituted transport. No billable call.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks, preparations, providerUsageObservations } from "@/db/schema";
import { newId } from "@/lib/ids";
import { createDevTestSession } from "@/domains/identity/session";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { getCognitiveWork, openOrResumeCognitiveWork } from "@/domains/conversation/cognitive-work";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import {
  generateNoraReply,
  type NoraGenerateInput,
  type NoraGenerateResult,
} from "@/domains/conversation/nora-adapter";
import { runNoraCognitiveTurn } from "@/domains/conversation/run-nora-cognitive-turn";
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

async function realProject(pilotId: string) {
  const preparation = await openOrCreatePreparation(pilotId);
  const projectName = `Atelier ${newId("nm").slice(-8)}`;
  await updatePreview(pilotId, preparation.id, projectName, "résumé");
  const row = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: row?.creationRevision ?? 0,
    projectName,
    previewSummary: "résumé",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED") throw new Error(created.status);
  return { preparation, projectId: created.projectId };
}

let activeFetch: typeof fetch = async () => {
  throw new Error("SUBSTITUTED_TRANSPORT_NOT_READY");
};

describe("attachment probe then conductor", () => {
  beforeAll(async () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = TEST_KEY;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
    __resetFrontierOpenAIClientInstallForTests();
    const dispatcher = (async (input: RequestInfo | URL, init?: RequestInit) =>
      activeFetch(input, init)) as typeof fetch;
    await ensureFrontierOpenAIClientInstalled({
      forceReinstall: true,
      fetch: dispatcher,
      maxRetries: 0,
    });
    const agents = await import("@openai/agents");
    const provider = new agents.OpenAIProvider();
    agents.setDefaultModelProvider(provider);
    await provider.getModel("gpt-6-luna");
  });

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
                content: [{ type: "output_text", text: JSON.stringify({ relation: "INDEPENDENT", proposedCognitiveWorkId: null }) }],
              },
            ],
            output_text: JSON.stringify({ relation: "INDEPENDENT", proposedCognitiveWorkId: null }),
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
      activeFetch = transport;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("attach-web", { host: "127.0.0.1:3199" });
      const { preparation, projectId } = await realProject(session.pilotId);
      expect(projectId).toMatch(/^proj_/);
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
      const usage = await db
        .select({ id: providerUsageObservations.id })
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.preparationId, preparation.id));
      await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Recherche les bonnes pratiques publiques de maintenance multisite.",
        { clientTurnKey: `attach_${preparation.id}` },
      );
      const replayed = await db
        .select({ id: providerUsageObservations.id })
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.preparationId, preparation.id));
      expect(replayed).toHaveLength(usage.length);
      expect(responses).toBeGreaterThanOrEqual(3);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);

  it("keeps every attachment choice and resumes the full request", async () => {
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
    let phase: "clarify" | "resume" = "clarify";
    const seen: string[] = [];
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 12 });
        }
        const raw = String(init?.body ?? "{}");
        seen.push(raw);
        const body = JSON.parse(raw) as { model?: string };
        if (phase === "clarify") {
          const text = JSON.stringify({ relation: "CLARIFY" });
          return json({
            id: "resp_clarify",
            object: "response",
            status: "completed",
            model: body.model,
            output_text: text,
            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
            usage: { input_tokens: 20, output_tokens: 8 },
          });
        }
        if (!raw.includes("public_web_search")) {
          return json({
            id: "resp_search",
            object: "response",
            status: "completed",
            model: body.model,
            output: [{
              type: "function_call",
              call_id: "call_search",
              name: "public_web_search",
              arguments: JSON.stringify({ query: "maintenance longue" }),
            }],
            usage: { input_tokens: 22, output_tokens: 8 },
          });
        }
        const qualification = {
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: "Demande longue",
          projectIntention: "",
          desiredOutcome: "",
          initialScope: "",
          proposedProjectName: "",
          intents: [],
          replyDraft: "La demande originale a été traitée après la clarification.",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          cognitiveWorkRelation: "INDEPENDENT",
        };
        const text = JSON.stringify(qualification);
        return json({
          id: "resp_done",
          object: "response",
          status: "completed",
          model: body.model,
          output_text: text,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
          usage: { input_tokens: 30, output_tokens: 12 },
        });
      }) as typeof fetch;
      activeFetch = transport;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      const session = await createDevTestSession("attach-choices", { host: "127.0.0.1:3199" });
      const { preparation } = await realProject(session.pilotId);
      await openOrResumeCognitiveWork({
        pilotId: session.pilotId,
        preparationId: preparation.id,
        objective: "Premier travail",
        forceNew: true,
      });
      await openOrResumeCognitiveWork({
        pilotId: session.pilotId,
        preparationId: preparation.id,
        objective: "Second travail",
        forceNew: true,
      });
      const request = `Recherche ${"publique ".repeat(400)}`;
      expect(request.length).toBeGreaterThan(2000);
      const posted = await postUserMessageAndNora(session.pilotId, preparation.id, request, {
        clientTurnKey: `clarify_${preparation.id}`,
      });
      const choices = posted.turnProjection?.choices ?? [];
      expect(choices.map((choice) => choice.label)).toEqual(expect.arrayContaining([
        "Traiter cette demande indépendamment",
        "Poursuivre : Premier travail",
        "Poursuivre : Second travail",
      ]));
      expect(choices.every((choice) => choice.transmitText === request.trim())).toBe(true);
      expect(choices[0]?.transmitText.length).toBeGreaterThan(2000);
      phase = "resume";
      const resumed = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        request,
        { clientTurnKey: `resume_${preparation.id}`, forceNewCognitiveWork: true },
      );
      const messages = await listMessages(session.pilotId, preparation.id);
      const userMessages = messages.filter((message) => message.role === "user");
      expect(userMessages.filter((message) => message.content === request)).toHaveLength(2);
      expect(resumed.status).toBe("COMPLETE");
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);

  it("turns an SDK exception into a resume without inventing a web outage", async () => {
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
    let calls = 0;
    try {
      const transport = (async () => {
        calls += 1;
        throw new Error("ECONNRESET socket");
      }) as typeof fetch;
      activeFetch = transport;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      const session = await createDevTestSession("attach-throw", { host: "127.0.0.1:3199" });
      const { preparation } = await realProject(session.pilotId);
      const prior = await openOrResumeCognitiveWork({
        pilotId: session.pilotId,
        preparationId: preparation.id,
        objective: "Travail à préserver",
        forceNew: true,
      });
      const posted = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Recherche une source publique.",
        { clientTurnKey: `throw_${preparation.id}` },
      );
      expect(posted.status).toBe("UNKNOWN");
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === posted.assistantMessageId);
      expect(assistant?.content.toLowerCase() ?? "").not.toContain("web");
      expect(assistant?.content).toContain("raison technique");
      expect(posted.turnProjection?.choices.some((choice) => choice.forceNewCognitiveWork === true)).toBe(true);
      const row = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, prior.work.id)))[0];
      expect(row?.objective).toBe("Travail à préserver");
      const again = calls;
      await postUserMessageAndNora(session.pilotId, preparation.id, "Recherche une source publique.", {
        clientTurnKey: `throw_${preparation.id}`,
      });
      expect(calls).toBe(again);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);

  it("does not call the provider when the fixture mode is configured", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = { ...process.env };
    Object.assign(process.env, {
      STUDIO_LANE: "DEV",
      STUDIO_E2E: "1",
      SFIA_COG_PROFILE_TYPE: "OPERATIONAL_PROVISIONAL",
      SFIA_COG_PROVISIONAL_POLICY: "v0.2",
      SFIA_COGNITIVE_ADMISSION_MODE: "operational",
    });
    delete process.env.OPENAI_API_KEY;
    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
    let calls = 0;
    try {
      const transport = (async () => {
        calls += 1;
        throw new Error("live transport must not be used");
      }) as typeof fetch;
      activeFetch = transport;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      const reply = await generateNoraReply({
        userText: "Recherche une source.",
        contextSnippets: ["Travaux cognitifs candidats:\n- cgw_one status=OPEN"],
        attachmentQualificationOnly: true,
      });
      expect(calls).toBe(0);
      expect(reply.mode).toBe("deterministic-fixture");
      expect(reply.content).toBe("");
      expect(reply.qualification.cognitiveWorkRelation).toBe("INDEPENDENT");
      expect(reply.attempts[0]?.providerContacted).toBe("NO");
    } finally {
      Object.assign(process.env, prev);
    }
  }, 30_000);

  it("rejects the other field name and resumes from a non-finalized choice", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE database");
    }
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
    let phase: "reject" | "conductor" = "reject";
    let conductorCalls = 0;
    const bodies: string[] = [];
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        const raw = String(init?.body ?? "{}");
        if (!url.includes("/input_tokens")) bodies.push(raw);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 20 });
        }
        const body = JSON.parse(raw) as { model?: string };
        if (phase === "reject") {
          const text = JSON.stringify({ cognitiveWorkRelation: "INDEPENDENT" });
          return json({
            id: "resp_wrong_field",
            object: "response",
            status: "completed",
            model: body.model,
            output_text: text,
            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
            usage: { input_tokens: 40, output_tokens: 12 },
          });
        }
        conductorCalls += 1;
        if (conductorCalls === 1) {
          return json({
            id: "resp_resume_search",
            object: "response",
            status: "completed",
            model: body.model,
            output: [{
              type: "function_call",
              call_id: "call_resume_search",
              name: "public_web_search",
              arguments: JSON.stringify({ query: "maintenance multisite" }),
            }],
            usage: { input_tokens: 30, output_tokens: 8 },
          });
        }
        const qualification = {
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: "Recherche reprise",
          projectIntention: "",
          desiredOutcome: "",
          initialScope: "",
          proposedProjectName: "",
          intents: [],
          replyDraft: "La reprise indépendante a atteint le conducteur.",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          cognitiveWorkRelation: "INDEPENDENT",
        };
        const text = JSON.stringify(qualification);
        return json({
          id: "resp_resume_conductor",
          object: "response",
          status: "completed",
          model: body.model,
          output_text: text,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
          usage: { input_tokens: 100, output_tokens: 25 },
        });
      }) as typeof fetch;
      activeFetch = transport;
      const session = await createDevTestSession("a", { host: "127.0.0.1:3199" });
      const { preparation } = await realProject(session.pilotId);
      const prior = await openOrResumeCognitiveWork({
        pilotId: session.pilotId,
        preparationId: preparation.id,
        objective: "Travail à ne pas choisir",
        forceNew: true,
      });
      const request = "Recherche les pratiques publiques de maintenance multisite.";
      const posted = await postUserMessageAndNora(session.pilotId, preparation.id, request, {
        clientTurnKey: `wrong_field_${preparation.id}`,
      });
      expect(bodies.length).toBeGreaterThan(0);
      expect(bodies[0]).not.toContain("Émettre cognitiveWorkRelation");
      expect(bodies[0]).toContain("relation=CONTINUE");
      expect(bodies[0]).not.toContain("public_web_search");
      expect(posted.status).toBe("UNKNOWN");
      expect(posted.turnProjection?.finalized).toBe(false);
      expect(posted.turnProjection?.attachmentRecovery).toBe(true);
      const choice = posted.turnProjection?.choices.find((item) => item.forceNewCognitiveWork === true);
      expect(choice?.transmitText).toBe(request);
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === posted.assistantMessageId);
      expect(assistant?.content).toContain("raison technique");
      expect(assistant?.content.toLowerCase()).not.toContain("pas accès");
      const untouched = await getCognitiveWork({
        pilotId: session.pilotId,
        workId: prior.work.id,
      });
      expect(untouched.objective).toBe("Travail à ne pas choisir");
      const beforeResume = bodies.length;
      phase = "conductor";
      const resumed = await postUserMessageAndNora(session.pilotId, preparation.id, request, {
        clientTurnKey: `resume_wrong_field_${preparation.id}`,
        forceNewCognitiveWork: true,
      });
      expect(resumed.status).toBe("COMPLETE");
      const resumeBodies = bodies.slice(beforeResume);
      expect(resumeBodies.length).toBeGreaterThan(0);
      expect(conductorCalls).toBeGreaterThan(1);
      expect(resumeBodies.some((body) => body.includes("public_web_search"))).toBe(true);
      expect(resumeBodies.some((body) => body.includes("Émettre cognitiveWorkRelation"))).toBe(true);
      expect(resumeBodies.some((body) => body.includes("N'émets pas cognitiveWorkRelation"))).toBe(false);
      const after = await listMessages(session.pilotId, preparation.id);
      const resumedAssistant = after.find((message) => message.id === resumed.assistantMessageId);
      expect(resumedAssistant?.content).toContain("reprise indépendante");
      const still = await getCognitiveWork({
        pilotId: session.pilotId,
        workId: prior.work.id,
      });
      expect(still.objective).toBe("Travail à ne pas choisir");
      expect(still.revision).toBe(untouched.revision);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);

  it("counts the probe once, including a technical boundary and a later resume", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE database");
    }
    const session = await createDevTestSession("a", { host: "127.0.0.1:3199" });
    const { preparation, projectId } = await realProject(session.pilotId);
    const prior = await openOrResumeCognitiveWork({
      pilotId: session.pilotId,
      preparationId: preparation.id,
      objective: "Travail antérieur à ne pas comptabiliser",
      forceNew: true,
    });
    let calls = 0;
    const generate = async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
      calls += 1;
      const policy = input.policyOverride ?? buildCognitivePolicy("comptage");
      if (input.attachmentQualificationOnly === true) {
        return accountedReply(policy, {
          generationId: "gen_probe_once",
          content: "",
          usage: usage(40, 12),
          qualification: qualification("INDEPENDENT", ""),
        });
      }
      return accountedReply(policy, {
        generationId: "gen_boundary_once",
        content: "Frontière technique, une seule fois.",
        streamingNotes: "TECHNICAL_SEGMENT_BOUNDARY",
        status: "INTERRUPTED",
        usage: usage(100, 25),
        qualification: qualification("INDEPENDENT", "Frontière technique, une seule fois."),
      });
    };
    const first = await runNoraCognitiveTurn({
      pilotId: session.pilotId,
      preparationId: preparation.id,
      projectId,
      userText: "Recherche approfondie à comptabiliser une fois.",
      contextSnippets: [],
      maxSegmentsThisInvocation: 3,
      generateReply: generate,
    });
    expect(calls).toBe(2);
    expect(first.conductor.segmentsRun).toBe(1);
    expect(first.conductor.workId).not.toBe(prior.work.id);
    const created = await getCognitiveWork({
      pilotId: session.pilotId,
      workId: first.conductor.workId,
    });
    expect(created.resources.inputTokens).toBe(140);
    expect(created.resources.outputTokens).toBe(37);
    const untouched = await getCognitiveWork({
      pilotId: session.pilotId,
      workId: prior.work.id,
    });
    expect(untouched.resources.inputTokens ?? 0).toBe(0);
    expect(untouched.resources.outputTokens ?? 0).toBe(0);

    calls = 0;
    const resumed = await runNoraCognitiveTurn({
      pilotId: session.pilotId,
      preparationId: preparation.id,
      projectId,
      workId: first.conductor.workId,
      userText: "Recherche approfondie à comptabiliser une fois.",
      contextSnippets: [],
      maxSegmentsThisInvocation: 3,
      generateReply: generate,
    });
    expect(calls).toBe(1);
    expect(resumed.conductor.segmentsRun).toBe(1);
    expect(resumed.conductor.workId).toBe(first.conductor.workId);
    const afterResume = await getCognitiveWork({
      pilotId: session.pilotId,
      workId: first.conductor.workId,
    });
    expect(afterResume.resources.inputTokens).toBe(240);
    expect(afterResume.resources.outputTokens).toBe(62);
    const stillUntouched = await getCognitiveWork({
      pilotId: session.pilotId,
      workId: prior.work.id,
    });
    expect(stillUntouched.resources.inputTokens ?? 0).toBe(0);
  }, 60_000);

  it("keeps an unknown probe output unknown instead of counting it twice", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE database");
    }
    const session = await createDevTestSession("a", { host: "127.0.0.1:3199" });
    const { preparation } = await realProject(session.pilotId);
    await openOrResumeCognitiveWork({
      pilotId: session.pilotId,
      preparationId: preparation.id,
      objective: "Travail témoin",
      forceNew: true,
    });
    const generate = async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
      const policy = input.policyOverride ?? buildCognitivePolicy("partiel");
      if (input.attachmentQualificationOnly === true) {
        return accountedReply(policy, {
          generationId: "gen_probe_partial",
          content: "",
          usage: usage(40, null),
          qualification: qualification("INDEPENDENT", ""),
        });
      }
      return accountedReply(policy, {
        generationId: "gen_partial_conductor",
        content: "Réponse partielle comptée.",
        usage: usage(100, 25),
        qualification: qualification("INDEPENDENT", "Réponse partielle comptée."),
      });
    };
    const turn = await runNoraCognitiveTurn({
      pilotId: session.pilotId,
      preparationId: preparation.id,
      userText: "Demande dont la sortie du probe est inconnue.",
      contextSnippets: [],
      maxSegmentsThisInvocation: 3,
      generateReply: generate,
    });
    const work = await getCognitiveWork({
      pilotId: session.pilotId,
      workId: turn.conductor.workId,
    });
    expect(turn.conductor.segmentsRun).toBe(1);
    expect(work.resources.inputTokens).toBe(140);
    expect(work.resources.outputTokens).toBe(25);
    expect(
      (work.resources.limits ?? []).filter((limit) => limit === "COGNITIVE_USAGE_UNRECONCILED"),
    ).toHaveLength(1);
  }, 60_000);
});

function usage(inputTokens: number, outputTokens: number | null): NonNullable<NoraGenerateResult["usage"]> {
  return {
    inputTokens,
    outputTokens,
    totalTokens: outputTokens == null ? null : inputTokens + outputTokens,
    reasoningTokens: null,
    cachedInputTokens: null,
    providerRequests: 1,
    provenance: "substituted-accounting",
    limits: [],
  };
}

function qualification(
  relation: "INDEPENDENT",
  replyDraft: string,
): NoraGenerateResult["qualification"] {
  return {
    schemaVersion: "ml4c-sem-qual-v1",
    status: "QUALIFIED",
    goal: "Comptage",
    projectIntention: "",
    desiredOutcome: "",
    initialScope: "",
    proposedProjectName: "",
    intents: [],
    replyDraft,
    workDisposition: "COMPLETE",
    investigationSufficiency: "SUFFICIENT",
    cognitiveWorkRelation: relation,
  };
}

function accountedReply(
  policy: NoraGenerateResult["policy"],
  over: Partial<NoraGenerateResult> & Pick<NoraGenerateResult, "generationId" | "content" | "qualification">,
): NoraGenerateResult {
  return {
    status: "COMPLETE",
    mode: "openai-agents-sdk-live",
    modelRequested: policy.modelRequested,
    modelApplied: null,
    effortRequested: policy.effortRequested,
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    observedToolSources: [],
    policy,
    ...over,
  };
}
