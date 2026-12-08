/**
 * E4-A technical qualification — residual protections A/B/C (product path)
 * (postUserMessageAndNora → runNoraCognitiveTurn → generateNoraReply → SDK → PG).
 *
 * Run each scenario in a fresh Vitest process (frontier client isolation):
 *   npx vitest run … -t "A —"
 *   npx vitest run … -t "B — child Runner reads"
 *   npx vitest run … -t "git_read"
 *   npx vitest run … -t "C —"
 *
 * Scenario A lease fencing on continuation: integrated-parallel P2 (conductor) + overlap here.
 * Scenario C full production refusal before recovery: integrated-parallel P4 (SDK); product-path
 * harness here proves zero technicalContracts after delegation turn (production not admitted).
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { db } from "@/db/client";
import {
  authorizedRepositories,
  cognitiveWorks,
  documentRevisions,
  documents,
  integrationAuthorizations,
  preparationProjectLinks,
  preparations,
  projectGitLinks,
  projects,
  technicalContracts,
} from "@/db/schema";
import { COGNITIVE_LEASE_MS, heartbeatCognitiveWork } from "@/domains/conversation/cognitive-work";
import { createDevTestSession } from "@/domains/identity/session";
import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import {
  ensureFrontierOpenAIClientInstalled,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import { newId } from "@/lib/ids";

const TEST_KEY = "sk-test-residual-qa-eeeeeeeeeeee";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function applyDelegationEnv(prev: NodeJS.ProcessEnv) {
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
  return prev;
}

function attachProbeResponse(model: string) {
  const text = JSON.stringify({ relation: "INDEPENDENT", proposedCognitiveWorkId: null });
  return json({
    id: "resp_attach",
    object: "response",
    status: "completed",
    model,
    output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
    output_text: text,
    usage: { input_tokens: 12, output_tokens: 4, total_tokens: 16 },
  });
}

type CapturedToolOutput = { callId: string; outputText: string };

function captureFunctionCallOutputs(raw: string): CapturedToolOutput[] {
  const captured: CapturedToolOutput[] = [];
  try {
    const parsed = JSON.parse(raw) as { input?: unknown[] };
    for (const item of parsed.input ?? []) {
      const row = item as { type?: string; call_id?: string; output?: string };
      if (row.type === "function_call_output" && row.call_id) {
        captured.push({ callId: row.call_id, outputText: String(row.output ?? "") });
      }
    }
    const walk = (node: unknown) => {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        for (const child of node) walk(child);
        return;
      }
      const row = node as { type?: string; call_id?: string; output?: string };
      if (row.type === "function_call_output" && row.call_id) {
        captured.push({ callId: row.call_id, outputText: String(row.output ?? "") });
      }
      for (const value of Object.values(node)) walk(value);
    };
    walk(parsed);
  } catch {
    /* body may be non-JSON wrapper */
  }
  if (captured.length === 0 && raw.includes("function_call_output")) {
    const re =
      /"type"\s*:\s*"function_call_output"[\s\S]*?"call_id"\s*:\s*"([^"]+)"[\s\S]*?"output"\s*:\s*"((?:\\.|[^"\\])*)"/g;
    for (const match of raw.matchAll(re)) {
      try {
        captured.push({
          callId: match[1],
          outputText: JSON.parse(`"${match[2]}"`) as string,
        });
      } catch {
        captured.push({ callId: match[1], outputText: match[2] });
      }
    }
  }
  return captured;
}

function decodeToolPayload(outputText: string): Record<string, unknown> {
  try {
    return JSON.parse(outputText) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function recordToolOutputs(raw: string, sink: CapturedToolOutput[]) {
  sink.push(...captureFunctionCallOutputs(raw));
}

/** Poll until RUNNING, expire lease in PG, and confirm heartbeat renewal is refused. */
async function expireAndDenyHeartbeatForPreparation(preparationId: string): Promise<void> {
  await expireCognitiveWorkLeaseForPreparation(preparationId);
  const row = (
    await db
      .select({
        id: cognitiveWorks.id,
        ownerToken: cognitiveWorks.ownerToken,
        status: cognitiveWorks.status,
      })
      .from(cognitiveWorks)
      .where(eq(cognitiveWorks.preparationId, preparationId))
  )[0];
  if (!row?.ownerToken) {
    throw new Error(`owner token missing after lease expiry (${preparationId})`);
  }
  const leaseHeld = await heartbeatCognitiveWork({
    workId: row.id,
    ownerToken: row.ownerToken,
  });
  if (leaseHeld) {
    throw new Error(`heartbeat renewed after lease expiry (${row.id})`);
  }
}

/** Poll until RUNNING, expire lease in PG, and confirm the row is no longer held. */
async function expireCognitiveWorkLeaseForPreparation(preparationId: string): Promise<void> {
  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    const rows = await db
      .select({
        id: cognitiveWorks.id,
        status: cognitiveWorks.status,
        leaseUntil: cognitiveWorks.leaseUntil,
      })
      .from(cognitiveWorks)
      .where(eq(cognitiveWorks.preparationId, preparationId));
    const row = rows[0];
    if (row?.status === "RUNNING") {
      const expiredAt = new Date(Date.now() - COGNITIVE_LEASE_MS - 1);
      await db.update(cognitiveWorks).set({ leaseUntil: expiredAt }).where(eq(cognitiveWorks.id, row.id));
      const verify = await db
        .select({ leaseUntil: cognitiveWorks.leaseUntil })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.id, row.id));
      const leaseUntil = verify[0]?.leaseUntil;
      if (leaseUntil && leaseUntil.getTime() < Date.now()) {
        return;
      }
    }
    await new Promise((r) => setTimeout(r, 25));
  }
  throw new Error(`RUNNING cognitive work not found for preparation ${preparationId} (lease fencing barrier)`);
}

