/**
 * Pure Journal editorial helpers — safe for Client Components (no DB / node: imports).
 */

/**
 * Storage soft ceiling — strip narrative preamble; do not aggressively truncate truth in DB.
 * Display density (≈160 / bullet) is applied in the Journal UI only.
 */
export const KNOWLEDGE_STATEMENT_STORAGE_MAX = 2000;
/** @deprecated alias — prefer KNOWLEDGE_STATEMENT_STORAGE_MAX */
export const KNOWLEDGE_STATEMENT_SOFT_MAX = KNOWLEDGE_STATEMENT_STORAGE_MAX;
/** Nominal Journal bullet display length (restitution only). */
export const KNOWLEDGE_BULLET_DISPLAY_MAX = 160;
export const SUBJECT_SUMMARY_TARGET_MIN = 400;
export const SUBJECT_SUMMARY_TARGET_MAX = 650;
export const JOURNAL_ACQUIS_DISPLAY_LIMIT = 6;
export const JOURNAL_OPEN_POINT_DISPLAY_LIMIT = 4;

export function editorialStripPreamble(raw: string): string {
  let s = raw.replace(/\s+/g, " ").trim();
  s = s.replace(
    /^(selon\s+(le\s+pilote|les\s+nouvelles\s+précisions\s+du\s+pilote|les\s+précisions\s+du\s+pilote)|le\s+pilote\s+précise\s+que|nous\s+avons\s+appris\s+que|dans\s+le\s+message\s+précédent)\s*[,:]?\s*/i,
    "",
  );
  return s;
}

export function editorialCompactKnowledgeStatement(
  raw: string,
  maxLen = KNOWLEDGE_STATEMENT_STORAGE_MAX,
): string {
  const s = editorialStripPreamble(raw);
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const at = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "), cut.lastIndexOf(", "));
  if (at >= Math.floor(maxLen * 0.55)) return cut.slice(0, at + 1).trim();
  return `${cut.replace(/\s+\S*$/, "").trim()}…`;
}

/**
 * Durable open-point text. Display compaction stays in the Journal UI.
 * Over-length statements are refused rather than silently cut.
 */
export function durableOpenPointStatement(
  raw: string,
): { ok: true; statement: string } | { ok: false; reason: "empty" | "OPEN_POINT_STATEMENT_UNBOUNDED" } {
  const statement = editorialStripPreamble(raw);
  if (!statement || statement.length < 12) return { ok: false, reason: "empty" };
  if (statement.length > KNOWLEDGE_STATEMENT_STORAGE_MAX) {
    return { ok: false, reason: "OPEN_POINT_STATEMENT_UNBOUNDED" };
  }
  return { ok: true, statement };
}

/** Display-only compaction for Journal bullets — never write this back as authority. */
export function editorialDisplayBullet(
  raw: string,
  maxLen = KNOWLEDGE_BULLET_DISPLAY_MAX,
): string {
  return editorialCompactKnowledgeStatement(raw, maxLen);
}

/**
 * Prefer durable, distinct CURRENT acquis for nominal Journal view (not merely last N).
 * Critical extras remain in `overflow` for secondary access — never deleted.
 */
