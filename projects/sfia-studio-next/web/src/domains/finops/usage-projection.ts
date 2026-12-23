/**
 * E06 — pure FinOps read projections (no I/O). UNKNOWN ≠ 0.
 */

export const FINOPS_PERIOD_OPTIONS = [7, 30, 90] as const;
export type FinOpsPeriodDays = (typeof FINOPS_PERIOD_OPTIONS)[number];

export type MeasuredValue<T> =
  | { kind: "empty" }
  | { kind: "unknown"; reason?: string }
  | { kind: "known"; value: T }
  | { kind: "partial"; value: T; note?: string };

export function parseFinOpsPeriodDays(raw: string | null | undefined): FinOpsPeriodDays {
  const n = Number(raw);
  if (n === 7 || n === 90) return n;
  return 30;
}

/** Inclusive UTC day window: today and the previous periodDays-1 days. */
export function periodStartDate(periodDays: FinOpsPeriodDays, now = new Date()): Date {
  const d = new Date(now);
  d.setUTCDate(d.getUTCDate() - (periodDays - 1));
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

export const HTTP_ATTEMPT_USAGE_UNKNOWN = "HTTP_ATTEMPT_USAGE_UNKNOWN";
export const HTTP_ATTEMPT_CORRELATION_ONLY = "HTTP_ATTEMPT_CORRELATION_ONLY";

/**
 * HTTP attempt companion rows are correlation markers, not billable request increments.
 * E2-REL-05 — require CORRELATION_ONLY (not USAGE_UNKNOWN alone) so a billable row
 * that incorrectly carries USAGE_UNKNOWN is not silently dropped from cost totals.
 */
export function limitsJsonMarksHttpAttemptCorrelationOnly(
  limits: string[] | null | undefined,
): boolean {
  if (!limits?.length) return false;
  return limits.some((l) => l === HTTP_ATTEMPT_CORRELATION_ONLY);
}

/** True when the row is a correlation companion (may also carry USAGE_UNKNOWN). */
export function isHttpAttemptCorrelationCompanion(row: {
  limitsJson?: string[] | null;
}): boolean {
  return limitsJsonMarksHttpAttemptCorrelationOnly(row.limitsJson);
}

export function isBillableFinOpsObservationRow(row: {
  limitsJson?: string[] | null;
  accountingRole?: string | null;
}): boolean {
  if (row.accountingRole === "DETAIL") return false;
  return !limitsJsonMarksHttpAttemptCorrelationOnly(row.limitsJson);
}

export function filterBillableFinOpsRows<T extends { limitsJson?: string[] | null }>(
  rows: T[],
): T[] {
  return rows.filter(isBillableFinOpsObservationRow);
}

/**
 * E2-REL-05 — single-row effective project attribution.
 * Concordant / one-sided → that id. Conflict obs≠work → null (never invent).
 */
export function effectiveFinOpsProjectId(input: {
  observationProjectId?: string | null;
  workProjectId?: string | null;
  /**
   * Project of the conversational turn. Used only when the observation and the
   * work both have no project. A contradiction with either of them is ignored
   * here: the caller must not pass a turn project in that case.
   */
  turnProjectId?: string | null;
}): string | null {
  const obs = input.observationProjectId?.trim() || null;
  const work = input.workProjectId?.trim() || null;
  const turn = input.turnProjectId?.trim() || null;
  if (obs && work && obs !== work) return null;
  if (obs || work) return work ?? obs;
  return turn;
}

/**
 * Work-level attribution across a slice of observations.
 * Any obs≠work conflict ⇒ null (do not invent / do not pick first).
 * Work NULL + multiple distinct observation projects ⇒ null (contradictory).
 */
export function effectiveFinOpsProjectIdForWork(
  workProjectId: string | null | undefined,
  rows: Array<{ projectId?: string | null }>,
): string | null {
  const work = workProjectId?.trim() || null;
  for (const r of rows) {
    const obs = r.projectId?.trim() || null;
    if (obs && work && obs !== work) return null;
  }
  return effectiveFinOpsProjectId({
    observationProjectId: resolveObservedProjectId(rows),
    workProjectId: work,
  });
}

/**
 * E2-FINAL-03 — true when the full (unfiltered) observation set for a work
 * cannot be attributed to a single project without inventing a choice.
 */
export function isFinOpsWorkAttributionConflict(
  workProjectId: string | null | undefined,
  rows: Array<{ projectId?: string | null }>,
): boolean {
  if (rows.length === 0) return false;
  return effectiveFinOpsProjectIdForWork(workProjectId, rows) === null &&
    rows.some((r) => Boolean(r.projectId?.trim()));
}

/**
 * Resolve a single projectId from observation rows without inventing attribution.
 * Prefer work.projectId (caller). When falling back to observations:
 * - zero projectIds → null (legitimate hors-projet)
 * - one distinct projectId → that id
 * - multiple distinct → null (do NOT pick the first; avoids cross-project contamination)
 */
export function resolveObservedProjectId(
  rows: Array<{ projectId?: string | null }>,
): string | null {
  const ids = new Set<string>();
  for (const r of rows) {
    const id = r.projectId?.trim();
    if (id) ids.add(id);
  }
  if (ids.size === 1) return [...ids][0]!;
  return null;
}

/** Applied model when it is attested. Otherwise the requested model. */
export function finOpsModelIdentity(input: {
  modelApplied?: string | null;
  modelRequested?: string | null;
}): string | null {
  const applied = input.modelApplied?.trim() || null;
  if (applied && !["UNVERIFIED", "INCONNU"].includes(applied.toUpperCase())) return applied;
  return input.modelRequested?.trim() || null;
}

export function observationMatchesFinOpsModel(
  input: { modelApplied?: string | null; modelRequested?: string | null },
  model: string | null | undefined,
): boolean {
  const wanted = model?.trim();
  if (!wanted) return true;
  const identity = finOpsModelIdentity(input);
  return Boolean(identity && identity.toLowerCase().includes(wanted.toLowerCase()));
}

/** Display label: never present UNVERIFIED/null applied as if it were the requested model. */
export function finOpsModelDisplayLabel(input: {
  modelApplied?: string | null;
  modelRequested?: string | null;
}): string | null {
  const applied = input.modelApplied?.trim() || null;
  const requested = input.modelRequested?.trim() || null;
  if (applied && applied !== "UNVERIFIED" && applied !== "inconnu") return applied;
  if (requested) return `${requested} (demandé)`;
  if (applied === "UNVERIFIED") return "non vérifié";
  return null;
}

/** A segment that mixes several models is not attributed to the first row. */
export function finOpsSliceModelLabel(
  slice: Array<{ modelApplied?: string | null; modelRequested?: string | null }>,
): string | null {
  const labels = new Set<string>();
  for (const row of slice) {
    const label = finOpsModelDisplayLabel(row);
    if (label) labels.add(label);
  }
  if (labels.size === 0) return null;
  if (labels.size > 1) return "Mixte — ventilation non établie";
  return [...labels][0]!;
}

/** Subtext under « Couverture mesure » — avoids 100 % / 0 % estimation mismatch without lying. */
export function finOpsOperationLabel(operation: string | null | undefined): string {
  switch ((operation || "").trim()) {
    case "nora.generate_reply":
      return "Génération d'une réponse par Nora";
    case "nora.specialist_read":
      return "Lecture déléguée au spécialiste";
    case "audio.composer_dictation":
      return "Transcription d'une dictée";
    case "public_web.isolated_search":
      return "Recherche web publique";
    case "embeddings.derived_query":
      return "Embedding d'une recherche dérivée";
    case "embeddings.derived_index_rebuild":
      return "Reconstruction d'un index d'embeddings";
    case "embeddings.derived_index_upsert":
      return "Mise à jour d'un index d'embeddings";
    case "bounded_judgment.decisions":
      return "Qualification technique des décisions";
    case "nora.ml2_integrated_e2e":
      return "Génération de qualification technique";
    case "":
      return "Observation fournisseur";
    default:
      return "Opération non cataloguée";
  }
}

const EFFORT_WORDS: Record<string, string> = {
  none: "aucun",
  low: "faible",
  medium: "moyen",
  high: "élevé",
  xhigh: "très élevé",
  max: "maximal",
};

export function finOpsEffortLabel(effort: string | null | undefined): string | null {
  const raw = (effort || "").trim();
  if (!raw) return null;
  const key = raw.toLowerCase().replace(/ \(demandé\)$/i, "");
  const word = EFFORT_WORDS[key];
  if (!word) return raw;
  return /\(demandé\)/i.test(raw) ? `${word} (demandé)` : word;
}

export type CognitiveResultFacts = {
  workStatus?: string | null;
  sufficiency?: string | null;
  productionStatus?: string | null;
  interruptCause?: string | null;
};

export type CognitiveResultLabel =
  | "Abouti"
  | "Partiellement abouti"
  | "En cours"
  | "Non abouti"
  | "Interrompu"
  | "Non déterminé";

function readJsonObject(raw: string | null | undefined): Record<string, unknown> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function cognitiveFactsFromWork(input: {
  status?: string | null;
  stateJson?: string | null;
  productionJson?: string | null;
  interruptCause?: string | null;
}): CognitiveResultFacts {
  const state = readJsonObject(input.stateJson);
  const production = readJsonObject(input.productionJson);
  return {
    workStatus: input.status,
    sufficiency: typeof state.sufficiency === "string" ? state.sufficiency : null,
    productionStatus: typeof production.status === "string" ? production.status : null,
    interruptCause: input.interruptCause,
  };
}

/**
 * FinOps result of a cognitive intervention.
 * The work lifecycle stays untouched. An open subject is not an unfinished treatment.
 */
export function mapCognitiveResultLabel(facts: CognitiveResultFacts): CognitiveResultLabel {
  const status = (facts.workStatus ?? "").toUpperCase();
  const sufficiency = (facts.sufficiency ?? "").toUpperCase();
  const production = (facts.productionStatus ?? "").toUpperCase();
  const cause = (facts.interruptCause ?? "").trim().toUpperCase();
  const awaitingPilot = cause === "AWAIT_PILOT" || cause.includes("AWAIT_PILOT");
  const hardStop = Boolean(cause) && !awaitingPilot && cause !== "CONTINUE";
  const finalized = production === "COMPLETE" || status === "COMPLETE";
  if (status === "RUNNING") return "En cours";
  if (sufficiency === "SUFFICIENT" && finalized) return "Abouti";
  if (sufficiency === "INSUFFICIENT" && production && production !== "FAILED" && production !== "IDLE") {
    return "Partiellement abouti";
  }
  if (production === "FAILED" || status === "FAILED") return "Non abouti";
  if (hardStop && !finalized) return "Interrompu";
  return "Non déterminé";
}

export function finOpsMeasureCoverageSubtext(kpis: {
  totalRequests: number;
  measuredRequests: number;
  estimationCompletenessPercent: MeasuredValue<number>;
  measureCoveragePercent?: MeasuredValue<number>;
}): string {
  if (kpis.totalRequests <= 0) return "Requêtes non recensées";
  const observed = `${formatIntegerFr(kpis.measuredRequests)} / ${formatIntegerFr(kpis.totalRequests)} requêtes recensées`;
  const census =
    kpis.measureCoveragePercent?.kind === "partial"
      ? " · observations recensées, pas toutes les émissions"
      : "";
  const est = kpis.estimationCompletenessPercent;
  if (est.kind === "partial" && est.value === 0) {
    return `${observed} · aucune estimation entièrement connue ; les autres restent partielles ou inconnues${census}`;
  }
  if (est.kind === "known" || est.kind === "partial") {
    return `${observed} · estimation connue ${est.value} %${census}`;
  }
  return `${observed}${census}`;
}

/**
 * Completed-work count from observations actually linked in the same filter.
 * Unattributed billable rows make the count partial. They do not invent a work.
 */
export function classifyObservedWorkCounts(input: {
  statuses: string[];
  results?: CognitiveResultFacts[];
  unattributedBillable: number;
  hasAnyObservation: boolean;
}): { completed: MeasuredValue<number>; openCount: number; undeterminedCount: number } {
  const labels = (input.results ?? input.statuses.map((status) => ({ workStatus: status }))).map(
    mapCognitiveResultLabel,
  );
  const openCount = labels.filter((label) => label === "En cours").length;
  const undeterminedCount = labels.filter((label) => label === "Non déterminé").length;
  const complete = labels.filter((label) => label === "Abouti").length;
  if (input.unattributedBillable > 0 && input.statuses.length === 0) {
    return {
      completed: { kind: "unknown", reason: "Observations non attribuées" },
      openCount,
      undeterminedCount,
    };
  }
  if (input.unattributedBillable > 0) {
    return {
      completed: {
        kind: "partial",
        value: complete,
        note: `Travaux aboutis observés : ${complete}. En cours : ${openCount}. Non déterminé : ${undeterminedCount}. Observations non attribuées : ${input.unattributedBillable}.`,
      },
      openCount,
      undeterminedCount,
    };
  }
  if (input.statuses.length === 0) {
    return {
      completed: input.hasAnyObservation
        ? { kind: "unknown", reason: "Travaux non liés" }
        : { kind: "empty" },
      openCount,
      undeterminedCount,
    };
  }
  return { completed: { kind: "known", value: complete }, openCount, undeterminedCount };
}

/**
 * Global estimated cost divided by observed completed works.
 * This is not the average cost of those works alone.
 * Hidden when the completed-work count is partial or unknown.
 */
export function costPerObservedCompletedWork(input: {
  cost: MeasuredValue<number>;
  completed: MeasuredValue<number>;
}): MeasuredValue<number> {
  if (input.completed.kind === "partial" || input.completed.kind === "unknown") {
    return {
      kind: "unknown",
      reason: "Ratio non affiché : décompte des travaux incomplet",
    };
  }
  if (input.completed.kind !== "known" || input.completed.value <= 0) {
    if (input.completed.kind === "known") {
      return { kind: "unknown", reason: "Aucun travail abouti observé" };
    }
    return { kind: "empty" };
  }
  if (input.cost.kind !== "known" && input.cost.kind !== "partial") {
    return { kind: "empty" };
  }
  return {
    kind: input.cost.kind === "partial" ? "partial" : "known",
    value: input.cost.value / input.completed.value,
    note: "Coût estimé global / travaux aboutis observés",
  };
}

export function finOpsConfirmedValueLabel(input: {
  applied?: string | null;
  requested?: string | null;
}): string | null {
  const applied = input.applied?.trim() || "";
  const requested = input.requested?.trim() || "";
  if (applied && applied.toUpperCase() !== "UNVERIFIED") return applied;
  if (requested) return `${requested} (demandé)`;
  if (applied.toUpperCase() === "UNVERIFIED") return "non vérifié";
  return null;
}

export function finOpsShortModelLabel(label: string | null | undefined): string | null {
  if (!label) return null;
  if (label === "non vérifié") return label;
  const suffix = " (demandé)";
  if (label.endsWith(suffix)) {
    const short = displayModelShort(label.slice(0, -suffix.length)) ?? label;
    return `${short}${suffix}`;
  }
  return displayModelShort(label);
}

export function rowHasAttestedFinancialEstimate(row: {
  costCoverage?: string;
  estimatedCostUsd?: string | null;
}): boolean {
  if (row.costCoverage !== "KNOWN" && row.costCoverage !== "PARTIAL") return false;
  if (row.estimatedCostUsd == null) return false;
  return Number.isFinite(Number(row.estimatedCostUsd));
}

export function sumBillableProviderRequests(
  rows: Array<{
    providerRequests: number | null;
    limitsJson?: string[] | null;
    costCoverage?: string;
    estimatedCostUsd?: string | null;
  }>,
  opts?: { onlyWithObservedCost?: boolean },
): number {
  return rows.reduce((acc, r) => {
    if (!isBillableFinOpsObservationRow(r)) return acc;
    if (opts?.onlyWithObservedCost && !rowHasAttestedFinancialEstimate(r)) {
      return acc;
    }
    const pr = r.providerRequests;
    if (pr == null || !Number.isFinite(pr)) return acc;
    return acc + pr;
  }, 0);
}

export type CostRow = {
  estimatedCostUsd: string | null;
  costCoverage: string;
  limitsJson?: string[] | null;
  accountingRole?: string | null;
};

export type TokenRow = {
  totalTokens?: number | null;
  inputTokens?: number | null;
  outputTokens?: number | null;
  limitsJson?: string[] | null;
  accountingRole?: string | null;
};

export function tokenTotalForRow(row: TokenRow): number | null {
  if (row.totalTokens != null && Number.isFinite(row.totalTokens)) {
    return row.totalTokens;
  }
  const input = row.inputTokens;
  const output = row.outputTokens;
  if (input == null && output == null) return null;
  if (input == null || output == null) return null;
  if (!Number.isFinite(input) || !Number.isFinite(output)) return null;
  return input + output;
}

export function aggregateEstimatedCost(rows: CostRow[]): MeasuredValue<number> {
  const billable = filterBillableFinOpsRows(rows).filter(
    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
  );
  const coverageLimits = finOpsCoverageLimits(rows);
  if (billable.length === 0) {
    return coverageLimits.length
      ? { kind: "unknown", reason: coverageLimits.join(", ") }
      : { kind: "empty" };
  }
  let sum = 0;
  let hasKnown = false;
  let hasUnknown = false;
  let hasPartial = false;
  for (const r of billable) {
    if (r.costCoverage === "UNKNOWN" || r.estimatedCostUsd == null) {
      hasUnknown = true;
      continue;
    }
    if (r.costCoverage === "PARTIAL") {
      hasPartial = true;
    }
    const n = Number(r.estimatedCostUsd);
    if (!Number.isFinite(n)) {
      hasUnknown = true;
      continue;
    }
    sum += n;
    hasKnown = true;
  }
  if (!hasKnown) return { kind: "unknown", reason: "Aucun coût mesuré" };
  if (hasUnknown || hasPartial || coverageLimits.length) {
    return {
      kind: "partial",
      value: sum,
      note: [
        hasUnknown ? "Certains coûts restent inconnus" : "",
        !hasUnknown && hasPartial ? "Certains coûts sont partiels" : "",
        ...coverageLimits,
      ]
        .filter(Boolean)
        .join(", "),
    };
  }
  return { kind: "known", value: sum };
}

const COVERAGE_LIMITS = [
  "OVERLAP_UNRESOLVED",
  "PROVIDER_USAGE_UNAVAILABLE",
  "EMISSION_COLLECTION_INCOMPLETE",
  "USAGE_UNCERTAIN",
  "PER_REQUEST_USAGE_UNAVAILABLE",
  "PER_REQUEST_USAGE_INCOMPLETE",
  "REQUEST_COUNT_UNKNOWN",
];

/** Limits that must survive exclusion of non-additive rows. A replaced row does not. */
export function finOpsCoverageLimits(
  rows: Array<{ limitsJson?: string[] | null }>,
): string[] {
  const found = new Set<string>();
  for (const row of rows) {
    const limits = row.limitsJson ?? [];
    if (
      limits.includes("SUPERSEDED_REPRESENTATION") &&
      !limits.includes("OVERLAP_UNRESOLVED")
    ) {
      continue;
    }
    for (const limit of limits) {
      if (COVERAGE_LIMITS.includes(limit)) found.add(limit);
    }
  }
  return [...found];
}

export function aggregateTokenTotal(rows: TokenRow[]): MeasuredValue<number> {
  const billable = filterBillableFinOpsRows(rows).filter(
    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
  );
  const coverageLimits = finOpsCoverageLimits(rows);
  if (billable.length === 0) {
    return coverageLimits.length
      ? { kind: "unknown", reason: coverageLimits.join(", ") }
      : { kind: "empty" };
  }
  let sum = 0;
  let hasUnknown = false;
  for (const r of billable) {
    const t = tokenTotalForRow(r);
    if (t == null) {
      hasUnknown = true;
      continue;
    }
    sum += t;
  }
  if (sum === 0 && hasUnknown && billable.length > 0) {
    return { kind: "unknown", reason: "Tokens non recensés" };
  }
  if (hasUnknown || coverageLimits.length) {
    const note = [
      hasUnknown ? "Tokens partiellement recensés" : "",
      ...coverageLimits,
    ]
      .filter(Boolean)
      .join(", ");
    return { kind: "partial", value: sum, note };
  }
  return { kind: "known", value: sum };
}

export type FinOpsMeasureRow = {
  segmentIndex?: number | null;
  granularity?: string | null;
  operation?: string | null;
  generationId?: string | null;
  inputTokens?: number | null;
  outputTokens?: number | null;
  cachedInputTokens?: number | null;
  totalTokens?: number | null;
  durationMs?: number | null;
  providerRequests?: number | null;
  costCoverage?: string | null;
  estimatedCostUsd?: string | null;
  limitsJson?: string[] | null;
  createdAt?: Date | null;
};

function measuredNumericSum(
  values: Array<number | null | undefined>,
  unknownReason: string,
): MeasuredValue<number> {
  const present = values.filter((value): value is number => value != null && Number.isFinite(value));
  if (present.length === 0) {
    return values.length === 0
      ? { kind: "empty" }
      : { kind: "unknown", reason: unknownReason };
  }
  const value = present.reduce((sum, item) => sum + item, 0);
  if (present.length < values.length) return { kind: "partial", value, note: unknownReason };
  return { kind: "known", value };
}

function markerSumByGeneration(rows: FinOpsMeasureRow[], prefix: string): MeasuredValue<number> {
  const byGeneration = new Map<string, number>();
  rows.forEach((row, index) => {
    const key = row.generationId?.trim() || `row-${index}`;
    for (const limit of row.limitsJson ?? []) {
      if (!limit.startsWith(prefix)) continue;
      const value = Number(limit.slice(prefix.length));
      if (!Number.isFinite(value)) continue;
      byGeneration.set(key, Math.max(byGeneration.get(key) ?? 0, value));
    }
  });
  if (byGeneration.size === 0) return { kind: "unknown", reason: "Compteur non observé" };
  return {
    kind: "known",
    value: [...byGeneration.values()].reduce((sum, value) => sum + value, 0),
  };
}

/** Projection of one work. An unattributed observation is not a segment. */
export function projectFinOpsWorkMeasures(rows: FinOpsMeasureRow[]) {
  const priced = filterBillableFinOpsRows(rows).filter(
    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
  );
  const detailedGenerations = new Set(
    priced
      .filter((row) => row.granularity === "REQUEST" && row.generationId)
      .map((row) => row.generationId as string),
  );
  const tokenRows = priced.filter(
    (row) =>
      !(
        row.granularity === "GENERATION_AGGREGATE" &&
        row.generationId &&
        detailedGenerations.has(row.generationId)
      ),
  );
  const requestInputs = tokenRows.filter(
    (row) => row.granularity === "REQUEST" && row.inputTokens != null,
  );
  const maxRequestInputTokens: MeasuredValue<number> = requestInputs.length
    ? { kind: "known", value: Math.max(...requestInputs.map((row) => row.inputTokens ?? 0)) }
    : tokenRows.some((row) => row.granularity === "GENERATION_AGGREGATE")
      ? { kind: "unknown", reason: "Détail par requête absent" }
      : { kind: "empty" };
  const lastRequest = [...requestInputs].sort(
    (a, b) => (a.createdAt?.getTime() ?? 0) - (b.createdAt?.getTime() ?? 0),
  ).at(-1);
  const durationRows = rows.filter(
    (row) => row.limitsJson?.includes("GENERATION_DURATION_ONLY") && row.durationMs != null,
  );
  const hostedKnown = markerSumByGeneration(priced, "WEB_SEARCH_NUM_REQUESTS:");
  const hostedUnverified = priced.some((row) =>
    row.limitsJson?.includes("WEB_SEARCH_NUM_REQUESTS_UNVERIFIED"),
  );
  const hostedWebSearches: MeasuredValue<number> =
    hostedKnown.kind === "known"
      ? {
          kind: hostedUnverified ? "partial" : "known",
          value: hostedKnown.value,
          note: hostedUnverified ? "Certaines recherches WEB ne sont pas quantifiées" : undefined,
        }
      : hostedUnverified
        ? { kind: "unknown", reason: "Recherches WEB non quantifiées" }
        : { kind: "empty" };
  const cost = aggregateEstimatedCost(
    tokenRows.map((row) => ({
      estimatedCostUsd: row.estimatedCostUsd ?? null,
      costCoverage: row.costCoverage ?? "UNKNOWN",
      limitsJson: row.limitsJson,
    })),
  );
  const webFeesUndetermined = priced.some((row) =>
    row.limitsJson?.includes("WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF"),
  );
  const coverageLabel = webFeesUndetermined
    ? "Couverture partielle. Frais WEB non déterminés."
    : cost.kind === "known"
      ? "Estimation connue"
      : cost.kind === "partial"
        ? "Couverture partielle"
        : cost.kind === "unknown"
          ? "Estimation indisponible"
          : "Aucune observation";
  return {
    identifiedSegments: new Set(
      priced.map((row) => row.segmentIndex).filter((index): index is number => index != null),
    ).size,
    unattributedObservations: priced.filter((row) => row.segmentIndex == null).length,
    inputTokens: measuredNumericSum(
      tokenRows.map((row) => row.inputTokens),
      "Entrée partiellement recensée",
    ),
    outputTokens: measuredNumericSum(
      tokenRows.map((row) => row.outputTokens),
      "Sortie partiellement recensée",
    ),
    cachedInputTokens: measuredNumericSum(
      tokenRows.map((row) => row.cachedInputTokens),
      "Cache non observé",
    ),
    maxRequestInputTokens,
    lastRequestInputTokens:
      lastRequest?.inputTokens != null
        ? { kind: "known" as const, value: lastRequest.inputTokens }
        : maxRequestInputTokens.kind === "unknown"
          ? maxRequestInputTokens
          : { kind: "empty" as const },
    generationDurationMs: durationRows.length
      ? {
          kind: "known" as const,
          value: durationRows.reduce((sum, row) => sum + (row.durationMs ?? 0), 0),
        }
      : { kind: "unknown" as const, reason: "Durée de génération non observée" },
    coverageLabel,
    webFeesUndetermined,
    cost,
    tokens: aggregateTokenTotal(
      tokenRows.map((row) => ({
        totalTokens: row.totalTokens ?? null,
        inputTokens: row.inputTokens ?? null,
        outputTokens: row.outputTokens ?? null,
        limitsJson: row.limitsJson,
      })),
    ),
    operations: {
      webSearches: markerSumByGeneration(priced, "TOOL_WEB_SEARCH:"),
      webOpens: markerSumByGeneration(priced, "TOOL_WEB_OPEN:"),
      webReads: markerSumByGeneration(priced, "TOOL_WEB_READ:"),
      webReuses: markerSumByGeneration(priced, "TOOL_WEB_REUSE:"),
      gitReads: markerSumByGeneration(priced, "TOOL_GIT_READ:"),
      internalReads: markerSumByGeneration(priced, "TOOL_INTERNAL_READ:"),
      hostedWebSearches,
    },
  };
}

/**
 * Observation coverage: share of *recorded* provider requests that have *some*
 * financial estimate attested on the row (KNOWN or PARTIAL with amount). PARTIAL
 * without amount is recensed but not counted as availability.
 *
 * The denominator is the observation set, not a proven complete HTTP-emission
 * census. Without an independent emission census, never present coverage as a
 * fully-known 100% of all real emissions (mandate S4 — honest coverage).
 */
export function computeMeasureCoveragePercent(
  rows: Array<{
    costCoverage: string;
    providerRequests: number | null;
    estimatedCostUsd?: string | null;
    limitsJson?: string[] | null;
  }>,
  opts?: { emissionCensusComplete?: boolean },
): MeasuredValue<number> {
  const billable = filterBillableFinOpsRows(rows);
  if (billable.length === 0) return rows.length === 0 ? { kind: "empty" } : { kind: "unknown", reason: "Requêtes non observées" };
  let totalReq = 0;
  let observedReq = 0;
  let missingRequestCounts = false;
  for (const r of billable) {
    if (r.providerRequests == null || !Number.isFinite(r.providerRequests)) {
      missingRequestCounts = true;
      continue;
    }
    totalReq += r.providerRequests;
    if (rowHasAttestedFinancialEstimate(r)) {
      observedReq += r.providerRequests;
    }
  }
  if (missingRequestCounts && totalReq <= 0) {
    return { kind: "unknown", reason: "Requêtes non observées" };
  }
  if (totalReq <= 0) return { kind: "unknown", reason: "Requêtes non observées" };
  const pct = Math.round((observedReq / totalReq) * 100);
  const value = Math.min(100, Math.max(0, pct));
  const censusComplete = opts?.emissionCensusComplete === true;
  if (missingRequestCounts || !censusComplete) {
    return {
      kind: "partial",
      value,
      note: missingRequestCounts
        ? "Certaines lignes sans nombre de requêtes"
        : "Couverture sur observations recensées — population d'émissions HTTP non établie indépendamment",
    };
  }
  return { kind: "known", value };
}

/**
 * Estimation completeness: only KNOWN rows contribute. PARTIAL never inflates
 * this toward a fully-known financial picture. Completeness is always relative
 * to the recorded observation set unless an emission census is proven complete.
 */
export function computeEstimationCompletenessPercent(
  rows: Array<{
    costCoverage: string;
    providerRequests: number | null;
    limitsJson?: string[] | null;
  }>,
  opts?: { emissionCensusComplete?: boolean },
): MeasuredValue<number> {
  const billable = filterBillableFinOpsRows(rows);
  if (billable.length === 0) return rows.length === 0 ? { kind: "empty" } : { kind: "unknown", reason: "Requêtes non observées" };
  let totalReq = 0;
  let knownReq = 0;
  let hasPartial = false;
  let missingRequestCounts = false;
  for (const r of billable) {
    if (r.providerRequests == null || !Number.isFinite(r.providerRequests)) {
      missingRequestCounts = true;
      continue;
    }
    totalReq += r.providerRequests;
    if (r.costCoverage === "KNOWN") {
      knownReq += r.providerRequests;
    } else if (r.costCoverage === "PARTIAL") {
      hasPartial = true;
    }
  }
  if (missingRequestCounts && totalReq <= 0) {
    return { kind: "unknown", reason: "Requêtes non observées" };
  }
  if (totalReq <= 0) return { kind: "unknown", reason: "Requêtes non observées" };
  const pct = Math.round((knownReq / totalReq) * 100);
  const value = Math.min(100, Math.max(0, pct));
  const censusComplete = opts?.emissionCensusComplete === true;
  if (missingRequestCounts || hasPartial || !censusComplete) {
    return {
      kind: "partial",
      value,
      note: hasPartial
        ? "Mesures PARTIAL exclues de la complétude financière"
        : missingRequestCounts
          ? "Certaines lignes sans nombre de requêtes"
          : "Complétude sur observations recensées — population d'émissions HTTP non établie indépendamment",
    };
  }
  return { kind: "known", value };
}

export function formatUsdFr(value: number): string {
  if (!Number.isFinite(value)) return "Inconnu";
  if (value === 0) return "0,00 $";
  const abs = Math.abs(value);
  if (abs > 0 && abs < 0.000001) return "< 0,000001 $";
  const digits = abs >= 1 ? 2 : abs >= 0.01 ? 4 : 6;
  const s = value.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: digits,
  });
  return `${s} $`;
}

