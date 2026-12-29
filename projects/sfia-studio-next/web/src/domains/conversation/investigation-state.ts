/**
 * Axe A — état d'investigation cognitif (conceptuel / runtime mémoire).
 * Pas une machine à états métier obligatoire ni un registre d'autorité D4.
 * Sert à qualifier intention, questions déterminantes, suffisance et reprise.
 */

export type SourceCoverage =
  | "DISCOVERED"
  | "CONSULTED"
  | "VERIFIED"
  | "PARTIAL"
  | "STALE"
  | "DENIED"
  | "CONTRADICTORY"
  | "UNKNOWN";

export type InvestigationSourceRef = {
  kind: "D4" | "HISTORY" | "GIT" | "WEB" | "DECISION" | "REPORT" | "OTHER";
  ref: string;
  title?: string;
  versionOrSha?: string | null;
  /** Current validity. A restriction or an obsolete version replaces it immediately. */
  coverage: SourceCoverage;
  /** Strongest real reading already obtained for this identity and version. */
  historicalCoverage?: SourceCoverage | null;
  /** Latest attempt. A later partial does not replace the historical reading. */
  lastAttempt?: SourceCoverage | null;
  /** Ranges actually read. The same range is stored once. */
  ranges?: string[];
  notes?: string;
  /**
   * Tool id written by the function that executed the operation.
   * Absent means the operation is not established. Never copied from notes or titles.
   */
  executedOperation?: string | null;
  /**
   * Notes of the latest observation only. Concatenated historical notes are not
   * a proof of the current failure cause. Absent on older persisted rows.
   */
  lastNotes?: string | null;
};

function readingStrength(coverage: SourceCoverage | null | undefined): number {
  if (coverage === "VERIFIED") return 3;
  if (coverage === "CONSULTED") return 2;
  if (coverage === "PARTIAL") return 1;
  return 0;
}

function parseObservedInterval(
  raw: string,
): { unit: string; from: number; to: number } | null {
  const match = raw.trim().match(/^(?:([a-z]+):)?(\d+)\s*[-–]\s*(\d+)$/i);
  if (!match) return null;
  const from = Number(match[2]);
  const to = Number(match[3]);
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return null;
  return { unit: (match[1] ?? "c").toLowerCase(), from, to };
}

/** Same unit and overlapping or included ranges collapse. Different units stay apart. */
export function unionObservedRanges(
  prior: string[] | null | undefined,
  next: string[] | null | undefined,
): string[] {
  const loose: string[] = [];
  const seenLoose = new Set<string>();
  const byUnit = new Map<string, Array<{ from: number; to: number }>>();
  for (const raw of [...(prior ?? []), ...(next ?? [])]) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const interval = parseObservedInterval(trimmed);
    if (!interval) {
      const key = trimmed.replace(/\s+/g, "").toLowerCase();
      if (seenLoose.has(key)) continue;
      seenLoose.add(key);
      loose.push(trimmed);
      continue;
    }
    const list = byUnit.get(interval.unit) ?? [];
    list.push({ from: interval.from, to: interval.to });
    byUnit.set(interval.unit, list);
  }
  const merged: string[] = [];
  for (const [unit, ranges] of byUnit) {
    const sorted = ranges.sort((a, b) => a.from - b.from || a.to - b.to);
    const folded: Array<{ from: number; to: number }> = [];
    for (const range of sorted) {
      const last = folded[folded.length - 1];
      if (!last || range.from > last.to + 1) folded.push({ ...range });
      else last.to = Math.max(last.to, range.to);
    }
    for (const range of folded) {
      merged.push(unit === "c" ? `${range.from}-${range.to}` : `${unit}:${range.from}-${range.to}`);
    }
  }
  return [...merged, ...loose];
}

function strongestReading(
  ...values: Array<SourceCoverage | null | undefined>
): SourceCoverage | null {
  let best: SourceCoverage | null = null;
  for (const value of values) {
    if (readingStrength(value) > readingStrength(best)) best = value ?? null;
  }
  return best;
}

/**
 * One proof is one kind, one exact ref and one observed version.
 * A different version stays a separate proof. A missing version is not invented.
 */
