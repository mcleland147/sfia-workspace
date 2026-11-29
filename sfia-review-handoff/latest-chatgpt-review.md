# SFIA Review Pack — FULL — Cycle 08 — Publication du correctif cognitif C1–C5

Date du pack : 29 novembre 2026, Europe/Paris.
Profil Critical. Typologie DELIVERY / GIT PUBLICATION.
Classe NO RELEASE. Version technique 0.0.0-dev.
Ce document remplace la synthèse incomplète du handoff 962376035031056d20d6e930f9e3ab10aeb64108.
Aucun nouveau développement. Le commit produit existait déjà.

## A. Identité Git du candidat

- Dépôt : mcleland147/sfia-workspace
- Branche : sfia/next-ml5-integrated-delivery-20261123
- Commit : 7e67875a88cf732e41ffdf67ccaa4af4e3bd4535
- Parent : 785253fd7003b95af631248da6bdff6279b2e541
- Tree : 90cf1e110b219ecd4d9853708d348d86fcd9920d
- Message : fix(studio-next): harden cognitive output failure recovery
- Publication : fast-forward depuis 785253fd, sans amend, rebase, reset ni force-push
- Distant vérifié : même SHA, même parent, même tree, avance 0, retard 0
- URL : https://github.com/mcleland147/sfia-workspace/commit/7e67875a88cf732e41ffdf67ccaa4af4e3bd4535
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- merge-base avec main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Index produit propre. Non suivis exclus : .tmp-sfia-review/ et projects/sfia-studio-next/web/.tmp-sfia-review/
- Scan du delta : aucun secret, URL de base, jeton ni clé.

## B. Sources et périmètre C1–C5

Sources lues pour cette publication :

- prompts/templates/sfia-cycle-execution-template.md, v2.6, notamment §9.1
- method/sfia-fast-track/core/sfia-cycle-routing-guide.md, v1.4
- projects/sfia-studio-next/governance/SEF.md
- projects/sfia-studio-next/governance/roadmap.md
- projects/sfia-studio-next/governance/environnements-recette-et-promotions.md
- projects/sfia-studio-next/governance/product-versioning.md
- dossier AtelierFlux, commit 8712bc117b9be6211e34ccc825c454e45233d987, §11
- handoff précédent 96237603, synthèse de 81 lignes, jugée incomplète

Le dossier §11 autorise le seul correctif C1–C5, sans GO LIVE, sans promotion et sans modification RECETTE. Le présent cycle publie le candidat déjà construit et son dossier de revue complet.

Périmètre réalisé, sans réouverture :

- C1 : garde à la frontière processFinalOutput, chemin et règle conservés, qualification rendue seulement si la validation canonique l'accepte
- C2 : échec technique de qualification sans création ni rattachement arbitraire ; bail rendu après réclamation
- C3 : activité terminale distincte pour inconnu, échec, interruption, suspension et orientation terminée
- C4 : mesure native d'une émission échouée, inconnue si incomplète, aucune observation si rien n'a été émis
- C5 : tests SDK et PostgreSQL déjà exécutés lors du delivery

## C. Inventaire des 14 fichiers

Statut dans 7e67875a, +1011 / −23 :

- M construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
- M construction/as-built-ml5-provider-native-bounds-20261126.md
- M construction/delivery-history.md
- M web/src/domains/conversation/activity-projection.ts
- M web/src/domains/conversation/cognitive-conductor-terminal.ts
- M web/src/domains/conversation/cognitive-conductor.ts
- M web/src/domains/conversation/nora-adapter.ts
- M web/src/domains/conversation/provider-emission-frontier.ts
- M web/src/domains/conversation/run-nora-cognitive-turn.ts
- M web/src/domains/conversation/semantic-qualification.ts
- M web/src/domains/conversation/service.ts
- A web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
- M web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
- A web/tests/unit/ml5-structured-output-failure.test.ts

Les deux fichiers A sont nouveaux. Leur contenu intégral figure dans le patch final, en lignes ajoutées. Aucun autre fichier produit n'est dans le commit.

## D et E. Contenu intégral et diff complet

Le patch unifié ci-dessous est le `git show` complet de 7e67875a. Il contient chaque ligne ajoutée et retirée, donc le texte entier des deux fichiers nouveaux et le diff de chaque fichier modifié.

Transcription : 28 lignes de contexte vide du diff unifié, représentées par Git comme un seul espace, sont écrites ici par le caractère · afin que ce document passe le contrôle d'espaces finaux du publisher. Les octets exacts restent ceux du commit GitHub.

## F. Reproduction SDK et correction de frontière

SDK réel @openai/agents 0.21.0, modèle en processus, sans réseau. La phrase rédigée par défaut est `Invalid output type: final assistant output did not match the expected schema.` Son empreinte est d57214a42390491f. Le non-streaming ne supprime pas cette rédaction.

Résultats du test ml5-structured-output-failure, passage final :

- qualification valide acceptée par le SDK ;
- status non conforme : le runner lève la phrase rédigée ; l'inspection locale conserve le chemin status et la règle Zod 4 invalid_value ;
- suggestedPreparationTitle non textuel retiré par le contrat déjà existant, qualification acceptée ;
- intent d6.human_decision REQUEST_EFFECT sans opération refusé par validateNoraTurnQualification ;
- un rejet générique avant parse ne fabrique pas de chemin ;
- une qualification COMPLETE n'est pas un échec technique ;
- UNKNOWN devient une activité UNCERTAIN/UNKNOWN ;
- un travail OPEN déjà réclamé est restauré sans COMPLETE ;
- une mesure incomplète reste inconnue et les mesures complètes sont additionnées.

La garde n'assouplit pas le schéma. Elle ne rend la qualification que lorsque le schéma canonique et la validation métier acceptent la sortie. Le champ historique d'AtelierFlux reste non prouvé.

## G. Validation métier canonique

Le test d'intent non autorisé échoue toujours dans validateNoraTurnQualification. Aucun fallback lexical, aucune relance fournisseur, aucun changement de modèle, d'effort ou de plafond. Le gel de composition visuelle n'est pas modifié.

## H et I. Continuité et conservation

ml5-cognitive-failure-continuity.pg.test.ts, PostgreSQL sfia_next_e2e port 5433, un passage vert :

1. un travail OPEN / AWAIT_PILOT est créé avec une conclusion ;
2. deux qualifications UNKNOWN successives ne créent aucun travail et ne changent ni révision, ni objectif, ni conclusion ;
3. un échec après réclamation laisse le même travail OPEN, le bail nul, la conclusion intacte, et n'ajoute qu'une révision de claim ;
4. une qualification CONTINUE reprend le même identifiant et n'en crée pas un second.

## J. États terminaux

terminalObjectiveActivity distingue UNKNOWN, FAILED, INTERRUPTED, la suspension et COMPLETE non suspendu. service.ts l'utilise à la place du couple suspension / COMPLETED. Le test unitaire couvre le cas UNKNOWN. Les suites ml5-a5-cognitive-conductor-terminal et ml5-c15-cognitive-conductor étaient vertes sur l'arbre avant le déplacement de déclaration qui a corrigé la zone morte temporelle ; ce déplacement ne change pas ces fonctions.

## K. Comptabilisation FinOps

summarizeFailedEmissionUsage ignore le comptage d'entrée, n'émet rien sans tentative de génération, laisse la mesure nulle si une tentative n'est pas MEASURED, et additionne entrées et sorties seulement si toutes les tentatives de génération sont mesurées. Le modèle appliqué reste UNVERIFIED. Aucun jeton nul n'est écrit comme fait. Aucun backfill.

Le test de corrélation HTTP attend désormais les champs de mesure du snapshot. Passage final : 3 tests verts. Les suites d'usage, de frontière, d'usage de réponse, d'attribution probe et d'attribution finale étaient vertes sur le même arbre fonctionnel.

## L. Résultats exacts des tests

