/**
 * D3 cognitive work — durable identity distinct from conversation turns.
 * Option C (C15): PostgreSQL checkpoints + ownership fencing.
 * Never hold a DB transaction open across a provider call.
 */

import { and, desc, eq, sql } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { db } from "@/db/client";
import { cognitiveWorkCheckpoints, cognitiveWorks, preparations } from "@/db/schema";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";
import {
  createEmptyInvestigation,
  evaluateContractReadiness,
  type InvestigationState,
} from "./investigation-state";

export type CognitiveWorkStatus =
  | "OPEN"
  | "RUNNING"
  | "SUSPENDED"
  | "COMPLETE"
  | "FAILED"
  | "ABANDONED";

export type CognitiveResources = {
  segmentCalls: number;
  inputTokens?: number | null;
  outputTokens?: number | null;
  cacheTokens?: number | null;
  reasoningTokens?: number | null;
  estimatedCostUsd?: number | null;
  modelRequested?: string | null;
  modelApplied?: string | null;
  effortRequested?: string | null;
  effortApplied?: string | null;
  webCalls?: number;
  durationMs?: number;
  limits?: string[];
  /**
   * Generations already folded into these counters.
   * Distinct from the bounded diagnostic list.
   */
  accountedRestitutionGenerations?: string[];
  /** Opposable reconciliation of the counters above. Absent means not flagged. */
  usageReconciliation?: "RECONCILED" | "UNKNOWN" | "PARTIAL" | "UNRECONCILED";
  /**
   * Emissions reserved before provider contact.
   * A crash keeps an unsettled hold so the budget is not treated as free.
   */
  emissionHolds?: DurableEmissionHold[];
};

export type DurableEmissionHold = {
  emissionId: string;
  branchId: string;
  /** Ledger scope of the invocation that reserved the hold. Not a second ledger. */
  accountingScopeId?: string;
  phase: "RESERVED" | "CONTACTED" | "RELEASED" | "PARTIAL" | "UNCERTAIN" | "SETTLED";
  reservedInput: number;
  reservedOutput: number;
  measuredInput: number | null;
  measuredOutput: number | null;
  /** True once measured tokens are inside the durable counters. */
  incorporated?: boolean;
};

export type CognitiveProductionState = {
  kind: "NONE" | "REPLY" | "DOCUMENT" | "CONTRACT" | "SYNTHESIS" | "ADVICE";
  status: "IDLE" | "IN_PROGRESS" | "COMPLETE" | "PARTIAL" | "FAILED";
  parts: Array<{ id: string; title?: string; complete: boolean }>;
  objectRef?: string | null;
  limits?: string[];
  /** Durable produced content for resume (document/contract body). */
  contentMarkdown?: string | null;
};

export type CognitiveWorkRow = {
  id: string;
  ownerPilotId: string;
  preparationId: string;
  projectId: string | null;
  conversationId: string | null;
  status: CognitiveWorkStatus;
  revision: number;
  ownerToken: string | null;
  leaseUntil: Date | null;
  objective: string;
  expectedOutcome: string;
  state: InvestigationState;
  resources: CognitiveResources;
  production: CognitiveProductionState;
  interruptCause: string | null;
  /** B4 — provenance when a new work reuses acquis from a prior work. */
  parentWorkId: string | null;
};

export const COGNITIVE_LEASE_MS = 20 * 60 * 1000;

export const cognitiveClock = {
  nowMs: (): number => Date.now(),
};

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function emptyResources(): CognitiveResources {
  return { segmentCalls: 0, webCalls: 0, durationMs: 0, limits: [] };
}

function emptyProduction(): CognitiveProductionState {
  return { kind: "NONE", status: "IDLE", parts: [] };
}

function mapRow(row: typeof cognitiveWorks.$inferSelect): CognitiveWorkRow {
  const state = evaluateContractReadiness(
    parseJson<InvestigationState>(row.stateJson, createEmptyInvestigation(row.objective)),
  );
  return {
    id: row.id,
    ownerPilotId: row.ownerPilotId,
    preparationId: row.preparationId,
    projectId: row.projectId,
    conversationId: row.conversationId,
    status: row.status as CognitiveWorkStatus,
    revision: row.revision,
    ownerToken: row.ownerToken,
    leaseUntil: row.leaseUntil,
    objective: row.objective,
    expectedOutcome: row.expectedOutcome,
    state,
    resources: parseJson<CognitiveResources>(row.resourcesJson, emptyResources()),
    production: parseJson<CognitiveProductionState>(row.productionJson, emptyProduction()),
    interruptCause: row.interruptCause,
    parentWorkId: row.parentWorkId ?? null,
  };
}

async function assertPrepOwnership(pilotId: string, preparationId: string) {
  const prep = (
    await db.select().from(preparations).where(eq(preparations.id, preparationId)).limit(1)
  )[0];
  if (!prep) throw new StudioError("NOT_FOUND", "Préparation introuvable");
  if (prep.ownerPilotId !== pilotId) {
    throw new StudioError("ACCESS_DENIED", "Préparation d'un autre Pilote");
  }
  return prep;
}

