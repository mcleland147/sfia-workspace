# SFIA STUDIO NEXT — Review Pack FULL

Date : 2026-12-13 11:32 CET
Cycle : N07 cycle 2 — régularisation finale et qualification des frontières
Type : 8 — Delivery / implémentation
Profil : CRITICAL
Typologie : INC / EVOL
Review Pack : FULL

## 1. Décision Morris

Morris ne ouvre pas le cycle 3. Il demande de fermer les réserves techniques du cycle 2 sur le candidat `9dd8b5cfe1143f2c73c452b582271c207d17aa00`.
Orientation A conservée. Aucune migration. N07 non reçu.

Candidat final : `bcd5b286fe46c3ed03e3a4aff69e77f53419d0b6`.
Arbre web : `2723774bd81ae6a1552e578bad995ecc57706de8`.
Sources de production : commit `c97cecd7c0f1e7ab862dda4ae8731744fb31b3a2`. Le commit suivant ne modifie que le test de concurrence. `git diff c97cecd7..bcd5b286 -- projects/sfia-studio-next/web/src` est vide.
Base de cette régularisation : `9dd8b5cf`.
Main : `3532536d2a224611e99ea77f83d17d3880c1f7ca`.

URL : https://github.com/mcleland147/sfia-workspace/commit/bcd5b286fe46c3ed03e3a4aff69e77f53419d0b6

## 2. Git Truth

Branche `feat/next-realization-bilan`. HEAD local et distant `bcd5b286fe46c3ed03e3a4aff69e77f53419d0b6`.
Push fast-forward `9dd8b5cf..bcd5b286`.
Commits :

- `c97cecd7` fix(next): bind bilan writes to the admitted turn operation
- `bcd5b286` test(next): race concurrent bilan complements and rectifications

Aucun amend, rebase ou merge de main. Seul `.tmp-sfia-review/` est non suivi.
Handoff précédent : `384dc88db3f002e4513b2b3ddd2c54f3c832a851`, blob `0b45599bcc29029b0639fb5944c0bedaf791d095`.

## 3. Écarts de 9dd8b5cf et causes

L'admission `canonicalBilanOperation` était déposée, puis l'écriture suivait encore `reply.realizationBilan` en mémoire. Le rejeu UNKNOWN reconstituait le contrat et les effets D4, pas le bilan.
`interpretD8Row` ne reconnaissait que `STUDIO_JUDGMENT:ABSENT`. Un bilan créé par `c43f7c3a`, porteur de `BILAN_CANONICAL_NO_STUDIO_VERDICT` et `EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT`, pouvait être lu comme un jugement `INDETERMINATE`.
La lecture d'une restitution D8 ne poursuivait pas une page refusée pour budget sur l'offset demandé.

## 4. Ce qui est raccordé

KEEP : orientation A, ligne D8, cinq textes, fencing, corrélation du contrat, allowlist, specialists exclus.
ADAPT : l'écriture vérifie que l'opération, la cible et l'empreinte sont celles de l'admission. Le rejeu lit l'effet commis et n'écrit pas. L'ancien porteur sans `REQUALIFIED_AT` n'est pas un jugement. Un `INDETERMINATE` historique sans ces marqueurs le reste. Les sources consultées du tour sont stockées à part des références déclarées par Nora. La lecture du bilan est journalisée. La continuité signale le bilan sans en injecter le texte. Une page D8 non rendue laisse la frontière sur l'offset demandé.
CREATE : aucun module. Les tests existants sont étendus.
RETIRE : l'écriture depuis une production en mémoire qui divergerait de l'admission.

## 5. Preuves

Commande :

`unset DATABASE_URL && STUDIO_LANE=DEV STUDIO_ALLOW_SCRIPTED_GITHUB=1 STUDIO_GITHUB_PROVIDER=scripted SFIA_CURSOR_EFFECT_MODE=SCRIPTED SFIA_AUTONOMOUS_NORA_AVIS=0 npx vitest run --no-file-parallelism --testTimeout 90000 tests/integration/realization-bilan.pg.test.ts tests/integration/consultation-autonomy.pg.test.ts tests/unit/consultation-autonomy.test.ts`

`realization-bilan.pg.test.ts` : 10 PASS.
`consultation-autonomy.pg.test.ts` : 3 PASS.
`consultation-autonomy.test.ts` : 9 PASS.

Oracles nouveaux :

- Un porteur dont on retire `STUDIO_JUDGMENT:ABSENT` mais qui garde les deux marqueurs anciens a `studioJudgment` nul. Le texte du bilan reste.
- Un tour UNKNOWN qui contient l'admission retrouve `already_recorded` et laisse une seule ligne.
- Deux compléments concurrents du même ancrage : un `complemented`, un `already_recorded`, un seul complément.
- Deux rectifications du même état : un `rectified`, un `conflict`, une seule trace.
- Un Review Handoff de 490 008 caractères est relu sans trou. Une extension est accordée. La consommation dépasse 300 000 caractères.
- Le tour scripté `postUserMessageAndNora` enregistre encore le bilan typé. Le fournisseur est simulé. Le Runner Agents SDK n'appelle pas l'outil : le test injecte l'objet que l'outil capturerait. La persistance, l'admission et PostgreSQL sont réels.

`npx tsc --noEmit` : 0 erreur sous `src/`. 119 erreurs sous `tests/`. Aucune n'est dans les fichiers modifiés par cette régularisation. Le décompte est celui déjà observé sur `2b88adb2` et `9dd8b5cf`. La comparaison fichier par fichier avec un second `tsc` du commit de base n'a pas été relancée dans un second worktree.

Build isolé des sources de `c97cecd7`, identiques à celles du tip : `kQ4Wj9OG_rbipsKnOvoC3`. Ce n'est pas le processus `next dev`.

## 6. Quality DEV

Processus arrêté : PID 36732.
Processus servi : PID `49025`, `next-server` 15.5.29, lancé par `next dev --turbopack -p 3100 -H 127.0.0.1`.
URL : http://127.0.0.1:3100. `/login` : 200. Cette réponse ne prouve pas le bilan.
Cwd : le répertoire `web` de ce worktree. Les sources servies sont celles du tip `bcd5b286`. Le commit de test ne change pas `src/`.
Lane DEV. Version `0.0.0-dev`. Schéma `032_human_expression_anchor`. NO RELEASE.
RECETTE : PID 43309, port 3200, toujours présent.

## 7. Matrice RF2

