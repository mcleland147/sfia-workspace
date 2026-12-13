# SFIA STUDIO NEXT — Review Pack FULL

Date : 2026-12-13 11:05 CET
Cycle : N07 cycle 2 — régularisation de la production et de la persistance du bilan
Type : 8 — Delivery / implémentation
Profil : CRITICAL
Typologie : INC / EVOL
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## 1. Décision Morris

Morris a demandé la régularisation du cycle 2 après le verdict ChatGPT CHANGES REQUESTED sur `c43f7c3a84b16a3c4b77b66b2334c602a7139221`.
L'orientation A est conservée. Aucune migration. Le cycle 3 n'est pas ouvert. N07 n'est pas reçu.

Candidat régularisé : `9dd8b5cfe1143f2c73c452b582271c207d17aa00`.
Arbre web : `3a3f9c73fda6770222520ca37216e7eecb47795e`.
Base de la régularisation : `c43f7c3a84b16a3c4b77b66b2334c602a7139221`.
Main : `3532536d2a224611e99ea77f83d17d3880c1f7ca`.

Les sources de production sont celles du commit `2b88adb269d279a0e32585891be4327cdf37e4cf`. Les deux commits suivants n'ajoutent que des tests PostgreSQL. `git diff 2b88adb2..9dd8b5cf -- projects/sfia-studio-next/web/src` est vide.

## 2. Git Truth

Branche `feat/next-realization-bilan`. HEAD local et distant `9dd8b5cfe1143f2c73c452b582271c207d17aa00`.
Push fast-forward depuis `c43f7c3a`.
Commits :

- `2b88adb2` fix(next): keep a realization bilan distinct from a studio judgment
- `24b6a4a9` test(next): prove a canonical bilan survives analysis attach and requalification
- `9dd8b5cf` test(next): withhold bilan text when repository access is gone

Aucun amend, aucun rebase, aucun merge de main.
Arbre de travail : seul `.tmp-sfia-review/` est non suivi.
Handoff précédent : `86f7284dc597eca9f7bbda7719f7a494a2de34e6`, blob `dbcbdf246012a286914848ed48ca44a1c5c91f0d`.

URL : https://github.com/mcleland147/sfia-workspace/commit/9dd8b5cfe1143f2c73c452b582271c207d17aa00

## 3. Causes et orientation A

Le bilan reste le JSON préfixé `nora-realization-bilan/v1` dans `noraAnalysisMarkdown`.
La colonne `verdict` reste non nullable. Une ligne neuve porte `INDETERMINATE` et le marqueur `STUDIO_JUDGMENT:ABSENT`.
Ce marqueur, et non la valeur du verdict, dit qu'il n'y a pas de jugement Studio.
Un INDETERMINATE historique sans ce marqueur reste un jugement. Le test le conserve, ainsi que le texte antérieur dans `historyJson` avec verdict, statut, rubriques et limites.

KEEP : ligne D8, unicité par tentative, cinq textes, capture puis écriture, absence de qualification préalable.
ADAPT : lecture du jugement, protection contre l'écrasement, fencing, identité du complément, lecture par section, projections.
CREATE : aucun nouveau module. Les tests du fichier existant sont étendus.
RETIRE : l'injection de la synthèse comme preuve d'enregistrement.

## 4. Consommateurs D8

| Consommateur | Effet retenu |
|---|---|
| `interpretD8Row` | Lecture unique : bilan parsé, jugement nul si le marqueur d'absence est présent, markdown d'analyse nul si le texte est un bilan. |
| `qualification/route.ts` | `verdict` nul et `qualificationPresent` faux quand le marqueur d'absence est présent. Le JSON n'est pas renvoyé comme analyse. La requalification ne réécrit pas un markdown de bilan. |
| `cursor-autonomous-restitution.ts` | Une ligne de bilan n'est pas une qualification présente. L'avis autonome ne remplace pas le bilan. |
| `realization-continuity.ts` | Un détenteur de bilan sans jugement ne rend pas le dossier PRESENT ni QUALIFIED. |
| `realization-analysis.ts` | `attachValidatedRealizationAnalysis` retourne `BILAN_CANONICAL_PROTECTED`. |
| `studio-qualification.ts` | La requalification conserve le markdown préfixé, retire `STUDIO_JUDGMENT:ABSENT` et garde le marqueur de bilan. |
| `d8-evidence-read.ts` | Le texte de qualification dit qu'il n'y a pas de verdict Studio lorsque le marqueur d'absence est présent. |
| `service.ts` | Admission durable `canonicalBilanOperation` dans `resultJson`, puis écriture sous `assertTurnFenceInTx`. |

## 5. Droits, contrat et fencing

`readRealizationBilan` appelle `resolveStudioRestitutionAccess`. Si le contenu n'est pas autorisé, la réponse ne contient pas les cinq textes, les compléments ni les corps de rectification. Le test retire l'accès en passant le plan en dépôt non lié : `restricted` est vrai et le corps est absent.
Le conflit de création ne renvoie pas le bilan concurrent.

L'écriture refuse une tentative qui n'est pas `COMPLETED`, `FAILED` ou `CANCELLED`. Elle charge le contrat technique et exige la même version et la même empreinte que le plan. Un contrat absent ou divergent est refusé. Le bilan enregistre l'identité du contrat trouvé, pas une identité inventée par Nora.

`sourceMessageId` n'est accepté que s'il appartient à la conversation du tour et au même pilote. Sinon `SOURCE_MESSAGE_NOT_OWNED`.

`assertTurnFenceInTx` s'exécute dans la transaction d'écriture, avant le verrou de la ligne D8. Le test révoque le jeton dans `beforeBilanFence` : le résultat est `not_written` et aucune ligne n'est créée.
L'admission `canonicalBilanOperation` est déposée avec la qualification du tour, dans `resultJson`, sans nouvelle table et sans détourner l'admission du contrat.

## 6. Idempotence, concurrence, restitution

L'identifiant d'un complément est l'ancre du tour ou du message vérifié, plus le titre et le contenu. Il ne dépend plus de l'empreinte des cinq textes. Le rejeu après rectification retourne `already_recorded`.
Une rectification exige `expectedStateFingerprint`, calculée sur les cinq textes, les compléments, les références et les rectifications. Une base différente retourne `STATE_DIVERGED` sans écrire. Le rejeu de la même empreinte de rectification retourne `already_recorded`.
Deux créations concurrentes, barrière dans la transaction, donnent un `created` et un `conflict`.

La réponse du tour ajoute une ligne factuelle : « Bilan enregistré. », « Complément enregistré. », « Bilan rectifié. », « Bilan non modifié. » ou « Bilan non enregistré. ». Elle ne recolle pas la synthèse.

## 7. Lecture et projections

`read_realization_bilan` accepte `section`, `offset`, `maxChars` et `expectedSha256`. L'index donne les longueurs et les empreintes. Une section passe par `settleTextConsultation`, plafond 64 000, budget partagé, empreinte de section. Une empreinte divergente retourne `BILAN_CHANGED` sans concaténer.
Le test lit une analyse longue en deux pages contiguës, puis un tour scripté crée un autre bilan et le relit.

`projectBilanSurfaces` place les compléments dans l'analyse Nora. Les livrables viennent des faits de dossier fournis, sinon l'état est `unknown` et non une liste vide. Les sources consultées viennent du journal fourni. Les références déclarées par Nora restent déclarées. Elles ne deviennent pas des preuves vérifiées.

Les outils `submit_realization_bilan` et `read_realization_bilan` sont dans l'allowlist. Les spécialistes restent exclus par le filtre de nom.

## 8. Preuves

PostgreSQL isolé, `STUDIO_NORA_SIMULATED_PROVIDER=1`, aucun appel fournisseur.

`tests/integration/realization-bilan.pg.test.ts` : 7 PASS.

- création, rejeu, complément, rectification, rejeu du complément après rectification, conflit d'état ;
- INDETERMINATE historique conservé comme jugement ;
- tentative PREPARED refusée ;
- jeton révoqué dans la transaction : `not_written` ;
- deux créations concurrentes : `created` et `conflict` ;
- attache d'analyse refusée, requalification qui garde le markdown et pose un verdict PARTIAL réel ;
- texte retenu quand le dépôt n'est plus autorisé ;
- pagination d'une analyse longue ;
- tour `postUserMessageAndNora` scripté : `realizationBilan.result = created`, statut COMPLETE, relecture du texte enregistré.

Régression : consultation unitaire 9, consultation PostgreSQL 3, format de handoff 8, analyse bilan 2, mission cognitive 8. PASS.

`npx tsc --noEmit` sur l'arbre `2b88adb2`, dont les sources sont celles du tip : 0 erreur sous `src/`, 119 erreurs sous `tests/`. Même nombre que le candidat `c43f7c3a`. Les commits de tests suivants ne modifient pas `src/`. Aucun diagnostic nouveau de source.

Build isolé des sources de production : `n7PgKHjoFKeKwxWYCzhHG`. Ce n'est pas le BUILD_ID du processus `next dev`.

## 9. Quality DEV

Processus précédent : PID 64071, sources de démarrage `6c221e8f`, arrêté avec `npm run dev`.
Processus servi : PID 36732, `next-server` 15.5.29, lancé par `next dev --turbopack -p 3100 -H 127.0.0.1`.
URL : http://127.0.0.1:3100
Cwd : le répertoire `web` de ce worktree.
HEAD servi : `9dd8b5cfe1143f2c73c452b582271c207d17aa00`.
`/login` : 200. Cette réponse ne prouve pas le bilan. La preuve du bilan est le tour PostgreSQL scripté.
Lane DEV. Version `0.0.0-dev`. Schéma `032_human_expression_anchor`. NO RELEASE.
RECETTE : PID 43309, port 3200, toujours présent après le redémarrage DEV.

## 10. Matrices

RC2-01 à RC2-12 : exercés par les tests ci-dessus. PASS.
RC2-13 à RC2-16 : pagination, empreinte, projection et origines exercées. PASS pour le contrat de données. Le rendu UX reste au cycle 3.
RC2-17 : non-régression ciblée PASS.
RC2-18 : notes as-built ajoutées. V0.13 non modifié.
RC2-19 : DEV redémarré sur le worktree du tip. PASS, avec la limite qu'un `next dev` n'a pas de BUILD_ID de production.
RC2-20 : ce pack et le handoff. Le verdict de publication est celui imprimé par le publisher à la fin de ce cycle.

