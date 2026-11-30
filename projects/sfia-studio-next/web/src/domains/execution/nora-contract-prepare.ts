/**
 * CA-01 — Nora prepares a technical contract from a durable investigation.
 * Reuses D3 investigation + D7 technical_contracts — no second preparation engine.
 */

import { StudioError } from "@/lib/http-errors";
import { listProjectGitLinks } from "@/domains/integrations/project-link-service";
import { applyCommonRestitution, type RestitutionDestination } from "./restitution-obligations";
import {
  loadInvestigationSnapshot,
  saveInvestigationSnapshot,
} from "@/domains/conversation/investigation-persistence";
import {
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
};

/**
 * Persist a DRAFT technical contract when investigation is sufficient.
 * READY is never granted here — markReady requires separate server qualification.
 */
export async function prepareTechnicalContractFromNora(
  input: NoraContractPrepareInput,
) {
  const investigation =
    input.investigationOverride ??
    (await loadInvestigationSnapshot({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      intentFallback: input.body.title || input.body.volets.mission,
    }));

  if (!investigation) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Aucune investigation durable — Nora doit qualifier les sources avant contrat",
      { exposeMessage: true },
    );
  }

  const evaluated = evaluateInvestigationReadiness(investigation);
  // C19: when caller already persisted investigation (bridge), do not bump again.
  // Redundant saves previously advanced revision past contract filiation.
  if (!input.investigationOverride) {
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
  const unknownFromInvestigation = [
    ...evaluated.questions
      .filter((q) => q.importance === "DETERMINANT" && q.status === "BLOCKED")
      .map((q) => q.id),
    ...(evaluated.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION"
      ? ["UNKNOWN_RESTRICTION"]
      : []),
    ...(!evaluated.contractReady
      ? [evaluated.contractReadyBlockedReason ?? "INVESTIGATION_INCOMPLETE"]
      : []),
  ];

  const links = await listProjectGitLinks(input.pilotId, input.projectId);
  const proposed = input.body.gitScope?.repositoryFullName?.trim() || null;
  const usable = links.filter((link) => link.fullName.trim() && link.defaultBranch?.trim());
  const matched = proposed ? usable.filter((link) => link.fullName === proposed) : usable;
  const destination: RestitutionDestination | null =
    matched.length === 1
      ? {
          repositoryFullName: matched[0].fullName,
          baseRef: matched[0].defaultBranch!.trim(),
          baseSha: null,
          workBranch: "sfia/restitution",
          businessMutation: input.body.gitScope?.required === true,
          contradictory: false,
        }
      : usable.length > 1
        ? {
            repositoryFullName: proposed ?? "",
            baseRef: "",
            baseSha: null,
            workBranch: "sfia/restitution",
            businessMutation: input.body.gitScope?.required === true,
            contradictory: true,
          }
        : null;
  const body = applyCommonRestitution(input.body, destination, input.contractKey);
  const docReadiness = evaluateContractReadiness({
    body,
    unknownRestrictions: unknownFromInvestigation,
    // Sources judged from investigation, never from client boolean.
    sourcesSufficient: evaluated.contractReady && evaluated.sufficiency === "SUFFICIENT",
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
      input.cognitiveWorkId ?? evaluated.cognitiveWorkId ?? null,
    cognitiveRevision:
      input.cognitiveRevision ?? evaluated.cognitiveRevision ?? null,
    continuityOperationId: input.continuityOperationId,
    basedOnContractId: input.basedOnContractId,
    interventionId: input.interventionId,
    correctsContractId: input.correctsContractId,
    originAttemptId: input.originAttemptId,
  });

  return {
    ...created,
    investigationSufficiency: evaluated.sufficiency,
    contractReady: evaluated.contractReady,
    readiness: docReadiness,
  };
}
