# Review Pack FULL — consolidation du candidat ML5 macro-lot A

- Date : 2026-12-23 10:26 Europe/Paris
- Cycle : C08 Delivery, qualification intégrée
- Profil : Critical
- Mandat : Morris, 23/12/2026, consolidation corrective, qualification DEV, publication Git
- Review : FULL / required / publish-in-cycle
- Verdict proposé : READY FOR INDEPENDENT REVIEW — DEV CANDIDATE PUBLISHED — WITH CARRIED RESERVES

## Git avant

- Branche : `fix/next-ml5-consolidation-a`
- HEAD : `7aee81c2fe7a0c767d6cf650558517c439e09168`
- Base documentaire : `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b`
- main : `a0f13d4ed805bed14b976f136f99fcaa4e52e417`
- Branche technique absente du remote
- Handoff précédent : `6969c36c010cd6b4a4a035515ebcf08d3ddb53db`, blob `c41a4ab88ce79fe82ef7aa74e32ad96b6772355e`
- Working tree : seulement `.tmp-sfia-review/`

## Git après

- HEAD local et distant : `8697521db480097a4f83132ddf7cc47276fe67d0`
- Arbre : `40882c1401e66f61a38f1c93b667843cee4c88ab`
- Arbre web : `6279a9b5d330dd8bd311a34fcc97dffba9417afa`
- `7aee81c2` reste ancêtre
- Push normal, pas de force
- Commits depuis main : `5f80c58e5`, `7aee81c2f`, `8697521db`
- Commit : https://github.com/mcleland147/sfia-workspace/commit/8697521db480097a4f83132ddf7cc47276fe67d0
- Comparaison depuis 7aee81c2 : https://github.com/mcleland147/sfia-workspace/compare/7aee81c2fe7a0c767d6cf650558517c439e09168...8697521db480097a4f83132ddf7cc47276fe67d0
- Comparaison depuis main : https://github.com/mcleland147/sfia-workspace/compare/a0f13d4ed805bed14b976f136f99fcaa4e52e417...8697521db480097a4f83132ddf7cc47276fe67d0
- CI distante : `gh run list --branch fix/next-ml5-consolidation-a` n'a retourné aucun run. Aucune PR créée.

## Sources consultées

Handoff précédent, code du candidat, tests C4 et e2e, `parseBilan`, qualification locale, ENV-01. Les synthèses précédentes n'ont pas prévalu sur le code.

## Diagnostic

### ATLAS-019
La revue est confirmée. Dans `7aee81c2`, le `else if` des déclarations invalides reprenait la même condition que le `if` externe, donc une déclaration exclusivement invalide n'était pas enregistrée. Deux lecteurs de fences coexistaient.
Correction : `parseDeclaredGitPieces` est le seul lecteur. `parseMinimalGitPieces` n'en retient que les SHA complets. La collecte traite toute déclaration lisible. Un SHA incomplet ou invalide est enregistré `rejected`, `commitSha` nul, motif `COMMIT_SHA_INCOMPLETE` ou `COMMIT_SHA_INVALID`. Le SHA n'est pas réparé. Un dépôt différent reste `MANDATE_REPOSITORY_MISMATCH`. Un rapport rejeté ou restreint n'est pas parsé.
La découverte distingue les chemins attestés (`productionPaths`) des déclarations non vérifiées (`declaredUnverified`). La lecture d'une pièce non attestée ne lit pas Git.
Réserve historique maintenue : RECETTE Atlas reste à deux pièces attestées sur trois. Aucune recollecte.

### ATLAS-023
Le filtre précédent reconnaissait le bilan par le préfixe textuel et la limite par son libellé.
Correction : `parseBilan` du propriétaire. La limite n'est écartée de la consultation courante que si la provenance est `nora` / `nora_analysis` / `limited`, que `sourceId` est la tentative, et que la phrase enregistrée correspond à cette tentative. Un libellé seul ne masque rien. Une autre réserve de la même tentative reste. `canonicalBilanRecorded` n'est pas une analyse structurée et n'est pas annulé par une restriction de lecture. Aucune ligne historique supprimée. Une requête groupée, pas de N+1 par acquis.

### Qualification
Répertoire `.tmp-sfia-review/continuous-integration` créé avant `npm run ci:qualify`. `snapshot.txt` écrit. CI exit 0, 37/37, schéma 033, 2 browser CI.
Six échecs rejoués sur un worktree détaché de `7aee81c2` non modifié : mêmes six échecs, mêmes messages. Ils ne touchent pas les fichiers de cette consolidation. Ils restent des échecs, pas une preuve de non-régression publication.
Helper e2e : il attendait le texte `deterministic-fixture`, absent de la réponse visible. Assertion remplacée par le marqueur rendu `fixture FAKE, not LIVE`, sans retirer l'interdiction LIVE. Un passage a ensuite échoué plus loin : BROWSER-01 attend « appliquée », la fixture restitue `status=APPLIED`. Les rejeux suivants ont vu le serveur e2e :3101 rester en chargement ou expirer. Les parcours nommés ne sont pas verts.

