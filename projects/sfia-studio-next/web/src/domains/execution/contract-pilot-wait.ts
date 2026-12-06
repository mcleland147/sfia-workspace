/**
 * A produced DRAFT waits for the Pilot. CONTINUE and a lost cause are not that wait.
 * Claim may clear a cause during a lease. This module does not accept those states as READY.
 * The wait is recorded only for a draft that remains the applicable version.
 */

import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { cognitiveWorkCheckpoints, cognitiveWorks, technicalContracts } from "@/db/schema";
import {
  checkpointCognitiveWork,
  getCognitiveWork,
  openOrResumeCognitiveWork,
  releaseCognitiveWorkLease,
} from "@/domains/conversation/cognitive-work";
import { StudioError } from "@/lib/http-errors";
import { getTechnicalContract, listTechnicalContracts } from "./technical-contract";

const LOST_AFTER_DRAFT = new Set<string | null>([null, "CONTINUE"]);
const LOST_WAIT_CHECKPOINT = new Set(["INVESTIGATION_SAVE", "CONTINUE"]);

export function lostPilotWait(status: string, interruptCause: string | null): boolean {
  return status === "OPEN" && LOST_AFTER_DRAFT.has(interruptCause);
}

export type DraftWaitAlignment = {
  revision: number;
  status: string;
  interruptCause: string | null;
  changed: boolean;
  previousStatus: string;
  previousInterrupt: string | null;
};

/**
 * Leave the bound work waiting only when production of a new DRAFT is about to be stored.
 * The checkpoint uses the state read after the claim, at the revision the claim just fenced.
 * Suspensions, failures and a live lease are left untouched.
 */
export async function alignDraftProductionWait(input: {
  pilotId: string;
  preparationId: string;
  projectId: string;
  workId: string;
}): Promise<DraftWaitAlignment> {
  const current = await getCognitiveWork({
    pilotId: input.pilotId,
    workId: input.workId,
  });
  const unchanged = (changed: boolean): DraftWaitAlignment => ({
    revision: current.revision,
    status: current.status,
    interruptCause: current.interruptCause,
    changed,
    previousStatus: current.status,
    previousInterrupt: current.interruptCause,
  });
  if (current.preparationId !== input.preparationId) {
    throw new StudioError("ACCESS_DENIED", "Travail hors préparation");
  }
  if (current.projectId && current.projectId !== input.projectId) {
    throw new StudioError("ACCESS_DENIED", "Travail hors projet");
  }
  if (
    current.status === "COMPLETE" ||
    (current.status === "OPEN" && current.interruptCause === "AWAIT_PILOT") ||
    !lostPilotWait(current.status, current.interruptCause)
  ) {
    return unchanged(false);
  }
  const opened = await openOrResumeCognitiveWork({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
    projectId: input.projectId,
    objective: current.objective,
    expectedOutcome: current.expectedOutcome,
    workId: current.id,
  });
  if (!opened.resumed || opened.work.revision !== current.revision + 1) {
    await releaseCognitiveWorkLease({
      workId: opened.work.id,
      ownerToken: opened.ownerToken,
      status: current.status,
      interruptCause: current.interruptCause,
    });
    throw new StudioError(
      "CONFLICT",
      "Alignement refusé — le travail a changé avant la production du contrat",
      { exposeMessage: true },
    );
  }
  const saved = await checkpointCognitiveWork({
    pilotId: input.pilotId,
    workId: current.id,
    ownerToken: opened.ownerToken,
    expectedRevision: opened.work.revision,
    cause: "AWAIT_PILOT",
    state: opened.work.state,
    resources: opened.work.resources,
    production: opened.work.production,
    status: "OPEN",
    interruptCause: "AWAIT_PILOT",
  });
  await releaseCognitiveWorkLease({
    workId: current.id,
    ownerToken: opened.ownerToken,
    status: "OPEN",
    interruptCause: "AWAIT_PILOT",
  });
  return {
    revision: saved.revision,
    status: "OPEN",
    interruptCause: "AWAIT_PILOT",
    changed: true,
    previousStatus: current.status,
    previousInterrupt: current.interruptCause,
  };
}

/**
 * Drop a wait that was recorded before the DRAFT failed or stopped being applicable.
 * Refuses to overwrite a newer revision or a lease.
 */
