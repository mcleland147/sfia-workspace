# Review pack FULL — finalisation du rattachement et livraison DEV

Date : 2026-12-04, 17:50 Europe/Paris.
Mandat : GO — NEXT COGNITIVE ATTACHMENT — TARGETED COMPLETION AND DEV DELIVERY.
Cycle : 08 Delivery. Profil : Standard. Typologie : RUN — correction.
Classe : NO RELEASE. Version technique : 0.0.0-dev.

## Git Truth Check

Worktree : /Users/morris/Projects/sfia-wt-next-cognitive-attachment-20261204
Branche : fix/next-cognitive-work-attachment
HEAD de départ : da306f99fa173dd35d02e16b2ddc9185ad66285b
Parent de départ : 4ba2ce87fb6faa954a9144bc1f2bf1f963037efc
origin/main : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
HEAD final : 5f41cc4f3cfc46c5fcb1612868b7bb2c2c999890
Parent final : da306f99fa173dd35d02e16b2ddc9185ad66285b
Arbre : c8f00401335ee8c668a6044ba0fec3ebdb2a9ded
Arbre Next : a74fc513a171cc37f6cfbb05bf99559b83002348
Arbre web : 6a289c0a96bbd7ad41d85a7331d80674f0ebcdff
Arbre web/src : ec1e01a67defbf7434b9b14791025637b75147af
Aucun rebase, reset, stash ni nettoyage. Branche produit non poussée.

## Diagnostic d'entrée

da306f99 aligne le probe sur `relation` et rend la récupération technique actionnable sans COMPLETE. Trois écarts restaient ouverts : le contact fournisseur déduit de toute tentative HTTP, des assertions SDK conditionnelles, et l'absence de clic navigateur.

## Corrections

1. Le catch du probe appelle `summarizeFailedEmissionUsage`. Un contact n'est YES que si le contact synthétisé est COMMITTED. Un appel `input_tokens` seul ne crée pas de ligne de génération. Les jetons mesurés sont repris ; les jetons absents restent nuls. Aucune seconde fonction de synthèse.
2. Le test d'intégration installe un seul transport avant le premier client SDK, puis exige le corps du probe et le corps de la reprise. L'absence d'appel fait échouer le test. La reprise n'est acceptée qu'après un appel d'outil suivi d'un second appel du conducteur.
3. Le parcours navigateur a été exercé sur un serveur isolé, port 3194, base `sfia_next_e2e`, transport substitué. Le bouton indépendant était activé, le clic a renvoyé la demande intégrale, et le choix précédent est devenu historique. La réponse consolidée du conducteur n'a pas été observée : la frontière d'émission a refusé la génération (`ProviderEmissionRefusedError`) avant l'appel HTTP. Le test PostgreSQL, lui, observe la réponse consolidée.

## Blast radius

Un catch d'échec du probe et les tests qui l'observent. Aucune politique d'admission, aucun plafond, aucun modèle, aucune migration.

## Fichiers créés

Aucun.

## Diff stat

```
.../conducteur-cognitif-et-production-nora.md      |  2 +-
 .../suivi-conduite-cognitive-et-delegation.md      |  2 +-
 .../construction/delivery-history.md               |  2 +-
 projects/sfia-studio-next/governance/roadmap.md    |  2 +-
 ...egistre-couverture-et-revue-de-developpement.md |  2 +
 .../dossier-qualification-integree.md              |  2 +-
 .../rapport-qualification-n02-20261203.md          |  4 ++
 .../web/src/domains/conversation/nora-adapter.ts   | 70 ++++++++++++++++----
 .../cognitive-work-attachment.pg.test.ts           | 77 ++++++++++++++++------
 .../unit/ml5-structured-output-failure.test.ts     | 10 +++
 10 files changed, 134 insertions(+), 39 deletions(-)
```

## Diff utile

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index ef45899d..3afce029 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -120,7 +120,7 @@ Chemins relatifs à `web/src/domains/` sauf mention. Les noms actuels sont obser

 ## As-built — parcours du 04/12, fin de journée

