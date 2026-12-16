/**
 * Shared consultation accounting.
 * Consumption is the initial ceiling plus admitted extensions, minus the live remainder.
 * An extension is granted only after a real read has stopped on that exact page.
 */

import { TEXT_READ_MAX_CHARS, fitTextPayload, pageTextRead } from "./text-read-window";

export const CONSULTATION_EXTENSION_MAX_CHARS = TEXT_READ_MAX_CHARS;
/**
 * Transient anti-loop guard. Not a consultation policy and not a new envelope.
 * Exit: revisit only if a real investigation is blocked after eight distinct exhausted pages.
 */
export const CONSULTATION_EXTENSION_PAGE_LIMIT = 8;
const METADATA_SLACK = 8_000;

export type ConsultationBoundary = {
  sourceRef: string;
  fingerprint: string;
  nextOffset: number;
};

export type ConsultationBudget = {
  remainingChars: number;
  remainingCalls?: number;
  grantedChars?: number;
  grantKeys?: string[];
  readBoundaries?: ConsultationBoundary[];
};

export function consultationCharsConsumed(budget: ConsultationBudget, initialCeiling: number): number {
  return Math.max(0, initialCeiling + (budget.grantedChars ?? 0) - budget.remainingChars);
}

export function reserveConsultationChars(
  budget: ConsultationBudget | undefined,
  requested: number,
): number {
  if (!budget) return Math.max(0, Math.floor(requested));
  const take = Math.max(0, Math.min(budget.remainingChars, Math.floor(requested)));
  budget.remainingChars -= take;
  return take;
}

export function refundConsultationChars(budget: ConsultationBudget | undefined, unused: number): void {
  if (!budget || unused <= 0) return;
  budget.remainingChars += unused;
}

export function consumeConsultationCall(budget: ConsultationBudget | undefined): boolean {
  if (!budget || budget.remainingCalls == null) return true;
  if (budget.remainingCalls <= 0) return false;
  budget.remainingCalls -= 1;
  return true;
}

export function noteConsultationBoundary(
  budget: ConsultationBudget | undefined,
  boundary: ConsultationBoundary,
): void {
  if (!budget) return;
  const prior = budget.readBoundaries ?? [];
  budget.readBoundaries = [
    ...prior.filter((item) => item.sourceRef !== boundary.sourceRef),
    boundary,
  ];
}

export function consultationExtensionKey(sourceRef: string, offset: number): string {
  return `${sourceRef.trim()}@${offset}`;
}

/** Pure admission check — does not mutate the budget. */
export function evaluateConsultationExtensionAdmission(
  budget: ConsultationBudget,
  input: { chars: number; sourceRef: string; offset: number; fingerprint?: string | null },
  gate?: { aborted?: boolean },
): { admissible: true } | { admissible: false; reason: string } {
  if (gate?.aborted) return { admissible: false, reason: "TURN_AUTHORITY_CLOSED" };
  const chars = input.chars;
  const sourceRef = input.sourceRef?.trim() ?? "";
  const offset = input.offset;
  if (!Number.isInteger(chars) || chars < 1 || chars > CONSULTATION_EXTENSION_MAX_CHARS) {
    return { admissible: false, reason: "EXTENSION_SIZE_REFUSED" };
  }
  if (sourceRef.length < 3 || sourceRef.length > 200) {
    return { admissible: false, reason: "EXTENSION_SOURCE_REQUIRED" };
  }
  if (!Number.isInteger(offset) || offset < 0) {
    return { admissible: false, reason: "EXTENSION_OFFSET_REFUSED" };
  }
  const boundary = (budget.readBoundaries ?? []).find((item) => item.sourceRef === sourceRef);
  if (!boundary) return { admissible: false, reason: "SOURCE_NOT_ESTABLISHED" };
  if (!input.fingerprint || input.fingerprint !== boundary.fingerprint) {
    return { admissible: false, reason: "IDENTITY_MISMATCH" };
  }
  if (budget.remainingChars >= chars) {
    return { admissible: false, reason: "BUDGET_STILL_AVAILABLE" };
  }
  if (offset !== boundary.nextOffset) return { admissible: false, reason: "OFFSET_NOT_ESTABLISHED" };
  const keys = budget.grantKeys ?? [];
  const key = consultationExtensionKey(sourceRef, offset);
  if (keys.includes(key)) return { admissible: false, reason: "SAME_PAGE_ALREADY_EXTENDED" };
  if (keys.length >= CONSULTATION_EXTENSION_PAGE_LIMIT) {
    return { admissible: false, reason: "EXTENSION_REPETITION_LIMIT" };
  }
  return { admissible: true };
}

