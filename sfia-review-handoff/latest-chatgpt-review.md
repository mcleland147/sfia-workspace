# Review Pack — SFIA Studio Next — COMMON CANDIDATE

Date et heure : 2026-12-02 21:12 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Standard
Typologie : EVOL / RUN
Jalon : R5 IN PROGRESS
Macro-lot : consolidation du candidat commun ML5
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Version : NO RELEASE — 0.0.0-dev
Pack : mono-cycle. Le fichier précédent a été vidé au début, puis réécrit pour ce seul cycle.

## Décisions Morris

- Dictée : ACCEPTED WITH RESERVES. Six parcours reçus. Fidélité et confort reportés.
- WEB : USER ACCEPTED WITH RESERVES. Essai USB-C COMPLETE vers 20:53–20:54 sur reprise-isolee-pre-effet, candidat d2623541, environ deux minutes, 220 000 tokens affichés, 14 requêtes, 2 segments Luna medium, 0,01 USD estimé affiché. Couverture FinOps partielle.
- Luna-first : VALIDATED BY MORRIS. Luna medium est la ressource initiale retenue.
- Allocation adaptative LIVE : NOT PROVEN — DEFERRED.

## Local Git Truth

- worktree : /Users/morris/Projects/sfia-wt-next-dictation-20261202
- remote : origin https://github.com/mcleland147/sfia-workspace.git
- branche : fix/next-public-web-search
- main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
- HEAD avant : d2623541a769056c5938e6223caf7b5df4e93e8f
- HEAD après : 96bf91fb3af7f9dc823cee18cbea37cd84d88a9a
- parent : d2623541a769056c5938e6223caf7b5df4e93e8f
- arbre web : 1d12ea55efeb59f5599e0473a39ed33ca1f7815e
- origin vérifié : 96bf91fb3af7f9dc823cee18cbea37cd84d88a9a
- avance : 24 commits, 0 retard
- ancêtre dictée : 3fe150b7a359cc23383809705e520a35b056f24b
- ancêtre service WEB direct : d2623541a769056c5938e6223caf7b5df4e93e8f
- PR ouverte : aucune
- merge-tree vers main : exit 0, aucun conflit
- worktrees étrangers : non réécrits. Un worktree RECETTE détaché a été ajouté au SHA publié.
- handoff parent : 801efa524d66f1dd366a28053f6a26b6ad7a300d
- blob parent : 4945da3454d446237b7142d02fb77654704e4b99

## Inventaire du candidat

Vingt-quatre commits depuis main. Le diff porte 49 fichiers Next. Il contient la dictée reçue, les finitions du composer, la recherche publique sans catalogue, l'appel Responses direct, la suppression de l'agent WEB imbriqué, l'isolation des admissions, Luna-first, puis l'extension de Luna-first à la RECETTE qualifiée. Aucun fichier temporaire, secret, build ou trace privée n'est dans le diff. La branche documentaire docs/next-documentary-consolidation-20261202 n'est pas intégrée.

Commits :

- ade15645 masque WebSocket de dictée
- dba50a02 enveloppe de preuve bornée
- f5285110 erreur de dictée visible
- d84cd71e édition pendant l'écoute
- ddd4cbc8 erreur sous la rangée du composer
- 4c0890c1 champ et transcription
- 3fe150b7 taille du champ côté client, dictée reçue
- e250a669 à 188fd118 recherche publique, puis retrait du catalogue
- af66e19d à 4cbfaef8 lecture d'une page découverte
- f141547a Luna-first DEV
- d2623541 service Responses direct et admissions isolées
- 96bf91fb consolidation et Luna-first RECETTE qualifiée

## Fichiers créés dans ce cycle

Aucun. Les fichiers ajoutés par les commits antérieurs du candidat restent ceux déjà publiés : composer-dictation-reconcile.ts, ml3-composer-dictation-finish.test.ts, ml3-composer-dictation-reconcile.test.ts, ml5-luna-first-allocation.test.ts, ml5-web-admission-isolation.test.ts, ml5-web-initial-qualification-continuity.test.ts.

## Contrôle Luna-first

resolveProvisionalPolicy refuse déjà v0.2 hors DEV, et en RECETTE sans qualified-v0.2. resolveOperationalDefaultResource retourne Luna medium dès que l'identifiant résolu est v0.2. v0.1 reste Terra medium. legacy_sol et une lane non autorisée restent Sol medium. Le code de raison est COG_INITIAL_LUNA_FIRST_DEV ou COG_INITIAL_LUNA_FIRST_RECETTE. Les admissions, efforts et propositions ne changent pas. Le service WEB reste Terra medium.

## CI locale

npm run ci:qualify, exit 0. Postgres synthétique 127.0.0.1:5436, image postgres:16-alpine, base sfia_studio_next_ci, sans montage du dépôt. TypeScript du tsconfig CI : aucune ligne d'erreur. Lint du parcours : exit inclus dans le script. secret_scan=pass. Schéma : fresh_install 31 fichiers, latest 031_realization_continuity_operations. Vitest du config CI : 36/36. next build exit 0. Playwright : 2/2. Build opérateur DEV conservé : Bs2vA9GCzkfOzosNk-rrh. Tests ciblés séparés : 77/77, dont DEV, RECETTE qualifiée, RECETTE non qualifiée, v0.1 et lane STABLE.

