/**
 * One attachment decision for a Nora contract preparation.
 * Persistence executes the decision. It does not choose another intervention.
 * No new table: prior context is read from admitted turn productions.
 */

import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversationTurnCommands, realizationInterventions, technicalContracts } from "@/db/schema";
import {
  canonicalContractProduction,
  type CursorContractProductionArgs,
} from "@/domains/conversation/cursor-contract-production-tool";
import type { PublicationOperation } from "./git-mandate";

const CLARIFY = "Intervention non établie — aucune nouvelle mission rattachée par déduction";

export type SameInterventionAttachment =
  | { ok: true; interventionId: string }
  | { ok: false; reason: string };

type TurnView = {
  production: CursorContractProductionArgs;
  recorded: boolean;
  workId: string | null;
};

function readTurn(resultJson: string | null): TurnView | null {
  if (!resultJson) return null;
  try {
    const parsed = JSON.parse(resultJson) as {
      canonicalContractOperation?: { production?: unknown };
      contractPreparation?: { recorded?: boolean };
      cognitiveWork?: { workId?: string };
    };
    const production = canonicalContractProduction(parsed.canonicalContractOperation?.production);
    if (!production) return null;
    return {
      production,
      recorded: parsed.contractPreparation?.recorded === true,
      workId: parsed.cognitiveWork?.workId?.trim() || null,
    };
  } catch {
    return null;
  }
}

async function interventionState(
  pilotId: string,
  projectId: string,
  interventionId: string,
): Promise<"open" | "closed" | "missing"> {
  const row = (
    await db
      .select({
        projectId: realizationInterventions.projectId,
        ownerPilotId: realizationInterventions.ownerPilotId,
        status: realizationInterventions.status,
      })
      .from(realizationInterventions)
      .where(eq(realizationInterventions.id, interventionId))
      .limit(1)
  )[0];
  if (!row || row.projectId !== projectId || row.ownerPilotId !== pilotId) return "missing";
  return row.status === "OPEN" ? "open" : "closed";
}

function refuseIntervention(state: "open" | "closed" | "missing"): string | null {
  if (state === "open") return null;
  if (state === "closed") return "Intervention clôturée — aucune création";
  return "Intervention introuvable";
}

async function contractIntervention(
  pilotId: string,
  projectId: string,
  contractId: string,
): Promise<string | "missing"> {
  const row = (
    await db
      .select({
        interventionId: technicalContracts.interventionId,
        projectId: technicalContracts.projectId,
        pilotId: technicalContracts.pilotId,
      })
      .from(technicalContracts)
      .where(eq(technicalContracts.id, contractId))
      .limit(1)
  )[0];
  if (!row || row.projectId !== projectId || row.pilotId !== pilotId || !row.interventionId) {
    return "missing";
  }
  return row.interventionId;
}

async function contractKeyIntervention(
  pilotId: string,
  projectId: string,
  contractKey: string,
): Promise<string | "missing"> {
  const rows = await db
    .select({ interventionId: technicalContracts.interventionId })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, projectId),
        eq(technicalContracts.pilotId, pilotId),
        eq(technicalContracts.contractKey, contractKey),
      ),
    );
  const ids = [
    ...new Set(rows.map((row) => row.interventionId).filter((id): id is string => Boolean(id))),
  ];
  if (ids.length !== 1) return "missing";
  return ids[0]!;
}

async function attemptIntervention(
  pilotId: string,
  projectId: string,
  attemptId: string,
): Promise<string | "missing"> {
  const { effectAttempts } = await import("@/db/schema");
  const row = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
  )[0];
  if (!row || row.pilotId !== pilotId || row.projectId !== projectId) return "missing";
  let contractId: string | null = null;
  try {
    contractId = (JSON.parse(row.planJson || "{}") as { contractId?: string }).contractId ?? null;
  } catch {
    return "missing";
  }
  if (!contractId) return "missing";
  return contractIntervention(pilotId, projectId, contractId);
}

export async function openPreparationTitles(
  pilotId: string,
  projectId: string,
  preparationId: string,
): Promise<string[]> {
  const rows = await db
    .select({
      id: realizationInterventions.id,
      title: realizationInterventions.title,
    })
    .from(technicalContracts)
    .innerJoin(
      realizationInterventions,
      eq(technicalContracts.interventionId, realizationInterventions.id),
    )
    .where(
      and(
        eq(technicalContracts.projectId, projectId),
        eq(technicalContracts.pilotId, pilotId),
        eq(technicalContracts.preparationId, preparationId),
        eq(realizationInterventions.status, "OPEN"),
      ),
    );
  const titles: string[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    if (seen.has(row.id)) continue;
    seen.add(row.id);
    const title = row.title.trim();
    if (title) titles.push(title);
  }
  return titles;
}

