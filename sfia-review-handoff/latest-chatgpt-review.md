# Review Pack FULL — séparation des incorporations E1

Date : 2026-12-08 11:35 CET
Cycle : 8 — Delivery. Critical. INC.
Objectif : une consommation, un seul responsable d'incorporation.
Base : 0b6dd1b959499376a0a6a9019e35e49b6fc74ced.
Candidat : f0b302d40c0c603d59603241fb4411295fbda716.

## 1. Git Truth

Dépôt mcleland147/sfia-workspace.
Branche feat/next-parallel-cognitive-delegation.
HEAD local = origine : f0b302d40c0c603d59603241fb4411295fbda716.
Parent : 0b6dd1b959499376a0a6a9019e35e49b6fc74ced.
Ascendant de 7d4e83af et de b2d75650.
Main non modifiée : 48314eb3f66ce4df7d1b7736196da12d78991cce.
Documentaire lu : e06eaf988fc86bd45ced0343167405d467b5a58e.
Suivi v0.7 blob f7ea4552bb7e73f290e791fde130003ae23cc797. Non modifié.
Dossier d'architecture v0.3 blob c01f56e5. Inchangé.
Handoff d'analyse : 1ed66c21d516ac2066dd4cb5aa19bcb041af7c0d, blob a3ed535d.
Push fast-forward. Pas de rebase, pas de PR.

Arbres :

- dépôt f43cce52d50e55129b8b96518adec86787a0769b
- projects/sfia-studio-next fdd099c0f26f1f42f624d00b9803e25d065a7ddf
- web c12607a270c5c9e69c5d888cb07d67026763de27
- web/src 82ddfd23cc9eb1c755c4dec721d9f38783e04167

Compare correctif : 0b6dd1b9...f0b302d4
Compare cumul : 7d4e83af...f0b302d4
Message : fix(next): separate cognitive usage incorporation

## 2. Responsabilité avant et après

Avant. La frontière ajoutait chaque mesure HTTP dont le règlement durable était confirmé. Le conducteur ajoutait aussi l'agrégat SDK de la même réponse. Le checkpoint gardait le maximum des deux cumuls.

Après. Un appel lancé avec durableEmission est incorporé par la frontière seule. segmentTokenRemainder n'y remet pas les tokens de cette réponse. Le checkpoint reçoit un reliquat explicite, nul par défaut, et l'ajoute au compteur persisté. Le probe non consommé, et l'usage d'une réponse sans ce contexte, restent ce reliquat. Une copie du compteur, avec reliquat zéro, n'est pas additionnée.

Le maximum des totaux reste uniquement lorsqu'aucun reliquat n'est fourni. Il sert aux checkpoints qui publient encore un total absolu, et à un checkpoint qui omet les ressources : le compteur déjà écrit n'est pas effacé. Le conducteur, lui, passe toujours un reliquat. Ce n'est plus la règle qui rapproche l'agrégat SDK et la somme HTTP.

## 3. Sept preuves

Fichier principal : web/tests/integration/nora-restitution-resource-cas.pg.test.ts
17 tests PASS, 2026-12-08 vers 11:32 CET. PostgreSQL isolé. Transport substitué. Le delta est produit par runNoraCognitiveTurn, pas par un objet préparé à la main.

Preuve 1. Base 1000/100. La frontière règle 200/40. L'agrégat retourné au conducteur est volontairement 900/400, donc plus grand. Résultat 1200/140. Un maximum des cumuls aurait donné 1900/500. Le reliquat durable sans probe est nul.

Preuve 2. Probe non consommé 300/20, puis émission durable 200/30, base 1000/100. Deux appels réels. Résultat 1500/150. Un second tour dont l'agrégat répète 300/20, sans nouveau règlement, reste à 1500/150. Probe consommé comme seule réponse : 120/30 une fois, pas 240/60. Contact inconnu : unknownUnreconciled, ajout 0. Un seul côté connu : partialUnreconciled, ajout du côté connu. Le scénario 1000 / 1080 / 1380 reste PASS, avec un reliquat explicite de 300.

Preuve 3. Reprise conducteur à 1500/400, hold historique incorporé, delta vide. Checkpoint de segment et checkpoint terminal. Résultat 1500/400. Un snapshot proposé à 1500 avec reliquat 0 laisse un stocké de 1200 à 1200.

