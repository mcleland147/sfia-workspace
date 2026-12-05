/**
 * Admission of a conversational human act.
 * Nora proposes the posture and the excerpts. Studio checks that every excerpt
 * is present in the persisted human message. A substring check does not prove
 * that the normalized statement is a faithful reading of that excerpt.
 */
import type { PilotageOperation } from "@/domains/pilotage/types";

export const HUMAN_ACT_POSTURES = [
  "ESTABLISHED",
  "CONDITIONAL",
  "HYPOTHESIS",
  "QUESTION",
  "REPORTED",
  "REJECTION",
  "AMBIGUOUS",
] as const;

export type HumanActPosture = (typeof HUMAN_ACT_POSTURES)[number];

export const HUMAN_EXPRESSION_ANCHOR_VERSION = 1;

/** Acts that record the pilot's choice. A proposal of trajectory is not one of them. */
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

const AFFIRMATIVE = new Set<PilotageOperation>([
  "RETAIN_TRAJECTORY",
  "OPEN_CYCLE",
  "CLOSE_CYCLE",
  "TRANSITION_CYCLE",
  "CHOOSE_METHOD",
  "REPLACE_METHOD",
  "APPLY_RESTRICTION",
  "RECORD_DECISION",
  "REVISE_DECISION",
]);

const NEGATIVE = new Set<PilotageOperation>([
  "REVOKE_DECISION",
  "LIFT_RESTRICTION",
  "WITHDRAW_METHOD",
]);

/** Structural floor for an excerpt that stands alone. Not a lexicon of decision words. */
const MIN_FRAGMENT_CHARS = 12;

/**
 * A lift always removes an active governance protection.
 * Nora's qualification is not enough. The pilot uses the existing pilotage control.
 */
export const EXPLICIT_PROTECTION_CLARIFICATION =
  "Cet acte modifie une protection de gouvernance. Il se confirme dans le pilotage, sur la cible exacte et son état courant. Aucune modification n'a été enregistrée.";

export function operationAlwaysNeedsExplicitGesture(operation: string): boolean {
  return operation === "LIFT_RESTRICTION";
}

export type HumanActProposal = {
  posture?: string;
  fragments?: Array<{ text?: string } | string>;
  expressedChoice?: string;
  scope?: string;
  conditions?: string;
  referentId?: string;
  referentVersion?: string;
};

export type HumanExpressionAnchor = {
  version: typeof HUMAN_EXPRESSION_ANCHOR_VERSION;
  messageId: string;
  fragments: string[];
  intentId: string;
  referentId: string | null;
  referentVersion: string | null;
  /** Set only when Studio resolved the object. Never a copy of an unresolved proposal. */
  referentKind: string | null;
};

export type HumanActAssessment =
  | { ok: true; anchor: HumanExpressionAnchor; anchorJson: string }
  | { ok: false; reasonCode: string; clarification: string };

export function humanActRequired(operation: string): boolean {
  return (ANCHORED_HUMAN_OPERATIONS as readonly string[]).includes(operation);
}

function fragmentText(fragment: { text?: string } | string): string {
  if (typeof fragment === "string") return fragment.trim();
  return (fragment.text ?? "").trim();
}

export function humanActFragmentTexts(act: HumanActProposal | null | undefined): string[] {
  return (act?.fragments ?? []).map(fragmentText).filter((text) => text.length > 0);
}

export function humanActDeclaresReferent(act: HumanActProposal | null | undefined): boolean {
  return Boolean((act?.referentId ?? "").trim() || (act?.referentVersion ?? "").trim());
}

/**
 * Decide whether this operation may be recorded from this message.
 * `currentReferentVersion` is compared only when both sides are present.
 */
