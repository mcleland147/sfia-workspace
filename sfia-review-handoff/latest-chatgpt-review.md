# Review pack — observations éditoriales jusqu'à la relecture

Date : 2026-12-06 09:09 CET.
Cycle 8, profil Critical, typologie INC, NO RELEASE.
Candidat : c37b30260abb96e2eeb40aef0be2d91d637379bb.
Parent : 5f7c746690a3595a4086fb666d3ae5908da24775.

Verdict : REVIEW GAPS CORRECTED — DEV CANDIDATE PUBLISHED — READY FOR CHATGPT TECHNICAL REVIEW.

## Git

Worktree propre au départ sur 5f7c7466, origin identique, 18 ahead / 0 behind de c767ec60.
Arbres initiaux web 4f2eae43, web/src cd8c681c.
Handoff de départ d8a0efa3, blob 993c14667c6956d863c17eac0cbd4407cc3dbe7d.
Push fast-forward 5f7c7466..c37b3026. 19 ahead / 0 behind.
Arbres finaux web 007b08a2, web/src 1fa18faf.
9 fichiers, +366 / −26. Aucun fichier créé. Main local 4b1a0580 non modifié.

## R01

bindLiveStructuredOutputGuard supprime d'abord une editorialProduction envoyée par le modèle, puis appelle prepareLiveStructuredOutput, qui calcule l'observation avant de retirer les champs. Cette observation est écrite sur la valeur transmise au SDK et sur capture.editorialProduction. Si le schéma fournisseur, qui omet ce champ, la retire du résultat, le garde-fou la rattache à l'objet retourné. Le chemin de rejet local valide avec preserveServerEditorialNotes, puis rattache la même observation de cette génération.

## R02

reconcileStudioEditorialNotes ne conserve une note serveur que si le contenu restant lui correspond encore.
UNUSABLE reste UNUSABLE lorsque la présentation a disparu.
PARTIAL reste PARTIAL, avec droppedFields, lorsque ces champs sont toujours absents.
Un contenu qui réintroduit un champ écarté n'est pas conservé comme l'ancienne note.
Une qualification ancienne sans note n'est pas déclarée UNUSABLE.

## Matrice

| Entrée | Observation initiale | Après garde-fou | Relecture durable |
|---|---|---|---|
| Pas de présentation, note USABLE forgée | ABSENT | ABSENT | ABSENT |
| Titre et motivation vides | UNUSABLE, title et expressedMotivation | UNUSABLE, présentation retirée | UNUSABLE |
| Titre trop long, motivation valide | PARTIAL, droppedFields title | motivation conservée, titre absent | PARTIAL, title |
| Présentation complète | USABLE | USABLE | USABLE |
| Deuxième tentative après une première abandonnée | notes de la tentative retenue seulement | intentId kept | pas l'intent old |

Preuves dans tests/unit/structured-output-isolation.test.ts, via runSdk et isolate, pas seulement validateNoraTurnQualification.

## R04

Une proposition nouvelle sans trajectoryOrientation est COMPLETE côté tour et ne crée aucune trajectoire. Le résumé « Actualiser la proposition de trajectoire. » n'est pas copié. Le rejeu du même clientTurnKey d'une proposition déjà appliquée laisse une seule ligne PROPOSED et la même orientation. Les trajectoires RECETTE ne sont pas réécrites. Aucun fallback linguistique ajouté.

## A05

Base jetable sfia_next_migrate_a05c, supprimée ensuite.
Avant 032 : colonne absente. Décision dec_migrate, RECORD_DECISION, énoncé « Le suppléant peut valider en cas d'absence. », état APPLICABLE.
Après 032, et après une seconde application : même id, même kind, même énoncé, même état. human_expression_anchor text, nullable, IS NULL. Compte 1. Aucun backfill.

## TypeScript

Même commande npx tsc --noEmit --pretty false, avant modification et après.
40 erreurs avant, 40 après.
Comparaison par fichier, code TS et message, sans se fier au seul compteur : 0 erreur nouvelle, 0 erreur disparue, 0 dans src, 0 dans les fichiers modifiés.

