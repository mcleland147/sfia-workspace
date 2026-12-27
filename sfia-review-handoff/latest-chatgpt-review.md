# Review Pack FULL — ML5 E1 residual consolidation and RECETTE delivery

Date : 2026-12-28 00:53 CET
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT E1 — CONSOLIDATION TECHNIQUE RÉSIDUELLE ET LIVRAISON RECETTE
Profil : Critical
Typologie : RUN
Cycle principal : C08
Cycles supports : C09, C10, C11
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Review pack réinitialisé au début du cycle : oui
Stub de réinitialisation non publié : oui

Verdict : E1 FINAL RESIDUAL TECHNICAL CONSOLIDATION COMPLETE. E1-ANO-008 AND E1-ANO-009 TECHNICALLY QUALIFIED. DEV CANDIDATE PUBLISHED AND SERVED. RECETTE CANDIDATE DELIVERED AND VERIFIED. READY FOR MORRIS RECETTE ACCEPTANCE. WITH EXPLICIT CARRIED QUALIFICATION RESERVES.

La livraison RECETTE ne vaut pas réception Morris.

## 1. Git Truth

Initial : `06df78312afbabace0d475092601ad585927c8ea` arbre web `b249befb465fe7bfd5f0b2a0db7a79f9efb1583e`
Final : `85647617041d7e1b88b6a6ee283dd2721d76c37a` arbre web `2a0d73875c9b2c6763a95d71592547a0e48397e4`
origin/main : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
Commit : https://github.com/mcleland147/sfia-workspace/commit/85647617041d7e1b88b6a6ee283dd2721d76c37a
Compare : https://github.com/mcleland147/sfia-workspace/compare/06df78312afbabace0d475092601ad585927c8ea...85647617041d7e1b88b6a6ee283dd2721d76c37a

## 2. Corrections

E-ANO-008 :
- `chunkTexts` redécoupe tout fragment supérieur à 2000 caractères.
- Persistance relit `project_id` courant sous FOR UPDATE.

E-ANO-009 :
- Suppression individuelle verrouille la source avant purge.
- Suppression d'espace verrouille les sources du périmètre.
- Transfert SAS→projet verrouille les sources avant mise à jour.
- Persistance refuse une `extraction_version` obsolète.

## 3. Preuves

CI `npm run ci:qualify` : 50/50, build, navigateur 2/2, LOCAL_CI_QUALIFICATION_COMPLETE.
Tests ciblés : fragment unique > 2000 ; transfert pendant indexation ; suppression pendant embed suspendu ; retry pendant embed suspendu.
Fake embeddings : oui. Fournisseur REAL : NOT RUN.
LIVE Nora : NOT RUN.

## 4. Runtime