La CI distante n'est pas déclenchée par un push de branche. Le ruleset main exige la PR et le check SFIA Studio Required Gate. Dernier run main observé avant ce cycle : 46851147402 SUCCESS. Il ne couvre pas ce candidat.

## Publication

- PRODUCT_BRANCH fix/next-public-web-search
- PRODUCT_BASE_SHA d2623541a769056c5938e6223caf7b5df4e93e8f
- PRODUCT_FINAL_SHA 96bf91fb3af7f9dc823cee18cbea37cd84d88a9a
- PRODUCT_REMOTE_SHA 96bf91fb3af7f9dc823cee18cbea37cd84d88a9a
- WEB_TREE_SHA 1d12ea55efeb59f5599e0473a39ed33ca1f7815e
- PRODUCT_COMMIT_URL https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a
- PRODUCT_COMPARE_URL https://github.com/mcleland147/sfia-workspace/compare/6042d4ff1ca8ac42f0f66f1486b0520f952fa548...96bf91fb3af7f9dc823cee18cbea37cd84d88a9a

## Manifeste RECETTE

- RECETTE_URL http://127.0.0.1:3200
- RECETTE_PID 56187
- RECETTE_SOURCE_SHA 96bf91fb3af7f9dc823cee18cbea37cd84d88a9a
- RECETTE_WEB_TREE_SHA 1d12ea55efeb59f5599e0473a39ed33ca1f7815e
- RECETTE_BUILD_ID 4qk7QQvg0sumqnuCH919R
- RECETTE_RUNTIME_VERSION 0.0.0-dev
- RECETTE_DB_NAME sfia_next_recette_ml4
- RECETTE_DB_PORT 5434
- RECETTE_SCHEMA_VERSION 031, table realization_continuity_operations présente, closure_decision_id présente. Aucune migration exécutée.
- RECETTE_DATASET 32 projets, 170 pilotes, rôle sfia_next_recette_ml4
- RECETTE_COGNITIVE_POLICY v0.2 et qualified-v0.2
- RECETTE_INITIAL_MODEL Luna medium par le code publié
- RECETTE_WEB_MODE LIVE, modèle de service absent donc Terra medium, contexte low
- RECETTE_DICTATION_MODE SFIA_COMPOSER_DICTATION=1, transport live
- RECETTE_OPENAI_MODE LIVE, clé présente
- RECETTE_CURSOR_MODE LIVE, workspace /tmp/sfia-ml5-recette-cursor-live-ws
- RECETTE_GITHUB_MODE real, mutations documentary
- mécanisme : launchd com.sfia.studio.next.recette.ml4d-ux004 et start-recette-ml5.sh
- worktree : /Users/morris/Projects/sfia-workspace-next-ml5-recette-build-96bf91fb3af7
- rollback : sauvegarde common-candidate-20261202-211003, worktree et build d265611b conservés
- entrée : page d'accès personnel chargée. Le portefeuille sans session revient à cette page. Aucun travail LIVE envoyé. Le composer est derrière la connexion GitHub déjà prévue pour cette lane.

## DEV protégé

PID 42755, http://127.0.0.1:3100, build Bs2vA9GCzkfOzosNk-rrh, source d2623541, base sfia_next_dev port 5433. Non reconstruit. Le comportement DEV de Luna-first est déjà celui du code servi. Les bases, ports et worktrees restent distincts.

## Préparation de PR

Titre proposé : feat(next): integrate dictation, public web and luna-first
Base : main 6042d4ff
Tête : fix/next-public-web-search 96bf91fb
Cible : main
PR non créée.

Body proposé :

Dictée reçue avec réserves sur 3fe150b7, ancêtre du candidat.
Recherche WEB publique sans catalogue, puis service Responses direct et admissions isolées sur d2623541. Réception USB-C COMPLETE en environ deux minutes, couverture FinOps partielle.
Luna medium est la ressource initiale en DEV et en RECETTE qualifiée v0.2. Le service WEB reste Terra medium. L'allocation adaptative LIVE est différée.
CI locale canonique exit 0. La CI distante suivra l'ouverture de la PR.
RECETTE sert 96bf91fb, build 4qk7QQvg0sumqnuCH919R, base sfia_next_recette_ml4, schéma 031.
Réserves : fidélité et confort de dictée, MP06/MP07 non clos, coût WEB incomplet, confidentialité absolue non démontrée, G-WEB-MIXED non prouvé, réception RECETTE à faire.
Conditions : pas de merge sans GO Morris après réception et check SFIA Studio Required Gate. NO RELEASE. NOT ADOPTED.

Readiness : READY FOR PR WITH DOCUMENTED RESERVES

## Bloc Roadmap proposé, non appliqué

La Roadmap protégée n'a pas été modifiée. État proposé, sans fermer Gate C, ML5, R5 ou R6 :

Au 02/12/2026, le candidat fix/next-public-web-search 96bf91fb réunit la dictée reçue avec réserves, la recherche WEB reçue avec réserves et Luna-first validé pour DEV et RECETTE qualifiée. L'allocation adaptative LIVE n'est pas démontrée. La qualification intégrée n'est pas commencée. R6 n'est pas commencé. Aucune release, aucune adoption. La RECETTE locale sert ce candidat et attend la réception Morris. La PR vers main n'est pas ouverte.

## Réserves

