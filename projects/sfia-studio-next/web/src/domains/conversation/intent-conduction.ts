/**
 * D3 common intent conduction — domain-agnostic helpers.
 * NOT a parallel engine: no new authority, permissions, or effect journal.
 * Domain owners remain D2/D4/D5/D6/D7/D9; this module only qualifies,
 * projects refs, reconstructs prior mission state, and continues after
 * owner-confirmed acts when the original intention already required it.
 */
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  createProjectCommands,
  effectAttempts,
  messages,
} from "@/db/schema";
import { savePreparationDocument } from "@/domains/document/service";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { emitObs } from "@/lib/observability";
import {
  documentSaveToEffectSummary,
  extractContractualDocumentProposal,
  type DocumentEffectSummary,
  type QualifiedDocumentAct,
} from "./document-act";
import { runNoraCognitiveTurn } from "./run-nora-cognitive-turn";
import {
  getCognitiveWork,
  markCognitiveUsageReconciliation,
  usageReconciliationFlags,
} from "./cognitive-work";
import { TURN_RUNNING_STALE_MS, turnClock } from "./turn-command";
import {
  alignMissionProjectionWithOwnerStatus,
  applicativeFactsForNora,
  cognitiveContinueFromFacts,
  type MissionOwnerActBinding,
  type MissionProjection,
  type MissionStep,
  type MissionStatus,
  type PublicationMissionIntent,
} from "./mission-continuity";

/**
 * Test-only fault injection for continuation crash points (P3–P6).
 * Must stay no-op in production.
 */
export const continuationRaceHooks: {
  afterReserveBeforeWork?: () => Promise<void>;
  afterNoraBeforeD4?: () => Promise<void>;
  afterD4BeforeCommit?: () => Promise<void>;
} = {};

/** Stable D2↔mission correlation key reused as createProjectCommands.idempotencyKey when known. */
export function d2MissionIdempotencyKey(clientIntentKey: string): string {
  return `d2:mission:${clientIntentKey}`;
}

export function buildD2OwnerActBinding(
  preparationId: string,
  clientIntentKey: string,
): MissionOwnerActBinding {
  return {
    kind: "D2_CREATE_PROJECT",
    preparationId,
    clientIntentKey,
    suggestedIdempotencyKey: d2MissionIdempotencyKey(clientIntentKey),
  };
}

/** Logical capability ids — mapping only, not a second permission catalog. */
export type StudioCapabilityId =
  | "d2.create_project"
  | "d3.converse"
  | "d4.create_document"
  | "d4.revise_document"
  | "d4.read_knowledge"
  | "d4.record_knowledge"
  | "d5.pilotage_command"
  | "d6.human_decision"
  | "d7.prepare_publication"
  | "d7.dispatch_publication"
  | "d7.merge_publication"
  | "d9.git_integration";

export type QualifiedIntent = {
  wantsProjectCreate: boolean;
  proposedProjectName: string | null;
  wantsFollowOnDocument: boolean;
  pendingDocumentBrief: string | null;
  documentAct: QualifiedDocumentAct;
  publication: PublicationMissionIntent;
  likelyPilotageSignal: boolean;
  simpleDialogue: boolean;
};

/**
 * Executable mobilization contract — not metadata-only.
 * invokeOwnerRef names the real owner function; tests supply a boundary double
 * for future.* capabilities only.
 */
export type CapabilityMobilizationContract = {
  capabilityId: StudioCapabilityId | string;
  ownerDomain: "D1" | "D2" | "D3" | "D4" | "D5" | "D6" | "D7" | "D8" | "D9" | string;
  invokeOwnerRef: string;
  preconditions: string[];
  rightsBoundary: string;
  structuredResultKeys: string[];
  continuationHook: "cognitiveContinueFromFacts" | "authoritySnippets" | "missionProjection" | "none";
  interruptionRecovery: string;
};

export type CapabilityInvokeContext = {
  pilotId: string;
  preparationId?: string;
  projectId?: string;
  payload?: Record<string, unknown>;
};

export type CapabilityInvokeResult = {
  status: string;
  result: Record<string, unknown>;
};

export type CapabilityOwnerAdapter = {
  capabilityId: string;
  invoke: (ctx: CapabilityInvokeContext) => Promise<CapabilityInvokeResult>;
};

export const CAPABILITY_CONTRACTS: CapabilityMobilizationContract[] = [
  {
    capabilityId: "d2.create_project",
    ownerDomain: "D2",
    invokeOwnerRef: "createProjectCommand",
    preconditions: ["preparation OPEN", "previewName/summary", "Pilot click/API"],
    rightsBoundary: "ownerPilotId + creationRevision CAS",
    structuredResultKeys: ["status", "projectId"],
    continuationHook: "missionProjection",
    interruptionRecovery: "create_project_commands idempotencyKey + reconcileCreateProject",
  },
  {
    capabilityId: "d4.create_document",
    ownerDomain: "D4",
    invokeOwnerRef: "savePreparationDocument",
    preconditions: ["explicit CREATE intent", "proposal extract", "turn fence or owner continue"],
    rightsBoundary: "preparation ownership",
    structuredResultKeys: ["status", "documentId", "revisionId"],
    continuationHook: "cognitiveContinueFromFacts",
    interruptionRecovery: "creationCorrelationKey / reconstituteConfirmedD4Effects",
  },
  {
    capabilityId: "d5.pilotage_command",
    ownerDomain: "D5",
    invokeOwnerRef: "applyConversationalAuthority→executePilotageCommand",
    preconditions: ["project linked", "CLEAR intent", "USER message COMPLETE"],
    rightsBoundary: "project ownership + HumanDecision when required",
    structuredResultKeys: ["status", "operation"],
    continuationHook: "authoritySnippets",
    interruptionRecovery: "business_commands clientCommandKey",
  },
  {
    capabilityId: "d6.human_decision",
    ownerDomain: "D6",
    invokeOwnerRef: "insertHumanDecision / authorizePublication",
    preconditions: ["Pilot act", "fingerprint/mandate when effect-bound"],
    rightsBoundary: "D6 owner only — Nora never invents HD",
    structuredResultKeys: ["decisionId", "state"],
    continuationHook: "missionProjection",
    interruptionRecovery: "human_decisions + effect_attempts.decisionId",
  },
  {
    capabilityId: "d7.prepare_publication",
    ownerDomain: "D7",
    invokeOwnerRef: "preparePublication",
    preconditions: ["AVAILABLE revision", "git link", "explicit path for Nora mission"],
    rightsBoundary: "D1/D9 permissions at prepare",
    structuredResultKeys: ["attemptId", "status", "fingerprint"],
    continuationHook: "missionProjection",
    interruptionRecovery: "effect_attempts correlationKey pub:mission:*",
  },
  {
    capabilityId: "future.example_capability",
    ownerDomain: "Dn",
    invokeOwnerRef: "testBoundaryDouble.only",
    preconditions: ["declared by owner"],
    rightsBoundary: "owner rights — never Nora",
    structuredResultKeys: ["status", "id"],
    continuationHook: "cognitiveContinueFromFacts",
    interruptionRecovery: "owner correlation / idempotency",
  },
];