Campagne combinée, avant la correction de la zone morte temporelle et avant l'ajustement de l'attendu du snapshot : 110 tests verts, 3 échecs. Les échecs étaient le snapshot HTTP devenu plus complet, et deux scénarios de nora-adapter-corrective dont run() n'était pas atteint à cause d'une déclaration utilisée avant initialisation. Aucun de ces trois échecs n'a été laissé dans l'arbre publié.

Après correction, sans relancer toute la campagne : nora-adapter-corrective 10, ml5-http-attempt-finops-correlation 3, ml5-cognitive-failure-continuity 1, ml5-structured-output-failure 8. Total de ce passage : 22 tests verts.

Déjà verts dans la campagne combinée et non modifiés ensuite : finops-probe-attribution 7, ml5-provider-sdk-frontier 2, ml5-cognitive-resource-suspend-turn 1, e2-final-finops-attribution 3, nora-live-output-schema 15, ml5-c15-cognitive-work 2, ml5-provider-emission-frontier 27, ml5-e03-usage-accounting 14, ml5-c15-cognitive-conductor 6, ml5-provider-response-usage 5, ml5-a5-cognitive-conductor-terminal 9.

tsc --noEmit : 16 diagnostics, tous historiques, aucun sous src/. next build : succès. Smoke DEV non authentifié : /login, /portfolio, /settings/consumption et /api/auth/status en 200. Aucun appel Nora.

## M. Identité du build DEV

- URL : http://127.0.0.1:3100
- PID auditeur : 23448
- Répertoire du processus : worktree produit, projects/sfia-studio-next/web
- HEAD de ce worktree : 7e67875a88cf732e41ffdf67ccaa4af4e3bd4535
- BUILD servi et fichier .next/BUILD_ID : -Ebs-0bBH8taZBZzwnh6k
- Lane du fichier d'environnement chargé par le serveur : DEV, port 3100
- Base : 127.0.0.1:5433 / sfia_next_dev
- Marqueur du schéma 029 : colonne preparations.title_revision présente
- L'environnement du processus n'est pas lisible par ps sur cette machine. Le SHA est celui du worktree qui sert ce BUILD.
- Build d'entrée précédent, conservé hors dépôt : ocqwE2XKIzLKTSuHGRNxf
- Aucun nouveau build dans ce cycle de publication.

## N. Réserves, limites et verdict

- L'incident LIVE du 29 novembre n'est pas résolu par cette publication.
- Le champ invalide historique reste non prouvé.
- Le modèle appliqué des tours échoués reste non vérifié.
- F2 non prouvé. Anomalies 01, 02, 03 et 05 ouvertes. Anomalie 04 ouverte.
- Cette publication n'est ni une réception, ni une promotion, ni une autorisation de merge.
- CI : les trois workflows ne déclenchent push et pull_request que vers main, avec filtres de chemins pour les push. Aucun workflow_dispatch n'a été lancé. gh run list --commit 7e67875a ne retourne aucun run. Les runs récents datent du 22 novembre 2026. Verdict : CI NOT TRIGGERED. Ne pas lire cela comme CI PASS.
- RECETTE observée en lecture seule, sans action de ce mandat : PID 34777, répertoire du candidat figé 785253fd, BUILD 1vUakgaqdIX7rRYMZIJQE, /login 200. Aucune migration, aucun redémarrage, aucun appel Nora.

Verdict de ce pack : READY FOR CHATGPT INDEPENDENT REVIEW.

## Instruction ChatGPT

Avant toute réponse à Morris, consulter le commit produit https://github.com/mcleland147/sfia-workspace/commit/7e67875a88cf732e41ffdf67ccaa4af4e3bd4535 et le fichier distant sfia-review-handoff/latest-chatgpt-review.md de la branche sfia/review-handoff.

Examiner le code C1–C5, les deux tests nouveaux, les preuves ci-dessous, les frontières d'autorité, la continuité cognitive, les états terminaux et la comptabilisation FinOps. Ne pas déduire une réception de la seule publication Git.

AtelierFlux : SUSPENDED. R5 IN PROGRESS. ML5 OPEN. Livraison 1 NOT ACCEPTED. Gate C OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Patch intégral

diff --git a/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md b/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
index d3be5a3a..d15457e0 100644
--- a/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
+++ b/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
@@ -2,6 +2,8 @@
·
 Classe : **NO RELEASE** · Lane : **DEV** · Cutover RECETTE : **NON APPLIQUÉ**
·
+Complément 2026-11-29 — une qualification indisponible après échec technique n'ouvre pas de travail et n'en clôt aucun. Le travail déjà réclamé retrouve son état antérieur et son bail est libéré. L'activité terminale distingue le résultat inconnu, l'échec, l'interruption et la suspension d'une orientation terminée.
+
 ## Architecture consolidée (KEEP)
·
 | Frontière | Responsabilité | Source de vérité |
diff --git a/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md b/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
index ddae186f..d0101eea 100644
--- a/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
+++ b/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
@@ -1,5 +1,7 @@
 # As-built — Comptage natif fournisseur, max_tool_calls, FinOps même périmètre (2026-11-26)
·
+Complément 2026-11-29 — une émission HTTP engagée dont `run()` échoue conserve les mesures natives quand elles sont complètes. Une mesure absente reste inconnue, sans jeton nul. Un refus avant émission ne crée pas d'observation. Le modèle appliqué reste `UNVERIFIED` tant qu'il n'est pas prouvé.
+
 ## Causes racines traitées
·
 1. **Estimation `len/3` présentée comme borne** → remplacée, pour enveloppes strictes, par `client.responses.inputTokens.count` (`openai@7.50`) avant émission Responses.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index cf93955c..21087d5c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-COGNITIVE-OUTPUT-FAILURE-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — correctif de robustesse après l'anomalie 04 AtelierFlux
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `785253fd7003b95af631248da6bdff6279b2e541`
+- **commit**: `fix(studio-next): harden cognitive output failure recovery`
+- **schema_revision**: inchangé, `029`
+- **scope**: rejet de sortie structurée, absence de travail parasite, état terminal honnête, observation FinOps d'une émission échouée
+- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN · push produit non inclus
+- **reserves**: l'incident LIVE n'est pas déclaré résolu ; le champ historique d'AtelierFlux reste non prouvé ; F2 non mesuré ; anomalie 05 ouverte
+
 ## delivery_id: DELIV-2026-11-28-ML5-SPACE-DELETION-RESIDUAL-DEV
·
 - **date_local**: 2026-11-28 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index 0348b6e9..4acd9fbd 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -7,6 +7,47 @@ import { newId } from "@/lib/ids";
 export type ActivityNature = "ANNOUNCED" | "OBSERVED" | "COMPLETED" | "UNCERTAIN";
 export type ActivityStatus = "RUNNING" | "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN";
