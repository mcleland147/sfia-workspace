import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  effectAttempts,
  cognitiveWorks,
  governanceRestrictions,
  humanDecisions,
  projects,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { insertHumanDecision } from "@/domains/decisions/service";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { assertCurrentCursorAuthority } from "./cursor-authority";
import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
import {
  acknowledgeLiveActivities,
  assertLiveCursorIdentityReady,
  dispatchCursorRun,
  liveActivityBufferSaturated,
  observeLiveCursorRun,
  peekLiveActivities,
  readLocalSdkStoreObservation,
  resolveCursorAdapterMode,
  stopCursorRun,
} from "./cursor-sdk-adapter";
import { complementReplayActivities, type MappedActivity } from "./realization-activity";
import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./cursor-pre-effect";
import { isClaimActive, readClaim, releaseClaim, writeClaimInto } from "./claim-lease";
import { contractStatusAdmitsExecution } from "./contract-execution-admission";
import { continuityTestHooks, lockRealization } from "./realization-continuity";
import {
  executionRefusalRecorded,
  mergeAttemptProjection,
  observationFacts,
  restitutionCollectionConcluded,
  type AttemptObservation,
} from "./attempt-observation";
import { restrictIncomingContent } from "./handoff-integrity";
import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES, canonicalGitHubRepository } from "./restitution-format";
import { sdkOriginalFromAdapterText } from "./triple-restitution";
import { instructionFingerprint, transmissionFingerprint } from "./technical-contract-fingerprint";
import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "./technical-contract";
import { resolveCursorWorkspace } from "./workspace-resolver";
import type { CursorExecutionPlan, CursorLiveProjection } from "./types";

async function assertProject(pilotId: string, projectId: string) {
  const p = (
    await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (!p) throw new StudioError("NOT_FOUND", "Projet introuvable");
}

function effectObservationMode(
  planMode: "SCRIPTED" | "LIVE",
  limits: string[] | undefined,
): "SCRIPTED" | "LIVE" | "SUBSTITUTE" {
  if (limits?.includes("LIVE_SDK")) return "LIVE";
  if (planMode === "LIVE" || limits?.includes("LIVE_PATH_SUBSTITUTED")) return "SUBSTITUTE";
  return "SCRIPTED";
}

function parseLive(resultJson: string | null | undefined): CursorLiveProjection {
  try {
    return JSON.parse(resultJson || "{}") as CursorLiveProjection;
  } catch {
    return {};
  }
}

async function mergeLockedProjection(
  attemptId: string,
  patch: Partial<CursorLiveProjection>,
  options?: { status?: string; skipIfTerminal?: boolean },
): Promise<{ status: string; live: CursorLiveProjection } | null> {
  return db.transaction(async (tx) => {
    const row = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, attemptId))
        .for("update")
        .limit(1)
    )[0];
    if (!row) return null;
    const current = parseLive(row.resultJson);
    const established =
      current.terminalStatus === "finished" ||
      current.terminalStatus === "cancelled" ||
      current.terminalStatus === "error";
    if (
      options?.skipIfTerminal &&
      (row.status === "COMPLETED" || row.status === "FAILED" || established)
    ) {
      return { status: row.status, live: current };
    }
    const live = mergeAttemptProjection(current, patch);
    const status = options?.status ?? row.status;
    await tx
      .update(effectAttempts)
      .set({
        resultJson: JSON.stringify(live),
        status,
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, attemptId));
    return { status, live };
  });
}

/**
 * Persists one observation under the attempt row lock.
 * A STOP or a terminal fact written during the provider read is not replaced
 * by the snapshot taken before that read.
 */
async function persistObservedProjection(
  attemptId: string,
  patch: Partial<CursorLiveProjection>,
  options?: { completeIfDispatched?: boolean },
): Promise<{ status: string; live: CursorLiveProjection } | null> {
  return db.transaction(async (tx) => {
    const row = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, attemptId))
        .for("update")
        .limit(1)
    )[0];
    if (!row) return null;
    const current = parseLive(row.resultJson);
    const facts = observationFacts(patch);
    const established =
      current.terminalStatus === "finished" ||
      current.terminalStatus === "cancelled" ||
      current.terminalStatus === "error";
    if (facts.observationState === "unavailable" && established) {
      delete facts.observationState;
      delete facts.observationFreshAt;
    } else if (facts.observationState === "unavailable") {
      facts.observationFreshAt = null;
    }
    const incomingLimits = facts.limits;
    const stopConfirmed =
      facts.terminalStatus === "cancelled" && current.stopRequestedAt && !current.stopObservedAt
        ? new Date().toISOString()
        : undefined;
    const live = mergeAttemptProjection(current, {
      ...facts,
      limits: [...new Set([...(current.limits ?? []), ...(incomingLimits ?? [])])],
      ...(stopConfirmed ? { stopObservedAt: stopConfirmed } : {}),
    });
    const terminal =
      live.terminalStatus === "finished" ||
      live.terminalStatus === "error" ||
      live.terminalStatus === "cancelled";
    const status =
      options?.completeIfDispatched && terminal && row.status === "DISPATCHED" ? "COMPLETED" : row.status;
    await tx
      .update(effectAttempts)
      .set({
        resultJson: JSON.stringify(live),
        status,
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, attemptId));
    return { status, live };
  });
}

/** Collects a terminal restitution once. A concluded collection is left as stored. */
export async function ensureTerminalRestitution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<void> {
  const current = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
  )[0];
  if (!current) return;
  const live = parseLive(current.resultJson);
  const terminal =
    live.terminalStatus === "finished" ||
    live.terminalStatus === "error" ||
    live.terminalStatus === "cancelled";
  if (!terminal || restitutionCollectionConcluded(live)) return;
  const { collectTripleRestitution } = await import("./triple-restitution");
  await collectTripleRestitution({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
  });
  const { runAutonomousRestitutionAfterTerminal } = await import("./cursor-autonomous-restitution");
  await runAutonomousRestitutionAfterTerminal({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
    attachNoraCognitive: false,
  });
}

function effectAlreadyObservable(live: CursorLiveProjection): boolean {
  return Boolean(
    live.providerInvokedAt || live.ackReceivedAt || live.runObservedAt || live.agentId || live.runId,
  );
}

/**
 * Linearization point for one provider engagement.
 * Lock order: realization advisory, then the attempt, the decision, the active
 * restrictions, the contract, the intervention and the attached repository.
 * The transaction ends before dispatchCursorRun. It does not cover the Cursor
 * SDK, and it does not resolve a Git ref over the network.
 */
async function commitProviderCall(input: {
  attemptId: string;
  expectedClaimToken: string;
  expectedGeneration: number;
  pilotId: string;
  projectId: string;
  plan: CursorExecutionPlan;
}): Promise<"call" | "stopped" | "already" | "refused"> {
  return db.transaction(async (tx) => {
    await lockRealization(tx, input.projectId);
    const row = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, input.attemptId))
        .for("update")
        .limit(1)
    )[0];
    if (!row || row.projectId !== input.projectId || row.pilotId !== input.pilotId) return "stopped";
    const live = parseLive(row.resultJson);
    const qualifiedResume =
      live.preEffectRefusal?.effectEstablished === false &&
      live.preEffectRefusal.resumeOpen === false &&
      !live.agentId &&
      !live.runId &&
      !live.ackReceivedAt &&
      !live.runObservedAt;
    const claim = readClaim(row.resultJson);
    const claimHeld = claim?.claimToken === input.expectedClaimToken
      && claim.generation === input.expectedGeneration
      && isClaimActive(claim);
    if (!claimHeld) {
      if (claim && claim.claimToken === input.expectedClaimToken && claim.generation === input.expectedGeneration) {
        await closePreEffectRefusal(tx, input.attemptId, live, claim, "CLAIM_NOT_ACTIVE_BEFORE_PROVIDER");
        return "refused";
      }
      return "stopped";
    }
    if (live.stopRequestedAt) {
      const next = mergeAttemptProjection(live, {
        limits: [...(live.limits ?? []), "STOP_WON_BEFORE_PROVIDER"],
      });
      await tx
        .update(effectAttempts)
        .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
        .where(eq(effectAttempts.id, input.attemptId));
      return "stopped";
    }
    if (!qualifiedResume && effectAlreadyObservable(live)) return "already";
    if (row.decisionId) {
      await tx
        .select({ id: humanDecisions.id })
        .from(humanDecisions)
        .where(eq(humanDecisions.id, row.decisionId))
        .for("update");
    }
    await tx
      .select({ id: governanceRestrictions.id })
      .from(governanceRestrictions)
      .where(
        and(
          eq(governanceRestrictions.projectId, input.projectId),
          eq(governanceRestrictions.status, "ACTIVE"),
        ),
      )
      .orderBy(asc(governanceRestrictions.id))
      .for("update");
    const contract = (
      await tx
        .select()
        .from(technicalContracts)
        .where(eq(technicalContracts.id, input.plan.contractId))
        .for("update")
        .limit(1)
    )[0];
    if (contract?.cognitiveWorkId) {
      await tx
        .select({ id: cognitiveWorks.id })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.id, contract.cognitiveWorkId))
        .for("update");
    }
    if (contract?.interventionId) {
      await tx
        .select({ id: realizationInterventions.id })
        .from(realizationInterventions)
        .where(eq(realizationInterventions.id, contract.interventionId))
        .for("update");
    }
    if (continuityTestHooks.duringEngagementLock) await continuityTestHooks.duringEngagementLock();
    try {
      await assertEngagementStillAuthorized(tx, {
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: input.attemptId,
        decisionId: row.decisionId,
        effectConditions: row.effectConditions,
        plan: input.plan,
        contract: contract ?? null,
        stopRequested: Boolean(live.stopRequestedAt),
      });
    } catch (error) {
      await closePreEffectRefusal(
        tx,
        input.attemptId,
        live,
        claim,
        String((error as Error)?.message ?? "authority").slice(0, 160),
      );
      return "refused";
    }
    if (continuityTestHooks.afterAuthorityHeld) await continuityTestHooks.afterAuthorityHeld();
    const decisionNow = continuityTestHooks.engagementClock?.() ?? Date.now();
    if (!isClaimActive(claim, decisionNow)) {
      await closePreEffectRefusal(tx, input.attemptId, live, claim, "CLAIM_LEASE_EXPIRED_BEFORE_PROVIDER");
      return "refused";
    }
    if (qualifiedResume) return "call";
    const next = mergeAttemptProjection(live, { providerInvokedAt: new Date().toISOString() });
    await tx
      .update(effectAttempts)
      .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
      .where(eq(effectAttempts.id, input.attemptId));
    return "call";
  });
}

async function closePreEffectRefusal(
  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
  attemptId: string,
  live: CursorLiveProjection,
  claim: NonNullable<ReturnType<typeof readClaim>>,
  reason: string,
) {
  const next = mergeAttemptProjection(live, {
    limits: [...(live.limits ?? []), "AUTHORITY_REFUSED_BEFORE_PROVIDER", reason],
  });
  await tx
    .update(effectAttempts)
    .set({
      status: "REQUIRES_REQUALIFICATION",
      resultJson: writeClaimInto(JSON.stringify(next), releaseClaim(claim)),
      updatedAt: new Date(),
    })
    .where(eq(effectAttempts.id, attemptId));
}