/** GAP-02: exercise a contract by invoking a matching owner adapter; verify result keys. */
export async function mobilizeCapability(
  contract: CapabilityMobilizationContract,
  adapter: CapabilityOwnerAdapter,
  ctx: CapabilityInvokeContext,
): Promise<CapabilityInvokeResult> {
  if (adapter.capabilityId !== contract.capabilityId) {
    throw new StudioError(
      "CONFLICT",
      `Adapter ${adapter.capabilityId} ≠ contract ${contract.capabilityId}`,
    );
  }
  const out = await adapter.invoke(ctx);
  for (const key of contract.structuredResultKeys) {
    if (!(key in out.result) && key !== "status") {
      // status may live on out.status
      if (key === "status" && out.status) continue;
      if (!(key in out) && out.status === undefined) {
        throw new StudioError("INVALID_REQUEST", `Missing structured key ${key}`);
      }
    }
  }
  // Ensure each declared key is present on result or top-level status
  for (const key of contract.structuredResultKeys) {
    const ok =
      key === "status"
        ? out.status != null || out.result.status != null
        : out.result[key] !== undefined;
    if (!ok) {
      throw new StudioError("INVALID_REQUEST", `Owner result missing key ${key}`);
    }
  }
  return out;
}

/**
 * SEM-02 — retired as production métier router.
 * Production uses Nora structured qualification + projectStudioEffects.
 * Fail-closed dialogue stub so accidental callers cannot invent D2/D4/D7 effects.
 */
export function qualifyStudioIntent(_userText: string): QualifiedIntent {
  return {
    wantsProjectCreate: false,
    proposedProjectName: null,
    wantsFollowOnDocument: false,
    pendingDocumentBrief: null,
    documentAct: { kind: "NONE" },
    publication: {
      wantsDocumentCreate: false,
      wantsPublish: false,
      targetPath: null,
      targetBranch: null,
      ambiguous: false,
      needsExplicitPath: false,
    },
    likelyPilotageSignal: false,
    simpleDialogue: true,
  };
}

export function emptyMission(clientIntentKey: string, goalSummary: string): MissionProjection {
  return {
    clientIntentKey,
    status: "ACTIVE",
    goalSummary,
    steps: [],
    restitution: "PENDING",
  };
}

export function mergeMissionSteps(
  base: MissionProjection,
  steps: MissionStep[],
  status?: MissionStatus,
): MissionProjection {
  return {
    ...base,
    status: status ?? base.status,
    steps: [...base.steps, ...steps],
  };
}

export type LoadMissionOpts = {
  /** Only return missions whose LATEST projection awaits Pilot D2 act. */
  awaitingPilotAct?: boolean;
  /** Match exact clientIntentKey when known. */
  clientIntentKey?: string;
  /** Scope to preparationId stored on projection. */
  preparationId?: string;
  /**
   * Optional soft cap for diagnostics only — correctness must not depend on it.
   * Default: no limit (full conversation turn history for this conversation).
   */
  limit?: number;
};

/**
 * G1/G3: collapse to latest projection per clientIntentKey across ALL COMPLETE turns
 * for the conversation. A completed continuation supersedes an older AWAITING snapshot.
 */
export async function loadLatestMissionsByIntentKey(
  conversationId: string,
  opts?: { limit?: number },
): Promise<Map<string, MissionProjection>> {
  const q = db
    .select({
      resultJson: conversationTurnCommands.resultJson,
      clientTurnKey: conversationTurnCommands.clientTurnKey,
      createdAt: conversationTurnCommands.createdAt,
    })
    .from(conversationTurnCommands)
    .where(
      and(
        eq(conversationTurnCommands.conversationId, conversationId),
        eq(conversationTurnCommands.status, "COMPLETE"),
      ),
    )
    .orderBy(desc(conversationTurnCommands.createdAt));

  const rows = opts?.limit != null ? await q.limit(opts.limit) : await q;
  const latest = new Map<string, MissionProjection>();
  for (const row of rows) {
    if (!row.resultJson) continue;
    try {
      const parsed = JSON.parse(row.resultJson) as { missionProjection?: MissionProjection | null };
      const m = parsed.missionProjection;
      if (!m?.clientIntentKey) continue;
      if (!latest.has(m.clientIntentKey)) {
        latest.set(m.clientIntentKey, m);
      }
    } catch {
      /* skip */
    }
  }
  const attemptIds = [...latest.values()].flatMap((mission) =>
    mission.steps.map((step) => step.attemptId).filter((id): id is string => Boolean(id)),
  );
  if (attemptIds.length === 0) return latest;
  const attemptRows = await db
    .select({ id: effectAttempts.id, status: effectAttempts.status })
    .from(effectAttempts)
    .where(inArray(effectAttempts.id, attemptIds));
  const byId = new Map(attemptRows.map((row) => [row.id, row.status]));
  for (const [key, mission] of latest) {
    latest.set(key, alignMissionProjectionWithOwnerStatus(mission, byId));
  }
  return latest;
}

/**
 * Intention-anchored load — uses latest-per-key map (never an older AWAITING after COMPLETE).
 */