DEV `:3100` build `4CePFBujp5F3Qh1-79GV6`, schéma 035, worker `sfia-next-extraction` network none.
RECETTE `:3200` build `lBxfx0HHggDQQXJCL34h-`, worktree `sfia-wt-recette-856476170`, schéma 035, worker `sfia-next-extraction-recette` network none, EGRESS_BLOCKED.
Sauvegarde RECETTE : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e1-20261227T235224Z.dump`
SHA-256 : `3afd261b64b6c45574287741287c78242d4627bf8b496fc05920e6a31288e11f`
Compteurs avant/après : projects 35, preparations 206, documents 132, messages 1263.
Rollback : restaurer le dump, relancer worktree `sfia-wt-recette-f54069d32` build `N89uatYhPfyfysTE5FbWT`.

## 5. Fichiers créés

Aucun fichier créé.

## 6. Diff complet depuis 06df78312

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index caa44e3f8..9233a8c16 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — consolidation technique finale E1
+## ÉTAT COURANT — 28/12/2026 — consolidation résiduelle E1 et livraison RECETTE
+
+MACRO-LOT E1 NOT ACCEPTED. Découpage des fragments d'indexation, fencing transfert/suppression/version. CI 50/50. Livraison RECETTE du même candidat après gates. E1-REC NOT RUN. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation technique finale E1

 MACRO-LOT E1 NOT ACCEPTED. Correction E-ANO-008 recherche sémantique et E-ANO-009 purge des projections. CI 46/46. Restore opérationnel avec projections. RECETTE inchangée `N89uatYhPfyfysTE5FbWT`. E1-REC NOT RUN. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts
index e365969d2..4e403d57b 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts
@@ -41,17 +41,27 @@ export type ImportedSourceEmbedder = {
   embed: (text: string) => Promise<number[] | null>;
 };

+function splitOversized(piece: string): string[] {
+  if (piece.length <= CHUNK_CHARS) return [piece];
+  const parts: string[] = [];
+  for (let offset = 0; offset < piece.length; offset += CHUNK_CHARS) {
+    parts.push(piece.slice(offset, offset + CHUNK_CHARS));
+  }
+  return parts;
+}
+
 function chunkTexts(fragments: Array<{ contentText: string }>): string[] {
   const chunks: string[] = [];
   let current = "";
   for (const fragment of fragments) {
-    const piece = fragment.contentText ?? "";
-    if (!piece) continue;
-    if (current && current.length + piece.length + 1 > CHUNK_CHARS) {
-      chunks.push(current);
-      current = piece;
-    } else {
-      current = current ? `${current}\n${piece}` : piece;
+    for (const piece of splitOversized(fragment.contentText ?? "")) {
+      if (!piece) continue;
+      if (current && current.length + piece.length + 1 > CHUNK_CHARS) {
+        chunks.push(current);
+        current = piece;
+      } else {
+        current = current ? `${current}\n${piece}` : piece;
+      }
     }
   }
   if (current) chunks.push(current);
@@ -190,6 +200,7 @@ export async function indexImportedSource(
 ) {
   const source = await sourceIsAdmissible(sourceId);
   if (!source) return { ok: false, reason: "NOT_ADMISSIBLE", chunks: 0 };
+  const startedVersion = source.extractionVersion;
   const fragments = await db
     .select()
     .from(importedSourceFragments)
@@ -215,14 +226,9 @@ export async function indexImportedSource(
     }
     const fingerprint = contentFingerprint(`${source.contentSha256}:${text}`);
     const id = `${source.preparationId}:${source.id}:${fingerprint}:${DERIVED_EMBEDDING_MODEL}`;
-    const indexRef = makeIndexRef({
-      projectId: source.projectId ?? source.preparationId,
-      sourceId: source.id,
-      contentFingerprint: fingerprint,
-    });
     const persisted = await sql.begin(async (tx) => {
       const locked = await tx`
-        SELECT id, status, content_sha256, extraction_version
+        SELECT id, status, content_sha256, extraction_version, project_id, preparation_id, owner_pilot_id
         FROM imported_sources
         WHERE id = ${source.id}
         FOR UPDATE