/** Open a new cognitive work or resume an existing OPEN/SUSPENDED work when continuationKey matches. */
export async function openOrResumeCognitiveWork(input: {
  pilotId: string;
  preparationId: string;
  projectId?: string | null;
  conversationId?: string | null;
  objective: string;
  expectedOutcome?: string;
  /** When set, resume this work id if owned and eligible. */
  workId?: string | null;
  /** Independent new demand — never overwrite another work. */
  forceNew?: boolean;
  /** B4 — prior work whose acquis this new envelope reuses. */
  parentWorkId?: string | null;
}): Promise<{ work: CognitiveWorkRow; resumed: boolean; ownerToken: string }> {
  await assertPrepOwnership(input.pilotId, input.preparationId);

  async function claimExisting(existing: typeof cognitiveWorks.$inferSelect) {
    if (existing.ownerPilotId !== input.pilotId) {
      throw new StudioError("ACCESS_DENIED", "Travail cognitif d'un autre Pilote");
    }
    if (existing.preparationId !== input.preparationId) {
      throw new StudioError("ACCESS_DENIED", "Travail hors préparation");
    }
    // C20: explicit project/conversation scope must match when provided.
    if (
      input.projectId &&
      existing.projectId &&
      existing.projectId !== input.projectId
    ) {
      throw new StudioError("ACCESS_DENIED", "Travail hors projet");
    }
    if (
      input.conversationId &&
      existing.conversationId &&
      existing.conversationId !== input.conversationId
    ) {
      throw new StudioError("ACCESS_DENIED", "Travail hors conversation");
    }
    const now = cognitiveClock.nowMs();
    const leaseActive =
      existing.status === "RUNNING" &&
      existing.leaseUntil != null &&
      existing.leaseUntil.getTime() > now;
    if (leaseActive) {
      throw new StudioError(
        "CONFLICT",
        "Lease cognitif actif — reprise refusée tant que le propriétaire détient le travail",
      );
    }
    // C16: claim bumps revision (fencing) — never silent takeover of same revision.
    const ownerToken = randomUUID();
    const leaseUntil = new Date(now + COGNITIVE_LEASE_MS);
    const nextRevision = existing.revision + 1;
    const nowIso = new Date(now).toISOString();
    const updated = await db.transaction(async (tx) => {
      const rows = await tx
        .update(cognitiveWorks)
        .set({
          status: "RUNNING",
          ownerToken,
          leaseUntil,
          revision: nextRevision,
          updatedAt: new Date(),
          interruptCause:
            existing.interruptCause === "COGNITIVE_USAGE_UNRECONCILED"
              ? existing.interruptCause
              : null,
          resourcesJson: resourcesJsonPreservingUnreconciledUsage(existing),
        })
        .where(
          and(
            eq(cognitiveWorks.id, existing.id),
            eq(cognitiveWorks.revision, existing.revision),
            // C17: explicit claim may reopen COMPLETE for clarification / prepare completion
            // (same work identity). Never claim FAILED/ABANDONED.
            sql`(
              ${cognitiveWorks.status} IN ('OPEN', 'SUSPENDED', 'COMPLETE')
              OR (
                ${cognitiveWorks.status} = 'RUNNING'
                AND (
                  ${cognitiveWorks.leaseUntil} IS NULL
                  OR ${cognitiveWorks.leaseUntil} <= ${nowIso}::timestamptz
                )
              )
            )`,
          ),
        )
        .returning();
      if (!rows[0]) {
        throw new StudioError("CONFLICT", "Lease/revision cognitive concurrente");
      }
      await tx.insert(cognitiveWorkCheckpoints).values({
        id: newId("cgcp"),
        workId: existing.id,
        revision: nextRevision,
        parentRevision: existing.revision,
        cause: "CLAIM",
        payloadJson: rows[0].stateJson,
        resourcesJson: rows[0].resourcesJson,
      });
      return rows[0];
    });
    return { work: mapRow(updated), resumed: true as const, ownerToken };
  }

  if (input.workId && !input.forceNew) {
    const existing = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, input.workId)).limit(1)
    )[0];
    if (!existing) throw new StudioError("NOT_FOUND", "Travail cognitif introuvable");
    return claimExisting(existing);
  }

  // C16: without explicit workId, do NOT auto-resume SUSPENDED (semantic attachment required).
  // Only a single OPEN work may be continued implicitly; otherwise create new.
  if (!input.forceNew) {
    const candidates = await db
      .select()
      .from(cognitiveWorks)
      .where(
        and(
          eq(cognitiveWorks.preparationId, input.preparationId),
          eq(cognitiveWorks.ownerPilotId, input.pilotId),
          eq(cognitiveWorks.status, "OPEN"),
        ),
      )
      .orderBy(desc(cognitiveWorks.updatedAt))
      .limit(2);
    if (candidates.length === 1) {
      return claimExisting(candidates[0]!);
    }
  }

  const ownerToken = randomUUID();
  const leaseUntil = new Date(cognitiveClock.nowMs() + COGNITIVE_LEASE_MS);
  const state = createEmptyInvestigation(input.objective);
  if (input.expectedOutcome) state.desiredOutcome = input.expectedOutcome;
  const id = newId("cgw");
  const [row] = await db
    .insert(cognitiveWorks)
    .values({
      id,
      ownerPilotId: input.pilotId,
      preparationId: input.preparationId,
      projectId: input.projectId ?? null,
      conversationId: input.conversationId ?? null,
      status: "RUNNING",
      revision: 1,
      ownerToken,
      leaseUntil,
      objective: input.objective.trim(),
      expectedOutcome: (input.expectedOutcome ?? "").trim(),
      stateJson: JSON.stringify(state),
      resourcesJson: JSON.stringify(emptyResources()),
      productionJson: JSON.stringify(emptyProduction()),
      parentWorkId: input.parentWorkId?.trim() || null,
    })
    .returning();
  return { work: mapRow(row!), resumed: false, ownerToken };
}

export async function getCognitiveWork(input: {
  pilotId: string;
  workId: string;
  reader?: Pick<typeof db, "select">;
}): Promise<CognitiveWorkRow> {
  const reader = input.reader ?? db;
  const row = (
    await reader.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, input.workId)).limit(1)
  )[0];
  if (!row) throw new StudioError("NOT_FOUND", "Travail cognitif introuvable");
  if (row.ownerPilotId !== input.pilotId) {
    throw new StudioError("ACCESS_DENIED", "Travail cognitif d'un autre Pilote");
  }
  return mapRow(row);
}

export async function listCognitiveWorksForPreparation(input: {
  pilotId: string;
  preparationId: string;
}): Promise<CognitiveWorkRow[]> {
  await assertPrepOwnership(input.pilotId, input.preparationId);
  const rows = await db
    .select()
    .from(cognitiveWorks)
    .where(
      and(
        eq(cognitiveWorks.preparationId, input.preparationId),
        eq(cognitiveWorks.ownerPilotId, input.pilotId),
      ),
    )
    .orderBy(desc(cognitiveWorks.updatedAt));
  return rows.map(mapRow);
}

/**
 * Checkpoint + CAS bump. Requires live ownerToken.
 * Does not open a long-lived transaction around provider I/O.
 */
