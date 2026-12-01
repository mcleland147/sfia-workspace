/**
 * Current consultation rights for an acquisition derived from a realization.
 * The stored row stays. An independent acquisition is unchanged.
 */
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversationTurnCommands, effectAttempts, knowledgeAcquis } from "@/db/schema";
import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";

/** Shown when a reply depends on a source that can no longer be segmented safely. */
export const WITHHELD_DERIVED_RESPONSE =
  "Réponse retirée : elle dépend d'une source dont l'accès courant ne permet plus la restitution.";

function realizationAttemptId(provenanceJson: string): string | null {
  try {
    const parsed = JSON.parse(provenanceJson) as {
      sourceKind?: string;
      sourceId?: string;
      contributionKind?: string;
    };
    if (
      parsed.sourceKind === "nora" &&
      parsed.contributionKind === "nora_analysis" &&
      typeof parsed.sourceId === "string" &&
      parsed.sourceId.startsWith("efx_")
    ) {
      return parsed.sourceId;
    }
  } catch {
    return null;
  }
  return null;
}

async function attemptStillConsultable(pilotId: string, attemptId: string): Promise<boolean> {
  const attempt = (
    await db
      .select({ projectId: effectAttempts.projectId, pilotId: effectAttempts.pilotId })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, attemptId))
      .limit(1)
  )[0];
  if (!attempt || attempt.pilotId !== pilotId) return false;
  const access = await resolveStudioRestitutionAccess({
    pilotId,
    projectId: attempt.projectId,
    attemptId,
  });
  return access.contentAuthorized;
}

export async function filterAcquisForConsultation<T extends { provenanceJson: string }>(
  pilotId: string,
  rows: T[],
): Promise<T[]> {
  const verdict = new Map<string, boolean>();
  const visible: T[] = [];
  for (const row of rows) {
    const attemptId = realizationAttemptId(row.provenanceJson);
    if (!attemptId) {
      visible.push(row);
      continue;
    }
    let allowed = verdict.get(attemptId);
    if (allowed === undefined) {
      allowed = await attemptStillConsultable(pilotId, attemptId);
      verdict.set(attemptId, allowed);
    }
    if (allowed) visible.push(row);
  }
  return visible;
}

export async function withheldDerivedStatements(
  pilotId: string,
  preparationId: string,
): Promise<string[]> {
  const rows = await db
    .select({
      statement: knowledgeAcquis.statement,
      provenanceJson: knowledgeAcquis.provenanceJson,
    })
    .from(knowledgeAcquis)
    .where(
      and(
        eq(knowledgeAcquis.preparationId, preparationId),
        eq(knowledgeAcquis.ownerPilotId, pilotId),
      ),
    );
  const verdict = new Map<string, boolean>();
  const hidden: string[] = [];
  for (const row of rows) {
    const attemptId = realizationAttemptId(row.provenanceJson);
    if (!attemptId || !row.statement.trim()) continue;
    let allowed = verdict.get(attemptId);
    if (allowed === undefined) {
      allowed = await attemptStillConsultable(pilotId, attemptId);
      verdict.set(attemptId, allowed);
    }
    if (!allowed) hidden.push(row.statement);
  }
  return hidden;
}

export function scrubRestrictedValue<T>(value: T, hidden: string[]): T {
  if (hidden.length === 0) return value;
  if (typeof value === "string") return redactRestrictedText(value, hidden) as T;
  if (Array.isArray(value)) return value.map((item) => scrubRestrictedValue(item, hidden)) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = scrubRestrictedValue(item, hidden);
    return out as T;
  }
  return value;
}

export function attemptIdFromRealizationSelection(selection: string | null | undefined): string | null {
  if (!selection?.startsWith("dossier:")) return null;
  const attemptId = selection.slice("dossier:".length).split(":")[0]?.trim() ?? "";
  return attemptId.startsWith("efx_") ? attemptId : null;
}

function selectionFromResult(resultJson: string | null | undefined): string | null {
  if (!resultJson) return null;
  try {
    const parsed = JSON.parse(resultJson) as { realizationSelection?: unknown };
    return typeof parsed.realizationSelection === "string" ? parsed.realizationSelection : null;
  } catch {
    return null;
  }
}

/** A bound realization whose current right is refused. Unbound turns stay independent. */
export async function dependentSelectionRestricted(
  pilotId: string,
  resultJson: string | null | undefined,
): Promise<boolean> {
  const attemptId = attemptIdFromRealizationSelection(selectionFromResult(resultJson));
  if (!attemptId) return false;
  return !(await attemptStillConsultable(pilotId, attemptId));
}

/**
 * Assistant replies of turns bound to a realization that is no longer consultable.
 * The whole reply is masked: a paraphrase cannot be separated safely from its source.
 */
export async function withheldAssistantMessageIds(
  pilotId: string,
  conversationId: string,
): Promise<Set<string>> {
  const turns = await db
    .select({
      assistantMessageId: conversationTurnCommands.assistantMessageId,
      resultJson: conversationTurnCommands.resultJson,
    })
    .from(conversationTurnCommands)
    .where(eq(conversationTurnCommands.conversationId, conversationId));
  const verdict = new Map<string, boolean>();
  const masked = new Set<string>();
  for (const turn of turns) {
    const attemptId = attemptIdFromRealizationSelection(selectionFromResult(turn.resultJson));
    if (!attemptId || !turn.assistantMessageId) continue;
    let allowed = verdict.get(attemptId);
    if (allowed === undefined) {
      allowed = await attemptStillConsultable(pilotId, attemptId);
      verdict.set(attemptId, allowed);
    }
    if (!allowed) masked.add(turn.assistantMessageId);
  }
  return masked;
}

/** Read projection of a turn whose source can no longer be restituted. Storage is unchanged. */
export function maskDependentTurn<T>(value: T): T {
  if (!value || typeof value !== "object") return value;
  return {
    ...(value as Record<string, unknown>),
    capitalisation: [],
    capitalisationAttempted: [],
    knowledgeEffects: undefined,
    turnProjection: null,
    derivedConsultation: "withheld",
  } as T;
}

export function redactRestrictedText(text: string, hidden: string[]): string {
  let out = text;
  for (const statement of hidden) {
    if (!statement || !out.includes(statement)) continue;
    out = out.split(statement).join(
      "Contenu dérivé retiré : l'accès courant à la source ne permet plus de le restituer.",
    );
  }
  return out;
}