/** Compact USD for chart Y-axis (Figma 13.03). */
export function formatUsdAxisFr(value: number): string {
  const s = value.toLocaleString("fr-FR", {
    minimumFractionDigits: value > 0 && value < 1 ? 1 : 0,
    maximumFractionDigits: value > 0 && value < 1 ? 2 : 0,
  });
  return `${s} $`;
}

export function finOpsDailyChartScaleMax(costs: Array<number | null>): number {
  let max = 0;
  for (const c of costs) {
    if (c != null && Number.isFinite(c) && c > max) max = c;
  }
  return max > 0 ? max : 0;
}

function finOpsNiceChartTop(max: number): number {
  if (max <= 0) return 0;
  if (max > 1 && max <= 3) return 3;
  if (max > 3 && max <= 6) return 6;
  if (max > 6 && max <= 10) return 10;
  const mag = 10 ** Math.floor(Math.log10(max));
  const norm = max / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
  return nice * mag;
}

/** Descending ticks for a daily chart (top → 0). The axis starts at zero. */
export function finOpsDailyChartYTicks(scaleMax: number): number[] {
  const top = finOpsNiceChartTop(scaleMax);
  if (top <= 0) return [0];
  const steps = top <= 1 ? 2 : 3;
  const step = top / steps;
  const digits = top < 0.01 ? 6 : top < 1 ? 4 : 3;
  const factor = 10 ** digits;
  const ticks: number[] = [];
  for (let i = steps; i >= 0; i--) {
    ticks.push(Math.round(step * i * factor) / factor);
  }
  return ticks;
}

