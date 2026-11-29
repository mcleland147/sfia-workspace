# Review Pack FULL — Cycle 2, consolidation

Date et heure : 29 novembre 2026, 18:35 Europe/Paris.

Profil : Critical. Type 8 Delivery. Typologie RUN. Consolidation corrective du cycle 2 uniquement.

Entrée : `93fb3cfb7471abf4d12d1b6d64855b5dff984bfd`, handoff `e51275a307702c1c6d3f267130d77c6f446ca435`.

Sortie : `3a017c870a8ff3d8d6f774c9856cd03ac09c6214`. Arbre `d4304f79d110c6bfc21f672d4168feb3be3f95bf`. Parent `93fb3cfb7471abf4d12d1b6d64855b5dff984bfd`. Branche `sfia/next-ml5-integrated-delivery-20261123`. Fast-forward. Aucune PR. CI NOT RUN — BY MANDATE.

Version `0.0.0-dev`. Schéma `031_realization_continuity_operations`. Aucune migration. NO RELEASE. NOT ADOPTED. RECETTE inchangée, processus `68594`, port `3200`.

## Git Truth

Dépôt `mcleland147/sfia-workspace`. Worktree `/Users/morris/Projects/sfia-wt-next-ml5-20261123`. Base `997897fd7cf914771e7d08e8030dc7123fab7d25`. Avant correction, HEAD local et distant étaient `93fb3cfb`, sans commit non publié. Les seuls fichiers non suivis étaient les dossiers de revue. La branche documentaire n'a pas été mergée.

## Ecarts et corrections

1. Mission. L'instruction utilisait l'objectif de préparation de Nora. Elle reprend maintenant la mission structurée de réalisation. Un enrichissement sans mission nouvelle conserve la mission de la version courante. Preuve unitaire et contrat LIVE V2.

2. Alimentation hybride. Les preuves, capacités nécessaires, permissions nécessaires, STOP et limites de réversibilité fournis par Nora sont conservés. Ils ne sont pas remplis par des valeurs génériques. Une capacité déclarée n'est pas une permission accordée. Git inconnu et déclaré déterminant bloque READY. Git non requis ne fabrique pas de dépôt.

3. READY. « Non établi » et l'absence de critère métier bloquent READY. Un brouillon incomplet reste inspectable. Aucune autorisation n'est créée par READY.

4. Requalification. Une révision cognitive plus récente n'est acceptée que si le travail confirme que le contenu exact reste applicable. Le mandat doit citer cette qualification. Le contrôle est refait après le claim, avant l'appel fournisseur. La provenance d'origine n'est pas réécrite.

5. Rattachement. `new_mission` reçoit une identité créée par Studio et une intervention nouvelle. `same_intervention` garde l'intervention vérifiée et crée une autre clé. `first` ne réutilise pas une mission existante. Une révision d'une clé absente ne crée rien. Deux corrections distinctes ne partagent plus la clé de la tentative d'origine.

6. Projection. `projectIntegralContract` reprend les preuves, capacités, permissions, STOP, réversibilité, la portée Git renseignée et la filiation. Elle n'appelle pas de modèle et n'est pas envoyée au dispatch.

## Campagne LIVE

Runtime : processus `80930`, `127.0.0.1:3100`, build `Qr7T6Z6PmyzGReVs7nOwa`. `/login` répond 200 en DEV et en RECETTE.

Projet isolé `proj_3f49152b-d57c-453f-b0e0-02d40d1003da`. Préparation `prep_378d0676-ea2d-4dc6-8392-e0afe1b4d7ab`. Trois documents fictifs persistés : besoin, règle des situations, restriction. Modèle demandé `gpt-6.1-terra`, effort `medium`. Jetons non exposés.

- Discussion : aucun contrat.
- Préparation : contrat page V1 `tctr_bc72e84a-40c3-47ec-bb3d-5587f4b1e4ef`, clé `rctr_cgw_74ede6ac-0b09-4c30-bd1e-860715b52a76`, intervention `riv_e34b51b8-a90d-4f4b-be74-59774acb69f3`.
- Enrichissement : V2 `tctr_94f08373-3f21-4fb3-af9c-17db9ee625ca`, même clé et même intervention. Mission : construire la page complète, y compris la reprise. Empreinte `8fe02e5645d454caad5fed313f89f290e3f42a66e0ed30b23a22699f01d719be`.
- Explication : aucune V3. READY ensuite : provenance 10, qualification 15, même empreinte.
- Légende : clé `rctr_tcmd_ed3a45d1-39c7-4594-bae0-ff8c8edf43f4`, même intervention que la page, contrat distinct.
- Mission indépendante, après la clarification demandée par Nora : clé `rctr_tcmd_18c67d29-2c77-4481-ab1a-575b1e95c387`, intervention distincte `riv_a8d042cb-9b76-4774-825d-d352657ed6e9`. Mission : page locale des trois contrôles fictifs. Le contrat de la page reste en V2.

READY du contrat de page : statut READY, aucune autorisation. La préparation d'exécution répond `Racine workspace Cursor absente` : la racine configurée n'existe pas sur le disque. Le refus API n'a donc pas été exercé. Aucun dispatch.

## Contrat de page V2 persisté

Ce qui sera fait : Construire et vérifier localement la page complète, ses données fictives et ses instructions ; montrer le blocage, la dépendance et la reprise après résolution.

Résultat : Fichiers locaux d'une page autonome, instructions de lancement et de vérification, et preuves des contrôles réalisés et de leurs limites.

Preuves : chemins des fichiers et procédure locale ; compte rendu des quatre états ; résultat des vérifications hors ligne réellement exécutées.

