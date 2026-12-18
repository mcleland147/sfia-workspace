import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { authorizedRepositories, documentRevisions, effectAttempts, integrationAuthorizations, providerUsageObservations } from "@/db/schema";
import { openOrResumeCognitiveWork, releaseCognitiveWorkLease } from "@/domains/conversation/cognitive-work";
import { generateNoraReply, mustUseNoraFixture, noraFixtureFlagsOutsideDev } from "@/domains/conversation/nora-adapter";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { unavailableQualification } from "@/domains/conversation/semantic-qualification";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { recordProviderUsageObservation } from "@/domains/conversation/usage-accounting";
import { reviseDocument, savePreparationDocument } from "@/domains/document/service";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  refuseCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import {
  authorizePublication,
  dispatchPublication,
  preparePublication,
} from "@/domains/execution/effect-service";
import { readScriptedDispatchCount, __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { createTechnicalContract } from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
import { readGitCommit } from "@/domains/integrations/resource-service";
import { capitalizeAcquis, ensureSubject, openPoint, selectRelevantKnowledgeContext } from "@/domains/knowledge/service";
import { getPilotageProjection, openCycle } from "@/domains/pilotage/service";
import { newId } from "@/lib/ids";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";

function contractBody(): TechnicalContractBody {
  return withScriptedRestitution({
    title: "Chaîne synthétique",
    engagements: {
      willDo: "qualifier le socle",
      willNotDo: "appeler un fournisseur",
      expectedResult: "tentative scriptée",
      pilotControl: "décision du Pilote",
    },
    volets: {
      mission: "socle",
      perimeter: "synthétique",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "handoff",
      integrity: "empreinte",
    },
    instructionText: "Exécuter uniquement la frontière scriptée.",
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["un seul envoi"], expectedProofs: [] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["aucun retour fournisseur"],
    gitScope: null,
  });
}

beforeAll(() => {
  process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-ci-workspace-"));
  __resetScriptedCursorRunsForTests();
});

describe("knowledge, documents, cognition and cost", () => {
  it("persists a subject, an acquis and an open point, then selects them", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Connaissance");
    const subject = await ensureSubject(seeded.pilotId, seeded.preparationId, "Sujet synthétique");
    expect(subject.status).toBe("AVAILABLE");
    if (subject.status !== "AVAILABLE") throw new Error("subject was not created");
    const acquis = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Le socle conserve ce constat synthétique.",
      subjectId: subject.subjectId,
      provenance: { sourceKind: "pilot", epistemic: "observed" },
    });
    expect(acquis.status).toBe("AVAILABLE");
    const point = await openPoint(seeded.pilotId, seeded.preparationId, {
      statement: "Un point ouvert reste à trancher.",
      subjectId: subject.subjectId,
      provenance: { sourceKind: "pilot", epistemic: "observed" },
    });
    expect(point.status).toBe("AVAILABLE");
    const selected = await selectRelevantKnowledgeContext(
      seeded.pilotId,
      seeded.preparationId,
      "constat synthétique",
      { preferredSubjectIds: [subject.subjectId] },
    );
    expect(selected.snippets.join("\n")).toContain("constat synthétique");
    const other = await seedPilotProjectWithCognitiveFiliation("Autre");
    await expect(
      selectRelevantKnowledgeContext(other.pilotId, seeded.preparationId, "constat"),
    ).rejects.toThrow();
  });

  it("creates a document and then a distinct revision", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Document");
    const created = await savePreparationDocument(
      seeded.pilotId,
      seeded.preparationId,
      "Note",
      "# Version une",
      undefined,
      { correlationKey: newId("corr") },
    );
    expect(created.status).toBe("AVAILABLE");
    if (created.status !== "AVAILABLE") throw new Error("document was not created");
    const revised = await reviseDocument(seeded.pilotId, seeded.preparationId, {
      documentId: created.documentId,
      sourceRevisionId: created.revisionId,
      observedHeadRevisionId: created.revisionId,
      contentMarkdown: "# Version deux",
      correlationKey: newId("corr"),
    });
    expect(revised.status).toBe("AVAILABLE");
    if (revised.status !== "AVAILABLE") throw new Error("revision was not created");
    expect(revised.revisionId).not.toBe(created.revisionId);
    expect(revised.revisionNumber).toBeGreaterThan(created.revisionNumber);
  });

  it("resumes the same cognitive work and records one cost observation", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Cognition");
    const opened = await openOrResumeCognitiveWork({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      objective: "Qualifier le socle synthétique",
    });
    await releaseCognitiveWorkLease({
      workId: opened.work.id,
      ownerToken: opened.ownerToken,
      status: "COMPLETE",
    });
    const resumed = await openOrResumeCognitiveWork({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      objective: "Qualifier le socle synthétique",
      workId: opened.work.id,
    });
    expect(resumed.work.id).toBe(opened.work.id);
    expect(resumed.resumed).toBe(true);
    const key = newId("usage");
    const first = await recordProviderUsageObservation({
      idempotencyKey: key,
      status: "succeeded",
      granularity: "GENERATION_AGGREGATE",
      ownerPilotId: seeded.pilotId,
      projectId: seeded.projectId,
      inputTokens: 3,
      outputTokens: 2,
    });
    const second = await recordProviderUsageObservation({
      idempotencyKey: key,
      status: "succeeded",
      granularity: "GENERATION_AGGREGATE",
      ownerPilotId: seeded.pilotId,
      projectId: seeded.projectId,
      inputTokens: 3,
      outputTokens: 2,
    });
    expect(first.inserted).toBe(true);
    expect(second.inserted).toBe(false);
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.idempotencyKey, key));
    expect(rows).toHaveLength(1);
  });
});