const FINOPS_MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

function finOpsDayLabel(date: Date): string {
  return `${date.getUTCDate()} ${FINOPS_MONTHS[date.getUTCMonth()]}`;
}

/** Calendar marks for the same inclusive window as periodStartDate. */
export function finOpsDailyXAxisLabels(
  periodDays: number,
  now = new Date(),
): { start: string; mid: string; end: string } {
  const end = new Date(now);
  const start = new Date(now);
  start.setUTCDate(start.getUTCDate() - (Math.max(1, periodDays) - 1));
  const mid = new Date(start);
  mid.setUTCDate(start.getUTCDate() + Math.floor((Math.max(1, periodDays) - 1) / 2));
  return { start: finOpsDayLabel(start), mid: finOpsDayLabel(mid), end: finOpsDayLabel(end) };
}

export function formatModelBreakdownCost(row: {
  costUsd: number | null;
  coverage: string;
}): string {
  if (row.costUsd == null || row.coverage === "UNKNOWN") {
    return "Inconnu";
  }
  if (row.coverage === "PARTIAL") {
    return formatMeasuredUsd({ kind: "partial", value: row.costUsd });
  }
  return formatMeasuredUsd({ kind: "known", value: row.costUsd });
}

export function mapCostCoverageLabel(coverage: string): string {
  switch ((coverage ?? "").toUpperCase()) {
    case "KNOWN":
      return "Mesuré";
    case "PARTIAL":
      return "Partiel";
    case "UNKNOWN":
      return "Inconnu";
    default:
      return coverage || "—";
  }
}

