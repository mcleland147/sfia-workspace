/**
 * Reconstructible cognitive projection of imported sources.
 * Uses the existing derived_embedding_chunks store. Not a second document truth.
 */
import { and, eq, ilike } from "drizzle-orm";
import { db, sql } from "@/db/client";
import { importedSourceFragments, importedSources } from "@/db/schema";
import {
  contentFingerprint,
  DERIVED_EMBEDDING_MODEL,
  makeIndexRef,
} from "@/domains/knowledge/derived-embedding-index";
import { embedQueryText } from "@/domains/knowledge/derived-embedding-service";
import { derivedEmbeddingBackend } from "@/domains/knowledge/derived-embedding-pg";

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
};

export async function searchImportedSources(input: {
  pilotId: string;
  preparationId: string;
  query?: string;
  limit?: number;
}): Promise<ImportedSourceSearchHit[]> {
  const limit = Math.min(Math.max(input.limit ?? 8, 1), 20);
  const q = (input.query ?? "").trim();
  const sources = await db
    .select()
    .from(importedSources)
    .where(and(eq(importedSources.ownerPilotId, input.pilotId), eq(importedSources.preparationId, input.preparationId)));
  const hits: ImportedSourceSearchHit[] = [];
  for (const source of sources) {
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
      hits.push({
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
    if (hits.length >= limit) break;
  }
  return hits;
}

export async function indexImportedSource(sourceId: string) {
  const rows = await db.select().from(importedSources).where(eq(importedSources.id, sourceId)).limit(1);
  const source = rows[0];
  if (!source) return;
  if (source.status !== "AVAILABLE" && source.status !== "PARTIAL") return;
  const fragments = await db
    .select()
    .from(importedSourceFragments)
    .where(eq(importedSourceFragments.sourceId, source.id));
  const text = fragments.map((fragment) => fragment.contentText).join("\n").slice(0, 8_000);
  if (!text.trim()) return;
  if (derivedEmbeddingBackend() !== "pg") return;
  const fingerprint = contentFingerprint(`${source.contentSha256}:${text}`);
  const embedded = await embedQueryText(text, null, {
    recordUsage: true,
    projectId: source.projectId,
    ownerPilotId: source.ownerPilotId,
  });
  if (!embedded) return;
  const id = `${source.preparationId}:${source.id}:${fingerprint}:${DERIVED_EMBEDDING_MODEL}`;
  const indexRef = makeIndexRef({
    projectId: source.projectId ?? source.preparationId,
    sourceId: source.id,
    contentFingerprint: fingerprint,
  });
  await sql`
    INSERT INTO derived_embedding_chunks (
      id, project_id, preparation_id, owner_pilot_id,
      source_id, source_kind, content_fingerprint, model, dims,
      vector_json, text_excerpt, revoked, deleted, version_label, index_ref, updated_at
    ) VALUES (
      ${id}, ${source.projectId}, ${source.preparationId}, ${source.ownerPilotId},
      ${source.id}, 'imported_source', ${fingerprint}, ${DERIVED_EMBEDDING_MODEL}, ${embedded.vector.length},
      ${JSON.stringify(embedded.vector)}::jsonb, ${text.slice(0, 480)}, false, false,
      ${source.contentSha256}, ${indexRef}, now()
    )
    ON CONFLICT (id) DO UPDATE SET
      vector_json = EXCLUDED.vector_json,
      text_excerpt = EXCLUDED.text_excerpt,
      deleted = false,
      revoked = false,
      updated_at = now()
  `;
}

export async function purgeImportedSourceProjection(sourceId: string) {
  await sql`
    UPDATE derived_embedding_chunks
    SET deleted = true, revoked = true, text_excerpt = NULL, updated_at = now()
    WHERE source_id = ${sourceId} AND source_kind = 'imported_source'
  `;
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