async function assertEngagementStillAuthorized(
  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
  input: {
    pilotId: string;
    projectId: string;
    attemptId: string;
    decisionId: string | null;
    effectConditions: string | null;
    plan: CursorExecutionPlan;
    contract: typeof technicalContracts.$inferSelect | null;
    stopRequested: boolean;
  },
) {
  if (!input.contract) throw new StudioError("NOT_FOUND", "Contrat disparu au point d'engagement");
  const { assertTechnicalContractMandateApplicable, qualificationInspectionRef } =
    await import("./mandate-applicability");
  const { restitutionBlockedReasons } = await import("./restitution-obligations");
  let attemptMandateFingerprint: string | null = null;
  try {
    attemptMandateFingerprint =
      (JSON.parse(input.effectConditions || "null") as { fingerprint?: string } | null)?.fingerprint ?? null;
  } catch {
    attemptMandateFingerprint = null;
  }
  await assertCurrentCursorAuthority(
    {
      pilotId: input.pilotId,
      projectId: input.projectId,
      decisionId: input.decisionId,
      attemptId: input.attemptId,
      fingerprint: input.contract.fingerprint,
      effectConditionsFingerprint: attemptMandateFingerprint,
    },
    tx,
  );
  await assertTechnicalContractMandateApplicable({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: input.contract.id,
    preparationId: input.contract.preparationId,
    reader: tx,
  });
  const freshRef = qualificationInspectionRef({
    contractId: input.contract.id,
    version: input.contract.version,
    fingerprint: input.contract.fingerprint,
    readinessJson: input.contract.readinessJson,
  });
  if (input.plan.qualificationRef && input.plan.qualificationRef !== freshRef) {
    throw new StudioError("REQUIRES_REQUALIFICATION", "La qualification a changé au point d'engagement");
  }
  if (
    input.contract.fingerprint !== input.plan.contractFingerprint ||
    !contractStatusAdmitsExecution(input.contract.status)
  ) {
    throw new StudioError("REQUIRES_REQUALIFICATION", "Le contrat applicable a changé au point d'engagement");
  }
  if (input.contract.interventionId) {
    const intervention = (
      await tx
        .select({ status: realizationInterventions.status })
        .from(realizationInterventions)
        .where(eq(realizationInterventions.id, input.contract.interventionId))
        .limit(1)
    )[0];
    if (!intervention || intervention.status !== "OPEN") {
      throw new StudioError("ACCESS_DENIED", "Intervention non ouverte au point d'engagement");
    }
  }
  const body = technicalContractFromRow(input.contract).body;
  const blocked = restitutionBlockedReasons(body);
  if (blocked.length > 0) {
    throw new StudioError("REQUIRES_REQUALIFICATION", blocked.join(", "));
  }
  const resolved = resolveCursorAdapterMode();
  if (input.plan.effectProviderMode === "LIVE" || resolved === "LIVE") {
    if (input.plan.effectProviderMode !== "LIVE" || resolved !== "LIVE") {
      throw new StudioError("INVALID_REQUEST", "Mode divergent au point d'engagement");
    }
    if (input.stopRequested) {
      throw new StudioError("INVALID_REQUEST", "STOP opposé — aucun appel fournisseur");
    }
  }
}

const PREPARED_RELEASED_WITHOUT_DECISION = "PREPARED_RELEASED_WITHOUT_DECISION";

async function retirePreparedAttempt(
  tx: Pick<typeof db, "update">,
  row: { id: string; resultJson: string | null },
  reason: "QUALIFICATION_CHANGED" | "CONSULTATION_CLOSED",
) {
  const live = parseLive(row.resultJson);
  const limits = [...(live.limits ?? [])];
  if (!limits.includes(PREPARED_RELEASED_WITHOUT_DECISION)) {
    limits.push(PREPARED_RELEASED_WITHOUT_DECISION);
  }
  if (!limits.includes(reason)) limits.push(reason);
  const updated = await tx
    .update(effectAttempts)
    .set({
      status: "REQUIRES_REQUALIFICATION",
      resultJson: JSON.stringify({ ...live, limits }),
      updatedAt: new Date(),
    })
    .where(and(eq(effectAttempts.id, row.id), eq(effectAttempts.status, "PREPARED")))
    .returning({ id: effectAttempts.id });
  if (!updated[0]) {
    throw new StudioError(
      "CONFLICT",
      "Cette préparation a déjà reçu une décision",
      { exposeMessage: true },
    );
  }
}

function planFingerprintPayload(plan: CursorExecutionPlan): string {
  return JSON.stringify({
    kind: plan.kind,
    contractId: plan.contractId,
    contractVersion: plan.contractVersion,
    contractFingerprint: plan.contractFingerprint,
    instructionFingerprint: plan.instructionFingerprint,
    workspaceCwd: plan.workspaceCwd,
    workspaceKey: plan.workspaceKey ?? null,
    effectProviderMode: plan.effectProviderMode,
    gitScope: plan.gitScope ?? null,
    mcpRequired: [...(plan.mcpRequired ?? [])].sort(),
  });
}

export async function prepareCursorExecution(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  correlationKey: string;
  /** Server-side key only — never an absolute client path. */
  workspaceKey?: string | null;
  /** Legacy client field — absolute paths are rejected. */
  workspaceCwd?: string | null;
  mcpRequired?: string[];
  /** Qualification shown to the Pilot. Omitted only on internal callers; HTTP requires it. */
  inspectedQualificationRef?: string | null;
}) {
  await assertProject(input.pilotId, input.projectId);

  const contract = (
    await db
      .select()
      .from(technicalContracts)
      .where(
        and(
          eq(technicalContracts.id, input.contractId),
          eq(technicalContracts.projectId, input.projectId),
          eq(technicalContracts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!contract) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
  if (!contractStatusAdmitsExecution(contract.status)) {
    throw new StudioError(
      "INVALID_REQUEST",
      `Contrat non exécutable: ${contract.status}`,
      { exposeMessage: true },
    );
  }
  const { restitutionBlockedReasons } = await import("./restitution-obligations");
  const restitutionBody = {
    acceptance: JSON.parse(contract.acceptanceJson || "{}"),
    gitScope: contract.gitScopeJson ? JSON.parse(contract.gitScopeJson) : null,
  } as import("./types").TechnicalContractBody;
  const restitutionGaps = restitutionBlockedReasons(restitutionBody);
  if (restitutionGaps.length > 0) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      `Ce contrat ne peut plus produire d'effet : ${restitutionGaps.join(", ")}. Reprenez-le avec Nora.`,
      { exposeMessage: true },
    );
  }
  // C19: READY historique ≠ applicabilité actuelle au point d'effet.
  const { assertTechnicalContractMandateApplicable } = await import(
    "./mandate-applicability"
  );
  await assertTechnicalContractMandateApplicable({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: input.contractId,
    preparationId: contract.preparationId,
  });

  const workspace = resolveCursorWorkspace({
    pilotId: input.pilotId,
    projectId: input.projectId,
    workspaceKey: input.workspaceKey,
    clientDeclaredCwd: input.workspaceCwd,
    ensureDir: true,
  });

  const mode = resolveCursorAdapterMode();
  const gitScope = contract.gitScopeJson
    ? (JSON.parse(contract.gitScopeJson) as CursorExecutionPlan["gitScope"])
    : null;
  // MCP needs stay on the contract. Cursor reports a real absence. Studio does not inventory them first.
  const mcpRequired = input.mcpRequired ?? [];
  const modelId = (process.env.SFIA_CURSOR_MODEL_ID || "").trim() || undefined;
  const { qualificationInspectionRef } = await import("./mandate-applicability");
  const qualificationRef = qualificationInspectionRef({
    contractId: contract.id,
    version: contract.version,
    fingerprint: contract.fingerprint,
    readinessJson: contract.readinessJson,
  });
  if (
    input.inspectedQualificationRef &&
    input.inspectedQualificationRef !== qualificationRef
  ) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Qualification inspectée différente de la qualification courante — relire le contrat",
      { exposeMessage: true },
    );
  }
  const plan: CursorExecutionPlan = {
    kind: "CURSOR_EXECUTION",
    contractId: contract.id,
    contractKey: contract.contractKey,
    contractVersion: contract.version,
    contractFingerprint: contract.fingerprint,
    instructionFingerprint: instructionFingerprint(contract.instructionText),
    workspaceCwd: workspace.workspaceCwd,
    workspaceKey: workspace.workspaceKey,
    effectProviderMode: mode,
    ...(modelId ? { modelId } : {}),
    gitScope,
    mcpRequired,
    qualificationRef,
  };
  const fingerprint = contract.fingerprint;
  const planFp = planFingerprintPayload(plan);
  const {
    assertInterventionAllowsNewEffect,
    continuityTestHooks,
    lockRealization,
    postureBlockingNewAttempt,
  } = await import("./realization-continuity");
  if (continuityTestHooks.beforePrepareLock) await continuityTestHooks.beforePrepareLock();

  return db.transaction(async (tx) => {
    await lockRealization(tx, input.projectId);
    const prior = (
      await tx
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.pilotId, input.pilotId),
            eq(effectAttempts.projectId, input.projectId),
            eq(effectAttempts.correlationKey, input.correlationKey),
          ),
        )
        .limit(1)
    )[0];
    if (prior) {
      if (prior.kind !== "CURSOR_EXECUTION") {
        throw new StudioError("CONFLICT", "correlationKey déjà utilisé par un autre kind");
      }
      if (prior.fingerprint !== fingerprint) {
        throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
          exposeMessage: true,
        });
      }
      const priorPlan = JSON.parse(prior.planJson) as CursorExecutionPlan;
      if (planFingerprintPayload(priorPlan) !== planFp) {
        throw new StudioError(
          "CONFLICT",
          "PAYLOAD_MISMATCH — même correlationKey, cible/workspace/capacités différents",
          { exposeMessage: true },
        );
      }
      return {
        attemptId: prior.id,
        status: prior.status,
        idempotent: true as const,
        fingerprint: prior.fingerprint,
        plan: priorPlan,
      };
    }
    const fresh = (
      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, contract.id)).limit(1)
    )[0];
    const maxVersion = (
      await tx
        .select({ version: technicalContracts.version })
        .from(technicalContracts)
        .where(
          and(
            eq(technicalContracts.projectId, input.projectId),
            eq(technicalContracts.contractKey, contract.contractKey),
          ),
        )
        .orderBy(desc(technicalContracts.version))
        .limit(1)
    )[0];
    if (
      !fresh ||
      fresh.projectId !== input.projectId ||
      fresh.pilotId !== input.pilotId ||
      maxVersion?.version !== fresh.version
    ) {
      throw new StudioError("CONFLICT", "Version historique — aucune tentative", { exposeMessage: true });
    }
    if (!contractStatusAdmitsExecution(fresh.status) || fresh.fingerprint !== fingerprint) {
      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat plus applicable à la préparation");
    }
    const freshRef = qualificationInspectionRef({
      contractId: fresh.id,
      version: fresh.version,
      fingerprint: fresh.fingerprint,
      readinessJson: fresh.readinessJson,
    });
    if (freshRef !== qualificationRef) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "La qualification a changé pendant la préparation — relire le contrat",
        { exposeMessage: true },
      );
    }
    await assertInterventionAllowsNewEffect(tx, {
      interventionId: fresh.interventionId,
      projectId: input.projectId,
      pilotId: input.pilotId,
    });
    const posture = await postureBlockingNewAttempt(tx, {
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractKey: fresh.contractKey,
      contractId: fresh.id,
    });
    if (posture === "UNCERTAIN" || posture === "RESERVED" || posture === "EXECUTED" || posture === "AUTHORIZED") {
      throw new StudioError(
        "CONFLICT",
        "Une nouvelle correlationKey ne crée pas une seconde réalisation de ce contrat",
        { exposeMessage: true },
      );
    }
    if (posture === "PREPARATORY") {
      throw new StudioError(
        "CONFLICT",
        "Une tentative préparatoire existe déjà pour ce contrat",
        { exposeMessage: true },
      );
    }
    const attemptId = newId("efx");
    const now = new Date();
    await tx.insert(effectAttempts).values({
      id: attemptId,
      pilotId: input.pilotId,
      projectId: input.projectId,
      kind: "CURSOR_EXECUTION",
      status: "PREPARED",
      correlationKey: input.correlationKey,
      fingerprint,
      planJson: JSON.stringify(plan),
      resultJson: JSON.stringify({ reportStatus: "EXPECTED" } satisfies CursorLiveProjection),
      createdAt: now,
      updatedAt: now,
    });
    return {
      attemptId,
      status: "PREPARED" as const,
      idempotent: false as const,
      fingerprint,
      plan,
    };
  });
}