export async function checkpointCognitiveWork(input: {
  pilotId: string;
  workId: string;
  ownerToken: string;
  expectedRevision: number;
  cause: string;
  state: InvestigationState;
  resources?: CognitiveResources;
  /**
   * Tokens that no durable frontier settlement owns.
   * Default zero. A copy of the persisted counters is not a delta.
   */
  tokenRemainder?: { inputTokens?: number | null; outputTokens?: number | null } | null;
  production?: CognitiveProductionState;
  status?: CognitiveWorkStatus;
  interruptCause?: string | null;
  turnCommandId?: string | null;
  generationId?: string | null;
  objective?: string;
  expectedOutcome?: string;
}): Promise<CognitiveWorkRow> {
  const leaseUntil = new Date(cognitiveClock.nowMs() + COGNITIVE_LEASE_MS);

  const nowIso = new Date(cognitiveClock.nowMs()).toISOString();
  const liveLease = sql`(
    ${cognitiveWorks.leaseUntil} IS NULL
    OR ${cognitiveWorks.leaseUntil} > ${nowIso}::timestamptz
  )`;
  const result = await db.transaction(async (tx) => {
    // C16: absent field ≠ empty replacement — load current row first.
    // C20: lease must still be live for this owner — expired owner cannot write.
    // Resource accounting may advance revision without a business checkpoint.
    // A newer checkpoint row is a real collision and stays refused.
    let current = (
      await tx
        .select()
        .from(cognitiveWorks)
        .where(
          and(
            eq(cognitiveWorks.id, input.workId),
            eq(cognitiveWorks.ownerPilotId, input.pilotId),
            eq(cognitiveWorks.ownerToken, input.ownerToken),
            eq(cognitiveWorks.revision, input.expectedRevision),
            eq(cognitiveWorks.status, "RUNNING"),
            liveLease,
          ),
        )
        .limit(1)
    )[0];
    if (!current) {
      const held = (
        await tx
          .select()
          .from(cognitiveWorks)
          .where(
            and(
              eq(cognitiveWorks.id, input.workId),
              eq(cognitiveWorks.ownerPilotId, input.pilotId),
              eq(cognitiveWorks.ownerToken, input.ownerToken),
              eq(cognitiveWorks.status, "RUNNING"),
              liveLease,
            ),
          )
          .limit(1)
      )[0];
      if (!held || held.revision === input.expectedRevision) {
        throw new StudioError(
          "CONFLICT",
          "Checkpoint cognitif refusé — ownership, lease expiré ou révision concurrente",
        );
      }
      const newer = (
        await tx
          .select({ id: cognitiveWorkCheckpoints.id })
          .from(cognitiveWorkCheckpoints)
          .where(
            and(
              eq(cognitiveWorkCheckpoints.workId, input.workId),
              sql`${cognitiveWorkCheckpoints.revision} > ${input.expectedRevision}`,
            ),
          )
          .limit(1)
      )[0];
      if (newer) {
        throw new StudioError(
          "CONFLICT",
          "Checkpoint cognitif refusé — révision métier concurrente",
        );
      }
      current = held;
    }
    const baseRevision = current.revision;
    const nextRevision = baseRevision + 1;
    const evaluated = stampContractConfirmation(
      evaluateContractReadiness(input.state),
      nextRevision,
    );
    const storedResources = parseJson<CognitiveResources>(
      current.resourcesJson,
      emptyResources(),
    );
    const resources = mergeCheckpointResources(
      storedResources,
      input.resources,
      input.tokenRemainder,
    );
    const production =
      input.production ??
      parseJson<CognitiveProductionState>(current.productionJson, emptyProduction());
    const patch: Record<string, unknown> = {
      revision: nextRevision,
      status: input.status ?? "RUNNING",
      stateJson: JSON.stringify(evaluated),
      resourcesJson: JSON.stringify(resources),
      productionJson: JSON.stringify(production),
      interruptCause:
        input.interruptCause == null &&
        current.interruptCause === "COGNITIVE_USAGE_UNRECONCILED"
          ? current.interruptCause
          : input.interruptCause ?? null,
      leaseUntil,
      updatedAt: new Date(),
    };
    if (input.objective?.trim()) patch.objective = input.objective.trim();
    if (input.expectedOutcome?.trim()) patch.expectedOutcome = input.expectedOutcome.trim();
    const updated = await tx
      .update(cognitiveWorks)
      .set(patch)
      .where(
        and(
          eq(cognitiveWorks.id, input.workId),
          eq(cognitiveWorks.ownerPilotId, input.pilotId),
          eq(cognitiveWorks.ownerToken, input.ownerToken),
          eq(cognitiveWorks.revision, baseRevision),
          eq(cognitiveWorks.status, "RUNNING"),
          sql`(
            ${cognitiveWorks.leaseUntil} IS NULL
            OR ${cognitiveWorks.leaseUntil} > ${nowIso}::timestamptz
          )`,
        ),
      )
      .returning();
    if (!updated[0]) {
      throw new StudioError(
        "CONFLICT",
        "Checkpoint cognitif refusé — ownership, lease expiré ou révision concurrente",
      );
    }
    await tx.insert(cognitiveWorkCheckpoints).values({
      id: newId("cgcp"),
      workId: input.workId,
      revision: nextRevision,
      parentRevision: baseRevision,
      cause: input.cause,
      turnCommandId: input.turnCommandId ?? null,
      generationId: input.generationId ?? null,
      payloadJson: JSON.stringify(evaluated),
      resourcesJson: JSON.stringify(resources),
    });
    return updated[0];
  });

  return mapRow(result);
}

function stampContractConfirmation(state: InvestigationState, revision: number): InvestigationState {
  const confirmation = state.contractConfirmation;
  if (!confirmation || confirmation.confirmationRevision != null) return state;
  return {
    ...state,
    contractConfirmation: { ...confirmation, confirmationRevision: revision },
  };
}

