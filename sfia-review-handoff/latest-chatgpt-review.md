# Review Pack FULL — N07 cycle 1, autonomie de consultation

Date et heure : 2026-12-13 09:55 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : EVOL
Méthode : SFIA v2.6
Périmètre : cycle 1 de N07 seulement. Pas de bilan persisté. Pas de cycle 2.

## Git Truth

Dépôt : mcleland147/sfia-workspace
Workspace : /Users/morris/Projects/sfia-wt-next-governed-realization
Baseline : main 3532536d2a224611e99ea77f83d17d3880c1f7ca
Branche créée : feat/next-realization-bilan
HEAD initial : 3532536d2a224611e99ea77f83d17d3880c1f7ca
HEAD final local et distant : f0d4342bac19dc9d2350971d13b381fdf45181e8
Avance sur main : 1 commit, 0 de retard.
Arbre web : 0d95351cb47d01fb8bb0dae064c920cb75e1a678
Commit : feat(next): open autonomous consultation inside the existing envelope
15 fichiers, +664 / -22.
Dossier V0.13 lu à docs/next-realization-bilan c7b1e76f31f733a8503f1a7bf7515109dd8e0bf6, blob 080005b47a45807fa921ff051931cc6896834a0e. Non mergé.
Au départ, le worktree servait fe90fc85, ancêtre de main. Le web de fe90fc85 et de main était identique : 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb. Aucune modification produit locale. Seul .tmp-sfia-review/ était non suivi.
feat/next-realization-bilan n'existait ni en local ni en distant avant ce cycle.

## Sources

Dossier V0.13, §§2.4, 2.5, 5.1, 5.2, 5.4 et 6.
Politiques ENV-01 et versioning aux blobs 5d5fa3e50b10060bf9161bac5d22e6650819c477 et 8bc93e0fafac0f981c446e978a37f5f93d183875, présentes sur la baseline.
Code lu : realization-discovery-tools, nora-adapter (budget et outils), cognitive-policy, decisions/service listDecisionJournal, divergence-assist, pilotage/nora-context, pilotage/service getPilotageProjection, text-read-window, d4 et d8 charge.

## Choix

KEEP : enveloppe initiale 300 000, page 64 000, plafonds d'appels, tours SDK, tokens 1M/2M, réserve, continuation post-persistance sans outil d'écriture, contexte court des décisions applicables.
ADAPT : la découverte ne demande plus au Pilote de nommer une tentative quand plusieurs existent. La consommation vaut plafond initial plus extensions moins le reste. Une lecture de réalisation réserve les caractères avant l'attente, pour ne pas réécrire le solde d'une autre lecture.
CREATE : list_project_decisions, read_project_decision, read_project_trajectory, request_consultation_extension.
RETIRE : aucune. Le moteur D8 historique et le contrôle formel du handoff restent.

L'extension accorde exactement la quantité demandée, au plus une page de 64 000 caractères, pour une source et un offset non déjà étendus, au plus 8 pages distinctes. Ce n'est pas une nouvelle enveloppe de 300 000, ni un plafond à 600 000. La même page est refusée. Le bilan canonique n'est pas lu : sa persistance appartient au cycle 2.

## Quality DEV

Branche publiée : feat/next-realization-bilan
URL : https://github.com/mcleland147/sfia-workspace/tree/f0d4342bac19dc9d2350971d13b381fdf45181e8
SHA local et distant : f0d4342bac19dc9d2350971d13b381fdf45181e8
Arbre web : 0d95351cb47d01fb8bb0dae064c920cb75e1a678
Build de production isolé, mêmes sources web : BUILD_ID qFxs9bW1Z_DDVbKeQ7S3R. Il n'est pas le processus servi.
Runtime servi : next dev, 127.0.0.1:3100, PID 64071, cwd du worktree web de cette branche. /login répond 200. Le processus n'a pas été redémarré. Il compile les sources du worktree, désormais au SHA publié.
Version : 0.0.0-dev. NO RELEASE. Schéma 032_human_expression_anchor, non migré.
RECETTE inchangée : port 3200, PID 43309, SHA fe90fc85, BUILD_ID CFfpaMBzm6E9HZ0O0Z2fd.

## Tests

16 fichiers, 183 tests PASS.
consultation-autonomy, nora-continuity-finalization, cognitive-policy, contract-read-tools, text-read-window, ml5-c12-d8-evidence-read, ml5-provider-emission-frontier, ml5-cognitive-envelope-and-continuity, concurrent-cognitive-admission, cognitive-resource-guard, cognitive-mission, cognitive-conduct-boundaries, independent-cognitive-delegation, ml5-integral-transmission, ml5-restitution-obligations, governed-realization-remediation.
next build : PASS, typecheck et lint du produit. Diagnostics TypeScript globaux : différentiel NOT RUN. Les erreurs de tests signalées au cycle précédent ne sont pas rouvertes.

## Critères

AC-01 : le budget créé reste 300 000, sans extension automatique. PASS déterministe.
AC-02 : après épuisement, une extension de 1 000 caractères puis sa consommation donnent 301 000. Le mécanisme est prouvé. Une investigation réelle au-delà de 300 000 dans le Runner : NOT RUN.
AC-03 : la consommation ne baisse pas quand le reste augmente par une extension. PASS.
AC-04 : deux réserves successives sur le même solde ne s'écrasent pas. La course réelle Nora / spécialiste pendant une attente : NOT RUN. La réaffectation après coup du solde de découverte est retirée.
AC-05 : la liste ne dit plus que seul le Pilote choisit. L'outil est dans la politique opérationnelle. Une lecture PostgreSQL de deux tentatives par cet appel : NOT RUN.
AC-06 : l'index d'une décision SUPERSEDED ne contient pas son texte et n'est pas marqué applicable. La lecture PostgreSQL d'une décision longue : NOT RUN.
AC-07 : les suites de pagination et de contrat existantes passent. Le refus d'un autre projet reste celui des services propriétaires. Non rejoué sur une base de ce cycle.
AC-08 : une page déjà étendue et une demande plus grande qu'une page sont refusées. STOP, perte de propriété et annulation ne sont pas rejoués ici. Les protections existantes ne sont pas retirées.
AC-09 : 155 tests de conduite, émission, mission et restitutions N05-N06 PASS.
AC-10 : source publiée, build isolé identifié, runtime DEV sur le même worktree. Le BUILD_ID de production n'est pas celui du processus next dev.

