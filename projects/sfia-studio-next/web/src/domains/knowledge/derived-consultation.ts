/**
 * Current consultation rights for an acquisition derived from a realization.
 * The stored row stays. An independent acquisition is unchanged.
 */
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversationTurnCommands, effectAttempts, knowledgeAcquis } from "@/db/schema";
import {
  derivedRestitutionConsultable,
  resolveStudioRestitutionAccess,
} from "@/domains/proofs/studio-qualification";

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
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(`attempt-consultable:${pilotId}:${attemptId}`, () => attemptStillConsultableNow(pilotId, attemptId));
}

async function ownedAttemptProject(pilotId: string, attemptId: string): Promise<{ projectId: string } | null> {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(`attempt-owner:${pilotId}:${attemptId}`, async () => {
    const attempt = (
      await db
        .select({ projectId: effectAttempts.projectId, pilotId: effectAttempts.pilotId })
        .from(effectAttempts)
        .where(eq(effectAttempts.id, attemptId))
        .limit(1)
    )[0];
    if (!attempt || attempt.pilotId !== pilotId) return null;
    return { projectId: attempt.projectId };
  });
}

async function attemptStillConsultableNow(pilotId: string, attemptId: string): Promise<boolean> {
  const attempt = await ownedAttemptProject(pilotId, attemptId);
  if (!attempt) return false;
  const access = await resolveStudioRestitutionAccess({
    pilotId,
    projectId: attempt.projectId,
    attemptId,
  });
  // Missing, uncollected or undetermined Git content is not a global revocation.
  // A real ACCESS_NOT_CURRENT revocation still withholds the derived reply.
  return derivedRestitutionConsultable(access);
}

/** True when a stored provenance depends on a realization that is no longer consultable. */
export async function derivedProvenanceRestricted(
  pilotId: string,
  provenanceJson: string,
): Promise<boolean> {
  const attemptId = realizationAttemptId(provenanceJson);
  if (!attemptId) return false;
  return !(await attemptStillConsultable(pilotId, attemptId));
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
  const attemptIds = rows
    .map((row) => realizationAttemptId(row.provenanceJson))
    .filter((id): id is string => Boolean(id));
  const { preloadRealizationReads } = await import("@/domains/proofs/realization-bilan");
  await preloadRealizationReads({ pilotId, attemptIds });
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

function storedMobilizedAttemptIds(resultJson: string | null | undefined): string[] {
  if (!resultJson) return [];
  try {
    const parsed = JSON.parse(resultJson) as { mobilizedAttemptIds?: unknown };
    if (!Array.isArray(parsed.mobilizedAttemptIds)) return [];
    return parsed.mobilizedAttemptIds.filter(
      (id): id is string => typeof id === "string" && id.startsWith("efx_"),
    );
  } catch {
    return [];
  }
}

/** Direct dossier binding of one stored turn. It does not, by itself, read the mobilized list. */
export function directAttemptIdFromStoredTurn(resultJson: string | null | undefined): string | null {
  return attemptIdFromRealizationSelection(selectionFromResult(resultJson));
}

/**
 * Dependencies recorded for a turn that was actually introduced into a later context.
 * A historical turn without mobilizedAttemptIds contributes only its direct binding.
 * No lineage is reconstructed beyond the stored metadata.
 */
export function attemptIdsIntroducedByStoredTurn(resultJson: string | null | undefined): string[] {
  const ids = new Set<string>();
  const direct = directAttemptIdFromStoredTurn(resultJson);
  if (direct) ids.add(direct);
  for (const id of storedMobilizedAttemptIds(resultJson)) ids.add(id);
  return [...ids];
}

export function attemptIdFromAcquisProvenance(provenanceJson: string): string | null {
  return realizationAttemptId(provenanceJson);
}

/** Sources actually introduced into this turn: its attachment, the bound replies in its context, and the acquis it selected. */
export function mergeMobilizedAttemptIds(input: {
  directSelection: string | null | undefined;
  priorAttemptIds: string[];
  knowledgeAttemptIds: string[];
}): string[] {
  const ids = new Set<string>();
  const direct = attemptIdFromRealizationSelection(input.directSelection);
  if (direct) ids.add(direct);
  for (const id of [...input.priorAttemptIds, ...input.knowledgeAttemptIds]) {
    if (id.startsWith("efx_")) ids.add(id);
  }
  return [...ids];
}

function attemptIdsConsultedByTurn(resultJson: string | null | undefined): string[] {
  const ids = new Set<string>();
  const direct = directAttemptIdFromStoredTurn(resultJson);
  if (direct) ids.add(direct);
  for (const id of storedMobilizedAttemptIds(resultJson)) ids.add(id);
  return [...ids];
}

function bilanAttemptIdFromResult(resultJson: string | null | undefined): string | null {
  if (!resultJson) return null;
  try {
    const parsed = JSON.parse(resultJson) as { realizationBilan?: { attemptId?: string } };
    const attemptId = parsed.realizationBilan?.attemptId;
    return typeof attemptId === "string" && attemptId.trim() ? attemptId : null;
  } catch {
    return null;
  }
}

async function recordedBilanRestricted(pilotId: string, resultJson: string | null | undefined): Promise<boolean> {
  const attemptId = bilanAttemptIdFromResult(resultJson);
  if (!attemptId) return false;
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(`bilan-restricted:${pilotId}:${attemptId}`, () => recordedBilanRestrictedNow(pilotId, attemptId));
}

async function recordedBilanRestrictedNow(pilotId: string, attemptId: string): Promise<boolean> {
  if (!attemptId) return false;
  const attempt = await ownedAttemptProject(pilotId, attemptId);
  if (!attempt) return true;
  const { isCanonicalBilanRestricted } = await import("@/domains/proofs/realization-bilan");
  return isCanonicalBilanRestricted({ pilotId, projectId: attempt.projectId, attemptId });
}

/**
 * Turn rows for one conversation, shared by message projection, turn projection and restriction walks
 * inside the current request-resolution boundary. Outside a boundary each call reads again.
 */
export async function loadConversationTurnSnapshots(conversationId: string) {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(`conv-turn-snapshots:${conversationId}`, () =>
    db
      .select({
        id: conversationTurnCommands.id,
        assistantMessageId: conversationTurnCommands.assistantMessageId,
        status: conversationTurnCommands.status,
        createdAt: conversationTurnCommands.createdAt,
        updatedAt: conversationTurnCommands.updatedAt,
        ownerPilotId: conversationTurnCommands.ownerPilotId,
        resultJson: conversationTurnCommands.resultJson,
      })
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.conversationId, conversationId)),
  );
}