describe("github frontier and pilotage", () => {
  it("reads the scripted commit of an attached repository and refuses another pilot", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Git");
    const authorizationId = newId("auth");
    const repositoryId = newId("repo");
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId: seeded.pilotId,
      status: "CONNECTED",
      accountLogin: "synthetic",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: seeded.pilotId,
      authorizationId,
      owner: "synthetic",
      name: "studio",
      fullName: "synthetic/studio",
    });
    const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repositoryId);
    expect(attached.status === "ATTACHED" || attached.status === "ALREADY_ATTACHED").toBe(true);
    const commit = await readGitCommit({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      repositoryId,
      ref: "main",
    });
    expect(commit.status).toBe("AVAILABLE");
    expect(commit.sha).toHaveLength(40);
    const other = await seedPilotProjectWithCognitiveFiliation("Git autre");
    await expect(
      readGitCommit({
        pilotId: other.pilotId,
        projectId: seeded.projectId,
        repositoryId,
        ref: commit.sha,
      }),
    ).rejects.toThrow();
  });

  it("opens a cycle, keeps its projection, and refuses an unknown cycle type", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Trajectoire");
    const opened = await openCycle(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("cmd"),
      expectedRevision: 0,
      sourceRef: "synthetic-trajectory",
      cycleType: "CADRAGE",
      objective: "Qualifier le socle",
    });
    expect(opened.status === "APPLIED" || opened.status === "ALREADY_APPLIED").toBe(true);
    const projection = await getPilotageProjection(seeded.pilotId, seeded.projectId);
    expect(projection.cycle?.cycleType).toBe("CADRAGE");
    const refused = await openCycle(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("cmd"),
      expectedRevision: projection.revision,
      sourceRef: "invalid-cycle",
      cycleType: "NOT_A_CYCLE" as "CADRAGE",
    });
    expect(refused.status).toBe("REJECTED");
    expect(refused.reason).toContain("inconnu");
  });
});

