/**
 * Owner-side durable target resolution for USER_MESSAGE D6 REVISE / LIFT.
 * Studio resolves the unique target from durable qualification + project state.
 * HTTP body.decisionId / body.restrictionId may only echo that target.
 */
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  governanceRestrictions,
  humanDecisions,
  methodApplications,
  projectCycles,
  trajectoryRevisions,
} from "@/db/schema";
import { EXPLICIT_PROTECTION_CLARIFICATION } from "@/domains/pilotage/human-act-admission";
import type { DbTx } from "@/domains/pilotage/command-runner";

/** db or transactional client — same select/from/where surface. */
export type DurableQueryDb = typeof db | DbTx;

export type DurableResolveOk = { ok: true; id: string };
export type DurableResolveFail = {
  ok: false;
  reasonCode: "AMBIGUOUS" | "INVALID";
  reason: string;
};
export type DurableResolveResult = DurableResolveOk | DurableResolveFail;

/** True when durable / stored targetRef denotes global scope (empty or "*"). */
export function isGlobalRestrictionTarget(targetRef: string | null | undefined): boolean {
  const value = (targetRef ?? "").trim();
  return value === "" || value === "*";
}

/**
 * Match an ACTIVE restriction targetRef against a durable target hint.
 * Specific durable hints never select a global "*" restriction.
 * Global durable hints ("" / "*") match only global ACTIVE targets.
 * CycleType ↔ active cycle id remains an explicit contractual equivalence.
 */
export function restrictionTargetMatchesHint(input: {
  targetRef: string;
  hint: string;
  activeCycle?: { id: string; cycleType: string } | null;
}): boolean {
  const refRaw = (input.targetRef ?? "").trim();
  const hintRaw = input.hint.trim();
  const ref = refRaw.toUpperCase();
  const hint = hintRaw.toUpperCase();

  // Empty / "*" durable hint ⇒ only an explicitly global ACTIVE restriction.
  if (isGlobalRestrictionTarget(hintRaw)) {
    return isGlobalRestrictionTarget(refRaw);
  }

  // Specific durable hint never widens to a global restriction.
  if (isGlobalRestrictionTarget(refRaw)) {
    return false;
  }

  if (ref === hint) return true;

  const cycle = input.activeCycle;
  if (
    cycle &&
    hint === cycle.cycleType.toUpperCase() &&
    ref === cycle.id.toUpperCase()
  ) {
    return true;
  }
  return false;
}

/**
 * Resolve REVISE_DECISION target: durable decisionId, else unique APPLICABLE
 * RECORD_DECISION with exact objectRef. Never pick by order among many.
 */
export async function resolveReviseDecisionTarget(
  queryDb: DurableQueryDb,
  projectId: string,
  input: { decisionId?: string | null; objectRef?: string | null },
): Promise<DurableResolveResult> {
  const durableId = (input.decisionId ?? "").trim();
  if (durableId) {
    const row = (
      await queryDb
        .select({
          id: humanDecisions.id,
          kind: humanDecisions.kind,
          state: humanDecisions.state,
          objectRef: humanDecisions.objectRef,
          projectId: humanDecisions.projectId,
        })
        .from(humanDecisions)
        .where(and(eq(humanDecisions.id, durableId), eq(humanDecisions.projectId, projectId)))
        .limit(1)
    )[0];
    if (!row || row.state !== "APPLICABLE") {
      return {
        ok: false,
        reasonCode: "AMBIGUOUS",
        reason: "decisionId durable absent, hors projet ou non APPLICABLE",
      };
    }
    // Same strictness as objectRef resolution: only RECORD_DECISION is revisable via D6.
    if (row.kind !== "RECORD_DECISION") {
      return {
        ok: false,
        reasonCode: "INVALID",
        reason: "decisionId durable n'est pas une RECORD_DECISION APPLICABLE",
      };
    }
    const objectRef = (input.objectRef ?? "").trim();
    if (objectRef && (row.objectRef ?? "").trim() !== objectRef) {
      return {
        ok: false,
        reasonCode: "AMBIGUOUS",
        reason: "decisionId durable incompatible avec objectRef qualifié",
      };
    }
    return { ok: true, id: row.id };
  }

  const objectRef = (input.objectRef ?? "").trim();
  if (!objectRef) {
    return {
      ok: false,
      reasonCode: "AMBIGUOUS",
      reason: "REVISE_DECISION sans decisionId ni objectRef durable — clarification requise",
    };
  }

  const rows = await queryDb
    .select({
      id: humanDecisions.id,
      kind: humanDecisions.kind,
      state: humanDecisions.state,
      objectRef: humanDecisions.objectRef,
    })
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, projectId));

  const matches = rows.filter(
    (r) =>
      r.state === "APPLICABLE" &&
      r.kind === "RECORD_DECISION" &&
      (r.objectRef ?? "").trim() === objectRef,
  );
  if (matches.length === 0) {
    return {
      ok: false,
      reasonCode: "AMBIGUOUS",
      reason: "Aucune décision APPLICABLE pour objectRef durable",
    };
  }
  if (matches.length > 1) {
    return {
      ok: false,
      reasonCode: "AMBIGUOUS",
      reason: "Plusieurs décisions pour objectRef — précisez decisionId",
    };
  }
  return { ok: true, id: matches[0]!.id };
}