/** Heartbeat lease while RUNNING — no revision bump. */
export async function heartbeatCognitiveWork(input: {
  workId: string;
  ownerToken: string;
}): Promise<boolean> {
  const nowMs = cognitiveClock.nowMs();
  const leaseUntil = new Date(nowMs + COGNITIVE_LEASE_MS);
  const nowIso = new Date(nowMs).toISOString();
  // C20: refuse renew when lease already expired — expired owner is not live.
  const updated = await db
    .update(cognitiveWorks)
    .set({ leaseUntil, updatedAt: new Date() })
    .where(
      and(
        eq(cognitiveWorks.id, input.workId),
        eq(cognitiveWorks.ownerToken, input.ownerToken),
        eq(cognitiveWorks.status, "RUNNING"),
        sql`(
          ${cognitiveWorks.leaseUntil} IS NULL
          OR ${cognitiveWorks.leaseUntil} > ${nowIso}::timestamptz
        )`,
      ),
    )
    .returning({ id: cognitiveWorks.id });
  return Boolean(updated[0]);
}

/**
 * C19 — reconcile RUNNING works whose lease expired (process crash / mid-work kill).
 * Does not invent provider results; marks recoverable SUSPENDED with explicit cause.
 */
export async function reconcileStaleRunningCognitiveWorks(input?: {
  preparationId?: string | null;
  pilotId?: string | null;
}): Promise<{ reconciled: number; workIds: string[] }> {
  const nowIso = new Date(cognitiveClock.nowMs()).toISOString();
  const conds = [
    eq(cognitiveWorks.status, "RUNNING"),
    sql`(
      ${cognitiveWorks.leaseUntil} IS NULL
      OR ${cognitiveWorks.leaseUntil} <= ${nowIso}::timestamptz
    )`,
  ];
  if (input?.preparationId) {
    conds.push(eq(cognitiveWorks.preparationId, input.preparationId));
  }
  if (input?.pilotId) {
    conds.push(eq(cognitiveWorks.ownerPilotId, input.pilotId));
  }
  const stale = await db
    .select({
      id: cognitiveWorks.id,
      revision: cognitiveWorks.revision,
      stateJson: cognitiveWorks.stateJson,
      resourcesJson: cognitiveWorks.resourcesJson,
    })
    .from(cognitiveWorks)
    .where(and(...conds))
    .limit(50);
  const workIds: string[] = [];
  for (const row of stale) {
    const nextRevision = row.revision + 1;
    const updated = await db.transaction(async (tx) => {
      // C20: re-assert lease expiry inside the transaction so a concurrent
      // heartbeat that renewed the lease cannot be suspended.
      const txNow = new Date(cognitiveClock.nowMs()).toISOString();
      const rows = await tx
        .update(cognitiveWorks)
        .set({
          status: "SUSPENDED",
          ownerToken: null,
          leaseUntil: null,
          interruptCause: "PROCESS_OR_LEASE_INTERRUPT",
          revision: nextRevision,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(cognitiveWorks.id, row.id),
            eq(cognitiveWorks.revision, row.revision),
            eq(cognitiveWorks.status, "RUNNING"),
            sql`(
              ${cognitiveWorks.leaseUntil} IS NULL
              OR ${cognitiveWorks.leaseUntil} <= ${txNow}::timestamptz
            )`,
          ),
        )
        .returning({ id: cognitiveWorks.id });
      if (!rows[0]) return null;
      await tx.insert(cognitiveWorkCheckpoints).values({
        id: newId("cgcp"),
        workId: row.id,
        revision: nextRevision,
        parentRevision: row.revision,
        cause: "PROCESS_OR_LEASE_INTERRUPT",
        payloadJson: row.stateJson,
        resourcesJson: row.resourcesJson,
      });
      return rows[0];
    });
    if (updated) workIds.push(row.id);
  }
  return { reconciled: workIds.length, workIds };
}

/** Release ownership after segment; keep state durable. */
export async function releaseCognitiveWorkLease(input: {
  workId: string;
  ownerToken: string;
  status: CognitiveWorkStatus;
  interruptCause?: string | null;
}): Promise<void> {
  await db
    .update(cognitiveWorks)
    .set({
      status: input.status,
      ownerToken: null,
      leaseUntil: null,
      interruptCause:
        input.interruptCause == null
          ? sql`CASE WHEN ${cognitiveWorks.interruptCause} = 'COGNITIVE_USAGE_UNRECONCILED' THEN ${cognitiveWorks.interruptCause} ELSE NULL END`
          : input.interruptCause,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(cognitiveWorks.id, input.workId),
        eq(cognitiveWorks.ownerToken, input.ownerToken),
      ),
    );
}

export async function loadLatestCheckpoint(input: {
  pilotId: string;
  workId: string;
}): Promise<{
  revision: number;
  cause: string;
  state: InvestigationState;
  resources: CognitiveResources;
  createdAt: Date;
} | null> {
  await getCognitiveWork(input);
  const row = (
    await db
      .select()
      .from(cognitiveWorkCheckpoints)
      .where(eq(cognitiveWorkCheckpoints.workId, input.workId))
      .orderBy(desc(cognitiveWorkCheckpoints.revision))
      .limit(1)
  )[0];
  if (!row) return null;
  return {
    revision: row.revision,
    cause: row.cause,
    state: evaluateContractReadiness(
      parseJson(row.payloadJson, createEmptyInvestigation("")),
    ),
    resources: parseJson(row.resourcesJson, emptyResources()),
    createdAt: row.createdAt,
  };
}

/**
 * A later measurement must not clear an earlier unresolved usage.
 * One known side is partial. Both unknown stays unknown, unless the work
 * was already unreconciled. Both known is reconciled only when nothing earlier is open.
 */
export function nextUsageReconciliation(
  previous: CognitiveResources["usageReconciliation"] | undefined,
  inputTokens: number | null,
  outputTokens: number | null,
): NonNullable<CognitiveResources["usageReconciliation"]> {
  if (inputTokens == null && outputTokens == null) {
    return previous === "UNRECONCILED" ? "UNRECONCILED" : "UNKNOWN";
  }
  if (inputTokens == null || outputTokens == null) {
    if (previous === "UNRECONCILED" || previous === "UNKNOWN") return previous;
    return "PARTIAL";
  }
  if (previous === "UNKNOWN" || previous === "UNRECONCILED" || previous === "PARTIAL") {
    return previous;
  }
  return "RECONCILED";
}

/**
 * Add a measured restitution to the same work.
 * Null usage is unknown and is not written as zero.
 * A one-sided measurement is recorded as partial, never as reconciled.
 */