describe("governed realization chain", () => {
  it("refuses before an effect, then sends a scripted execution once", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Réalisation");
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: "ci-chain",
      body: contractBody(),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
      interventionTitle: "Intervention synthétique",
      interventionObjective: "Qualifier la chaîne",
    });
    expect(ready.status).toBe("READY");
    const refused = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const refusal = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: refused.attemptId,
      statement: "Le Pilote refuse avant l'effet",
      inspectedFingerprint: ready.fingerprint,
    });
    expect(refusal.status).toBe("CANCELLED");
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: refused.attemptId,
      }),
    ).rejects.toThrow();

    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await expect(
      authorizeCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
        statement: "mauvaise version",
        inspectedFingerprint: "not-the-contract",
        confirmed: true,
      }),
    ).rejects.toThrow();
    const authorized = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Le Pilote autorise cette version",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    expect(authorized.status).toBe("AUTHORIZED");
    const before = readScriptedDispatchCount();
    const raced = await Promise.allSettled([
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ]);
    const primary = raced.filter((result) => result.status === "fulfilled" && result.value.idempotent !== true);
    expect(primary).toHaveLength(1);
    expect(readScriptedDispatchCount() - before).toBe(1);
    const stored = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    expect(stored?.status).toBe("COMPLETED");
    const resumed = await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(resumed.idempotent).toBe(true);
    expect(readScriptedDispatchCount() - before).toBe(1);
    const marker = `Restitution ${prepared.attemptId}`;
    let mobilizedAttempt = "";
    const returned = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Reprendre le travail courant.",
      {
        correlationKey: newId("corr"),
        realizationAttachment: { attemptId: prepared.attemptId },
        generateReply: async (input) => {
          mobilizedAttempt = input.toolScope?.attemptId ?? "";
          const policy = buildCognitivePolicy("reprise");
          return {
            generationId: newId("gen"),
            mode: "provider-simulated" as const,
            status: "COMPLETE" as const,
            content: marker,
            policy,
            modelRequested: policy.modelRequested,
            modelApplied: "provider-simulated",
            effortRequested: policy.effortRequested,
            effortApplied: null,
            attempts: [{
              attemptId: newId("nat"),
              kind: "non_stream" as const,
              outcome: "SUCCESS" as const,
              providerContacted: "NO" as const,
              notes: "ci_boundary_substitute",
            }],
            toolCallsObserved: 0,
            d4CharsReturned: 0,
            qualification: unavailableQualification("CI_BOUNDARY_SUBSTITUTE", marker),
          };
        },
      },
    );
    expect(returned.status).toBe("COMPLETE");
    expect(mobilizedAttempt).toBe(prepared.attemptId);
    expect(readScriptedDispatchCount() - before).toBe(1);
    const resumedMessages = await listMessages(seeded.pilotId, seeded.preparationId);
    expect(resumedMessages.some((message) => JSON.stringify(message).includes(marker))).toBe(true);
    const analysis = await generateNoraReply({
      userText: "Analyser la tentative synthétique",
      contextSnippets: [],
      toolScope: {
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
        preparationId: seeded.preparationId,
        operationId: "op-ci-analysis",
      },
    });
    expect(analysis.mode).not.toBe("openai-agents-sdk-live");
    expect(analysis.status).toBe("FAILED");
    expect(JSON.stringify(analysis)).not.toContain("sk-");
    expect(analysis.attempts.some((attempt) => attempt.providerContacted === "YES")).toBe(false);
    // Former expectation accepted a provider-simulated substitute or the sentence
    // "Aucun appel OpenAI". The lane now fails closed with an explicit unavailable reason.
    const unavailable = JSON.stringify(analysis.qualification);
    expect(
      unavailable.includes("NORA_LIVE_KEY_REQUIRED") ||
        unavailable.includes("Aucun appel OpenAI") ||
        analysis.content.includes("Aucun appel OpenAI"),
    ).toBe(true);
    expect(mustUseNoraFixture()).toBe(false);
    process.env.STUDIO_FORCE_NORA_FIXTURE = "1";
    expect(noraFixtureFlagsOutsideDev()).toBe(true);
    const blocked = await generateNoraReply({
      userText: "Ne pas appeler le fournisseur",
      contextSnippets: [],
    });
    expect(JSON.stringify(blocked)).toContain("NORA_FIXTURE_LANE_FORBIDDEN");
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
  });
});

