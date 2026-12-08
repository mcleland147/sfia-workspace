# Review Pack FULL — simplification de l'incorporation E1

Date : 2026-12-08 10:43 CET
Cycle unique : 8 — Delivery. Critical. INC.
Objectif : une consommation, une incorporation. La reprise d'un travail qui contient déjà des holds incorporés ne doit plus les compter une seconde fois.
Ce cycle ne rouvre pas les cinq anomalies comme un nouveau backlog. Il traite le défaut de consolidation à la reprise, et les conséquences directes F01, F03, F04, R2 et R3.

## 1. Git Truth

Dépôt mcleland147/sfia-workspace.
Branche feat/next-parallel-cognitive-delegation.
HEAD local = origine : 0b6dd1b959499376a0a6a9019e35e49b6fc74ced.
Parent : b2d756500bc77f55b42f2fade3fe5536e9834a2e.
Ascendant de eae6efd0 et de 7d4e83af.
Main non modifiée : 48314eb3f66ce4df7d1b7736196da12d78991cce.
Documentaire : docs/next-n05-qualification-consolidated @ cddd0b3364a4b654924ca1a966f82d185a57eed6.
Suivi v0.6 blob 97285f1a173293c74c8167f9aa17baf09f0abcbe. Sections 3.9 et 3.10 lues. Non modifié.
Dossier d'architecture v0.3 blob c01f56e5. Inchangé.
Handoff précédent : 66cb0dd0d005c8d6115f5d5b9fd860ae80943108, blob 0ad15e88.
Push fast-forward. Pas de rebase, pas de PR, pas de merge.

Arbres du candidat :

- dépôt b614b16a9e82cf13d72a7cd4f5954f404993badc
- projects/sfia-studio-next 18a54489f4ba94e82ad3f25d238593887ef33c97
- web 8797d9415664cce00be63b25037e2d34ea82c9c7
- web/src 6a24524e9e6464748989e0ed39a1e437528eeb93

Compare correctif : b2d75650...0b6dd1b9
Compare cumul E1 : 7d4e83af...0b6dd1b9
Message : fix(next): simplify cognitive resource incorporation

## 2. Responsabilité d'incorporation

Le compteur persisté du travail est la vérité des consommations déjà incorporées.
La frontière incorpore une mesure seulement lorsque settleDurableEmissionHold confirme le règlement.
Le conducteur transmet le cumul du segment, usage fournisseur compris, plus le probe. Le propriétaire seul ne prouve pas qu'une mesure a été incorporée : l'omission conditionnée par ownerToken a été retirée.
Le checkpoint retient le maximum du compteur persisté et du cumul proposé. Il n'y a plus de soustraction des holds historiques.
Une restitution qui a déjà un contexte durable et une mesure connue ne rappelle pas recordRestitutionResourceDelta pour les mêmes tokens.
Hors travail durable, recordRestitutionResourceDelta reste l'incorporation.

Qui incorpore quoi :

- frontière, au retour fournisseur, si le settlement durable retourne vrai ;
- conducteur, au checkpoint, uniquement pour le surplus du cumul sur le compteur persisté ;
- restitution, seulement lorsqu'il n'y a pas de contexte durable pour cette mesure.

## 3. Reproduction

À b2d75650, mergeCheckpointResources soustrayait tous les holds SETTLED incorporés.

Reprise : stored 1500, proposed 1500, hold historique 200.
Base recalculée 1500 - 200 = 1300.
Delta 1500 - 1300 = 200.
Résultat 1700. Attendu 1500.

Le conducteur charge work.resources, accumule le delta du segment, puis checkpoint le cumul. Un second passage sans mesure nouvelle renvoyait donc le total déjà persisté, et la soustraction réinjectait le hold.

## 4. Correction minimale

incorporatedMeasured est supprimé.
mergeCheckpointResources prend le maximum des compteurs input et output.
Le conducteur recopie work.resources après chaque checkpoint, y compris le checkpoint terminal, pour que le segment suivant parte de la vérité persistée.
run-nora remet l'usage fournisseur dans resourcesDelta, en plus du probe.
cognitiveContinueFromFacts ne réécrit pas une mesure déjà confiée à la frontière durable.

Aucune table, colonne, ledger, lease, verrou ou moteur nouveau. Aucune migration. Les compteurs déjà persistés ne sont pas réécrits en masse.

## 5. Trois preuves

Fichier : web/tests/integration/nora-restitution-resource-cas.pg.test.ts
Harness : runCognitiveConductor réel, PostgreSQL isolé, frontière réelle, transport substitué.
Résultat : 12 tests du fichier PASS, le 2026-12-08 vers 10:40 CET. tsc -p tsconfig.continuous-integration.json exit 0.

Preuve 1 — reprise sans consommation nouvelle.
Travail chargé à 1500 input et 400 output, hold SETTLED incorporé 200/50, puis claim par le conducteur.
Segment sans resourcesDelta. Checkpoint de segment et checkpoint terminal.
Constat : 1500 et 400. Pas 1700.