export async function revertUnproducedPilotWait(input: {
  pilotId: string;
  workId: string;
  revision: number;
  previousInterrupt: string | null;
}): Promise<boolean> {
  const updated = await db
    .update(cognitiveWorks)
    .set({ interruptCause: input.previousInterrupt, updatedAt: new Date() })
    .where(
      and(
        eq(cognitiveWorks.id, input.workId),
        eq(cognitiveWorks.ownerPilotId, input.pilotId),
        eq(cognitiveWorks.revision, input.revision),
        eq(cognitiveWorks.status, "OPEN"),
        eq(cognitiveWorks.interruptCause, "AWAIT_PILOT"),
        sql`${cognitiveWorks.ownerToken} IS NULL`,
      ),
    )
    .returning({ id: cognitiveWorks.id });
  return Boolean(updated[0]);
}

async function lostWaitIsEvidenced(workId: string, revision: number): Promise<boolean> {
  const row = (
    await db
      .select({ cause: cognitiveWorkCheckpoints.cause })
      .from(cognitiveWorkCheckpoints)
      .where(
        and(
          eq(cognitiveWorkCheckpoints.workId, workId),
          eq(cognitiveWorkCheckpoints.revision, revision),
        ),
      )
      .limit(1)
  )[0];
  return Boolean(row && LOST_WAIT_CHECKPOINT.has(row.cause));
}

/**
 * The resume is available only for the current version of one contract,
 * bound to the work revision that still carries the lost wait.
 */
export async function assessLostPilotWait(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
}): Promise<{ available: true; workId: string; revision: number } | { available: false; reason: string }> {
  const contract = await getTechnicalContract({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: input.contractId,
  });
  if (contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
    return { available: false, reason: "Seule une version encore en préparation peut être reprise" };
  }
  if (!contract.cognitiveWorkId || contract.cognitiveRevision == null || !contract.preparationId) {
    return { available: false, reason: "Filiation du contrat incomplète — reprise impossible" };
  }
  const versions = await listTechnicalContracts({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractKey: contract.contractKey,
  });
  const latest = versions.reduce((best, item) => (item.version > best.version ? item : best), versions[0]);
  if (!latest || latest.id !== contract.id) {
    return { available: false, reason: "Version historique — reprise refusée" };
  }
  const work = await getCognitiveWork({
    pilotId: input.pilotId,
    workId: contract.cognitiveWorkId,
  });
  if (work.projectId && work.projectId !== input.projectId) {
    return { available: false, reason: "Travail hors projet" };
  }
  if (work.preparationId !== contract.preparationId) {
    return { available: false, reason: "Préparation du travail différente de celle du contrat" };
  }
  if (work.revision !== contract.cognitiveRevision) {
    return {
      available: false,
      reason: "Le travail a évolué après le contrat — la reprise ne court-circuite pas cette révision",
    };
  }
  if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
    return { available: true, workId: work.id, revision: work.revision };
  }
  if (!lostPilotWait(work.status, work.interruptCause)) {
    return {
      available: false,
      reason: "Cet état n'est pas une attente perdue. Il n'est pas converti en attente du Pilote.",
    };
  }
  if (!(await lostWaitIsEvidenced(work.id, work.revision))) {
    return {
      available: false,
      reason: "Aucune trace durable d'une attente perdue sur cette révision",
    };
  }
  return { available: true, workId: work.id, revision: work.revision };
}

/**
 * Explicit requalification of one existing applicable DRAFT whose wait was lost.
 * Same contract, version, fingerprint and origin revision. No READY, no decision.
 */
