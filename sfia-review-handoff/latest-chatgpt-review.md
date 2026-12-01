# Review Pack FULL — LOT 3 / C3 finalisation

Cycle 8 Delivery. Profil Critical. Typologie INC. Review Pack mono-cycle. Le pack précédent est écarté.

Branche produit : sfia/next-ml5-integrated-delivery-20261123
HEAD initial : e6207efee7a243bc12fa471e44824c6ce00ad909
HEAD publié : ce58bbdf506bc22e16f75829ad30d1cb4e705d57
Parent : e6207efee7a243bc12fa471e44824c6ce00ad909
Arbre : 5735aad6fc8d4c41c469cefa539291046f6eb433
Arbre web : 4ad1f69d933ef0a8a9ef6af174dd68c96eb82023
Base main : 997897fd7cf914771e7d08e8030dc7123fab7d25
Commit : fix(next): complete evidence-backed project continuity
Delivery : DELIV-2026-12-01-ML5-L3-C3-FINALIZATION
Version : 0.0.0-dev. Classe NO RELEASE. Schéma 031 inchangé.

## Sources lues pour cette finalisation

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md, §4.3.0b, lignes 289-313. Conséquence : lane DEV seule, version 0.0.0-dev, NO RELEASE.
- prompts/templates/sfia-cycle-execution-template.md, §2.0.H, lignes 291-330. Conséquence : doctrine produit, ENV-01 et versioning lus avant publication.
- projects/sfia-studio/sfia-v3-framing/33-epistemology-provenance-and-contradiction-model.md, lignes 1-40. Un critère satisfait n'est pas un fait général. Une recommandation reste une recommandation.
- projects/sfia-studio/sfia-v3-framing/34-agent-capabilities-reversibility-and-execution-governance.md, lignes 1-40. Un contrôle avant l'appel ne suffit pas pour une mutation ultérieure.
- projects/sfia-studio-next/governance/product-versioning.md, en-tête v1.0. STABLE NOT AVAILABLE.
- projects/sfia-studio-next/governance/environnements-recette-et-promotions.md, en-tête v0.1. RECETTE non écrite.
- Conception documentaire 5bedc99a, §7.7. Retour dans la conversation unique, résolution serveur, droits à l'ouverture et à l'envoi, pas de seconde analyse, capitalisation des acquis étayés, contrat correctif sans réécriture de l'origine.
- Propriétaires lus : turn-command.ts, service.ts, realization-continuity-context.ts, CursorRealizationSurface.tsx, page.tsx, nora-adapter.ts, d8-evidence-read.ts, knowledge/service.ts capitalizeAcquis, cognitive-policy.ts allowlist.

Les doctrines 30, 35 et 37 n'ont pas été relues dans ce cycle. Aucune politique nouvelle n'a été introduite.

## Quatre corrections

CR-C3-03. La clé clientTurnKey n'est plus suffixée. La sélection structurée entre dans l'empreinte existante et dans resultJson. Un ancien tour sans sélection conserve son empreinte.

CR-C3-04. Le bilan transmet le snapshot et la qualification affichés. La page conserve un snapshot déjà choisi. Le droit est relu avant le contrat correctif et avant la capitalisation. Un dossier unavailable ne fonde ni l'un ni l'autre.

CR-C3-01. Un contexte autorisé appelle les lecteurs du contrat, de la qualification, de la passation et du rapport Cursor. Leur contenu entre dans le contexte du conducteur. toolScope.attemptId borne les outils D8 à la tentative. Aucune nouvelle analyse et aucun dispatch.

CR-C3-02. Un critère satisfait de la tentative devient un fait scopé, avec provenance. Une déclaration reste une hypothèse. Un écart corroboré reste un fait d'écart. Une preuve insuffisante, une réserve ou un risque restent une limite. Une recommandation n'est pas une décision. Le retry et une seconde consultation ne dupliquent pas. Une source retirée avant la mutation n'est pas capitalisée.

## AC-F01 à AC-F04

| AC | Cause corrigée | Fonction propriétaire | Appelant produit réel | Test discriminant | Résultat | Limite restante |
| --- | --- | --- | --- | --- | --- | --- |
| AC-F01 | Clé de tour réécrite après l'émission | reserveTurnCommand, postUserMessageAndNora | POST messages et GET turns/by-key | T1 | RÉUSSI | Le choix d'outil du modèle LIVE n'est pas l'objet de cette preuve |
| AC-F02 | Snapshot courant substitué et droit non relu | resolveRealizationContinuityContext, bilan, page | POST messages après changement de snapshot, révocation et référence fausse | T2 | RÉUSSI | Une préparation indépendante qui ne revendique pas le dossier reste possible |
| AC-F03 | Conducteur sans les pièces du dossier | authorizedReaderLines, toolScope.attemptId | POST messages, substitution à la frontière fournisseur | T3 | RÉUSSI | Le fournisseur simulé n'exécute pas la boucle d'outils du modèle. Les lecteurs réels sont appelés et leur contenu est transmis |
| AC-F04 | Acquis étayé non capitalisé, classement lexical | capitalizeResolvedRealization | POST messages et knowledgeAcquis | T4 | RÉUSSI | Aucun nouveau type de connaissance. Pas de mutation documentaire ni de HumanDecision |

## Réconciliation AC-01 à AC-06

| AC précédent | État après finalisation |
| --- | --- |
| AC-01 Handoff C2B et accès relu | Conservé. dc9325be reste consultable. La suite de non-régression d'analyse a réussi |
| AC-02 Retour et pièce retirable | Conservé. Le bilan ouvre Travail. Le retrait reste local. Aucun message n'a été créé sur Chantiers360 |
| AC-03 Tour et contexte résolu | Conservé et précisé par AC-F01 et AC-F03. La clé du navigateur est maintenant la clé persistée |
| AC-04 Acquis sans fait | Dépassé pour un acquis corroboré et scopé à la tentative. Une déclaration ne devient pas un fait. AC-F04 tient cette distinction |
| AC-05 Contrat correctif filié | Conservé, et refusé si le contexte n'est plus autorisé au moment de la mutation |
| AC-06 Droits et DEV protégé | Conservé. Empreinte relue avant et après redémarrage : e59b59171ba373ad06121f4698482c6c. 51 tentatives, 23 qualifications. Incident efx_44455488 inchangé, AMBIGUOUS, 2026-12-01T17:07:54.958Z |

## Preuves

T1 à T4 : tests/integration/studio-c3-finalization.pg.test.ts, 4 réussites. La route messages et le lecteur by-key sont exercés. PostgreSQL isolé sfia_next_e2e. STUDIO_NORA_SIMULATED_PROVIDER=1. Aucune clé Nora LIVE utilisée pour les tests.

Non-régression réussie : studio-c3-project-continuity, studio-realization-analysis-finalization, ml5-continuity-raccordement, realization-continuity-corrective, realization-contract-continuity, ml5-c24-dossier-attachment-continuity, ml5-cognitive-failure-continuity. 48 tests, 8 fichiers.

TypeScript : 16 diagnostics, aucun dans les fichiers du cycle. Build de production réussi. Build ID YYy1MGYLWHtuS_rb5-myr. Lint ciblé : avertissements préexistants, aucune erreur nouvelle.