| Critère | Verdict | Preuve | Limite |
|---|---|---|---|
| RF2-01 Admission | PASS | L'écriture refuse `ADMISSION_DIVERGED`. Le tour scripté écrit l'objet admis. | |
| RF2-02 Fencing | PASS | Révocation du jeton dans la transaction : `not_written`. | |
| RF2-03 Reprise avant écriture | PASS | Sans ligne D8, le rejeu rend `ADMITTED_NOT_MATERIALIZED` et n'écrit pas. | Couvert par `recoverPersistedBilan` ; le test de rejeu exerce le cas où la ligne existe. |
| RF2-04 Reprise après écriture | PASS | Tour UNKNOWN, `already_recorded`, une seule ligne. | |
| RF2-05 Rejeu | PASS | Complément après rectification, rectification d'état périmé. | |
| RF2-06 Annulation | PASS | Le rejeu terminal ne rappelle pas l'écriture. | Pas de statut d'annulation distinct de UNKNOWN. |
| RF2-07 Concurrence | PASS | Créations, compléments et rectifications en transactions parallèles. | |
| RF2-08 Vérité du résultat | PASS | Lignes « Bilan enregistré », « Complément déjà enregistré », « Bilan non enregistré ». | |
| RF2-09 Provenance | PASS | Les sources CONSULTED ou PARTIAL du tour sont stockées dans `consulted`, séparées des références déclarées. | |
| RF2-10 Journal du bilan | PASS | `readRealizationBilanPage` journalise la section réellement rendue, pas un refus. | |
| RF2-11 Droits | PASS | Dépôt non lié : texte absent. Le rejeu restreint ne rend pas le corps. | |
| RF2-12 Historique | PASS | Ancien porteur et INDETERMINATE réel distingués. | Aucune ligne de ce type n'a été cherchée dans la base DEV. |
| RF2-13 Contrat | PASS | Version et empreinte du contrat enregistré. | |
| RF2-14 Projection | PASS | `projectBilanSurfaces` prend les sources stockées. Les compléments restent dans l'analyse. Les livrables sans dossier sont `unknown`. | Le manifeste du handoff n'est pas recopié dans un second dossier. |
| RF2-15 Continuité | PASS | La continuité annonce le bilan et son empreinte, sans le texte. | |
| RF2-16 Continuation D8 | PASS | Handoff détenu, pages, extension, reconstruction. | |
| RF2-17 Au-delà de 300k | PASS | Consommation `300000 + granted - remaining` supérieure à 300 000 sur ce handoff. | Preuve du mécanisme, pas de Nora LIVE. |
| RF2-18 Pagination du bilan | PASS | Section longue reconstruite par pages contiguës dans le test de tour. | |
| RF2-19 Tool | PASS avec limite | Le service admet le contrat typé. | Le Runner SDK n'exécute pas l'outil. Fournisseur simulé. |
| RF2-20 Non-régression | PASS | Consultation 9 + 3. | |
| RF2-21 Documentation | PASS | Notes as-built. V0.13 non modifié. | |
| RF2-22 Quality DEV | PASS | PID 49025, tip servi, RECETTE intacte. | |
| RF2-23 Publication | Voir le publisher. | | |

AC2 et RC2 restent tenus par les preuves précédentes, avec RF2 qui remplace les PASS déclarés sans la chaîne d'extension. RC2-14 est maintenant exercé par le handoff réel, pas par `admitConsultationExtension` seul.

## 8. Fake / Real

DETERMINISTIC PROVEN : admission, reprise, concurrence, droits, pagination, dépassement de 300 000 caractères.
NOT READY FOR REAL : Nora LIVE n'a pas produit le bilan. Le Runner SDK n'a pas appelé l'outil.
S4 `af5c4879` et S5 `900750a8` ne sont pas rejoués. CA07 / S6 reste LIVE NOT RUN.
Preuve humaine : demander à Nora, sur ce DEV, un bilan de S4, le relire, le compléter. Oracle : une ligne, cinq textes, pas de verdict Studio. Responsable : Morris.

## 9. Réserves

Nora LIVE, navigateur, CA07. Ce ne sont pas des défauts d'admission, de reprise, de droits ou de concurrence.

## 10. Cycle 3

Non ouvert. Il peut consommer `readRealizationBilan`, `recoverPersistedBilan`, `projectBilanSurfaces` et la continuité. Il ne doit pas traiter un porteur ancien comme un jugement, ni réécrire un bilan pour l'afficher.

## 11. Verdict

READY WITH RESERVES

## 12. Diff depuis 9dd8b5cf

Commande : `git diff --find-renames 9dd8b5cf..bcd5b286`.
Les lignes de contexte vides sont vidées dans cette copie pour le contrôle d'espaces finaux.

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 814acc9d8..f68faab07 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 16. Cycle 2 N07 — régularisation finale — 13/12/2026
+
+L'écriture refuse une production qui ne correspond pas à l'admission du tour. Le rejeu d'un tour UNKNOWN retrouve le bilan déjà commis. Un porteur ancien, avec les marqueurs d'avant `STUDIO_JUDGMENT:ABSENT`, n'est pas un jugement. La lecture d'un handoff détenu dépasse 300 000 caractères par extension de la même pièce. CA07 / S6 reste LIVE NOT RUN.
+
 ## 15. Cycle 2 N07 — régularisation — 13/12/2026

 Le marqueur `STUDIO_JUDGMENT:ABSENT` empêche de lire une ligne de bilan comme une qualification. Un verdict historique, y compris INDETERMINATE, reste. L'ancienne attache d'analyse et la requalification ne remplacent plus le markdown du bilan. L'écriture exige le contrat enregistré et le jeton du tour. Le rejeu d'un complément ne dépend plus de l'empreinte des cinq textes. CA07 / S6 reste LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index f4614b72b..fbed07818 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 45. N07 cycle 2 — régularisation finale — 13/12/2026
+
+L'admission durable du bilan est l'opération écrite. Le rejeu d'un tour interrompu retrouve le bilan déjà enregistré. La continuité signale le bilan sans le réinjecter. Les sources consultées du tour sont conservées à part des déclarations de Nora. Réception non prononcée.
+
 ## 44. N07 cycle 2 — régularisation — 13/12/2026

 Même orientation, sans migration. Le jugement Studio et le bilan Nora se lisent séparément. L'écriture du bilan vérifie le contrat enregistré, l'état de réalisation et le jeton du tour dans la même transaction. Les projections de livrables et de sources ne transforment plus les compléments en faits vérifiés. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 836f893ee..394211f6a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation finale