Fidélité et confort de dictée. MP06 et MP07 reçus avec réserves, non clos. Couverture FinOps WEB partielle. Lisibilité d'activité non requalifiée dans ce lot. Allocation adaptative LIVE non démontrée. Confidentialité absolue non démontrée. G-WEB-MIXED non prouvé. Réception RECETTE non faite. CI distante non exécutée. Cookies DEV/RECETTE sur le même hôte restent une réserve ENV-01 connue. NO RELEASE. NOT ADOPTED.

## Fake / Real

- applicable : oui
- déterministe : politique, admissions, service WEB, CI et navigateur CI
- LIVE déjà reçu en DEV : dictée avec réserves, WEB avec réserves, Luna-first
- REAL de ce cycle : runtime RECETTE au SHA Git, sans nouvel appel payant
- SCRIPTED n'est pas REAL. CI verte n'est pas une réception. Réception ciblée n'est pas la qualification globale. Merge n'est pas une adoption.
- DETERMINISTIC PROVEN n'est pas présenté comme READY FOR REAL

## Verdict

COMMON CANDIDATE CONSOLIDATED
DICTATION AND WEB PRESERVED
LUNA-FIRST UNIFIED FOR DEV AND RECETTE
LOCAL CI QUALIFICATION PASS
PRODUCT SOURCE PUBLISHED — REMOTE VERIFIED
RECETTE CANDIDATE AVAILABLE
READY FOR PR WITH DOCUMENTED RESERVES
READY FOR MORRIS RECETTE ACCEPTANCE

R5 IN PROGRESS. ML5 OPEN. DICTATION ACCEPTED WITH RESERVES. WEB USER ACCEPTED WITH RESERVES. LUNA-FIRST VALIDATED BY MORRIS. ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED. COMMON RECETTE ACCEPTANCE PENDING. QUALIFICATION INTÉGRÉE NOT STARTED. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Inventaire name-status origin/main...HEAD

```
M	projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
M	projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
M	projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
M	projects/sfia-studio-next/construction/delivery-history.md
M	projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
M	projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md
M	projects/sfia-studio-next/validation-qualite/qualification-integree/convergence-openai-studio/dossier-g-web-public-a3-20261127.md
M	projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
M	projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
M	projects/sfia-studio-next/web/src/components/figma/tokens.css
M	projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts
A	projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-reconcile.ts
M	projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
M	projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
M	projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
M	projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
M	projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
M	projects/sfia-studio-next/web/src/domains/conversation/public-web-registry.ts
M	projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
M	projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
D	projects/sfia-studio-next/web/src/domains/conversation/web-public-query-authority.ts
D	projects/sfia-studio-next/web/src/domains/conversation/web-search-authorize.ts
M	projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
D	projects/sfia-studio-next/web/tests/integration/ml5-web-query-authority.pg.test.ts
M	projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
M	projects/sfia-studio-next/web/tests/unit/cognitive-policy.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-reconcile.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-c24-web-registry-usage.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-cognitive-envelope-and-continuity.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resources.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-provider-emission-frontier.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-residual-abcd.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-t1-web-admission.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml5-web-admission-isolation.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml5-web-initial-qualification-continuity.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-web-query-authority.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-web-search-authorize.test.ts
M	projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
```

Les diffs utiles du commit de consolidation suivent. Une ligne de contexte vide est écrite (contexte vide).

## Diff — projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts

```
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts
index 8f2319d6..a890440a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts
@@ -36,7 +36,7 @@ export const HISTORICAL_SOL_DEFAULT_RESOURCE = {
(contexte vide)
 /**
  * Comparison reference for provisional v0.2 (Morris 2026-11-26).
- * Still the initial resource outside the DEV Luna-first experiment.
+ * Initial resource for v0.1, and for any provisional policy that is not v0.2.
  */
 export const PROVISIONAL_V02_DEFAULT_RESOURCE = {
   modelId: "gpt-6.1-terra",
@@ -47,11 +47,12 @@ export const PROVISIONAL_V02_DEFAULT_RESOURCE = {
 };
(contexte vide)
 /**
- * DEV-only initial resource (Morris 2026-12-02).
- * Reversible: another lane, v0.1, or legacy_sol does not use it.
+ * Initial resource once provisional v0.2 has passed the lane gate
+ * (DEV, or RECETTE with `qualified-v0.2`). Morris 2026-12-02.
+ * v0.1, legacy_sol, and an unqualified RECETTE do not use it.
  * Terra medium stays admitted and remains the comparison reference.
  */
-export const PROVISIONAL_V02_DEV_LUNA_FIRST_RESOURCE = {
+export const PROVISIONAL_V02_LUNA_FIRST_RESOURCE = {
   modelId: "gpt-6-luna",
   effort: "medium",
 } as const satisfies {
@@ -59,6 +60,9 @@ export const PROVISIONAL_V02_DEV_LUNA_FIRST_RESOURCE = {
   effort: CognitiveEffort;
 };
(contexte vide)
+/** Previous name of the v0.2 initial resource. Same value. */
+export const PROVISIONAL_V02_DEV_LUNA_FIRST_RESOURCE = PROVISIONAL_V02_LUNA_FIRST_RESOURCE;
+
 /** @deprecated alias — same default as v0.2 */
 export const PROVISIONAL_V01_DEFAULT_RESOURCE = PROVISIONAL_V02_DEFAULT_RESOURCE;
(contexte vide)
@@ -278,8 +282,9 @@ export function resolveOperationalDefaultResource(
   if (!resolved.provisionalActive) {
     return { ...HISTORICAL_SOL_DEFAULT_RESOURCE };
   }
-  if (resolved.id === "v0.2" && studioLane(env) === "DEV") {
-    return { ...PROVISIONAL_V02_DEV_LUNA_FIRST_RESOURCE };
+  // id v0.2 is returned only after the lane gate, including qualified RECETTE.
+  if (resolved.id === "v0.2") {
+    return { ...PROVISIONAL_V02_LUNA_FIRST_RESOURCE };
   }
   return { ...PROVISIONAL_V02_DEFAULT_RESOURCE };
 }
```