export async function recordRestitutionResourceDelta(input: {
  pilotId: string;
  workId: string;
  generationId: string;
  inputTokens: number | null;
  outputTokens: number | null;
  reasoningTokens?: number | null;
  durationMs?: number | null;
}): Promise<{ recorded: boolean; reason: "RECORDED" | "DUPLICATE" | "USAGE_UNKNOWN" | "REVISION_CONFLICT" }> {
  const marker = `RESTITUTION_USAGE:${input.generationId}`;
  if (input.inputTokens == null && input.outputTokens == null) {
    const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
    const accounted = current.resources.accountedRestitutionGenerations ?? [];
    if (accounted.includes(input.generationId) || (current.resources.limits ?? []).includes(marker)) {
      return { recorded: true, reason: "DUPLICATE" };
    }
    const marked = await markCognitiveUsageReconciliation({
      pilotId: input.pilotId,
      workId: input.workId,
      state: nextUsageReconciliation(current.resources.usageReconciliation, null, null),
    });
    if (!marked) {
      await suspendWorkAfterUnpersistedUsage(input.pilotId, input.workId);
      return { recorded: false, reason: "REVISION_CONFLICT" };
    }
    return { recorded: false, reason: "USAGE_UNKNOWN" };
  }
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
    const accounted = current.resources.accountedRestitutionGenerations ?? [];
    if (accounted.includes(input.generationId) || (current.resources.limits ?? []).includes(marker)) {
      return { recorded: true, reason: "DUPLICATE" };
    }
    const resources = accumulateResources(current.resources, {
      inputTokens: input.inputTokens,
      outputTokens: input.outputTokens,
      reasoningTokens: input.reasoningTokens ?? undefined,
      durationMs: input.durationMs ?? undefined,
      limits: ["RESTITUTION_USAGE_INCLUDED"],
      usageReconciliation: nextUsageReconciliation(
        current.resources.usageReconciliation,
        input.inputTokens,
        input.outputTokens,
      ),
    });
    resources.accountedRestitutionGenerations = [...accounted, input.generationId];
    const updated = await db
      .update(cognitiveWorks)
      .set({
        resourcesJson: JSON.stringify(resources),
        revision: current.revision + 1,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(cognitiveWorks.id, input.workId),
          eq(cognitiveWorks.ownerPilotId, input.pilotId),
          eq(cognitiveWorks.revision, current.revision),
        ),
      )
      .returning({ id: cognitiveWorks.id });
    if (updated[0]) return { recorded: true, reason: "RECORDED" };
  }
  const marked = await markCognitiveUsageReconciliation({
    pilotId: input.pilotId,
    workId: input.workId,
    state: "UNRECONCILED",
  });
  if (!marked) await suspendWorkAfterUnpersistedUsage(input.pilotId, input.workId);
  return { recorded: false, reason: "REVISION_CONFLICT" };
}

/** Existing status. A failed usage write must not leave the work runnable as if the budget were certain. */
async function suspendWorkAfterUnpersistedUsage(pilotId: string, workId: string): Promise<void> {
  const current = await getCognitiveWork({ pilotId, workId });
  await db
    .update(cognitiveWorks)
    .set({
      status: "SUSPENDED",
      interruptCause: "COGNITIVE_USAGE_UNRECONCILED",
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(cognitiveWorks.id, workId),
        eq(cognitiveWorks.ownerPilotId, pilotId),
        sql`${cognitiveWorks.ownerToken} IS NOT DISTINCT FROM ${current.ownerToken}`,
      ),
    );
}

function resourcesJsonPreservingUnreconciledUsage(
  existing: typeof cognitiveWorks.$inferSelect,
): string {
  if (existing.interruptCause !== "COGNITIVE_USAGE_UNRECONCILED") return existing.resourcesJson;
  const resources = parseJson<CognitiveResources>(existing.resourcesJson, emptyResources());
  resources.usageReconciliation = mergeUsageReconciliation(
    resources.usageReconciliation,
    "UNRECONCILED",
  );
  return JSON.stringify(resources);
}

/** Flag the work without changing its counters. Retries on revision conflict. */
export async function markCognitiveUsageReconciliation(input: {
  pilotId: string;
  workId: string;
  state: "UNKNOWN" | "PARTIAL" | "UNRECONCILED" | "RECONCILED";
  ownerToken?: string | null;
}): Promise<boolean> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
    if (input.ownerToken != null && current.ownerToken !== input.ownerToken) return false;
    const merged = mergeUsageReconciliation(current.resources.usageReconciliation, input.state);
    if (merged === current.resources.usageReconciliation) return true;
    const resources: CognitiveResources = {
      ...current.resources,
      usageReconciliation: merged,
    };
    const revisionPredicate = consumeForcedCasMiss() ? -1 : current.revision;
    const updated = await db
      .update(cognitiveWorks)
      .set({
        resourcesJson: JSON.stringify(resources),
        revision: current.revision + 1,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(cognitiveWorks.id, input.workId),
          eq(cognitiveWorks.ownerPilotId, input.pilotId),
          eq(cognitiveWorks.revision, revisionPredicate),
          input.ownerToken != null
            ? eq(cognitiveWorks.ownerToken, input.ownerToken)
            : eq(cognitiveWorks.ownerPilotId, input.pilotId),
        ),
      )
      .returning({ id: cognitiveWorks.id });
    if (updated[0]) return true;
  }
  return false;
}

let forcedResourceCasMisses = 0;

/** Test seam: the next N resource writes miss their revision predicate. */
export function __forceCognitiveResourceCasMisses(count: number): void {
  forcedResourceCasMisses = Math.max(0, count);
}

function consumeForcedCasMiss(): boolean {
  if (forcedResourceCasMisses <= 0) return false;
  forcedResourceCasMisses -= 1;
  return true;
}