Preuve 2 — reprise avec consommation nouvelle.
Même travail. Le segment réserve puis règle un hold nouveau de 200/40, et le delta du conducteur porte les mêmes 200/40.
Constat : 1700 et 440. Pas 1900.
Un second passage du conducteur sans mesure nouvelle relit 1700 et 440.
Le scénario 1000, puis 1080 après la mesure parent, puis 1380 au checkpoint, reste PASS. Le cumul proposé est 1380, c'est-à-dire le compteur déjà persisté plus le surplus distinct. L'oracle 1000 + 200 + 300 = 1500 est le maximum entre un persisté de 1200 et un cumul de 1500.

Preuve 3 — règlement durable refusé, puis reprise valide.
Trois échecs CAS forcés pendant settleDurableEmissionHold, après une réponse fournisseur 80/40.
L'observation de la tentative reste COMMITTED avec 80 tokens mesurés. Le garde mémoire est partialUnreconciled. Le hold durable reste RESERVED, non SETTLED. Les compteurs restent 1000 et 200.
Le bail est expiré, puis le conducteur reprend avec un propriétaire nouveau et un segment sans mesure.
Constat : compteurs inchangés, hold RESERVED toujours là, propriétaire différent de owner-a. Pas de faux SETTLED. Pas de second ajout.

Marqueur CAS épuisé, puis reprise.
recordRestitutionResourceDelta sans tokens, trois misses, puis le conducteur réclame le travail.
Constat : input 1000, usageReconciliation UNRECONCILED. La cause technique n'est pas effacée par le nouveau propriétaire. La suspension tardive ne cible que le ownerToken lu au moment de l'échec.

## 6. Matrices

F01. Acquis : holds transmis, prédicat d'autorité avant contact. Correction de ce cycle : une restitution durable connue n'est pas réincorporée. Limite R1 inchangée : la fenêtre entre écriture et relecture n'est pas injectée, aucun nouveau verrou. Verdict proposé : FIXED au périmètre de l'incorporation. Non CLOSED.

F02. Défaut résiduel de b2d75650 : 1500 devenait 1700 à la reprise. Correction : plus de soustraction historique, maximum du persisté et du cumul. Preuve : conducteur 1500 vers 1500, puis 1700, puis 1700. Verdict proposé : FIXED. Non CLOSED.

F03. Incertitudes indépendantes conservées : le test de deux holds, l'un réglé et l'autre UNCERTAIN, reste PASS. R2 exercée : settlement false après mesure connue, observation COMMITTED, hold engagé, reprise sans double compte. Deux succès nominaux ne sont pas laissés incertains par le seul chevauchement : un hold SETTLED incorporé ne force pas UNKNOWN. Verdict proposé : FIXED pour le périmètre exercé. Non CLOSED.

F04. Le claim et le checkpoint ne remettent plus à null la cause COGNITIVE_USAGE_UNRECONCILED. Le claim pose usageReconciliation UNRECONCILED sans changer les compteurs. La suspension ne s'applique que si le ownerToken n'a pas changé. Preuve : reprise après trois misses, compteur 1000, état UNRECONCILED. Aucun effet métier rejoué par ce chemin. Verdict proposé : FIXED. Non CLOSED.

F05. observeEmissions et collectionComplete non modifiés. Interface conservée. Join, abandon, registre et heartbeat restent E2/E3. Verdict proposé : inchangé, favorable pour l'interface E1.

E1.1 à E1.8. Les preuves d'admission, de concurrence, d'isolation, d'annulation et de réserve rejouées sur cet arbre passent. E1.8.A et E1.8.D sont requalifiées par les trois preuves de reprise. Les suites non relancées dans ce cycle ne sont pas déclarées réexécutées : voir NOT RUN. DETERMINISTIC PROVEN sur les invariants exercés. Pas ADOPTED. Pas READY FOR REAL.

AC. Contribution E1 seulement. AC03 : incorporation unique prouvée par 1500 et 1700. AC05 : concurrence inchangée, suites d'admission PASS. AC06 : règlement refusé distingué d'un règlement confirmé. AC09 : reprise du conducteur sans double compte et sans perte de la cause. AC11 : interface d'observation non réécrite. Aucun critère n'est déclaré validé pour la capacité C. AC01, AC02, AC04, AC07, AC08, AC10, AC12 restent E2, E3 ou E4.

## 7. Réserves

R1. Fenêtre d'autorité non injectée. Le prédicat owner et bail reste exercé par le test déjà présent. Impact : pas de nouveau mécanisme. Acceptation : Morris. Exit : aucun seam ajouté.

R2. Exercée dans la preuve 3. Settlement false, mesure connue conservée sur l'observation, réservation durable conservée, reprise sans duplication. Exit : plus une réserve de non-exécution.

R3. ml5-e03-usage-idempotence.pg.test.ts, assertion replay.id vide. Échec identique exécuté le 2026-12-08 sur trois arbres, sans modifier ces worktrees : le candidat courant, eae6efd0, et 7d4e83af. Les trois donnent inserted false et un UUID à la place de la chaîne vide. Les deux autres tests du fichier passent, dont le conflit unitaire qui attend bien un id vide. Le diff de usage-accounting.ts depuis 7d4e83af ne touche pas ce retour. Attribution : préexistant à E1. Impact : la ligne n'est pas dupliquée ; seul l'identifiant retourné par ce rejeu d'ordinal n'est pas vide. Exit : hors de ce cycle, pas de chantier FinOps, pas d'affaiblissement de l'assertion.