/**
 * Authenticated D6 Non — records an explicit HumanDecision refusal.
 * No AUTHORIZED transition, no dispatch, no Cursor effect.
 * Attempt moves PREPARED → CANCELLED (still the same attemptId).
 */
export async function refuseCursorExecution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  statement: string;
  inspectedFingerprint: string;
}) {
  const { continuityTestHooks, lockRealization } = await import("./realization-continuity");
  if (continuityTestHooks.beforeAuthorityLock) await continuityTestHooks.beforeAuthorityLock();
  return db.transaction(async (tx) => {
    await lockRealization(tx, input.projectId);
    const row = (
      await tx
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.id, input.attemptId),
            eq(effectAttempts.projectId, input.projectId),
            eq(effectAttempts.pilotId, input.pilotId),
          ),
        )
        .limit(1)
    )[0];
    if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
    if (row.kind !== "CURSOR_EXECUTION") {
      throw new StudioError("INVALID_REQUEST", "Tentative non Cursor");
    }
    if (row.status === "CANCELLED" && row.decisionId) {
      return {
        attemptId: row.id,
        status: "CANCELLED" as const,
        decisionId: row.decisionId,
        idempotent: true as const,
        fingerprint: row.fingerprint,
        refused: true as const,
      };
    }
    if (row.status !== "PREPARED") {
      throw new StudioError(
        "CONFLICT",
        `Refus D6 impossible depuis statut ${row.status}`,
        { exposeMessage: true },
      );
    }
    if (input.inspectedFingerprint !== row.fingerprint) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Empreinte inspectée ≠ tentative — relire le contrat",
        { exposeMessage: true },
      );
    }
    const effectConditions = JSON.stringify({
      fingerprint: row.fingerprint,
      kind: "CURSOR_EXECUTION_REFUSAL",
      attemptId: row.id,
    });
    const decisionId = await insertHumanDecision(tx, {
      projectId: input.projectId,
      pilotId: input.pilotId,
      sourceKind: "CURSOR_EXECUTION",
      sourceRef: row.id,
      kind: "CURSOR_EXECUTION_REFUSAL",
      objectRef: row.id,
      statement: (input.statement || "Refus explicite D6 — pas d'exécution Cursor").slice(0, 500),
      effectConditions,
    });
    const now = new Date();
    const cancelled = await tx
      .update(effectAttempts)
      .set({
        status: "CANCELLED",
        decisionId,
        effectConditions,
        updatedAt: now,
      })
      .where(and(eq(effectAttempts.id, row.id), eq(effectAttempts.status, "PREPARED")))
      .returning({ id: effectAttempts.id });
    if (!cancelled[0]) {
      throw new StudioError(
        "CONFLICT",
        "Le mandat est déjà donné — le refus ne l'écrase pas",
        { exposeMessage: true },
      );
    }
    return {
      attemptId: row.id,
      status: "CANCELLED" as const,
      decisionId,
      idempotent: false as const,
      fingerprint: row.fingerprint,
      refused: true as const,
    };
  });
}

export async function authorizeCursorExecution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  statement: string;
  inspectedFingerprint: string;
  /** Explicit confirmation — required. */
  confirmed: boolean;
  /** Qualification the Pilot confirmed. HTTP requires it; it is never trusted alone. */
  inspectedQualificationRef?: string | null;
}) {
  if (!input.confirmed) {
    return refuseCursorExecution({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: input.attemptId,
      statement: input.statement,
      inspectedFingerprint: input.inspectedFingerprint,
    });
  }
  const { assertInterventionAllowsNewEffect, continuityTestHooks, lockRealization } =
    await import("./realization-continuity");
  if (continuityTestHooks.beforeAuthorityLock) await continuityTestHooks.beforeAuthorityLock();
  const outcome = await db.transaction(async (tx) => {
    await lockRealization(tx, input.projectId);
    const row = (
      await tx
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.id, input.attemptId),
            eq(effectAttempts.projectId, input.projectId),
            eq(effectAttempts.pilotId, input.pilotId),
          ),
        )
        .limit(1)
    )[0];
    if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
    if (row.kind !== "CURSOR_EXECUTION") {
      throw new StudioError("INVALID_REQUEST", "Tentative non Cursor");
    }
    if (row.status === "AUTHORIZED" && row.decisionId) {
      if (input.inspectedFingerprint !== row.fingerprint) {
        throw new StudioError(
          "REQUIRES_REQUALIFICATION",
          "Empreinte inspectée ≠ tentative — relire le contrat",
          { exposeMessage: true },
        );
      }
      return {
        obsolete: false as const,
        result: {
          attemptId: row.id,
          status: "AUTHORIZED" as const,
          decisionId: row.decisionId,
          idempotent: true as const,
          fingerprint: row.fingerprint,
        },
      };
    }
    if (row.status !== "PREPARED") {
      throw new StudioError("CONFLICT", `Statut non autorisable: ${row.status}`, {
        exposeMessage: true,
      });
    }
    if (input.inspectedFingerprint !== row.fingerprint) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Empreinte inspectée ≠ tentative — relire le contrat",
        { exposeMessage: true },
      );
    }

    const planForLock = JSON.parse(row.planJson) as CursorExecutionPlan;
    const contract = (
      await tx
        .select()
        .from(technicalContracts)
        .where(eq(technicalContracts.id, planForLock.contractId))
        .limit(1)
    )[0];
    const currentVersion = (
      await tx
        .select({ version: technicalContracts.version })
        .from(technicalContracts)
        .where(
          and(
            eq(technicalContracts.projectId, input.projectId),
            eq(technicalContracts.contractKey, planForLock.contractKey),
          ),
        )
        .orderBy(desc(technicalContracts.version))
        .limit(1)
    )[0];
    if (!currentVersion || currentVersion.version !== planForLock.contractVersion) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Version historique — le mandat ne peut plus être donné",
        { exposeMessage: true },
      );
    }
    if (!contract || !contractStatusAdmitsExecution(contract.status)) {
      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat non exécutable au moment de la confirmation");
    }
    if (contract.fingerprint !== row.fingerprint) {
      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat divergé depuis prepare");
    }
    const { restitutionBlockedReasons } = await import("./restitution-obligations");
    const restitutionBody = {
      acceptance: JSON.parse(contract.acceptanceJson || "{}"),
      gitScope: contract.gitScopeJson ? JSON.parse(contract.gitScopeJson) : null,
    } as import("./types").TechnicalContractBody;
    const restitutionGaps = restitutionBlockedReasons(restitutionBody);
    if (restitutionGaps.length > 0) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        `Autorisation refusée : ${restitutionGaps.join(", ")}. Reprenez le contrat avec Nora.`,
        { exposeMessage: true },
      );
    }
    await assertInterventionAllowsNewEffect(tx, {
      interventionId: contract.interventionId,
      projectId: input.projectId,
      pilotId: input.pilotId,
    });
    // C19: re-check filiation / investigation currency before HumanDecision.
    const { assertTechnicalContractMandateApplicable } = await import(
      "./mandate-applicability"
    );
    await assertTechnicalContractMandateApplicable({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractId: contract.id,
      preparationId: contract.preparationId,
    });

    const { qualificationInspectionRef, readRequalificationProof } = await import(
      "./mandate-applicability"
    );
    const currentRef = qualificationInspectionRef({
      contractId: contract.id,
      version: contract.version,
      fingerprint: contract.fingerprint,
      readinessJson: contract.readinessJson,
    });
    if (planForLock.qualificationRef && planForLock.qualificationRef !== currentRef) {
      await retirePreparedAttempt(tx, row, "QUALIFICATION_CHANGED");
      return { obsolete: true as const, attemptId: row.id };
    }
    if (
      input.inspectedQualificationRef &&
      input.inspectedQualificationRef !== (planForLock.qualificationRef ?? currentRef)
    ) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Qualification inspectée différente de la qualification préparée",
        { exposeMessage: true },
      );
    }
    let qualification: ReturnType<typeof readRequalificationProof> = null;
    try {
      qualification = readRequalificationProof(JSON.parse(contract.readinessJson || "null"));
    } catch {
      qualification = null;
    }
    const effectConditions = JSON.stringify({
      fingerprint: row.fingerprint,
      kind: "CURSOR_EXECUTION_MANDATE",
      attemptId: row.id,
      qualificationRef: planForLock.qualificationRef ?? currentRef,
      ...(qualification?.qualificationRevision != null
        ? { qualificationRevision: qualification.qualificationRevision }
        : {}),
    });
    const decisionId = await insertHumanDecision(tx, {
      projectId: input.projectId,
      pilotId: input.pilotId,
      sourceKind: "CURSOR_EXECUTION",
      sourceRef: row.id,
      kind: "CURSOR_EXECUTION_MANDATE",
      objectRef: row.id,
      statement: input.statement.slice(0, 500),
      effectConditions,
    });

    const now = new Date();
    const authorized = await tx
      .update(effectAttempts)
      .set({
        status: "AUTHORIZED",
        decisionId,
        effectConditions,
        updatedAt: now,
      })
      .where(and(eq(effectAttempts.id, row.id), eq(effectAttempts.status, "PREPARED")))
      .returning({ id: effectAttempts.id });
    if (!authorized[0]) {
      throw new StudioError("CONFLICT", "Refus déjà enregistré — aucun mandat concurrent", {
        exposeMessage: true,
      });
    }

    return {
      obsolete: false as const,
      result: {
        attemptId: row.id,
        status: "AUTHORIZED" as const,
        decisionId,
        idempotent: false as const,
        fingerprint: row.fingerprint,
      },
    };
  });
  if (outcome.obsolete) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "La qualification a changé depuis la préparation — nouvel examen requis",
      { exposeMessage: true },
    );
  }
  return outcome.result;
}

/**
 * Closes a consultation that never became a human decision.
 * The prepared attempt stays in history and cannot be authorized later.
 */
export async function releasePreparedCursorAttempt(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const { lockRealization } = await import("./realization-continuity");
  return db.transaction(async (tx) => {
    await lockRealization(tx, input.projectId);
    const row = (
      await tx
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.id, input.attemptId),
            eq(effectAttempts.projectId, input.projectId),
            eq(effectAttempts.pilotId, input.pilotId),
          ),
        )
        .limit(1)
    )[0];
    if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
    if (row.kind !== "CURSOR_EXECUTION") {
      throw new StudioError("INVALID_REQUEST", "Tentative non Cursor");
    }
    if (row.status === "REQUIRES_REQUALIFICATION" && !row.decisionId) {
      return {
        attemptId: row.id,
        status: "REQUIRES_REQUALIFICATION" as const,
        decisionId: null,
        idempotent: true as const,
      };
    }
    if (row.status !== "PREPARED" || row.decisionId) {
      throw new StudioError(
        "CONFLICT",
        "Cette préparation a déjà reçu une décision",
        { exposeMessage: true },
      );
    }
    const live = parseLive(row.resultJson);
    if (live.sendRequestedAt || live.runId || live.agentId) {
      throw new StudioError(
        "CONFLICT",
        "Une réalisation a déjà été engagée",
        { exposeMessage: true },
      );
    }
    await retirePreparedAttempt(tx, row, "CONSULTATION_CLOSED");
    return {
      attemptId: row.id,
      status: "REQUIRES_REQUALIFICATION" as const,
      decisionId: null,
      idempotent: false as const,
    };
  });
}

