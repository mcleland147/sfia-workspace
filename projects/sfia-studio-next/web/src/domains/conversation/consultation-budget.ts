/**
 * Shared consultation accounting.
 * Consumption is the initial ceiling plus admitted extensions, minus the live remainder.
 * Extending the remainder without recording the grant would erase consumption.
 */

import { TEXT_READ_MAX_CHARS } from "./text-read-window";

export const CONSULTATION_EXTENSION_MAX_CHARS = TEXT_READ_MAX_CHARS;
/** Distinct source pages. A repeated page is not a new grant. Not a new envelope. */
export const CONSULTATION_EXTENSION_PAGE_LIMIT = 8;

export type ConsultationBudget = {
  remainingChars: number;
  grantedChars?: number;
  grantKeys?: string[];
};

export function consultationCharsConsumed(budget: ConsultationBudget, initialCeiling: number): number {
  return Math.max(0, initialCeiling + (budget.grantedChars ?? 0) - budget.remainingChars);
}

/** Take chars before an await. Concurrent callers see the reduced remainder. */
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

export function consultationExtensionKey(sourceRef: string, offset: number): string {
  return `${sourceRef.trim()}@${offset}`;
}

export function admitConsultationExtension(
  budget: ConsultationBudget,
  input: { chars: number; sourceRef: string; offset: number },
): { admitted: true; granted: number; remainingChars: number } | { admitted: false; reason: string } {
  const chars = input.chars;
  const sourceRef = input.sourceRef?.trim() ?? "";
  const offset = input.offset;
  if (!Number.isInteger(chars) || chars < 1 || chars > CONSULTATION_EXTENSION_MAX_CHARS) {
    return { admitted: false, reason: "EXTENSION_SIZE_REFUSED" };
  }
  if (sourceRef.length < 3 || sourceRef.length > 200) {
    return { admitted: false, reason: "EXTENSION_SOURCE_REQUIRED" };
  }
  if (!Number.isInteger(offset) || offset < 0) {
    return { admitted: false, reason: "EXTENSION_OFFSET_REFUSED" };
  }
  const keys = budget.grantKeys ?? [];
  const key = consultationExtensionKey(sourceRef, offset);
  if (keys.includes(key)) {
    return { admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" };
  }
  if (keys.length >= CONSULTATION_EXTENSION_PAGE_LIMIT) {
    return { admitted: false, reason: "EXTENSION_REPETITION_LIMIT" };
  }
  budget.grantedChars = (budget.grantedChars ?? 0) + chars;
  budget.remainingChars += chars;
  budget.grantKeys = [...keys, key];
  return { admitted: true, granted: chars, remainingChars: budget.remainingChars };
}