export async function loadPriorMissionProjection(
  conversationId: string,
  opts?: LoadMissionOpts,
): Promise<MissionProjection | null> {
  const latest = await loadLatestMissionsByIntentKey(conversationId, {
    limit: opts?.limit,
  });
  const candidates = [...latest.values()].filter((m) => {
    if (opts?.clientIntentKey && m.clientIntentKey !== opts.clientIntentKey) return false;
    if (opts?.preparationId && m.preparationId && m.preparationId !== opts.preparationId) {
      return false;
    }
    if (opts?.awaitingPilotAct && m.status !== "AWAITING_PILOT_ACT") return false;
    return true;
  });
  if (opts?.clientIntentKey) {
    return candidates[0] ?? null;
  }
  // Prefer most recently updated awaiting (map iteration = insertion = newest-first scan).
  return candidates[0] ?? null;
}

export type MissionD2Resolve =
  | { status: "OK"; mission: MissionProjection }
  | { status: "ALREADY_CONTINUED"; mission: MissionProjection }
  | { status: "NO_AWAITING_MISSION" }
  | { status: "MISSION_KEY_MISMATCH"; reason: string }
  | { status: "MISSION_NAME_MISMATCH"; reason: string; expected: string; received: string }
  | { status: "AMBIGUOUS_AWAITING"; count: number };

/**
 * Server-authoritative binding of a D2 create act to an awaiting mission.
 * Client clientIntentKey is a hint that must match DB truth — never silent fallback
 * to another mission when the hint is wrong (B/C).
 * Project name authority is D2-inspected (createProjectCommand), not mission rewrite.
 */
export async function verifyMissionForD2Act(input: {
  conversationId: string;
  preparationId: string;
  clientIntentKey?: string | null;
  /** Retained for callers; durable name match is enforced under D2 lock at create. */
  projectName?: string | null;
}): Promise<MissionD2Resolve> {
  const latest = await loadLatestMissionsByIntentKey(input.conversationId);
  const awaiting = [...latest.values()].filter(
    (m) =>
      m.status === "AWAITING_PILOT_ACT" &&
      (!m.preparationId || m.preparationId === input.preparationId),
  );

  const hint = input.clientIntentKey?.trim() || null;
  if (hint) {
    const hinted = latest.get(hint);
    if (!hinted) {
      return {
        status: "MISSION_KEY_MISMATCH",
        reason: "clientIntentKey unknown for this conversation",
      };
    }
    if (hinted.preparationId && hinted.preparationId !== input.preparationId) {
      return {
        status: "MISSION_KEY_MISMATCH",
        reason: "clientIntentKey belongs to another preparation",
      };
    }
    if (hinted.status === "AWAITING_PILOT_ACT") {
      // Mission binding authorizes the awaiting act only. The durable project name is owned by
      // D2 (inspected preparation projection / preview) and enforced under lock in createProjectCommand.
      // Never rewrite mission.proposedProjectName from the client payload — that would launder an
      // arbitrary name into mission memory without a persisted D2 correction.
      return { status: "OK", mission: hinted };
    }
    return { status: "ALREADY_CONTINUED", mission: hinted };
  }

  if (awaiting.length === 1) return { status: "OK", mission: awaiting[0]! };
  if (awaiting.length === 0) return { status: "NO_AWAITING_MISSION" };
  return { status: "AMBIGUOUS_AWAITING", count: awaiting.length };
}

/**
 * G1 — authorize a mission-bound D2 create BEFORE any project mutation.
 * Classic path (no clientIntentKey) remains create-only without mission binding.
 * clientIntentKey never authorizes by itself: DB mission truth decides.
 */
export type D2MissionCreateAuthorization =
  | { outcome: "CLASSIC" }
  | {
      outcome: "AUTHORIZED" | "REPLAY_ALLOWED";
      mission: MissionProjection;
      idempotencyKey: string;
    }
  | {
      outcome: "FORBIDDEN";
      code:
        | "MISSION_KEY_MISMATCH"
        | "MISSION_NAME_MISMATCH"
        | "AMBIGUOUS_AWAITING"
        | "NO_CONVERSATION"
        | "FORBIDDEN";
      reason: string;
    };

export async function authorizeMissionBoundD2Create(input: {
  pilotId: string;
  preparationId: string;
  clientIntentKey?: string | null;
  projectName?: string | null;
}): Promise<D2MissionCreateAuthorization> {
  const hint = input.clientIntentKey?.trim() || null;
  if (!hint) {
    // Explicit classic create: do not silently bind a neighboring awaiting mission.
    return { outcome: "CLASSIC" };
  }

  const conv = (
    await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.preparationId, input.preparationId),
          eq(conversations.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!conv) {
    return {
      outcome: "FORBIDDEN",
      code: "NO_CONVERSATION",
      reason: "no conversation for preparation/pilot",
    };
  }

  const verified = await verifyMissionForD2Act({
    conversationId: conv.id,
    preparationId: input.preparationId,
    clientIntentKey: hint,
    projectName: input.projectName,
  });

  if (verified.status === "OK") {
    return {
      outcome: "AUTHORIZED",
      mission: verified.mission,
      idempotencyKey: d2MissionIdempotencyKey(verified.mission.clientIntentKey),
    };
  }
  if (verified.status === "ALREADY_CONTINUED") {
    return {
      outcome: "REPLAY_ALLOWED",
      mission: verified.mission,
      idempotencyKey: d2MissionIdempotencyKey(verified.mission.clientIntentKey),
    };
  }
  if (verified.status === "MISSION_KEY_MISMATCH") {
    return { outcome: "FORBIDDEN", code: "MISSION_KEY_MISMATCH", reason: verified.reason };
  }
  if (verified.status === "MISSION_NAME_MISMATCH") {
    return {
      outcome: "FORBIDDEN",
      code: "MISSION_NAME_MISMATCH",
      reason: `${verified.reason} (expected «${verified.expected}», received «${verified.received}»)`,
    };
  }
  if (verified.status === "AMBIGUOUS_AWAITING") {
    return {
      outcome: "FORBIDDEN",
      code: "AMBIGUOUS_AWAITING",
      reason: `ambiguous awaiting missions: ${verified.count}`,
    };
  }
  return {
    outcome: "FORBIDDEN",
    code: "MISSION_KEY_MISMATCH",
    reason: "clientIntentKey provided but no awaiting mission matched",
  };
}

