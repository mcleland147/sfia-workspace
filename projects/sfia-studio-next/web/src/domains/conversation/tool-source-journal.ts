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

export type ToolOperationCounts = {
  webSearch: number;
  webOpen: number;
  webRead: number;
  webReuse: number;
  gitRead: number;
  internalRead: number;
  /** One specialist invocation. Child tool reads stay on their own counters. */
  delegation: number;
};

export type ToolSourceJournal = {
  entries: InvestigationSourceRef[];
  /**
   * Sources recorded by a tool during this turn.
   * Seeded prior observations stay in entries and are absent here
   * until the same identity is consulted again.
   */
  observedThisTurn: InvestigationSourceRef[];
  operations: ToolOperationCounts;
  /** Fired when a concrete source is recorded — use for mid-turn OBSERVED activity. */
  onRecord?: (entry: InvestigationSourceRef) => void;
};

export function emptyToolOperationCounts(): ToolOperationCounts {
  return {
    webSearch: 0,
    webOpen: 0,
    webRead: 0,
    webReuse: 0,
    gitRead: 0,
    internalRead: 0,
    delegation: 0,
  };
}

export function noteToolOperation(
  journal: ToolSourceJournal | null | undefined,
  operation: keyof ToolOperationCounts,
): void {
  if (!journal) return;
  journal.operations[operation] += 1;
}

export function seedToolSourceJournal(
  journal: ToolSourceJournal,
  sources: InvestigationSourceRef[] | null | undefined,
): void {
  let entries = journal.entries;
  for (const source of sources ?? []) {
    if (!source?.ref?.trim()) continue;
    entries = mergeSourceObservations(entries, source);
  }
  journal.entries = entries;
}

export function createToolSourceJournal(
  opts?: {
    onRecord?: (entry: InvestigationSourceRef) => void;
    initialSources?: InvestigationSourceRef[];
  },
): ToolSourceJournal {
  const journal: ToolSourceJournal = {
    entries: [],
    observedThisTurn: [],
    operations: emptyToolOperationCounts(),
    onRecord: opts?.onRecord,
  };
  seedToolSourceJournal(journal, opts?.initialSources);
  return journal;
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
    executedOperation?: string | null;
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
  const observation: InvestigationSourceRef = {
    kind: entry.kind,
    ref: entry.ref,
    title: entry.title,
    versionOrSha: entry.versionOrSha ?? null,
    coverage,
    ranges: entry.ranges,
    notes: entry.notes,
    executedOperation: entry.executedOperation?.trim() || null,
  };
  journal.entries = mergeSourceObservations(journal.entries, observation);
  journal.observedThisTurn = mergeSourceObservations(
    journal.observedThisTurn ?? [],
    observation,
  );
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

function sourceIdentity(source: InvestigationSourceRef): string {
  return `${source.kind}:${source.ref}:${(source.versionOrSha ?? "").trim()}`;
}

/**
 * Separate sources actually observed this turn from those only carried
 * forward as prior work context. A counter of zero is not required:
 * identity comes from recordToolSource versus the seeded journal.
 */
export function partitionTurnSources(journal: ToolSourceJournal | null | undefined): {
  consulted: InvestigationSourceRef[];
  discovered: InvestigationSourceRef[];
  inheritedUnread: InvestigationSourceRef[];
} {
  if (!journal) return { consulted: [], discovered: [], inheritedUnread: [] };
  const observed = journal.observedThisTurn ?? [];
  const observedKeys = new Set(observed.map(sourceIdentity));
  return {
    consulted: observed.filter(
      (source) =>
        source.coverage === "CONSULTED" ||
        source.coverage === "VERIFIED" ||
        source.coverage === "PARTIAL",
    ),
    discovered: observed.filter((source) => source.coverage === "DISCOVERED"),
    inheritedUnread: journal.entries.filter(
      (source) => !observedKeys.has(sourceIdentity(source)),
    ),
  };
}

export function inheritedContextLine(count: number): string | null {
  if (count <= 0) return null;
  return "Contexte antérieur du travail conservé. Ces sources n'ont pas été relues pendant ce tour.";
}
