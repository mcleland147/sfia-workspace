/**
 * C2B discriminants: hidden observations, a consulted new proof,
 * the shared analysis owner, and the C3 read.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  effectAttempts,
  integrationAuthorizations,
  pilots,
  projectGitLinks,
  projects,
  realizationHandoffs,
  realizationInterventions,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { GET as getAttempt } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/route";
import { GET as listAttempts } from "@/app/api/projects/[projectId]/realization/attempts/route";
import { POST } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
import { requireStudioSession } from "@/domains/identity/session";
import {
  listRealizationEvidence,
  readAttemptWorkspaceFile,
  readAuthorizedContract,
  readRealizationHandoffReport,
  readSdkOriginalReport,
  readStudioQualification,
} from "@/domains/proofs/d8-evidence-read";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { storeEvidenceCapture } from "@/domains/proofs/evidence-captures";
import {
  attachValidatedRealizationAnalysis,
  conductRealizationAnalysis,
  loadRealizationAnalysisForContinuity,
  parseRealizationAnalysis,
  type RealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

const hasDb = Boolean(process.env.DATABASE_URL);
const criterion = "le module exporte function processWidget";
const secret = "SECRET_OBSERVATION_PHRASE";

describe.skipIf(!hasDb)("C2B realization analysis", () => {
  const pilotId = newId("pilot");
  const projectId = newId("proj");
  const interventionId = newId("riv");
  const contractId = newId("tctr");
  const attemptId = newId("efx");
  const bareAttemptId = newId("efx");
  const handoffId = newId("rhf");
  const qualId = newId("rqual");
  const authorizationId = newId("auth");
  const repositoryId = newId("repo");
  const linkId = newId("link");
  const now = new Date();

  const insufficient = {
    retained: true,
    criterionEvidence: {
      [criterion]: { refs: ["src/widget.ts"], verified: false },
    },
    gitFacts: [],
    gitFactsVerified: true,
    gitRequired: false,
    sourceContradiction: false,
    manifest: {
      filesCreated: ["src/widget.ts"],
      testsDeclared: ["unit"],
      testsCaptured: ["unit"],
      gaps: [],
    },
  };

  beforeAll(async () => {
    process.env.SFIA_EVIDENCE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c2b-evidence-"));
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `dev-c2b-${pilotId.slice(-6)}`,
      displayName: "Pilote",
    });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "C2B" });
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "C2B",
      objective: "analyser une réalisation",
    });
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: "c2b",
      version: 1,
      fingerprint: "fp-c2b",
      status: "READY",
      title: "Rendre le traitement explicite",
      instructionText: "Exposer processWidget",
      acceptanceJson: JSON.stringify({ criteria: [criterion], expectedProofs: ["fichier"] }),
      exclusionsJson: JSON.stringify(["pas de publication"]),
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "REVOKED",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "example",
      name: "detached",
      fullName: "example/detached",
      status: "REMOVED",
    });
    await db.insert(projectGitLinks).values({
      id: linkId,
      projectId,
      pilotId,
      repositoryId,
      status: "DETACHED",
    });
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: `c2b-${attemptId}`,
      fingerprint: "fp-c2b",
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        contractId,
        contractVersion: 1,
        contractFingerprint: "fp-c2b",
        effectProviderMode: "SCRIPTED",
        gitScope: { repositoryFullName: "local-bare/scripted-restitution", required: false },
        workspaceCwd: "",
      }),
      resultJson: JSON.stringify({
        terminalStatus: "finished",
        sdkOriginalReport: {
          originalText: "Rapport SDK : le traitement est déclaré, le test unitaire est annoncé PASS.",
        },
        tripleRestitution: {
          sdk: { availability: "available" },
          handoff: { repository: "local-bare/scripted-restitution" },
          productions: { repository: "local-bare/scripted-restitution" },
          productionRefs: [
            {
              path: "src/widget.ts",
              commitSha: "abc123",
              availability: "available",
              content: "export function processWidget() { return 1 }\n",
            },
          ],
        },
        studioQualificationObservations: { ...insufficient, note: secret },
      }),
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(effectAttempts).values({
      id: bareAttemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: `c2b-bare-${bareAttemptId}`,
      fingerprint: "fp-bare",
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        contractId,
        effectProviderMode: "LIVE",
        gitScope: { repositoryFullName: "example/detached", required: false },
        workspaceCwd: "/tmp/not-used",
      }),
      resultJson: JSON.stringify({ studioQualificationObservations: { retained: true, secret } }),
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId,
      pilotId,
      contractId,
      contractVersion: 1,
      contractFingerprint: "fp-c2b",
      status: "RECEIVED",
      reportMarkdown: "Compte rendu : le traitement a été ajouté. Le test est annoncé PASS.",
      manifestJson: JSON.stringify({ filesCreated: ["src/widget.ts"] }),
      integrityHash: "hash-c2b",
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(realizationQualifications).values({
      id: qualId,
      attemptId,
      handoffId,
      projectId,
      pilotId,
      status: "RECORDED",
      rubricsJson: "[]",
      verdict: "PARTIAL",
      limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snapshot-initial"]),
      historyJson: "[]",
      createdAt: now,
      updatedAt: now,
    });
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId,
      sessionId: "c2b",
      authMode: "dev",
    } as never);
  });

  afterAll(async () => {
    await db.delete(realizationQualifications).where(eq(realizationQualifications.projectId, projectId));
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.projectId, projectId));
    await db.delete(effectAttempts).where(eq(effectAttempts.projectId, projectId));
    await db.delete(technicalContracts).where(eq(technicalContracts.projectId, projectId));
    await db.delete(realizationInterventions).where(eq(realizationInterventions.projectId, projectId));
    await db.delete(projectGitLinks).where(eq(projectGitLinks.projectId, projectId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
  });

  it("does not return internal observations from the attempt APIs", async () => {
    const one = await getAttempt(new Request("http://127.0.0.1/attempt"), {
      params: Promise.resolve({ projectId, attemptId }),
    });
    const many = await listAttempts(new Request("http://127.0.0.1/attempts"), {
      params: Promise.resolve({ projectId }),
    });
    const oneBody = JSON.stringify(await one.json());
    const manyBody = JSON.stringify(await many.json());
    expect(oneBody).not.toContain("studioQualificationObservations");
    expect(oneBody).not.toContain(secret);
    expect(manyBody).not.toContain("studioQualificationObservations");
    expect(manyBody).not.toContain(secret);
  });

  it("still checks repository authority when no handoff exists", async () => {
    const read = await readAttemptWorkspaceFile(
      {
        pilotId,
        projectId,
        attemptId: bareAttemptId,
        budget: { remainingCalls: 4, remainingChars: 4000 },
      },
      "src/widget.ts",
    );
    expect(read.coverage).toBe("DENIED");
    expect("reason" in read ? read.reason : null).toBe("ACCESS_NOT_CURRENT");
  });

  it("does not improve a qualification from a capture that was not read", async () => {
    const png = Buffer.from(
      "89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082",
      "hex",
    );
    const capture = storeEvidenceCapture({
      attemptId,
      projectId,
      pilotId,
      bytes: png,
      label: "ecran",
      source: "MANUAL",
      environment: "TEST",
    });
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          requalify: true,
          reason: "capture seulement référencée",
          requalifyMode: "new_proof",
          newProofRef: capture.id,
        }),
      }),
      { params: Promise.resolve({ projectId, attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.verdict).not.toBe("CONFORMING");
    expect(body.limits.join("\n")).toContain("NEW_PROOF_NOT_CONSULTED");
    expect(body.cursorRedispatch).toBe(false);
  });

  it("does not treat a stored production string as a consulted proof", async () => {
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          requalify: true,
          reason: "production détenue et lue",
          requalifyMode: "new_proof",
          newProofRef: "src/widget.ts",
        }),
      }),
      { params: Promise.resolve({ projectId, attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.verdict).not.toBe("CONFORMING");
    expect(body.limits.join("\n")).not.toContain("NEW_PROOF_INTEGRATED");
    const stored = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(stored.resultJson) as {
      studioQualificationObservations?: { criterionEvidence?: Record<string, { verified?: boolean; refs?: string[] }> };
    };
    expect(live.studioQualificationObservations?.criterionEvidence?.[criterion]?.verified).not.toBe(true);
    const qualification = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
    )[0]!;
    expect(qualification.noraAnalysisMarkdown).toBeNull();
    expect(qualification.historyJson).toContain("PARTIAL");
  });

  it("consults the three restitutions and refuses an unestablished reference", async () => {
    const qualification = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
    )[0]!;
    const snapshot = (JSON.parse(qualification.limitsJson) as string[])
      .find((item) => item.startsWith("STUDIO_SNAPSHOT:"))!
      .slice("STUDIO_SNAPSHOT:".length);
    const sourceJournal = createToolSourceJournal();
    const evidenceScope = {
      pilotId,
      projectId,
      attemptId,
      budget: { remainingCalls: 16, remainingChars: 200_000 },
      sourceJournal,
    };
    await listRealizationEvidence(evidenceScope);
    const contract = await readAuthorizedContract(evidenceScope);
    const sdk = await readSdkOriginalReport(evidenceScope);
    const handoff = await readRealizationHandoffReport(evidenceScope);
    await readStudioQualification(evidenceScope);
    const journal = sourceJournal.entries;
    const consulted = journal.filter((entry) => entry.coverage === "CONSULTED").map((entry) => entry.ref);
    expect(consulted.some((ref) => ref.startsWith("technical-contract:"))).toBe(true);
    expect(consulted.some((ref) => ref.startsWith("sdk-report:"))).toBe(true);
    // This fixture revokes the repository. The handoff reader must record the refusal,
    // not a consulted handoff-report ref.
    const handoffEntry = journal.find((entry) => entry.executedOperation === "read_realization_handoff_report");
    expect(handoffEntry?.coverage).toBe("DENIED");
    expect(consulted.some((ref) => ref.startsWith("handoff-report:"))).toBe(false);
    expect(consulted.some((ref) => ref.includes("read_held_production"))).toBe(false);
    expect(String(sdk.content ?? sdk)).toContain("annoncé PASS");
    expect(handoff.coverage).toBe("DENIED");
    expect(String(contract.content ?? contract)).toContain("processWidget");
    const reply = {
      opinion: "reserved",
      objective: "Rendre le traitement explicite",
      summary: "Le traitement est présent, mais le test n'est qu'annoncé.",
      works: ["Ajout du traitement"],
      appreciation: "L'attendu est partiellement démontré.",
      gaps: [
        {
          title: "Test seulement annoncé",
          nature: "insufficient_proof",
          criterion,
          finding: "Le rapport annonce PASS sans trace consultée.",
          refs: consulted.filter((ref) => ref.includes("read_sdk_original_report")),
          impact: "La conformité du test reste non démontrée.",
          severity: "significant",
          recommendation: "Conserver une trace du test avant de conclure.",
          status: "ouvert",
        },
      ],
      impacts: ["La suite dépend d'une preuve de test."],
      recommendations: ["Demander la trace du test."],
      consultedRefs: consulted,
    };
    const accepted = await conductRealizationAnalysis({
      pilotId,
      projectId,
      attemptId,
      snapshotRef: snapshot,
      qualificationId: qualId,
      contractFingerprint: "fp-c2b",
      replyText: JSON.stringify(reply),
      journal,
      provenance: "NORA_COGNITIVE",
    });
    expect(accepted.status).toBe("sourced");
    expect(accepted.analysis?.opinion).toBe("reserved");
    const invented = await conductRealizationAnalysis({
      pilotId,
      projectId,
      attemptId,
      snapshotRef: snapshot,
      qualificationId: qualId,
      contractFingerprint: "fp-c2b",
      replyText: JSON.stringify({ ...reply, consultedRefs: [...consulted, "src/invented.ts"] }),
      journal,
      provenance: "NORA_COGNITIVE",
    });
    expect(invented.status).toBe("incomplete");
    expect(invented.analysis?.provenance).toBe("INCOMPLETE");
    const analysis = accepted.analysis as RealizationAnalysis;
    const attached = await attachValidatedRealizationAnalysis({
      qualificationId: qualId,
      observedUpdatedAt: qualification.updatedAt.toISOString(),
      snapshotRef: snapshot,
      analysis,
    });
    expect(attached.attached).toBe(true);
    const kept = await attachValidatedRealizationAnalysis({
      qualificationId: qualId,
      observedUpdatedAt: attached.updatedAt!,
      snapshotRef: snapshot,
      analysis: { ...analysis, provenance: "STUDIO_SYNTHESIS", mode: "studio_synthesis" },
    });
    expect(kept.attached).toBe(false);
    await expect(
      attachValidatedRealizationAnalysis({
        qualificationId: qualId,
        observedUpdatedAt: attached.updatedAt!,
        snapshotRef: "snapshot-obsolete",
        analysis: { ...analysis, snapshotRef: "snapshot-obsolete" },
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
    )[0]!;
    expect(parseRealizationAnalysis(stored.limitsJson)?.consultedRefs).toEqual(consulted);
    const continuity = await loadRealizationAnalysisForContinuity({ pilotId, projectId, attemptId });
    expect(continuity?.qualificationId).toBe(qualId);
    expect(continuity?.snapshotRef).toBe(snapshot);
    expect(continuity?.contentAccess).toBe("restricted");
    expect(continuity?.analysis).toBeNull();
  });
});
