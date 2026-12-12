/**
 * Shared textual consultation window.
 * Nominal and maximum size are the same. A smaller request stays smaller.
 * D4 and Git keep their own qualified entry points and call the same bounds.
 */

export const TEXT_READ_NOMINAL_CHARS = 64_000;
export const TEXT_READ_MAX_CHARS = 64_000;

export type TextReadRequest = {
  charOffset?: number | null;
  maxChars?: number | null;
  /** Continuation must name the sha already returned. A mismatch reads nothing. */
  expectedSha256?: string | null;
};

export type TextReadPage =
  | { ok: false; reason: "OFFSET_OUT_OF_RANGE" | "INVALID_SIZE" | "BUDGET_EXHAUSTED" }
  | {
      ok: true;
      excerpt: string;
      charOffset: number;
      charsReturned: number;
      totalChars: number;
      nextCharOffset: number | null;
      /** COMPLETE only when this single page starts at 0 and reaches the end. */
      coverage: "COMPLETE" | "PARTIAL";
    };

/** Slice one immutable string. The caller still checks identity before calling. */
export function pageTextRead(input: {
  content: string;
  charOffset?: number | null;
  maxChars?: number | null;
  remainingChars: number;
}): TextReadPage {
  const offset = input.charOffset ?? 0;
  if (!Number.isInteger(offset) || offset < 0 || offset > input.content.length) {
    return { ok: false, reason: "OFFSET_OUT_OF_RANGE" };
  }
  const asked = input.maxChars == null ? TEXT_READ_NOMINAL_CHARS : input.maxChars;
  if (!Number.isInteger(asked) || asked < 1 || asked > TEXT_READ_MAX_CHARS) {
    return { ok: false, reason: "INVALID_SIZE" };
  }
  const room = Math.max(0, Math.floor(input.remainingChars));
  if (room < 1 && offset < input.content.length) {
    return { ok: false, reason: "BUDGET_EXHAUSTED" };
  }
  const take = Math.min(asked, room, input.content.length - offset);
  const excerpt = input.content.slice(offset, offset + take);
  const next = offset + excerpt.length;
  const done = next >= input.content.length;
  return {
    ok: true,
    excerpt,
    charOffset: offset,
    charsReturned: excerpt.length,
    totalChars: input.content.length,
    nextCharOffset: done ? null : next,
    coverage: offset === 0 && done ? "COMPLETE" : "PARTIAL",
  };
}

/**
 * Shrink the excerpt until the serialized payload, including charsCharged, fits.
 * The bound is applied before the caller returns the payload.
 */
export function fitTextPayload(input: {
  remainingChars: number;
  excerpt: string;
  compose: (excerpt: string) => Record<string, unknown>;
}):
  | { ok: true; payload: Record<string, unknown>; charsCharged: number }
  | { ok: false; reason: "BUDGET_EXHAUSTED" } {
  let text = input.excerpt;
  const attempt = (value: string) => {
    let payload: Record<string, unknown> = { ...input.compose(value), charsCharged: 0 };
    for (let step = 0; step < 4; step += 1) {
      payload = { ...payload, charsCharged: JSON.stringify(payload).length };
    }
    const size = JSON.stringify(payload).length;
    if (payload.charsCharged !== size) payload = { ...payload, charsCharged: size };
    return payload;
  };
  while (true) {
    const payload = attempt(text);
    const size = JSON.stringify(payload).length;
    if (size <= input.remainingChars && payload.charsCharged === size) {
      return { ok: true, payload, charsCharged: size };
    }
    if (text.length === 0) return { ok: false, reason: "BUDGET_EXHAUSTED" };
    const overflow = Math.max(1, size - Math.max(0, input.remainingChars));
    text = text.slice(0, Math.max(0, text.length - overflow));
  }
}

export function utf8Bytes(text: string): number {
  return Buffer.byteLength(text, "utf8");
}
