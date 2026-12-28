/**
 * Turn binding for imported sources already admitted in the current preparation.
 * A reference never re-uploads, never copies across projects, and never revives a deleted source.
 */
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db/client";
import {
  importedSourceDeletions,
  importedSourceMessageLinks,
  importedSources,
} from "@/db/schema";
import { StudioError } from "@/lib/http-errors";
import { getPreparationContext } from "@/domains/preparation/service";

export type ReferencedImportedSource = {
  sourceId: string;
  filename: string;
  family: string;
  status: string;
  coverage: string;
  userStatusLabel: string;
  contentSha256: string;
};

export type TurnImportedSourceRef = {
  sourceId: string;
  expectedSha256?: string | null;
};

function uniqueRefs(refs: TurnImportedSourceRef[]): TurnImportedSourceRef[] {
  const seen = new Set<string>();
  const out: TurnImportedSourceRef[] = [];
  for (const ref of refs) {
    const sourceId = ref.sourceId.trim();
    if (!sourceId || seen.has(sourceId)) continue;
    seen.add(sourceId);
    out.push({
      sourceId,
      expectedSha256: ref.expectedSha256?.trim() || null,
    });
  }
  return out;
}

export function referencedSourcesBinding(sources: ReferencedImportedSource[]): string {
  if (sources.length === 0) return "";
  return `refs:${sources.map((source) => `${source.sourceId}:${source.contentSha256}`).join(",")}`;
}

export function formatImportedSourceReceiptLine(source: {
  filename: string;
  family: string;
  userStatusLabel: string;
  coverage?: string;
}): string {
  const coverage = source.coverage ? ` · couverture ${source.coverage}` : "";
  return `- ${source.filename} · ${source.family} · ${source.userStatusLabel}${coverage}`;
}

export function currentTurnImportedSourcesBlock(input: {
  sources: Array<{
    filename: string;
    family: string;
    userStatusLabel: string;
    coverage?: string;
    status?: string;
  }>;
  textualInstruction: boolean;
  referencedExisting: boolean;
}): string {
  if (input.sources.length === 0) return "";
  const lines = [
    "### Pièces de ce tour (réception attestée par Studio)",
    "Réception n'est pas une lecture. Inventaire, synthèse mémorisée, résultat de recherche, lecture historique et lecture de ce tour sont distincts.",
    ...input.sources.map((source) => formatImportedSourceReceiptLine(source)),
  ];
  if (!input.textualInstruction) {
    lines.push(
      "Le Pilote n'a joint aucune instruction textuelle. Reconnais les pièces reçues, demande l'usage souhaité si nécessaire, ne relance pas une investigation exhaustive uniquement parce qu'elles sont présentes, et n'affirme pas les avoir lues.",
    );
  }
  if (input.referencedExisting) {
    lines.push(
      "Une pièce existante de la bibliothèque a été référencée pour ce tour. Ce n'est pas un nouvel import. Si elle est indisponible, dis-le sans réutiliser un ancien contenu.",
    );
  }
  return lines.join("\n");
}

export function cognitiveMessageWithImportedSources(
  content: string,
  sources: Array<{ filename: string; family: string; userStatusLabel: string }>,
): string {
  if (sources.length === 0) return content;
  const receipt = sources
    .map((source) => `${source.filename} (${source.family}, ${source.userStatusLabel})`)
    .join(" ; ");
  const prefix = content.trim() ? content : "(aucune instruction textuelle)";
  return `${prefix}\n[Pièces rattachées à ce message — réception, pas une lecture: ${receipt}]`;
}

export async function resolveReferencedImportedSources(input: {
  pilotId: string;
  preparationId: string;
  projectId?: string | null;
  refs: TurnImportedSourceRef[];
}): Promise<ReferencedImportedSource[]> {
  const refs = uniqueRefs(input.refs);
  if (refs.length === 0) return [];
  const ctx = await getPreparationContext(input.pilotId, input.preparationId);
  if (!ctx.preparation) throw new StudioError("NOT_FOUND", "Préparation introuvable");
  if (input.projectId && ctx.project?.id && ctx.project.id !== input.projectId) {
    throw new StudioError("ACCESS_DENIED", "Cette source n'appartient pas à ce projet.");
  }
  const ids = refs.map((ref) => ref.sourceId);
  const deleted = await db
    .select({ sourceId: importedSourceDeletions.sourceId })
    .from(importedSourceDeletions)
    .where(inArray(importedSourceDeletions.sourceId, ids));
  if (deleted.length > 0) {
    throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
  }
  const rows = await db
    .select()
    .from(importedSources)
    .where(
      and(
        eq(importedSources.ownerPilotId, input.pilotId),
        eq(importedSources.preparationId, input.preparationId),
        inArray(importedSources.id, ids),
      ),
    );
  const byId = new Map(rows.map((row) => [row.id, row]));
  const resolved: ReferencedImportedSource[] = [];
  for (const ref of refs) {
    const row = byId.get(ref.sourceId);
    if (!row) {
      throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
    }
    if (input.projectId && row.projectId && row.projectId !== input.projectId) {
      throw new StudioError("ACCESS_DENIED", "Cette source n'appartient pas à ce projet.");
    }
    if (ref.expectedSha256 && ref.expectedSha256 !== row.contentSha256) {
      throw new StudioError("CONFLICT", "La source a changé. Aucune autre version n'est utilisée.");
    }
    resolved.push({
      sourceId: row.id,
      filename: row.originalFilename,
      family: row.detectedFamily,
      status: row.status,
      coverage: row.coverage,
      userStatusLabel: row.userStatusLabel,
      contentSha256: row.contentSha256,
    });
  }
  return resolved;
}

export async function linkExistingImportedSourcesToMessage(input: {
  pilotId: string;
  preparationId: string;
  projectId?: string | null;
  messageId: string;
  sources: ReferencedImportedSource[];
}): Promise<void> {
  if (input.sources.length === 0) return;
  const fresh = await resolveReferencedImportedSources({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
    projectId: input.projectId,
    refs: input.sources.map((source) => ({
      sourceId: source.sourceId,
      expectedSha256: source.contentSha256,
    })),
  });
  const existing = await db
    .select({
      sourceId: importedSourceMessageLinks.sourceId,
      ordinal: importedSourceMessageLinks.ordinal,
    })
    .from(importedSourceMessageLinks)
    .where(eq(importedSourceMessageLinks.messageId, input.messageId));
  const linked = new Set(existing.map((row) => row.sourceId));
  let ordinal = existing.reduce((max, row) => Math.max(max, row.ordinal), -1) + 1;
  for (const source of fresh) {
    if (linked.has(source.sourceId)) continue;
    await db.insert(importedSourceMessageLinks).values({
      messageId: input.messageId,
      sourceId: source.sourceId,
      ordinal,
    });
    linked.add(source.sourceId);
    ordinal += 1;
  }
}
