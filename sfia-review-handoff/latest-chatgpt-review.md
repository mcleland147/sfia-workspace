# Review Pack FULL — ML5 E1 final technical consolidation

Date : 2026-12-28 00:29 CET
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT E1 — CONSOLIDATION TECHNIQUE FINALE
Profil : Critical
Typologie : RUN
Cycle principal : C08
Cycles supports : C09, C10
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Review pack réinitialisé au début du cycle : oui
Stub de réinitialisation non publié : oui

Verdict : E1 FINAL TECHNICAL CONSOLIDATION COMPLETE. E1-ANO-008 AND E1-ANO-009 TECHNICALLY QUALIFIED. DEV CANDIDATE PUBLISHED AND SERVED. READY FOR INDEPENDENT REVIEW — MACRO-LOT E1. WITH EXPLICIT CARRIED QUALIFICATION RESERVES.

## 1. Git Truth

Initial :
- HEAD `40bb0cb9219734ade609d8a46a59af2dd3217ecc`
- Arbre web `039430aa17b4933cd3a9739f5262db49b3e674fe`
- origin/main `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`

Final :
- HEAD `06df78312afbabace0d475092601ad585927c8ea`
- Arbre web `b249befb465fe7bfd5f0b2a0db7a79f9efb1583e`
- Commit : https://github.com/mcleland147/sfia-workspace/commit/06df78312afbabace0d475092601ad585927c8ea
- Compare : https://github.com/mcleland147/sfia-workspace/compare/40bb0cb9219734ade609d8a46a59af2dd3217ecc...06df78312afbabace0d475092601ad585927c8ea

## 2. Sources

- Architecture blob `f7a81fa53c83166e3216d105611ba3e934c93b2e` @ `3676f9e0f9609a9716ef014989f671d88d28db21`
- Suivi blob `9b7be39443a4d1042e2bf260fd741ef9f60ca544`
- Handoff précédent `b815f6f8287011f307342d1ddb7ffa1e087f84ff` blob `9159e7607188a556caffbb4c9a2e0fa1ad1b19e3`

## 3. E-ANO-008

Corrections :
- Indexation par fragments bornés de 2000 caractères sur tout le contenu exploitable.
- `imported_source` admissible dans la revalidation hybride.
- Recherche sémantique SAS par `preparation_id`, sans exiger un projet.
- Recherche textuelle conservée si embeddings indisponibles.

Preuves DETERMINISTIC / PG :
- CI : contenu après 8200 caractères `ZEPHYRTOKEN`.
- CI : requête `late dossier marker` sans correspondance textuelle, vecteurs de test contrôlés.
- Fake embeddings : oui. Frontière fournisseur REAL : NOT RUN.

Statut proposé : TECHNICALLY QUALIFIED.

## 4. E-ANO-009

Corrections :
- Purge des projections dans la transaction de suppression.
- Retry purge les projections dans la même transaction.
- Indexation fenced : relecture FOR UPDATE, refus si source absente ou supprimée.
- Réapplication du registre purge aussi les projections.
- Restore opérationnel exige des projections avant dump.

Preuves :
- CI : indexation tardive après delete → 0 projection.
- Restore isolé : `RESTORE_OPERATIONAL_OK` avec projections présentes avant suppression.

Statut proposé : TECHNICALLY QUALIFIED.

## 5. Qualification

- CI `npm run ci:qualify` : 46/46, build, navigateur 2/2, LOCAL_CI_QUALIFICATION_COMPLETE
- Aucune migration nouvelle. Schéma 035 conservé.
- LIVE Nora : non requis, NOT RUN
- E1-REC-01..08 : NOT RUN

## 6. Runtime

DEV `:3100` build `Omi8rTWY3Btisn1iHjQ0g`, schéma 035.
RECETTE `:3200` build `N89uatYhPfyfysTE5FbWT`, schéma 033, non mutée.
Rollback : revenir au candidat `40bb0cb9219734ade609d8a46a59af2dd3217ecc`.

## 7. Fichiers créés

Aucun fichier créé dans ce cycle.