export function mergeSourceObservations(
  sources: InvestigationSourceRef[],
  incoming: InvestigationSourceRef,
): InvestigationSourceRef[] {
  const incomingVersion = (incoming.versionOrSha ?? "").trim();
  const index = sources.findIndex((prior) => {
    if (prior.kind !== incoming.kind || prior.ref !== incoming.ref) return false;
    return (prior.versionOrSha ?? "").trim() === incomingVersion;
  });
  const prior = index >= 0 ? sources[index]! : null;
  if (
    prior &&
    prior.coverage === incoming.coverage &&
    (prior.lastAttempt ?? prior.coverage) === (incoming.lastAttempt ?? incoming.coverage) &&
    (prior.notes ?? "") === (incoming.notes ?? "") &&
    (prior.executedOperation ?? "") === (incoming.executedOperation ?? "") &&
    (prior.historicalCoverage ?? null) === (incoming.historicalCoverage ?? prior.historicalCoverage ?? null) &&
    JSON.stringify(prior.ranges ?? []) ===
      JSON.stringify(unionObservedRanges(prior.ranges, incoming.ranges)) &&
    (prior.title ?? "") === (incoming.title || prior.title || "")
  ) {
    return sources;
  }
  const attempt = incoming.lastAttempt ?? incoming.coverage;
  const historical = strongestReading(
    prior?.historicalCoverage,
    readingStrength(prior?.coverage) > 0 ? prior?.coverage : null,
    incoming.historicalCoverage,
    incoming.lastAttempt ? null : incoming.coverage,
  );
  const versionlessDenial = sources.some(
    (item) =>
      item.kind === incoming.kind &&
      !(item.versionOrSha ?? "").trim() &&
      item.coverage === "DENIED" &&
      (item.ref === incoming.ref || incoming.ref.startsWith(`${item.ref}/`)),
  );
  let current = attempt;
  if (
    versionlessDenial &&
    attempt !== "CONSULTED" &&
    attempt !== "VERIFIED" &&
    attempt !== "DENIED"
  ) {
    current = "DENIED";
  } else if (prior && readingStrength(prior.coverage) >= 2 && attempt === "PARTIAL") {
    current = prior.coverage;
  } else if (
    prior &&
    (attempt === "DISCOVERED" || attempt === "UNKNOWN") &&
    readingStrength(prior.coverage) > 0 &&
    prior.coverage !== "DENIED"
  ) {
    current = prior.coverage;
  } else if (attempt === "DENIED" || attempt === "STALE" || attempt === "CONTRADICTORY") {
    current = attempt;
  } else if (attempt === "CONSULTED" || attempt === "VERIFIED") {
    current = attempt === "VERIFIED" || prior?.coverage === "VERIFIED" ? "VERIFIED" : "CONSULTED";
  }
  const merged: InvestigationSourceRef = {
    ...(prior ?? {}),
    ...incoming,
    coverage: current,
    versionOrSha: incomingVersion ? incoming.versionOrSha : prior?.versionOrSha ?? null,
    historicalCoverage: historical,
    lastAttempt: attempt,
    ranges: unionObservedRanges(prior?.ranges, incoming.ranges),
    title: incoming.title || prior?.title,
    notes: joinObservationNotes(
      prior?.notes,
      incoming.notes,
      prior && prior.coverage !== current ? `${prior.coverage}->${current}` : null,
    ),
    lastNotes: incoming.notes?.trim() || prior?.lastNotes || null,
  };
  let next = index < 0 ? [...sources, merged] : sources.slice();
  if (index >= 0) next[index] = merged;
  if (incoming.coverage === "DENIED" && !(incoming.versionOrSha ?? "").trim()) {
    next = next.map((item) => {
      if (item.kind !== incoming.kind || item.ref === incoming.ref) return item;
      if (!item.ref.startsWith(`${incoming.ref}/`)) return item;
      if (item.coverage === "DENIED") return item;
      return {
        ...item,
        historicalCoverage: strongestReading(item.historicalCoverage, item.coverage),
        coverage: "DENIED" as SourceCoverage,
        lastAttempt: "DENIED" as SourceCoverage,
        notes: joinObservationNotes(item.notes, "restriction de la source entière"),
      };
    });
  }
  return next;
}