/**
 * Resolve LIFT_RESTRICTION target from durable kind/target hints.
 * Unique ACTIVE match required. No substring / first-match selection.
 */
export async function resolveLiftRestrictionTarget(
  queryDb: DurableQueryDb,
  projectId: string,
  input: {
    restrictionKindHint?: string | null;
    restrictionTargetRefHint?: string | null;
    activeCycle?: { id: string; cycleType: string } | null;
  },
): Promise<DurableResolveResult> {
  const kindHint = (input.restrictionKindHint ?? "").trim().toUpperCase();
  const targetHint = (input.restrictionTargetRefHint ?? "").trim();

  const active = await queryDb
    .select()
    .from(governanceRestrictions)
    .where(
      and(
        eq(governanceRestrictions.projectId, projectId),
        eq(governanceRestrictions.status, "ACTIVE"),
      ),
    );

  let pool = kindHint
    ? active.filter((r) => r.targetKind.toUpperCase() === kindHint)
    : active;

  // Absent / empty target hint is not an implicit authorization to lift a global "*".
  // Require an explicit durable target (specific or global "*") before matching.
  if (!targetHint.trim()) {
    return {
      ok: false,
      reasonCode: "AMBIGUOUS",
      reason:
        "LIFT_RESTRICTION sans restrictionTargetRefHint durable — clarification requise",
    };
  }

  pool = pool.filter((r) =>
    restrictionTargetMatchesHint({
      targetRef: r.targetRef,
      hint: targetHint,
      activeCycle: input.activeCycle,
    }),
  );

  if (pool.length === 0) {
    return {
      ok: false,
      reasonCode: "AMBIGUOUS",
      reason: "Aucune restriction active correspondant à la qualification durable",
    };
  }
  if (pool.length > 1) {
    return {
      ok: false,
      reasonCode: "AMBIGUOUS",
      reason: "Plusieurs restrictions actives — précisez laquelle lever",
    };
  }
  return { ok: true, id: pool[0]!.id };
}

export type PresentedReferent = {
  id: string;
  version: string;
  kind: "decision" | "restriction" | "trajectory" | "cycle" | "method";
};

export type ReferentResolveResult =
  | { ok: true; referent: PresentedReferent }
  | { ok: false; reasonCode: string; clarification: string };

const REFERENT_CLARIFICATION = {
  unknown:
    "L'objet indiqué est introuvable dans ce projet. Aucune décision n'a été enregistrée.",
  foreign:
    "L'objet indiqué appartient à un autre projet. Aucune décision n'a été enregistrée.",
  ambiguous:
    "Plusieurs objets peuvent correspondre. Précise celui que tu retiens. Aucune décision n'a été enregistrée.",
  stale:
    "L'objet présenté n'est plus dans l'état qui t'a été montré. Précise à nouveau. Aucune décision n'a été enregistrée.",
  mismatch:
    "La référence indiquée ne désigne pas la cible de cet acte. Aucune décision n'a été enregistrée.",
  unverified:
    "La version indiquée ne peut pas être vérifiée. Aucune décision n'a été enregistrée.",
  unresolved:
    "L'objet de cette approbation n'est pas établi. Précise ce que tu valides. Aucune décision n'a été enregistrée.",
} as const;

function referentFailure(
  reasonCode: string,
  clarification: string,
): ReferentResolveResult {
  return { ok: false, reasonCode, clarification };
}

type ReferentRow = PresentedReferent & { presentable: boolean };