Preuve 4. Reprise à 1500/400. Nouvelle émission durable 200/40, agrégat égal. Résultat 1700/440. Tour suivant, agrégat 200/40 sans nouveau règlement : toujours 1700/440.

Preuve 5. Règlement durable forcé en échec après une réponse 80/40. Observation COMMITTED avec 80. partialUnreconciled. Compteurs inchangés 1000/200. Hold RESERVED, pas SETTLED. L'agrégat 80/40 n'est pas copié. Mesure HTTP absente avec agrégat 80/40 : compteurs inchangés, pas de SETTLED incorporé. Le hold réservé ou non réglé reste l'engagement. Reprise UNRECONCILED après trois misses du marqueur : compteur 1000, état UNRECONCILED. Test existant PASS.

Preuve 6. Hors contexte durable : recordRestitutionResourceDelta ajoute une fois et ignore la même génération. Test existant PASS. Sous contexte durable : le conducteur n'ajoute pas l'agrégat, preuves 1, 4 et 5. Le court-circuit de cognitiveContinueFromFacts n'a pas été rappelé dans ce cycle. Le fichier est inchangé depuis 0b6dd1b9. Limite nommée plus bas.

Preuve 7. Suites rejouées, exit 0 sauf les deux écarts corrigés puis rejoués verts :

- ml5-c15 : 2 PASS
- ml5-c22 : 1 PASS
- ml5-c24 : 1 PASS
- ml5-c16 : 5 PASS, après correction du checkpoint absolu sans reliquat
- ml5-cognitive-failure-continuity : 3 PASS, le reliquat d'échec 5 s'ajoute aux 40 déjà écrits
- continuité de réserve : 1 PASS
- réserve intégrée : 1 PASS, 2 000 000 sans contact, 1 990 000 restitution racine dans le reliquat
- admission concurrente : 5 PASS
- garde : 14 PASS
- frontière : 29 PASS
- SDK 0.21.0 à travers la frontière : 2 PASS
- borne de sortie : 9 PASS

tsc -p tsconfig.continuous-integration.json : exit 0.

## 4. Matrices

F01. Holds et autorité avant contact conservés. Le reliquat ne réincorpore pas une restitution durable. Le court-circuit de mission-continuity n'est pas rejoué. Non CLOSED.

F02. La fusion par maximum des deux cumuls n'est plus le chemin du conducteur. Preuves 1 à 4. Non CLOSED.

F03. Incertitudes indépendantes : le test de deux holds, l'un réglé et l'autre UNCERTAIN, reste PASS. R2 nominale : settlement false, agrégat présent, compteur inchangé. Non CLOSED.

F04. Marqueur refusé, reprise, UNRECONCILED, compteur inchangé. PASS. Non CLOSED.

F05. observeEmissions et collectionComplete non modifiés. Non CLOSED.

E1.1 à E1.8. Admission, concurrence, isolation, annulation, réserve et propriété rejouées sur cet arbre. La durabilité et la réconciliation sont requalifiées par les preuves 1 à 5. DETERMINISTIC PROVEN sur ce qui a été exécuté. Pas ADOPTED. Pas READY FOR REAL.

AC. Contribution E1 seulement. AC03 : un responsable par consommation, prouvé par 1200 malgré un agrégat de 900, et par 1500 pour le probe distinct. AC05 : concurrence rejouée. AC06 : règlement refusé distinct d'un règlement confirmé. AC09 : reprise 1500 puis 1700 puis 1700. AC11 : interface d'observation non réécrite. Aucun critère n'est déclaré validé pour la capacité C.

## 5. Réserves

R1. Fenêtre d'autorité non injectée. Prédicat déjà exercé. Aucun verrou nouveau. Acceptation : Morris.

R2. Exercée sur le chemin qui produit l'agrégat et le checkpoint. Compteur inchangé, hold engagé, observation connue. Plus une réserve de non-exécution.

R3. Non rejouée dans ce cycle. Le constat précédent tient : le même échec replay.id sur 7d4e83af, eae6efd0 et 0b6dd1b9, inserted false, pas de seconde ligne. Hors de ce diff. Pas de chantier FinOps.

R4. Oracle de réserve du candidat PASS. Campagne historique non reconstruite.

Limite de la preuve 6. cognitiveContinueFromFacts n'a pas été invoqué. Son court-circuit est celui de 0b6dd1b9. L'absence de second ajout est démontrée sur runNoraCognitiveTurn, qui est le producteur du delta.

## 6. Simplicité