function clarify(titles: string[]): string {
  if (titles.length === 0) return CLARIFY;
  return `${CLARIFY}. Sujets ouverts : ${titles.join(", ")}.`;
}

export type PriorContractContext = {
  /** Coherent intervention from an earlier production. Not taken from a contradiction. */
  interventionId: string | null;
  /**
   * The newest relevant production contradicted itself.
   * A later omission does not resolve it, and an older reference is not used instead.
   */
  unresolvedContradiction: boolean;
  /** Coherent unrecorded draft that may be the same preparation. */
  production: CursorContractProductionArgs | null;
};

type ProductionCoherence =
  | { kind: "coherent"; interventionId: string }
  | { kind: "contradictory" }
  | { kind: "omission" };

async function assessSameInterventionProduction(input: {
  pilotId: string;
  projectId: string;
  production: CursorContractProductionArgs;
}): Promise<ProductionCoherence> {
  const sources = new Set<string>();
  if (input.production.interventionId) {
    const state = await interventionState(
      input.pilotId,
      input.projectId,
      input.production.interventionId,
    );
    if (state !== "open") return { kind: "contradictory" };
    sources.add(input.production.interventionId);
  }
  if (input.production.originContractId) {
    const found = await contractIntervention(
      input.pilotId,
      input.projectId,
      input.production.originContractId,
    );
    if (found === "missing") return { kind: "contradictory" };
    const state = await interventionState(input.pilotId, input.projectId, found);
    if (state !== "open") return { kind: "contradictory" };
    sources.add(found);
  }
  if (input.production.contractId) {
    const found = await contractIntervention(
      input.pilotId,
      input.projectId,
      input.production.contractId,
    );
    if (found === "missing") return { kind: "contradictory" };
    const state = await interventionState(input.pilotId, input.projectId, found);
    if (state !== "open") return { kind: "contradictory" };
    sources.add(found);
  }
  if (input.production.contractKey) {
    const found = await contractKeyIntervention(
      input.pilotId,
      input.projectId,
      input.production.contractKey,
    );
    if (found === "missing") return { kind: "contradictory" };
    const state = await interventionState(input.pilotId, input.projectId, found);
    if (state !== "open") return { kind: "contradictory" };
    sources.add(found);
  }
  if (input.production.originAttemptId) {
    const found = await attemptIntervention(
      input.pilotId,
      input.projectId,
      input.production.originAttemptId,
    );
    if (found === "missing") return { kind: "contradictory" };
    if (sources.size === 0) return { kind: "omission" };
    sources.add(found);
  }
  if (sources.size > 1) return { kind: "contradictory" };
  if (sources.size === 1) return { kind: "coherent", interventionId: [...sources][0]! };
  return { kind: "omission" };
}

/**
 * Reads admitted productions already stored on this conversation.
 * A coherent unrecorded draft can be resumed. A contradictory production cannot,
 * and it hides any older reference. Bounded to the latest turns.
 */
export async function loadPriorContractContext(input: {
  pilotId: string;
  projectId: string;
  conversationId: string;
  workId: string | null;
  currentTurnCommandId: string;
}): Promise<PriorContractContext> {
  const empty = { interventionId: null, unresolvedContradiction: false, production: null };
  if (!input.workId) return empty;
  const rows = await db
    .select({
      id: conversationTurnCommands.id,
      resultJson: conversationTurnCommands.resultJson,
    })
    .from(conversationTurnCommands)
    .where(
      and(
        eq(conversationTurnCommands.conversationId, input.conversationId),
        eq(conversationTurnCommands.ownerPilotId, input.pilotId),
      ),
    )
    .orderBy(desc(conversationTurnCommands.createdAt))
    .limit(40);

  let interventionId: string | null = null;
  let production: CursorContractProductionArgs | null = null;
  const recordedInterventions = new Set<string>();
  let sawCoherent = false;

  for (const row of rows) {
    if (row.id === input.currentTurnCommandId) continue;
    const turn = readTurn(row.resultJson);
    if (!turn || turn.workId !== input.workId) continue;
    const operation = turn.production.realizationOperation;
    if (operation === "new_mission" || operation === "first") break;
    if (operation !== "same_intervention") continue;
    const coherence = await assessSameInterventionProduction({
      pilotId: input.pilotId,
      projectId: input.projectId,
      production: turn.production,
    });
    if (coherence.kind === "contradictory") {
      if (!sawCoherent) {
        return { interventionId: null, unresolvedContradiction: true, production: null };
      }
      continue;
    }
    if (coherence.kind !== "coherent") continue;
    sawCoherent = true;
    if (!interventionId) interventionId = coherence.interventionId;
    if (turn.recorded) {
      recordedInterventions.add(coherence.interventionId);
      continue;
    }
    if (!production && !recordedInterventions.has(coherence.interventionId)) {
      production = turn.production;
    }
  }

  return { interventionId, unresolvedContradiction: false, production };
}

