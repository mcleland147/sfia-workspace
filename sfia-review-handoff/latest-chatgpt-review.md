# Review Pack — cycle 2, expérience et continuité du contrat

Date et heure : 07/12/2026 02:57 Europe/Paris.
Profil : Standard. Type 8 Delivery. Cycle 2 seulement.
Base immédiate : 8767c39ae39c7244a3adf2c8d88965d6330d70b0.
Candidat : 71cf03cf631db259ba6d8caa41778bb3d1804d12.
Handoffs du cycle 1, non recopiés : 5810c705 et 4211d75a.
Suivi v0.2 lu à 7aed9ed5890079e7ada17dc8a2bd4422f0776d41, sans merge dans la branche technique.

## Git

Départ : worktree propre, HEAD local et distant 8767c39a, arbres 1e836d28 / a616d253 / fd644467.
Arrivée : 71cf03cf631db259ba6d8caa41778bb3d1804d12.
Arbre : 5077e2be44bc9fb336e0088ad95f8abf32045b8e.
Web : 3b971f78962fdf6a588bc1d54911b18f2ac6e2ff.
Web/src : 4e83c60c15eec62756b3dfb2da57c6840db18aa5.
Parent : 8767c39a. main 48314eb3. RECETTE d7308336. Branche documentaire 7aed9ed5, non modifiée par ce cycle.
Push fast-forward 8767c39a..71cf03cf.

Commit : https://github.com/mcleland147/sfia-workspace/commit/71cf03cf631db259ba6d8caa41778bb3d1804d12
Cycle : https://github.com/mcleland147/sfia-workspace/compare/8767c39ae39c7244a3adf2c8d88965d6330d70b0...71cf03cf631db259ba6d8caa41778bb3d1804d12
Cumul depuis aa467df5 : https://github.com/mcleland147/sfia-workspace/compare/aa467df5a4a704340d5e4a3e260cd33167409ade...71cf03cf631db259ba6d8caa41778bb3d1804d12

## Contrat visuel

Lu dans Git : construction/evidence/realization-contract-ux/contrat-visuel.md, actualisation du 30 novembre. Frames citées : 12.02 1211:117, 12.03 1211:676, 12.04 1544:1148, 12.04b 1544:1231, 12.05 1211:424, 12.14, 12.15 1517:1173, 12.16 1517:1255.
Figma vivant non ouvert. Aucune capture navigateur comparée.
Verdict visuel : REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED.

## Travaux

1. Fidélité documentaire. La couverture, les plages, les notes et les caractères renvoyés suivent l'extrait après réduction de budget. Un extrait vidé est journalisé EXTRAIT_NON_RESTITUE, pas CONSULTED. Preuve PostgreSQL : coverage EMPTY, 0 caractère, journal non consulté. Limite : l'enveloppe d'identité peut dépasser un budget de 280 caractères.

2. Registre. L'intervention et le contrat sont nommés. Un titre identique n'est pas répété : le contrat affiche « Mandat de cette intervention », le titre complet reste en info-bulle. Versions et tentatives inchangées dans leur rôle.

3. Visionneuse. Espacement des rubriques légèrement augmenté. L'instruction reste le texte canonique, distinct du contrat intégral. Pas de reformulation.

4. Rubrique 5. Les critères, preuves, trois restitutions et `volets.realizationSources` sont affichés. Une version sans tableau dit qu'aucune source de réalisation n'est enregistrée. Aucun parse du texte.

5. Continuité multi-contrats. Le socle V1/V2 du cycle 1 est conservé et rejoué. C6 publication-nora-cloture n'est pas corrigé : le choix de révision vit dans publication-document-target.ts, hors liste de fichiers. L'échec reste celui déjà observé avant ce cycle.

6. Activités. Quand le dernier fait est terminé, le badge historique n'affiche plus Suspendu à cause d'une étape annoncée encore ouverte. Un tour encore en préparation reste En cours. Un échec ou un partiel reste affiché.

## Tests

tsc -p tsconfig.continuous-integration.json : exit 0.
Fondation documentaire, bridge, production native : 21 PASS.
Libellés d'activité et présentation : PASS dans le passage précédent.
DEV 3100 et RECETTE 3200 répondaient 200 et n'ont pas été modifiés.
Nora LIVE et Cursor LIVE : non exécutés.
Preuves naturelles : IMPLEMENTED — NATURAL BEHAVIOR NOT PROVEN. Session DEV proposée, projet synthétique, sans Procura.

## Réserves

