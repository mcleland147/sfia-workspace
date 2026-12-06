/**
 * Technical filiation of a human decision, and identification of acts that
 * still require an explicit pilotage gesture.
 * An ordinary REQUEST_EFFECT, with its business operation and parameters, is
 * Nora's canonical qualification. Studio does not ask for a second posture.
 */
import type { PilotageOperation } from "@/domains/pilotage/types";

export const HUMAN_EXPRESSION_ANCHOR_VERSION = 1;

/** Operations that record the pilot's choice. A trajectory proposal is not one of them. */
export const ANCHORED_HUMAN_OPERATIONS = [
  "RETAIN_TRAJECTORY",
  "OPEN_CYCLE",
  "CLOSE_CYCLE",
  "TRANSITION_CYCLE",
  "CHOOSE_METHOD",
  "REPLACE_METHOD",
  "WITHDRAW_METHOD",
  "REVOKE_DECISION",
  "APPLY_RESTRICTION",
  "LIFT_RESTRICTION",
  "RECORD_DECISION",
  "REVISE_DECISION",
] as const satisfies readonly PilotageOperation[];

/**
 * A lift always removes an active governance protection.
 * Nora's qualification is not enough. The pilot uses the existing pilotage control.
 */
export const EXPLICIT_PROTECTION_CLARIFICATION =
  "Cet acte modifie une protection de gouvernance. Il se confirme dans le pilotage, sur la cible exacte et son état courant. Aucune modification n'a été enregistrée.";

export function operationAlwaysNeedsExplicitGesture(operation: string): boolean {
  return operation === "LIFT_RESTRICTION";
}

/** True when a recorded choice keeps a technical anchor. Not a second semantic admission. */
export function humanActRequired(operation: string): boolean {
  return (ANCHORED_HUMAN_OPERATIONS as readonly string[]).includes(operation);
}

export type HumanExpressionAnchor = {
  version: typeof HUMAN_EXPRESSION_ANCHOR_VERSION;
  messageId: string;
  intentId: string;
  referentId: string | null;
  referentVersion: string | null;
  /** Set only when Studio resolved the object. Never a copy of an unresolved proposal. */
  referentKind: string | null;
};

/** Server filiation of the message, the intent, and the object Studio actually verified. */
export function buildExpressionAnchor(input: {
  messageId: string;
  intentId: string;
  verifiedReferent?: { id: string; version: string; kind: string } | null;
}): { anchor: HumanExpressionAnchor; anchorJson: string } {
  const verified = input.verifiedReferent ?? null;
  const anchor: HumanExpressionAnchor = {
    version: HUMAN_EXPRESSION_ANCHOR_VERSION,
    messageId: input.messageId,
    intentId: input.intentId,
    referentId: verified?.id ?? null,
    referentVersion: verified?.version ?? null,
    referentKind: verified?.kind ?? null,
  };
  return { anchor, anchorJson: JSON.stringify(anchor) };
}