export async function dispatchCursorExecution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
  if (row.kind !== "CURSOR_EXECUTION") {
    throw new StudioError("INVALID_REQUEST", "Tentative non Cursor");
  }

  const live = parseLive(row.resultJson);

  // Terminal / in-flight: never blind redispatches.
  if (row.status === "DISPATCHED") {
    throw new StudioError(
      "CONFLICT",
      "Exécution déjà DISPATCHED — reconcile puis reprise contrôlée (AMBIGUOUS) requise",
      { exposeMessage: true },
    );
  }
  if (row.status === "COMPLETED" || row.status === "FAILED" || row.status === "CONFLICT") {
    return {
      attemptId: row.id,
      status: row.status,
      idempotent: true as const,
      live,
      limits: ["NO_BLIND_REDISPATCH", ...(live.limits ?? [])],
    };
  }
  if (row.status !== "AUTHORIZED" && row.status !== "AMBIGUOUS") {
    throw new StudioError("CONFLICT", `Dispatch refusé depuis statut ${row.status}`, {
      exposeMessage: true,
    });
  }

  await assertCurrentCursorAuthority({
    pilotId: input.pilotId,
    projectId: input.projectId,
    decisionId: row.decisionId,
    attemptId: row.id,
    fingerprint: row.fingerprint,
    effectConditionsFingerprint: row.effectConditions
      ? (JSON.parse(row.effectConditions) as { fingerprint?: string }).fingerprint ?? null
      : null,
  });

  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
  const resolvedMode = resolveCursorAdapterMode();
  if (plan.effectProviderMode === "LIVE" || resolvedMode === "LIVE") {
    if (plan.effectProviderMode !== "LIVE" || resolvedMode !== "LIVE") {
      throw new StudioError("INVALID_REQUEST", "Mode divergent — aucun envoi fournisseur.", { exposeMessage: true });
    }
    if (live.stopRequestedAt) {
      throw new StudioError("INVALID_REQUEST", "STOP opposé — aucun envoi fournisseur.", {
        exposeMessage: true,
      });
    }
  }
  if (plan.contractFingerprint !== row.fingerprint) {
    throw new StudioError("REQUIRES_REQUALIFICATION", "Plan ≠ fingerprint tentative");
  }

  // Re-resolve workspace — refuse if confinement broken since prepare.
  const workspace = resolveCursorWorkspace({
    pilotId: input.pilotId,
    projectId: input.projectId,
    workspaceKey: plan.workspaceKey ?? "default",
    ensureDir: true,
  });
  if (workspace.workspaceCwd !== plan.workspaceCwd) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Workspace résolu ≠ plan préparé — nouvel acte requis",
      { exposeMessage: true },
    );
  }

  const contract = (
    await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.id, plan.contractId))
      .limit(1)
  )[0];
  if (!contract) throw new StudioError("NOT_FOUND", "Contrat disparu");
  const { restitutionBlockedReasons } = await import("./restitution-obligations");
  const dispatchBody = {
    acceptance: JSON.parse(contract.acceptanceJson || "{}"),
    gitScope: contract.gitScopeJson ? JSON.parse(contract.gitScopeJson) : null,
  } as import("./types").TechnicalContractBody;
  const dispatchGaps = restitutionBlockedReasons(dispatchBody);
  if (dispatchGaps.length > 0) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      `Dispatch refusé : ${dispatchGaps.join(", ")}. Aucun appel fournisseur.`,
      { exposeMessage: true },
    );
  }
  if (contract.fingerprint !== row.fingerprint || !contractStatusAdmitsExecution(contract.status)) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Contrat modifié ou plus exécutable depuis l'autorisation",
      { exposeMessage: true },
    );
  }
  // C19: dispatch effect point — obsolete mandate cannot run.
  const { assertTechnicalContractMandateApplicable: assertMandateAtDispatch } =
    await import("./mandate-applicability");
  await assertMandateAtDispatch({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: contract.id,
    preparationId: contract.preparationId,
  });
  const { qualificationInspectionRef } = await import("./mandate-applicability");
  const preparedRef = qualificationInspectionRef({
    contractId: contract.id,
    version: contract.version,
    fingerprint: contract.fingerprint,
    readinessJson: contract.readinessJson,
  });
  if (plan.qualificationRef && plan.qualificationRef !== preparedRef) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "La qualification a changé depuis la préparation — aucun envoi",
      { exposeMessage: true },
    );
  }

  const fromStatus = row.status as "AUTHORIZED" | "AMBIGUOUS";
  const refusal = live.preEffectRefusal;
  const resumeEligible =
    fromStatus === "AMBIGUOUS" &&
    refusal?.effectEstablished === false &&
    refusal.resumeOpen === true &&
    refusal.phase === "before_agent" &&
    (refusal.source === "SDK_PHASE" || refusal.source === "HISTORICAL_STORE_CORRELATION") &&
    !live.agentId &&
    !live.runId &&
    !live.ackReceivedAt &&
    !live.runObservedAt &&
    !live.stopRequestedAt;
  if (fromStatus === "AMBIGUOUS" && live.stopRequestedAt) {
    throw new StudioError("CONFLICT", "STOP enregistré — aucun nouvel engagement", { exposeMessage: true });
  }
  if (fromStatus === "AMBIGUOUS" && !resumeEligible) {
    const { priorSendMayHaveOccurred } = await import("./cursor-claim");
    if (priorSendMayHaveOccurred(row.resultJson)) {
      throw new StudioError(
        "CONFLICT",
        "AMBIGUOUS avec envoi antérieur possible — pas de redispatch ; réconcilier ou conserver UNKNOWN",
        { exposeMessage: true },
      );
    }
  }
  const stopBeforeClaim = await db.transaction(async (tx) => {
    const locked = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, row.id))
        .for("update")
        .limit(1)
    )[0];
    const liveNow = parseLive(locked?.resultJson);
    return Boolean(liveNow.stopRequestedAt) && !effectAlreadyObservable(liveNow);
  });
  if (stopBeforeClaim) {
    throw new StudioError(
      "CONFLICT",
      "STOP enregistré avant l'envoi — aucun appel fournisseur",
      { exposeMessage: true },
    );
  }
  // P0: claim + sendRequestedAt in one durable write BEFORE any external SDK call.
  // Crash between this point and SDK ⇒ priorSendMayHaveOccurred ⇒ no blind redispatch.
  // A qualified pre-effect resume consumes its own one-shot claim and keeps the historical timestamps.
  let claimed: { claim: { claimToken: string }; sendRequestedAt: string | null } | null;
  let historicalTransmission: string | null = null;
  if (resumeEligible) {
    if (!live.transmissionFingerprint) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Empreinte de transmission historique absente — aucun envoi",
        { exposeMessage: true },
      );
    }
    const storedTransmission = live.transmissionText ?? "";
    if (
      !storedTransmission ||
      transmissionFingerprint(storedTransmission) !== live.transmissionFingerprint
    ) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Transmission historique absente ou incohérente — aucun envoi",
        { exposeMessage: true },
      );
    }
    historicalTransmission = storedTransmission;
    if (plan.effectProviderMode === "LIVE") {
      try {
        await assertLiveCursorIdentityReady();
      } catch (authError) {
        throw new StudioError(
          "INVALID_REQUEST",
          `Authentification Cursor non rétablie — aucun envoi. ${String((authError as Error)?.message ?? "").slice(0, 160)}`,
          { exposeMessage: true },
        );
      }
    }
    claimed = await claimPreEffectResume(row.id);
  } else {
    claimed = await claimCursorAttempt(row.id, fromStatus, { stampSendIntent: true });
  }
  if (!claimed) {
    const again = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
    )[0];
    if (again?.status === "DISPATCHED") {
      throw new StudioError("CONFLICT", "Claim concurrent — un seul dispatch", {
        exposeMessage: true,
      });
    }
    if (parseLive(again?.resultJson).stopRequestedAt) {
      throw new StudioError(
        "CONFLICT",
        "STOP enregistré avant l'envoi — aucun appel fournisseur",
        { exposeMessage: true },
      );
    }
    const { priorSendMayHaveOccurred } = await import("./cursor-claim");
    if (fromStatus === "AMBIGUOUS" && priorSendMayHaveOccurred(again?.resultJson)) {
      throw new StudioError(
        "CONFLICT",
        "Claim refusé — effet externe possible après ACK perdu ; pas de second envoi",
        { exposeMessage: true },
      );
    }
    throw new StudioError("CONFLICT", "Claim atomique échoué — pas de dispatch", {
      exposeMessage: true,
    });
  }

  const claimToken = claimed.claim.claimToken;
  const sendRequestedAt =
    claimed.sendRequestedAt ?? new Date().toISOString();

  // C20: linearization — re-read the current qualification AFTER claim, BEFORE provider.
  // The pre-claim snapshot is not reused. A refusal here has not called the provider.
  if (continuityTestHooks.afterClaimBeforeRecheck) {
    await continuityTestHooks.afterClaimBeforeRecheck();
  }
  let transmissionText = "";
  let transmissionFp = "";
  let realEffectAuthorized = false;
  try {
    const freshContract = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.id, plan.contractId)).limit(1)
    )[0];
    const freshAttempt = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
    )[0];
    if (!freshContract) throw new StudioError("NOT_FOUND", "Contrat disparu après claim");
    await assertMandateAtDispatch({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractId: freshContract.id,
      preparationId: freshContract.preparationId,
    });
    const freshRef = qualificationInspectionRef({
      contractId: freshContract.id,
      version: freshContract.version,
      fingerprint: freshContract.fingerprint,
      readinessJson: freshContract.readinessJson,
    });
    if (plan.qualificationRef && plan.qualificationRef !== freshRef) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "La qualification a changé après le claim — aucun envoi",
        { exposeMessage: true },
      );
    }
    if (
      freshContract.fingerprint !== plan.contractFingerprint ||
      !contractStatusAdmitsExecution(freshContract.status)
    ) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Le contrat applicable a changé après le claim — aucun envoi",
        { exposeMessage: true },
      );
    }
    const freshBody = technicalContractFromRow(freshContract).body;
    const postClaimGaps = restitutionBlockedReasons(freshBody);
    if (postClaimGaps.length > 0) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        `Autorité de restitution révoquée après le claim : ${postClaimGaps.join(", ")}. Aucun appel fournisseur.`,
        { exposeMessage: true },
      );
    }
    const resolvedAfterClaim = resolveCursorAdapterMode();
    if (plan.effectProviderMode === "LIVE" || resolvedAfterClaim === "LIVE") {
      if (plan.effectProviderMode !== "LIVE" || resolvedAfterClaim !== "LIVE") {
        throw new StudioError("INVALID_REQUEST", "Mode divergent après le claim — aucun envoi", { exposeMessage: true });
      }
      if (Boolean(parseLive(freshAttempt?.resultJson).stopRequestedAt)) {
        throw new StudioError("INVALID_REQUEST", "STOP opposé après le claim — aucun envoi", {
          exposeMessage: true,
        });
      }
      realEffectAuthorized = true;
    }
    if (historicalTransmission) {
      const freshFp = parseLive(freshAttempt?.resultJson).transmissionFingerprint ?? "";
      if (freshFp !== transmissionFingerprint(historicalTransmission)) {
        throw new StudioError(
          "REQUIRES_REQUALIFICATION",
          "La transmission historique ne correspond plus après le claim — aucun envoi",
          { exposeMessage: true },
        );
      }
      transmissionText = historicalTransmission;
      transmissionFp = freshFp;
    } else {
      const markdown = projectIntegralContract({
        contractId: freshContract.id,
        contractKey: freshContract.contractKey,
        version: freshContract.version,
        fingerprint: freshContract.fingerprint,
        status: freshContract.status,
        interventionId: freshContract.interventionId,
        correctsContractId: freshContract.correctsContractId,
        originAttemptId: freshContract.originAttemptId,
        body: freshBody,
      });
      transmissionText = projectCursorTransmission({
        contractMarkdown: markdown,
        attemptId: row.id,
        pilotId: input.pilotId,
        projectId: input.projectId,
        mode: plan.effectProviderMode,
        workspaceCwd: plan.workspaceCwd,
        decisionId: freshAttempt?.decisionId ?? row.decisionId,
        qualificationRef: plan.qualificationRef ?? null,
        executionConfirmed: true,
      });
      transmissionFp = transmissionFingerprint(transmissionText);
    }
    const freshLive = parseLive(freshAttempt?.resultJson);
    await persistCursorOwnedResult({
      attemptId: row.id,
      claimToken,
      resultJson: JSON.stringify(
        mergeAttemptProjection(freshLive, {
          transmissionText,
          transmissionFingerprint: transmissionFp,
          sendRequestedAt,
          observations: [
            {
              key: `transmission:${transmissionFp}`,
              kind: "transmission",
              source: "STUDIO",
              observedAt: new Date().toISOString(),
              summary: "Le contrat intégral est persisté avant l'appel.",
              mode: "STUDIO",
            },
          ],
        }),
      ),
      status: "DISPATCHED",
      release: false,
    });
  } catch (mandateErr) {
    const failLive: CursorLiveProjection = {
      terminalStatus: "error",
      sendRequestedAt: null,
      limits: [
        "MANDATE_OBSOLETE_AFTER_CLAIM",
        String((mandateErr as Error)?.message ?? "mandate").slice(0, 160),
      ],
    };
    await persistCursorOwnedResult({
      attemptId: row.id,
      claimToken,
      resultJson: JSON.stringify(failLive),
      status: "FAILED",
      release: true,
    });
    throw mandateErr;
  }

  const heldClaim = readClaim(
    (await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1))[0]?.resultJson,
  );
  if (continuityTestHooks.beforeProviderCall) {
    await continuityTestHooks.beforeProviderCall();
  }
  const gate = await commitProviderCall({
    attemptId: row.id,
    expectedClaimToken: claimToken,
    expectedGeneration: heldClaim?.generation ?? -1,
    pilotId: input.pilotId,
    projectId: input.projectId,
    plan,
  });
  if (gate !== "call") {
    const current = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
    )[0];
    const currentLive = parseLive(current?.resultJson);
    return {
      attemptId: row.id,
      status: (current?.status ?? "DISPATCHED") as "DISPATCHED",
      idempotent: false as const,
      live: currentLive,
      scriptedReportMarkdown: null,
      limits: currentLive.limits ?? ["STOP_WON_BEFORE_PROVIDER"],
      claimToken,
    };
  }

  let dispatched;
  let pendingStopAt: string | null = null;
  try {
    if (continuityTestHooks.afterProviderEngagement) {
      await continuityTestHooks.afterProviderEngagement();
    }
    const { isScriptedPhasedMode } = await import("./cursor-sdk-adapter");
    const scriptedPhased =
      plan.effectProviderMode === "SCRIPTED" && isScriptedPhasedMode();
    const liveWait =
      plan.effectProviderMode === "LIVE" &&
      (process.env.SFIA_CURSOR_LIVE_WAIT || "").trim() === "1";
    const engaged = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
    )[0];
    const engagedLive = parseLive(engaged?.resultJson);
    pendingStopAt = engagedLive.stopRequestedAt ?? null;
    dispatched = await dispatchCursorRun({
      attemptId: row.id,
      instructionText: contract.instructionText,
      transmissionText,
      transmissionFingerprint: transmissionFp,
      stopAlreadyRequested: Boolean(pendingStopAt),
      realEffectAuthorized,
      onRunIdentified: async () => {
        if (continuityTestHooks.duringProviderHandling) {
          await continuityTestHooks.duringProviderHandling();
        }
        const fresh = (
          await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
        )[0];
        const freshLive = parseLive(fresh?.resultJson);
        if (freshLive.terminalStatus === "finished" || freshLive.terminalStatus === "error") return "continue";
        if (freshLive.stopRequestedAt) {
          pendingStopAt = freshLive.stopRequestedAt;
          return "stop";
        }
        return "continue";
      },
      instructionFingerprint: plan.instructionFingerprint,
      workspaceCwd: plan.workspaceCwd,
      idempotencyKey: row.id,
      modelId: plan.modelId,
      scriptedRestitution:
        plan.effectProviderMode === "SCRIPTED"
          ? {
              pilotId: input.pilotId,
              projectId: input.projectId,
              repositoryFullName: plan.gitScope?.repositoryFullName ?? null,
              contractId: plan.contractId,
              contractVersion: plan.contractVersion,
              contractFingerprint: plan.contractFingerprint,
              interventionId: contract.interventionId ?? null,
            }
          : null,
      /**
       * LIVE default: return after ACK — reconcile observes terminal without resend.
       * SFIA_CURSOR_LIVE_WAIT=1: block until terminal (DEV worker-style, C11).
       * SCRIPTED default: finish immediately unless SFIA_CURSOR_SCRIPTED_PHASED=1.
       */
      waitForTerminal:
        liveWait || (plan.effectProviderMode === "SCRIPTED" && !scriptedPhased),
    }, plan.effectProviderMode === "LIVE" ? "LIVE" : "SCRIPTED");
  } catch (e) {
    const refusal = startupRefusalFromPhase(e);
    const phase = e instanceof Error && "agentId" in e ? (e as { agentId?: string | null; runId?: string | null }) : null;
    const failLive: CursorLiveProjection = {
      ...live,
      sendRequestedAt,
      terminalStatus: refusal ? "error" : "unknown",
      transmissionText,
      transmissionFingerprint: transmissionFp,
      agentId: phase?.agentId ?? live.agentId ?? null,
      runId: phase?.runId ?? live.runId ?? null,
      preEffectRefusal: refusal,
      limits: ["DISPATCH_SEND_FAILED", String((e as Error)?.message ?? "error").slice(0, 120)],
      observations: refusal
        ? [
            {
              key: `startup-refused:${refusal.qualifiedAt}`,
              kind: "failure",
              source: "STUDIO",
              observedAt: refusal.qualifiedAt,
              summary:
                refusal.code === "AUTHENTICATION_REJECTED"
                  ? "La réalisation n'a pas démarré. L'authentification a été refusée avant la création d'un agent."
                  : "La réalisation n'a pas démarré. La configuration a été refusée avant la création d'un agent.",
              mode: "STUDIO",
            },
          ]
        : [],
    };
    await persistCursorOwnedResult({
      attemptId: row.id,
      claimToken,
      resultJson: JSON.stringify(failLive),
      status: "AMBIGUOUS",
      release: true,
    });
    throw e;
  }

  const observedMode = effectObservationMode(plan.effectProviderMode, dispatched.limits);
  const sdkOriginal = sdkOriginalFromAdapterText({
    text: dispatched.resultText,
    attemptId: row.id,
    mode: observedMode,
    agentId: dispatched.agentId,
    runId: dispatched.runId,
  });
  const nextLive: CursorLiveProjection = {
    sendRequestedAt: sendRequestedAt ?? dispatched.sendRequestedAt,
    ackReceivedAt: dispatched.ackReceivedAt,
    runObservedAt: dispatched.runObservedAt,
    agentId: dispatched.agentId,
    runId: dispatched.runId,
    lastActivitySummary: dispatched.lastActivitySummary,
    terminalStatus: dispatched.terminalStatus,
    reportStatus: "EXPECTED",
    reportMarkdown: sdkOriginal?.secretRestricted || sdkOriginal?.parseStatus === "too_large" ? null : dispatched.resultText ?? null,
    sdkOriginalReport: sdkOriginal,
    stopRequestedAt: pendingStopAt,
    stopObservedAt: dispatched.terminalStatus === "cancelled" ? dispatched.runObservedAt : undefined,
    transmissionText,
    transmissionFingerprint: transmissionFp,
    limits: dispatched.limits,
    observationState: "current" as const,
    observationFreshAt: dispatched.runObservedAt ?? new Date().toISOString(),
    ...(dispatched.appliedModelId ? { appliedModelId: dispatched.appliedModelId } : {}),
    ...(typeof dispatched.providerDurationMs === "number"
      ? { providerDurationMs: dispatched.providerDurationMs }
      : {}),
    observations: [
      ...(dispatched.activities ?? []).map((item) => ({
        key: item.key,
        kind: item.kind,
        source: "SDK" as const,
        observedAt: item.receivedAt ?? dispatched.runObservedAt ?? new Date().toISOString(),
        summary: item.summary,
        toolType: item.toolType ?? null,
        detail: item.detail,
        category: item.category,
        icon: item.icon,
        phase: item.phase,
        mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
      })),
      ...(dispatched.runId
        ? [
            {
              key: `takeover:${dispatched.runId}`,
              kind: "takeover",
              source: "SDK" as const,
              observedAt: dispatched.runObservedAt ?? new Date().toISOString(),
              summary: "La prise en charge du run est observée.",
              mode: observedMode,
            },
          ]
        : []),
      ...(dispatched.terminalStatus === "finished"
        ? [
            {
              key: `natural-end:${row.id}`,
              kind: "natural_end",
              source: "SDK" as const,
              observedAt: new Date().toISOString(),
              summary: "La fin du run est observée. Les restitutions ne sont pas déclarées reçues.",
              mode: observedMode,
            },
          ]
        : []),
      ...(dispatched.terminalStatus === "cancelled"
        ? [
            {
              key: `stop-confirmed:${row.id}`,
              kind: "stop_confirmed" as const,
              source: "STUDIO" as const,
              observedAt: new Date().toISOString(),
              summary: "La demande d'arrêt déjà enregistrée est appliquée à l'apparition du run.",
              mode: observedMode,
            },
          ]
        : []),
      ...(dispatched.terminalStatus === "error"
        ? [
            {
              key: `failure:${row.id}`,
              kind: "failure",
              source: "SDK" as const,
              observedAt: new Date().toISOString(),
              summary: "Un échec du run est observé. Les effets partiels sont conservés.",
              mode: observedMode,
            },
          ]
        : []),
    ],
  };

  const terminal =
    dispatched.terminalStatus === "finished" ||
    dispatched.terminalStatus === "error" ||
    dispatched.terminalStatus === "cancelled";

  await persistCursorOwnedResult({
    attemptId: row.id,
    claimToken,
    resultJson: JSON.stringify(nextLive),
    status: terminal ? "COMPLETED" : "DISPATCHED",
    release: terminal,
  });
  const heldKeys = (dispatched.activities ?? []).map((item) => item.key);
  if (dispatched.runId) acknowledgeLiveActivities(dispatched.runId, heldKeys);
  acknowledgeLiveActivities(row.id, heldKeys);

  // C13 — durable observation independent of browser/HTTP when LIVE ACK returns early.
  // Observation only (reconcile); never a second send.
  if (!terminal && plan.effectProviderMode === resolveCursorAdapterMode()) {
    try {
      const { ensureCursorLiveSupervisor } = await import(
        "./cursor-live-supervisor"
      );
      ensureCursorLiveSupervisor({
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: row.id,
      });
    } catch {
      /* supervisor start must not fail dispatch ACK */
    }
  }

  // C21 — if send already terminal (SCRIPTED finish / LIVE wait), collect autonomously.
  if (terminal) {
      try {
        const { collectTripleRestitution } = await import("./triple-restitution");
        await collectTripleRestitution({
          pilotId: input.pilotId,
          projectId: input.projectId,
          attemptId: row.id,
        });
        const { runAutonomousRestitutionAfterTerminal } = await import(
          "./cursor-autonomous-restitution"
        );
        await runAutonomousRestitutionAfterTerminal({
          pilotId: input.pilotId,
          projectId: input.projectId,
          attemptId: row.id,
          attachNoraCognitive: false,
        });
      } catch {
        /* collection must not fail the observed terminal */
      }
  }

  return {
    attemptId: row.id,
    status: terminal ? ("COMPLETED" as const) : ("DISPATCHED" as const),
    idempotent: false as const,
    live: nextLive,
        scriptedReportMarkdown:
          sdkOriginal?.secretRestricted || sdkOriginal?.parseStatus === "too_large"
            ? null
            : dispatched.resultText,
    limits: dispatched.limits,
    claimToken,
  };
}