## Tests du candidat final

structured-output-isolation.test.ts, journal-decision-editorial.test.ts et canonical-intent-dev03c.pg.test.ts : 3 fichiers, 44 réussis, 0 échec.
ensemble07-pilotage-effect-restitution.test.ts et ml5-structured-output-failure.test.ts : 2 fichiers, 37 réussis, 0 échec.
PostgreSQL des tests : sfia_next_e2e. Migration : base jetable distincte.

## DEV

http://127.0.0.1:3100. SHA c37b30260abb96e2eeb40aef0be2d91d637379bb. Build ld6No00XZuQl2atvhv3_B. PID 93958. Login 200. Version 0.0.0-dev. Base sfia_next_dev, port 5433. Documents DEV imposés au démarrage. Rollback : /tmp/sfia-dev-rollback-5f7c7466-next, build rGQab-LgtpPhTBqDg39Y5. Aucun tour Nora.

## RECETTE

PID 58109, build bWwDEsIys_5gXYEYMFHKR, login 200.
Procura : 6 décisions, 1 explication, cycle ACTIVE, trajectoire RETAINED en 8 étapes, 16 acquis, 2 documents, 3 révisions.

## Réserves

R03, production spontanée de Nora, non prouvée. J03 OPEN. J05 naturel non exercé. DEV-04 non prouvé. A03, A04, A06 non traités.

## Diff 5f7c7466..c37b3026

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 90b50518..a27cfc62 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 06/12/2026, observation SDK.** L'observation ABSENT, UNUSABLE, PARTIAL ou USABLE est calculée avant le retrait des champs et rattachée par le garde-fou à la qualification de cette génération. Elle n'est pas un champ du schéma fournisseur. Une valeur envoyée par le modèle est ignorée. La relecture d'une qualification déjà notée conserve l'état et les champs écartés tant que le contenu restant est le même. Une qualification ancienne sans note n'est pas requalifiée rétroactivement.
+
 > **Suivi as-built — 06/12/2026, productions de pilotage.** `decisionPresentation` est demandée pour chaque décision typée et reste facultative pour l'acte. Studio note ABSENT, UNUSABLE, PARTIAL ou USABLE hors du schéma fournisseur. `trajectoryOrientation` est l'orientation durable d'une proposition. `summary` décrit la demande. La rétention reprend l'orientation déjà stockée sur la proposition désignée.

 > **Suivi as-built — 06/12/2026, contrat partiel.** `title`, `summary`, `expressedMotivation` et `contextualAnalysis` sont indépendants. Le schéma exposé au fournisseur les accepte séparément. Studio ne lit pas le vocabulaire de `cycleObjective`. L'absence est le jeton exact `CYCLE_OBJECTIVE_ABSENT`. L'énoncé d'une ouverture sans `statement` décrit l'acte et le type de cycle. Il ne reprend pas l'objectif ni le résumé.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