export function admitConsultationExtension(
  budget: ConsultationBudget,
  input: { chars: number; sourceRef: string; offset: number; fingerprint?: string | null },
  gate?: { aborted?: boolean },
): { admitted: true; granted: number; remainingChars: number } | { admitted: false; reason: string } {
  const decision = evaluateConsultationExtensionAdmission(budget, input, gate);
  if (!decision.admissible) return { admitted: false, reason: decision.reason };
  const chars = input.chars;
  const sourceRef = input.sourceRef?.trim() ?? "";
  const offset = input.offset;
  const keys = budget.grantKeys ?? [];
  const key = consultationExtensionKey(sourceRef, offset);
  budget.grantedChars = (budget.grantedChars ?? 0) + chars;
  budget.remainingChars += chars;
  budget.grantKeys = [...keys, key];
  return { admitted: true, granted: chars, remainingChars: budget.remainingChars };
}

export type FittedTextView = {
  excerpt: string;
  charOffset: number;
  charsReturned: number;
  totalChars: number;
  nextCharOffset: number | null;
  coverage: "COMPLETE" | "PARTIAL";
};

/**
 * Reserve room for the text and its metadata, then shrink the excerpt until the
 * serialized payload fits. A zero balance records the continuation point.
 */
export function settleTextConsultation(input: {
  budget?: ConsultationBudget;
  content: string;
  offset?: number;
  maxChars?: number;
  sourceRef: string;
  fingerprint: string;
  compose: (view: FittedTextView) => Record<string, unknown>;
}): Record<string, unknown> {
  const offset = input.offset ?? 0;
  const asked = input.maxChars ?? TEXT_READ_MAX_CHARS;
  const hold = reserveConsultationChars(input.budget, Math.min(TEXT_READ_MAX_CHARS + METADATA_SLACK, Math.max(asked + METADATA_SLACK, asked)));
  if (input.budget && hold <= 0 && offset < input.content.length) {
    noteConsultationBoundary(input.budget, {
      sourceRef: input.sourceRef,
      fingerprint: input.fingerprint,
      nextOffset: offset,
    });
    return {
      coverage: "DENIED",
      reason: "CONSULTATION_BUDGET_EXHAUSTED",
      sourceRef: input.sourceRef,
      fingerprint: input.fingerprint,
      nextCharOffset: offset,
      charsCharged: 0,
    };
  }
  const room = input.budget ? hold : Math.max(hold, asked + METADATA_SLACK);
  const page = pageTextRead({
    content: input.content,
    charOffset: offset,
    maxChars: asked,
    remainingChars: TEXT_READ_MAX_CHARS,
  });
  if (!page.ok) {
    refundConsultationChars(input.budget, hold);
    return {
      coverage: "DENIED",
      reason: page.reason,
      sourceRef: input.sourceRef,
      fingerprint: input.fingerprint,
      charsCharged: 0,
    };
  }
  const fitted = fitTextPayload({
    remainingChars: Math.max(room, 1),
    excerpt: page.excerpt,
    compose: (excerpt) => {
      const next = offset + excerpt.length;
      const done = next >= input.content.length;
      return input.compose({
        excerpt,
        charOffset: offset,
        charsReturned: excerpt.length,
        totalChars: input.content.length,
        nextCharOffset: done ? null : next,
        coverage: offset === 0 && done ? "COMPLETE" : "PARTIAL",
      });
    },
  });
  if (!fitted.ok) {
    refundConsultationChars(input.budget, hold);
    if (offset < input.content.length) {
      noteConsultationBoundary(input.budget, {
        sourceRef: input.sourceRef,
        fingerprint: input.fingerprint,
        nextOffset: offset,
      });
    }
    return {
      coverage: "DENIED",
      reason: "CONSULTATION_BUDGET_EXHAUSTED",
      sourceRef: input.sourceRef,
      fingerprint: input.fingerprint,
      nextCharOffset: offset < input.content.length ? offset : null,
      charsCharged: 0,
    };
  }
  const unused = Math.max(0, hold - fitted.charsCharged);
  refundConsultationChars(input.budget, unused);
  const next = fitted.payload.nextCharOffset;
  if (input.budget && typeof next === "number" && input.budget.remainingChars < METADATA_SLACK) {
    noteConsultationBoundary(input.budget, {
      sourceRef: input.sourceRef,
      fingerprint: input.fingerprint,
      nextOffset: next,
    });
  }
  return fitted.payload;
}

/** Debit the payload that is actually returned. A zero balance still returns a control line. */
export function chargeReturnedPayload(
  budget: ConsultationBudget | undefined,
  payload: Record<string, unknown>,
): Record<string, unknown> {
  if (!budget) return payload;
  const size = JSON.stringify({ ...payload, charsCharged: 0 }).length;
  if (size <= budget.remainingChars) {
    budget.remainingChars -= size;
    return { ...payload, charsCharged: size };
  }
  return {
    coverage: "DENIED",
    reason: "CONSULTATION_BUDGET_EXHAUSTED",
    charsCharged: 0,
    note: "Le volume de cette réponse dépasse le solde. Aucun contenu n'est renvoyé.",
  };
}