·
+/** Terminal objective line. A missing qualification is not a completed objective. */
+export function terminalObjectiveActivity(input: {
+  replyStatus: string;
+  suspended: boolean;
+  suspendReason: string | null;
+}): { nature: ActivityNature; status: ActivityStatus; summary: string } {
+  if (input.replyStatus === "UNKNOWN") {
+    return {
+      nature: "UNCERTAIN",
+      status: "UNKNOWN",
+      summary: "Résultat du tour inconnu",
+    };
+  }
+  if (input.replyStatus === "FAILED") {
+    return {
+      nature: "UNCERTAIN",
+      status: "FAILED",
+      summary: "Échec technique du tour",
+    };
+  }
+  if (input.replyStatus === "INTERRUPTED") {
+    return {
+      nature: "UNCERTAIN",
+      status: "LIMITED",
+      summary: "Tour interrompu",
+    };
+  }
+  if (input.suspended) {
+    return {
+      nature: "UNCERTAIN",
+      status: "LIMITED",
+      summary: `Travail cognitif suspendu (${input.suspendReason ?? "LIMIT"})`,
+    };
+  }
+  return {
+    nature: "COMPLETED",
+    status: "COMPLETED",
+    summary: "Orientation du travail terminée",
+  };
+}
+
 export type ActivityEventInput = {
   conversationId: string;
   turnCommandId: string;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
index 95ca8f11..85ae00df 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
@@ -8,6 +8,37 @@ import type { NoraTurnQualification } from "./semantic-qualification";
·
 export type CognitiveWorkTerminalStatus = "OPEN" | "COMPLETE" | "SUSPENDED";
·
+/**
+ * A technical qualification failure is not a completed objective.
+ * An existing work returns to the status it had before the claim.
+ * A work created by this turn is left suspended, not complete.
+ */
+export function restoreWorkAfterTechnicalFailure(prior: {
+  status: string | null;
+  interruptCause: string | null;
+  createdThisTurn: boolean;
+}): { status: CognitiveWorkTerminalStatus; interruptCause: string | null } {
+  if (prior.createdThisTurn) {
+    return {
+      status: "SUSPENDED",
+      interruptCause: "PROCESS_OR_LEASE_INTERRUPT",
+    };
+  }
+  if (prior.status === "SUSPENDED") {
+    return {
+      status: "SUSPENDED",
+      interruptCause: prior.interruptCause ?? "PROCESS_OR_LEASE_INTERRUPT",
+    };
+  }
+  if (prior.status === "COMPLETE") {
+    return { status: "COMPLETE", interruptCause: prior.interruptCause };
+  }
+  return {
+    status: "OPEN",
+    interruptCause: prior.interruptCause ?? "AWAIT_PILOT",
+  };
+}
+
 export function resolveCognitiveWorkTerminalStatus(input: {
   suspended: boolean;
   production: Pick<CognitiveProductionState, "status">;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 8a590c79..54a0283f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -12,6 +12,7 @@ import {
   accumulateResources,
   checkpointCognitiveWork,
   evaluateGlobalResourceEnvelope,
+  getCognitiveWork,
   heartbeatCognitiveWork,
   openOrResumeCognitiveWork,
   releaseCognitiveWorkLease,
@@ -25,7 +26,10 @@ import {
   type InvestigationState,
 } from "./investigation-state";
 import type { NoraTurnQualification } from "./semantic-qualification";
-import { resolveCognitiveWorkTerminalStatus } from "./cognitive-conductor-terminal";
+import {
+  resolveCognitiveWorkTerminalStatus,
+  restoreWorkAfterTechnicalFailure,
+} from "./cognitive-conductor-terminal";
·
 /** Fingerprint of measurable progress — sources, conclusions, remaining work, questions. */
 function progressFingerprint(state: InvestigationState): string {
@@ -59,6 +63,8 @@ export type ConductorSegmentResult = {
   resourcesDelta: Partial<CognitiveResources>;
   /** Semantic signal: more read-only work remains useful. */
   continueWork: boolean;
+  /** Provider or schema failure. Not an independent objective and not a success. */
+  technicalFailure?: boolean;
   production?: Partial<CognitiveProductionState>;
 };
·
@@ -107,6 +113,21 @@ export type ConductorRunResult = {
 export async function runCognitiveConductor(
   input: ConductorRunInput,
 ): Promise<ConductorRunResult> {
+  let priorStatus: string | null = null;
+  let priorInterrupt: string | null = null;
+  if (input.workId && input.forceNewWork !== true) {
+    try {
+      const existing = await getCognitiveWork({
+        pilotId: input.pilotId,
+        workId: input.workId,
+      });
+      priorStatus = existing.status;
+      priorInterrupt = existing.interruptCause;
+    } catch {
+      priorStatus = null;
+      priorInterrupt = null;
+    }
+  }
   const opened = await openOrResumeCognitiveWork({
     pilotId: input.pilotId,
     preparationId: input.preparationId,
@@ -128,6 +149,7 @@ export async function runCognitiveConductor(
   let replyText = "";
   let qualification: NoraTurnQualification | null = null;
   let suspended = false;
+  let technicalFailure = false;
   let suspendReason: string | null = null;
   let segmentsRun = 0;
·
@@ -305,6 +327,13 @@ export async function runCognitiveConductor(
       suspendReason = "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION";
     }
·
+    if (segment.technicalFailure) {
+      technicalFailure = true;
+      replyText = segment.replyText || replyText;
+      qualification = segment.qualification ?? qualification;
+      break;
+    }
+
     const nextProgressKey = progressFingerprint(investigation);
     if (nextProgressKey === lastProgressKey && segment.continueWork) {
       stagnantSegments += 1;
@@ -552,6 +581,38 @@ export async function runCognitiveConductor(
     });
   }
·
+  if (technicalFailure) {
+    const restored = restoreWorkAfterTechnicalFailure({
+      status: priorStatus,
+      interruptCause: priorInterrupt,
+      createdThisTurn: !opened.resumed,
+    });
+    await releaseCognitiveWorkLease({
+      workId: work.id,
+      ownerToken,
+      status: restored.status,
+      interruptCause: restored.interruptCause,
+    });
+    return {
+      work: {
+        ...work,
+        status: restored.status,
+        interruptCause: restored.interruptCause,
+        ownerToken: null,
+        leaseUntil: null,
+      },
+      ownerToken,
+      resumed: opened.resumed,
+      segmentsRun,
+      replyText,
+      qualification,
+      investigation: work.state,
+      suspended: false,
+      suspendReason: null,
+      production,
+    };
+  }
+
   const {
     status: terminalStatus,
     awaitPilot,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index d27d7b70..3252d67a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -31,7 +31,9 @@ import {
   attachConfiguredLiveCampaignFromEnv,
   bindProviderContinuityContext,
   ensureFrontierOpenAIClientInstalled,
+  getHttpAttemptsSnapshot,
   runWithProviderEmissionStoreAsync,
+  summarizeFailedEmissionUsage,
 } from "./provider-emission-frontier";
 import {
   planProviderContinuity,
@@ -42,11 +44,14 @@ import {
 import { recordNoraProviderUsageWithHttpCorrelation } from "./usage-accounting";
 import {
   NoraTurnQualificationAgentSchema,
+  inspectLiveStructuredOutput,
   NoraTurnQualificationLiveOutputSchema,
   NoraTurnQualificationSchema,
+  prepareLiveStructuredOutput,
   unavailableQualification,
   validateNoraTurnQualification,
   type NoraTurnQualification,
+  type StructuredOutputInspection,
 } from "./semantic-qualification";
·
 export type NoraGenerateInput = {
@@ -890,6 +895,76 @@ function buildPrompt(input: NoraGenerateInput, policy: CognitivePolicy): string
   return parts.join("\n");
 }
·
+/** Agents SDK replaces every final-output failure with this sentence when model data is redacted. */
+export const SDK_REDACTED_FINAL_OUTPUT_MESSAGE =
+  "Invalid output type: final assistant output did not match the expected schema.";
+
+export type LiveStructuredOutputCapture = StructuredOutputInspection & {
+  sdkRedacted: boolean;
+  recoveredLocallyValid: boolean;
+};
+
+/**
+ * Keep the canonical Zod object as outputType. Capture the field path before
+ * the SDK discards it, and apply the existing non-string title detach first.
+ * A locally valid qualification is returned instead of the redacted failure.
+ * An invalid qualification is still rejected. No provider retry.
+ */
+export function bindLiveStructuredOutputGuard(agent: {
+  processFinalOutput?: (output: string) => unknown;
+}): LiveStructuredOutputCapture {
+  const capture: LiveStructuredOutputCapture = {
+    jsonValid: true,
+    locallyValid: true,
+    path: null,
+    rule: null,
+    detachedTitle: false,
+    sdkRedacted: false,
+    recoveredLocallyValid: false,
+  };
+  if (typeof agent.processFinalOutput !== "function") return capture;
+  const original = agent.processFinalOutput.bind(agent);
+  agent.processFinalOutput = (output: string) => {
+    const inspection = inspectLiveStructuredOutput(output);
+    capture.jsonValid = inspection.jsonValid;
+    capture.locallyValid = inspection.locallyValid;
+    capture.path = inspection.path;
+    capture.rule = inspection.rule;
+    capture.detachedTitle = inspection.detachedTitle;
+    let prepared = output;
+    if (inspection.jsonValid && inspection.detachedTitle) {
+      try {
+        const parsed = JSON.parse(output) as unknown;
+        prepared = JSON.stringify(prepareLiveStructuredOutput(parsed).value);
+      } catch {
+        prepared = output;
+      }
+    }
+    try {
+      return original(prepared);
+    } catch (error) {
+      const message = error instanceof Error ? error.message : "";
+      capture.sdkRedacted = message.includes(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
+      if (inspection.locallyValid && inspection.jsonValid) {
+        let parsed: unknown;
+        try {
+          parsed = JSON.parse(prepared);
+        } catch {
+          throw error;
+        }
+        const business = validateNoraTurnQualification(parsed);
+        if (business.ok) {
+          capture.recoveredLocallyValid = true;
+          capture.rule = "sdk_rejected_locally_valid";
+          return business.value;
+        }
+      }
+      throw error;
+    }
+  };
+  return capture;
+}
+
 async function configureSdkTracingSafe(): Promise<void> {
   // Macro-lot 1: local filtered processors (or OFF). Never leave default exporters
   // that could print model/tool payloads; never register a remote OpenAI exporter.
@@ -1216,6 +1291,7 @@ async function runLiveWithToolsInner(
     "10. Expliquer l'appréciation (preparationAssessmentExplanation) — jamais un GO de création.",
   ].join("\n");
·
+  let structuredCapture: LiveStructuredOutputCapture | null = null;
   const agent = new Agent({
     name: "Nora",
     instructions: QUALIFICATION_INSTRUCTIONS,
@@ -1232,6 +1308,7 @@ async function runLiveWithToolsInner(
       ? NoraTurnQualificationLiveOutputSchema
       : NoraTurnQualificationAgentSchema,
   });
+  structuredCapture = bindLiveStructuredOutputGuard(agent);
·
   const prompt = buildPrompt(input, policy);
   const maxTurns = maxTurnsForPolicy(policy);
@@ -1289,8 +1366,8 @@ async function runLiveWithToolsInner(
     }
     const attemptId = admission.attemptId;
     // Structured qualification never surfaces provisional JSON to the Pilote (A3).
-    // Non-stream avoids Agents SDK stream_drain REDACTED schema failures (fp d57214)
-    // observed on tool-heavy investigation turns (CampusNova 2026-11-19).
+    // Non-stream did not remove fingerprint d57214 (CampusNova 2026-11-19 and
+    // AtelierFlux 2026-11-29). That sentence is the SDK redaction constant.
     streamingAttempted = true;
     emitObs({
       event_name: "d3.nora.provider_attempt",
@@ -1447,11 +1524,21 @@ async function runLiveWithToolsInner(
     } catch (streamErr) {
       const cat = categorizeProviderError(streamErr);
       streamingNotes = cat.category;
+      if (
+        structuredCapture &&
+        streamErr instanceof Error &&
+        streamErr.message.includes(SDK_REDACTED_FINAL_OUTPUT_MESSAGE)
+      ) {
+        structuredCapture.sdkRedacted = true;
+      }
       // Once run() was invoked, contact is at best UNCERTAIN — message text is NOT proof of non-send.
-      // No automatic second run() after any exception from the first invocation.
+      // A committed HTTP attempt is proof of emission. No automatic second run().
+      const failedEmission = summarizeFailedEmissionUsage(getHttpAttemptsSnapshot());
       const contact: "YES" | "NO" | "UNCERTAIN" = streamingDelivered
         ? "YES"
-        : "UNCERTAIN";
+        : failedEmission.emitted
+          ? "YES"
+          : "UNCERTAIN";
       providerContacted = contact;
       attempts.push({
         attemptId,
@@ -1502,13 +1589,95 @@ async function runLiveWithToolsInner(
           streaming_delivered: diag.streaming_delivered,
           cause_depth: diag.cause_depth,
           tool_calls_observed: diag.tool_calls_observed,
-          zod_issue_path: diag.zod_issue_path,
-          validation_rule_hint: diag.validation_rule_hint,
+          zod_issue_path: diag.zod_issue_path ?? structuredCapture?.path ?? null,
+          validation_rule_hint:
+            diag.validation_rule_hint ??
+            (structuredCapture?.sdkRedacted
+              ? structuredCapture.rule
+                ? `sdk_redacted:${structuredCapture.rule}`
+                : "sdk_redacted_detail_unavailable"
+              : structuredCapture?.rule ?? null),
           msg_fingerprint: diag.msg_fingerprint,
           live_output_schema: "plain_omit_visual",
         },
       });
·
+      if (failedEmission.emitted) {
+        const measured = failedEmission.measured;
+        providerUsage = measured
+          ? extractProviderUsageFromRunResult({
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
+            })
+          : extractProviderUsageFromRunResult(null);
+        const usageIdentity = input.usageIdentity;
+        void recordNoraProviderUsageWithHttpCorrelation({
+          runResult: measured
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
+          status: cat.interrupted ? "interrupted" : "uncertain",
+          operation: "nora.generate_reply",
+          attemptId,
+          generationId,
+          cognitiveWorkId: input.cognitiveWorkId ?? null,
+          segmentIndex: input.segmentIndex ?? null,
+          conversationId:
+            usageIdentity?.conversationId ??
+            input.toolScope?.activityContext?.conversationId ??
+            null,
+          turnId:
+            usageIdentity?.turnId ??
+            input.toolScope?.activityContext?.turnCommandId ??
+            null,
+          projectId: usageIdentity?.projectId ?? input.toolScope?.projectId ?? null,
+          preparationId:
+            usageIdentity?.preparationId ?? input.toolScope?.preparationId ?? null,
+          ownerPilotId:
+            usageIdentity?.ownerPilotId ??
+            input.toolScope?.pilotId ??
+            input.toolScope?.activityContext?.ownerPilotId ??
+            null,
+          modelRequested: policy.modelRequested,
+          effortRequested: policy.effortRequested,
+          modelApplied: "UNVERIFIED",
+          effortApplied: "UNVERIFIED",
+          errorCategory: cat.category,
+          callOrdinal: 0,
+          correlationLimits: measured
+            ? ["FAILED_EMISSION_USAGE_MEASURED"]
+            : ["FAILED_EMISSION_USAGE_UNKNOWN"],
+        }).catch(() => {
+          /* persistence failure must not hide the cognitive failure */
+        });
+      }
+
       const toolsOnErr = policy.budgets.maxD4ToolCalls - initialBudget.remainingCalls;
       const sourcesOnErr = sourceJournal.entries.slice();
       const consulted = sourcesOnErr.filter(
@@ -1628,6 +1797,7 @@ async function runLiveWithToolsInner(
         toolCallsObserved: toolsOnErr,
         d4CharsReturned: policy.budgets.maxD4CharsReturned - initialBudget.remainingChars,
         observedToolSources: sourcesOnErr,
+        usage: providerUsage,
         qualification: unavailableQualification(cat.category),
       };
     }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index ff2b902a..ef357ed0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -131,6 +131,8 @@ export type CampaignEnvelope = {
·
 export type InputBoundKind = "native" | "demonstrable" | "estimate" | null;
·
+export type HttpUsageState = "NOT_PARSED" | "MEASURED" | "ABSENT";
+
 export type HttpAttemptRecord = {
   attemptId: string;
   campaignId: string | null;
@@ -143,8 +145,36 @@ export type HttpAttemptRecord = {
   urlHost: string;
   modelHint: string | null;
   createdAtMs: number;
+  usageState: HttpUsageState;
+  measuredInputTokens: number | null;
+  measuredOutputTokens: number | null;
+  measuredTotalTokens: number | null;
+  measuredCachedInputTokens: number | null;
+  measuredReasoningTokens: number | null;
+  providerResponseId: string | null;
 };
·
+function unsetMeasuredUsage(): Pick<
+  HttpAttemptRecord,
+  | "usageState"
+  | "measuredInputTokens"
+  | "measuredOutputTokens"
+  | "measuredTotalTokens"
+  | "measuredCachedInputTokens"
+  | "measuredReasoningTokens"
+  | "providerResponseId"
+> {
+  return {
+    usageState: "NOT_PARSED",
+    measuredInputTokens: null,
+    measuredOutputTokens: null,
+    measuredTotalTokens: null,
+    measuredCachedInputTokens: null,
+    measuredReasoningTokens: null,
+    providerResponseId: null,
+  };
+}
+
 export type EmissionReservation =
   | {
       ok: true;
@@ -1128,11 +1158,99 @@ export function injectMaxToolCallsForHostedCampaign(
 export type HttpAttemptSnapshot = {
   attemptId: string;
   state: HttpAttemptState;
+  kind: EmissionAttemptKind;
   campaignId: string | null;
   modelHint: string | null;
   urlHost: string;
+  usageState: HttpUsageState;
+  measuredInputTokens: number | null;
+  measuredOutputTokens: number | null;
+  measuredTotalTokens: number | null;
+  measuredCachedInputTokens: number | null;
+  measuredReasoningTokens: number | null;
+  providerResponseId: string | null;
 };
·
+export type FailedEmissionUsage = {
+  emitted: boolean;
+  measured: {
+    inputTokens: number;
+    outputTokens: number;
+    totalTokens: number;
+    cachedInputTokens: number | null;
+    reasoningTokens: number | null;
+    providerRequests: number;
+  } | null;
+};
+
+function rememberResponseUsage(
+  attemptId: string,
+  native: ReturnType<typeof extractResponseNativeUsage>,
+): void {
+  const rec = store().attempts.get(attemptId);
+  if (!rec) return;
+  rec.providerResponseId = native.responseId;
+  rec.measuredInputTokens = native.inputTokens;
+  rec.measuredOutputTokens = native.outputTokens;
+  rec.measuredTotalTokens = native.totalTokens;
+  rec.measuredCachedInputTokens = native.cachedInputTokens;
+  rec.measuredReasoningTokens = native.reasoningTokens;
+  rec.usageState =
+    native.inputTokens != null && native.outputTokens != null ? "MEASURED" : "ABSENT";
+}
+
+/**
+ * Sum native measurements only when every generation attempt was measured.
+ * A missing figure stays unknown. Reserved estimates are not observations.
+ * Input-token-count calls are not generation consumption.
+ */
+export function summarizeFailedEmissionUsage(
+  attempts: HttpAttemptSnapshot[],
+): FailedEmissionUsage {
+  const generation = attempts.filter(
+    (attempt) =>
+      attempt.kind !== "http.input_tokens_count" &&
+      (attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN"),
+  );
+  if (generation.length === 0) return { emitted: false, measured: null };
+  const complete = generation.every(
+    (attempt) =>
+      attempt.usageState === "MEASURED" &&
+      attempt.measuredInputTokens != null &&
+      attempt.measuredOutputTokens != null,
+  );
+  if (!complete) return { emitted: true, measured: null };
+  let inputTokens = 0;
+  let outputTokens = 0;
+  let totalTokens = 0;
+  let cachedInputTokens = 0;
+  let reasoningTokens = 0;
+  let cachedKnown = true;
+  let reasoningKnown = true;
+  for (const attempt of generation) {
+    inputTokens += attempt.measuredInputTokens ?? 0;
+    outputTokens += attempt.measuredOutputTokens ?? 0;
+    totalTokens +=
+      attempt.measuredTotalTokens ??
+      (attempt.measuredInputTokens ?? 0) + (attempt.measuredOutputTokens ?? 0);
+    if (attempt.measuredCachedInputTokens == null) cachedKnown = false;
+    else cachedInputTokens += attempt.measuredCachedInputTokens;
+    if (attempt.measuredReasoningTokens == null) reasoningKnown = false;
+    else reasoningTokens += attempt.measuredReasoningTokens;
+  }
+  return {
+    emitted: true,
+    measured: {
+      inputTokens,
+      outputTokens,
+      totalTokens,
+      cachedInputTokens: cachedKnown ? cachedInputTokens : null,
+      reasoningTokens: reasoningKnown ? reasoningTokens : null,
+      providerRequests: generation.length,
+    },
+  };
+}
+
 /** Read-only ALS view of HTTP attempts that reached commit or uncertain (no bodies). */
 export function getHttpAttemptsSnapshot(): HttpAttemptSnapshot[] {
   const s = getFrontierAlsStore();
@@ -1143,9 +1261,17 @@ export function getHttpAttemptsSnapshot(): HttpAttemptSnapshot[] {
     out.push({
       attemptId: rec.attemptId,
       state: rec.state,
+      kind: rec.kind,
       campaignId: rec.campaignId,
       modelHint: rec.modelHint,
       urlHost: rec.urlHost,
+      usageState: rec.usageState,
+      measuredInputTokens: rec.measuredInputTokens,
+      measuredOutputTokens: rec.measuredOutputTokens,
+      measuredTotalTokens: rec.measuredTotalTokens,
+      measuredCachedInputTokens: rec.measuredCachedInputTokens,
+      measuredReasoningTokens: rec.measuredReasoningTokens,
+      providerResponseId: rec.providerResponseId,
     });
   }
   return out;
@@ -1395,6 +1521,7 @@ export function reserveHttpEmission(input: {
       urlHost: safeHost(input.url),
       modelHint: model || null,
       createdAtMs: Date.now(),
+      ...unsetMeasuredUsage(),
     });
     return {
       ok: true,
@@ -1454,6 +1581,7 @@ export function reserveHttpEmission(input: {
       urlHost: safeHost(input.url),
       modelHint: model || null,
       createdAtMs: Date.now(),
+      ...unsetMeasuredUsage(),
     });
     return {
       ok: true,
@@ -1686,6 +1814,7 @@ export function reserveHttpEmission(input: {
     urlHost: safeHost(input.url),
     modelHint: model || null,
     createdAtMs: Date.now(),
+    ...unsetMeasuredUsage(),
   });
·
   return {
@@ -2306,6 +2435,7 @@ export function createFrontierAwareFetch(
             responseId = native.responseId;
             measuredInputTokens = native.inputTokens;
             measuredOutputTokens = native.outputTokens;
+            rememberResponseUsage(reservation.attemptId, native);
             const reconciled = reconcileHostedSearchUsage({
               reservedMaxToolCalls: hostedSearchDelta,
               observed: native.hostedWebSearch,
@@ -2364,6 +2494,7 @@ export function createFrontierAwareFetch(
         try {
           const parsed = (await res.clone().json()) as unknown;
           const native = extractResponseNativeUsage(parsed);
+          rememberResponseUsage(reservation.attemptId, native);
           if (native.inputTokens != null) measuredInputTokens = native.inputTokens;
           if (native.outputTokens != null) measuredOutputTokens = native.outputTokens;
           // Embeddings often expose usage.total_tokens only.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 562f533c..244de644 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -71,6 +71,11 @@ export type NoraCognitiveTurnInput = NoraGenerateInput & {
   objective?: string;
   expectedOutcome?: string;
   maxSegmentsThisInvocation?: number;
+  /**
+   * Test seam. Production callers leave this unset and use generateNoraReply.
+   * It must not be wired from an HTTP route.
+   */
+  generateReply?: (input: NoraGenerateInput) => Promise<NoraGenerateResult>;
 };
·
 export type NoraCognitiveTurnResult = NoraGenerateResult & {
@@ -476,6 +481,26 @@ export function inventoryResolvedCount(investigation: InvestigationState): numbe
  * Incomplete coverage must NOT cancel legitimate AWAIT_PILOT / SUSPEND / COMPLETE.
  * No scenario-specific thresholds (removed examined≥50 near-complete exception).
  */
+/** A missing provider qualification is not a semantic relation. */
+export function isTechnicalQualificationFailure(reply: {
+  status: string;
+  qualification?: { status?: string } | null;
+}): boolean {
+  if (reply.status === "COMPLETE") return false;
+  const qualificationStatus = reply.qualification?.status;
+  if (
+    qualificationStatus === "QUALIFIED" ||
+    qualificationStatus === "NEEDS_CLARIFICATION"
+  ) {
+    return false;
+  }
+  return (
+    reply.status === "UNKNOWN" ||
+    reply.status === "INTERRUPTED" ||
+    reply.status === "FAILED"
+  );
+}
+
 export function semanticContinueWork(
   qualification: NoraTurnQualification | null,
   investigation: InvestigationState,
@@ -989,6 +1014,7 @@ export async function runNoraCognitiveTurn(
   input: NoraCognitiveTurnInput,
 ): Promise<NoraCognitiveTurnResult> {
   const segmentBox: { reply: NoraGenerateResult | null } = { reply: null };
+  const generate = input.generateReply ?? generateNoraReply;
·
   // C19: expose candidate works so Nora can emit cognitiveWorkRelation / proposed id.
   const candidates = await listCognitiveWorksForPreparation({
@@ -1016,7 +1042,7 @@ export async function runNoraCognitiveTurn(
     const probePolicy =
       input.policyOverride ??
       buildCognitivePolicy(input.userText, undefined, { profileHint: "analyse" });
-    probeReply = await generateNoraReply({
+    probeReply = await generate({
       userText: input.userText,
       contextSnippets: [...input.contextSnippets, candidateSnippet, "attachment=PENDING_SEMANTIC"],
       knowledgeSnippets: input.knowledgeSnippets,
@@ -1035,6 +1061,21 @@ export async function runNoraCognitiveTurn(
       },
     });
     segmentBox.reply = probeReply;
+    if (isTechnicalQualificationFailure(probeReply)) {
+      return {
+        ...probeReply,
+        conductor: {
+          workId: "",
+          revision: 0,
+          segmentsRun: 0,
+          resumed: false,
+          suspended: false,
+          suspendReason: null,
+          investigation: createEmptyInvestigation(input.userText),
+          production: { kind: "REPLY", status: "FAILED", parts: [] },
+        },
+      };
+    }
     attachment = await resolveCognitiveWorkAttachment({
       pilotId: input.pilotId,
       preparationId: input.preparationId,
@@ -1558,7 +1599,7 @@ export async function runNoraCognitiveTurn(
           useContinuation,
           hasPriorAcquis,
         });
-        reply = await generateNoraReply({
+        reply = await generate({
           userText: !useContinuation
               ? input.userText
               : `${input.userText}${continuationHint}`,
@@ -1659,11 +1700,10 @@ export async function runNoraCognitiveTurn(
       // Stamp filiation on investigation for READY/DRAFT consumers.
       investigation.cognitiveWorkId = work.id;
       investigation.cognitiveRevision = work.revision;
-      const continueWork = semanticContinueWork(
-        reply.qualification,
-        investigation,
-        reply,
-      );
+      const technicalFailure = isTechnicalQualificationFailure(reply);
+      const continueWork =
+        !technicalFailure &&
+        semanticContinueWork(reply.qualification, investigation, reply);
       const usage = usageFromReply(reply);
       const production = documentProductionFromReply(
         work,
@@ -1677,6 +1717,7 @@ export async function runNoraCognitiveTurn(
         investigation,
         generationId: reply.generationId,
         continueWork,
+        technicalFailure,
         resourcesDelta: {
           inputTokens: usage.inputTokens,
           outputTokens: usage.outputTokens,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 43f77c9d..7743ab75 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -478,12 +478,78 @@ const PILOTAGE_CAPS = new Set<StudioCapabilityId>([
·
 /** A bad title suggestion must not fail an otherwise valid qualification. */
 export function detachUnusablePreparationTitle(raw: unknown): unknown {
-  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return raw;
+  return prepareLiveStructuredOutput(raw).value;
+}
+
+/**
+ * Apply the existing title contract before Agents SDK validation.
+ * A non-string suggestedPreparationTitle is dropped. The rest of the object
+ * is left untouched. This is not a schema relaxation.
+ */
+export function prepareLiveStructuredOutput(raw: unknown): {
+  value: unknown;
+  detachedTitle: boolean;
+} {
+  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
+    return { value: raw, detachedTitle: false };
+  }
   const record = { ...(raw as Record<string, unknown>) };
-  if (record.suggestedPreparationTitle !== undefined && typeof record.suggestedPreparationTitle !== "string") {
+  const title = record.suggestedPreparationTitle;
+  if (title !== undefined && typeof title !== "string") {
     delete record.suggestedPreparationTitle;
+    return { value: record, detachedTitle: true };
+  }
+  return { value: raw, detachedTitle: false };
+}
+
+const STRUCTURED_PATH = /^[A-Za-z0-9_.\[\]]{1,160}$/;
+const STRUCTURED_RULE = /^[a-z0-9_]{1,40}$/;
+
+export type StructuredOutputInspection = {
+  jsonValid: boolean;
+  locallyValid: boolean;
+  path: string | null;
+  rule: string | null;
+  detachedTitle: boolean;
+};
+
+/** Structural rejection only — never the model payload or issue message. */
+export function inspectLiveStructuredOutput(text: string): StructuredOutputInspection {
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(text);
+  } catch {
+    return {
+      jsonValid: false,
+      locallyValid: false,
+      path: null,
+      rule: "json_parse",
+      detachedTitle: false,
+    };
+  }
+  const prepared = prepareLiveStructuredOutput(parsed);
+  const local = NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value);
+  if (local.success) {
+    return {
+      jsonValid: true,
+      locallyValid: true,
+      path: null,
+      rule: null,
+      detachedTitle: prepared.detachedTitle,
+    };
   }
-  return record;
+  const issue = local.error.issues[0];
+  const joined = (issue?.path ?? []).map((part) => String(part)).join(".");
+  const path = joined && STRUCTURED_PATH.test(joined) ? joined : "(root)";
+  const code = issue?.code ?? "schema";
+  const rule = STRUCTURED_RULE.test(code) ? code : "schema";
+  return {
+    jsonValid: true,
+    locallyValid: false,
+    path,
+    rule,
+    detachedTitle: prepared.detachedTitle,
+  };
 }
·
 export function validateNoraTurnQualification(raw: unknown): QualificationValidation {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 9fa6b6a4..233bf8e3 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1804,7 +1804,14 @@ export async function postUserMessageAndNora(
           }
         : null;
       try {
-        const { appendActivityEvent } = await import("./activity-projection");
+        const { appendActivityEvent, terminalObjectiveActivity } = await import(
+          "./activity-projection"
+        );
+        const objectiveTerminal = terminalObjectiveActivity({
+          replyStatus: reply.status,
+          suspended: turn.conductor.suspended,
+          suspendReason: turn.conductor.suspendReason,
+        });
         // Close provisional objective — do not announce a redundant « réponse disponible ».
         await appendActivityEvent({
           conversationId: reserved.conversationId,
@@ -1812,11 +1819,9 @@ export async function postUserMessageAndNora(
           ownerPilotId: pilotId,
           generationId: reply.generationId ?? null,
           phase: "nora.objective",
-          nature: turn.conductor.suspended ? "UNCERTAIN" : "COMPLETED",
-          status: turn.conductor.suspended ? "LIMITED" : "COMPLETED",
-          summary: turn.conductor.suspended
-            ? `Travail cognitif suspendu (${turn.conductor.suspendReason ?? "LIMIT"})`
-            : "Orientation du travail terminée",
+          nature: objectiveTerminal.nature,
+          status: objectiveTerminal.status,
+          summary: objectiveTerminal.summary,
           ownerToken: reserved.ownerToken,
         });
       } catch {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
new file mode 100644
index 00000000..66ebe3f5
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
@@ -0,0 +1,200 @@
+/**
+ * Anomaly 04 — a technical qualification failure must not create or complete a work.
+ * PostgreSQL is the isolated e2e database. No provider call.
+ */
+import { describe, expect, it } from "vitest";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { pilots, preparations } from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
+import {
+  checkpointCognitiveWork,
+  getCognitiveWork,
+  listCognitiveWorksForPreparation,
+  openOrResumeCognitiveWork,
+  releaseCognitiveWorkLease,
+} from "@/domains/conversation/cognitive-work";
+import { runCognitiveConductor } from "@/domains/conversation/cognitive-conductor";
+import {
+  isTechnicalQualificationFailure,
+  runNoraCognitiveTurn,
+} from "@/domains/conversation/run-nora-cognitive-turn";
+import { unavailableQualification } from "@/domains/conversation/semantic-qualification";
+import type { NoraGenerateResult } from "@/domains/conversation/nora-adapter";
+import {
+  createEmptyInvestigation,
+  evaluateContractReadiness,
+} from "@/domains/conversation/investigation-state";
+
+const dockerOk = () =>
+  Boolean(process.env.DATABASE_URL?.includes("5433")) &&
+  Boolean(process.env.DATABASE_URL?.includes("sfia_next_e2e"));
+
+function failureReply(): NoraGenerateResult {
+  const policy = buildCognitivePolicy("cadrage");
+  return {
+    generationId: `gen_${newId("fail")}`,
+    mode: "deterministic-fixture",
+    status: "UNKNOWN",
+    content:
+      "Je n’ai pas pu terminer cette réponse et aucun acquis de lecture n’a été consolidé.",
+    policy,
+    modelRequested: policy.modelRequested,
+    modelApplied: null,
+    effortRequested: policy.effortRequested,
+    effortApplied: null,
+    attempts: [],
+    toolCallsObserved: 2,
+    d4CharsReturned: 0,
+    qualification: unavailableQualification("PROVIDER_SCHEMA_OR_OUTPUT"),
+  };
+}
+
+describe.skipIf(!dockerOk())("cognitive failure leaves the open work intact", () => {
+  it("rejects two failures, then resumes the same work", async () => {
+    expect(process.env.DATABASE_URL).toMatch(/\/sfia_next_e2e(?:\?|$)/);
+    const pilot = (
+      await db.select().from(pilots).where(eq(pilots.githubUserId, "dev-github-a")).limit(1)
+    )[0];
+    if (!pilot) throw new Error("Pilot A missing");
+    const prepId = newId("prep");
+    await db.insert(preparations).values({
+      id: prepId,
+      ownerPilotId: pilot.id,
+      previewName: "Anomaly 04 continuity",
+      status: "OPEN",
+    });
+    const opened = await openOrResumeCognitiveWork({
+      pilotId: pilot.id,
+      preparationId: prepId,
+      objective: "Cadrage de l'atelier",
+      forceNew: true,
+    });
+    const state = evaluateContractReadiness({
+      ...createEmptyInvestigation("Cadrage de l'atelier"),
+      conclusions: ["règle d'attente conservée"],
+    });
+    const checkpointed = await checkpointCognitiveWork({
+      pilotId: pilot.id,
+      workId: opened.work.id,
+      ownerToken: opened.ownerToken,
+      expectedRevision: opened.work.revision,
+      cause: "AWAIT_PILOT",
+      state,
+      status: "OPEN",
+      interruptCause: "AWAIT_PILOT",
+    });
+    await releaseCognitiveWorkLease({
+      workId: opened.work.id,
+      ownerToken: opened.ownerToken,
+      status: "OPEN",
+      interruptCause: "AWAIT_PILOT",
+    });
+    const before = await getCognitiveWork({
+      pilotId: pilot.id,
+      workId: opened.work.id,
+    });
+
+    const fail = async () =>
+      runNoraCognitiveTurn({
+        pilotId: pilot.id,
+        preparationId: prepId,
+        userText: "Reprendre le cadrage",
+        contextSnippets: [],
+        generateReply: async () => failureReply(),
+      });
+
+    const first = await fail();
+    const second = await fail();
+    expect(isTechnicalQualificationFailure(first)).toBe(true);
+    expect(first.conductor.workId).toBe("");
+    expect(second.conductor.workId).toBe("");
+    expect(first.status).toBe("UNKNOWN");
+
+    const afterFailures = await getCognitiveWork({
+      pilotId: pilot.id,
+      workId: opened.work.id,
+    });
+    expect(afterFailures.revision).toBe(before.revision);
+    expect(afterFailures.status).toBe("OPEN");
+    expect(afterFailures.interruptCause).toBe("AWAIT_PILOT");
+    expect(afterFailures.objective).toBe("Cadrage de l'atelier");
+    expect(afterFailures.state.conclusions).toEqual(["règle d'attente conservée"]);
+    const listed = await listCognitiveWorksForPreparation({
+      pilotId: pilot.id,
+      preparationId: prepId,
+    });
+    expect(listed).toHaveLength(1);
+
+    const claimed = await runCognitiveConductor({
+      pilotId: pilot.id,
+      preparationId: prepId,
+      objective: "Cadrage de l'atelier",
+      workId: opened.work.id,
+      runSegment: async () => ({
+        replyText: failureReply().content,
+        qualification: failureReply().qualification,
+        investigation: createEmptyInvestigation("ne pas remplacer"),
+        continueWork: false,
+        technicalFailure: true,
+        resourcesDelta: {},
+      }),
+    });
+    expect(claimed.work.status).toBe("OPEN");
+    expect(claimed.work.interruptCause).toBe("AWAIT_PILOT");
+    const afterClaim = await getCognitiveWork({
+      pilotId: pilot.id,
+      workId: opened.work.id,
+    });
+    expect(afterClaim.status).toBe("OPEN");
+    expect(afterClaim.ownerToken).toBeNull();
+    expect(afterClaim.objective).toBe("Cadrage de l'atelier");
+    expect(afterClaim.state.conclusions).toEqual(["règle d'attente conservée"]);
+    expect(afterClaim.revision).toBe(before.revision + 1);
+
+    const resumed = await runNoraCognitiveTurn({
+      pilotId: pilot.id,
+      preparationId: prepId,
+      userText: "Le cadrage peut être formalisé",
+      contextSnippets: [],
+      generateReply: async () => {
+        const policy = buildCognitivePolicy("cadrage");
+        return {
+          ...failureReply(),
+          status: "COMPLETE",
+          content: "La base est suffisante.",
+          generationId: "gen_continue",
+          policy,
+          qualification: {
+            schemaVersion: "ml4c-sem-qual-v1",
+            status: "QUALIFIED",
+            goal: "formaliser le cadrage",
+            projectIntention: "",
+            desiredOutcome: "",
+            initialScope: "",
+            proposedProjectName: "",
+            intents: [],
+            replyDraft: "La base est suffisante.",
+            cognitiveWorkRelation: "CONTINUE",
+            proposedCognitiveWorkId: opened.work.id,
+            workDisposition: "AWAIT_PILOT",
+          },
+        };
+      },
+    });
+    expect(resumed.conductor.workId).toBe(opened.work.id);
+    expect(resumed.status).toBe("COMPLETE");
+    const afterResume = await getCognitiveWork({
+      pilotId: pilot.id,
+      workId: opened.work.id,
+    });
+    expect(afterResume.state.conclusions).toContain("règle d'attente conservée");
+    const finalList = await listCognitiveWorksForPreparation({
+      pilotId: pilot.id,
+      preparationId: prepId,
+    });
+    expect(finalList.map((work) => work.id)).toEqual([opened.work.id]);
+    expect(checkpointed.id).toBe(opened.work.id);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
index 3555bac2..2bff5216 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
@@ -90,9 +90,17 @@ describe("ML5 Contract D — HTTP attempt FinOps correlation", () => {
       expect(snap[0]).toEqual({
         attemptId: a.attemptId,
         state: "COMMITTED",
+        kind: "http.responses",
         campaignId: "c1",
         modelHint: "gpt-6.1-terra",
         urlHost: "api.openai.com",
+        usageState: "NOT_PARSED",
+        measuredInputTokens: null,
+        measuredOutputTokens: null,
+        measuredTotalTokens: null,
+        measuredCachedInputTokens: null,
+        measuredReasoningTokens: null,
+        providerResponseId: null,
       });
       expect(Object.keys(snap[0]!)).not.toContain("reservedInputTokens");
     });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
new file mode 100644
index 00000000..5f3c03bd
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
@@ -0,0 +1,218 @@
+/**
+ * AtelierFlux anomaly 04 — real Agents SDK final-output boundary.
+ * The model is in-process. No network and no historical payload.
+ */
+import { describe, expect, it } from "vitest";
+import { Agent, run, setTracingDisabled } from "@openai/agents";
+import {
+  bindLiveStructuredOutputGuard,
+  SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
+} from "@/domains/conversation/nora-adapter";
+import {
+  NoraTurnQualificationLiveOutputSchema,
+  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+  validateNoraTurnQualification,
+} from "@/domains/conversation/semantic-qualification";
+import { terminalObjectiveActivity } from "@/domains/conversation/activity-projection";
+import {
+  isTechnicalQualificationFailure,
+} from "@/domains/conversation/run-nora-cognitive-turn";
+import { restoreWorkAfterTechnicalFailure } from "@/domains/conversation/cognitive-conductor-terminal";
+import { summarizeFailedEmissionUsage } from "@/domains/conversation/provider-emission-frontier";
+import type { HttpAttemptSnapshot } from "@/domains/conversation/provider-emission-frontier";
+
+setTracingDisabled(true);
+
+function validBody(extra: Record<string, unknown> = {}) {
+  return JSON.stringify({
+    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+    status: "QUALIFIED",
+    replyDraft: "Réponse courte.",
+    cognitiveWorkRelation: "CONTINUE",
+    workDisposition: "AWAIT_PILOT",
+    ...extra,
+  });
+}
+
+function modelReturning(text: string) {
+  return {
+    async getResponse() {
+      return {
+        usage: {
+          requests: 1,
+          inputTokens: 11,
+          outputTokens: 7,
+          totalTokens: 18,
+          inputTokensDetails: [],
+          outputTokensDetails: [],
+        },
+        output: [
+          {
+            type: "message",
+            role: "assistant",
+            status: "completed",
+            content: [{ type: "output_text", text }],
+          },
+        ],
+      };
+    },
+    async *getStreamedResponse() {
+      yield* [];
+    },
+  };
+}
+
+async function runGuarded(text: string) {
+  const agent = new Agent({
+    name: "Nora",
+    instructions: "Réponds par l'objet de qualification.",
+    model: modelReturning(text) as never,
+    outputType: NoraTurnQualificationLiveOutputSchema,
+    tools: [],
+  });
+  const capture = bindLiveStructuredOutputGuard(agent);
+  try {
+    const result = await run(agent, "message pilote", { maxTurns: 2 });
+    return { ok: true as const, result, capture, error: null };
+  } catch (error) {
+    return { ok: false as const, result: null, capture, error };
+  }
+}
+
+describe("structured output failure boundary", () => {
+  it("accepts a valid qualification through the SDK", async () => {
+    const outcome = await runGuarded(validBody());
+    expect(outcome.ok).toBe(true);
+    expect(outcome.capture.locallyValid).toBe(true);
+    expect(outcome.capture.recoveredLocallyValid).toBe(false);
+  });
+
+  it("reproduces the redacted SDK rejection and keeps the field path", async () => {
+    const outcome = await runGuarded(validBody({ status: 4 }));
+    expect(outcome.ok).toBe(false);
+    expect(outcome.error).toBeInstanceOf(Error);
+    expect((outcome.error as Error).message).toBe(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
+    expect(outcome.capture.path).toBe("status");
+    expect(outcome.capture.rule).toBe("invalid_value");
+    expect(outcome.capture.sdkRedacted).toBe(false);
+  });
+
+  it("does not let a non-string preparation title fail the qualification", async () => {
+    const outcome = await runGuarded(
+      validBody({ suggestedPreparationTitle: 12 }),
+    );
+    expect(outcome.ok).toBe(true);
+    expect(outcome.capture.detachedTitle).toBe(true);
+  });
+
+  it("still refuses an effect intent the canonical validator rejects", () => {
+    const parsed = NoraTurnQualificationLiveOutputSchema.parse(
+      JSON.parse(
+        validBody({
+          intents: [
+            {
+              id: "i1",
+              capabilityId: "d6.human_decision",
+              mode: "REQUEST_EFFECT",
+              parameters: {},
+            },
+          ],
+        }),
+      ),
+    );
+    const verdict = validateNoraTurnQualification(parsed);
+    expect(verdict.ok).toBe(false);
+  });
+
+  it("does not treat a completed qualification as a technical failure", () => {
+    expect(
+      isTechnicalQualificationFailure({
+        status: "COMPLETE",
+        qualification: { status: "QUALIFIED" },
+      }),
+    ).toBe(false);
+    expect(
+      isTechnicalQualificationFailure({
+        status: "UNKNOWN",
+        qualification: { status: "UNAVAILABLE" },
+      }),
+    ).toBe(true);
+  });
+
+  it("maps an unknown reply to an uncertain activity line", () => {
+    expect(
+      terminalObjectiveActivity({
+        replyStatus: "UNKNOWN",
+        suspended: false,
+        suspendReason: null,
+      }),
+    ).toEqual({
+      nature: "UNCERTAIN",
+      status: "UNKNOWN",
+      summary: "Résultat du tour inconnu",
+    });
+    expect(
+      terminalObjectiveActivity({
+        replyStatus: "COMPLETE",
+        suspended: false,
+        suspendReason: null,
+      }).nature,
+    ).toBe("COMPLETED");
+  });
+
+  it("restores an open work instead of completing it", () => {
+    expect(
+      restoreWorkAfterTechnicalFailure({
+        status: "OPEN",
+        interruptCause: "AWAIT_PILOT",
+        createdThisTurn: false,
+      }),
+    ).toEqual({ status: "OPEN", interruptCause: "AWAIT_PILOT" });
+  });
+
+  it("keeps unknown consumption unknown and sums only complete measurements", () => {
+    const base = {
+      state: "COMMITTED" as const,
+      campaignId: null,
+      modelHint: "gpt-6.1-terra",
+      urlHost: "api.openai.com",
+      providerResponseId: null,
+      measuredCachedInputTokens: null,
+      measuredReasoningTokens: null,
+    };
+    const unknown: HttpAttemptSnapshot = {
+      ...base,
+      attemptId: "att_unknown",
+      kind: "http.responses",
+      usageState: "ABSENT",
+      measuredInputTokens: null,
+      measuredOutputTokens: null,
+      measuredTotalTokens: null,
+    };
+    expect(summarizeFailedEmissionUsage([unknown])).toEqual({
+      emitted: true,
+      measured: null,
+    });
+    const measured: HttpAttemptSnapshot = {
+      ...base,
+      attemptId: "att_measured",
+      kind: "http.responses",
+      usageState: "MEASURED",
+      measuredInputTokens: 20,
+      measuredOutputTokens: 5,
+      measuredTotalTokens: 25,
+      measuredCachedInputTokens: 4,
+      measuredReasoningTokens: 1,
+    };
+    expect(summarizeFailedEmissionUsage([measured]).measured).toMatchObject({
+      inputTokens: 20,
+      outputTokens: 5,
+      totalTokens: 25,
+      providerRequests: 1,
+    });
+    expect(summarizeFailedEmissionUsage([])).toEqual({
+      emitted: false,
+      measured: null,
+    });
+  });
+});