+
+L'écriture du bilan correspond à l'opération admise dans le tour. Un rejeu retrouve l'effet déjà commis sans le réécrire. Un bilan du candidat précédent, porteur des anciens marqueurs, n'est pas lu comme un jugement. Une lecture de handoff dépasse 300 000 caractères par les pages et l'extension existantes. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation

 Le bilan reste dans la ligne D8. Une ligne porteuse n'est pas une qualification : le marqueur `STUDIO_JUDGMENT:ABSENT` distingue l'absence de jugement d'un INDETERMINATE historique. L'écriture est tenue par le jeton du tour. Un complément rejoué après rectification ne se duplique pas. La lecture d'une section suit la page de 64 000 caractères. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 7a9bc1ea3..cfd19f4ec 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation finale, non reçu
+
+Neuf tests PostgreSQL du bilan PASS, dont le rejeu sans réécriture, l'ancien porteur sans jugement, et la lecture d'un Review Handoff au-delà de 300 000 caractères avec extension. Nora LIVE et le navigateur restent NOT RUN. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2 régularisé, non reçu

 La ligne D8 d'un bilan sans jugement porte `STUDIO_JUDGMENT:ABSENT`. Un INDETERMINATE historique sans ce marqueur reste un jugement. L'écriture refuse une tentative seulement préparée, un contrat non corrélé et un tour dont le jeton a disparu. Un tour scripté a enregistré un bilan, puis la lecture paginée a repris une analyse longue. Nora LIVE reste NOT RUN. Réception non prononcée.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index bdcf08e6e..5f3ba8b18 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1389,6 +1389,7 @@ async function runLiveWithToolsInner(
             pilotId: input.toolScope.pilotId,
             projectId: input.toolScope.projectId,
             budget: sharedToolBudget,
+            journal: sourceJournal,
           }),
         ];
       }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index 6fc4fdbca..ae6a8b49c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -8,6 +8,7 @@ import { tool } from "@openai/agents";
 import { createHash } from "node:crypto";
 import { readRealizationBilan, type BilanOrigin, type BilanWrite, type RealizationBilan } from "@/domains/proofs/realization-bilan";
 import { chargeReturnedPayload, consumeConsultationCall, settleTextConsultation, type ConsultationBudget } from "./consultation-budget";
+import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";

 const ORIGINS = [
   "cursor_declaration",
@@ -67,7 +68,12 @@ export function buildRealizationBilanTool(input: { pilotId: string; projectId: s
   });
 }