Retiré du chemin nominal : l'agrégat SDK comme seconde incorporation, et le maximum comme rapprochement de cet agrégat avec la frontière.

Conservé : holds, CAS, fencing, garde, observations FinOps, UNRECONCILED, restitution hors contexte durable.

Aucune table, aucun ledger, aucune migration. Le Pilote ne réconcilie pas les compteurs. Nora n'est pas réécrite. Studio ne juge pas la production.

## 7. Runtime

URL http://127.0.0.1:3100
PID 51463
SHA f0b302d40c0c603d59603241fb4411295fbda716
BUILD_ID kMuh7Co9_EH5orRZa7BpL
Worktree /Users/morris/Projects/sfia-wt-next-dev-f0b302d4/projects/sfia-studio-next/web
Build hors du répertoire servi.
Version 0.0.0-dev. Schéma 032. Pas de migration.
Boot : cursor=LIVE github=REAL lane=DEV startupHold=historical
Workspace /tmp/sfia-c12-cursor-live-ws
Login 200, BUILD_ID présent. Portfolio sans session 401.

RECETTE inchangée : PID 985, port 3200, SHA 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b.
Rollback conservé : 7d4e83af. Non utilisé.
0b6dd1b9 n'est pas un checkpoint reçu.

## 8. NOT RUN

- ml4c-history-tools : E4, hors impact.
- e2e d'interface : pas de changement UI.
- ml5-e03-usage-idempotence : non rejouée. Voir R3.
- cognitiveContinueFromFacts : non invoqué. Voir la limite de la preuve 6.
- qualify:start : non utilisé.
- Aucun LIVE, aucun dispatch.

## 9. Fake / Real

Transport substitué. Conducteur, checkpoint, CAS, holds et PostgreSQL réels. SDK 0.21.0 exercé par la suite de frontière, 2 PASS.
DETERMINISTIC PROVEN pour les sept preuves au périmètre exécuté, avec la limite de la preuve 6 nommée.
Pas READY FOR REAL. Pas d'adoption. Pas de Runner E2.

## 10. Verdict

READY FOR REVIEW — E1 RESOURCE OWNERSHIP CHECKPOINT

MORRIS E2 GO PENDING

La limite de la preuve 6 est un appel non rejoué d'une fonction inchangée. Elle ne rétablit pas le double compte. Les anomalies ne sont pas closes. Aucun GO E2.

## 11. Instruction ChatGPT

Avant de répondre à Morris, lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA publié avec ce cycle. Consulter feat/next-parallel-cognitive-delegation au SHA f0b302d40c0c603d59603241fb4411295fbda716. Confronter au suivi v0.7 e06eaf98, sections 3.11 et 3.12.

Vérifier qu'un agrégat plus grand que la mesure HTTP ne relève pas le compteur, que le probe distinct s'ajoute une fois, que 1500 reste 1500, que 1700 ne devient pas 1900, que le règlement refusé ne copie pas l'agrégat, et que le diff ci-dessous est celui du candidat.

## 12. Diff de production

Le fichier de test n'est pas recopié ici en entier. Il est dans le commit. Le diff des trois fichiers de comportement et des deux notes suit.