/** Structured awaiting mission for UI/API — never parse Nora prose. */
export async function getAwaitingMissionForPreparation(
  pilotId: string,
  preparationId: string,
): Promise<MissionProjection | null> {
  const conv = (
    await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.preparationId, preparationId),
          eq(conversations.ownerPilotId, pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!conv) return null;
  return loadPriorMissionProjection(conv.id, {
    awaitingPilotAct: true,
    preparationId,
  });
}

/** @deprecated Prefer verifyMissionForD2Act — kept for narrow test helpers. */
export async function resolveMissionAwaitingD2Create(input: {
  conversationId: string;
  preparationId: string;
  projectId: string;
  projectName?: string | null;
  clientIntentKey?: string | null;
}): Promise<MissionProjection | null> {
  const v = await verifyMissionForD2Act({
    conversationId: input.conversationId,
    preparationId: input.preparationId,
    clientIntentKey: input.clientIntentKey,
  });
  return v.status === "OK" ? v.mission : null;
}

export function advanceMissionAfterProjectCreated(
  prior: MissionProjection,
  projectId: string,
): MissionProjection {
  const steps = prior.steps.map((s) =>
    s.id === "d2_create_project" || s.capabilityId === "d2.create_project"
      ? {
          ...s,
          status: "DONE" as const,
          reason: `projectId=${projectId}`,
        }
      : s,
  );
  const stillWaiting = steps.some((s) => s.status === "WAITING" || s.status === "PENDING");
  return {
    ...prior,
    steps,
    status: stillWaiting ? "ACTIVE" : "COMPLETED",
    goalSummary: prior.goalSummary.includes("projet")
      ? `${prior.goalSummary} — projet confirmé ${projectId}`
      : prior.goalSummary,
    restitution: "PENDING",
  };
}

export function buildD2AwaitingStep(proposedName: string | null): MissionStep {
  return {
    id: "d2_create_project",
    capabilityId: "d2.create_project",
    status: "WAITING",
    reason: proposedName
      ? `Acte Pilote requis (Créer le projet) — preview «${proposedName}»`
      : "Acte Pilote requis (Créer le projet) — préciser le nom si besoin",
  };
}

export function buildPendingDocumentStep(kind: "CREATE" | "REVISE", brief?: string | null): MissionStep {
  return {
    id: kind === "CREATE" ? "d4_create" : "d4_revise",
    capabilityId: kind === "CREATE" ? "d4.create_document" : "d4.revise_document",
    status: "PENDING",
    reason: brief?.slice(0, 200) ?? "En attente après création projet / contexte",
  };
}

type DocumentSaveSummary = {
  status: string;
  documentId?: string;
  revisionId?: string;
  revisionNumber?: number;
  act?: string;
  reason?: string;
};

function continuationTurnKey(clientIntentKey: string, projectId: string): string {
  return `mission-continue:${clientIntentKey}:${projectId}`;
}

function isStaleContinuation(updatedAt: Date | null | undefined): boolean {
  if (!updatedAt) return true;
  return turnClock.nowMs() - updatedAt.getTime() > TURN_RUNNING_STALE_MS;
}

type ContinuationClaim =
  | {
      kind: "replay";
      missionProjection: MissionProjection;
      documentSave: DocumentSaveSummary | null;
      assistantMessageId: string | null;
    }
  | { kind: "fresh"; commandId: string; ownerToken: string; clientTurnKey: string }
  | { kind: "in_progress" };

/**
 * Short transactional claim — xact advisory lock only (released at TX end).
 * Never hold a session lock across the pool or across Nora/D4 work.
 */
async function claimContinuationOwnership(input: {
  conversationId: string;
  pilotId: string;
  clientIntentKey: string;
  projectId: string;
  missionSnapshot: MissionProjection;
}): Promise<ContinuationClaim> {
  const clientTurnKey = continuationTurnKey(input.clientIntentKey, input.projectId);
  return db.transaction(async (tx) => {
    await tx.execute(
      sql`SELECT pg_advisory_xact_lock(hashtext(${input.conversationId}), hashtext(${clientTurnKey}))`,
    );
    const existing = (
      await tx
        .select()
        .from(conversationTurnCommands)
        .where(
          and(
            eq(conversationTurnCommands.conversationId, input.conversationId),
            eq(conversationTurnCommands.clientTurnKey, clientTurnKey),
          ),
        )
        .limit(1)
    )[0];

    if (existing?.status === "COMPLETE" && existing.resultJson) {
      try {
        const parsed = JSON.parse(existing.resultJson) as {
          missionProjection?: MissionProjection | null;
          documentSave?: DocumentSaveSummary | null;
        };
        if (parsed.missionProjection && parsed.missionProjection.status !== "AWAITING_PILOT_ACT") {
          return {
            kind: "replay" as const,
            missionProjection: parsed.missionProjection,
            documentSave: parsed.documentSave ?? null,
            assistantMessageId: existing.assistantMessageId,
          };
        }
      } catch {
        /* fall through to reclaim */
      }
    }

    if (existing && (existing.status === "RUNNING" || existing.status === "ACCEPTED")) {
      if (!isStaleContinuation(existing.updatedAt)) {
        return { kind: "in_progress" as const };
      }
      await tx
        .update(conversationTurnCommands)
        .set({
          status: "UNKNOWN",
          errorCategory: "RECONCILED_STALE_CONTINUATION",
          ownerToken: `revoked_${randomUUID()}`,
          updatedAt: new Date(turnClock.nowMs()),
        })
        .where(
          and(
            eq(conversationTurnCommands.id, existing.id),
            eq(conversationTurnCommands.status, existing.status),
          ),
        );
    }

    const ownerToken = `own_${randomUUID()}`;
    const resultJson = JSON.stringify({
      missionProjection: input.missionSnapshot,
      continuedAfterProjectId: input.projectId,
      phase: "RESERVED",
    });

    if (existing) {
      const cas = await tx
        .update(conversationTurnCommands)
        .set({
          status: "RUNNING",
          ownerToken,
          resultJson,
          errorCategory: null,
          assistantMessageId: null,
          updatedAt: new Date(turnClock.nowMs()),
        })
        .where(
          and(
            eq(conversationTurnCommands.id, existing.id),
            sql`${conversationTurnCommands.status} IN ('UNKNOWN', 'FAILED', 'COMPLETE')`,
          ),
        )
        .returning({ id: conversationTurnCommands.id });
      if (!cas[0]) return { kind: "in_progress" as const };
      return {
        kind: "fresh" as const,
        commandId: existing.id,
        ownerToken,
        clientTurnKey,
      };
    }

    const commandId = newId("ctc");
    await tx.insert(conversationTurnCommands).values({
      id: commandId,
      conversationId: input.conversationId,
      ownerPilotId: input.pilotId,
      clientTurnKey,
      requestFingerprint: `fp-continue-${input.projectId}`,
      operationId: newId("op"),
      status: "RUNNING",
      ownerToken,
      resultJson,
      assistantMessageId: null,
      createdAt: new Date(turnClock.nowMs()),
      updatedAt: new Date(turnClock.nowMs()),
    });
    return { kind: "fresh" as const, commandId, ownerToken, clientTurnKey };
  });
}