-export function buildRealizationBilanReadTool(input: { pilotId: string; projectId: string; budget?: ConsultationBudget }) {
+export function buildRealizationBilanReadTool(input: {
+  pilotId: string;
+  projectId: string;
+  budget?: ConsultationBudget;
+  journal?: ToolSourceJournal | null;
+}) {
   return tool({
     name: "read_realization_bilan",
     description:
@@ -88,6 +94,7 @@ export async function readRealizationBilanPage(input: {
   projectId: string;
   attemptId: string;
   budget?: ConsultationBudget;
+  journal?: ToolSourceJournal | null;
   section?: "index" | "synthesis" | "analysis" | "gaps" | "impact" | "recommendation" | "complements" | "rectifications";
   offset?: number;
   maxChars?: number;
@@ -101,7 +108,10 @@ export async function readRealizationBilanPage(input: {
         projectId: input.projectId,
         attemptId: input.attemptId,
       });
-      if (!read.found) return chargeReturnedPayload(input.budget, { found: false, reason: read.reason });
+      if (!read.found) {
+        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}`, coverage: "DISCOVERED", notes: read.reason });
+        return chargeReturnedPayload(input.budget, { found: false, reason: read.reason });
+      }
       if (read.restricted) {
         return chargeReturnedPayload(input.budget, {
           found: true,
@@ -141,7 +151,7 @@ export async function readRealizationBilanPage(input: {
           contentFingerprint: read.bilan.contentFingerprint,
         });
       }
-      return settleTextConsultation({
+      const page = settleTextConsultation({
         budget: input.budget,
         content: text,
         offset: input.offset,
@@ -157,6 +167,19 @@ export async function readRealizationBilanPage(input: {
           ...view,
         }),
       });
+      const coverage = page.coverage === "COMPLETE" ? "CONSULTED" : page.coverage === "PARTIAL" ? "PARTIAL" : "DENIED";
+      if (page.coverage !== "DENIED") {
+        recordToolSource(input.journal, {
+          kind: "REPORT",
+          ref: `bilan:${input.attemptId}:${section}`,
+          coverage,
+          versionOrSha: fingerprint,
+          ranges: typeof page.charOffset === "number" && typeof page.charsReturned === "number"
+            ? [`c:${page.charOffset}-${page.charOffset + page.charsReturned}`]
+            : undefined,
+        });
+      }
+      return page;
 }

 function sectionText(bilan: RealizationBilan, section: string): string {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index 78336ca0f..f275874b1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -60,6 +60,8 @@ export type RealizationContinuityContext = {
   snapshotRef: string | null;
   observedSnapshotRef: string | null;
   analysisAvailable: boolean;
+  bilanAvailable: boolean;
+  bilanFingerprint: string | null;
   opinion: string | null;
   summary: string | null;
   gaps: string[];
@@ -194,6 +196,7 @@ export async function resolveRealizationContinuityContext(input: {
     snapshotRef: requalified ? observed : currentSnapshot,
     observedSnapshotRef: observed,
     analysisAvailable: Boolean(analysis),
+    ...(await canonicalBilanAvailability(input)),
     opinion: analysis?.opinion ?? null,
     summary: analysis?.summary ?? null,
     gaps: analysis ? analysis.gaps.map((gap) => `${gap.nature}: ${gap.title}: ${gap.finding}`) : [],
@@ -370,6 +373,19 @@ function readableText(value: { coverage?: string; content?: string | null }): st
   return value.content;
 }

+async function canonicalBilanAvailability(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<{ bilanAvailable: boolean; bilanFingerprint: string | null }> {
+  const { readRealizationBilan } = await import("@/domains/proofs/realization-bilan");
+  const read = await readRealizationBilan(input);
+  if (!read.found || read.restricted || !("bilan" in read)) {
+    return { bilanAvailable: false, bilanFingerprint: read.found && read.restricted ? read.contentFingerprint : null };
+  }
+  return { bilanAvailable: true, bilanFingerprint: read.bilan.contentFingerprint };
+}
+
 function empty(
   attemptId: string,
   status: RealizationContinuityStatus,
@@ -387,6 +403,8 @@ function empty(
     snapshotRef: null,
     observedSnapshotRef,
     analysisAvailable: false,
+    bilanAvailable: false,
+    bilanFingerprint: null,
     opinion: null,
     summary: null,
     gaps: [],
@@ -424,10 +442,12 @@ export function continuityContextSnippets(context: RealizationContinuityContext)
     `contrat=${context.contractId ?? "absent"} version=${context.contractVersion ?? "absente"} empreinte=${context.contractFingerprint ?? "absente"}`,
     `tentative=${context.attemptId} dossier=${context.dossierVersion ?? "absente"} qualification=${context.qualificationId ?? "absente"} snapshot=${context.snapshotRef ?? "absent"}`,
   ];
-  if (context.analysisAvailable && context.summary) {
-    lines.push(`Avis déjà produit (${context.opinion ?? "indéterminé"}) : ${context.summary}`);
+  if (context.bilanAvailable) {
+    lines.push(`Bilan canonique disponible, empreinte ${context.bilanFingerprint ?? "non établie"}. Le lire avec read_realization_bilan. Ne pas relancer l'analyse et ne pas l'écrire à nouveau.`);
+  } else if (context.analysisAvailable && context.summary) {
+    lines.push(`Avis historique (${context.opinion ?? "indéterminé"}) : ${context.summary}`);
   } else {
-    lines.push("Analyse Nora absente. Poursuivre avec les faits accessibles et signaler cette limite. Ne pas inventer d'avis.");
+    lines.push("Bilan canonique absent. Un avis historique n'en est pas un substitut. Ne pas inventer de bilan.");
   }
   for (const criterion of context.criteria) {
     const proofs = criterion.evidenceRefs.join(", ");
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index 54c35611e..83f8bc82c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -60,7 +60,7 @@ export async function listProjectRealizations(input: {
   pilotId: string;
   projectId: string;
   offset?: number;
-  budget?: { remainingChars: number; remainingCalls?: number };
+  budget?: { remainingChars: number; remainingCalls?: number; readBoundaries?: Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
   journal?: ToolSourceJournal | null;
 }) {
   if (!consumeConsultationCall(input.budget)) {
@@ -113,7 +113,7 @@ export async function readRecordedRealization(input: {
   offset?: number;
   maxChars?: number;
   expectedSha256?: string;
-  budget?: { remainingChars: number; remainingCalls?: number };
+  budget?: { remainingChars: number; remainingCalls?: number; readBoundaries?: Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
   journal?: ToolSourceJournal | null;
 }) {
   const row = await owned(input);
@@ -157,13 +157,28 @@ export async function readRecordedRealization(input: {
   if (!consumeConsultationCall(input.budget)) {
     return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
   }
+  const sourceRefForBudget = input.part === "production" && input.path
+    ? `realization:${row.attemptId}:production:${input.path}`
+    : `realization:${row.attemptId}:${input.part}`;
   const reserved = reserveConsultationChars(input.budget, Math.min(TEXT_READ_MAX_CHARS + 8_000, (input.maxChars ?? TEXT_READ_MAX_CHARS) + 8_000));
   if (input.budget && reserved <= 0) {
+    const prior = input.budget.readBoundaries?.find((item) => item.sourceRef === sourceRefForBudget);
+    if (prior) {
+      noteConsultationBoundary(input.budget, {
+        sourceRef: sourceRefForBudget,
+        fingerprint: prior.fingerprint,
+        nextOffset: input.offset ?? 0,
+      });
+    }
     return {
       found: true,
       attemptId: row.attemptId,
       coverage: "DENIED" as const,
       reason: "CONSULTATION_BUDGET_EXHAUSTED",
+      sourceRef: sourceRefForBudget,
+      fingerprint: prior?.fingerprint ?? null,
+      nextCharOffset: input.offset ?? 0,
+      charsCharged: 0,
       distinction: NOT_CONFORMANCE,
     };
   }
@@ -191,11 +206,27 @@ export async function readRecordedRealization(input: {
           : await readHeldProduction(scope, input.path!.trim(), request);
     const readingRecord = reading as {
       coverage?: string;
+      reason?: string;
       contentSha256?: string;
       nextCharOffset?: number | null;
       charOffset?: number;
       charsReturned?: number;
     };
+    if (
+      input.budget &&
+      readingRecord.coverage === "DENIED" &&
+      /BUDGET|EXHAUSTED/i.test(readingRecord.reason ?? "")
+    ) {
+      const prior = input.budget.readBoundaries?.find((item) => item.sourceRef === sourceRefForBudget);
+      const fingerprint = readingRecord.contentSha256 ?? prior?.fingerprint;
+      if (fingerprint) {
+        noteConsultationBoundary(input.budget, {
+          sourceRef: sourceRefForBudget,
+          fingerprint,
+          nextOffset: input.offset ?? 0,
+        });
+      }
+    }
     const sourceRef = input.part === "production" && input.path
       ? `realization:${row.attemptId}:production:${input.path}`
       : `realization:${row.attemptId}:${input.part}`;
@@ -213,11 +244,12 @@ export async function readRecordedRealization(input: {
     const outer = JSON.stringify(payload).length;
     if (input.budget && outer > reserved) {
       refundConsultationChars(input.budget, reserved);
-      if (readingRecord.contentSha256 && typeof readingRecord.charOffset === "number") {
+      const nextOffset = input.offset ?? 0;
+      if (readingRecord.contentSha256) {
         noteConsultationBoundary(input.budget, {
           sourceRef,
           fingerprint: readingRecord.contentSha256,
-          nextOffset: readingRecord.charOffset,
+          nextOffset,
         });
       }
       return {
@@ -274,7 +306,7 @@ export async function readRecordedRealization(input: {
 export function buildRealizationDiscoveryTools(scope: {
   pilotId: string;
   projectId: string;
-  budget?: { remainingChars: number; remainingCalls?: number };
+  budget?: { remainingChars: number; remainingCalls?: number; readBoundaries?: Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
   journal?: ToolSourceJournal | null;
 }) {
   const listTool = tool({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 1b0e8879d..7b2ec9aba 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -91,6 +91,7 @@ import {
   findUnresolvedSiblingTurns,
   markTurnUnknown,
   requireTurnOwnership,
+  readCanonicalBilanAdmission,
   reserveTurnCommand,
   stashTurnQualification,
   touchTurnLease,
@@ -1673,6 +1674,14 @@ export async function postUserMessageAndNora(
         fromJsonEffects: replayKnowledgeEffects,
       });
       const { findPersistedContractByOperation } = await import("@/domains/execution/realization-continuity");
+      const admission = readCanonicalBilanAdmission(reserved.resultJson);
+      const recoveredBilan = admission && ctx.project?.id
+          ? await (await import("@/domains/proofs/realization-bilan")).recoverPersistedBilan({
+            pilotId,
+            projectId: ctx.project.id,
+            admission: admission as import("@/domains/proofs/realization-bilan").BilanAdmission,
+          })
+        : null;
       const recoveredContract = ctx.project?.id
         ? await findPersistedContractByOperation({
             pilotId,
@@ -1715,6 +1724,7 @@ export async function postUserMessageAndNora(
         capitalisationLimit: reconstituted.capitalisationLimit,
         documentSave: reconstituted.documentSave,
         knowledgeEffects,
+        realizationBilan: recoveredBilan,
       });
     }
     return presentReplay(
@@ -2503,14 +2513,31 @@ export async function postUserMessageAndNora(
     const captured = reply.realizationBilan;
     if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       try {
+        if (!bilanAdmission) {
+          realizationBilan = {
+            result: "not_written",
+            attemptId: captured.attemptId,
+            contentFingerprint: null,
+            reason: "ADMISSION_ABSENT",
+          };
+        } else {
         const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
-        const { attemptId, result: _ignored, ...rest } = captured;
-        void _ignored;
+        const consulted = (reply.observedToolSources ?? [])
+          .filter((source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL")
+          .slice(0, 40)
+          .map((source) => ({
+            ref: source.ref,
+            kind: source.kind,
+            coverage: source.coverage,
+            versionOrSha: source.versionOrSha ?? null,
+          }));
         const recorded = await writeRealizationBilan({
           pilotId,
           projectId: ctx.project.id,
-          attemptId,
-          write: rest,
+          attemptId: bilanAdmission.attemptId,
+          write: bilanAdmission.write,
+          admission: bilanAdmission,
+          consulted,
           operationAnchor: reserved.commandId,
           turnFence: {
             commandId: reserved.commandId,
@@ -2520,14 +2547,15 @@ export async function postUserMessageAndNora(
         });
         realizationBilan = {
           result: recorded.result,
-          attemptId,
+          attemptId: bilanAdmission.attemptId,
           contentFingerprint: "bilan" in recorded ? recorded.bilan?.contentFingerprint ?? null : null,
           reason: "reason" in recorded ? recorded.reason ?? null : null,
         };
-        const outcome = bilanOutcomeLine(recorded.result);
+        const outcome = bilanOutcomeLine(recorded.result, bilanAdmission.operation);
         if (outcome && !reply.content.includes(outcome)) {
           reply = { ...reply, content: `${reply.content.trim()}\n\n${outcome}`.trim() };
         }
+        }
       } catch (bilanErr) {
         realizationBilan = {
           result: "not_written",
@@ -6238,18 +6266,27 @@ async function admittedBilanOperation(
   commandId: string,
 ) {
   if (!submission) return null;
-  const { createHash } = await import("node:crypto");
+  const { fingerprintBilanAdmission } = await import("@/domains/proofs/realization-bilan");
+  const { attemptId, result: _ignored, ...write } = submission as {
+    attemptId: string;
+    operation: "create" | "complement" | "rectify";
+    result?: string;
+  } & import("@/domains/proofs/realization-bilan").BilanWrite;
+  void _ignored;
   return {
     commandId,
-    fingerprint: createHash("sha256").update(JSON.stringify(submission), "utf8").digest("hex"),
-    attemptId: submission.attemptId,
-    operation: submission.operation,
-    write: submission,
+    fingerprint: fingerprintBilanAdmission({ attemptId, operation: write.operation, write }),
+    attemptId,
+    operation: write.operation,
+    write,
   };
 }

-function bilanOutcomeLine(result: string): string | null {
-  if (result === "created" || result === "already_recorded") return "Bilan enregistré.";
+function bilanOutcomeLine(result: string, operation?: string): string | null {
+  if (result === "created") return "Bilan enregistré.";
+  if (result === "already_recorded" && operation === "complement") return "Complément déjà enregistré.";
+  if (result === "already_recorded" && operation === "rectify") return "Rectification déjà enregistrée.";
+  if (result === "already_recorded") return "Bilan déjà enregistré.";
   if (result === "complemented") return "Complément enregistré.";
   if (result === "rectified") return "Bilan rectifié.";
   if (result === "conflict") return "Bilan non modifié.";
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index 03695993f..deb3c83d5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -673,6 +673,28 @@ function preserveDurableAdmission(
   }
 }

+export function readCanonicalBilanAdmission(
+  resultJson: string | null,
+): CanonicalBilanAdmission | null {
+  if (!resultJson) return null;
+  try {
+    const parsed = JSON.parse(resultJson) as { canonicalBilanOperation?: CanonicalBilanAdmission };
+    const admission = parsed.canonicalBilanOperation;
+    if (
+      !admission ||
+      typeof admission.commandId !== "string" ||
+      typeof admission.fingerprint !== "string" ||
+      typeof admission.attemptId !== "string" ||
+      (admission.operation !== "create" && admission.operation !== "complement" && admission.operation !== "rectify")
+    ) {
+      return null;
+    }
+    return admission;
+  } catch {
+    return null;
+  }
+}
+
 export function readCanonicalContractAdmission(
   resultJson: string | null,
 ): CanonicalContractAdmission | null {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 2cf88d468..0f8724ed4 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -82,6 +82,8 @@ export type RealizationBilan = {
   productionCommandId: string | null;
   sourceMessageId: string | null;
   producedAt: string | null;
+  /** Null when this bilan was stored before consulted sources were kept. An empty array was established and empty. */
+  consulted: Array<{ ref: string; kind: string; coverage: string; versionOrSha: string | null }> | null;
 };

 export type BilanWrite =
@@ -139,6 +141,7 @@ export function parseBilan(markdown: string | null | undefined): RealizationBila
       productionCommandId: parsed.productionCommandId ?? null,
       sourceMessageId: parsed.sourceMessageId ?? null,
       producedAt: parsed.producedAt ?? null,
+      consulted: Array.isArray(parsed.consulted) ? parsed.consulted : null,
       stateFingerprint: "",
     };
     normalized.stateFingerprint = parsed.stateFingerprint || bilanStateFingerprint(normalized);
@@ -174,7 +177,14 @@ export function interpretD8Row(row: {
   }
   const limits = limitList(row.limitsJson);
   const canonicalBilan = parseBilan(row.noraAnalysisMarkdown);
-  const judgmentAbsent = limits.includes(STUDIO_JUDGMENT_ABSENT);
+  const requalified = limits.some((item) => item.startsWith("REQUALIFIED_AT:"));
+  const legacyHolder =
+    !requalified &&
+    row.verdict === "INDETERMINATE" &&
+    Boolean(canonicalBilan) &&
+    limits.includes(BILAN_MARKER) &&
+    limits.includes("EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT");
+  const judgmentAbsent = limits.includes(STUDIO_JUDGMENT_ABSENT) || legacyHolder;
   return {
     rowPresent: true,
     canonicalBilan,
@@ -253,17 +263,102 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
   };
 }

+/** Read-only recovery of an admitted operation. A terminal replay must not write. */
+export async function recoverPersistedBilan(input: {
+  pilotId: string;
+  projectId: string;
+  admission: BilanAdmission;
+}) {
+  const read = await readRealizationBilan({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.admission.attemptId,
+  });
+  if (!read.found) {
+    return {
+      result: "not_written" as const,
+      attemptId: input.admission.attemptId,
+      contentFingerprint: null,
+      reason: "ADMITTED_NOT_MATERIALIZED",
+    };
+  }
+  if (read.restricted || !("bilan" in read)) {
+    return {
+      result: "not_written" as const,
+      attemptId: input.admission.attemptId,
+      contentFingerprint: read.restricted ? read.contentFingerprint : null,
+      reason: "CONTENT_RESTRICTED",
+    };
+  }
+  const bilan = read.bilan;
+  const write = input.admission.write;
+  const recorded =
+    write.operation === "create"
+      ? bilan.productionCommandId === input.admission.commandId
+      : write.operation === "complement"
+        ? bilan.complements.some((item) => item.operationAnchor === input.admission.commandId && item.title === write.title && item.content === write.content)
+        : bilan.rectifications.some((item) => item.operationAnchor === createHash("sha256").update(`${input.admission.commandId}|${bilanFingerprint(write)}`, "utf8").digest("hex").slice(0, 24));
+  if (!recorded) {
+    return {
+      result: "not_written" as const,
+      attemptId: input.admission.attemptId,
+      contentFingerprint: null,
+      reason: "ADMITTED_NOT_MATERIALIZED",
+    };
+  }
+  return {
+    result: "already_recorded" as const,
+    attemptId: input.admission.attemptId,
+    contentFingerprint: bilan.contentFingerprint,
+    reason: null,
+  };
+}
+
+export type BilanAdmission = {
+  commandId: string;
+  fingerprint: string;
+  attemptId: string;
+  operation: BilanWrite["operation"];
+  write: BilanWrite;
+};
+
+export function fingerprintBilanAdmission(input: {
+  attemptId: string;
+  operation: BilanWrite["operation"];
+  write: BilanWrite;
+}): string {
+  return createHash("sha256").update(JSON.stringify({
+    attemptId: input.attemptId,
+    operation: input.operation,
+    write: input.write,
+  }), "utf8").digest("hex");
+}
+
 export async function writeRealizationBilan(input: {
   pilotId: string;
   projectId: string;
   attemptId: string;
   write: BilanWrite;
+  admission: BilanAdmission;
   turnFence: TurnOwnershipFence;
   operationAnchor?: string | null;
+  consulted?: RealizationBilan["consulted"];
 }) {
   return db.transaction(async (tx) => {
     const owned = await assertTurnFenceInTx(tx, input.turnFence);
     if (!owned) return { result: "not_written" as const, reason: "OWNERSHIP_LOST" };
+    if (
+      input.admission.commandId !== input.turnFence.commandId ||
+      input.admission.attemptId !== input.attemptId ||
+      input.admission.operation !== input.write.operation ||
+      input.admission.fingerprint !== fingerprintBilanAdmission({
+        attemptId: input.attemptId,
+        operation: input.write.operation,
+        write: input.write,
+      })
+    ) {
+      return { result: "refused" as const, reason: "ADMISSION_DIVERGED" };
+    }
     const attempt = (
       await tx
         .select()
@@ -343,6 +438,7 @@ export async function writeRealizationBilan(input: {
         productionCommandId: input.turnFence.commandId,
         sourceMessageId: anchor.sourceMessageId,
         producedAt: now,
+        consulted: input.consulted ?? null,
       };
       bilan.stateFingerprint = bilanStateFingerprint(bilan);
       const encoded = encodeBilan(bilan);
@@ -481,8 +577,14 @@ export function projectBilanSurfaces(input: {
     },
     sources: {
       consulted: {
-        state: sourcesKnown ? (consulted.length > 0 ? "listed" as const : "empty" as const) : "unknown" as const,
-        items: consulted,
+        state: sourcesKnown
+          ? (consulted.length > 0 ? "listed" as const : "empty" as const)
+          : input.bilan.consulted == null
+            ? "unknown" as const
+            : input.bilan.consulted.length > 0
+              ? "listed" as const
+              : "empty" as const,
+        items: sourcesKnown ? consulted : (input.bilan.consulted ?? []),
       },
       declaredByNora: input.bilan.references,
     },
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index b1de5d174..c1f3ebd3b 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -9,6 +9,7 @@ import {
   conversationTurnCommands,
   conversations,
   effectAttempts,
+  realizationHandoffs,
   pilots,
   preparations,
   realizationInterventions,
@@ -23,14 +24,17 @@ import {
 import {
   interpretD8Row,
   projectBilanSurfaces,
+  fingerprintBilanAdmission,
   readRealizationBilan,
   writeRealizationBilan,
 } from "@/domains/proofs/realization-bilan";
+import { admitConsultationExtension } from "@/domains/conversation/consultation-budget";
+import { readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
 import { postUserMessageAndNora } from "@/domains/conversation/service";
 import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
 import { createProjectCommand } from "@/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
-import { turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
+import { turnFingerprint, turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
 import { newId } from "@/lib/ids";

 async function seed(status: "COMPLETED" | "PREPARED" | "FAILED" = "COMPLETED") {
@@ -114,6 +118,21 @@ async function fenceFor(world: { pilotId: string; conversationId: string }): Pro
   return { commandId, ownerToken };
 }

+function recordBilan(input: Omit<Parameters<typeof writeRealizationBilan>[0], "admission">) {
+  const admission = {
+    commandId: input.turnFence.commandId,
+    attemptId: input.attemptId,
+    operation: input.write.operation,
+    write: input.write,
+    fingerprint: fingerprintBilanAdmission({
+      attemptId: input.attemptId,
+      operation: input.write.operation,
+      write: input.write,
+    }),
+  };
+  return writeRealizationBilan({ ...input, admission });
+}
+
 const body = {
   synthesis: "Synthèse courte.",
   analysis: "Analyse détaillée.",
@@ -132,7 +151,7 @@ describe("canonical realization bilan", () => {
   it("records once, complements without a duplicate after rectification, and keeps the previous text", async () => {
     const world = await seed();
     const fence = await fenceFor(world);
-    const created = await writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
+    const created = await recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
     expect(created.result).toBe("created");
     if (created.result !== "created") return;
     expect(created.bilan.contractId).toBe(world.contractId);
@@ -140,9 +159,9 @@ describe("canonical realization bilan", () => {
     const view = interpretD8Row((await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]);
     expect(view.studioJudgment).toBeNull();
     expect(view.analysisMarkdown).toBeNull();
-    const replay = await writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
+    const replay = await recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
     expect(replay.result).toBe("already_recorded");
-    const complement = await writeRealizationBilan({
+    const complement = await recordBilan({
       ...world,
       write: { operation: "complement", title: "Précision", content: "Un fait utile." },
       turnFence: fence,
@@ -152,7 +171,7 @@ describe("canonical realization bilan", () => {
     const readBefore = await readRealizationBilan(world);
     expect(readBefore.found && !readBefore.restricted).toBe(true);
     if (!readBefore.found || readBefore.restricted) return;
-    const rectified = await writeRealizationBilan({
+    const rectified = await recordBilan({
       ...world,
       write: { operation: "rectify", ...body, recommendation: "Corriger la recommandation.", expectedStateFingerprint: readBefore.bilan.stateFingerprint },
       turnFence: fence,
@@ -161,14 +180,14 @@ describe("canonical realization bilan", () => {
     expect(rectified.result).toBe("rectified");
     if (rectified.result !== "rectified") return;
     expect(rectified.bilan.rectifications[0]?.previous.recommendation).toBe("Poursuivre.");
-    const again = await writeRealizationBilan({
+    const again = await recordBilan({
       ...world,
       write: { operation: "complement", title: "Précision", content: "Un fait utile." },
       turnFence: fence,
       operationAnchor: fence.commandId,
     });
     expect(again.result).toBe("already_recorded");
-    const stale = await writeRealizationBilan({
+    const stale = await recordBilan({
       ...world,
       write: { operation: "rectify", ...body, recommendation: "Autre.", expectedStateFingerprint: readBefore.bilan.stateFingerprint },
       turnFence: await fenceFor(world),
@@ -196,7 +215,7 @@ describe("canonical realization bilan", () => {
       historyJson: "[]",
       rubricsJson: "{}",
     });
-    const created = await writeRealizationBilan({
+    const created = await recordBilan({
       ...world,
       write: { operation: "create", ...body },
       turnFence: await fenceFor(world),
@@ -214,7 +233,7 @@ describe("canonical realization bilan", () => {

   it("refuses a prepared attempt and a lost turn", async () => {
     const prepared = await seed("PREPARED");
-    const refused = await writeRealizationBilan({
+    const refused = await recordBilan({
       ...prepared,
       write: { operation: "create", ...body },
       turnFence: await fenceFor(prepared),
@@ -226,7 +245,7 @@ describe("canonical realization bilan", () => {
     turnRaceHooks.beforeBilanFence = async () => {
       await db.update(conversationTurnCommands).set({ ownerToken: "lost" }).where(eq(conversationTurnCommands.id, fence.commandId));
     };
-    const lost = await writeRealizationBilan({
+    const lost = await recordBilan({
       ...world,
       write: { operation: "create", ...body },
       turnFence: { ...fence, beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); } },
@@ -253,8 +272,8 @@ describe("canonical realization bilan", () => {
       beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); },
     });
     const [left, right] = await Promise.all([
-      writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: hooked(first), operationAnchor: first.commandId }),
-      writeRealizationBilan({
+      recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: hooked(first), operationAnchor: first.commandId }),
+      recordBilan({
         ...world,
         write: { operation: "create", ...body, recommendation: "Autre recommandation concurrente." },
         turnFence: hooked(second),
@@ -269,7 +288,7 @@ describe("canonical realization bilan", () => {

   it("refuses to replace the canonical bilan with an attached analysis or a requalification", async () => {
     const world = await seed();
-    const created = await writeRealizationBilan({
+    const created = await recordBilan({
       ...world,
       write: { operation: "create", ...body },
       turnFence: await fenceFor(world),
@@ -325,7 +344,7 @@ describe("canonical realization bilan", () => {

   it("withholds the bilan text when the repository is no longer authorized", async () => {
     const world = await seed();
-    const created = await writeRealizationBilan({
+    const created = await recordBilan({
       ...world,
       write: { operation: "create", ...body },
       turnFence: await fenceFor(world),
@@ -352,7 +371,7 @@ describe("canonical realization bilan", () => {
     const world = await seed();
     const fence = await fenceFor(world);
     const longAnalysis = "Analyse ".repeat(8000);
-    await writeRealizationBilan({
+    await recordBilan({
       ...world,
       write: { operation: "create", ...body, analysis: longAnalysis },
       turnFence: fence,
@@ -399,4 +418,173 @@ describe("canonical realization bilan", () => {
     const stored = await readRealizationBilan(spoken);
     expect(stored.found && !stored.restricted && stored.bilan.recommendation).toBe("Issue du tour.");
   });
+
+  it("does not duplicate two concurrent complements or two rectifications of the same state", async () => {
+    const world = await seed();
+    const creator = await fenceFor(world);
+    const created = await recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: creator, operationAnchor: creator.commandId });
+    expect(created.result).toBe("created");
+    if (created.result !== "created") return;
+    let entered = 0;
+    let release: () => void = () => {};
+    const gate = new Promise<void>((resolve) => { release = resolve; });
+    turnRaceHooks.beforeBilanFence = async () => {
+      entered += 1;
+      if (entered >= 2) release();
+      await gate;
+    };
+    const leftFence = await fenceFor(world);
+    const rightFence = await fenceFor(world);
+    const hooked = (fence: TurnOwnershipFence): TurnOwnershipFence => ({
+      ...fence,
+      beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); },
+    });
+    const [left, right] = await Promise.all([
+      recordBilan({ ...world, write: { operation: "complement", title: "Fait", content: "Le même fait." }, turnFence: hooked(leftFence), operationAnchor: creator.commandId }),
+      recordBilan({ ...world, write: { operation: "complement", title: "Fait", content: "Le même fait." }, turnFence: hooked(rightFence), operationAnchor: creator.commandId }),
+    ]);
+    expect([left.result, right.result].sort()).toEqual(["already_recorded", "complemented"]);
+    turnRaceHooks.beforeBilanFence = undefined;
+    const current = await readRealizationBilan(world);
+    if (!current.found || current.restricted) throw new Error("bilan unreadable");
+    const state = current.bilan.stateFingerprint;
+    const rectifyA = await fenceFor(world);
+    const rectifyB = await fenceFor(world);
+    entered = 0;
+    const gate2 = new Promise<void>((resolve) => { release = resolve; });
+    turnRaceHooks.beforeBilanFence = async () => {
+      entered += 1;
+      if (entered >= 2) release();
+      await gate2;
+    };
+    const [firstRect, secondRect] = await Promise.all([
+      recordBilan({
+        ...world,
+        write: { operation: "rectify", ...body, recommendation: "Autre lecture.", expectedStateFingerprint: state },
+        turnFence: hooked(rectifyA),
+        operationAnchor: rectifyA.commandId,
+      }),
+      recordBilan({
+        ...world,
+        write: { operation: "rectify", ...body, recommendation: "Autre lecture.", expectedStateFingerprint: state },
+        turnFence: hooked(rectifyB),
+        operationAnchor: rectifyB.commandId,
+      }),
+    ]);
+    expect([firstRect.result, secondRect.result].sort()).toEqual(["conflict", "rectified"]);
+    const finalRead = await readRealizationBilan(world);
+    if (!finalRead.found || finalRead.restricted) throw new Error("bilan unreadable");
+    expect(finalRead.bilan.complements).toHaveLength(1);
+    expect(finalRead.bilan.rectifications).toHaveLength(1);
+  });
+
+  it("reads an old holder as no studio judgment and recovers an admitted bilan without writing again", async () => {
+    const world = await seed();
+    const fence = await fenceFor(world);
+    const write = { operation: "create" as const, ...body };
+    const admission = {
+      commandId: fence.commandId,
+      attemptId: world.attemptId,
+      operation: write.operation,
+      write,
+      fingerprint: fingerprintBilanAdmission({ attemptId: world.attemptId, operation: write.operation, write }),
+    };
+    await recordBilan({ ...world, write, turnFence: fence, operationAnchor: fence.commandId });
+    const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
+    const legacyLimits = JSON.parse(row.limitsJson) as string[];
+    const withoutNewMarker = legacyLimits.filter((item) => item !== "STUDIO_JUDGMENT:ABSENT");
+    await db.update(realizationQualifications).set({ limitsJson: JSON.stringify(withoutNewMarker) }).where(eq(realizationQualifications.id, row.id));
+    const legacy = interpretD8Row((await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, row.id)))[0]);
+    expect(legacy.studioJudgment).toBeNull();
+    expect(legacy.canonicalBilan?.synthesis).toBe(body.synthesis);
+    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, world.preparationId));
+    const conv = convs.find((item) => item.id !== world.conversationId) ?? convs[0]!;
+    await db.update(conversationTurnCommands).set({
+      conversationId: conv.id,
+      status: "UNKNOWN",
+      clientTurnKey: "replay-bilan",
+      requestFingerprint: turnFingerprint("Reprendre le bilan"),
+      resultJson: JSON.stringify({ canonicalBilanOperation: admission }),
+    }).where(eq(conversationTurnCommands.id, fence.commandId));
+    const replay = await postUserMessageAndNora(world.pilotId, world.preparationId, "Reprendre le bilan", {
+      clientTurnKey: "replay-bilan",
+    });
+    expect(replay.idempotentReplay).toBe(true);
+    expect(replay.realizationBilan?.result).toBe("already_recorded");
+    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId));
+    expect(rows).toHaveLength(1);
+  });
+
+  it("reads a held handoff past the initial character ceiling by extending the same page", async () => {
+    const world = await seed();
+    const text = `Handoff ${"preuve ".repeat(70_000)}`;
+    expect(text.length).toBeGreaterThan(300_000);
+    await db.insert(realizationHandoffs).values({
+      id: newId("rho"),
+      attemptId: world.attemptId,
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      contractId: world.contractId,
+      contractVersion: 1,
+      contractFingerprint: "c".repeat(64),
+      status: "RECEIVED",
+      reportMarkdown: text,
+      manifestJson: JSON.stringify({ filesCreated: ["src/widget.ts"] }),
+      integrityHash: "hash-handoff",
+    });
+    const budget = { remainingChars: 300_000, remainingCalls: 120, grantedChars: 0, grantKeys: [] as string[], readBoundaries: [] as Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
+    let offset = 0;
+    let gathered = "";
+    let sha = "";
+    let extended = false;
+    for (let step = 0; step < 80 && gathered.length < text.length; step += 1) {
+      const page = await readRecordedRealization({
+        pilotId: world.pilotId,
+        projectId: world.projectId,
+        attemptId: world.attemptId,
+        part: "handoff",
+        offset,
+        maxChars: 8_000,
+        expectedSha256: sha || undefined,
+        budget,
+      }) as { reading?: { content?: string | null; contentSha256?: string; nextCharOffset?: number | null; coverage?: string }; coverage?: string; reason?: string };
+      const reading = page.reading;
+      if (reading?.content) {
+        if (reading.content !== text.slice(offset, offset + reading.content.length)) {
+          throw new Error(`page diverges at ${offset} len ${reading.content.length}`);
+        }
+        gathered += reading.content;
+        sha = reading.contentSha256 ?? sha;
+        offset = typeof reading.nextCharOffset === "number" ? reading.nextCharOffset : offset + reading.content.length;
+        if (reading.nextCharOffset == null) break;
+        continue;
+      }
+      const boundary = budget.readBoundaries?.find((item) => item.nextOffset === offset);
+      if (!boundary) {
+        throw new Error(`no boundary at ${offset} held ${budget.readBoundaries?.map((item) => `${item.sourceRef}@${item.nextOffset}`).join("|") || "none"} reason ${page.reason ?? ""}`);
+      }
+      const grant = admitConsultationExtension(budget, {
+        chars: 64_000,
+        sourceRef: boundary.sourceRef,
+        offset: boundary.nextOffset,
+        fingerprint: boundary.fingerprint,
+      });
+      if (!grant.admitted) throw new Error(`extension refused ${grant.reason} at ${offset} remaining ${budget.remainingChars}`);
+      extended = true;
+    }
+    expect(extended).toBe(true);
+    let mismatch = -1;
+    const limit = Math.min(gathered.length, text.length);
+    for (let i = 0; i < limit; i += 1) {
+      if (gathered[i] !== text[i]) {
+        mismatch = i;
+        break;
+      }
+    }
+    if (mismatch >= 0 || gathered.length !== text.length) {
+      throw new Error(`handoff replay mismatch at ${mismatch} gathered ${gathered.length} text ${text.length}`);
+    }
+    expect(300_000 + (budget.grantedChars ?? 0) - budget.remainingChars).toBeGreaterThan(300_000);
+    expect(sha.length).toBe(64);
+  });
 });
```