async function loadReferentInProject(
  queryDb: DurableQueryDb,
  projectId: string,
  id: string,
): Promise<ReferentRow | null> {
  const decision = (
    await queryDb
      .select({ id: humanDecisions.id, state: humanDecisions.state })
      .from(humanDecisions)
      .where(and(eq(humanDecisions.id, id), eq(humanDecisions.projectId, projectId)))
      .limit(1)
  )[0];
  if (decision) {
    return {
      id: decision.id,
      version: decision.state,
      kind: "decision",
      presentable: decision.state === "APPLICABLE",
    };
  }
  const restriction = (
    await queryDb
      .select({ id: governanceRestrictions.id, status: governanceRestrictions.status })
      .from(governanceRestrictions)
      .where(
        and(eq(governanceRestrictions.id, id), eq(governanceRestrictions.projectId, projectId)),
      )
      .limit(1)
  )[0];
  if (restriction) {
    return {
      id: restriction.id,
      version: restriction.status,
      kind: "restriction",
      presentable: restriction.status === "ACTIVE",
    };
  }
  const trajectory = (
    await queryDb
      .select({
        id: trajectoryRevisions.id,
        status: trajectoryRevisions.status,
        revisionNumber: trajectoryRevisions.revisionNumber,
      })
      .from(trajectoryRevisions)
      .where(and(eq(trajectoryRevisions.id, id), eq(trajectoryRevisions.projectId, projectId)))
      .limit(1)
  )[0];
  if (trajectory) {
    return {
      id: trajectory.id,
      version: `${trajectory.status}@${trajectory.revisionNumber}`,
      kind: "trajectory",
      presentable: trajectory.status === "PROPOSED",
    };
  }
  const cycle = (
    await queryDb
      .select({
        id: projectCycles.id,
        status: projectCycles.status,
        revision: projectCycles.revision,
      })
      .from(projectCycles)
      .where(and(eq(projectCycles.id, id), eq(projectCycles.projectId, projectId)))
      .limit(1)
  )[0];
  if (cycle) {
    return {
      id: cycle.id,
      version: `${cycle.status}@${cycle.revision}`,
      kind: "cycle",
      presentable: cycle.status === "ACTIVE",
    };
  }
  const method = (
    await queryDb
      .select({
        id: methodApplications.id,
        isCurrent: methodApplications.isCurrent,
        methodVersion: methodApplications.methodVersion,
      })
      .from(methodApplications)
      .where(and(eq(methodApplications.id, id), eq(methodApplications.projectId, projectId)))
      .limit(1)
  )[0];
  if (method) {
    return {
      id: method.id,
      version: `${method.isCurrent ? "CURRENT" : "CLOSED"}@${method.methodVersion}`,
      kind: "method",
      presentable: method.isCurrent,
    };
  }
  return null;
}

async function referentExistsElsewhere(
  queryDb: DurableQueryDb,
  projectId: string,
  id: string,
): Promise<boolean> {
  const tables = [
    queryDb
      .select({ projectId: humanDecisions.projectId })
      .from(humanDecisions)
      .where(eq(humanDecisions.id, id))
      .limit(1),
    queryDb
      .select({ projectId: governanceRestrictions.projectId })
      .from(governanceRestrictions)
      .where(eq(governanceRestrictions.id, id))
      .limit(1),
    queryDb
      .select({ projectId: trajectoryRevisions.projectId })
      .from(trajectoryRevisions)
      .where(eq(trajectoryRevisions.id, id))
      .limit(1),
    queryDb
      .select({ projectId: projectCycles.projectId })
      .from(projectCycles)
      .where(eq(projectCycles.id, id))
      .limit(1),
    queryDb
      .select({ projectId: methodApplications.projectId })
      .from(methodApplications)
      .where(eq(methodApplications.id, id))
      .limit(1),
  ];
  for (const query of tables) {
    const row = (await query)[0];
    if (row && row.projectId !== projectId) return true;
  }
  return false;
}

/**
 * Resolve the object Nora named against durable project state.
 * The returned version is the state read here, not the supplier string.
 * A missing version does not skip the comparison: the object must still be
 * in the state that can be presented to the pilot.
 */
export async function resolvePresentedReferent(
  queryDb: DurableQueryDb,
  projectId: string,
  input: {
    referentId?: string | null;
    referentVersion?: string | null;
    ownerTargetId?: string | null;
  },
): Promise<ReferentResolveResult> {
  const proposedId = (input.referentId ?? "").trim();
  const proposedVersion = (input.referentVersion ?? "").trim();
  const ownerId = (input.ownerTargetId ?? "").trim();
  const id = proposedId || ownerId;
  if (!id && proposedVersion) {
    return referentFailure("HUMAN_ACT_REFERENT_UNVERIFIED", REFERENT_CLARIFICATION.unverified);
  }
  if (!id) {
    return referentFailure("HUMAN_ACT_REFERENT_UNRESOLVED", REFERENT_CLARIFICATION.unresolved);
  }
  if (proposedId && ownerId && proposedId !== ownerId) {
    return referentFailure("HUMAN_ACT_REFERENT_MISMATCH", REFERENT_CLARIFICATION.mismatch);
  }
  const row = await loadReferentInProject(queryDb, projectId, id);
  if (!row) {
    const foreign = await referentExistsElsewhere(queryDb, projectId, id);
    return referentFailure(
      foreign ? "HUMAN_ACT_REFERENT_FOREIGN" : "HUMAN_ACT_REFERENT_UNKNOWN",
      foreign ? REFERENT_CLARIFICATION.foreign : REFERENT_CLARIFICATION.unknown,
    );
  }
  if (proposedVersion && proposedVersion !== row.version) {
    return referentFailure("HUMAN_ACT_REFERENT_STALE", REFERENT_CLARIFICATION.stale);
  }
  if (!row.presentable) {
    return referentFailure("HUMAN_ACT_REFERENT_STALE", REFERENT_CLARIFICATION.stale);
  }
  return { ok: true, referent: { id: row.id, version: row.version, kind: row.kind } };
}