-Le chemin servi est une invocation Nora. Lorsqu'un travail est déjà ouvert, le probe ne qualifie que le champ `relation` et ne répond pas à la demande. Le conducteur suivant reçoit les outils admis et conserve `cognitiveWorkRelation`. Un échec technique du probe laisse le tour inconnu et peut offrir une récupération explicite. Sans travail ouvert, le premier appel complet peut encore porter la réponse. Une URL découverte ne crée pas de travail et ne masque pas un échec de qualification. Le spécialiste de lecture est un outil facultatif, avec sa propre admission, hors web. Le conducteur garde le bail, l'enveloppe et l'état terminal. Rien de ceci n'est adopté.
+Le chemin servi est une invocation Nora. Lorsqu'un travail est déjà ouvert, le probe ne qualifie que le champ `relation` et ne répond pas à la demande. Le conducteur suivant reçoit les outils admis et conserve `cognitiveWorkRelation`. Un échec technique du probe laisse le tour inconnu et peut offrir une récupération explicite. Le contact fournisseur de cet échec reprend la synthèse déjà utilisée par le conducteur : un comptage seul n'est pas une génération, et un essai incertain n'est pas un contact confirmé. Sans travail ouvert, le premier appel complet peut encore porter la réponse. Une URL découverte ne crée pas de travail et ne masque pas un échec de qualification. Le spécialiste de lecture est un outil facultatif, avec sa propre admission, hors web. Le conducteur garde le bail, l'enveloppe et l'état terminal. Rien de ceci n'est adopté.

 ## 6. Allocation et conduite adaptatives

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md b/projects/sfia-studio-next/construction/chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md
index 54c57901..87102fe4 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md
@@ -239,7 +239,7 @@ Quatre écarts de la revue du snapshot `7ddf876e` sont corrigés. Les choix de r

 Contrôle de comptabilisation du 4 décembre, après la revue du snapshot `8e670269`. Le conducteur de cette branche ne relance pas de segment dans la même invocation. Une frontière technique avec un plafond de trois segments n'a produit qu'un segment. Le probe de 40/12 et le conducteur de 100/25 sont persistés une fois, à 140/37. La reprise du même travail ajoute 100/25 et ne réintroduit pas le probe. Le travail non sélectionné reste à zéro. Une sortie de probe inconnue n'est pas convertie en zéro ni comptée deux fois.

-L'essai RECETTE de 16:26 sur `4ba2ce87` a rejeté le probe : note `PROVIDER_SCHEMA_OR_OUTPUT`, tour `UNKNOWN`, choix présents mais non finalisés, donc affichés comme expirés. Le probe demande maintenant uniquement `relation`. Un identifiant nul est une absence, pas une erreur. Le champ `cognitiveWorkRelation` n'est plus demandé au probe ; il reste celui du conducteur. Une récupération technique serveur reste actionnable sans déclarer le tour `COMPLETE`. Le texte exact du modèle n'a pas été conservé. RECETTE non redéployée. N02 non clos. N03 ON HOLD.
+L'essai RECETTE de 16:26 sur `4ba2ce87` a rejeté le probe : note `PROVIDER_SCHEMA_OR_OUTPUT`, tour `UNKNOWN`, choix présents mais non finalisés, donc affichés comme expirés. Le probe demande uniquement `relation`. Un identifiant nul est une absence. Le champ `cognitiveWorkRelation` reste celui du conducteur. Une récupération technique reste actionnable sans déclarer le tour `COMPLETE`. L'échec du probe qualifie le contact avec la synthèse d'émission déjà utilisée par le conducteur : un comptage seul n'est pas une génération, et un essai incertain n'est pas un contact confirmé. RECETTE non redéployée. N02 non clos. N03 ON HOLD.

 ## 23. Réception Morris — 04/12

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index a9d43ba5..cee1bcce 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -4,7 +4,7 @@
 - **Cycle** : 08 Delivery / Standard / INC
 - **Nature** : le probe de rattachement ne répond plus à la demande. Il ne qualifie que la relation. Le conducteur suivant retrouve les outils admis. Une relation CLARIFY n'attache plus un travail. Branche `fix/next-cognitive-work-attachment`, base `28b4c93c`. RECETTE non mise à jour. N02 non reçu définitivement.
 - **Versioning** : 0.0.0-dev · schéma 031 · NO RELEASE · NOT ADOPTED