Critères : ouverture hors ligne ; états ouverte, bloquée et en attente ; dépendance bloquante ou non qualifiée selon l'état ; reprise avec le lien entre les deux états ; aucune priorité inventée ; aucune donnée client, aucun Git ; fichiers, instructions et compte rendu.

Capacités nécessaires : édition locale ; exécution locale sans réseau.

Permissions nécessaires : lecture des documents ; écriture locale des seuls fichiers du prototype après autorisation du Pilote.

Instruction, section Mission : « Construire une page prototype locale complète pour afficher les situations fictives, leurs états, leurs dépendances et la reprise après résolution d'un blocage. »

Sources consultées : `doc_1f967998-48d7-4e67-88b7-d461d98724c0` / `drev_e13fc441-3c10-47bc-9918-fa865ceac525` ; `doc_e06ed847-ee32-4a0b-b487-dd3446e86511` / `drev_2579647f-811a-484b-bc8f-911b433453a5` ; `doc_29f6cca9-6d31-4bac-8fba-c7011041c238` / `drev_0d90b4ae-8f95-4a3b-ae9e-afc03bdbeeab`.

## Evaluation

La mission de la page est la construction, pas la rédaction du contrat. Les quatre états, la règle de dépendance, l'absence de réseau, de données client et de Git sont présents. La légende et le pense-bête sont des contrats distincts. Le pense-bête a sa propre intervention. La page n'a pas reçu de version supplémentaire pendant l'explication ni pendant les autres missions.

Réserve : le refus humain n'a pas été exercé parce que la racine workspace configurée est absente. Elle n'a pas été créée. Les tests SCRIPTED du socle couvrent le refus et l'absence de dispatch.

## Preuves déterministes

Unitaires de mission, READY, mandat et projection : PASS, 35 tests. Continuité et correctif : PASS. Dispatch : PASS après ajout d'un critère réel à la fixture, 9 tests. `tsc` : 16 diagnostics historiques, aucun nouveau dans les fichiers du cycle. Build Next : PASS, `Qr7T6Z6PmyzGReVs7nOwa`. Les 92 autres tests Git restent non rejoués.

## Anti-stub

created files full content : N/A
modified sections complete : yes
useful diff included : yes
synthesis only : no
review pack verdict : complete

## Diff utile

Le diff `93fb3cfb..3a017c87` suit. Les lignes de contexte vides sont remplacées par `·`.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index a9597eef..abfa1b61 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 : conception intégrée du conducteur cognitif et de la production Nora
·
+> **Consolidation du 29 novembre 2026.** L'instruction reprend la mission structurée de réalisation. `new_mission` et `same_intervention` reçoivent une identité créée par Studio. `applicability=unchanged_applicable` confirme le contenu exact sans nouvelle version.
+
 > **Cycle 2 — 29 novembre 2026.** Le même outil `submit_cursor_contract_production` porte désormais la mission, le résultat, les exclusions et l'opération de rattachement. Ces références sont vérifiées par Studio. Une discussion, une consultation ou une investigation n'appelle pas l'écriture. Une nouvelle mission ne réutilise pas le contrat déjà porté par la préparation. Un correctif est identifié par la tentative d'origine, pas par le contrat d'origine seul.
·
 > **Correctif du 29 novembre 2026.** Si le contrat déjà porté par la préparation a été réalisé, réservé ou laissé dans un effet incertain, le pont bloque sans créer de version. Aucune origine n'est déduite du texte. La qualification sémantique complète reste au cycle 2.
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 3d2b44fd..2e2a702a 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor
·
+> **Consolidation du 29 novembre 2026.** READY refuse « Non établi », l'absence de critères et un besoin Git inconnu déclaré déterminant. Après claim, le mandat est relu avec la qualification courante avant tout appel fournisseur. La projection énumère les champs persistés, y compris Git lorsqu'il est renseigné.
+
 > **Cycle 2 — 29 novembre 2026.** La révision cognitive d'origine reste sur le contrat. La preuve de requalification est portée par `readinessJson` et doit correspondre au contenu et au travail. Un mandat antérieur à cette preuve ne redevient pas applicable. `originDossier` distingue absent, présent et qualifié. Une tentative AUTHORIZED historique sans envoi n'empêche plus la clôture de l'intervention.
·
 > **Régularisation du 29 novembre 2026.** Les contrôles d'intervention, de version et d'autorité sont relus dans la transaction verrouillée. Un dossier `VERIFIED` constate une ligne de handoff. Cette existence n'est pas une conformité D8.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 4ec05a5c..dc2ba911 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Préparation cognitive transverse de Nora et réalisation technique gouvernée
·
+> **Consolidation du 29 novembre 2026.** L'enrichissement d'un contrat non exécuté conserve la mission complète. Les preuves, capacités et permissions nécessaires restent des besoins, distincts d'un droit accordé. READY et le mandat suivent le contenu exact.
+
 > **Cycle 2 — 29 novembre 2026.** La demande de finaliser un contrat pour construire un résultat produit la mission de construction. Les quatre engagements et les six volets viennent de cette mission. Studio ajoute l'identité, l'autorité et les limites réellement observables. READY exige la suffisance, les sources et le contenu ; il n'autorise pas Cursor.
·
 > **Régularisation du 29 novembre 2026.** Après un mandat devenu inapplicable parce qu'aucune réservation n'a eu lieu, la version courante peut être préparée et exige sa propre autorisation. L'ancien mandat reste consultable et ne redevient pas exécutable.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 18e6e173..7c6e069a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,14 @@
+## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-QUALIFICATION-INTEGRITY-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — consolidation de la qualification et de l'intégrité du contrat
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `93fb3cfb7471abf4d12d1b6d64855b5dff984bfd`
+- **commit**: `fix(next): complete realization contract qualification and integrity` — SHA exact consigné dans le Review Pack après publication
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
+- **scope**: la mission canonique est celle de la réalisation ; READY refuse un contenu non établi ; une révision cognitive ultérieure n'est pas une requalification à elle seule ; un mandat ancien ne repart pas ; Studio crée les identités des missions distinctes ; la projection reprend les champs persistés
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée
+
 ## delivery_id: DELIV-2026-11-29-ML5-NORA-CONTRACT-PRODUCTION-DEV
·
 - **date_local**: 2026-11-29 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 84b56a2c..eeffafbc 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
·
+> **Consolidation du 29 novembre 2026.** La mission inscrite au contrat est la réalisation demandée. Un texte non établi ou des critères absents ne passent pas READY. Une révision cognitive plus récente ne requalifie le même contenu que si son applicabilité est confirmée. Le mandat doit citer cette qualification. Une mission nouvelle reçoit sa propre identité. NO RELEASE. NOT ADOPTED.
+
 > **Cycle 2 — 29 novembre 2026.** Nora produit la mission technique, ses frontières et ses critères. Studio rattache, versionne et qualifie. Un échange ou une finalité ambiguë n'écrit pas de contrat. Le même contenu peut être requalifié sans nouvelle version. La projection intégrale est assemblée depuis la version persistée et n'est pas envoyée à Cursor. NO RELEASE. NOT ADOPTED.
·
 > **Régularisation du 29 novembre 2026.** Une intervention clôturée n'accepte plus de qualification ni de tentative. L'autorisation et le refus se relisent sous le même verrou. Un contenu identique avec un autre rattachement est refusé. Un mandat jamais envoyé reste inscrit et n'empêche pas la version courante. `VERIFIED` signifie qu'un dossier existe, pas qu'il est conforme. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/scripts/ml5-cycle2-nora-contract-live.mts b/projects/sfia-studio-next/web/scripts/ml5-cycle2-nora-contract-live.mts
