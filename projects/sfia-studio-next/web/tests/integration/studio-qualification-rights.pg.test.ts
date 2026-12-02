/**
 * Studio qualification rights and requalification.
 * Calls the product owners, not a copied transaction.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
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
import { newId } from "@/lib/ids";
import { readRealizationHandoffReport } from "@/domains/proofs/d8-evidence-read";
import {
  commitStudioRequalification,
  observationFingerprint,
  presentStoredQualification,
  qualifyFromStudioFeed,
} from "@/domains/proofs/studio-qualification";
import { StudioError } from "@/lib/http-errors";

const hasDb = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasDb)("Studio qualification rights (PostgreSQL)", () => {
  const pilotId = newId("pilot");
  const otherPilotId = newId("pilot");
  const projectId = newId("proj");
  const attemptId = newId("efx");
  const interventionId = newId("riv");
  const contractId = newId("tctr");
  const handoffId = newId("rhf");
  const qualId = newId("rqual");
  const authorizationId = newId("auth");
  const repositoryId = newId("repo");
  const linkId = newId("link");

  beforeAll(async () => {
    const now = new Date();
    await db.insert(pilots).values([
      { id: pilotId, githubUserId: `dev-a-${pilotId.slice(-6)}`, displayName: "Owner" },
      { id: otherPilotId, githubUserId: `dev-b-${otherPilotId.slice(-6)}`, displayName: "Other" },
    ]);
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "Rights" });
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "Rights",
      objective: "qualification rights",
    });
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: "rights",
      version: 1,
      fingerprint: "fp-rights",
      status: "READY",
      instructionText: "local",
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: `rights-${attemptId}`,
      fingerprint: "fp-rights",
      planJson: JSON.stringify({
        contractId,
        contractFingerprint: "fp-rights",
        gitScope: { repositoryFullName: "example/detached", required: false },
      }),
      resultJson: JSON.stringify({
        terminalStatus: "finished",
        tripleRestitution: { handoff: { repository: "example/detached" } },
      }),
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
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId,
      pilotId,
      contractId,
      contractVersion: 1,
      contractFingerprint: "fp-rights",
      status: "RECEIVED",
      reportMarkdown: "secret report body",
      manifestJson: JSON.stringify({ filesCreated: ["secret.ts"] }),
      integrityHash: "hash-rights",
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
      rubricsJson: JSON.stringify([{ key: "resume", content: "secret report body" }]),
      verdict: "PARTIAL",
      noraAnalysisMarkdown: "avis historique secret",
      limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:v1snap"]),
      historyJson: "[]",
      createdAt: now,
      updatedAt: now,
    });
  });

  afterAll(async () => {
    await db.delete(realizationQualifications).where(eq(realizationQualifications.id, qualId));
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.id, handoffId));
    await db.delete(effectAttempts).where(eq(effectAttempts.id, attemptId));
    await db.delete(technicalContracts).where(eq(technicalContracts.id, contractId));
    await db.delete(realizationInterventions).where(eq(realizationInterventions.id, interventionId));
    await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
    await db.delete(pilots).where(eq(pilots.id, otherPilotId));
  });

  it("refuses the handoff report when the declared repository is not authorized", async () => {
    const owner = await readRealizationHandoffReport({
      pilotId,
      projectId,
      attemptId,
      budget: { remainingCalls: 4, remainingChars: 10_000 },
    });
    expect(owner.coverage).toBe("DENIED");
    expect("reason" in owner ? owner.reason : null).toBe("ACCESS_NOT_CURRENT");
    expect(owner.content).toBeNull();
    const other = await readRealizationHandoffReport({
      pilotId: otherPilotId,
      projectId,
      attemptId,
      budget: { remainingCalls: 4, remainingChars: 10_000 },
    });
    expect(other.coverage).toBe("DENIED");
    expect(other.content).toBeNull();
  });

  it("refuses a stale requalification and keeps the previous opinion", async () => {
    const row = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
    )[0]!;
    const next = qualifyFromStudioFeed({
      contractFingerprint: "fp-rights",
      acceptanceCriteria: ["critère"],
      handoffStatus: "RECEIVED",
      reportMarkdown: "nouveau",
      manifest: { filesObserved: ["a.ts"] },
      terminalStatus: "finished",
      contentAuthorized: true,
      dossierVersion: 2,
    });
    const fingerprint = observationFingerprint({
      handoffIntegrityHash: "hash-rights",
      observations: null,
    });
    const first = await commitStudioRequalification({
      qualificationId: qualId,
      observedUpdatedAt: row.updatedAt.toISOString(),
      expectedUpdatedAt: row.updatedAt.toISOString(),
      inputFingerprint: fingerprint,
      reason: "nouvelle preuve isolée",
      proofKind: "capture",
      proofRef: "cap-1",
      result: next.qualification,
      handoffId,
      handoffIntegrityHash: "hash-rights",
      snapshotRef: next.snapshotRef,
      now: new Date(),
    });
    expect(first.previousVerdict).toBe("PARTIAL");
    await expect(
      commitStudioRequalification({
        qualificationId: qualId,
        observedUpdatedAt: row.updatedAt.toISOString(),
        expectedUpdatedAt: row.updatedAt.toISOString(),
        inputFingerprint: fingerprint,
        reason: "écriture obsolète",
        proofKind: "capture",
        proofRef: "cap-stale",
        result: next.qualification,
        handoffId,
        handoffIntegrityHash: "hash-rights",
        snapshotRef: next.snapshotRef,
        now: new Date(),
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
    )[0]!;
    const history = JSON.parse(stored.historyJson) as Array<{
      verdict: string;
      noraAnalysisMarkdown: string;
      snapshotRef: string | null;
    }>;
    expect(history).toHaveLength(1);
    expect(history[0]?.verdict).toBe("PARTIAL");
    expect(history[0]?.noraAnalysisMarkdown).toBe("avis historique secret");
    expect(history[0]?.snapshotRef).toBe("v1snap");
    expect(stored.noraAnalysisMarkdown).toBeNull();
    expect(stored.verdict).toBe(next.qualification.verdict);
    expect(stored.limitsJson).toContain(next.snapshotRef);
    const presented = presentStoredQualification({
      rubricsJson: stored.rubricsJson,
      noraAnalysisMarkdown: stored.noraAnalysisMarkdown,
      historyJson: stored.historyJson,
      limitsJson: stored.limitsJson,
      contentAuthorized: true,
    });
    expect(presented.noraAnalysisMarkdown).toBeNull();
    expect((presented.history[0] as { snapshotRef?: string }).snapshotRef).toBe("v1snap");
    await db
      .update(effectAttempts)
      .set({
        resultJson: JSON.stringify({
          terminalStatus: "finished",
          studioQualificationObservations: {
            retained: true,
            criterionEvidence: { critère: { refs: ["b.ts"], verified: true } },
            gitRequired: false,
          },
        }),
      })
      .where(eq(effectAttempts.id, attemptId));
    await expect(
      commitStudioRequalification({
        qualificationId: qualId,
        observedUpdatedAt: stored.updatedAt.toISOString(),
        inputFingerprint: fingerprint,
        reason: "preuve déterminante changée",
        proofKind: "capture",
        proofRef: "cap-changed",
        result: next.qualification,
        handoffId,
        handoffIntegrityHash: "hash-rights",
        snapshotRef: next.snapshotRef,
        now: new Date(),
      }),
    ).rejects.toBeInstanceOf(StudioError);
  });
});