export function formatTokenCountFr(value: number): string {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    return `${m.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} M`;
  }
  return value.toLocaleString("fr-FR");
}

export function formatIntegerFr(value: number): string {
  return value.toLocaleString("fr-FR");
}

export function formatMeasuredUsd(metric: MeasuredValue<number>): string {
  switch (metric.kind) {
    case "known":
    case "partial":
      return formatUsdFr(metric.value);
    case "unknown":
      return "Inconnu";
    case "empty":
      return "—";
  }
}

export function formatMeasuredTokens(metric: MeasuredValue<number>): string {
  switch (metric.kind) {
    case "known":
    case "partial":
      return formatTokenCountFr(metric.value);
    case "unknown":
      return "—";
    case "empty":
      return "—";
  }
}

export function formatMeasuredPercent(metric: MeasuredValue<number>): string {
  switch (metric.kind) {
    case "known":
      return `${metric.value} %`;
    case "partial":
      return `${metric.value} %`;
    case "unknown":
      return "—";
    case "empty":
      return "—";
  }
}

export function mapCognitiveWorkStatusLabel(
  status: string | null | undefined,
  facts?: CognitiveResultFacts,
): string {
  return mapCognitiveResultLabel({ workStatus: status, ...facts });
}

export type FinOpsTimelineEvent = {
  id: string;
  at: string;
  operation: string | null;
  model: string | null;
  effort: string | null;
  status: string;
  costCoverage: string;
  generationId: string | null;
  segmentIndex: number | null;
  accountingRole: string | null;
  limits: string[];
  inputTokens: number | null;
  outputTokens: number | null;
  cachedInputTokens: number | null;
  providerRequests: number | null;
  estimatedCostUsd: number | null;
};