async function writeResources(input: {
  pilotId: string;
  workId: string;
  ownerToken?: string | null;
  requireLiveLease?: boolean;
  revise: (current: CognitiveResources) => CognitiveResources | "unchanged" | "rejected";
}): Promise<boolean> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
    if (input.ownerToken != null && current.ownerToken !== input.ownerToken) return false;
    if (input.requireLiveLease) {
      if (current.status !== "RUNNING") return false;
      if (current.leaseUntil && current.leaseUntil.getTime() <= Date.now()) return false;
    }
    const next = input.revise(current.resources);
    if (next === "rejected") return false;
    if (next === "unchanged") return true;
    const nowIso = new Date().toISOString();
    const revisionPredicate = consumeForcedCasMiss() ? -1 : current.revision;
    const updated = await db
      .update(cognitiveWorks)
      .set({
        resourcesJson: JSON.stringify(next),
        revision: current.revision + 1,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(cognitiveWorks.id, input.workId),
          eq(cognitiveWorks.ownerPilotId, input.pilotId),
          eq(cognitiveWorks.revision, revisionPredicate),
          input.ownerToken != null
            ? eq(cognitiveWorks.ownerToken, input.ownerToken)
            : eq(cognitiveWorks.ownerPilotId, input.pilotId),
          input.requireLiveLease
            ? and(
                eq(cognitiveWorks.status, "RUNNING"),
                sql`(
                  ${cognitiveWorks.leaseUntil} IS NULL
                  OR ${cognitiveWorks.leaseUntil} > ${nowIso}::timestamptz
                )`,
              )
            : eq(cognitiveWorks.ownerPilotId, input.pilotId),
        ),
      )
      .returning({ id: cognitiveWorks.id });
    if (updated[0]) return true;
  }
  return false;
}

/**
 * Durable reservation before provider contact.
 * False means the hold was not written. The caller must not contact as if it were protected,
 * and must not treat the budget as unchanged-and-safe after a contact that already happened.
 */
