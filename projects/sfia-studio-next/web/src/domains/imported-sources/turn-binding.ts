/**
 * Turn binding for imported sources already admitted in the current preparation.
 * A reference never re-uploads, never copies across projects, and never revives a deleted source.
 * The canonical transport field is expectedSha256. contentSha256 is accepted only as a compatibility alias.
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

const SHA256_HEX = /^[a-fA-F0-9]{64}$/;

type QueryExecutor = Pick<typeof db, "select" | "insert">;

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

export type ReferencedImportedSourceDto = {
  sourceId?: unknown;
  expectedSha256?: unknown;
  contentSha256?: unknown;
};

export function isImportedSourceSha256(value: string | null | undefined): value is string {
  return Boolean(value && SHA256_HEX.test(value));
}

/**
 * Canonical DTO for a referenced source.
 * expectedSha256 is required. contentSha256 is a compatibility alias used by the previous client.
 */
export function normalizeReferencedImportedSourceDto(
  row: ReferencedImportedSourceDto | null | undefined,
): TurnImportedSourceRef | null {
  if (!row || typeof row.sourceId !== "string" || !row.sourceId.trim()) return null;
  const expected =
    typeof row.expectedSha256 === "string" && row.expectedSha256.trim()
      ? row.expectedSha256.trim()
      : typeof row.contentSha256 === "string" && row.contentSha256.trim()
        ? row.contentSha256.trim()
        : "";
  if (!isImportedSourceSha256(expected)) {
    throw new StudioError(
      "INVALID_REQUEST",
      "L'empreinte de la pièce référencée est absente ou invalide.",
    );
  }
  return { sourceId: row.sourceId.trim(), expectedSha256: expected.toLowerCase() };
}

function uniqueRefs(refs: TurnImportedSourceRef[]): TurnImportedSourceRef[] {
  const seen = new Set<string>();
  const out: TurnImportedSourceRef[] = [];
  for (const ref of refs) {
    const sourceId = ref.sourceId.trim();
    if (!sourceId || seen.has(sourceId)) continue;
    seen.add(sourceId);
    const expectedSha256 = ref.expectedSha256?.trim().toLowerCase() || null;
    if (!isImportedSourceSha256(expectedSha256)) {
      throw new StudioError(
        "INVALID_REQUEST",
        "L'empreinte de la pièce référencée est absente ou invalide.",
      );
    }
    out.push({ sourceId, expectedSha256 });
  }
  return out;
}

export function referencedSourcesBinding(sources: ReferencedImportedSource[]): string {
  if (sources.length === 0) return "";
  return `refs:${sources.map((source) => `${source.sourceId}:${source.contentSha256.toLowerCase()}`).join(",")}`;
}

export function referencedSourcesBindingFromDto(refs: TurnImportedSourceRef[]): string {
  const unique = uniqueRefs(refs);
  if (unique.length === 0) return "";
  return `refs:${unique.map((ref) => `${ref.sourceId}:${ref.expectedSha256}`).join(",")}`;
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
      "Le Pilote n'a joint aucune instruction textuelle. Accueille simplement les pièces reçues. S'il n'existe aucun travail antérieur ouvert, ce premier envoi n'exige pas de choisir un rattachement. Ne relance pas une investigation exhaustive uniquement parce qu'elles sont présentes, et n'affirme pas les avoir lues.",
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
  executor?: QueryExecutor;
  lock?: boolean;
}): Promise<ReferencedImportedSource[]> {
  const refs = uniqueRefs(input.refs);
  if (refs.length === 0) return [];
  const executor = input.executor ?? db;
  const ctx = await getPreparationContext(input.pilotId, input.preparationId);
  if (!ctx.preparation) throw new StudioError("NOT_FOUND", "Préparation introuvable");
  if (input.projectId && ctx.project?.id && ctx.project.id !== input.projectId) {
    throw new StudioError("ACCESS_DENIED", "Cette source n'appartient pas à ce projet.");
  }
  const ids = refs.map((ref) => ref.sourceId);
  const deleted = await executor
    .select({ sourceId: importedSourceDeletions.sourceId })
    .from(importedSourceDeletions)
    .where(inArray(importedSourceDeletions.sourceId, ids));
  if (deleted.length > 0) {
    throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
  }
  const query = executor
    .select()
    .from(importedSources)
    .where(
      and(
        eq(importedSources.ownerPilotId, input.pilotId),
        eq(importedSources.preparationId, input.preparationId),
        inArray(importedSources.id, ids),
      ),
    );
  const rows = input.lock ? await query.for("update") : await query;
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
    if (ref.expectedSha256 !== row.contentSha256.toLowerCase()) {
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
  executor?: QueryExecutor;
  afterEachLink?: () => Promise<void>;
}): Promise<void> {
  if (input.sources.length === 0) return;
  const link = async (tx: QueryExecutor) => {
    const fresh = await resolveReferencedImportedSources({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      projectId: input.projectId,
      refs: input.sources.map((source) => ({
        sourceId: source.sourceId,
        expectedSha256: source.contentSha256,
      })),
      executor: tx,
      lock: true,
    });
    if (fresh.length !== input.sources.length) {
      throw new StudioError("CONFLICT", "Le rattachement des pièces n'a pas pu être confirmé.");
    }
    const existing = await tx
      .select({
        sourceId: importedSourceMessageLinks.sourceId,
        ordinal: importedSourceMessageLinks.ordinal,
      })
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.messageId, input.messageId));
    const linked = new Set(existing.map((row) => row.sourceId));
    let ordinal = existing.reduce((max, row) => Math.max(max, row.ordinal), -1) + 1;
    let associated = 0;
    for (const source of fresh) {
      if (linked.has(source.sourceId)) {
        associated += 1;
        continue;
      }
      await tx.insert(importedSourceMessageLinks).values({
        messageId: input.messageId,
        sourceId: source.sourceId,
        ordinal,
      });
      linked.add(source.sourceId);
      ordinal += 1;
      associated += 1;
      if (associated === 1 && input.afterEachLink) await input.afterEachLink();
    }
    if (associated !== fresh.length) {
      throw new StudioError("CONFLICT", "Le rattachement des pièces n'a pas pu être confirmé.");
    }
  };
  if (input.executor) {
    await link(input.executor);
    return;
  }
  await db.transaction(async (tx) => {
    await link(tx);
  });
}