export function groupFinOpsTimeline(events: FinOpsTimelineEvent[]): Array<{
  key: string;
  events: FinOpsTimelineEvent[];
  correlated: boolean;
}> {
  const sorted = [...events].sort((a, b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id));
  const buckets = new Map<string, FinOpsTimelineEvent[]>();
  const order: string[] = [];
  for (const event of sorted) {
    const key = event.generationId
      ? `gen:${event.generationId}:seg:${event.segmentIndex ?? "na"}`
      : `obs:${event.id}`;
    if (!buckets.has(key)) {
      buckets.set(key, []);
      order.push(key);
    }
    buckets.get(key)!.push(event);
  }
  return order.map((key) => ({
    key,
    events: buckets.get(key)!,
    correlated: key.startsWith("gen:"),
  }));
}

export function finOpsResourceBucket(input: {
  operation?: string | null;
  modelApplied?: string | null;
  modelRequested?: string | null;
}): string {
  const operation = (input.operation || "").trim();
  if (operation.startsWith("public_web")) return "WEB";
  if (operation.startsWith("embeddings")) return "Embeddings";
  if (operation === "audio.composer_dictation") return "Transcribe";
  return (
    finOpsModelDisplayLabel({
      modelApplied: input.modelApplied,
      modelRequested: input.modelRequested,
    }) ?? "Autre"
  );
}

