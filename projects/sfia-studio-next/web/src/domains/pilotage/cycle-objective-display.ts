/**
 * Cycle objective display.
 * Nora qualifies the business finality. Studio only distinguishes a present
 * value from the exact absence marker. It does not read the wording.
 */

/** Stored when no cycle objective was qualified. Exact token, not a sentence match. */
export const CYCLE_OBJECTIVE_ABSENT = "CYCLE_OBJECTIVE_ABSENT";

export const CYCLE_OBJECTIVE_PENDING_LABEL =
  "Finalité métier non encore formulée pour ce cycle.";

const OBJECTIVE_MAX = 2000;

/** Persist Nora's objective as given. An empty value stays the absence marker. */
export function persistableCycleObjective(raw: string | null | undefined): string {
  const text = (raw ?? "").trim();
  if (!text) return CYCLE_OBJECTIVE_ABSENT;
  return text.slice(0, OBJECTIVE_MAX);
}

/** Present objective, or null when the value is empty or the exact absence marker. */
export function displayableCycleObjective(raw: string | null | undefined): string | null {
  const text = (raw ?? "").trim();
  if (!text || text === CYCLE_OBJECTIVE_ABSENT) return null;
  return text;
}