## Fake / Real

Déterministe : admission, comptage, exposition de politique, non-régression.
REAL BOUNDARY de la mobilisation de Nora : NOT RUN. Aucun appel fournisseur ajouté.
Preuve humaine proposée : dans DEV sur le port 3100, demander à Nora le contenu d'une décision ancienne et d'une réalisation déjà terminée sans lui donner l'identifiant, puis observer si elle lit ou si elle demande encore le texte. Responsable : Morris. Sortie : elle lit la pièce utile, ou elle dit une limite réelle.

## Cycle 2

Dépendances laissées ouvertes : persistance du bilan sur l'orientation A, lecture du bilan et de ses compléments, retrait du contrôle formel des titres du handoff métier, parcours utilisateur. Ne pas traiter la lecture du bilan canonique comme démontrée.

## Réserves

Les réserves N05-N06 du registre §12 restent ouvertes. CA07 LIVE NOT RUN. Le différentiel TypeScript global n'est pas établi dans ce cycle. La course réelle parent/spécialiste n'est pas exécutée. Aucune réception N07.

## Verdict

READY WITH RESERVES

N07 non reçu. ML5 ouvert. N08 NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Review pack content coverage :
- Created files full content : yes
- Modified sections complete : yes
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete

Le diff intégral depuis la baseline suit. Les fichiers créés y figurent en entier.

## Diff intégral 3532536d..f0d4342b

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index a11a38be..5e2c25d5 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 13/12/2026 — consultation autonome
+
+Le parcours ordinaire expose la liste et la lecture des réalisations, des décisions et de la trajectoire retenue ou proposée. L'enveloppe de 300 000 caractères reste le départ. `request_consultation_extension` ajoute au plus une page de 64 000 caractères pour une source et un offset non déjà étendus. La consommation est le plafond initial plus les extensions, moins le reste. La continuation après enregistrement d'un contrat ne reçoit pas cette extension. Le bilan canonique n'est pas produit ici.
+
 # Note factuelle — 12/12/2026 — lecture après enregistrement

 La continuation qui suit un enregistrement reçoit les lecteurs de contrat du projet. Elle ne reçoit pas l'outil qui enregistre une autre version. La préparation sait que Studio ajoute le rapport SDK et le Review Handoff : elle ne recopie pas leur texte et ne les interdit pas. Une conversation ordinaire peut lister les réalisations du projet et lire un résultat déjà disponible. Cette disponibilité n'est pas une conformité.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
index 02f4d4d9..4dc8ff89 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique intégré de réalisation : Travail avec Nora