export async function requestStopCursorExecution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
  const requestedAt = new Date().toISOString();
  const decision = await db.transaction(async (tx) => {
    const locked = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, row.id))
        .for("update")
        .limit(1)
    )[0];
    if (!locked) throw new StudioError("NOT_FOUND", "Tentative introuvable");
    const current = parseLive(locked.resultJson);
    const currentPlan = JSON.parse(locked.planJson) as CursorExecutionPlan;
    if (
      locked.status === "COMPLETED" ||
      locked.status === "FAILED" ||
      current.terminalStatus === "finished" ||
      current.terminalStatus === "cancelled" ||
      current.terminalStatus === "error"
    ) {
      return { kind: "end" as const, status: locked.status, live: current, plan: currentPlan };
    }
    if (current.stopRequestedAt) {
      return { kind: "already" as const, status: locked.status, live: current, plan: currentPlan };
    }
    const requested: AttemptObservation = {
      key: `stop-requested:${locked.id}`,
      kind: "stop_requested",
      source: "STUDIO",
      observedAt: requestedAt,
      summary: "Le Pilote a demandé l'arrêt de cette tentative.",
      mode: currentPlan.effectProviderMode,
    };
    const persisted = mergeAttemptProjection(current, {
      stopRequestedAt: requestedAt,
      observations: [requested],
    });
    await tx
      .update(effectAttempts)
      .set({ resultJson: JSON.stringify(persisted), updatedAt: new Date() })
      .where(eq(effectAttempts.id, locked.id));
    return { kind: "call" as const, status: locked.status, live: persisted, plan: currentPlan };
  });
  const live = decision.live;
  const plan = decision.plan;
  if (decision.kind === "end") {
    return {
      attemptId: row.id,
      status: decision.status,
      live,
      limits: [...(live.limits ?? []), "STOP_DOES_NOT_OVERRIDE_OBSERVED_END"],
      stopRequested: true as const,
      stopObserved: live.terminalStatus === "cancelled",
    };
  }
  if (decision.kind === "already") {
    return {
      attemptId: row.id,
      status: decision.status,
      live,
      limits: [...(live.limits ?? []), "STOP_ALREADY_REQUESTED"],
      stopRequested: true as const,
      stopObserved: Boolean(live.stopObservedAt),
    };
  }
  const resolvedMode = resolveCursorAdapterMode();
  const liveStop = plan.effectProviderMode === "LIVE" && resolvedMode === "LIVE";
  if (!liveStop && (plan.effectProviderMode !== "SCRIPTED" || resolvedMode !== "SCRIPTED")) {
    return {
      attemptId: row.id,
      status: row.status,
      live,
      limits: ["CURSOR_LIVE_STOP_FORBIDDEN", "STOP_REQUEST_PERSISTED_BEFORE_CALL"],
      stopRequested: true as const,
      stopObserved: false,
    };
  }
  const stop = await stopCursorRun({
    attemptId: row.id,
    agentId: live.agentId ?? null,
    runId: live.runId ?? null,
    workspaceCwd: plan.workspaceCwd,
    mode: liveStop ? "LIVE" : "SCRIPTED",
    realEffectAuthorized: liveStop,
  });
  if (continuityTestHooks.beforeStopOutcomeWrite) {
    await continuityTestHooks.beforeStopOutcomeWrite();
  }
  const confirmed = Boolean(stop.stopObservedAt && stop.terminalStatus === "cancelled");
  const stored = await db.transaction(async (tx) => {
    const locked = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, row.id))
        .for("update")
        .limit(1)
    )[0];
    const current = parseLive(locked?.resultJson);
    const established =
      current.terminalStatus === "finished" ||
      current.terminalStatus === "cancelled" ||
      current.terminalStatus === "error" ||
      locked?.status === "COMPLETED" ||
      locked?.status === "FAILED";
    if (established && current.terminalStatus !== "cancelled") {
      return { status: locked?.status ?? row.status, live: current, confirmed: false, natural: true };
    }
    const next = mergeAttemptProjection(current, {
      stopRequestedAt: current.stopRequestedAt ?? requestedAt,
      stopObservedAt: confirmed ? stop.stopObservedAt : current.stopObservedAt,
      terminalStatus: confirmed ? "cancelled" : current.terminalStatus ?? "unknown",
      limits: [
        ...(current.limits ?? []),
        ...stop.limits,
        confirmed ? "STOP_OBSERVED" : "STOP_REQUESTED_NOT_CONFIRMED",
      ],
      observations: confirmed
        ? [
            {
              key: `stop-confirmed:${row.id}`,
              kind: "stop_confirmed",
              source: "STUDIO",
              observedAt: stop.stopObservedAt ?? requestedAt,
              summary: "L'arrêt est observé dans le mode de qualification. Les effets partiels sont conservés.",
              mode: effectObservationMode(plan.effectProviderMode, stop.limits),
            },
          ]
        : [
            {
              key: `stop-unconfirmed:${row.id}`,
              kind: "stop_unconfirmed",
              source: "STUDIO",
              observedAt: requestedAt,
              summary: "La demande d'arrêt est enregistrée. L'arrêt n'est pas confirmé.",
              mode: effectObservationMode(plan.effectProviderMode, stop.limits),
            },
          ],
    });
    const nextStatus = confirmed ? "COMPLETED" : locked?.status ?? row.status;
    await tx
      .update(effectAttempts)
      .set({
        resultJson: JSON.stringify(next),
        status: nextStatus,
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, row.id));
    return { status: nextStatus, live: next, confirmed, natural: false };
  });
  if (stored.confirmed) {
    try {
      const { collectTripleRestitution } = await import("./triple-restitution");
      await collectTripleRestitution({
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: row.id,
      });
      const { runAutonomousRestitutionAfterTerminal } = await import(
        "./cursor-autonomous-restitution"
      );
      await runAutonomousRestitutionAfterTerminal({
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: row.id,
        attachNoraCognitive: false,
      });
    } catch {
      /* collection must not hide the confirmed stop */
    }
  }
  if (stored.natural) {
    return {
      attemptId: row.id,
      status: stored.status,
      live: stored.live,
      limits: [...(stored.live.limits ?? []), "NATURAL_END_WINS"],
      stopRequested: true as const,
      stopObserved: false,
    };
  }
  return {
    attemptId: row.id,
    status: stored.status,
    live: stored.live,
    limits: stored.live.limits ?? [],
    stopRequested: true as const,
    stopObserved: stored.confirmed,
  };
}