Les quatre échecs de ml5-c4-triple-restitution.pg.test.ts ne sont pas rejoués. Leurs propriétaires ne sont pas modifiés. Réserve maintenue, traitement à C5 ou avant s'ils deviennent bloquants.

## Identité DEV

URL http://127.0.0.1:3100
PID 11432
SHA servi par le source publié ce58bbdf506bc22e16f75829ad30d1cb4e705d57
Build YYy1MGYLWHtuS_rb5-myr
Journal de démarrage : cursor=LIVE github=REAL lane=DEV startupHold=historical
SFIA_DEV_STARTUP_HOLD=historical
SFIA_BOOT_DEFER_NORA=0
SFIA_AUTONOMOUS_NORA_AVIS=0
SFIA_D8_COGNITIVE_CRITERIA_LIVE=0
SFIA_REALIZATION_ANALYSIS_LIVE non défini
STUDIO_NORA_SIMULATED_PROVIDER=1
PostgreSQL 5433. Schéma 031.
RECETTE http://127.0.0.1:3200 PID 68594 inchangé.
Le build précédent RX83IpdQ3zMxo9LXra3lf n'était plus sur disque après un échec de compilation. Le source e6207efe reste le point de retour Git. Le build publié est copié dans /Users/morris/Projects/sfia-dev-runtime-rollback-YYy1MGYLWHtuS_rb5-myr.
Smoke : surface Résultats de Chantiers360 chargée, dossier historique en lecture seule, aucun message envoyé. Messages du projet : 0 avant et après.

## Réserves et sortie C4

Pertinence Nora LIVE, choix réel des outils par le modèle, conversation métier longue, qualification métier des acquis, révocation réelle chez le fournisseur, résilience et finition graphique restent hors de cette preuve. C4 n'est pas ouvert. F2 globale reste C4. Qualification intégrée DEV reste C5.

Verdict du pack : LOT 3 / C3 — READY WITH DOCUMENTED RESERVES

Le déterminisme exercé n'est pas READY FOR REAL. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED.

## Diff Git e6207efe..ce58bbdf

