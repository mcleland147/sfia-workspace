/**
 * Adaptive D3 cognitive conductor (Option B) — one or more provider segments
 * for the same cognitive work. Reuses OpenAI Agents SDK via nora-adapter.
 * No second cognitive engine. No lexical depth routing.
 */

import {
  buildCognitivePolicy,
  type CognitivePolicy,
} from "./cognitive-policy";
import {
  accumulateResources,
  checkpointCognitiveWork,
  durableUnsettledTokens,
  evaluateGlobalResourceEnvelope,
  getCognitiveWork,
  heartbeatCognitiveWork,
  openOrResumeCognitiveWork,
  releaseCognitiveWorkLease,
  type CognitiveProductionState,
  type CognitiveResources,
  type CognitiveWorkRow,
} from "./cognitive-work";
import {
  evaluateContractReadiness,
  isSyntheticTechnicalQuestion,
  neutralizeSyntheticTechnicalQuestions,
  normalizeConclusionKey,
  type InvestigationState,
} from "./investigation-state";
import type { NoraTurnQualification } from "./semantic-qualification";
import {
  resolveCognitiveWorkTerminalStatus,
  restoreWorkAfterTechnicalFailure,
} from "./cognitive-conductor-terminal";

/**
 * Useful progress toward the objective.
 * A discovered URL, an inventory counter, a reformulated conclusion, or the
 * historical technical marker does not reset stagnation by itself.
 * Reading, verifying, or resolving a real question does.
 */
function collapseNearDuplicateKeys(keys: string[]): string[] {
  const kept: string[] = [];
  for (const key of [...keys].filter(Boolean).sort((a, b) => b.length - a.length)) {
    if (key.length >= 40 && kept.some((existing) => existing.includes(key) || key.includes(existing))) {
      continue;
    }
    kept.push(key);
  }
  return kept.sort();
}

export function cognitiveProgressFingerprint(state: InvestigationState): string {
  // DENIED and a rewritten remaining-work list are activity, not acquisition.
  // A new OPEN question does not reset stagnation; resolving one does.
  // PARTIAL stays: a partial reading can be a real acquisition. A stream of
  // distinct partial URLs is a consultation-strategy limit owned by lot B.
  const usefulCoverage = new Set(["CONSULTED", "VERIFIED", "PARTIAL", "CONTRADICTORY", "STALE"]);
  const sources = state.sources
    .filter((s) => usefulCoverage.has(s.coverage))
    .map(
      (s) =>
        `${s.kind}:${s.ref}:${s.coverage}:${s.historicalCoverage ?? ""}:${s.versionOrSha ?? ""}:${[...(s.ranges ?? [])].sort().join(",")}`,
    )
    .sort()
    .join("|");
  const conclusions = collapseNearDuplicateKeys(
    (state.conclusions ?? []).map(normalizeConclusionKey),
  ).join("|");
  const questions = state.questions
    .filter(
      (q) =>
        !isSyntheticTechnicalQuestion(q.id) &&
        (q.status === "ANSWERED" || q.status === "BLOCKED"),
    )
    .map((q) => `${q.id}:${q.status}:${normalizeConclusionKey(q.answerSummary ?? "")}`)
    .sort()
    .join("|");
  const contradictions = (state.contradictions ?? [])
    .map((c) => normalizeConclusionKey(`${c.a} ${c.b} ${c.detail}`))
    .filter(Boolean)
    .sort()
    .join("|");
  return `${sources}#${conclusions}#${questions}#${contradictions}`;
}

export type ConductorSegmentResult = {
  replyText: string;
  qualification: NoraTurnQualification | null;
  investigation: InvestigationState;
  generationId?: string | null;
  resourcesDelta: Partial<CognitiveResources>;
  /** Semantic signal: more read-only work remains useful. */
  continueWork: boolean;
  /** How a technical boundary should be treated. Absent on an ordinary segment. */
  boundaryAction?: "continue" | "reevaluate" | "hold" | "stop" | null;
  /** Provider or schema failure. Not an independent objective and not a success. */
  technicalFailure?: boolean;
  /**
   * SDK turn cap, invalid structured output, or generation interrupt.
   * Acquis are checkpointed. Continuation uses the previous real qualification.
   */
  technicalBoundary?: boolean;
  production?: Partial<CognitiveProductionState>;
};