export function assessHumanAct(input: {
  operation: string;
  humanAct: HumanActProposal | null | undefined;
  persistedMessage: string;
  messageId: string;
  intentId: string;
  currentReferentVersion?: string | null;
  /** Object and state token read by Studio. Replaces the supplier's referent when present. */
  verifiedReferent?: { id: string; version: string; kind: string } | null;
  /**
   * Pre-wave check has no project state. A short excerpt is then left to the
   * owner, who admits it only when a referent is actually resolved.
   */
  deferShortFragment?: boolean;
}): HumanActAssessment {
  if (!humanActRequired(input.operation)) {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_OPERATION",
      clarification: "Cette opération n'est pas un acte humain à ancrer.",
    };
  }
  const act = input.humanAct;
  if (!act || typeof act !== "object") {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_REQUIRED",
      clarification:
        "L'acte n'est pas étayé par une expression humaine qualifiée. Aucune décision n'a été enregistrée.",
    };
  }
  const posture = act.posture ?? "";
  if (!(HUMAN_ACT_POSTURES as readonly string[]).includes(posture)) {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_POSTURE",
      clarification:
        "La nature de l'acte n'est pas établie. Aucune décision n'a été enregistrée.",
    };
  }
  const operation = input.operation as PilotageOperation;
  if (posture === "AMBIGUOUS") {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_AMBIGUOUS",
      clarification:
        "Plusieurs lectures restent possibles. Précise l'option concernée. Aucune décision n'a été enregistrée.",
    };
  }
  if (posture === "HYPOTHESIS" || posture === "QUESTION" || posture === "REPORTED") {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_NOT_ESTABLISHED",
      clarification:
        "Cette formulation n'est pas un arbitrage établi. Aucune décision applicable n'a été enregistrée.",
    };
  }
  if (posture === "CONDITIONAL") {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_CONDITIONAL",
      clarification:
        "Le choix reste conditionnel. Aucune décision inconditionnelle n'a été enregistrée.",
    };
  }
  if (posture === "REJECTION" && AFFIRMATIVE.has(operation)) {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_REJECTION",
      clarification:
        "Le refus n'a pas été converti en validation de la proposition inverse.",
    };
  }
  if (posture === "ESTABLISHED" && NEGATIVE.has(operation)) {
    // An explicit withdrawal can be phrased as an established act.
  } else if (posture === "REJECTION" && !NEGATIVE.has(operation)) {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_REJECTION",
      clarification: "Ce refus ne correspond pas à une opération de retrait existante.",
    };
  } else if (posture !== "ESTABLISHED" && posture !== "REJECTION") {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_POSTURE",
      clarification: "La nature de l'acte n'est pas établie.",
    };
  }
  const message = input.persistedMessage ?? "";
  const fragments = humanActFragmentTexts(act);
  if (fragments.length === 0) {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_FRAGMENT_REQUIRED",
      clarification:
        "Aucun extrait de ton message n'étaie cet acte. Aucune décision n'a été enregistrée.",
    };
  }
  const verified = input.verifiedReferent ?? null;
  for (const text of fragments) {
    if (text.length < MIN_FRAGMENT_CHARS && !verified && !input.deferShortFragment) {
      return {
        ok: false,
        reasonCode: "HUMAN_ACT_FRAGMENT_SHORT",
        clarification:
          "L'extrait cité est trop court pour étayer un acte sans objet établi. Aucune décision n'a été enregistrée.",
      };
    }
    if (!message.includes(text)) {
      return {
        ok: false,
        reasonCode: "HUMAN_ACT_FRAGMENT_FOREIGN",
        clarification:
          "L'extrait cité ne figure pas dans ton message. Aucune décision n'a été enregistrée.",
      };
    }
  }
  const wanted = (act.referentVersion ?? "").trim();
  const current = (verified?.version ?? input.currentReferentVersion ?? "").trim();
  if (wanted && current && wanted !== current) {
    return {
      ok: false,
      reasonCode: "HUMAN_ACT_REFERENT_STALE",
      clarification:
        "La version présentée n'est plus celle qui est en vigueur. Précise à nouveau l'objet. Aucune décision n'a été enregistrée.",
    };
  }
  const anchor: HumanExpressionAnchor = {
    version: HUMAN_EXPRESSION_ANCHOR_VERSION,
    messageId: input.messageId,
    fragments,
    intentId: input.intentId,
    referentId: verified?.id ?? null,
    referentVersion: verified?.version ?? (current || null),
    referentKind: verified?.kind ?? null,
  };
  return { ok: true, anchor, anchorJson: JSON.stringify(anchor) };
}