/** Terminal commit under ownership fence — short TX, CAS on owner_token. */
async function commitContinuationOwned(input: {
  commandId: string;
  ownerToken: string;
  conversationId: string;
  mission: MissionProjection;
  projectId: string;
  documentSave: DocumentSaveSummary | null;
  assistantContent: string;
  generationId: string;
}): Promise<{ applied: boolean; assistantMessageId: string | null }> {
  return db.transaction(async (tx) => {
    const owned = (
      await tx
        .select()
        .from(conversationTurnCommands)
        .where(
          and(
            eq(conversationTurnCommands.id, input.commandId),
            eq(conversationTurnCommands.ownerToken, input.ownerToken),
            eq(conversationTurnCommands.status, "RUNNING"),
          ),
        )
        .limit(1)
    )[0];
    if (!owned) return { applied: false, assistantMessageId: null };

    let assistantMessageId: string | null = null;
    const existingMsg = (
      await tx
        .select()
        .from(messages)
        .where(
          and(
            eq(messages.conversationId, input.conversationId),
            eq(messages.generationId, input.generationId),
          ),
        )
        .limit(1)
    )[0];
    if (existingMsg) {
      assistantMessageId = existingMsg.id;
    } else {
      const last = (
        await tx
          .select({ ordinal: messages.ordinal })
          .from(messages)
          .where(eq(messages.conversationId, input.conversationId))
          .orderBy(sql`${messages.ordinal} desc`)
          .limit(1)
      )[0];
      assistantMessageId = `msg_mcont_${input.generationId.replace(/[^a-zA-Z0-9_:-]/g, "").slice(-48)}`;
      await tx.insert(messages).values({
        id: assistantMessageId,
        conversationId: input.conversationId,
        role: "assistant",
        content: input.assistantContent,
        status: "COMPLETE",
        ordinal: (last?.ordinal ?? 0) + 1,
        generationId: input.generationId,
        createdAt: new Date(turnClock.nowMs()),
      });
    }

    const resultJson = JSON.stringify({
      missionProjection: input.mission,
      documentSave: input.documentSave,
      continuedAfterProjectId: input.projectId,
    });
    const cas = await tx
      .update(conversationTurnCommands)
      .set({
        status: "COMPLETE",
        resultJson,
        assistantMessageId,
        updatedAt: new Date(turnClock.nowMs()),
      })
      .where(
        and(
          eq(conversationTurnCommands.id, input.commandId),
          eq(conversationTurnCommands.ownerToken, input.ownerToken),
          eq(conversationTurnCommands.status, "RUNNING"),
        ),
      )
      .returning({ id: conversationTurnCommands.id });

    if (!cas[0]) {
      throw new StudioError("CONFLICT", "CONTINUATION_OWNERSHIP_LOST");
    }
    return { applied: true, assistantMessageId };
  });
}

/**
 * After D2 createProjectCommand succeeds, continue the SAME intention (pending D4)
 * without a new Pilot message. COMMAND path only — never from listMessages.
 * Concurrency: short xact claim + owner_token fence (no session advisory lock).
 */
