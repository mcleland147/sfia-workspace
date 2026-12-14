/**
 * D7 — intervention identity and contract version continuity.
 * One transaction covers the intervention, the version and its filiation.
 * A browser or model reference is checked, never trusted as authority.
 */

import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  cognitiveWorks,
  conversationTurnCommands,
  effectAttempts,
  realizationContinuityOperations,
  realizationHandoffs,
  realizationQualifications,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { canonicalContractOperationFingerprint, canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { contractConfirmationApplies } from "@/domains/conversation/investigation-state";
import {
  assertTurnFenceInTx,
  readCanonicalContractAdmission,
  type TurnOwnershipFence,
} from "@/domains/conversation/turn-command";
import { insertHumanDecision } from "@/domains/decisions/service";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import type { TechnicalContractBody } from "./types";
import { instructionFingerprint } from "./technical-contract-fingerprint";
import type { ContractReadiness } from "./technical-contract";

export type ContinuityOutcome = "CREATED" | "UNCHANGED" | "REPLAYED";
/** PRESENT is a handoff row. QUALIFIED is an established D8 verdict. Neither is invented. */
export type OriginDossier = "QUALIFIED" | "PRESENT" | "ABSENT" | "NOT_CORRECTIVE";
export type RealizationPosture =
  | "NONE"
  | "PREPARATORY"
  | "AUTHORIZED"
  | "RESERVED"
  | "UNCERTAIN"
  | "EXECUTED";

export type PersistedContractVersion = {
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  instructionFingerprint: string;
  status: "READY" | "DRAFT";
  readiness: ContractReadiness | null;
  cognitiveWorkId: string | null;
  cognitiveRevision: number | null;
  interventionId: string | null;
  correctsContractId: string | null;
  originAttemptId: string | null;
  outcome: ContinuityOutcome;
  /** False when the result is historical or its intervention is closed. It stays readable. */
  applicable: boolean;
  originDossier: OriginDossier;
};

/**
 * Deterministic pauses for concurrency tests. Production leaves them unset.
 * They run before the transaction, never while an external call is in progress.
 */
export const continuityTestHooks: {
  beforeReadyLock: null | (() => Promise<void>);
  beforeVersionLock: null | (() => Promise<void>);
  beforeCloseLock: null | (() => Promise<void>);
  beforePrepareLock: null | (() => Promise<void>);
  beforeAuthorityLock: null | (() => Promise<void>);
  afterClaimBeforeRecheck: null | (() => Promise<void>);
  beforeProviderCall: null | (() => Promise<void>);
  /** Runs inside the engagement transaction, after its locks and before the decision. */
  duringEngagementLock: null | (() => Promise<void>);
  /** Runs after the authority decision, while the engagement transaction still holds its locks. */
  afterAuthorityHeld: null | (() => Promise<void>);
  /** Test clock used only for the final lease check. Production leaves it unset. */
  engagementClock: null | (() => number);
  afterProviderEngagement: null | (() => Promise<void>);
  duringProviderHandling: null | (() => Promise<void>);
  beforeStopOutcomeWrite: null | (() => Promise<void>);
} = {
  beforeReadyLock: null,
  beforeVersionLock: null,
  beforeCloseLock: null,
  beforePrepareLock: null,
  beforeAuthorityLock: null,
  afterClaimBeforeRecheck: null,
  beforeProviderCall: null,
  duringEngagementLock: null,
  afterAuthorityHeld: null,
  engagementClock: null,
  afterProviderEngagement: null,
  duringProviderHandling: null,
  beforeStopOutcomeWrite: null,
};

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** Owner result of one command. Absent when that command never materialized a contract. */
export async function findPersistedContractByOperation(input: {
  pilotId: string;
  projectId: string;
  operationId: string;
}) {
  const recorded = (
    await db
      .select()
      .from(realizationContinuityOperations)
      .where(
        and(
          eq(realizationContinuityOperations.projectId, input.projectId),
          eq(realizationContinuityOperations.pilotId, input.pilotId),
          eq(realizationContinuityOperations.operationId, input.operationId),
        ),
      )
      .limit(1)
  )[0];
  if (!recorded) return null;
  const row = (
    await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.id, recorded.contractId))
      .limit(1)
  )[0];
  if (!row || row.projectId !== input.projectId || row.pilotId !== input.pilotId) return null;
  return {
    contractId: row.id,
    contractKey: row.contractKey,
    version: row.version,
    fingerprint: row.fingerprint,
    status: row.status,
  };
}