export function summarizeFinOpsTimelineGroup(events: FinOpsTimelineEvent[]): {
  cost: MeasuredValue<number>;
  requests: MeasuredValue<number>;
  inputTokens: MeasuredValue<number>;
  outputTokens: MeasuredValue<number>;
  cachedInputTokens: MeasuredValue<number>;
  totalTokens: MeasuredValue<number>;
  resources: string[];
} {
  const rows = events.map((event) => ({
    estimatedCostUsd: event.estimatedCostUsd == null ? null : String(event.estimatedCostUsd),
    costCoverage: event.costCoverage,
    limitsJson: event.limits,
    accountingRole: event.accountingRole,
    providerRequests: event.providerRequests,
    inputTokens: event.inputTokens,
    outputTokens: event.outputTokens,
    cachedInputTokens: event.cachedInputTokens,
    totalTokens:
      event.inputTokens != null && event.outputTokens != null
        ? event.inputTokens + event.outputTokens
        : null,
  }));
  const billable = filterBillableFinOpsRows(rows).filter(
    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
  );
  let requestSum = 0;
  let requestMissing = false;
  for (const row of billable) {
    if (row.providerRequests == null) requestMissing = true;
    else requestSum += row.providerRequests;
  }
  const requests: MeasuredValue<number> =
    billable.length === 0
      ? { kind: "empty" }
      : requestMissing && requestSum === 0
        ? { kind: "unknown", reason: "Requêtes non quantifiées" }
        : requestMissing
          ? { kind: "partial", value: requestSum, note: "Décompte partiel" }
          : { kind: "known", value: requestSum };
  const resources = [...new Set(events.map((event) => event.model).filter((model): model is string => Boolean(model)))];
  return {
    cost: aggregateEstimatedCost(rows),
    requests,
    inputTokens: measuredNumericSum(billable.map((row) => row.inputTokens), "Entrée partielle"),
    outputTokens: measuredNumericSum(billable.map((row) => row.outputTokens), "Sortie partielle"),
    cachedInputTokens: measuredNumericSum(
      billable.map((row) => row.cachedInputTokens),
      "Cache non mesuré sur toutes les lignes",
    ),
    totalTokens: aggregateTokenTotal(rows),
    resources,
  };
}