index 45b81725..2f1615b5 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat](../nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026, observation conservée.** L'état éditorial observé avant le retrait des champs inutilisables reste celui de la qualification relue. Une ancienne qualification sans cette note n'est pas présentée comme une absence prouvée côté fournisseur.
+
 **Suivi as-built — 06/12/2026, production éditoriale.** Une décision typée sans présentation exploitable reste enregistrée. Le fil et l'activité disent que la présentation n'a pas pu être établie. Ce n'est pas un échec d'écriture. Une écriture non conservée garde sa phrase distincte. Une motivation absente, lorsque le reste de la présentation est valide, n'est pas une alerte.

 **Suivi as-built — 06/12/2026, restitution groupée.** Lorsque plusieurs arbitrages sont restitués ensemble, l'insuffisance d'explication reste sous l'arbitrage qui la porte. L'activité de la décision enregistrée reste COMPLETED. L'activité de l'insuffisance est LIMITED et reprend la référence de cette décision. L'absence de présentation n'ajoute pas cette activité.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index caf3eea7..028c54ab 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — observations éditoriales jusqu'à la relecture
+
+Parent `5f7c7466`. Le garde-fou SDK transporte l'observation Studio calculée avant le retrait des champs. Une relecture durable conserve UNUSABLE, PARTIAL et les champs écartés. Une note fournie par le modèle est ignorée. Une proposition nouvelle sans orientation métier est refusée, sans recopier le résumé. Une décision déjà présente sur un schéma 031 garde son identité et son énoncé après 032, avec une ancre nulle. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
+
 ## Complément DEV — 06/12/2026 — fiabilité des productions de pilotage

 Diagnostic N04 `tcmd_6478194b` : la rétention est valide et la qualification persistée n'a pas de `decisionPresentation`. Le résumé d'intention a été stocké comme orientation. Ce candidat demande la présentation sur chaque décision typée sans en faire une condition d'enregistrement, distingue une présentation non établie d'une écriture non conservée, et enregistre `trajectoryOrientation` sans recopier le résumé. Le runner de migration applique 032. Aucune réécriture de Procura ni d'Equipéo. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index f7f26918..ea5ef8f1 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -8,6 +8,10 @@ RECETTE actuelle rapportée `2fcf4c71`, build `0okhoVe3MrL9ZDTdYWAYr`, schéma 0

 N01 ACCEPTED WITH MINOR RESERVES ; N02/N03 ACCEPTED WITH RESERVES ; N04-01 à reprendre après livraison RECETTE (incident historique conservé), N04-02 EXERCÉ — NON QUALIFIÉ, N04-03/04 NOT RUN ; N05–N08 non qualifiés ; V01–V12 DEFERRED. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Réserves : synthèses conversationnelles trop répétitives, incohérence de fréquence RH hebdomadaire/deux fois par semaine à vérifier selon les sources, acquis potentiellement redondants, analyse Nora seule et nouveaux actes typés non qualifiés LIVE sur le dernier candidat, échec éditorial réel non exercé, couverture D7/D9 REAL et réserves historiques maintenues. Pas de hardening préalable sans impact démontré. Main c767ec60 inchangée.

+## ÉTAT COURANT — 06/12/2026 — observations éditoriales
+
+Les écarts de revue du candidat `5f7c7466` sont fermés dans le chemin SDK et la relecture durable. La production spontanée de Nora reste à qualifier. RECETTE n'est pas promue. J03 OPEN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 06/12/2026 — productions de pilotage

 N04 en RECETTE a retenu la trajectoire et a montré une décision sans présentation, plus une orientation formulée comme une instruction. Le candidat DEV sépare l'orientation métier du résumé de la demande, signale une contextualisation non établie sans annuler la décision, et aligne le runner sur la migration 032. J03 reste ouvert jusqu'à une qualification naturelle. RECETTE n'est pas promue. DEV-04 reste non prouvé. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 3b701c04..1fb82201 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -8,6 +8,10 @@

 **Restes et limites :** analyse Nora seule, nouvel objectif/cycle et non-duplication des actes typés à retester naturellement ; échec éditorial réel PostgreSQL non provoqué (preuve déterministe de restitution), D7/D9 REAL non qualifiés, replay bas niveau CONFLICT possible ; synthèses trop répétitives, incohérence RH et acquis potentiellement redondants à surveiller. Les réserves transverses historiques restent ouvertes. Lecture DB de clôture à effectuer ; pas d'ADOPTED, pas de qualification globale. N04 Procura reprend en RECETTE après livraison du candidat figé, préservation des données et migration 032 existante vérifiée. Voir [dossier](../qualification-integree/dossier-qualification-integree.md). R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE.

+## Checkpoint 06/12/2026 — observations éditoriales du garde-fou SDK
+
+IMPLEMENTED. ABSENT, UNUSABLE et PARTIAL traversent le garde-fou, y compris le rejet local du SDK, puis une relecture durable. Une note USABLE forgée par le modèle sur une présentation absente est ignorée. Une proposition sans `trajectoryOrientation` ne crée pas de trajectoire et ne copie pas le résumé. Une décision jetable APPLICABLE survit à 032 avec une ancre NULL. DETERMINISTIC PROVEN sur ces chemins injectés. Production LIVE de Nora non prouvée.
+
 ## Checkpoint 06/12/2026 — productions de pilotage

 IMPLEMENTED sur qualifications injectées. Une rétention sans présentation reste enregistrée, sans explication inventée, avec la phrase « n'a pas pu être établie ». Une présentation partielle conserve la motivation. Une proposition stocke `trajectoryOrientation` et non le résumé de la demande, sans HumanDecision. Le runner annonce 001→032. COVERAGE VERIFIED sur ces contrats. La production spontanée de Nora n'est pas prouvée. J03 OPEN. J05 naturel NOT RUN. RECETTE non modifiée.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 858f3b05..8e63e985 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -983,6 +983,12 @@ export const SDK_REDACTED_FINAL_OUTPUT_MESSAGE =
 export type LiveStructuredOutputCapture = StructuredOutputInspection & {
   sdkRedacted: boolean;
   recoveredLocallyValid: boolean;
+  /** Studio observation for this generation only. Never copied from the model. */
+  editorialProduction: Array<{
+    intentId: string;
+    outcome: "ABSENT" | "UNUSABLE" | "PARTIAL" | "USABLE";
+    droppedFields: string[];
+  }>;
 };

 /**
@@ -991,6 +997,18 @@ export type LiveStructuredOutputCapture = StructuredOutputInspection & {
  * A locally valid qualification is returned instead of the redacted failure.
  * An invalid qualification is still rejected. No provider retry.
  */
+function attachStudioEditorialNotes<T>(
+  value: T,
+  notes: Array<{
+    intentId: string;
+    outcome: "ABSENT" | "UNUSABLE" | "PARTIAL" | "USABLE";
+    droppedFields: string[];
+  }>,
+): T {
+  if (!notes.length || !value || typeof value !== "object" || Array.isArray(value)) return value;
+  return { ...(value as Record<string, unknown>), editorialProduction: notes } as T;
+}
+
 export function bindLiveStructuredOutputGuard(agent: {
   processFinalOutput?: (output: string) => unknown;
 }): LiveStructuredOutputCapture {
@@ -1005,6 +1023,7 @@ export function bindLiveStructuredOutputGuard(agent: {
     adjusted: false,
     sdkRedacted: false,
     recoveredLocallyValid: false,
+    editorialProduction: [],
   };
   if (typeof agent.processFinalOutput !== "function") return capture;
   const original = agent.processFinalOutput.bind(agent);
@@ -1019,15 +1038,29 @@ export function bindLiveStructuredOutputGuard(agent: {
     capture.documentProposalDetachReason = inspection.documentProposalDetachReason;
     capture.adjusted = inspection.adjusted;
     let prepared = output;
+    let studioNotes: Array<{
+      intentId: string;
+      outcome: "ABSENT" | "UNUSABLE" | "PARTIAL" | "USABLE";
+      droppedFields: string[];
+    }> = [];
     if (inspection.jsonValid) {
       try {
         const parsed = JSON.parse(output) as unknown;
-        const preparedValue = prepareLiveStructuredOutput(parsed).value;
+        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
+          // A model-supplied editorialProduction is not a Studio observation.
+          delete (parsed as { editorialProduction?: unknown }).editorialProduction;
+        }
+        const preparedPack = prepareLiveStructuredOutput(parsed);
+        studioNotes = preparedPack.editorialProduction;
+        capture.editorialProduction = studioNotes;
+        const preparedValue = preparedPack.value;
         if (preparedValue && typeof preparedValue === "object" && !Array.isArray(preparedValue)) {
           const record = { ...(preparedValue as Record<string, unknown>) };
           // Provider JSON is not a source of Studio admission reasons.
           delete record.documentProposalIsolation;
           delete record.intentAdmissionRefusals;
+          delete record.editorialProduction;
+          if (studioNotes.length > 0) record.editorialProduction = studioNotes;
           prepared = JSON.stringify(record);
         } else {
           prepared = JSON.stringify(preparedValue);
@@ -1037,7 +1070,8 @@ export function bindLiveStructuredOutputGuard(agent: {
       }
     }
     try {
-      return original(prepared);
+      const accepted = original(prepared);
+      return attachStudioEditorialNotes(accepted, studioNotes);
     } catch (error) {
       const message = error instanceof Error ? error.message : "";
       capture.sdkRedacted = message.includes(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
@@ -1048,15 +1082,20 @@ export function bindLiveStructuredOutputGuard(agent: {
         } catch {
           throw error;
         }
-        const business = validateNoraTurnQualification(parsed);
+        const business = validateNoraTurnQualification(parsed, {
+          preserveServerEditorialNotes: true,
+        });
         if (business.ok) {
           capture.recoveredLocallyValid = true;
           if (!inspection.documentProposalDetachReason) {
             capture.rule = "sdk_rejected_locally_valid";
           }
-          return applyDocumentProposalIsolation(
-            business.value,
-            inspection.documentProposalDetachReason,
+          return attachStudioEditorialNotes(
+            applyDocumentProposalIsolation(
+              business.value,
+              inspection.documentProposalDetachReason,
+            ),
+            studioNotes,
           );
         }
       }
@@ -1675,9 +1714,16 @@ async function runLiveWithToolsInner(
       }

       // Composition visuelle conversationnelle gelée par décision Morris — 19/11/2026.
-      const validated = validateNoraTurnQualification(
-        stripVisualCompositionForFrozenReplies(maybeResult.finalOutput),
-      );
+      const finalOutput = stripVisualCompositionForFrozenReplies(maybeResult.finalOutput);
+      if (finalOutput && typeof finalOutput === "object" && !Array.isArray(finalOutput)) {
+        delete (finalOutput as { editorialProduction?: unknown }).editorialProduction;
+      }
+      const validated = validateNoraTurnQualification(finalOutput, {
+        preserveServerEditorialNotes: false,
+      });
+      if (validated.ok && structuredCapture && structuredCapture.editorialProduction.length > 0) {
+        validated.value.editorialProduction = structuredCapture.editorialProduction;
+      }
       if (validated.ok) {
         qualification = applyDocumentProposalIsolation(
           validated.value,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 6d4fe9e3..b5e6d69b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -908,16 +908,72 @@ function collectEditorialProduction(
     else if (!report.kept) outcome = "UNUSABLE";
     else if (report.droppedFields.length > 0) outcome = "PARTIAL";
     else outcome = "USABLE";
-    const previous = prior.find((row) => row.intentId === intentId);
-    if (preserveUnusable && outcome === "ABSENT" && previous?.outcome === "UNUSABLE") {
-      out.push(previous);
-      continue;
-    }
     out.push({ intentId, outcome, droppedFields: report.droppedFields });
   }
   return out;
 }

+function presentationForIntent(record: unknown, intentId: string): unknown {
+  if (!record || typeof record !== "object" || Array.isArray(record)) return undefined;
+  const intents = (record as { intents?: unknown }).intents;
+  if (!Array.isArray(intents)) return undefined;
+  for (const intent of intents) {
+    if (!intent || typeof intent !== "object") continue;
+    if ((intent as { id?: unknown }).id !== intentId) continue;
+    const parameters = (intent as { parameters?: unknown }).parameters;
+    if (!parameters || typeof parameters !== "object") return undefined;
+    if (!("decisionPresentation" in parameters)) return undefined;
+    return (parameters as { decisionPresentation?: unknown }).decisionPresentation;
+  }
+  return undefined;
+}
+
+function droppedFieldsStillAbsent(presentation: unknown, droppedFields: string[]): boolean {
+  if (!presentation || typeof presentation !== "object" || Array.isArray(presentation)) return true;
+  const source = presentation as Record<string, unknown>;
+  return droppedFields.every((field) => {
+    const raw = source[field];
+    return typeof raw !== "string" || !raw.trim();
+  });
+}
+
+/** Keep a server note only when the current object still matches that observation. */
+function reconcileStudioEditorialNotes(
+  fresh: EditorialProductionRecord[],
+  prior: EditorialProductionRecord[],
+  record: unknown,
+  preservePrior: boolean,
+): EditorialProductionRecord[] {
+  if (!preservePrior) return fresh;
+  return fresh.map((item) => {
+    const previous = prior.find((row) => row.intentId === item.intentId);
+    if (!previous) return item;
+    const presentation = presentationForIntent(record, item.intentId);
+    if (
+      item.outcome === "ABSENT" &&
+      previous.outcome === "UNUSABLE" &&
+      presentation == null
+    ) {
+      return previous;
+    }
+    if (
+      item.outcome === "USABLE" &&
+      previous.outcome === "PARTIAL" &&
+      previous.droppedFields.length > 0 &&
+      droppedFieldsStillAbsent(presentation, previous.droppedFields)
+    ) {
+      return previous;
+    }
+    if (
+      item.outcome === previous.outcome &&
+      item.droppedFields.join("|") === previous.droppedFields.join("|")
+    ) {
+      return previous;
+    }
+    return item;
+  });
+}
+
 function sourceForQualificationParse(
   raw: unknown,
   options?: { preserveServerEditorialNotes?: boolean },
@@ -931,17 +987,12 @@ function sourceForQualificationParse(
     ? (record.editorialProduction as EditorialProductionRecord[])
     : [];
   delete record.editorialProduction;
-  const notes = prepared.editorialProduction.map((item) => {
-    const previous = prior.find((row) => row.intentId === item.intentId);
-    if (
-      options?.preserveServerEditorialNotes === true &&
-      item.outcome === "ABSENT" &&
-      previous?.outcome === "UNUSABLE"
-    ) {
-      return previous;
-    }
-    return item;
-  });
+  const notes = reconcileStudioEditorialNotes(
+    prepared.editorialProduction,
+    prior,
+    record,
+    options?.preserveServerEditorialNotes === true,
+  );
   if (notes.length > 0) record.editorialProduction = notes;
   if (prepared.documentProposalDetachReason) {
     record.documentProposalIsolation = prepared.documentProposalDetachReason;
diff --git a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
index f1eebd4d..0b124dfa 100644
--- a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
@@ -503,12 +503,13 @@ describe("canonical intent without humanAct (PG)", () => {
       ],
     });
     if (!validated.ok) throw new Error(validated.reason);
+    const clientTurnKey = newId("ctk");
     const turn = await postUserMessageAndNora(
       seeded.pilotId,
       seeded.preparationId,
       "Actualise la trajectoire pour qu'elle aille jusqu'au MVP.",
       {
-        clientTurnKey: newId("ctk"),
+        clientTurnKey,
         generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
           const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
           return {
@@ -545,5 +546,104 @@ describe("canonical intent without humanAct (PG)", () => {
     expect(proposed?.orientation).toBe(orientation);
     expect(proposed?.orientation).not.toBe(summary);
     expect(JSON.stringify(proposed?.forecastJson)).toContain("UX_UI");
+
+    const replay = await postUserMessageAndNora(
+      seeded.pilotId,
+      seeded.preparationId,
+      "Actualise la trajectoire pour qu'elle aille jusqu'au MVP.",
+      {
+        clientTurnKey,
+        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
+          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
+          return {
+            content: validated.value.replyDraft,
+            status: "COMPLETE",
+            generationId: newId("gen"),
+            mode: "deterministic-fixture",
+            policy,
+            modelRequested: policy.modelRequested,
+            modelApplied: null,
+            effortRequested: policy.effortRequested,
+            effortApplied: null,
+            attempts: [],
+            toolCallsObserved: 0,
+            d4CharsReturned: 0,
+            observedToolSources: [],
+            qualification: validated.value,
+          };
+        },
+      },
+    );
+    expect(replay.status).toBe("COMPLETE");
+    const rows = await db
+      .select()
+      .from(trajectoryRevisions)
+      .where(eq(trajectoryRevisions.projectId, seeded.projectId));
+    expect(rows.filter((row) => row.status === "PROPOSED")).toHaveLength(1);
+    expect(rows[0]?.orientation).toBe(orientation);
+  });
+
+  it("refuses a new proposal that has no durable orientation and does not copy the summary", async () => {
+    const seeded = await seedProject();
+    const summary = "Actualiser la proposition de trajectoire.";
+    const validated = validateNoraTurnQualification({
+      schemaVersion: SCHEMA,
+      status: "QUALIFIED",
+      goal: "Actualiser",
+      replyDraft: "Je ne peux pas enregistrer sans orientation.",
+      intents: [
+        {
+          id: "propose_without_orientation",
+          capabilityId: "d5.pilotage_command",
+          mode: "REQUEST_EFFECT",
+          summary,
+          parameters: {
+            pilotageOperation: "PROPOSE_TRAJECTORY",
+            forecastSteps: [
+              { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Règles", certainty: "QUALIFIED" },
+            ],
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    if (!validated.ok) throw new Error(validated.reason);
+    expect(validated.value.intents[0]?.parameters.trajectoryOrientation).toBeUndefined();
+    const turn = await postUserMessageAndNora(
+      seeded.pilotId,
+      seeded.preparationId,
+      "Actualise la trajectoire.",
+      {
+        clientTurnKey: newId("ctk"),
+        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
+          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
+          return {
+            content: validated.value.replyDraft,
+            status: "COMPLETE",
+            generationId: newId("gen"),
+            mode: "deterministic-fixture",
+            policy,
+            modelRequested: policy.modelRequested,
+            modelApplied: null,
+            effortRequested: policy.effortRequested,
+            effortApplied: null,
+            attempts: [],
+            toolCallsObserved: 0,
+            d4CharsReturned: 0,
+            observedToolSources: [],
+            qualification: validated.value,
+          };
+        },
+      },
+    );
+    expect(turn.status).toBe("COMPLETE");
+    const rows = await db
+      .select()
+      .from(trajectoryRevisions)
+      .where(eq(trajectoryRevisions.projectId, seeded.projectId));
+    expect(rows.some((row) => row.orientation === summary)).toBe(false);
+    expect(rows.filter((row) => row.status === "PROPOSED")).toHaveLength(0);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts b/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts
index 7287733e..2f778fc4 100644
--- a/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts
@@ -547,3 +547,130 @@ describe("structured output documentary isolation", () => {
     expect(value.documentProposal).toBeUndefined();
   });
 });
+
+function decisionIntent(
+  id: string,
+  operation: string,
+  presentation?: Record<string, unknown> | null,
+) {
+  return intent(id, operation === "RECORD_DECISION" ? "d6.human_decision" : "d5.pilotage_command", {
+    summary: `Demande ${id}`,
+    parameters: {
+      pilotageOperation: operation,
+      statement: operation === "RECORD_DECISION" ? "Énoncé officiel distinct." : undefined,
+      objectRef: operation === "RETAIN_TRAJECTORY" ? "trj_designated" : undefined,
+      ...(presentation === undefined ? {} : { decisionPresentation: presentation }),
+    },
+  });
+}
+
+describe("editorial observation through the SDK guard", () => {
+  it("keeps ABSENT when the model omits the presentation and forges USABLE", async () => {
+    const outcome = await runSdk(
+      envelope({
+        editorialProduction: [{ intentId: "retain", outcome: "USABLE", droppedFields: [] }],
+        intents: [decisionIntent("retain", "RETAIN_TRAJECTORY")],
+      }),
+    );
+    expect(outcome.ok).toBe(true);
+    const output = outcome.result?.finalOutput as NoraTurnQualification;
+    expect(output.editorialProduction).toEqual([
+      { intentId: "retain", outcome: "ABSENT", droppedFields: [] },
+    ]);
+    expect(outcome.capture.editorialProduction).toEqual(output.editorialProduction);
+  });
+
+  it("keeps UNUSABLE after the SDK strips an empty presentation", () => {
+    const recovered = isolate(
+      envelope({
+        intents: [decisionIntent("retain", "RETAIN_TRAJECTORY", { title: "", expressedMotivation: "  " })],
+      }),
+    );
+    expect(recovered.value?.editorialProduction).toEqual([
+      { intentId: "retain", outcome: "UNUSABLE", droppedFields: ["title", "expressedMotivation"] },
+    ]);
+    const reread = validateNoraTurnQualification(recovered.value, {
+      preserveServerEditorialNotes: true,
+    });
+    expect(reread.ok).toBe(true);
+    if (!reread.ok) return;
+    expect(reread.value.editorialProduction).toEqual(recovered.value?.editorialProduction);
+    expect(reread.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
+  });
+
+  it("keeps PARTIAL and the dropped title through the SDK and a durable reread", async () => {
+    const raw = envelope({
+      intents: [
+        decisionIntent("record", "RECORD_DECISION", {
+          title: "x".repeat(90),
+          expressedMotivation: "Éviter le blocage pendant les absences.",
+        }),
+      ],
+    });
+    const outcome = await runSdk(raw);
+    expect(outcome.ok).toBe(true);
+    const output = outcome.result?.finalOutput as NoraTurnQualification;
+    expect(output.editorialProduction?.[0]).toEqual({
+      intentId: "record",
+      outcome: "PARTIAL",
+      droppedFields: ["title"],
+    });
+    expect(output.intents[0]?.parameters.decisionPresentation?.expressedMotivation).toMatch(/absences/);
+    expect(output.intents[0]?.parameters.decisionPresentation?.title).toBeUndefined();
+    const stored = validateNoraTurnQualification(output, { preserveServerEditorialNotes: true });
+    expect(stored.ok).toBe(true);
+    if (!stored.ok) return;
+    expect(stored.value.editorialProduction).toEqual(output.editorialProduction);
+    expect(stored.value.intents[0]?.parameters.decisionPresentation?.title).toBeUndefined();
+  });
+
+  it("does not carry the notes of an abandoned attempt onto the retained output", () => {
+    const agent = {
+      processFinalOutput(_output: string): unknown {
+        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
+      },
+    };
+    const capture = bindLiveStructuredOutputGuard(agent);
+    agent.processFinalOutput(
+      JSON.stringify(
+        envelope({
+          intents: [decisionIntent("old", "RETAIN_TRAJECTORY", { title: "" })],
+        }),
+      ),
+    );
+    const kept = agent.processFinalOutput(
+      JSON.stringify(
+        envelope({
+          intents: [
+            decisionIntent("kept", "RECORD_DECISION", {
+              title: "Suppléance",
+              summary: "Portée du suppléant.",
+              expressedMotivation: "Le Pilote veut éviter le blocage.",
+            }),
+          ],
+        }),
+      ),
+    ) as NoraTurnQualification;
+    expect(kept.editorialProduction?.map((row) => row.intentId)).toEqual(["kept"]);
+    expect(capture.editorialProduction.map((row) => row.intentId)).toEqual(["kept"]);
+    expect(kept.editorialProduction?.[0]?.outcome).toBe("USABLE");
+  });
+
+  it("keeps each intent's observation separate", () => {
+    const recovered = isolate(
+      envelope({
+        intents: [
+          decisionIntent("retain", "RETAIN_TRAJECTORY"),
+          decisionIntent("record", "RECORD_DECISION", {
+            title: "y".repeat(90),
+            summary: "Portée.",
+          }),
+        ],
+      }),
+    );
+    expect(recovered.value?.editorialProduction).toEqual([
+      { intentId: "retain", outcome: "ABSENT", droppedFields: [] },
+      { intentId: "record", outcome: "PARTIAL", droppedFields: ["title"] },
+    ]);
+  });
+});
```