+> As-built DEV 13/12/2026 : Travail peut consulter plusieurs réalisations, une décision entière et la trajectoire, et demander une page de lecture supplémentaire. Le bilan N07 n'est pas encore une pièce persistée. Voir le suivi §42.
+>
 > As-built DEV 12/12/2026 : la continuation après enregistrement relit le contrat par les lecteurs existants et n'en enregistre pas un autre. Une conversation ordinaire découvre les tentatives du projet avant de lire un résultat. Le manifeste absent n'est plus affiché comme une exigence. Voir le suivi §39. Réception non prononcée.
 >
 > **Cible validée par Morris — 12/12/2026 (non implémentée).** Le [contrat d'architecture V0.2](../../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) fixe la simplification de D7 : Travail avec Nora et Exécution conservent leurs parcours actuels et convergent sur une confirmation unique de la version exacte, suivie de l'engagement par l'API existante. Ne pas supprimer la référence inspectée encore obligatoire dans prepare/authorize, la libération de consultation, les contrôles d'autorité au point d'effet ou la reprise sans redispatch. Le texte intégral et l'empreinte historiques restent conservés ; la projection de lancement rend le Oui applicable explicite, sans élargir le mandat. Le rapport original, les productions accessibles et le dossier de résultats restent consultables indépendamment d'un verdict métier, avec continuité Nora et historique. Cette cible précise le contrat existant sans prétendre modifier son as-built ni ouvrir un nouveau chantier UX.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md b/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
index c0d08ba4..8520671b 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
@@ -1,6 +1,8 @@
 # SFIA Studio Next — Spécification fonctionnelle
 ## Contexte, méthode applicable et conduite gouvernée de Nora

+> As-built DEV 13/12/2026 : Nora choisit les réalisations, décisions et trajectoires à lire. Studio contrôle l'appartenance au projet, la page et le budget. Une limite de consultation peut être prolongée d'une page, pas relevée comme nouveau plafond. Le contexte initial des décisions applicables reste court.
+
 | Métadonnée | Valeur |
 | --- | --- |
 | Version documentaire | **0.4 — VALIDATED SPEC (Morris, 2026-11-02) — sélection et évolution de la méthode** |
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index f599a566..1bc5348d 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -186,3 +186,7 @@ Morris reçoit N05–N06 avec réserves et décide d'avancer vers N07 après con
 | UX-01/02 / S1-OBS-02 / S4-OBS-01 | Favorables sur les parcours observés : compositeur visuellement corrigé, structuration globalement meilleure mais irrégulière, absence de révision artificielle et état terminal cohérent. | UX/contrats : maintien en usage nominal ; aucune refonte. Le manifeste absent n'est plus présenté comme exigence dans le correctif fe90fc85 ; vérification visuelle de ce point non individualisée dans RT01/02. |

 Les anciennes dettes mineures §8 et les réserves transverses de ML5 restent ouvertes selon leur condition de sortie. Aucun nouveau chantier de rétrocompatibilité, fusion SDK/handoff, transport volumineux, STOP ou hardening général. Réception avec réserves ≠ résolution des anomalies ≠ ADOPTED. N07 prochaine capacité après intégration Git, pas de GO construction N07/N08.
+
+## 13. Cycle 1 N07 — consultation autonome — 13/12/2026
+
+Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'une réalisation, d'une décision et d'une trajectoire est ajoutée au parcours ordinaire. Le contrôle formel du handoff métier reste différé au cycle 2. Le bilan canonique n'est pas lu comme une pièce nouvelle : sa persistance n'existe pas encore. CA07 LIVE reste NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index c51fe447..820628b8 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -910,3 +910,9 @@ GO Morris de réception et consolidation documentaire sur la branche candidate ;
 Candidat RECETTE reçu `fe90fc85f78f63b28f8304b36d36c40509042930`, BUILD_ID `CFfpaMBzm6E9HZ0O0Z2fd`, port 3200, schéma 032, version 0.0.0-dev ; seuls sept documents diffèrent entre ce SHA et le merge. [Handoff de promotion](https://github.com/mcleland147/sfia-workspace/blob/d9b32d55ffb88ab8ce7c0a3072546030bee74489/sfia-review-handoff/latest-chatgpt-review.md). Aucun changement de runtime, DB, worktree ou suppression de branche réalisé par ChatGPT ; état local NON OBSERVÉ. La RECETTE reste attachée au SHA réellement livré, non au SHA de merge.

 Morris demande une PR exclusivement documentaire pour achever N05–N06 dans ce chat, avant reprise N07 dans un nouveau chat. Les réserves acceptées restent ouvertes, avec responsabilités et sorties du registre §12 ; aucun travail correctif résiduel imposé à N05–N06. S6 / CA07 LIVE DEFERRED BY MORRIS — NOT RUN ; S4/S5 LIVE sur 33c4cb39, RT01 PARTIAL PASS et RT02 PASS fonctionnel sur fe90fc85. Pas de nouveau test métier ni de changement de doctrine. N07 n'est ni cadré ni construit par cette clôture ; GO distinct pour sa reprise. Cette PR documentaire n'est pas encore mergée et ne vaut aucune promotion. Voir [registre §12](registre-anomalies-simplification-realisation.md). Le macro-lot de finalisation N05–N06 est reçu et intégré avec réserves ; ML5 et R5 restent ouverts.
+
+## 42. N07 cycle 1 — autonomie de consultation — 13/12/2026
+
+GO Morris de construction du cycle 1 seulement, sur `feat/next-realization-bilan`, depuis main `3532536d2a224611e99ea77f83d17d3880c1f7ca`. Le dossier V0.13 reste sur `docs/next-realization-bilan` au blob `080005b47a45807fa921ff051931cc6896834a0e`. Il n'est pas mergé ici.
+
+As-built de ce cycle : une conversation ordinaire peut lire une réalisation pertinente sans que le Pilote nomme l'identifiant, consulter une décision entière et la trajectoire retenue ou proposée, et demander une page de consultation supplémentaire. L'enveloppe initiale reste 300 000 caractères. Une extension est la page demandée, au plus 64 000 caractères, refusée si la même page est redemandée. La consommation compte les extensions. Le bilan canonique, sa persistance et son parcours ne sont pas construits. Réception N07 non prononcée. N08 NOT RUN. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 88b95561..11506903 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 1, autonomie de consultation
+
+Nora peut, dans la conversation ordinaire, lire une réalisation pertinente, une décision et la trajectoire retenue ou proposée. L'enveloppe initiale reste 300 000 caractères. Une page supplémentaire est accordée seulement sur demande, et la consommation la compte. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. Le bilan N07 n'est pas persisté. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — clôture N05–N06, intégration Git vérifiée

 **N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index ad2d5aca..05a85919 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 1 en construction DEV
+
+Cycle 1 seulement : consultation autonome et continuation de lecture bornée. Pas de bilan persisté, pas de parcours UX, pas de réception N07. N05 et N06 restent ACCEPTED WITH RESERVES. N08 NOT RUN. NO RELEASE. Le checkpoint d'intégration ci-dessous reste historique.
+
 ## ÉTAT COURANT — 13/12/2026 — gate d'intégration N05–N06 validé

 **N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index c76bccc8..a088c740 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -327,6 +327,10 @@ export type CognitivePolicy = {
     | "read_project_contract"
     | "list_project_realizations"
     | "read_recorded_realization"
+    | "list_project_decisions"
+    | "read_project_decision"
+    | "read_project_trajectory"
+    | "request_consultation_extension"
   >;
   budgets: BudgetLimits;
   reasonCodes: string[];
@@ -456,11 +460,17 @@ export function createSharedToolBudget(budgets: BudgetLimits): {
   remainingCalls: number;
   remainingChars: number;
   remainingGitCalls: number;
+  /** Characters added by an admitted consultation extension. Not a new ceiling. */
+  grantedChars: number;
+  /** Source pages already granted an extension in this generation. */
+  grantKeys: string[];
 } {
   return {
     remainingCalls: budgets.maxD4ToolCalls,
     remainingChars: budgets.maxD4CharsReturned,
     remainingGitCalls: budgets.maxGitToolCalls,
+    grantedChars: 0,
+    grantKeys: [],
   };
 }

@@ -535,6 +545,10 @@ export function buildCognitivePolicy(
     "read_project_contract",
     "list_project_realizations",
     "read_recorded_realization",
+    "list_project_decisions",
+    "read_project_decision",
+    "read_project_trajectory",
+    "request_consultation_extension",
   ];

   const reasonCodes = [
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
new file mode 100644
index 00000000..79fb8785
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
@@ -0,0 +1,71 @@
+/**
+ * Shared consultation accounting.
+ * Consumption is the initial ceiling plus admitted extensions, minus the live remainder.
+ * Extending the remainder without recording the grant would erase consumption.
+ */
+
+import { TEXT_READ_MAX_CHARS } from "./text-read-window";
+
+export const CONSULTATION_EXTENSION_MAX_CHARS = TEXT_READ_MAX_CHARS;
+/** Distinct source pages. A repeated page is not a new grant. Not a new envelope. */
+export const CONSULTATION_EXTENSION_PAGE_LIMIT = 8;
+
+export type ConsultationBudget = {
+  remainingChars: number;
+  grantedChars?: number;
+  grantKeys?: string[];
+};
+
+export function consultationCharsConsumed(budget: ConsultationBudget, initialCeiling: number): number {
+  return Math.max(0, initialCeiling + (budget.grantedChars ?? 0) - budget.remainingChars);
+}
+
+/** Take chars before an await. Concurrent callers see the reduced remainder. */
+export function reserveConsultationChars(
+  budget: ConsultationBudget | undefined,
+  requested: number,
+): number {
+  if (!budget) return Math.max(0, Math.floor(requested));
+  const take = Math.max(0, Math.min(budget.remainingChars, Math.floor(requested)));
+  budget.remainingChars -= take;
+  return take;
+}
+
+export function refundConsultationChars(budget: ConsultationBudget | undefined, unused: number): void {
+  if (!budget || unused <= 0) return;
+  budget.remainingChars += unused;
+}
+
+export function consultationExtensionKey(sourceRef: string, offset: number): string {
+  return `${sourceRef.trim()}@${offset}`;
+}
+
+export function admitConsultationExtension(
+  budget: ConsultationBudget,
+  input: { chars: number; sourceRef: string; offset: number },
+): { admitted: true; granted: number; remainingChars: number } | { admitted: false; reason: string } {
+  const chars = input.chars;
+  const sourceRef = input.sourceRef?.trim() ?? "";
+  const offset = input.offset;
+  if (!Number.isInteger(chars) || chars < 1 || chars > CONSULTATION_EXTENSION_MAX_CHARS) {
+    return { admitted: false, reason: "EXTENSION_SIZE_REFUSED" };
+  }
+  if (sourceRef.length < 3 || sourceRef.length > 200) {
+    return { admitted: false, reason: "EXTENSION_SOURCE_REQUIRED" };
+  }
+  if (!Number.isInteger(offset) || offset < 0) {
+    return { admitted: false, reason: "EXTENSION_OFFSET_REFUSED" };
+  }
+  const keys = budget.grantKeys ?? [];
+  const key = consultationExtensionKey(sourceRef, offset);
+  if (keys.includes(key)) {
+    return { admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" };
+  }
+  if (keys.length >= CONSULTATION_EXTENSION_PAGE_LIMIT) {
+    return { admitted: false, reason: "EXTENSION_REPETITION_LIMIT" };
+  }
+  budget.grantedChars = (budget.grantedChars ?? 0) + chars;
+  budget.remainingChars += chars;
+  budget.grantKeys = [...keys, key];
+  return { admitted: true, granted: chars, remainingChars: budget.remainingChars };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
new file mode 100644
index 00000000..330553d6
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
@@ -0,0 +1,27 @@
+/**
+ * Nora asks for more consultation room inside the same generation.
+ * Studio grants the requested page, or refuses. It does not decide the investigation is sufficient.
+ */
+
+import { z } from "zod";
+import { tool } from "@openai/agents";
+import {
+  CONSULTATION_EXTENSION_MAX_CHARS,
+  admitConsultationExtension,
+  type ConsultationBudget,
+} from "./consultation-budget";
+
+export function buildConsultationExtensionTool(budget: ConsultationBudget) {
+  return tool({
+    name: "request_consultation_extension",
+    description:
+      "Ask Studio for more consultation characters inside this same run. Use it only when a read stopped because the consultation budget was exhausted and the same source still has a next page. chars is the useful amount, at most one text page. sourceRef identifies the source and offset is the next page. A repeated page is refused. This does not raise token ceilings, does not authorize an effect, and does not decide that the investigation is sufficient.",
+    parameters: z.object({
+      chars: z.number().int().min(1).max(CONSULTATION_EXTENSION_MAX_CHARS),
+      sourceRef: z.string().min(3).max(200),
+      offset: z.number().int().min(0),
+    }),
+    execute: async (args: { chars: number; sourceRef: string; offset: number }) =>
+      admitConsultationExtension(budget, args),
+  });
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
new file mode 100644
index 00000000..3013e740
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
@@ -0,0 +1,188 @@
+/**
+ * Read-only consultation of project decisions.
+ * The initial prompt stays a short applicable excerpt.
+ * This reader opens one decision, historical or current, without writing one.
+ */
+
+import { createHash } from "node:crypto";
+import { z } from "zod";
+import { tool } from "@openai/agents";
+import { listDecisionJournal } from "@/domains/decisions/service";
+import { StudioError } from "@/lib/http-errors";
+import {
+  refundConsultationChars,
+  reserveConsultationChars,
+  type ConsultationBudget,
+} from "./consultation-budget";
+import { TEXT_READ_MAX_CHARS, pageTextRead } from "./text-read-window";
+
+const PAGE = 20;
+
+type JournalRow = Awaited<ReturnType<typeof listDecisionJournal>>[number];
+
+export function decisionStatementFingerprint(statement: string): string {
+  return createHash("sha256").update(statement, "utf8").digest("hex");
+}
+
+export function decisionIndexItem(row: JournalRow) {
+  return {
+    decisionId: row.id,
+    kind: row.kind,
+    state: row.state,
+    scope: row.scope,
+    objectRef: row.objectRef,
+    sourceKind: row.sourceKind,
+    sourceRef: row.sourceRef,
+    supersedesDecisionId: row.supersedesDecisionId,
+    revokesDecisionId: row.revokesDecisionId,
+    liftsRestrictionId: row.liftsRestrictionId,
+    effectiveAt: row.effectiveAt?.toISOString?.() ?? null,
+    createdAt: row.createdAt.toISOString(),
+    statementChars: row.statement.length,
+    applicable: row.state === "APPLICABLE",
+  };
+}
+
+export function pageDecisionIndex(rows: JournalRow[], offset: number) {
+  const start = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
+  const slice = rows.slice(start, start + PAGE);
+  const remaining = Math.max(0, rows.length - (start + slice.length));
+  return {
+    total: rows.length,
+    offset: start,
+    returned: slice.length,
+    remaining,
+    coverage: remaining === 0 ? ("COMPLETE" as const) : ("PAGE" as const),
+    note: "APPLICABLE est la décision courante. REVISED, REVOKED et SUPERSEDED sont historiques. Une décision historique n'est pas applicable.",
+    items: slice.map(decisionIndexItem),
+  };
+}
+
+async function journal(pilotId: string, projectId: string) {
+  try {
+    return await listDecisionJournal(pilotId, projectId);
+  } catch (error) {
+    if (error instanceof StudioError && error.code === "NOT_FOUND") return null;
+    throw error;
+  }
+}
+
+export async function listProjectDecisions(input: {
+  pilotId: string;
+  projectId: string;
+  offset?: number;
+  budget?: ConsultationBudget;
+}) {
+  const rows = await journal(input.pilotId, input.projectId);
+  if (!rows) return { found: false, reason: "PROJECT_NOT_FOUND" };
+  const page = pageDecisionIndex(rows, input.offset ?? 0);
+  const reserved = reserveConsultationChars(input.budget, TEXT_READ_MAX_CHARS);
+  const size = JSON.stringify(page).length;
+  if (input.budget && size > reserved) {
+    refundConsultationChars(input.budget, reserved);
+    return {
+      found: true,
+      coverage: "DENIED" as const,
+      reason: "CONSULTATION_BUDGET_EXHAUSTED",
+      total: rows.length,
+    };
+  }
+  refundConsultationChars(input.budget, reserved - size);
+  return { found: true, ...page };
+}
+
+export async function readProjectDecision(input: {
+  pilotId: string;
+  projectId: string;
+  decisionId: string;
+  offset?: number;
+  maxChars?: number;
+  expectedSha256?: string;
+  budget?: ConsultationBudget;
+}) {
+  const rows = await journal(input.pilotId, input.projectId);
+  if (!rows) return { found: false, reason: "PROJECT_NOT_FOUND" };
+  const row = rows.find((item) => item.id === input.decisionId);
+  if (!row) return { found: false, reason: "DECISION_NOT_IN_PROJECT" };
+  const fingerprint = decisionStatementFingerprint(row.statement);
+  const offset = input.offset ?? 0;
+  if (offset > 0 && input.expectedSha256 !== fingerprint) {
+    return {
+      found: true,
+      decisionId: row.id,
+      coverage: "DENIED" as const,
+      reason: "DECISION_IDENTITY_REQUIRED",
+      fingerprint,
+    };
+  }
+  const identity = decisionIndexItem(row);
+  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
+  const page = pageTextRead({
+    content: row.statement,
+    charOffset: offset,
+    maxChars: input.maxChars,
+    remainingChars: reserved,
+  });
+  if (!page.ok) {
+    refundConsultationChars(input.budget, reserved);
+    return { found: true, ...identity, fingerprint, coverage: "DENIED" as const, reason: page.reason };
+  }
+  const payload = {
+    found: true,
+    ...identity,
+    fingerprint,
+    excerpt: page.excerpt,
+    charOffset: page.charOffset,
+    charsReturned: page.charsReturned,
+    totalChars: page.totalChars,
+    nextCharOffset: page.nextCharOffset,
+    coverage: page.coverage,
+  };
+  const size = JSON.stringify(payload).length;
+  if (size > reserved) {
+    refundConsultationChars(input.budget, reserved);
+    return {
+      found: true,
+      ...identity,
+      fingerprint,
+      coverage: "DENIED" as const,
+      reason: "CONSULTATION_BUDGET_EXHAUSTED",
+    };
+  }
+  refundConsultationChars(input.budget, reserved - size);
+  return payload;
+}
+
+export function buildProjectDecisionReadTools(scope: {
+  pilotId: string;
+  projectId: string;
+  budget?: ConsultationBudget;
+}) {
+  const listTool = tool({
+    name: "list_project_decisions",
+    description:
+      "List decisions of the current project. Read only. Returns identity, state, scope, origin and relations, not the full text. APPLICABLE is current. REVISED, REVOKED and SUPERSEDED are historical and are not the applicable decision. One page is not the whole journal. Does not record a decision.",
+    parameters: z.object({
+      offset: z.number().int().min(0).optional(),
+    }),
+    execute: async (args: { offset?: number }) => listProjectDecisions({ ...scope, ...args }),
+  });
+  const readTool = tool({
+    name: "read_project_decision",
+    description:
+      "Read one page of one decision in the current project. Read only. The nominal page is 64 000 characters. A later page repeats decisionId and expectedSha256. Historical state stays historical. This tool never records or revokes a decision.",
+    parameters: z.object({
+      decisionId: z.string().min(3).max(200),
+      offset: z.number().int().min(0).optional(),
+      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
+      expectedSha256: z.string().min(16).max(128).optional(),
+    }),
+    execute: async (args: {
+      decisionId: string;
+      offset?: number;
+      maxChars?: number;
+      expectedSha256?: string;
+    }) => readProjectDecision({ ...scope, ...args }),
+  });
+  return [listTool, readTool];
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 4390d4d6..935df628 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -17,6 +17,7 @@ import {
   type D4ToolScope,
 } from "./d4-read-tools";
 import { buildNoraGitReadTools } from "./git-read-tools";
+import { consultationCharsConsumed } from "./consultation-budget";
 import { continuationConsultationAccess } from "./continuation-access";
 import { emitObs, newAttemptId } from "@/lib/observability";
 import { isStudioError } from "@/lib/http-errors";
@@ -1395,6 +1396,35 @@ async function runLiveWithToolsInner(
         });
         tools = [...tools, ...discovery];
       }
+      if (
+        input.finalizationOnly !== true &&
+        input.continuationReadOnly !== true &&
+        (policy.toolAllowlist.includes("list_project_decisions") ||
+          policy.toolAllowlist.includes("read_project_decision") ||
+          policy.toolAllowlist.includes("read_project_trajectory") ||
+          policy.toolAllowlist.includes("request_consultation_extension"))
+      ) {
+        const { buildProjectDecisionReadTools } = await import("./decision-read-tools");
+        const { buildProjectTrajectoryReadTool } = await import("./trajectory-read-tools");
+        const { buildConsultationExtensionTool } = await import("./consultation-extension-tool");
+        const consultationTools = [
+          ...buildProjectDecisionReadTools({
+            pilotId: input.toolScope.pilotId,
+            projectId: input.toolScope.projectId,
+            budget: sharedToolBudget,
+          }),
+          buildProjectTrajectoryReadTool({
+            pilotId: input.toolScope.pilotId,
+            projectId: input.toolScope.projectId,
+            budget: sharedToolBudget,
+          }),
+          buildConsultationExtensionTool(sharedToolBudget),
+        ].filter((candidate) => {
+          const name = (candidate as { name?: unknown }).name;
+          return typeof name === "string" && policy.toolAllowlist.includes(name as (typeof policy.toolAllowlist)[number]);
+        });
+        tools = [...tools, ...consultationTools];
+      }
     }
     if (input.continuationReadOnly !== true) {
     if (
@@ -2206,7 +2236,7 @@ async function runLiveWithToolsInner(
           effortApplied: null,
           attempts,
           toolCallsObserved: toolsOnErr,
-          d4CharsReturned: policy.budgets.maxD4CharsReturned - initialBudget.remainingChars,
+          d4CharsReturned: consultationCharsConsumed(initialBudget, policy.budgets.maxD4CharsReturned),
           observedToolSources: sourcesOnErr,
           usage: providerUsage ?? undefined,
           qualification: boundary.qualification,
@@ -2230,7 +2260,7 @@ async function runLiveWithToolsInner(
         effortApplied: null,
         attempts,
         toolCallsObserved: toolsOnErr,
-        d4CharsReturned: policy.budgets.maxD4CharsReturned - initialBudget.remainingChars,
+        d4CharsReturned: consultationCharsConsumed(initialBudget, policy.budgets.maxD4CharsReturned),
         observedToolSources: sourcesOnErr,
         usage: providerUsage,
         qualification: unavailableQualification(cat.category),
@@ -2251,7 +2281,7 @@ async function runLiveWithToolsInner(
     policy.budgets.maxD4ToolCalls -
     initialBudget.remainingCalls +
     sourceJournal.operations.delegation;
-  const d4CharsReturned = policy.budgets.maxD4CharsReturned - initialBudget.remainingChars;
+  const d4CharsReturned = consultationCharsConsumed(initialBudget, policy.budgets.maxD4CharsReturned);

   if (!content || qualification.status === "UNAVAILABLE") {
     return {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index 8baad0ec..3fcd03a8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -13,6 +13,7 @@ import {
   readSdkOriginalReport,
   type D8EvidenceScope,
 } from "@/domains/proofs/d8-evidence-read";
+import { refundConsultationChars, reserveConsultationChars } from "./consultation-budget";
 import { TEXT_READ_MAX_CHARS } from "./text-read-window";

 const PAGE = 20;
@@ -35,6 +36,7 @@ export function realizationDiscoveryItem(row: ListedAttempt) {
     attemptId: row.attemptId,
     status: row.status,
     contractId: row.plan.contractId ?? null,
+    contractKey: row.plan.contractKey ?? null,
     contractVersion: row.plan.contractVersion ?? null,
     contractFingerprint: row.plan.contractFingerprint ?? null,
     preparedOnly: row.status === "PREPARED",
@@ -65,7 +67,7 @@ export async function listProjectRealizations(input: {
     coverage: remaining === 0 ? ("COMPLETE" as const) : ("PAGE" as const),
     ambiguous: ordered.length > 1,
     note: ordered.length > 1
-      ? "Plusieurs réalisations existent. N'en retiens pas une sans identifiant. Lis seulement l'identifiant désigné."
+      ? "Plusieurs réalisations existent. La cible du travail et les sources complémentaires sont distinctes. Tu peux lire une tentative pertinente. Demande au Pilote de choisir seulement si plusieurs cibles restent réellement plausibles."
       : ordered.length === 1
         ? "Une seule réalisation est enregistrée pour ce projet."
         : "Aucune réalisation n'est enregistrée pour ce projet.",
@@ -120,9 +122,19 @@ export async function readRecordedRealization(input: {
       distinction: NOT_CONFORMANCE,
     };
   }
+  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
+  if (input.budget && reserved <= 0) {
+    return {
+      found: true,
+      attemptId: row.attemptId,
+      coverage: "DENIED" as const,
+      reason: "CONSULTATION_BUDGET_EXHAUSTED",
+      distinction: NOT_CONFORMANCE,
+    };
+  }
   const budget = {
     remainingCalls: 4,
-    remainingChars: input.budget?.remainingChars ?? TEXT_READ_MAX_CHARS,
+    remainingChars: reserved,
   };
   const scope: D8EvidenceScope = {
     pilotId: input.pilotId,
@@ -135,22 +147,27 @@ export async function readRecordedRealization(input: {
     maxChars: input.maxChars,
     expectedSha256: input.expectedSha256,
   };
-  const reading =
-    input.part === "sdk"
-      ? await readSdkOriginalReport(scope, request)
-      : input.part === "handoff"
-        ? await readRealizationHandoffReport(scope, request)
-        : await readHeldProduction(scope, input.path!.trim(), request);
-  if (input.budget) input.budget.remainingChars = budget.remainingChars;
-  return {
-    found: true,
-    attemptId: row.attemptId,
-    contractId: item.contractId,
-    contractVersion: item.contractVersion,
-    part: input.part,
-    distinction: NOT_CONFORMANCE,
-    reading,
-  };
+  try {
+    const reading =
+      input.part === "sdk"
+        ? await readSdkOriginalReport(scope, request)
+        : input.part === "handoff"
+          ? await readRealizationHandoffReport(scope, request)
+          : await readHeldProduction(scope, input.path!.trim(), request);
+    refundConsultationChars(input.budget, budget.remainingChars);
+    return {
+      found: true,
+      attemptId: row.attemptId,
+      contractId: item.contractId,
+      contractVersion: item.contractVersion,
+      part: input.part,
+      distinction: NOT_CONFORMANCE,
+      reading,
+    };
+  } catch (error) {
+    refundConsultationChars(input.budget, budget.remainingChars);
+    throw error;
+  }
 }

 export function buildRealizationDiscoveryTools(scope: {
@@ -161,7 +178,7 @@ export function buildRealizationDiscoveryTools(scope: {
   const listTool = tool({
     name: "list_project_realizations",
     description:
-      "List realizations already stored for the current project. Read only. Returns attempt id, status, contract version and whether an SDK report, a Review Handoff or a project production is available. Availability is not conformance and not human acceptance. A prepared contract is not a finished attempt. One page is not the whole list. When several attempts exist, do not pick one: read only an attempt id the pilot named, or say which identities exist.",
+      "List realizations already stored for the current project. Read only. Returns attempt id, status, contract version and whether an SDK report, a Review Handoff or a project production is available. Availability is not conformance and not human acceptance. A prepared contract is not a finished attempt. The target of the current work and complementary sources are distinct. You may read a relevant attempt. Ask the pilot to choose only when several targets remain genuinely plausible. One page is not the whole list.",
     parameters: z.object({
       offset: z.number().int().min(0).optional(),
     }),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts
new file mode 100644
index 00000000..06a9b279
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts
@@ -0,0 +1,135 @@
+/**
+ * Read-only page of a trajectory orientation already stored by D5.
+ * Retained and proposed stay distinct. Nothing is retained or proposed here.
+ */
+
+import { createHash } from "node:crypto";
+import { z } from "zod";
+import { tool } from "@openai/agents";
+import { getPilotageProjection } from "@/domains/pilotage/service";
+import { StudioError } from "@/lib/http-errors";
+import {
+  refundConsultationChars,
+  reserveConsultationChars,
+  type ConsultationBudget,
+} from "./consultation-budget";
+import { TEXT_READ_MAX_CHARS, pageTextRead } from "./text-read-window";
+
+function fingerprint(text: string): string {
+  return createHash("sha256").update(text, "utf8").digest("hex");
+}
+
+export async function readProjectTrajectory(input: {
+  pilotId: string;
+  projectId: string;
+  which: "retained" | "proposed";
+  offset?: number;
+  maxChars?: number;
+  expectedSha256?: string;
+  budget?: ConsultationBudget;
+}) {
+  let projection: Awaited<ReturnType<typeof getPilotageProjection>>;
+  try {
+    projection = await getPilotageProjection(input.pilotId, input.projectId);
+  } catch (error) {
+    if (error instanceof StudioError && error.code === "NOT_FOUND") {
+      return { found: false, reason: "PROJECT_NOT_FOUND" };
+    }
+    throw error;
+  }
+  const view = input.which === "retained" ? projection.trajectory.retained : projection.trajectory.proposed;
+  if (!view) {
+    return {
+      found: false,
+      which: input.which,
+      reason: input.which === "retained" ? "NO_RETAINED_TRAJECTORY" : "NO_PROPOSED_TRAJECTORY",
+    };
+  }
+  const text = view.orientation ?? "";
+  const digest = fingerprint(text);
+  const offset = input.offset ?? 0;
+  if (offset > 0 && input.expectedSha256 !== digest) {
+    return {
+      found: true,
+      trajectoryId: view.id,
+      status: view.status,
+      revisionNumber: view.revisionNumber,
+      coverage: "DENIED" as const,
+      reason: "TRAJECTORY_IDENTITY_REQUIRED",
+      fingerprint: digest,
+    };
+  }
+  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
+  const page = pageTextRead({
+    content: text,
+    charOffset: offset,
+    maxChars: input.maxChars,
+    remainingChars: reserved,
+  });
+  if (!page.ok) {
+    refundConsultationChars(input.budget, reserved);
+    return {
+      found: true,
+      trajectoryId: view.id,
+      status: view.status,
+      revisionNumber: view.revisionNumber,
+      fingerprint: digest,
+      coverage: "DENIED" as const,
+      reason: page.reason,
+    };
+  }
+  const payload = {
+    found: true,
+    trajectoryId: view.id,
+    status: view.status,
+    revisionNumber: view.revisionNumber,
+    decisionId: view.decisionId,
+    fingerprint: digest,
+    excerpt: page.excerpt,
+    charOffset: page.charOffset,
+    charsReturned: page.charsReturned,
+    totalChars: page.totalChars,
+    nextCharOffset: page.nextCharOffset,
+    coverage: page.coverage,
+    note: view.status === "RETAINED"
+      ? "Trajectoire retenue. Ce n'est pas une proposition."
+      : "Trajectoire proposée. Elle n'est pas retenue.",
+  };
+  const size = JSON.stringify(payload).length;
+  if (size > reserved) {
+    refundConsultationChars(input.budget, reserved);
+    return {
+      found: true,
+      trajectoryId: view.id,
+      status: view.status,
+      coverage: "DENIED" as const,
+      reason: "CONSULTATION_BUDGET_EXHAUSTED",
+    };
+  }
+  refundConsultationChars(input.budget, reserved - size);
+  return payload;
+}
+
+export function buildProjectTrajectoryReadTool(scope: {
+  pilotId: string;
+  projectId: string;
+  budget?: ConsultationBudget;
+}) {
+  return tool({
+    name: "read_project_trajectory",
+    description:
+      "Read one page of the retained or the current proposed trajectory orientation. Read only. Retained is not proposed. A later page repeats which and expectedSha256. This tool does not retain, propose, or change a trajectory.",
+    parameters: z.object({
+      which: z.enum(["retained", "proposed"]),
+      offset: z.number().int().min(0).optional(),
+      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
+      expectedSha256: z.string().min(16).max(128).optional(),
+    }),
+    execute: async (args: {
+      which: "retained" | "proposed";
+      offset?: number;
+      maxChars?: number;
+      expectedSha256?: string;
+    }) => readProjectTrajectory({ ...scope, ...args }),
+  });
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts b/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
new file mode 100644
index 00000000..3eb146d3
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
@@ -0,0 +1,134 @@
+import { describe, expect, it } from "vitest";
+import {
+  admitConsultationExtension,
+  consultationCharsConsumed,
+  refundConsultationChars,
+  reserveConsultationChars,
+} from "@/domains/conversation/consultation-budget";
+import { createSharedToolBudget, buildCognitivePolicy, OPERATIONAL_CONSULTATION_CAPACITY } from "@/domains/conversation/cognitive-policy";
+import { buildConsultationExtensionTool } from "@/domains/conversation/consultation-extension-tool";
+import { pageDecisionIndex } from "@/domains/conversation/decision-read-tools";
+import { buildRealizationDiscoveryTools } from "@/domains/conversation/realization-discovery-tools";
+
+describe("consultation accounting", () => {
+  it("keeps the initial envelope and does not grant it automatically", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
+      maxGitToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxGitToolCalls,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
+    });
+    expect(budget.remainingChars).toBe(300_000);
+    expect(budget.grantedChars).toBe(0);
+    expect(consultationCharsConsumed(budget, 300_000)).toBe(0);
+  });
+
+  it("measures consumption after an admitted extension without erasing what was already read", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: 50,
+      maxGitToolCalls: 100,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: 300_000,
+    });
+    budget.remainingChars = 0;
+    expect(consultationCharsConsumed(budget, 300_000)).toBe(300_000);
+    const admitted = admitConsultationExtension(budget, {
+      chars: 1_000,
+      sourceRef: "efx_1:sdk",
+      offset: 64_000,
+    });
+    expect(admitted).toMatchObject({ admitted: true, granted: 1_000 });
+    expect(consultationCharsConsumed(budget, 300_000)).toBe(300_000);
+    budget.remainingChars -= 1_000;
+    expect(consultationCharsConsumed(budget, 300_000)).toBe(301_000);
+  });
+
+  it("refuses a repeated page and a request larger than one text window", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: 50,
+      maxGitToolCalls: 100,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: 300_000,
+    });
+    expect(admitConsultationExtension(budget, {
+      chars: 64_001,
+      sourceRef: "efx_1:sdk",
+      offset: 0,
+    })).toMatchObject({ admitted: false, reason: "EXTENSION_SIZE_REFUSED" });
+    expect(admitConsultationExtension(budget, {
+      chars: 100,
+      sourceRef: "efx_1:sdk",
+      offset: 0,
+    }).admitted).toBe(true);
+    expect(admitConsultationExtension(budget, {
+      chars: 100,
+      sourceRef: "efx_1:sdk",
+      offset: 0,
+    })).toMatchObject({ admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" });
+  });
+
+  it("reserves shared characters before a concurrent read can snapshot them", () => {
+    const shared = { remainingChars: 1_000, grantedChars: 0, grantKeys: [] as string[] };
+    const first = reserveConsultationChars(shared, 400);
+    const second = reserveConsultationChars(shared, 400);
+    expect(first).toBe(400);
+    expect(second).toBe(400);
+    expect(shared.remainingChars).toBe(200);
+    refundConsultationChars(shared, 50);
+    expect(shared.remainingChars).toBe(250);
+    expect(consultationCharsConsumed(shared, 1_000)).toBe(750);
+  });
+});
+
+describe("ordinary consultation exposure", () => {
+  it("offers realization, decision, trajectory and extension tools on the operational allowlist", () => {
+    process.env.STUDIO_LANE = "DEV";
+    const policy = buildCognitivePolicy("Que disent les réalisations et les décisions de ce projet ?");
+    for (const name of [
+      "list_project_realizations",
+      "read_recorded_realization",
+      "list_project_decisions",
+      "read_project_decision",
+      "read_project_trajectory",
+      "request_consultation_extension",
+    ]) {
+      expect(policy.toolAllowlist).toContain(name);
+    }
+    const [listTool] = buildRealizationDiscoveryTools({ pilotId: "plt", projectId: "prj" });
+    expect(listTool.description).not.toContain("pilot named");
+    expect(listTool.description).toContain("complementary sources");
+    const extension = buildConsultationExtensionTool({
+      remainingChars: 300_000,
+      grantedChars: 0,
+      grantKeys: [],
+    });
+    expect(extension.name).toBe("request_consultation_extension");
+  });
+
+  it("keeps a historical decision distinct from an applicable one", () => {
+    const page = pageDecisionIndex([
+      {
+        id: "hdec_old",
+        kind: "record",
+        state: "SUPERSEDED",
+        scope: "project",
+        statement: "ancienne décision longue",
+        objectRef: "obj",
+        sourceKind: "pilot",
+        sourceRef: null,
+        supersedesDecisionId: null,
+        revokesDecisionId: null,
+        liftsRestrictionId: null,
+        effectiveAt: new Date("2026-01-01T00:00:00.000Z"),
+        createdAt: new Date("2026-01-01T00:00:00.000Z"),
+      },
+    ], 0);
+    expect(page.items[0]?.applicable).toBe(false);
+    expect(page.items[0]?.statementChars).toBe("ancienne décision longue".length);
+    expect(JSON.stringify(page.items[0])).not.toContain("ancienne décision longue");
+    expect(page.note).toMatch(/historiques/);
+  });
+});
```
