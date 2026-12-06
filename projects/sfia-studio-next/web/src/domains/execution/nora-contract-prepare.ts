/**
 * CA-01 — Nora prepares a technical contract from a durable investigation.
 * Reuses D3 investigation + D7 technical_contracts — no second preparation engine.
 */

import {
  applyCommonRestitution,
  resolveAuthorizedRestitutionDestination,
} from "./restitution-obligations";
import {
  loadInvestigationSnapshot,
  saveInvestigationSnapshot,
} from "@/domains/conversation/investigation-persistence";
import {
  createEmptyInvestigation,
  evaluateContractReadiness as evaluateInvestigationReadiness,
  type InvestigationState,
} from "@/domains/conversation/investigation-state";
import {
  createTechnicalContract,
  evaluateContractReadiness,
} from "./technical-contract";
import type { TechnicalContractBody } from "./types";

export type NoraContractPrepareInput = {
  pilotId: string;
  projectId: string;
  preparationId: string;
  contractKey: string;
  body: TechnicalContractBody;
  sourceTurnCommandId?: string | null;
  /** Server-owned: never trust client "sourcesSufficient". */
  investigationOverride?: InvestigationState | null;
  cognitiveWorkId?: string | null;
  cognitiveRevision?: number | null;
  continuityOperationId?: string | null;
  basedOnContractId?: string | null;
  interventionId?: string | null;
  correctsContractId?: string | null;
  originAttemptId?: string | null;
  /** When false, the contract write does not load, evaluate or save an investigation. */
  recordInvestigation?: boolean;
  turnFence?: import("@/domains/conversation/turn-command").TurnOwnershipFence | null;
  admittedFingerprint?: string | null;
};

/**
 * Persist a DRAFT technical contract when investigation is sufficient.
 * READY is never granted here — markReady requires separate server qualification.
 */
export async function prepareTechnicalContractFromNora(
  input: NoraContractPrepareInput,
) {
  const recordInvestigation = input.recordInvestigation !== false;
  const investigation = recordInvestigation
    ? (input.investigationOverride ??
      (await loadInvestigationSnapshot({
        pilotId: input.pilotId,
        preparationId: input.preparationId,
        intentFallback: input.body.title || input.body.volets.mission,
      })))
    : null;

  const evaluated = recordInvestigation
    ? evaluateInvestigationReadiness(
        investigation ?? createEmptyInvestigation(input.body.title || input.body.volets.mission),
      )
    : null;
  // C19: when caller already persisted investigation (bridge), do not bump again.
  // Redundant saves previously advanced revision past contract filiation.
  if (recordInvestigation && evaluated && !input.investigationOverride) {
    await saveInvestigationSnapshot({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      state: evaluated,
      workId: input.cognitiveWorkId ?? evaluated.cognitiveWorkId ?? null,
      projectId: input.projectId,
    });
  }

  // C16: incomplete DRAFT is allowed and inspectable; READY remains blocked.
  // contractReady=false → sourcesSufficient=false so status stays DRAFT.
  const unknownFromInvestigation =
    evaluated?.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION" ? ["UNKNOWN_RESTRICTION"] : [];

  const destination = await resolveAuthorizedRestitutionDestination({
    pilotId: input.pilotId,
    projectId: input.projectId,
    body: input.body,
  });
  const body = applyCommonRestitution(input.body, destination, input.contractKey);
  const docReadiness = evaluateContractReadiness({
    body,
    unknownRestrictions: unknownFromInvestigation,
    // Sources judged from investigation, never from client boolean.
    sourcesSufficient: true,
  });

  const created = await createTechnicalContract({
    pilotId: input.pilotId,
    projectId: input.projectId,
    preparationId: input.preparationId,
    contractKey: input.contractKey,
    body,
    sourceTurnCommandId: input.sourceTurnCommandId,
    markReady: false, // always DRAFT from Nora prepare — READY is a separate server act
    unknownRestrictions: unknownFromInvestigation,
    sourcesSufficient: docReadiness.sourcesSufficient,
    cognitiveWorkId:
      (input.cognitiveWorkId ?? evaluated?.cognitiveWorkId ?? "").trim() || null,
    cognitiveRevision:
      input.cognitiveRevision ?? evaluated?.cognitiveRevision ?? null,
    continuityOperationId: input.continuityOperationId,
    basedOnContractId: input.basedOnContractId,
    interventionId: input.interventionId,
    correctsContractId: input.correctsContractId,
    originAttemptId: input.originAttemptId,
    turnFence: input.turnFence,
    admittedFingerprint: input.admittedFingerprint,
  });

  return {
    ...created,
    investigationSufficiency: evaluated?.sufficiency ?? null,
    contractReady: evaluated?.contractReady ?? false,
    readiness: docReadiness,
  };
}