export function finOpsResourceLabel(model: string | null | undefined): string {
  const raw = (model || "").trim();
  if (!raw) return "Ressource non identifiée";
  const requested = /\(demandé\)/i.test(raw);
  const base = raw.replace(/\s*\(demandé\)\s*$/i, "");
  const short = displayModelShort(base) ?? base;
  const named =
    /transcribe/i.test(base) ? "Transcribe" : /embed/i.test(base) ? "Embeddings" : short;
  return requested ? `${named} (demandé)` : named;
}

export function resolvePersonalSettingsActive(
  pathname: string,
): "integrations" | "consumption" | null {
  const path = pathname || "/";
  if (path.startsWith("/settings/consumption")) return "consumption";
  if (path.startsWith("/settings/integrations")) return "integrations";
  return null;
}

export function displayModelShort(model: string | null | undefined): string | null {
  if (!model) return null;
  const m = model.toLowerCase();
  if (m.includes("luna")) return "Luna";
  if (m.includes("terra")) return "Terra";
  if (m.includes("sol")) return "Sol";
  const tail = model.split(/[-_/]/).pop();
  return tail ? tail.charAt(0).toUpperCase() + tail.slice(1) : model;
}

export function uniqueModelsLabel(models: Iterable<string | null | undefined>): string {
  const flags = new Map<string, { plain: boolean; requested: boolean }>();
  for (const raw of models) {
    if (!raw) continue;
    const label = finOpsResourceLabel(raw);
    const requested = /\(demandé\)/i.test(label);
    const base = label.replace(/\s*\(demandé\)\s*$/i, "");
    const current = flags.get(base) ?? { plain: false, requested: false };
    if (requested) current.requested = true;
    else current.plain = true;
    flags.set(base, current);
  }
  const entries = [...flags.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "fr"))
    .map(([base, state]) => ({
      name: base,
      requested: state.requested && !state.plain,
    }));
  if (entries.length === 0) return "—";
  const allRequested = entries.every((entry) => entry.requested);
  const noneRequested = entries.every((entry) => !entry.requested);
  const names = entries.map((entry) => entry.name).join(" · ");
  if (allRequested) {
    return entries.length === 1 ? `${names} (demandé)` : `${names} (demandés)`;
  }
  if (noneRequested) return names;
  return entries
    .map((entry) => (entry.requested ? `${entry.name} (demandé)` : entry.name))
    .join(" · ");
}