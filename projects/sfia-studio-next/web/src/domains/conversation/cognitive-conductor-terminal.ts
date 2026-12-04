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
    // A technical failure never creates a human wait. An existing wait is kept.
    interruptCause: prior.interruptCause ?? "PROCESS_OR_LEASE_INTERRUPT",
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

  const necessaryRemaining = necessaryRemainingWork(investigation, qualification);
  const sufficiencyEstablished =
    investigation?.sufficiency === "SUFFICIENT" ||
    qualification?.investigationSufficiency === "SUFFICIENT";
  const structuredNecessary = structuredNecessaryWorkOpen(qualification);
  // A sufficient COMPLETE result closes leftover free-text remaining work.
  // A structured OPEN/BLOCKED item that is not facultative stays an explicit
  // contradiction. Studio does not relaunch either case.
  const blockingRemaining =
    structuredNecessary ||
    (necessaryRemaining && !(dispositionComplete && sufficiencyEstablished));

  // A COMPLETE disposition does not finish an unestablished objective,
  // a still-open determinant, or an uncovered exhaustive perimeter.
  const contradictoryComplete =
    dispositionComplete &&
    (sufficiencyInsufficient ||
      realOpenDeterminant ||
      blockingRemaining ||
      exhaustiveUnresolved);

  // IN_PROGRESS = production réellement engagée — ne pas clôturer.
  // IDLE n'est pas une production applicable en attente.
  const productionIncomplete = production.status === "IN_PROGRESS";
  // A sufficient result that only leaves decisions for the Pilote is not
  // another investigation. The work stays open, and nothing keeps running.
  // An open determinant is a pilot wait only when Nora has already
  // declared the result complete. CONTINUE is not rewritten into one.
  const pilotQuestionsOnly =
    sufficiencyEstablished &&
    dispositionComplete &&
    realOpenDeterminant &&
    !blockingRemaining &&
    !exhaustiveUnresolved &&
    !productionIncomplete;
  const awaitPilot =
    disposition === "AWAIT_PILOT" ||
    statusNeedsClarification ||
    pilotQuestionsOnly;
  const keepOpen =
    awaitPilot ||
    disposition === "CONTINUE" ||
    contradictoryComplete ||
    blockingRemaining ||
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

const REMAINING_ITEM_STATUSES = new Set([
  "OPEN",
  "RESOLVED",
  "REPLACED",
  "OBSOLETE",
  "BLOCKED",
]);

/**
 * Necessary remaining work comes from Nora's structured items.
 * An item is facultative only when its id is a USEFUL or OPTIONAL question.
 * Resolved items do not block. An absent or invalid list keeps the merged
 * strings already on the investigation; it is not turned into success.
 */
function structuredNecessaryWorkOpen(
  qualification: NoraTurnQualification | null | undefined,
): boolean {
  const items = qualification?.remainingWorkItems;
  const structuredValid =
    Array.isArray(items) &&
    items.length > 0 &&
    items.every(
      (item) =>
        Boolean(item) &&
        typeof item.id === "string" &&
        typeof item.text === "string" &&
        item.text.trim().length > 0 &&
        REMAINING_ITEM_STATUSES.has(item.status),
    );
  if (!structuredValid || !items) return false;
  const facultativeIds = new Set(
    (qualification?.determiningQuestions ?? [])
      .filter((question) => question.importance === "USEFUL" || question.importance === "OPTIONAL")
      .map((question) => question.id)
      .filter((id): id is string => Boolean(id)),
  );
  return items.some(
    (item) =>
      (item.status === "OPEN" || item.status === "BLOCKED") &&
      !facultativeIds.has(item.id) &&
      !isSyntheticTechnicalQuestion(item.id),
  );
}

function necessaryRemainingWork(
  investigation:
    | {
        questions?: Array<{ id?: string; importance?: string }>;
        remainingWork?: string[];
      }
    | null
    | undefined,
  qualification: NoraTurnQualification | null | undefined,
): boolean {
  const facultativeIds = new Set(
    [
      ...(qualification?.determiningQuestions ?? []),
      ...(investigation?.questions ?? []),
    ]
      .filter((question) => question.importance === "USEFUL" || question.importance === "OPTIONAL")
      .map((question) => question.id)
      .filter((id): id is string => Boolean(id)),
  );
  const items = qualification?.remainingWorkItems;
  const structuredValid =
    Array.isArray(items) &&
    items.every(
      (item) =>
        Boolean(item) &&
        typeof item.id === "string" &&
        typeof item.text === "string" &&
        item.text.trim().length > 0 &&
        REMAINING_ITEM_STATUSES.has(item.status),
    );
  if (items == null || !structuredValid) {
    return (investigation?.remainingWork ?? []).some(
      (item) =>
        item.trim().length > 0 &&
        !/seg-boundary-remaining|frontière de segment technique|limite de segments de cette invocation/i.test(
          item,
        ),
    );
  }
  return items.some(
    (item) =>
      (item.status === "OPEN" || item.status === "BLOCKED") &&
      !facultativeIds.has(item.id) &&
      !isSyntheticTechnicalQuestion(item.id),
  );
}