async function realProject(pilotId: string) {
  const preparation = await openOrCreatePreparation(pilotId);
  const projectName = `Residual ${newId("nm").slice(-8)}`;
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
  if (created.status !== "CREATED" || !created.projectId) throw new Error(created.status);
  return { preparation, projectId: created.projectId };
}

const FINAL_DOC = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Lire le document autorisé",
  projectIntention: "",
  desiredOutcome: "Synthèse sourcée",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Synthèse : EXTRAIT-D4-RESIDUAL visible dans le constat.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
  cognitiveWorkRelation: "INDEPENDENT",
};

const PROD_ARGS = {
  productionInstruction:
    "Construire un composant autonome limité à la règle demandée, sans autre effet et sans intégration.",
  acceptanceCriteria: ["Le refus est motivé lorsque la mission n'est pas consolidée"],
  desiredOutcome: "Un composant consultable",
  realizationOperation: "revise",
  mission: "Composant résiduel",
  willDo: "Évaluer la règle",
};

describe.sequential("E4-A residual integrated protections", () => {
  beforeEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    await ensureFrontierOpenAIClientInstalled({
      forceReinstall: true,
      fetch: globalThis.fetch,
      maxRetries: 0,
    });
  });
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("A — overlap parent/enfant on product path (child hold until recover)", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = applyDelegationEnv({ ...process.env });
    let missionId = "";
    let providerHttpResponses = 0;
    let parentCalls = 0;
    let childCalls = 0;
    let childWaiting = false;
    let overlapObserved = false;
    let releaseChild = () => undefined;
    let childEntered = () => undefined;
    const childHold = new Promise<void>((resolve) => {
      releaseChild = resolve;
    });
    const childReady = new Promise<void>((resolve) => {
      childEntered = resolve;
    });
    try {
      __resetProviderEmissionFrontierForTests();
      __resetFrontierOpenAIClientInstallForTests();
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 40 });
        }
        const raw = String(init?.body ?? "{}");
        const fromBody = raw.match(
          /msn_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
        )?.[0];
        if (fromBody) missionId = fromBody;
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        providerHttpResponses += 1;
        if (providerHttpResponses === 1) return attachProbeResponse(model);
        if (model === "gpt-6.1-terra") {
          childCalls += 1;
          if (childCalls === 1) {
            childWaiting = true;
            childEntered();
            await childHold;
            childWaiting = false;
          }
          return json({
            id: "resp_child",
            object: "response",
            status: "completed",
            model,
            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat overlap." }] }],
            output_text: "Constat overlap.",
            usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
          });
        }
        parentCalls += 1;
        if (parentCalls === 1) {
          return json({
            id: "resp_parent_launch",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_launch",
              name: "lancer_mission_lecture",
              arguments: JSON.stringify({
                objective: "Lire la note autorisée",
                expectedResult: "Un constat sourcé",
                scope: "analysis",
                allowedRefs: [],
                proposedModelId: "gpt-6.1-terra",
                proposedEffort: "medium",
              }),
            }],
            usage: { input_tokens: 40, output_tokens: 16, total_tokens: 56 },
          });
        }
        if (parentCalls === 2) {
          await Promise.race([
            childReady,
            new Promise<void>((resolve) => setTimeout(resolve, 2_000)),
          ]);
          overlapObserved = childWaiting;
          releaseChild();
          return json({
            id: "resp_parent_recover",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_recover",
              name: "recuperer_mission_lecture",
              arguments: JSON.stringify({ missionId }),
            }],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        return json({
          id: "resp_parent_final",
          object: "response",
          status: "completed",
          model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: JSON.stringify(FINAL_DOC) }] }],
          output_text: JSON.stringify(FINAL_DOC),
          usage: { input_tokens: 50, output_tokens: 20, total_tokens: 70 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      const session = await createDevTestSession("qa-a", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      await postUserMessageAndNora(session.pilotId, preparation.id, "Lis en parallèle.", {
        clientTurnKey: `qa_a1_${preparation.id}`,
      });
      expect(overlapObserved).toBe(true);
      expect(missionId).toMatch(/^msn_/);
      const works = await db
        .select({ id: cognitiveWorks.id, resourcesJson: cognitiveWorks.resourcesJson })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works).toHaveLength(1);
      const resourcesBefore = JSON.parse(works[0]!.resourcesJson ?? "{}") as { inputTokens?: number };
      expect(resourcesBefore.inputTokens).toBe(168);
    } finally {
      releaseChild();
      Object.assign(process.env, prev);
    }
  }, 90_000);

  it("A — lease expires during parent/child overlap (fencing, usages frozen)", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = applyDelegationEnv({ ...process.env });
    let missionId = "";
    let providerHttpResponses = 0;
    let parentCalls = 0;
    let childWaiting = false;
    let overlapObserved = false;
    let leaseExpiredConfirmed = false;
    let heartbeatDeniedDuringOverlap = false;
    let parentSegmentsAfterLeaseExpiry = 0;
    let releaseChild = () => undefined;
    let childEntered = () => undefined;
    const childHold = new Promise<void>((resolve) => {
      releaseChild = resolve;
    });
    const childReady = new Promise<void>((resolve) => {
      childEntered = resolve;
    });
    const preparationIdForLease = { id: "" };
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 40 });
        }
        const raw = String(init?.body ?? "{}");
        const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
        if (fromBody) missionId = fromBody;
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        providerHttpResponses += 1;
        if (providerHttpResponses === 1) return attachProbeResponse(model);
        if (model === "gpt-6.1-terra") {
          if (!childWaiting) {
            childWaiting = true;
            childEntered();
          }
          await childHold;
          childWaiting = false;
          return json({
            id: "resp_child_lease",
            object: "response",
            status: "completed",
            model,
            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat overlap." }] }],
            usage: { input_tokens: 30, output_tokens: 12 },
          });
        }
        parentCalls += 1;
        if (leaseExpiredConfirmed) {
          parentSegmentsAfterLeaseExpiry += 1;
        }
        if (parentCalls === 1) {
          return json({
            id: "resp_launch",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_launch",
              name: "lancer_mission_lecture",
              arguments: JSON.stringify({
                objective: "Lire",
                expectedResult: "Constat",
                scope: "analysis",
                allowedRefs: [],
                proposedModelId: "gpt-6.1-terra",
                proposedEffort: "medium",
              }),
            }],
            usage: { input_tokens: 40, output_tokens: 16 },
          });
        }
        if (parentCalls === 2) {
          await Promise.race([childReady, new Promise<void>((r) => setTimeout(r, 2_000))]);
          overlapObserved = childWaiting;
          if (!preparationIdForLease.id) {
            throw new Error("preparation id missing before lease expiry barrier");
          }
          await expireAndDenyHeartbeatForPreparation(preparationIdForLease.id);
          leaseExpiredConfirmed = true;
          heartbeatDeniedDuringOverlap = true;
          releaseChild();
          return json({
            id: "resp_recover",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_recover",
              name: "recuperer_mission_lecture",
              arguments: JSON.stringify({ missionId }),
            }],
            usage: { input_tokens: 36, output_tokens: 12 },
          });
        }
        if (leaseExpiredConfirmed && parentCalls > 2) {
          throw new Error(
            `unauthorized parent provider continuation after lease loss (parentCalls=${parentCalls})`,
          );
        }
        return json({
          id: "resp_final",
          object: "response",
          status: "completed",
          model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: JSON.stringify(FINAL_DOC) }] }],
          usage: { input_tokens: 50, output_tokens: 20 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      const session = await createDevTestSession("qa-a-lease", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      preparationIdForLease.id = preparation.id;
      const posted = await postUserMessageAndNora(session.pilotId, preparation.id, "Lis en parallèle avec bail.", {
        clientTurnKey: `qa_a_lease_${preparation.id}`,
      });
      expect(leaseExpiredConfirmed).toBe(true);
      expect(heartbeatDeniedDuringOverlap).toBe(true);
      expect(overlapObserved).toBe(true);
      const works = await db
        .select({
          id: cognitiveWorks.id,
          resourcesJson: cognitiveWorks.resourcesJson,
          status: cognitiveWorks.status,
          interruptCause: cognitiveWorks.interruptCause,
          leaseUntil: cognitiveWorks.leaseUntil,
        })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works).toHaveLength(1);
      expect(works[0]!.leaseUntil).toBeTruthy();
      expect(works[0]!.leaseUntil!.getTime()).toBeLessThan(Date.now());
      const overlapResources = JSON.parse(works[0]!.resourcesJson ?? "{}") as { inputTokens?: number };
      expect(overlapResources.inputTokens).not.toBe(168);
      expect(posted.status).not.toBe("COMPLETE");
      if (posted.cognitiveWork?.suspendReason != null && posted.cognitiveWork.suspendReason !== "") {
        expect(posted.cognitiveWork.suspendReason).toBe("COGNITIVE_LEASE_LOST");
      }
      if (works[0]!.interruptCause != null && works[0]!.interruptCause !== "") {
        expect(works[0]!.interruptCause).toBe("COGNITIVE_LEASE_LOST");
      }
      if (parentSegmentsAfterLeaseExpiry > 1) {
        throw new Error(
          `parent continued provider turns after lease loss (segments=${parentSegmentsAfterLeaseExpiry})`,
        );
      }
    } finally {
      releaseChild();
      Object.assign(process.env, prev);
    }
  }, 90_000);

  it("B — child Runner reads seeded D4 revision on product path (scope documents)", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = applyDelegationEnv({ ...process.env });
    const docBody = "EXTRAIT-D4-RESIDUAL contenu de preuve.";
    let missionId = "";
    let providerHttpResponses = 0;
    let parentCalls = 0;
    let childCalls = 0;
    let documentId = "";
    let revisionId = "";
    const toolOutputs: CapturedToolOutput[] = [];
    try {
      const session = await createDevTestSession("qa-b-doc", { host: "127.0.0.1:3199" });
      const { preparation, projectId } = await realProject(session.pilotId);
      documentId = newId("doc");
      revisionId = newId("drev");
      await db.insert(documents).values({
        id: documentId,
        preparationId: preparation.id,
        ownerPilotId: session.pilotId,
        projectId,
        title: "Note résiduelle",
      });
      await db.insert(documentRevisions).values({
        id: revisionId,
        documentId,
        revisionNumber: 1,
        contentMarkdown: docBody,
        status: "AVAILABLE",
      });
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 40 });
        }
        const raw = String(init?.body ?? "{}");
        recordToolOutputs(raw, toolOutputs);
        const fromBody = raw.match(
          /msn_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
        )?.[0];
        if (fromBody) missionId = fromBody;
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        providerHttpResponses += 1;
        if (providerHttpResponses === 1) return attachProbeResponse(model);
        if (model === "gpt-6.1-terra") {
          childCalls += 1;
          if (childCalls === 1) {
            return json({
              id: "resp_child_tool",
              object: "response",
              status: "completed",
              model,
              output: [{
                type: "function_call",
                call_id: "call_read_doc",
                name: "read_project_document_revision",
                arguments: JSON.stringify({ documentId, revisionId }),
              }],
              usage: { input_tokens: 18, output_tokens: 6, total_tokens: 24 },
            });
          }
          return json({
            id: "resp_child_done",
            object: "response",
            status: "completed",
            model,
            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child ack" }] }],
            usage: { input_tokens: 22, output_tokens: 8, total_tokens: 30 },
          });
        }
        parentCalls += 1;
        if (parentCalls === 1) {
          return json({
            id: "resp_parent_launch",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_launch",
              name: "lancer_mission_lecture",
              arguments: JSON.stringify({
                objective: "Lire le document",
                expectedResult: "Extrait publié",
                scope: "documents",
                allowedRefs: [`${documentId}@${revisionId}`],
                proposedModelId: "gpt-6.1-terra",
                proposedEffort: "medium",
              }),
            }],
            usage: { input_tokens: 40, output_tokens: 16, total_tokens: 56 },
          });
        }
        if (parentCalls === 2) {
          return json({
            id: "resp_parent_recover",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_recover",
              name: "recuperer_mission_lecture",
              arguments: JSON.stringify({ missionId }),
            }],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        return json({
          id: "resp_parent_final",
          object: "response",
          status: "completed",
          model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: JSON.stringify(FINAL_DOC) }] }],
          output_text: JSON.stringify(FINAL_DOC),
          usage: { input_tokens: 50, output_tokens: 20, total_tokens: 70 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      const posted = await postUserMessageAndNora(session.pilotId, preparation.id, "Lis le document autorisé.", {
        clientTurnKey: `qa_b_doc_${preparation.id}`,
      });
      expect(missionId).toMatch(/^msn_/);
      const d4Payloads = toolOutputs
        .filter((row) => row.callId === "call_read_doc" || decodeToolPayload(row.outputText).status != null)
        .map((row) => decodeToolPayload(row.outputText));
      const fromRunner = d4Payloads.find((p) => p.status === "AVAILABLE");
      expect(fromRunner).toBeTruthy();
      const excerpt = String(fromRunner!.contentExcerpt ?? "");
      expect(excerpt).toContain("EXTRAIT-D4-RESIDUAL");
      expect(String(fromRunner!.revisionId ?? revisionId)).toBe(revisionId);
      expect(Number(fromRunner!.charsCharged ?? 0)).toBeGreaterThan(0);
      expect(Number(fromRunner!.charsCharged)).toBeLessThanOrEqual(JSON.stringify(fromRunner).length + 5);
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((m) => m.id === posted.assistantMessageId);
      expect(assistant?.content).toContain("EXTRAIT-D4-RESIDUAL");
    } finally {
      Object.assign(process.env, prev);
    }
  }, 90_000);

  it("B — child Runner git_read via scripted GitHub on product path", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = applyDelegationEnv({ ...process.env });
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    let missionId = "";
    let providerHttpResponses = 0;
    let parentCalls = 0;
    let childCalls = 0;
    const repositoryId = newId("repo");
    const linkId = newId("link");
    const authorizationId = newId("auth");
    const filePath = "notes/residual.txt";
    const fileText = "GIT-RESIDUAL-CONTENT";
    let pilotId = "";
    let projectId = "";
    const gitToolOutputs: CapturedToolOutput[] = [];
    try {
      const session = await createDevTestSession("qa-b-git", { host: "127.0.0.1:3199" });
      pilotId = session.pilotId;
      const { preparation, projectId: pid } = await realProject(pilotId);
      projectId = pid;
      resetScriptedStore(pilotId);
      await db.insert(integrationAuthorizations).values({
        id: authorizationId,
        pilotId,
        provider: "github",
        status: "CONNECTED",
      });
      const fullName = "example/residual";
      await db.insert(authorizedRepositories).values({
        id: repositoryId,
        pilotId,
        authorizationId,
        owner: "example",
        name: "residual",
        fullName,
        status: "ACTIVE",
      });
      await db.insert(projectGitLinks).values({
        id: linkId,
        projectId,
        pilotId,
        repositoryId,
        status: "ATTACHED",
      });
      scriptedPutFile(pilotId, fullName, filePath, "main", fileText);
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 40 });
        }
        const raw = String(init?.body ?? "{}");
        recordToolOutputs(raw, gitToolOutputs);
        const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
        if (fromBody) missionId = fromBody;
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        providerHttpResponses += 1;
        if (providerHttpResponses === 1) return attachProbeResponse(model);
        if (model === "gpt-6.1-terra") {
          childCalls += 1;
          if (childCalls === 1) {
            return json({
              id: "resp_child_git_tool",
              object: "response",
              status: "completed",
              model,
              output: [{
                type: "function_call",
                call_id: "call_git",
                name: "read_git_file",
                arguments: JSON.stringify({ repositoryId, path: filePath, ref: "main" }),
              }],
              usage: { input_tokens: 28, output_tokens: 10, total_tokens: 38 },
            });
          }
          return json({
            id: "resp_child_git_done",
            object: "response",
            status: "completed",
            model,
            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child git ack" }] }],
            usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
          });
        }
        parentCalls += 1;
        if (parentCalls === 1) {
          return json({
            id: "resp_parent_launch",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_launch",
              name: "lancer_mission_lecture",
              arguments: JSON.stringify({
                objective: "Lire git",
                expectedResult: "Extrait",
                scope: "git_read",
                allowedRefs: [`${repositoryId}:${filePath}`],
                proposedModelId: "gpt-6.1-terra",
                proposedEffort: "medium",
              }),
            }],
            usage: { input_tokens: 40, output_tokens: 16, total_tokens: 56 },
          });
        }
        if (parentCalls === 2) {
          return json({
            id: "resp_parent_recover",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_recover",
              name: "recuperer_mission_lecture",
              arguments: JSON.stringify({ missionId }),
            }],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        return json({
          id: "resp_parent_final",
          object: "response",
          status: "completed",
          model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Synthèse git résiduelle." }] }],
          output_text: "Synthèse git résiduelle.",
          usage: { input_tokens: 50, output_tokens: 20, total_tokens: 70 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      await postUserMessageAndNora(pilotId, preparation.id, "Lis le fichier git autorisé.", {
        clientTurnKey: `qa_b_git_${preparation.id}`,
      });
      expect(missionId).toMatch(/^msn_/);
      const gitRead = gitToolOutputs
        .map((row) => decodeToolPayload(row.outputText))
        .find((p) => p.status === "AVAILABLE" || String(p.excerpt ?? "").includes("GIT-RESIDUAL"));
      expect(gitRead).toBeTruthy();
      expect(String(gitRead!.excerpt ?? gitRead!.content ?? "")).toContain("GIT-RESIDUAL-CONTENT");
      expect(Number(gitRead!.charsCharged ?? 0)).toBeGreaterThan(0);
    } finally {
      if (pilotId) resetScriptedStore(pilotId);
      if (linkId) await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
      if (repositoryId) await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
      if (authorizationId) {
        await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
      }
      Object.assign(process.env, prev);
    }
  }, 90_000);

  it("C — nora-adapter refuses production before mission recovery on product path", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = applyDelegationEnv({ ...process.env });
    process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS = "64";
    let missionId = "";
    let providerHttpResponses = 0;
    let parentCalls = 0;
    let childDone = false;
    let productionCallOffered = false;
    let parentRunnerExposesProductionTool = false;
    let childRunnerExposesProductionTool = false;
    const toolOutputs: CapturedToolOutput[] = [];
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 40 });
        }
        const raw = String(init?.body ?? "{}");
        recordToolOutputs(raw, toolOutputs);
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        if (raw.includes("submit_cursor_contract_production")) {
          if (model === "gpt-6.1-terra") {
            childRunnerExposesProductionTool = true;
          } else if (model && !url.includes("/input_tokens")) {
            parentRunnerExposesProductionTool = true;
          }
        }
        const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
        if (fromBody) missionId = fromBody;
        providerHttpResponses += 1;
        if (providerHttpResponses === 1) return attachProbeResponse(model);
        if (raw.includes("function_call_output") && raw.includes("call_recover")) {
          return json({
            id: "resp_parent_final_after_recover",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: JSON.stringify(FINAL_DOC) }],
            }],
            output_text: JSON.stringify(FINAL_DOC),
            usage: { input_tokens: 50, output_tokens: 20, total_tokens: 70 },
          });
        }
        if (raw.includes("function_call_output") && raw.includes("call_prod_early")) {
          return json({
            id: "resp_recover_after_refusal",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_recover",
              name: "recuperer_mission_lecture",
              arguments: JSON.stringify({ missionId }),
            }],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        if (model === "gpt-6.1-terra") {
          childDone = true;
          return json({
            id: "resp_child",
            object: "response",
            status: "completed",
            model,
            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat mission." }] }],
            output_text: "Constat mission.",
            usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
          });
        }
        parentCalls += 1;
        if (parentCalls === 1) {
          return json({
            id: "resp_launch",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_launch",
              name: "lancer_mission_lecture",
              arguments: JSON.stringify({
                objective: "Lire",
                expectedResult: "Constat",
                scope: "analysis",
                allowedRefs: [],
                proposedModelId: "gpt-6.1-terra",
                proposedEffort: "medium",
              }),
            }],
            usage: { input_tokens: 40, output_tokens: 16, total_tokens: 56 },
          });
        }
        if (parentCalls === 2) {
          productionCallOffered = true;
          return json({
            id: "resp_prod_early",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_prod_early",
              name: "submit_cursor_contract_production",
              arguments: JSON.stringify(PROD_ARGS),
            }],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        if (parentCalls === 3) {
          return json({
            id: "resp_recover",
            object: "response",
            status: "completed",
            model,
            output: [{
              type: "function_call",
              call_id: "call_recover",
              name: "recuperer_mission_lecture",
              arguments: JSON.stringify({ missionId }),
            }],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        return json({
          id: "resp_parent_final",
          object: "response",
          status: "completed",
          model,
          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: JSON.stringify(FINAL_DOC) }] }],
          output_text: JSON.stringify(FINAL_DOC),
          usage: { input_tokens: 50, output_tokens: 20, total_tokens: 70 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
      const session = await createDevTestSession("qa-c", { host: "127.0.0.1:3199" });
      const { preparation, projectId } = await realProject(session.pilotId);
      const projectRow = (
        await db.select({ id: projects.id, ownerPilotId: projects.ownerPilotId }).from(projects).where(eq(projects.id, projectId))
      )[0];
      expect(projectRow?.id).toBe(projectId);
      expect(projectRow?.ownerPilotId).toBe(session.pilotId);
      const prepLink = (
        await db
          .select({ projectId: preparationProjectLinks.projectId })
          .from(preparationProjectLinks)
          .where(eq(preparationProjectLinks.preparationId, preparation.id))
      )[0];
      expect(prepLink?.projectId).toBe(projectId);
      const contractsBefore = (
        await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, projectId))
      ).length;
      const posted = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Lance une mission de lecture en parallèle, puis appelle submit_cursor_contract_production avant récupérer_mission_lecture.",
        { clientTurnKey: `qa_c_${preparation.id}` },
      );
      expect(parentRunnerExposesProductionTool).toBe(true);
      expect(childRunnerExposesProductionTool).toBe(false);
      expect(childDone).toBe(true);
      expect(missionId).toMatch(/^msn_/);
      expect(
        productionCallOffered,
        `BLOCKED: nora turn ended after launch/child without scheduling submit_cursor_contract_production (parentCalls=${parentCalls}, outputs=${toolOutputs.map((r) => r.callId).join(",") || "none"})`,
      ).toBe(true);
      const contractsAfter = (
        await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, projectId))
      ).length;
      expect(contractsAfter).toBe(contractsBefore);
      const prodEarlyOutput = toolOutputs.find((row) => row.callId === "call_prod_early");
      expect(
        prodEarlyOutput,
        `BLOCKED: missing call_prod_early function_call_output after provider offered the tool (parentCalls=${parentCalls}, turnStatus=${posted.status}, captured=${toolOutputs.map((r) => `${r.callId}:${r.outputText.slice(0, 80)}`).join("|") || "none"})`,
      ).toBeDefined();
      expect(prodEarlyOutput!.callId).toBe("call_prod_early");
      const refusal = decodeToolPayload(prodEarlyOutput!.outputText);
      expect(refusal.status).toBe("NOT_READY");
      expect(refusal.reason).toBe("MISSION_NOT_CONSOLIDATED");
      expect(refusal.versionWritten).toBe(false);
      const messages = await listMessages(session.pilotId, preparation.id);
      const joined = JSON.stringify(messages);
      expect(joined).not.toMatch(/technicalContractId|"contractId"\s*:\s*"ctc_/);
      expect(posted.status).toBe("COMPLETE");
    } finally {
      Object.assign(process.env, prev);
    }
  }, 90_000);
});