const liveProviderReads = new Map<string, Promise<void>>();
const liveCatchUpDone = new Set<string>();
/** Freshness bound for one provider read. The read is not cancelled and is not replaced. */
const PROVIDER_READ_SLOW_MS = 8_000;
let failNextBufferedPublish = false;

export function __failNextBufferedPublishForTests(next: boolean): void {
  failNextBufferedPublish = next;
}

type BufferedAttemptRow = {
  id: string;
  status: string;
  planJson: string;
  resultJson: string | null;
};

function pendingLiveActivities(attemptId: string, runId: string) {
  const seen = new Set<string>();
  const pending: Array<{ bufferKey: string; activity: MappedActivity; receivedAt: string }> = [];
  for (const bufferKey of [runId, attemptId]) {
    for (const item of peekLiveActivities(bufferKey)) {
      if (seen.has(item.activity.key)) continue;
      seen.add(item.activity.key);
      pending.push({ bufferKey, activity: item.activity, receivedAt: item.receivedAt });
    }
  }
  return pending;
}

/** Writes events already received. A failure leaves them in the buffer for the next tick. */
async function publishBufferedLiveActivities(row: BufferedAttemptRow): Promise<void> {
  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
  if (plan.effectProviderMode !== "LIVE" || row.status !== "DISPATCHED") return;
  const live = parseLive(row.resultJson);
  if (!live.runId) return;
  if (live.terminalStatus === "finished" || live.terminalStatus === "error" || live.terminalStatus === "cancelled") {
    return;
  }
  const pending = pendingLiveActivities(row.id, live.runId);
  const saturated = liveActivityBufferSaturated(live.runId) || liveActivityBufferSaturated(row.id);
  if (pending.length === 0 && !saturated) return;
  if (failNextBufferedPublish) {
    failNextBufferedPublish = false;
    throw new Error("BUFFERED_PUBLISH_FAILED");
  }
  const publishedAt = new Date().toISOString();
  const latestReceived = pending.map((item) => item.receivedAt).sort().at(-1) ?? null;
  const persisted = await mergeLockedProjection(row.id, {
    observations: pending.map((item) => ({
      key: item.activity.key,
      kind: item.activity.kind,
      source: "SDK" as const,
      observedAt: item.receivedAt,
      summary: item.activity.summary,
      detail: item.activity.detail,
      category: item.activity.category,
      icon: item.activity.icon,
      phase: item.activity.phase,
      toolType: item.activity.toolType ?? null,
      mode: "LIVE" as const,
    })),
    ...(saturated
      ? { limits: [...new Set([...(live.limits ?? []), "LIVE_ACTIVITY_BUFFER_SATURATED"])] }
      : {}),
    supervisionTrace: {
      ...(latestReceived ? { lastDeltaReceivedAt: latestReceived } : {}),
      ...(pending.length ? { lastActivityPublishedAt: publishedAt } : {}),
    },
  });
  if (!persisted) return;
  const keysByBuffer = new Map<string, string[]>();
  for (const item of pending) {
    const keys = keysByBuffer.get(item.bufferKey) ?? [];
    keys.push(item.activity.key);
    keysByBuffer.set(item.bufferKey, keys);
  }
  for (const [bufferKey, keys] of keysByBuffer) acknowledgeLiveActivities(bufferKey, keys);
}