## DEV et RECETTE

- DEV :3100, build `jhjmcnzynZel13rELwVCe`, digest `6a441342dec4e282b220ae8c0ebe96300f261c56636ae37dc06f118369573cb1`
- Lien sans cycle visible ; trajectoire Equipéo 01–09
- Le build a précédé le commit documentaire ; le code web servi est celui du commit
- RECETTE :3200, build `ROlTvDnF_ksiq3gmUVQwK`, worktree `sfia-wt-recette-d46037e09`, inchangée

## Tests

- tsc CI : PASS
- unitaires parseur, découverte, bilan draft, consolidation A : PASS
- C4 : pièce valide et pièce à SHA incomplet, y compris déclaration exclusivement invalide : PASS
- journal-d4 19, turn-identity 2, atlas-007 unitaire 14, knowledge-activity unitaire 3, journal-decision 12 : PASS
- six échecs : publication-nora-cloture 2, publication-target-post-uat 1, realization-continuity-corrective 3, identiques sur `7aee81c2`
- CI locale : PASS
- Playwright nommé : non PASS

## Réserves conservées

ATLAS-005, ATLAS-011, ATLAS-018, LIVE/REAL, inventaire RECETTE 2/3, six échecs d'intégration préexistants, Playwright nommé non vert, réception Morris non réalisée.
ATLAS-020 et 021 non rouverts.
Aucune clôture d'anomalie.

## Diff depuis 7aee81c2

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index fdecdb2fd..8d608e645 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 23/12/2026 — Macro-lot A candidat local
+## ÉTAT COURANT — 23/12/2026 — Consolidation du candidat A
+
+delivery_id ML5-CONSOLIDATION-A-REQUAL-20261223. Ascendance `7aee81c2` conservée. Lecteur unique des pièces Git ; déclaration à SHA invalide non attestée ; bilan apprécié par `parseBilan` et provenance. CI locale :5436 PASS. DEV reconstruit. RECETTE non relivrée. Réserves : inventaire historique 2/3, V2 non réconciliée, LIVE/REAL, six échecs d'intégration préexistants, Playwright nommé non vert. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — Macro-lot A candidat local

 delivery_id ML5-CONSOLIDATION-A-20261223. Base `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b` sur `fix/next-ml5-consolidation-a`. Correctifs candidats de conduite et de restitution : numérotation de trajectoire, défilement de comparaison, titre de mandat de publication, limite d'analyse contredite par un bilan, production déclarée à SHA incomplet. CI locale :5436 complète. DEV :3100 build `c7gSOe4tQLAsuseUAIkY3`. RECETTE non relivrée. Réserves : réconciliation Atlas V2 non écrite, inventaire historique non recollecté, LIVE/REAL à la réception Morris, six échecs d'intégration préexistants, parcours Playwright nommés en échec préexistant. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 326e355c6..c588666eb 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 23/12/2026 — macro-lot A candidat local
+## Checkpoint courant — 23/12/2026 — consolidation du candidat A
+
+**CANDIDAT DEV — PUBLICATION DE BRANCHE AUTORISÉE — RECETTE NON RELIVRÉE.** Consolidation de `7aee81c2` : un seul lecteur de pièces Git ; une déclaration à SHA invalide reste visible et non attestée ; la limite d'absence d'analyse n'est retirée de la consultation courante que si la provenance désigne la tentative et que `parseBilan` reconnaît le bilan. CI locale :5436 PASS, schéma 033, 37 tests, 2 parcours CI. Six échecs d'intégration reproduits à l'identique sur `7aee81c2` non modifié. Parcours Playwright nommés non verts : un passage a franchi le helper fixture puis BROWSER-01 a reçu `status=APPLIED` au lieu de « appliquée » ; les rejeux suivants ont vu le serveur e2e rester en chargement. DEV reconstruit. RECETTE inchangée. Réception Morris non réalisée. ML5 OPEN. R5 IN PROGRESS. NO RELEASE. NOT ADOPTED.
+
+## Checkpoint précédent — 23/12/2026 — macro-lot A candidat local

 **CANDIDAT LOCAL — NON POUSSÉ — RECETTE NON RELIVRÉE.** N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 5252d738a..8b40c3b8b 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,16 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 23/12/2026 — macro-lot A candidat local