export async function continueAfterProjectCreated(input: {
  pilotId: string;
  preparationId: string;
  projectId: string;
  projectName?: string | null;
  /** Hint only — server verifies against durable mission state. */
  clientIntentKey?: string | null;
}): Promise<{
  continued: boolean;
  missionProjection: MissionProjection | null;
  documentSave: DocumentSaveSummary | null;
  assistantMessageId: string | null;
  reason?: string;
  replayed?: boolean;
}> {
  const conv = (
    await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.preparationId, input.preparationId),
          eq(conversations.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!conv) {
    return {
      continued: false,
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
      reason: "NO_CONVERSATION",
    };
  }

  const verified = await verifyMissionForD2Act({
    conversationId: conv.id,
    preparationId: input.preparationId,
    clientIntentKey: input.clientIntentKey,
    projectName: input.projectName,
  });

  if (verified.status === "MISSION_KEY_MISMATCH") {
    return {
      continued: false,
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
      reason: "MISSION_KEY_MISMATCH",
    };
  }
  if (verified.status === "MISSION_NAME_MISMATCH") {
    return {
      continued: false,
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
      reason: "MISSION_NAME_MISMATCH",
    };
  }
  if (verified.status === "AMBIGUOUS_AWAITING") {
    return {
      continued: false,
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
      reason: "AMBIGUOUS_AWAITING",
    };
  }
  if (verified.status === "ALREADY_CONTINUED") {
    const replay = await loadContinuationReplay(
      conv.id,
      verified.mission.clientIntentKey,
      input.projectId,
    );
    if (replay) {
      return { ...replay, continued: true, replayed: true, reason: "ALREADY_CONTINUED" };
    }
    return {
      continued: false,
      missionProjection: verified.mission,
      documentSave: null,
      assistantMessageId: null,
      reason: "MISSION_NO_LONGER_AWAITING",
    };
  }
  if (verified.status === "NO_AWAITING_MISSION") {
    return {
      continued: false,
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
      reason: "NO_AWAITING_MISSION",
    };
  }

  const prior = verified.mission;
  let mission = advanceMissionAfterProjectCreated(prior, input.projectId);

  const claim = await claimContinuationOwnership({
    conversationId: conv.id,
    pilotId: input.pilotId,
    clientIntentKey: prior.clientIntentKey,
    projectId: input.projectId,
    missionSnapshot: mission,
  });

  if (claim.kind === "replay") {
    return {
      continued: true,
      missionProjection: claim.missionProjection,
      documentSave: claim.documentSave,
      assistantMessageId: claim.assistantMessageId,
      replayed: true,
      reason: "ALREADY_CONTINUED",
    };
  }
  if (claim.kind === "in_progress") {
    return {
      continued: false,
      missionProjection: mission,
      documentSave: null,
      assistantMessageId: null,
      reason: "CONTINUATION_IN_PROGRESS",
    };
  }

  if (continuationRaceHooks.afterReserveBeforeWork) {
    await continuationRaceHooks.afterReserveBeforeWork();
  }

  const pendingDoc = mission.steps.find(
    (s) =>
      (s.id === "d4_create" || s.capabilityId === "d4.create_document") &&
      (s.status === "PENDING" || s.status === "WAITING"),
  );

  let documentSave: DocumentSaveSummary | null = null;
  let assistantContent: string;
  let generationId: string;

  if (!pendingDoc) {
    mission = { ...mission, status: "COMPLETED", restitution: "DELIVERED" };
    generationId = `mission-continue-d2:${mission.clientIntentKey}:${input.projectId}`;
    const factsBlock = applicativeFactsForNora({
      pilotage: [
        {
          attempted: true,
          operation: "CREATE_PROJECT",
          status: "APPLIED",
          reason: input.projectId,
        },
      ],
    });
    assistantContent = "";
    try {
      const continued = await cognitiveContinueFromFacts({
        userText: mission.originalUserText ?? "Le projet demandé a été créé.",
        factsBlock,
        contextSnippets: [`projectId=${input.projectId}`],
      });
      if (continued.status === "COMPLETE" && continued.content.trim()) {
        assistantContent = continued.content.trim();
      } else {
        mission = { ...mission, restitution: "PENDING" };
      }
    } catch {
      mission = { ...mission, restitution: "PENDING" };
    }
  } else {
    const original =
      mission.originalUserText ??
      mission.pendingDocumentBrief ??
      "Prépare le document de cadrage demandé dans l'intention initiale.";
    const userPrompt =
      `Le projet a été créé (projectId=${input.projectId}). ` +
      `Poursuis MAINTENANT l'intention initiale du Pilote sans lui redemander.\n\n` +
      `Intention initiale:\n${original}\n\n` +
      `Produis le document demandé (titre + corps en fence sfia-document) pour ce projet.`;

    const reply = await runNoraCognitiveTurn({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      projectId: input.projectId,
      forceNewWork: false,
      objective: "Poursuite documentaire post-création projet",
      userText: userPrompt,
      contextSnippets: [`projectId=${input.projectId}`, `preparationId=${input.preparationId}`],
      maxSegmentsThisInvocation: 2,
    });

    if (continuationRaceHooks.afterNoraBeforeD4) {
      await continuationRaceHooks.afterNoraBeforeD4();
    }

    if (reply.status === "COMPLETE" && reply.content.trim()) {
      const extracted = extractContractualDocumentProposal(reply.content);
      if (extracted.ok) {
        const d4Contract = CAPABILITY_CONTRACTS.find(
          (c) => c.capabilityId === "d4.create_document",
        )!;
        const mobilized = await mobilizeCapability(
          d4Contract,
          {
            capabilityId: "d4.create_document",
            invoke: async (ctx) => {
              const saved = await savePreparationDocument(
                ctx.pilotId,
                ctx.preparationId!,
                extracted.title,
                extracted.content,
                undefined,
                {
                  correlationKey: `doc:mission-continue:${mission.clientIntentKey}`,
                  provenance: {
                    sourceKind: "nora",
                    generationId: reply.generationId,
                    userMessageId: null,
                    explicitRequest: true,
                    act: "CREATE",
                  },
                  scope: "document",
                },
              );
              return {
                status: saved.status,
                result: {
                  status: saved.status,
                  documentId: "documentId" in saved ? saved.documentId ?? null : null,
                  revisionId: "revisionId" in saved ? saved.revisionId ?? null : null,
                  revisionNumber:
                    "revisionNumber" in saved ? saved.revisionNumber ?? null : null,
                  reason: "reason" in saved ? (saved as { reason?: string }).reason : undefined,
                },
              };
            },
          },
          {
            pilotId: input.pilotId,
            preparationId: input.preparationId,
            projectId: input.projectId,
          },
        );
        documentSave = {
          status: String(mobilized.result.status ?? mobilized.status),
          documentId: mobilized.result.documentId as string | undefined,
          revisionId: mobilized.result.revisionId as string | undefined,
          revisionNumber: mobilized.result.revisionNumber as number | undefined,
          reason: mobilized.result.reason as string | undefined,
          act: "CREATE",
        };
      } else {
        documentSave = { status: "FAILED", reason: extracted.reason, act: "CREATE" };
      }
    } else {
      documentSave = { status: "FAILED", reason: "CONTINUE_GENERATION_FAILED", act: "CREATE" };
    }

    // Assigned on every branch above; local const keeps callbacks type-narrowed.
    const d4Save = documentSave!;

    // S03: preserve owner D4 status on restitution (AVAILABLE|FAILED|CONFLICT|UNKNOWN|NOT_EXECUTED).
    // Never collapse UNKNOWN / absent → FAILED by default.
    const documentEffect: DocumentEffectSummary = documentSaveToEffectSummary({
      act: "CREATE",
      status: d4Save.status,
      documentId: d4Save.documentId,
      revisionId: d4Save.revisionId,
      revisionNumber: d4Save.revisionNumber,
      reason: d4Save.reason,
    });

    if (d4Save.status === "AVAILABLE" && d4Save.documentId) {
      mission = {
        ...mission,
        steps: mission.steps.map((s) =>
          s.id === "d4_create" || s.capabilityId === "d4.create_document"
            ? {
                ...s,
                status: "DONE" as const,
                documentId: d4Save.documentId,
                revisionId: d4Save.revisionId,
                reason: undefined,
              }
            : s,
        ),
        status: "COMPLETED",
        restitution: "DELIVERED",
      };
    } else if (
      documentEffect.status === "UNKNOWN" ||
      documentEffect.status === "NOT_EXECUTED"
    ) {
      mission = {
        ...mission,
        steps: mission.steps.map((s) =>
          s.id === "d4_create" || s.capabilityId === "d4.create_document"
            ? {
                ...s,
                status: "WAITING" as const,
                reason: d4Save.reason ?? documentEffect.status,
              }
            : s,
        ),
        status: "RESTITUTION_PENDING",
        restitution: "CANONICAL",
      };
    } else {
      mission = {
        ...mission,
        steps: mission.steps.map((s) =>
          s.id === "d4_create" || s.capabilityId === "d4.create_document"
            ? {
                ...s,
                status: "FAILED" as const,
                reason: d4Save.reason ?? d4Save.status,
              }
            : s,
        ),
        status: "PARTIAL_FAILED_STEP",
        restitution: "CANONICAL",
      };
    }
    const factsBlock = applicativeFactsForNora({ document: documentEffect });
    assistantContent = "";
    if (factsBlock.trim()) {
      try {
        let carried: Awaited<ReturnType<typeof getCognitiveWork>> | null = null;
        if (reply.conductor?.workId) {
          try {
            carried = await getCognitiveWork({
              pilotId: input.pilotId,
              workId: reply.conductor.workId,
            });
          } catch {
            carried = null;
          }
          if (!carried) {
            assistantContent = reply.content.trim();
            mission = { ...mission, restitution: "PENDING" };
          }
        }
        const reconciliation = carried
          ? usageReconciliationFlags(carried.resources)
          : { unknownUnreconciled: false, partialUnreconciled: false };
        const continued = carried || !reply.conductor?.workId
          ? await cognitiveContinueFromFacts({
          userText:
            mission.originalUserText ??
            "Le projet a été créé. Restitue le résultat documentaire de la même intention.",
          factsBlock,
          contextSnippets: [`projectId=${input.projectId}`],
          cognitiveWorkId: carried?.id ?? null,
          segmentIndex: carried?.resources.segmentCalls ?? null,
          workResources: carried
            ? {
                inputTokens: carried.resources.inputTokens ?? 0,
                outputTokens: carried.resources.outputTokens ?? 0,
                segmentCalls: carried.resources.segmentCalls ?? 0,
                unknownUnreconciled: reconciliation.unknownUnreconciled,
                partialUnreconciled: reconciliation.partialUnreconciled,
                emissionHolds: carried.resources.emissionHolds,
              }
            : null,
          durableEmission:
            carried?.ownerToken
              ? {
                  pilotId: input.pilotId,
                  workId: carried.id,
                  ownerToken: carried.ownerToken,
                }
              : null,
          usageIdentity: {
            ownerPilotId: input.pilotId,
            projectId: input.projectId,
            preparationId: input.preparationId,
          },
        })
          : null;
        if (
          continued &&
          continued.status === "COMPLETE" &&
          continued.content.trim() &&
          continued.qualification.status !== "UNAVAILABLE"
        ) {
          assistantContent = continued.content.trim();
          if (mission.restitution === "CANONICAL") {
            mission = { ...mission, restitution: "DELIVERED" };
          }
        } else {
          mission = { ...mission, restitution: "PENDING" };
        }
        if (carried && continued?.streamingNotes?.includes("COGNITIVE_USAGE_UNKNOWN")) {
          const persisted = await markCognitiveUsageReconciliation({
            pilotId: input.pilotId,
            workId: carried.id,
            state: "UNKNOWN",
          });
          if (!persisted) mission = { ...mission, restitution: "PENDING" };
        } else if (carried && continued?.streamingNotes?.includes("COGNITIVE_USAGE_UNRECONCILED")) {
          const persisted = await markCognitiveUsageReconciliation({
            pilotId: input.pilotId,
            workId: carried.id,
            state: "UNRECONCILED",
          });
          if (!persisted) mission = { ...mission, restitution: "PENDING" };
        }
      } catch {
        mission = { ...mission, restitution: "PENDING" };
      }
    }
    generationId = `mission-continue-d2d4:${mission.clientIntentKey}:${input.projectId}`;
  }

  if (continuationRaceHooks.afterD4BeforeCommit) {
    await continuationRaceHooks.afterD4BeforeCommit();
  }

  try {
    const committed = await commitContinuationOwned({
      commandId: claim.commandId,
      ownerToken: claim.ownerToken,
      conversationId: conv.id,
      mission,
      projectId: input.projectId,
      documentSave,
      assistantContent,
      generationId,
    });

    emitObs({
      event_name: "d3.mission.continue_after_project_created",
      component: "d3.intent_conduction",
      outcome: mission.status === "COMPLETED" ? "SUCCESS" : "PARTIAL",
      meta: {
        project_id: input.projectId,
        client_intent_key: mission.clientIntentKey,
        document_status: documentSave?.status ?? null,
        ownership_applied: committed.applied,
      },
    });

    return {
      continued: committed.applied,
      missionProjection: mission,
      documentSave,
      assistantMessageId: committed.assistantMessageId,
      reason: pendingDoc ? undefined : "D2_ONLY_COMPLETED",
    };
  } catch (e) {
    if (e instanceof StudioError && e.message.includes("CONTINUATION_OWNERSHIP_LOST")) {
      const replay = await loadContinuationReplay(conv.id, prior.clientIntentKey, input.projectId);
      if (replay) {
        return { ...replay, continued: true, replayed: true, reason: "ALREADY_CONTINUED" };
      }
      return {
        continued: false,
        missionProjection: mission,
        documentSave,
        assistantMessageId: null,
        reason: "CONTINUATION_OWNERSHIP_LOST",
      };
    }
    throw e;
  }
}