/**
 * Chooses the intervention for same_intervention. One result, no implicit create.
 * An explicit reference that is missing, foreign or closed is not replaced.
 */
export async function decideSameInterventionAttachment(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  statedInterventionId: string | null;
  originContractId: string | null;
  originAttemptId: string | null;
  /** Intervention of an explicit contract key, when the key identified one contract. */
  contractKeyInterventionId: string | null;
  /** Single open intervention already present on this preparation. Null when several or none. */
  preparationInterventionId: string | null;
  rememberedInterventionId: string | null;
  /** A newer omission does not clear this, and the single-intervention fallback stays closed. */
  unresolvedContradiction?: boolean;
}): Promise<SameInterventionAttachment> {
  const stated = input.statedInterventionId?.trim() || null;
  if (stated) {
    const refused = refuseIntervention(await interventionState(input.pilotId, input.projectId, stated));
    if (refused) return { ok: false, reason: refused };
  }

  const sources = new Set<string>();
  if (stated) sources.add(stated);
  if (input.contractKeyInterventionId) sources.add(input.contractKeyInterventionId);
  if (input.originContractId) {
    const found = await contractIntervention(input.pilotId, input.projectId, input.originContractId);
    if (found === "missing") {
      return { ok: false, reason: "Contrat d'origine introuvable dans ce projet — aucune création" };
    }
    sources.add(found);
  }
  if (input.originAttemptId) {
    const found = await attemptIntervention(input.pilotId, input.projectId, input.originAttemptId);
    if (found === "missing") {
      return { ok: false, reason: "Tentative d'origine introuvable — aucune création" };
    }
    if (sources.size === 0) {
      return {
        ok: false,
        reason: clarify(await openPreparationTitles(input.pilotId, input.projectId, input.preparationId)),
      };
    }
    sources.add(found);
  }
  if (sources.size > 1) {
    return { ok: false, reason: "Références incompatibles — aucune création" };
  }
  if (sources.size === 1) {
    const chosen = [...sources][0]!;
    const refused = refuseIntervention(
      await interventionState(input.pilotId, input.projectId, chosen),
    );
    if (refused) return { ok: false, reason: refused };
    return { ok: true, interventionId: chosen };
  }

  if (input.unresolvedContradiction) {
    return {
      ok: false,
      reason: clarify(await openPreparationTitles(input.pilotId, input.projectId, input.preparationId)),
    };
  }

  const remembered = input.rememberedInterventionId?.trim() || null;
  if (remembered) {
    const refused = refuseIntervention(
      await interventionState(input.pilotId, input.projectId, remembered),
    );
    if (refused) return { ok: false, reason: refused };
    return { ok: true, interventionId: remembered };
  }

  if (input.preparationInterventionId) {
    const refused = refuseIntervention(
      await interventionState(input.pilotId, input.projectId, input.preparationInterventionId),
    );
    if (refused) return { ok: false, reason: refused };
    return { ok: true, interventionId: input.preparationInterventionId };
  }

  return {
    ok: false,
    reason: clarify(await openPreparationTitles(input.pilotId, input.projectId, input.preparationId)),
  };
}

export type ResumedGitMandate = {
  gitNeed: CursorContractProductionArgs["gitNeed"];
  gitEffect: CursorContractProductionArgs["gitEffect"];
  repositoryFullName: string | null;
  baseRef: string | null;
  workBranch: string | null;
  publicationOps: PublicationOperation[] | undefined;
  excludedPublicationOps: PublicationOperation[] | undefined;
  branchChoice: CursorContractProductionArgs["branchChoice"];
  baseSha: string | null;
  mandateNote: string | null;
};

function present<T>(value: T | null | undefined): value is T {
  return value !== undefined && value !== null;
}