## 8. Diff complet depuis 40bb0cb92

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index e6ac2bc82..caa44e3f8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — candidat DEV E1 complet A+B
+## ÉTAT COURANT — 28/12/2026 — consolidation technique finale E1
+
+MACRO-LOT E1 NOT ACCEPTED. Correction E-ANO-008 recherche sémantique et E-ANO-009 purge des projections. CI 46/46. Restore opérationnel avec projections. RECETTE inchangée `N89uatYhPfyfysTE5FbWT`. E1-REC NOT RUN. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — candidat DEV E1 complet A+B

 MACRO-LOT E1 NOT ACCEPTED. Continuité cognitive des sources importées et sécurisation résiduelle E1-A. Schéma 035. CI 44/44, build, navigateur 2/2. Restore opérationnel isolé. Worker `--network none`. RECETTE inchangée `N89uatYhPfyfysTE5FbWT`. E1-REC NOT RUN. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.sh b/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.sh
index 8876c0715..40227c824 100755
--- a/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.sh
+++ b/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.sh
@@ -28,6 +28,9 @@ done
 export DATABASE_URL="postgres://rst:rst@127.0.0.1:${PORT}/rst"
 export STUDIO_LANE=RESTORE
 export SFIA_IMPORT_DELETION_LEDGER="$LEDGER"
+export SFIA_DERIVED_EMBEDDING_BACKEND=pg
+export SFIA_DERIVED_EMBEDDING_SEARCH=1
+export SFIA_EXTRACTION_INLINE=1
 export SFIA_RESTORE_DUMP_CMD="docker exec $NAME pg_dump -U rst -d rst -Fc > $WORKDIR/before.dump"
 export SFIA_RESTORE_RESTORE_CMD="docker exec -i $NAME pg_restore -U rst -d rst --clean --if-exists < $WORKDIR/before.dump"
 cd "$ROOT"
@@ -35,8 +38,9 @@ npx tsx scripts/imported-source-restore-operational.ts "$WORKDIR/before.dump"
 LEFT=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_sources")
 ORIG=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_source_originals")
 FRAG=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_source_fragments")
-if [[ "$LEFT" != "0" || "$ORIG" != "0" || "$FRAG" != "0" ]]; then
-  echo "RESTORE_REEXPOSED sources=$LEFT originals=$ORIG fragments=$FRAG" >&2
+PROJ=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM derived_embedding_chunks WHERE source_kind='imported_source'")
+if [[ "$LEFT" != "0" || "$ORIG" != "0" || "$FRAG" != "0" || "$PROJ" != "0" ]]; then
+  echo "RESTORE_REEXPOSED sources=$LEFT originals=$ORIG fragments=$FRAG projections=$PROJ" >&2
   exit 1
 fi
 echo "RESTORE_OPERATIONAL_OK"