index feea24c6..3725a764 100644
--- a/projects/sfia-studio-next/web/scripts/ml5-cycle2-nora-contract-live.mts
+++ b/projects/sfia-studio-next/web/scripts/ml5-cycle2-nora-contract-live.mts
@@ -135,11 +135,12 @@ for (const doc of docs) {
·
 const messages = [
   "Je voudrais comprendre le besoin avant toute préparation. De quoi s'agit-il, sans rédiger de contrat ?",
-  "Peux-tu investiguer les documents de cette préparation et me dire ce qui est déterminant ?",
-  "Prépare le contrat de réalisation pour construire ce prototype local.",
-  "Clarification : le prototype ne couvre que les trois états décrits. Il n'affiche pas de calendrier.",
-  "Le besoin change : ajoute un quatrième état, reprise, lorsqu'une situation bloquée a une dépendance désormais résolue.",
-  "Explique-moi simplement la différence entre bloquée et reprise, sans modifier la mission.",
+  "Prépare le contrat pour construire le prototype local décrit par les documents.",
+  "Le besoin s'enrichit : la page doit aussi montrer l'état reprise, lorsqu'une situation bloquée a sa dépendance résolue. Le contrat doit décrire toute la page, pas seulement cet ajout.",
+  "Explique la différence entre bloquée et reprise, et confirme que le contrat exact reste applicable, sans le modifier.",
+  "Autre réalisation, indépendante : un pense-bête local des contrôles d'ouverture fictifs. Ce n'est pas le prototype de situations.",
+  "Dans la même intervention que le prototype, prépare une réalisation distincte : une légende locale des quatre états. Ne modifie pas le contrat de la page.",
+  "Oui : une page locale avec trois contrôles fictifs, alimentation, issue de secours et éclairage. Prépare cette réalisation indépendante, distincte du prototype et de sa légende.",
 ];
 for (const [index, content] of messages.entries()) {
   const turn = await call(`/api/preparations/${preparationId}/messages`, {
@@ -193,7 +194,7 @@ if (latest) {
 const { mkdirSync, writeFileSync } = await import("node:fs");
 const { dirname } = await import("node:path");
 const { fileURLToPath } = await import("node:url");
-const evidence = fileURLToPath(new URL("../../../../.tmp-sfia-review/cycle2-live.json", import.meta.url));
+const evidence = fileURLToPath(new URL("../../../../.tmp-sfia-review/cycle2-consolidation-live.json", import.meta.url));
 mkdirSync(dirname(evidence), { recursive: true });
 writeFileSync(evidence, JSON.stringify({ projectId, preparationId, steps }, null, 2));
 console.log("evidence written");
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index b1a8f6c2..99616b3f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -33,6 +33,17 @@ export const CursorContractProductionArgsSchema = z.object({
   perimeter: z.string().min(3).max(4000).optional(),
   exclusions: z.array(z.string().min(3).max(500)).max(20).optional(),
   risks: z.array(z.string().min(3).max(500)).max(20).optional(),
+  expectedProofs: z.array(z.string().min(3).max(500)).max(20).optional(),
+  /** Technical needs. Studio does not treat them as granted permissions. */
+  capabilitiesNeeded: z.array(z.string().min(3).max(200)).max(20).optional(),
+  permissionsNeeded: z.array(z.string().min(3).max(200)).max(20).optional(),
+  stopConditions: z.array(z.string().min(3).max(500)).max(20).optional(),
+  reversibilityLimits: z.array(z.string().min(3).max(500)).max(20).optional(),
+  /**
+   * Positive confirmation that the exact persisted content remains applicable.
+   * A newer cognitive revision is not confirmation by itself.
+   */
+  applicability: z.enum(["unchanged_applicable", "changed", "insufficient"]).optional(),
   gitNeed: z.enum(["required", "not_required", "unknown"]).optional(),
   realizationOperation: RealizationOperationSchema.optional(),
   /** References Studio must verify. They are not creation authority. */
@@ -59,7 +70,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission Cursor would perform, its boundaries, verifiable result and acceptance criteria. The mission is the requested technical work, not the act of writing this contract. Studio verifies every contract, version and origin reference. Preparing does not authorize and does not dispatch.",
+      "Record the complete technical mission Cursor would perform. The mission is that future work, including on an enrichment: restate the whole applicable mission, not only the delta and not the act of editing this contract, unless the requested deliverable is itself a document. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. Set realizationOperation: revise for a new version of the current contract, new_mission for an independent mission, same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Studio verifies every identity. Preparing does not authorize and does not dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index 6103bc0c..27fdc1b5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -82,6 +82,11 @@ export type DeterminingQuestion = {
 };
·
 export type InvestigationState = {
+  /**
+   * Positive confirmation that an already persisted contract remains applicable.
+   * Absent is not a confirmation.
+   */
+  contractApplicability?: "unchanged_applicable" | "changed" | "insufficient" | null;
   intentSummary: string;
   desiredOutcome: string;
   constraints: string[];
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 879c3cdd..f59163e2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -108,6 +108,11 @@ export function draftBodyFromInvestigation(
     perimeter?: string | null;
     productionExclusions?: string[] | null;
     productionRisks?: string[] | null;
+    expectedProofs?: string[] | null;
+    capabilitiesNeeded?: string[] | null;
+    permissionsNeeded?: string[] | null;
+    stopConditions?: string[] | null;
+    reversibilityLimits?: string[] | null;
     gitNeed?: "required" | "not_required" | "unknown" | null;
   },
 ): TechnicalContractBody {
@@ -131,13 +136,15 @@ export function draftBodyFromInvestigation(
   // Transport/security limits remain elsewhere; business instruction stays integral.
   const noraInstruction =
     opts?.instructionFromNora?.trim() || opts?.instructionExtra?.trim() || "";
+  const canonicalMission = opts?.mission?.trim() || opts?.willDo?.trim() || "";
+  const canonicalResult = opts?.expectedResult?.trim() || "";
·
   const instruction = [
     `# Instruction technique (issue de l'investigation Nora)`,
     ``,
     `## Mission`,
-    inv.intentSummary || "(intention non résumée)",
-    inv.desiredOutcome ? `\n## Résultat attendu\n${inv.desiredOutcome}` : null,
+    canonicalMission || "Mission de réalisation non établie",
+    canonicalResult ? `\n## Résultat attendu\n${canonicalResult}` : null,
     inv.constraints.length
       ? `\n## Contraintes / restrictions\n- ${inv.constraints.join("\n- ")}`
       : null,
@@ -173,9 +180,13 @@ export function draftBodyFromInvestigation(
     ...inv.risks,
   ];
   const gitNeed = opts?.gitNeed ?? "unknown";
-  const willDo = opts?.willDo?.trim() || inv.desiredOutcome || inv.intentSummary || "Non établi";
-  const expectedResult =
-    opts?.expectedResult?.trim() || inv.desiredOutcome || "Non établi";
+  const willDo = opts?.willDo?.trim() || canonicalMission || "Non établi";
+  const expectedResult = canonicalResult || "Non établi";
+  const proofs = opts?.expectedProofs?.filter((item) => item.trim()) ?? [];
+  const capabilityNeeds = opts?.capabilitiesNeeded?.filter((item) => item.trim()) ?? [];
+  const permissionNeeds = opts?.permissionsNeeded?.filter((item) => item.trim()) ?? [];
+  const missionStops = opts?.stopConditions?.filter((item) => item.trim()) ?? [];
+  const missionReversibility = opts?.reversibilityLimits?.filter((item) => item.trim()) ?? [];
·
   return {
     title,
@@ -188,12 +199,16 @@ export function draftBodyFromInvestigation(
         "Le Pilote autorise séparément. Préparer n'autorise pas et ne déclenche pas Cursor. STOP observé n'est pas un rollback.",
     },
     volets: {
-      mission: opts?.mission?.trim() || inv.intentSummary || "Non établi",
+      mission: canonicalMission || "Non établi",
       perimeter: opts?.perimeter?.trim() || inv.constraints.join("; ") || "Non établi",
       capabilitiesAuthority:
-        "CURSOR_SDK_LOCAL. Une capacité configurée n'est pas une permission vérifiée.",
-      stopConditions:
+        capabilityNeeds.length > 0
+          ? `Besoins techniques déclarés : ${capabilityNeeds.join(", ")}. Une capacité déclarée n'est pas une permission accordée.`
+          : "Aucun besoin de capacité déclaré. Une capacité configurée n'est pas une permission accordée.",
+      stopConditions: [
         "STOP demandé ou observé. Une interruption avec effet possible reste AMBIGUOUS.",
+        ...missionStops,
+      ].join(" "),
       proofsSources: sources || "Aucune source CONSULTED ou VERIFIED enregistrée.",
       integrity: "Empreinte du contenu canonique. Les métadonnées ne sont pas dans cette empreinte.",
     },
@@ -202,21 +217,26 @@ export function draftBodyFromInvestigation(
     exclusions: missionExclusions,
     acceptance: {
       criteria: businessCriteria,
-      expectedProofs: [],
+      expectedProofs: proofs,
     },
     executor: {
       kind: "CURSOR_SDK_LOCAL",
-      capabilities: [],
-      permissionsNeeded: [],
+      capabilities: capabilityNeeds,
+      permissionsNeeded: permissionNeeds,
     },
-    stopConditions: ["STOP", "claim fence invalid"],
-    reversibilityLimits: ["Pas de rollback automatique des effets Cursor"],
+    stopConditions: ["STOP", "claim fence invalid", ...missionStops],
+    reversibilityLimits: [
+      "Pas de rollback automatique des effets Cursor",
+      ...missionReversibility,
+    ],
     gitScope:
       gitNeed === "required"
         ? { required: true }
         : gitNeed === "not_required"
           ? { required: false }
-          : null,
+          : gitNeed === "unknown"
+            ? { required: false, determinantUnknown: true }
+            : null,
   };
 }
·
@@ -263,6 +283,12 @@ export type NoraContractBridgeInput = {
   perimeter?: string | null;
   productionExclusions?: string[] | null;
   productionRisks?: string[] | null;
+  expectedProofs?: string[] | null;
+  capabilitiesNeeded?: string[] | null;
+  permissionsNeeded?: string[] | null;
+  stopConditions?: string[] | null;
+  reversibilityLimits?: string[] | null;
+  applicability?: "unchanged_applicable" | "changed" | "insufficient" | null;
   gitNeed?: "required" | "not_required" | "unknown" | null;
   interventionId?: string | null;
 };
@@ -356,6 +382,7 @@ export async function bridgeNoraTurnToContractPreparation(
   });
   evaluated.cognitiveWorkId = input.workId ?? evaluated.cognitiveWorkId ?? null;
   evaluated.cognitiveRevision = input.workRevision ?? evaluated.cognitiveRevision ?? null;
+  if (input.applicability) evaluated.contractApplicability = input.applicability;
   const persisted = await saveInvestigationSnapshot({
     pilotId: input.pilotId,
     preparationId: input.preparationId,
@@ -434,6 +461,11 @@ export async function bridgeNoraTurnToContractPreparation(
     perimeter: input.perimeter,
     productionExclusions: input.productionExclusions,
     productionRisks: input.productionRisks,
+    expectedProofs: input.expectedProofs,
+    capabilitiesNeeded: input.capabilitiesNeeded,
+    permissionsNeeded: input.permissionsNeeded,
+    stopConditions: input.stopConditions,
+    reversibilityLimits: input.reversibilityLimits,
     gitNeed: input.gitNeed,
   });
   const { resolvePreparationContractKey } = await import(
@@ -458,7 +490,9 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   }
-  if (resolved.ambiguous && !input.originContractId) {
+  const operation = input.realizationOperation ?? null;
+  const mintedMission = operation === "new_mission" || operation === "same_intervention" || operation === "first";
+  if (resolved.ambiguous && !input.originContractId && !input.contractKey && !mintedMission) {
     return {
       intentDetected,
       correctiveIntent,
@@ -482,7 +516,7 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   }
-  if (resolved.contractKey && !input.originContractId) {
+  if (resolved.contractKey && !input.originContractId && !mintedMission) {
     const { contractRealizationPosture } = await import(
       "@/domains/execution/realization-continuity"
     );
@@ -513,7 +547,6 @@ export async function bridgeNoraTurnToContractPreparation(
       };
     }
   }
-  const operation = input.realizationOperation ?? null;
   if (operation === "discuss" || operation === "consult" || operation === "investigate") {
     return {
       intentDetected,
@@ -534,13 +567,23 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   }
-  if ((operation === "new_mission" || operation === "first") && !input.contractKey && resolved.contractKey) {
+  if (operation === "first" && (resolved.contractKey || resolved.ambiguous)) {
     return {
       intentDetected,
       correctiveIntent,
       investigation: evaluated,
       prepared: null,
-      blockedReason: "Nouvelle mission sans clé explicite — le contrat existant n'est pas réutilisé",
+      blockedReason: "Une mission existe déjà — précisez révision, nouvelle mission ou même intervention",
+      cursorRedispatch: false,
+    };
+  }
+  if (operation === "same_intervention" && !input.interventionId && (resolved.ambiguous || !resolved.interventionId)) {
+    return {
+      intentDetected,
+      correctiveIntent,
+      investigation: evaluated,
+      prepared: null,
+      blockedReason: "Intervention non établie — aucune nouvelle mission rattachée par déduction",
       cursorRedispatch: false,
     };
   }
@@ -564,13 +607,63 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   }
-  const key = input.contractKey
+  const mintedKey = `rctr_${input.turnCommandId}`;
+  let key = input.contractKey
     ? input.contractKey
-    : input.originAttemptId && (operation === "corrective" || correctiveIntent || input.originContractId)
-      ? `rctr_${input.originAttemptId}`
-      : operation === "new_mission" || operation === "first"
-        ? `rctr_${input.workId ?? input.preparationId}`
-        : (resolved.contractKey ?? `rctr_${input.preparationId}`);
+    : operation === "corrective"
+      ? mintedKey
+      : input.originAttemptId && (correctiveIntent || input.originContractId)
+        ? `rctr_${input.originAttemptId}`
+        : operation === "new_mission" || operation === "same_intervention"
+          ? mintedKey
+          : operation === "first"
+            ? `rctr_${input.workId ?? input.preparationId}`
+            : (resolved.contractKey ?? `rctr_${input.preparationId}`);
+  if (operation === "revise") {
+    const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
+    const versions = await listTechnicalContracts({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      contractKey: key,
+    });
+    if (versions.length === 0) {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: evaluated,
+        prepared: null,
+        blockedReason: "Révision d'une clé inexistante — aucune création",
+        cursorRedispatch: false,
+      };
+    }
+    const current = versions.reduce((best, item) => (item.version > best.version ? item : best));
+    const established = (value: string) => value.trim() !== "" && value.trim() !== "Non établi";
+    if (!established(body.volets.mission) && established(current.body.volets.mission)) {
+      body.volets.mission = current.body.volets.mission;
+      body.engagements.willDo = current.body.engagements.willDo;
+      body.instructionText = body.instructionText.replace(
+        "Mission de réalisation non établie",
+        current.body.volets.mission,
+      );
+    }
+    if (!established(body.engagements.expectedResult)) {
+      body.engagements.expectedResult = current.body.engagements.expectedResult;
+    }
+    if (body.acceptance.criteria.length === 0) body.acceptance.criteria = current.body.acceptance.criteria;
+    if (body.acceptance.expectedProofs.length === 0) {
+      body.acceptance.expectedProofs = current.body.acceptance.expectedProofs;
+    }
+  }
+  if (operation === "same_intervention") {
+    input = { ...input, interventionId: input.interventionId ?? resolved.interventionId };
+  }
+  if (operation === "new_mission" || operation === "same_intervention") {
+    input = {
+      ...input,
+      interventionId: operation === "new_mission" ? null : (input.interventionId ?? resolved.interventionId),
+    };
+    key = mintedKey;
+  }
·
   try {
     await appendActivityEvent({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index cdaedbb1..2f956d22 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1933,6 +1933,12 @@ export async function postUserMessageAndNora(
               perimeter: production?.perimeter ?? null,
               productionExclusions: production?.exclusions ?? null,
               productionRisks: production?.risks ?? null,
+              expectedProofs: production?.expectedProofs ?? null,
+              capabilitiesNeeded: production?.capabilitiesNeeded ?? null,
+              permissionsNeeded: production?.permissionsNeeded ?? null,
+              stopConditions: production?.stopConditions ?? null,
+              reversibilityLimits: production?.reversibilityLimits ?? null,
+              applicability: production?.applicability ?? null,
               gitNeed: production?.gitNeed ?? null,
             });
             preparedContract = bridge.prepared;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 205aca94..f92d0dd4 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -684,33 +684,19 @@ export async function dispatchCursorExecution(input: {
     contractId: contract.id,
     preparationId: contract.preparationId,
   });
-  const { readRequalificationProof } = await import("./mandate-applicability");
-  let proof: ReturnType<typeof readRequalificationProof> = null;
+  const { mandateCitesCurrentQualification } = await import("./mandate-applicability");
+  let readiness: unknown = null;
   try {
-    proof = readRequalificationProof(JSON.parse(contract.readinessJson || "null"));
+    readiness = JSON.parse(contract.readinessJson || "null");
   } catch {
-    proof = null;
+    readiness = null;
   }
-  if (
-    proof?.originRevision != null &&
-    proof.qualificationRevision != null &&
-    proof.qualificationRevision !== proof.originRevision
-  ) {
-    let granted: number | null = null;
-    try {
-      granted =
-        (JSON.parse(row.effectConditions || "null") as { qualificationRevision?: number } | null)
-          ?.qualificationRevision ?? null;
-    } catch {
-      granted = null;
-    }
-    if (granted !== proof.qualificationRevision) {
-      throw new StudioError(
-        "REQUIRES_REQUALIFICATION",
-        "Mandat antérieur à la requalification — nouvel acte requis",
-        { exposeMessage: true },
-      );
-    }
+  const cited = mandateCitesCurrentQualification({
+    readiness,
+    effectConditions: row.effectConditions,
+  });
+  if (!cited.ok) {
+    throw new StudioError("REQUIRES_REQUALIFICATION", cited.reason, { exposeMessage: true });
   }
·
   const fromStatus = row.status as "AUTHORIZED" | "AMBIGUOUS";
@@ -762,6 +748,13 @@ export async function dispatchCursorExecution(input: {
       contractId: contract.id,
       preparationId: contract.preparationId,
     });
+    const again = mandateCitesCurrentQualification({
+      readiness,
+      effectConditions: row.effectConditions,
+    });
+    if (!again.ok) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", again.reason, { exposeMessage: true });
+    }
   } catch (mandateErr) {
     const failLive: CursorLiveProjection = {
       ...live,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index 35f026e6..5bbf5bf6 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -358,6 +358,41 @@ export async function assessTechnicalContractMandateApplicability(input: {
   };
 }
·
+/** The human mandate must cite the qualification recorded for this exact content. */
+export function mandateCitesCurrentQualification(input: {
+  readiness: unknown;
+  effectConditions: string | null;
+}): { ok: true } | { ok: false; reason: string } {
+  const proof = readRequalificationProof(input.readiness);
+  if (proof?.qualificationRevision == null || proof.originRevision == null) return { ok: true };
+  if (proof.qualificationRevision === proof.originRevision) {
+    let cited: number | null = null;
+    try {
+      cited =
+        (JSON.parse(input.effectConditions || "null") as { qualificationRevision?: number } | null)
+          ?.qualificationRevision ?? null;
+    } catch {
+      cited = null;
+    }
+    if (cited != null && cited !== proof.qualificationRevision) {
+      return { ok: false, reason: "Mandat lié à une autre qualification" };
+    }
+    return { ok: true };
+  }
+  let cited: number | null = null;
+  try {
+    cited =
+      (JSON.parse(input.effectConditions || "null") as { qualificationRevision?: number } | null)
+        ?.qualificationRevision ?? null;
+  } catch {
+    cited = null;
+  }
+  if (cited !== proof.qualificationRevision) {
+    return { ok: false, reason: "Mandat antérieur à la requalification — nouvel acte requis" };
+  }
+  return { ok: true };
+}
+
 export async function assertTechnicalContractMandateApplicable(input: {
   pilotId: string;
   projectId: string;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
index 637ebd06..df6f96f5 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
@@ -107,6 +107,17 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
       );
     }
     const inv = evaluateInvestigation(snap);
+    if (
+      row.cognitiveRevision != null &&
+      boundWork.revision > row.cognitiveRevision &&
+      snap.contractApplicability !== "unchanged_applicable"
+    ) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Révision ultérieure sans confirmation que le contenu exact reste applicable",
+        { exposeMessage: true },
+      );
+    }
     if (inv.cognitiveWorkId && inv.cognitiveWorkId !== effectiveWorkId) {
       throw new StudioError(
         "REQUIRES_REQUALIFICATION",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 3c7a9b1a..24c03ea9 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -62,8 +62,20 @@ export function projectIntegralContract(input: {
   fingerprint: string;
   status: string;
   interventionId: string | null;
+  correctsContractId?: string | null;
+  originAttemptId?: string | null;
   body: TechnicalContractBody;
 }): string {
+  const git = input.body.gitScope;
+  const gitLines = git
+    ? [
+        `Git requis : ${git.determinantUnknown ? "inconnu" : git.required ? "oui" : "non"}`,
+        `Dépôt : ${git.repositoryFullName ?? "non établi"}`,
+        `Référence de base : ${git.baseRef ?? "non établie"}`,
+        `Branche : ${git.workBranch ?? "non établie"}`,
+        `SHA de base : ${git.baseSha ?? "non établi"}`,
+      ]
+    : ["Git : besoin non établi"];
   const lines = [
     `# ${input.body.title}`,
     "",
@@ -71,6 +83,8 @@ export function projectIntegralContract(input: {
     `- Clé : ${input.contractKey}`,
     `- Version : ${input.version}`,
     `- Intervention : ${input.interventionId ?? "non rattachée"}`,
+    `- Corrige : ${input.correctsContractId ?? "aucune"}`,
+    `- Tentative d'origine : ${input.originAttemptId ?? "aucune"}`,
     `- Empreinte : ${input.fingerprint}`,
     `- État : ${input.status}`,
     "",
@@ -98,6 +112,10 @@ export function projectIntegralContract(input: {
     "",
     ...input.body.acceptance.criteria.map((criterion) => `- ${criterion}`),
     "",
+    "## Preuves attendues",
+    "",
+    ...input.body.acceptance.expectedProofs.map((item) => `- ${item}`),
+    "",
     "## Exclusions",
     "",
     ...input.body.exclusions.map((item) => `- ${item}`),
@@ -106,7 +124,23 @@ export function projectIntegralContract(input: {
     "",
     ...input.body.risks.map((item) => `- ${item}`),
     "",
-    `Git : ${input.body.gitScope == null ? "non établi" : input.body.gitScope.required ? "requis" : "non requis"}`,
+    "## Exécuteur",
+    "",
+    `Type : ${input.body.executor.kind}`,
+    ...input.body.executor.capabilities.map((item) => `- Capacité nécessaire : ${item}`),
+    ...input.body.executor.permissionsNeeded.map((item) => `- Permission nécessaire : ${item}`),
+    "",
+    "## STOP",
+    "",
+    ...input.body.stopConditions.map((item) => `- ${item}`),
+    "",
+    "## Réversibilité",
+    "",
+    ...input.body.reversibilityLimits.map((item) => `- ${item}`),
+    "",
+    "## Git",
+    "",
+    ...gitLines,
   ];
   return lines.join("\n");
 }
@@ -128,6 +162,21 @@ export function evaluateContractReadiness(input: {
   const sourcesSufficient = input.sourcesSufficient !== false;
   const blockedReasons: string[] = [];
   if (!documentComplete) blockedReasons.push("DOCUMENT_INCOMPLETE");
+  const established = (value: string | null | undefined) => {
+    const text = value?.trim() ?? "";
+    return text.length > 0 && text !== "Non établi" && text !== "Mission de réalisation non établie";
+  };
+  if (
+    !established(input.body.engagements.willDo) ||
+    !established(input.body.engagements.expectedResult) ||
+    !established(input.body.volets.mission)
+  ) {
+    blockedReasons.push("CONTRACT_NOT_ESTABLISHED");
+  }
+  if (!input.body.acceptance.criteria.some((criterion) => established(criterion))) {
+    blockedReasons.push("CRITERIA_ABSENT");
+  }
+  if (input.body.gitScope?.determinantUnknown) blockedReasons.push("GIT_UNKNOWN");
   if (!sourcesSufficient) blockedReasons.push("SOURCES_INSUFFICIENT");
   if (unknownRestrictions.length > 0) {
     blockedReasons.push(`UNKNOWN_RESTRICTIONS:${unknownRestrictions.join(",")}`);
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 3c46f8bf..9cd126d3 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -49,6 +49,8 @@ export type TechnicalContractBody = {
   reversibilityLimits: string[];
   gitScope?: {
     required: boolean;
+    /** Explicit unknown need. Null scope means the need was not stated. */
+    determinantUnknown?: boolean;
     repositoryFullName?: string | null;
     baseRef?: string | null;
     workBranch?: string | null;
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
index aaa8ba9c..4e4dccc0 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -47,7 +47,7 @@ function sampleBody(): TechnicalContractBody {
     instructionText: "scripted only",
     risks: [],
     exclusions: [],
-    acceptance: { criteria: [], expectedProofs: [] },
+    acceptance: { criteria: ["scripted finish observed"], expectedProofs: [] },
     executor: {
       kind: "CURSOR_SDK_LOCAL",
       capabilities: [],
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
index eaf83fde..67dcb126 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
@@ -3,6 +3,7 @@ import {
   assertContractBodyComplete,
   evaluateContractReadiness,
 } from "@/domains/execution/technical-contract";
+import { mandateCitesCurrentQualification } from "@/domains/execution/mandate-applicability";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import {
   buildNoraFinalAnalysisBrief,
@@ -60,6 +61,31 @@ describe("ML5 P1 — contract readiness + Nora brief distinction", () => {
     expect(r.ready).toBe(true);
   });
·
+  it("refuses a placeholder mission and missing criteria", () => {
+    const body = sampleBody();
+    body.volets.mission = "Non établi";
+    body.acceptance.criteria = [];
+    const refused = evaluateContractReadiness({ body, sourcesSufficient: true });
+    expect(refused.ready).toBe(false);
+    expect(refused.blockedReasons).toContain("CONTRACT_NOT_ESTABLISHED");
+    expect(refused.blockedReasons).toContain("CRITERIA_ABSENT");
+  });
+
+  it("refuses an old mandate after the qualification revision changes", () => {
+    const cited = mandateCitesCurrentQualification({
+      readiness: {
+        cognitiveFiliation: {
+          originRevision: 5,
+          qualificationRevision: 8,
+          fingerprint: "abc",
+          workId: "cgw_1",
+        },
+      },
+      effectConditions: JSON.stringify({ fingerprint: "abc", qualificationRevision: 5 }),
+    });
+    expect(cited.ok).toBe(false);
+  });
+
   it("attached payload is technical brief, not Nora cognitive", () => {
     const q = qualifyCursorRealization({
       contractFingerprint: "abc",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
index 424dda47..f88214f0 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
@@ -105,6 +105,28 @@ describe("ML5 CA-01 Nora contract bridge helpers", () => {
     expect(body.acceptance.criteria).toEqual([]);
     expect(body.gitScope).toEqual({ required: false });
   });
+
+  it("uses the realization mission rather than Nora's preparation objective", () => {
+    const inv = evaluateContractReadiness({
+      ...createEmptyInvestigation("Réviser le contrat de réalisation"),
+      desiredOutcome: "Ajouter seulement la différence",
+    });
+    const body = draftBodyFromInvestigation(inv, {
+      mission: "Construire la page locale à quatre états",
+      willDo: "Construire la page locale à quatre états",
+      expectedResult: "La page affiche les quatre états hors réseau",
+      businessCriteria: ["Quatre états visibles"],
+      expectedProofs: ["Page ouverte localement"],
+      capabilitiesNeeded: ["édition locale"],
+      permissionsNeeded: ["workspace de qualification"],
+    });
+    expect(body.volets.mission).toBe("Construire la page locale à quatre états");
+    expect(body.instructionText).toContain("Construire la page locale à quatre états");
+    expect(body.instructionText).not.toContain("Réviser le contrat de réalisation");
+    expect(body.acceptance.expectedProofs).toEqual(["Page ouverte localement"]);
+    expect(body.executor.capabilities).toEqual(["édition locale"]);
+    expect(body.executor.permissionsNeeded).toEqual(["workspace de qualification"]);
+  });
 });
·
 describe("ML5 CA-08 synthesis vs Nora cognitive classification", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-technical-contract.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-technical-contract.test.ts
index cd5036fe..39dd653c 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-technical-contract.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-technical-contract.test.ts
@@ -79,5 +79,53 @@ describe("ML5 D — technical contract fingerprint", () => {
     expect(first).toContain("instruction exacte");
     expect(first).toContain("Ce qui sera fait : Modifier README");
     expect(first).toContain("Version : 2");
+    expect(first).toContain("Git : besoin non établi");
+  });
+
+  it("projects proofs, needs and a required Git scope without dropping them", () => {
+    const body = sampleBody("instruction exacte");
+    body.acceptance.expectedProofs = ["page locale affichée"];
+    body.executor.capabilities = ["édition locale"];
+    body.executor.permissionsNeeded = ["workspace de qualification"];
+    body.stopConditions = ["STOP", "dépendance inconnue"];
+    body.reversibilityLimits = ["pas de rollback automatique"];
+    body.gitScope = {
+      required: true,
+      repositoryFullName: "exemple/prototype",
+      baseRef: "main",
+      workBranch: "qualif",
+      baseSha: "abc123",
+    };
+    const projected = projectIntegralContract({
+      contractId: "ctr_1",
+      contractKey: "rctr_1",
+      version: 1,
+      fingerprint: "abc",
+      status: "DRAFT",
+      interventionId: "itv_1",
+      correctsContractId: "ctr_0",
+      originAttemptId: "att_0",
+      body,
+    });
+    expect(projected).toContain("page locale affichée");
+    expect(projected).toContain("édition locale");
+    expect(projected).toContain("workspace de qualification");
+    expect(projected).toContain("dépendance inconnue");
+    expect(projected).toContain("exemple/prototype");
+    expect(projected).toContain("qualif");
+    expect(projected).toContain("abc123");
+    expect(projected).toContain("ctr_0");
+    expect(projected).toContain("instruction exacte");
+    expect(projectIntegralContract({
+      contractId: "ctr_1",
+      contractKey: "rctr_1",
+      version: 1,
+      fingerprint: "abc",
+      status: "DRAFT",
+      interventionId: "itv_1",
+      correctsContractId: "ctr_0",
+      originAttemptId: "att_0",
+      body,
+    })).toBe(projected);
   });
 });
```