function joinObservationNotes(...parts: Array<string | null | undefined>): string | undefined {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of parts) {
    if (!part) continue;
    for (const piece of part.split(";")) {
      const trimmed = piece.trim();
      if (!trimmed || seen.has(trimmed)) continue;
      seen.add(trimmed);
      out.push(trimmed);
    }
  }
  return out.length > 0 ? out.join("; ") : undefined;
}

/**
 * Canonical identity key for coverage — full path (not basename).
 * `git-file:arepo:path/to/file.ts@sha` → `path/to/file.ts`
 */
/** Documentary identity. Repository, exact path and version stay in the key. */
export function sourceProofIdentity(source: {
  kind: string;
  ref: string;
  versionOrSha?: string | null;
}): string {
  const ref = source.ref.trim();
  if (/^git-file:/i.test(ref) || /^git-pdf:/i.test(ref)) {
    const parts = ref.split(":");
    const repo = parts[1] ?? "";
    const pathAndSha = parts.slice(2).join(":");
    const at = pathAndSha.lastIndexOf("@");
    const path = at > 0 ? pathAndSha.slice(0, at) : pathAndSha;
    const version = (source.versionOrSha ?? (at > 0 ? pathAndSha.slice(at + 1) : "")).trim();
    return `${source.kind}\n${repo}\n${path}\n${version}`;
  }
  return `${source.kind}\n${ref}\n${(source.versionOrSha ?? "").trim()}`;
}

export function canonicalSourcePathKey(ref: string): string {
  const raw = (ref || "").trim();
  if (!raw) return "";
  const stripSha = (p: string) => p.replace(/@[0-9a-f]+$/i, "");
  // Prefer split over non-greedy regex so short test SHAs still strip.
  if (/^git-file:/i.test(raw)) {
    const parts = raw.split(":");
    // git-file : owner/repo : path[@sha]
    if (parts.length >= 3) {
      const pathPart = parts.slice(2).join(":");
      return stripSha(pathPart).replace(/\\/g, "/").toLowerCase();
    }
  }
  if (/^git-commit:/i.test(raw)) return raw.toLowerCase();
  return stripSha(raw).replace(/\\/g, "/").toLowerCase();
}

/** Listed path kept with its case. A lowercased path is not the same document. */
export function exactListedPathKey(ref: string): string {
  return (ref || "").trim().replace(/\\/g, "/");
}

function gitProofParts(source: {
  ref: string;
  versionOrSha?: string | null;
}): { repo: string; path: string; version: string } | null {
  if (!/^git-(?:file|pdf):/i.test(source.ref)) return null;
  const parts = source.ref.split(":");
  const repo = parts[1] ?? "";
  const pathAndSha = parts.slice(2).join(":");
  const at = pathAndSha.lastIndexOf("@");
  const path = (at > 0 ? pathAndSha.slice(0, at) : pathAndSha).replace(/\\/g, "/");
  const version = (source.versionOrSha ?? (at > 0 ? pathAndSha.slice(at + 1) : "")).trim();
  return { repo, path, version };
}

function coverageOfOneIdentity(
  matches: InvestigationSourceRef[],
): SourceCoverage | undefined {
  if (matches.length === 0) return undefined;
  const identities = new Set(matches.map((source) => sourceProofIdentity(source)));
  if (identities.size !== 1) return undefined;
  return matches[0]?.coverage;
}

/**
 * A listed path is covered only by one repository, one exact path and one version.
 * A bare path is covered only when the tools resolved exactly one such identity.
 * Another repository, another version or another case does not satisfy it.
 */
export function coverageForListedKey(
  key: string,
  sources: InvestigationSourceRef[],
): SourceCoverage | undefined {
  const trimmed = key.trim();
  if (!trimmed) return undefined;
  if (trimmed.includes("\n")) {
    const parts = trimmed.split("\n");
    const repo = parts[1] ?? "";
    const path = parts[2] ?? "";
    const version = (parts[3] ?? "").trim();
    return coverageOfOneIdentity(
      sources.filter((source) => {
        const proof = gitProofParts(source);
        return (
          proof != null &&
          proof.repo === repo &&
          proof.path === path &&
          proof.version === version
        );
      }),
    );
  }
  if (/^git-(?:file|pdf):/i.test(trimmed)) {
    const wanted = gitProofParts({ ref: trimmed });
    if (!wanted) return undefined;
    return coverageOfOneIdentity(
      sources.filter((source) => {
        const proof = gitProofParts(source);
        if (!proof || proof.repo !== wanted.repo || proof.path !== wanted.path) return false;
        return !wanted.version || proof.version === wanted.version;
      }),
    );
  }
  return coverageOfOneIdentity(
    sources.filter((source) => {
      const proof = gitProofParts(source);
      if (proof) return proof.path === trimmed;
      return exactListedPathKey(source.ref) === trimmed;
    }),
  );
}