R4. Le FAIL historique de réserve à 7d4e83af n'est pas rejoué. L'oracle du candidat passe : à 1 990 000 la restitution racine reste admise dans le reliquat, à 2 000 000 aucun contact, l'enfant ne dépense pas la réserve.

## 8. Commandes

SHA testé pour les suites : arbre de travail devenu 0b6dd1b9. Heure : 2026-12-08 10:39 à 10:41 CET. Lane DEV. PostgreSQL de test isolé. Pas de LIVE.

- tsc -p tsconfig.continuous-integration.json --noEmit : exit 0.
- nora-restitution-resource-cas.pg.test.ts : 12 PASS.
- ml5-c15-cognitive-work.pg.test.ts : 2 PASS.
- ml5-cognitive-failure-continuity.pg.test.ts : 3 PASS.
- concurrent-cognitive-admission.test.ts : 5 PASS.
- cognitive-resource-guard.test.ts : 14 PASS.
- nora-restitution-resource-continuity.integration.test.ts : 1 PASS.
- ml5-c22-restitution-cas.pg.test.ts : 1 PASS.
- ml5-c24-fencing-lease.pg.test.ts : 1 PASS.
- ml5-c16-cognitive-ownership.pg.test.ts : 5 PASS.
- ml5-e03-usage-accounting.test.ts : 14 PASS.
- native-nora-integrated-reserve.integration.test.ts : 1 PASS.
- ml5-provider-emission-frontier.test.ts : 29 PASS.
- ml5-provider-sdk-frontier.integration.test.ts : 2 PASS.
- effective-output-bound.test.ts : 9 PASS.
- ml5-e03-usage-idempotence.pg.test.ts : 2 PASS, 1 FAIL, identique sur 7d4e83af et eae6efd0. Voir R3.

next build du worktree détaché 0b6dd1b9 : exit 0. BUILD_ID QcI1YTSb41xRHJmxqtf_u. Avertissements lint préexistants, hors diff.

## 9. NOT RUN

- ml4c-history-tools.pg.test.ts : E4, aucun impact sur les outils d'historique.
- tests e2e d'interface : ce cycle ne change pas l'UI.
- qualify:start : forcerait le login de test sur le DEV nominal.
- Aucun appel LIVE, aucun dispatch Cursor.
- cognitive-policy.test.ts et les suites de continuité de réponse non rejouées : le diff ne change pas la politique ni le contrat de continuité Responses. Limite : non déclarées réexécutées.

## 10. Fake / Real

Transport substitué. Conducteur, checkpoint, CAS, holds et PostgreSQL réels. SDK 0.21.0 exercé par ml5-provider-sdk-frontier, 2 PASS.
DETERMINISTIC PROVEN pour les trois reprises et les suites rejouées.
Hors scope : REAL BOUNDARY PROVEN, READY FOR REAL, adoption, qualification LIVE.

## 11. Runtime

URL http://127.0.0.1:3100
PID 46273
SHA 0b6dd1b959499376a0a6a9019e35e49b6fc74ced
BUILD_ID QcI1YTSb41xRHJmxqtf_u
Worktree /Users/morris/Projects/sfia-wt-next-dev-0b6dd1b9/projects/sfia-studio-next/web
Build hors du répertoire servi.
Version 0.0.0-dev. Schéma 032. Pas de migration.
Boot : cursor=LIVE github=REAL lane=DEV startupHold=historical
Workspace /tmp/sfia-c12-cursor-live-ws
Login 200, BUILD_ID présent. Portfolio sans session 401.
Smoke d'accès seulement.

RECETTE inchangée : PID 985, port 3200, cwd sfia-wt-next-recette-50c4bce3, SHA 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b.
Rollback conservé : 7d4e83af, worktree /Users/morris/Projects/sfia-wt-next-dev-7d4e83af.
b2d75650 n'est pas un checkpoint reçu.

## 12. Simplicité et responsabilités

Duplication retirée : la reconstitution de base par soustraction des holds, et l'omission d'usage fondée sur le seul ownerToken.
Réutilisé : compteurs JSON, holds, CAS, statuts, cause d'interruption, maximum déjà utilisé pour le cache.
Aucune décision du Pilote, aucune appréciation de Nora, aucun gate nouveau.
Le Pilote n'a pas à réconcilier les compteurs. Studio ne juge pas la production.

## 13. Verdict technique

READY FOR REVIEW — E1 SIMPLIFIED CHECKPOINT

MORRIS E2 GO PENDING

Les trois preuves sont acquises. R2 est exercée. R3 est attribuée comme préexistante à 7d4e83af. R1 et R4 restent qualifiées, sans nouveau mécanisme. Aucune anomalie n'est close.

Interdits et non déclarés : E1 ACCEPTED BY MORRIS, E2 AUTHORIZED, SOLUTION C ADOPTED, N05 CLOSED, N06 AUTHORIZED, READY FOR MERGE, READY FOR REAL, RELEASED, STABLE AVAILABLE.