diff --git a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
index 0be2c645..102be06e 100644
--- a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
+++ b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
@@ -218,7 +218,7 @@ Preuves activation : `…-recette-build-e8e6e06961fa/…/web/.sfia-evidence/rece
[blank-context]
 ## 12. Continuité de projet — preuves différées, 1er décembre 2026
[blank-context]
-La continuité construite le 1er décembre raccorde le dossier résolu au tour existant, aux acquis et au contrat correctif. Elle ne qualifie pas la pertinence d'une conversation Nora LIVE ni l'utilité métier d'une capitalisation sur un projet réel. Aucun verdict de ce cahier n'est modifié.
+La continuité construite le 1er décembre raccorde le dossier résolu au tour existant, aux acquis et au contrat correctif. La finalisation du même jour conserve la clé de tour, le snapshot sélectionné, les lecteurs du dossier et la distinction entre fait, déclaration, écart, preuve insuffisante et recommandation. Elle ne qualifie pas la pertinence d'une conversation Nora LIVE ni l'utilité métier d'une capitalisation sur un projet réel. Aucun verdict de ce cahier n'est modifié.
[blank-context]
 | Scénario | Résultat attendu | Preuve obtenue | Motif | Impact | Responsable | Cible | Clôture |
 |---|---|---|---|---|---|---|---|
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8638bdf2..1a0d0d05 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C3-FINALIZATION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — finalisation de la continuité de projet
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `e6207efee7a243bc12fa471e44824c6ce00ad909`
+- **commit**: `fix(next): complete evidence-backed project continuity`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: identité canonique du tour, snapshot et droits relus avant mutation, lecteurs du dossier raccordés au tour, capitalisation d'un acquis corroboré avec provenance.
+- **reserves**: pertinence cognitive LIVE, choix d'outil par Nora LIVE, conversation métier longue, qualification métier des acquis, révocation réelle chez le fournisseur, finition graphique. Quatre échecs de triple restitution non rejoués et non impactés. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C3-PROJECT-CONTINUITY
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 5ffdba60..5662a4ba 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,7 +1,11 @@
[blank-context]
+## Continuité de projet — finalisation C3, 1er décembre 2026
+
+La clé de tour émise par le navigateur n'est plus réécrite. La tentative, le snapshot et la qualification sélectionnés entrent dans l'empreinte d'idempotence et restent dans le résultat du tour. Un retry de la même sélection ne produit pas un nouvel effet. Une sélection différente sous la même clé est refusée. Deux dossiers distincts produisent deux tours lorsqu'ils ont deux clés. Le bilan transmet le snapshot et la qualification affichés. La page ne remplace pas un snapshot déjà choisi par le snapshot devenu courant. Le droit est relu avant les lectures cognitives, avant le contrat correctif et avant la capitalisation. Un dossier indisponible peut être expliqué. Il ne fonde ni un contrat correctif ni un acquis. Un contexte autorisé transmet au conducteur le contrat, la qualification, la passation et, lorsqu'il existe, le rapport Cursor, par les lecteurs existants. Les outils de lecture restent bornés à la tentative sélectionnée. Aucune nouvelle analyse n'est lancée. Un critère satisfait et corroboré de cette tentative peut devenir un fait scopé. Une déclaration non vérifiée reste une hypothèse. Un écart corroboré n'est pas rétrogradé en hypothèse. Une preuve insuffisante, une réserve ou un risque restent une limite. Une recommandation n'est pas une décision. La provenance cite la tentative, le contrat, la qualification et le snapshot. Le retry et une nouvelle consultation du même snapshot ne dupliquent pas ces acquis. Une source retirée avant la mutation n'est pas capitalisée.
+
 ## Continuité de projet — C3, 1er décembre 2026
[blank-context]
-Le Pilote reprend la conversation unique du projet depuis le bilan ou le résultat consultable. La sélection ne crée pas de message, d'analyse ni d'effet. Le serveur résout l'intervention, le contrat, sa version, son empreinte, la tentative, la qualification et le snapshot. Les valeurs du navigateur ne prouvent ni un droit ni une identité. Un snapshot ou une qualification qui ne correspond plus au dossier courant est signalé et n'est pas remplacé en silence. Un dossier inaccessible ne transmet pas son contenu. Un avis déjà valide n'est pas recalculé. Les écarts et recommandations autorisés alimentent les acquis existants comme hypothèse, limite ou recommandation, jamais comme fait ni décision. Une demande de suite corrective produit un nouveau contrat rattaché à la même intervention, au contrat réalisé et à la tentative d'origine. Le contrat réalisé n'est pas réécrit. Aucune autorisation n'est reprise et aucun dispatch n'est lancé. Une intervention clôturée refuse ce contrat. Le retrait de la pièce retire le contexte. Un avis déjà enregistré n'est restitué qu'après le contrôle d'accès courant. La finalisation automatique n'écrit plus une seconde fois les limites de la qualification.
+Le Pilote reprend la conversation unique du projet depuis le bilan ou le résultat consultable. La sélection ne crée pas de message, d'analyse ni d'effet. Le serveur résout l'intervention, le contrat, sa version, son empreinte, la tentative, la qualification et le snapshot. Les valeurs du navigateur ne prouvent ni un droit ni une identité. Un snapshot ou une qualification qui ne correspond plus au dossier courant est signalé et n'est pas remplacé en silence. Un dossier inaccessible ne transmet pas son contenu. Un avis déjà valide n'est pas recalculé. Une demande de suite corrective produit un nouveau contrat rattaché à la même intervention, au contrat réalisé et à la tentative d'origine. Le contrat réalisé n'est pas réécrit. Aucune autorisation n'est reprise et aucun dispatch n'est lancé. Une intervention clôturée refuse ce contrat. Le retrait de la pièce retire le contexte. Un avis déjà enregistré n'est restitué qu'après le contrôle d'accès courant. La finalisation automatique n'écrit plus une seconde fois les limites de la qualification.
[blank-context]
 ## Analyse de réalisation — raccordement, 1er décembre 2026
[blank-context]
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index f70aaf97..9d40cdb5 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Finalisation continuité de projet | Identité de tour stable, snapshot sélectionné relu au point d'effet, lecteurs du dossier sur le tour, acquis étayé sans faux fait | Revue Morris avant C4 |
 | 2026-12-01 | Continuité de projet | Résolution serveur du dossier, tour unique, capitalisation distincte, contrat correctif filié, accès relu avant restitution | Revue Morris avant C4 |
 | 2026-12-01 | Analyse de réalisation | Lecture au commit collecté, conducteur commun, sources exactes, continuité sous droit courant, démarrage DEV sans reprise historique | Revue Morris avant C3 |
 | 2026-12-01 | CR-C5-05b D4 | Ordre concurrent avec reviseDocument, avant et pendant l'engagement | Publication du candidat DEV |
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index cf84e9f5..9186a033 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -370,9 +370,9 @@ export default function ProjectPage() {
             interventionId: body.interventionId ?? null,
             contractId: body.contractId ?? current.contractId ?? null,
             contractVersion: body.contractVersion ?? null,
-            qualificationId: body.qualificationId ?? null,
+            qualificationId: current.qualificationId ?? body.qualificationId ?? null,
             dossierVersion: body.dossierVersion ?? current.dossierVersion ?? null,
-            snapshotRef: body.snapshotRef ?? current.snapshotRef ?? null,
+            snapshotRef: current.snapshotRef || body.snapshotRef || null,
             availability: body.status ?? null,
           };
         });
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 374e97ea..8348eb16 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -37,6 +37,11 @@ import {
   type BilanTab,
 } from "./RealizationBilan";
 import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
+
+function displayedSnapshot(limits: string[] | undefined): string | null {
+  const found = (limits ?? []).find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
+  return found ? found.slice("STUDIO_SNAPSHOT:".length) : null;
+}
 import { assessRealizationDossier, dossierIsListed } from "@/domains/execution/realization-dossier";
[blank-context]
 type AttemptRow = {
@@ -215,6 +220,8 @@ export function CursorRealizationSurface(props: {
     noraKind?: string | null;
     fingerprint?: string | null;
     pieces?: string[] | null;
+    snapshotRef?: string | null;
+    qualificationId?: string | null;
   }) => void;
   /** MP-08 — after a successful pilot consultation of attempt/bilan (no mutation). */
   onInspectionChange?: (inspecting: boolean) => void;
@@ -275,6 +282,8 @@ export function CursorRealizationSurface(props: {
     noraAnalysisKind?: string | null;
     analysis?: RealizationAnalysisView | null;
     dossier?: BilanDossierStructured | null;
+    qualificationId?: string | null;
+    snapshotRef?: string | null;
   } | null>(null);
   const [bilanTab, setBilanTab] = useState<BilanTab>("synthese");
   const [status, setStatus] = useState("");
@@ -738,6 +747,8 @@ export function CursorRealizationSurface(props: {
           noraAnalysisKind: j.qualification.noraAnalysisKind,
           analysis: j.qualification.analysis ?? null,
           dossier: j.qualification.dossier ?? null,
+          qualificationId: j.qualification.id ?? null,
+          snapshotRef: displayedSnapshot(j.qualification.limits),
         });
         setPendingRequalify({
           attemptId: attempt.attemptId,
@@ -757,6 +768,8 @@ export function CursorRealizationSurface(props: {
         noraAnalysisKind: j.qualification!.noraAnalysisKind,
         analysis: j.qualification!.analysis ?? null,
         dossier: j.qualification!.dossier ?? null,
+        qualificationId: j.qualification!.id ?? null,
+        snapshotRef: displayedSnapshot(j.qualification!.limits),
       });
       props.onPilotConsulted?.({
         kind: mode === "results" ? "bilan" : "result",
@@ -2077,6 +2090,8 @@ export function CursorRealizationSurface(props: {
                     pieces: d?.filesConsulted?.length
                       ? d.filesConsulted.map((f) => f.path)
                       : null,
+                    snapshotRef: bilan.snapshotRef ?? null,
+                    qualificationId: bilan.qualificationId ?? null,
                   });
                 }}
               />
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index e8e0ed51..4f5f847f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -5,15 +5,31 @@
[blank-context]
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, technicalContracts } from "@/db/schema";
+import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
 import { capitalizeAcquis } from "@/domains/knowledge/service";
 import type { TurnOwnershipFence } from "@/domains/conversation/turn-command";
 import {
   loadRealizationAnalysisForContinuity,
   type RealizationAnalysis,
 } from "@/domains/proofs/realization-analysis";
+import {
+  readAuthorizedContract,
+  readRealizationHandoffReport,
+  readSdkOriginalReport,
+  readStudioQualification,
+} from "@/domains/proofs/d8-evidence-read";
 import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
[blank-context]
+export const continuityMutationHook: { beforeEffect: (() => Promise<void>) | null } = {
+  beforeEffect: null,
+};
+
+/** Lines actually handed to the conductor for the latest resolved turn. Not a store. */
+export const continuityConductorObservation: { lines: string[] | null } = { lines: null };
+
+export type ContinuityCriterion = { status: "satisfied" | "not_satisfied"; text: string };
+export type ContinuityGap = { nature: string; title: string; finding: string; refs: string[] };
+
 export type RealizationContinuityStatus =
   | "authorized"
   | "restricted"
@@ -37,6 +53,9 @@ export type RealizationContinuityContext = {
   summary: string | null;
   gaps: string[];
   recommendations: string[];
+  criteria: ContinuityCriterion[];
+  establishedGaps: ContinuityGap[];
+  declarations: string[];
 };
[blank-context]
 export async function resolveRealizationContinuityContext(input: {
@@ -131,6 +150,7 @@ export async function resolveRealizationContinuityContext(input: {
       : access.contentAuthorized
         ? "authorized"
         : "unavailable";
+  const structured = status === "authorized" ? await structuredReading(input, analysis) : emptyReading();
   return {
     status,
     attemptId: attempt.id,
@@ -145,11 +165,113 @@ export async function resolveRealizationContinuityContext(input: {
     analysisAvailable: Boolean(analysis),
     opinion: analysis?.opinion ?? null,
     summary: analysis?.summary ?? null,
-    gaps: analysis ? analysis.gaps.map((gap) => `${gap.title}: ${gap.finding}`) : [],
+    gaps: analysis ? analysis.gaps.map((gap) => `${gap.nature}: ${gap.title}: ${gap.finding}`) : [],
     recommendations: analysis?.recommendations ?? [],
+    criteria: structured.criteria,
+    establishedGaps: structured.establishedGaps,
+    declarations: structured.declarations,
   };
 }
[blank-context]
+export function realizationSelectionBinding(input: {
+  attemptId?: string | null;
+  observedSnapshotRef?: string | null;
+  observedQualificationId?: string | null;
+} | null): string {
+  const attemptId = input?.attemptId?.trim() ?? "";
+  if (!attemptId) return "";
+  return [
+    "dossier",
+    attemptId,
+    input?.observedSnapshotRef?.trim() ?? "",
+    input?.observedQualificationId?.trim() ?? "",
+  ].join(":");
+}
+
+function emptyReading(): {
+  criteria: ContinuityCriterion[];
+  establishedGaps: ContinuityGap[];
+  declarations: string[];
+} {
+  return { criteria: [], establishedGaps: [], declarations: [] };
+}
+
+async function structuredReading(
+  input: { pilotId: string; projectId: string; attemptId: string },
+  analysis: RealizationAnalysis | null,
+): Promise<{ criteria: ContinuityCriterion[]; establishedGaps: ContinuityGap[]; declarations: string[] }> {
+  const row = (
+    await db
+      .select({ rubricsJson: realizationQualifications.rubricsJson })
+      .from(realizationQualifications)
+      .where(
+        and(
+          eq(realizationQualifications.attemptId, input.attemptId),
+          eq(realizationQualifications.projectId, input.projectId),
+          eq(realizationQualifications.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  const criteria: ContinuityCriterion[] = [];
+  try {
+    const rubrics = JSON.parse(row?.rubricsJson || "[]") as Array<{ key?: string; content?: string }>;
+    const evaluation = rubrics.find((rubric) => rubric.key === "evaluation");
+    for (const line of (evaluation?.content ?? "").split("\n")) {
+      if (line.startsWith("satisfied: ")) criteria.push({ status: "satisfied", text: line.slice("satisfied: ".length) });
+      if (line.startsWith("not_satisfied: ")) {
+        criteria.push({ status: "not_satisfied", text: line.slice("not_satisfied: ".length) });
+      }
+    }
+  } catch {
+    /* a malformed rubric does not become a fact */
+  }
+  const establishedGaps: ContinuityGap[] = (analysis?.gaps ?? []).map((gap) => ({
+    nature: gap.nature,
+    title: gap.title,
+    finding: gap.finding,
+    refs: gap.refs,
+  }));
+  return { criteria, establishedGaps, declarations: analysis?.works ?? [] };
+}
+
+export async function authorizedReaderLines(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<string[]> {
+  const scope = () => ({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+    budget: { remainingCalls: 4, remainingChars: 8_000 },
+  });
+  const [contract, qualification, handoff, sdk] = await Promise.all([
+    readAuthorizedContract(scope()),
+    readStudioQualification(scope()),
+    readRealizationHandoffReport(scope()),
+    readSdkOriginalReport(scope()),
+  ]);
+  const lines: string[] = [];
+  const contractText = readableText(contract);
+  const instruction = contractText.split("\n").find((line) => line.startsWith("Instruction: "));
+  if (instruction) lines.push(`Contrat consulté. ${instruction.slice(0, 240)}`);
+  const verdict = "verdict" in qualification ? qualification.verdict : null;
+  if (typeof verdict === "string" && verdict.trim()) {
+    lines.push(`Qualification consultée : ${verdict}. Elle reste distincte de l'avis Nora.`);
+  }
+  const handoffText = readableText(handoff);
+  if (handoffText) lines.push(`Passation consultée. ${handoffText.slice(0, 180)}`);
+  const sdkText = readableText(sdk);
+  if (sdkText) lines.push(`Rapport Cursor consulté. ${sdkText.slice(0, 180)}`);
+  return lines;
+}
+
+function readableText(value: { coverage?: string; content?: string | null }): string {
+  if (value.coverage === "DENIED" || typeof value.content !== "string") return "";
+  return value.content;
+}
+
 function empty(
   attemptId: string,
   status: RealizationContinuityStatus,
@@ -171,6 +293,9 @@ function empty(
     summary: null,
     gaps: [],
     recommendations: [],
+    criteria: [],
+    establishedGaps: [],
+    declarations: [],
   };
 }
