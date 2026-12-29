/**
 * Reconstructible cognitive projection of imported sources.
 * Uses the existing derived_embedding_chunks store. Not a second document truth.
 */
import { and, eq, ilike } from "drizzle-orm";
import { db, sql } from "@/db/client";
import {
  importedSourceDeletions,
  importedSourceFragments,
  importedSources,
} from "@/db/schema";
import {
  contentFingerprint,
  cosineSimilarity,
  DERIVED_EMBEDDING_MODEL,
  derivedEmbeddingSearchEnabled,
  makeIndexRef,
} from "@/domains/knowledge/derived-embedding-index";
import {
  embedQueryText,
  type EmbedClient,
} from "@/domains/knowledge/derived-embedding-service";
import { derivedEmbeddingBackend } from "@/domains/knowledge/derived-embedding-pg";

const CHUNK_CHARS = 2_000;

export type ImportedSourceSearchHit = {
  type: "imported_source";
  id: string;
  title: string;
  preview: string;
  resource_ref: string;
  contentSha256: string;
  coverage: string;
  status: string;
  matchKind: "filename" | "content" | "semantic";
  score?: number;
};

export type ImportedSourceEmbedder = {
  embed: (text: string) => Promise<number[] | null>;
};

function splitOversized(piece: string): string[] {
  if (piece.length <= CHUNK_CHARS) return [piece];
  const parts: string[] = [];
  for (let offset = 0; offset < piece.length; offset += CHUNK_CHARS) {
    parts.push(piece.slice(offset, offset + CHUNK_CHARS));
  }
  return parts;
}