+## Checkpoint courant — 23/12/2026 — consolidation du candidat A
+
+**CONSOLIDATION CANDIDATE — RÉCEPTION MORRIS NON RÉALISÉE.** Les statuts du registre restent ceux du cadrage.
+
+| Point | Implémenté | Testé | Observé | Réserve |
+|---|---|---|---|---|
+| ATLAS-019 | Un lecteur de fences ; pièce invalide conservée rejetée, SHA non réparé | Unitaires parseur ; C4 mixte et exclusivement invalide | Collecte scriptée | RECETTE historique toujours 2/3 attestées, sans recollecte |
+| ATLAS-023 | Bilan reconnu par `parseBilan` ; limite masquée seulement avec provenance de tentative | Unitaires de provenance ; `parseBilan` refuse un préfixe seul | Consultation courante | Lignes historiques conservées ; PG croisé Pilote non rejoué exhaustivement |
+| Qualification | Répertoire de preuves CI créé | CI locale PASS ; six échecs identiques sur `7aee81c2` | DEV reconstruit | Playwright nommé non vert |
+
+## Checkpoint précédent — 23/12/2026 — macro-lot A candidat local

 **CANDIDAT LOCAL — NON POUSSÉ.** Les statuts du registre ci-dessous restent ceux du cadrage. Ce checkpoint ne clôture aucune anomalie.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 23199b716..cd735bcf8 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 23/12/2026 — macro-lot A candidat local