@@ -230,17 +236,26 @@ export async function indexImportedSource(
       if (!locked[0]) return false;
       if (locked[0].status !== "AVAILABLE" && locked[0].status !== "PARTIAL") return false;
       if (String(locked[0].content_sha256) !== source.contentSha256) return false;
+      if (Number(locked[0].extraction_version) !== startedVersion) return false;
+      if (String(locked[0].preparation_id) !== source.preparationId) return false;
+      if (String(locked[0].owner_pilot_id) !== source.ownerPilotId) return false;
       const deleted = await tx`
         SELECT source_id FROM imported_source_deletions WHERE source_id = ${source.id}
       `;
       if (deleted[0]) return false;
+      const currentProjectId = (locked[0].project_id as string | null) ?? null;
+      const indexRef = makeIndexRef({
+        projectId: currentProjectId ?? source.preparationId,
+        sourceId: source.id,
+        contentFingerprint: fingerprint,
+      });
       await tx`
         INSERT INTO derived_embedding_chunks (
           id, project_id, preparation_id, owner_pilot_id,
           source_id, source_kind, content_fingerprint, model, dims,
           vector_json, text_excerpt, revoked, deleted, version_label, index_ref, updated_at
         ) VALUES (
-          ${id}, ${source.projectId}, ${source.preparationId}, ${source.ownerPilotId},
+          ${id}, ${currentProjectId}, ${source.preparationId}, ${source.ownerPilotId},
           ${source.id}, 'imported_source', ${fingerprint}, ${DERIVED_EMBEDDING_MODEL}, ${vector.length},
           ${JSON.stringify(vector)}::jsonb, ${text.slice(0, 480)}, false, false,
           ${source.contentSha256}, ${indexRef}, now()
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
index 154fc1cd5..b41650803 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
@@ -780,6 +780,13 @@ export async function deleteImportedSource(pilotId: string, preparationId: strin
     deletedAt: deletedAt.toISOString(),
   });
   await db.transaction(async (tx) => {
+    const locked = await tx
+      .select({ id: importedSources.id })
+      .from(importedSources)
+      .where(eq(importedSources.id, source.id))
+      .for("update")
+      .limit(1);
+    if (!locked[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
     await tx
       .insert(importedSourceDeletions)
       .values({
diff --git a/projects/sfia-studio-next/web/src/domains/preparation/create-project.ts b/projects/sfia-studio-next/web/src/domains/preparation/create-project.ts
index bd48bd880..354a5c3ab 100644
--- a/projects/sfia-studio-next/web/src/domains/preparation/create-project.ts
+++ b/projects/sfia-studio-next/web/src/domains/preparation/create-project.ts
@@ -245,6 +245,11 @@ export async function createProjectCommand(input: CreateProjectInput): Promise<C
         .set({ projectId })
         .where(eq(documents.preparationId, input.preparationId));
       const { importedSources } = await import("@/db/schema");
+      await tx.execute(sql`
+        SELECT id FROM imported_sources
+        WHERE preparation_id = ${input.preparationId}
+        FOR UPDATE
+      `);
       await tx
         .update(importedSources)
         .set({ projectId, updatedAt: now })
diff --git a/projects/sfia-studio-next/web/src/domains/preparation/delete-owned-space.ts b/projects/sfia-studio-next/web/src/domains/preparation/delete-owned-space.ts
index fd736f004..5b18ce30a 100644
--- a/projects/sfia-studio-next/web/src/domains/preparation/delete-owned-space.ts
+++ b/projects/sfia-studio-next/web/src/domains/preparation/delete-owned-space.ts
@@ -216,6 +216,7 @@ export async function deleteOwnedSpace(
         SELECT id, owner_pilot_id, preparation_id, content_sha256, origin_upload_id
         FROM imported_sources
         WHERE preparation_id = ANY(${scope}) OR project_id = ${projectId}
+        FOR UPDATE
       `;
       const { appendDeletionLedger } = await import("@/domains/imported-sources/deletion-ledger");
       for (const row of doomed) {
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
index 9b0d0e51a..901eb0926 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
@@ -208,6 +208,151 @@ describe("imported sources", () => {
     );
   });

+  it("splits a single oversized fragment and keeps the tail indexable", async () => {
+    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
+    const owner = await pilot("Pilote borne");
+    const preparation = await openOrCreatePreparation(owner);
+    const body = `${"b".repeat(2_400)}TAILTOKEN`;
+    const admitted = await admitFiles(owner, preparation.id, [{ name: "long-line.txt", body }]);
+    await drainImportedSourceJobs();
+    const { indexImportedSource, searchImportedSources } = await import(
+      "@/domains/imported-sources/cognitive-index"
+    );
+    const seen: number[] = [];
+    const indexed = await indexImportedSource(admitted.ids[0]!, {
+      embedder: {
+        embed: async (text: string) => {
+          seen.push(text.length);
+          return text.includes("TAILTOKEN") ? [1, 0, 0] : [0, 1, 0];
+        },
+      },
+    });
+    expect(indexed.ok).toBe(true);
+    expect(seen.length).toBeGreaterThan(1);
+    expect(seen.every((size) => size <= 2_000)).toBe(true);
+    const hits = await searchImportedSources({
+      pilotId: owner,
+      preparationId: preparation.id,
+      query: "TAILTOKEN",
+    });
+    expect(hits.some((hit) => hit.id === admitted.ids[0])).toBe(true);
+  });
+
+  it("persists the current project attachment after a transfer during indexing", async () => {
+    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
+    const owner = await pilot("Pilote transfert");
+    const preparation = await openOrCreatePreparation(owner);
+    const admitted = await admitFiles(owner, preparation.id, [{ name: "xfer.txt", body: "contenu transfert" }]);
+    await drainImportedSourceJobs();
+    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
+    let release: () => void = () => undefined;
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    let entered = false;
+    const indexing = indexImportedSource(admitted.ids[0]!, {
+      embedder: {
+        embed: async () => {
+          entered = true;
+          await gate;
+          return [1, 0, 0];
+        },
+      },
+    });
+    while (!entered) await new Promise((resolve) => setTimeout(resolve, 10));
+    const projectName = `E1 transfert ${owner.slice(-6)}`;
+    const { updatePreview } = await import("@/domains/preparation/service");
+    await updatePreview(owner, preparation.id, projectName, "transfert sas");
+    const { createProjectCommand } = await import("@/domains/preparation/create-project");
+    const { preparations } = await import("@/db/schema");
+    const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
+    const created = await createProjectCommand({
+      pilotId: owner,
+      preparationId: preparation.id,
+      expectedCreationRevision: refreshed?.creationRevision ?? 1,
+      projectName,
+      previewSummary: "transfert sas",
+      idempotencyKey: newId("cmd"),
+    });
+    expect(created.status === "CREATED" || created.status === "ALREADY_CREATED").toBe(true);
+    release();
+    const indexed = await indexing;
+    expect(indexed.ok).toBe(true);
+    const { sql } = await import("@/db/client");
+    const rows = await sql`
+      SELECT project_id FROM derived_embedding_chunks
+      WHERE source_id = ${admitted.ids[0]!} AND source_kind = 'imported_source'
+    `;
+    expect(rows.length).toBeGreaterThan(0);
+    expect(rows.every((row) => row.project_id && row.project_id === (created as { projectId: string }).projectId)).toBe(
+      true,
+    );
+  });
+
+  it("does not persist a projection after concurrent delete during embedding", async () => {
+    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
+    const owner = await pilot("Pilote concurrence");
+    const preparation = await openOrCreatePreparation(owner);
+    const admitted = await admitFiles(owner, preparation.id, [{ name: "race.txt", body: "contenu concurrent" }]);
+    await drainImportedSourceJobs();
+    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
+    let release: () => void = () => undefined;
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    let entered = false;
+    const indexing = indexImportedSource(admitted.ids[0]!, {
+      embedder: {
+        embed: async () => {
+          entered = true;
+          await gate;
+          return [0, 1, 0];
+        },
+      },
+    });
+    while (!entered) await new Promise((resolve) => setTimeout(resolve, 10));
+    await deleteImportedSource(owner, preparation.id, admitted.ids[0]!);
+    release();
+    const indexed = await indexing;
+    expect(indexed.ok).toBe(false);
+    const { sql } = await import("@/db/client");
+    const rows = await sql`
+      SELECT count(*)::int AS n FROM derived_embedding_chunks
+      WHERE source_id = ${admitted.ids[0]!} AND source_kind = 'imported_source'
+    `;
+    expect(Number(rows[0]?.n ?? 0)).toBe(0);
+  });
+
+  it("refuses to persist a projection from an obsolete extraction version", async () => {
+    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
+    const owner = await pilot("Pilote version");
+    const preparation = await openOrCreatePreparation(owner);
+    const admitted = await admitFiles(owner, preparation.id, [{ name: "ver.txt", body: "contenu version" }]);
+    await drainImportedSourceJobs();
+    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
+    let release: () => void = () => undefined;
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    let entered = false;
+    const indexing = indexImportedSource(admitted.ids[0]!, {
+      embedder: {
+        embed: async () => {
+          entered = true;
+          await gate;
+          return [1, 1, 0];
+        },
+      },
+    });
+    while (!entered) await new Promise((resolve) => setTimeout(resolve, 10));
+    const { retryImportedSourceExtraction } = await import("@/domains/imported-sources/service");
+    await retryImportedSourceExtraction(owner, preparation.id, admitted.ids[0]!);
+    release();
+    const indexed = await indexing;
+    expect(indexed.ok).toBe(false);
+    expect(indexed.reason).toBe("FENCED");
+  });
+
   it("does not recreate a projection after delete even if indexing finishes late", async () => {
     process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
     const owner = await pilot("Pilote fence");
```

## 7. Réserves

E1-REC-01 à E1-REC-08 : NOT RUN.
Embeddings fournisseur REAL : UNVERIFIED.
E1 NOT ACCEPTED.

MACRO-LOTS A–D INTEGRATED WITH EXISTING CARRIED RESERVES.
E1-A NOT ACCEPTED.
E1-B NOT ACCEPTED.
E1 NOT ACCEPTED.
E1-REC-01 TO E1-REC-08 NOT RUN.
E2 NOT STARTED.
E3 NOT STARTED.
E4 NOT STARTED.
MACRO-LOT E NOT ACCEPTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.
