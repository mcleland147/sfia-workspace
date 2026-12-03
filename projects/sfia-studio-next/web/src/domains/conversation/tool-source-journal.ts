/**
 * Journal of sources actually returned by D3 tools this turn.
 * A tool-call count alone never proves CONSULTED — only concrete refs + coverage.
 */

import {
  mergeSourceObservations,
  type InvestigationSourceRef,
  type SourceCoverage,
} from "./investigation-state";
import type { ToolCoverage } from "./d4-read-tools";

export type ToolSourceJournal = {
  entries: InvestigationSourceRef[];
  /** Fired when a concrete source is recorded — use for mid-turn OBSERVED activity. */
  onRecord?: (entry: InvestigationSourceRef) => void;
};

export function createToolSourceJournal(
  opts?: { onRecord?: (entry: InvestigationSourceRef) => void },
): ToolSourceJournal {
  return { entries: [], onRecord: opts?.onRecord };
}

export function mapToolCoverageToSource(coverage: ToolCoverage | string): SourceCoverage {
  switch (coverage) {
    case "COMPLETE":
      return "CONSULTED";
    case "PARTIAL":
      return "PARTIAL";
    case "STALE":
      return "STALE";
    case "DENIED":
      return "DENIED";
    case "NOT_FOUND":
    case "EMPTY":
      return "DISCOVERED";
    default:
      return "UNKNOWN";
  }
}

export function recordToolSource(
  journal: ToolSourceJournal | null | undefined,
  entry: {
    kind: InvestigationSourceRef["kind"];
    ref: string;
    coverage: ToolCoverage | SourceCoverage | string;
    title?: string;
    versionOrSha?: string | null;
    ranges?: string[];
    notes?: string;
  },
): void {
  if (!journal || !entry.ref) return;
  const coverage =
    entry.coverage === "CONSULTED" ||
    entry.coverage === "VERIFIED" ||
    entry.coverage === "DISCOVERED" ||
    entry.coverage === "PARTIAL" ||
    entry.coverage === "STALE" ||
    entry.coverage === "DENIED" ||
    entry.coverage === "CONTRADICTORY" ||
    entry.coverage === "UNKNOWN"
      ? (entry.coverage as SourceCoverage)
      : mapToolCoverageToSource(entry.coverage);
  // Never upgrade UNKNOWN from empty counters.
  if (!entry.ref.trim()) return;
  journal.entries = mergeSourceObservations(journal.entries, {
    kind: entry.kind,
    ref: entry.ref,
    title: entry.title,
    versionOrSha: entry.versionOrSha ?? null,
    coverage,
    ranges: entry.ranges,
    notes: entry.notes,
  });
  const recorded = [...journal.entries]
    .reverse()
    .find(
      (item) =>
        item.kind === entry.kind &&
        item.ref === entry.ref &&
        (item.versionOrSha ?? "") === (entry.versionOrSha ?? ""),
    );
  if (!recorded) return;
  try {
    journal.onRecord?.(recorded);
  } catch {
    /* observational sink must never break tool execution */
  }
}