async function loadContinuationReplay(
  conversationId: string,
  clientIntentKey: string,
  projectId: string,
): Promise<{
  continued: boolean;
  missionProjection: MissionProjection | null;
  documentSave: DocumentSaveSummary | null;
  assistantMessageId: string | null;
} | null> {
  const clientTurnKey = continuationTurnKey(clientIntentKey, projectId);
  const existing = (
    await db
      .select()
      .from(conversationTurnCommands)
      .where(
        and(
          eq(conversationTurnCommands.conversationId, conversationId),
          eq(conversationTurnCommands.clientTurnKey, clientTurnKey),
        ),
      )
      .limit(1)
  )[0];
  if (!existing || existing.status !== "COMPLETE" || !existing.resultJson) return null;
  try {
    const parsed = JSON.parse(existing.resultJson) as {
      missionProjection?: MissionProjection | null;
      documentSave?: DocumentSaveSummary | null;
    };
    if (!parsed.missionProjection || parsed.missionProjection.status === "AWAITING_PILOT_ACT") {
      return null;
    }
    return {
      continued: true,
      missionProjection: parsed.missionProjection,
      documentSave: parsed.documentSave ?? null,
      assistantMessageId: existing.assistantMessageId,
    };
  } catch {
    return null;
  }
}

/**
 * G2/S06/S07 — nominal recovery after D2 confirmed + interrupted continuation.
 * COMMAND path only (never listMessages/GET). Idempotent; reuses continueAfterProjectCreated
 * fencing. Trigger surfaces: create-project ALREADY_CREATED retry, project resume POST,
 * next chat turn when project already linked.
 *
 * Selection order (RG-CTX-001 / mission isolation):
 * 1) incomplete mission-continue turn for THIS projectId
 * 2) create_project_commands.idempotencyKey d2:mission:* for THIS project
 * Never: lone awaiting mission / newest message / project-name similarity.
 */