diff --git a/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.ts b/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.ts
index bf0562fc0..1d6d78b26 100644
--- a/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.ts
+++ b/projects/sfia-studio-next/web/scripts/imported-source-restore-operational.ts
@@ -57,6 +57,17 @@ async function main() {
   const dump = process.env.SFIA_RESTORE_DUMP_CMD;
   const restore = process.env.SFIA_RESTORE_RESTORE_CMD;
   if (!dump || !restore) throw new Error("restore commands required");
+  const { drainImportedSourceJobs } = await import("@/domains/imported-sources/service");
+  await drainImportedSourceJobs();
+  const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
+  const indexed = await indexImportedSource(ids[0]!, {
+    embedder: {
+      embed: async () => [1, 0, 0],
+    },
+  });
+  if (!indexed.ok || indexed.chunks < 1) {
+    throw new Error("restore proof requires indexed projections before dump");
+  }
   execFileSync("bash", ["-lc", dump], { stdio: "inherit" });
   await deleteImportedSource(pilotId, preparation.id, ids[0]!);
   execFileSync("bash", ["-lc", restore], { stdio: "inherit" });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 112491a13..bb4678c64 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -658,8 +658,10 @@ export async function searchProjectResources(scope: D4ToolScope, input: SearchPr
           }
         } else {
           derivedMeta = {
-            derivedUsed: false,
-            derivedSkippedReason: "PROJECT_UNRESOLVED",
+            derivedUsed: derivedEmbeddingSearchEnabled(),
+            derivedSkippedReason: derivedEmbeddingSearchEnabled()
+              ? "SAS_IMPORTED_SOURCE_SCOPE"
+              : "PROJECT_UNRESOLVED",
           };
         }
       } else {
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts
index 7914ff5a7..e365969d2 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts
@@ -4,15 +4,26 @@
  */
 import { and, eq, ilike } from "drizzle-orm";
 import { db, sql } from "@/db/client";
-import { importedSourceFragments, importedSources } from "@/db/schema";
+import {
+  importedSourceDeletions,
+  importedSourceFragments,
+  importedSources,
+} from "@/db/schema";
 import {
   contentFingerprint,
+  cosineSimilarity,
   DERIVED_EMBEDDING_MODEL,
+  derivedEmbeddingSearchEnabled,
   makeIndexRef,
 } from "@/domains/knowledge/derived-embedding-index";
-import { embedQueryText } from "@/domains/knowledge/derived-embedding-service";
+import {
+  embedQueryText,
+  type EmbedClient,
+} from "@/domains/knowledge/derived-embedding-service";
 import { derivedEmbeddingBackend } from "@/domains/knowledge/derived-embedding-pg";

+const CHUNK_CHARS = 2_000;
+
 export type ImportedSourceSearchHit = {
   type: "imported_source";
   id: string;
@@ -23,13 +34,51 @@ export type ImportedSourceSearchHit = {
   coverage: string;
   status: string;
   matchKind: "filename" | "content" | "semantic";
+  score?: number;
+};
+
+export type ImportedSourceEmbedder = {
+  embed: (text: string) => Promise<number[] | null>;
 };

+function chunkTexts(fragments: Array<{ contentText: string }>): string[] {
+  const chunks: string[] = [];
+  let current = "";
+  for (const fragment of fragments) {
+    const piece = fragment.contentText ?? "";
+    if (!piece) continue;
+    if (current && current.length + piece.length + 1 > CHUNK_CHARS) {
+      chunks.push(current);
+      current = piece;
+    } else {
+      current = current ? `${current}\n${piece}` : piece;
+    }
+  }
+  if (current) chunks.push(current);
+  return chunks;
+}
+
+async function sourceIsAdmissible(sourceId: string) {
+  const deleted = await db
+    .select({ sourceId: importedSourceDeletions.sourceId })
+    .from(importedSourceDeletions)
+    .where(eq(importedSourceDeletions.sourceId, sourceId))
+    .limit(1);
+  if (deleted[0]) return null;
+  const rows = await db.select().from(importedSources).where(eq(importedSources.id, sourceId)).limit(1);
+  const source = rows[0];
+  if (!source) return null;
+  if (source.status !== "AVAILABLE" && source.status !== "PARTIAL") return null;
+  return source;
+}
+
 export async function searchImportedSources(input: {
   pilotId: string;
   preparationId: string;
   query?: string;
   limit?: number;
+  queryVector?: number[] | null;
+  embedder?: ImportedSourceEmbedder | null;
 }): Promise<ImportedSourceSearchHit[]> {
   const limit = Math.min(Math.max(input.limit ?? 8, 1), 20);
   const q = (input.query ?? "").trim();
@@ -37,8 +86,11 @@ export async function searchImportedSources(input: {
     .select()
     .from(importedSources)
     .where(and(eq(importedSources.ownerPilotId, input.pilotId), eq(importedSources.preparationId, input.preparationId)));
-  const hits: ImportedSourceSearchHit[] = [];
+  const byId = new Map<string, ImportedSourceSearchHit>();
   for (const source of sources) {
+    if (source.status !== "AVAILABLE" && source.status !== "PARTIAL" && source.status !== "FAILED") {
+      continue;
+    }
     const filenameHit = !q || source.originalFilename.toLowerCase().includes(q.toLowerCase());
     let contentPreview = "";
     let contentHit = false;
@@ -59,7 +111,7 @@ export async function searchImportedSources(input: {
       }
     }
     if (!q || filenameHit || contentHit) {
-      hits.push({
+      byId.set(source.id, {
         type: "imported_source",
         id: source.id,
         title: source.originalFilename,
@@ -71,62 +123,146 @@ export async function searchImportedSources(input: {
         matchKind: contentHit ? "content" : "filename",
       });
     }
-    if (hits.length >= limit) break;
   }
-  return hits;
+
+  if (q && derivedEmbeddingSearchEnabled() && derivedEmbeddingBackend() === "pg") {
+    let queryVector = input.queryVector ?? null;
+    if (!queryVector) {
+      if (input.embedder) queryVector = await input.embedder.embed(q);
+      else {
+        const embedded = await embedQueryText(q, null, { ownerPilotId: input.pilotId });
+        queryVector = embedded?.vector ?? null;
+      }
+    }
+    if (queryVector?.length) {
+      const rows = await sql`
+        SELECT source_id, preparation_id, owner_pilot_id, version_label, text_excerpt, vector_json, content_fingerprint
+        FROM derived_embedding_chunks
+        WHERE preparation_id = ${input.preparationId}
+          AND owner_pilot_id = ${input.pilotId}
+          AND source_kind = 'imported_source'
+          AND revoked = false
+          AND deleted = false
+      `;
+      const semantic: ImportedSourceSearchHit[] = [];
+      for (const row of rows as unknown as Array<Record<string, unknown>>) {
+        const source = await sourceIsAdmissible(String(row.source_id));
+        if (!source) continue;
+        if (source.ownerPilotId !== input.pilotId || source.preparationId !== input.preparationId) continue;
+        if (String(row.version_label ?? "") !== source.contentSha256) continue;
+        const raw = row.vector_json;
+        const vector = Array.isArray(raw)
+          ? (raw as number[])
+          : typeof raw === "string"
+            ? (JSON.parse(raw) as number[])
+            : null;
+        if (!vector?.length) continue;
+        semantic.push({
+          type: "imported_source",
+          id: source.id,
+          title: source.originalFilename,
+          preview: String(row.text_excerpt ?? source.originalFilename).slice(0, 280),
+          resource_ref: `imported_source:${source.id}`,
+          contentSha256: source.contentSha256,
+          coverage: source.coverage,
+          status: source.status,
+          matchKind: "semantic",
+          score: cosineSimilarity(queryVector, vector),
+        });
+      }
+      semantic.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
+      for (const hit of semantic) {
+        const existing = byId.get(hit.id);
+        if (!existing) byId.set(hit.id, hit);
+        else if (existing.matchKind !== "semantic") {
+          byId.set(hit.id, { ...existing, score: hit.score });
+        }
+      }
+    }
+  }
+
+  return [...byId.values()].slice(0, limit);
 }

-export async function indexImportedSource(sourceId: string) {
-  const rows = await db.select().from(importedSources).where(eq(importedSources.id, sourceId)).limit(1);
-  const source = rows[0];
-  if (!source) return;
-  if (source.status !== "AVAILABLE" && source.status !== "PARTIAL") return;
+export async function indexImportedSource(
+  sourceId: string,
+  opts?: { client?: EmbedClient | null; embedder?: ImportedSourceEmbedder | null },
+) {
+  const source = await sourceIsAdmissible(sourceId);
+  if (!source) return { ok: false, reason: "NOT_ADMISSIBLE", chunks: 0 };
   const fragments = await db
     .select()
     .from(importedSourceFragments)
     .where(eq(importedSourceFragments.sourceId, source.id));
-  const text = fragments.map((fragment) => fragment.contentText).join("\n").slice(0, 8_000);
-  if (!text.trim()) return;
-  if (derivedEmbeddingBackend() !== "pg") return;
-  const fingerprint = contentFingerprint(`${source.contentSha256}:${text}`);
-  const embedded = await embedQueryText(text, null, {
-    recordUsage: true,
-    projectId: source.projectId,
-    ownerPilotId: source.ownerPilotId,
-  });
-  if (!embedded) return;
-  const id = `${source.preparationId}:${source.id}:${fingerprint}:${DERIVED_EMBEDDING_MODEL}`;
-  const indexRef = makeIndexRef({
-    projectId: source.projectId ?? source.preparationId,
-    sourceId: source.id,
-    contentFingerprint: fingerprint,
-  });
-  await sql`
-    INSERT INTO derived_embedding_chunks (
-      id, project_id, preparation_id, owner_pilot_id,
-      source_id, source_kind, content_fingerprint, model, dims,
-      vector_json, text_excerpt, revoked, deleted, version_label, index_ref, updated_at
-    ) VALUES (
-      ${id}, ${source.projectId}, ${source.preparationId}, ${source.ownerPilotId},
-      ${source.id}, 'imported_source', ${fingerprint}, ${DERIVED_EMBEDDING_MODEL}, ${embedded.vector.length},
-      ${JSON.stringify(embedded.vector)}::jsonb, ${text.slice(0, 480)}, false, false,
-      ${source.contentSha256}, ${indexRef}, now()
-    )
-    ON CONFLICT (id) DO UPDATE SET
-      vector_json = EXCLUDED.vector_json,
-      text_excerpt = EXCLUDED.text_excerpt,
-      deleted = false,
-      revoked = false,
-      updated_at = now()
-  `;
+  const chunks = chunkTexts(fragments);
+  if (chunks.length === 0) return { ok: false, reason: "EMPTY", chunks: 0 };
+  if (derivedEmbeddingBackend() !== "pg") return { ok: false, reason: "BACKEND", chunks: 0 };
+
+  let written = 0;
+  for (const text of chunks) {
+    let vector: number[] | null = null;
+    if (opts?.embedder) vector = await opts.embedder.embed(text);
+    else {
+      const embedded = await embedQueryText(text, opts?.client ?? null, {
+        recordUsage: true,
+        projectId: source.projectId,
+        ownerPilotId: source.ownerPilotId,
+      });
+      vector = embedded?.vector ?? null;
+    }
+    if (!vector?.length) {
+      return { ok: false, reason: "EMBED_UNAVAILABLE", chunks: written };
+    }
+    const fingerprint = contentFingerprint(`${source.contentSha256}:${text}`);
+    const id = `${source.preparationId}:${source.id}:${fingerprint}:${DERIVED_EMBEDDING_MODEL}`;
+    const indexRef = makeIndexRef({
+      projectId: source.projectId ?? source.preparationId,
+      sourceId: source.id,
+      contentFingerprint: fingerprint,
+    });
+    const persisted = await sql.begin(async (tx) => {
+      const locked = await tx`
+        SELECT id, status, content_sha256, extraction_version
+        FROM imported_sources
+        WHERE id = ${source.id}
+        FOR UPDATE
+      `;
+      if (!locked[0]) return false;
+      if (locked[0].status !== "AVAILABLE" && locked[0].status !== "PARTIAL") return false;
+      if (String(locked[0].content_sha256) !== source.contentSha256) return false;
+      const deleted = await tx`
+        SELECT source_id FROM imported_source_deletions WHERE source_id = ${source.id}
+      `;
+      if (deleted[0]) return false;
+      await tx`
+        INSERT INTO derived_embedding_chunks (
+          id, project_id, preparation_id, owner_pilot_id,
+          source_id, source_kind, content_fingerprint, model, dims,
+          vector_json, text_excerpt, revoked, deleted, version_label, index_ref, updated_at
+        ) VALUES (
+          ${id}, ${source.projectId}, ${source.preparationId}, ${source.ownerPilotId},
+          ${source.id}, 'imported_source', ${fingerprint}, ${DERIVED_EMBEDDING_MODEL}, ${vector.length},
+          ${JSON.stringify(vector)}::jsonb, ${text.slice(0, 480)}, false, false,
+          ${source.contentSha256}, ${indexRef}, now()
+        )
+        ON CONFLICT (id) DO UPDATE SET
+          vector_json = EXCLUDED.vector_json,
+          text_excerpt = EXCLUDED.text_excerpt,
+          deleted = false,
+          revoked = false,
+          project_id = EXCLUDED.project_id,
+          version_label = EXCLUDED.version_label,
+          updated_at = now()
+      `;
+      return true;
+    });
+    if (!persisted) return { ok: false, reason: "FENCED", chunks: written };
+    written += 1;
+  }
+  return { ok: true, chunks: written };
 }

 export async function purgeImportedSourceProjection(sourceId: string) {
-  await sql`
-    UPDATE derived_embedding_chunks
-    SET deleted = true, revoked = true, text_excerpt = NULL, updated_at = now()
-    WHERE source_id = ${sourceId} AND source_kind = 'imported_source'
-  `;
   await sql`
     DELETE FROM derived_embedding_chunks
     WHERE source_id = ${sourceId} AND source_kind = 'imported_source'
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
index 0391d3723..154fc1cd5 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
@@ -515,7 +515,9 @@ async function persistExtraction(
 }

 function inlineExtractionAllowed() {
-  return process.env.VITEST === "true" && process.env.SFIA_EXTRACTION_INLINE === "1";
+  if (process.env.SFIA_EXTRACTION_INLINE !== "1") return false;
+  if (process.env.VITEST === "true") return true;
+  return (process.env.STUDIO_LANE ?? "") === "RESTORE";
 }

 function multipartBody(filename: string, bytes: Buffer) {
@@ -746,6 +748,10 @@ export async function retryImportedSourceExtraction(pilotId: string, preparation
       sourceId: source.id,
       status: "QUEUED",
     });
+    await tx.execute(dsql`
+      DELETE FROM derived_embedding_chunks
+      WHERE source_id = ${source.id} AND source_kind = 'imported_source'
+    `);
   });
   void drainImportedSourceJobs().catch(() => undefined);
 }
@@ -755,6 +761,10 @@ async function purgeSourceRows(sourceId: string) {
   await db.delete(importedSourceJobs).where(eq(importedSourceJobs.sourceId, sourceId));
   await db.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, sourceId));
   await db.delete(importedSourceOriginals).where(eq(importedSourceOriginals.sourceId, sourceId));
+  await sql`
+    DELETE FROM derived_embedding_chunks
+    WHERE source_id = ${sourceId} AND source_kind = 'imported_source'
+  `;
   await db.delete(importedSources).where(eq(importedSources.id, sourceId));
 }

@@ -785,10 +795,12 @@ export async function deleteImportedSource(pilotId: string, preparationId: strin
     await tx.delete(importedSourceJobs).where(eq(importedSourceJobs.sourceId, source.id));
     await tx.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, source.id));
     await tx.delete(importedSourceOriginals).where(eq(importedSourceOriginals.sourceId, source.id));
+    await tx.execute(dsql`
+      DELETE FROM derived_embedding_chunks
+      WHERE source_id = ${source.id} AND source_kind = 'imported_source'
+    `);
     await tx.delete(importedSources).where(eq(importedSources.id, source.id));
   });
-  const { purgeImportedSourceProjection } = await import("./cognitive-index");
-  await purgeImportedSourceProjection(source.id).catch(() => undefined);
 }

 export async function attachImportedSourcesToProject(preparationId: string, projectId: string) {
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-index.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-index.ts
index e37d3dc55..c71171623 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-index.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-index.ts
@@ -19,7 +19,12 @@ import { join } from "node:path";
 export const DERIVED_EMBEDDING_MODEL = "text-embedding-3-small";
 export const DERIVED_INDEX_SCHEMA = "ml2-derived-emb-v1";

-export type DerivedSourceKind = "acquis" | "subject" | "open_point" | "document_excerpt";
+export type DerivedSourceKind =
+  | "acquis"
+  | "subject"
+  | "open_point"
+  | "document_excerpt"
+  | "imported_source";

 export type DerivedIndexEntry = {
   sourceId: string;
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-pg.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-pg.ts
index ecf959eb9..e0f6851e2 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-pg.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-pg.ts
@@ -199,24 +199,35 @@ export async function markDerivedChunkLifecyclePg(input: {
 }

 export async function searchDerivedChunksPg(input: {
-  projectId: string;
+  projectId?: string | null;
+  preparationId?: string | null;
   queryVector: number[];
   limit?: number;
   model?: string;
+  sourceKind?: string;
 }): Promise<MobilizableHit[]> {
   if (!pgDerivedStoreActive()) {
     throw new Error("PG_DERIVED_STORE_INACTIVE");
   }
   const model = input.model ?? DERIVED_EMBEDDING_MODEL;
   const limit = Math.min(Math.max(input.limit ?? 8, 1), 20);
+  const projectId = input.projectId ?? null;
+  const preparationId = input.preparationId ?? null;
+  const sourceKind = input.sourceKind ?? null;
   const rows = await pg`
     SELECT source_id, source_kind, preparation_id, version_label, index_ref,
            vector_json, text_excerpt
     FROM derived_embedding_chunks
-    WHERE project_id = ${input.projectId}
-      AND model = ${model}
+    WHERE model = ${model}
       AND revoked = false
       AND deleted = false
+      AND (${projectId}::text IS NULL OR project_id = ${projectId})
+      AND (${preparationId}::text IS NULL OR preparation_id = ${preparationId})
+      AND (${sourceKind}::text IS NULL OR source_kind = ${sourceKind})
+      AND (
+        ${projectId}::text IS NOT NULL
+        OR ${preparationId}::text IS NOT NULL
+      )
   `;
   const hits: MobilizableHit[] = [];
   for (const row of rows) {
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts
index df68674c0..68fc93be9 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts
@@ -386,6 +386,14 @@ export async function hybridSearchProjectKnowledge(input: {
   const admissible = new Set(
     collectAdmissibleKnowledgeSources(bundle).map((s) => s.sourceId),
   );
+  const { listImportedSources } = await import("@/domains/imported-sources/service");
+  const importedPrep = bundle.preparationIds[0] ?? "";
+  const imported = importedPrep
+    ? await listImportedSources(input.pilotId, importedPrep).catch(() => [])
+    : [];
+  for (const source of imported) {
+    if (source.status === "AVAILABLE" || source.status === "PARTIAL") admissible.add(source.id);
+  }
   if (input.openPointsOnly) {
     for (const id of [...admissible]) {
       const op = bundle.openPoints.find((o) => o.id === id);
@@ -439,6 +447,15 @@ export async function hybridSearchProjectKnowledge(input: {
   const freshFp = new Map(
     freshSources.map((s) => [s.sourceId, contentFingerprint(s.text)]),
   );
+  const freshImportedPrep = freshBundle.preparationIds[0] ?? "";
+  const freshImported = freshImportedPrep
+    ? await listImportedSources(input.pilotId, freshImportedPrep).catch(() => [])
+    : [];
+  const importedSha = new Map(
+    freshImported
+      .filter((source) => source.status === "AVAILABLE" || source.status === "PARTIAL")
+      .map((source) => [source.id, source.contentSha256]),
+  );
   const subjectBySource = new Map<string, string | null>();
   const openPointBySource = new Map<string, string | null>();
   for (const a of freshBundle.acquis) {
@@ -456,13 +473,16 @@ export async function hybridSearchProjectKnowledge(input: {

   // Semantic: only CURRENT/OPEN with matching FP. Missing indexRef ⇒ exclude.
   semanticHits = semanticHits.filter((h) => {
+    if (h.sourceKind === "imported_source") {
+      return importedSha.get(h.sourceId) === (h.versionLabel ?? "");
+    }
     if (!freshFp.has(h.sourceId)) return false;
     const m = /@([a-f0-9]+)$/i.exec(h.indexRef || "");
     if (!m) return false;
     return m[1] === freshFp.get(h.sourceId);
   });
   const semanticAllowed = new Set(
-    [...semanticHits.map((h) => h.sourceId)].filter((id) => freshFp.has(id)),
+    [...semanticHits.map((h) => h.sourceId)].filter((id) => freshFp.has(id) || importedSha.has(id)),
   );

   const merged = mergeLexicalAndDerived({
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
index 0ee4fa3ea..9b0d0e51a 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
@@ -173,6 +173,61 @@ describe("imported sources", () => {
     expect(hits.some((hit) => hit.id === admitted.ids[0] && hit.matchKind === "content")).toBe(true);
   });

+  it("indexes content beyond 8000 characters and finds a semantic neighbour", async () => {
+    process.env.SFIA_DERIVED_EMBEDDING_SEARCH = "1";
+    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
+    const owner = await pilot("Pilote semantique");
+    const preparation = await openOrCreatePreparation(owner);
+    const tail = "ZEPHYRTOKEN information tardive du dossier.";
+    const body = `${"a".repeat(8_200)}\n${tail}`;
+    const admitted = await admitFiles(owner, preparation.id, [{ name: "pj-sem.txt", body }]);
+    await drainImportedSourceJobs();
+    const { indexImportedSource, searchImportedSources } = await import(
+      "@/domains/imported-sources/cognitive-index"
+    );
+    const embedder = {
+      embed: async (text: string) => (text.includes("ZEPHYRTOKEN") || text.includes("late dossier marker") ? [1, 0, 0] : [0, 1, 0]),
+    };
+    const indexed = await indexImportedSource(admitted.ids[0]!, { embedder });
+    expect(indexed.ok).toBe(true);
+    expect(indexed.chunks).toBeGreaterThan(1);
+    const lexical = await searchImportedSources({
+      pilotId: owner,
+      preparationId: preparation.id,
+      query: "ZEPHYRTOKEN",
+    });
+    expect(lexical.some((hit) => hit.id === admitted.ids[0])).toBe(true);
+    const semantic = await searchImportedSources({
+      pilotId: owner,
+      preparationId: preparation.id,
+      query: "late dossier marker",
+      embedder,
+    });
+    expect(semantic.some((hit) => hit.id === admitted.ids[0] && (hit.matchKind === "semantic" || (hit.score ?? 0) > 0.9))).toBe(
+      true,
+    );
+  });
+
+  it("does not recreate a projection after delete even if indexing finishes late", async () => {
+    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
+    const owner = await pilot("Pilote fence");
+    const preparation = await openOrCreatePreparation(owner);
+    const admitted = await admitFiles(owner, preparation.id, [{ name: "late.txt", body: "contenu tardif" }]);
+    await drainImportedSourceJobs();
+    await deleteImportedSource(owner, preparation.id, admitted.ids[0]!);
+    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
+    const late = await indexImportedSource(admitted.ids[0]!, {
+      embedder: { embed: async () => [0, 1, 0] },
+    });
+    expect(late.ok).toBe(false);
+    const { sql } = await import("@/db/client");
+    const rows = await sql`
+      SELECT count(*)::int AS n FROM derived_embedding_chunks
+      WHERE source_id = ${admitted.ids[0]!} AND source_kind = 'imported_source'
+    `;
+    expect(Number(rows[0]?.n ?? 0)).toBe(0);
+  });
+
   it("does not recreate a deleted source on replay of the same upload", async () => {
     const owner = await pilot("Pilote suppression rejeu");
     const preparation = await openOrCreatePreparation(owner);

```

## 9. Réserves

1. Embeddings fournisseur REAL : NOT RUN / UNVERIFIED.
2. Campagnes E1-REC-01..08 : NOT RUN.
3. Réserves historiques A-D conservées.

MACRO-LOT A INTEGRATED.
MACRO-LOT B INTEGRATED.
MACRO-LOT C INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT D INTEGRATED WITH CARRIED RESERVES.
E1-A NOT ACCEPTED.
E1-B NOT ACCEPTED.
E1 NOT ACCEPTED.
E2 NOT STARTED.
E3 NOT STARTED.
E4 NOT STARTED.
MACRO-LOT E NOT ACCEPTED.
E1-REC-01 TO E1-REC-08 NOT RUN.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.
