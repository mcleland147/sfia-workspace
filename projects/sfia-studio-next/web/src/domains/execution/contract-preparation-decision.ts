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
  /** Last explicit intervention admitted for same_intervention in this work. */
  interventionId: string | null;
  /** Unrecorded preparation whose content may be resumed. Not a persisted contract. */
  production: CursorContractProductionArgs | null;
};

/**
 * Reads admitted productions already stored on this conversation.
 * Bounded to the latest turns. Does not cross another cognitive work.
 */
export async function loadPriorContractContext(input: {
  pilotId: string;
  conversationId: string;
  workId: string | null;
  currentTurnCommandId: string;
}): Promise<PriorContractContext> {
  if (!input.workId) return { interventionId: null, production: null };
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
  let scalarFallback: CursorContractProductionArgs | null = null;
  let attachmentClosed = false;
  let contentClosed = false;

  for (const row of rows) {
    if (row.id === input.currentTurnCommandId) continue;
    const turn = readTurn(row.resultJson);
    if (!turn || turn.workId !== input.workId) continue;
    const operation = turn.production.realizationOperation;
    if (operation === "new_mission" || operation === "first") {
      attachmentClosed = true;
      contentClosed = true;
      break;
    }
    if (operation !== "same_intervention") continue;
    if (!attachmentClosed && !interventionId && turn.production.interventionId) {
      interventionId = turn.production.interventionId;
    }
    if (contentClosed) continue;
    if (turn.recorded) {
      contentClosed = true;
      continue;
    }
    const ops = turn.production.publicationOps;
    if (Array.isArray(ops) && ops.length > 0) {
      production = turn.production;
      contentClosed = true;
      continue;
    }
    if (Array.isArray(ops) && ops.length === 0 && turn.production.applicability === "changed") {
      production = turn.production;
      contentClosed = true;
      continue;
    }
    if (!scalarFallback) scalarFallback = turn.production;
  }

  return { interventionId, production: production ?? scalarFallback };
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
    const explained =
      current.applicability === "changed" ||
      prior.publicationOps.every((op) => excluded.has(op));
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