/** Owner still matches. A live RUNNING lease must not be expired. A finished work keeps its owner check only. */
export async function durableEmissionAuthorityAllowsContact(input: {
  pilotId: string;
  workId: string;
  ownerToken: string;
}): Promise<boolean> {
  try {
    const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
    if (current.ownerToken !== input.ownerToken) return false;
    if (
      current.status === "RUNNING" &&
      current.leaseUntil &&
      current.leaseUntil.getTime() <= Date.now()
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function reserveDurableEmissionHold(input: {
  pilotId: string;
  workId: string;
  ownerToken: string;
  hold: DurableEmissionHold;
}): Promise<boolean> {
  return writeResources({
    pilotId: input.pilotId,
    workId: input.workId,
    ownerToken: input.ownerToken,
    requireLiveLease: true,
    revise: (resources) => {
      const holds = resources.emissionHolds ?? [];
      const existing = holds.find((hold) => hold.emissionId === input.hold.emissionId);
      if (!existing) return { ...resources, emissionHolds: [...holds, { ...input.hold, phase: "RESERVED" }] };
      const same =
        existing.reservedInput === input.hold.reservedInput &&
        existing.reservedOutput === input.hold.reservedOutput &&
        existing.branchId === input.hold.branchId;
      return same ? "unchanged" : "rejected";
    },
  });
}

/** Idempotent settlement. A repeated call does not add the measurement twice. */
export async function settleDurableEmissionHold(input: {
  pilotId: string;
  workId: string;
  ownerToken: string;
  emissionId: string;
  phase: "CONTACTED" | "RELEASED" | "UNCERTAIN" | "PARTIAL" | "SETTLED";
  measuredInput?: number | null;
  measuredOutput?: number | null;
}): Promise<boolean> {
  return writeResources({
    pilotId: input.pilotId,
    workId: input.workId,
    ownerToken: input.ownerToken,
    requireLiveLease: true,
    revise: (resources) => settleHoldResources(resources, input),
  });
}

function measurementsConflict(
  current: DurableEmissionHold,
  measuredInput: number | null | undefined,
  measuredOutput: number | null | undefined,
): boolean {
  if (measuredInput != null && current.measuredInput != null && measuredInput !== current.measuredInput) {
    return true;
  }
  if (
    measuredOutput != null &&
    current.measuredOutput != null &&
    measuredOutput !== current.measuredOutput
  ) {
    return true;
  }
  return false;
}

export function settleHoldResources(
  resources: CognitiveResources,
  input: {
    emissionId: string;
    phase: "CONTACTED" | "RELEASED" | "UNCERTAIN" | "PARTIAL" | "SETTLED";
    measuredInput?: number | null;
    measuredOutput?: number | null;
  },
): CognitiveResources | "unchanged" | "rejected" {
  const holds = resources.emissionHolds ?? [];
  const current = holds.find((hold) => hold.emissionId === input.emissionId);
  if (!current) return "rejected";
  if (measurementsConflict(current, input.measuredInput, input.measuredOutput)) return "rejected";
  const measuredInput = input.measuredInput ?? current.measuredInput;
  const measuredOutput = input.measuredOutput ?? current.measuredOutput;
  const bothKnown = measuredInput != null && measuredOutput != null;
  if (current.incorporated && current.phase === "SETTLED") {
    if (input.phase === "SETTLED" && bothKnown) return "unchanged";
    return "rejected";
  }
  if (input.phase === "RELEASED") {
    if (current.phase !== "RESERVED") return "rejected";
    return replaceHold(resources, { ...current, phase: "RELEASED" });
  }
  if (input.phase === "CONTACTED") {
    if (current.phase === "CONTACTED") return "unchanged";
    if (current.phase !== "RESERVED") return "rejected";
    return replaceHold(resources, { ...current, phase: "CONTACTED" });
  }
  if (input.phase === "UNCERTAIN" || (!bothKnown && measuredInput == null && measuredOutput == null)) {
    if (current.phase === "UNCERTAIN") return "unchanged";
    return {
      ...replaceHold(resources, {
        ...current,
        phase: "UNCERTAIN",
        measuredInput,
        measuredOutput,
      }),
      usageReconciliation: mergeUsageReconciliation(resources.usageReconciliation, "UNKNOWN"),
    };
  }
  if (!bothKnown) {
    if (current.phase === "PARTIAL" && current.measuredInput === measuredInput && current.measuredOutput === measuredOutput) {
      return "unchanged";
    }
    return {
      ...replaceHold(resources, {
        ...current,
        phase: "PARTIAL",
        measuredInput,
        measuredOutput,
        incorporated: false,
      }),
      usageReconciliation: mergeUsageReconciliation(resources.usageReconciliation, "PARTIAL"),
    };
  }
  const addInput = current.incorporated ? 0 : measuredInput;
  const addOutput = current.incorporated ? 0 : measuredOutput;
  const nextHolds = (resources.emissionHolds ?? []).map((hold) =>
    hold.emissionId === current.emissionId
      ? {
          ...current,
          phase: "SETTLED" as const,
          measuredInput,
          measuredOutput,
          incorporated: true,
        }
      : hold,
  );
  return {
    ...resources,
    emissionHolds: nextHolds,
    inputTokens: (resources.inputTokens ?? 0) + addInput,
    outputTokens: (resources.outputTokens ?? 0) + addOutput,
    usageReconciliation: reconciliationAfterHoldSettlement(resources, nextHolds),
  };
}

/** Resolving one hold does not clear an uncertainty that still belongs to another. */
export function reconciliationAfterHoldSettlement(
  resources: CognitiveResources,
  holds: DurableEmissionHold[],
): CognitiveResources["usageReconciliation"] {
  if (holds.some((hold) => hold.phase === "UNCERTAIN" || hold.phase === "CONTACTED" || hold.phase === "RESERVED")) {
    return mergeUsageReconciliation(resources.usageReconciliation, "UNKNOWN");
  }
  if (holds.some((hold) => hold.phase === "PARTIAL" || (hold.phase === "SETTLED" && !hold.incorporated))) {
    return mergeUsageReconciliation(resources.usageReconciliation, "PARTIAL");
  }
  if (resources.usageReconciliation === "UNRECONCILED" || resources.usageReconciliation === "PARTIAL") {
    return resources.usageReconciliation;
  }
  if (resources.usageReconciliation === "UNKNOWN" && holds.some((hold) => hold.phase === "UNCERTAIN")) {
    return "UNKNOWN";
  }
  return mergeUsageReconciliation(
    resources.usageReconciliation === "UNKNOWN" ? undefined : resources.usageReconciliation,
    "RECONCILED",
  );
}

function replaceHold(
  resources: CognitiveResources,
  next: DurableEmissionHold,
): CognitiveResources {
  return {
    ...resources,
    emissionHolds: (resources.emissionHolds ?? []).map((hold) =>
      hold.emissionId === next.emissionId ? next : hold,
    ),
  };
}

/** Accumulate global resource counters — never reset between segments. */
export function accumulateResources(
  current: CognitiveResources,
  delta: Partial<CognitiveResources>,
): CognitiveResources {
  return {
    segmentCalls: (current.segmentCalls ?? 0) + (delta.segmentCalls ?? 0),
    inputTokens: sumOpt(current.inputTokens, delta.inputTokens),
    outputTokens: sumOpt(current.outputTokens, delta.outputTokens),
    cacheTokens: sumOpt(current.cacheTokens, delta.cacheTokens),
    reasoningTokens: sumOpt(current.reasoningTokens, delta.reasoningTokens),
    estimatedCostUsd: sumOpt(current.estimatedCostUsd, delta.estimatedCostUsd),
    modelRequested: delta.modelRequested ?? current.modelRequested ?? null,
    modelApplied: delta.modelApplied ?? current.modelApplied ?? null,
    effortRequested: delta.effortRequested ?? current.effortRequested ?? null,
    effortApplied: delta.effortApplied ?? current.effortApplied ?? null,
    webCalls: (current.webCalls ?? 0) + (delta.webCalls ?? 0),
    durationMs: (current.durationMs ?? 0) + (delta.durationMs ?? 0),
    limits: [...(current.limits ?? []), ...(delta.limits ?? [])].slice(-40),
    accountedRestitutionGenerations: current.accountedRestitutionGenerations,
    usageReconciliation: mergeUsageReconciliation(
      current.usageReconciliation,
      delta.usageReconciliation,
    ),
    emissionHolds: delta.emissionHolds ?? current.emissionHolds,
  };
}

const RECONCILIATION_RANK = {
  RECONCILED: 0,
  PARTIAL: 1,
  UNKNOWN: 2,
  UNRECONCILED: 3,
} as const;

/** A later delta cannot make an unresolved usage look reconciled. */
export function mergeUsageReconciliation(
  current: CognitiveResources["usageReconciliation"],
  incoming: CognitiveResources["usageReconciliation"],
): CognitiveResources["usageReconciliation"] {
  if (!incoming) return current;
  if (!current) return incoming;
  return RECONCILIATION_RANK[current] >= RECONCILIATION_RANK[incoming] ? current : incoming;
}

export function durableUnsettledTokens(resources: CognitiveResources): number {
  return (resources.emissionHolds ?? []).reduce((sum, hold) => sum + holdEngagedTokens(hold), 0);
}

function holdEngagedTokens(hold: DurableEmissionHold): number {
  if (hold.phase === "RELEASED") return 0;
  if (hold.phase === "SETTLED" && hold.incorporated) return 0;
  if (hold.phase === "SETTLED") {
    return Math.max(0, hold.measuredInput ?? 0) + Math.max(0, hold.measuredOutput ?? 0);
  }
  if (hold.phase === "PARTIAL") {
    const known =
      (hold.measuredInput != null ? hold.measuredInput : hold.reservedInput) +
      (hold.measuredOutput != null ? hold.measuredOutput : hold.reservedOutput);
    return Math.max(0, known);
  }
  return Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
}

/**
 * Persisted counters already include frontier settlements.
 * Only an explicit remainder is added. Historical holds are not subtracted.
 * Proposed token totals are not a second cumulative to merge.
 */
export function mergeCheckpointResources(
  stored: CognitiveResources,
  proposed?: CognitiveResources,
  remainder?: { inputTokens?: number | null; outputTokens?: number | null } | null,
): CognitiveResources {
  if (!proposed && !remainder) return stored;
  const byId = new Map<string, DurableEmissionHold>();
  for (const hold of proposed?.emissionHolds ?? []) byId.set(hold.emissionId, hold);
  for (const hold of stored.emissionHolds ?? []) byId.set(hold.emissionId, hold);
  const inputTokens =
    remainder != null
      ? (stored.inputTokens ?? 0) + Math.max(0, remainder.inputTokens ?? 0)
      : Math.max(stored.inputTokens ?? 0, proposed?.inputTokens ?? stored.inputTokens ?? 0);
  const outputTokens =
    remainder != null
      ? (stored.outputTokens ?? 0) + Math.max(0, remainder.outputTokens ?? 0)
      : Math.max(stored.outputTokens ?? 0, proposed?.outputTokens ?? stored.outputTokens ?? 0);
  return {
    ...(proposed ?? stored),
    inputTokens,
    outputTokens,
    cacheTokens: Math.max(stored.cacheTokens ?? 0, proposed?.cacheTokens ?? 0),
    reasoningTokens: Math.max(stored.reasoningTokens ?? 0, proposed?.reasoningTokens ?? 0),
    segmentCalls: Math.max(stored.segmentCalls ?? 0, proposed?.segmentCalls ?? 0),
    usageReconciliation: mergeUsageReconciliation(
      stored.usageReconciliation,
      proposed?.usageReconciliation,
    ),
    accountedRestitutionGenerations: [
      ...new Set([
        ...(stored.accountedRestitutionGenerations ?? []),
        ...(proposed?.accountedRestitutionGenerations ?? []),
      ]),
    ],
    emissionHolds: [...byId.values()],
  };
}

export function usageReconciliationFlags(resources: CognitiveResources): {
  unknownUnreconciled: boolean;
  partialUnreconciled: boolean;
} {
  const limits = resources.limits ?? [];
  const state = resources.usageReconciliation;
  return {
    unknownUnreconciled:
      limits.includes("COGNITIVE_USAGE_UNRECONCILED") ||
      state === "UNKNOWN" ||
      state === "UNRECONCILED",
    partialUnreconciled:
      limits.includes("COGNITIVE_USAGE_PARTIAL") || state === "PARTIAL",
  };
}

function sumOpt(a?: number | null, b?: number | null): number | null {
  if (a == null && b == null) return null;
  return (a ?? 0) + (b ?? 0);
}

/** Calibration defaults — OPERATIONAL_PROVISIONAL DEV (Morris GO adaptive continuation). */
export const COGNITIVE_DEFAULT_MAX_TOKENS = 2_000_000;
export const COGNITIVE_DEFAULT_REEVAL_TOKENS = 1_000_000;
/** Anti-loop safety — not a cognitive depth oracle; progress detection is primary. */
export const COGNITIVE_DEFAULT_MAX_SEGMENTS = 120;

export function cognitiveEnvelopeLimits(
  env: NodeJS.ProcessEnv | Record<string, string | undefined> = process.env,
): { maxTokens: number; maxSegments: number; reevalTokens: number } {
  return {
    maxTokens: Number(env.SFIA_COGNITIVE_MAX_TOKENS || String(COGNITIVE_DEFAULT_MAX_TOKENS)),
    maxSegments: Number(
      env.SFIA_COGNITIVE_MAX_SEGMENTS || String(COGNITIVE_DEFAULT_MAX_SEGMENTS),
    ),
    reevalTokens: Number(
      env.SFIA_COGNITIVE_REEVAL_TOKENS || String(COGNITIVE_DEFAULT_REEVAL_TOKENS),
    ),
  };
}

/**
 * Global envelope — administrative safety, not a cognitive depth oracle.
 * Exceeding suspends the work honestly.
 *
 * Adaptive calibration (Morris GO): 1M reevaluation threshold, 2M administrative max.
 * Soft stop (projected / reserve) is NOT a hard SDK cap — residual overshoot possible
 * when provider usage for the in-flight call is not yet known.
 * Cached tokens are never subtracted from the cumulative safety envelope.
 */
export function evaluateGlobalResourceEnvelope(
  resources: CognitiveResources,
  env: NodeJS.ProcessEnv | Record<string, string | undefined> = process.env,
  opts?: {
    /** Tokens to keep for restitution / partial answer (default 12k). */
    reserveForRestitution?: number;
    /** Estimated cost of the next segment before starting it. */
    projectedNextSegmentTokens?: number;
  },
): {
  ok: boolean;
  reason?: string;
  remainingTokens?: number;
  softStop?: boolean;
  /** Crossed 1M reevaluation threshold — strategy may adapt; not a suspension. */
  reevaluationNeeded?: boolean;
} {
  const { maxSegments, maxTokens, reevalTokens } = cognitiveEnvelopeLimits(env);
  if (Number.isFinite(maxSegments) && resources.segmentCalls >= maxSegments) {
    return { ok: false, reason: "GLOBAL_SEGMENT_BUDGET_EXHAUSTED", remainingTokens: 0 };
  }
  // C24 — do not add reasoningTokens on top of outputTokens (SDK usually
  // already includes reasoning in output). Track reasoning separately for OBS.
  // Functional completion: the global envelope guards cumulative tokens processed
  // in the work (input + output). Cached tokens remain part of the context window
  // and must NOT be subtracted from the safety envelope (UAT-16 / FinOps ≠ window).
  // cacheTokens stay in resources.limits / OBS for cost analysis only.
  const used = (resources.inputTokens ?? 0) + (resources.outputTokens ?? 0);
  const remaining = Number.isFinite(maxTokens) ? Math.max(0, maxTokens - used) : Number.POSITIVE_INFINITY;
  if (Number.isFinite(maxTokens) && used >= maxTokens) {
    return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED", remainingTokens: 0 };
  }
  const reserve = Math.max(0, opts?.reserveForRestitution ?? 12_000);
  const projected = Math.max(0, opts?.projectedNextSegmentTokens ?? 0);
  if (Number.isFinite(maxTokens) && projected > 0 && used + projected > maxTokens) {
    return {
      ok: false,
      reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED",
      remainingTokens: remaining,
      softStop: true,
    };
  }
  // Soft stop: leave restitution reserve when continuing beyond the first segment.
  if (
    Number.isFinite(maxTokens) &&
    reserve > 0 &&
    resources.segmentCalls >= 1 &&
    remaining <= reserve
  ) {
    return {
      ok: false,
      reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED",
      remainingTokens: remaining,
      softStop: true,
    };
  }
  const reevaluationNeeded =
    Number.isFinite(reevalTokens) && reevalTokens > 0 && used >= reevalTokens;
  return { ok: true, remainingTokens: remaining, reevaluationNeeded };
}