describe("substituted Nora turn", () => {
  it("persists one conductor reply without contacting OpenAI", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const preparation = await openOrCreatePreparation(seeded.pilotId);
    let calls = 0;
    const reply = "Réponse de qualification substituée.";
    const substitute = async () => {
      calls += 1;
      const policy = buildCognitivePolicy("périmètre");
      return {
        generationId: newId("gen"),
        mode: "provider-simulated" as const,
        status: "COMPLETE" as const,
        content: reply,
        policy,
        modelRequested: policy.modelRequested,
        modelApplied: "provider-simulated",
        effortRequested: policy.effortRequested,
        effortApplied: null,
        attempts: [{
          attemptId: newId("nat"),
          kind: "non_stream" as const,
          outcome: "SUCCESS" as const,
          providerContacted: "NO" as const,
          notes: "ci_boundary_substitute",
        }],
        toolCallsObserved: 0,
        d4CharsReturned: 0,
        qualification: unavailableQualification("CI_BOUNDARY_SUBSTITUTE", reply),
      };
    };
    const result = await postUserMessageAndNora(seeded.pilotId, preparation.id, "Décris le périmètre synthétique.", {
      correlationKey: newId("corr"),
      generateReply: substitute,
    });
    expect(calls).toBeGreaterThan(0);
    expect(result.noraMode).toBe("provider-simulated");
    expect(result.status).toBe("COMPLETE");
    const messages = await listMessages(seeded.pilotId, preparation.id);
    expect(messages.some((message) => JSON.stringify(message).includes(reply))).toBe(true);
  });
});

describe("governed documentary publication", () => {
  it("publishes one exact revision through the substituted frontier and refuses an unmandated dispatch", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Publication");
    const saved = await savePreparationDocument(
      seeded.pilotId,
      seeded.preparationId,
      "Note de publication",
      "# Note de publication\n",
      undefined,
      { correlationKey: newId("ck") },
    );
    expect(saved.status).toBe("AVAILABLE");
    if (!("documentId" in saved) || !saved.documentId) throw new Error("document missing");
    const revision = (
      await db.select().from(documentRevisions).where(and(
        eq(documentRevisions.documentId, saved.documentId),
        eq(documentRevisions.status, "AVAILABLE"),
      )).limit(1)
    )[0];
    expect(revision?.id).toBeTruthy();
    const authorizationId = newId("auth");
    const repositoryId = newId("repo");
    const fullName = `synthetic/note-${repositoryId.slice(-6)}`;
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId: seeded.pilotId,
      status: "CONNECTED",
      accountLogin: "synthetic",
      installationId: "9001",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: seeded.pilotId,
      authorizationId,
      owner: "synthetic",
      name: "note",
      fullName,
      permissionsJson: JSON.stringify({ contents: "write", pull_requests: "write" }),
    });
    const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repositoryId);
    expect(attached.status === "ATTACHED" || attached.status === "ALREADY_ATTACHED").toBe(true);
    const prepared = await preparePublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      documentId: saved.documentId,
      revisionId: revision!.id,
      repositoryId,
      targetPath: "docs/note.md",
      targetBranch: "main",
      correlationKey: newId("corr"),
    });
    expect(prepared.status).toBe("PREPARED");
    expect(prepared.plan?.documentId).toBe(saved.documentId);
    expect(prepared.plan?.revisionId).toBe(revision!.id);
    await expect(dispatchPublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    })).rejects.toThrow(/non autorisée/i);
    const mandated = await authorizePublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Je mandate la publication de cette note",
      inspectedFingerprint: prepared.plan!.inspection.inspectionFingerprint,
    });
    expect(mandated.status).toBe("AUTHORIZED");
    const published = await dispatchPublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(published.status).toBe("COMPLETED");
    const again = await dispatchPublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(again.idempotent).toBe(true);
    const rows = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, seeded.projectId));
    expect(rows.some((row) => row.id === prepared.attemptId && row.kind === "GIT_PUBLICATION" && row.status === "COMPLETED")).toBe(true);
    expect(rows.some((row) => row.kind === "GIT_MERGE")).toBe(false);
    const other = await seedPilotProjectWithCognitiveFiliation("Publication autre");
    await expect(dispatchPublication({
      pilotId: other.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    })).rejects.toThrow();
  });
});