async function applyLiveProviderObservation(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  observed: Awaited<ReturnType<typeof observeLiveCursorRun>>;
}): Promise<void> {
  const row = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
  )[0];
  if (!row) return;
  await publishBufferedLiveActivities(row);
  const fresh = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
  )[0];
  if (!fresh) return;
  const plan = JSON.parse(fresh.planJson) as CursorExecutionPlan;
  const live = parseLive(fresh.resultJson);
  const claim = readClaim(fresh.resultJson);
  const observed = input.observed;
  const observedAt = new Date().toISOString();
  const observedMode = effectObservationMode(plan.effectProviderMode, observed.limits);
  const replay = complementReplayActivities(
    (live.observations ?? []).map((item) => ({ toolType: item.toolType, phase: item.phase })),
    observed.activities ?? [],
  );
  const activityRows = replay.map((item) => ({
    key: item.key,
    kind: item.kind,
    source: "SDK" as const,
    observedAt,
    summary: item.summary,
    detail: item.detail,
    category: item.category,
    icon: item.icon,
    phase: item.phase,
    toolType: item.toolType ?? null,
    mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
  }));
  const terminalRows =
    observed.terminalStatus === "finished"
      ? [
          {
            key: `natural-end:${fresh.id}`,
            kind: "natural_end" as const,
            source: "SDK" as const,
            observedAt,
            summary:
              "Fin du run observée par Studio. L'instant exact du fournisseur n'est pas repris comme heure de fin.",
            mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
          },
        ]
      : observed.terminalStatus === "error"
        ? [
            {
              key: `failure:${fresh.id}`,
              kind: "failure" as const,
              source: "SDK" as const,
              observedAt,
              summary: "Échec du run observé. Les effets partiels restent.",
              mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
            },
          ]
        : [];
  const observedOriginal = observed.resultText
    ? sdkOriginalFromAdapterText({
        text: observed.resultText,
        attemptId: fresh.id,
        mode: effectObservationMode(plan.effectProviderMode, observed.limits),
        agentId: live.agentId,
        runId: live.runId,
      })
    : null;
  const observedReport =
    observedOriginal?.secretRestricted || observedOriginal?.parseStatus === "too_large"
      ? null
      : observed.resultText ?? null;
  const terminal =
    observed.terminalStatus === "finished" ||
    observed.terminalStatus === "error" ||
    observed.terminalStatus === "cancelled";
  const facts = observationFacts({
    ...(observed.terminalStatus ? { terminalStatus: observed.terminalStatus } : {}),
    ...(observed.observationRead && observed.lastActivitySummary
      ? { lastActivitySummary: observed.lastActivitySummary }
      : {}),
    limits: observed.limits ?? [],
    ...(observed.observationRead
      ? {
          observationState: "current" as const,
          observationFreshAt: observedAt,
          observationSuspensionReason: null,
        }
      : { observationState: "unavailable" as const }),
    ...(observed.appliedModelId ? { appliedModelId: observed.appliedModelId } : {}),
    ...(typeof observed.providerDurationMs === "number"
      ? { providerDurationMs: observed.providerDurationMs }
      : {}),
    supervisionTrace: {
      ...(typeof observed.getRunDurationMs === "number"
        ? { lastGetRunDurationMs: observed.getRunDurationMs }
        : {}),
      ...(typeof observed.conversationDurationMs === "number"
        ? { lastConversationDurationMs: observed.conversationDurationMs }
        : {}),
    },
    observations: [...activityRows, ...terminalRows],
    ...(observed.resultText
      ? { reportMarkdown: observedReport, sdkOriginalReport: observedOriginal }
      : {}),
  });
  if (terminal && claim && isClaimActive(claim)) {
    const merged = mergeAttemptProjection(live, {
      ...facts,
      limits: [...new Set([...(live.limits ?? []), ...(facts.limits ?? [])])],
    });
    try {
      await persistCursorOwnedResult({
        attemptId: fresh.id,
        claimToken: claim.claimToken,
        resultJson: JSON.stringify(merged),
        status: "COMPLETED",
        release: true,
      });
    } catch (error) {
      if (!(error instanceof StudioError) || !error.message.includes("DISPATCHED perdu")) throw error;
    }
  } else {
    await persistObservedProjection(fresh.id, facts, { completeIfDispatched: terminal });
  }
  try {
    await ensureTerminalRestitution({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: fresh.id,
    });
  } catch {
    /* collection must not break reconcile */
  }
  if (terminal) {
    const { stopCursorLiveSupervisor } = await import("./cursor-live-supervisor");
    stopCursorLiveSupervisor(fresh.id, "TERMINAL");
  }
}

function scheduleLiveProviderRead(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  runId: string;
  agentId: string | null;
  workspaceCwd: string;
}): Promise<void> {
  const existing = liveProviderReads.get(input.attemptId);
  if (existing) return existing;
  let settled = false;
  const slowTimer = setTimeout(() => {
    if (settled) return;
    void noteObservationUnavailable({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: input.attemptId,
      reason: "PROVIDER_READ_SLOW",
    }).catch(() => undefined);
  }, PROVIDER_READ_SLOW_MS);
  const promise = (async () => {
    try {
      const catchUp = !liveCatchUpDone.has(input.attemptId);
      const observed = await observeLiveCursorRun({
        runId: input.runId,
        agentId: input.agentId,
        workspaceCwd: input.workspaceCwd,
        realEffectAuthorized: true,
        catchUp,
      });
      await applyLiveProviderObservation({ ...input, observed });
      if (observed.observationRead) liveCatchUpDone.add(input.attemptId);
    } catch {
      await noteObservationUnavailable({
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: input.attemptId,
        reason: "OBSERVATION_UNAVAILABLE",
      }).catch(() => undefined);
    } finally {
      settled = true;
      clearTimeout(slowTimer);
      liveProviderReads.delete(input.attemptId);
    }
  })();
  liveProviderReads.set(input.attemptId, promise);
  return promise;
}

export async function reconcileCursorExecution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  /** Supervisor ticks return after the buffer write. A direct reconcile waits for the provider read. */
  providerRead?: "await" | "detach";
}) {
  try {
    const { ensureLiveSupervisorsResumedOnce } = await import(
      "./cursor-live-supervisor"
    );
    await ensureLiveSupervisorsResumedOnce();
  } catch {
    /* resume must not block reconcile */
  }

  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
  const live = parseLive(row.resultJson);
  const claim = readClaim(row.resultJson);
  const limits = [...(live.limits ?? [])];
  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;

  if (
    row.status === "AMBIGUOUS" &&
    !live.preEffectRefusal &&
    !live.agentId &&
    !live.runId &&
    !live.ackReceivedAt &&
    !live.runObservedAt &&
    !live.stopRequestedAt
  ) {
    const { observeScriptedRun } = await import("./cursor-sdk-adapter");
    const scriptedStillRunning = observeScriptedRun(row.id);
    if (!scriptedStillRunning) {
      const store = await readLocalSdkStoreObservation(plan.workspaceCwd);
      const correlated = historicalPreEffectCorrelation({
        limits: live.limits,
        agentId: live.agentId,
        runId: live.runId,
        ackReceivedAt: live.ackReceivedAt,
        runObservedAt: live.runObservedAt,
        stopRequestedAt: live.stopRequestedAt,
        store,
      });
      if (correlated) {
        const qualified = await mergeLockedProjection(row.id, {
          preEffectRefusal: correlated,
          observations: [
            {
              key: `historical-pre-effect:${row.id}`,
              kind: "failure",
              source: "STUDIO",
              observedAt: correlated.qualifiedAt,
              summary:
                "Réconciliation historique : le magasin local existe et ne contient aucun agent, run ou événement. Le refus d'authentification est corrélé à cette tentative. Les événements déjà enregistrés ne sont pas réécrits.",
              mode: "STUDIO",
            },
          ],
        });
        return {
          attemptId: row.id,
          status: qualified?.status ?? row.status,
          live: qualified?.live ?? { ...live, preEffectRefusal: correlated },
          limits,
        };
      }
    }
  }

  // SCRIPTED observation of the same run. A hold leaves it running. No second send.
  if (
    (row.status === "DISPATCHED" || row.status === "AMBIGUOUS") &&
    plan.effectProviderMode === "SCRIPTED" &&
    (!live.terminalStatus || live.terminalStatus === "unknown")
  ) {
    const { observeScriptedRun } = await import("./cursor-sdk-adapter");
    const advanced = observeScriptedRun(row.id);
    if (!advanced) {
      const unavailable = await mergeLockedProjection(row.id, {
        terminalStatus: live.terminalStatus === "unknown" ? "unknown" : live.terminalStatus,
        observationState: "unavailable",
        limits: [...limits, "SCRIPTED_RUN_NOT_IN_MEMORY", "NO_SECOND_SEND"],
      });
      return {
        attemptId: row.id,
        status: unavailable?.status ?? row.status,
        live: unavailable?.live ?? live,
        limits: [...limits, "SCRIPTED_RUN_NOT_IN_MEMORY", "NO_SECOND_SEND"],
      };
    }
    if (advanced && advanced.status === "running") {
      const observedAt = new Date().toISOString();
      const running = await mergeLockedProjection(row.id, {
        agentId: advanced.agentId,
        runId: advanced.runId,
        lastActivitySummary: advanced.lastActivitySummary,
        observationState: "current",
        observationFreshAt: observedAt,
        observationSuspensionReason: null,
        observations: [
          {
            key: `takeover:${advanced.runId}`,
            kind: "takeover",
            source: "SDK",
            observedAt,
            summary: "La prise en charge du run est observée.",
            mode: "SCRIPTED",
          },
          {
            key: `activity:${advanced.lastActivitySummary}`,
            kind: "activity",
            source: "SDK",
            observedAt,
            summary: "Le run est toujours en cours.",
            mode: "SCRIPTED",
          },
          ...(advanced.declaredBlockage
            ? [
                {
                  key: `blockage:${advanced.declaredBlockage}`,
                  kind: "blockage",
                  source: "SDK" as const,
                  observedAt,
                  summary: `Blocage déclaré par la qualification : ${advanced.declaredBlockage}.`,
                  mode: "SCRIPTED" as const,
                },
              ]
            : []),
        ],
      });
      return {
        attemptId: row.id,
        status: running?.status ?? row.status,
        live: running?.live ?? live,
        limits,
      };
    }
    if (advanced && advanced.status === "finished") {
      const nextLive: CursorLiveProjection = {
        ...live,
        agentId: advanced.agentId,
        runId: advanced.runId,
        terminalStatus: "finished",
        lastActivitySummary: advanced.lastActivitySummary,
        reportStatus: "RECEIVED",
        limits: [
          ...limits,
          "SCRIPTED_MODE",
          "SCRIPTED_PHASED_RECONCILED",
          "NO_REAL_SIDE_EFFECT",
        ],
        observationState: "current",
        observationFreshAt: new Date().toISOString(),
        observations: [
          {
            key: `natural-end:${row.id}`,
            kind: "natural_end",
            source: "SDK",
            observedAt: new Date().toISOString(),
            summary: "La fin du run est observée. Les restitutions ne sont pas déclarées reçues.",
            mode: "SCRIPTED",
          },
        ],
      };
      const phasedOriginal =
        nextLive.sdkOriginalReport ??
        sdkOriginalFromAdapterText({
          text: advanced.resultText,
          attemptId: row.id,
          mode: "SCRIPTED",
          agentId: nextLive.agentId,
          runId: nextLive.runId,
        });
      const phasedReport =
        phasedOriginal?.secretRestricted || phasedOriginal?.parseStatus === "too_large"
          ? null
          : advanced.resultText;
      if (claim && isClaimActive(claim)) {
        await persistCursorOwnedResult({
          attemptId: row.id,
          claimToken: claim.claimToken,
          resultJson: JSON.stringify({
            ...nextLive,
            reportMarkdown: phasedReport,
            sdkOriginalReport: phasedOriginal,
          }),
          status: "COMPLETED",
          release: true,
        });
      } else {
        await mergeLockedProjection(
          row.id,
          {
            ...nextLive,
            reportMarkdown: phasedReport,
            sdkOriginalReport: phasedOriginal,
          },
          { status: "COMPLETED" },
        );
      }
      // C21 — autonomous restitution (handoff→D8→Nora) without manual intermediate POSTs.
      try {
        const { collectTripleRestitution } = await import("./triple-restitution");
        await collectTripleRestitution({
          pilotId: input.pilotId,
          projectId: input.projectId,
          attemptId: row.id,
        });
        const { runAutonomousRestitutionAfterTerminal } = await import(
          "./cursor-autonomous-restitution"
        );
        await runAutonomousRestitutionAfterTerminal({
          pilotId: input.pilotId,
          projectId: input.projectId,
          attemptId: row.id,
          attachNoraCognitive: false,
        });
      } catch {
        /* collection must not break reconcile */
      }
      return {
        attemptId: row.id,
        status: "COMPLETED" as const,
        live: nextLive,
        limits: nextLive.limits ?? [],
        scriptedReportMarkdown: phasedReport,
      };
    }
  }

  if (row.status === "DISPATCHED" && plan.effectProviderMode === "LIVE") {
    if (!liveOwnerEffectPermitted({ plan, stopRequested: false }) || resolveCursorAdapterMode() !== "LIVE") {
      return {
        attemptId: row.id,
        status: row.status,
        live,
        limits: [...limits, "CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
      };
    }
  } else if (row.status === "DISPATCHED" && plan.effectProviderMode !== "SCRIPTED") {
    return {
      attemptId: row.id,
      status: row.status,
      live,
      limits: [...limits, "CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
    };
  }

  // LIVE: observe existing run — never a second send.
  // "unknown" from a prior failed observe is NOT terminal — re-observe.
  const liveNeedsObserve =
    !live.terminalStatus || live.terminalStatus === "unknown";
  if (
    row.status === "DISPATCHED" &&
    plan.effectProviderMode === "LIVE" &&
    liveNeedsObserve &&
    live.runId
  ) {
    await publishBufferedLiveActivities(row);
    const read = scheduleLiveProviderRead({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: row.id,
      runId: live.runId,
      agentId: live.agentId ?? null,
      workspaceCwd: plan.workspaceCwd,
    });
    if (input.providerRead !== "detach") await read;
    const current = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
    )[0];
    const persistedLive = current ? parseLive(current.resultJson) : live;
    return {
      attemptId: row.id,
      status: current?.status ?? row.status,
      live: persistedLive,
      limits: persistedLive.limits ?? [],
    };
  }

  if (row.status === "DISPATCHED" && !isClaimActive(claim)) {
    if (!live.runId && !live.agentId) {
      limits.push("ACK_OR_OWNERSHIP_LOST — état UNKNOWN, pas de redispatch aveugle");
      const nextLive: CursorLiveProjection = {
        ...live,
        terminalStatus: live.terminalStatus ?? "unknown",
        limits,
      };
      await db
        .update(effectAttempts)
        .set({
          status: "AMBIGUOUS",
          resultJson: JSON.stringify(nextLive),
          updatedAt: new Date(),
        })
        .where(and(eq(effectAttempts.id, row.id), eq(effectAttempts.status, "DISPATCHED")));
      return { attemptId: row.id, status: "AMBIGUOUS" as const, live: nextLive, limits };
    }
    limits.push("LEASE_INACTIVE_WITH_RUN_IDS — conserver DISPATCHED/UNKNOWN, pas de second send");
    return { attemptId: row.id, status: row.status, live, limits };
  }

  return { attemptId: row.id, status: row.status, live, limits };
}

export async function noteObservationUnavailable(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  reason: string;
}) {
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row || row.status === "COMPLETED" || row.status === "FAILED") return;
  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
  const observedAt = new Date().toISOString();
  await mergeLockedProjection(
    row.id,
    {
      observationState: "unavailable",
      observationSuspensionReason: input.reason,
      observations: [
        {
          key: `gap:${observedAt.slice(0, 16)}`,
          kind: "observation_gap",
          source: "STUDIO",
          observedAt,
          summary: "L'observation n'a pas abouti. La tentative n'est pas déclarée terminée.",
          mode: plan.effectProviderMode === "LIVE" ? "LIVE" : "SCRIPTED",
        },
      ],
    },
    { skipIfTerminal: true },
  );
}