/** Replace a bare path by its unique resolved proof. An ambiguous path stays bare. */
export function bindResolvedInventoryKey(
  key: string,
  sources: InvestigationSourceRef[],
): string {
  if (key.includes("\n") || /^git-(?:file|pdf):/i.test(key)) return key;
  const matches = sources.filter((source) => gitProofParts(source)?.path === key);
  const identities = new Set(matches.map((source) => sourceProofIdentity(source)));
  if (identities.size !== 1) return key;
  return sourceProofIdentity(matches[0]!);
}

/** Cheap consolidation key — reformulations of the same finding collapse. */
/** Historical Studio marker. It is not a question Nora asked. New work must not emit it. */
export const SYNTHETIC_TECHNICAL_QUESTION_ID = "seg-boundary-remaining";

export function isSyntheticTechnicalQuestion(id: string | null | undefined): boolean {
  return (id ?? "").trim() === SYNTHETIC_TECHNICAL_QUESTION_ID;
}

/**
 * Reading-time neutralization. Historical checkpoints may still contain the
 * marker. It must not stay an open determinant or justify continuation.
 * No database rewrite: the next checkpoint persists the neutralized copy.
 */
export function neutralizeSyntheticTechnicalQuestions(
  state: InvestigationState,
): InvestigationState {
  let changed = false;
  const questions = state.questions.map((q) => {
    if (!isSyntheticTechnicalQuestion(q.id)) return q;
    changed = true;
    return {
      ...q,
      importance: "OPTIONAL" as const,
      status: "DEFERRED" as const,
    };
  });
  const remainingWork = state.remainingWork.filter((item) => {
    const drop = /seg-boundary-remaining|frontière de segment technique/i.test(item);
    if (drop) changed = true;
    return !drop;
  });
  if (!changed) return state;
  return { ...state, questions, remainingWork };
}

