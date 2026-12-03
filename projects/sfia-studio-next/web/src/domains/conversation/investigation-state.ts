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
};

function readingStrength(coverage: SourceCoverage | null | undefined): number {
  if (coverage === "VERIFIED") return 3;
  if (coverage === "CONSULTED") return 2;
  if (coverage === "PARTIAL") return 1;
  return 0;
}

export function unionObservedRanges(
  prior: string[] | null | undefined,
  next: string[] | null | undefined,
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of [...(prior ?? []), ...(next ?? [])]) {
    const trimmed = raw.trim();
    const key = trimmed.replace(/\s+/g, "").toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  return out;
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
  const historical = strongestReading(
    index >= 0 ? sources[index]?.historicalCoverage : null,
    index >= 0 ? sources[index]?.coverage : null,
    incoming.coverage,
  );
  let current = incoming.coverage;
  const prior = index >= 0 ? sources[index]! : null;
  if (
    prior &&
    readingStrength(prior.coverage) >= 2 &&
    incoming.coverage === "PARTIAL"
  ) {
    current = prior.coverage;
  } else if (
    prior &&
    (incoming.coverage === "DISCOVERED" || incoming.coverage === "UNKNOWN") &&
    readingStrength(prior.coverage) > 0
  ) {
    current = prior.coverage;
  } else if (
    incoming.coverage === "DENIED" ||
    incoming.coverage === "STALE" ||
    incoming.coverage === "CONTRADICTORY"
  ) {
    current = incoming.coverage;
  } else if (incoming.coverage === "CONSULTED" || incoming.coverage === "VERIFIED") {
    current =
      incoming.coverage === "VERIFIED" || prior?.coverage === "VERIFIED"
        ? "VERIFIED"
        : "CONSULTED";
  }
  const merged: InvestigationSourceRef = {
    ...(prior ?? {}),
    ...incoming,
    coverage: current,
    versionOrSha: incomingVersion ? incoming.versionOrSha : prior?.versionOrSha ?? null,
    historicalCoverage: historical,
    lastAttempt: incoming.coverage,
    ranges: unionObservedRanges(prior?.ranges, incoming.ranges),
    title: incoming.title || prior?.title,
    notes: [prior?.notes, incoming.notes].filter(Boolean).join("; ") || undefined,
  };
  if (index < 0) return [...sources, merged];
  const copy = sources.slice();
  copy[index] = merged;
  return copy;
}

/**
 * Canonical identity key for coverage — full path (not basename).
 * `git-file:arepo:path/to/file.ts@sha` → `path/to/file.ts`
 */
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
    reason: "Attente du Pilote non établie — préparation refusée",
  };
}

/** Lexical miss ≠ demonstrated absence. */
export function qualifySearchMiss(kind: "LEXICAL_MISS" | "DEMONSTRATED_ABSENCE"): SourceCoverage {
  return kind === "DEMONSTRATED_ABSENCE" ? "VERIFIED" : "UNKNOWN";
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
