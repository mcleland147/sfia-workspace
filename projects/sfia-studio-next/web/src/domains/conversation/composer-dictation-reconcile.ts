/**
 * Deterministic reconciliation of a provider transcript with the pilot's edits.
 * No provider I/O and no language-model merge.
 *
 * The edited string is the only text authority. A later provider revision of a
 * passage the pilot already changed is kept aside, not written back.
 */
import {
  applyTranscriptCompleted,
  createDictationDraftSnapshot,
  mergeDictationIntoDraft,
} from "./composer-dictation-reducer";

export type DictationReconcileResult = {
  text: string;
  unrecovered: string[];
};

type Change = { start: number; end: number; text: string };

function tokenize(value: string): string[] {
  return value.match(/\s+|\S+/g) ?? [];
}

function tokenChanges(base: string[], next: string[]): Change[] {
  const n = base.length;
  const m = next.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    const row = dp[i]!;
    const below = dp[i + 1]!;
    for (let j = m - 1; j >= 0; j--) {
      row[j] =
        base[i] === next[j] ? below[j + 1]! + 1 : Math.max(below[j]!, row[j + 1]!);
    }
  }

  const changes: Change[] = [];
  let i = 0;
  let j = 0;
  let pending: Change | null = null;
  const flush = () => {
    if (!pending) return;
    if (pending.start !== pending.end || pending.text) changes.push(pending);
    pending = null;
  };
  while (i < n && j < m) {
    if (base[i] === next[j]) {
      flush();
      i += 1;
      j += 1;
      continue;
    }
    if (dp[i + 1]![j]! >= dp[i]![j + 1]!) {
      if (!pending) pending = { start: i, end: i, text: "" };
      pending.end = i + 1;
      i += 1;
    } else {
      if (!pending) pending = { start: i, end: i, text: "" };
      pending.text += next[j] ?? "";
      j += 1;
    }
  }
  while (i < n) {
    if (!pending) pending = { start: i, end: i, text: "" };
    pending.end = i + 1;
    i += 1;
  }
  while (j < m) {
    if (!pending) pending = { start: i, end: i, text: "" };
    pending.text += next[j] ?? "";
    j += 1;
  }
  flush();
  return changes;
}

function appendPiece(pieces: string[], piece: string): void {
  if (!piece) return;
  const prev = pieces.join("");
  if (prev && !/\s$/.test(prev) && !/^\s/.test(piece)) pieces.push(" ");
  pieces.push(piece);
}

function mergeTokenChanges(
  base: string[],
  mine: Change[],
  theirs: Change[],
): DictationReconcileResult {
  const cuts = new Set<number>([0, base.length]);
  for (const change of [...mine, ...theirs]) {
    cuts.add(change.start);
    cuts.add(change.end);
  }
  const points = [...cuts].sort((a, b) => a - b);
  const pieces: string[] = [];
  const unrecovered: string[] = [];

  const covering = (changes: Change[], at: number) =>
    changes.find((change) => change.start <= at && at < change.end);
  const insertsAt = (changes: Change[], at: number) =>
    changes.filter((change) => change.start === at && change.end === at && change.text);

  for (let index = 0; index < points.length; index += 1) {
    const at = points[index]!;
    for (const inserted of insertsAt(mine, at)) appendPiece(pieces, inserted.text);
    const mineInserted = insertsAt(mine, at)
      .map((change) => change.text)
      .join("");
    for (const inserted of insertsAt(theirs, at)) {
      const incoming = inserted.text.trim();
      if (incoming && mineInserted.includes(incoming)) continue;
      appendPiece(pieces, inserted.text);
    }

    const next = points[index + 1];
    if (next == null || next === at) continue;
    const mineChange = covering(mine, at);
    const theirChange = covering(theirs, at);
    if (mineChange && theirChange) {
      if (mineChange.start === at) appendPiece(pieces, mineChange.text);
      const kept = mineChange.text.trim();
      const rejected = theirChange.text.trim();
      if (
        theirChange.start === at &&
        rejected &&
        rejected !== kept &&
        !kept.includes(rejected)
      ) {
        unrecovered.push(rejected);
      }
    } else if (mineChange) {
      if (mineChange.start === at) appendPiece(pieces, mineChange.text);
    } else if (theirChange) {
      if (theirChange.start === at) appendPiece(pieces, theirChange.text);
    } else {
      appendPiece(pieces, base.slice(at, next).join(""));
    }
  }

  return { text: pieces.join(""), unrecovered };
}

/** Apply one provider assembly onto the text the pilot is editing. */
export function reconcileProviderUpdate(input: {
  previousProvider: string;
  nextProvider: string;
  edited: string;
}): DictationReconcileResult {
  if (input.edited === input.previousProvider) {
    return { text: input.nextProvider, unrecovered: [] };
  }
  const base = tokenize(input.previousProvider);
  return mergeTokenChanges(
    base,
    tokenChanges(base, tokenize(input.edited)),
    tokenChanges(base, tokenize(input.nextProvider)),
  );
}

/**
 * Final text authority for the composer draft.
 * Server `draft` is not applied: it would replace the pilot's corrections.
 */
export function finalizeEditedDictation(input: {
  baseline: string;
  insertOffset: number;
  previousProvider: string;
  serverTranscript: string | null;
  edited: string;
  serverPartial: boolean;
  unrecovered?: string[];
}): {
  draft: string;
  transcript: string;
  partial: boolean;
  unrecovered: string[];
} {
  const incoming =
    input.serverTranscript == null
      ? {
          text: input.edited,
          unrecovered: [] as string[],
        }
      : reconcileProviderUpdate({
          previousProvider: input.previousProvider,
          nextProvider: input.serverTranscript,
          edited: input.edited,
        });
  const unrecovered = [...(input.unrecovered ?? []), ...incoming.unrecovered].filter(
    (item, index, all) => item.trim() && all.indexOf(item) === index,
  );
  const snap = applyTranscriptCompleted(
    createDictationDraftSnapshot({
      baselineDraft: input.baseline,
      insertOffset: input.insertOffset,
    }),
    "edited",
    incoming.text,
  );
  const partial = input.serverPartial || unrecovered.length > 0;
  const merged = mergeDictationIntoDraft(snap, partial ? "partial" : "finalize");
  return {
    draft: merged.draft,
    transcript: incoming.text,
    partial,
    unrecovered,
  };
}