export async function recoverPendingMissionContinuation(input: {
  pilotId: string;
  projectId: string;
}): Promise<{
  attempted: boolean;
  recovered: boolean;
  reason?: string;
  missionProjection: MissionProjection | null;
  documentSave: DocumentSaveSummary | null;
  assistantMessageId: string | null;
  replayed?: boolean;
}> {
  const conv = (
    await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.projectId, input.projectId),
          eq(conversations.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!conv || !conv.preparationId) {
    return {
      attempted: false,
      recovered: false,
      reason: "NO_CONVERSATION",
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
    };
  }

  const latest = await loadLatestMissionsByIntentKey(conv.id);

  // Incomplete continuation turns for THIS project (crash mid-continue).
  const contPrefix = `mission-continue:`;
  const contSuffix = `:${input.projectId}`;
  const turns = await db
    .select()
    .from(conversationTurnCommands)
    .where(eq(conversationTurnCommands.conversationId, conv.id));
  const incompleteKeys = [
    ...new Set(
      turns
        .filter(
          (t) =>
            (t.status === "RUNNING" || t.status === "ACCEPTED" || t.status === "UNKNOWN") &&
            t.clientTurnKey.startsWith(contPrefix) &&
            t.clientTurnKey.endsWith(contSuffix),
        )
        .map((t) =>
          t.clientTurnKey.slice(contPrefix.length, t.clientTurnKey.length - contSuffix.length),
        )
        .filter((k) => k.length > 0),
    ),
  ];

  if (incompleteKeys.length > 1) {
    return {
      attempted: true,
      recovered: false,
      reason: "AMBIGUOUS_PENDING",
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
    };
  }

  // Owner-act binding: create_project_commands.idempotencyKey = d2:mission:<clientIntentKey>
  // for THIS project — decisive over any other awaiting mission in the same thread (S06/S07).
  const missionCmds = await db
    .select()
    .from(createProjectCommands)
    .where(
      and(
        eq(createProjectCommands.pilotId, input.pilotId),
        eq(createProjectCommands.projectId, input.projectId),
        eq(createProjectCommands.preparationId, conv.preparationId),
      ),
    )
    .orderBy(desc(createProjectCommands.createdAt))
    .limit(8);
  const missionBoundKeys = [
    ...new Set(
      missionCmds
        .map((r) => r.idempotencyKey ?? "")
        .filter((k) => k.startsWith("d2:mission:"))
        .map((k) => k.slice("d2:mission:".length)),
    ),
  ];

  let clientIntentKey: string | null = null;
  if (incompleteKeys.length === 1) {
    const incompleteKey = incompleteKeys[0]!;
    if (missionBoundKeys.length > 0 && !missionBoundKeys.includes(incompleteKey)) {
      return {
        attempted: true,
        recovered: false,
        reason: "MISSION_OWNER_ACT_MISMATCH",
        missionProjection: null,
        documentSave: null,
        assistantMessageId: null,
      };
    }
    clientIntentKey = incompleteKey;
  } else if (missionBoundKeys.length === 1) {
    clientIntentKey = missionBoundKeys[0]!;
  } else if (missionBoundKeys.length > 1) {
    return {
      attempted: true,
      recovered: false,
      reason: "AMBIGUOUS_OWNER_ACT",
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
    };
  } else {
    // No mission-bound D2 command for this project → do NOT pick a neighboring awaiting mission.
    return {
      attempted: false,
      recovered: false,
      reason: "NOTHING_PENDING",
      missionProjection: null,
      documentSave: null,
      assistantMessageId: null,
    };
  }

  const boundMission = latest.get(clientIntentKey);
  if (boundMission?.status === "COMPLETED") {
    const replay = await loadContinuationReplay(conv.id, clientIntentKey, input.projectId);
    if (replay) {
      return {
        attempted: true,
        recovered: true,
        reason: "ALREADY_CONTINUED",
        missionProjection: replay.missionProjection,
        documentSave: replay.documentSave,
        assistantMessageId: replay.assistantMessageId,
        replayed: true,
      };
    }
    return {
      attempted: false,
      recovered: false,
      reason: "NOTHING_PENDING",
      missionProjection: boundMission,
      documentSave: null,
      assistantMessageId: null,
    };
  }

  const cont = await continueAfterProjectCreated({
    pilotId: input.pilotId,
    preparationId: conv.preparationId,
    projectId: input.projectId,
    clientIntentKey,
  });

  return {
    attempted: true,
    recovered: Boolean(cont.continued),
    reason: cont.reason,
    missionProjection: cont.missionProjection,
    documentSave: cont.documentSave,
    assistantMessageId: cont.assistantMessageId,
    replayed: cont.replayed,
  };
}