-- **Statut** : CORRECTION CANDIDATE DEV — contrat du probe aligné sur `relation`, récupération technique actionnable sans COMPLETE ; RECETTE `4ba2ce87` non remplacée ; N02 non reçu
+- **Statut** : DEV DEPLOYED — le probe en échec réutilise la synthèse d'émission existante ; les tests SDK échouent si le transport ne voit pas l'appel ; RECETTE `4ba2ce87` non remplacée ; N02 non reçu

 ## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-INTEGRATION-PREPARATION

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index ab087fa4..43cc738e 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -14,7 +14,7 @@ Viabilité LIVE ponctuelle observée avec réserves (trois COMPLETE, environ 0,0

 **Réception Morris du 04/12 : ACCEPTED WITH RESERVES — COGNITIVE REFACTORING.** Candidat reçu `d6a5fa36768d8a967e2e84c94d5b6b15855c1bfb`, arbre web `a1b08e51fcc01d75c617c96d8337cbf422bed0fe`, build servi `46jsEaAfwGwF-AyLHP3hc`. La réception porte sur les preuves disponibles : conduite native, qualification proportionnée, délégation lecture seule, allocation adaptative, convergence Nora / Studio, continuité, protection, restitution, terminaison et recherche web corrigée. Elle ne vaut ni qualification exhaustive, ni adoption, ni clôture de ML5.

-La refonte est intégrée dans `main` par la PR #695, commit `28b4c93c`. L'essai RECETTE du 4 décembre sur `4ba2ce87` a rejeté le probe et a laissé les choix inutilisables. Le candidat suivant aligne le probe sur `relation` et sépare la récupération de la finalisation du tour. Il n'est pas servi en RECETTE. N02 n'est pas reçu. N03 reste ON HOLD.
+La refonte est intégrée dans `main` par la PR #695, commit `28b4c93c`. L'essai RECETTE du 4 décembre sur `4ba2ce87` a rejeté le probe et a laissé les choix inutilisables. Le candidat servi en DEV aligne le probe sur `relation`, sépare la récupération de la finalisation, et qualifie l'émission en échec avec la synthèse existante. Il n'est pas servi en RECETTE. N02 n'est pas reçu. N03 reste ON HOLD.

 Réserves conservées, sans chantier autonome : Git LIVE non joué ; délégation LIVE non observée ; modèle appliqué UNVERIFIED ; comparaison mono-agent non qualifiée ; FinOps CT-10/11 différés ; D7 intégré non exhaustif ; restitution sous contrainte encore à compléter sur un parcours documentaire intégré ; vigilance sur les répétitions, reconductions et la couverture réelle du web. N03 reste ON HOLD jusqu'à une décision de reprise. [Décision §5](decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#5-arbitrage-ultérieur-morris--qualification-proportionnée-et-trajectoire-de-construction-04122026). R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / N04–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 0b63884a..2962e2e4 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+> **Suivi 04/12/2026 — finalisation et DEV :** l'échec du probe réutilise la synthèse d'émission du conducteur. Les assertions SDK du probe et de la reprise sont obligatoires. Le candidat est servi en DEV, pas en RECETTE. Pas de nouveau LIVE. N02 non reçu. N03 ON HOLD. NO RELEASE. NOT ADOPTED.
+>
 > **Suivi 04/12/2026 — contrat du probe et récupération :** l'essai RECETTE `4ba2ce87` a produit `PROVIDER_SCHEMA_OR_OUTPUT` et des choix non finalisés. Le probe demande `relation`. Un tour technique `UNKNOWN` peut offrir une récupération serveur sans devenir `COMPLETE`. Pas de nouveau LIVE. N02 non reçu. N03 ON HOLD. NO RELEASE. NOT ADOPTED.

 > **Suivi 04/12/2026 — comptage du probe de rattachement :** le double comptage signalé sur `8e670269` n'est pas reproduit. Un segment seulement malgré un plafond de trois, somme probe+conducteur persistée une fois, reprise sans réintroduction du probe, travail non sélectionné inchangé. Pas de correction de seuil. N02 non clos. N03 ON HOLD. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index de06fb0d..feef2e90 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 04/12/2026 : correction du rattachement, N02 non clos

-La refonte est sur `main` (`28b4c93c`). L'essai RECETTE de 16:26 sur `4ba2ce87` a rejeté le probe et a laissé les choix inutilisables. Le candidat suivant aligne le probe sur `relation` et rend la récupération technique actionnable sans déclarer le tour terminé. Il n'est pas en RECETTE. N02 reste non reçu. N03 ON HOLD. NOT ADOPTED.
+La refonte est sur `main` (`28b4c93c`). L'essai RECETTE de 16:26 sur `4ba2ce87` a rejeté le probe et a laissé les choix inutilisables. Le candidat DEV aligne le probe sur `relation`, rend la récupération technique actionnable sans déclarer le tour terminé, et ne compte un échec que lorsqu'une génération a réellement été émise. Il n'est pas en RECETTE. N02 reste non reçu. N03 ON HOLD. NOT ADOPTED.

 ## Checkpoint précédent — 04/12/2026 : réception cognitive acceptée avec réserves

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md
index 659867ec..a823c719 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Rapport de qualification N02 : investigation, cadrage durable et efficience cognitive

+## Addendum — 04/12/2026 : finalisation du rattachement servie en DEV
+
+L'échec du probe réutilise la synthèse d'émission déjà utilisée par le conducteur. Un appel de comptage seul ne prouve pas une génération. Un essai incertain n'est pas enregistré comme un contact confirmé. Les tests du transport substitué échouent si l'appel attendu n'est pas observé. Le candidat est mis à disposition sur le port DEV. RECETTE reste sur `4ba2ce87`. N02 n'est pas reçu. N03 reste ON HOLD.
+
 ## Addendum — 04/12/2026 : contrat du probe et récupération, RECETTE non remplacée

 L'essai de 16:26 sur le build `QUpBkuhIyHA8kcjAaPrky` a laissé le tour `UNKNOWN` et des choix non utilisables. Le probe exclusif demande désormais le champ `relation`. La récupération technique peut être utilisée sans faire passer le tour en `COMPLETE`. Cette correction n'est pas servie en RECETTE. N02 n'est pas reçu. N03 reste ON HOLD.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 2754f934..cb4ea67e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -2238,19 +2238,57 @@ async function runAttachmentQualification(
   } catch (error) {
     clearTimeout(wallTimer);
     const cat = categorizeProviderError(error);
-    const httpAttempts = getHttpAttemptsSnapshot();
-    const providerContacted = cat.preContactLikely
-      ? "NO"
-      : httpAttempts.length > 0
-        ? "YES"
-        : "UNCERTAIN";
+    // run() has started. Exception text is not proof that nothing was sent.
+    // Only a committed generation attempt is confirmed contact. A count call is not.
+    const failedEmission = summarizeFailedEmissionUsage(getHttpAttemptsSnapshot());
+    const providerContacted = failedEmission.contact === "COMMITTED" ? "YES" : "UNCERTAIN";
     const validationPath = attachmentValidationPath(error);
     const note = validationPath ? `${cat.category}:${validationPath}` : cat.category;
-    if (!cat.preContactLikely) {
+    const measured = failedEmission.measured;
+    const usage = failedEmission.emitted
+      ? extractProviderUsageFromRunResult(
+          measured
+            ? {
+                usage: {
+                  inputTokens: measured.inputTokens,
+                  outputTokens: measured.outputTokens,
+                  totalTokens: measured.totalTokens,
+                  requests: measured.providerRequests,
+                  inputTokensDetails:
+                    measured.cachedInputTokens == null
+                      ? undefined
+                      : { cachedTokens: measured.cachedInputTokens },
+                  outputTokensDetails:
+                    measured.reasoningTokens == null
+                      ? undefined
+                      : { reasoningTokens: measured.reasoningTokens },
+                },
+              }
+            : null,
+        )
+      : undefined;
+    if (failedEmission.emitted) {
       const usageIdentity = input.usageIdentity;
       void recordNoraProviderUsageWithHttpCorrelation({
-        runResult: undefined,
-        status: cat.interrupted ? "interrupted" : providerContacted === "YES" ? "failed" : "uncertain",
+        runResult: measured
+          ? {
+              usage: {
+                inputTokens: measured.inputTokens,
+                outputTokens: measured.outputTokens,
+                totalTokens: measured.totalTokens,
+                requests: measured.providerRequests,
+                inputTokensDetails:
+                  measured.cachedInputTokens == null
+                    ? undefined
+                    : { cachedTokens: measured.cachedInputTokens },
+                outputTokensDetails:
+                  measured.reasoningTokens == null
+                    ? undefined
+                    : { reasoningTokens: measured.reasoningTokens },
+              },
+            }
+          : null,
+        status: cat.interrupted ? "interrupted" : "uncertain",
         operation: "nora.generate_reply",
         attemptId: admission.attemptId,
         generationId,
@@ -2263,16 +2301,19 @@ async function runAttachmentQualification(
         ownerPilotId: usageIdentity?.ownerPilotId ?? null,
         modelRequested: emptyTools.modelRequested,
         effortRequested: emptyTools.effortRequested,
-        modelApplied: null,
-        effortApplied: null,
+        modelApplied: "UNVERIFIED",
+        effortApplied: "UNVERIFIED",
         callOrdinal: 0,
         durationMs: Date.now() - started,
         errorCategory: cat.category,
         correlationLimits: [
           "ATTACHMENT_PROBE",
-          "ATTACHMENT_USAGE_AFTER_FAILURE",
-          providerContacted === "YES" ? "PROVIDER_CONTACT_OBSERVED" : "PROVIDER_CONTACT_UNCERTAIN",
-          "PROVIDER_USAGE_NOT_INVENTED",
+          ...(measured
+            ? ["FAILED_EMISSION_USAGE_MEASURED"]
+            : ["FAILED_EMISSION_USAGE_UNKNOWN"]),
+          failedEmission.contact === "COMMITTED"
+            ? "PROVIDER_CONTACT_COMMITTED"
+            : "PROVIDER_CONTACT_UNCERTAIN",
         ],
       }).catch(() => {
         /* a missed usage row must not invent a relation or a zero consumption */
@@ -2300,6 +2341,7 @@ async function runAttachmentQualification(
       toolCallsObserved: 0,
       d4CharsReturned: 0,
       observedToolSources: [],
+      usage,
       qualification: unavailableQualification(cat.category, ""),
     };
   }
diff --git a/projects/sfia-studio-next/web/tests/integration/cognitive-work-attachment.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/cognitive-work-attachment.pg.test.ts
index 110a2ee1..25b965d6 100644
--- a/projects/sfia-studio-next/web/tests/integration/cognitive-work-attachment.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/cognitive-work-attachment.pg.test.ts
@@ -5,7 +5,7 @@
  */
 import { createHash } from "node:crypto";
 import { eq } from "drizzle-orm";
-import { afterAll, describe, expect, it } from "vitest";
+import { afterAll, beforeAll, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
 import { cognitiveWorks, preparations, providerUsageObservations } from "@/db/schema";
 import { newId } from "@/lib/ids";
@@ -54,7 +54,29 @@ async function realProject(pilotId: string) {
   return { preparation, projectId: created.projectId };
 }

+let activeFetch: typeof fetch = async () => {
+  throw new Error("SUBSTITUTED_TRANSPORT_NOT_READY");
+};
+
 describe("attachment probe then conductor", () => {
+  beforeAll(async () => {
+    process.env.STUDIO_LANE = "DEV";
+    process.env.OPENAI_API_KEY = TEST_KEY;
+    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
+    __resetFrontierOpenAIClientInstallForTests();
+    const dispatcher = (async (input: RequestInfo | URL, init?: RequestInit) =>
+      activeFetch(input, init)) as typeof fetch;
+    await ensureFrontierOpenAIClientInstalled({
+      forceReinstall: true,
+      fetch: dispatcher,
+      maxRetries: 0,
+    });
+    const agents = await import("@openai/agents");
+    const provider = new agents.OpenAIProvider();
+    agents.setDefaultModelProvider(provider);
+    await provider.getModel("gpt-6-luna");
+  });
+
   afterAll(() => {
     __resetProviderEmissionFrontierForTests();
     __resetFrontierOpenAIClientInstallForTests();
@@ -147,6 +169,7 @@ describe("attachment probe then conductor", () => {
           usage: { input_tokens: 48, output_tokens: 20 },
         });
       }) as typeof fetch;
+      activeFetch = transport;
       await ensureFrontierOpenAIClientInstalled({
         forceReinstall: true,
         fetch: transport,
@@ -282,6 +305,7 @@ describe("attachment probe then conductor", () => {
           usage: { input_tokens: 30, output_tokens: 12 },
         });
       }) as typeof fetch;
+      activeFetch = transport;
       await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
       const session = await createDevTestSession("attach-choices", { host: "127.0.0.1:3199" });
       const { preparation } = await realProject(session.pilotId);
@@ -346,6 +370,7 @@ describe("attachment probe then conductor", () => {
         calls += 1;
         throw new Error("ECONNRESET socket");
       }) as typeof fetch;
+      activeFetch = transport;
       await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
       const session = await createDevTestSession("attach-throw", { host: "127.0.0.1:3199" });
       const { preparation } = await realProject(session.pilotId);
@@ -397,6 +422,7 @@ describe("attachment probe then conductor", () => {
         calls += 1;
         throw new Error("live transport must not be used");
       }) as typeof fetch;
+      activeFetch = transport;
       await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
       const reply = await generateNoraReply({
         userText: "Recherche une source.",
@@ -432,6 +458,7 @@ describe("attachment probe then conductor", () => {
     delete process.env.STUDIO_E2E;
     delete process.env.STUDIO_FORCE_NORA_FIXTURE;
     let phase: "reject" | "conductor" = "reject";
+    let conductorCalls = 0;
     const bodies: string[] = [];
     try {
       const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
@@ -454,6 +481,22 @@ describe("attachment probe then conductor", () => {
             usage: { input_tokens: 40, output_tokens: 12 },
           });
         }
+        conductorCalls += 1;
+        if (conductorCalls === 1) {
+          return json({
+            id: "resp_resume_search",
+            object: "response",
+            status: "completed",
+            model: body.model,
+            output: [{
+              type: "function_call",
+              call_id: "call_resume_search",
+              name: "public_web_search",
+              arguments: JSON.stringify({ query: "maintenance multisite" }),
+            }],
+            usage: { input_tokens: 30, output_tokens: 8 },
+          });
+        }
         const qualification = {
           schemaVersion: "ml4c-sem-qual-v1",
           status: "QUALIFIED",
@@ -479,14 +522,7 @@ describe("attachment probe then conductor", () => {
           usage: { input_tokens: 100, output_tokens: 25 },
         });
       }) as typeof fetch;
-      __resetFrontierOpenAIClientInstallForTests();
-      await ensureFrontierOpenAIClientInstalled({
-        forceReinstall: true,
-        fetch: transport,
-        maxRetries: 0,
-      });
-      const agents = await import("@openai/agents");
-      agents.setDefaultModelProvider(new agents.OpenAIProvider());
+      activeFetch = transport;
       const session = await createDevTestSession("a", { host: "127.0.0.1:3199" });
       const { preparation } = await realProject(session.pilotId);
       const prior = await openOrResumeCognitiveWork({
@@ -499,10 +535,10 @@ describe("attachment probe then conductor", () => {
       const posted = await postUserMessageAndNora(session.pilotId, preparation.id, request, {
         clientTurnKey: `wrong_field_${preparation.id}`,
       });
-      if (bodies[0]) {
-        expect(bodies[0]).not.toContain("Émettre cognitiveWorkRelation");
-        expect(bodies[0]).toContain("relation=CONTINUE");
-      }
+      expect(bodies.length).toBeGreaterThan(0);
+      expect(bodies[0]).not.toContain("Émettre cognitiveWorkRelation");
+      expect(bodies[0]).toContain("relation=CONTINUE");
+      expect(bodies[0]).not.toContain("public_web_search");
       expect(posted.status).toBe("UNKNOWN");
       expect(posted.turnProjection?.finalized).toBe(false);
       expect(posted.turnProjection?.attachmentRecovery).toBe(true);
@@ -525,13 +561,14 @@ describe("attachment probe then conductor", () => {
       });
       expect(resumed.status).toBe("COMPLETE");
       const resumeBodies = bodies.slice(beforeResume);
-      if (resumeBodies.length > 0) {
-        expect(resumeBodies.some((body) => body.includes("public_web_search"))).toBe(true);
-        expect(resumeBodies.some((body) => body.includes("Émettre cognitiveWorkRelation"))).toBe(true);
-        const after = await listMessages(session.pilotId, preparation.id);
-        const resumedAssistant = after.find((message) => message.id === resumed.assistantMessageId);
-        expect(resumedAssistant?.content).toContain("reprise indépendante");
-      }
+      expect(resumeBodies.length).toBeGreaterThan(0);
+      expect(conductorCalls).toBeGreaterThan(1);
+      expect(resumeBodies.some((body) => body.includes("public_web_search"))).toBe(true);
+      expect(resumeBodies.some((body) => body.includes("Émettre cognitiveWorkRelation"))).toBe(true);
+      expect(resumeBodies.some((body) => body.includes("N'émets pas cognitiveWorkRelation"))).toBe(false);
+      const after = await listMessages(session.pilotId, preparation.id);
+      const resumedAssistant = after.find((message) => message.id === resumed.assistantMessageId);
+      expect(resumedAssistant?.content).toContain("reprise indépendante");
       const still = await getCognitiveWork({
         pilotId: session.pilotId,
         workId: prior.work.id,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
index 04933baa..71c76884 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
@@ -279,6 +279,16 @@ describe("structured output failure boundary", () => {
       contact: "NONE",
       measured: null,
     });
+    const counted: HttpAttemptSnapshot = {
+      ...measured,
+      attemptId: "att_count",
+      kind: "http.input_tokens_count",
+    };
+    expect(summarizeFailedEmissionUsage([counted])).toEqual({
+      emitted: false,
+      contact: "NONE",
+      measured: null,
+    });
   });

   it("recovers a locally valid qualification when the SDK rejects it", () => {
```

## Preuves

Tests : cognitive-work-attachment.pg.test.ts, cognitive-final-reception.test.ts, ml5-structured-output-failure.test.ts, cognitive-path-web.pg.test.ts. 32 tests passés. Garde de ressources avec la politique provisoire applicable : 14 passés. `next build` a compilé et vérifié les types. Build `AjAwN8n7P3xXvCfIvSF1y`.

Navigateur : UNKNOWN, phrase technique, boutons activés avant le clic, demande intégrale retransmise, choix précédent marqué « Propositions expirées », conducteur sélectionné avec les outils. Réponse consolidée non observée, cause : refus de la frontière sur le serveur isolé, pas un défaut d'interface démontré.

## Livraison DEV

URL : http://127.0.0.1:3100
PID : 76091, PPID 1
Build servi : AjAwN8n7P3xXvCfIvSF1y
SHA : 5f41cc4f3cfc46c5fcb1612868b7bb2c2c999890
Lane : DEV
Base : 127.0.0.1:5433 / sfia_next_dev
Schéma : realization_continuity_operations présent
Plafonds : 2000000 / 1000000 / 120
WEB : activé, LIVE
Transport substitué : absent
Login de test : déjà actif sur le runtime précédent, conservé, non activé par ce cycle
Données avant et après : 244 projets, 276 conversations, 876 messages, 266 travaux, 77 travaux ouverts
Projet recommandé : Equipéo, proj_f25869b4-bb22-4e67-aa82-73e3c3de5446, une conversation, un travail ouvert sur le projet
Retour arrière : worktree /Users/morris/Projects/sfia-wt-next-cognitive-efficiency-20261203, build WbRA397NzCIeK0Hi_0fLt, environnement conservé hors du dépôt
RECETTE : PID 42507, build QUpBkuhIyHA8kcjAaPrky, port 3200, inchangée
Aucun message envoyé à Nora sur DEV.

## Snapshot

Branche : review/next-cognitive-attachment-recovery-20261204
SHA distant : 5f41cc4f3cfc46c5fcb1612868b7bb2c2c999890
URL : https://github.com/mcleland147/sfia-workspace/commit/5f41cc4f3cfc46c5fcb1612868b7bb2c2c999890
Avance rapide depuis da306f99. Pas de force-push. Branche produit non poussée.

## Réserves

La réponse consolidée du conducteur n'a pas été vue dans le navigateur. Le test d'intégration l'a vue. L'essai utilisateur DEV reste la preuve du parcours réel avec le fournisseur. N02 non reçu. N03 ON HOLD. NOT ADOPTED.

## Prochain gate

Essai utilisateur de Morris en DEV, puis décision distincte pour RECETTE.