export function normalizeConclusionKey(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

export function upsertConclusion(list: string[], line: string): string[] {
  const key = normalizeConclusionKey(line);
  if (!key || key.length < 12) return list;
  const exists = list.some((c) => {
    const k = normalizeConclusionKey(c);
    if (!k) return false;
    if (k === key) return true;
    // Near-duplicate: one contains the other with high overlap.
    const shorter = k.length <= key.length ? k : key;
    const longer = k.length > key.length ? k : key;
    return shorter.length >= 40 && longer.includes(shorter);
  });
  if (exists) return list;
  return [...list, line];
}

export type DeterminingQuestion = {
  id: string;
  text: string;
  status: "OPEN" | "ANSWERED" | "BLOCKED" | "DEFERRED";
  importance: "DETERMINANT" | "USEFUL" | "OPTIONAL";
  answerSummary?: string;
  sourceRefs?: string[];
};

/**
 * Confirmation that one persisted contract remains applicable.
 * Studio fills the identities. A missing revision is stamped by the checkpoint
 * that records the confirmation and is not reused by a later revision.
 */
export type ContractContentConfirmation = {
  result: "unchanged_applicable" | "changed" | "insufficient";
  projectId: string;
  pilotId: string;
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  workId: string;
  confirmationRevision: number | null;
  sourceRefs: string[];
  restrictionRefs: string[];
};

export function contractConfirmationApplies(input: {
  confirmation: ContractContentConfirmation | null | undefined;
  projectId: string;
  pilotId: string;
  contractId: string;
  version: number;
  fingerprint: string;
  workId: string;
  revision: number;
}): { ok: true } | { ok: false; reason: string } {
  const confirmation = input.confirmation;
  if (!confirmation || confirmation.result !== "unchanged_applicable") {
    return { ok: false, reason: "Révision ultérieure sans confirmation du contenu exact" };
  }
  if (confirmation.confirmationRevision == null || confirmation.confirmationRevision !== input.revision) {
    return { ok: false, reason: "Confirmation héritée ou antérieure à la révision courante" };
  }
  if (confirmation.projectId !== input.projectId || confirmation.pilotId !== input.pilotId) {
    return { ok: false, reason: "Confirmation hors projet ou Pilote" };
  }
  if (confirmation.workId !== input.workId) {
    return { ok: false, reason: "Confirmation d'un autre travail cognitif" };
  }
  if (
    confirmation.contractId !== input.contractId ||
    confirmation.version !== input.version ||
    confirmation.fingerprint !== input.fingerprint
  ) {
    return { ok: false, reason: "Confirmation liée à un autre contrat ou une autre empreinte" };
  }
  return { ok: true };
}

export type InvestigationState = {
  /**
   * Historical flag. It is not an opposable confirmation of a contract.
   */
  contractApplicability?: "unchanged_applicable" | "changed" | "insufficient" | null;
  /** Confirmation of one exact persisted contract, produced by the current revision. */
  contractConfirmation?: ContractContentConfirmation | null;
  intentSummary: string;
  desiredOutcome: string;
  constraints: string[];
  risks: string[];
  profileHint: "simple" | "analyse" | "investigation";
  /**
   * Next-segment resource proposal from the last structured qualification.
   * Server admits; omission means hold the couple already on resources.
   */
  proposedCognitiveModel?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol" | null;
  proposedCognitiveEffort?:
    | "none"
    | "low"
    | "medium"
    | "high"
    | "xhigh"
    | "max"
    | null;
  questions: DeterminingQuestion[];
  sources: InvestigationSourceRef[];
  contradictions: Array<{ a: string; b: string; detail: string }>;
  exclusions: string[];
  remainingWork: string[];
  /**
   * RB-30 — durable métier conclusions / recommendations extracted from
   * structured qualification (answered questions, explicit findings).
   * Never raw private chain-of-thought. Provenance stays in sources/questions.
   */
  conclusions?: string[];
  sufficiency:
    | "SUFFICIENT"
    | "INSUFFICIENT"
    | "BLOCKED_BY_UNKNOWN_RESTRICTION"
    | "BUDGET_EXHAUSTED"
    | "UNKNOWN";
  contractReady: boolean;
  contractReadyBlockedReason?: string | null;
  /** C17 — dedicated technical instruction (≠ conversational reply). */
  productionInstruction?: string | null;
  /** C17 — acceptance criteria distinct from remainingWork. */
  acceptanceCriteria?: string[];
  /** C17 — filiation to exact cognitive work / revision. */
  cognitiveWorkId?: string | null;
  cognitiveRevision?: number | null;
  /**
   * C23 — server-registered public WEB topics for the turn (ref → exact query).
   * Provenance must be established server-side before Nora can use them.
   */
  registeredPublicTopics?: Record<string, string>;
  /** Exact public queries explicitly authorized for this turn. */
  authorizedExactWebQueries?: string[];
  /**
   * S5 — exceptional exact queries bound to durable HumanDecision ids.
   * Re-verified each turn; plain `authorizedExactWebQueries` alone does not re-admit.
   */
  authorizedExactWebQueryBindings?: Array<{ query: string; decisionId: string }>;
  /**
   * Nora-proposed public queries awaiting explicit Pilote authorization (Option B).
   * Historical field. Ordinary public search no longer requires an authorization act.
   */
  pendingPublicWebProposals?: string[];
  /** Public facts already registered for composition. */
  registeredPublicFacts?: string[];
  /**
   * B2 — when a fixed perimeter is established (listed paths / EXHAUSTIVE mode),
   * total expected sources in that perimeter. Null until inventoried.
   */
  inventoryTotal?: number | null;
  /**
   * Distinct perimeter keys with content fully read (CONSULTED|VERIFIED only).
   * PARTIAL and DENIED are tracked separately — not counted as full reads.
   */
  inventoryExamined?: number | null;
  /** Stable full-path keys of the declared perimeter (never basename-only). */
  inventoryKeys?: string[] | null;
  /** Keys resolved as DENIED (access terminal — not content analysis). */
  inventoryDenied?: number | null;
  /** Keys still only PARTIAL within the perimeter. */
  inventoryPartial?: number | null;
  /** Anti-loop: consecutive no-progress segments across invocations. */
  stagnantSegments?: number | null;
  /** Semantic investigation mode from structured qualification. */
  investigationMode?: "TARGETED" | "EXHAUSTIVE" | "OPEN" | null;
};

export function createEmptyInvestigation(intent: string): InvestigationState {
  return {
    intentSummary: intent.trim(),
    desiredOutcome: "",
    constraints: [],
    risks: [],
    // C14: never derive profileHint from message length.
    profileHint: "analyse",
    questions: [],
    sources: [],
    contradictions: [],
    exclusions: [],
    remainingWork: [],
    sufficiency: "UNKNOWN",
    contractReady: false,
    contractReadyBlockedReason: "Investigation non évaluée",
  };
}

/**
 * C15 — positive sufficiency for contract READY.
 * Absence of open questions / contradictions on an empty or UNKNOWN state
 * must NEVER imply SUFFICIENT / contractReady.
 */
export function evaluateContractReadiness(state: InvestigationState): InvestigationState {
  // BUDGET_EXHAUSTED stays on the state. The conductor clears a false segment-cap
  // poison before re-evaluation. Admission and the resource envelope are separate.
  if (state.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION") {
    return {
      ...state,
      contractReady: false,
      contractReadyBlockedReason: "Restriction déterminante inconnue ou découverte tardive",
      sufficiency: "BLOCKED_BY_UNKNOWN_RESTRICTION",
    };
  }

  const intentOk = Boolean(state.intentSummary?.trim());
  const outcomeOk = Boolean(state.desiredOutcome?.trim());
  const consulted = state.sources.filter(
    (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
  );
  const determinantOpen = state.questions.filter(
    (q) => q.importance === "DETERMINANT" && q.status !== "ANSWERED",
  );
  const hasDeterminantQuestions = state.questions.some((q) => q.importance === "DETERMINANT");
  // C16: ANSWERED without exploitable answer is not positive sufficiency.
  const answeredHollow = state.questions.filter(
    (q) =>
      q.importance === "DETERMINANT" &&
      q.status === "ANSWERED" &&
      !(q.answerSummary && q.answerSummary.trim()),
  );
  // Determinant / material source degradation reopens READY even if questions stay ANSWERED.
  const determinantDegraded = state.sources.some((s) => {
    if (s.coverage === "STALE" || s.coverage === "DENIED" || s.coverage === "CONTRADICTORY") {
      return true;
    }
    if (s.coverage !== "PARTIAL" && s.coverage !== "UNKNOWN") return false;
    const linked = state.questions.some(
      (q) =>
        q.importance === "DETERMINANT" &&
        (q.sourceRefs ?? []).includes(s.ref),
    );
    // Unlinked PARTIAL/UNKNOWN on the only consulted path still blocks when no VERIFIED remains.
    return linked || consulted.length === 0;
  });
  const hasContradiction = state.contradictions.length > 0;

  // Cognitive sufficiency belongs to Nora. Readiness only records whether an
  // effect contract may proceed. A real BUDGET_EXHAUSTED flag stays visible so
  // an admission gate cannot lose it. The conductor clears a false segment-cap
  // poison before calling this function; the resource envelope is checked apart.
  const cognitiveSufficiency: InvestigationState["sufficiency"] = state.sufficiency;
  const fail = (reason: string) => ({
    ...state,
    contractReady: false as const,
    contractReadyBlockedReason: reason,
    sufficiency: cognitiveSufficiency,
  });

  if (!intentOk) return fail("Intention non établie");
  if (!outcomeOk) return fail("Résultat attendu non spécifié");

  // C18: instruction + criteria text alone is NOT positive sufficiency for READY.
  // Do not invent determinant questions; when present they must be answered with substance.
  // Consulted/verified sources remain the default positive basis.
  if (consulted.length === 0) {
    return fail("Aucune source CONSULTED/VERIFIED — base positive insuffisante pour READY");
  }
  const activeDeterminantOpen = determinantOpen.filter(
    (q) => !isSyntheticTechnicalQuestion(q.id),
  );
  if (hasDeterminantQuestions) {
    if (activeDeterminantOpen.length > 0) {
      return fail(
        `Questions déterminantes ouvertes: ${activeDeterminantOpen.map((q) => q.id).join(", ")}`,
      );
    }
    if (answeredHollow.length > 0) {
      return fail(
        `Réponses déterminantes non étayées: ${answeredHollow.map((q) => q.id).join(", ")}`,
      );
    }
  }
  if (determinantDegraded) {
    return fail(
      "Source déterminante dégradée (STALE/DENIED/UNKNOWN/PARTIAL/CONTRADICTORY) — requalification requise",
    );
  }
  if (hasContradiction) {
    return fail("Contradictions non résolues entre sources");
  }

  return {
    ...state,
    contractReady: true,
    contractReadyBlockedReason: null,
    sufficiency: cognitiveSufficiency,
  };
}

/**
 * Investigation gate shared by the two effect consumers.
 * UNKNOWN is not sufficiency and not an authorization: admission here only
 * means the contract checklist passed. Envelope, filiation, fingerprint and
 * human authority stay with the caller.
 */
export function investigationAdmitsContractPreparation(
  inv: Pick<InvestigationState, "sufficiency" | "contractReady" | "contractReadyBlockedReason">,
): { ok: true } | { ok: false; reason: string } {
  if (inv.sufficiency === "INSUFFICIENT") {
    return { ok: false, reason: "Investigation insuffisante — effet refusé" };
  }
  if (inv.sufficiency === "BUDGET_EXHAUSTED") {
    return { ok: false, reason: "Budget cognitif épuisé — effet refusé" };
  }
  if (inv.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION") {
    return { ok: false, reason: "Restriction déterminante non résolue — effet refusé" };
  }
  if (!inv.contractReady) {
    return {
      ok: false,
      reason: inv.contractReadyBlockedReason ?? "Contrat non prêt — effet refusé",
    };
  }
  return { ok: true };
}

/**
 * OPEN is admissible only with a positive, durable proof of a human wait.
 * The persisted interrupt AWAIT_PILOT is that proof. A missing cause, an
 * unknown cause, a continuation, a technical interrupt or a suspension is not.
 * Historical rows are not rewritten; they must be requalified.
 */
export const PILOT_WAIT_NOT_ESTABLISHED =
  "Attente du Pilote non établie — préparation refusée";

export function openCognitiveWorkAdmitsPreparation(
  status: string,
  interruptCause: string | null | undefined,
): { ok: true } | { ok: false; reason: string } {
  if (status === "COMPLETE") return { ok: true };
  if (status !== "OPEN") {
    return { ok: false, reason: `Travail cognitif ${status} — préparation refusée` };
  }
  if (interruptCause === "AWAIT_PILOT") return { ok: true };
  return {
    ok: false,
    reason: PILOT_WAIT_NOT_ESTABLISHED,
  };
}

/** Lexical miss ≠ demonstrated absence. */
export function qualifySearchMiss(kind: "LEXICAL_MISS" | "DEMONSTRATED_ABSENCE"): SourceCoverage {
  return kind === "DEMONSTRATED_ABSENCE" ? "VERIFIED" : "UNKNOWN";
}

const CURRENT_TURN_READ_OPS = new Set([
  "read_imported_source",
  "public_web_open_page",
  "public_web_read_more",
  "public_web_read_pdf_pages",
  "public_web_search_in_page",
  "read_git_file",
  "read_git_pdf",
]);

/** Current-turn readings that restitution must not describe as merely historical. */
export function currentTurnAttestedReads(
  sources: InvestigationSourceRef[] | undefined,
): Array<{ filename: string; coverage: string }> {
  return (sources ?? [])
    .filter((source) => {
      const read =
        source.coverage === "CONSULTED" ||
        source.coverage === "PARTIAL" ||
        source.coverage === "VERIFIED";
      if (!read) return false;
      if (CURRENT_TURN_READ_OPS.has(source.executedOperation ?? "")) return true;
      return source.kind === "WEB";
    })
    .map((source) => ({
      filename: source.title ?? source.ref,
      coverage: source.coverage,
    }));
}

export function resumeInvestigation(
  durable: Partial<InvestigationState> | null | undefined,
  intent: string,
): InvestigationState {
  if (!durable) return createEmptyInvestigation(intent);
  const base = { ...createEmptyInvestigation(intent), ...durable };
  // Ne jamais inventer de lectures non confirmées.
  base.sources = (base.sources ?? []).filter((s) => s.ref && s.coverage);
  return evaluateContractReadiness(neutralizeSyntheticTechnicalQuestions(base));
}