```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 97e2f379..b9b1f5fe 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — une incorporation par consommation
+
+La frontière incorpore les tokens d'un appel lancé avec un contexte durable, et seulement si le règlement est confirmé. Le conducteur n'ajoute pas l'agrégat SDK de cet appel. Le checkpoint ajoute un reliquat explicite, nul par défaut : le probe non consommé, ou l'usage d'une réponse émise sans ce contexte. Le maximum de deux cumuls n'est plus la règle d'incorporation. Un règlement refusé laisse l'engagement et n'écrit pas l'agrégat dans le compteur.
+
 # Note factuelle — 08/12/2026 — incorporation unique

 Le checkpoint ne reconstitue plus une base en soustrayant les holds déjà incorporés. Le compteur persisté reste acquis. Le cumul du segment, qui inclut l'usage fournisseur et le probe, n'est retenu que s'il dépasse ce compteur. La présence d'un propriétaire ne suffit pas à omettre une mesure. Une restitution dont la frontière durable a déjà la mesure ne la réécrit pas. Si le marqueur d'usage n'a pas pu être écrit, la reprise conserve l'état non réconcilié.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 4e5de84b..b50ea747 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — séparation des incorporations
+
+Base `0b6dd1b959499376a0a6a9019e35e49b6fc74ced`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-cognitive-resource-ownership`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.
+
+Un appel lancé avec un contexte durable est incorporé par la frontière seule. Le conducteur n'ajoute plus l'agrégat SDK de cet appel. Le checkpoint ajoute seulement un reliquat explicite, nul par défaut : probe non consommé, ou usage d'une réponse qui n'a pas eu ce contexte. Une copie du compteur persisté n'est pas un delta. Un règlement durable refusé laisse le hold engagé et ne copie pas l'agrégat.
+
 ## ÉTAT COURANT — 08/12/2026 — simplification de l'incorporation

 Base `b2d756500bc77f55b42f2fade3fe5536e9834a2e`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognition-e1-simplification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 2d5d03f7..dd090bb2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -11,6 +11,7 @@ import {
 import {
   accumulateResources,
   checkpointCognitiveWork,
+  durableUnsettledTokens,
   evaluateGlobalResourceEnvelope,
   getCognitiveWork,
   heartbeatCognitiveWork,
@@ -198,6 +199,7 @@ export async function runCognitiveConductor(
   let qualificationSourceRevision: number | null = null;
   let revision = work.revision;
   let resources: CognitiveResources = { ...work.resources };
+  let uncheckpointedRemainder = { inputTokens: 0, outputTokens: 0 };
   let production: CognitiveProductionState = { ...work.production };
   let investigation = evaluateContractReadiness(
     neutralizeSyntheticTechnicalQuestions(work.state),
@@ -400,12 +402,33 @@ export async function runCognitiveConductor(
     });
     segmentsRun += 1;

-    resources = accumulateResources(resources, {
-      ...segment.resourcesDelta,
+    const tokenRemainder = {
+      inputTokens: Math.max(0, segment.resourcesDelta?.inputTokens ?? 0),
+      outputTokens: Math.max(0, segment.resourcesDelta?.outputTokens ?? 0),
+    };
+    uncheckpointedRemainder = tokenRemainder;
+    const persistedNow = await getCognitiveWork({
+      pilotId: input.pilotId,
+      workId: work.id,
+    });
+    const { inputTokens: remainderInput, outputTokens: remainderOutput, ...metadataDelta } =
+      segment.resourcesDelta ?? {};
+    void remainderInput;
+    void remainderOutput;
+    resources = accumulateResources(persistedNow.resources, {
+      ...metadataDelta,
       segmentCalls: 1,
       durationMs: Date.now() - started,
     });
-    const afterSegment = evaluateGlobalResourceEnvelope(resources, process.env, {
+    const envelopeView = {
+      ...resources,
+      inputTokens:
+        (persistedNow.resources.inputTokens ?? 0) +
+        tokenRemainder.inputTokens +
+        durableUnsettledTokens(persistedNow.resources),
+      outputTokens: (persistedNow.resources.outputTokens ?? 0) + tokenRemainder.outputTokens,
+    };
+    const afterSegment = evaluateGlobalResourceEnvelope(envelopeView, process.env, {
       reserveForRestitution: 12_000,
       projectedNextSegmentTokens: 0,
     });
@@ -468,6 +491,7 @@ export async function runCognitiveConductor(
           : "SEGMENT_COMPLETE",
       state: investigation,
       resources,
+      tokenRemainder,
       production,
       status: resourceSuspend ? "SUSPENDED" : "RUNNING",
       interruptCause: resourceSuspend ? suspendReason : null,
@@ -478,6 +502,7 @@ export async function runCognitiveConductor(
     });
     revision = work.revision;
     resources = work.resources;
+    uncheckpointedRemainder = { inputTokens: 0, outputTokens: 0 };

     // RB-15/22 — segment progress as métier activity (not raw SDK dump).
     if (input.conversationId && input.turnCommandId) {
@@ -653,6 +678,7 @@ export async function runCognitiveConductor(
       cause: "TECHNICAL_FAILURE_RESOURCES",
       state: work.state,
       resources,
+      tokenRemainder: uncheckpointedRemainder,
       production: work.production,
       status: "RUNNING",
       interruptCause: restored.interruptCause,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index b746cc11..af894a95 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -359,6 +359,11 @@ export async function checkpointCognitiveWork(input: {
   cause: string;
   state: InvestigationState;
   resources?: CognitiveResources;
+  /**
+   * Tokens that no durable frontier settlement owns.
+   * Default zero. A copy of the persisted counters is not a delta.
+   */
+  tokenRemainder?: { inputTokens?: number | null; outputTokens?: number | null } | null;
   production?: CognitiveProductionState;
   status?: CognitiveWorkStatus;
   interruptCause?: string | null;
@@ -447,7 +452,11 @@ export async function checkpointCognitiveWork(input: {
       current.resourcesJson,
       emptyResources(),
     );
-    const resources = mergeCheckpointResources(storedResources, input.resources);
+    const resources = mergeCheckpointResources(
+      storedResources,
+      input.resources,
+      input.tokenRemainder,
+    );
     const production =
       input.production ??
       parseJson<CognitiveProductionState>(current.productionJson, emptyProduction());
@@ -1180,34 +1189,42 @@ function holdEngagedTokens(hold: DurableEmissionHold): number {
 }

 /**
- * Persisted counters are the consumptions already incorporated.
- * The proposed total is the conductor cumulative for this segment, including
- * provider usage. Only the surplus over the persisted total is new.
- * Historical holds are not subtracted and are not added again.
+ * Persisted counters already include frontier settlements.
+ * Only an explicit remainder is added. Historical holds are not subtracted.
+ * Proposed token totals are not a second cumulative to merge.
  */
 export function mergeCheckpointResources(
   stored: CognitiveResources,
   proposed?: CognitiveResources,
+  remainder?: { inputTokens?: number | null; outputTokens?: number | null } | null,
 ): CognitiveResources {
-  if (!proposed) return stored;
+  if (!proposed && !remainder) return stored;
   const byId = new Map<string, DurableEmissionHold>();
-  for (const hold of proposed.emissionHolds ?? []) byId.set(hold.emissionId, hold);
+  for (const hold of proposed?.emissionHolds ?? []) byId.set(hold.emissionId, hold);
   for (const hold of stored.emissionHolds ?? []) byId.set(hold.emissionId, hold);
+  const inputTokens =
+    remainder != null
+      ? (stored.inputTokens ?? 0) + Math.max(0, remainder.inputTokens ?? 0)
+      : Math.max(stored.inputTokens ?? 0, proposed?.inputTokens ?? stored.inputTokens ?? 0);
+  const outputTokens =
+    remainder != null
+      ? (stored.outputTokens ?? 0) + Math.max(0, remainder.outputTokens ?? 0)
+      : Math.max(stored.outputTokens ?? 0, proposed?.outputTokens ?? stored.outputTokens ?? 0);
   return {
-    ...proposed,
-    inputTokens: Math.max(stored.inputTokens ?? 0, proposed.inputTokens ?? 0),
-    outputTokens: Math.max(stored.outputTokens ?? 0, proposed.outputTokens ?? 0),
-    cacheTokens: Math.max(stored.cacheTokens ?? 0, proposed.cacheTokens ?? 0),
-    reasoningTokens: Math.max(stored.reasoningTokens ?? 0, proposed.reasoningTokens ?? 0),
-    segmentCalls: Math.max(stored.segmentCalls ?? 0, proposed.segmentCalls ?? 0),
+    ...(proposed ?? stored),
+    inputTokens,
+    outputTokens,
+    cacheTokens: Math.max(stored.cacheTokens ?? 0, proposed?.cacheTokens ?? 0),
+    reasoningTokens: Math.max(stored.reasoningTokens ?? 0, proposed?.reasoningTokens ?? 0),
+    segmentCalls: Math.max(stored.segmentCalls ?? 0, proposed?.segmentCalls ?? 0),
     usageReconciliation: mergeUsageReconciliation(
       stored.usageReconciliation,
-      proposed.usageReconciliation,
+      proposed?.usageReconciliation,
     ),
     accountedRestitutionGenerations: [
       ...new Set([
         ...(stored.accountedRestitutionGenerations ?? []),
-        ...(proposed.accountedRestitutionGenerations ?? []),
+        ...(proposed?.accountedRestitutionGenerations ?? []),
       ]),
     ],
     emissionHolds: [...byId.values()],
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 58c06e18..aa2d176b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -185,6 +185,36 @@ export function carryUnconsumedProbeResources(input: {
   };
 }

+/**
+ * Tokens the conductor may still add.
+ * A reply launched with durableEmission is incorporated by the frontier, not here.
+ * A probe that never had that context stays in the remainder, once.
+ */
+export function segmentTokenRemainder(input: {
+  replyUsesDurableIncorporation: boolean;
+  replyInputTokens: number | null;
+  replyOutputTokens: number | null;
+  probeAddedInputTokens: number;
+  probeAddedOutputTokens: number;
+}): { inputTokens: number | null; outputTokens: number | null } {
+  const probeIn = Math.max(0, input.probeAddedInputTokens);
+  const probeOut = Math.max(0, input.probeAddedOutputTokens);
+  if (input.replyUsesDurableIncorporation) {
+    return {
+      inputTokens: probeIn > 0 ? probeIn : null,
+      outputTokens: probeOut > 0 ? probeOut : null,
+    };
+  }
+  const replyIn = input.replyInputTokens ?? 0;
+  const replyOut = input.replyOutputTokens ?? 0;
+  return {
+    inputTokens:
+      input.replyInputTokens == null && probeIn === 0 ? null : replyIn + probeIn,
+    outputTokens:
+      input.replyOutputTokens == null && probeOut === 0 ? null : replyOut + probeOut,
+  };
+}
+
 /**
  * C18 — merge determining questions from structured qualification only.
  * Never invent ANSWERED from user prose or absence of clarifications[].
@@ -1846,6 +1876,7 @@ export async function runNoraCognitiveTurn(
           },
         };
       }
+      let replyUsesDurableIncorporation = false;
       let probeCarry = carryUnconsumedProbeResources({
         workInputTokens: work.resources.inputTokens ?? 0,
         workOutputTokens: work.resources.outputTokens ?? 0,
@@ -1940,13 +1971,17 @@ export async function runNoraCognitiveTurn(
               usageReconciliationFlags(work.resources).partialUnreconciled,
             emissionHolds: work.resources.emissionHolds,
           },
-          durableEmission: work.ownerToken
-            ? {
-                pilotId: input.pilotId,
-                workId: work.id,
-                ownerToken: work.ownerToken,
-              }
-            : null,
+          durableEmission: (() => {
+            const context = work.ownerToken
+              ? {
+                  pilotId: input.pilotId,
+                  workId: work.id,
+                  ownerToken: work.ownerToken,
+                }
+              : null;
+            replyUsesDurableIncorporation = context != null;
+            return context;
+          })(),
           continuityStudio: buildStudioContinuityFromWork(
             work,
             {
@@ -2061,6 +2096,13 @@ export async function runNoraCognitiveTurn(
       // segment inside the conductor.
       const continueWork = false;
       const usage = usageFromReply(reply);
+      const remainder = segmentTokenRemainder({
+        replyUsesDurableIncorporation,
+        replyInputTokens: usage.inputTokens,
+        replyOutputTokens: usage.outputTokens,
+        probeAddedInputTokens: probeCarry.addedInputTokens,
+        probeAddedOutputTokens: probeCarry.addedOutputTokens,
+      });
       const production = documentProductionFromReply(
         work,
         reply,
@@ -2077,14 +2119,8 @@ export async function runNoraCognitiveTurn(
         technicalFailure,
         technicalBoundary,
         resourcesDelta: {
-          inputTokens:
-            usage.inputTokens == null && probeCarry.addedInputTokens === 0
-              ? null
-              : (usage.inputTokens ?? 0) + probeCarry.addedInputTokens,
-          outputTokens:
-            usage.outputTokens == null && probeCarry.addedOutputTokens === 0
-              ? null
-              : (usage.outputTokens ?? 0) + probeCarry.addedOutputTokens,
+          inputTokens: remainder.inputTokens,
+          outputTokens: remainder.outputTokens,
           reasoningTokens: usage.reasoningTokens,
           // cachedInputTokens in limits only — do not double-count in token budget
           cacheTokens: usage.cachedInputTokens,
@@ -2099,11 +2135,13 @@ export async function runNoraCognitiveTurn(
             : undefined,
           usageReconciliation: probeCarry.unknownUnreconciled
             ? "UNRECONCILED"
-            : nextUsageReconciliation(
-                undefined,
-                usage.inputTokens,
-                usage.outputTokens,
-              ),
+            : replyUsesDurableIncorporation
+              ? undefined
+              : nextUsageReconciliation(
+                  undefined,
+                  usage.inputTokens,
+                  usage.outputTokens,
+                ),
           limits: [
             ...(probeCarry.unknownUnreconciled || probeCarry.partialUnreconciled
               ? ["COGNITIVE_USAGE_UNRECONCILED"]
```
