/**
 * Pure terminal disposition for adaptive cognitive works (A.5).
 * Exported for unit tests — conductor applies the returned status at segment end.
 */

import type { CognitiveProductionState } from "./cognitive-work";
import {
  isSyntheticTechnicalQuestion,
  type InvestigationState,
} from "./investigation-state";
import type { NoraTurnQualification } from "./semantic-qualification";

export type CognitiveWorkTerminalStatus = "OPEN" | "COMPLETE" | "SUSPENDED";

/**
 * A technical qualification failure is not a completed objective.
 * An existing work returns to the status it had before the claim.
 * A work created by this turn is left suspended, not complete.
 */
export function restoreWorkAfterTechnicalFailure(prior: {
  status: string | null;
  interruptCause: string | null;
  createdThisTurn: boolean;
}): { status: CognitiveWorkTerminalStatus; interruptCause: string | null } {
  if (prior.createdThisTurn) {
    return {
      status: "SUSPENDED",
      interruptCause: "PROCESS_OR_LEASE_INTERRUPT",
    };
  }
  if (prior.status === "SUSPENDED") {
    return {
      status: "SUSPENDED",
      interruptCause: prior.interruptCause ?? "PROCESS_OR_LEASE_INTERRUPT",
    };
  }
  if (prior.status === "COMPLETE") {
    return { status: "COMPLETE", interruptCause: prior.interruptCause };
  }
  return {
    status: "OPEN",
    interruptCause: prior.interruptCause ?? "AWAIT_PILOT",
  };
}

export function resolveCognitiveWorkTerminalStatus(input: {
  suspended: boolean;
  production: Pick<CognitiveProductionState, "status">;
  qualification: NoraTurnQualification | null | undefined;
  investigation?: Pick<
    InvestigationState,
    | "questions"
    | "remainingWork"
    | "sufficiency"
    | "inventoryTotal"
    | "inventoryExamined"
    | "inventoryDenied"
    | "investigationMode"
  > | null;
}): {
  status: CognitiveWorkTerminalStatus;
  awaitPilot: boolean;
  interruptCause: string | null;
} {
  const { suspended, production, qualification } = input;
  const disposition = qualification?.workDisposition;
  const dispositionComplete = disposition === "COMPLETE";
  const statusNeedsClarification = qualification?.status === "NEEDS_CLARIFICATION";
  const investigation = input.investigation;
  const sufficiencyInsufficient =
    investigation?.sufficiency === "INSUFFICIENT" ||
    qualification?.investigationSufficiency === "INSUFFICIENT";

  const determinantStillOpen = (
    questions: Array<{ id?: string; importance?: string; status?: string }> | undefined,
  ) =>
    (questions ?? []).some(
      (q) =>
        q.importance === "DETERMINANT" &&
        (q.status === "OPEN" || q.status === "BLOCKED") &&
        !isSyntheticTechnicalQuestion(q.id),
    );
  const realOpenDeterminant =
    determinantStillOpen(investigation?.questions) ||
    determinantStillOpen(qualification?.determiningQuestions);

  const exhaustiveUnresolved =
    investigation?.investigationMode === "EXHAUSTIVE" &&
    investigation.inventoryTotal != null &&
    (investigation.inventoryExamined ?? 0) + (investigation.inventoryDenied ?? 0) <
      investigation.inventoryTotal;

  // A COMPLETE disposition does not finish an unestablished objective,
  // a still-open determinant, or an exhaustive perimeter that is not covered.
  const contradictoryComplete =
    dispositionComplete &&
    (sufficiencyInsufficient || realOpenDeterminant || exhaustiveUnresolved);

  // IN_PROGRESS = production réellement engagée — ne pas clôturer.
  // IDLE n'est pas une production applicable en attente.
  const productionIncomplete = production.status === "IN_PROGRESS";
  const awaitPilot = disposition === "AWAIT_PILOT" || statusNeedsClarification;
  const keepOpen =
    awaitPilot ||
    disposition === "CONTINUE" ||
    contradictoryComplete ||
    (!dispositionComplete && (realOpenDeterminant || exhaustiveUnresolved)) ||
    productionIncomplete;

  const status: CognitiveWorkTerminalStatus = suspended
    ? "SUSPENDED"
    : disposition === "SUSPEND"
      ? "SUSPENDED"
      : production.status === "PARTIAL" || production.status === "FAILED"
        ? "SUSPENDED"
        : keepOpen
          ? "OPEN"
          : "COMPLETE";

  const interruptCause = suspended
    ? null
    : disposition === "SUSPEND"
      ? "SUSPEND"
      : awaitPilot
        ? "AWAIT_PILOT"
        : status === "OPEN"
          ? "CONTINUE"
          : null;

  return { status, awaitPilot, interruptCause };
}