AC2-01 à AC2-18 restent couverts par le cycle 2, avec ces corrections : le faux verdict n'est plus exposé, l'écriture est fencée, la lecture est paginée, la projection ne fabrique plus de faits.

## 11. Fake / Real

DETERMINISTIC PROVEN : persistance, tour scripté, fencing, concurrence, droits de lecture, pagination.
NOT READY FOR REAL : Nora LIVE n'a pas produit le bilan. La qualité intellectuelle n'est pas prouvée.
S4 `af5c4879` et S5 `900750a8` ne sont pas rejoués. CA07 / S6 reste LIVE NOT RUN.
Preuve humaine différée : après cette livraison DEV, demander à Nora un bilan de S4, le relire, ajouter un complément, rectifier si l'appréciation est fausse. Oracle : une ligne, cinq textes, pas de verdict Studio inventé. Responsable : Morris. Environnement : DEV, pas RECETTE.

## 12. Réserves

Nora LIVE et le navigateur restent NOT RUN. Ce sont les réserves admises. CA07 / S6 inchangé. Huit pages d'extension inchangées. S1-OBS-01 et S4-OBS-02/03 inchangés.

## 13. Cycle 3

Le cycle 3 peut lire `readRealizationBilan`, `readRealizationBilanPage` et `projectBilanSurfaces`. Il ne doit pas créer une qualification pour afficher le bilan, ni traiter `INDETERMINATE` comme un jugement lorsque `STUDIO_JUDGMENT:ABSENT` est présent.

## 14. Verdict

READY WITH RESERVES

Les réserves sont Nora LIVE, le navigateur et CA07. Les défauts de jugement, d'écrasement, de propriété, d'idempotence et de lecture qui motivaient CHANGES REQUESTED sont corrigés et exercés sur PostgreSQL.

## 15. Diff depuis c43f7c3a

Commande : `git diff --find-renames c43f7c3a..9dd8b5cf`.
Les lignes de contexte vides du diff sont vidées dans cette copie pour le contrôle d'espaces finaux. Le diff Git reste la référence applicable.

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index b17476e23..bf95a8a9b 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 13/12/2026 — régularisation du bilan
+
+L'outil capture toujours les cinq textes. Studio les écrit seulement si le tour est encore possédé au moment de la transaction. La réponse indique le résultat réel : enregistré, non modifié, ou non enregistré. Elle ne recolle pas la synthèse comme preuve.
+
 # Note factuelle — 13/12/2026 — bilan canonique

 `submit_realization_bilan` enregistre cinq textes libres sur la tentative, dans la ligne D8 existante, sans créer de verdict. Un complément ne change pas la recommandation. Une rectification conserve le texte précédent. La relecture passe par `read_realization_bilan`. Une requalification Studio ne l'efface pas.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index fb33b2f72..814acc9d8 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 15. Cycle 2 N07 — régularisation — 13/12/2026
+
+Le marqueur `STUDIO_JUDGMENT:ABSENT` empêche de lire une ligne de bilan comme une qualification. Un verdict historique, y compris INDETERMINATE, reste. L'ancienne attache d'analyse et la requalification ne remplacent plus le markdown du bilan. L'écriture exige le contrat enregistré et le jeton du tour. Le rejeu d'un complément ne dépend plus de l'empreinte des cinq textes. CA07 / S6 reste LIVE NOT RUN.
+
 ## 14. Cycle 2 N07 — bilan canonique — 13/12/2026

 Le cycle 2 enregistre le bilan dans la ligne D8 existante, après propriété du tour confirmée. Aucune migration. INDETERMINATE n'est pas présenté comme un verdict lorsque le marqueur de bilan est présent. Un verdict historique réel reste lisible. RT02 : les 18 titres ne classent plus le handoff incomplet ; l'identité, la disponibilité et l'intégrité restent exigées. La relecture naturelle des handoffs S4 et S5 n'est pas rejouée. 24-R3, au périmètre du bilan : le message reprend la synthèse enregistrée, sans second appel. CA07 / S6 reste LIVE NOT RUN. LECT-01 à 04 : la continuation D8 est raccordée ; la lecture naturelle au-delà de 300 000 caractères reste NOT RUN. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index c3042db6f..f4614b72b 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 44. N07 cycle 2 — régularisation — 13/12/2026
+
+Même orientation, sans migration. Le jugement Studio et le bilan Nora se lisent séparément. L'écriture du bilan vérifie le contrat enregistré, l'état de réalisation et le jeton du tour dans la même transaction. Les projections de livrables et de sources ne transforment plus les compléments en faits vérifiés. Réception non prononcée.
+
 ## 43. N07 cycle 2 — bilan canonique — 13/12/2026

 GO Morris après acceptation du cycle 1 avec réserves. Le gate A relie la lecture D8 à l'extension, cesse de déduire CONSULTED du solde, et n'offre plus un index gratuit quand le solde est nul. Le bilan tient dans la ligne D8 existante : cinq textes, compléments, trace de rectification. La colonne verdict n'est pas un jugement lorsque le marqueur de bilan est présent. Aucune migration. Un handoff aux titres libres n'est plus classé incomplet pour ce seul motif. Le parcours visuel reste au cycle 3. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 54adbb905..836f893ee 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation
+
+Le bilan reste dans la ligne D8. Une ligne porteuse n'est pas une qualification : le marqueur `STUDIO_JUDGMENT:ABSENT` distingue l'absence de jugement d'un INDETERMINATE historique. L'écriture est tenue par le jeton du tour. Un complément rejoué après rectification ne se duplique pas. La lecture d'une section suit la page de 64 000 caractères. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, bilan canonique

 Nora peut enregistrer un bilan par tentative, le compléter et le rectifier, sans verdict Studio. L'extension d'une restitution suit l'empreinte et l'offset réellement lus. Un handoff n'est plus incomplet pour un titre libre. Version `0.0.0-dev`. NO RELEASE. Le SHA est celui du commit de ce lot. Réception non prononcée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 80858a92b..7a9bc1ea3 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2 régularisé, non reçu