export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed: number; skipped: number }> {
  const { devHistoricalStartupHeld } = await import("./cursor-autonomous-restitution");
  if (devHistoricalStartupHeld()) return { resumed: 0, skipped: 0 };
  if (resolveCursorAdapterMode() !== "SCRIPTED") return { resumed: 0, skipped: 0 };
  const rows = await db
    .select()
    .from(effectAttempts)
    .where(and(eq(effectAttempts.status, "AUTHORIZED"), eq(effectAttempts.kind, "CURSOR_EXECUTION")));
  let resumed = 0;
  let skipped = 0;
  for (const row of rows) {
    const live = parseLive(row.resultJson);
    if (live.stopRequestedAt || priorSendMayHaveOccurred(row.resultJson) || !row.decisionId) {
      skipped += 1;
      continue;
    }
    let plan: CursorExecutionPlan;
    try {
      plan = JSON.parse(row.planJson) as CursorExecutionPlan;
    } catch {
      skipped += 1;
      continue;
    }
    if (plan.effectProviderMode !== "SCRIPTED") {
      skipped += 1;
      continue;
    }
    try {
      await dispatchCursorExecution({
        pilotId: row.pilotId,
        projectId: row.projectId,
        attemptId: row.id,
      });
      resumed += 1;
    } catch {
      skipped += 1;
    }
  }
  return { resumed, skipped };
}

/** LIVE transmission is allowed by the stored mode and an absent STOP. A campaign record is not required. */
export function liveOwnerEffectPermitted(input: {
  plan: Pick<CursorExecutionPlan, "effectProviderMode">;
  stopRequested: boolean;
}): boolean {
  return (
    input.plan.effectProviderMode === "LIVE" &&
    resolveCursorAdapterMode() === "LIVE" &&
    !input.stopRequested
  );
}

export async function realQualificationAllows(
  plan: CursorExecutionPlan,
  _projectId: string,
  stopRequested: boolean,
  _attemptId: string,
): Promise<boolean> {
  return liveOwnerEffectPermitted({ plan, stopRequested });
}

/** HTTP projection. Internal callers keep the unfiltered service result. */
export async function presentCursorResultForPilot<T extends { live: CursorLiveProjection; scriptedReportMarkdown?: string | null }>(
  pilotId: string,
  projectId: string,
  result: T,
) {
  const secured = await presentLiveForConsultation(pilotId, projectId, result.live, true);
  return { ...result, live: secured, scriptedReportMarkdown: undefined };
}

async function presentLiveForConsultation(
  pilotId: string,
  projectId: string,
  live: CursorLiveProjection,
  includeContent: boolean,
): Promise<CursorLiveProjection> {
  const reportAccess = live.tripleRestitution?.sdk?.currentAccess;
  const reportAvailability = live.tripleRestitution?.sdk?.availability;
  const reportDenied =
    reportAccess === "inaccessible" ||
    reportAccess === "unidentified" ||
    reportAccess === "not_collected" ||
    reportAvailability === "rejected" ||
    reportAvailability === "incoherent" ||
    live.sdkOriginalReport?.secretRestricted === true ||
    live.sdkOriginalReport?.parseStatus === "rejected" ||
    live.sdkOriginalReport?.parseStatus === "too_large";
  const guardedReport = !reportDenied && live.reportMarkdown
    ? restrictIncomingContent(live.reportMarkdown, SDK_REPORT_MAX_BYTES)
    : null;
  const guardedOriginal = !reportDenied && live.sdkOriginalReport?.originalText
    ? restrictIncomingContent(live.sdkOriginalReport.originalText, SDK_REPORT_MAX_BYTES)
    : null;
  const reportText =
    guardedReport && !guardedReport.restricted && !guardedReport.tooLarge ? guardedReport.text : null;
  const originalText =
    guardedOriginal && !guardedOriginal.restricted && !guardedOriginal.tooLarge ? guardedOriginal.text : null;
  const { studioQualificationObservations: _internalObservations, ...consultable } = live;
  const base = {
    ...consultable,
    reportMarkdown: reportText,
    sdkOriginalReport: live.sdkOriginalReport
      ? {
          ...live.sdkOriginalReport,
          originalText,
        }
      : live.sdkOriginalReport,
  };
  const triple = base.tripleRestitution;
  if (!triple) return base;
  const guardedHandoff = triple.handoffMarkdown
    ? restrictIncomingContent(triple.handoffMarkdown, HANDOFF_MAX_BYTES)
    : null;
  const guardedManifest = triple.manifestText
    ? restrictIncomingContent(triple.manifestText, MANIFEST_MAX_BYTES)
    : null;
  const handoffRepository = canonicalGitHubRepository(triple.handoff.repository ?? null).canonical;
  const visibleTriple = {
    ...triple,
    handoffMarkdown:
      guardedHandoff && !guardedHandoff.restricted && !guardedHandoff.tooLarge ? guardedHandoff.text : null,
    manifestText:
      guardedManifest && !guardedManifest.restricted && !guardedManifest.tooLarge ? guardedManifest.text : null,
  };
  const productionRepository = canonicalGitHubRepository(visibleTriple.productions.repository ?? null).canonical;
  const { listProjectGitSources, readGitFile } = await import("@/domains/integrations/resource-service");
  const sources = await listProjectGitSources(pilotId, projectId);
  const handoffSource = handoffRepository
    ? sources.find((item) => item.fullName === handoffRepository && item.access === "current") ?? null
    : null;
  const source = productionRepository
    ? sources.find((item) => item.fullName === productionRepository && item.access === "current") ?? null
    : null;
  const refsHaveRepository = (visibleTriple.productionRefs ?? []).some((item) => item.repository?.trim());
  if (!handoffSource && !source && !refsHaveRepository) {
    const currentAccess = !handoffRepository && !productionRepository
      ? "not_collected" as const
      : "inaccessible" as const;
    return {
      ...base,
      tripleRestitution: {
        ...visibleTriple,
        handoffMarkdown: null,
        manifestText: null,
        handoff: { ...triple.handoff, currentAccess },
        productions: { ...triple.productions, currentAccess },
        productionRefs: (visibleTriple.productionRefs ?? []).map((item) => ({
          ...item,
          currentAccess,
          content: null,
        })),
      },
    };
  }
  const explicitRepositories = new Set(
    (visibleTriple.productionRefs ?? [])
      .map((item) => item.repository?.trim())
      .filter((value): value is string => Boolean(value)),
  );
  const productionRefs = [];
  for (const item of (visibleTriple.productionRefs ?? []).slice(0, 12)) {
    const itemRepository = item.repository?.trim() || (explicitRepositories.size === 0 ? productionRepository ?? "" : "");
    const itemSource = sources.find(
      (candidate) => candidate.fullName === itemRepository && candidate.access === "current",
    ) ?? null;
    if (!includeContent || !item.commitSha || !item.path || item.availability !== "accessible" || !itemSource) {
      productionRefs.push({
        ...item,
        currentAccess: itemSource ? ("authorized" as const) : ("unidentified" as const),
        content: null,
      });
      continue;
    }
    try {
      const file = await readGitFile({
        pilotId,
        projectId,
        repositoryId: itemSource.repositoryId,
        path: item.path,
        ref: item.commitSha,
      });
      const guardedFile = restrictIncomingContent(file.content, PRODUCTION_MAX_BYTES);
      productionRefs.push({
        ...item,
        currentAccess: "authorized" as const,
        content: guardedFile.restricted || guardedFile.tooLarge ? null : guardedFile.text,
        reason: guardedFile.restricted || guardedFile.tooLarge ? guardedFile.reason : item.reason,
      });
    } catch {
      productionRefs.push({
        ...item,
        currentAccess: "inaccessible" as const,
        content: null,
        reason: "ACCESS_NOT_CURRENT",
      });
    }
  }
  const handoffAuthorized = Boolean(handoffSource);
  return {
    ...base,
    tripleRestitution: {
      ...visibleTriple,
      handoffMarkdown: handoffAuthorized ? visibleTriple.handoffMarkdown : null,
      manifestText: handoffAuthorized ? visibleTriple.manifestText : null,
      handoff: {
        ...visibleTriple.handoff,
        currentAccess: handoffAuthorized ? "authorized" : handoffRepository ? "inaccessible" : "unidentified",
      },
      productions: { ...triple.productions, currentAccess: source ? "authorized" : "unidentified" },
      productionRefs,
    },
  };
}

export async function getCursorAttempt(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
  const live = await presentLiveForConsultation(
    input.pilotId,
    input.projectId,
    parseLive(row.resultJson),
    true,
  );
  return {
    attemptId: row.id,
    kind: row.kind,
    status: row.status,
    fingerprint: row.fingerprint,
    decisionId: row.decisionId,
    refused: executionRefusalRecorded(row),
    correlationKey: row.correlationKey,
    plan: JSON.parse(row.planJson) as CursorExecutionPlan,
    live,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listCursorAttempts(input: {
  pilotId: string;
  projectId: string;
}) {
  await assertProject(input.pilotId, input.projectId);
  const rows = await db
    .select()
    .from(effectAttempts)
    .where(
      and(
        eq(effectAttempts.pilotId, input.pilotId),
        eq(effectAttempts.projectId, input.projectId),
        eq(effectAttempts.kind, "CURSOR_EXECUTION"),
      ),
    );
  return Promise.all(rows.map(async (row) => ({
    attemptId: row.id,
    status: row.status,
    fingerprint: row.fingerprint,
    correlationKey: row.correlationKey,
    decisionId: row.decisionId,
    refused: executionRefusalRecorded(row),
    plan: JSON.parse(row.planJson) as CursorExecutionPlan,
    live: await presentLiveForConsultation(input.pilotId, input.projectId, parseLive(row.resultJson), false),
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  })));
}