export type ConductorRunInput = {
  pilotId: string;
  preparationId: string;
  projectId?: string | null;
  conversationId?: string | null;
  objective: string;
  expectedOutcome?: string;
  workId?: string | null;
  forceNewWork?: boolean;
  /** B4 — provenance when forceNew reuses prior acquis. */
  parentWorkId?: string | null;
  turnCommandId?: string | null;
  ownerTokenTurn?: string | null;
  /** Execute one provider segment; conductor decides whether to continue. */
  runSegment: (ctx: {
    work: CognitiveWorkRow;
    segmentIndex: number;
    policy: CognitivePolicy;
    priorQualification?: NoraTurnQualification | null;
    segmentIntent?: "continue" | "reevaluate";
    resume: {
      interruptBeforeClaim: string | null;
      /** This invocation is a new Pilot act, so a prior human wait does not block it. */
      interruptLiftedByPilot: boolean;
      /** Revision that produced the in-memory qualification. Never the latest claim revision. */
      qualificationSourceRevision: number | null;
    };
  }) => Promise<ConductorSegmentResult>;
  /** Optional semantic policy resolver — must not use message length. */
  resolvePolicy?: (work: CognitiveWorkRow, segmentIndex: number) => CognitivePolicy;
  maxSegmentsThisInvocation?: number;
  /**
   * False for an autonomous retry. A non-empty objective is a Pilot act.
   * Omitted means: a non-empty objective lifts a prior human wait.
   */
  pilotAct?: boolean;
};

export type ConductorRunResult = {
  work: CognitiveWorkRow;
  ownerToken: string;
  resumed: boolean;
  segmentsRun: number;
  replyText: string;
  qualification: NoraTurnQualification | null;
  investigation: InvestigationState;
  suspended: boolean;
  suspendReason: string | null;
  production: CognitiveProductionState;
};

/**
 * Run adaptive conductor for one user-facing invocation.
 * May execute several segments until done, suspended, or local max reached.
 * Global resource counters accumulate across segments and invocations.
 */