+
+La ligne D8 d'un bilan sans jugement porte `STUDIO_JUDGMENT:ABSENT`. Un INDETERMINATE historique sans ce marqueur reste un jugement. L'écriture refuse une tentative seulement préparée, un contrat non corrélé et un tour dont le jeton a disparu. Un tour scripté a enregistré un bilan, puis la lecture paginée a repris une analyse longue. Nora LIVE reste NOT RUN. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, bilan canonique, non reçu

 Le bilan d'une tentative s'enregistre sans qualification Studio préalable. La colonne verdict reste un contenant technique lorsqu'elle vaut INDETERMINATE et que le marqueur de bilan est présent. Une qualification historique CONFORMING n'est pas convertie ni effacée. L'écriture a lieu après confirmation de la propriété du tour. La preuve PostgreSQL couvre la création, le rejeu, le complément, la rectification, le conflit et la conservation de l'avis antérieur. La mobilisation naturelle LIVE de Nora, y compris au-delà de 300 000 caractères, reste NOT RUN. Réception non prononcée. N08 NOT RUN. NO RELEASE.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index 04a30078f..b0a5d6716 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -38,6 +38,15 @@ import {
 import { requireStudioSession } from "@/domains/identity/session";
 import { newId } from "@/lib/ids";
 import { studioErrorResponse, StudioError } from "@/lib/http-errors";
+
+function limitAbsent(limitsJson: string | null | undefined): boolean {
+  try {
+    const parsed = JSON.parse(limitsJson || "[]") as unknown;
+    return Array.isArray(parsed) && parsed.includes("STUDIO_JUDGMENT:ABSENT");
+  } catch {
+    return false;
+  }
+}
 async function expectationsForAttempt(input: {
   pilotId: string;
   projectId: string;
@@ -197,8 +206,8 @@ export async function GET(
       contractVersion: attempt.plan.contractVersion,
       contractFingerprint: attempt.plan.contractFingerprint,
       interventionId,
-      qualificationPresent: Boolean(row),
-      noraAnalysisPresent: Boolean(row?.noraAnalysisMarkdown),
+      qualificationPresent: Boolean(row) && !limitAbsent(row?.limitsJson),
+      noraAnalysisPresent: Boolean(row?.noraAnalysisMarkdown) && !row?.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n"),
       handoffIntegrityHash: access.handoff?.integrityHash ?? null,
       handoffExpectation: expectations.handoffExpectation,
       productionsExpectation: expectations.productionsExpectation,
@@ -234,10 +243,16 @@ export async function GET(
       status: row.status,
       qualification: {
         id: row.id,
-        verdict: row.verdict,
+        verdict: limitAbsent(row.limitsJson) ? null : row.verdict,
+        qualificationPresent: !limitAbsent(row.limitsJson),
+        canonicalBilanPresent: Boolean(row.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")),
         rubrics: presented.rubrics,
-        noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
-        noraAnalysisKind: contentAllowed
+        noraAnalysisMarkdown: row.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
+          ? null
+          : presented.noraAnalysisMarkdown,
+        noraAnalysisKind: row.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
+          ? "UNAVAILABLE"
+          : contentAllowed
           ? parseRealizationAnalysis(row.limitsJson)?.provenance === "NORA_COGNITIVE"
             ? "NORA_COGNITIVE"
             : parseRealizationAnalysis(row.limitsJson)?.provenance === "NORA_SUBSTITUTE"
@@ -532,7 +547,8 @@ export async function POST(
       });
       const attached = await attachNoraAnalysisMarkdown(q);
       let attachedMarkdown = attached.finalMarkdown;
-      if (attached.finalMarkdown) {
+      const keptBilan = existing.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n");
+      if (attached.finalMarkdown && !keptBilan) {
         const written = await db
           .update(realizationQualifications)
           .set({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index a088c7406..fd6fc067a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -331,6 +331,8 @@ export type CognitivePolicy = {
     | "read_project_decision"
     | "read_project_trajectory"
     | "request_consultation_extension"
+    | "submit_realization_bilan"
+    | "read_realization_bilan"
   >;
   budgets: BudgetLimits;
   reasonCodes: string[];
@@ -549,6 +551,8 @@ export function buildCognitivePolicy(
     "read_project_decision",
     "read_project_trajectory",
     "request_consultation_extension",
+    "submit_realization_bilan",
+    "read_realization_bilan",
   ];

   const reasonCodes = [
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 1baad8d28..bdcf08e6e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1367,7 +1367,7 @@ async function runLiveWithToolsInner(
         projectId: input.toolScope.projectId,
         allowRecord: input.finalizationOnly !== true && input.continuationReadOnly !== true,
       });
-      if (consultation.recordContract) {
+      if (consultation.recordContract && policy.toolAllowlist.includes("submit_realization_bilan")) {
         tools = [...tools, buildCursorContractProductionTool(contractProdJournal)];
         const { buildRealizationBilanTool } = await import("./realization-bilan-tool");
         tools = [
@@ -1378,8 +1378,10 @@ async function runLiveWithToolsInner(
             journal: bilanJournal,
           }),
         ];
+      } else if (consultation.recordContract) {
+        tools = [...tools, buildCursorContractProductionTool(contractProdJournal)];
       }
-      if (consultation.readContract) {
+      if (consultation.readContract && policy.toolAllowlist.includes("read_realization_bilan")) {
         const { buildRealizationBilanReadTool } = await import("./realization-bilan-tool");
         tools = [
           ...tools,
@@ -2850,6 +2852,7 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
   // fixtureSemanticQualify / UI keys. DEV-only; does not contact the provider.
   // SIM takes precedence over LIVE even when STUDIO_E2E=1 (mustUseNoraFixture already false).
   if (isDevLane() && process.env.STUDIO_NORA_SIMULATED_PROVIDER === "1") {
+    const { scriptedRealizationBilanFor } = await import("./realization-bilan-tool");
     const scriptedTurn = scriptedContractTurnFor(input.userText);
     const sim =
       resolveProviderSimulatedQualification(input.userText) ??
@@ -2889,7 +2892,32 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
               : {}),
             workDisposition: "COMPLETE" as const,
           }
-        : null);
+        : scriptedRealizationBilanFor(input.userText)
+          ? {
+              schemaVersion: "ml4c-sem-qual-v1" as const,
+              status: "QUALIFIED" as const,
+              goal: "Produire le bilan",
+              projectIntention: "",
+              desiredOutcome: "",
+              initialScope: "",
+              proposedProjectName: "",
+              clarifications: [] as string[],
+              replyDraft: "J'examine cette réalisation.",
+              intents: [
+                {
+                  id: "sim-bilan",
+                  capabilityId: "d3.converse" as const,
+                  mode: "EXPLAIN" as const,
+                  summary: "Bilan",
+                  parameters: {},
+                  constraints: ["NO_EFFECT"],
+                  dependsOn: [] as string[],
+                  sourceEvidence: [] as string[],
+                },
+              ],
+              workDisposition: "COMPLETE" as const,
+            }
+          : null);
     if (sim) {
       const validated = validateNoraTurnQualification(
         stripVisualCompositionForFrozenReplies(sim),
@@ -2995,6 +3023,9 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
           ...(scriptedTurn?.production
             ? { cursorContractProduction: scriptedTurn.production }
             : {}),
+          ...(scriptedRealizationBilanFor(input.userText)
+            ? { realizationBilan: scriptedRealizationBilanFor(input.userText) }
+            : {}),
         },
         input.ckiDelivery,
         true,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index 9e3676826..6fc4fdbca 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -5,7 +5,9 @@

 import { z } from "zod";
 import { tool } from "@openai/agents";
-import { readRealizationBilan, type BilanOrigin, type BilanWrite } from "@/domains/proofs/realization-bilan";
+import { createHash } from "node:crypto";
+import { readRealizationBilan, type BilanOrigin, type BilanWrite, type RealizationBilan } from "@/domains/proofs/realization-bilan";
+import { chargeReturnedPayload, consumeConsultationCall, settleTextConsultation, type ConsultationBudget } from "./consultation-budget";

 const ORIGINS = [
   "cursor_declaration",
@@ -16,7 +18,6 @@ const ORIGINS = [
   "not_established",
   "not_applicable",
 ] as const satisfies readonly BilanOrigin[];
-import { chargeReturnedPayload, type ConsultationBudget } from "./consultation-budget";

 export type RealizationBilanJournal = {
   submissions: Array<BilanWrite & { attemptId: string; result?: string }>;
@@ -45,6 +46,7 @@ export function buildRealizationBilanTool(input: { pilotId: string; projectId: s
       complementTitle: z.string().max(200).optional(),
       complementContent: z.string().max(20_000).optional(),
       sourceMessageId: z.string().max(200).optional(),
+      expectedStateFingerprint: z.string().min(16).max(128).optional(),
       references: z.array(z.object({
         label: z.string().min(1).max(300),
         origin: z.enum(ORIGINS),
@@ -72,33 +74,103 @@ export function buildRealizationBilanReadTool(input: { pilotId: string; projectI
       "Read the canonical Nora bilan of one attempt, including complements and the rectification trace. Read only. A historical studio qualification is not this bilan. Availability is not conformance.",
     parameters: z.object({
       attemptId: z.string().min(3).max(200),
+      section: z.enum(["index", "synthesis", "analysis", "gaps", "impact", "recommendation", "complements", "rectifications"]).optional(),
+      offset: z.number().int().min(0).optional(),
+      maxChars: z.number().int().min(1).max(64_000).optional(),
+      expectedSha256: z.string().min(16).max(128).optional(),
     }),
-    execute: async (args: { attemptId: string }) => {
+    execute: async (args) => readRealizationBilanPage({ ...input, ...args }),
+  });
+}
+
+export async function readRealizationBilanPage(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  budget?: ConsultationBudget;
+  section?: "index" | "synthesis" | "analysis" | "gaps" | "impact" | "recommendation" | "complements" | "rectifications";
+  offset?: number;
+  maxChars?: number;
+  expectedSha256?: string;
+}): Promise<Record<string, unknown>> {
+      if (!consumeConsultationCall(input.budget)) {
+        return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+      }
       const read = await readRealizationBilan({
         pilotId: input.pilotId,
         projectId: input.projectId,
-        attemptId: args.attemptId,
+        attemptId: input.attemptId,
       });
       if (!read.found) return chargeReturnedPayload(input.budget, { found: false, reason: read.reason });
-      return chargeReturnedPayload(input.budget, {
-        found: true,
-        attemptId: read.bilan.attemptId,
-        contractId: read.bilan.contractId,
-        contractVersion: read.bilan.contractVersion,
-        contentFingerprint: read.bilan.contentFingerprint,
-        synthesis: read.bilan.synthesis,
-        analysis: read.bilan.analysis,
-        gaps: read.bilan.gaps,
-        impact: read.bilan.impact,
-        recommendation: read.bilan.recommendation,
-        complements: read.bilan.complements,
-        rectifications: read.bilan.rectifications.map((item) => ({
-          at: item.at,
-          previousFingerprint: item.previousFingerprint,
-        })),
+      if (read.restricted) {
+        return chargeReturnedPayload(input.budget, {
+          found: true,
+          restricted: true,
+          reason: read.reason,
+          contentFingerprint: read.contentFingerprint,
+        });
+      }
+      const section = input.section ?? "index";
+      if (section === "index") {
+        return chargeReturnedPayload(input.budget, {
+          found: true,
+          section: "index",
+          contentFingerprint: read.bilan.contentFingerprint,
+          stateFingerprint: read.bilan.stateFingerprint,
+          contractId: read.bilan.contractId,
+          contractVersion: read.bilan.contractVersion,
+          lengths: {
+            synthesis: read.bilan.synthesis.length,
+            analysis: read.bilan.analysis.length,
+            gaps: read.bilan.gaps.length,
+            impact: read.bilan.impact.length,
+            recommendation: read.bilan.recommendation.length,
+            complements: read.bilan.complements.length,
+            rectifications: read.bilan.rectifications.length,
+          },
+        });
+      }
+      const text = sectionText(read.bilan, section);
+      const fingerprint = createHash("sha256").update(text, "utf8").digest("hex");
+      if (input.expectedSha256 && input.expectedSha256 !== fingerprint) {
+        return chargeReturnedPayload(input.budget, {
+          found: true,
+          section,
+          coverage: "DIVERGED",
+          reason: "BILAN_CHANGED",
+          contentFingerprint: read.bilan.contentFingerprint,
+        });
+      }
+      return settleTextConsultation({
+        budget: input.budget,
+        content: text,
+        offset: input.offset,
+        maxChars: input.maxChars,
+        sourceRef: `bilan:${input.attemptId}:${section}`,
+        fingerprint,
+        compose: (view) => ({
+          found: true,
+          section,
+          contentFingerprint: read.bilan.contentFingerprint,
+          stateFingerprint: read.bilan.stateFingerprint,
+          sectionFingerprint: fingerprint,
+          ...view,
+        }),
       });
-    },
-  });
+}
+
+function sectionText(bilan: RealizationBilan, section: string): string {
+  if (section === "synthesis") return bilan.synthesis;
+  if (section === "analysis") return bilan.analysis;
+  if (section === "gaps") return bilan.gaps;
+  if (section === "impact") return bilan.impact;
+  if (section === "recommendation") return bilan.recommendation;
+  if (section === "complements") return JSON.stringify(bilan.complements);
+  return JSON.stringify(bilan.rectifications.map((item) => ({
+    at: item.at,
+    previousFingerprint: item.previousFingerprint,
+    previousStateFingerprint: item.previousStateFingerprint,
+  })));
 }

 function toWrite(args: {
@@ -111,6 +183,7 @@ function toWrite(args: {
   complementTitle?: string;
   complementContent?: string;
   sourceMessageId?: string;
+  expectedStateFingerprint?: string;
   references?: Array<{ label: string; origin: BilanOrigin; note?: string }>;
 }): BilanWrite | null {
   if (args.operation === "complement") {
@@ -135,6 +208,26 @@ function toWrite(args: {
     ...(args.references
       ? { references: args.references.map((item) => ({ label: item.label, origin: item.origin, note: item.note ?? null })) }
       : {}),
-    ...(args.operation === "rectify" ? { sourceMessageId: args.sourceMessageId ?? null } : {}),
+    ...(args.operation === "rectify"
+      ? { sourceMessageId: args.sourceMessageId ?? null, expectedStateFingerprint: args.expectedStateFingerprint ?? null }
+      : {}),
   } as BilanWrite;
 }
+
+const scriptedBilans = new Map<string, RealizationBilanJournal["submissions"][number]>();
+
+export function registerScriptedRealizationBilan(
+  userText: string,
+  submission: RealizationBilanJournal["submissions"][number] | null,
+) {
+  if (submission) scriptedBilans.set(userText, submission);
+  else scriptedBilans.delete(userText);
+}
+
+export function clearScriptedRealizationBilans() {
+  scriptedBilans.clear();
+}
+
+export function scriptedRealizationBilanFor(userText: string) {
+  return scriptedBilans.get(userText) ?? null;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 61821456d..1b0e8879d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -2424,6 +2424,7 @@ export async function postUserMessageAndNora(
     reply.qualification ?? unavailableQualification("MISSING_QUALIFICATION", reply.content);

   // TV-04 / T-03 — durable qualification before first owner mutation; applied required.
+  const bilanAdmission = await admittedBilanOperation(reply.realizationBilan, reserved.commandId);
   const stashed = await stashTurnQualification({
     commandId: reserved.commandId,
     ownerToken: reserved.ownerToken,
@@ -2436,6 +2437,7 @@ export async function postUserMessageAndNora(
             production: admittedContractProduction,
           }
         : null,
+    canonicalBilanOperation: reply.status === "COMPLETE" ? bilanAdmission : null,
   });
   if (stashed.applied && pendingContractArgs && admittedContractFingerprint && ctx.project?.id) {
     if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
@@ -2504,14 +2506,17 @@ export async function postUserMessageAndNora(
         const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
         const { attemptId, result: _ignored, ...rest } = captured;
         void _ignored;
-        const write = rest.operation === "create"
-          ? rest
-          : { ...rest, sourceMessageId: rest.sourceMessageId ?? reserved.userMessageId };
         const recorded = await writeRealizationBilan({
           pilotId,
           projectId: ctx.project.id,
           attemptId,
-          write,
+          write: rest,
+          operationAnchor: reserved.commandId,
+          turnFence: {
+            commandId: reserved.commandId,
+            ownerToken: reserved.ownerToken,
+            beforeFenceCheck: turnRaceHooks.beforeBilanFence,
+          },
         });
         realizationBilan = {
           result: recorded.result,
@@ -2519,17 +2524,9 @@ export async function postUserMessageAndNora(
           contentFingerprint: "bilan" in recorded ? recorded.bilan?.contentFingerprint ?? null : null,
           reason: "reason" in recorded ? recorded.reason ?? null : null,
         };
-        if (
-          "bilan" in recorded &&
-          recorded.bilan &&
-          (recorded.result === "created" || recorded.result === "rectified" || recorded.result === "already_recorded") &&
-          recorded.bilan.synthesis.trim() &&
-          !reply.content.includes(recorded.bilan.synthesis.trim())
-        ) {
-          reply = {
-            ...reply,
-            content: `${recorded.bilan.synthesis.trim()}\n\n${reply.content}`.trim(),
-          };
+        const outcome = bilanOutcomeLine(recorded.result);
+        if (outcome && !reply.content.includes(outcome)) {
+          reply = { ...reply, content: `${reply.content.trim()}\n\n${outcome}`.trim() };
         }
       } catch (bilanErr) {
         realizationBilan = {
@@ -6236,6 +6233,30 @@ export async function postUserMessageAndNora(
   return resultPayload;
 }

+async function admittedBilanOperation(
+  submission: { attemptId: string; operation: "create" | "complement" | "rectify" } | null | undefined,
+  commandId: string,
+) {
+  if (!submission) return null;
+  const { createHash } = await import("node:crypto");
+  return {
+    commandId,
+    fingerprint: createHash("sha256").update(JSON.stringify(submission), "utf8").digest("hex"),
+    attemptId: submission.attemptId,
+    operation: submission.operation,
+    write: submission,
+  };
+}
+
+function bilanOutcomeLine(result: string): string | null {
+  if (result === "created" || result === "already_recorded") return "Bilan enregistré.";
+  if (result === "complemented") return "Complément enregistré.";
+  if (result === "rectified") return "Bilan rectifié.";
+  if (result === "conflict") return "Bilan non modifié.";
+  if (result === "refused" || result === "not_written") return "Bilan non enregistré.";
+  return null;
+}
+
 export async function getConversationId(pilotId: string, preparationId: string) {
   const row = (
     await db
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index f882b4308..03695993f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -163,6 +163,8 @@ export const turnRaceHooks: {
    * A revocation here must make the fence fail and roll back the version.
    */
   beforeContractFence?: () => Promise<void>;
+  /** Runs inside the bilan write transaction, before the ownership lock. */
+  beforeBilanFence?: () => Promise<void>;
 } = {};

 export function turnFingerprint(content: string, binding?: string): string {
@@ -649,6 +651,14 @@ export type CanonicalContractAdmission = {
   production: unknown;
 };

+export type CanonicalBilanAdmission = {
+  commandId: string;
+  fingerprint: string;
+  attemptId: string;
+  operation: "create" | "complement" | "rectify";
+  write: unknown;
+};
+
 function preserveDurableAdmission(
   prev: Record<string, unknown>,
   next: Record<string, unknown>,
@@ -657,6 +667,10 @@ function preserveDurableAdmission(
     next.canonicalContractOperation = prev.canonicalContractOperation;
     next.canonicalContractOperationStashedAt = prev.canonicalContractOperationStashedAt;
   }
+  if (prev.canonicalBilanOperation !== undefined && next.canonicalBilanOperation === undefined) {
+    next.canonicalBilanOperation = prev.canonicalBilanOperation;
+    next.canonicalBilanOperationStashedAt = prev.canonicalBilanOperationStashedAt;
+  }
 }

 export function readCanonicalContractAdmission(
@@ -680,6 +694,7 @@ export async function stashTurnQualification(args: {
   ownerToken: string;
   qualificationJson: string;
   canonicalContractOperation?: CanonicalContractAdmission | null;
+  canonicalBilanOperation?: CanonicalBilanAdmission | null;
 }): Promise<{ applied: boolean }> {
   return db.transaction(async (tx) => {
     await tx.execute(
@@ -723,6 +738,12 @@ export async function stashTurnQualification(args: {
             canonicalContractOperationStashedAt: new Date(turnClock.nowMs()).toISOString(),
           }
         : {}),
+      ...(args.canonicalBilanOperation
+        ? {
+            canonicalBilanOperation: args.canonicalBilanOperation,
+            canonicalBilanOperationStashedAt: new Date(turnClock.nowMs()).toISOString(),
+          }
+        : {}),
     };
     if (owned.resultJson) {
       try {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index dee609a7b..4f323c2cd 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -1278,8 +1278,8 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     contractId: plan.contractId,
     contractVersion: plan.contractVersion,
     contractFingerprint: plan.contractFingerprint,
-    qualificationPresent: Boolean(existingQual),
-    noraAnalysisPresent: Boolean(existingQual?.noraAnalysisMarkdown),
+    qualificationPresent: Boolean(existingQual) && !String(existingQual?.limitsJson ?? "").includes("STUDIO_JUDGMENT:ABSENT"),
+    noraAnalysisPresent: Boolean(existingQual?.noraAnalysisMarkdown) && !existingQual?.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n"),
     handoffIntegrityHash: access.handoff?.integrityHash ?? null,
     handoffExpectation: expectations.handoffExpectation,
     productionsExpectation: expectations.productionsExpectation,
@@ -1301,7 +1301,9 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     live = { ...live, studioQualificationObservations: observations };
   }
   const q = {
-    verdict: existingQual?.verdict ?? null,
+    verdict: existingQual && !String(existingQual.limitsJson ?? "").includes("STUDIO_JUDGMENT:ABSENT")
+      ? existingQual.verdict
+      : null,
     criteria: [] as CriterionEvaluation[],
     limits: ["FACTUAL_RECEPTION_NO_AUTOMATIC_BUSINESS_VERDICT"],
     rubrics: [] as unknown[],
@@ -1348,7 +1350,9 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
   const opinionAlreadyAttached =
     parseRealizationAnalysis(existingQual?.limitsJson)?.provenance === "NORA_COGNITIVE" ||
     parseRealizationAnalysis(existingQual?.limitsJson)?.provenance === "NORA_SUBSTITUTE";
-  if (existingQual && !opinionAlreadyAttached) {
+  if (existingQual?.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")) {
+    limits.push("BILAN_CANONICAL_PRESERVED");
+  } else if (existingQual && !opinionAlreadyAttached) {
     if (wantCognitive) {
       try {
         const conducted = await analyzePersistedRealization({
@@ -1473,8 +1477,8 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     contractId: plan.contractId,
     contractVersion: plan.contractVersion,
     contractFingerprint: plan.contractFingerprint,
-    qualificationPresent: Boolean(existingQual),
-    noraAnalysisPresent: Boolean(existingQual?.noraAnalysisMarkdown),
+    qualificationPresent: Boolean(existingQual) && !String(existingQual?.limitsJson ?? "").includes("STUDIO_JUDGMENT:ABSENT"),
+    noraAnalysisPresent: Boolean(existingQual?.noraAnalysisMarkdown) && !existingQual?.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n"),
     handoffIntegrityHash: access.handoff?.integrityHash ?? null,
     handoffExpectation: expectations.handoffExpectation,
     productionsExpectation: expectations.productionsExpectation,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index e458db90b..a03ba84a0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -578,12 +578,13 @@ async function dossierFor(tx: Tx, attemptId: string | null): Promise<OriginDossi
   if (!attemptId) return "ABSENT";
   const qualification = (
     await tx
-      .select({ verdict: realizationQualifications.verdict })
+      .select({ verdict: realizationQualifications.verdict, limitsJson: realizationQualifications.limitsJson })
       .from(realizationQualifications)
       .where(eq(realizationQualifications.attemptId, attemptId))
       .limit(1)
   )[0];
-  if (qualification?.verdict === "CONFORMING") return "QUALIFIED";
+  const judgmentAbsent = String(qualification?.limitsJson ?? "").includes("STUDIO_JUDGMENT:ABSENT");
+  if (!judgmentAbsent && qualification?.verdict === "CONFORMING") return "QUALIFIED";
   const handoff = (
     await tx
       .select({ id: realizationHandoffs.id })
@@ -591,7 +592,7 @@ async function dossierFor(tx: Tx, attemptId: string | null): Promise<OriginDossi
       .where(eq(realizationHandoffs.attemptId, attemptId))
       .limit(1)
   )[0];
-  if (handoff || qualification) return "PRESENT";
+  if (handoff || (qualification && !judgmentAbsent)) return "PRESENT";
   return "ABSENT";
 }

diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index b463a34cf..1764568a2 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -1426,13 +1426,12 @@ export async function readStudioQualification(scope: D8EvidenceScope, request?:
     }
   })();
   const exposed = access.contentAuthorized;
-  const holdsBilan = limits.includes("BILAN_CANONICAL_NO_STUDIO_VERDICT");
-  const technicalHolder = holdsBilan && row.verdict === "INDETERMINATE";
+  const judgmentAbsent = limits.includes("STUDIO_JUDGMENT:ABSENT");
   const text = !exposed
     ? "Qualification enregistrée. Le verdict et les limites dérivées ne sont pas consultables."
-    : technicalHolder
+    : judgmentAbsent
       ? "Aucun verdict Studio. Le bilan Nora, s'il existe, se lit par son lecteur propre."
-      : holdsBilan
+      : limits.includes("BILAN_CANONICAL_NO_STUDIO_VERDICT")
         ? `Verdict Studio: ${row.verdict}\nLe texte associé est un bilan Nora, lu par son lecteur propre.\nLimites: ${limits.join(" | ")}`
         : `Verdict Studio: ${row.verdict}\nLimites: ${limits.join(" | ")}`;
   if (!exposed) {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
index 612921a35..72dac42ca 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
@@ -704,6 +704,9 @@ export async function attachValidatedRealizationAnalysis(input: {
     if (locked.updatedAt.toISOString() !== input.observedUpdatedAt) {
       throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
     }
+    if (locked.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")) {
+      return { attached: false, reason: "BILAN_CANONICAL_PROTECTED" };
+    }
     const limits = (() => {
       try {
         const parsed = JSON.parse(locked.limitsJson || "[]") as unknown;
@@ -798,7 +801,15 @@ export async function loadRealizationAnalysisForContinuity(input: {
     qualificationId: row.id,
     attemptId: row.attemptId,
     snapshotRef,
-    verdict: row.verdict,
+    verdict: (() => {
+      try {
+        const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
+        const absent = Array.isArray(parsed) && parsed.includes("STUDIO_JUDGMENT:ABSENT");
+        return absent ? null : row.verdict;
+      } catch {
+        return row.verdict;
+      }
+    })(),
     contentAccess: access.contentAuthorized ? "authorized" : "restricted",
     analysis: consumable,
     historical: Boolean(stored),
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 6c49d5916..2cf88d468 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -6,11 +6,22 @@
 import { createHash } from "node:crypto";
 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, realizationQualifications } from "@/db/schema";
+import {
+  conversationTurnCommands,
+  conversations,
+  effectAttempts,
+  messages,
+  realizationQualifications,
+  technicalContracts,
+} from "@/db/schema";
 import { newId } from "@/lib/ids";
+import { assertTurnFenceInTx, type TurnOwnershipFence } from "@/domains/conversation/turn-command";

 export const BILAN_MARKER = "BILAN_CANONICAL_NO_STUDIO_VERDICT";
 export const BILAN_PREFIX = "nora-realization-bilan/v1\n";
+/** The verdict column is only a technical holder. A historical INDETERMINATE without this marker stays a real judgment. */
+export const STUDIO_JUDGMENT_ABSENT = "STUDIO_JUDGMENT:ABSENT";
+const REALIZATION_STATUSES = new Set(["COMPLETED", "FAILED", "CANCELLED"]);

 export type BilanComplement = {
   id: string;
@@ -18,11 +29,14 @@ export type BilanComplement = {
   title: string;
   content: string;
   sourceMessageId: string | null;
+  operationAnchor: string | null;
 };

 export type BilanRectification = {
   at: string;
   sourceMessageId: string | null;
+  operationAnchor: string | null;
+  previousStateFingerprint: string;
   previousFingerprint: string;
   previous: {
     synthesis: string;
@@ -64,6 +78,10 @@ export type RealizationBilan = {
   /** Null means the reference list was not established. An empty array is a stated empty list. */
   references: BilanReference[] | null;
   contentFingerprint: string;
+  stateFingerprint: string;
+  productionCommandId: string | null;
+  sourceMessageId: string | null;
+  producedAt: string | null;
 };

 export type BilanWrite =
@@ -86,6 +104,7 @@ export type BilanWrite =
       recommendation: string;
       sourceMessageId?: string | null;
       references?: BilanReference[] | null;
+      expectedStateFingerprint?: string | null;
     };

 export function bilanFingerprint(parts: {
@@ -109,17 +128,72 @@ export function parseBilan(markdown: string | null | undefined): RealizationBila
   try {
     const parsed = JSON.parse(markdown.slice(BILAN_PREFIX.length)) as RealizationBilan;
     if (parsed?.kind !== "nora-realization-bilan") return null;
-    return {
+    const complements = Array.isArray(parsed.complements) ? parsed.complements : [];
+    const rectifications = Array.isArray(parsed.rectifications) ? parsed.rectifications : [];
+    const references = Array.isArray(parsed.references) ? parsed.references : null;
+    const normalized: RealizationBilan = {
       ...parsed,
-      complements: Array.isArray(parsed.complements) ? parsed.complements : [],
-      rectifications: Array.isArray(parsed.rectifications) ? parsed.rectifications : [],
-      references: Array.isArray(parsed.references) ? parsed.references : null,
+      complements,
+      rectifications,
+      references,
+      productionCommandId: parsed.productionCommandId ?? null,
+      sourceMessageId: parsed.sourceMessageId ?? null,
+      producedAt: parsed.producedAt ?? null,
+      stateFingerprint: "",
     };
+    normalized.stateFingerprint = parsed.stateFingerprint || bilanStateFingerprint(normalized);
+    return normalized;
   } catch {
     return null;
   }
 }

+export function limitList(limitsJson: string | null | undefined): string[] {
+  try {
+    const parsed = JSON.parse(limitsJson || "[]") as unknown;
+    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
+  } catch {
+    return [];
+  }
+}
+
+/** One reading of a D8 row. A bilan holder is not a Studio judgment. A historical INDETERMINATE without the absence marker remains one. */
+export function interpretD8Row(row: {
+  verdict: string;
+  status: string;
+  limitsJson: string | null;
+  noraAnalysisMarkdown: string | null;
+} | null | undefined) {
+  if (!row) {
+    return {
+      rowPresent: false,
+      canonicalBilan: null as RealizationBilan | null,
+      studioJudgment: null as { verdict: string; status: string } | null,
+      analysisMarkdown: null as string | null,
+    };
+  }
+  const limits = limitList(row.limitsJson);
+  const canonicalBilan = parseBilan(row.noraAnalysisMarkdown);
+  const judgmentAbsent = limits.includes(STUDIO_JUDGMENT_ABSENT);
+  return {
+    rowPresent: true,
+    canonicalBilan,
+    studioJudgment: judgmentAbsent ? null : { verdict: row.verdict, status: row.status },
+    analysisMarkdown: canonicalBilan ? null : row.noraAnalysisMarkdown,
+  };
+}
+
+export function bilanStateFingerprint(bilan: Pick<RealizationBilan, "contentFingerprint" | "complements" | "references" | "rectifications">): string {
+  return createHash("sha256")
+    .update(JSON.stringify({
+      contentFingerprint: bilan.contentFingerprint,
+      complements: bilan.complements.map((item) => item.id),
+      references: bilan.references,
+      rectifications: bilan.rectifications.map((item) => item.operationAnchor ?? item.previousFingerprint),
+    }), "utf8")
+    .digest("hex");
+}
+
 export function limitsCarryBilan(limitsJson: string | null | undefined): boolean {
   try {
     const parsed = JSON.parse(limitsJson || "[]") as unknown;
@@ -155,14 +229,27 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
       .limit(1)
   )[0];
   if (!row) return { found: false as const, reason: "BILAN_ABSENT" };
-  const bilan = parseBilan(row.noraAnalysisMarkdown);
-  if (!bilan) return { found: false as const, reason: "BILAN_ABSENT", qualificationId: row.id };
-  const technicalHolder = limitsCarryBilan(row.limitsJson) && row.verdict === "INDETERMINATE";
+  const view = interpretD8Row(row);
+  if (!view.canonicalBilan) return { found: false as const, reason: "BILAN_ABSENT", qualificationId: row.id };
+  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  const access = await resolveStudioRestitutionAccess(input);
+  if (!access.contentAuthorized) {
+    return {
+      found: true as const,
+      restricted: true as const,
+      qualificationId: row.id,
+      reason: access.reason,
+      studioVerdict: view.studioJudgment?.verdict ?? null,
+      contentFingerprint: view.canonicalBilan.contentFingerprint,
+      stateFingerprint: view.canonicalBilan.stateFingerprint,
+    };
+  }
   return {
     found: true as const,
+    restricted: false as const,
     qualificationId: row.id,
-    bilan,
-    studioVerdict: technicalHolder ? null : row.verdict,
+    bilan: view.canonicalBilan,
+    studioVerdict: view.studioJudgment?.verdict ?? null,
   };
 }

@@ -171,8 +258,12 @@ export async function writeRealizationBilan(input: {
   projectId: string;
   attemptId: string;
   write: BilanWrite;
+  turnFence: TurnOwnershipFence;
+  operationAnchor?: string | null;
 }) {
   return db.transaction(async (tx) => {
+    const owned = await assertTurnFenceInTx(tx, input.turnFence);
+    if (!owned) return { result: "not_written" as const, reason: "OWNERSHIP_LOST" };
     const attempt = (
       await tx
         .select()
@@ -185,6 +276,34 @@ export async function writeRealizationBilan(input: {
         .limit(1)
     )[0];
     if (!attempt) return { result: "refused" as const, reason: "ATTEMPT_NOT_IN_PROJECT" };
+    if (attempt.kind !== "CURSOR_EXECUTION" || !REALIZATION_STATUSES.has(attempt.status)) {
+      return { result: "refused" as const, reason: "NOT_A_REALIZATION" };
+    }
+    const contract = planContract(attempt.planJson);
+    if (!contract.contractId || contract.contractVersion == null || !contract.contractFingerprint) {
+      return { result: "refused" as const, reason: "CONTRACT_NOT_ESTABLISHED" };
+    }
+    const contractRow = (
+      await tx
+        .select({
+          id: technicalContracts.id,
+          version: technicalContracts.version,
+          fingerprint: technicalContracts.fingerprint,
+        })
+        .from(technicalContracts)
+        .where(and(
+          eq(technicalContracts.id, contract.contractId),
+          eq(technicalContracts.projectId, input.projectId),
+          eq(technicalContracts.pilotId, input.pilotId),
+        ))
+        .limit(1)
+    )[0];
+    if (!contractRow) return { result: "refused" as const, reason: "CONTRACT_NOT_ESTABLISHED" };
+    if (contractRow.version !== contract.contractVersion || contractRow.fingerprint !== contract.contractFingerprint) {
+      return { result: "refused" as const, reason: "CONTRACT_NOT_CORRELATED" };
+    }
+    const anchor = await resolveOperationAnchor(tx, input);
+    if (!anchor.ok) return { result: "refused" as const, reason: anchor.reason };
     const locked = (
       await tx.execute(sql`select id from realization_qualifications where attempt_id = ${input.attemptId} for update`)
     );
@@ -196,7 +315,6 @@ export async function writeRealizationBilan(input: {
         .where(eq(realizationQualifications.attemptId, input.attemptId))
         .limit(1)
     )[0];
-    const contract = planContract(attempt.planJson);
     const now = new Date().toISOString();
     const current = row ? parseBilan(row.noraAnalysisMarkdown) : null;

@@ -205,11 +323,13 @@ export async function writeRealizationBilan(input: {
       if (current && current.contentFingerprint === fingerprint) {
         return { result: "already_recorded" as const, bilan: current };
       }
-      if (current) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT", bilan: current };
+      if (current) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT" };
       const bilan: RealizationBilan = {
         kind: "nora-realization-bilan",
         attemptId: input.attemptId,
-        ...contract,
+        contractId: contractRow.id,
+        contractVersion: contractRow.version,
+        contractFingerprint: contractRow.fingerprint,
         synthesis: input.write.synthesis,
         analysis: input.write.analysis,
         gaps: input.write.gaps,
@@ -219,7 +339,12 @@ export async function writeRealizationBilan(input: {
         rectifications: [],
         references: input.write.references ?? null,
         contentFingerprint: fingerprint,
+        stateFingerprint: "",
+        productionCommandId: input.turnFence.commandId,
+        sourceMessageId: anchor.sourceMessageId,
+        producedAt: now,
       };
+      bilan.stateFingerprint = bilanStateFingerprint(bilan);
       const encoded = encodeBilan(bilan);
       if (!row) {
         const id = newId("rqual");
@@ -232,7 +357,7 @@ export async function writeRealizationBilan(input: {
           verdict: "INDETERMINATE",
           noraAnalysisMarkdown: encoded,
           noraAnalysisAt: new Date(),
-          limitsJson: JSON.stringify([BILAN_MARKER, "EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT"]),
+          limitsJson: JSON.stringify([BILAN_MARKER, STUDIO_JUDGMENT_ABSENT, "EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT"]),
           historyJson: "[]",
           rubricsJson: "{}",
         }).onConflictDoNothing({ target: realizationQualifications.attemptId }).returning({ id: realizationQualifications.id });
@@ -240,12 +365,11 @@ export async function writeRealizationBilan(input: {
           const raced = (await tx.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, input.attemptId)).limit(1))[0];
           const racedBilan = raced ? parseBilan(raced.noraAnalysisMarkdown) : null;
           if (racedBilan?.contentFingerprint === fingerprint) return { result: "already_recorded" as const, bilan: racedBilan };
-          if (racedBilan) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT", bilan: racedBilan };
           return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT" };
         }
         return { result: "created" as const, bilan };
       }
-      const history = snapshotHistory(row.historyJson, row.noraAnalysisMarkdown);
+      const history = snapshotHistory(row);
       const limits = mergeMarker(row.limitsJson);
       await tx.update(realizationQualifications).set({
         noraAnalysisMarkdown: encoded,
@@ -260,7 +384,10 @@ export async function writeRealizationBilan(input: {
     if (!current) return { result: "refused" as const, reason: "BILAN_ABSENT" };

     if (input.write.operation === "complement") {
-      const id = createHash("sha256").update(`${current.contentFingerprint}:${input.write.title}:${input.write.content}`, "utf8").digest("hex").slice(0, 24);
+      const id = createHash("sha256")
+        .update(`${input.attemptId}|${anchor.anchor}|${input.write.title}|${input.write.content}`, "utf8")
+        .digest("hex")
+        .slice(0, 24);
       if (current.complements.some((item) => item.id === id)) {
         return { result: "already_recorded" as const, bilan: current };
       }
@@ -271,9 +398,11 @@ export async function writeRealizationBilan(input: {
           at: now,
           title: input.write.title,
           content: input.write.content,
-          sourceMessageId: input.write.sourceMessageId ?? null,
+          sourceMessageId: anchor.sourceMessageId,
+          operationAnchor: anchor.anchor,
         }],
       };
+      next.stateFingerprint = bilanStateFingerprint(next);
       await tx.update(realizationQualifications).set({
         noraAnalysisMarkdown: encodeBilan(next),
         noraAnalysisAt: new Date(),
@@ -283,6 +412,16 @@ export async function writeRealizationBilan(input: {
     }

     const fingerprint = bilanFingerprint(input.write);
+    const rectifyAnchor = createHash("sha256")
+      .update(`${input.turnFence.commandId}|${fingerprint}`, "utf8")
+      .digest("hex")
+      .slice(0, 24);
+    if (current.rectifications.some((item) => item.operationAnchor === rectifyAnchor)) {
+      return { result: "already_recorded" as const, bilan: current };
+    }
+    if (!input.write.expectedStateFingerprint || input.write.expectedStateFingerprint !== current.stateFingerprint) {
+      return { result: "conflict" as const, reason: "STATE_DIVERGED" };
+    }
     if (fingerprint === current.contentFingerprint) return { result: "already_recorded" as const, bilan: current };
     const next: RealizationBilan = {
       ...current,
@@ -295,7 +434,9 @@ export async function writeRealizationBilan(input: {
       references: input.write.references === undefined ? current.references : input.write.references,
       rectifications: [...current.rectifications, {
         at: now,
-        sourceMessageId: input.write.sourceMessageId ?? null,
+        sourceMessageId: anchor.sourceMessageId,
+        operationAnchor: rectifyAnchor,
+        previousStateFingerprint: current.stateFingerprint,
         previousFingerprint: current.contentFingerprint,
         previous: {
           synthesis: current.synthesis,
@@ -306,6 +447,7 @@ export async function writeRealizationBilan(input: {
         },
       }],
     };
+    next.stateFingerprint = bilanStateFingerprint(next);
     await tx.update(realizationQualifications).set({
       noraAnalysisMarkdown: encodeBilan(next),
       noraAnalysisAt: new Date(),
@@ -315,46 +457,110 @@ export async function writeRealizationBilan(input: {
   });
 }

-export function projectBilanSurfaces(bilan: RealizationBilan) {
+export function projectBilanSurfaces(input: {
+  bilan: RealizationBilan;
+  dossierFacts?: Array<{ reference: string; source: string; observation: string; proofLevel: string; limit: string | null }> | null;
+  consultedSources?: Array<{ ref: string; coverage: string; versionOrSha?: string | null; kind?: string | null }> | null;
+}) {
+  const factsKnown = input.dossierFacts != null;
+  const sourcesKnown = input.consultedSources != null;
+  const consulted = (input.consultedSources ?? []).filter((item) => item.coverage === "CONSULTED" || item.coverage === "PARTIAL");
   return {
     analysis: {
-      synthesis: bilan.synthesis,
-      analysis: bilan.analysis,
-      gaps: bilan.gaps,
-      impact: bilan.impact,
-      recommendation: bilan.recommendation,
-      complements: bilan.complements,
-      rectificationCount: bilan.rectifications.length,
+      synthesis: input.bilan.synthesis,
+      analysis: input.bilan.analysis,
+      gaps: input.bilan.gaps,
+      impact: input.bilan.impact,
+      recommendation: input.bilan.recommendation,
+      complements: input.bilan.complements,
+      rectificationCount: input.bilan.rectifications.length,
     },
     deliverables: {
-      facts: bilan.complements.map((item) => ({
-        at: item.at,
-        title: item.title,
-        content: item.content,
-        origin: "nora_consultation" as const,
-      })),
+      state: factsKnown ? (input.dossierFacts!.length > 0 ? "listed" as const : "empty" as const) : "unknown" as const,
+      facts: input.dossierFacts ?? [],
     },
     sources: {
-      established: bilan.references !== null,
-      references: bilan.references ?? [],
+      consulted: {
+        state: sourcesKnown ? (consulted.length > 0 ? "listed" as const : "empty" as const) : "unknown" as const,
+        items: consulted,
+      },
+      declaredByNora: input.bilan.references,
     },
   };
 }

-function snapshotHistory(historyJson: string, previousMarkdown: string | null): unknown[] {
+function snapshotHistory(row: {
+  historyJson: string;
+  noraAnalysisMarkdown: string | null;
+  verdict: string;
+  status: string;
+  rubricsJson: string;
+  limitsJson: string;
+}): unknown[] {
   let history: unknown[] = [];
   try {
-    const parsed = JSON.parse(historyJson || "[]") as unknown;
+    const parsed = JSON.parse(row.historyJson || "[]") as unknown;
     history = Array.isArray(parsed) ? parsed : [];
   } catch {
     history = [];
   }
-  if (previousMarkdown && !previousMarkdown.startsWith(BILAN_PREFIX)) {
-    history.push({ at: new Date().toISOString(), preservedMarkdown: previousMarkdown });
+  if (row.noraAnalysisMarkdown && !row.noraAnalysisMarkdown.startsWith(BILAN_PREFIX)) {
+    history.push({
+      at: new Date().toISOString(),
+      verdict: row.verdict,
+      status: row.status,
+      rubricsJson: row.rubricsJson,
+      limitsJson: row.limitsJson,
+      preservedMarkdown: row.noraAnalysisMarkdown,
+    });
   }
   return history;
 }

+async function resolveOperationAnchor(
+  tx: { select: typeof db.select },
+  input: {
+    pilotId: string;
+    write: BilanWrite;
+    turnFence: TurnOwnershipFence;
+    operationAnchor?: string | null;
+  },
+): Promise<{ ok: true; anchor: string; sourceMessageId: string | null } | { ok: false; reason: string }> {
+  const command = (
+    await tx
+      .select({ conversationId: conversationTurnCommands.conversationId })
+      .from(conversationTurnCommands)
+      .where(eq(conversationTurnCommands.id, input.turnFence.commandId))
+      .limit(1)
+  )[0];
+  if (!command) return { ok: false, reason: "TURN_NOT_FOUND" };
+  const requested = input.write.operation === "create" ? null : input.write.sourceMessageId ?? null;
+  if (requested) {
+    const message = (
+      await tx
+        .select({ id: messages.id, conversationId: messages.conversationId })
+        .from(messages)
+        .where(eq(messages.id, requested))
+        .limit(1)
+    )[0];
+    const conversation = message
+      ? (
+          await tx
+            .select({ ownerPilotId: conversations.ownerPilotId })
+            .from(conversations)
+            .where(eq(conversations.id, message.conversationId))
+            .limit(1)
+        )[0]
+      : null;
+    if (!message || message.conversationId !== command.conversationId || conversation?.ownerPilotId !== input.pilotId) {
+      return { ok: false, reason: "SOURCE_MESSAGE_NOT_OWNED" };
+    }
+    return { ok: true, anchor: input.operationAnchor?.trim() || message.id, sourceMessageId: message.id };
+  }
+  const anchor = input.operationAnchor?.trim() || input.turnFence.commandId;
+  return { ok: true, anchor, sourceMessageId: null };
+}
+
 function mergeMarker(limitsJson: string): string[] {
   let limits: string[] = [];
   try {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index 8e39b6c61..d11f5eb84 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -781,12 +781,15 @@ export async function commitStudioRequalification(input: {
           ? locked.noraAnalysisAt
           : null,
         limitsJson: JSON.stringify([
-          ...input.result.limits,
+          ...input.result.limits.filter((item) => item !== "STUDIO_JUDGMENT:ABSENT"),
           `REQUALIFIED_AT:${input.now.toISOString()}`,
           `PREVIOUS_VERDICT:${locked.verdict}`,
           `PROOF_VERIFIED:${input.proofKind}`,
           `NEW_PROOF_REF:${input.proofRef}`,
           `STUDIO_SNAPSHOT:${input.snapshotRef}`,
+          ...(locked.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
+            ? ["BILAN_CANONICAL_NO_STUDIO_VERDICT"]
+            : []),
         ]),
         historyJson: JSON.stringify(history),
         updatedAt: input.now,
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index 661a371f3..b1de5d174 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -3,15 +3,37 @@
  * Not RECETTE and not a live Nora call.
  */
 import { eq } from "drizzle-orm";
-import { describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
-import { effectAttempts, pilots, preparations, realizationQualifications } from "@/db/schema";
-import { projectBilanSurfaces, readRealizationBilan, writeRealizationBilan } from "@/domains/proofs/realization-bilan";
+import {
+  conversationTurnCommands,
+  conversations,
+  effectAttempts,
+  pilots,
+  preparations,
+  realizationInterventions,
+  realizationQualifications,
+  technicalContracts,
+} from "@/db/schema";
+import { attachValidatedRealizationAnalysis } from "@/domains/proofs/realization-analysis";
+import {
+  commitStudioRequalification,
+  observationFingerprint,
+} from "@/domains/proofs/studio-qualification";
+import {
+  interpretD8Row,
+  projectBilanSurfaces,
+  readRealizationBilan,
+  writeRealizationBilan,
+} from "@/domains/proofs/realization-bilan";
+import { postUserMessageAndNora } from "@/domains/conversation/service";
+import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
 import { createProjectCommand } from "@/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
 import { newId } from "@/lib/ids";

-async function seed() {
+async function seed(status: "COMPLETED" | "PREPARED" | "FAILED" = "COMPLETED") {
   const pilotId = newId("pilot");
   await db.insert(pilots).values({ id: pilotId, displayName: "Bilan", githubUserId: `gh-${pilotId}` });
   const prep = await openOrCreatePreparation(pilotId);
@@ -27,24 +49,69 @@ async function seed() {
     idempotencyKey: newId("idem"),
   });
   if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
+  const contractId = newId("tctr");
+  const interventionId = newId("rint");
+  const fingerprint = "c".repeat(64);
+  await db.insert(realizationInterventions).values({
+    id: interventionId,
+    projectId: created.projectId,
+    ownerPilotId: pilotId,
+    title: "Bilan",
+    objective: "test",
+  });
+  await db.insert(technicalContracts).values({
+    id: contractId,
+    projectId: created.projectId,
+    pilotId,
+    interventionId,
+    contractKey: `ck-${contractId.slice(-6)}`,
+    version: 1,
+    fingerprint,
+    status: "READY",
+    instructionText: "Instruction de test.",
+  });
   const attemptId = newId("efx");
   await db.insert(effectAttempts).values({
     id: attemptId,
     pilotId,
     projectId: created.projectId,
     kind: "CURSOR_EXECUTION",
-    status: "COMPLETED",
+    status,
     correlationKey: newId("ck"),
     fingerprint: "f".repeat(16),
     planJson: JSON.stringify({
       kind: "CURSOR_EXECUTION",
-      contractId: "tctr_bilan",
-      contractVersion: 2,
-      contractFingerprint: "c".repeat(64),
+      effectProviderMode: "SCRIPTED",
+      contractId,
+      contractVersion: 1,
+      contractFingerprint: fingerprint,
     }),
     resultJson: "{}",
   });
-  return { pilotId, projectId: created.projectId, attemptId };
+  const conversationId = newId("conv");
+  await db.insert(conversations).values({
+    id: conversationId,
+    preparationId: prep.id,
+    projectId: created.projectId,
+    ownerPilotId: pilotId,
+  });
+  return { pilotId, projectId: created.projectId, attemptId, contractId, conversationId, preparationId: prep.id };
+}
+
+async function fenceFor(world: { pilotId: string; conversationId: string }): Promise<TurnOwnershipFence> {
+  const commandId = newId("turn");
+  const ownerToken = newId("own");
+  await db.insert(conversationTurnCommands).values({
+    id: commandId,
+    conversationId: world.conversationId,
+    ownerPilotId: world.pilotId,
+    clientTurnKey: commandId,
+    requestFingerprint: commandId,
+    operationId: newId("op"),
+    status: "RUNNING",
+    ownerToken,
+  });
+  return { commandId, ownerToken };
 }

 const body = {
@@ -55,54 +122,67 @@ const body = {
   recommendation: "Poursuivre.",
 };

+afterEach(() => {
+  turnRaceHooks.beforeBilanFence = undefined;
+  clearScriptedRealizationBilans();
+  delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
+});
+
 describe("canonical realization bilan", () => {
-  it("records once, complements without a duplicate, and rectifies while keeping the previous text", async () => {
+  it("records once, complements without a duplicate after rectification, and keeps the previous text", async () => {
     const world = await seed();
-    const created = await writeRealizationBilan({ ...world, write: { operation: "create", ...body } });
+    const fence = await fenceFor(world);
+    const created = await writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
     expect(created.result).toBe("created");
     if (created.result !== "created") return;
-    expect(created.bilan.contractId).toBe("tctr_bilan");
-    expect(created.bilan.contractVersion).toBe(2);
-    const replay = await writeRealizationBilan({ ...world, write: { operation: "create", ...body } });
+    expect(created.bilan.contractId).toBe(world.contractId);
+    expect(created.bilan.contractVersion).toBe(1);
+    const view = interpretD8Row((await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]);
+    expect(view.studioJudgment).toBeNull();
+    expect(view.analysisMarkdown).toBeNull();
+    const replay = await writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
     expect(replay.result).toBe("already_recorded");
-    const other = await writeRealizationBilan({
-      ...world,
-      attemptId: newId("efx"),
-      write: { operation: "create", ...body },
-    });
-    expect(other.result).toBe("refused");
     const complement = await writeRealizationBilan({
       ...world,
-      write: { operation: "complement", title: "Précision", content: "Un fait utile.", sourceMessageId: "msg_1" },
+      write: { operation: "complement", title: "Précision", content: "Un fait utile." },
+      turnFence: fence,
+      operationAnchor: fence.commandId,
     });
     expect(complement.result).toBe("complemented");
-    const again = await writeRealizationBilan({
-      ...world,
-      write: { operation: "complement", title: "Précision", content: "Un fait utile.", sourceMessageId: "msg_1" },
-    });
-    expect(again.result).toBe("already_recorded");
+    const readBefore = await readRealizationBilan(world);
+    expect(readBefore.found && !readBefore.restricted).toBe(true);
+    if (!readBefore.found || readBefore.restricted) return;
     const rectified = await writeRealizationBilan({
       ...world,
-      write: { operation: "rectify", ...body, recommendation: "Corriger la recommandation.", sourceMessageId: "msg_2" },
+      write: { operation: "rectify", ...body, recommendation: "Corriger la recommandation.", expectedStateFingerprint: readBefore.bilan.stateFingerprint },
+      turnFence: fence,
+      operationAnchor: fence.commandId,
     });
     expect(rectified.result).toBe("rectified");
     if (rectified.result !== "rectified") return;
-    expect(rectified.bilan.recommendation).toBe("Corriger la recommandation.");
     expect(rectified.bilan.rectifications[0]?.previous.recommendation).toBe("Poursuivre.");
-    expect(rectified.bilan.complements).toHaveLength(1);
-    const read = await readRealizationBilan(world);
-    expect(read.found).toBe(true);
-    if (!read.found) return;
-    expect(read.studioVerdict).toBeNull();
-    expect(read.bilan.contentFingerprint).toBe(rectified.bilan.contentFingerprint);
-    const surfaces = projectBilanSurfaces(read.bilan);
+    const again = await writeRealizationBilan({
+      ...world,
+      write: { operation: "complement", title: "Précision", content: "Un fait utile." },
+      turnFence: fence,
+      operationAnchor: fence.commandId,
+    });
+    expect(again.result).toBe("already_recorded");
+    const stale = await writeRealizationBilan({
+      ...world,
+      write: { operation: "rectify", ...body, recommendation: "Autre.", expectedStateFingerprint: readBefore.bilan.stateFingerprint },
+      turnFence: await fenceFor(world),
+      operationAnchor: newId("turn"),
+    });
+    expect(stale.result).toBe("conflict");
+    const surfaces = projectBilanSurfaces({ bilan: rectified.bilan });
     expect(surfaces.analysis.recommendation).toBe("Corriger la recommandation.");
-    expect(surfaces.deliverables.facts).toHaveLength(1);
-    expect(surfaces.deliverables.facts[0]?.origin).toBe("nora_consultation");
-    expect(surfaces.sources.established).toBe(false);
+    expect(surfaces.deliverables.state).toBe("unknown");
+    expect(surfaces.sources.consulted.state).toBe("unknown");
+    expect(surfaces.analysis.complements).toHaveLength(1);
   });

-  it("keeps a historical studio verdict and refuses a second different bilan", async () => {
+  it("keeps a historical indeterminate judgment distinct from a bilan holder", async () => {
     const world = await seed();
     await db.insert(realizationQualifications).values({
       id: newId("rqual"),
@@ -110,35 +190,213 @@ describe("canonical realization bilan", () => {
       projectId: world.projectId,
       pilotId: world.pilotId,
       status: "RECORDED",
-      verdict: "CONFORMING",
-      noraAnalysisMarkdown: "Avis Studio antérieur.",
+      verdict: "INDETERMINATE",
+      noraAnalysisMarkdown: "Avis historique indéterminé.",
       limitsJson: "[]",
       historyJson: "[]",
       rubricsJson: "{}",
     });
     const created = await writeRealizationBilan({
       ...world,
-      write: {
-        operation: "create",
-        ...body,
-        references: [{ label: "Rapport SDK", origin: "held_proof", note: null }],
-      },
+      write: { operation: "create", ...body },
+      turnFence: await fenceFor(world),
     });
     expect(created.result).toBe("created");
     const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
-    expect(row.verdict).toBe("CONFORMING");
-    expect(row.historyJson).toContain("Avis Studio antérieur.");
+    expect(row.verdict).toBe("INDETERMINATE");
+    expect(row.historyJson).toContain("Avis historique indéterminé.");
+    const view = interpretD8Row(row);
+    expect(view.studioJudgment?.verdict).toBe("INDETERMINATE");
+    expect(view.canonicalBilan?.synthesis).toBe(body.synthesis);
+    const read = await readRealizationBilan(world);
+    expect(read.found && !read.restricted && read.studioVerdict).toBe("INDETERMINATE");
+  });
+
+  it("refuses a prepared attempt and a lost turn", async () => {
+    const prepared = await seed("PREPARED");
+    const refused = await writeRealizationBilan({
+      ...prepared,
+      write: { operation: "create", ...body },
+      turnFence: await fenceFor(prepared),
+    });
+    expect(refused.result).toBe("refused");
+    if (refused.result === "refused") expect(refused.reason).toBe("NOT_A_REALIZATION");
+    const world = await seed("FAILED");
+    const fence = await fenceFor(world);
+    turnRaceHooks.beforeBilanFence = async () => {
+      await db.update(conversationTurnCommands).set({ ownerToken: "lost" }).where(eq(conversationTurnCommands.id, fence.commandId));
+    };
+    const lost = await writeRealizationBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      turnFence: { ...fence, beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); } },
+    });
+    expect(lost.result).toBe("not_written");
+  });
+
+  it("lets one of two concurrent creates win and reports a conflict for the other", async () => {
+    const world = await seed();
+    const first = await fenceFor(world);
+    const second = await fenceFor(world);
+    let entered = 0;
+    let release: () => void = () => {};
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    turnRaceHooks.beforeBilanFence = async () => {
+      entered += 1;
+      if (entered >= 2) release();
+      await gate;
+    };
+    const hooked = (fence: TurnOwnershipFence): TurnOwnershipFence => ({
+      ...fence,
+      beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); },
+    });
+    const [left, right] = await Promise.all([
+      writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: hooked(first), operationAnchor: first.commandId }),
+      writeRealizationBilan({
+        ...world,
+        write: { operation: "create", ...body, recommendation: "Autre recommandation concurrente." },
+        turnFence: hooked(second),
+        operationAnchor: second.commandId,
+      }),
+    ]);
+    const results = [left.result, right.result].sort();
+    expect(results).toEqual(["conflict", "created"]);
+    const stored = await readRealizationBilan(world);
+    expect(stored.found && !stored.restricted).toBe(true);
+  });
+
+  it("refuses to replace the canonical bilan with an attached analysis or a requalification", async () => {
+    const world = await seed();
+    const created = await writeRealizationBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      turnFence: await fenceFor(world),
+    });
+    expect(created.result).toBe("created");
+    const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
+    const attached = await attachValidatedRealizationAnalysis({
+      qualificationId: row.id,
+      observedUpdatedAt: row.updatedAt.toISOString(),
+      snapshotRef: "snap-test",
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      attemptId: world.attemptId,
+      analysis: {
+        snapshotRef: "snap-test",
+        qualificationId: row.id,
+        attemptId: world.attemptId,
+        provenance: "NORA_COGNITIVE",
+      } as never,
+    });
+    expect(attached).toMatchObject({ attached: false, reason: "BILAN_CANONICAL_PROTECTED" });
+    await commitStudioRequalification({
+      qualificationId: row.id,
+      observedUpdatedAt: row.updatedAt.toISOString(),
+      inputFingerprint: observationFingerprint({ handoffIntegrityHash: null, observations: null }),
+      reason: "preuve nouvelle",
+      proofKind: "held_production",
+      proofRef: "note",
+      result: {
+        rubrics: [],
+        verdict: "PARTIAL",
+        limits: ["REQUALIFY_TEST"],
+        criteria: [],
+        testsPass: false,
+        conformityProven: false,
+        morrisAcceptance: false,
+        adopted: false,
+      },
+      handoffId: null,
+      handoffIntegrityHash: null,
+      snapshotRef: "snap-requalify",
+      now: new Date(),
+    });
+    const after = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, row.id)))[0]!;
+    expect(after.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")).toBe(true);
+    expect(after.verdict).toBe("PARTIAL");
+    expect(after.limitsJson.includes("STUDIO_JUDGMENT:ABSENT")).toBe(false);
+    expect(after.limitsJson.includes("BILAN_CANONICAL_NO_STUDIO_VERDICT")).toBe(true);
+    const view = interpretD8Row(after);
+    expect(view.studioJudgment?.verdict).toBe("PARTIAL");
+    expect(view.canonicalBilan?.synthesis).toBe(body.synthesis);
+  });
+
+  it("withholds the bilan text when the repository is no longer authorized", async () => {
+    const world = await seed();
+    const created = await writeRealizationBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      turnFence: await fenceFor(world),
+    });
+    expect(created.result).toBe("created");
+    await db.update(effectAttempts).set({
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "LIVE",
+        contractId: world.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+        gitScope: { repositoryFullName: "example/not-linked", required: true },
+      }),
+    }).where(eq(effectAttempts.id, world.attemptId));
     const read = await readRealizationBilan(world);
     expect(read.found).toBe(true);
     if (!read.found) return;
-    expect(read.studioVerdict).toBe("CONFORMING");
-    const surfaces = projectBilanSurfaces(read.bilan);
-    expect(surfaces.sources.established).toBe(true);
-    expect(surfaces.sources.references[0]?.origin).toBe("held_proof");
-    const conflict = await writeRealizationBilan({
+    expect(read.restricted).toBe(true);
+    expect("bilan" in read).toBe(false);
+  });
+
+  it("pages a long analysis and records the bilan from a scripted conversation turn", async () => {
+    const world = await seed();
+    const fence = await fenceFor(world);
+    const longAnalysis = "Analyse ".repeat(8000);
+    await writeRealizationBilan({
       ...world,
-      write: { operation: "create", ...body, recommendation: "Autre recommandation." },
+      write: { operation: "create", ...body, analysis: longAnalysis },
+      turnFence: fence,
+    });
+    const budget = { remainingChars: 20_000, remainingCalls: 4, grantedChars: 0, grantKeys: [] as string[] };
+    const first = await readRealizationBilanPage({
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      attemptId: world.attemptId,
+      budget,
+      section: "analysis",
+      maxChars: 4000,
+    });
+    expect(first.coverage).toBe("PARTIAL");
+    const second = await readRealizationBilanPage({
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      attemptId: world.attemptId,
+      budget,
+      section: "analysis",
+      offset: first.nextCharOffset as number,
+      maxChars: 4000,
+      expectedSha256: String(first.sectionFingerprint),
+    });
+    expect(String(first.excerpt) + String(second.excerpt ?? "")).toBe(longAnalysis.slice(0, String(first.excerpt).length + String(second.excerpt ?? "").length));
+    expect(String(first.excerpt).length + String(second.excerpt ?? "").length).toBeGreaterThan(String(first.excerpt).length);
+
+    const spoken = await seed();
+    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
+    process.env.STUDIO_LANE = "DEV";
+    const ask = `Bilan de la tentative ${spoken.attemptId}`;
+    registerScriptedRealizationBilan(ask, {
+      attemptId: spoken.attemptId,
+      operation: "create",
+      ...body,
+      recommendation: "Issue du tour.",
+    });
+    const turn = await postUserMessageAndNora(spoken.pilotId, spoken.preparationId, ask, {
+      clientTurnKey: newId("ctk"),
     });
-    expect(conflict.result).toBe("conflict");
+    expect(turn.realizationBilan?.result).toBe("created");
+    expect(turn.status).toBe("COMPLETE");
+    expect(turn.assistantMessageId).toBeTruthy();
+    const stored = await readRealizationBilan(spoken);
+    expect(stored.found && !stored.restricted && stored.bilan.recommendation).toBe("Issue du tour.");
   });
 });
```