/** Group the realization rows referenced by these turns before per-turn checks. */
export async function preloadTurnRealizationReads(
  pilotId: string,
  turns: Array<{ resultJson: string | null }>,
): Promise<void> {
  const attemptIds = new Set<string>();
  for (const turn of turns) {
    for (const attemptId of attemptIdsConsultedByTurn(turn.resultJson)) attemptIds.add(attemptId);
    const recorded = bilanAttemptIdFromResult(turn.resultJson);
    if (recorded) attemptIds.add(recorded);
  }
  const { preloadRealizationReads } = await import("@/domains/proofs/realization-bilan");
  await preloadRealizationReads({ pilotId, attemptIds: [...attemptIds] });
}

/** A turn whose own binding, an introduced source, or its recorded bilan can no longer be restituted. */
export async function dependentSelectionRestricted(
  pilotId: string,
  resultJson: string | null | undefined,
): Promise<boolean> {
  const attemptIds = attemptIdsConsultedByTurn(resultJson);
  for (const attemptId of attemptIds) {
    if (!(await attemptStillConsultable(pilotId, attemptId))) return true;
  }
  return recordedBilanRestricted(pilotId, resultJson);
}

/**
 * Assistant replies of turns bound to a realization that is no longer consultable.
 * The whole reply is masked: a paraphrase cannot be separated safely from its source.
 */
export async function withheldAssistantMessageIds(
  pilotId: string,
  conversationId: string,
): Promise<Set<string>> {
  const turns = await loadConversationTurnSnapshots(conversationId);
  await preloadTurnRealizationReads(pilotId, turns);
  const verdict = new Map<string, boolean>();
  const masked = new Set<string>();
  for (const turn of turns) {
    if (!turn.assistantMessageId) continue;
    const attemptIds = attemptIdsConsultedByTurn(turn.resultJson);
    let blocked = false;
    for (const attemptId of attemptIds) {
      let allowed = verdict.get(attemptId);
      if (allowed === undefined) {
        allowed = await attemptStillConsultable(pilotId, attemptId);
        verdict.set(attemptId, allowed);
      }
      if (!allowed) blocked = true;
    }
    if (!blocked && await recordedBilanRestricted(pilotId, turn.resultJson)) blocked = true;
    if (blocked) masked.add(turn.assistantMessageId);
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
