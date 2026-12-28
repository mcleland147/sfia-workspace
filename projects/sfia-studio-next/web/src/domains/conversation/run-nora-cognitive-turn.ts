/**
 * C16/C17 — product entry into the adaptive D3 cognitive conductor.
 * generateNoraReply remains the provider adapter; this module orchestrates
 * cognitive work attachment, multi-segment continuation, and investigation merge.
 */

import {
  runCognitiveConductor,
  type ConductorRunResult,
} from "./cognitive-conductor";
import {
  buildCognitivePolicy,
  buildResourceContinuitySuspendMessage,
  resolveContinuityCognitivePolicy,
} from "./cognitive-policy";
import {
  cognitiveEnvelopeLimits,
  getCognitiveWork,
  listCognitiveWorksForPreparation,
  nextUsageReconciliation,
  usageReconciliationFlags,
  type CognitiveProductionState,
  type CognitiveWorkRow,
} from "./cognitive-work";
import {
  bindResolvedInventoryKey,
  canonicalSourcePathKey,
  createEmptyInvestigation,
  evaluateContractReadiness,
  exactListedPathKey,
  isSyntheticTechnicalQuestion,
  mergeSourceObservations,
  coverageForListedKey,
  neutralizeSyntheticTechnicalQuestions,
  sourceProofIdentity,
  upsertConclusion,
  type DeterminingQuestion,
  type InvestigationState,
} from "./investigation-state";
import {
  ATTACHMENT_PROBE_CANDIDATE_CONTRACT,
  activeWorksEligibleForAttachmentResume,
  attachmentLimitQualification,
  buildAttachmentResumeContext,
  filterWorksEligibleForAttachmentResume,
  findWorkEligibleForAttachmentResume,
  resolveProvenanceParentId,
} from "./cognitive-work-attachment";
import {
  generateNoraReply,
  type NoraGenerateInput,
  type NoraGenerateResult,
} from "./nora-adapter";
import { attributeConsumedProbeUsage } from "./usage-accounting";
import { buildStudioContinuityFromWork } from "./provider-response-continuity";
import { extractPilotProvidedPublicUrls } from "./public-web-registry";
import {
  formatInvestigationContinuationContext,
  scaleSegmentCharBudget,
} from "./investigation-continuation";
import {
  partitionKnowledgeSnippets,
  resolveContinuationContextSnippets,
  resolveContinuationKnowledgeSnippets,
} from "./segment-context-efficiency";
import {
  documentProposalIsolationReason,
  extractKnowledgeSelectionHints,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  unavailableQualification,
  type NoraTurnQualification,
} from "./semantic-qualification";
import {
  consolidateAttachedDossierQuestions,
  isDossierJoinQuestion,
  parseStructuredDossierComposerAttachment,
} from "./dossier-composer-attachment";

export type NoraCognitiveTurnInput = NoraGenerateInput & {
  pilotId: string;
  preparationId: string;
  projectId?: string | null;
  conversationId?: string | null;
  turnCommandId?: string | null;
  /** Explicit continuation of a prior suspended/open work. */
  workId?: string | null;
  /** When true, always open a new cognitive work (independent request). */
  forceNewWork?: boolean;
  objective?: string;
  expectedOutcome?: string;
  maxSegmentsThisInvocation?: number;
  /**
   * Test seam. Production callers leave this unset and use generateNoraReply.
   * It must not be wired from an HTTP route.
   */
  generateReply?: (input: NoraGenerateInput) => Promise<NoraGenerateResult>;
};

export type NoraCognitiveTurnResult = NoraGenerateResult & {
  conductor: {
    workId: string;
    revision: number;
    segmentsRun: number;
    resumed: boolean;
    suspended: boolean;
    suspendReason: string | null;
    investigation: InvestigationState;
    production: CognitiveProductionState;
  };
};

/** Extract usage when the adapter exposes it; otherwise UNKNOWN (null). */
function usageFromReply(reply: NoraGenerateResult): {
  inputTokens: number | null;
  outputTokens: number | null;
  reasoningTokens: number | null;
  cachedInputTokens: number | null;
  providerRequests: number | null;
} {
  const u = reply.usage;
  const anyReply = reply as NoraGenerateResult & {
    inputTokens?: number | null;
    outputTokens?: number | null;
  };
  const input = u?.inputTokens ?? anyReply.inputTokens ?? null;
  const output = u?.outputTokens ?? anyReply.outputTokens ?? null;
  return {
    inputTokens: typeof input === "number" ? input : null,
    outputTokens: typeof output === "number" ? output : null,
    reasoningTokens:
      typeof u?.reasoningTokens === "number" ? u.reasoningTokens : null,
    cachedInputTokens:
      typeof u?.cachedInputTokens === "number" ? u.cachedInputTokens : null,
    providerRequests:
      typeof u?.providerRequests === "number" ? u.providerRequests : null,
  };
}

/**
 * A probe that is not reused as the segment reply must still count once
 * against the work. A consumed probe is left to that reply's own usage.
 * Unknown contact is not entered as zero.
 */
/** Unconsumed attachment probe counts once on the work via conductor remainder (§3.11). */
export function qualProbeUsageCarriesIntoWork(_probe: NoraGenerateResult): boolean {
  return true;
}

export function carryUnconsumedProbeResources(input: {
  workInputTokens: number;
  workOutputTokens: number;
  workSegmentCalls: number;
  probeContacted: boolean;
  probeConsumed: boolean;
  probeInputTokens: number | null;
  probeOutputTokens: number | null;
}): {
  inputTokens: number;
  outputTokens: number;
  segmentCalls: number;
  unknownUnreconciled: boolean;
  partialUnreconciled: boolean;
  addedInputTokens: number;
  addedOutputTokens: number;
} {
  const base = {
    inputTokens: Math.max(0, input.workInputTokens || 0),
    outputTokens: Math.max(0, input.workOutputTokens || 0),
    segmentCalls: Math.max(0, input.workSegmentCalls || 0),
    unknownUnreconciled: false,
    partialUnreconciled: false,
    addedInputTokens: 0,
    addedOutputTokens: 0,
  };
  if (!input.probeContacted || input.probeConsumed) return base;
  const inKnown =
    typeof input.probeInputTokens === "number" &&
    Number.isFinite(input.probeInputTokens);
  const outKnown =
    typeof input.probeOutputTokens === "number" &&
    Number.isFinite(input.probeOutputTokens);
  if (!inKnown && !outKnown) {
    return { ...base, unknownUnreconciled: true };
  }
  const addedInputTokens = inKnown ? Math.max(0, input.probeInputTokens as number) : 0;
  const addedOutputTokens = outKnown
    ? Math.max(0, input.probeOutputTokens as number)
    : 0;
  return {
    ...base,
    inputTokens: base.inputTokens + addedInputTokens,
    outputTokens: base.outputTokens + addedOutputTokens,
    addedInputTokens,
    addedOutputTokens,
    partialUnreconciled: !(inKnown && outKnown),
  };
}

/**
 * Tokens the conductor may still add.
 * A reply launched with durableEmission is incorporated by the frontier, not here.
 * A probe that never had that context stays in the remainder, once.
 */
export function segmentTokenRemainder(input: {
  replyUsesDurableIncorporation: boolean;
  replyInputTokens: number | null;
  replyOutputTokens: number | null;
  probeAddedInputTokens: number;
  probeAddedOutputTokens: number;
}): { inputTokens: number | null; outputTokens: number | null } {
  const probeIn = Math.max(0, input.probeAddedInputTokens);
  const probeOut = Math.max(0, input.probeAddedOutputTokens);
  if (input.replyUsesDurableIncorporation) {
    return {
      inputTokens: probeIn > 0 ? probeIn : null,
      outputTokens: probeOut > 0 ? probeOut : null,
    };
  }
  const replyIn = input.replyInputTokens ?? 0;
  const replyOut = input.replyOutputTokens ?? 0;
  return {
    inputTokens:
      input.replyInputTokens == null && probeIn === 0 ? null : replyIn + probeIn,
    outputTokens:
      input.replyOutputTokens == null && probeOut === 0 ? null : replyOut + probeOut,
  };
}

/**
 * C18 — merge determining questions from structured qualification only.
 * Never invent ANSWERED from user prose or absence of clarifications[].
 * C24 — when a structured D8 dossier is already attached in userText, do not
 * leave OPEN determinant questions that only ask to re-attach that dossier.
 */
export function mergeQuestions(
  prior: DeterminingQuestion[],
  qualification: NoraTurnQualification | null | undefined,
  userText?: string | null,
): DeterminingQuestion[] {
  const byId = new Map(prior.map((q) => [q.id, { ...q }]));
  const attached = userText
    ? parseStructuredDossierComposerAttachment(userText)
    : null;
  const structured = qualification?.determiningQuestions;
  if (structured && structured.length > 0) {
    for (const q of structured) {
      const id = q.id.trim();
      if (!id || isSyntheticTechnicalQuestion(id)) continue;
      const prev = byId.get(id);
      byId.set(id, {
        id,
        text: q.text.trim() || prev?.text || id,
        status: q.status,
        importance: q.importance,
        answerSummary:
          q.status === "ANSWERED"
            ? q.answerSummary?.trim() || prev?.answerSummary
            : q.answerSummary?.trim() || undefined,
        sourceRefs: q.sourceRefs ?? prev?.sourceRefs,
      });
    }
    return consolidateAttachedDossierQuestions(
      neutralizeSyntheticTechnicalQuestions({
        ...createEmptyInvestigation(""),
        questions: [...byId.values()],
      }).questions,
      userText,
      attached,
    );
  }
  const clarifications =
    qualification && qualification.status !== "UNAVAILABLE"
      ? qualification.clarifications
      : undefined;
  if (clarifications === undefined) {
    return consolidateAttachedDossierQuestions(
      neutralizeSyntheticTechnicalQuestions({
        ...createEmptyInvestigation(""),
        questions: [...byId.values()],
      }).questions,
      userText,
      attached,
    );
  }
  if (clarifications.length === 0) {
    return consolidateAttachedDossierQuestions(
      neutralizeSyntheticTechnicalQuestions({
        ...createEmptyInvestigation(""),
        questions: [...byId.values()],
      }).questions,
      userText,
      attached,
    );
  }
  for (const text of clarifications) {
    const trimmed = text.trim();
    if (!trimmed) continue;
    const existing = [...byId.values()].find((q) => q.text === trimmed);
    if (existing) continue;
    const id = `q-${stableShortId(trimmed)}`;
    // C24: dossier already in composer → do not open a determinant "joindre" question.
    if (attached && isDossierJoinQuestion(trimmed)) {
      byId.set(id, {
        id,
        text: trimmed,
        status: "ANSWERED",
        importance: "DETERMINANT",
        answerSummary: `Dossier D8 déjà joint (attemptId=${attached.attemptId})`,
        sourceRefs: [`attempt:${attached.attemptId}`],
      });
      continue;
    }
    // A clarification is not automatically a blocking determinant.
    // Nora marks importance through determiningQuestions when the LIVE contract carries them.
    byId.set(id, {
      id,
      text: trimmed,
      status: "OPEN",
      importance: "USEFUL",
    });
  }
  return consolidateAttachedDossierQuestions(
    neutralizeSyntheticTechnicalQuestions({
      ...createEmptyInvestigation(""),
      questions: [...byId.values()],
    }).questions,
    userText,
    attached,
  );
}

function stableShortId(text: string): string {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h.toString(36).slice(0, 10);
}

const REMAINING_WORK_STATUSES = new Set([
  "OPEN",
  "RESOLVED",
  "REPLACED",
  "OBSOLETE",
  "BLOCKED",
]);

/**
 * Explicit empty list: no further work.
 * Absent field: keep the prior list.
 * Invalid value: keep the prior list. Never convert it into success or continuation.
 */