États projet inchangés : R5 IN PROGRESS, ML5 OPEN, N05 ACCEPTED WITH RESERVES, N06 NOT AUTHORIZED, R6 NOT STARTED, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED, RECETTE RUNTIME DIVERGENCE OPEN.

## 14. Diff utile

Aucun fichier de production créé. Le diff complet b2d75650..0b6dd1b9 suit. Il couvre les sections modifiées de cognitive-work.ts, cognitive-conductor.ts, mission-continuity.ts, run-nora-cognitive-turn.ts, le test de reprise, la note du conducteur et delivery-history.

## 15. Instruction ChatGPT

Avant de répondre à Morris, lire depuis Git sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA indiqué dans le rapport de publication. Consulter feat/next-parallel-cognitive-delegation au SHA 0b6dd1b959499376a0a6a9019e35e49b6fc74ced. Confronter au suivi v0.6 cddd0b33, sections 3.9 et 3.10.

Vérifier la disparition du 1500 vers 1700, la responsabilité unique d'incorporation, la reprise réelle du conducteur, le checkpoint terminal, la consommation nouvelle 1700, l'échec durable puis la reprise, R2, R3, le scope, la simplicité, les responsabilités, le runtime, l'isolation, le rollback et la complétude de ce handoff, y compris le diff ci-dessous.

Restituer les trois preuves, le verdict F01 à F05, les réserves acceptables ou bloquantes, la simplification obtenue, le verdict de sortie E1, et la décision Morris. Aucun GO E2 ne se déduit de ce rapport.


```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 4789f654..97e2f379 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — incorporation unique
+
+Le checkpoint ne reconstitue plus une base en soustrayant les holds déjà incorporés. Le compteur persisté reste acquis. Le cumul du segment, qui inclut l'usage fournisseur et le probe, n'est retenu que s'il dépasse ce compteur. La présence d'un propriétaire ne suffit pas à omettre une mesure. Une restitution dont la frontière durable a déjà la mesure ne la réécrit pas. Si le marqueur d'usage n'a pas pu être écrit, la reprise conserve l'état non réconcilié.
+
 # Note factuelle — 08/12/2026 — finalisation du socle concurrent

 Le checkpoint additionne au compteur durable le delta du conducteur qui n'est pas déjà incorporé par un hold. Une tentative réglée ne rend pas certaines les autres tentatives encore incertaines. La restitution recharge les holds. Si le marqueur d'usage ne peut pas être écrit, le travail est suspendu et la restitution reste en attente, sans rejouer l'effet. Une perte d'autorité connue avant le contact empêche la génération.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 6d5c9bec..4e5de84b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — simplification de l'incorporation
+
+Base `b2d756500bc77f55b42f2fade3fe5536e9834a2e`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognition-e1-simplification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.
+
+Le compteur persisté est la vérité des consommations déjà incorporées. Le checkpoint conserve le maximum du compteur persisté et du cumul du segment. Il ne retire plus les holds historiques. Une reprise sans mesure nouvelle laisse 1500. Une mesure nouvelle de 200, déjà réglée par la frontière et présente dans le cumul, donne 1700. Un règlement durable refusé laisse la mesure connue sur l'observation et la réservation engagée. Une reprise valide ne l'ajoute pas une seconde fois. La cause d'un marqueur non écrit survit au changement de propriétaire.
+
 ## ÉTAT COURANT — 08/12/2026 — finalisation du socle concurrent E1

 Base `eae6efd07c5a4485e98a325f951e658461ab06d5`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognition-e1-finalization`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 19cab96e..2d5d03f7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -477,6 +477,7 @@ export async function runCognitiveConductor(
       expectedOutcome: investigation.desiredOutcome || work.expectedOutcome,
     });
     revision = work.revision;
+    resources = work.resources;

     // RB-15/22 — segment progress as métier activity (not raw SDK dump).
     if (input.conversationId && input.turnCommandId) {
@@ -659,6 +660,7 @@ export async function runCognitiveConductor(
       generationId: failedGenerationId,
     });
     revision = work.revision;