function chunkTexts(fragments: Array<{ contentText: string }>): string[] {
  const chunks: string[] = [];
  let current = "";
  for (const fragment of fragments) {
    for (const piece of splitOversized(fragment.contentText ?? "")) {
      if (!piece) continue;
      if (current && current.length + piece.length + 1 > CHUNK_CHARS) {
        chunks.push(current);
        current = piece;
      } else {
        current = current ? `${current}\n${piece}` : piece;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function sourceIsAdmissible(sourceId: string) {
  const deleted = await db
    .select({ sourceId: importedSourceDeletions.sourceId })
    .from(importedSourceDeletions)
    .where(eq(importedSourceDeletions.sourceId, sourceId))
    .limit(1);
  if (deleted[0]) return null;
  const rows = await db.select().from(importedSources).where(eq(importedSources.id, sourceId)).limit(1);
  const source = rows[0];
  if (!source) return null;
  if (source.status !== "AVAILABLE" && source.status !== "PARTIAL") return null;
  return source;
}

export async function searchImportedSources(input: {
  pilotId: string;
  preparationId: string;
  query?: string;
  limit?: number;
  queryVector?: number[] | null;
  embedder?: ImportedSourceEmbedder | null;
}): Promise<ImportedSourceSearchHit[]> {
  const limit = Math.min(Math.max(input.limit ?? 8, 1), 20);
  const q = (input.query ?? "").trim();
  const sources = await db
    .select()
    .from(importedSources)
    .where(and(eq(importedSources.ownerPilotId, input.pilotId), eq(importedSources.preparationId, input.preparationId)));
  const byId = new Map<string, ImportedSourceSearchHit>();
  for (const source of sources) {
    if (source.status !== "AVAILABLE" && source.status !== "PARTIAL" && source.status !== "FAILED") {
      continue;
    }
    const filenameHit = !q || source.originalFilename.toLowerCase().includes(q.toLowerCase());
    let contentPreview = "";
    let contentHit = false;
    if (q) {
      const fragments = await db
        .select({ text: importedSourceFragments.contentText })
        .from(importedSourceFragments)
        .where(
          and(
            eq(importedSourceFragments.sourceId, source.id),
            ilike(importedSourceFragments.contentText, `%${q}%`),
          ),
        )
        .limit(1);
      if (fragments[0]) {
        contentHit = true;
        contentPreview = fragments[0].text.slice(0, 280);
      }
    }
    if (!q || filenameHit || contentHit) {
      byId.set(source.id, {
        type: "imported_source",
        id: source.id,
        title: source.originalFilename,
        preview: contentPreview || source.originalFilename,
        resource_ref: `imported_source:${source.id}`,
        contentSha256: source.contentSha256,
        coverage: source.coverage,
        status: source.status,
        matchKind: contentHit ? "content" : "filename",
      });
    }
  }

  if (q && derivedEmbeddingSearchEnabled() && derivedEmbeddingBackend() === "pg") {
    let queryVector = input.queryVector ?? null;
    if (!queryVector) {
      if (input.embedder) queryVector = await input.embedder.embed(q);
      else {
        const embedded = await embedQueryText(q, null, { ownerPilotId: input.pilotId });
        queryVector = embedded?.vector ?? null;
      }
    }
    if (queryVector?.length) {
      const rows = await sql`
        SELECT source_id, preparation_id, owner_pilot_id, version_label, text_excerpt, vector_json, content_fingerprint
        FROM derived_embedding_chunks
        WHERE preparation_id = ${input.preparationId}
          AND owner_pilot_id = ${input.pilotId}
          AND source_kind = 'imported_source'
          AND revoked = false
          AND deleted = false
      `;
      const semantic: ImportedSourceSearchHit[] = [];
      for (const row of rows as unknown as Array<Record<string, unknown>>) {
        const source = await sourceIsAdmissible(String(row.source_id));
        if (!source) continue;
        if (source.ownerPilotId !== input.pilotId || source.preparationId !== input.preparationId) continue;
        if (String(row.version_label ?? "") !== source.contentSha256) continue;
        const raw = row.vector_json;
        const vector = Array.isArray(raw)
          ? (raw as number[])
          : typeof raw === "string"
            ? (JSON.parse(raw) as number[])
            : null;
        if (!vector?.length) continue;
        semantic.push({
          type: "imported_source",
          id: source.id,
          title: source.originalFilename,
          preview: String(row.text_excerpt ?? source.originalFilename).slice(0, 280),
          resource_ref: `imported_source:${source.id}`,
          contentSha256: source.contentSha256,
          coverage: source.coverage,
          status: source.status,
          matchKind: "semantic",
          score: cosineSimilarity(queryVector, vector),
        });
      }
      semantic.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
      for (const hit of semantic) {
        const existing = byId.get(hit.id);
        if (!existing) byId.set(hit.id, hit);
        else if (existing.matchKind !== "semantic") {
          byId.set(hit.id, { ...existing, score: hit.score });
        }
      }
    }
  }

  return [...byId.values()].slice(0, limit);
}

export async function indexImportedSource(
  sourceId: string,
  opts?: { client?: EmbedClient | null; embedder?: ImportedSourceEmbedder | null },
) {
  const source = await sourceIsAdmissible(sourceId);
  if (!source) return { ok: false, reason: "NOT_ADMISSIBLE", chunks: 0 };
  const startedVersion = source.extractionVersion;
  const fragments = await db
    .select()
    .from(importedSourceFragments)
    .where(eq(importedSourceFragments.sourceId, source.id));
  const chunks = chunkTexts(fragments);
  if (chunks.length === 0) return { ok: false, reason: "EMPTY", chunks: 0 };
  if (derivedEmbeddingBackend() !== "pg") return { ok: false, reason: "BACKEND", chunks: 0 };

  let written = 0;
  for (const text of chunks) {
    let vector: number[] | null = null;
    if (opts?.embedder) vector = await opts.embedder.embed(text);
    else {
      const embedded = await embedQueryText(text, opts?.client ?? null, {
        recordUsage: true,
        projectId: source.projectId,
        ownerPilotId: source.ownerPilotId,
      });
      vector = embedded?.vector ?? null;
    }
    if (!vector?.length) {
      return { ok: false, reason: "EMBED_UNAVAILABLE", chunks: written };
    }
    const fingerprint = contentFingerprint(`${source.contentSha256}:${text}`);
    const id = `${source.preparationId}:${source.id}:${fingerprint}:${DERIVED_EMBEDDING_MODEL}`;
    const persisted = await sql.begin(async (tx) => {
      const locked = await tx`
        SELECT id, status, content_sha256, extraction_version, project_id, preparation_id, owner_pilot_id
        FROM imported_sources
        WHERE id = ${source.id}
        FOR UPDATE
      `;
      if (!locked[0]) return false;
      if (locked[0].status !== "AVAILABLE" && locked[0].status !== "PARTIAL") return false;
      if (String(locked[0].content_sha256) !== source.contentSha256) return false;
      if (Number(locked[0].extraction_version) !== startedVersion) return false;
      if (String(locked[0].preparation_id) !== source.preparationId) return false;
      if (String(locked[0].owner_pilot_id) !== source.ownerPilotId) return false;
      const deleted = await tx`
        SELECT source_id FROM imported_source_deletions WHERE source_id = ${source.id}
      `;
      if (deleted[0]) return false;
      const currentProjectId = (locked[0].project_id as string | null) ?? null;
      const indexRef = makeIndexRef({
        projectId: currentProjectId ?? source.preparationId,
        sourceId: source.id,
        contentFingerprint: fingerprint,
      });
      await tx`
        INSERT INTO derived_embedding_chunks (
          id, project_id, preparation_id, owner_pilot_id,
          source_id, source_kind, content_fingerprint, model, dims,
          vector_json, text_excerpt, revoked, deleted, version_label, index_ref, updated_at
        ) VALUES (
          ${id}, ${currentProjectId}, ${source.preparationId}, ${source.ownerPilotId},
          ${source.id}, 'imported_source', ${fingerprint}, ${DERIVED_EMBEDDING_MODEL}, ${vector.length},
          ${JSON.stringify(vector)}::jsonb, ${text.slice(0, 480)}, false, false,
          ${source.contentSha256}, ${indexRef}, now()
        )
        ON CONFLICT (id) DO UPDATE SET
          vector_json = EXCLUDED.vector_json,
          text_excerpt = EXCLUDED.text_excerpt,
          deleted = false,
          revoked = false,
          project_id = EXCLUDED.project_id,
          version_label = EXCLUDED.version_label,
          updated_at = now()
      `;
      return true;
    });
    if (!persisted) return { ok: false, reason: "FENCED", chunks: written };
    written += 1;
  }
  return { ok: true, chunks: written };
}

export async function purgeImportedSourceProjection(sourceId: string) {
  await sql`
    DELETE FROM derived_embedding_chunks
    WHERE source_id = ${sourceId} AND source_kind = 'imported_source'
  `;
}

export async function attachImportedSourceProjectionsToProject(preparationId: string, projectId: string) {
  await sql`
    UPDATE derived_embedding_chunks
    SET project_id = ${projectId}, updated_at = now()
    WHERE preparation_id = ${preparationId} AND source_kind = 'imported_source'
  `;
}