R08 et R18 : couverture fidèle au texte renvoyé. Accès courant du fichier toujours non établi.
R01–R03 : hiérarchie affichée, titres naturels non observés.
R06–R09 : rubrique 5 raccordée au tableau persisté. Comparaison visuelle non faite.
R12 : badge d'activité terminée corrigé. Parcours navigateur non capturé.
R24 : ouverte. Macro-lot 2.
C6 : non corrigé, hors fichier autorisé, échec préexistant.

## Verdict

READY WITH RESERVES.
Le socle du cycle 1 est conservé. La fidélité documentaire et la présentation des sources sont en place. La comparaison Figma et les preuves naturelles manquent. Ce n'est pas une acceptation du macro-lot par Morris, ni un GO N06.

PROJECT CANDIDATE PUBLISHED — REMOTE VERIFIED.
Code testé : arbre 5077e2be. Aucun fichier modifié après les validations.

## Annexe — diff 8767c39a...71cf03cf

diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 01153010..8f748e2b 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -8,7 +8,7 @@ L'expérience nominale reste la consultation libre, la correction par Nora et le

 ## Socle contractuel et documentaire — 7 décembre 2026

-Nora choisit le titre et l'instruction technique. Le titre nomme le travail. L'instruction décrit ce que Cursor doit réaliser. Studio la conserve telle quelle, puis ajoute des repères distincts : sources consultées, lectures partielles, découvertes, sources nécessaires à la réalisation, et le besoin Git. Un besoin de Git pour lire ou travailler localement n'autorise pas une publication distante. Une source consultée n'oblige pas Cursor. Le texte affiché comme instruction exacte est le champ d'instruction, pas le contrat intégral ni les métadonnées de lancement.
+Nora choisit le titre et l'instruction technique. Le titre nomme le travail. L'instruction décrit ce que Cursor doit réaliser. Studio la conserve telle quelle, puis ajoute des repères distincts : sources consultées, lectures partielles, découvertes, sources nécessaires à la réalisation, et le besoin Git. Un besoin de Git pour lire ou travailler localement n'autorise pas une publication distante. Une source consultée n'oblige pas Cursor. Le texte affiché comme instruction exacte est le champ d'instruction, pas le contrat intégral ni les métadonnées de lancement. La rubrique des preuves lit le tableau `volets.realizationSources` lorsqu'il existe. Une version historique sans ce tableau ne reçoit pas de liste inventée.

 Nora peut relire les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit. L'absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Elle propose la publication native existante lorsque le Pilote doit la décider. Aucun gate documentaire n'est ajouté avant Exécuter. `assessDeterminingD4Dependencies` n'est pas rappelée sur le parcours d'exécution. R24 reste ouverte pour le contrôle au point d'effet.

diff --git a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
new file mode 100644
index 00000000..a560ae39
--- /dev/null
+++ b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
@@ -0,0 +1,23 @@
+# As-built — expérience et continuité du contrat
+
+Date : 07/12/2026. Cycle 2. Base immédiate `8767c39ae39c7244a3adf2c8d88965d6330d70b0`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA est celui du commit qui contient ce fichier.
+
+## Fidélité documentaire
+
+Après réduction du budget, la couverture, les plages, les notes et les métriques suivent l'extrait réellement renvoyé. Un extrait vidé n'est pas enregistré comme consulté. Les publications retirées ne sont pas comptées comme lues. L'enveloppe d'identité du document peut rester plus grande qu'un budget de quelques centaines de caractères : la réponse le dit par une couverture vide ou partielle, sans prétendre avoir lu le texte.
+
+## Présentation
+
+Le registre nomme l'intervention et le contrat. Quand les deux portent le même titre, le contrat affiche « Mandat de cette intervention » et conserve le titre complet en info-bulle. Les versions et les tentatives gardent leurs libellés.
+
+La rubrique 5 affiche les critères, les preuves, les sources de réalisation persistées dans `volets.realizationSources`, et les trois restitutions. Une version sans ce tableau ne reçoit pas de liste inventée. L'instruction reste le texte canonique, distinct du contrat intégral.
+
+Une activité dont le dernier fait est terminé n'affiche plus « Suspendu » seulement parce qu'une étape annoncée est restée ouverte.
+
+## Non réalisé ici
+
+Les frames Figma n'ont pas été relues dans l'outil. Le contrat visuel Git a été lu. Aucune capture navigateur comparée n'a été produite. Verdict visuel : REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED.
+
+L'échec C6 de `publication-nora-cloture` reste celui déjà observé avant ce cycle. Le choix explicite de révision vit dans `publication-document-target.ts`, hors de la liste de fichiers de ce mandat. Il n'a pas été modifié.
+
+R24, les preuves naturelles et le macro-lot 2 restent ouverts. Les cinq preuves naturelles du cycle 1 restent à jouer sur DEV.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 63826d1b..824c56f0 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — reprise du socle contractuel
+## ÉTAT COURANT — 07/12/2026 — expérience et continuité du contrat
+
+Base immédiate `8767c39ae39c7244a3adf2c8d88965d6330d70b0`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. DEV et RECETTE non remplacés.
+
+Cycle 2 : la couverture documentaire suit le texte renvoyé. Le registre distingue intervention, contrat, version et tentative. La rubrique 5 lit `volets.realizationSources` sans inventer de liste historique. Une activité terminée n'est plus affichée suspendue pour une étape annoncée non close. Comparaison Figma non produite. R24 et les preuves naturelles restent ouvertes.
+
+## Checkpoint — 07/12/2026 — reprise du socle contractuel

 Base immédiate `3b4dc3dd9becc520d08ed6c508676ced487408d0`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. DEV et RECETTE non remplacés.

diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 33cfc868..0a177fb9 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -40,6 +40,7 @@ export type ContractViewerModel = {
     stopConditions: string;
     proofsSources: string;
     integrity: string;
+    realizationSources?: string[];
   };
   instructionText: string;
   risks: string[];
@@ -73,7 +74,7 @@ export type ContractViewerModel = {
 };

 const VOLET_META: Array<{
-  key: keyof ContractViewerModel["volets"];
+  key: Exclude<keyof ContractViewerModel["volets"], "realizationSources">;
   label: string;
 }> = [
   { key: "mission", label: "1 · Mission et résultats" },
@@ -307,6 +308,15 @@ export function ContractViewer(props: {
                         empty="Aucune preuve attendue n'est indiquée."
                         testId="contract-proofs"
                       />
+                      <Lines
+                        title="Sources nécessaires à Cursor"
+                        items={c.volets.realizationSources}
+                        empty="Aucune source de réalisation n'est enregistrée sur cette version."
+                        testId="contract-realization-sources"
+                      />
+                      <p data-testid="contract-source-limit">
+                        {"Une source consultée par Nora n'est pas une obligation de lecture pour Cursor. Une source nécessaire n'est pas une restriction opposable."}
+                      </p>
                       <Lines
                         title="Rapport SDK"
                         items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.sdkReport] : []}
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index dc0be1dd..ecc93c01 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -1615,6 +1615,7 @@ export function CursorRealizationSurface(props: {
                               ? "Contrats sans intervention identifiée"
                               : intervention?.title || "Intervention"}
                           </span>
+                          <span className="fig-tree-meta">Intervention</span>
                           <span className="fig-tree-meta-line">
                             <span className="fig-tree-meta">
                               {intervention ? interventionStatusLabel(intervention.status) : "Rattachement non identifié"}
@@ -1665,8 +1666,11 @@ export function CursorRealizationSurface(props: {
                               <span className="fig-tree-chevron" aria-hidden="true" />
                               <span className="fig-tree-body">
                               <span className="fig-tree-title" title={current?.body.title || "Contrat"}>
-                                {current?.body.title || "Contrat"}
+                                {intervention?.title && current?.body.title === intervention.title
+                                  ? "Mandat de cette intervention"
+                                  : current?.body.title || "Contrat"}
                               </span>
+                              <span className="fig-tree-meta">Contrat</span>
                               <span className="fig-tree-meta-line">
                               <span className="fig-tree-meta">
                                 {head.visibleCount === head.totalCount
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index 54d72739..3e059b51 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -72,16 +72,19 @@ export function NoraLiveActivity(props: {
   const anyFailed = groups.some((g) => g.state === "failed");
   const anyLimited = groups.some((g) => g.state === "limited");
   const anyCurrent = groups.some((g) => g.state === "current" || g.state === "pending");
+  const turnSettled = last?.nature === "COMPLETED" || last?.status === "COMPLETED";
   const badge = !active
     ? anyFailed
       ? "Échec"
       : anyLimited
         ? "Partiel"
-        : anyCurrent
-          ? "Suspendu"
-          : last?.status === "FAILED" || last?.nature === "UNCERTAIN"
-            ? "Limite"
-            : "Terminé"
+        : last?.status === "FAILED" || last?.nature === "UNCERTAIN"
+          ? "Limite"
+          : turnSettled
+            ? "Terminé"
+            : anyCurrent
+              ? "Suspendu"
+              : "Terminé"
     : last?.status === "FAILED" || last?.nature === "UNCERTAIN"
       ? "Limite"
       : last?.status === "LIMITED"
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index ef116e66..73102d38 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6908,7 +6908,7 @@
 .fig-cv-volets {
   display: flex;
   flex-direction: column;
-  gap: 5px;
+  gap: 8px;
   min-width: 0;
 }
 .fig-cv-volet {
@@ -6935,7 +6935,14 @@
   padding: 0 13px 12px;
   font-size: 12px;
   color: #a3b0c7;
-  line-height: 1.4;
+  line-height: 1.5;
+}
+.fig-cv-volet-body ul {
+  margin: 6px 0 8px;
+  padding-left: 18px;
+}
+.fig-cv-volet-body li + li {
+  margin-top: 4px;
 }
 .fig-cv-instruction {
   padding: 12px;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 738d33c4..400cc1e6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -898,7 +898,16 @@ export async function readProjectDocumentRevision(
     revisionId: input.publicationRevisionId,
   });
   const fitted = fitPublicationBudget(scope.budget.remainingChars, result, listed);
-  const charsCharged = chargeBudget(scope, fitted.payload);
+  const excerpt = typeof fitted.payload.contentExcerpt === "string" ? fitted.payload.contentExcerpt : "";
+  const returnedCoverage: ToolCoverage =
+    excerpt.length === 0 ? "EMPTY" : excerpt.length < trimmed.text.length ? "PARTIAL" : readCoverage;
+  const returned = {
+    ...fitted.payload,
+    coverage: returnedCoverage,
+    complete: returnedCoverage === "COMPLETE",
+    contentExcerpt: excerpt,
+  };
+  const charsCharged = chargeBudget(scope, returned);

   emitObs({
     event_name: "d4.tool.read_project_document_revision",
@@ -909,28 +918,24 @@ export async function readProjectDocumentRevision(
     resource_ref: `document:${owned.id}`,
     source_version: `v${rev.revisionNumber}`,
     meta: {
-      chars_returned: trimmed.text.length,
+      chars_returned: excerpt.length,
       chars_charged: charsCharged,
-      coverage: trimmed.coverage,
+      coverage: returnedCoverage,
       revision_status: rev.status,
     },
   });

-  // Body actually returned → CONSULTED (or PARTIAL/STALE from tool coverage).
   recordToolSource(scope.sourceJournal, {
     kind: "D4",
     ref: result.resource_ref,
     title: owned.title,
     versionOrSha: `v${rev.revisionNumber}`,
-    coverage: readCoverage,
-    ranges:
-      trimmed.text.length > 0
-        ? [`c:${offset}-${offset + trimmed.text.length - 1}`]
-        : undefined,
-    notes: boundedDocumentReadNote(trimmed.text),
+    coverage: returnedCoverage,
+    ranges: excerpt.length > 0 ? [`c:${offset}-${offset + excerpt.length - 1}`] : undefined,
+    notes: excerpt.length > 0 ? boundedDocumentReadNote(excerpt) : "EXTRAIT_NON_RESTITUE",
   });

-  return { ...fitted.payload, charsCharged };
+  return { ...returned, charsCharged };
 }

 /**
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
index f5b58cf9..35f4da1f 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
@@ -33,6 +33,7 @@ import {
   listRecordedDocumentPublications,
   readProjectDocumentRevision,
 } from "@/domains/conversation/d4-read-tools";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import { getTechnicalContract, listTechnicalContracts } from "@/domains/execution/technical-contract";
@@ -304,6 +305,7 @@ describe("recorded document publications (PG / scripted)", () => {
     });
     expect(removed.publications.find((item) => item.commitSha === hiddenSha)?.currentAccess).toBe("unavailable");

+    const journal = createToolSourceJournal();
     const tight = await readProjectDocumentRevision(
       {
         pilotId: owner.pilotId,
@@ -311,6 +313,7 @@ describe("recorded document publications (PG / scripted)", () => {
         operationId: "op_budget",
         generationId: "gen_budget",
         budget: { remainingCalls: 2, remainingChars: 280 },
+        sourceJournal: journal,
       },
       { documentId, revisionId: hiddenRevision, maxChars: 40 },
     );
@@ -319,6 +322,10 @@ describe("recorded document publications (PG / scripted)", () => {
     expect(tight.publications.truncated).toBe(true);
     expect(tight.publications.note).toMatch(/budget/);
     expect(tight.publications.publications.length).toBeLessThan(20);
+    const journaled = journal.entries.find((entry) => entry.ref.includes(documentId));
+    expect(journaled?.coverage).not.toBe("CONSULTED");
+    if (!tight.contentExcerpt) expect(journaled?.notes).toBe("EXTRAIT_NON_RESTITUE");
+    else expect(journaled?.coverage).toBe("PARTIAL");
   });

   it("records observed sources on the native contract and keeps them in version 2", async () => {