export async function runCognitiveConductor(
  input: ConductorRunInput,
): Promise<ConductorRunResult> {
  let priorStatus: string | null = null;
  let priorInterrupt: string | null = null;
  if (input.workId && input.forceNewWork !== true) {
    try {
      const existing = await getCognitiveWork({
        pilotId: input.pilotId,
        workId: input.workId,
      });
      priorStatus = existing.status;
      priorInterrupt = existing.interruptCause;
    } catch {
      priorStatus = null;
      priorInterrupt = null;
    }
  }
  const opened = await openOrResumeCognitiveWork({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
    projectId: input.projectId,
    conversationId: input.conversationId,
    objective: input.objective,
    expectedOutcome: input.expectedOutcome,
    workId: input.workId,
    forceNew: input.forceNewWork,
    parentWorkId: input.parentWorkId,
  });

  let work = opened.work;
  const ownerToken = opened.ownerToken;
  const pilotAct = input.pilotAct ?? Boolean(input.objective?.trim());
  const interruptLiftedByPilot =
    pilotAct && opened.resumed && priorInterrupt === "AWAIT_PILOT";
  let qualificationSourceRevision: number | null = null;
  let revision = work.revision;
  let resources: CognitiveResources = { ...work.resources };
  let uncheckpointedRemainder = { inputTokens: 0, outputTokens: 0 };
  let production: CognitiveProductionState = { ...work.production };
  let investigation = evaluateContractReadiness(
    neutralizeSyntheticTechnicalQuestions(work.state),
  );
  // A new Pilot turn reassesses the current message. Sufficiency from the
  // previous completed turn must not freeze this turn in restitution or stop
  // a bounded reevaluation after a technical boundary.
  if (opened.resumed && pilotAct && investigation.sufficiency === "SUFFICIENT") {
    investigation = { ...investigation, sufficiency: "UNKNOWN" };
    work = { ...work, state: { ...work.state, sufficiency: "UNKNOWN" } };
  }
  let replyText = "";
  let qualification: NoraTurnQualification | null = null;
  let suspended = false;
  let reevaluationUsed = false;
  let segmentIntent: "continue" | "reevaluate" = "continue";
  let technicalFailure = false;
  let failedGenerationId: string | null = null;
  let suspendReason: string | null = null;
  let segmentsRun = 0;

  // C21 — functional activity: investigation engaged (ANNOUNCED ≠ OBSERVED).
  if (input.conversationId && input.turnCommandId) {
    try {
      const { appendActivityEvent } = await import("./activity-projection");
      const objective = (input.objective || work.objective || "").trim();
      const objectiveLabel = objective
        ? objective.length > 140
          ? `${objective.slice(0, 137)}…`
          : objective
        : null;
      await appendActivityEvent({
        conversationId: input.conversationId,
        turnCommandId: input.turnCommandId,
        ownerPilotId: input.pilotId,
        phase: "nora.investigation.engaged",
        nature: "ANNOUNCED",
        status: "RUNNING",
        summary: opened.resumed
          ? objectiveLabel
            ? `Reprise — ${objectiveLabel}`
            : "Reprise du travail cognitif en cours"
          : objectiveLabel
            ? `Investigation — ${objectiveLabel}`
            : "Investigation engagée",
        detail: {
          workId: work.id,
          revision: work.revision,
          resumed: opened.resumed,
          objective: objectiveLabel,
        },
        sourceRef: work.id,
        ownerToken,
      });
      if (objectiveLabel) {
        await appendActivityEvent({
          conversationId: input.conversationId,
          turnCommandId: input.turnCommandId,
          ownerPilotId: input.pilotId,
          phase: "nora.objective",
          nature: "ANNOUNCED",
          status: "RUNNING",
          summary: objectiveLabel,
          detail: { objective: objectiveLabel, workId: work.id },
          sourceRef: work.id,
          ownerToken,
        });
      }
    } catch {
      /* activity must not fail the conductor */
    }
  }

  const maxLocal = Math.max(1, input.maxSegmentsThisInvocation ?? 3);
  let reevaluationNoted = false;
  /** D4 — once set, next segment may consume the restitution reserve (no further investigation). */
  let restitutionPhase = (resources.limits ?? []).includes("RESTITUTION_PHASE");

  for (let i = 0; i < maxLocal; i++) {
    // Preventive check with restitution reserve + projected next-segment cost.
    // Soft stop before another heavy segment; hard stop when already at/over ceiling.
    // D4 — restitution phase may spend the reserve (reserveForRestitution: 0).
    const usedBefore =
      (resources.inputTokens ?? 0) + (resources.outputTokens ?? 0);
    const projectedNext =
      i === 0 && usedBefore === 0
        ? 0
        : restitutionPhase
          ? Math.min(24_000, Math.max(8_000, Math.floor(usedBefore * 0.04) || 12_000))
          : Math.min(60_000, Math.max(20_000, Math.floor(usedBefore * 0.12) || 30_000));
    const envelope = evaluateGlobalResourceEnvelope(resources, process.env, {
      reserveForRestitution: i === 0 || restitutionPhase ? 0 : 24_000,
      projectedNextSegmentTokens: i === 0 ? 0 : projectedNext,
    });
    if (!envelope.ok) {
      // Soft stop with acquis → enter restitution once instead of discarding the reserve.
      const hasAcquis =
        investigation.sources.some((s) =>
          ["CONSULTED", "VERIFIED", "PARTIAL"].includes(s.coverage),
        ) || (investigation.conclusions?.length ?? 0) > 0;
      if (
        envelope.softStop &&
        !restitutionPhase &&
        hasAcquis &&
        i < maxLocal
      ) {
        restitutionPhase = true;
        resources = {
          ...resources,
          limits: [
            ...(resources.limits ?? []).filter((l) => l !== "RESTITUTION_PHASE"),
            "RESTITUTION_PHASE",
          ].slice(-40),
        };
        investigation = {
          ...investigation,
          remainingWork: [
            ...investigation.remainingWork.filter(
              (w) => !/restitution|synthèse finale/i.test(w),
            ),
            "Restitution — produire la synthèse finale avec références et limites explicites",
          ].slice(0, 12),
        };
        // Retry this iteration under restitution accounting.
        i -= 1;
        continue;
      }
      suspended = true;
      suspendReason = envelope.reason ?? "GLOBAL_BUDGET_EXHAUSTED";
      investigation = {
        ...investigation,
        sufficiency: "BUDGET_EXHAUSTED",
        contractReady: false,
        contractReadyBlockedReason: suspendReason,
      };
      break;
    }
    if (envelope.reevaluationNeeded && !reevaluationNoted) {
      reevaluationNoted = true;
      // D5 — 1M threshold changes strategy (restitution / narrower continue), not only text.
      restitutionPhase = true;
      investigation = {
        ...investigation,
        remainingWork: [
          ...investigation.remainingWork.filter((w) => !/réévaluation/i.test(w)),
          "Réévaluation stratégique 1M — restreindre aux questions ouvertes déterminantes ou restituer",
        ].slice(0, 12),
      };
      resources = {
        ...resources,
        limits: [
          ...(resources.limits ?? []),
          "REEVAL_THRESHOLD_1M",
          "RESTITUTION_PHASE",
        ].slice(-40),
      };
    }

    const { campaignHttpSlotsRemaining } = await import(
      "./provider-emission-frontier"
    );
    const httpSlots = campaignHttpSlotsRemaining();
    const hasReadings = investigation.sources.some((s) =>
      ["CONSULTED", "VERIFIED", "PARTIAL"].includes(s.coverage),
    );
    if (
      Number.isFinite(httpSlots) &&
      httpSlots <= 2 &&
      hasReadings &&
      !restitutionPhase
    ) {
      restitutionPhase = true;
      resources = {
        ...resources,
        limits: [
          ...(resources.limits ?? []).filter((l) => l !== "RESTITUTION_PHASE"),
          "RESTITUTION_PHASE",
        ].slice(-40),
      };
    }
    if (Number.isFinite(httpSlots) && httpSlots === 0 && hasReadings) {
      suspended = true;
      suspendReason = "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED";
      break;
    }

    const policy =
      input.resolvePolicy?.(work, i) ??
      buildCognitivePolicy(work.objective || input.objective);

    const leaseHeld = await heartbeatCognitiveWork({ workId: work.id, ownerToken });
    if (!leaseHeld) {
      suspended = true;
      suspendReason = "COGNITIVE_LEASE_LOST";
      break;
    }

    const started = Date.now();
    const intentForThis = segmentIntent;
    segmentIntent = "continue";
    const segment = await input.runSegment({
      work,
      segmentIndex: i,
      policy,
      priorQualification: qualification,
      segmentIntent: intentForThis,
      resume: {
        interruptBeforeClaim: priorInterrupt,
        interruptLiftedByPilot,
        qualificationSourceRevision,
      },
    });
    segmentsRun += 1;

    const tokenRemainder = {
      inputTokens: Math.max(0, segment.resourcesDelta?.inputTokens ?? 0),
      outputTokens: Math.max(0, segment.resourcesDelta?.outputTokens ?? 0),
    };
    uncheckpointedRemainder = tokenRemainder;
    const persistedNow = await getCognitiveWork({
      pilotId: input.pilotId,
      workId: work.id,
    });
    const { inputTokens: remainderInput, outputTokens: remainderOutput, ...metadataDelta } =
      segment.resourcesDelta ?? {};
    void remainderInput;
    void remainderOutput;
    const persistedLimits = new Set(persistedNow.resources.limits ?? []);
    const carriedLimits = [
      ...(persistedNow.resources.limits ?? []),
      ...(resources.limits ?? []).filter((limit) => !persistedLimits.has(limit)),
    ];
    resources = accumulateResources(
      { ...persistedNow.resources, limits: carriedLimits },
      {
      ...metadataDelta,
      segmentCalls: 1,
      durationMs: Date.now() - started,
    });
    const envelopeView = {
      ...resources,
      inputTokens:
        (persistedNow.resources.inputTokens ?? 0) +
        tokenRemainder.inputTokens +
        durableUnsettledTokens(persistedNow.resources),
      outputTokens: (persistedNow.resources.outputTokens ?? 0) + tokenRemainder.outputTokens,
    };
    const afterSegment = evaluateGlobalResourceEnvelope(envelopeView, process.env, {
      reserveForRestitution: 12_000,
      projectedNextSegmentTokens: 0,
    });
    if (afterSegment.reevaluationNeeded && !reevaluationNoted) {
      reevaluationNoted = true;
      resources = {
        ...resources,
        limits: [
          ...(resources.limits ?? []).filter((limit) => limit !== "REEVAL_THRESHOLD_1M"),
          "REEVAL_THRESHOLD_1M",
        ].slice(-40),
      };
    }
    if (segment.technicalFailure) {
      technicalFailure = true;
      failedGenerationId = segment.generationId ?? null;
      replyText = segment.replyText || replyText;
      qualification = segment.qualification ?? qualification;
      break;
    }
    investigation = evaluateContractReadiness(segment.investigation);
    replyText = segment.replyText || replyText;
    if (segment.qualification) qualificationSourceRevision = revision;
    qualification = segment.qualification ?? qualification;
    let continueThis = segment.continueWork;
    if (segment.technicalBoundary && segment.boundaryAction === "reevaluate") {
      if (reevaluationUsed) continueThis = false;
      else {
        // A schema/output boundary is not a completed segment. One bounded
        // reevaluation may restate a valid qualification from acquis already held.
        continueThis = true;
        segmentIntent = "reevaluate";
      }
      reevaluationUsed = true;
    }
    if (segment.technicalBoundary && segment.boundaryAction === "continue") {
      continueThis = true;
    }
    if (
      segment.technicalBoundary &&
      (segment.boundaryAction === "hold" || segment.boundaryAction === "stop")
    ) {
      continueThis = false;
    }
    if (segment.production) {
      production = {
        ...production,
        ...segment.production,
        parts: segment.production.parts ?? production.parts,
      };
    }

    // S2 — refused resource proposal without silent substitution → honest SUSPEND.
    const resourceSuspend = (segment.resourcesDelta?.limits ?? []).includes(
      "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
    );
    if (resourceSuspend) {
      suspended = true;
      suspendReason = "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION";
    }

    work = await checkpointCognitiveWork({
      pilotId: input.pilotId,
      workId: work.id,
      ownerToken,
      expectedRevision: revision,
      cause: resourceSuspend
        ? "BUDGET"
        : continueThis
          ? "SEGMENT_CONTINUE"
          : "SEGMENT_COMPLETE",
      state: investigation,
      resources,
      tokenRemainder,
      production,
      status: resourceSuspend ? "SUSPENDED" : "RUNNING",
      interruptCause: resourceSuspend ? suspendReason : null,
      turnCommandId: input.turnCommandId,
      generationId: segment.generationId,
      objective: investigation.intentSummary || work.objective,
      expectedOutcome: investigation.desiredOutcome || work.expectedOutcome,
    });
    revision = work.revision;
    resources = work.resources;
    uncheckpointedRemainder = { inputTokens: 0, outputTokens: 0 };

    // RB-15/22 — segment progress as métier activity (not raw SDK dump).
    if (input.conversationId && input.turnCommandId) {
      try {
        const { appendActivityEvent } = await import("./activity-projection");
        const readCount = investigation.sources.filter(
          (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
        ).length;
        const partialCount = investigation.sources.filter(
          (s) => s.coverage === "PARTIAL",
        ).length;
        const consulted = readCount;
        const discovered = investigation.sources.filter(
          (s) => s.coverage === "DISCOVERED",
        ).length;
        const inventoryTotal =
          typeof investigation.inventoryTotal === "number"
            ? investigation.inventoryTotal
            : null;
        const progressSummary = continueThis
          ? consulted > 0
            ? inventoryTotal != null && inventoryTotal > 0
              ? `Approfondissement — ${consulted}/${inventoryTotal} sources examinées`
              : `Approfondissement — ${readCount} lecture${readCount > 1 ? "s" : ""}${partialCount ? `, ${partialCount} partielle${partialCount > 1 ? "s" : ""}` : ""}${discovered ? ` · ${discovered} découverte${discovered > 1 ? "s" : ""}` : ""}`
            : `Approfondissement du travail — segment ${segmentsRun}`
          : consulted > 0
            ? inventoryTotal != null && inventoryTotal > 0
              ? `Consolidation — ${consulted}/${inventoryTotal} sources couvertes`
              : `Consolidation — ${consulted} source${consulted > 1 ? "s" : ""} exploitée${consulted > 1 ? "s" : ""}`
            : "Consolidation de la réponse";
        await appendActivityEvent({
          conversationId: input.conversationId,
          turnCommandId: input.turnCommandId,
          ownerPilotId: input.pilotId,
          phase: "nora.investigation",
          nature: continueThis ? "OBSERVED" : "COMPLETED",
          status: continueThis ? "RUNNING" : "COMPLETED",
          summary: progressSummary,
          detail: {
            workId: work.id,
            segmentIndex: i,
            segmentsRun,
            consulted,
            discovered,
            inventoryTotal,
            objective: (investigation.intentSummary || work.objective || "").slice(0, 140),
          },
          sourceRef: work.id,
          ownerToken,
        });
      } catch {
        /* observational */
      }
    }

    if (
      segment.technicalBoundary &&
      !continueThis &&
      segment.boundaryAction !== "hold"
    ) {
      const sufficient =
        investigation.sufficiency === "SUFFICIENT" ||
        qualification?.investigationSufficiency === "SUFFICIENT";
      if (qualification?.workDisposition !== "COMPLETE" && !sufficient) {
        suspended = true;
        suspendReason = "TECHNICAL_SEGMENT_BOUNDARY";
      }
    }

    if (!continueThis || resourceSuspend) {
      break;
    }

    // continueThis is the effective continuation: resource change, or one
    // bounded technical-boundary continue/reevaluate. A discovered URL or a
    // progress fingerprint does not open another segment.
    const boundaryOpensNextSegment =
      segment.technicalBoundary === true &&
      continueThis &&
      (segment.boundaryAction === "reevaluate" || segment.boundaryAction === "continue");
    const againNow = evaluateGlobalResourceEnvelope(resources, process.env, {
      reserveForRestitution: restitutionPhase ? 0 : 24_000,
      projectedNextSegmentTokens: restitutionPhase
        ? Math.min(
            24_000,
            Math.max(
              8_000,
              Math.floor(
                ((resources.inputTokens ?? 0) + (resources.outputTokens ?? 0)) * 0.04,
              ) || 12_000,
            ),
          )
        : Math.min(
            60_000,
            Math.max(
              20_000,
              Math.floor(
                ((resources.inputTokens ?? 0) + (resources.outputTokens ?? 0)) * 0.12,
              ) || 30_000,
            ),
          ),
    });
    if (!againNow.ok) {
      const hasAcquisAfter =
        investigation.sources.some((s) =>
          ["CONSULTED", "VERIFIED", "PARTIAL"].includes(s.coverage),
        ) || (investigation.conclusions?.length ?? 0) > 0;
      if (againNow.softStop && !restitutionPhase && hasAcquisAfter && i < maxLocal - 1) {
        restitutionPhase = true;
        resources = {
          ...resources,
          limits: [
            ...(resources.limits ?? []).filter((l) => l !== "RESTITUTION_PHASE"),
            "RESTITUTION_PHASE",
          ].slice(-40),
        };
        continue;
      }
      suspended = true;
      suspendReason = againNow.reason ?? "GLOBAL_BUDGET_EXHAUSTED";
      break;
    }
    // RESOURCE_CHANGE_CONTINUATION only asks for the next admission. It is not
    // itself an admission: the next segment admits, refuses, or holds. A bare
    // CONTINUE stops here. A technical boundary already decided by
    // continueAfterTechnicalBoundary uses the same loop, without a second engine.
    if (
      !boundaryOpensNextSegment &&
      !(segment.resourcesDelta?.limits ?? []).includes(
        "RESOURCE_CHANGE_CONTINUATION",
      )
    ) {
      break;
    }
  }

  // C17: only a real global envelope exhaustion poisons sufficiency as BUDGET_EXHAUSTED.
  // SEGMENT_INVOCATION_LIMIT is a technical local cap — suspend honestly, stay resumable,
  // and never block later READY as if the global budget were spent.
  const isGlobalBudget =
    Boolean(suspendReason) &&
    (suspendReason === "GLOBAL_BUDGET_EXHAUSTED" ||
      suspendReason === "GLOBAL_SEGMENT_BUDGET_EXHAUSTED" ||
      suspendReason === "GLOBAL_TOKEN_BUDGET_EXHAUSTED" ||
      (suspendReason?.startsWith("GLOBAL_") === true &&
        suspendReason.includes("BUDGET")));
  if (suspended && isGlobalBudget) {
    investigation = {
      ...investigation,
      sufficiency: "BUDGET_EXHAUSTED",
      contractReady: false,
      contractReadyBlockedReason: suspendReason,
    };
  } else if (suspended && suspendReason === "SEGMENT_INVOCATION_LIMIT") {
    investigation = {
      ...investigation,
      sufficiency:
        investigation.sufficiency === "BUDGET_EXHAUSTED"
          ? "UNKNOWN"
          : investigation.sufficiency,
      contractReady: false,
      contractReadyBlockedReason: suspendReason,
    };
  } else if (!suspended && investigation.sufficiency === "BUDGET_EXHAUSTED") {
    // Resume completed after a prior false budget poison (segment cap) — re-evaluate.
    investigation = evaluateContractReadiness({
      ...investigation,
      sufficiency: "UNKNOWN",
      contractReadyBlockedReason: null,
    });
  }


  if (technicalFailure) {
    const restored = restoreWorkAfterTechnicalFailure({
      status: priorStatus,
      interruptCause: priorInterrupt,
      createdThisTurn: !opened.resumed,
    });
    // Persist engaged resources on the existing checkpoint path.
    // The business state stays the last validated one: the failed qualification is not capitalised.
    work = await checkpointCognitiveWork({
      pilotId: input.pilotId,
      workId: work.id,
      ownerToken,
      expectedRevision: revision,
      cause: "TECHNICAL_FAILURE_RESOURCES",
      state: work.state,
      resources,
      tokenRemainder: uncheckpointedRemainder,
      production: work.production,
      status: "RUNNING",
      interruptCause: restored.interruptCause,
      turnCommandId: input.turnCommandId,
      generationId: failedGenerationId,
    });
    revision = work.revision;
    resources = work.resources;
    await releaseCognitiveWorkLease({
      workId: work.id,
      ownerToken,
      status: restored.status,
      interruptCause: restored.interruptCause,
    });
    return {
      work: {
        ...work,
        status: restored.status,
        interruptCause: restored.interruptCause,
        ownerToken: null,
        leaseUntil: null,
        resources,
        production: work.production,
        state: work.state,
      },
      ownerToken,
      resumed: opened.resumed,
      segmentsRun,
      replyText,
      qualification,
      investigation: work.state,
      suspended: false,
      suspendReason: null,
      production,
    };
  }

  const {
    status: terminalStatus,
    awaitPilot,
    interruptCause: pilotInterrupt,
  } = resolveCognitiveWorkTerminalStatus({
    suspended,
    production,
    qualification,
    investigation,
  });
  const terminalInterrupt = suspendReason ?? pilotInterrupt;

  if (suspendReason === "COGNITIVE_LEASE_LOST") {
    return {
      work: { ...work, status: "SUSPENDED", resources, production, state: investigation },
      ownerToken,
      resumed: opened.resumed,
      segmentsRun,
      replyText,
      qualification,
      investigation,
      suspended: true,
      suspendReason,
      production,
    };
  }

  // Persist terminal investigation while ownership still holds (READY reads this state).
  work = await checkpointCognitiveWork({
    pilotId: input.pilotId,
    workId: work.id,
    ownerToken,
    expectedRevision: revision,
    // E2-REL-02 — CONTINUE is autonomous continuation, not AWAIT_PILOT.
    cause: suspended
      ? suspendReason === "TECHNICAL_SEGMENT_BOUNDARY"
        ? "TECHNICAL_SEGMENT_BOUNDARY"
        : suspendReason === "COGNITIVE_LEASE_LOST"
          ? "COGNITIVE_LEASE_LOST"
          : "BUDGET"
      : pilotInterrupt === "CONTINUE"
        ? "CONTINUE"
        : awaitPilot
          ? "AWAIT_PILOT"
          : "SEGMENT_COMPLETE",
    state: investigation,
    resources,
    production,
    status: terminalStatus === "COMPLETE" ? "COMPLETE" : terminalStatus === "OPEN" ? "OPEN" : "SUSPENDED",
    interruptCause: terminalInterrupt,
    turnCommandId: input.turnCommandId,
  });
  revision = work.revision;
  resources = work.resources;

  await releaseCognitiveWorkLease({
    workId: work.id,
    ownerToken,
    status: terminalStatus,
    interruptCause: terminalInterrupt,
  });

  return {
    work: { ...work, status: terminalStatus, resources, production, state: investigation },
    ownerToken,
    resumed: opened.resumed,
    segmentsRun,
    replyText,
    qualification,
    investigation,
    suspended,
    suspendReason,
    production,
  };
}