export function mergeRemainingWork(
  prior: InvestigationState,
  qualification: NoraTurnQualification | null | undefined,
): string[] {
  const items = qualification?.remainingWorkItems;
  if (items == null) return [...prior.remainingWork];
  if (!Array.isArray(items)) return [...prior.remainingWork];
  const invalid = items.some(
    (item) =>
      !item ||
      typeof item.text !== "string" ||
      !item.text.trim() ||
      !REMAINING_WORK_STATUSES.has(item.status),
  );
  if (invalid) return [...prior.remainingWork];
  return items
    .filter((item) => item.status === "OPEN" || item.status === "BLOCKED")
    .map((item) => item.text.trim())
    .filter(Boolean);
}

/**
 * C18 — consolidate investigation from structured qualification + observed tools.
 * No lexical criteria extraction. No prose→instruction fallback.
 */
export function mergeInvestigationFromReply(
  prior: InvestigationState,
  reply: NoraGenerateResult,
  userText: string,
): InvestigationState {
  const q = reply.qualification;
  const goal =
    q && q.status !== "UNAVAILABLE" ? q.goal?.trim() || "" : "";
  const outcome =
    q && q.status !== "UNAVAILABLE" ? q.desiredOutcome?.trim() || "" : "";
  const scope =
    q && q.status !== "UNAVAILABLE" ? q.initialScope?.trim() || "" : "";

  let sources = [...prior.sources];
  for (const s of reply.observedToolSources ?? []) {
    sources = mergeSourceObservations(sources, s);
  }

  const questions = mergeQuestions(prior.questions, q, userText);
  const remainingWork = mergeRemainingWork(prior, q);

  const constraints = [...prior.constraints];
  if (scope && !constraints.includes(scope)) constraints.push(scope);
  for (const r of q?.restrictions ?? []) {
    const t = r.trim();
    if (t && !constraints.includes(t)) constraints.push(t);
  }

  const contradictions = [
    ...prior.contradictions,
    ...((q?.contradictions ?? []).map((c) => ({
      a: c.a,
      b: c.b,
      detail: c.detail,
    })) as InvestigationState["contradictions"]),
  ].slice(-16);

  // Contract content is adopted only with an applicable D7 intention.
  // A document turn may carry the same field names. They stay out of the
  // investigation so a later turn cannot inherit them as a mission.
  const toolProd = reply.cursorContractProduction;
  const productionInstruction = toolProd?.productionInstruction?.trim() || prior.productionInstruction || null;
  const fromToolCriteria = toolProd?.acceptanceCriteria?.map((c) => c.trim()).filter(Boolean);
  const acceptanceCriteria =
    fromToolCriteria && fromToolCriteria.length > 0
      ? fromToolCriteria
      : [...(prior.acceptanceCriteria ?? [])];
  const desiredFromTool = toolProd?.desiredOutcome?.trim() || "";

  const profileHint: InvestigationState["profileHint"] =
    q?.cognitiveProfileHint ??
    (q?.status === "NEEDS_CLARIFICATION"
      ? "investigation"
      : prior.profileHint === "simple"
        ? "analyse"
        : prior.profileHint);

  // S3 — next-segment resource proposal. Present → admit on next resolvePolicy;
  // omitted on a real qualification → clear (hold last applied couple on resources).
  const proposedCognitiveModel =
    !q || q.status === "UNAVAILABLE"
      ? (prior.proposedCognitiveModel ?? null)
      : (q.proposedCognitiveModel ?? null);
  const proposedCognitiveEffort =
    !q || q.status === "UNAVAILABLE"
      ? (prior.proposedCognitiveEffort ?? null)
      : (q.proposedCognitiveEffort ?? null);

  const desiredOutcome = outcome || desiredFromTool || prior.desiredOutcome || "";

  // RB-30 — capitalize answered determinant questions + explicit findings as conclusions.
  // C1 — consolidate near-duplicates; keep real contradictions as separate entries.
  let conclusions = [...(prior.conclusions ?? [])];
  for (const qq of questions) {
    if (qq.status === "ANSWERED" && qq.answerSummary?.trim()) {
      conclusions = upsertConclusion(
        conclusions,
        `${qq.text.slice(0, 120)} → ${qq.answerSummary.trim().slice(0, 400)}`,
      );
    }
  }
  if (desiredOutcome && desiredOutcome.length >= 20) {
    conclusions = upsertConclusion(
      conclusions,
      `Résultat consolidé: ${desiredOutcome.slice(0, 400)}`,
    );
  }
  const draft = (q?.replyDraft ?? reply.content ?? "").trim();
  if (
    draft.length >= 80 &&
    (questions.some((x) => x.status === "ANSWERED") ||
      sources.some((s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED"))
  ) {
    conclusions = upsertConclusion(conclusions, `Synthèse: ${draft.slice(0, 600)}`);
  }

  // B2 — perimeter from prior keys or technical parse of listed paths (not keyword/count).
  // Semantic mode comes from structured qualification — never from "50"/"intégralement".
  const investigationMode =
    q?.investigationMode ?? prior.investigationMode ?? null;
  const listedPaths = [
    ...userText.matchAll(
      /(?:^|\n)\s*([^\n]+?\.(?:md|txt|ts|tsx|js|jsx|json|yml|yaml|sql|prisma|mjs|cjs))\s*(?=\n|$)/gi,
    ),
  ]
    .map((m) => m[1]!.trim())
    .filter((p) => p.length > 2 && !/\s{3,}/.test(p) && !/^https?:/i.test(p));
  const uniqueListedKeys = [
    ...new Set(listedPaths.map((p) => exactListedPathKey(p)).filter(Boolean)),
  ];
  let inventoryKeys = [...(prior.inventoryKeys ?? [])];
  if (inventoryKeys.length === 0 && uniqueListedKeys.length >= 2) {
    inventoryKeys = uniqueListedKeys;
  } else if (
    inventoryKeys.length > 0 &&
    uniqueListedKeys.length > 0 &&
    (investigationMode === "EXHAUSTIVE" || investigationMode === "TARGETED")
  ) {
    // Fixed perimeter: do not silently grow from discoveries; allow explicit listed keys.
    const set = new Set(inventoryKeys);
    for (const k of uniqueListedKeys) if (!set.has(k)) inventoryKeys.push(k);
  }
  const perimeterFixed =
    inventoryKeys.length >= 2 &&
    (investigationMode === "EXHAUSTIVE" ||
      investigationMode === "TARGETED" ||
      (prior.inventoryTotal != null && prior.inventoryKeys != null));
  let inventoryTotal = prior.inventoryTotal ?? null;
  if (perimeterFixed) {
    inventoryTotal = inventoryKeys.length;
  } else if (
    inventoryTotal == null &&
    investigationMode === "OPEN" &&
    sources.filter((s) => s.coverage !== "DISCOVERED").length >= 2
  ) {
    // Open investigation: total tracks distinct content-bearing sources, may grow.
    inventoryTotal = new Set(
      sources
        .filter((s) =>
          ["CONSULTED", "VERIFIED", "PARTIAL", "DENIED"].includes(s.coverage),
        )
        .map((s) => canonicalSourcePathKey(s.ref))
        .filter(Boolean),
    ).size;
  }

  inventoryKeys = inventoryKeys.map((key) => bindResolvedInventoryKey(key, sources));

  const coverageByProof = new Map<string, InvestigationState["sources"][number]["coverage"]>();
  for (const s of sources) {
    const key = sourceProofIdentity(s);
    if (!key.trim()) continue;
    coverageByProof.set(key, s.coverage);
  }
  const keysToScore =
    inventoryKeys.length > 0
      ? inventoryKeys
      : [...coverageByProof.keys()];
  let inventoryExamined = 0;
  let inventoryPartial = 0;
  let inventoryDenied = 0;
  for (const key of keysToScore) {
    const c = inventoryKeys.length > 0
      ? coverageForListedKey(key, sources)
      : coverageByProof.get(key);
    if (c === "CONSULTED" || c === "VERIFIED") inventoryExamined += 1;
    else if (c === "PARTIAL") inventoryPartial += 1;
    else if (c === "DENIED") inventoryDenied += 1;
  }
  // Perimeter "resolved" = full read OR honest access denial (not PARTIAL).
  const inventoryResolved = inventoryExamined + inventoryDenied;
  const explicitEmptyRemaining =
    Array.isArray(q?.remainingWorkItems) && q.remainingWorkItems.length === 0;
  const nextRemaining = [...remainingWork];
  if (
    perimeterFixed &&
    !explicitEmptyRemaining &&
    inventoryTotal != null &&
    inventoryResolved < inventoryTotal &&
    q?.investigationSufficiency !== "SUFFICIENT" &&
    q?.workDisposition !== "COMPLETE" &&
    !nextRemaining.some((w) => /couverture périmètre|sources restantes/i.test(w))
  ) {
    const pending = inventoryTotal - inventoryResolved;
    nextRemaining.push(
      `Couverture périmètre ${inventoryResolved}/${inventoryTotal} (${inventoryPartial} partielles, ${pending} restantes) — poursuivre les sources non résolues`,
    );
  }

  const evaluated = evaluateContractReadiness({
    ...prior,
    intentSummary: goal || prior.intentSummary || userText.slice(0, 800),
    desiredOutcome,
    sources,
    questions,
    remainingWork: nextRemaining,
    contradictions,
    constraints,
    profileHint,
    proposedCognitiveModel,
    proposedCognitiveEffort,
    productionInstruction,
    acceptanceCriteria,
    conclusions: conclusions.slice(-24),
    inventoryTotal,
    inventoryExamined,
    inventoryKeys: inventoryKeys.length > 0 ? inventoryKeys : prior.inventoryKeys ?? null,
    inventoryDenied,
    inventoryPartial,
    investigationMode,
  });
  // D1 — Nora's objective sufficiency is distinct from D4 contract READY.
  // Preserve SUFFICIENT for termination even when contract criteria are unmet.
  if (
    q?.investigationSufficiency === "SUFFICIENT" &&
    evaluated.sufficiency !== "BUDGET_EXHAUSTED" &&
    evaluated.sufficiency !== "BLOCKED_BY_UNKNOWN_RESTRICTION"
  ) {
    return { ...evaluated, sufficiency: "SUFFICIENT" };
  }
  if (
    q?.investigationSufficiency === "INSUFFICIENT" &&
    evaluated.sufficiency !== "BLOCKED_BY_UNKNOWN_RESTRICTION" &&
    evaluated.sufficiency !== "BUDGET_EXHAUSTED"
  ) {
    return { ...evaluated, sufficiency: "INSUFFICIENT" };
  }
  return evaluated;
}

/**
 * Resolved perimeter coverage: full reads + honest DENIED access terminals.
 * PARTIAL never counts as resolved.
 */
export function inventoryResolvedCount(investigation: InvestigationState): number {
  const examined = investigation.inventoryExamined ?? 0;
  const denied = investigation.inventoryDenied ?? 0;
  return examined + denied;
}

/**
 * C18 / D3 — continuation by structured disposition + sufficiency.
 * Incomplete coverage must NOT cancel legitimate AWAIT_PILOT / SUSPEND / COMPLETE.
 * No scenario-specific thresholds (removed examined≥50 near-complete exception).
 */
/** A missing provider qualification is not a semantic relation. */
export function isTechnicalQualificationFailure(reply: {
  status: string;
  qualification?: { status?: string } | null;
}): boolean {
  if (reply.status === "COMPLETE") return false;
  const qualificationStatus = reply.qualification?.status;
  if (
    qualificationStatus === "QUALIFIED" ||
    qualificationStatus === "NEEDS_CLARIFICATION"
  ) {
    return false;
  }
  return (
    reply.status === "UNKNOWN" ||
    reply.status === "INTERRUPTED" ||
    reply.status === "FAILED"
  );
}

/**
 * A discovered URL does not open another segment, hide a technical failure,
 * or create a work. The Runner already held the tool loop. Nora may open a
 * page inside that loop when it is useful. Studio does not relaunch for it.
 */
export function continueToOpenDiscoveredWeb(_input: {
  priorSources: Array<{ kind: string; coverage: string }>;
  requestText?: string | null;
  reply: {
    status: string;
    qualification?: {
      status?: string;
      goal?: string;
      workDisposition?: string;
      investigationSufficiency?: string | null;
    } | null;
    observedToolSources?: Array<{ kind: string; coverage: string }> | null;
  };
}): boolean {
  return false;
}

export function semanticContinueWork(
  qualification: NoraTurnQualification | null,
  investigation: InvestigationState,
  reply: NoraGenerateResult,
): boolean {
  if (
    investigation.contractReadyBlockedReason === "GLOBAL_BUDGET_EXHAUSTED" ||
    (investigation.contractReadyBlockedReason ?? "").startsWith("GLOBAL_")
  ) {
    return false;
  }
  // D3 — explicit terminal dispositions always win over inventory gaps.
  const disposition = qualification?.workDisposition;
  if (
    disposition === "COMPLETE" ||
    disposition === "AWAIT_PILOT" ||
    disposition === "SUSPEND"
  ) {
    return false;
  }
  if (qualification?.status === "NEEDS_CLARIFICATION") {
    return false;
  }
  // D1 — Nora-declared sufficiency ends investigation (restitution, not more reads).
  if (
    qualification?.investigationSufficiency === "SUFFICIENT" ||
    investigation.sufficiency === "SUFFICIENT"
  ) {
    return disposition === "CONTINUE";
  }

  const total = investigation.inventoryTotal;
  const resolved = inventoryResolvedCount(investigation);
  const inventoryIncomplete =
    total != null && total > 0 && resolved < total;
  const hasAcquis =
    (reply.observedToolSources?.length ?? 0) > 0 ||
    investigation.sources.some((s) =>
      ["CONSULTED", "VERIFIED", "PARTIAL", "DISCOVERED"].includes(s.coverage),
    );

  if (reply.status !== "COMPLETE") return false;

  if (disposition === "CONTINUE") return true;

  // Unset disposition + incomplete fixed perimeter → continue useful reads.
  if (
    inventoryIncomplete &&
    (hasAcquis || resolved === 0) &&
    (disposition == null || disposition === "CONTINUE")
  ) {
    return true;
  }

  const openDeterminant = investigation.questions.some(
    (q) =>
      q.importance === "DETERMINANT" &&
      q.status === "OPEN" &&
      !isSyntheticTechnicalQuestion(q.id),
  );
  if (openDeterminant) {
    return (reply.observedToolSources?.length ?? 0) > 0;
  }
  if (
    investigation.remainingWork.some(
      (item) =>
        item.trim().length > 0 &&
        !/seg-boundary-remaining|frontière de segment technique/i.test(item),
    )
  ) {
    return true;
  }
  return false;
}

export type BoundaryContinuation = "continue" | "reevaluate" | "hold" | "stop";

function realRemainingWork(state: InvestigationState): boolean {
  return state.remainingWork.some(
    (item) =>
      item.trim().length > 0 &&
      !/seg-boundary-remaining|frontière de segment technique|limite de segments de cette invocation/i.test(
        item,
      ),
  );
}

function hasConsultedAcquis(state: InvestigationState): boolean {
  return state.sources.some(
    (source) =>
      source.coverage === "CONSULTED" ||
      source.coverage === "VERIFIED" ||
      source.coverage === "PARTIAL",
  );
}

export type QualificationFiliation = {
  workId?: string | null;
  /** True only when this object was produced for the current work in this run. */
  boundToThisWork?: boolean;
  /** Revision of the checkpoint that produced the qualification. Not a new column. */
  sourceRevision?: number | null;
  /** Interrupt already stored on the work when no in-memory qualification exists. */
  persistedInterrupt?: string | null;
  /**
   * True when this invocation is the Pilot's new act on a work that was waiting.
   * The old wait must not block that act. An autonomous retry stays blocked.
   */
  interruptLiftedByPilot?: boolean;
};

function priorQualificationApplies(
  prior: {
    cognitiveWorkRelation?:
      | "CONTINUE"
      | "INDEPENDENT"
      | "CLARIFY"
      | "MATERIAL_CHANGE"
      | "UNRELATED"
      | null;
    proposedCognitiveWorkId?: string | null;
  } | null
    | undefined,
  state: InvestigationState,
  filiation?: QualificationFiliation | null,
): boolean {
  if (!prior) return false;
  const relation = prior.cognitiveWorkRelation ?? null;
  if (
    relation === "INDEPENDENT" ||
    relation === "MATERIAL_CHANGE" ||
    relation === "UNRELATED"
  ) {
    return false;
  }
  const proposed = (prior.proposedCognitiveWorkId ?? "").trim();
  const workId = (state.cognitiveWorkId ?? filiation?.workId ?? "").trim();
  if (proposed && workId && proposed !== workId) return false;
  if (proposed && !workId) return false;
  if (
    filiation?.sourceRevision != null &&
    state.cognitiveRevision != null &&
    filiation.sourceRevision !== state.cognitiveRevision &&
    filiation.boundToThisWork !== true
  ) {
    return false;
  }
  if (relation === "CONTINUE" || relation === "CLARIFY") return true;
  if (proposed && workId && proposed === workId) return true;
  return filiation?.boundToThisWork === true;
}

/**
 * After a technical boundary, reuse the last real qualification when it still
 * applies. An open or blocked question alone is not autonomous work.
 * Without a usable qualification, one proportional reevaluation is allowed
 * when the objective and real acquis justify it.
 */
export function continueAfterTechnicalBoundary(
  state: InvestigationState,
  prior?: {
    status?: string | null;
    workDisposition?: "COMPLETE" | "CONTINUE" | "AWAIT_PILOT" | "SUSPEND" | null;
    investigationSufficiency?: string | null;
    goal?: string | null;
    cognitiveWorkRelation?:
      | "CONTINUE"
      | "INDEPENDENT"
      | "CLARIFY"
      | "MATERIAL_CHANGE"
      | "UNRELATED"
      | null;
    proposedCognitiveWorkId?: string | null;
  } | null,
  filiation?: QualificationFiliation | null,
): BoundaryContinuation {
  if (
    state.sufficiency === "SUFFICIENT" ||
    state.sufficiency === "BUDGET_EXHAUSTED" ||
    state.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION"
  ) {
    return "stop";
  }
  if (
    !prior &&
    !filiation?.interruptLiftedByPilot &&
    (filiation?.persistedInterrupt === "AWAIT_PILOT" ||
      filiation?.persistedInterrupt === "SUSPEND")
  ) {
    return "hold";
  }
  const applicable = priorQualificationApplies(prior, state, filiation);
  const usable =
    Boolean(prior) &&
    (prior?.status === "QUALIFIED" || prior?.status === "NEEDS_CLARIFICATION") &&
    applicable;
  if (prior && !applicable) {
    return hasConsultedAcquis(state) && state.intentSummary.trim() ? "reevaluate" : "stop";
  }
  if (usable) {
    if (prior?.investigationSufficiency === "SUFFICIENT") return "stop";
    if (prior?.workDisposition === "COMPLETE") return "stop";
    if (
      prior?.workDisposition === "AWAIT_PILOT" ||
      prior?.workDisposition === "SUSPEND" ||
      prior?.status === "NEEDS_CLARIFICATION"
    ) {
      return "hold";
    }
    if (prior?.workDisposition === "CONTINUE") {
      const openAccessible = state.questions.some(
        (q) =>
          q.importance === "DETERMINANT" &&
          q.status === "OPEN" &&
          !isSyntheticTechnicalQuestion(q.id),
      );
      return realRemainingWork(state) || openAccessible ? "continue" : "stop";
    }
  }
  if (realRemainingWork(state)) return "continue";
  if (hasConsultedAcquis(state) && state.intentSummary.trim()) return "reevaluate";
  return "stop";
}

export function cognitiveWorkUsageTotal(
  work: Pick<CognitiveWorkRow, "resources">,
): number {
  return (work.resources.inputTokens ?? 0) + (work.resources.outputTokens ?? 0);
}

/** Envelope saturation — includes RUNNING works that exceeded the soft floor. */
export function isWorkEnvelopeSaturated(
  work: Pick<CognitiveWorkRow, "resources" | "interruptCause">,
  saturatedFloor: number,
): boolean {
  const cause = work.interruptCause ?? "";
  if (
    cause === "GLOBAL_TOKEN_BUDGET_EXHAUSTED" ||
    cause === "GLOBAL_SEGMENT_BUDGET_EXHAUSTED" ||
    cause === "GLOBAL_BUDGET_EXHAUSTED"
  ) {
    return true;
  }
  return cognitiveWorkUsageTotal(work) >= saturatedFloor;
}

/** Structured documentary production signal (probe or full qualification). */
export function qualificationSignalsDocumentProduction(
  qualification?: NoraTurnQualification | null,
): boolean {
  if (!qualification) return false;
  if (
    (qualification.intents ?? []).some(
      (i) =>
        i.capabilityId === "d4.create_document" &&
        (i.mode === "REQUEST_EFFECT" || i.mode === "PREPARE"),
    )
  ) {
    return true;
  }
  return Boolean(qualification.documentProposal?.contentMarkdown?.trim());
}

function saturatedResumeDecision(input: {
  work: CognitiveWorkRow;
  priorWithAcquis: CognitiveWorkRow[];
  saturatedFloor: number;
  wantsDocumentProduction: boolean;
}): Awaited<ReturnType<typeof resolveCognitiveWorkAttachment>> | null {
  if (!isWorkEnvelopeSaturated(input.work, input.saturatedFloor)) return null;
  const reuseAcquis =
    input.priorWithAcquis.length > 0 &&
    (input.wantsDocumentProduction ||
      input.work.production?.kind === "REPLY" ||
      input.work.production?.kind === "DOCUMENT");
  if (reuseAcquis) {
    return {
      forceNew: true,
      reason: "NEW_PRODUCTION_FROM_PRIOR_ACQUIS",
      parentWorkId: input.work.id,
    };
  }
  return {
    forceNew: false,
    workId: null,
    reason: "EXHAUSTED_WORK_NEEDS_FORK_OR_CLARIFY",
    needsClarify: true,
  };
}

/**
 * C18 — semantic attachment: Nora may propose relation/workId; server validates.
 */
export async function resolveCognitiveWorkAttachment(input: {
  pilotId: string;
  preparationId: string;
  projectId?: string | null;
  workId?: string | null;
  forceNewWork?: boolean;
  userText?: string | null;
  qualification?: NoraTurnQualification | null;
}): Promise<{
  workId?: string | null;
  forceNew: boolean;
  reason: string;
  /** C20 — do not create/claim; await pilot clarification. */
  needsClarify?: boolean;
  /** B4 — prior work id when forking a new envelope that reuses acquis. */
  parentWorkId?: string | null;
}> {
  const works = await listCognitiveWorksForPreparation({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
  });
  const attachmentCtx = buildAttachmentResumeContext(works, {
    projectId: input.projectId,
    preparationId: input.preparationId,
  });
  const eligibleWork = (workId: string | null | undefined) =>
    workId ? findWorkEligibleForAttachmentResume(works, workId, attachmentCtx) : null;
  // C2 — pick parent by acquis relevance to this request, not revision count alone.
  const priorWithAcquis = works.filter(
    (w) =>
      (w.state.conclusions?.length ?? 0) > 0 ||
      w.state.sources.some((s) =>
        ["CONSULTED", "VERIFIED", "PARTIAL"].includes(s.coverage),
      ),
  );
  const provenanceParent = resolveProvenanceParentId(
    works,
    input.qualification?.proposedCognitiveWorkId,
    attachmentCtx,
  );
  const wantsCreateDoc = qualificationSignalsDocumentProduction(input.qualification);
  const saturatedFloor = Math.max(
    190_000,
    Math.floor(cognitiveEnvelopeLimits().maxTokens * 0.95),
  );

  if (input.forceNewWork === true) {
    return {
      forceNew: true,
      reason: "FORCE_NEW_EXPLICIT",
      // B4 — explicit new work still inherits provenance when prior acquis exist.
      parentWorkId: provenanceParent,
    };
  }
  if (input.workId) {
    const hit = eligibleWork(input.workId);
    if (!hit || hit.status === "FAILED" || hit.status === "ABANDONED") {
      return {
        forceNew: false,
        workId: null,
        reason: "EXPLICIT_WORK_OUT_OF_SCOPE",
        needsClarify: true,
      };
    }
    const saturated = saturatedResumeDecision({
      work: hit,
      priorWithAcquis,
      saturatedFloor,
      wantsDocumentProduction: wantsCreateDoc,
    });
    if (saturated) return saturated;
    return { workId: hit.id, forceNew: false, reason: "EXPLICIT_WORK_ID" };
  }

  const relation = input.qualification?.cognitiveWorkRelation;
  const proposed = input.qualification?.proposedCognitiveWorkId?.trim() || null;

  if (relation === "INDEPENDENT" || relation === "UNRELATED") {
    return {
      forceNew: true,
      reason: `SEMANTIC_${relation}`,
      parentWorkId: null,
    };
  }
  if (relation === "MATERIAL_CHANGE") {
    return {
      forceNew: true,
      reason: "SEMANTIC_MATERIAL_CHANGE",
      parentWorkId: provenanceParent,
    };
  }

  // RB-31 / RB-27 — new document production after a completed / exhausted analysis
  // is a distinct cognitive work (own envelope). Never auto-continue a saturated work
  // for a create_document effect; Nora may still CONTINUE for true follow-up.
  // A — document-from-prior is driven by structured intents / relation, never lexical regex.
  // INDEPENDENT / MATERIAL_CHANGE already returned above; here only create_document fork.
  const semanticNewFromPrior =
    wantsCreateDoc &&
    (relation === "CONTINUE" || relation == null) &&
    priorWithAcquis.length > 0;
  const exhausted = works.filter(
    (w) =>
      (w.status === "SUSPENDED" || w.status === "COMPLETE" || w.status === "FAILED") &&
      (w.interruptCause === "GLOBAL_TOKEN_BUDGET_EXHAUSTED" ||
        w.interruptCause === "GLOBAL_SEGMENT_BUDGET_EXHAUSTED" ||
        w.interruptCause === "GLOBAL_BUDGET_EXHAUSTED" ||
        (w.resources.inputTokens ?? 0) + (w.resources.outputTokens ?? 0) >= saturatedFloor),
  );
  const proposedExhausted = proposed ? exhausted.some((w) => w.id === proposed) : false;
  // Fork document production off an exhausted / saturated prior work even when Nora
  // incorrectly marks CONTINUE + proposedCognitiveWorkId toward that envelope.
  if (
    wantsCreateDoc &&
    exhausted.length > 0 &&
    (!relation || relation === "CONTINUE" || proposedExhausted)
  ) {
    return {
      forceNew: true,
      reason: "NEW_PRODUCTION_FROM_PRIOR_ACQUIS",
      parentWorkId: proposedExhausted
        ? resolveProvenanceParentId(works, proposed, attachmentCtx)
        : provenanceParent,
    };
  }
  if (semanticNewFromPrior && priorWithAcquis.length > 0) {
    return {
      forceNew: true,
      reason: "NEW_PRODUCTION_FROM_PRIOR_ACQUIS",
      parentWorkId: provenanceParent,
    };
  }
  if (relation === "CONTINUE" && exhausted.length > 0 && !proposed) {
    // Refuse blind resume of a saturated envelope — pilot/Nora must fork or clarify.
    if (exhausted.length === 1 && works.filter((w) => w.status === "OPEN" || w.status === "RUNNING" || w.status === "SUSPENDED").length === 1) {
      return {
        forceNew: false,
        workId: null,
        reason: "EXHAUSTED_WORK_NEEDS_FORK_OR_CLARIFY",
        needsClarify: true,
      };
    }
  }

  if (relation === "CLARIFY") {
    return {
      forceNew: false,
      workId: null,
      reason: "SEMANTIC_CLARIFY_AWAIT",
      needsClarify: true,
    };
  }
  if (relation === "CONTINUE" && proposed) {
    const hit = eligibleWork(proposed);
    if (hit) {
      const saturated = saturatedResumeDecision({
        work: hit,
        priorWithAcquis,
        saturatedFloor,
        wantsDocumentProduction: wantsCreateDoc,
      });
      if (saturated) return saturated;
      return { workId: hit.id, forceNew: false, reason: "SEMANTIC_PROPOSED_WORK" };
    }
    return {
      forceNew: false,
      workId: null,
      reason: "SEMANTIC_PROPOSED_UNKNOWN",
      needsClarify: true,
    };
  }

  // C20: technical suspend resume only when Nora explicitly CONTINUEs.
  const segmentSuspended = works.filter(
    (w) =>
      w.status === "SUSPENDED" &&
      (w.interruptCause === "SEGMENT_INVOCATION_LIMIT" ||
        w.interruptCause === "PROCESS_OR_LEASE_INTERRUPT" ||
        (w.interruptCause ?? "").startsWith("SEGMENT")),
  );
  if (relation === "CONTINUE" && segmentSuspended.length === 1 && !proposed) {
    const hit = eligibleWork(segmentSuspended[0]!.id);
    if (!hit) {
      return {
        forceNew: false,
        workId: null,
        reason: "TECHNICAL_SUSPEND_INELIGIBLE",
        needsClarify: true,
      };
    }
    const saturated = saturatedResumeDecision({
      work: hit,
      priorWithAcquis,
      saturatedFloor,
      wantsDocumentProduction: wantsCreateDoc,
    });
    if (saturated) return saturated;
    return {
      workId: hit.id,
      forceNew: false,
      reason: "TECHNICAL_SUSPEND_RESUME",
    };
  }

  // C19: never deduce continuation from sole open presence without CONTINUE.
  const open = activeWorksEligibleForAttachmentResume(works, attachmentCtx) as CognitiveWorkRow[];
  if (relation === "CONTINUE") {
    if (proposed) {
      const hit = eligibleWork(proposed);
      if (hit) {
        const saturated = saturatedResumeDecision({
          work: hit,
          priorWithAcquis,
          saturatedFloor,
          wantsDocumentProduction: wantsCreateDoc,
        });
        if (saturated) return saturated;
        return { workId: hit.id, forceNew: false, reason: "SEMANTIC_CONTINUE_PROPOSED" };
      }
      return {
        forceNew: false,
        workId: null,
        reason: "SEMANTIC_CONTINUE_UNKNOWN_ID",
        needsClarify: true,
      };
    }
    if (open.length === 1) {
      const hit = open[0]!;
      const saturated = saturatedResumeDecision({
        work: hit,
        priorWithAcquis,
        saturatedFloor,
        wantsDocumentProduction: wantsCreateDoc,
      });
      if (saturated) return saturated;
      return { workId: hit.id, forceNew: false, reason: "SEMANTIC_CONTINUE_SINGLE" };
    }
    if (open.length > 1) {
      return {
        forceNew: false,
        workId: null,
        reason: "SEMANTIC_CONTINUE_AMBIGUOUS",
        needsClarify: true,
      };
    }
  }
  if (open.length > 1 && !proposed) {
    return {
      forceNew: false,
      workId: null,
      reason: "AMBIGUOUS_MULTI_OPEN",
      needsClarify: true,
    };
  }

  // Without structured relation, do not auto-attach to an open work.
  return { forceNew: true, reason: "NEW_OR_NEEDS_SEMANTIC_RELATION" };
}

/**
 * C22 — merge document production using structured mergeMode from Nora.
 * Exported for unit tests against the real owner function (not a copy).
 * Never derive SUPERSEDE from heading count or length alone.
 */
export function mergeDocumentProductionBody(input: {
  prevDoc: string;
  incoming: string;
  mergeMode?: "APPEND" | "CORRECT" | "SUPERSEDE" | null;
  workDisposition?: string | null;
  continueWork: boolean;
}): { contentMarkdown: string; appliedMode: "APPEND" | "CORRECT" | "SUPERSEDE" | "IDENTITY" } {
  const body = input.incoming.trim();
  const prev = (input.prevDoc ?? "").trim();
  if (!prev) return { contentMarkdown: body, appliedMode: "IDENTITY" };
  if (prev.includes(body) && body.length < prev.length) {
    return { contentMarkdown: prev, appliedMode: "IDENTITY" };
  }
  const explicit = input.mergeMode ?? null;
  // SUPERSEDE only when Nora declares it, or COMPLETE + explicit SUPERSEDE.
  if (explicit === "SUPERSEDE") {
    return { contentMarkdown: body, appliedMode: "SUPERSEDE" };
  }
  if (explicit === "CORRECT") {
    // Correction replaces prior body when disposition is COMPLETE; else append note.
    if (!input.continueWork || input.workDisposition === "COMPLETE") {
      return { contentMarkdown: body, appliedMode: "CORRECT" };
    }
    return {
      contentMarkdown: `${prev}\n\n<!-- correction -->\n\n${body}`.trim(),
      appliedMode: "CORRECT",
    };
  }
  // Default APPEND — mid-work continuity. Avoid duplicating identical prefix dumps.
  if (body.includes(prev.slice(0, Math.min(200, prev.length))) && body.length >= prev.length) {
    // Incoming already contains prior — treat as Nora-provided consolidated body only
    // when mergeMode SUPERSEDE was omitted but workDisposition COMPLETE *and*
    // qualification marked document as superseding via workDisposition alone is insufficient.
    // C22: stay APPEND unless explicit SUPERSEDE — keep prior + novel tail if any.
    if (body === prev) return { contentMarkdown: prev, appliedMode: "IDENTITY" };
  }
  if (prev.includes(body)) return { contentMarkdown: prev, appliedMode: "IDENTITY" };
  return {
    contentMarkdown: `${prev}\n\n${body}`.trim(),
    appliedMode: "APPEND",
  };
}

/**
 * Cognitive work continuity ≠ documentary production continuity.
 * A completed DOCUMENT body must not be concatenated into a later CREATE/REVISE
 * proposal in the same cognitive work. Mid-work IN_PROGRESS segments still APPEND.
 * Never inferred from heading count — driven by capability intents + prior status.
 */
export function resolveDocumentaryProductionBoundary(input: {
  previous: Pick<CognitiveProductionState, "kind" | "status" | "contentMarkdown"> | null | undefined;
  capabilityIds?: string[] | null;
  explicitMergeMode?: "APPEND" | "CORRECT" | "SUPERSEDE" | null;
}): { startNew: boolean; reason: string } {
  const prev = input.previous;
  const prevHasBody = Boolean(prev?.contentMarkdown?.trim());
  const prevClosedDoc =
    prev?.kind === "DOCUMENT" &&
    prevHasBody &&
    (prev.status === "COMPLETE" || prev.status === "PARTIAL" || prev.status === "FAILED");
  const caps = new Set((input.capabilityIds ?? []).map((c) => c.trim()).filter(Boolean));
  const isRevise = caps.has("d4.revise_document");
  const isCreate = caps.has("d4.create_document");
  if (input.explicitMergeMode === "SUPERSEDE" && prevHasBody) {
    return { startNew: true, reason: "EXPLICIT_SUPERSEDE" };
  }
  if (prevClosedDoc && isRevise) {
    return { startNew: true, reason: "REVISE_AFTER_PRIOR_DOCUMENT" };
  }
  if (prevClosedDoc && isCreate) {
    return { startNew: true, reason: "CREATE_AFTER_PRIOR_DOCUMENT" };
  }
  return { startNew: false, reason: "CONTINUE_SAME_PRODUCTION" };
}

export function documentProductionFromReply(
  work: CognitiveWorkRow,
  reply: NoraGenerateResult,
  segmentIndex: number,
  continueWork: boolean,
): CognitiveProductionState | undefined {
  const prevDoc =
    (work.production as CognitiveProductionState & { contentMarkdown?: string })
      .contentMarkdown ?? "";
  // Soft segment boundaries are conductor control messages — never document body.
  if (
    String(reply.streamingNotes || "").includes("TECHNICAL_SEGMENT_BOUNDARY") ||
    String(reply.streamingNotes || "").includes("SEGMENT_MAX_TURNS_BOUNDARY")
  ) {
    return work.production?.kind === "DOCUMENT" || work.production?.kind === "SYNTHESIS"
      ? { ...work.production, status: continueWork ? "IN_PROGRESS" : work.production.status }
      : undefined;
  }
  // C19: part ids are stable across invocations — never collide on local segmentIndex 0.
  const partId = `gen-${reply.generationId || `seg-${work.revision}-${segmentIndex}`}`;
  const appendPart = (
    parts: CognitiveProductionState["parts"],
    title: string,
    complete: boolean,
  ) => [...parts.filter((p) => p.id !== partId), { id: partId, title, complete }];

  if (reply.qualification && documentProposalIsolationReason(reply.qualification)) {
    // This turn does not adopt a documentary production. A previous production
    // stays where the conductor already stored it and is not rewritten here.
    return undefined;
  }
  const proposal = reply.qualification?.documentProposal;
  if (proposal?.contentMarkdown?.trim()) {
    const capabilityIds = (reply.qualification?.intents ?? [])
      .map((i) => String(i.capabilityId || ""))
      .filter((id) => id.length > 0);
    const boundary = resolveDocumentaryProductionBoundary({
      previous: work.production,
      capabilityIds,
      explicitMergeMode: proposal.mergeMode ?? null,
    });
    const mergeMode =
      proposal.mergeMode ??
      (boundary.startNew ? ("SUPERSEDE" as const) : null);
    const merged = mergeDocumentProductionBody({
      prevDoc: boundary.startNew ? "" : prevDoc,
      incoming: proposal.contentMarkdown,
      mergeMode,
      workDisposition: reply.qualification?.workDisposition ?? null,
      continueWork,
    });
    // Empty-prev merge reports IDENTITY; stamp SUPERSEDE when we intentionally
    // opened a new documentary production so C20 / observability stay honest.
    const appliedMode =
      boundary.startNew && merged.appliedMode === "IDENTITY"
        ? ("SUPERSEDE" as const)
        : merged.appliedMode;
    const partTitle =
      proposal.title || `document-part-${work.production.parts.length + 1}`;
    const parts = boundary.startNew
      ? [{ id: partId, title: partTitle, complete: !continueWork }]
      : appendPart(work.production.parts, partTitle, !continueWork);
    return {
      kind: "DOCUMENT",
      status: continueWork ? "IN_PROGRESS" : "COMPLETE",
      objectRef: boundary.startNew
        ? reply.generationId
        : work.production.objectRef || reply.generationId,
      parts,
      contentMarkdown: merged.contentMarkdown,
      limits: [
        `MERGE_MODE_${appliedMode}`,
        ...(boundary.startNew
          ? [`DOCUMENTARY_PRODUCTION_NEW:${boundary.reason}`]
          : [`DOCUMENTARY_PRODUCTION:${boundary.reason}`]),
      ],
    } as CognitiveProductionState;
  }
  // C19: Markdown fence is transport/legacy only — never authority that replaces
  // structured production. Preserve prior DOCUMENT on resume.
  const extracted = reply.content.match(/```sfia-document\b([\s\S]*?)```/i);
  if (extracted && !prevDoc) {
    return {
      kind: "DOCUMENT",
      status: continueWork ? "IN_PROGRESS" : "COMPLETE",
      objectRef: reply.generationId,
      parts: appendPart(
        work.production.parts,
        `document-part-${work.production.parts.length + 1}`,
        !continueWork,
      ),
      contentMarkdown: extracted[1]!.trim(),
      limits: ["MARKDOWN_FENCE_TRANSPORT_ONLY"],
    } as CognitiveProductionState;
  }
  if (work.production.kind === "DOCUMENT" && prevDoc) {
    return {
      ...work.production,
      status: continueWork ? "IN_PROGRESS" : work.production.status,
      parts: appendPart(
        work.production.parts,
        reply.generationId,
        !continueWork,
      ),
    };
  }
  // RB-30 — persist reply body as durable production so restitution / note reuse
  // can recover conclusions even when investigation.questions stayed empty.
  const replyBody = (reply.content || "").trim();
  return {
    kind: "REPLY",
    status: continueWork ? "IN_PROGRESS" : "COMPLETE",
    objectRef: reply.generationId,
    parts: appendPart(work.production.parts, reply.generationId, !continueWork),
    contentMarkdown: replyBody
      ? [prevDoc, replyBody].filter(Boolean).join("\n\n").trim()
      : prevDoc || null,
    limits: continueWork ? ["PRODUCTION_IN_PROGRESS"] : undefined,
  };
}

/**
 * Run Nora through the cognitive conductor for a product turn.
 */
export async function runNoraCognitiveTurn(
  input: NoraCognitiveTurnInput,
): Promise<NoraCognitiveTurnResult> {
  const segmentBox: { reply: NoraGenerateResult | null } = { reply: null };
  const generate = input.generateReply ?? generateNoraReply;

  // C19: expose candidate works so Nora can emit cognitiveWorkRelation / proposed id.
  const candidates = await listCognitiveWorksForPreparation({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
  });
  const attachmentResumeCtx = buildAttachmentResumeContext(candidates, {
    projectId: input.projectId,
    preparationId: input.preparationId,
  });
  const eligibleCatalogIds = new Set(
    filterWorksEligibleForAttachmentResume(candidates, attachmentResumeCtx).map((w) => w.id),
  );
  const probeCandidates = candidates.filter((w) => eligibleCatalogIds.has(w.id));
  const candidateLines =
    probeCandidates.length === 0
      ? ["Travaux cognitifs candidats: (aucun)"]
      : [
          "Travaux cognitifs candidats (serveur valide; ne pas inventer d'id):",
          ...probeCandidates.slice(0, 8).map(
            (w) =>
              `- ${w.id} status=${w.status} rev=${w.revision} obj=${(w.objective || "").slice(0, 120)}`,
          ),
        ];
  const candidateSnippet = [
    ...candidateLines,
    "Émettre cognitiveWorkRelation=CONTINUE|INDEPENDENT|CLARIFY|MATERIAL_CHANGE|UNRELATED et proposedCognitiveWorkId si rattachement.",
  ].join("\n");
  const probeCandidateSnippet = [
    ...candidateLines,
    ATTACHMENT_PROBE_CANDIDATE_CONTRACT,
  ].join("\n");

  let attachment: Awaited<ReturnType<typeof resolveCognitiveWorkAttachment>>;
  let probeReply: NoraGenerateResult | null = null;
  let probeConsumed = false;
  let attachmentProbeUsed = false;
  let attachmentQualProbeRan = false;

  // C19: when attachment is not forced/explicit, qualify first then resolve with structured fields.
  if (!input.workId && input.forceNewWork !== true) {
    attachmentQualProbeRan = true;
    if (input.conversationId && input.turnCommandId) {
      try {
        const { appendActivityEvent } = await import("./activity-projection");
        await appendActivityEvent({
          conversationId: input.conversationId,
          turnCommandId: input.turnCommandId,
          ownerPilotId: input.pilotId,
          generationId: null,
          phase: "nora.attachment.qualify",
          nature: "ANNOUNCED",
          status: "RUNNING",
          summary: "Détermination du rattachement du travail",
          detail: {
            kind: "TECHNICAL_PHASE",
            activityTitle: "Détermination du rattachement du travail",
          },
          ownerToken: input.toolScope?.activityContext?.ownerToken ?? null,
        });
      } catch {
        /* activity is observational */
      }
    }
    const probePolicy =
      input.policyOverride ??
      buildCognitivePolicy(input.userText, undefined, { profileHint: "analyse" });
    // A work is already open. This call only qualifies the attachment.
    // The following segment does the investigation once.
    const attachmentOnly = candidates.some(
      (work) =>
        work.status === "OPEN" ||
        work.status === "RUNNING" ||
        work.status === "SUSPENDED",
    );
    attachmentProbeUsed = attachmentOnly;
    const probePolicyUsed = attachmentOnly
      ? {
          ...probePolicy,
          toolAllowlist: [] as typeof probePolicy.toolAllowlist,
          budgets: { ...probePolicy.budgets, maxProviderCalls: 2 },
        }
      : probePolicy;
    probeReply = await generate({
      userText: input.userText,
      contextSnippets: [
        ...input.contextSnippets,
        attachmentOnly ? probeCandidateSnippet : candidateSnippet,
        "attachment=PENDING_SEMANTIC",
      ],
      knowledgeSnippets: input.knowledgeSnippets,
      pilotageSnippets: input.pilotageSnippets,
      ckiDelivery: input.ckiDelivery,
      toolScope: input.toolScope,
      policyOverride: probePolicyUsed,
      // Attachment probe only — never independent mission/tools before a claimed cognitive work.
      attachmentQualificationOnly: true,
      workResources: {
        inputTokens: 0,
        outputTokens: 0,
        segmentCalls: 0,
      },
      usageIdentity: {
        ownerPilotId: input.pilotId,
        preparationId: input.preparationId,
        projectId: input.projectId ?? null,
        conversationId: input.conversationId ?? null,
        turnId: input.turnCommandId ?? null,
      },
    });
    segmentBox.reply = probeReply;
    if (input.conversationId && input.turnCommandId) {
      try {
        const { appendActivityEvent } = await import("./activity-projection");
        const probeStatus = (probeReply?.status || "UNKNOWN").toUpperCase();
        await appendActivityEvent({
          conversationId: input.conversationId,
          turnCommandId: input.turnCommandId,
          ownerPilotId: input.pilotId,
          generationId: probeReply?.generationId ?? null,
          phase: "nora.attachment.qualify",
          nature: probeStatus === "COMPLETE" ? "COMPLETED" : "UNCERTAIN",
          status:
            probeStatus === "COMPLETE"
              ? "COMPLETED"
              : probeStatus === "INTERRUPTED"
                ? "FAILED"
                : "UNKNOWN",
          summary: "Détermination du rattachement du travail",
          detail: {
            kind: "TECHNICAL_PHASE",
            activityTitle: "Détermination du rattachement du travail",
          },
          ownerToken: input.toolScope?.activityContext?.ownerToken ?? null,
        });
      } catch {
        /* activity is observational */
      }
    }
    // An unavailable qualification stops here. A discovered URL does not
    // turn that failure into a business work or a second generation.
    const openWorks = activeWorksEligibleForAttachmentResume(candidates, attachmentResumeCtx);
    if (attachmentProbeUsed && isTechnicalQualificationFailure(probeReply)) {
      const qualification = attachmentLimitQualification({
        userText: input.userText,
        works: openWorks,
        catalogWorks: candidates,
        projectId: input.projectId,
        preparationId: input.preparationId,
        kind: "technical",
      });
      const technicalStatus =
        probeReply.status === "FAILED" ||
        probeReply.status === "INTERRUPTED" ||
        probeReply.status === "UNKNOWN"
          ? probeReply.status
          : "UNKNOWN";
      if (technicalStatus === "INTERRUPTED") qualification.continueChoices = [];
      return {
        ...probeReply,
        content: qualification.replyDraft,
        status: technicalStatus,
        toolCallsObserved: 0,
        observedToolSources: [],
        qualification,
        attachmentRecoveryEligible: technicalStatus !== "INTERRUPTED",
        conductor: {
          workId: "",
          revision: 0,
          segmentsRun: 0,
          resumed: false,
          suspended: false,
          suspendReason: null,
          investigation: {
            ...createEmptyInvestigation(input.userText),
            remainingWork: ["ATTACHMENT_TECHNICAL"],
          },
          production: { kind: "REPLY", status: "PARTIAL", parts: [] },
        },
      };
    }
    if (isTechnicalQualificationFailure(probeReply)) {
      return {
        ...probeReply,
        conductor: {
          workId: "",
          revision: 0,
          segmentsRun: 0,
          resumed: false,
          suspended: false,
          suspendReason: null,
          investigation: createEmptyInvestigation(input.userText),
          production: { kind: "REPLY", status: "FAILED", parts: [] },
        },
      };
    } else {
      attachment = await resolveCognitiveWorkAttachment({
        pilotId: input.pilotId,
        preparationId: input.preparationId,
        projectId: input.projectId,
        workId: input.workId,
        forceNewWork: input.forceNewWork,
        userText: input.userText,
        qualification: probeReply.qualification,
      });
    }
  } else {
    attachment = await resolveCognitiveWorkAttachment({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      projectId: input.projectId,
      workId: input.workId,
      forceNewWork: input.forceNewWork,
      userText: input.userText,
    });
  }

  // Ambiguous attachment is a technical state and a set of choices.
  // Studio does not write the question, and does not call the turn complete.
  if (attachment.needsClarify) {
    const qualification = attachmentLimitQualification({
      userText: input.userText,
      works: activeWorksEligibleForAttachmentResume(candidates, attachmentResumeCtx),
      catalogWorks: candidates,
      projectId: input.projectId,
      preparationId: input.preparationId,
      kind: "clarify",
    });
    const basePolicy = buildCognitivePolicy(input.userText, undefined, {
      profileHint: "analyse",
    });
    const shell: NoraGenerateResult = probeReply ?? {
      content: "",
      status: "UNKNOWN",
      generationId: `clarify-${input.turnCommandId ?? input.preparationId}`,
      mode: "deterministic-fixture",
      policy: basePolicy,
      modelRequested: basePolicy.modelRequested,
      modelApplied: null,
      effortRequested: basePolicy.effortRequested,
      effortApplied: null,
      attempts: [],
      toolCallsObserved: 0,
      d4CharsReturned: 0,
      observedToolSources: [],
      qualification,
    };
    return {
      ...shell,
      content: qualification.replyDraft,
      status: "UNKNOWN",
      streamingNotes: "ATTACHMENT_CLARIFY",
      toolCallsObserved: 0,
      observedToolSources: [],
      qualification,
      attachmentRecoveryEligible: true,
      conductor: {
        workId: "",
        revision: 0,
        segmentsRun: 0,
        resumed: false,
        suspended: false,
        suspendReason: "ATTACHMENT_CLARIFY",
        investigation: {
          ...createEmptyInvestigation(input.userText),
          remainingWork: ["CLARIFY_COGNITIVE_WORK_ATTACHMENT"],
        },
        production: { kind: "NONE", status: "IDLE", parts: [] },
      },
    };
  }

  // A.4 / B.7 — after attachment probe, narrow journal listing to Nora-preferred ids for
  // conductor segments (probe already ran with the pre-turn bounded listing).
  let conductorKnowledgeSnippets = [...(input.knowledgeSnippets ?? [])];
  const probeQual = probeReply?.qualification;
  if (probeQual?.status === "QUALIFIED") {
    const hints = extractKnowledgeSelectionHints(probeQual);
    const hintCount =
      hints.acquisIds.length + hints.openPointIds.length + hints.subjectIds.length;
    if (hintCount > 0) {
      try {
        const { selectRelevantKnowledgeContext } = await import(
          "@/domains/knowledge/service"
        );
        const hinted = await selectRelevantKnowledgeContext(
          input.pilotId,
          input.preparationId,
          input.userText,
          {
            projectId: input.projectId ?? null,
            preferredAcquisIds: hints.acquisIds,
            preferredOpenPointIds: hints.openPointIds,
            preferredSubjectIds: hints.subjectIds,
            limit: 8,
          },
        );
        const { auxiliary } = partitionKnowledgeSnippets(conductorKnowledgeSnippets);
        conductorKnowledgeSnippets = [...hinted.snippets, ...auxiliary];
      } catch {
        /* keep pre-turn bounded listing */
      }
    }
  }

  // Adaptive local segment budget — technical per-invocation cap, not global envelope.
  // A — profile / breadth from structured qualification only (never keyword "50"/exhausti).
  const semanticProfile =
    probeReply?.qualification?.cognitiveProfileHint ??
    (probeReply?.qualification?.investigationMode === "EXHAUSTIVE" ||
    probeReply?.qualification?.investigationMode === "OPEN"
      ? "investigation"
      : undefined);
  const defaultLocalSegments = (() => {
    if (input.maxSegmentsThisInvocation != null) return input.maxSegmentsThisInvocation;
    const seed = input.objective ?? input.userText;
    const hint =
      semanticProfile ?? buildCognitivePolicy(seed).profile;
    if (hint === "investigation") return 40;
    if (hint === "analyse") return 12;
    return 3;
  })();

  const probeProposal = {
    modelId: probeReply?.qualification?.proposedCognitiveModel ?? null,
    effort: probeReply?.qualification?.proposedCognitiveEffort ?? null,
  };
  const probeHeld = {
    modelId: probeReply?.modelRequested ?? null,
    effort: probeReply?.effortRequested ?? null,
  };
  const seededFromProbe =
    probeReply?.qualification?.workDisposition === "CONTINUE"
      ? resolveContinuityCognitivePolicy({
          seed: input.objective ?? input.userText,
          proposal: probeProposal,
          held: probeHeld,
        })
      : null;
  const proposalRefused = seededFromProbe?.reasonCodes.includes(
    "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
  );
  const seededChangesCouple =
    seededFromProbe != null &&
    (seededFromProbe.modelRequested !== probeHeld.modelId ||
      seededFromProbe.effortRequested !== probeHeld.effort);
  // A refused proposal stays the segment policy so Studio suspends it.
  // Comparing only the resolved couple would hide the refusal behind Luna.
  const seededPolicy =
    proposalRefused || seededChangesCouple ? seededFromProbe : null;

  const runConductorOnce = (workId: string | null | undefined, forceNew: boolean) =>
    runCognitiveConductor({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
    projectId: input.projectId,
    conversationId: input.conversationId,
    objective: input.objective ?? input.userText.slice(0, 2000),
    expectedOutcome: input.expectedOutcome,
    workId,
    forceNewWork: forceNew,
    parentWorkId: attachment.parentWorkId,
    turnCommandId: input.turnCommandId,
    maxSegmentsThisInvocation: defaultLocalSegments,
    resolvePolicy: (work, segmentIndex) => {
      const seed =
        work.state.intentSummary ||
        work.objective ||
        input.userText;
      const hint =
        work.state.profileHint ||
        semanticProfile;
      const reevalActive = (work.resources.limits ?? []).includes("REEVAL_THRESHOLD_1M");
      const restitutionPhase =
        reevalActive ||
        work.state.sufficiency === "SUFFICIENT" ||
        (work.resources.limits ?? []).includes("RESTITUTION_PHASE");
      // S3 — qualification proposal → admission → hold/change for next segment.
      // policyOverride forces the first segment only; continuity still admits later.
      const proposal = {
        modelId: work.state.proposedCognitiveModel ?? null,
        effort: work.state.proposedCognitiveEffort ?? null,
      };
      const held = {
        modelId: work.resources.modelRequested ?? null,
        effort: work.resources.effortRequested ?? null,
      };
      const asEffortHint = (
        value: string | null | undefined,
        fallback: "low" | "medium" | "high",
      ): "low" | "medium" | "high" | "none" | "xhigh" | "max" => {
        const v = (value || "").trim();
        if (
          v === "none" ||
          v === "low" ||
          v === "medium" ||
          v === "high" ||
          v === "xhigh" ||
          v === "max"
        ) {
          return v;
        }
        return fallback;
      };
      let base =
        segmentIndex === 0 && input.policyOverride
          ? input.policyOverride
          : segmentIndex === 0 && seededPolicy
            ? seededPolicy
          : restitutionPhase
            ? resolveContinuityCognitivePolicy({
                seed,
                profileHint: hint === "simple" ? "simple" : "analyse",
                effortHint: asEffortHint(proposal.effort || held.effort, "medium"),
                proposal,
                held,
              })
            : segmentIndex > 0 && hint === "investigation"
              ? resolveContinuityCognitivePolicy({
                  seed,
                  profileHint: "investigation",
                  effortHint: asEffortHint(proposal.effort || held.effort, "medium"),
                  proposal,
                  held,
                })
              : hint === "simple"
                ? resolveContinuityCognitivePolicy({
                    seed,
                    profileHint: "simple",
                    effortHint: asEffortHint(proposal.effort || held.effort, "medium"),
                    proposal,
                    held,
                  })
                : resolveContinuityCognitivePolicy({
                    seed,
                    profileHint: hint,
                    proposal,
                    held,
                  });
      if (restitutionPhase && !proposal.effort && !held.effort) {
        base = {
          ...base,
          reasonCodes: [
            ...base.reasonCodes,
            "TECHNICAL_EFFORT_DEFAULT_MEDIUM_RESTITUTION",
          ],
        };
      }
      if (reevalActive) {
        base = {
          ...base,
          reasonCodes: [...base.reasonCodes, "STRATEGY_REEVAL_1M"],
        };
      }
      // A2 — reallocate per-segment tool chars from remaining global headroom.
      const used =
        (work.resources.inputTokens ?? 0) + (work.resources.outputTokens ?? 0);
      const scaled = scaleSegmentCharBudget({
        baseChars: base.budgets.maxD4CharsReturned,
        usedTokens: used,
      });
      if (scaled.chars !== base.budgets.maxD4CharsReturned) {
        base = {
          ...base,
          budgets: { ...base.budgets, maxD4CharsReturned: scaled.chars },
          reasonCodes: [...base.reasonCodes, scaled.reasonCode],
        };
      }
      return base;
    },
    runSegment: async ({
      work,
      segmentIndex,
      policy,
      priorQualification,
      segmentIntent,
      resume,
    }) => {
      const qualificationSourceRevision = resume.qualificationSourceRevision;
      // Compact acquis whenever prior checkpoint material exists — including
      // segmentIndex 0 of an auto-continued invocation (same work, new lease).
      // Fresh creates start at revision 1 with empty state — that is NOT prior acquis
      // (MP-09/S08: must reuse probe qualification so D5/D6 intents are not lost to
      // a continuation-suffixed fixture miss).
      const hasPriorAcquis =
        work.state.sources.length > 0 ||
        (work.state.conclusions?.length ?? 0) > 0 ||
        work.state.remainingWork.length > 0 ||
        work.revision > 1;
      // B4 — new envelope from prior acquis: inject parent checkpoint context once.
      let parentAcquisBlock = "";
      if (
        attachment.parentWorkId &&
        segmentIndex === 0 &&
        !hasPriorAcquis &&
        attachment.parentWorkId !== work.id
      ) {
        try {
          const parent = await getCognitiveWork({
            pilotId: input.pilotId,
            workId: attachment.parentWorkId,
          });
          if (
            parent.preparationId === input.preparationId &&
            (!input.projectId ||
              !parent.projectId ||
              parent.projectId === input.projectId)
          ) {
            parentAcquisBlock = [
              `[Acquis du travail parent ${parent.id} — réutiliser, ne pas tout relire]`,
              formatInvestigationContinuationContext(parent.state, { maxChars: 6500 }),
            ].join("\n");
          }
        } catch {
          parentAcquisBlock = "";
        }
      }
      const useContinuation = segmentIndex > 0 || hasPriorAcquis || Boolean(parentAcquisBlock);
      const acquisBlock = hasPriorAcquis
        ? formatInvestigationContinuationContext(work.state)
        : parentAcquisBlock;
      // B2 — next unresolved perimeter keys (canonical full path, never basename).
      const resolvedKeys = new Set(
        work.state.sources
          .filter((s) =>
            ["CONSULTED", "VERIFIED", "DENIED"].includes(s.coverage),
          )
          .map((s) => canonicalSourcePathKey(s.ref))
          .filter(Boolean),
      );
      const perimeterKeys =
        work.state.inventoryKeys && work.state.inventoryKeys.length > 0
          ? work.state.inventoryKeys
          : [
              ...input.userText.matchAll(
                /(?:^|\n)\s*([^\n]+?\.(?:md|txt|ts|tsx|js|jsx|json|yml|yaml|sql|prisma|mjs|cjs))\s*(?=\n|$)/gi,
              ),
            ].map((m) => canonicalSourcePathKey(m[1]!.trim()));
      const uniqueNext = perimeterKeys
        .filter((k) => k.length > 2 && !resolvedKeys.has(k))
        .slice(0, 12);
      const resolved = inventoryResolvedCount(work.state);
      const reevalActive = (work.resources.limits ?? []).includes(
        "REEVAL_THRESHOLD_1M",
      );
      const sufficiencyHit =
        work.state.sufficiency === "SUFFICIENT" ||
        (segmentBox.reply?.qualification?.investigationSufficiency ===
          "SUFFICIENT");
      const continuationHint = !useContinuation
        ? ""
        : [
              "",
              sufficiencyHit || reevalActive
                ? "[Phase de restitution — consolider et livrer; ne pas relancer une investigation complète]"
                : "[Continuation du même travail cognitif — segment suivant]",
              `workId=${work.id} revision=${work.revision}`,
              `Objectif: ${work.objective}`,
              work.state.intentSummary
                ? `Intention consolidée: ${work.state.intentSummary}`
                : null,
              work.state.desiredOutcome
                ? `Résultat attendu: ${work.state.desiredOutcome}`
                : null,
              work.state.remainingWork.length
                ? `Travail restant précis: ${work.state.remainingWork.join("; ")}`
                : null,
              work.state.questions
                .filter((q) => q.status !== "ANSWERED")
                .map((q) => `Q[${q.importance}]: ${q.text}`)
                .join("\n") || null,
              work.state.constraints.length
                ? `Contraintes: ${work.state.constraints.join("; ")}`
                : null,
              work.state.inventoryTotal != null
                ? `Couverture périmètre: ${resolved}/${work.state.inventoryTotal} (consultées=${work.state.inventoryExamined ?? 0}, partielles=${work.state.inventoryPartial ?? 0}, refus=${work.state.inventoryDenied ?? 0})`
                : null,
              !sufficiencyHit && uniqueNext.length > 0
                ? `Prochaines sources à examiner (chemins complets): ${uniqueNext.join("; ")}`
                : null,
              segmentIntent === "reevaluate"
                ? "Consigne: la génération précédente n'a pas produit de qualification structurée admissible. replyDraft doit être une chaîne non vide. Juge l'objectif à partir des acquis déjà obtenus. N'invente ni objectif ni question déterminante. workDisposition=COMPLETE si le résultat demandé est établi, CONTINUE seulement si un travail accessible reste, AWAIT_PILOT seulement si le Pilote doit arbitrer, SUSPEND si le travail est bloqué."
                : sufficiencyHit
                ? "Consigne: investigation suffisante — produire la synthèse finale avec références et limites; workDisposition=COMPLETE."
                : reevalActive
                  ? "Consigne: seuil 1M — réévaluer la stratégie; approfondir uniquement le travail restant utile ou restituer; workDisposition=COMPLETE si suffisant."
                  : "Consigne: ne pas relire les sources déjà CONSULTED ou VERIFIED. Une source découverte n'est pas une lecture. Restitue si le résultat demandé est établi; complète seulement ce qui reste utile.",
              work.state.sources.some(
                (source) => source.kind === "WEB" && source.coverage === "DISCOVERED",
              ) &&
              !work.state.sources.some(
                (source) =>
                  source.kind === "WEB" &&
                  (source.coverage === "CONSULTED" ||
                    source.coverage === "PARTIAL" ||
                    source.coverage === "VERIFIED"),
              )
                ? "Consigne web: une URL découverte n'est pas lue et n'oblige pas une ouverture. Ouvre-la seulement si elle sert l'objectif; sinon restitue à partir de ce qui a été consulté."
                : null,
              acquisBlock || null,
            ]
              .filter(Boolean)
              .join("\n");

      // Public URLs typed by the Pilote this turn may be opened explicitly.
      // Ordinary search does not consult a catalog or create a HumanDecision.
      const webRegistry = {
        topics: {} as Record<string, string>,
        exactQueries: [] as string[],
        facts: [] as string[],
        limits: [] as string[],
        pilotProvidedUrls: extractPilotProvidedPublicUrls(input.userText),
      };
      const pendingWebProposals: string[] = [];
      const d6BindingByQuery = new Map<string, string>();
      let reply: NoraGenerateResult;
      // S2 — refused explicit proposal without compatible hold: do not silently emit
      // on an unrelated operational default as if cognitively admitted.
      if (
        policy.reasonCodes.includes(
          "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
        )
      ) {
        const refusedModel =
          work.state.proposedCognitiveModel ?? policy.modelRequested;
        const refusedEffort =
          work.state.proposedCognitiveEffort ?? policy.effortRequested;
        const suspendReplyText = buildResourceContinuitySuspendMessage(
          refusedModel,
          refusedEffort,
        );
        const suspendQualification = unavailableQualification(
          "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
        );
        if (input.conversationId && input.turnCommandId) {
          try {
            const { appendActivityEvent } = await import("./activity-projection");
            await appendActivityEvent({
              conversationId: input.conversationId,
              turnCommandId: input.turnCommandId,
              ownerPilotId: input.pilotId,
              phase: "allocation.refusal",
              nature: "OBSERVED",
              status: "LIMITED",
              summary: `Allocation refusée ${refusedModel}`,
              detail: {
                version: 1,
                workId: work.id,
                actor: "STUDIO",
                proposedModel: work.state.proposedCognitiveModel ?? null,
                proposedEffort: work.state.proposedCognitiveEffort ?? null,
                admittedModel: null,
                reasonCodes: ["RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION"],
                disposition: "REFUSED",
              },
            });
          } catch {
            /* a missed refusal fact must not start a provider call */
          }
        }
        segmentBox.reply = {
          content: suspendReplyText,
          status: "INTERRUPTED",
          generationId: `suspend_${work.id}`,
          mode: "deterministic-fixture",
          policy,
          modelRequested: refusedModel,
          modelApplied: null,
          effortRequested: refusedEffort,
          effortApplied: null,
          attempts: [],
          toolCallsObserved: 0,
          d4CharsReturned: 0,
          observedToolSources: [],
          qualification: suspendQualification,
        };
        return {
          replyText: suspendReplyText,
          qualification: suspendQualification,
          investigation: {
            ...work.state,
            proposedCognitiveModel: null,
            proposedCognitiveEffort: null,
            remainingWork: [
              ...work.state.remainingWork,
              `Allocation refusée sans substitution silencieuse: ${refusedModel}@${refusedEffort}`,
            ].slice(0, 12),
            contractReady: false,
            contractReadyBlockedReason:
              "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
          },
          generationId: null,
          continueWork: false,
          resourcesDelta: {
            limits: [
              "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
              "PROVIDER_NOT_CONTACTED",
            ],
          },
        };
      }
      let replyUsesDurableIncorporation = false;
      let probeCarry = carryUnconsumedProbeResources({
        workInputTokens: work.resources.inputTokens ?? 0,
        workOutputTokens: work.resources.outputTokens ?? 0,
        workSegmentCalls: work.resources.segmentCalls ?? 0,
        probeContacted: false,
        probeConsumed: true,
        probeInputTokens: null,
        probeOutputTokens: null,
      });
      if (
        probeReply &&
        segmentIndex === 0 &&
        !probeConsumed &&
        !hasPriorAcquis &&
        !attachmentProbeUsed &&
        !attachmentQualProbeRan &&
        !seededPolicy
      ) {
        probeConsumed = true;
        reply = probeReply;
        try {
          await attributeConsumedProbeUsage({
            generationId: probeReply.generationId,
            ownerPilotId: input.pilotId,
            preparationId: input.preparationId,
            projectId: input.projectId ?? null,
            conversationId: input.conversationId ?? null,
            turnId: input.turnCommandId ?? null,
            cognitiveWorkId: work.id,
            segmentIndex: work.resources.segmentCalls ?? 0,
          });
        } catch {
          /* a missed attribution must not cancel the consumed reply */
        }
      } else {
        // FinOps / reallocation trace: use work-level ordinal (segmentCalls), not the
        // per-invocation local segmentIndex which resets to 0 on each product turn.
        const workSegmentOrdinal = work.resources.segmentCalls ?? 0;
        const probeCarriesIntoWork =
          probeReply != null &&
          (!attachmentQualProbeRan || qualProbeUsageCarriesIntoWork(probeReply));
        const probeUsage =
          probeCarriesIntoWork && probeReply != null
            ? usageFromReply(probeReply)
            : null;
        probeCarry = carryUnconsumedProbeResources({
          workInputTokens: work.resources.inputTokens ?? 0,
          workOutputTokens: work.resources.outputTokens ?? 0,
          workSegmentCalls: work.resources.segmentCalls ?? 0,
          probeContacted:
            probeCarriesIntoWork && probeReply?.mode === "openai-agents-sdk-live",
          probeConsumed: false,
          probeInputTokens: probeUsage?.inputTokens ?? null,
          probeOutputTokens: probeUsage?.outputTokens ?? null,
        });
        const knowledgeForSegment = resolveContinuationKnowledgeSnippets(
          conductorKnowledgeSnippets,
          { useContinuation, hasPriorAcquis },
        );
        const recentContext = resolveContinuationContextSnippets(input.contextSnippets, {
          useContinuation,
          hasPriorAcquis,
          keepRecentThread: segmentIndex === 0,
        });
        if (input.conversationId && input.turnCommandId) {
          try {
            const { appendActivityEvent } = await import("./activity-projection");
            await appendActivityEvent({
              conversationId: input.conversationId,
              turnCommandId: input.turnCommandId,
              ownerPilotId: input.pilotId,
              phase: "allocation.admission",
              nature: "OBSERVED",
              status: "COMPLETED",
              summary: `Allocation admise ${policy.modelRequested}`,
              detail: {
                version: 1,
                workId: work.id,
                actor: "STUDIO",
                proposedModel: work.state.proposedCognitiveModel ?? null,
                proposedEffort: work.state.proposedCognitiveEffort ?? null,
                admittedModel: policy.modelRequested,
                admittedEffort: policy.effortRequested,
                reasonCodes: policy.reasonCodes.slice(-8),
              },
            });
          } catch {
            /* allocation fact must not block the invocation */
          }
        }
        reply = await generate({
          priorSourceObservations: work.state.sources,
          userText: !useContinuation
              ? input.userText
              : `${input.userText}${continuationHint}`,
          contextSnippets: [
            ...recentContext,
            candidateSnippet,
            ...(useContinuation
              ? [
                  `Checkpoint cognitif ${work.id} r${work.revision}`,
                  hasPriorAcquis ? "" : work.state.intentSummary || "",
                  `attachment=${attachment.reason}`,
                ].filter(Boolean)
              : [`attachment=${attachment.reason}`]),
            ...(webRegistry.limits.length
              ? [`publicWebRegistry=${webRegistry.limits.join(",")}`]
              : []),
            `allocationTrace=prev:${work.resources.modelRequested ?? "none"}@${work.resources.effortRequested ?? "none"};proposed:${work.state.proposedCognitiveModel ?? "none"}@${work.state.proposedCognitiveEffort ?? "none"};admitted:${policy.modelRequested}@${policy.effortRequested};codes:${policy.reasonCodes.slice(-8).join("|")}`,
          ],
          knowledgeSnippets: knowledgeForSegment,
          pilotageSnippets: input.pilotageSnippets,
          ckiDelivery: input.ckiDelivery,
          onProvisionalChunk: input.onProvisionalChunk,
          toolScope: input.toolScope,
          policyOverride: policy,
          cognitiveWorkId: work.id,
          segmentIndex: workSegmentOrdinal,
          workResources: {
            inputTokens: probeCarry.inputTokens,
            outputTokens: probeCarry.outputTokens,
            segmentCalls: probeCarry.segmentCalls,
            unknownUnreconciled:
              probeCarry.unknownUnreconciled ||
              usageReconciliationFlags(work.resources).unknownUnreconciled,
            partialUnreconciled:
              probeCarry.partialUnreconciled ||
              usageReconciliationFlags(work.resources).partialUnreconciled,
            emissionHolds: work.resources.emissionHolds,
          },
          durableEmission: work.ownerToken
            ? {
                pilotId: input.pilotId,
                workId: work.id,
                ownerToken: work.ownerToken,
              }
            : null,
          continuityStudio: buildStudioContinuityFromWork(
            work,
            {
              maxTokens: cognitiveEnvelopeLimits().maxTokens,
              maxSegments: cognitiveEnvelopeLimits().maxSegments,
              reserveForRestitution: 12_000,
              // Business rights: conductor already claimed work for this pilot;
              // fencing alone is insufficient — rightsOk requires explicit true.
              rightsOk: Boolean(work.ownerToken) && Boolean(work.ownerPilotId),
            },
            { checkpointRevision: work.revision },
          ),
          continuityChain: null,
          publicWebRegistry: {
            topics: webRegistry.topics,
            exactQueries: webRegistry.exactQueries,
            facts: webRegistry.facts,
            pilotProvidedUrls: webRegistry.pilotProvidedUrls,
            pendingProposals: pendingWebProposals,
            exactQueryDecisionIds: Object.fromEntries(d6BindingByQuery),
          },
          attestedPublicWebUrls: work.state.sources
            .filter(
              (source) =>
                source.kind === "WEB" &&
                Boolean(source.ref) &&
                (source.coverage === "DISCOVERED" ||
                  source.coverage === "CONSULTED" ||
                  source.coverage === "PARTIAL" ||
                  source.coverage === "VERIFIED"),
            )
            .map((source) => source.ref),
        });
      }
      segmentBox.reply = reply;
      // substituted-accounting stubs carry probe+segment totals on the work;
      // native adapter + frontier settlement incorporate the segment separately.
      if (work.ownerToken) {
        replyUsesDurableIncorporation =
          reply.usage?.provenance !== "substituted-accounting";
      }
      const appliedModel = (reply.modelApplied || "").trim();
      if (
        appliedModel &&
        appliedModel !== "UNVERIFIED" &&
        input.conversationId &&
        input.turnCommandId
      ) {
        try {
          const { appendActivityEvent } = await import("./activity-projection");
          await appendActivityEvent({
            conversationId: input.conversationId,
            turnCommandId: input.turnCommandId,
            ownerPilotId: input.pilotId,
            generationId: reply.generationId,
            phase: "allocation.applied",
            nature: "OBSERVED",
            status: "COMPLETED",
            summary: `Modèle rapporté par le fournisseur ${appliedModel}`,
            detail: {
              version: 1,
              workId: work.id,
              actor: "STUDIO",
              modelApplied: appliedModel,
              admittedModel: policy.modelRequested,
              admittedEffort: policy.effortRequested,
              invocationId: reply.generationId,
            },
            ownerToken: input.toolScope?.activityContext?.ownerToken ?? null,
          });
        } catch {
          /* applied-model fact must not block the invocation */
        }
      }
      const observedProposal = reply.qualification?.proposedCognitiveModel ?? null;
      const observedEffort = reply.qualification?.proposedCognitiveEffort ?? null;
      if ((observedProposal || observedEffort) && input.conversationId && input.turnCommandId) {
        try {
          const { appendActivityEvent } = await import("./activity-projection");
          await appendActivityEvent({
            conversationId: input.conversationId,
            turnCommandId: input.turnCommandId,
            ownerPilotId: input.pilotId,
            generationId: reply.generationId,
            phase: "allocation.proposal",
            nature: "OBSERVED",
            status: "COMPLETED",
            summary: `Proposition d'allocation ${observedProposal ?? "même modèle"} ${observedEffort ?? ""}`.trim(),
            detail: {
              version: 1,
              workId: work.id,
              actor: "NORA",
              proposedModel: observedProposal,
              proposedEffort: observedEffort,
            },
          });
        } catch {
          /* a missed proposal fact stays recoverable from this turn's qualification */
        }
      }
      const investigation = mergeInvestigationFromReply(
        work.state.intentSummary
          ? work.state
          : createEmptyInvestigation(input.userText),
        reply,
        input.userText,
      );
      // Persist registered public WEB provenance on investigation for next segments.
      investigation.registeredPublicTopics = {
        ...(investigation.registeredPublicTopics ?? {}),
        ...webRegistry.topics,
      };
      investigation.authorizedExactWebQueries = [
        ...new Set([
          ...(investigation.authorizedExactWebQueries ?? []),
          ...webRegistry.exactQueries,
        ]),
      ];
      const nextBindings = [
        ...(investigation.authorizedExactWebQueryBindings ?? []),
      ];
      for (const q of webRegistry.exactQueries) {
        const decisionId = d6BindingByQuery.get(q.toLowerCase());
        if (!decisionId) continue;
        if (nextBindings.some((b) => b.decisionId === decisionId)) continue;
        nextBindings.push({ query: q, decisionId });
      }
      investigation.authorizedExactWebQueryBindings = nextBindings;
      // Option B — retain staged proposals; drop those now exact-authorized.
      const authorizedSet = new Set(
        (investigation.authorizedExactWebQueries ?? []).map((q) =>
          q.replace(/\s+/g, " ").trim().toLowerCase(),
        ),
      );
      investigation.pendingPublicWebProposals = [
        ...new Set(pendingWebProposals),
      ].filter(
        (q) =>
          !authorizedSet.has(q.replace(/\s+/g, " ").trim().toLowerCase()),
      );
      investigation.registeredPublicFacts = [
        ...new Set([
          ...(investigation.registeredPublicFacts ?? []),
          ...webRegistry.facts,
        ]),
      ];
      // Stamp filiation on investigation for READY/DRAFT consumers.
      investigation.cognitiveWorkId = work.id;
      investigation.cognitiveRevision = work.revision;
      const technicalBoundary = String(reply.streamingNotes || "").includes(
        "TECHNICAL_SEGMENT_BOUNDARY",
      );
      const technicalFailure =
        !technicalBoundary && isTechnicalQualificationFailure(reply);
      const boundaryAction = technicalBoundary
        ? continueAfterTechnicalBoundary(investigation, priorQualification, {
            workId: work.id,
            // The revision is the one that produced the qualification.
            // The current work revision is not reused as a fabricated provenance.
            boundToThisWork:
              priorQualification != null &&
              qualificationSourceRevision != null &&
              (qualificationSourceRevision === work.revision ||
                qualificationSourceRevision === work.state.cognitiveRevision),
            sourceRevision: priorQualification ? qualificationSourceRevision : null,
            persistedInterrupt: priorQualification
              ? null
              : resume.interruptLiftedByPilot
                ? null
                : resume.interruptBeforeClaim ?? work.interruptCause,
            interruptLiftedByPilot: resume.interruptLiftedByPilot,
          })
        : null;
      // A CONTINUE alone does not open another segment. A proposal that changes
      // the admitted couple does: the next segment runs on that resource before
      // the remaining work, still inside this invocation.
      const proposedModel = reply.qualification?.proposedCognitiveModel ?? null;
      const proposedEffort = reply.qualification?.proposedCognitiveEffort ?? null;
      const nextCouple = resolveContinuityCognitivePolicy({
        seed: work.objective || input.userText,
        proposal: { modelId: proposedModel, effort: proposedEffort },
        held: {
          modelId: policy.modelRequested,
          effort: policy.effortRequested,
        },
      });
      const admittedChange =
        !nextCouple.reasonCodes.includes(
          "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
        ) &&
        (nextCouple.modelRequested !== policy.modelRequested ||
          nextCouple.effortRequested !== policy.effortRequested);
      // CONTINUE keeps the work open. Only an admitted resource change opens
      // another segment. The Runner already held the tool loop.
      const workContinues =
        !technicalFailure &&
        !technicalBoundary &&
        reply.qualification?.workDisposition === "CONTINUE";
      const continueWork = workContinues && admittedChange;
      const usage = usageFromReply(reply);
      const remainder = segmentTokenRemainder({
        replyUsesDurableIncorporation,
        replyInputTokens: usage.inputTokens,
        replyOutputTokens: usage.outputTokens,
        probeAddedInputTokens: probeCarry.addedInputTokens,
        probeAddedOutputTokens: probeCarry.addedOutputTokens,
      });
      const production = documentProductionFromReply(
        work,
        reply,
        segmentIndex,
        workContinues,
      );
      return {
        replyText: reply.content,
        qualification: technicalBoundary ? null : reply.qualification,
        investigation,
        generationId: reply.generationId,
        continueWork,
        boundaryAction,
        technicalFailure,
        technicalBoundary,
        resourcesDelta: {
          inputTokens: remainder.inputTokens,
          outputTokens: remainder.outputTokens,
          reasoningTokens: usage.reasoningTokens,
          // cachedInputTokens in limits only — do not double-count in token budget
          cacheTokens: usage.cachedInputTokens,
          modelRequested: reply.modelRequested,
          modelApplied: reply.modelApplied,
          effortRequested: reply.effortRequested,
          effortApplied: reply.effortApplied,
          webCalls: reply.toolOperations
            ? reply.toolOperations.webSearch +
              reply.toolOperations.webOpen +
              reply.toolOperations.webRead
            : undefined,
          usageReconciliation: probeCarry.unknownUnreconciled
            ? "UNRECONCILED"
            : replyUsesDurableIncorporation
              ? undefined
              : nextUsageReconciliation(
                  undefined,
                  usage.inputTokens,
                  usage.outputTokens,
                ),
          limits: [
            ...(continueWork ? ["RESOURCE_CHANGE_CONTINUATION"] : []),
            ...(probeCarry.unknownUnreconciled || probeCarry.partialUnreconciled
              ? ["COGNITIVE_USAGE_UNRECONCILED"]
              : []),
            ...(usage.inputTokens == null ? ["USAGE_TOKENS_UNKNOWN"] : []),
            ...(usage.reasoningTokens == null
              ? ["REASONING_TOKENS_UNVERIFIED"]
              : []),
            ...(usage.cachedInputTokens == null
              ? ["CACHED_INPUT_TOKENS_UNVERIFIED"]
              : [`CACHED_INPUT_TOKENS:${usage.cachedInputTokens}`]),
            ...(usage.providerRequests != null
              ? [`PROVIDER_REQUESTS:${usage.providerRequests}`]
              : ["PROVIDER_REQUESTS_UNVERIFIED"]),
            ...(reply.usage?.provenance
              ? [`USAGE_PROVENANCE:${reply.usage.provenance}`]
              : []),
          ],
        },
        production,
      };
    },
  });

  // B3 — server-side auto-continue across local SEGMENT_INVOCATION_LIMIT without
  // requiring a new Pilote message. Same work identity; cumulative resources preserved.
  const conductor: ConductorRunResult = await runConductorOnce(
    attachment.workId,
    attachment.forceNew,
  );

  const lastReply = segmentBox.reply;
  if (!lastReply) {
    throw new Error("CONDUCTOR_NO_SEGMENT");
  }

  // C17: align lifecycle — suspended conductor must not claim COMPLETE reply.
  const alignedStatus: NoraGenerateResult["status"] = conductor.suspended
    ? "INTERRUPTED"
    : lastReply.status;

  let content = conductor.replyText || lastReply.content;
  const visibleQualification = conductor.qualification ?? lastReply.qualification;
  if (!content.trim()) {
    const draft = visibleQualification?.replyDraft?.trim() ?? "";
    if (draft) content = draft;
  }
  if (conductor.suspended) {
    if (
      conductor.suspendReason ===
        "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION" &&
      conductor.replyText.trim().length > 0
    ) {
      // S2 — explicit refusal/restitution; do not bury under generic partial template.
      content = conductor.replyText;
    } else if (!content.trim()) {
      content = "";
    }
  }

  const noBusinessProseExpected =
    conductor.suspended ||
    visibleQualification?.status === "NEEDS_CLARIFICATION" ||
    visibleQualification?.status === "UNAVAILABLE" ||
    visibleQualification?.workDisposition === "AWAIT_PILOT" ||
    visibleQualification?.workDisposition === "SUSPEND" ||
    alignedStatus === "INTERRUPTED" ||
    alignedStatus === "FAILED" ||
    alignedStatus === "UNKNOWN";
  const publishedStatus: NoraGenerateResult["status"] =
    alignedStatus === "COMPLETE" && !content.trim() && !noBusinessProseExpected
      ? "UNKNOWN"
      : alignedStatus;

  const reply: NoraGenerateResult = {
    ...lastReply,
    content,
    qualification: visibleQualification,
    status: publishedStatus,
  };

  return {
    ...reply,
    conductor: {
      workId: conductor.work.id,
      revision: conductor.work.revision,
      segmentsRun: conductor.segmentsRun,
      resumed: conductor.resumed,
      suspended: conductor.suspended,
      suspendReason: conductor.suspendReason,
      investigation: {
        ...conductor.investigation,
        cognitiveWorkId: conductor.work.id,
        cognitiveRevision: conductor.work.revision,
      },
      production: conductor.production,
    },
  };
}
