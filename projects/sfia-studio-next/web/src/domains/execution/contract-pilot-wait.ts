/**
 * A produced DRAFT waits for the Pilot. CONTINUE and a lost cause are not that wait.
 * Claim may clear a cause during a lease. This module does not accept those states as READY.
 */

import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { cognitiveWorks } from "@/db/schema";
import {
  checkpointCognitiveWork,
  getCognitiveWork,
  openOrResumeCognitiveWork,
  releaseCognitiveWorkLease,
} from "@/domains/conversation/cognitive-work";
import { StudioError } from "@/lib/http-errors";
import { getTechnicalContract } from "./technical-contract";

const LOST_AFTER_DRAFT = new Set<string | null>([null, "CONTINUE"]);

export function lostPilotWait(status: string, interruptCause: string | null): boolean {
  return status === "OPEN" && LOST_AFTER_DRAFT.has(interruptCause);
}

/**
 * Before a new DRAFT is stored, leave the bound work admissible when production
 * is finished and the only gap is a non-wait cause. Suspensions, failures and
 * a real running lease are left untouched.
 */
export async function alignDraftProductionWait(input: {
  pilotId: string;
  preparationId: string;
  projectId: string;
  workId: string;
}): Promise<{ revision: number; status: string; interruptCause: string | null; changed: boolean }> {
  const current = await getCognitiveWork({
    pilotId: input.pilotId,
    workId: input.workId,
  });
  if (current.preparationId !== input.preparationId) {
    throw new StudioError("ACCESS_DENIED", "Travail hors préparation");
  }
  if (current.projectId && current.projectId !== input.projectId) {
    throw new StudioError("ACCESS_DENIED", "Travail hors projet");
  }
  if (
    current.status === "COMPLETE" ||
    (current.status === "OPEN" && current.interruptCause === "AWAIT_PILOT")
  ) {
    return {
      revision: current.revision,
      status: current.status,
      interruptCause: current.interruptCause,
      changed: false,
    };
  }
  if (!lostPilotWait(current.status, current.interruptCause)) {
    return {
      revision: current.revision,
      status: current.status,
      interruptCause: current.interruptCause,
      changed: false,
    };
  }
  const opened = await openOrResumeCognitiveWork({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
    projectId: input.projectId,
    objective: current.objective,
    expectedOutcome: current.expectedOutcome,
    workId: current.id,
  });
  const saved = await checkpointCognitiveWork({
    pilotId: input.pilotId,
    workId: current.id,
    ownerToken: opened.ownerToken,
    expectedRevision: opened.work.revision,
    cause: "AWAIT_PILOT",
    state: current.state,
    resources: current.resources,
    production: current.production,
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
  };
}

/**
 * Explicit requalification of one existing DRAFT whose wait was lost.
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
  const contract = await getTechnicalContract({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: input.contractId,
  });
  if (contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Seule une version encore en préparation peut être reprise",
      { exposeMessage: true },
    );
  }
  if (!contract.cognitiveWorkId) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Filiation cognitive_work absente sur le contrat — reprise impossible",
      { exposeMessage: true },
    );
  }
  const work = await getCognitiveWork({
    pilotId: input.pilotId,
    workId: contract.cognitiveWorkId,
  });
  if (work.projectId && work.projectId !== input.projectId) {
    throw new StudioError("ACCESS_DENIED", "Travail hors projet");
  }
  if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
    return {
      contractId: contract.id,
      workId: work.id,
      revision: work.revision,
      interruptCause: "AWAIT_PILOT",
      alreadyAdmissible: true,
    };
  }
  if (work.status === "COMPLETE") {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Le travail est déjà terminé. La qualification READY s'applique directement.",
      { exposeMessage: true },
    );
  }
  if (!lostPilotWait(work.status, work.interruptCause)) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Cet état n'est pas une attente perdue. Il n'est pas converti en attente du Pilote.",
      { exposeMessage: true },
    );
  }
  const updated = await db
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
  if (!updated[0]) {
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
    interruptCause: "AWAIT_PILOT",
    alreadyAdmissible: false,
  };
}