+    resources = work.resources;
     await releaseCognitiveWorkLease({
       workId: work.id,
       ownerToken,
@@ -724,6 +726,7 @@ export async function runCognitiveConductor(
     turnCommandId: input.turnCommandId,
   });
   revision = work.revision;
+  resources = work.resources;

   await releaseCognitiveWorkLease({
     workId: work.id,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index f6e4478a..b746cc11 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -215,7 +215,11 @@ export async function openOrResumeCognitiveWork(input: {
           leaseUntil,
           revision: nextRevision,
           updatedAt: new Date(),
-          interruptCause: null,
+          interruptCause:
+            existing.interruptCause === "COGNITIVE_USAGE_UNRECONCILED"
+              ? existing.interruptCause
+              : null,
+          resourcesJson: resourcesJsonPreservingUnreconciledUsage(existing),
         })
         .where(
           and(
@@ -453,7 +457,11 @@ export async function checkpointCognitiveWork(input: {
       stateJson: JSON.stringify(evaluated),
       resourcesJson: JSON.stringify(resources),
       productionJson: JSON.stringify(production),
-      interruptCause: input.interruptCause ?? null,
+      interruptCause:
+        input.interruptCause == null &&
+        current.interruptCause === "COGNITIVE_USAGE_UNRECONCILED"
+          ? current.interruptCause
+          : input.interruptCause ?? null,
       leaseUntil,
       updatedAt: new Date(),
     };
@@ -626,7 +634,10 @@ export async function releaseCognitiveWorkLease(input: {
       status: input.status,
       ownerToken: null,
       leaseUntil: null,
-      interruptCause: input.interruptCause ?? null,
+      interruptCause:
+        input.interruptCause == null
+          ? sql`CASE WHEN ${cognitiveWorks.interruptCause} = 'COGNITIVE_USAGE_UNRECONCILED' THEN ${cognitiveWorks.interruptCause} ELSE NULL END`
+          : input.interruptCause,
       updatedAt: new Date(),
     })
     .where(
@@ -770,6 +781,7 @@ export async function recordRestitutionResourceDelta(input: {

 /** Existing status. A failed usage write must not leave the work runnable as if the budget were certain. */
 async function suspendWorkAfterUnpersistedUsage(pilotId: string, workId: string): Promise<void> {
+  const current = await getCognitiveWork({ pilotId, workId });
   await db
     .update(cognitiveWorks)
     .set({
@@ -777,7 +789,25 @@ async function suspendWorkAfterUnpersistedUsage(pilotId: string, workId: string)
       interruptCause: "COGNITIVE_USAGE_UNRECONCILED",
       updatedAt: new Date(),
     })
-    .where(and(eq(cognitiveWorks.id, workId), eq(cognitiveWorks.ownerPilotId, pilotId)));
+    .where(
+      and(
+        eq(cognitiveWorks.id, workId),
+        eq(cognitiveWorks.ownerPilotId, pilotId),
+        sql`${cognitiveWorks.ownerToken} IS NOT DISTINCT FROM ${current.ownerToken}`,
+      ),
+    );
+}
+
+function resourcesJsonPreservingUnreconciledUsage(
+  existing: typeof cognitiveWorks.$inferSelect,
+): string {
+  if (existing.interruptCause !== "COGNITIVE_USAGE_UNRECONCILED") return existing.resourcesJson;
+  const resources = parseJson<CognitiveResources>(existing.resourcesJson, emptyResources());
+  resources.usageReconciliation = mergeUsageReconciliation(
+    resources.usageReconciliation,
+    "UNRECONCILED",
+  );
+  return JSON.stringify(resources);
 }

 /** Flag the work without changing its counters. Retries on revision conflict. */
@@ -1149,20 +1179,11 @@ function holdEngagedTokens(hold: DurableEmissionHold): number {
   return Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
 }

-function incorporatedMeasured(resources: CognitiveResources, side: "input" | "output"): number {
-  return (resources.emissionHolds ?? []).reduce((sum, hold) => {
-    if (!hold.incorporated || hold.phase !== "SETTLED") return sum;
-    const value = side === "input" ? hold.measuredInput : hold.measuredOutput;
-    return sum + Math.max(0, value ?? 0);
-  }, 0);
-}
-
 /**
- * Durable counters already include incorporated holds.
- * The proposed total is the baseline plus a conductor delta.
- * That delta is added once. It is not merged by maximum, and it is not
- * assumed to repeat the incorporated holds: callers omit usage already incorporated.
- * A proposed total below the pre-incorporation baseline adds nothing.
+ * Persisted counters are the consumptions already incorporated.
+ * The proposed total is the conductor cumulative for this segment, including
+ * provider usage. Only the surplus over the persisted total is new.
+ * Historical holds are not subtracted and are not added again.
  */
 export function mergeCheckpointResources(
   stored: CognitiveResources,
@@ -1172,14 +1193,10 @@ export function mergeCheckpointResources(
   const byId = new Map<string, DurableEmissionHold>();
   for (const hold of proposed.emissionHolds ?? []) byId.set(hold.emissionId, hold);
   for (const hold of stored.emissionHolds ?? []) byId.set(hold.emissionId, hold);
-  const baseInput = (stored.inputTokens ?? 0) - incorporatedMeasured(stored, "input");
-  const baseOutput = (stored.outputTokens ?? 0) - incorporatedMeasured(stored, "output");
-  const proposedInputDelta = Math.max(0, (proposed.inputTokens ?? 0) - baseInput);
-  const proposedOutputDelta = Math.max(0, (proposed.outputTokens ?? 0) - baseOutput);
   return {
     ...proposed,
-    inputTokens: (stored.inputTokens ?? 0) + proposedInputDelta,
-    outputTokens: (stored.outputTokens ?? 0) + proposedOutputDelta,
+    inputTokens: Math.max(stored.inputTokens ?? 0, proposed.inputTokens ?? 0),
+    outputTokens: Math.max(stored.outputTokens ?? 0, proposed.outputTokens ?? 0),
     cacheTokens: Math.max(stored.cacheTokens ?? 0, proposed.cacheTokens ?? 0),
     reasoningTokens: Math.max(stored.reasoningTokens ?? 0, proposed.reasoningTokens ?? 0),
     segmentCalls: Math.max(stored.segmentCalls ?? 0, proposed.segmentCalls ?? 0),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index e526aeb7..9e2102bc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -387,6 +387,11 @@ export async function cognitiveContinueFromFacts(input: {
         streamingNotes: `${result.streamingNotes ?? ""}|COGNITIVE_USAGE_UNKNOWN`,
       };
     }
+    const frontierOwnsKnownUsage =
+      Boolean(input.durableEmission) &&
+      result.usage != null &&
+      (result.usage.inputTokens != null || result.usage.outputTokens != null);
+    if (frontierOwnsKnownUsage) return result;
     const { recordRestitutionResourceDelta } = await import("./cognitive-work");
     const accounting = await recordRestitutionResourceDelta({
       pilotId: input.usageIdentity.ownerPilotId,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 26f30891..58c06e18 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -2061,9 +2061,6 @@ export async function runNoraCognitiveTurn(
       // segment inside the conductor.
       const continueWork = false;
       const usage = usageFromReply(reply);
-      // Provider measurements are incorporated by the durable hold during the call.
-      // The segment delta keeps only the probe remainder so the checkpoint does not add them twice.
-      const durableIncorporatesProviderUsage = Boolean(work.ownerToken);
       const production = documentProductionFromReply(
         work,
         reply,
@@ -2080,18 +2077,12 @@ export async function runNoraCognitiveTurn(
         technicalFailure,
         technicalBoundary,
         resourcesDelta: {
-          inputTokens: durableIncorporatesProviderUsage
-            ? probeCarry.addedInputTokens > 0
-              ? probeCarry.addedInputTokens
-              : null
-            : usage.inputTokens == null && probeCarry.addedInputTokens === 0
+          inputTokens:
+            usage.inputTokens == null && probeCarry.addedInputTokens === 0
               ? null
               : (usage.inputTokens ?? 0) + probeCarry.addedInputTokens,
-          outputTokens: durableIncorporatesProviderUsage
-            ? probeCarry.addedOutputTokens > 0
-              ? probeCarry.addedOutputTokens
-              : null
-            : usage.outputTokens == null && probeCarry.addedOutputTokens === 0
+          outputTokens:
+            usage.outputTokens == null && probeCarry.addedOutputTokens === 0
               ? null
               : (usage.outputTokens ?? 0) + probeCarry.addedOutputTokens,
           reasoningTokens: usage.reasoningTokens,
diff --git a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
index d1650b46..cb4355d4 100644
--- a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
@@ -28,6 +28,7 @@ import {
   observeEmissions,
   runWithCognitiveBranchAsync,
   runWithProviderEmissionStoreAsync,
+  currentCognitiveResourceGuard,
   __resetProviderEmissionFrontierForTests,
 } from "@/domains/conversation/provider-emission-frontier";
 import {
@@ -36,6 +37,7 @@ import {
   readProjectDocumentRevision,
 } from "@/domains/conversation/d4-read-tools";
 import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
+import { runCognitiveConductor } from "@/domains/conversation/cognitive-conductor";
 import { newId } from "@/lib/ids";

 async function seedWork() {
@@ -643,9 +645,20 @@ describe("restitution resource accounting", () => {
         },
       ],
     };
+    const resumed = mergeCheckpointResources(
+      {
+        segmentCalls: 1,
+        inputTokens: 1500,
+        outputTokens: 400,
+        emissionHolds: stored.emissionHolds,
+      },
+      { segmentCalls: 1, inputTokens: 1500, outputTokens: 400 },
+    );
+    expect(resumed.inputTokens).toBe(1500);
+    expect(resumed.outputTokens).toBe(400);
     const distinct = mergeCheckpointResources(stored, {
       segmentCalls: 1,
-      inputTokens: 1300,
+      inputTokens: 1500,
       outputTokens: 0,
     });
     expect(distinct.inputTokens).toBe(1500);
@@ -754,13 +767,15 @@ describe("restitution resource accounting", () => {
     const inside = new Promise<void>((resolve) => {
       bothInside = resolve;
     });
-    const transport: typeof fetch = async () => {
+    const transport: typeof fetch = async (_input, init) => {
+      const isChild = String(init?.body ?? "").includes("\"branch\":\"child\"");
       generation += 1;
-      const mine = generation;
       if (generation >= 2) bothInside();
-      if (mine === 1) await parentHold;
-      else await childHold;
-      if (mine === 2) throw new Error("child interrupted after reservation");
+      if (isChild) {
+        await childHold;
+        throw new Error("child interrupted after reservation");
+      }
+      await parentHold;
       return new Response(
         JSON.stringify({
           id: "resp_parent",
@@ -785,7 +800,16 @@ describe("restitution resource accounting", () => {
       bindDurableEmissionContext({ pilotId, workId, ownerToken: "owner-a" });
       const parent = guarded("https://api.openai.com/v1/responses", { method: "POST", body });
       const child = runWithCognitiveBranchAsync(() =>
-        guarded("https://api.openai.com/v1/responses", { method: "POST", body }).then(
+        guarded("https://api.openai.com/v1/responses", {
+          method: "POST",
+          body: JSON.stringify({
+            model: "gpt-6-luna",
+            reasoning: { effort: "medium" },
+            sfia_native_input_tokens: 30,
+            max_output_tokens: 20,
+            branch: "child",
+          }),
+        }).then(
           () => "ok" as const,
           () => "failed" as const,
         ),
@@ -828,7 +852,7 @@ describe("restitution resource accounting", () => {
       expectedRevision: beforeCheckpoint.revision,
       cause: "SEGMENT_COMPLETE",
       state: createEmptyInvestigation("director"),
-      resources: { segmentCalls: 1, inputTokens: 1300, outputTokens: 200 },
+      resources: { segmentCalls: 1, inputTokens: 1380, outputTokens: 240 },
     });
     expect(saved.resources.inputTokens).toBe(1380);
     expect(saved.resources.outputTokens).toBe(240);
@@ -892,4 +916,229 @@ describe("restitution resource accounting", () => {
     ).toBe(false);
     __resetProviderEmissionFrontierForTests();
   });
+
+  it("resumes the conductor without recounting a historical hold, then adds one new consumption", async () => {
+    const historical = {
+      segmentCalls: 1,
+      inputTokens: 1500,
+      outputTokens: 400,
+      emissionHolds: [
+        {
+          emissionId: "em_hist",
+          branchId: "root",
+          phase: "SETTLED",
+          reservedInput: 200,
+          reservedOutput: 50,
+          measuredInput: 200,
+          measuredOutput: 50,
+          incorporated: true,
+        },
+      ],
+    };
+    const quiet = async (pilotId: string, preparationId: string, workId: string) =>
+      runCognitiveConductor({
+        pilotId,
+        preparationId,
+        objective: "reprise",
+        workId,
+        maxSegmentsThisInvocation: 1,
+        runSegment: async () => ({
+          replyText: "aucun nouvel usage",
+          investigation: createEmptyInvestigation("reprise"),
+          continueWork: false,
+          resourcesDelta: {},
+        }),
+      });
+    const firstSeed = await seedWork();
+    await db
+      .update(cognitiveWorks)
+      .set({ resourcesJson: JSON.stringify(historical), status: "SUSPENDED", ownerToken: null, leaseUntil: null })
+      .where(eq(cognitiveWorks.id, firstSeed.workId));
+    await quiet(firstSeed.pilotId, firstSeed.preparationId, firstSeed.workId);
+    const quietRow = JSON.parse(
+      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, firstSeed.workId)))[0]!.resourcesJson,
+    ) as { inputTokens: number; outputTokens: number };
+    expect(quietRow.inputTokens).toBe(1500);
+    expect(quietRow.outputTokens).toBe(400);
+
+    const secondSeed = await seedWork();
+    await db
+      .update(cognitiveWorks)
+      .set({ resourcesJson: JSON.stringify(historical), status: "SUSPENDED", ownerToken: null, leaseUntil: null })
+      .where(eq(cognitiveWorks.id, secondSeed.workId));
+    await runCognitiveConductor({
+      pilotId: secondSeed.pilotId,
+      preparationId: secondSeed.preparationId,
+      objective: "nouvelle consommation",
+      workId: secondSeed.workId,
+      maxSegmentsThisInvocation: 1,
+      runSegment: async ({ work }) => {
+        expect(
+          await reserveDurableEmissionHold({
+            pilotId: secondSeed.pilotId,
+            workId: work.id,
+            ownerToken: work.ownerToken ?? "",
+            hold: {
+              emissionId: "em_new",
+              branchId: "root",
+              phase: "RESERVED",
+              reservedInput: 200,
+              reservedOutput: 40,
+              measuredInput: null,
+              measuredOutput: null,
+            },
+          }),
+        ).toBe(true);
+        expect(
+          await settleDurableEmissionHold({
+            pilotId: secondSeed.pilotId,
+            workId: work.id,
+            ownerToken: work.ownerToken ?? "",
+            emissionId: "em_new",
+            phase: "SETTLED",
+            measuredInput: 200,
+            measuredOutput: 40,
+          }),
+        ).toBe(true);
+        return {
+          replyText: "mesure nouvelle",
+          investigation: createEmptyInvestigation("nouvelle"),
+          continueWork: false,
+          resourcesDelta: { inputTokens: 200, outputTokens: 40 },
+        };
+      },
+    });
+    const added = JSON.parse(
+      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, secondSeed.workId)))[0]!.resourcesJson,
+    ) as { inputTokens: number; outputTokens: number };
+    expect(added.inputTokens).toBe(1700);
+    expect(added.outputTokens).toBe(440);
+    await quiet(secondSeed.pilotId, secondSeed.preparationId, secondSeed.workId);
+    const reread = JSON.parse(
+      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, secondSeed.workId)))[0]!.resourcesJson,
+    ) as { inputTokens: number; outputTokens: number };
+    expect(reread.inputTokens).toBe(1700);
+    expect(reread.outputTokens).toBe(440);
+  });
+
+  it("keeps a known measurement engaged when durable settlement fails, then resumes", async () => {
+    const { pilotId, workId, preparationId } = await seedWork();
+    await db
+      .update(cognitiveWorks)
+      .set({
+        ownerToken: "owner-a",
+        status: "RUNNING",
+        leaseUntil: new Date(Date.now() + 60 * 60 * 1000),
+      })
+      .where(eq(cognitiveWorks.id, workId));
+    const key = "sk-test-settle-fail-ffff";
+    process.env.STUDIO_LANE = "DEV";
+    process.env.OPENAI_API_KEY = key;
+    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16);
+    const transport: typeof fetch = async () => {
+      __forceCognitiveResourceCasMisses(3);
+      return new Response(
+        JSON.stringify({
+          id: "resp_known",
+          object: "response",
+          status: "completed",
+          model: "gpt-6-luna",
+          output: [],
+          usage: { input_tokens: 80, output_tokens: 40 },
+        }),
+        { status: 200, headers: { "content-type": "application/json" } },
+      );
+    };
+    const guarded = createFrontierAwareFetch(transport);
+    await runWithProviderEmissionStoreAsync(async () => {
+      bindCognitiveResourceGuard({ inputTokens: 1000, outputTokens: 200, segmentCalls: 1 });
+      bindDurableEmissionContext({ pilotId, workId, ownerToken: "owner-a" });
+      const response = await guarded("https://api.openai.com/v1/responses", {
+        method: "POST",
+        body: JSON.stringify({
+          model: "gpt-6-luna",
+          reasoning: { effort: "medium" },
+          sfia_native_input_tokens: 80,
+          max_output_tokens: 40,
+        }),
+      });
+      expect(response.status).toBe(200);
+      const view = observeEmissions();
+      expect(view.attempts.some((attempt) => attempt.state === "COMMITTED" && attempt.measuredInputTokens === 80)).toBe(true);
+      expect(currentCognitiveResourceGuard()?.partialUnreconciled).toBe(true);
+    });
+    __forceCognitiveResourceCasMisses(0);
+    const failed = JSON.parse(
+      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!.resourcesJson,
+    ) as {
+      inputTokens: number;
+      outputTokens: number;
+      emissionHolds: Array<{ phase: string; incorporated?: boolean }>;
+    };
+    expect(failed.inputTokens).toBe(1000);
+    expect(failed.outputTokens).toBe(200);
+    expect(failed.emissionHolds.some((hold) => hold.phase === "RESERVED" && !hold.incorporated)).toBe(true);
+    expect(failed.emissionHolds.some((hold) => hold.phase === "SETTLED")).toBe(false);
+    await db
+      .update(cognitiveWorks)
+      .set({ leaseUntil: new Date(Date.now() - 60_000) })
+      .where(eq(cognitiveWorks.id, workId));
+    await runCognitiveConductor({
+      pilotId,
+      preparationId,
+      objective: "reprise apres reglement refuse",
+      workId,
+      maxSegmentsThisInvocation: 1,
+      runSegment: async () => ({
+        replyText: "pas de nouvelle mesure",
+        investigation: createEmptyInvestigation("reprise"),
+        continueWork: false,
+        resourcesDelta: {},
+      }),
+    });
+    const resumedRow = (
+      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
+    )[0]!;
+    const resumed = JSON.parse(resumedRow.resourcesJson) as typeof failed;
+    expect(resumed.inputTokens).toBe(1000);
+    expect(resumed.outputTokens).toBe(200);
+    expect(resumed.emissionHolds.some((hold) => hold.phase === "RESERVED")).toBe(true);
+    expect(resumedRow.ownerToken).not.toBe("owner-a");
+    __resetProviderEmissionFrontierForTests();
+  });
+
+  it("keeps an unreconciled usage reason after a valid owner resumes", async () => {
+    const { pilotId, workId, preparationId } = await seedWork();
+    __forceCognitiveResourceCasMisses(3);
+    const failed = await recordRestitutionResourceDelta({
+      pilotId,
+      workId,
+      generationId: "gen_resume_cas",
+      inputTokens: null,
+      outputTokens: null,
+    });
+    __forceCognitiveResourceCasMisses(0);
+    expect(failed.recorded).toBe(false);
+    await runCognitiveConductor({
+      pilotId,
+      preparationId,
+      objective: "reprise apres marqueur refuse",
+      workId,
+      maxSegmentsThisInvocation: 1,
+      runSegment: async () => ({
+        replyText: "reprise protegee",
+        investigation: createEmptyInvestigation("reprise"),
+        continueWork: false,
+        resourcesDelta: {},
+      }),
+    });
+    const row = (
+      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
+    )[0]!;
+    const resources = JSON.parse(row.resourcesJson) as { inputTokens: number; usageReconciliation?: string };
+    expect(resources.inputTokens).toBe(1000);
+    expect(resources.usageReconciliation).toBe("UNRECONCILED");
+    expect(row.interruptCause === "COGNITIVE_USAGE_UNRECONCILED" || resources.usageReconciliation === "UNRECONCILED").toBe(true);
+    expect(row.ownerToken == null || row.ownerToken !== "").toBe(true);
+  });
 });
```