## Diff — projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts

```
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
index c03fd31e..125c3e6e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
@@ -19,6 +19,7 @@ export {
   HISTORICAL_SOL_DEFAULT_RESOURCE,
   PROVISIONAL_V01_DEFAULT_RESOURCE,
   PROVISIONAL_V02_DEFAULT_RESOURCE,
+  PROVISIONAL_V02_LUNA_FIRST_RESOURCE,
   PROVISIONAL_V02_DEV_LUNA_FIRST_RESOURCE,
   activeProvisionalPolicyId,
   resolveProvisionalPolicy,
```

## Diff — projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts

```
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index 59f0617f..6738d986 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -528,10 +528,10 @@ export function buildCognitivePolicy(
   if (
     !opts?.modelHint &&
     admitted.modelId === "gpt-6-luna" &&
-    admitted.effort === "medium" &&
-    studioLane() === "DEV"
+    admitted.effort === "medium"
   ) {
-    reasonCodes.push("COG_INITIAL_LUNA_FIRST_DEV");
+    if (studioLane() === "DEV") reasonCodes.push("COG_INITIAL_LUNA_FIRST_DEV");
+    if (studioLane() === "RECETTE") reasonCodes.push("COG_INITIAL_LUNA_FIRST_RECETTE");
   }
(contexte vide)
   return {
```

## Diff — projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resources.test.ts

```
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resources.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resources.test.ts
index edeaff1f..3b8e082b 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resources.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resources.test.ts
@@ -49,7 +49,7 @@ describe("ML5 E02 — cognitive resource catalog", () => {
     expect(NORA_STUDY_MODEL).toBe("gpt-6.2-sol");
   });
(contexte vide)
-  it("starts DEV v0.2 on Luna medium and keeps Terra on qualified RECETTE", () => {
+  it("starts v0.2 on Luna medium for DEV and qualified RECETTE only", () => {
     const prevLane = process.env.STUDIO_LANE;
     const prevPolicy = process.env.SFIA_COG_PROVISIONAL_POLICY;
     const prevAdmit = process.env.SFIA_COG_PROVISIONAL_RECETTE_ADMIT;
@@ -68,10 +68,38 @@ describe("ML5 E02 — cognitive resource catalog", () => {
(contexte vide)
       process.env.STUDIO_LANE = "RECETTE";
       process.env.SFIA_COG_PROVISIONAL_RECETTE_ADMIT = "qualified-v0.2";
+      expect(resolveOperationalDefaultResource()).toEqual({
+        modelId: "gpt-6-luna",
+        effort: "medium",
+      });
+      const recette = buildCognitivePolicy("Une question ordinaire", "OPERATIONAL_PROVISIONAL");
+      expect(recette.modelRequested).toBe("gpt-6-luna");
+      expect(recette.reasonCodes).toContain("COG_INITIAL_LUNA_FIRST_RECETTE");
+      expect(recette.reasonCodes).not.toContain("COG_INITIAL_LUNA_FIRST_DEV");
+
+      delete process.env.SFIA_COG_PROVISIONAL_RECETTE_ADMIT;
+      expect(resolveOperationalDefaultResource()).toEqual({
+        modelId: "gpt-6.2-sol",
+        effort: "medium",
+      });
+      const unqualified = buildCognitivePolicy("Une question ordinaire", "OPERATIONAL_PROVISIONAL");
+      expect(unqualified.modelRequested).toBe("gpt-6.2-sol");
+      expect(unqualified.reasonCodes).not.toContain("COG_INITIAL_LUNA_FIRST_RECETTE");
+
+      process.env.STUDIO_LANE = "DEV";
+      process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.1";
       expect(resolveOperationalDefaultResource()).toEqual({
         modelId: "gpt-6.1-terra",
         effort: "medium",
       });
+
+      process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
+      process.env.STUDIO_LANE = "STABLE";
+      expect(resolveOperationalDefaultResource()).toEqual({
+        modelId: "gpt-6.2-sol",
+        effort: "medium",
+      });
+
       process.env.STUDIO_LANE = "DEV";
       const explicit = buildCognitivePolicy("Une question ordinaire", "OPERATIONAL_PROVISIONAL", {
         modelHint: "gpt-6.1-terra",
```

## Diff — projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md