/**
 * The only PROPOSED trajectory of the project. Zero or several is not a choice.
 * Recency is not used.
 */
export async function resolveUniqueProposedTrajectory(
  queryDb: DurableQueryDb,
  projectId: string,
): Promise<ReferentResolveResult> {
  const rows = await queryDb
    .select({
      id: trajectoryRevisions.id,
      status: trajectoryRevisions.status,
      revisionNumber: trajectoryRevisions.revisionNumber,
    })
    .from(trajectoryRevisions)
    .where(
      and(eq(trajectoryRevisions.projectId, projectId), eq(trajectoryRevisions.status, "PROPOSED")),
    );
  if (rows.length === 0) {
    return referentFailure("HUMAN_ACT_REFERENT_UNRESOLVED", REFERENT_CLARIFICATION.unresolved);
  }
  if (rows.length > 1) {
    return referentFailure("HUMAN_ACT_REFERENT_AMBIGUOUS", REFERENT_CLARIFICATION.ambiguous);
  }
  const row = rows[0]!;
  return {
    ok: true,
    referent: {
      id: row.id,
      version: `${row.status}@${row.revisionNumber}`,
      kind: "trajectory",
    },
  };
}

function restrictionNamesMethod(
  row: { targetKind: string; targetRef: string; status: string },
  method: { id: string; methodRef: string },
): boolean {
  if (row.status !== "ACTIVE") return false;
  if (row.targetKind !== "METHOD_USE" && row.targetKind !== "PILOTAGE_EFFECT") return false;
  const ref = row.targetRef.trim();
  if (ref === "" || ref === "*") return true;
  const needle = ref.toLowerCase();
  return needle === method.methodRef.trim().toLowerCase() || needle === method.id.toLowerCase();
}

/**
 * Conversational path only. An explicit pilotage gesture is not blocked here.
 * LIFT always neutralizes a protection. REVOKE, WITHDRAW and REPLACE do so
 * only when an active restriction is the object or names the current method.
 * Ordinary decisions and cycle changes are left to their existing gates.
 */
export async function conversationalProtectionBlock(
  queryDb: DurableQueryDb,
  projectId: string,
  input: { operation: string; decisionId?: string | null },
): Promise<string | null> {
  if (input.operation === "LIFT_RESTRICTION") return EXPLICIT_PROTECTION_CLARIFICATION;
  const active = await queryDb
    .select({
      id: governanceRestrictions.id,
      originDecisionId: governanceRestrictions.originDecisionId,
      targetKind: governanceRestrictions.targetKind,
      targetRef: governanceRestrictions.targetRef,
      status: governanceRestrictions.status,
    })
    .from(governanceRestrictions)
    .where(
      and(
        eq(governanceRestrictions.projectId, projectId),
        eq(governanceRestrictions.status, "ACTIVE"),
      ),
    );
  const decisionId = (input.decisionId ?? "").trim();
  if (input.operation === "REVOKE_DECISION" && decisionId) {
    if (active.some((row) => row.originDecisionId === decisionId)) {
      return EXPLICIT_PROTECTION_CLARIFICATION;
    }
  }
  if (
    input.operation !== "REVOKE_DECISION" &&
    input.operation !== "WITHDRAW_METHOD" &&
    input.operation !== "REPLACE_METHOD"
  ) {
    return null;
  }
  const method = (
    await queryDb
      .select({
        id: methodApplications.id,
        decisionId: methodApplications.decisionId,
        methodRef: methodApplications.methodRef,
      })
      .from(methodApplications)
      .where(and(eq(methodApplications.projectId, projectId), eq(methodApplications.isCurrent, true)))
      .limit(1)
  )[0];
  if (!method) return null;
  const namesMethod = active.some((row) => restrictionNamesMethod(row, method));
  if (!namesMethod) return null;
  if (input.operation === "REVOKE_DECISION") {
    return method.decisionId === decisionId ? EXPLICIT_PROTECTION_CLARIFICATION : null;
  }
  return EXPLICIT_PROTECTION_CLARIFICATION;
}
