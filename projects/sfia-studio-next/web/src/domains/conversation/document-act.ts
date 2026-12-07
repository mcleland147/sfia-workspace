/**
 * Chat-first D4 act qualification — create vs revise vs none.
 * Server authority only; Nora text never creates or revises alone.
 */
import { contentSha256, parseFenceMeta } from "@/domains/conversation/document-command";

export type DocumentActKind = "CREATE" | "REVISE" | "NONE";

export type QualifiedDocumentAct =
  | { kind: "NONE"; reason?: string }
  | { kind: "CREATE" }
  | {
      kind: "REVISE";
      documentHint: string | null;
      sectionHint: string | null;
    };

/** A revision may keep the canonical title. It may not replace it. */
export function documentRevisionTitleAgrees(canonical: string, proposed: string): boolean {
  return (
    normalizeDocumentTitle(canonical) === normalizeDocumentTitle(proposed) &&
    normalizeDocumentTitle(canonical).length > 0
  );
}

/** Normalize titles for non-destructive comparison. */
export function normalizeDocumentTitle(title: string): string {
  return title
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[«»""'']/g, "")
    .replace(/[–—−]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

export type DocumentListItem = {
  document: { id: string; title: string };
  latestRevision: { id: string; revisionNumber: number; status: string; contentMarkdown: string } | null;
};

export type ResolvedReviseTarget =
  | {
      ok: true;
      documentId: string;
      title: string;
      baseRevisionId: string;
      baseRevisionNumber: number;
      baseContent: string;
    }
  | { ok: false; reason: "NOT_FOUND" | "AMBIGUOUS" | "NO_AVAILABLE_REVISION"; candidates?: string[] };

/**
 * Explicit historical-base confirmation bound to concrete identities.
 * Lexical regex alone must never authorize a historical revise (R2).
 */
export type HistoricalSourceConfirmation = {
  documentId: string;
  sourceRevisionId: string;
  observedHeadRevisionId: string;
  choice: "USE_SOURCE" | "USE_HEAD" | "REFUSED";
};

/** Optional Documents→Travail focus: exact drafting source may be historical. */
export type DocumentReviseFocus = {
  documentId: string;
  sourceRevisionId: string;
  sourceRevisionNumber?: number;
  /**
   * Client-supplied body is NEVER authoritative (R1). Kept optional for transport
   * compatibility only — resolveReviseTarget and the conversation owner path ignore it.
   */
  sourceContentMarkdown?: string;
  observedHeadRevisionId: string;
  observedHeadRevisionNumber?: number;
  /** Legacy UX bool — accepted only when identities still match (see resolveHistoricalConfirmation). */
  confirmedHistoricalSource?: boolean;
  /** Preferred R2 confirmation: explicit choice bound to document/source/head IDs. */
  historicalConfirmation?: HistoricalSourceConfirmation;
  /**
   * F2 — server-issued authorization id from an explicit Pilot choice turn.
   * Client bool / fabricated historicalConfirmation alone is never sufficient.
   */
  historicalAuthorizationId?: string;
  /**
   * F1 — when Documents focus is active, D4 REVISE mutate requires explicit conserve
   * bound to a pending candidate id + content hash.
   */
  conserveProposal?: boolean;
  pendingCandidateId?: string;
  pendingCandidateContentSha256?: string;
};

/**
 * F2 — resolve whether a historical source is explicitly confirmed.
 * Never uses free-text lexical matching.
 * Prefer a server-loaded HistoricalSourceAuthorization (passed by caller).
 * Client-only historicalConfirmation / confirmedHistoricalSource are NOT sufficient alone.
 */
export function resolveHistoricalConfirmation(input: {
  focus: DocumentReviseFocus | null | undefined;
  documentId: string;
  sourceRevisionId: string;
  /** Head claimed at confirmation / focus time. */
  claimedObservedHeadRevisionId: string;
  /** Actual AVAILABLE head from D4 at evaluation time. */
  actualHeadRevisionId: string;
  /**
   * Server-loaded authorization for focus.historicalAuthorizationId.
   * When provided, this is the only path that can confirm USE_SOURCE.
   */
  serverAuthorization?: {
    id: string;
    documentId: string;
    sourceRevisionId: string;
    observedHeadRevisionId: string;
    choice: "USE_SOURCE" | "USE_HEAD";
  } | null;
}): {
  confirmed: boolean;
  reason:
    | "NOT_HISTORICAL"
    | "CONFIRMED_SERVER"
    | "REFUSED"
    | "USE_HEAD"
    | "MISSING_CONFIRMATION"
    | "IDENTITY_MISMATCH"
    | "HEAD_MOVED"
    | "CLIENT_CLAIM_INSUFFICIENT";
} {
  const sourceIsHistorical = input.sourceRevisionId !== input.actualHeadRevisionId;
  if (!sourceIsHistorical) {
    return { confirmed: false, reason: "NOT_HISTORICAL" };
  }

  const auth = input.serverAuthorization;
  if (auth) {
    if (
      auth.documentId !== input.documentId ||
      auth.sourceRevisionId !== input.sourceRevisionId ||
      auth.observedHeadRevisionId !== input.claimedObservedHeadRevisionId
    ) {
      return { confirmed: false, reason: "IDENTITY_MISMATCH" };
    }
    if (auth.observedHeadRevisionId !== input.actualHeadRevisionId) {
      return { confirmed: false, reason: "HEAD_MOVED" };
    }
    if (auth.choice === "USE_HEAD") {
      return { confirmed: false, reason: "USE_HEAD" };
    }
    if (auth.choice === "USE_SOURCE") {
      return { confirmed: true, reason: "CONFIRMED_SERVER" };
    }
    return { confirmed: false, reason: "MISSING_CONFIRMATION" };
  }

  // Client-supplied claims without a server authorization never confirm.
  if (
    input.focus?.historicalConfirmation ||
    input.focus?.confirmedHistoricalSource === true
  ) {
    return { confirmed: false, reason: "CLIENT_CLAIM_INSUFFICIENT" };
  }

  return { confirmed: false, reason: "MISSING_CONFIRMATION" };
}

export function resolveReviseTarget(
  docs: DocumentListItem[],
  hint: string | null,
  focus?: DocumentReviseFocus | null,
): ResolvedReviseTarget {
  const available = docs.filter((d) => d.latestRevision?.status === "AVAILABLE");
  if (available.length === 0) {
    return { ok: false, reason: "NO_AVAILABLE_REVISION" };
  }

  if (focus?.documentId && focus.sourceRevisionId && focus.observedHeadRevisionId) {
    const d = available.find((x) => x.document.id === focus.documentId);
    if (!d?.latestRevision) {
      return { ok: false, reason: "NOT_FOUND" };
    }
    if (d.latestRevision.id !== focus.observedHeadRevisionId) {
      // Head moved since focus was taken — caller must requalify; still resolve
      // to current head as observed for CONFLICT at D4 commit.
    }
    // R1: never use client sourceContentMarkdown. Head body may come from the
    // authorized list payload (D4-backed); any non-head source forces empty
    // baseContent so the owner path reloads the exact revision via getDocumentRevision.
    if (focus.sourceRevisionId === d.latestRevision.id) {
      return {
        ok: true,
        documentId: d.document.id,
        title: d.document.title,
        baseRevisionId: focus.sourceRevisionId,
        baseRevisionNumber: focus.sourceRevisionNumber ?? d.latestRevision.revisionNumber,
        baseContent: d.latestRevision.contentMarkdown,
      };
    }
    return {
      ok: true,
      documentId: d.document.id,
      title: d.document.title,
      baseRevisionId: focus.sourceRevisionId,
      baseRevisionNumber: focus.sourceRevisionNumber ?? d.latestRevision.revisionNumber,
      baseContent: "",
    };
  }

  if (hint) {
    const byId = available.filter((d) => d.document.id === hint);
    if (byId.length === 1) {
      const d = byId[0]!;
      return {
        ok: true,
        documentId: d.document.id,
        title: d.document.title,
        baseRevisionId: d.latestRevision!.id,
        baseRevisionNumber: d.latestRevision!.revisionNumber,
        baseContent: d.latestRevision!.contentMarkdown,
      };
    }
    const needle = normalizeDocumentTitle(hint);
    const byTitle = available.filter((d) => {
      const t = normalizeDocumentTitle(d.document.title);
      return t === needle || t.includes(needle) || needle.includes(t);
    });
    if (byTitle.length === 1) {
      const d = byTitle[0]!;
      return {
        ok: true,
        documentId: d.document.id,
        title: d.document.title,
        baseRevisionId: d.latestRevision!.id,
        baseRevisionNumber: d.latestRevision!.revisionNumber,
        baseContent: d.latestRevision!.contentMarkdown,
      };
    }
    if (byTitle.length > 1) {
      return {
        ok: false,
        reason: "AMBIGUOUS",
        candidates: byTitle.map((d) => d.document.id),
      };
    }
    // Explicit hint that matches nothing — never fall through to "sole document".
    return { ok: false, reason: "NOT_FOUND" };
  }

  if (available.length === 1) {
    const d = available[0]!;
    return {
      ok: true,
      documentId: d.document.id,
      title: d.document.title,
      baseRevisionId: d.latestRevision!.id,
      baseRevisionNumber: d.latestRevision!.revisionNumber,
      baseContent: d.latestRevision!.contentMarkdown,
    };
  }

  return {
    ok: false,
    reason: "AMBIGUOUS",
    candidates: available.map((d) => d.document.id),
  };
}

export type SectionSpan = {
  heading: string;
  level: number;
  /** Absolute start of the heading line. */
  start: number;
  /** Absolute start of body (char after heading line newline), or start+len if no body. */
  bodyStart: number;
  /** Exclusive end of section (start of next same-or-higher heading, or EOF). */
  end: number;
};

/**
 * Locate ATX sections with exact offsets. Ignores headings inside fenced code blocks.
 */
export function locateSections(md: string): SectionSpan[] {
  const lines: Array<{ text: string; start: number }> = [];
  let offset = 0;
  const rawLines = md.split(/\n/);
  for (let i = 0; i < rawLines.length; i++) {
    const text = rawLines[i]!;
    lines.push({ text, start: offset });
    offset += text.length + (i < rawLines.length - 1 ? 1 : 0);
  }

  const headingLines: Array<{ lineIdx: number; level: number; heading: string }> = [];
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i]!.text;
    if (/^```/.test(t)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{1,6})\s+(.+?)\s*$/.exec(t);
    if (m) {
      headingLines.push({ lineIdx: i, level: m[1]!.length, heading: m[2]!.trim() });
    }
  }

  const spans: SectionSpan[] = [];
  for (let h = 0; h < headingLines.length; h++) {
    const cur = headingLines[h]!;
    const line = lines[cur.lineIdx]!;
    const bodyStart =
      cur.lineIdx + 1 < lines.length
        ? lines[cur.lineIdx + 1]!.start
        : line.start + line.text.length;
    let end = md.length;
    for (let n = h + 1; n < headingLines.length; n++) {
      const nxt = headingLines[n]!;
      if (nxt.level <= cur.level) {
        end = lines[nxt.lineIdx]!.start;
        break;
      }
    }
    spans.push({
      heading: cur.heading,
      level: cur.level,
      start: line.start,
      bodyStart,
      end,
    });
  }
  return spans;
}

/** @deprecated Prefer locateSections for exact edits. Kept for heading lists in tests. */
export function splitMarkdownSections(
  md: string,
): Array<{ heading: string; level: number; body: string }> {
  return locateSections(md).map((s) => ({
    heading: s.heading,
    level: s.level,
    body: md.slice(s.bodyStart, s.end),
  }));
}

/**
 * Contractual document proposal (B).
 *
 * Documentary content destined for D4 must appear in exactly one CommonMark
 * fenced block whose info-string first word is exactly `sfia-document`.
 * Generic ```markdown / ```md fences are treated as illustrative only — they
 * never authorize a D4 write (ambiguity regularisation after regex false positives).
 *
 * Parsing is structural (line scanner): an inner shorter fence cannot close the
 * outer contractual fence; truncated or unclosed proposals are refused.
 * No lexical scrubbing of legitimate métier wording.
 */
/**
 * Internal parsing provenance of the extracted title — not a durable business field.
 * Distinguishes structured metadata titles from LEGACY H1 / untitled sentinel synthesis.
 */
export type DocumentProposalTitleProvenance =
  | "STRUCTURED"
  | "LEGACY_H1"
  | "LEGACY_UNTITLED";

export type DocumentProposalExtract =
  | {
      ok: true;
      content: string;
      title: string;
      /** How the title was obtained from the fence source. */
      titleProvenance: DocumentProposalTitleProvenance;
      path: "fence";
      fenceTag: string;
      fenceCount: 1;
      proposalChars: number;
      proposalDigest16: string;
      bodyEndsWithNewline: boolean;
      sectionCount: number;
    }
  | {
      ok: false;
      reason:
        | "DOCUMENT_PROPOSAL_MISSING"
        | "DOCUMENT_PROPOSAL_AMBIGUOUS"
        | "DOCUMENT_PROPOSAL_EMPTY"
        | "DOCUMENT_PROPOSAL_UNCLOSED"
        | "DOCUMENT_PROPOSAL_METADATA_INVALID"
        | "DOCUMENT_PROPOSAL_INTEGRITY_MISMATCH"
        | "DOCUMENT_PROPOSAL_TITLE_MISMATCH";
      path: "none" | "ambiguous" | "empty" | "unclosed";
      fenceCount: number;
      proposalChars: number;
      proposalDigest16: string | null;
      bodyEndsWithNewline: boolean;
      sectionCount: number;
    };

/** Sole mutative proposal marker — exact first info-string token (case-insensitive). */
export const DOCUMENT_PROPOSAL_TAG = "sfia-document";

/**
 * LEGACY fence sentinel when the body has no document-level `# H1`.
 * Not a contractual document title — read-path compatibility only.
 */
export const LEGACY_UNTITLED_DOCUMENT_TITLE = "Document Nora";

type FenceMarker = {
  indent: number;
  char: "`" | "~";
  length: number;
  info: string;
};

function digest16(text: string): string {
  // Structural correlation fingerprint (length + FNV) — never log bodies.
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0") + text.length.toString(16).padStart(8, "0");
}

function splitMarkdownLines(md: string): Array<{ text: string; start: number }> {
  const lines: Array<{ text: string; start: number }> = [];
  let offset = 0;
  const rawLines = md.split("\n");
  for (let i = 0; i < rawLines.length; i++) {
    const text = rawLines[i]!;
    lines.push({ text, start: offset });
    offset += text.length + (i < rawLines.length - 1 ? 1 : 0);
  }
  return lines;
}

/** CommonMark-ish fence opener/closer on a single line (indent ≤ 3). */
function parseFenceMarkerLine(line: string): FenceMarker | null {
  const m = /^( {0,3})(`{3,}|~{3,})(.*)$/.exec(line);
  if (!m) return null;
  const indent = m[1]!.length;
  const ticks = m[2]!;
  const char = ticks[0] as "`" | "~";
  const length = ticks.length;
  const info = m[3] ?? "";
  // Backtick fences cannot include backticks in the info string (CommonMark).
  if (char === "`" && info.includes("`")) return null;
  return { indent, char, length, info };
}

function fenceInfoFirstToken(info: string): string {
  return info.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
}

function isContractualProposalOpen(marker: FenceMarker): boolean {
  // Exact token match only — rejects mdx, sfia-documentation, markdown, md, …
  return fenceInfoFirstToken(marker.info) === DOCUMENT_PROPOSAL_TAG;
}

function isFenceClose(marker: FenceMarker, open: FenceMarker): boolean {
  if (marker.char !== open.char) return false;
  if (marker.length < open.length) return false;
  // Closing fence info must be empty (whitespace only).
  return marker.info.trim() === "";
}

type ScannedProposal =
  | { status: "ok"; content: string; tag: string; fenceInfo: string; openerLength: number }
  | { status: "unclosed" };

/**
 * Skip a non-contractual (illustrative) fence opened at `openIdx`.
 * Content inside — including nested ```sfia-document examples — is opaque.
 * Returns the line index after the closing fence, or `lines.length` if unclosed
 * (caller must not harvest inner contractual markers from an unclosed illustrative).
 */
function skipIllustrativeFence(
  lines: Array<{ text: string; start: number }>,
  openIdx: number,
  open: FenceMarker,
): number {
  for (let j = openIdx + 1; j < lines.length; j++) {
    const cand = parseFenceMarkerLine(lines[j]!.text);
    if (cand && isFenceClose(cand, open)) {
      return j + 1;
    }
  }
  return lines.length;
}

export function scanContractualDocumentFences(assistantText: string): {
  proposals: ScannedProposal[];
  contractualOpenCount: number;
} {
  const lines = splitMarkdownLines(assistantText);
  const proposals: ScannedProposal[] = [];
  let i = 0;
  let contractualOpenCount = 0;

  while (i < lines.length) {
    const open = parseFenceMarkerLine(lines[i]!.text);
    if (!open) {
      i += 1;
      continue;
    }

    // Illustrative / non-mutative fence: skip entirely (do not scan interior).
    // Unclosed illustrative → advance to EOF; never promote interior markers.
    if (!isContractualProposalOpen(open)) {
      i = skipIllustrativeFence(lines, i, open);
      continue;
    }

    // Autonomous contractual proposal at first level.
    contractualOpenCount += 1;
    const bodyStartLine = i + 1;
    const nest: Array<{ char: "`" | "~"; length: number }> = [];
    let closedAt: number | null = null;

    for (let j = bodyStartLine; j < lines.length; j++) {
      const cand = parseFenceMarkerLine(lines[j]!.text);
      if (!cand) continue;

      if (nest.length === 0 && isFenceClose(cand, open)) {
        closedAt = j;
        break;
      }

      if (nest.length > 0) {
        const top = nest[nest.length - 1]!;
        if (cand.char === top.char && cand.length >= top.length && cand.info.trim() === "") {
          nest.pop();
          continue;
        }
      }

      // Inner opener: info-tagged fence, or shorter run of the same character
      // that cannot close the outer proposal, or any other fence char.
      const opensInner =
        cand.info.trim() !== "" ||
        cand.char !== open.char ||
        cand.length < open.length;
      if (opensInner) {
        nest.push({ char: cand.char, length: cand.length });
      }
    }

    if (closedAt == null) {
      proposals.push({ status: "unclosed" });
      break;
    }

    // Body bytes from first body line through the newline before the closer.
    let content = "";
    if (bodyStartLine < closedAt) {
      const start = lines[bodyStartLine]!.start;
      content = assistantText.slice(start, lines[closedAt]!.start);
    }
    proposals.push({
      status: "ok",
      content,
      tag: DOCUMENT_PROPOSAL_TAG,
      fenceInfo: open.info.trim(),
      openerLength: open.length,
    });
    i = closedAt + 1;
  }

  return { proposals, contractualOpenCount };
}

/** Remove autonomous contractual fences; keep conversational / illustrative text. */
export function stripContractualDocumentFences(assistantText: string): string {
  const lines = splitMarkdownLines(assistantText);
  const chunks: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const open = parseFenceMarkerLine(lines[i]!.text);
    if (!open) {
      const start = lines[i]!.start;
      const end = i + 1 < lines.length ? lines[i + 1]!.start : assistantText.length;
      chunks.push(assistantText.slice(start, end));
      i += 1;
      continue;
    }
    if (!isContractualProposalOpen(open)) {
      const start = lines[i]!.start;
      const after = skipIllustrativeFence(lines, i, open);
      const end = after < lines.length ? lines[after]!.start : assistantText.length;
      chunks.push(assistantText.slice(start, end));
      i = after;
      continue;
    }
    const bodyStartLine = i + 1;
    const nest: Array<{ char: "`" | "~"; length: number }> = [];
    let closedAt: number | null = null;
    for (let j = bodyStartLine; j < lines.length; j++) {
      const cand = parseFenceMarkerLine(lines[j]!.text);
      if (!cand) continue;
      if (nest.length === 0 && isFenceClose(cand, open)) {
        closedAt = j;
        break;
      }
      if (nest.length > 0) {
        const top = nest[nest.length - 1]!;
        if (cand.char === top.char && cand.length >= top.length && cand.info.trim() === "") {
          nest.pop();
          continue;
        }
      }
      const opensInner =
        cand.info.trim() !== "" ||
        cand.char !== open.char ||
        cand.length < open.length;
      if (opensInner) {
        nest.push({ char: cand.char, length: cand.length });
      }
    }
    if (closedAt == null) break;
    i = closedAt + 1;
  }
  return chunks.join("").trimEnd();
}

function normalizeStructuredProposalBody(
  raw: string,
  expectedChars: number,
): { ok: true; content: string } | { ok: false; reason: "DOCUMENT_PROPOSAL_METADATA_INVALID" } {
  if (raw.length === expectedChars) {
    return { ok: true, content: raw };
  }
  if (raw.length === expectedChars + 1 && raw.endsWith("\n")) {
    return { ok: true, content: raw.slice(0, -1) };
  }
  return { ok: false, reason: "DOCUMENT_PROPOSAL_METADATA_INVALID" };
}

function failProposal(
  reason: Extract<DocumentProposalExtract, { ok: false }>["reason"],
  path: Extract<DocumentProposalExtract, { ok: false }>["path"],
  fenceCount: number,
  content?: string,
): DocumentProposalExtract {
  const body = content ?? "";
  return {
    ok: false,
    reason,
    path,
    fenceCount,
    proposalChars: body.length,
    proposalDigest16: body ? digest16(body) : null,
    bodyEndsWithNewline: body.endsWith("\n"),
    sectionCount: body ? locateSections(body).length : 0,
  };
}

export function extractContractualDocumentProposal(
  assistantText: string,
): DocumentProposalExtract {
  const { proposals, contractualOpenCount } = scanContractualDocumentFences(assistantText);

  if (contractualOpenCount === 0) {
    return failProposal("DOCUMENT_PROPOSAL_MISSING", "none", 0);
  }
  if (proposals.some((p) => p.status === "unclosed")) {
    return failProposal("DOCUMENT_PROPOSAL_UNCLOSED", "unclosed", contractualOpenCount);
  }
  if (proposals.length > 1) {
    return failProposal("DOCUMENT_PROPOSAL_AMBIGUOUS", "ambiguous", proposals.length);
  }
  if (proposals.length !== 1 || proposals[0]!.status !== "ok") {
    return failProposal("DOCUMENT_PROPOSAL_MISSING", "none", contractualOpenCount);
  }

  const scanned = proposals[0]!;
  let content = scanned.content;
  const meta = parseFenceMeta(scanned.fenceInfo);

  // P0-A: INVALID structured metadata never falls through to LEGACY.
  if (meta.kind === "INVALID") {
    return failProposal("DOCUMENT_PROPOSAL_METADATA_INVALID", "empty", 1, content);
  }

  if (meta.kind === "STRUCTURED") {
    const normalized = normalizeStructuredProposalBody(content, meta.chars);
    if (!normalized.ok) {
      return failProposal(normalized.reason, "empty", 1, content);
    }
    content = normalized.content;
    let title: string;
    try {
      title = Buffer.from(meta.titleB64, "base64url").toString("utf8").trim();
    } catch {
      return failProposal("DOCUMENT_PROPOSAL_METADATA_INVALID", "empty", 1, content);
    }
    if (!title) {
      return failProposal("DOCUMENT_PROPOSAL_METADATA_INVALID", "empty", 1, content);
    }
    const digest = contentSha256(title, content);
    if (digest !== meta.pairSha256) {
      return failProposal("DOCUMENT_PROPOSAL_INTEGRITY_MISMATCH", "empty", 1, content);
    }
    const h1 = /^#\s+(.+?)(?:\r?\n|$)/.exec(content);
    if (h1) {
      const heading = h1[1]!.trim();
      if (heading !== title) {
        return failProposal("DOCUMENT_PROPOSAL_TITLE_MISMATCH", "empty", 1, content);
      }
    }
    if (!content.trim() || content.trim().length < 8) {
      return failProposal("DOCUMENT_PROPOSAL_EMPTY", "empty", 1, content);
    }
    return {
      ok: true,
      content,
      title,
      titleProvenance: "STRUCTURED",
      path: "fence",
      fenceTag: DOCUMENT_PROPOSAL_TAG,
      fenceCount: 1,
      proposalChars: content.length,
      proposalDigest16: digest16(content),
      bodyEndsWithNewline: content.endsWith("\n"),
      sectionCount: locateSections(content).length,
    };
  }

  // LEGACY: fence without structured metadata tokens.
  if (!content.trim() || content.trim().length < 8) {
    return failProposal("DOCUMENT_PROPOSAL_EMPTY", "empty", 1, content);
  }
  const titleLine = content.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const title = titleLine || LEGACY_UNTITLED_DOCUMENT_TITLE;
  return {
    ok: true,
    content,
    title,
    titleProvenance: titleLine ? "LEGACY_H1" : "LEGACY_UNTITLED",
    path: "fence",
    fenceTag: DOCUMENT_PROPOSAL_TAG,
    fenceCount: 1,
    proposalChars: content.length,
    proposalDigest16: digest16(content),
    bodyEndsWithNewline: content.endsWith("\n"),
    sectionCount: locateSections(content).length,
  };
}


export type DocumentEffectSummary = {
  /** NONE = pre-effect (no D4 transaction attempted). */
  act: "CREATE" | "REVISE" | "NONE";
  /** AVAILABLE | FAILED | CONFLICT | UNKNOWN | NOT_EXECUTED */
  status?: string;
  documentId?: string;
  revisionId?: string;
  revisionNumber?: number;
  baseRevisionId?: string;
  reason?: string;
  idempotentReplay?: boolean;
};

/** CP2 S03 — owner D4 statuses that may appear on DocumentEffectSummary. */
export const DOCUMENT_EFFECT_OWNER_STATUSES = [
  "AVAILABLE",
  "FAILED",
  "CONFLICT",
  "UNKNOWN",
  "NOT_EXECUTED",
] as const;

export type DocumentEffectOwnerStatus =
  (typeof DOCUMENT_EFFECT_OWNER_STATUSES)[number];

/**
 * Map an owner D4 / DocumentSave status onto DocumentEffectSummary.status.
 * Absent or ambiguous values become UNKNOWN — never invent FAILED without proof.
 */
export function mapOwnerDocumentStatusToEffect(
  status: string | null | undefined,
): DocumentEffectOwnerStatus {
  const s = (status ?? "").trim().toUpperCase();
  if (s === "AVAILABLE") return "AVAILABLE";
  if (s === "FAILED") return "FAILED";
  if (s === "CONFLICT") return "CONFLICT";
  if (s === "UNKNOWN") return "UNKNOWN";
  if (s === "NOT_EXECUTED") return "NOT_EXECUTED";
  return "UNKNOWN";
}

/**
 * Build the post-D4 DocumentEffectSummary used by continuation restitution.
 * Preserves owner status, ids, and reason without collapsing UNKNOWN→FAILED.
 */
export function documentSaveToEffectSummary(input: {
  act?: "CREATE" | "REVISE";
  status?: string | null;
  documentId?: string;
  revisionId?: string;
  revisionNumber?: number;
  reason?: string;
  /** When no save object exists at all (no D4 attempt in this branch). */
  absentMeans?: "NOT_EXECUTED" | "UNKNOWN";
}): DocumentEffectSummary {
  if (input.status == null && !input.documentId && !input.reason) {
    return {
      act: input.act ?? "CREATE",
      status: input.absentMeans ?? "NOT_EXECUTED",
      reason: "NO_DOCUMENT_SAVE",
    };
  }
  const status = mapOwnerDocumentStatusToEffect(input.status);
  return {
    act: input.act ?? "CREATE",
    status,
    documentId: input.documentId,
    revisionId: input.revisionId,
    revisionNumber: input.revisionNumber,
    reason:
      input.reason ??
      (status === "AVAILABLE" ? undefined : input.status ?? status),
  };
}

/** Sentences/paragraphs that assert a D4 write outcome (must not compete with applicative truth). */

export function extractContractualFenceSlices(assistantText: string): string[] {
  const lines = splitMarkdownLines(assistantText);
  const slices: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const open = parseFenceMarkerLine(lines[i]!.text);
    if (!open) {
      i += 1;
      continue;
    }
    if (!isContractualProposalOpen(open)) {
      i = skipIllustrativeFence(lines, i, open);
      continue;
    }
    const bodyStartLine = i + 1;
    const nest: Array<{ char: "`" | "~"; length: number }> = [];
    let closedAt: number | null = null;
    for (let j = bodyStartLine; j < lines.length; j++) {
      const cand = parseFenceMarkerLine(lines[j]!.text);
      if (!cand) continue;
      if (nest.length === 0 && isFenceClose(cand, open)) {
        closedAt = j;
        break;
      }
      if (nest.length > 0) {
        const top = nest[nest.length - 1]!;
        if (cand.char === top.char && cand.length >= top.length && cand.info.trim() === "") {
          nest.pop();
          continue;
        }
      }
      const opensInner =
        cand.info.trim() !== "" ||
        cand.char !== open.char ||
        cand.length < open.length;
      if (opensInner) {
        nest.push({ char: cand.char, length: cand.length });
      }
    }
    if (closedAt == null) break;
    const start = lines[i]!.start;
    const end =
      closedAt + 1 < lines.length ? lines[closedAt + 1]!.start : assistantText.length;
    slices.push(assistantText.slice(start, end));
    i = closedAt + 1;
  }
  return slices;
}