```
diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index 647f2172..a233fde3 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Contrat technique intégré : allocation cognitive, WEB sécurisé et FinOps
(contexte vide)
-> **Arbitrage Morris du 02/12/2026.** Le parcours produit envoie au worker isolé uniquement la requête publique choisie par Nora, après contrôle des secrets, identifiants et marqueurs privés. Il n'y a plus de catalogue, de `publicTopicRef`, d'acte `AUTHORIZE_PUBLIC_QUERY`, ni de HumanDecision pour une recherche publique ordinaire. Les quotas de campagne ne s'appliquent pas à l'usage normal. Les mécanismes partagés de comptabilité et la séparation query-only restent. Une URL découverte dont la note conserve un extrait reste ouvrable au segment suivant. Si le tour s'arrête après une découverte sans lecture, le conducteur accorde un segment supplémentaire pour ouvrir la page, une seule fois. La qualification initiale d'un tour Travail ne court-circuite plus ce segment lorsqu'un objectif et une URL découverte sont déjà là. Elle ne rattache pas cette qualification indisponible à un travail existant. Les exigences de catalogue plus bas sont historiques. Le service WEB appelle directement Responses avec `web_search` (contexte `low`) sur Terra medium. L'agent imbriqué et son `maxTurns` sont retirés. L'admission de cet appel ne remplace pas celle de Nora et n'hérite pas de son `previous_response_id`. Luna reste refusé pour l'outil hébergé tant qu'un essai de compatibilité n'est pas arbitré. En DEV, politique v0.2, Nora démarre sur Luna medium, ressource initiale validée par Morris. RECETTE qualifiée conserve Terra medium. Une erreur fournisseur qui laisse l'objectif de qualification vide n'empêche pas une lecture unique lorsque la demande du Pilote et des URL attestées sont déjà là. Cette lecture ne valide pas la qualification.
+> **Arbitrage Morris du 02/12/2026.** Le parcours produit envoie au worker isolé uniquement la requête publique choisie par Nora, après contrôle des secrets, identifiants et marqueurs privés. Il n'y a plus de catalogue, de `publicTopicRef`, d'acte `AUTHORIZE_PUBLIC_QUERY`, ni de HumanDecision pour une recherche publique ordinaire. Les quotas de campagne ne s'appliquent pas à l'usage normal. Les mécanismes partagés de comptabilité et la séparation query-only restent. Une URL découverte dont la note conserve un extrait reste ouvrable au segment suivant. Si le tour s'arrête après une découverte sans lecture, le conducteur accorde un segment supplémentaire pour ouvrir la page, une seule fois. La qualification initiale d'un tour Travail ne court-circuite plus ce segment lorsqu'un objectif et une URL découverte sont déjà là. Elle ne rattache pas cette qualification indisponible à un travail existant. Les exigences de catalogue plus bas sont historiques. Le service WEB appelle directement Responses avec `web_search` (contexte `low`) sur Terra medium. L'agent imbriqué et son `maxTurns` sont retirés. L'admission de cet appel ne remplace pas celle de Nora et n'hérite pas de son `previous_response_id`. Luna reste refusé pour l'outil hébergé tant qu'un essai de compatibilité n'est pas arbitré. Politique v0.2, Nora démarre sur Luna medium en DEV et en RECETTE lorsque `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2`. Sans cette admission, la politique provisoire reste refusée. Terra medium reste le modèle du service WEB et la référence de comparaison. Une erreur fournisseur qui laisse l'objectif de qualification vide n'empêche pas une lecture unique lorsque la demande du Pilote et des URL attestées sont déjà là. Cette lecture ne valide pas la qualification.
(contexte vide)
 > **Suivi factuel de qualification 27/11 :** [bilan convergence](../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md), [manifeste](../exploitation/manifestes/ml5-recette-cutover-manifest-20261127.md) et [PV MaintiPlan](../validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md). 120/1M/2M configurés selon Cursor ; T08 909844 tokens cumulés, 40 requêtes, 6 segments Sol medium, estimation 1,05 USD, durée perçue ~15 min. Aucun constat causal avant inspection du candidat local : vérifier politique effective, modèle proposé/admis/appliqué, permissions RECETTE, overrides, latences par frontière, répétitions et compteurs. Admin/WEB OFF, historique cross-lane non réécrit ; aucune modification du contrat technique.
(contexte vide)
```

## Diff — projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
index 16882151..6c8f24e7 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
@@ -219,7 +219,7 @@ Ces lignes couvrent les principales familles sans prétendre recenser toutes les
(contexte vide)
 La sélection du premier modèle précède nécessairement le jugement de Nora. Cible : **ressource initiale calibrée et qualification intégrée au premier segment**. Ne pas imposer un appel de classification dédié sur tout échange. Pour une demande simple correctement qualifiée et directement réalisable, traiter dans le même segment. Pour une demande nécessitant un travail plus profond, produire une stratégie et proposer les moyens de continuation avant les étapes critiques.