export async function restoreLostPilotWaitForDraft(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
}): Promise<{
  contractId: string;
  workId: string;
  revision: number;
  interruptCause: "AWAIT_PILOT";
  alreadyAdmissible: boolean;
}> {
  return db.transaction(async (tx) => {
    const { lockRealization } = await import("./realization-continuity");
    await lockRealization(tx, input.projectId);
    const contract = (
      await tx
        .select()
        .from(technicalContracts)
        .where(
          and(
            eq(technicalContracts.id, input.contractId),
            eq(technicalContracts.projectId, input.projectId),
            eq(technicalContracts.pilotId, input.pilotId),
          ),
        )
        .for("update")
        .limit(1)
    )[0];
    if (!contract) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    if (contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Seule une version encore en préparation peut être reprise",
        { exposeMessage: true },
      );
    }
    if (!contract.cognitiveWorkId || contract.cognitiveRevision == null || !contract.preparationId) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Filiation du contrat incomplète — reprise impossible",
        { exposeMessage: true },
      );
    }
    const versions = await tx
      .select({ id: technicalContracts.id, version: technicalContracts.version })
      .from(technicalContracts)
      .where(
        and(
          eq(technicalContracts.projectId, input.projectId),
          eq(technicalContracts.pilotId, input.pilotId),
          eq(technicalContracts.contractKey, contract.contractKey),
        ),
      );
    const latest = versions.reduce((best, item) => (item.version > best.version ? item : best));
    if (latest.id !== contract.id) {
      throw new StudioError("REQUIRES_REQUALIFICATION", "Version historique — reprise refusée", {
        exposeMessage: true,
      });
    }
    const work = (
      await tx
        .select()
        .from(cognitiveWorks)
        .where(
          and(
            eq(cognitiveWorks.id, contract.cognitiveWorkId),
            eq(cognitiveWorks.ownerPilotId, input.pilotId),
          ),
        )
        .for("update")
        .limit(1)
    )[0];
    if (!work) {
      throw new StudioError("REQUIRES_REQUALIFICATION", "Travail cognitif introuvable", {
        exposeMessage: true,
      });
    }
    if (work.projectId && work.projectId !== input.projectId) {
      throw new StudioError("ACCESS_DENIED", "Travail hors projet");
    }
    if (work.preparationId !== contract.preparationId) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Préparation du travail différente de celle du contrat",
        { exposeMessage: true },
      );
    }
    if (work.revision !== contract.cognitiveRevision) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Le travail a évolué après le contrat — la reprise ne court-circuite pas cette révision",
        { exposeMessage: true },
      );
    }
    if (work.ownerToken) {
      throw new StudioError("CONFLICT", "Reprise refusée — un travail est déjà en cours", {
        exposeMessage: true,
      });
    }
    if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
      return {
        contractId: contract.id,
        workId: work.id,
        revision: work.revision,
        interruptCause: "AWAIT_PILOT" as const,
        alreadyAdmissible: true,
      };
    }
    if (!lostPilotWait(work.status, work.interruptCause)) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Cet état n'est pas une attente perdue. Il n'est pas converti en attente du Pilote.",
        { exposeMessage: true },
      );
    }
    const checkpoint = (
      await tx
        .select({ cause: cognitiveWorkCheckpoints.cause })
        .from(cognitiveWorkCheckpoints)
        .where(
          and(
            eq(cognitiveWorkCheckpoints.workId, work.id),
            eq(cognitiveWorkCheckpoints.revision, work.revision),
          ),
        )
        .limit(1)
    )[0];
    if (!checkpoint || !LOST_WAIT_CHECKPOINT.has(checkpoint.cause)) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Aucune trace durable d'une attente perdue sur cette révision",
        { exposeMessage: true },
      );
    }
    const updated = await tx
      .update(cognitiveWorks)
      .set({ interruptCause: "AWAIT_PILOT", updatedAt: new Date() })
      .where(
        and(
          eq(cognitiveWorks.id, work.id),
          eq(cognitiveWorks.ownerPilotId, input.pilotId),
          eq(cognitiveWorks.revision, work.revision),
          eq(cognitiveWorks.status, "OPEN"),
          sql`${cognitiveWorks.ownerToken} IS NULL`,
          sql`(${cognitiveWorks.interruptCause} IS NULL OR ${cognitiveWorks.interruptCause} = 'CONTINUE')`,
        ),
      )
      .returning({ id: cognitiveWorks.id, revision: cognitiveWorks.revision });
    if (!updated[0] || updated[0].revision !== work.revision) {
      throw new StudioError(
        "CONFLICT",
        "Reprise refusée — le travail a changé ou il est déjà repris",
        { exposeMessage: true },
      );
    }
    return {
      contractId: contract.id,
      workId: work.id,
      revision: updated[0].revision,
      interruptCause: "AWAIT_PILOT" as const,
      alreadyAdmissible: false,
    };
  });
}
