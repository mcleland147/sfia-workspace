import { isCycleTypeLabelKey } from "@/domains/pilotage/cycle-type-labels";

/**
 * Cycle objective display.
 * Nora qualifies the business finality. Studio only distinguishes a present
 * value from the exact absence marker. A trailing cycle-type code is not part
 * of that finality.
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
  let text = (raw ?? "").trim();
  if (!text || text === CYCLE_OBJECTIVE_ABSENT) return null;
  const suffix = text.match(/ — ([A-Z][A-Z0-9_]+)$/);
  if (suffix?.[1] && isCycleTypeLabelKey(suffix[1])) {
    text = text.slice(0, text.length - suffix[0].length).trim();
  }
  if (!text || text === CYCLE_OBJECTIVE_ABSENT) return null;
  return text;
}

/** Owner acquis stay CURRENT. Older projections also used ACTIVE or CONFIRMED. */
export function cycleAcquisIsShown(status: string | null | undefined): boolean {
  const value = (status ?? "").trim();
  return !value || value === "CURRENT" || value === "ACTIVE" || value === "CONFIRMED";
}

/** A limit is not an acquis. Trajectory and Journal keep the two distinct. */
export function cycleAcquisKindIsShown(kind: string | null | undefined): boolean {
  return (kind ?? "").trim().toUpperCase() !== "LIMIT";
}

/** Display rank only. Closed, active and envisaged cycles share one continuous sequence. */
export function continuousTrajectoryOrder(index: number): string {
  return String(index + 1).padStart(2, "0");
}