(contexte vide)
-Comparer initialement Luna M, Terra M et Sol M (Sol = référence opérationnelle historique, non oracle de vérité). Terra M est hypothèse de démarrage équilibrée, non décision définitive. Morris a validé Luna medium comme ressource initiale de travail et de qualification pour la suite Next. L'allocation adaptative sera observée plus tard. Ce n'est pas une promotion RECETTE ou STABLE. Terra medium reste la référence de comparaison hors DEV. Si Luna présente une qualité suffisante sur l'ensemble des cas qu'elle doit recevoir, elle peut devenir ressource initiale ; si Terra ne suffit pas, conserver Sol ou effort supérieur réellement utile. Examiner spécifiquement les erreurs silencieuses, l'incapacité d'un modèle économique à reconnaître une difficulté et les conséquences d'une mauvaise qualification. Ne pas sélectionner uniquement sur auto-évaluation/confidence. Réutiliser la qualification structurée existante et les informations du travail repris ; aucun second classifieur sémantique permanent.
+Comparer initialement Luna M, Terra M et Sol M (Sol = référence opérationnelle historique, non oracle de vérité). Terra M est hypothèse de démarrage équilibrée, non décision définitive. Morris a validé Luna medium comme ressource initiale de travail et de qualification pour la suite Next, en DEV et en RECETTE lorsque la politique v0.2 est admise par `qualified-v0.2`. L'allocation adaptative reste différée. Ce n'est pas une promotion STABLE. Terra medium reste la référence de comparaison et le modèle du service WEB. Si Luna présente une qualité suffisante sur l'ensemble des cas qu'elle doit recevoir, elle peut devenir ressource initiale ; si Terra ne suffit pas, conserver Sol ou effort supérieur réellement utile. Examiner spécifiquement les erreurs silencieuses, l'incapacité d'un modèle économique à reconnaître une difficulté et les conséquences d'une mauvaise qualification. Ne pas sélectionner uniquement sur auto-évaluation/confidence. Réutiliser la qualification structurée existante et les informations du travail repris ; aucun second classifieur sémantique permanent.
(contexte vide)
 Sortie conceptuelle de qualification (pas schéma physique imposé) : objectif/résultat, intentions, contraintes et restrictions, ambiguïtés déterminantes, questions et sources utiles, difficulté et capacités nécessaires, stratégie, ressource proposée pour étape suivante, justification fonctionnelle concise et conditions d'approfondissement. Si ambiguïté à risque ou source/autorisation indispensable manque, clarification ou suspension honnête. L'admission serveur ne juge pas intellectuellement le sens de la demande.
(contexte vide)
```

## Diff — projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md

```
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
index 5860faad..a75f94cd 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
@@ -35,11 +35,15 @@ Le 02/12/2026 vers 19:15 et 19:26 (Europe/Paris), Morris a reçu deux réponses
(contexte vide)
 Le même soir, vers 20:02 Europe/Paris, sur « Prototype situations fictives » (`proj_46b9a462-8b62-4f13-820b-2118791f07a0`, tour `tcmd_7683f0e3-554e-4632-8583-be9cb2cf522c`, génération `gen_3a13c8fa-751a-4560-910b-9ac1d7c41f34`), la même question USB-C a découvert les pages officielles puis s'est arrêtée en UNKNOWN. Une recherche isolée a réussi. La catégorie enregistrée est PROVIDER_ERROR. La qualification indisponible n'a pas d'objectif, donc la lecture unique ne partait pas. Morris a validé Luna medium comme ressource initiale. L'allocation adaptative n'est plus dans le périmètre du correctif WEB. La réception de la recherche corrigée n'est pas faite.
(contexte vide)
-Vers 20:27, sur « Assistant de conduite » (`proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8`, tour `tcmd_d2515346-ed9e-4a76-b8c1-667488db8f60`), la même question s'arrête encore en UNKNOWN. Deux recherches Terra réussissent, puis les deux générations Luna (`gen_db132466-2c90-4028-862d-3f427c6294d9`, `gen_0a05d9f1-8342-499e-a51f-6d51679db04b`) sont refusées par `ProviderEmissionRefusedError`, même empreinte `8ec9a0b7fe5cde1f`. La reproduction sur la frontière réelle donne `MODEL_EFFORT_NOT_ADMITTED` : l'admission Terra écrase le contexte Luna. Morris autorise l'option C, un appel Responses direct, et une admission propre à chaque invocation. La réception LIVE reste à faire.
+Vers 20:27, sur « Assistant de conduite » (`proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8`, tour `tcmd_d2515346-ed9e-4a76-b8c1-667488db8f60`), la même question s'arrête encore en UNKNOWN. Deux recherches Terra réussissent, puis les deux générations Luna (`gen_db132466-2c90-4028-862d-3f427c6294d9`, `gen_0a05d9f1-8342-499e-a51f-6d51679db04b`) sont refusées par `ProviderEmissionRefusedError`, même empreinte `8ec9a0b7fe5cde1f`. La reproduction sur la frontière réelle donne `MODEL_EFFORT_NOT_ADMITTED` : l'admission Terra écrase le contexte Luna. Morris autorise l'option C, un appel Responses direct, et une admission propre à chaque invocation.
+
+Le 02/12 vers 20:53–20:54, sur le projet `reprise-isolee-pre-effet` et le candidat `d2623541`, Morris reçoit une réponse USB-C correcte, structurée, sourcée et COMPLETE, en environ deux minutes ou moins, contre 7 min 51 s sur l'ancienne architecture. L'affichage rapporte 220 000 tokens, 14 requêtes fournisseur, 2 segments Luna medium et 0,01 USD estimé. La couverture FinOps reste partielle : le coût complet du service WEB n'est pas attesté. Morris accepte la restitution et le temps de réponse, avec cette réserve. Aucun nouveau chantier WEB n'est ouvert.
+
+Morris demande ensuite le candidat commun. La dictée reçue sur `3fe150b7` est déjà ancêtre. Luna medium devient la ressource initiale de la RECETTE lorsque v0.2 est admis par `qualified-v0.2`. Le gate RECETTE reste. v0.1, une RECETTE non admise et les autres lanes conservent leur comportement. L'allocation adaptative LIVE n'est pas démontrée et reste différée. Cette intégration ne clôt ni ML5, ni R5, ni R6. G-WEB-MIXED n'est pas déclaré PASS. La confidentialité absolue n'est pas démontrée.
(contexte vide)
 ## Checkpoint de reprise — 02/12/2026, après l'essai utilisateur de 18:18–18:19 (Europe/Paris)