export function prioritizeAcquisForJournalDisplay<T extends { id: string; statement: string }>(
  rows: T[],
  limit = JOURNAL_ACQUIS_DISPLAY_LIMIT,
): { visible: T[]; overflow: T[] } {
  if (rows.length <= limit) return { visible: rows, overflow: [] };
  const scored = rows.map((row, index) => {
    const s = editorialStripPreamble(row.statement).toLowerCase();
    let score = 0;
    if (/\d/.test(s)) score += 3;
    if (/(actuellement|aujourd|incident|correction|responsabilité|interchange)/i.test(s)) {
      score += 2;
    }
    if (s.length >= 40 && s.length <= 220) score += 1;
    score += Math.max(0, (rows.length - index) * 0.01);
    return { row, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const visibleIds = new Set(scored.slice(0, limit).map((x) => x.row.id));
  const visible = rows.filter((r) => visibleIds.has(r.id));
  const overflow = rows.filter((r) => !visibleIds.has(r.id));
  return { visible, overflow };
}

export function prioritizeOpenPointsForJournalDisplay<T extends { id: string; statement: string }>(
  rows: T[],
  limit = JOURNAL_OPEN_POINT_DISPLAY_LIMIT,
): { visible: T[]; overflow: T[] } {
  if (rows.length <= limit) return { visible: rows, overflow: [] };
  const seen = new Set<string>();
  const unique: T[] = [];
  for (const row of rows) {
    const key = editorialStripPreamble(row.statement)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim()
      .slice(0, 80);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(row);
  }
  return {
    visible: unique.slice(0, limit),
    overflow: rows.filter((r) => !unique.slice(0, limit).some((v) => v.id === r.id)),
  };
}

/**
 * Deterministic synthesis from CURRENT knowledge when Nora capitalises ACQUIS
 * without a SUBJECT revision intent — D4-owned, versioned via appendSubjectSummaryRevision.
 */
export function composeSubjectSummaryFromCurrentKnowledge(input: {
  subjectTitle: string;
  acquisStatements: string[];
  openPointStatements?: string[];
}): string {
  const title = input.subjectTitle.replace(/\s+/g, " ").trim() || "Sujet";
  const facts = input.acquisStatements
    .map((s) => editorialStripPreamble(s))
    .filter((s) => s.length >= 12);
  const opens = (input.openPointStatements ?? [])
    .map((s) => editorialStripPreamble(s))
    .filter((s) => s.length >= 8);
  const { visible: topFacts } = prioritizeAcquisForJournalDisplay(
    facts.map((statement, i) => ({ id: `f${i}`, statement })),
    5,
  );
  const factBits = topFacts.map((f) => f.statement.replace(/\.$/, ""));
  const openBit = opens[0]?.replace(/\.$/, "");
  let body =
    factBits.length === 0
      ? `${title} : compréhension encore en construction à partir des échanges.`
      : `${title} — ${factBits.join(" ; ")}.`;
  if (openBit) {
    body += ` Point encore ouvert : ${openBit}.`;
  } else {
    body += " Orientation : consolider les faits sourcés et trancher les responsabilités restantes.";
  }
  body = body.replace(/\s+/g, " ").trim();
  if (body.length < SUBJECT_SUMMARY_TARGET_MIN && factBits.length > 0) {
    body += ` Ces éléments reflètent l'état courant capitalisé, distinct des situations historiques.`;
  }
  if (body.length > SUBJECT_SUMMARY_TARGET_MAX) {
    const cut = body.slice(0, SUBJECT_SUMMARY_TARGET_MAX);
    const at = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
    body =
      at >= Math.floor(SUBJECT_SUMMARY_TARGET_MAX * 0.55)
        ? cut.slice(0, at + 1).trim()
        : `${cut.replace(/\s+\S*$/, "").trim()}…`;
  }
  return body;
}

/** Soft display targets for decision editorial slots (never rewrite D6 statement in DB). */
export const DECISION_TITLE_WORD_TARGET = 8;
export const DECISION_SUMMARY_LINE_TARGET = 2;

function wordCount(s: string): number {
  return s.split(/\s+/).filter(Boolean).length;
}

export const HISTORICAL_DECISION_TITLE = "Arbitrage sans titre éditorial";

/** Accent- and case-insensitive fold for Journal search. */
export function foldJournalSearchText(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

/** Displayed title used by Journal cards — shared with search. */
export function decisionDisplayedTitle(input: {
  kind: string;
  statement: string;
  objectRef?: string | null;
  contractTitle?: string | null;
  publicationDocumentTitle?: string | null;
  explanationMarkdown?: string | null;
}): string {
  const fromContract = executionDecisionDisplayTitle({
    kind: input.kind,
    contractTitle: input.contractTitle,
  });
  if (fromContract) return fromContract;
  const fromPublication = publicationDecisionDisplayTitle({
    kind: input.kind,
    documentTitle: input.publicationDocumentTitle,
  });
  if (fromPublication) return fromPublication;
  const editorial = parseDecisionEditorial(input.explanationMarkdown);
  return composeDecisionDisplayTitle({
    statement: input.statement,
    objectRef: input.objectRef,
    editorialTitle: editorial?.title,
  });
}

export type DecisionJournalSearchMatchKind = "title" | "summary" | "statement" | "explanation";

export function decisionJournalSearchHit(
  input: {
    kind: string;
    statement: string;
    objectRef?: string | null;
    contractTitle?: string | null;
    publicationDocumentTitle?: string | null;
    explanationMarkdown?: string | null;
  },
  query: string,
): { matchKind: DecisionJournalSearchMatchKind; snippet: string } | null {
  const q = foldJournalSearchText(query.trim());
  if (!q) return null;
  const title = decisionDisplayedTitle(input);
  const summary = composeDecisionDisplaySummary({
    statement: input.statement,
    explanationMarkdown: input.explanationMarkdown,
  });
  const fields: Array<{ matchKind: DecisionJournalSearchMatchKind; value: string }> = [
    { matchKind: "title", value: title },
    { matchKind: "summary", value: summary },
    { matchKind: "statement", value: input.statement },
    { matchKind: "explanation", value: input.explanationMarkdown ?? "" },
  ];
  for (const field of fields) {
    if (field.value && foldJournalSearchText(field.value).includes(q)) {
      return { matchKind: field.matchKind, snippet: field.value.slice(0, 280) };
    }
  }
  return null;
}

export function decisionMatchesJournalSearch(
  input: {
    kind: string;
    statement: string;
    objectRef?: string | null;
    contractTitle?: string | null;
    publicationDocumentTitle?: string | null;
    explanationMarkdown?: string | null;
  },
  query: string,
): boolean {
  const q = query.trim();
  if (!q) return true;
  return decisionJournalSearchHit(input, q) != null;
}

function readableLegacyLabel(value: string | null | undefined): string | null {
  const ref = (value ?? "").trim();
  if (!ref || ref.length > 80 || wordCount(ref) > 12) return null;
  if (/^(dec_|msg_|proj_|cmd_|trj_|cyc_|grs_|meth_|efx_|tctr_|rqual_|rctr_|tcmd_|rhf_|acq_|subj_)/i.test(ref)) return null;
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(ref)) return null;
  if (/^[A-Z][A-Z0-9_]+$/.test(ref)) return null;
  return ref;
}

/** Business title when the execution decision is tied to the contract that was actually decided. */
export function executionDecisionDisplayTitle(input: {
  kind: string;
  contractTitle?: string | null;
}): string | null {
  const title = input.contractTitle?.trim();
  if (!title) return null;
  const kind = input.kind.trim().toUpperCase();
  if (kind === "CURSOR_EXECUTION_REFUSAL") return `Refus de réalisation — ${title}`;
  if (kind === "CURSOR_EXECUTION_MANDATE") return `Autorisation de réalisation — ${title}`;
  return null;
}

/** Title only when the publication owner attests the document. Never invents a name. */
export function publicationDecisionDisplayTitle(input: {
  kind: string;
  documentTitle?: string | null;
}): string | null {
  if (input.kind.trim().toUpperCase() !== "GIT_PUBLICATION_MANDATE") return null;
  const title = input.documentTitle?.trim();
  if (!title) return null;
  return `Publication documentaire — ${title}`;
}

/**
 * Display title. Never mutates the official D6 statement.
 * A Nora title proposed in the same turn wins. A short human objectRef remains
 * only as a legacy label. The statement is not cut into an arbitrary title.
 */
export function composeDecisionDisplayTitle(input: {
  statement: string;
  objectRef?: string | null;
  editorialTitle?: string | null;
}): string {
  const editorial = readableLegacyLabel(input.editorialTitle);
  if (editorial) return editorial;
  return readableLegacyLabel(input.objectRef) ?? HISTORICAL_DECISION_TITLE;
}

/**
 * Short résumé distinct from the official choice — framing / scope only when present.
 */
export function composeDecisionDisplaySummary(input: {
  statement: string;
  explanationMarkdown?: string | null;
  editorialSummary?: string | null;
}): string {
  const editorial = (input.editorialSummary ?? "").trim();
  if (editorial) return editorial.slice(0, 240);
  const parsed = parseDecisionEditorial(input.explanationMarkdown);
  if (parsed?.summary) return parsed.summary.slice(0, 240);
  return "";
}

/** Official choice text for display — full D6 statement (authority echo). */
export function composeDecisionChoiceText(statement: string): string {
  return statement.replace(/\s+/g, " ").trim();
}

export type DecisionEditorial = {
  editorialVersion: 1;
  title: string;
  summary: string;
  expressedMotivation: string | null;
  contextualAnalysis: string | null;
  /** True only when a persisted human excerpt supports the attribution. */
  humanAttributed: boolean;
};

/**
 * Studio-owned editorial document. The first line is a format envelope.
 * The following prose is what the Journal shows. No keyword detects a motivation.
 */
/**
 * Nora names the editorial category. Studio stores it.
 * An expressed motivation is not rewritten into Nora's analysis, and Nora's
 * analysis is not presented as the pilot's motivation.
 */
export function qualifyDecisionEditorial(input: {
  title: string;
  summary: string;
  expressedMotivation?: string | null;
  contextualAnalysis?: string | null;
}): {
  title: string;
  summary: string;
  expressedMotivation: string | null;
  contextualAnalysis: string | null;
  humanAttributed: boolean;
} {
  const expressed = input.expressedMotivation?.trim() || null;
  const contextual = input.contextualAnalysis?.trim() || null;
  return {
    title: input.title.trim().slice(0, 80),
    summary: input.summary.trim().slice(0, 240),
    expressedMotivation: expressed,
    contextualAnalysis: contextual,
    humanAttributed: Boolean(expressed),
  };
}

export function composeDecisionEditorialDocument(input: {
  title: string;
  summary: string;
  expressedMotivation?: string | null;
  contextualAnalysis?: string | null;
  humanAttributed?: boolean;
}): string {
  const expressed = input.humanAttributed ? input.expressedMotivation?.trim() || null : null;
  const contextual = input.contextualAnalysis?.trim() || null;
  const humanAttributed = Boolean(expressed);
  const editorial: DecisionEditorial = {
    editorialVersion: 1,
    title: input.title.trim().slice(0, 80),
    summary: input.summary.trim().slice(0, 240),
    expressedMotivation: expressed,
    contextualAnalysis: contextual,
    humanAttributed,
  };
  const parts: string[] = [];
  if (editorial.expressedMotivation) {
    parts.push(`Motivation exprimée par le Pilote\n\n${editorial.expressedMotivation}`);
  }
  if (editorial.contextualAnalysis) {
    parts.push(
      `Lecture de Nora, distincte de l'arbitrage du Pilote\n\n${editorial.contextualAnalysis}`,
    );
  }
  if (parts.length === 0) {
    parts.push("La motivation de cet arbitrage n'est pas établie.");
  }
  return `${JSON.stringify(editorial)}\n${parts.join("\n\n")}`;
}

export function parseDecisionEditorial(markdown: string | null | undefined): DecisionEditorial | null {
  const raw = (markdown ?? "").trim();
  const line = raw.split(/\r?\n/, 1)[0] ?? "";
  if (!line.startsWith("{")) return null;
  try {
    const value = JSON.parse(line) as Partial<DecisionEditorial>;
    if (value.editorialVersion !== 1) return null;
    if (value.title != null && typeof value.title !== "string") return null;
    if (value.summary != null && typeof value.summary !== "string") return null;
    return {
      editorialVersion: 1,
      title: typeof value.title === "string" ? value.title.trim() : "",
      summary: typeof value.summary === "string" ? value.summary.trim() : "",
      expressedMotivation:
        value.humanAttributed === true &&
        typeof value.expressedMotivation === "string" &&
        value.expressedMotivation.trim()
          ? value.expressedMotivation.trim()
          : null,
      contextualAnalysis:
        typeof value.contextualAnalysis === "string" && value.contextualAnalysis.trim()
          ? value.contextualAnalysis.trim()
          : null,
      humanAttributed: value.humanAttributed === true,
    };
  } catch {
    return null;
  }
}

/** Prose shown under « Pourquoi ce choix ». Historical explanations stay as written. */
export function decisionExplanationBody(markdown: string | null | undefined): string {
  const raw = markdown ?? "";
  if (!parseDecisionEditorial(raw)) return raw.trim();
  return raw.replace(/^[^\n]*\n?/, "").trim();
}

export function linkExecutionContract(input: {
  contract: { id: string; title: string; version: number } | null;
  planVersion: number | null;
}): { contractId: string | null; contractTitle: string | null; contractVersion: number | null } {
  if (!input.contract) {
    return { contractId: null, contractTitle: null, contractVersion: input.planVersion };
  }
  // Each contract version is its own id. A missing plan version still names that row.
  // A plan version that disagrees with the row is not a link.
  if (input.planVersion != null && input.contract.version !== input.planVersion) {
    return { contractId: null, contractTitle: null, contractVersion: input.planVersion };
  }
  return {
    contractId: input.contract.id,
    contractTitle: input.contract.title,
    contractVersion: input.contract.version,
  };
}

export type DecisionPresentation = {
  badge: string;
  tone: "ok" | "warn" | "muted";
  scopeDetail: string;
};

/** One reading for the badge and the scope line. Ordinary decisions stay unchanged. */
export function decisionPresentation(input: {
  kind: string;
  state: string;
  scope: string;
  applicable?: boolean;
  superseded: boolean;
  attemptStatus?: string | null;
}): DecisionPresentation {
  const scope = decisionScopeDisplayLabel(input.scope);
  if (input.superseded) {
    return { badge: "REMPLACÉE", tone: "muted", scopeDetail: `${scope} · remplacée` };
  }
  const state = input.state.toUpperCase();
  if (state.includes("SUSPEND") || input.applicable === false) {
    return { badge: "SUSPENDUE", tone: "warn", scopeDetail: `${scope} · non applicable / historique` };
  }
  const kind = input.kind.trim().toUpperCase();
  const attempt = (input.attemptStatus ?? "").toUpperCase();
  if (kind === "CURSOR_EXECUTION_REFUSAL") {
    return { badge: "REFUS ENREGISTRÉ", tone: "warn", scopeDetail: `${scope} · refus enregistré` };
  }
  if (kind === "CURSOR_EXECUTION_MANDATE") {
    if (attempt === "COMPLETED") {
      return { badge: "MANDAT CONSOMMÉ", tone: "muted", scopeDetail: `${scope} · mandat consommé` };
    }
    if (attempt === "FAILED" || attempt === "CANCELLED") {
      return { badge: "MANDAT CLOS", tone: "muted", scopeDetail: `${scope} · mandat clos` };
    }
    if (!attempt) {
      return { badge: "AUTORISATION ENREGISTRÉE", tone: "ok", scopeDetail: `${scope} · état du mandat non établi` };
    }
    return { badge: "AUTORISATION ACCORDÉE", tone: "ok", scopeDetail: `${scope} · autorisation accordée` };
  }
  if (kind === "GIT_PUBLICATION_MANDATE") {
    if (attempt === "COMPLETED") {
      return { badge: "PUBLICATION ENREGISTRÉE", tone: "muted", scopeDetail: `${scope} · publication enregistrée` };
    }
    if (attempt === "AMBIGUOUS") {
      return { badge: "PUBLICATION AMBIGUË", tone: "warn", scopeDetail: `${scope} · effet ambigu, non rejoué` };
    }
    if (attempt === "FAILED" || attempt === "CANCELLED") {
      return { badge: "PUBLICATION CLOSE", tone: "muted", scopeDetail: `${scope} · publication close` };
    }
    if (!attempt) {
      return { badge: "MANDAT ENREGISTRÉ", tone: "ok", scopeDetail: `${scope} · état de publication non établi` };
    }
    return { badge: "MANDAT ACCORDÉ", tone: "ok", scopeDetail: `${scope} · mandat de publication accordé` };
  }
  if (
    state.includes("ACTIVE") ||
    state.includes("EFFECTIVE") ||
    state.includes("APPLICABLE") ||
    state === "DECIDED" ||
    input.applicable === true
  ) {
    return { badge: "EN VIGUEUR", tone: "ok", scopeDetail: `${scope} · en vigueur` };
  }
  return { badge: state || "D6", tone: "muted", scopeDetail: `${scope} · ${state || "D6"}` };
}

export function decisionScopeDisplayLabel(scope: string): string {
  const s = scope.trim().toUpperCase();
  if (s === "PROJECT") return "Projet";
  if (s === "CYCLE") return "Cycle";
  if (s === "METHOD") return "Méthode";
  if (s === "TRAJECTORY") return "Trajectoire";
  return scope.trim() || "Portée D6";
}

/** Filter presentation only — card badges keep their existing uppercase identity. */
export function decisionStateFilterLabel(badge: string): string {
  const raw = badge.trim();
  if (!raw) return raw;
  const lower = raw.toLocaleLowerCase("fr-FR");
  return lower.charAt(0).toLocaleUpperCase("fr-FR") + lower.slice(1);
}

export function decisionKindDisplayLabel(kind: string): string {
  const k = kind.trim().toUpperCase();
  if (k === "RECORD_DECISION") return "Arbitrage structurant";
  if (k === "REVISE_DECISION") return "Révision d'arbitrage";
  if (k === "REVOKE_DECISION") return "Révocation";
  if (k === "APPLY_RESTRICTION") return "Restriction";
  if (k === "LIFT_RESTRICTION") return "Levée de restriction";
  if (k === "CURSOR_EXECUTION_MANDATE") return "Autorisation de réalisation";
  if (k === "CURSOR_EXECUTION_REFUSAL") return "Refus de réalisation";
  if (k === "GIT_PUBLICATION_MANDATE") return "Mandat de publication";
  if (k.includes("CYCLE")) return "Cycle";
  if (k.includes("METHOD")) return "Méthode";
  if (k.includes("TRAJECTORY")) return "Trajectoire";
  return kind.trim() || "Décision";
}

export function decisionListMetaLabel(input: {
  kind: string;
  scope: string;
  supersededByDecisionId?: string | null;
}): string {
  if (input.supersededByDecisionId) {
    return `Décision historique · ${decisionKindDisplayLabel(input.kind)}`;
  }
  return `${decisionKindDisplayLabel(input.kind)} · ${decisionScopeDisplayLabel(input.scope)}`;
}

/** Owner write statuses that must not be announced as a stored explanation. AVAILABLE includes an idempotent replay. */
export function editorialPersistenceNote(
  status: "AVAILABLE" | "SKIPPED" | "FAILED" | "CONFLICT",
): string | null {
  if (status === "AVAILABLE") return null;
  return "La décision est enregistrée. Son explication n'a pas été conservée.";
}

export const EDITORIAL_NOT_ESTABLISHED =
  "La décision est enregistrée. Sa présentation éditoriale n'a pas pu être établie.";

/** Distinguish a missing production from a write that did not land. */
export function editorialSituationNote(input: {
  hasUsablePresentation: boolean;
  outcome?: "ABSENT" | "UNUSABLE" | "PARTIAL" | "USABLE";
  writeStatus?: "AVAILABLE" | "SKIPPED" | "FAILED" | "CONFLICT";
}): string | null {
  if (input.writeStatus && input.writeStatus !== "AVAILABLE") {
    return editorialPersistenceNote(input.writeStatus);
  }
  if (input.hasUsablePresentation) return null;
  if (input.outcome === "PARTIAL" || input.outcome === "USABLE") return null;
  return EDITORIAL_NOT_ESTABLISHED;
}