/** One project lock orders versioning, closure, READY, prepare, authorization and claim. */
export async function lockRealization(tx: Tx, projectId: string) {
  const key = `${projectId}:realization`;
  await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${key}))`);
}

async function loadOwnedIntervention(
  tx: Pick<typeof db, "select">,
  interventionId: string,
  projectId: string,
  pilotId: string,
) {
  const intervention = (
    await tx
      .select()
      .from(realizationInterventions)
      .where(eq(realizationInterventions.id, interventionId))
      .limit(1)
  )[0];
  if (!intervention || intervention.projectId !== projectId || intervention.ownerPilotId !== pilotId) {
    return null;
  }
  return intervention;
}

/** Historical contracts have no intervention. A closed one refuses a new effect without rewriting history. */
export async function assertInterventionAllowsNewEffect(
  tx: Pick<typeof db, "select">,
  input: { interventionId: string | null; projectId: string; pilotId: string },
) {
  if (!input.interventionId) return;
  const intervention = await loadOwnedIntervention(
    tx,
    input.interventionId,
    input.projectId,
    input.pilotId,
  );
  if (!intervention) throw new StudioError("NOT_FOUND", "Intervention introuvable");
  if (intervention.status !== "OPEN") {
    throw new StudioError("CONFLICT", "Intervention clôturée — aucun nouvel effet", {
      exposeMessage: true,
    });
  }
}

async function interventionClosed(
  tx: Pick<typeof db, "select">,
  interventionId: string | null,
  projectId: string,
  pilotId: string,
) {
  if (!interventionId) return false;
  const intervention = await loadOwnedIntervention(tx, interventionId, projectId, pilotId);
  return !intervention || intervention.status !== "OPEN";
}

type ContractRow = typeof technicalContracts.$inferSelect;

function isUniqueViolation(error: unknown): boolean {
  const seen = new Set<unknown>();
  let current: unknown = error;
  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const code = (current as { code?: string }).code;
    if (code === "23505") return true;
    current = (current as { cause?: unknown }).cause;
  }
  return false;
}

function readinessOf(row: ContractRow): ContractReadiness | null {
  if (!row.readinessJson) return null;
  try {
    return JSON.parse(row.readinessJson) as ContractReadiness;
  } catch {
    return null;
  }
}

function toPersisted(
  row: ContractRow,
  outcome: ContinuityOutcome,
  applicable: boolean,
  originDossier: OriginDossier = "NOT_CORRECTIVE",
): PersistedContractVersion {
  return {
    contractId: row.id,
    contractKey: row.contractKey,
    version: row.version,
    fingerprint: row.fingerprint,
    instructionFingerprint: instructionFingerprint(row.instructionText),
    status: row.status === "READY" ? "READY" : "DRAFT",
    readiness: readinessOf(row),
    cognitiveWorkId: row.cognitiveWorkId ?? null,
    cognitiveRevision: row.cognitiveRevision ?? null,
    interventionId: row.interventionId ?? null,
    correctsContractId: row.correctsContractId ?? null,
    originAttemptId: row.originAttemptId ?? null,
    outcome,
    applicable,
    originDossier,
  };
}

function sameRef(left?: string | null, right?: string | null) {
  return (left ?? null) === (right ?? null);
}

function refusedBeforeProvider(resultJson: string | null | undefined): boolean {
  if (sendMayHaveOccurred(resultJson)) return false;
  try {
    const live = JSON.parse(resultJson || "{}") as { limits?: unknown };
    return Array.isArray(live.limits) && live.limits.includes("MANDATE_OBSOLETE_AFTER_CLAIM");
  } catch {
    return false;
  }
}

function sendMayHaveOccurred(resultJson: string | null | undefined): boolean {
  try {
    const live = JSON.parse(resultJson || "{}") as Record<string, unknown>;
    return Boolean(
      live.sendRequestedAt || live.ackReceivedAt || live.runObservedAt || live.agentId || live.runId,
    );
  } catch {
    return false;
  }
}

const POSTURE_RANK: Record<RealizationPosture, number> = {
  NONE: 0,
  PREPARATORY: 1,
  AUTHORIZED: 2,
  EXECUTED: 3,
  RESERVED: 4,
  UNCERTAIN: 5,
};

function postureOfAttempt(attempt: {
  kind: string;
  status: string;
  resultJson: string | null;
}): RealizationPosture {
  if (attempt.kind !== "CURSOR_EXECUTION") return "NONE";
  if (attempt.status === "AMBIGUOUS") return "UNCERTAIN";
  if (attempt.status === "DISPATCHED") return "RESERVED";
  if (attempt.status === "FAILED" && refusedBeforeProvider(attempt.resultJson)) return "NONE";
  if (
    attempt.status === "COMPLETED" ||
    attempt.status === "FAILED" ||
    attempt.status === "CONFLICT" ||
    sendMayHaveOccurred(attempt.resultJson)
  ) {
    return "EXECUTED";
  }
  if (attempt.status === "AUTHORIZED") return "AUTHORIZED";
  if (attempt.status === "PREPARED") return "PREPARATORY";
  return "NONE";
}

async function postureForContractKey(
  tx: Pick<typeof db, "select">,
  projectId: string,
  pilotId: string,
  contractKey: string,
): Promise<RealizationPosture> {
  const attempts = await tx
    .select({
      kind: effectAttempts.kind,
      status: effectAttempts.status,
      resultJson: effectAttempts.resultJson,
      planJson: effectAttempts.planJson,
    })
    .from(effectAttempts)
    .where(and(eq(effectAttempts.projectId, projectId), eq(effectAttempts.pilotId, pilotId)));
  let posture: RealizationPosture = "NONE";
  for (const attempt of attempts) {
    let planKey: string | null = null;
    try {
      planKey = (JSON.parse(attempt.planJson) as { contractKey?: string }).contractKey ?? null;
    } catch {
      planKey = null;
    }
    if (planKey !== contractKey) continue;
    const next = postureOfAttempt(attempt);
    if (POSTURE_RANK[next] > POSTURE_RANK[posture]) posture = next;
  }
  return posture;
}

/**
 * A mandate that was never sent stays recorded on its own version.
 * It does not block the current version. A reserved, uncertain or executed attempt does.
 */
export async function postureBlockingNewAttempt(
  tx: Pick<typeof db, "select">,
  input: { projectId: string; pilotId: string; contractKey: string; contractId: string },
): Promise<RealizationPosture> {
  const attempts = await tx
    .select({
      kind: effectAttempts.kind,
      status: effectAttempts.status,
      resultJson: effectAttempts.resultJson,
      planJson: effectAttempts.planJson,
    })
    .from(effectAttempts)
    .where(and(eq(effectAttempts.projectId, input.projectId), eq(effectAttempts.pilotId, input.pilotId)));
  let posture: RealizationPosture = "NONE";
  for (const attempt of attempts) {
    let plan: { contractKey?: string; contractId?: string } = {};
    try {
      plan = JSON.parse(attempt.planJson) as typeof plan;
    } catch {
      continue;
    }
    if (plan.contractKey !== input.contractKey) continue;
    const next = postureOfAttempt(attempt);
    if ((next === "AUTHORIZED" || next === "PREPARATORY") && plan.contractId !== input.contractId) {
      continue;
    }
    if (POSTURE_RANK[next] > POSTURE_RANK[posture]) posture = next;
  }
  return posture;
}

function refuseMutationForPosture(posture: RealizationPosture) {
  if (posture === "UNCERTAIN") {
    throw new StudioError(
      "CONFLICT",
      "Effet incertain — réconcilier avant toute nouvelle réalisation",
      { exposeMessage: true },
    );
  }
  if (posture === "RESERVED") {
    throw new StudioError(
      "CONFLICT",
      "Réalisation réservée — une nouvelle version ne peut pas la remplacer",
      { exposeMessage: true },
    );
  }
  if (posture === "EXECUTED") {
    throw new StudioError(
      "CONFLICT",
      "Contrat déjà réalisé — une nouvelle réalisation exige un nouveau contrat",
      { exposeMessage: true },
    );
  }
}

async function contractHasOpenAttempt(
  tx: Tx,
  projectId: string,
  pilotId: string,
  contractKey: string,
) {
  const max = await latestVersion(tx, projectId, contractKey);
  const attempts = await tx
    .select({
      status: effectAttempts.status,
      planJson: effectAttempts.planJson,
      kind: effectAttempts.kind,
      resultJson: effectAttempts.resultJson,
    })
    .from(effectAttempts)
    .where(and(eq(effectAttempts.projectId, projectId), eq(effectAttempts.pilotId, pilotId)));
  return attempts.some((attempt) => {
    if (attempt.kind !== "CURSOR_EXECUTION") return false;
    let plan: { contractKey?: string; contractVersion?: number } = {};
    try {
      plan = JSON.parse(attempt.planJson) as typeof plan;
    } catch {
      plan = {};
    }
    if (plan.contractKey !== contractKey) return false;
    if (attempt.status === "DISPATCHED" || attempt.status === "AMBIGUOUS") return true;
    if (attempt.status !== "PREPARED" && attempt.status !== "AUTHORIZED") return false;
    if (plan.contractVersion == null || plan.contractVersion === max) return true;
    return sendMayHaveOccurred(attempt.resultJson);
  });
}

export async function contractRealizationPosture(input: {
  pilotId: string;
  projectId: string;
  contractKey: string;
}): Promise<RealizationPosture> {
  return postureForContractKey(db, input.projectId, input.pilotId, input.contractKey);
}

function assertSameOperation(
  stored: {
    contractKey: string;
    fingerprint: string;
    basedOnContractId: string | null;
    correctsContractId: string | null;
    originAttemptId: string | null;
    interventionId: string | null;
  },
  input: {
    contractKey: string;
    fingerprint: string;
    basedOnContractId?: string | null;
    correctsContractId?: string | null;
    originAttemptId?: string | null;
    interventionId?: string | null;
  },
) {
  const same =
    stored.contractKey === input.contractKey &&
    stored.fingerprint === input.fingerprint &&
    sameRef(stored.basedOnContractId, input.basedOnContractId) &&
    sameRef(stored.correctsContractId, input.correctsContractId) &&
    sameRef(stored.originAttemptId, input.originAttemptId) &&
    (!input.interventionId || stored.interventionId === input.interventionId);
  if (!same) {
    throw new StudioError(
      "CONFLICT",
      "Conflit de payload — cette opération a déjà un résultat différent",
      { exposeMessage: true },
    );
  }
}

async function rememberOperation(
  tx: Tx,
  input: {
    projectId: string;
    pilotId: string;
    contractKey: string;
    fingerprint: string;
    continuityOperationId?: string | null;
    basedOnContractId?: string | null;
    correctsContractId?: string | null;
    originAttemptId?: string | null;
  },
  result: { id: string; interventionId: string | null; correctsContractId: string | null; originAttemptId: string | null },
  nature: "CREATE" | "REVISE" | "UNCHANGED" | "CORRECTIVE",
) {
  if (!input.continuityOperationId) return;
  await tx.insert(realizationContinuityOperations).values({
    id: newId("rcop"),
    projectId: input.projectId,
    pilotId: input.pilotId,
    operationId: input.continuityOperationId,
    contractId: result.id,
    contractKey: input.contractKey,
    fingerprint: input.fingerprint,
    basedOnContractId: input.basedOnContractId ?? null,
    correctsContractId: input.correctsContractId ?? null,
    originAttemptId: input.originAttemptId ?? null,
    interventionId: result.interventionId,
    operationNature: nature,
    createdAt: new Date(),
  });
}

async function assertCorrectiveAttempt(
  tx: Tx,
  input: {
    projectId: string;
    pilotId: string;
    origin: ContractRow;
    originAttemptId: string;
  },
): Promise<OriginDossier> {
  const originPosture = await postureForContractKey(
    tx,
    input.projectId,
    input.pilotId,
    input.origin.contractKey,
  );
  if (originPosture === "UNCERTAIN" || originPosture === "RESERVED") {
    throw new StudioError(
      "CONFLICT",
      "Réalisation d'origine active ou incertaine — réconcilier avant le contrat correctif",
      { exposeMessage: true },
    );
  }
  const attempt = (
    await tx
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.originAttemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!attempt) throw new StudioError("NOT_FOUND", "Tentative d'origine introuvable");
  if (attempt.kind !== "CURSOR_EXECUTION") {
    throw new StudioError(
      "INVALID_REQUEST",
      "Seule une tentative Cursor de la version d'origine peut fonder un correctif",
      { exposeMessage: true },
    );
  }
  let plan: { contractId?: string; contractKey?: string; contractVersion?: number; contractFingerprint?: string } = {};
  try {
    plan = JSON.parse(attempt.planJson) as typeof plan;
  } catch {
    plan = {};
  }
  if (plan.contractId !== input.origin.id || plan.contractKey !== input.origin.contractKey) {
    throw new StudioError(
      "CONFLICT",
      "La tentative ne correspond pas au contrat d'origine",
      { exposeMessage: true },
    );
  }
  if (plan.contractVersion != null && plan.contractVersion !== input.origin.version) {
    throw new StudioError("CONFLICT", "La tentative vise une autre version du contrat d'origine", {
      exposeMessage: true,
    });
  }
  if (plan.contractFingerprint && plan.contractFingerprint !== input.origin.fingerprint) {
    throw new StudioError("CONFLICT", "L'empreinte de la tentative ne correspond pas à l'origine", {
      exposeMessage: true,
    });
  }
  const attemptPosture = postureOfAttempt(attempt);
  if (attemptPosture !== "EXECUTED") {
    throw new StudioError(
      "CONFLICT",
      "La tentative d'origine n'est pas une réalisation exécutée",
      { exposeMessage: true },
    );
  }
  return dossierFor(tx, attempt.id);
}

/**
 * ABSENT: no handoff and no qualification.
 * PRESENT: a handoff or an indeterminate qualification exists.
 * QUALIFIED: a persisted verdict is CONFORMING. This function does not create one.
 */
async function dossierFor(tx: Tx, attemptId: string | null): Promise<OriginDossier> {
  if (!attemptId) return "ABSENT";
  const qualification = (
    await tx
      .select({ verdict: realizationQualifications.verdict, limitsJson: realizationQualifications.limitsJson })
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, attemptId))
      .limit(1)
  )[0];
  const judgmentAbsent = String(qualification?.limitsJson ?? "").includes("STUDIO_JUDGMENT:ABSENT");
  if (!judgmentAbsent && qualification?.verdict === "CONFORMING") return "QUALIFIED";
  const handoff = (
    await tx
      .select({ id: realizationHandoffs.id })
      .from(realizationHandoffs)
      .where(eq(realizationHandoffs.attemptId, attemptId))
      .limit(1)
  )[0];
  if (handoff || (qualification && !judgmentAbsent)) return "PRESENT";
  return "ABSENT";
}

async function latestVersion(
  tx: Pick<typeof db, "select">,
  projectId: string,
  contractKey: string,
) {
  const row = (
    await tx
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(
        and(
          eq(technicalContracts.projectId, projectId),
          eq(technicalContracts.contractKey, contractKey),
        ),
      )
      .orderBy(desc(technicalContracts.version))
      .limit(1)
  )[0];
  return row?.version ?? null;
}

export async function contractVersionIsCurrent(input: {
  projectId: string;
  contractKey: string;
  version: number;
  reader?: Pick<typeof db, "select">;
}) {
  const current = await latestVersion(input.reader ?? db, input.projectId, input.contractKey);
  return current != null && current === input.version;
}

export async function assertCurrentContractVersion(input: {
  projectId: string;
  contractKey: string;
  version: number;
}) {
  const current = await contractVersionIsCurrent(input);
  if (!current) {
    throw new StudioError(
      "CONFLICT",
      "Version historique — elle ne peut plus être qualifiée ni exécutée",
      { exposeMessage: true },
    );
  }
}

export async function resolvePreparationContractKey(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  contractKey?: string | null;
}): Promise<{ contractKey: string | null; interventionId: string | null; ambiguous: boolean }> {
  if (input.contractKey?.trim()) {
    const row = (
      await db
        .select({
          contractKey: technicalContracts.contractKey,
          interventionId: technicalContracts.interventionId,
          projectId: technicalContracts.projectId,
          pilotId: technicalContracts.pilotId,
        })
        .from(technicalContracts)
        .where(eq(technicalContracts.contractKey, input.contractKey.trim()))
        .limit(1)
    )[0];
    if (!row) {
      return { contractKey: null, interventionId: null, ambiguous: false };
    }
    if (row.projectId !== input.projectId || row.pilotId !== input.pilotId) {
      throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    }
    return {
      contractKey: row.contractKey,
      interventionId: row.interventionId ?? null,
      ambiguous: false,
    };
  }
  const rows = await db
    .select({
      contractKey: technicalContracts.contractKey,
      interventionId: technicalContracts.interventionId,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, input.projectId),
        eq(technicalContracts.pilotId, input.pilotId),
        eq(technicalContracts.preparationId, input.preparationId),
      ),
    );
  const keys = [...new Set(rows.map((row) => row.contractKey))];
  if (keys.length > 1) {
    const interventions = [...new Set(rows.map((row) => row.interventionId).filter((id): id is string => Boolean(id)))];
    return {
      contractKey: null,
      interventionId: interventions.length === 1 ? interventions[0]! : null,
      ambiguous: true,
    };
  }
  if (keys.length === 0) return { contractKey: null, interventionId: null, ambiguous: false };
  return {
    contractKey: keys[0]!,
    interventionId: rows.find((row) => row.contractKey === keys[0])?.interventionId ?? null,
    ambiguous: false,
  };
}

export async function persistRealizationContractVersion(input: {
  pilotId: string;
  projectId: string;
  preparationId?: string | null;
  contractKey: string;
  body: TechnicalContractBody;
  fingerprint: string;
  status: "DRAFT" | "READY";
  readiness: ContractReadiness;
  sourceTurnCommandId?: string | null;
  cognitiveWorkId?: string | null;
  cognitiveRevision?: number | null;
  continuityOperationId?: string | null;
  basedOnContractId?: string | null;
  interventionId?: string | null;
  interventionTitle?: string | null;
  interventionObjective?: string | null;
  correctsContractId?: string | null;
  originAttemptId?: string | null;
  /**
   * attach uses the resolved intervention.
   * create opens one only for an identified first mission or new mission.
   * Omitted keeps the historical direct-write create, outside the conversation resolver.
   */
  interventionAct?: "attach" | "create";
  turnFence?: TurnOwnershipFence | null;
  admittedFingerprint?: string | null;
}): Promise<PersistedContractVersion> {
  if (continuityTestHooks.beforeVersionLock) await continuityTestHooks.beforeVersionLock();
  try {
    return await writeVersion(input);
  } catch (error) {
    if (!isUniqueViolation(error)) throw error;
    return await writeVersion(input);
  }
}

async function writeVersion(
  input: {
    pilotId: string;
    projectId: string;
    preparationId?: string | null;
    contractKey: string;
    body: TechnicalContractBody;
    fingerprint: string;
    status: "DRAFT" | "READY";
    readiness: ContractReadiness;
    sourceTurnCommandId?: string | null;
    cognitiveWorkId?: string | null;
    cognitiveRevision?: number | null;
    continuityOperationId?: string | null;
    basedOnContractId?: string | null;
    interventionId?: string | null;
    interventionTitle?: string | null;
    interventionObjective?: string | null;
    correctsContractId?: string | null;
    originAttemptId?: string | null;
    interventionAct?: "attach" | "create";
    turnFence?: TurnOwnershipFence | null;
    admittedFingerprint?: string | null;
  },
): Promise<PersistedContractVersion> {
  return db.transaction(async (tx) => {
    if (input.turnFence) {
      const owned = await assertTurnFenceInTx(tx, input.turnFence);
      if (!owned) {
        throw new StudioError("CONFLICT", "Propriété du tour perdue — aucune matérialisation", {
          exposeMessage: true,
        });
      }
      const admission = readCanonicalContractAdmission(
        (
          await tx
            .select({ resultJson: conversationTurnCommands.resultJson })
            .from(conversationTurnCommands)
            .where(eq(conversationTurnCommands.id, input.turnFence.commandId))
            .limit(1)
        )[0]?.resultJson ?? null,
      );
      const production = canonicalContractProduction(admission?.production);
      const durableFingerprint = production ? canonicalContractOperationFingerprint(production) : null;
      if (
        !admission ||
        admission.commandId !== input.turnFence.commandId ||
        !durableFingerprint ||
        durableFingerprint !== admission.fingerprint ||
        durableFingerprint !== input.admittedFingerprint
      ) {
        throw new StudioError("CONFLICT", "Opération contractuelle non admise durablement", {
          exposeMessage: true,
        });
      }
    }
    await lockRealization(tx, input.projectId);

    if (input.continuityOperationId) {
      const recorded = (
        await tx
          .select()
          .from(realizationContinuityOperations)
          .where(
            and(
              eq(realizationContinuityOperations.projectId, input.projectId),
              eq(realizationContinuityOperations.pilotId, input.pilotId),
              eq(realizationContinuityOperations.operationId, input.continuityOperationId),
            ),
          )
          .limit(1)
      )[0];
      if (recorded) {
        assertSameOperation(recorded, input);
        const stored = (
          await tx
            .select()
            .from(technicalContracts)
            .where(eq(technicalContracts.id, recorded.contractId))
            .limit(1)
        )[0];
        if (!stored) throw new StudioError("INTERNAL", "Résultat d'opération introuvable");
        const current = await latestVersion(tx, input.projectId, stored.contractKey);
        const dossier = stored.correctsContractId
          ? await dossierFor(tx, stored.originAttemptId)
          : "NOT_CORRECTIVE";
        const closed = await interventionClosed(
          tx,
          stored.interventionId,
          input.projectId,
          input.pilotId,
        );
        return toPersisted(stored, "REPLAYED", current === stored.version && !closed, dossier);
      }
      const legacy = (
        await tx
          .select()
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.projectId, input.projectId),
              eq(technicalContracts.pilotId, input.pilotId),
              eq(technicalContracts.continuityOperationId, input.continuityOperationId),
            ),
          )
          .limit(1)
      )[0];
      if (legacy) {
        if (legacy.contractKey !== input.contractKey || legacy.fingerprint !== input.fingerprint) {
          throw new StudioError(
            "CONFLICT",
            "Conflit de payload — cette opération a déjà un résultat différent",
            { exposeMessage: true },
          );
        }
        const current = await latestVersion(tx, input.projectId, legacy.contractKey);
        const closed = await interventionClosed(
          tx,
          legacy.interventionId,
          input.projectId,
          input.pilotId,
        );
        return toPersisted(legacy, "REPLAYED", current === legacy.version && !closed);
      }
    }

    const latest = (
      await tx
        .select()
        .from(technicalContracts)
        .where(
          and(
            eq(technicalContracts.projectId, input.projectId),
            eq(technicalContracts.contractKey, input.contractKey),
          ),
        )
        .orderBy(desc(technicalContracts.version))
        .limit(1)
    )[0];

    if (latest && latest.pilotId !== input.pilotId) {
      throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    }

    if (latest && latest.fingerprint === input.fingerprint) {
      if (input.interventionId && input.interventionId !== latest.interventionId) {
        throw new StudioError("CONFLICT", "Même contenu, intervention différente", {
          exposeMessage: true,
        });
      }
      if (input.basedOnContractId && input.basedOnContractId !== latest.id) {
        throw new StudioError("CONFLICT", "Même contenu, prédécesseur incohérent", {
          exposeMessage: true,
        });
      }
      if (
        input.correctsContractId &&
        input.correctsContractId !== (latest.correctsContractId ?? null)
      ) {
        throw new StudioError("CONFLICT", "Même contenu, filiation corrective différente", {
          exposeMessage: true,
        });
      }
      if (input.originAttemptId && input.originAttemptId !== (latest.originAttemptId ?? null)) {
        throw new StudioError("CONFLICT", "Même contenu, tentative d'origine différente", {
          exposeMessage: true,
        });
      }
      const closed = await interventionClosed(
        tx,
        latest.interventionId,
        input.projectId,
        input.pilotId,
      );
      await rememberOperation(tx, input, latest, "UNCHANGED");
      return toPersisted(latest, "UNCHANGED", !closed);
    }

    const posture = latest
      ? await postureForContractKey(tx, input.projectId, input.pilotId, input.contractKey)
      : "NONE";
    refuseMutationForPosture(posture);

    if (latest && input.basedOnContractId && input.basedOnContractId !== latest.id) {
      throw new StudioError(
        "CONFLICT",
        "Révision demandée depuis une version qui n'est plus la version courante",
        { exposeMessage: true },
      );
    }

    if (
      latest?.correctsContractId &&
      input.correctsContractId &&
      input.correctsContractId !== latest.correctsContractId
    ) {
      throw new StudioError(
        "CONFLICT",
        "La filiation corrective ne peut pas changer entre deux versions",
        { exposeMessage: true },
      );
    }
    if (
      latest?.originAttemptId &&
      input.originAttemptId &&
      input.originAttemptId !== latest.originAttemptId
    ) {
      throw new StudioError(
        "CONFLICT",
        "La tentative d'origine ne peut pas changer entre deux versions",
        { exposeMessage: true },
      );
    }

    let interventionId = input.interventionId ?? latest?.interventionId ?? null;
    let correctsContractId = input.correctsContractId ?? latest?.correctsContractId ?? null;
    const originAttemptId = input.originAttemptId ?? latest?.originAttemptId ?? null;
    let originDossier: OriginDossier = correctsContractId ? "ABSENT" : "NOT_CORRECTIVE";

    if (input.correctsContractId && !latest) {
      const origin = (
        await tx
          .select()
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.id, input.correctsContractId),
              eq(technicalContracts.projectId, input.projectId),
              eq(technicalContracts.pilotId, input.pilotId),
            ),
          )
          .limit(1)
      )[0];
      if (!origin) throw new StudioError("NOT_FOUND", "Contrat d'origine introuvable");
      if (origin.contractKey === input.contractKey) {
        throw new StudioError(
          "INVALID_REQUEST",
          "Un contrat correctif est un nouveau contrat, pas une version du même",
          { exposeMessage: true },
        );
      }
      if (!origin.interventionId) {
        throw new StudioError(
          "AMBIGUOUS",
          "Le contrat d'origine n'a pas d'intervention qualifiée",
          { exposeMessage: true },
        );
      }
      if (input.interventionId && input.interventionId !== origin.interventionId) {
        throw new StudioError(
          "CONFLICT",
          "Le contrat correctif doit rester dans l'intervention d'origine",
          { exposeMessage: true },
        );
      }
      interventionId = origin.interventionId;
      correctsContractId = origin.id;
      if (!input.originAttemptId) {
        throw new StudioError(
          "AMBIGUOUS",
          "Tentative d'origine requise pour un contrat correctif — aucune preuve inventée",
          { exposeMessage: true },
        );
      }
      originDossier = await assertCorrectiveAttempt(tx, {
        projectId: input.projectId,
        pilotId: input.pilotId,
        origin,
        originAttemptId: input.originAttemptId,
      });
    }

    if (latest && !latest.interventionId) {
      throw new StudioError(
        "AMBIGUOUS",
        "Contrat historique sans intervention — rattachement non inventé",
        { exposeMessage: true },
      );
    }

    if (input.originAttemptId && latest) {
      const originRow = latest.correctsContractId
        ? (
            await tx
              .select()
              .from(technicalContracts)
              .where(eq(technicalContracts.id, latest.correctsContractId))
              .limit(1)
          )[0]
        : null;
      if (!originRow) {
        throw new StudioError("CONFLICT", "Révision corrective sans contrat d'origine stable", {
          exposeMessage: true,
        });
      }
      originDossier = await assertCorrectiveAttempt(tx, {
        projectId: input.projectId,
        pilotId: input.pilotId,
        origin: originRow,
        originAttemptId: input.originAttemptId,
      });
    } else if (originAttemptId && correctsContractId) {
      originDossier = await dossierFor(tx, originAttemptId);
    }

    if (!interventionId) {
      if (input.interventionAct === "attach") {
        throw new StudioError(
          "AMBIGUOUS",
          "Intervention non décidée — aucune création implicite",
          { exposeMessage: true },
        );
      }
      interventionId = newId("riv");
      const now = new Date();
      await tx.insert(realizationInterventions).values({
        id: interventionId,
        projectId: input.projectId,
        ownerPilotId: input.pilotId,
        title: (input.interventionTitle || input.body.title || "Réalisation").slice(0, 200),
        objective: (
          input.interventionObjective ||
          input.body.volets.mission ||
          input.body.engagements.willDo
        ).slice(0, 2000),
        status: "OPEN",
        createdAt: now,
        updatedAt: now,
      });
    } else {
      const intervention = (
        await tx
          .select()
          .from(realizationInterventions)
          .where(eq(realizationInterventions.id, interventionId))
          .for("update")
          .limit(1)
      )[0];
      if (
        !intervention ||
        intervention.projectId !== input.projectId ||
        intervention.ownerPilotId !== input.pilotId
      ) {
        throw new StudioError("NOT_FOUND", "Intervention introuvable");
      }
      if (intervention.status !== "OPEN") {
        throw new StudioError("CONFLICT", "Intervention clôturée", { exposeMessage: true });
      }
      if (latest?.interventionId && latest.interventionId !== intervention.id) {
        throw new StudioError(
          "CONFLICT",
          "Les versions d'un contrat restent dans la même intervention",
          { exposeMessage: true },
        );
      }
    }

    const siblingTitles = await tx
      .select({
        contractKey: technicalContracts.contractKey,
        title: technicalContracts.title,
        version: technicalContracts.version,
      })
      .from(technicalContracts)
      .where(eq(technicalContracts.interventionId, interventionId));
    if (
      duplicateContractTitle({
        contractKey: input.contractKey,
        title: input.body.title,
        rows: siblingTitles,
      })
    ) {
      throw new StudioError(
        "CONFLICT",
        "Un autre contrat de cette intervention porte déjà ce titre. Proposez un titre distinct.",
        { exposeMessage: true },
      );
    }

    const id = newId("tctr");
    const now = new Date();
    await tx.insert(technicalContracts).values({
      id,
      projectId: input.projectId,
      pilotId: input.pilotId,
      preparationId: input.preparationId ?? latest?.preparationId ?? null,
      contractKey: input.contractKey,
      version: (latest?.version ?? 0) + 1,
      fingerprint: input.fingerprint,
      status: input.status,
      title: input.body.title,
      engagementsJson: JSON.stringify(input.body.engagements),
      voletsJson: JSON.stringify(input.body.volets),
      instructionText: input.body.instructionText,
      risksJson: JSON.stringify(input.body.risks),
      exclusionsJson: JSON.stringify(input.body.exclusions),
      acceptanceJson: JSON.stringify(input.body.acceptance),
      executorJson: JSON.stringify(input.body.executor),
      stopConditionsJson: JSON.stringify(input.body.stopConditions),
      reversibilityLimitsJson: JSON.stringify(input.body.reversibilityLimits ?? []),
      gitScopeJson: input.body.gitScope ? JSON.stringify(input.body.gitScope) : null,
      readinessJson: JSON.stringify({
        ...input.readiness,
        cognitiveFiliation: {
          workId: input.cognitiveWorkId ?? null,
          revision: input.cognitiveRevision ?? null,
          preparationId: input.preparationId ?? null,
        },
      }),
      sourceTurnCommandId: input.sourceTurnCommandId ?? null,
      supersedesContractId: latest?.id ?? null,
      cognitiveWorkId: input.cognitiveWorkId ?? null,
      cognitiveRevision: input.cognitiveRevision ?? null,
      interventionId,
      continuityOperationId: input.continuityOperationId ?? null,
      correctsContractId,
      originAttemptId,
      createdAt: now,
      updatedAt: now,
    });

    const stored = (
      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, id)).limit(1)
    )[0];
    if (!stored) throw new StudioError("INTERNAL", "Version contractuelle non relue");
    const nature = input.correctsContractId && !latest ? "CORRECTIVE" : latest ? "REVISE" : "CREATE";
    await rememberOperation(tx, input, stored, nature);
    return toPersisted(stored, "CREATED", true, originDossier);
  });
}

export function duplicateContractTitle(input: {
  contractKey: string;
  title: string;
  rows: Array<{ contractKey: string; title: string; version: number }>;
}): boolean {
  const title = input.title.trim();
  if (!title) return false;
  const latest = new Map<string, { title: string; version: number }>();
  for (const row of input.rows) {
    const current = latest.get(row.contractKey);
    if (!current || row.version > current.version) {
      latest.set(row.contractKey, { title: row.title, version: row.version });
    }
  }
  for (const [key, row] of latest) {
    if (key !== input.contractKey && row.title.trim() === title) return true;
  }
  return false;
}

export async function listRealizationInterventions(input: {
  pilotId: string;
  projectId: string;
}) {
  const interventions = await db
    .select()
    .from(realizationInterventions)
    .where(
      and(
        eq(realizationInterventions.projectId, input.projectId),
        eq(realizationInterventions.ownerPilotId, input.pilotId),
      ),
    )
    .orderBy(desc(realizationInterventions.createdAt));
  const contracts = await db
    .select({
      id: technicalContracts.id,
      contractKey: technicalContracts.contractKey,
      version: technicalContracts.version,
      status: technicalContracts.status,
      fingerprint: technicalContracts.fingerprint,
      interventionId: technicalContracts.interventionId,
      supersedesContractId: technicalContracts.supersedesContractId,
      correctsContractId: technicalContracts.correctsContractId,
      originAttemptId: technicalContracts.originAttemptId,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, input.projectId),
        eq(technicalContracts.pilotId, input.pilotId),
      ),
    )
    .orderBy(desc(technicalContracts.version));
  return interventions.map((intervention) => ({
    id: intervention.id,
    title: intervention.title,
    objective: intervention.objective,
    status: intervention.status,
    closedAt: intervention.closedAt?.toISOString() ?? null,
    closedByPilotId: intervention.closedByPilotId,
    closureNote: intervention.closureNote,
    contracts: contracts.filter((contract) => contract.interventionId === intervention.id),
  }));
}

export async function closeRealizationIntervention(input: {
  pilotId: string;
  projectId: string;
  interventionId: string;
  note?: string | null;
}) {
  if (continuityTestHooks.beforeCloseLock) await continuityTestHooks.beforeCloseLock();
  return db.transaction(async (tx) => {
    await lockRealization(tx, input.projectId);
    const current = (
      await tx
        .select()
        .from(realizationInterventions)
        .where(
          and(
            eq(realizationInterventions.id, input.interventionId),
            eq(realizationInterventions.projectId, input.projectId),
            eq(realizationInterventions.ownerPilotId, input.pilotId),
          ),
        )
        .limit(1)
    )[0];
    if (!current) throw new StudioError("NOT_FOUND", "Intervention introuvable");
    if (current.status === "CLOSED") {
      return {
        interventionId: current.id,
        status: "CLOSED" as const,
        idempotent: true,
        decisionId: current.closureDecisionId,
      };
    }
    const contracts = await tx
      .select({ contractKey: technicalContracts.contractKey })
      .from(technicalContracts)
      .where(eq(technicalContracts.interventionId, current.id));
    for (const contract of contracts) {
      if (await contractHasOpenAttempt(tx, input.projectId, input.pilotId, contract.contractKey)) {
        throw new StudioError(
          "CONFLICT",
          "Réalisation encore active ou non terminée — la clôture n'annule rien",
          { exposeMessage: true },
        );
      }
    }
    const decisionId = await insertHumanDecision(tx, {
      projectId: input.projectId,
      pilotId: input.pilotId,
      sourceKind: "REALIZATION_INTERVENTION",
      sourceRef: current.id,
      kind: "REALIZATION_INTERVENTION_CLOSURE",
      objectRef: current.id,
      statement: (input.note || "Clôture de l'intervention de réalisation").slice(0, 500),
    });
    const now = new Date();
    await tx
      .update(realizationInterventions)
      .set({
        status: "CLOSED",
        closedAt: now,
        closedByPilotId: input.pilotId,
        closureNote: input.note?.slice(0, 500) ?? null,
        closureDecisionId: decisionId,
        updatedAt: now,
      })
      .where(and(eq(realizationInterventions.id, current.id), eq(realizationInterventions.status, "OPEN")));
    return { interventionId: current.id, status: "CLOSED" as const, idempotent: false, decisionId };
  });
}

/** READY write under the realization lock. A historical version is refused without mutation. */
export async function commitContractReady(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  expectedFingerprint: string;
  readinessJson: string;
  wasReady: boolean;
  /** Re-read under the realization lock. A newer cognitive revision must still confirm this contract. */
  qualificationGuard?: {
    workId: string;
    qualificationRevision: number | null;
    originRevision: number | null;
  } | null;
}) {
  if (continuityTestHooks.beforeReadyLock) await continuityTestHooks.beforeReadyLock();
  return db.transaction(async (tx) => {
    const row = (
      await tx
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
    if (!row) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    await lockRealization(tx, input.projectId);
    const fresh = (
      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, row.id)).limit(1)
    )[0];
    if (!fresh) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    const current = await latestVersion(tx, input.projectId, fresh.contractKey);
    if (current !== fresh.version || fresh.fingerprint !== input.expectedFingerprint) {
      throw new StudioError(
        "CONFLICT",
        "Version historique — elle ne peut plus être qualifiée READY",
        { exposeMessage: true },
      );
    }
    await assertInterventionAllowsNewEffect(tx, {
      interventionId: fresh.interventionId,
      projectId: input.projectId,
      pilotId: input.pilotId,
    });
    const guard = input.qualificationGuard;
    if (guard?.workId && guard.qualificationRevision != null) {
      await tx.execute(sql`select id from cognitive_works where id = ${guard.workId} for update`);
      const work = (
        await tx.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, guard.workId)).limit(1)
      )[0];
      if (!work || work.ownerPilotId !== input.pilotId) {
        throw new StudioError("REQUIRES_REQUALIFICATION", "Travail cognitif absent au point d'écriture READY");
      }
      if (work.revision !== guard.qualificationRevision) {
        throw new StudioError(
          "REQUIRES_REQUALIFICATION",
          "Qualification cognitive devenue obsolète avant l'écriture READY",
          { exposeMessage: true },
        );
      }
      if (guard.originRevision != null && work.revision > guard.originRevision) {
        let confirmation = null;
        try {
          confirmation = JSON.parse(work.stateJson).contractConfirmation ?? null;
        } catch {
          confirmation = null;
        }
        const confirmed = contractConfirmationApplies({
          confirmation,
          projectId: input.projectId,
          pilotId: input.pilotId,
          contractId: fresh.id,
          version: fresh.version,
          fingerprint: fresh.fingerprint,
          workId: guard.workId,
          revision: work.revision,
        });
        if (!confirmed.ok) {
          throw new StudioError("REQUIRES_REQUALIFICATION", confirmed.reason, { exposeMessage: true });
        }
      }
    }
    const now = new Date();
    if (input.wasReady) {
      if (fresh.status !== "READY") {
        throw new StudioError("CONFLICT", "Le contrat n'est plus READY", { exposeMessage: true });
      }
      await tx
        .update(technicalContracts)
        .set({ readinessJson: input.readinessJson, updatedAt: now })
        .where(
          and(
            eq(technicalContracts.id, fresh.id),
            eq(technicalContracts.status, "READY"),
            eq(technicalContracts.version, fresh.version),
          ),
        );
      return { contractId: fresh.id, status: "READY" as const, idempotent: true as const, fingerprint: fresh.fingerprint };
    }
    const updated = await tx
      .update(technicalContracts)
      .set({ status: "READY", readinessJson: input.readinessJson, updatedAt: now })
      .where(
        and(
          eq(technicalContracts.id, fresh.id),
          eq(technicalContracts.projectId, input.projectId),
          eq(technicalContracts.pilotId, input.pilotId),
          eq(technicalContracts.status, "DRAFT"),
          eq(technicalContracts.version, fresh.version),
        ),
      )
      .returning({ id: technicalContracts.id });
    if (!updated[0]) {
      throw new StudioError("CONFLICT", "Promotion READY concurrente ou statut non DRAFT");
    }
    return { contractId: fresh.id, status: "READY" as const, idempotent: false as const, fingerprint: fresh.fingerprint };
  });
}
