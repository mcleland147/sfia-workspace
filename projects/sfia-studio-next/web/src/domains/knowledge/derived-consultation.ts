/**
 * Current consultation rights for an acquisition derived from a realization.
 * The stored row stays. An independent acquisition is unchanged.
 */
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, knowledgeAcquis } from "@/db/schema";
import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";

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