(contexte vide)
-**Verdict courant : DICTATION ACCEPTED WITH RESERVES / WEB SIMPLIFIED IMPLEMENTED — USER ACCEPTANCE FAILED / QUALIFICATION INTÉGRÉE NOT STARTED.** Le GO Morris de fin de chat autorise la présente capitalisation documentaire D1 sur la branche WEB, sans changement de code, de runtime, de gouvernance ni de stratégie de qualification. Le WEB reste le seul prérequis fonctionnel immédiat à résoudre.
+**Verdict courant : DICTATION ACCEPTED WITH RESERVES / WEB USER ACCEPTED WITH RESERVES / LUNA-FIRST VALIDATED BY MORRIS / ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED / COMMON RECETTE ACCEPTANCE PENDING / QUALIFICATION INTÉGRÉE NOT STARTED.** Les paragraphes ci-dessous décrivent l'état observé au moment de leur rédaction. Le checkpoint du 02/12 en tête du dossier porte les décisions ultérieures.
(contexte vide)
 ### Vérité Git et environnements
(contexte vide)
@@ -54,7 +58,7 @@ Vers 20:27, sur « Assistant de conduite » (`proj_b95fa995-bd4f-48c1-b9e7-bbc3e
(contexte vide)
 ### Capitalisation de la journée : dictée
(contexte vide)
-Correction du WebSocket (bufferutil optionnel, WS_NO_BUFFER_UTIL), visibilité des erreurs du microphone, preuve LIVE réelle, suppression de la limitation temporaire à un essai, édition interactive du texte pendant écoute et réconciliation déterministe, annulation préservant le brouillon, dictées successives, auto-agrandissement et onde temporelle défilante, paramètres français de gpt-live-transcribe. Le premier essai LIVE est rapporté à 31,6 s / 1 392 640 octets PCM / 0,00822 USD estimé. Six parcours fonctionnels explicitement réussis par Morris : dictée, correction pendant écoute, poursuite après correction, finalisation, nouvelle dictée, annulation avec brouillon. Finitions reçues avec réserves le 02/12 ; fidélité et confort perfectibles, amélioration supplémentaire reportée. MP06/MP07 restent formellement ouverts à réconcilier avec les preuves ; ne pas relancer un lot audio. Handoff de dernière livraison dictée : `4a1d183073c20e6ad982f95a09a3b57e50a4d347`.
+Correction du WebSocket (bufferutil optionnel, WS_NO_BUFFER_UTIL), visibilité des erreurs du microphone, preuve LIVE réelle, suppression de la limitation temporaire à un essai, édition interactive du texte pendant écoute et réconciliation déterministe, annulation préservant le brouillon, dictées successives, auto-agrandissement et onde temporelle défilante, paramètres français de gpt-live-transcribe. Le premier essai LIVE est rapporté à 31,6 s / 1 392 640 octets PCM / 0,00822 USD estimé. Six parcours fonctionnels explicitement réussis par Morris : dictée, correction pendant écoute, poursuite après correction, finalisation, nouvelle dictée, annulation avec brouillon. Finitions reçues avec réserves le 02/12 ; fidélité et confort perfectibles, amélioration supplémentaire reportée. Les six parcours couvrent la connexion, l'écoute, la correction, la finalisation, une nouvelle dictée et l'annulation. MP06 et MP07 sont donc reçus avec réserves sur ces parcours, et restent ouverts : le contrat de fidélité, de confort et de jugement complet de l'onde n'est pas soldé. Ne pas relancer un lot audio. Handoff de dernière livraison dictée : `4a1d183073c20e6ad982f95a09a3b57e50a4d347`.
(contexte vide)
 ### Capitalisation de la journée : WEB
(contexte vide)
@@ -298,8 +302,8 @@ Ces dimensions ne constituent pas huit lots. Une même campagne peut en couvrir
 | ML5 Livraison 1 | Réception globale absente | MaintiPlan 17 MP, Equipéo et 17 contrôles RECETTE ; rapprocher corrections et preuves, MP/contrôles restent ouverts au dernier checkpoint connu |
 | Cognition Nora | Preuves positives partielles | Qualité, pertinence des outils, contexte long, production/révision et analyse post-réalisation |
 | Intelligence documentaire | Couverture et qualité | Recherche hybride, actualisation des index, droits, provenance, erreurs et ambiguïtés |
-| WEB | USER ACCEPTANCE FAILED sur 188fd118 | Sources découvertes mais non ouvertes ; statut UNKNOWN, réponse structurée indisponible. Diagnostiquer le tour exact sans réintroduire catalogue ni autorisation. |
-| Dictée | ACCEPTED WITH RESERVES sur 3fe150b7 | Six parcours reçus, finition acceptée avec réserves ; MP06/07 à réconcilier formellement, optimisation reportée. |
+| WEB | USER ACCEPTED WITH RESERVES sur d2623541 | Réponse USB-C COMPLETE vers 20:53. Couverture FinOps partielle. G-WEB-MIXED non prouvé. Les échecs antérieurs restent historiques. |
+| Dictée | ACCEPTED WITH RESERVES sur 3fe150b7 | Six parcours reçus. MP06/MP07 reçus avec réserves et non clos : fidélité, confort et jugement complet de l'onde restent ouverts. |
 | FinOps | Corrélation/attribution | Mesure locale, projection, modèle/effort, consommation réelle et périmètre fournisseur |
 | L2 Lot 1 | NOT ACCEPTED | Qualification positive contractualisation, Q1→Q2, campagne neuve |
 | L2 Lot 2 | Réserves DEV | Résilience, ambiguïtés, réconciliation, normalisation SDK et collecte PARTIAL |
@@ -310,8 +314,8 @@ Ces dimensions ne constituent pas huit lots. Une même campagne peut en couvrir
 | Triple restitution | Quatre échecs rapportés | Reproduire et comparer à baseline ; antériorité non démontrée indépendamment |
 | TypeScript | 16 diagnostics rapportés | Identifier et qualifier les diagnostics réels ; ne pas se limiter au comptage |
 | GitHub REAL | Preuves partielles | Lecture autorisée au SHA exact, écritures/PR/merge sous mandats, ACK-loss/retry et droits |
-| CI | Non exécutée pour candidat ML5 | Gate d'intégration et validations autorisées ; aucun CI PASS déduit |
-| RECETTE | Identité à réconcilier | SHA/build, dataset, schéma, isolation, rollback et preuves avant mise à disposition/promotion |
+| CI | Locale de ce lot à consigner dans delivery-history | La CI distante pré-merge attend l'ouverture de la PR. Un push de branche ne la déclenche pas. |
+| RECETTE | Candidat commun à recevoir par Morris | Schéma 031 déjà présent sur `sfia_next_recette_ml4`. Réception utilisateur distincte de la mise à disposition. |
(contexte vide)
 Chaque entrée renvoie à son registre propriétaire lors de la qualification. Distinguer comportement incorrect démontré (correction), capacité absente (écart de couverture), capacité présente non exercée (qualification), limite connue assumée (réserve), preuve applicable (capitalisation), évolution souhaitable (arbitrage). Ne pas solder une réserve par simple mention.
(contexte vide)
```

## Diff — projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md

```
diff --git a/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md b/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
index d42066c0..edca91d6 100644
--- a/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
+++ b/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
@@ -88,6 +88,10 @@ Aucun D3 pendant transcription. Cancel restaure baseline. Terminaux stables. Tim
 - BUILD `dRmFP_CKHNL8g6MOXuA1q` · digest `0a64a261…`
 - Flags restaurés OFF après qualify
(contexte vide)
+## Complément 2026-12-02 — réception utilisateur
+
+Morris a reçu six parcours : dictée, correction pendant l'écoute, poursuite, finalisation, nouvelle dictée, annulation avec brouillon. MP06 et MP07 sont reçus avec réserves sur ces parcours. Ils ne sont pas clos : la fidélité, le confort et le jugement complet de l'onde restent ouverts. Aucune optimisation supplémentaire n'est engagée.
+
 ## Reporté RECETTE (arbitrage Morris)
(contexte vide)
 - Microphone réel · qualité FR · vocabulaire technique · latence perçue
```

## Diff — projects/sfia-studio-next/construction/delivery-history.md

```
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 67ce9bae..d05b7b55 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-COMMON-CANDIDATE
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: branche `fix/next-public-web-search`, puis RECETTE `127.0.0.1:3200` au SHA de ce commit. DEV `127.0.0.1:3100` reste sur `d2623541` jusqu'au prochain remplacement.
+- **branch**: `fix/next-public-web-search`
+- **HEAD_base**: `d2623541a769056c5938e6223caf7b5df4e93e8f`
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: le candidat commun conserve la dictée reçue, le service WEB Responses direct, la suppression de l'agent imbriqué et l'isolation des admissions. Luna medium devient aussi la ressource initiale de la RECETTE lorsque v0.2 est admis par `qualified-v0.2`. Le gate RECETTE, les admissions, les efforts et l'allocation adaptative ne changent pas. Le service WEB reste Terra medium.
+- **preuves**: `3fe150b7` est ancêtre. Morris a reçu la dictée avec réserves et, vers 20:53, une réponse USB-C COMPLETE en environ deux minutes, avec une couverture FinOps partielle. Les tests de politique couvrent DEV v0.2, RECETTE qualifiée, RECETTE non qualifiée, v0.1 et une lane non autorisée.
+- **reserves**: fidélité et confort de dictée. Couverture FinOps WEB partielle. Allocation adaptative LIVE non démontrée. Confidentialité absolue non démontrée. G-WEB-MIXED non prouvé. MP06 et MP07 reçus avec réserves, non clos. Réception RECETTE à faire. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-WEB-DIRECT-RESPONSES
(contexte vide)
 - **date_local**: 2026-12-02 (Europe/Paris)
```

END OF REVIEW PACK