/**
 * Resumes git content of the same unrecorded preparation.
 * An omitted field keeps the established value.
 * An explicit empty publication list does not erase that value
 * unless the call explains the removal.
 * A different preparation (prior null) is left unchanged.
 */
export function resumeGitMandate(input: {
  current: CursorContractProductionArgs;
  prior: CursorContractProductionArgs | null;
}): ResumedGitMandate {
  const current = input.current;
  const prior = input.prior;
  const pick = <T>(now: T | null | undefined, before: T | null | undefined): T | null | undefined =>
    present(now) ? now : prior && present(before) ? before : now;

  let publicationOps = current.publicationOps;
  let mandateNote: string | null = null;
  if (prior && publicationOps === undefined && prior.publicationOps !== undefined) {
    publicationOps = prior.publicationOps;
  }
  if (
    prior &&
    Array.isArray(publicationOps) &&
    publicationOps.length === 0 &&
    Array.isArray(prior.publicationOps) &&
    prior.publicationOps.length > 0
  ) {
    const excluded = new Set(current.excludedPublicationOps ?? []);
    const explained = prior.publicationOps.every((op) => excluded.has(op));
    if (!explained) {
      publicationOps = prior.publicationOps;
      mandateNote =
        "Les opérations de publication déjà établies pour cette préparation sont conservées. La liste vide du dernier appel n'est pas une décision du Pilote.";
    }
  }

  return {
    gitNeed: pick(current.gitNeed, prior?.gitNeed) ?? undefined,
    gitEffect: pick(current.gitEffect, prior?.gitEffect) ?? undefined,
    repositoryFullName: pick(current.repositoryFullName, prior?.repositoryFullName) ?? null,
    baseRef: pick(current.baseRef, prior?.baseRef) ?? null,
    workBranch: pick(current.workBranch, prior?.workBranch) ?? null,
    publicationOps,
    excludedPublicationOps: current.excludedPublicationOps,
    branchChoice: pick(current.branchChoice, prior?.branchChoice) ?? undefined,
    baseSha: pick(current.baseSha, prior?.baseSha) ?? null,
    mandateNote,
  };
}

function differs(left: string | null | undefined, right: string | null | undefined): boolean {
  const a = left?.trim() || "";
  const b = right?.trim() || "";
  return Boolean(a && b && a !== b);
}

/**
 * Same unrecorded draft. Same cognitive work is not enough, nor is the intervention alone.
 * preparationContinuity=new, another intervention, another repository or another contract key
 * starts a different preparation. An omitted field does not.
 */
export function isSameOpenPreparation(
  current: CursorContractProductionArgs,
  prior: CursorContractProductionArgs | null,
  resolved?: { currentInterventionId?: string | null; priorInterventionId?: string | null },
): prior is CursorContractProductionArgs {
  if (!prior) return false;
  if (current.preparationContinuity === "new" || current.preparationContinuity === "revise") {
    return false;
  }
  if (current.realizationOperation && current.realizationOperation !== "same_intervention") return false;
  if (prior.realizationOperation && prior.realizationOperation !== "same_intervention") return false;
  if (differs(current.interventionId, prior.interventionId)) return false;
  if (differs(current.repositoryFullName, prior.repositoryFullName)) return false;
  if (differs(current.contractKey, prior.contractKey)) return false;
  if (differs(current.contractId, prior.contractId)) return false;
  if (differs(resolved?.currentInterventionId, resolved?.priorInterventionId)) return false;
  return true;
}

/**
 * A simple resume keeps the open draft as a whole.
 * The recording call does not replace the mission, the criteria or the Git mandate.
 * revise uses the current call as the complete new content.
 * new, or a different resolved attachment, does not inherit.
 */
export function consolidateResumedPreparation(input: {
  current: CursorContractProductionArgs;
  prior: CursorContractProductionArgs | null;
  currentInterventionId?: string | null;
  priorInterventionId?: string | null;
}): { production: CursorContractProductionArgs; mandateNote: string | null; resumed: boolean } {
  if (input.current.preparationContinuity === "revise") {
    return { production: input.current, mandateNote: null, resumed: false };
  }
  if (
    !isSameOpenPreparation(input.current, input.prior, {
      currentInterventionId: input.currentInterventionId,
      priorInterventionId: input.priorInterventionId,
    })
  ) {
    return { production: input.current, mandateNote: null, resumed: false };
  }
  return {
    production: input.prior,
    mandateNote:
      "Reprise d'enregistrement. Le contenu de la préparation déjà établie est conservé, y compris son instruction et son mandat.",
    resumed: true,
  };
}