+## ÉTAT COURANT — 23/12/2026 — consolidation du candidat A
+
+**IMPLÉMENTÉ ET TESTÉ AU PÉRIMÈTRE DÉTERMINISTE — COMPORTEMENT NAVIGATEUR DEV PARTIEL — RÉCEPTION MORRIS NON RÉALISÉE.** ATLAS-019 : collecte C4 conserve une pièce à SHA incomplet avec `COMMIT_SHA_INCOMPLETE`, sans lire Git ni réparer le SHA ; l'inventaire RECETTE historique reste 2 pièces attestées sur 3. ATLAS-023 : `parseBilan` du propriétaire, provenance de tentative, pas de déduction d'analyse structurée. CI locale PASS. Six échecs d'intégration identiques sur `7aee81c2`. Playwright nommé non qualifié vert. Réserves ATLAS-005/011/018 et LIVE/REAL conservées. RECETTE non relivrée.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — macro-lot A candidat local

 **CANDIDAT LOCAL — NON POUSSÉ — RECETTE NON RELIVRÉE.** ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index a8ffe0ec0..cdf090e70 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -55,6 +55,8 @@ export type RealizationContinuityContext = {
   observedSnapshotRef: string | null;
   analysisAvailable: boolean;
   bilanAvailable: boolean;
+  /** Owner record of a canonical bilan. Not a structured Nora analysis, and not a readability grant. */
+  canonicalBilanRecorded: boolean;
   bilanFingerprint: string | null;
   bilanStateFingerprint: string | null;
   referenceLines: string[];
@@ -203,6 +205,7 @@ export async function resolveRealizationContinuityContext(input: {
     snapshotRef: requalified ? observed : currentSnapshot,
     observedSnapshotRef: observed,
     analysisAvailable: Boolean(analysis),
+    canonicalBilanRecorded: await canonicalBilanRecorded(input),
     ...(await canonicalBilanAvailability(input)),
     referenceLines:
       status === "authorized"
@@ -438,6 +441,15 @@ async function canonicalBilanAvailability(input: {
   return readRealizationBilanAvailability(input);
 }

+async function canonicalBilanRecorded(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<boolean> {
+  const { isCanonicalBilanRecorded } = await import("@/domains/proofs/realization-bilan");
+  return isCanonicalBilanRecorded(input);
+}
+
 function empty(
   attemptId: string,
   status: RealizationContinuityStatus,
@@ -456,6 +468,7 @@ function empty(
     observedSnapshotRef,
     analysisAvailable: false,
     bilanAvailable: false,
+    canonicalBilanRecorded: false,
     bilanFingerprint: null,
     bilanStateFingerprint: null,
     referenceLines: [],
@@ -550,7 +563,7 @@ export async function capitalizeResolvedRealization(input: {
     kind: "FACT" | "HYPOTHESIS" | "RECOMMENDATION" | "LIMIT";
     epistemic: "established" | "hypothesized" | "recommended" | "limited";
   }> = [];
-  if (!input.context.analysisAvailable && !input.context.bilanAvailable) {
+  if (!input.context.analysisAvailable && !input.context.canonicalBilanRecorded) {
     items.push({
       statement: `Analyse Nora absente pour la tentative ${input.context.attemptId}.`,
       kind: "LIMIT",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index 623d68eb5..f11bf9d61 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -16,7 +16,7 @@ import {
   type D8EvidenceScope,
 } from "@/domains/proofs/d8-evidence-read";
 import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
-import { parseDeclaredGitPieces } from "@/domains/execution/restitution-format";
+import { declaredCommitGap, parseDeclaredGitPieces } from "@/domains/execution/restitution-format";
 import {
   chargeReturnedPayload,
   consumeConsultationCall,
@@ -35,13 +35,24 @@ const NOT_CONFORMANCE =

 type ListedAttempt = Awaited<ReturnType<typeof listCursorAttempts>>[number];

-/** Declared production whose commit is not a full SHA. The path is kept; the commit is not repaired. */
-function incompleteDeclaredProductionPaths(row: ListedAttempt): string[] {
+/** Declared production that the owner could not attest. The commit is not repaired. */
+function declaredUnverifiedProductions(row: ListedAttempt): Array<{ path: string; reason: string }> {
+  const stored = (row.live.tripleRestitution?.productionRefs ?? [])
+    .filter((item) => item.path && (item.availability === "rejected" || !item.commitSha))
+    .map((item) => ({ path: item.path, reason: item.reason ?? "COMMIT_SHA_INVALID" }));
   const text = row.live.sdkOriginalReport?.originalText ?? "";
-  if (!text.trim() || row.live.sdkOriginalReport?.secretRestricted) return [];
-  return parseDeclaredGitPieces(text)
+  if (!text.trim() || row.live.sdkOriginalReport?.secretRestricted) return stored;
+  const declared = parseDeclaredGitPieces(text)
     .filter((piece) => piece.role === "production" && !piece.commit)
-    .map((piece) => piece.path);
+    .map((piece) => ({
+      path: piece.path,
+      reason: piece.path.includes("..") ? "PATH_UNSAFE" : declaredCommitGap(piece.declaredCommit) ?? "COMMIT_SHA_INVALID",
+    }));
+  const merged = [...stored];
+  for (const item of declared) {
+    if (!merged.some((seen) => seen.path === item.path)) merged.push(item);
+  }
+  return merged;
 }

 export function realizationDiscoveryItem(row: ListedAttempt) {
@@ -53,10 +64,12 @@ export function realizationDiscoveryItem(row: ListedAttempt) {
       item.reason !== "SDK_NATIVE_REFERENCE" &&
       Boolean(item.path?.trim()),
   );
-  const productionPaths = productions.map((item) => item.path);
-  for (const path of incompleteDeclaredProductionPaths(row)) {
-    if (!productionPaths.includes(path)) productionPaths.push(path);
-  }
+  const productionPaths = productions
+    .filter((item) => Boolean(item.commitSha?.trim()) && item.availability !== "rejected")
+    .map((item) => item.path);
+  const declaredUnverified = declaredUnverifiedProductions(row).filter(
+    (item) => !productionPaths.includes(item.path),
+  );
   return {
     attemptId: row.attemptId,
     status: row.status,
@@ -69,6 +82,7 @@ export function realizationDiscoveryItem(row: ListedAttempt) {
     sdkReportAvailable: Boolean(row.live.sdkOriginalReport?.originalText?.trim()) || triple?.sdk?.availability === "accessible" || triple?.sdk?.availability === "received",
     reviewHandoffAvailable: Boolean(triple?.handoffMarkdown?.trim()) || triple?.handoff?.availability === "accessible" || triple?.handoff?.availability === "received",
     productionPaths,
+    declaredUnverified,
     updatedAt: row.updatedAt,
     distinction: NOT_CONFORMANCE,
   };
@@ -164,18 +178,20 @@ export async function readRecordedRealization(input: {
   if (
     input.part === "production" &&
     input.path &&
-    incompleteDeclaredProductionPaths(row).includes(input.path) &&
+    declaredUnverifiedProductions(row).some((item) => item.path === input.path) &&
     !(row.live.tripleRestitution?.productionRefs ?? []).some((ref) => ref.path === input.path && ref.commitSha)
   ) {
     if (!consumeConsultationCall(input.budget)) {
       return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
     }
+    const unverified = declaredUnverifiedProductions(row).find((item) => item.path === input.path);
     return chargeReturnedPayload(input.budget, {
       found: true,
       attemptId: row.attemptId,
       coverage: "NOT_FOUND" as const,
-      reason: "COMMIT_SHA_INCOMPLETE",
+      reason: unverified?.reason ?? "COMMIT_SHA_INVALID",
       path: input.path,
+      consulted: false,
       distinction: NOT_CONFORMANCE,
     });
   }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index fbdb4eb97..630363887 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -191,20 +191,16 @@ export type MinimalGitPiece = {
   role: "review-handoff" | "production";
 };

-/** Exact fence. No reading of surrounding prose or of the path. */
+/** Exact fence. No reading of surrounding prose or of the path. Attested pieces only. */
 export function parseMinimalGitPieces(text: string): MinimalGitPiece[] {
-  const pieces: MinimalGitPiece[] = [];
-  const fence = /```sfia-git-piece\r?\n([\s\S]*?)```/g;
-  for (const match of text.matchAll(fence)) {
-    const body = match[1] ?? "";
-    const repository = body.match(/^repository:\s*(\S+)\s*$/m)?.[1] ?? "";
-    const commit = body.match(/^commit:\s*([0-9a-f]{40})\s*$/im)?.[1]?.toLowerCase() ?? "";
-    const path = body.match(/^path:\s*(\S+)\s*$/m)?.[1] ?? "";
-    const role = body.match(/^role:\s*(\S+)\s*$/m)?.[1] === "review-handoff" ? "review-handoff" : "production";
-    if (!repository || !commit || !path || path.includes("..")) continue;
-    pieces.push({ repository, commit, path, role });
-  }
-  return pieces;
+  return parseDeclaredGitPieces(text)
+    .filter((piece): piece is DeclaredGitPiece & { commit: string } => Boolean(piece.commit) && !piece.path.includes(".."))
+    .map((piece) => ({
+      repository: piece.repository,
+      commit: piece.commit,
+      path: piece.path,
+      role: piece.role,
+    }));
 }

 export type DeclaredGitPiece = {
@@ -215,9 +211,18 @@ export type DeclaredGitPiece = {
   role: "review-handoff" | "production";
 };

+/** Why a declared commit cannot attest a Git piece. A valid SHA returns null. */
+export function declaredCommitGap(declaredCommit: string): "COMMIT_SHA_INCOMPLETE" | "COMMIT_SHA_INVALID" | null {
+  const value = declaredCommit.trim();
+  if (SHA40.test(value)) return null;
+  if (/^[0-9a-f]+$/i.test(value)) return "COMMIT_SHA_INCOMPLETE";
+  return "COMMIT_SHA_INVALID";
+}
+
 /**
- * Keeps a declared piece whose commit is not a full SHA.
- * The path stays visible. The incomplete commit is not repaired from a sibling piece.
+ * Single reader of sfia-git-piece fences.
+ * A declared piece stays visible when its commit cannot be attested.
+ * The commit is never repaired from a sibling piece.
  */
 export function parseDeclaredGitPieces(text: string): DeclaredGitPiece[] {
   const pieces: DeclaredGitPiece[] = [];
@@ -228,7 +233,7 @@ export function parseDeclaredGitPieces(text: string): DeclaredGitPiece[] {
     const declaredCommit = body.match(/^commit:\s*(\S+)\s*$/im)?.[1] ?? "";
     const path = body.match(/^path:\s*(\S+)\s*$/m)?.[1] ?? "";
     const role = body.match(/^role:\s*(\S+)\s*$/m)?.[1] === "review-handoff" ? "review-handoff" : "production";
-    if (!repository || !declaredCommit || !path || path.includes("..")) continue;
+    if (!repository || !declaredCommit || !path) continue;
     const commit = SHA40.test(declaredCommit) ? declaredCommit.toLowerCase() : null;
     pieces.push({ repository, commit, declaredCommit, path, role });
   }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index cfcef777b..6ca8d45a8 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -27,6 +27,7 @@ import {
   canonicalGitHubRepository,
   readHandoffIdentity,
   validateManifestText,
+  declaredCommitGap,
   parseDeclaredGitPieces,
   parseMinimalGitPieces,
   validateSdkReportText,
@@ -734,8 +735,9 @@ export async function collectTripleRestitution(input: {
   const reportRejected = sdk.availability === "rejected" || sdk.availability === "incoherent";
   const priorRefs = prior?.productionRefs ?? [];
   if (original?.originalText && !original.secretRestricted && !reportRejected) {
+    const declaredPieces = parseDeclaredGitPieces(original.originalText);
     const pieces = parseMinimalGitPieces(original.originalText);
-    if (pieces.length > 0) {
+    if (declaredPieces.length > 0) {
       const sources = await listProjectGitSources(input.pilotId, input.projectId);
       const seeded: NonNullable<TripleRestitution["productionRefs"]> = [...productionRefs];
       for (const earlier of priorRefs) {
@@ -915,16 +917,18 @@ export async function collectTripleRestitution(input: {
               : "CONTENT_ACCESSIBLE_ATTRIBUTION_UNPROVEN",
         });
       }
-      for (const piece of parseDeclaredGitPieces(original.originalText)) {
+      for (const piece of declaredPieces) {
         if (piece.role === "review-handoff" || piece.commit) continue;
         const canonicalPiece = canonicalGitHubRepository(piece.repository).canonical;
-        if (nextRefs.some((item) => item.path === piece.path)) continue;
+        if (nextRefs.some((item) => item.path === piece.path && item.repository === canonicalPiece)) continue;
+        const pathReason = piece.path.includes("..") ? "PATH_UNSAFE" : null;
+        const repositoryMismatch = !mandateRepository || !canonicalPiece || canonicalPiece !== mandateRepository;
         nextRefs.push({
           path: piece.path,
           commitSha: null,
           repository: canonicalPiece,
           availability: "rejected",
-          reason: "COMMIT_SHA_INCOMPLETE",
+          reason: pathReason ?? (repositoryMismatch ? "MANDATE_REPOSITORY_MISMATCH" : declaredCommitGap(piece.declaredCommit)),
         });
       }
       productionRefs = nextRefs;
@@ -940,18 +944,6 @@ export async function collectTripleRestitution(input: {
         });
       }
     }
-  } else if (original?.originalText && !original.secretRestricted && !reportRejected) {
-    for (const piece of parseDeclaredGitPieces(original.originalText)) {
-      if (piece.role === "review-handoff" || piece.commit) continue;
-      if (productionRefs.some((item) => item.path === piece.path)) continue;
-      productionRefs.push({
-        path: piece.path,
-        commitSha: null,
-        repository: canonicalGitHubRepository(piece.repository).canonical,
-        availability: "rejected",
-        reason: "COMMIT_SHA_INCOMPLETE",
-      });
-    }
   }

   const triple: TripleRestitution = {
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
index 069cb990a..59757d68a 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
@@ -1144,22 +1144,62 @@ export async function searchJournalDecisions(
   };
 }

-const ABSENT_ANALYSIS = /^Analyse Nora absente pour la tentative (efx_[0-9a-f-]+)\.$/i;
+type AcquisProvenance = {
+  sourceKind?: string;
+  sourceId?: string;
+  contributionKind?: string;
+  epistemic?: string;
+};
+
+function readAcquisProvenance(raw: string | null | undefined): AcquisProvenance {
+  try {
+    const parsed = JSON.parse(raw || "{}") as AcquisProvenance;
+    return parsed && typeof parsed === "object" ? parsed : {};
+  } catch {
+    return {};
+  }
+}
+
+/** Owner sentence written for this attempt. The label alone never hides a reserve. */
+export function absenceLimitRecordedForAttempt(input: {
+  kind: string;
+  status: string;
+  statement: string;
+  provenanceJson?: string | null;
+}): string | null {
+  if (input.kind !== "LIMIT" || input.status !== "CURRENT") return null;
+  const provenance = readAcquisProvenance(input.provenanceJson);
+  const attemptId = provenance.sourceId?.trim() ?? "";
+  if (
+    provenance.sourceKind !== "nora" ||
+    provenance.contributionKind !== "nora_analysis" ||
+    provenance.epistemic !== "limited" ||
+    !attemptId.startsWith("efx_")
+  ) {
+    return null;
+  }
+  if (input.statement.trim() !== `Analyse Nora absente pour la tentative ${attemptId}.`) return null;
+  return attemptId;
+}

 /**
- * A CURRENT limit that says the Nora analysis is absent is no longer current
- * when the same attempt already holds a canonical bilan. The row stays.
+ * A CURRENT absence limit stays historical when the same attempt holds a canonical bilan.
+ * The row is not deleted. Other reserves stay visible. Scope is this pilot and project.
  */
-async function withoutContradictedAbsenceLimits<T extends { kind: string; status: string; statement: string }>(
+async function withoutContradictedAbsenceLimits<T extends {
+  kind: string;
+  status: string;
+  statement: string;
+  provenanceJson?: string | null;
+}>(
   pilotId: string,
   projectId: string,
   acquis: T[],
 ): Promise<T[]> {
   const attemptIds = [...new Set(
     acquis.flatMap((row) => {
-      if (row.kind !== "LIMIT" || row.status !== "CURRENT") return [];
-      const match = row.statement.trim().match(ABSENT_ANALYSIS);
-      return match?.[1] ? [match[1]] : [];
+      const attemptId = absenceLimitRecordedForAttempt(row);
+      return attemptId ? [attemptId] : [];
     }),
   )];
   if (attemptIds.length === 0) return acquis;
@@ -1174,15 +1214,14 @@ async function withoutContradictedAbsenceLimits<T extends { kind: string; status
       eq(realizationQualifications.pilotId, pilotId),
       inArray(realizationQualifications.attemptId, attemptIds),
     ));
+  const { parseBilan } = await import("@/domains/proofs/realization-bilan");
   const bilanAttempts = new Set(
-    rows
-      .filter((row) => row.markdown?.startsWith("nora-realization-bilan/v1\n"))
-      .map((row) => row.attemptId),
+    rows.filter((row) => parseBilan(row.markdown)).map((row) => row.attemptId),
   );
   if (bilanAttempts.size === 0) return acquis;
   return acquis.filter((row) => {
-    const match = row.statement.trim().match(ABSENT_ANALYSIS);
-    return !(row.kind === "LIMIT" && match?.[1] && bilanAttempts.has(match[1]));
+    const attemptId = absenceLimitRecordedForAttempt(row);
+    return !(attemptId && bilanAttempts.has(attemptId));
   });
 }

diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 815e00e34..8881bfa7d 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -461,6 +461,16 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
  * Does not call the content-returning read. A missing or non-canonical row stops
  * before access resolution and source walks. Fingerprints require the canonical JSON.
  */
+/** True when the owner row holds a canonical bilan. Restriction does not erase that record. */
+export async function isCanonicalBilanRecorded(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<boolean> {
+  const identity = await loadBilanIdentity(input);
+  return identity.present && Boolean(identity.bilan);
+}
+
 export async function readRealizationBilanAvailability(input: {
   pilotId: string;
   projectId: string;
diff --git a/projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts b/projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts
index 60faac2ee..fcd014ec8 100644
--- a/projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts
+++ b/projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts
@@ -99,8 +99,9 @@ test("an empty assistant keeps the activity history", async ({ page }) => {
     });
   });
   await page.goto(`/projects/${projectId}?surface=travail`);
+  await expect(page.getByText("Chargement du contexte projet")).toHaveCount(0, { timeout: 60_000 });
   const draft = page.getByTestId("thread-draft");
-  await expect(draft).toBeVisible({ timeout: 30_000 });
+  await expect(draft).toBeVisible({ timeout: 60_000 });
   await draft.evaluate((el) => {
     const field = el as HTMLTextAreaElement;
     field.disabled = false;
@@ -113,7 +114,7 @@ test("an empty assistant keeps the activity history", async ({ page }) => {
   });
   await page.getByTestId("thread-send").click({ force: true });
   const history = page.getByTestId("nora-activity-history");
-  await expect(history).toBeVisible();
+  await expect(history).toBeVisible({ timeout: 15_000 });
   await expect(page.getByTestId("nora-msg-assistant")).toHaveCount(0);
   await history.locator("summary").click();
   await expect(page.getByText("Capitalisation")).toBeVisible();
diff --git a/projects/sfia-studio-next/web/tests/e2e/helpers/g4-chat-first.ts b/projects/sfia-studio-next/web/tests/e2e/helpers/g4-chat-first.ts
index 74662f435..9e6566072 100644
--- a/projects/sfia-studio-next/web/tests/e2e/helpers/g4-chat-first.ts
+++ b/projects/sfia-studio-next/web/tests/e2e/helpers/g4-chat-first.ts
@@ -28,8 +28,8 @@ export async function sendPrepMessage(page: Page, text: string): Promise<void> {
     timeout: 30000,
   });
   await expect(page.getByText("openai-agents-sdk-live")).toHaveCount(0);
-  await expect(page.getByText("deterministic-fixture", { exact: false })).toBeVisible({
-    timeout: 30000,
+  await expect(page.getByText("fixture FAKE, not LIVE", { exact: false })).toBeVisible({
+    timeout: 90_000,
   });
   // Turn finished: draft cleared and busy released.
   await expect(draft).toHaveValue("", { timeout: 60000 });
diff --git a/projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts b/projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts
index 3005acc07..8dc13cbbd 100644
--- a/projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts
+++ b/projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts
@@ -138,7 +138,8 @@ test.describe("knowledge activity subject titles (DEV E2E)", () => {
       });
     });
     await page.goto(`/projects/${projectId}?surface=travail`);
-    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 60_000 });
+    await expect(page.locator('[data-unavailable-kind="loading"]')).toHaveCount(0, { timeout: 60_000 });
+    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 15_000 });
     await sendFixtureTurn(page, turnCommandId);
     const history = page.getByTestId("nora-activity-history");
     await expect(history).toBeVisible();
@@ -170,7 +171,8 @@ test.describe("knowledge activity subject titles (DEV E2E)", () => {
       });
     });
     await page.goto(`/projects/${projectId}?surface=travail`);
-    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 60_000 });
+    await expect(page.locator('[data-unavailable-kind="loading"]')).toHaveCount(0, { timeout: 60_000 });
+    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 15_000 });
     await sendFixtureTurn(page, turnCommandId);
     const history = page.getByTestId("nora-activity-history");
     await expect(history).toBeVisible();
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index 4d01627dc..833ff2c41 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -542,6 +542,51 @@ describe("C4 triple restitution", () => {
     expect(foreignLive.tripleRestitution?.productions.availability).not.toBe("publication_observed");
   });

+  it("keeps an invalid declared piece unverified and still attests a valid sibling", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const sha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/invalid-piece", {
+      "docs/note.md": "guide",
+    });
+    const valid = ["```sfia-git-piece", `repository: ${attached.repo.fullName}`, `commit: ${sha}`, "path: docs/note.md", "```"].join("\n");
+    const invalid = ["```sfia-git-piece", `repository: ${attached.repo.fullName}`, "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2", "path: docs/missing-sha.md", "```"].join("\n");
+    __setScriptedResultFactoryForTests(() => `Rapport.\n\n${valid}\n\n${invalid}`);
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
+    )[0]!;
+    const refs = (JSON.parse(row.resultJson) as CursorLiveProjection).tripleRestitution?.productionRefs ?? [];
+    expect(refs.find((item) => item.path === "docs/note.md")?.availability).toBe("accessible");
+    expect(refs.find((item) => item.path === "docs/note.md")?.commitSha).toBe(sha);
+    const unverified = refs.find((item) => item.path === "docs/missing-sha.md");
+    expect(unverified?.commitSha).toBeNull();
+    expect(unverified?.availability).toBe("rejected");
+    expect(unverified?.reason).toBe("COMMIT_SHA_INCOMPLETE");
+
+    const onlyAttached = await attachedProject();
+    const onlyInvalid = await readyContract(onlyAttached);
+    const onlyFence = ["```sfia-git-piece", `repository: ${onlyAttached.repo.fullName}`, "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2", "path: docs/missing-sha.md", "```"].join("\n");
+    __setScriptedResultFactoryForTests(() => `Rapport.\n\n${onlyFence}`);
+    await dispatchCursorExecution({
+      pilotId: onlyInvalid.seeded.pilotId,
+      projectId: onlyInvalid.seeded.projectId,
+      attemptId: onlyInvalid.attemptId,
+    });
+    const onlyRow = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, onlyInvalid.attemptId)).limit(1)
+    )[0]!;
+    const onlyRefs = (JSON.parse(onlyRow.resultJson) as CursorLiveProjection).tripleRestitution?.productionRefs ?? [];
+    expect(onlyRefs).toHaveLength(1);
+    expect(onlyRefs[0]?.path).toBe("docs/missing-sha.md");
+    expect(onlyRefs[0]?.commitSha).toBeNull();
+    expect(onlyRefs[0]?.reason).toBe("COMMIT_SHA_INCOMPLETE");
+    expect(onlyRefs[0]?.availability).toBe("rejected");
+  });
+
   it("collects a review handoff fence separately from a project deliverable", async () => {
     const attached = await attachedProject();
     const ready = await readyContract(attached);
diff --git a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
index 9577db2f6..840b65d6c 100644
--- a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
@@ -65,6 +65,7 @@ describe("realization bilan draft", () => {
       observedSnapshotRef: null,
       analysisAvailable: false,
       bilanAvailable: true,
+      canonicalBilanRecorded: true,
       bilanFingerprint: "b".repeat(64),
       bilanStateFingerprint: "c".repeat(64),
       referenceLines: references,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
index 966077a77..437fda9e0 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
@@ -8,7 +8,12 @@ import {
   decisionPresentation,
   publicationDecisionDisplayTitle,
 } from "@/domains/knowledge/journal-editorial";
-import { parseDeclaredGitPieces, parseMinimalGitPieces } from "@/domains/execution/restitution-format";
+import {
+  declaredCommitGap,
+  parseDeclaredGitPieces,
+  parseMinimalGitPieces,
+} from "@/domains/execution/restitution-format";
+import { absenceLimitRecordedForAttempt } from "@/domains/knowledge/journal";

 describe("ML5 consolidation A", () => {
   it("numbers closed, active and envisaged cycles on one continuous sequence", () => {
@@ -73,5 +78,53 @@ describe("ML5 consolidation A", () => {
     expect(declared[1]?.path).toBe(
       "atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
     );
+    expect(declaredCommitGap("928d4eedac33b9a48a9d2520374eec47a94d4e2")).toBe("COMMIT_SHA_INCOMPLETE");
+    expect(declaredCommitGap("not-a-sha")).toBe("COMMIT_SHA_INVALID");
+  });
+
+  it("keeps an exclusively invalid declaration visible without attesting it", () => {
+    const report = [
+      "```sfia-git-piece",
+      "repository: mcleland147/sfia-workspace",
+      "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2",
+      "path: atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
+      "```",
+    ].join("\n");
+    expect(parseMinimalGitPieces(report)).toEqual([]);
+    expect(parseDeclaredGitPieces(report)).toHaveLength(1);
+    expect(parseDeclaredGitPieces(report)[0]?.commit).toBeNull();
+  });
+
+  it("does not hide a reserve from its label alone", () => {
+    const provenance = JSON.stringify({
+      sourceKind: "nora",
+      sourceId: "efx_52ba341a-a4cc-489c-addf-d5e06eb467e5",
+      contributionKind: "nora_analysis",
+      epistemic: "limited",
+    });
+    expect(
+      absenceLimitRecordedForAttempt({
+        kind: "LIMIT",
+        status: "CURRENT",
+        statement: "Analyse Nora absente pour la tentative efx_52ba341a-a4cc-489c-addf-d5e06eb467e5.",
+        provenanceJson: provenance,
+      }),
+    ).toBe("efx_52ba341a-a4cc-489c-addf-d5e06eb467e5");
+    expect(
+      absenceLimitRecordedForAttempt({
+        kind: "LIMIT",
+        status: "CURRENT",
+        statement: "Analyse Nora absente pour la tentative efx_52ba341a-a4cc-489c-addf-d5e06eb467e5.",
+        provenanceJson: "{}",
+      }),
+    ).toBeNull();
+    expect(
+      absenceLimitRecordedForAttempt({
+        kind: "LIMIT",
+        status: "CURRENT",
+        statement: "Preuve insuffisante, non une non-conformité avérée : couverture partielle",
+        provenanceJson: provenance,
+      }),
+    ).toBeNull();
   });
 });

```

## Décision attendue

Revue indépendante du candidat publié, puis décision Morris sur une éventuelle mise à disposition RECETTE. Pas de PR, merge, STABLE, ni clôture ML5/R5.