[blank-context]
@@ -205,7 +330,19 @@ export function continuityContextSnippets(context: RealizationContinuityContext)
   } else {
     lines.push("Analyse Nora absente. Poursuivre avec les faits accessibles et signaler cette limite. Ne pas inventer d'avis.");
   }
-  for (const gap of context.gaps) lines.push(`Écart signalé : ${gap}`);
+  for (const criterion of context.criteria) {
+    lines.push(
+      criterion.status === "satisfied"
+        ? `Critère satisfait, acquis de cette tentative : ${criterion.text}`
+        : `Critère non satisfait, écart établi : ${criterion.text}`,
+    );
+  }
+  for (const gap of context.establishedGaps) {
+    lines.push(`Écart ${gap.nature} : ${gap.title}. ${gap.finding}`);
+  }
+  for (const declaration of context.declarations) {
+    lines.push(`Déclaration non vérifiée : ${declaration}`);
+  }
   for (const item of context.recommendations) lines.push(`Recommandation, non décidée : ${item}`);
   return lines;
 }
@@ -218,13 +355,18 @@ export async function capitalizeResolvedRealization(input: {
   turnFence?: TurnOwnershipFence;
 }): Promise<{ written: number; deduplicated: number }> {
   if (input.context.status !== "authorized") return { written: 0, deduplicated: 0 };
+  const proofRef = input.context.snapshotRef ?? input.context.qualificationId ?? input.context.attemptId;
   const provenanceBase = {
     sourceKind: "nora" as const,
     sourceId: input.context.attemptId,
-    note: `tentative ${input.context.attemptId} contrat ${input.context.contractId ?? "absent"} qualification ${input.context.qualificationId ?? "absente"} snapshot ${input.context.snapshotRef ?? "absent"}`,
+    note: `tentative ${input.context.attemptId} contrat ${input.context.contractId ?? "absent"} version ${input.context.contractVersion ?? "absente"} qualification ${input.context.qualificationId ?? "absente"} snapshot ${input.context.snapshotRef ?? "absent"} preuve ${proofRef}`,
     contributionKind: "nora_analysis" as const,
   };
-  const items: Array<{ statement: string; kind: "HYPOTHESIS" | "RECOMMENDATION" | "LIMIT"; epistemic: "hypothesized" | "recommended" | "limited" | "observed" }> = [];
+  const items: Array<{
+    statement: string;
+    kind: "FACT" | "HYPOTHESIS" | "RECOMMENDATION" | "LIMIT";
+    epistemic: "established" | "hypothesized" | "recommended" | "limited";
+  }> = [];
   if (!input.context.analysisAvailable) {
     items.push({
       statement: `Analyse Nora absente pour la tentative ${input.context.attemptId}.`,
@@ -232,14 +374,39 @@ export async function capitalizeResolvedRealization(input: {
       epistemic: "limited",
     });
   }
-  for (const gap of input.context.gaps) {
-    const insufficient = /preuve insuffisante|insufficient/i.test(gap);
+  for (const criterion of input.context.criteria) {
+    if (criterion.status === "satisfied") {
+      items.push({
+        statement: `Acquis étayé de la tentative ${input.context.attemptId} : ${criterion.text}`,
+        kind: "FACT",
+        epistemic: "established",
+      });
+    } else {
+      items.push({
+        statement: `Écart établi de la tentative ${input.context.attemptId} : ${criterion.text}`,
+        kind: "FACT",
+        epistemic: "established",
+      });
+    }
+  }
+  for (const gap of input.context.establishedGaps) {
+    const insufficient = gap.nature === "insufficient_proof" || gap.nature === "reserve" || gap.nature === "risk";
+    const corroborated = !insufficient && gap.refs.length > 0;
     items.push({
       statement: insufficient
-        ? `Preuve insuffisante, non une non-conformité avérée : ${gap}`
-        : `Écart signalé, non une décision : ${gap}`,
-      kind: insufficient ? "LIMIT" : "HYPOTHESIS",
-      epistemic: insufficient ? "limited" : "hypothesized",
+        ? `Preuve insuffisante, non une non-conformité avérée : ${gap.title}`
+        : corroborated
+          ? `Écart établi de la tentative ${input.context.attemptId} : ${gap.title}`
+          : `Écart signalé, non corroboré : ${gap.title}`,
+      kind: insufficient ? "LIMIT" : corroborated ? "FACT" : "HYPOTHESIS",
+      epistemic: insufficient ? "limited" : corroborated ? "established" : "hypothesized",
+    });
+  }
+  for (const declaration of input.context.declarations) {
+    items.push({
+      statement: `Déclaration non vérifiée : ${declaration}`,
+      kind: "HYPOTHESIS",
+      epistemic: "hypothesized",
     });
   }
   for (const item of input.context.recommendations) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 126cc856..c8de67e5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -19,8 +19,12 @@ import { newId } from "@/lib/ids";
 import { runNoraCognitiveTurn } from "./run-nora-cognitive-turn";
 import { parseStructuredDossierComposerAttachment } from "./dossier-composer-attachment";
 import {
+  authorizedReaderLines,
   capitalizeResolvedRealization,
   continuityContextSnippets,
+  continuityConductorObservation,
+  continuityMutationHook,
+  realizationSelectionBinding,
   resolveRealizationContinuityContext,
   type RealizationContinuityContext,
 } from "./realization-continuity-context";
@@ -888,6 +892,8 @@ export type TurnResult = {
    * Additive in result_json; never an authority grant.
    */
   turnProjection?: TurnProjection | null;
+  /** Exact dossier selection of this turn. Replay must not replace it with a later snapshot. */
+  realizationSelection?: string | null;
 };
[blank-context]
 /**
@@ -1461,23 +1467,26 @@ export async function postUserMessageAndNora(
       observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
     });
   }
-  const clientTurnKeyBase =
+  const clientTurnKey =
     opts?.clientTurnKey?.trim() ||
     opts?.correlationKey?.trim() ||
     `turn-${newId("auto")}`;
-  const dossierSuffix =
-    continuity && continuity.status !== "denied"
-      ? `|dossier:${continuity.attemptId}:${opts?.realizationAttachment?.observedSnapshotRef?.trim() || continuity.snapshotRef || "current"}`
-      : "";
-  const clientTurnKey = dossierSuffix && !clientTurnKeyBase.includes(dossierSuffix)
-    ? `${clientTurnKeyBase}${dossierSuffix}`
-    : clientTurnKeyBase;
+  const selectionBinding = realizationSelectionBinding(
+    hintedAttempt
+      ? {
+          attemptId: hintedAttempt,
+          observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
+          observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
+        }
+      : null,
+  );
[blank-context]
   const reserved = await reserveTurnCommand({
     conversationId: ctx.conversation.id,
     ownerPilotId: pilotId,
     clientTurnKey,
     content,
+    binding: selectionBinding || undefined,
   });
[blank-context]
   if (reserved.kind === "replay") {
@@ -1610,13 +1619,32 @@ export async function postUserMessageAndNora(
   let conversationalHumanDecisionCreated = false;
[blank-context]
   const existing = await listMessages(pilotId, preparationId);
+  if (hintedAttempt && ctx.project?.id) {
+    continuity = await resolveRealizationContinuityContext({
+      pilotId,
+      projectId: ctx.project.id,
+      attemptId: hintedAttempt,
+      observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
+      observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
+    });
+  }
+  const readerLines =
+    continuity?.status === "authorized" && ctx.project?.id
+      ? await authorizedReaderLines({
+          pilotId,
+          projectId: ctx.project.id,
+          attemptId: continuity.attemptId,
+        })
+      : [];
   const contextSnippets = [
     ...existing
       .filter((m) => m.status === "COMPLETE" && m.id !== reserved.userMessageId)
       .slice(-6)
       .map((m) => `${m.role}: ${m.content.slice(0, 200)}`),
     ...(continuity ? continuityContextSnippets(continuity) : []),
+    ...readerLines,
   ];
+  continuityConductorObservation.lines = contextSnippets;
[blank-context]
   // F4: pre-Nora context ONLY feeds generation. Post-qual preferred ids are resume hints,
   // never claimed as having nourished the reply already produced.
@@ -1792,6 +1820,7 @@ export async function postUserMessageAndNora(
             preparationId,
             operationId: reserved.operationId,
             projectId: ctx.project?.id,
+            attemptId: continuity?.status === "authorized" ? continuity.attemptId : undefined,
             activityContext: {
               conversationId: reserved.conversationId,
               turnCommandId: reserved.commandId,
@@ -1944,6 +1973,16 @@ export async function postUserMessageAndNora(
                 : [];
           // RB-16: contract N/A is not LIMITED — only emit prepare diagnostics when
           // a contract was actually requested (wantsPrepare). No parasite DRAFT.
+          if (continuityMutationHook.beforeEffect) await continuityMutationHook.beforeEffect();
+          if (hintedAttempt && ctx.project?.id) {
+            continuity = await resolveRealizationContinuityContext({
+              pilotId,
+              projectId: ctx.project.id,
+              attemptId: hintedAttempt,
+              observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
+              observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
+            });
+          }
           if (wantsPrepare) {
             const observedSources = Array.isArray(reply.observedToolSources)
               ? reply.observedToolSources
@@ -1959,7 +1998,7 @@ export async function postUserMessageAndNora(
               null;
             const corrective =
               operation === "corrective" || semanticWantsCorrectiveDraft(reply.qualification);
-            const continuityUsable = continuity?.status === "authorized" || continuity?.status === "unavailable";
+            const continuityUsable = continuity?.status === "authorized";
             const filiated = Boolean(continuityUsable && corrective);
             const bridge = await bridgeNoraTurnToContractPreparation({
               pilotId,
@@ -2066,7 +2105,7 @@ export async function postUserMessageAndNora(
             /* observational */
           }
         }
-        if (continuity?.status === "authorized" || continuity?.status === "unavailable") {
+        if (continuity?.status === "authorized") {
           try {
             await capitalizeResolvedRealization({
               pilotId,
@@ -5377,6 +5416,7 @@ export async function postUserMessageAndNora(
       documentSave,
       visualComposition: qualification.visualComposition,
     }),
+    realizationSelection: selectionBinding || null,
   };
[blank-context]
   if (preparedContract?.contractId && resultPayload.turnProjection && ctx.project) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index b973edfc..581d19e8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -133,8 +133,10 @@ export const turnRaceHooks: {
   insideTerminalTxAfterInsert?: (tx: FenceTx) => Promise<void>;
 } = {};
[blank-context]
-export function turnFingerprint(content: string): string {
-  return fingerprintRequest(["v1", content.trim()]);
+export function turnFingerprint(content: string, binding?: string): string {
+  const parts = ["v1", content.trim()];
+  if (binding) parts.push(binding);
+  return fingerprintRequest(parts);
 }
[blank-context]
 function newOwnerToken(): string {
@@ -347,8 +349,10 @@ export async function reserveTurnCommand(args: {
   ownerPilotId: string;
   clientTurnKey: string;
   content: string;
+  /** Structured selection. It participates in the fingerprint and is stored for replay. */
+  binding?: string;
 }): Promise<ReservedTurn | ReplayedTurn> {
-  const fp = turnFingerprint(args.content);
+  const fp = turnFingerprint(args.content, args.binding);
   const clientTurnKey = args.clientTurnKey.trim();
   if (!clientTurnKey) {
     throw new StudioError("INVALID_REQUEST", "clientTurnKey requis");
@@ -532,6 +536,7 @@ export async function reserveTurnCommand(args: {
       ordinalUser,
       ordinalAssistant,
       userMessageId,
+      resultJson: args.binding ? JSON.stringify({ realizationSelection: args.binding }) : null,
       updatedAt: new Date(turnClock.nowMs()),
     });
[blank-context]
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
new file mode 100644
index 00000000..a94b3f28
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
@@ -0,0 +1,724 @@
+/**
+ * C3 finalisation — the real message route, the by-key reader,
+ * the selected snapshot, the conductor context and the capitalization owner.
+ * The provider boundary is simulated. No Nora LIVE call.
+ */
+import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
+
+vi.mock("@/domains/identity/session", () => ({
+  requireStudioSession: vi.fn(),
+}));
+
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  conversationTurnCommands,
+  documents,
+  effectAttempts,
+  humanDecisions,
+  knowledgeAcquis,
+  realizationHandoffs,
+  realizationQualifications,
+  technicalContracts,
+} from "@/db/schema";
+import { POST as postMessage } from "@/app/api/preparations/[preparationId]/messages/route";
+import { GET as getTurnByKey } from "@/app/api/preparations/[preparationId]/turns/by-key/[clientTurnKey]/route";
+import { requireStudioSession } from "@/domains/identity/session";
+import { SIM_PROMPTS } from "@/domains/conversation/provider-simulated-qualification";
+import {
+  continuityConductorObservation,
+  continuityMutationHook,
+} from "@/domains/conversation/realization-continuity-context";
+import { createTechnicalContract } from "@/domains/execution/technical-contract";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+import { analysisStorageLine, type RealizationAnalysis } from "@/domains/proofs/realization-analysis";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+function contractBody(instruction: string): TechnicalContractBody {
+  return withScriptedRestitution({
+    title: "Réalisation",
+    engagements: { willDo: "qualifier", willNotDo: "effet", expectedResult: "version", pilotControl: "D6" },
+    volets: {
+      mission: "continuité",
+      perimeter: "sandbox",
+      capabilitiesAuthority: "scripted",
+      stopConditions: "STOP",
+      proofsSources: "empreinte",
+      integrity: "fingerprint",
+    },
+    instructionText: instruction,
+    risks: [],
+    exclusions: [],
+    acceptance: { criteria: ["stable"], expectedProofs: ["empreinte"] },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: ["pas de rollback automatique"],
+    gitScope: null,
+  });
+}
+
+async function executed(input: {
+  pilotId: string;
+  projectId: string;
+  contractId: string;
+  contractKey: string;
+  version: number;
+  fingerprint: string;
+  snapshot?: string;
+  analysis?: RealizationAnalysis | null;
+  rubricsJson?: string;
+}) {
+  const id = newId("efx");
+  const snapshot = input.snapshot ?? "snap-origin";
+  await db.insert(effectAttempts).values({
+    id,
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    kind: "CURSOR_EXECUTION",
+    status: "COMPLETED",
+    correlationKey: newId("corr"),
+    fingerprint: input.fingerprint,
+    planJson: JSON.stringify({
+      kind: "CURSOR_EXECUTION",
+      effectProviderMode: "SCRIPTED",
+      contractId: input.contractId,
+      contractKey: input.contractKey,
+      contractVersion: input.version,
+      contractFingerprint: input.fingerprint,
+    }),
+    resultJson: JSON.stringify({
+      sendRequestedAt: "2026-11-29T00:00:00.000Z",
+      reportStatus: "DONE",
+      restitutionDossierVersion: 1,
+    }),
+  });
+  const qualificationId = newId("rqual");
+  const limits = [`STUDIO_SNAPSHOT:${snapshot}`];
+  if (input.analysis) limits.push(analysisStorageLine(input.analysis));
+  await db.insert(realizationQualifications).values({
+    id: qualificationId,
+    attemptId: id,
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    status: "RECORDED",
+    rubricsJson: input.rubricsJson ?? "[]",
+    verdict: "PARTIAL",
+    limitsJson: JSON.stringify(limits),
+    historyJson: "[]",
+    createdAt: new Date(),
+    updatedAt: new Date(),
+  });
+  await db.insert(realizationHandoffs).values({
+    id: newId("rho"),
+    attemptId: id,
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    contractId: input.contractId,
+    contractVersion: input.version,
+    contractFingerprint: input.fingerprint,
+    status: "RECORDED",
+    reportMarkdown: "Rapport scripté de la tentative.",
+    manifestJson: "{}",
+  });
+  return { attemptId: id, qualificationId };
+}
+
+function analysisFor(input: {
+  attemptId: string;
+  qualificationId: string;
+  fingerprint: string;
+  snapshot?: string;
+  works?: string[];
+}): RealizationAnalysis {
+  return {
+    version: 1,
+    snapshotRef: input.snapshot ?? "snap-origin",
+    qualificationId: input.qualificationId,
+    attemptId: input.attemptId,
+    contractFingerprint: input.fingerprint,
+    opinion: "reserved",
+    objective: "Lire le bilan",
+    summary: "Un écart est établi. Un déclaratif ne devient pas un acquis.",
+    works: input.works ?? ["Le rapport Cursor affirme une couverture complète."],
+    appreciation: "Avis consultatif.",
+    criteriaLimits: [],
+    gaps: [
+      {
+        title: "Écart observé",
+        nature: "anomaly",
+        criterion: null,
+        finding: "Le comportement observé ne correspond pas au critère.",
+        refs: ["proof:snap-origin"],
+        impact: "La suite doit corriger cet écart.",
+        severity: "significant",
+        recommendation: "Préparer un contrat correctif.",
+        status: "open",
+      },
+      {
+        title: "Preuve insuffisante",
+        nature: "insufficient_proof",
+        criterion: null,
+        finding: "La déclaration Cursor n'est pas une preuve suffisante.",
+        refs: [],
+        impact: "",
+        severity: "minor",
+        recommendation: "",
+        status: "open",
+      },
+    ],
+    impacts: [],
+    recommendations: ["Préparer la correction sans réutiliser l'autorisation."],
+    consultedRefs: [],
+    accessLimits: [],
+    provenance: "NORA_SUBSTITUTE",
+    mode: "substitute",
+  };
+}
+
+async function send(input: {
+  pilotId: string;
+  preparationId: string;
+  key: string;
+  attemptId?: string;
+  snapshot?: string | null;
+  qualificationId?: string | null;
+  content?: string;
+}) {
+  vi.mocked(requireStudioSession).mockResolvedValue({
+    pilotId: input.pilotId,
+    sessionId: "c3-final",
+    authMode: "dev",
+  } as never);
+  return postMessage(
+    new Request("http://127.0.0.1/messages", {
+      method: "POST",
+      headers: { "content-type": "application/json" },
+      body: JSON.stringify({
+        content: input.content ?? SIM_PROMPTS.C3,
+        clientTurnKey: input.key,
+        realizationAttachment: input.attemptId
+          ? {
+              attemptId: input.attemptId,
+              observedSnapshotRef: input.snapshot ?? null,
+              observedQualificationId: input.qualificationId ?? null,
+            }
+          : null,
+      }),
+    }),
+    { params: Promise.resolve({ preparationId: input.preparationId }) },
+  );
+}
+
+async function lookup(pilotId: string, preparationId: string, key: string) {
+  vi.mocked(requireStudioSession).mockResolvedValue({
+    pilotId,
+    sessionId: "c3-final",
+    authMode: "dev",
+  } as never);
+  return getTurnByKey(new Request("http://127.0.0.1/turns"), {
+    params: Promise.resolve({ preparationId, clientTurnKey: key }),
+  });
+}
+
+describe("C3 finalisation on the product path", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+    process.env.STUDIO_LANE = "DEV";
+    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    delete process.env.OPENAI_API_KEY;
+    delete process.env.SFIA_REALIZATION_ANALYSIS_LIVE;
+  });
+
+  afterEach(() => {
+    continuityMutationHook.beforeEffect = null;
+    continuityConductorObservation.lines = null;
+  });
+
+  it("T1 keeps the browser key through the message route and the by-key reader", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t1");
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Origine durable"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    const key = `t1-${attempt.attemptId}`;
+    const first = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect(first.status).toBe(200);
+    const found = await lookup(seeded.pilotId, seeded.preparationId, key);
+    const foundBody = (await found.json()) as { found: boolean; status: string };
+    expect(found.status).toBe(200);
+    expect(foundBody.found).toBe(true);
+    expect(foundBody.status).toBe("COMPLETE");
+
+    const replay = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    const replayBody = (await replay.json()) as { idempotentReplay?: boolean };
+    expect(replay.status).toBe(200);
+    expect(replayBody.idempotentReplay).toBe(true);
+    const contracts = await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.originAttemptId, attempt.attemptId));
+    expect(contracts).toHaveLength(1);
+
+    const divergent = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-other",
+      qualificationId: attempt.qualificationId,
+    });
+    const divergentBody = (await divergent.json()) as { error?: string };
+    expect(divergent.status).toBe(409);
+    expect(divergentBody.error).toBe("PAYLOAD_MISMATCH");
+
+    const second = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      snapshot: "snap-second",
+    });
+    const secondKey = `t1-b-${second.attemptId}`;
+    const other = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: secondKey,
+      attemptId: second.attemptId,
+      snapshot: "snap-second",
+      qualificationId: second.qualificationId,
+    });
+    expect(other.status).toBe(200);
+    const secondFound = await lookup(seeded.pilotId, seeded.preparationId, secondKey);
+    expect(secondFound.status).toBe(200);
+    const stillFirst = await lookup(seeded.pilotId, seeded.preparationId, key);
+    expect(stillFirst.status).toBe(200);
+
+    await db
+      .update(realizationQualifications)
+      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-v2"]) })
+      .where(eq(realizationQualifications.id, attempt.qualificationId));
+    const stored = (
+      await db
+        .select({ resultJson: conversationTurnCommands.resultJson, clientTurnKey: conversationTurnCommands.clientTurnKey })
+        .from(conversationTurnCommands)
+        .where(eq(conversationTurnCommands.clientTurnKey, key))
+    )[0];
+    expect(stored?.clientTurnKey).toBe(key);
+    expect(stored?.resultJson ?? "").toContain("snap-origin");
+    expect(stored?.resultJson ?? "").not.toContain("snap-v2");
+    const resumed = await lookup(seeded.pilotId, seeded.preparationId, key);
+    expect(resumed.status).toBe(200);
+  }, 60_000);
+
+  it("T2 keeps the selected snapshot and rechecks the right before a mutation", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t2");
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Origine droits"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      analysis: null,
+    });
+    await db
+      .update(realizationQualifications)
+      .set({
+        limitsJson: JSON.stringify([
+          "STUDIO_SNAPSHOT:snap-v2",
+          analysisStorageLine({
+            ...analysisFor({
+              attemptId: attempt.attemptId,
+              qualificationId: attempt.qualificationId,
+              fingerprint: origin.fingerprint,
+              snapshot: "snap-v2",
+            }),
+            summary: "SECRET_V2 ne doit pas remplacer la sélection.",
+          }),
+        ]),
+      })
+      .where(eq(realizationQualifications.id, attempt.qualificationId));
+    const substituted = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t2-v1-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect(substituted.status).toBe(200);
+    expect(continuityConductorObservation.lines?.join("\n") ?? "").not.toContain("SECRET_V2");
+    expect(continuityConductorObservation.lines?.join("\n") ?? "").toContain("snap-origin");
+    const noContract = await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.originAttemptId, attempt.attemptId));
+    expect(noContract).toHaveLength(0);
+
+    const live = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      analysis: analysisFor({
+        attemptId: "pending",
+        qualificationId: "pending",
+        fingerprint: origin.fingerprint,
+      }),
+    });
+    const liveAnalysis = analysisFor({
+      attemptId: live.attemptId,
+      qualificationId: live.qualificationId,
+      fingerprint: origin.fingerprint,
+    });
+    await db
+      .update(realizationQualifications)
+      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(liveAnalysis)]) })
+      .where(eq(realizationQualifications.id, live.qualificationId));
+    continuityMutationHook.beforeEffect = async () => {
+      await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, live.attemptId));
+    };
+    const revoked = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t2-revoke-${live.attemptId}`,
+      attemptId: live.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: live.qualificationId,
+    });
+    expect(revoked.status).toBe(200);
+    const revokedContracts = await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.originAttemptId, live.attemptId));
+    expect(revokedContracts).toHaveLength(0);
+    const revokedKnowledge = await db
+      .select()
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    expect(revokedKnowledge).toHaveLength(0);
+    continuityMutationHook.beforeEffect = null;
+
+    const falsified = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    const forged = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t2-fake-${falsified.attemptId}`,
+      attemptId: falsified.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: "rqual_falsifie",
+    });
+    expect(forged.status).toBe(200);
+    const forgedContracts = await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.originAttemptId, falsified.attemptId));
+    expect(forgedContracts).toHaveLength(0);
+
+    const other = await seedPilotProjectWithCognitiveFiliation("c3-t2-other");
+    const foreign = await send({
+      pilotId: other.pilotId,
+      preparationId: other.preparationId,
+      key: `t2-foreign-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+    });
+    expect(foreign.status).toBe(200);
+    expect(continuityConductorObservation.lines?.join("\n") ?? "").toContain("refusée");
+    const foreignContracts = await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.projectId, other.projectId));
+    expect(foreignContracts).toHaveLength(0);
+
+    const bare = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t2-bare-${attempt.attemptId}`,
+    });
+    expect(bare.status).toBe(200);
+    const stillOrigin = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.id, origin.contractId)).limit(1)
+    )[0];
+    expect(stillOrigin?.fingerprint).toBe(origin.fingerprint);
+
+    const missing = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, missing.attemptId));
+    const unavailable = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t2-missing-${missing.attemptId}`,
+      attemptId: missing.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: missing.qualificationId,
+    });
+    expect(unavailable.status).toBe(200);
+    const unavailableLines = continuityConductorObservation.lines?.join("\n") ?? "";
+    expect(unavailableLines).toContain("n'est pas disponible");
+    expect(unavailableLines).not.toContain("Instruction:");
+    const unavailableContracts = await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.originAttemptId, missing.attemptId));
+    expect(unavailableContracts).toHaveLength(0);
+  }, 90_000);
+
+  it("T3 gives the conductor the consulted dossier and does not start a new analysis", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t3");
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Instruction propre au contrat consulté"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const qualificationsBefore = await db
+      .select({ id: realizationQualifications.id })
+      .from(realizationQualifications)
+      .where(eq(realizationQualifications.projectId, seeded.projectId));
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    const full = analysisFor({
+      attemptId: attempt.attemptId,
+      qualificationId: attempt.qualificationId,
+      fingerprint: origin.fingerprint,
+    });
+    await db
+      .update(realizationQualifications)
+      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(full)]) })
+      .where(eq(realizationQualifications.id, attempt.qualificationId));
+    const sent = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t3-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect(sent.status).toBe(200);
+    const lines = continuityConductorObservation.lines?.join("\n") ?? "";
+    expect(lines).toContain("Instruction: Instruction propre au contrat consulté");
+    expect(lines).toContain("Qualification consultée : PARTIAL");
+    expect(lines).toContain("Passation consultée.");
+    expect(lines).toContain("Écart anomaly");
+    expect(lines).not.toContain(SIM_PROMPTS.C3);
+    const without = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    const noAnalysis = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t3-no-analysis-${without.attemptId}`,
+      attemptId: without.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: without.qualificationId,
+    });
+    expect(noAnalysis.status).toBe(200);
+    const noAnalysisLines = continuityConductorObservation.lines?.join("\n") ?? "";
+    expect(noAnalysisLines).toContain("Analyse Nora absente");
+    expect(noAnalysisLines).toContain("Instruction: Instruction propre au contrat consulté");
+    const partial = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, partial.attemptId));
+    await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t3-partial-${partial.attemptId}`,
+      attemptId: partial.attemptId,
+      snapshot: "snap-origin",
+    });
+    expect(continuityConductorObservation.lines?.join("\n") ?? "").not.toContain("Instruction:");
+    const qualificationsAfter = await db
+      .select({ id: realizationQualifications.id })
+      .from(realizationQualifications)
+      .where(eq(realizationQualifications.projectId, seeded.projectId));
+    expect(qualificationsAfter).toHaveLength(qualificationsBefore.length + 3);
+    const dispatched = await db
+      .select()
+      .from(effectAttempts)
+      .where(and(eq(effectAttempts.projectId, seeded.projectId), eq(effectAttempts.status, "DISPATCHED")));
+    expect(dispatched).toHaveLength(0);
+  }, 90_000);
+
+  it("T4 capitalizes a corroborated acquisition and refuses a duplicate or a revoked source", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t4");
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Origine acquis"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const decisionsBefore = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
+    const documentsBefore = await db.select().from(documents).where(eq(documents.preparationId, seeded.preparationId));
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      rubricsJson: JSON.stringify([
+        { key: "evaluation", content: "satisfied: le critère de reprise est atteint\nnot_satisfied: le périmètre annoncé n'est pas tenu" },
+      ]),
+    });
+    const reading = analysisFor({
+      attemptId: attempt.attemptId,
+      qualificationId: attempt.qualificationId,
+      fingerprint: origin.fingerprint,
+    });
+    await db
+      .update(realizationQualifications)
+      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(reading)]) })
+      .where(eq(realizationQualifications.id, attempt.qualificationId));
+    const sent = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect(sent.status).toBe(200);
+    const knowledge = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    const fact = knowledge.find((row) => row.kind === "FACT" && row.statement.includes("critère de reprise"));
+    expect(fact?.statement).toContain(attempt.attemptId);
+    expect(fact?.provenanceJson ?? "").toContain(attempt.qualificationId);
+    expect(fact?.provenanceJson ?? "").toContain("snap-origin");
+    expect(knowledge.some((row) => row.kind === "HYPOTHESIS" && row.statement.includes("Déclaration non vérifiée"))).toBe(true);
+    expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("Écart établi"))).toBe(true);
+    expect(knowledge.some((row) => row.kind === "LIMIT" && row.statement.includes("Preuve insuffisante"))).toBe(true);
+    expect(knowledge.some((row) => row.kind === "RECOMMENDATION")).toBe(true);
+    expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("affirme une couverture"))).toBe(false);
+
+    const replay = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect((await replay.json() as { idempotentReplay?: boolean }).idempotentReplay).toBe(true);
+    const again = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-again-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect(again.status).toBe(200);
+    const knowledgeAfter = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    expect(knowledgeAfter).toHaveLength(knowledge.length);
+
+    const revoked = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      rubricsJson: JSON.stringify([{ key: "evaluation", content: "satisfied: acquis qui ne doit pas être écrit" }]),
+    });
+    continuityMutationHook.beforeEffect = async () => {
+      await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, revoked.attemptId));
+    };
+    await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-revoked-${revoked.attemptId}`,
+      attemptId: revoked.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: revoked.qualificationId,
+    });
+    const knowledgeRevoked = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    expect(knowledgeRevoked.some((row) => row.statement.includes("ne doit pas être écrit"))).toBe(false);
+    const decisionsAfter = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
+    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
+    const documentsAfter = await db.select().from(documents).where(eq(documents.preparationId, seeded.preparationId));
+    expect(documentsAfter).toHaveLength(documentsBefore.length);
+    const originAfter = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.id, origin.contractId)).limit(1)
+    )[0];
+    expect(originAfter?.fingerprint).toBe(origin.fingerprint);
+  }, 90_000);
+});
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c3-project-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c3-project-continuity.pg.test.ts
index 4a110c00..d5ca982a 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c3-project-continuity.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c3-project-continuity.pg.test.ts
@@ -268,7 +268,7 @@ describe("project continuity from a realization", () => {
       fingerprint: origin.fingerprint,
     });
     const other = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, prompt, {
-      clientTurnKey: turnKey,
+      clientTurnKey: `c3-other-${second.attemptId}`,
       realizationAttachment: { attemptId: second.attemptId, observedSnapshotRef: "snap-origin" },
     });
     expect(other.idempotentReplay).not.toBe(true);
