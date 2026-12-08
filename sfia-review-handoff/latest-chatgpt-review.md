# Review Pack FULL — finalisation E2

Date : 2026-12-08 12:49 CET
Cycle : 8 — Delivery. Profil Critical. Un seul cycle de finalisation.
Base : 24d597a456ee7441241a0c671c901856d01abcfb
Candidat : 5b9587617f1056394aa8c792a487d3d0a769bc81
Parent E1 : 496af8a3859a6c3b469c94054aa736fad8990ca5
Delivery : 2026-12-08-next-independent-delegation-completion
Version : 0.0.0-dev. Schéma 032 inchangé. NO RELEASE. NOT ADOPTED.
Verdict : READY FOR REVIEW — E2 INDEPENDENT DELEGATION CHECKPOINT
MORRIS E3 GO PENDING

## 1. Objectif

Fermer les trois écarts du candidat 24d597a4 sans reconstruire le parallélisme déjà prouvé. Le spécialiste indépendant lit avec les outils admis. Le registre meurt avec le tour. La pagination Git dit la couverture réelle, reste sur le commit observé, et tient dans le budget sérialisé.

## 2. Git truth

Dépôt mcleland147/sfia-workspace. Branche feat/next-parallel-cognitive-delegation.
HEAD local = origin = 5b9587617f1056394aa8c792a487d3d0a769bc81.
Ascendant de 24d597a4 et de 496af8a3. Push fast-forward. Aucune PR, aucun merge, main inchangée : 48314eb3f66ce4df7d1b7736196da12d78991cce.
Documentaire : origin/docs/next-n05-qualification-consolidated = 7cf54ef422ba4d77afec4199984d954a1d44399f. Suivi blob af1aceb555f2eefb7632cf22c4542a1b7392d322. Non modifié.
Arbres : dépôt ea5cb04380e277841d3a4d5ba01e71651140e93d, Next 17b8736a145f7758073379b0f1de38e8f09f7760, web cdbae3bbe354aaf23fd7dfe2cee675a5c1529bff, web/src 71b02e1a057fe8092b3e73292f3710122590bcce.
Compare de la finalisation : https://github.com/mcleland147/sfia-workspace/compare/24d597a456ee7441241a0c671c901856d01abcfb...5b9587617f1056394aa8c792a487d3d0a769bc81
Compare depuis E1 : https://github.com/mcleland147/sfia-workspace/compare/496af8a3859a6c3b469c94054aa736fad8990ca5...5b9587617f1056394aa8c792a487d3d0a769bc81
Compare cumulatif C : https://github.com/mcleland147/sfia-workspace/compare/7d4e83afb91c42eef13a8162c72d16ac29a07ce1...5b9587617f1056394aa8c792a487d3d0a769bc81
Preuve E2 initiale : 24d597a4, handoff 0c39fc204baf1d1e5a25fbbed61279f87045c554, blob 116c08c7.

## 3. Écarts confirmés puis corrigés

A. launchNativeSpecialist construisait un Agent avec tools vide. Il passe maintenant par prepareSpecialistInvocation. Le Runner enfant reçoit les outils de la mission admise. Le parcours nominal n'ajoute pas ces outils.

B. Le registre était une Map globale recréée à la lecture, et un succès après annulation restait utilisable. Le registre est maintenant l'objet du tour. La fermeture attend la fin, retire les écouteurs et supprime l'entrée. Une lecture sur un tour inconnu ne crée rien.

C. La fin de fichier était marquée COMPLETE. Une continuation relisait args.ref, donc la branche mobile. Le budget comparait le texte brut. La page isolée qui finit le fichier reste PARTIAL. L'union des plages sur le même commit peut devenir COMPLETE. La suite relit le commit observé. Le JSON rendu, y compris charsCharged, tient dans le budget.

## 4. Preuve centrale

Test independent-cognitive-delegation.integration.test.ts.
Vrai Runner parent, vrai Runner enfant, frontière, transport substitué, barrière.
Le parent lance une mission git_read structurée. L'enfant appelle read_git_file sur le chemin autorisé pendant que son émission fournisseur est encore ouverte, puis le parent émet encore. Le garde partagé est occupé à ce moment. L'outil de récupération du parent reçoit « constat: extrait salle A » avant le texte final « je consolide ». Une seconde récupération ne relance pas la lecture : un seul passage dans l'outil.
Ensuite, le même transport fait lire à un enfant une mauvaise révision puis la bonne : l'exécution réelle n'a lieu que pour doc_a@rev_1. Un chemin Git hors mission ne s'exécute pas.

## 5. Pagination

Test git-text-pagination.pg.test.ts. Service propriétaire réel, provider GitHub scripté, dépôt rattaché en base isolée.
Fichier court complet. 20 000 caractères complets. 100 000 en deux pages. La seconde, après déplacement de la branche, contient encore les x du commit A, pas les y du commit B. Le journal fusionne les plages en 0-100000 et marque CONSULTED. Une dernière page isolée, sans lecture du début, reste PARTIAL. 10 000 caractères demandés sont respectés. Offset invalide refusé. SHA de continuation non observé refusé. Mauvais blob refusé, sans extrait. Budget 1 200 : le JSON sérialisé égale charsCharged et ne dépasse pas 1 200. Binaire UNPREVIEWABLE. PDF reste un PDF, sans extrait de prose.

## 6. Cycle de vie

cognitive-mission.test.ts. Un seul slot. Missions successives. Deux récupérations, une exécution. Signal parent puis succès tardif non utilisable. Abandon qui ne libère le slot qu'à la terminaison, course perdue par la récupération. Échec de démarrage et erreur enfant. Fermeture, seconde fermeture, ancien handle refusé, tour inconnu qui ne crée pas d'entrée. Écouteur retiré après succès.

## 7. Matrice E2.1 à E2.7

E2.1 PASS. Préparation et admission réutilisées. Preuve : cognitive-delegation.test.ts et le lancement préparé du test central.
E2.2 PASS. Chevauchement conservé, avec lecture enfant. Slot unique.
E2.3 PASS. Même promesse, course abandon/récupération, résultat tardif inutilisable.
E2.4 PASS WITH RESERVE. Signal parent, clôture, écouteurs. Les coupures fines pendant input_tokens_count, la génération et entre deux outils restent E3 avant exposition nominale. Exit : R-E2-1.
E2.5 PASS au périmètre exercé. Fence sur invoke, utilisé par le Runner enfant. Révision imposée. Chemin Git refusé. Lecture Git réelle via le service. Limite : le service documentaire D4 n'est pas réensemencé ; le fence laisse passer la bonne révision jusqu'à l'exécution de l'outil, et bloque la mauvaise avant. Exit : pas de droit nouveau à ajouter.
E2.6 PASS. Aucun outil parallèle dans nora-adapter. Le spécialiste synchrone reste le seul branchement nominal.
E2.7 PASS. Service, commit immuable, couverture, budget sérialisé, PDF et binaire.

## 8. Matrice AC

AC01. Parcours nominal inchangé. Pas de bascule obligatoire.
AC02. Le parent continue pendant la mission, puis récupère le résultat dans son Runner. Non exposé au Pilote.
AC03. Garde partagé occupé pendant le chevauchement. Un seul enfant.
AC04. La lecture enfant est réelle dans le harness Git et dans le Runner. La consolidation nominale reste E3.
AC05. Annulation, abandon, clôture, résultat tardif rejeté, registre libéré.
AC06. Incorporation E1 non modifiée. Suites 1200/1500/1700 non rejouées. Référence 496af8a3. Raison : cognitive-work, conducteur, frontière et usage-accounting inchangés.
AC07. Périmètre de mission et continuation Git exercés. Pas d'effet enfant.
AC08. Registre volatile du tour. Pas de production durable autonome. Clôture du travail principal : E3.
AC09. Suites synchrones de délégation rejouées, PASS.
AC10. Le lancement n'attend pas la conclusion. Budgets inchangés. Pas de cible de latence.
AC11. SHA publié, DEV de ce SHA, handoff de ce cycle.
AC12. Pagination, version et budget prouvés sur le service.

## 9. Tests

Depuis projects/sfia-studio-next/web, base isolée sfia_next_e2e, port 5433.

- vitest cognitive-mission, git-text-page, cognitive-delegation unit : PASS, 21 tests au dernier passage groupé avant le correctif de type.
- vitest independent-cognitive-delegation.integration : 1 test PASS après rattachement du fence au même transport.
- vitest git-text-pagination.pg : 1 test PASS.
- vitest des trois suites synchrones : 5 tests PASS.
- tsc -p tsconfig.continuous-integration.json : exit 0.
- next build du SHA publié : exit 0. 2026-12-08T11:46:54Z à 2026-12-08T11:48:46Z. BUILD_ID UwF9Ng0E37fyNBeUev83P.

Non rejoués : suites PostgreSQL d'incorporation E1, réserve native, frontier unitaires. Interface d'incorporation inchangée. Référence 496af8a3.

## 10. Réserves

R-E2-1. Annulations fines du Runner pendant input_tokens_count, la génération et entre deux outils : E3, avant exposition nominale.
R-E2-2. Traitée. La continuation relit le commit observé. Preuve de service.
R-E2-3. Traitée pour le raccordement et la lecture. La consolidation globale des journaux parent et enfant reste E3.
R-E2-4. Usages par invocation, restitution durable, heartbeat et intégration nominale : E3.
Réserves E1 R1 à R4 inchangées.

## 11. DEV

URL http://127.0.0.1:3100
PID 60554
SHA 5b9587617f1056394aa8c792a487d3d0a769bc81
BUILD_ID UwF9Ng0E37fyNBeUev83P
Worktree /Users/morris/Projects/sfia-wt-next-dev-5b958761
Version 0.0.0-dev, schéma 032
cursor=LIVE github=REAL lane=DEV
Flags de session automatique à 0
Workspace /tmp/sfia-c12-cursor-live-ws
Smoke : /login 200, /api/portfolio 401. Pas d'activation parallèle nominale.
RECETTE : PID 985, port 3200, worktree sfia-wt-next-recette-50c4bce3, non arrêtée.
Rollback E2 : 496af8a3. Rollback global C : 7d4e83af. Les deux worktrees restent.
PostgreSQL 5433 et 5434 laissés en service. Aucune migration.

## 12. Contrat pour E3

openMissionTurn, launchPreparedSpecialist, recoverSpecialistMission, abandonSpecialistMission, closeTurnMissions, listTurnMissions, buildIndependentMissionTools.
E3 les appelle depuis le tour nominal, ferme le registre en fin de tour, et remplace le spécialiste synchrone sans ouvrir un second slot. Les annulations fines et l'usage par invocation restent à qualifier avant l'exposition au Pilote.

## 13. Diff du cycle

24d597a4..5b958761. Fichiers créés et modifiés, tests compris.

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index a61dc65b..c702ef6f 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,6 +1,10 @@
+# Note factuelle — 08/12/2026 — mission de lecture raccordée
+
+Le Runner spécialiste reçoit la mission déjà admise et les outils de lecture de cette mission, pas une liste vide. Nora récupère le résultat par son propre outil, avant la fin de son tour. Le registre est celui du tour : le fermer libère les missions et les écouteurs. Un ancien identifiant ne rouvre pas le tour. L'outil n'est pas branché dans le parcours nominal. Le compteur durable n'est pas modifié.
+
 # Note factuelle — 08/12/2026 — mission de lecture indépendante

-Nora peut lancer un Runner spécialiste et poursuivre son propre tour. Le lancement rend une identité. La récupération rejoint la même promesse. L'abandon et la clôture du tour empêchent d'utiliser un résultat tardif. Cet outil n'est pas branché dans le parcours nominal. Le spécialiste synchrone reste en place. Le compteur durable n'est pas modifié par ce cycle.
+Nora peut lancer un Runner spécialiste et poursuivre son propre tour. Le lancement rend une identité. La récupération rejoint la même promesse. L'abandon et la clôture du tour empêchent d'utiliser un résultat tardif. Cet outil n'est pas branché dans le parcours nominal. Le spécialiste synchrone reste en place. Le compteur durable n'est pas modifié par ce cycle. La note suivante précise le raccordement des outils et la libération du registre.

 # Note factuelle — 08/12/2026 — une incorporation par consommation

diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
index 7c0640cd..b30880d6 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
@@ -1,6 +1,10 @@
+# Note factuelle — 08/12/2026 — page Git et commit observé
+
+`read_git_file` retourne au plus 64 000 caractères, ou moins si la demande ou le JSON du résultat dépasse le budget. Atteindre la fin d'une page ne veut pas dire que le fichier entier a été lu. La couverture complète vient de l'union des plages sur le même commit. La page suivante relit ce commit, pas la branche si elle a bougé. Un SHA annoncé sans lecture préalable n'est pas une continuation. Le SHA de blob n'est pas un commit. Aucune hausse de budget.
+
 # Note factuelle — 08/12/2026 — lecture Git paginée

-`read_git_file` retourne au plus 64 000 caractères de texte, ou moins si la demande ou le budget restant est plus petit. La page indique l'offset suivant. Une continuation qui ne retrouve pas le même commit ou le même blob est refusée, sans mélange. Le SHA de blob n'est pas un commit. Aucune hausse de budget.
+`read_git_file` retourne au plus 64 000 caractères de texte, ou moins si la demande ou le budget restant est plus petit. La page indique l'offset suivant. La note suivante corrige la couverture et la continuation : la fin d'une page isolée n'est pas une lecture intégrale, et la suite reste sur le commit déjà observé.

 # Note factuelle — 08/12/2026 — admissions simultanées

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 681a8c8a..9cc25ebb 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — finalisation de la délégation indépendante
+
+Base `24d597a456ee7441241a0c671c901856d01abcfb`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-independent-delegation-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E3 non autorisé.
+
+Le spécialiste indépendant reçoit la mission admise et seulement les outils de lecture de cette mission. Nora récupère le résultat dans son propre Runner. Le registre appartient au tour : la fermeture le supprime, un tour inconnu n'est pas recréé, et un succès tardif après annulation n'est pas utilisable. Une page Git qui atteint la fin du fichier n'est complète que si les plages déjà lues couvrent le fichier sur le même commit. La page suivante relit ce commit, même si la branche a bougé. Le budget compte le JSON réellement rendu.
+
 ## ÉTAT COURANT — 08/12/2026 — délégation cognitive indépendante

 Base `496af8a3859a6c3b469c94054aa736fad8990ca5`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-independent-cognitive-delegation`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E3 non autorisé.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
index 156ace66..b273cf43 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
@@ -107,7 +107,16 @@ function refDenied(name: string, raw: string, allowedRefs: string[]): boolean {
     return true;
   }
   if (name === "read_project_document_revision") {
-    return !allowedRefs.includes(String(parsed.documentId ?? ""));
+    const documentId = String(parsed.documentId ?? "");
+    const revisionId = parsed.revisionId == null ? "" : String(parsed.revisionId);
+    const matching = allowedRefs.filter(
+      (item) => item === documentId || item.startsWith(`${documentId}@`),
+    );
+    if (matching.length === 0) return true;
+    const revisionScoped = matching.some((item) => item.includes("@"));
+    if (!revisionScoped) return false;
+    if (!revisionId) return true;
+    return !matching.includes(`${documentId}@${revisionId}`);
   }
   if (name === "read_subject_knowledge") {
     const id = String(parsed.subjectId ?? parsed.knowledgeId ?? parsed.id ?? "");
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
index 8845c631..09450acf 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
@@ -1,9 +1,14 @@
 /**
- * Volatile mission register for one conversational turn.
- * One specialist at a time. The launch returns before the child runner finishes.
- * The child keeps its own signal: the launch tool returning does not cancel it.
+ * Mission register owned by one turn context.
+ * Closing the turn drops the register. An unknown context is not created on read.
  */
-import { Agent, run } from "@openai/agents";
+import { Agent, run, tool } from "@openai/agents";
+import { z } from "zod";
+import {
+  prepareSpecialistInvocation,
+  specialistMissionSchema,
+  type SpecialistMission,
+} from "./cognitive-delegation";
 import {
   assertSdkInvocationAdmission,
   runWithCognitiveBranchAsync,
@@ -13,13 +18,18 @@ export const SPECIALIST_MAX_TURNS = 4;

 export type MissionState = "RUNNING" | "COMPLETED" | "FAILED" | "CANCELLED";

+export type MissionTurn = {
+  readonly id: string;
+};
+
 type Mission = {
-  turnId: string;
   state: MissionState;
   controller: AbortController;
   promise: Promise<string>;
   result?: string;
   error?: string;
+  recovered: boolean;
+  detach: () => void;
 };

 type TurnBucket = {
@@ -28,59 +38,79 @@ type TurnBucket = {
   missions: Map<string, Mission>;
 };

-const turns = new Map<string, TurnBucket>();
-
-function bucket(turnId: string): TurnBucket {
-  let found = turns.get(turnId);
-  if (!found) {
-    found = { active: 0, closed: false, missions: new Map() };
-    turns.set(turnId, found);
-  }
-  return found;
-}
+const turns = new Map<MissionTurn, TurnBucket>();

 export function resetMissionRegistersForTests(): void {
   turns.clear();
 }

+export function missionRegisterSizeForTests(): number {
+  return turns.size;
+}
+
+export function openMissionTurn(id: string): MissionTurn {
+  const turn: MissionTurn = { id };
+  turns.set(turn, { active: 0, closed: false, missions: new Map() });
+  return turn;
+}
+
+function lookup(turn: MissionTurn): TurnBucket | undefined {
+  return turns.get(turn);
+}
+
 /**
  * Acquire the single child slot synchronously, then start work.
  * A second call before the first settles is refused. No queue.
+ * Abandon does not free the slot before the promise settles.
  */
 export function launchSpecialistMission(input: {
-  turnId: string;
+  turn: MissionTurn;
   parentSignal?: AbortSignal;
   start: (signal: AbortSignal) => Promise<string>;
 }):
   | { ok: true; missionId: string; state: "RUNNING" }
   | { ok: false; reason: string } {
-  const turn = bucket(input.turnId);
-  if (turn.closed) return { ok: false, reason: "TURN_CLOSED" };
+  const bucket = lookup(input.turn);
+  if (!bucket || bucket.closed) return { ok: false, reason: "TURN_CLOSED" };
   if (input.parentSignal?.aborted) return { ok: false, reason: "CANCELLED" };
-  if (turn.active >= 1) return { ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" };
-  turn.active += 1;
+  if (bucket.active >= 1) return { ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" };
+  bucket.active += 1;
   const controller = new AbortController();
-  const stop = () => controller.abort();
-  input.parentSignal?.addEventListener("abort", stop, { once: true });
   const missionId = `msn_${crypto.randomUUID()}`;
   const mission: Mission = {
-    turnId: input.turnId,
     state: "RUNNING",
     controller,
     promise: Promise.resolve(""),
+    recovered: false,
+    detach: () => undefined,
+  };
+  const stop = () => {
+    mission.state = "CANCELLED";
+    mission.error = mission.error ?? "LATE_RESULT_REJECTED";
+    controller.abort();
+  };
+  input.parentSignal?.addEventListener("abort", stop);
+  mission.detach = () => input.parentSignal?.removeEventListener("abort", stop);
+  let released = false;
+  const release = () => {
+    if (released) return;
+    released = true;
+    mission.detach();
+    bucket.active = Math.max(0, bucket.active - 1);
   };
   let started: Promise<string>;
   try {
     started = Promise.resolve(input.start(controller.signal));
   } catch (error) {
-    turn.active = Math.max(0, turn.active - 1);
+    release();
     return { ok: false, reason: error instanceof Error ? error.message : "START_FAILED" };
   }
   mission.promise = started.then(
     (text) => {
-      turn.active = Math.max(0, turn.active - 1);
-      if (turn.closed || mission.state === "CANCELLED") {
+      release();
+      if (bucket.closed || mission.state === "CANCELLED" || controller.signal.aborted) {
         mission.state = "CANCELLED";
+        mission.result = undefined;
         mission.error = "LATE_RESULT_REJECTED";
         throw new Error("LATE_RESULT_REJECTED");
       }
@@ -89,52 +119,69 @@ export function launchSpecialistMission(input: {
       return text;
     },
     (error: unknown) => {
-      turn.active = Math.max(0, turn.active - 1);
+      release();
       if (mission.state !== "CANCELLED") {
         mission.state = controller.signal.aborted ? "CANCELLED" : "FAILED";
       }
+      mission.result = undefined;
       mission.error = error instanceof Error ? error.message : "FAILED";
       throw error;
     },
   );
   void mission.promise.catch(() => undefined);
-  turn.missions.set(missionId, mission);
+  bucket.missions.set(missionId, mission);
   return { ok: true, missionId, state: "RUNNING" };
 }

-/** Native child runner. Does not wait for the investigation to finish. */
-export function launchNativeSpecialist(input: {
-  turnId: string;
-  prompt: string;
+const SPECIALIST_INSTRUCTIONS = [
+  "Tu es un spécialiste en lecture, appelé par Nora.",
+  "Tu ne parles pas au Pilote. Tu ne décides pas. Tu ne modifies rien.",
+  "Tu n'as pas la recherche web et tu ne te délègues pas toi-même.",
+  "Tu lis seulement le périmètre reçu et tu rends des constats avec leurs références et leurs limites.",
+].join("\n");
+
+/** Admitted mission, then an independent child runner. The handle returns before the investigation ends. */
+export function launchPreparedSpecialist(input: {
+  turn: MissionTurn;
+  mission: SpecialistMission;
+  parentModelId: string;
+  parentEffort: string;
+  readTools: Array<{
+    name?: string;
+    invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
+  }>;
   parentSignal?: AbortSignal;
-  model?: string;
-  effort?: "low" | "medium" | "high";
   maxTurns?: number;
 }):
   | { ok: true; missionId: string; state: "RUNNING" }
   | { ok: false; reason: string } {
+  const prepared = prepareSpecialistInvocation({
+    mission: input.mission,
+    parentModelId: input.parentModelId,
+    parentEffort: input.parentEffort,
+    readTools: input.readTools,
+  });
+  if (!prepared.ok) return prepared;
   const agent = new Agent({
     name: "SpecialisteLecture",
-    instructions:
-      "Tu rends des constats sourcés. Tu ne décides pas. Tu ne parles pas au Pilote.",
-    model: input.model ?? "gpt-6-luna",
-    modelSettings: { reasoning: { effort: input.effort ?? "medium" } },
-    tools: [],
+    instructions: SPECIALIST_INSTRUCTIONS,
+    model: prepared.modelId,
+    modelSettings: { reasoning: { effort: prepared.effort } },
+    tools: prepared.tools as never,
     handoffs: [],
   });
-  const effort = input.effort ?? "medium";
   return launchSpecialistMission({
-    turnId: input.turnId,
+    turn: input.turn,
     parentSignal: input.parentSignal,
     start: (signal) =>
       runWithCognitiveBranchAsync(async () => {
         const admission = assertSdkInvocationAdmission({
           kind: "nora.generate_reply",
-          modelId: input.model ?? "gpt-6-luna",
-          effort,
+          modelId: prepared.modelId,
+          effort: prepared.effort,
         });
         if (!admission.ok) throw new Error(admission.reason);
-        const result = await run(agent, input.prompt, {
+        const result = await run(agent, prepared.prompt, {
           signal,
           maxTurns: input.maxTurns ?? SPECIALIST_MAX_TURNS,
         });
@@ -145,51 +192,121 @@ export function launchNativeSpecialist(input: {
 }

 export async function recoverSpecialistMission(
-  turnId: string,
+  turn: MissionTurn,
   missionId: string,
 ): Promise<
   | { ok: true; state: MissionState; result?: string; error?: string }
   | { ok: false; reason: string }
 > {
-  const mission = bucket(turnId).missions.get(missionId);
-  if (!mission || mission.turnId !== turnId) return { ok: false, reason: "UNKNOWN_MISSION" };
+  const mission = lookup(turn)?.missions.get(missionId);
+  if (!mission) return { ok: false, reason: "UNKNOWN_MISSION" };
   try {
-    const result = await mission.promise;
-    return { ok: true, state: mission.state, result };
+    await mission.promise;
   } catch {
-    return { ok: true, state: mission.state, error: mission.error };
+    /* The terminal state is on the mission. */
+  }
+  if (!lookup(turn) || mission.state !== "COMPLETED" || mission.result == null) {
+    return { ok: true, state: mission.state, error: mission.error ?? "UNUSABLE" };
   }
+  mission.recovered = true;
+  return { ok: true, state: "COMPLETED", result: mission.result };
 }

 export function abandonSpecialistMission(
-  turnId: string,
+  turn: MissionTurn,
   missionId: string,
 ): { ok: true; state: MissionState } | { ok: false; reason: string } {
-  const mission = bucket(turnId).missions.get(missionId);
-  if (!mission || mission.turnId !== turnId) return { ok: false, reason: "UNKNOWN_MISSION" };
+  const bucket = lookup(turn);
+  const mission = bucket?.missions.get(missionId);
+  if (!bucket || !mission) return { ok: false, reason: "UNKNOWN_MISSION" };
   if (mission.state === "RUNNING") {
     mission.state = "CANCELLED";
+    mission.error = "ABANDONED";
     mission.controller.abort();
+  } else if (mission.state === "COMPLETED") {
+    mission.state = "CANCELLED";
+    mission.result = undefined;
+    mission.error = "ABANDONED";
   }
   return { ok: true, state: mission.state };
 }

-/** E3 will call this when the parent turn closes. Late results stay rejected. */
-export async function closeTurnMissions(turnId: string): Promise<void> {
-  const turn = bucket(turnId);
-  turn.closed = true;
-  for (const mission of turn.missions.values()) {
+/** Stop what is still running, reject late results, then drop the turn register. */
+export async function closeTurnMissions(turn: MissionTurn): Promise<void> {
+  const bucket = lookup(turn);
+  if (!bucket || bucket.closed) return;
+  bucket.closed = true;
+  for (const mission of bucket.missions.values()) {
+    mission.detach();
     if (mission.state === "RUNNING") {
       mission.state = "CANCELLED";
+      mission.error = "LATE_RESULT_REJECTED";
       mission.controller.abort();
     }
   }
-  await Promise.all([...turn.missions.values()].map((mission) => mission.promise.catch(() => undefined)));
+  await Promise.all(
+    [...bucket.missions.values()].map((mission) => mission.promise.catch(() => undefined)),
+  );
+  turns.delete(turn);
 }

-export function listTurnMissions(turnId: string): Array<{ missionId: string; state: MissionState }> {
-  return [...bucket(turnId).missions.entries()].map(([missionId, mission]) => ({
+export function listTurnMissions(
+  turn: MissionTurn,
+): Array<{ missionId: string; state: MissionState; recovered: boolean }> {
+  const bucket = lookup(turn);
+  if (!bucket) return [];
+  return [...bucket.missions.entries()].map(([missionId, mission]) => ({
     missionId,
     state: mission.state,
+    recovered: mission.recovered,
   }));
 }
+
+/** Tools for the harness. They are not added to Nora's nominal tool list. */
+export function buildIndependentMissionTools(input: {
+  turn: MissionTurn;
+  parentModelId: string;
+  parentEffort: string;
+  readTools: Array<{
+    name?: string;
+    invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
+  }>;
+  parentSignal?: AbortSignal;
+}) {
+  return [
+    tool({
+      name: "lancer_mission_lecture",
+      description:
+        "Lance une mission de lecture bornée et rend une identité tout de suite. N'attends pas la fin de l'investigation.",
+      parameters: specialistMissionSchema,
+      strict: true,
+      execute: async (params) =>
+        JSON.stringify(
+          launchPreparedSpecialist({
+            turn: input.turn,
+            mission: params as SpecialistMission,
+            parentModelId: input.parentModelId,
+            parentEffort: input.parentEffort,
+            readTools: input.readTools,
+            parentSignal: input.parentSignal,
+          }),
+        ),
+    }),
+    tool({
+      name: "recuperer_mission_lecture",
+      description: "Rejoint une mission déjà lancée. Ne la relance pas.",
+      parameters: z.object({ missionId: z.string() }),
+      strict: true,
+      execute: async ({ missionId }) =>
+        JSON.stringify(await recoverSpecialistMission(input.turn, missionId)),
+    }),
+    tool({
+      name: "abandonner_mission_lecture",
+      description: "Abandonne une mission de lecture si son résultat n'est plus utile.",
+      parameters: z.object({ missionId: z.string() }),
+      strict: true,
+      execute: async ({ missionId }) =>
+        JSON.stringify(abandonSpecialistMission(input.turn, missionId)),
+    }),
+  ];
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
index 39124886..4e6bc745 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
@@ -37,6 +37,15 @@ export type GitToolScope = {
   };
   /** RB-15/23 — when set, each concrete Git observation emits LIVE activity mid-turn. */
   sourceJournal?: ToolSourceJournal | null;
+  /** Pages already read in this tool execution. Not a durable registry. */
+  gitReadObservations?: Map<string, GitReadObservation>;
+};
+
+type GitReadObservation = {
+  commitSha: string;
+  blobSha: string;
+  totalChars: number;
+  ranges: Array<{ start: number; end: number }>;
 };

 function gitCallsRemaining(scope: GitToolScope): number {
@@ -138,10 +147,55 @@ export function pageGitTextRead(input: {
     charsReturned: excerpt.length,
     totalChars: input.content.length,
     nextCharOffset: done ? null : next,
-    coverage: done ? "COMPLETE" : "PARTIAL",
+    // Reaching the end of this page is not a proof that the whole file was read.
+    coverage: offset === 0 && done ? "COMPLETE" : "PARTIAL",
   };
 }

+export function gitRangesCoverFile(
+  ranges: Array<{ start: number; end: number }>,
+  totalChars: number,
+): boolean {
+  if (totalChars <= 0) return true;
+  const sorted = [...ranges].sort((a, b) => a.start - b.start || a.end - b.end);
+  let cursor = 0;
+  for (const range of sorted) {
+    if (range.start > cursor) return false;
+    cursor = Math.max(cursor, range.end);
+  }
+  return cursor >= totalChars;
+}
+
+/** Shrink the excerpt until the serialized payload, including charsCharged, fits the budget. */
+export function fitGitTextReturn(input: {
+  remainingChars: number;
+  excerpt: string;
+  compose: (excerpt: string) => Record<string, unknown>;
+}):
+  | { ok: true; payload: Record<string, unknown>; charsCharged: number }
+  | { ok: false; reason: string } {
+  let text = input.excerpt;
+  const attempt = (value: string) => {
+    let payload: Record<string, unknown> = { ...input.compose(value), charsCharged: 0 };
+    for (let step = 0; step < 4; step += 1) {
+      payload = { ...payload, charsCharged: JSON.stringify(payload).length };
+    }
+    const size = JSON.stringify(payload).length;
+    if (payload.charsCharged !== size) payload = { ...payload, charsCharged: size };
+    return payload;
+  };
+  while (true) {
+    const payload = attempt(text);
+    const size = JSON.stringify(payload).length;
+    if (size <= input.remainingChars && payload.charsCharged === size) {
+      return { ok: true, payload, charsCharged: size };
+    }
+    if (text.length === 0) return { ok: false, reason: "budget de lecture insuffisant" };
+    const overflow = Math.max(1, size - Math.max(0, input.remainingChars));
+    text = text.slice(0, Math.max(0, text.length - overflow));
+  }
+}
+
 export type GitReadToolStatus =
   | "AVAILABLE"
   | "FILE_ABSENT"
@@ -394,6 +448,20 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
         if (gitCallsRemaining(scope) <= 0) {
           return budgetExhaustedPayload();
         }
+        const pageOffset = args.charOffset ?? 0;
+        const observationKey = `${args.repositoryId}\n${args.path}\n${args.ref}`;
+        const prior = scope.gitReadObservations?.get(observationKey);
+        if (
+          args.continuationCommitSha &&
+          (!prior || prior.commitSha.toLowerCase() !== args.continuationCommitSha.toLowerCase())
+        ) {
+          return {
+            status: "INVALID_REQUEST" as const,
+            reason: "CONTINUITY_UNPROVEN",
+            coverage: "DENIED" as ToolCoverage,
+          };
+        }
+        const readRef = prior && pageOffset > 0 ? prior.commitSha : args.ref;
         consumeGitCall(scope);
         try {
           const result = await readGitFile({
@@ -401,7 +469,7 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             projectId: scope.projectId,
             repositoryId: args.repositoryId,
             path: args.path,
-            ref: args.ref,
+            ref: readRef,
           });
           const prov = result.provenance;
           const openUrl = result.openUrl;
@@ -568,80 +636,119 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             return { ...payload, charsCharged };
           }

-          const version = gitReadVersionContinuity({
-            commitSha: prov.commitSha,
-            blobSha: prov.blobSha,
-            continuationCommitSha: args.continuationCommitSha,
-            expectedBlobSha: args.expectedBlobSha,
-          });
-          if (version !== "OK") {
+          if (!prov.commitSha || !prov.blobSha) {
             return {
               status: "INVALID_REQUEST" as const,
-              reason: version,
-              requestedRef: args.ref,
+              reason: "VERSION_UNRESOLVED",
+              coverage: "PARTIAL" as ToolCoverage,
+            };
+          }
+          if (
+            prior &&
+            (prov.commitSha.toLowerCase() !== prior.commitSha.toLowerCase() ||
+              prov.blobSha.toLowerCase() !== prior.blobSha.toLowerCase())
+          ) {
+            return {
+              status: "INVALID_REQUEST" as const,
+              reason: "BLOB_MISMATCH",
               commitSha: prov.commitSha,
               blobSha: prov.blobSha,
+              coverage: "PARTIAL" as ToolCoverage,
+            };
+          }
+          if (
+            args.expectedBlobSha &&
+            args.expectedBlobSha.toLowerCase() !== prov.blobSha.toLowerCase()
+          ) {
+            return {
+              status: "INVALID_REQUEST" as const,
+              reason: "BLOB_MISMATCH",
+              commitSha: prov.commitSha,
+              blobSha: prov.blobSha,
+              coverage: "PARTIAL" as ToolCoverage,
             };
           }
           const page = pageGitTextRead({
             content: result.content,
-            charOffset: args.charOffset,
+            charOffset: pageOffset,
             maxChars: args.maxChars,
             remainingChars: scope.budget.remainingChars,
           });
           if (!page.ok) {
-            return { status: page.status, reason: page.reason };
+            return { status: page.status, reason: page.reason, coverage: "DENIED" as ToolCoverage };
           }
-          const excerpt = page.excerpt;
-          const payload = {
-            status: "AVAILABLE" as const,
-            contentKind: result.contentKind,
-            excerpt,
-            charOffset: page.charOffset,
-            charsReturned: page.charsReturned,
-            totalChars: page.totalChars,
-            nextCharOffset: page.nextCharOffset,
-            provenance: {
-              owner: prov.owner,
-              fullName: prov.fullName,
-              path: prov.path,
-              requestedRef: prov.requestedRef,
-              blobSha: prov.blobSha,
-              commitSha: prov.commitSha,
-              commitShaVerified: prov.commitShaVerified,
-              permalink: prov.permalink,
-              // Explicit typing for the model — never confuse identities.
-              identities: {
-                blobSha: { value: prov.blobSha, kind: "blob_content" as const },
-                commitSha: {
-                  value: prov.commitSha,
-                  kind: "commit_revision" as const,
-                  verified: prov.commitShaVerified,
+          const known = prior?.ranges ?? [];
+          const fitted = fitGitTextReturn({
+            remainingChars: scope.budget.remainingChars,
+            excerpt: page.excerpt,
+            compose: (excerpt) => {
+              const end = page.charOffset + excerpt.length;
+              const ranges = [...known, { start: page.charOffset, end }];
+              const covered = gitRangesCoverFile(ranges, page.totalChars);
+              return {
+                status: "AVAILABLE" as const,
+                contentKind: result.contentKind,
+                excerpt,
+                charOffset: page.charOffset,
+                charsReturned: excerpt.length,
+                totalChars: page.totalChars,
+                nextCharOffset: end >= page.totalChars ? null : end,
+                provenance: {
+                  owner: prov.owner,
+                  fullName: prov.fullName,
+                  path: prov.path,
+                  requestedRef: args.ref,
+                  blobSha: prov.blobSha,
+                  commitSha: prov.commitSha,
+                  commitShaVerified: prov.commitShaVerified,
+                  permalink: prov.permalink,
+                  identities: {
+                    blobSha: { value: prov.blobSha, kind: "blob_content" as const },
+                    commitSha: {
+                      value: prov.commitSha,
+                      kind: "commit_revision" as const,
+                      verified: prov.commitShaVerified,
+                    },
+                  },
+                  warning:
+                    "blobSha is a content object id — never use it in /blob/{sha}/path as if it were a commit. " +
+                    "Use permalink only when commitShaVerified is true; otherwise state that no commit permalink is available.",
                 },
-              },
-              warning:
-                "blobSha is a content object id — never use it in /blob/{sha}/path as if it were a commit. " +
-                "Use permalink only when commitShaVerified is true; otherwise state that no commit permalink is available.",
+                authorityReminder: result.authorityReminder,
+                coverage: (covered ? "COMPLETE" : "PARTIAL") as ToolCoverage,
+              };
             },
-            authorityReminder: result.authorityReminder,
-            coverage: page.coverage,
+          });
+          if (!fitted.ok) {
+            return {
+              status: "INVALID_REQUEST" as const,
+              reason: fitted.reason,
+              coverage: "DENIED" as ToolCoverage,
+            };
+          }
+          const payload = fitted.payload as {
+            coverage: ToolCoverage;
+            charOffset: number;
+            charsReturned: number;
           };
-          const charsCharged = chargeBudget(scope, payload);
+          scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - fitted.charsCharged);
+          const observedEnd = payload.charOffset + payload.charsReturned;
+          const nextRanges = [...known, { start: payload.charOffset, end: observedEnd }];
+          if (!scope.gitReadObservations) scope.gitReadObservations = new Map();
+          scope.gitReadObservations.set(observationKey, {
+            commitSha: prov.commitSha,
+            blobSha: prov.blobSha,
+            totalChars: page.totalChars,
+            ranges: nextRanges,
+          });
           noteGitToolSource(scope, {
             operation: "read_git_file",
             ref: `git-file:${args.repositoryId}:${args.path}@${args.ref}`,
             coverage: payload.coverage,
             path: args.path,
             sha: prov.commitSha,
-            ranges:
-              payload.coverage === "PARTIAL"
-                ? [`${page.charOffset}-${page.charOffset + page.charsReturned}`]
-                : undefined,
-            notes: prov.blobSha
-              ? `commit ${prov.commitSha} ; blob ${prov.blobSha}`
-              : payload.coverage === "PARTIAL"
-                ? "extrait borné"
-                : "fichier lu",
+            ranges: [`${payload.charOffset}-${observedEnd}`],
+            notes: `commit ${prov.commitSha} ; blob ${prov.blobSha}`,
           });
           emitObs({
             event_name: "d3.tool.read_git_file",
@@ -652,10 +759,10 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             meta: {
               status: "AVAILABLE",
               commit_sha_verified: prov.commitShaVerified,
-              chars_charged: charsCharged,
+              chars_charged: fitted.charsCharged,
             },
           });
-          return { ...payload, charsCharged };
+          return payload;
         } catch (e) {
           const classified = classifyReadGitFileFailure(e);
           noteGitToolSource(scope, {
diff --git a/projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts
new file mode 100644
index 00000000..1f701a60
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts
@@ -0,0 +1,234 @@
+/**
+ * read_git_file through the owner service and the scripted GitHub provider.
+ * Continuation stays on the commit observed at the first page.
+ */
+import { afterAll, describe, expect, it } from "vitest";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  authorizedRepositories,
+  integrationAuthorizations,
+  pilots,
+  projectGitLinks,
+  projects,
+} from "@/db/schema";
+import { buildNoraGitReadTools } from "@/domains/conversation/git-read-tools";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
+import { newId } from "@/lib/ids";
+
+const pilotId = newId("pilot");
+const projectId = newId("proj");
+const authorizationId = newId("auth");
+const repositoryId = newId("repo");
+const linkId = newId("link");
+const fullName = "example/notes";
+
+async function reader(remainingChars = 300_000) {
+  const journal = createToolSourceJournal();
+  const tools = await buildNoraGitReadTools({
+    pilotId,
+    projectId,
+    operationId: "op-git-page",
+    generationId: "gen-git-page",
+    budget: { remainingChars, remainingGitCalls: 8 },
+    sourceJournal: journal,
+  });
+  const read = tools.find((item) => (item as { name?: string }).name === "read_git_file") as {
+    invoke: (context: unknown, input: string) => Promise<unknown>;
+  };
+  return {
+    journal,
+    read: {
+      execute: async (args: Record<string, unknown>) => {
+        const raw = await read.invoke({}, JSON.stringify(args));
+        return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
+      },
+    },
+  };
+}
+
+describe("git text pagination through the owner service", () => {
+  const previousProvider = process.env.STUDIO_GITHUB_PROVIDER;
+
+  afterAll(async () => {
+    process.env.STUDIO_GITHUB_PROVIDER = previousProvider;
+    resetScriptedStore(pilotId);
+    await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
+    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
+    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
+    await db.delete(projects).where(eq(projects.id, projectId));
+    await db.delete(pilots).where(eq(pilots.id, pilotId));
+  });
+
+  it("pages a file, keeps the first commit when the branch moves, and fits the serialized budget", async () => {
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    resetScriptedStore(pilotId);
+    await db.insert(pilots).values({
+      id: pilotId,
+      githubUserId: `git-page-${pilotId.slice(-6)}`,
+      displayName: "Pilote",
+    });
+    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "Pages" });
+    await db.insert(integrationAuthorizations).values({
+      id: authorizationId,
+      pilotId,
+      provider: "github",
+      status: "CONNECTED",
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId,
+      authorizationId,
+      owner: "example",
+      name: "notes",
+      fullName,
+      status: "ACTIVE",
+    });
+    await db.insert(projectGitLinks).values({
+      id: linkId,
+      projectId,
+      pilotId,
+      repositoryId,
+      status: "ATTACHED",
+    });
+
+    const shortCommit = scriptedPutFile(pilotId, fullName, "notes/short.txt", "main", "abcd");
+    const { read, journal } = await reader();
+    const short = await read.execute({
+      repositoryId,
+      path: "notes/short.txt",
+      ref: "main",
+    });
+    expect(short.status).toBe("AVAILABLE");
+    expect(short.excerpt).toBe("abcd");
+    expect(short.coverage).toBe("COMPLETE");
+    expect(short.nextCharOffset).toBeNull();
+    expect(short.commitSha ?? (short.provenance as { commitSha?: string }).commitSha).toBeTruthy();
+    const shortProvenance = short.provenance as { commitSha: string; blobSha: string };
+    expect(shortProvenance.commitSha).toBe(shortCommit);
+    expect(shortProvenance.blobSha).not.toBe(shortProvenance.commitSha);
+    const invalid = await read.execute({
+      repositoryId,
+      path: "notes/short.txt",
+      ref: "main",
+      charOffset: 50,
+    });
+    expect(invalid.status).toBe("INVALID_REQUEST");
+    expect(invalid.excerpt).toBeUndefined();
+    const wrongBlob = await read.execute({
+      repositoryId,
+      path: "notes/short.txt",
+      ref: "main",
+      expectedBlobSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+    });
+    expect(wrongBlob.reason).toBe("BLOB_MISMATCH");
+    expect(wrongBlob.excerpt).toBeUndefined();
+
+    const medium = "z".repeat(20_000);
+    scriptedPutFile(pilotId, fullName, "notes/medium.txt", "main", medium);
+    const mediumPage = await read.execute({
+      repositoryId,
+      path: "notes/medium.txt",
+      ref: "main",
+    });
+    expect(mediumPage.coverage).toBe("COMPLETE");
+    expect(mediumPage.charsReturned).toBe(20_000);
+    const askedReader = await reader();
+    const asked = await askedReader.read.execute({
+      repositoryId,
+      path: "notes/medium.txt",
+      ref: "main",
+      maxChars: 10_000,
+    });
+    expect(asked.charsReturned).toBe(10_000);
+    expect(asked.coverage).toBe("PARTIAL");
+
+    const large = "x".repeat(100_000);
+    const commitA = scriptedPutFile(pilotId, fullName, "notes/large.txt", "main", large);
+    const first = await read.execute({
+      repositoryId,
+      path: "notes/large.txt",
+      ref: "main",
+    });
+    expect(first.coverage).toBe("PARTIAL");
+    expect(first.charsReturned).toBe(64_000);
+    expect(first.nextCharOffset).toBe(64_000);
+    expect(String(first.excerpt).startsWith("x")).toBe(true);
+    scriptedPutFile(pilotId, fullName, "notes/large.txt", "main", "y".repeat(100_000));
+    const second = await read.execute({
+      repositoryId,
+      path: "notes/large.txt",
+      ref: "main",
+      charOffset: 64_000,
+    });
+    expect(String(second.excerpt).startsWith("x")).toBe(true);
+    expect(String(second.excerpt).includes("y")).toBe(false);
+    const secondProvenance = second.provenance as { commitSha: string; blobSha: string };
+    expect(secondProvenance.commitSha).toBe(commitA);
+    expect(second.coverage).toBe("COMPLETE");
+    expect(second.nextCharOffset).toBeNull();
+    const observed = journal.entries.find((entry) => entry.ref.includes("notes/large.txt"));
+    expect(observed?.coverage).toBe("CONSULTED");
+    expect(observed?.ranges).toEqual(["0-100000"]);
+
+    const isolated = await reader();
+    const tail = await isolated.read.execute({
+      repositoryId,
+      path: "notes/large.txt",
+      ref: "main",
+      charOffset: 64_000,
+    });
+    expect(tail.coverage).toBe("PARTIAL");
+    expect(tail.nextCharOffset).toBeNull();
+
+    const unproven = await read.execute({
+      repositoryId,
+      path: "notes/large.txt",
+      ref: "main",
+      charOffset: 64_000,
+      continuationCommitSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+    });
+    expect(unproven.reason).toBe("CONTINUITY_UNPROVEN");
+    expect(unproven.excerpt).toBeUndefined();
+
+    const otherPath = await read.execute({
+      repositoryId,
+      path: "notes/other.txt",
+      ref: "main",
+      continuationCommitSha: commitA,
+    });
+    expect(otherPath.reason).toBe("CONTINUITY_UNPROVEN");
+
+    const quoted = `"`.repeat(4_000);
+    scriptedPutFile(pilotId, fullName, "notes/quoted.txt", "main", quoted);
+    const tight = await reader(1_200);
+    const fitted = await tight.read.execute({
+      repositoryId,
+      path: "notes/quoted.txt",
+      ref: "main",
+    });
+    expect(fitted.status).toBe("AVAILABLE");
+    const serialized = JSON.stringify(fitted).length;
+    expect(serialized).toBe(fitted.charsCharged);
+    expect(serialized).toBeLessThanOrEqual(1_200);
+    expect(Number(fitted.charsReturned)).toBeLessThan(4_000);
+
+    scriptedPutFile(pilotId, fullName, "notes/blob.bin", "main", "BINARY:xyz");
+    const binaryRead = await read.execute({
+      repositoryId,
+      path: "notes/blob.bin",
+      ref: "main",
+    });
+    expect(binaryRead.status).toBe("UNPREVIEWABLE");
+
+    scriptedPutFile(pilotId, fullName, "notes/scan.pdf", "main", "PDF_BASE64:AAAA");
+    const pdf = await read.execute({
+      repositoryId,
+      path: "notes/scan.pdf",
+      ref: "main",
+    });
+    expect(pdf.contentKind).toBe("pdf");
+    expect(pdf.excerpt).toBeUndefined();
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/integration/independent-cognitive-delegation.integration.test.ts b/projects/sfia-studio-next/web/tests/integration/independent-cognitive-delegation.integration.test.ts
index 8c9829fb..9092731e 100644
--- a/projects/sfia-studio-next/web/tests/integration/independent-cognitive-delegation.integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/independent-cognitive-delegation.integration.test.ts
@@ -1,9 +1,12 @@
 /**
- * E2 central proof: a real parent Runner continues a provider call
- * while a real child Runner is still inside its own provider call.
+ * E2 completion: the parent runner continues while the child runner
+ * is inside a provider call, and the child actually invokes its read tool.
+ * Nora recovers that mission through the SDK tool before the final output.
  */
 import { createHash } from "node:crypto";
 import { afterEach, describe, expect, it } from "vitest";
+import { tool } from "@openai/agents";
+import { z } from "zod";
 import {
   assertSdkInvocationAdmission,
   beginCampaignEnvelope,
@@ -17,7 +20,11 @@ import {
   __resetProviderEmissionFrontierForTests,
 } from "@/domains/conversation/provider-emission-frontier";
 import {
-  launchNativeSpecialist,
+  buildIndependentMissionTools,
+  closeTurnMissions,
+  launchPreparedSpecialist,
+  missionRegisterSizeForTests,
+  openMissionTurn,
   recoverSpecialistMission,
   resetMissionRegistersForTests,
 } from "@/domains/conversation/cognitive-mission";
@@ -37,6 +44,33 @@ function responsesBody(id: string, output: unknown[]) {
   });
 }

+function message(id: string, text: string) {
+  return new Response(
+    responsesBody(id, [
+      {
+        type: "message",
+        role: "assistant",
+        content: [{ type: "output_text", text }],
+      },
+    ]),
+    { status: 200, headers: { "content-type": "application/json" } },
+  );
+}
+
+function call(id: string, name: string, args: unknown) {
+  return new Response(
+    responsesBody(id, [
+      {
+        type: "function_call",
+        call_id: `call_${id}`,
+        name,
+        arguments: JSON.stringify(args),
+      },
+    ]),
+    { status: 200, headers: { "content-type": "application/json" } },
+  );
+}
+
 describe("independent specialist runner", () => {
   afterEach(() => {
     resetMissionRegistersForTests();
@@ -44,11 +78,11 @@ describe("independent specialist runner", () => {
     __resetFrontierOpenAIClientInstallForTests();
   });

-  it("keeps the child provider call open while the parent continues", async () => {
+  it("reads through the child runner while the parent continues, then recovers inside the parent", async () => {
     await runWithProviderEmissionStoreAsync(async () => {
       beginCampaignEnvelope({
-        campaignId: "camp-e2-overlap",
-        maxHttpAttempts: 8,
+        campaignId: "camp-e2-read",
+        maxHttpAttempts: 12,
         maxOutputTokensPerRequest: 512,
         maxInputTokensPerRequest: 50_000,
         required: true,
@@ -77,12 +111,62 @@ describe("independent specialist runner", () => {
           childEntered = resolve;
         });
         let parentCalls = 0;
+        let childCalls = 0;
         let childWaiting = false;
         let overlap = false;
         let overlapInFlight = 0;
+        let reads = 0;
+        let documentReads = 0;
         let missionId = "";
+        let recoverBody = "";
+        let phase: "overlap" | "document" | "git" = "overlap";
+        let fenceCalls = 0;

-        const transport = (async (input: RequestInfo | URL) => {
+        const readGitFile = tool({
+          name: "read_git_file",
+          description: "Lit un fichier autorisé",
+          parameters: z.object({
+            repositoryId: z.string(),
+            path: z.string(),
+            ref: z.string(),
+          }),
+          execute: async () => {
+            reads += 1;
+            return "extrait salle A";
+          },
+        });
+        const documentTool = tool({
+          name: "read_project_document_revision",
+          description: "Lit une révision",
+          parameters: z.object({
+            documentId: z.string(),
+            revisionId: z.string().nullable().optional(),
+          }),
+          execute: async () => {
+            documentReads += 1;
+            return "révision autorisée";
+          },
+        });
+        const turn = openMissionTurn("turn-e2");
+        const missionTools = buildIndependentMissionTools({
+          turn,
+          parentModelId: MODEL,
+          parentEffort: "medium",
+          readTools: [readGitFile],
+        });
+        const launch = missionTools[0] as {
+          invoke: (context: unknown, input: string, details?: unknown) => Promise<unknown>;
+        };
+        const original = launch.invoke.bind(launch);
+        launch.invoke = async (context: unknown, input: string, details?: unknown) => {
+          const pending = original(context, input, details);
+          await childInProvider;
+          const raw = await pending;
+          missionId = String(JSON.parse(String(raw)).missionId ?? "");
+          return raw;
+        };
+
+        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
           const url = String(input);
           if (url.includes("/input_tokens")) {
             return new Response(
@@ -90,49 +174,72 @@ describe("independent specialist runner", () => {
               { status: 200, headers: { "content-type": "application/json" } },
             );
           }
+          const body = typeof init?.body === "string" ? init.body : "";
           const role = getFrontierAlsStore()?.invocationRole;
+          if (role === "child" && phase === "document") {
+            fenceCalls += 1;
+            if (fenceCalls === 1) {
+              return call("child_doc_bad", "read_project_document_revision", {
+                documentId: "doc_a",
+                revisionId: "rev_2",
+              });
+            }
+            if (fenceCalls === 2) {
+              return call("child_doc_ok", "read_project_document_revision", {
+                documentId: "doc_a",
+                revisionId: "rev_1",
+              });
+            }
+            return message("child_doc_done", "document terminé");
+          }
+          if (role === "child" && phase === "git") {
+            fenceCalls += 1;
+            if (fenceCalls === 1) {
+              return call("child_git_bad", "read_git_file", {
+                repositoryId: "repo_ok",
+                path: "secret.ts",
+                ref: "main",
+              });
+            }
+            return message("child_git_done", "git refusé");
+          }
           if (role === "child") {
-            childWaiting = true;
-            childEntered();
-            await childHold;
-            childWaiting = false;
-            return new Response(
-              responsesBody("resp_child", [
-                {
-                  type: "message",
-                  role: "assistant",
-                  content: [{ type: "output_text", text: "constat enfant" }],
-                },
-              ]),
-              { status: 200, headers: { "content-type": "application/json" } },
-            );
+            childCalls += 1;
+            if (childCalls === 1) {
+              childWaiting = true;
+              childEntered();
+              await childHold;
+              childWaiting = false;
+              return call("resp_child_tool", "read_git_file", {
+                repositoryId: "repo_ok",
+                path: "notes/a.txt",
+                ref: "main",
+              });
+            }
+            return message("resp_child_final", "constat: extrait salle A");
           }
           parentCalls += 1;
           if (parentCalls === 1) {
-            return new Response(
-              responsesBody("resp_parent_tool", [
-                {
-                  type: "function_call",
-                  call_id: "call_launch_1",
-                  name: "lancer_mission_lecture",
-                  arguments: "{}",
-                },
-              ]),
-              { status: 200, headers: { "content-type": "application/json" } },
-            );
+            return call("resp_parent_launch", "lancer_mission_lecture", {
+              objective: "Lire la note",
+              expectedResult: "Un constat sourcé",
+              scope: "git_read",
+              allowedRefs: ["repo_ok:notes/a.txt"],
+              proposedModelId: "",
+              proposedEffort: "",
+            });
           }
-          overlap = childWaiting;
-          overlapInFlight = currentCognitiveResourceGuard()?.inFlight ?? 0;
-          return new Response(
-            responsesBody("resp_parent_next", [
-              {
-                type: "message",
-                role: "assistant",
-                content: [{ type: "output_text", text: "je poursuis" }],
-              },
-            ]),
-            { status: 200, headers: { "content-type": "application/json" } },
-          );
+          if (parentCalls === 2) {
+            overlap = childWaiting;
+            overlapInFlight = currentCognitiveResourceGuard()?.inFlight ?? 0;
+            releaseChild();
+            return call("resp_parent_recover", "recuperer_mission_lecture", { missionId });
+          }
+          recoverBody = body;
+          if (parentCalls === 3) {
+            return call("resp_parent_recover_again", "recuperer_mission_lecture", { missionId });
+          }
+          return message("resp_parent_final", "je consolide le constat");
         }) as typeof fetch;

         await ensureFrontierOpenAIClientInstalled({
@@ -140,7 +247,7 @@ describe("independent specialist runner", () => {
           fetch: transport,
           maxRetries: 0,
         });
-        const { Agent, tool, run, setDefaultOpenAIClient } = await import("@openai/agents");
+        const { Agent, run, setDefaultOpenAIClient } = await import("@openai/agents");
         const OpenAI = (await import("openai")).default;
         setDefaultOpenAIClient(
           new OpenAI({
@@ -149,39 +256,62 @@ describe("independent specialist runner", () => {
             maxRetries: 0,
           }) as never,
         );
-
-        const launch = tool({
-          name: "lancer_mission_lecture",
-          description: "Lance une mission de lecture et rend la main",
-          parameters: { type: "object", properties: {}, additionalProperties: false },
-          execute: async () => {
-            const handle = launchNativeSpecialist({
-              turnId: "turn-e2",
-              prompt: "constate",
-              model: MODEL,
-              effort: "medium",
-            });
-            if (handle.ok) missionId = handle.missionId;
-            await childInProvider;
-            return JSON.stringify(handle);
-          },
-        });
         const parent = new Agent({
           name: "Nora",
-          instructions: "Tu peux lancer une mission de lecture.",
+          instructions: "Tu peux lancer une mission de lecture, puis la récupérer.",
           model: MODEL,
-          tools: [launch],
+          tools: missionTools,
         });
-
-        const result = await run(parent, "question", { maxTurns: 3 });
+        const result = await run(parent, "question", { maxTurns: 6 });
         expect(overlap).toBe(true);
         expect(overlapInFlight).toBeGreaterThanOrEqual(1);
-        expect(String(result.finalOutput)).toContain("je poursuis");
-        releaseChild();
-        const recovered = await recoverSpecialistMission("turn-e2", missionId);
-        expect(recovered).toMatchObject({ ok: true, state: "COMPLETED", result: "constat enfant" });
-        const again = await recoverSpecialistMission("turn-e2", missionId);
-        expect(again).toEqual(recovered);
+        expect(reads).toBe(1);
+        expect(recoverBody).toContain("constat: extrait salle A");
+        expect(String(result.finalOutput)).toContain("je consolide");
+        phase = "document";
+        fenceCalls = 0;
+        const documents = openMissionTurn("turn-doc");
+        const documentLaunch = launchPreparedSpecialist({
+          turn: documents,
+          parentModelId: MODEL,
+          parentEffort: "medium",
+          readTools: [documentTool],
+          mission: {
+            objective: "Lire la révision",
+            expectedResult: "Constat",
+            scope: "documents",
+            allowedRefs: ["doc_a@rev_1"],
+            proposedModelId: "",
+            proposedEffort: "",
+          },
+        });
+        if (!documentLaunch.ok) throw new Error(documentLaunch.reason);
+        await recoverSpecialistMission(documents, documentLaunch.missionId);
+        expect(documentReads).toBe(1);
+        phase = "git";
+        fenceCalls = 0;
+        const gitTurn = openMissionTurn("turn-git-fence");
+        const gitLaunch = launchPreparedSpecialist({
+          turn: gitTurn,
+          parentModelId: MODEL,
+          parentEffort: "medium",
+          readTools: [readGitFile],
+          mission: {
+            objective: "Lire le fichier",
+            expectedResult: "Constat",
+            scope: "git_read",
+            allowedRefs: ["repo_ok:notes/a.txt"],
+            proposedModelId: "",
+            proposedEffort: "",
+          },
+        });
+        if (!gitLaunch.ok) throw new Error(gitLaunch.reason);
+        await recoverSpecialistMission(gitTurn, gitLaunch.missionId);
+        expect(reads).toBe(1);
+        await closeTurnMissions(documents);
+        await closeTurnMissions(gitTurn);
+        await closeTurnMissions(turn);
+        expect(missionRegisterSizeForTests()).toBe(0);
       } finally {
         Object.assign(process.env, prev);
       }
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts
index 2e5cc3ef..2520f504 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts
@@ -232,4 +232,35 @@ describe("read-only specialist admission", () => {
     expect(held.modelRequested).toBe("gpt-6-luna");
     expect(held.reasonCodes.some((code) => code.startsWith("RESOURCE_REFUSED_"))).toBe(true);
   });
+
+  it("keeps a document mission on the imposed revision", async () => {
+    let reads = 0;
+    const reader = tool({
+      name: "read_project_document_revision",
+      description: "read",
+      parameters: z.object({
+        documentId: z.string(),
+        revisionId: z.string().nullable().optional(),
+      }),
+      execute: async () => {
+        reads += 1;
+        return "revision";
+      },
+    });
+    const fenced = fenceSpecialistTool(reader, ["doc_a@rev_1"]);
+    const wrong = await fenced.invoke?.(
+      {},
+      JSON.stringify({ documentId: "doc_a", revisionId: "rev_2" }),
+    );
+    expect(String(wrong)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
+    expect(reads).toBe(0);
+    const missing = await fenced.invoke?.({}, JSON.stringify({ documentId: "doc_a" }));
+    expect(String(missing)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
+    const right = await fenced.invoke?.(
+      {},
+      JSON.stringify({ documentId: "doc_a", revisionId: "rev_1" }),
+    );
+    expect(String(right)).toContain("revision");
+    expect(reads).toBe(1);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
index 1bf9de03..149d5b41 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
@@ -3,6 +3,9 @@ import {
   abandonSpecialistMission,
   closeTurnMissions,
   launchSpecialistMission,
+  listTurnMissions,
+  missionRegisterSizeForTests,
+  openMissionTurn,
   recoverSpecialistMission,
   resetMissionRegistersForTests,
 } from "@/domains/conversation/cognitive-mission";
@@ -18,110 +21,170 @@ function held(): { promise: Promise<string>; finish: (text: string) => void } {
 }

 describe("specialist mission register", () => {
-  it("refuses a second active mission and returns the same result twice", async () => {
+  it("keeps one slot, then allows the next mission and the same recovery", async () => {
+    const turn = openMissionTurn("turn-a");
     const first = held();
+    let calls = 0;
     const launched = launchSpecialistMission({
-      turnId: "turn-a",
-      start: () => first.promise,
+      turn,
+      start: () => {
+        calls += 1;
+        return first.promise;
+      },
     });
     const refused = launchSpecialistMission({
-      turnId: "turn-a",
+      turn,
       start: () => Promise.resolve("other"),
     });
     expect(launched.ok).toBe(true);
     expect(refused).toEqual({ ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" });
-    first.finish("constat");
     if (!launched.ok) throw new Error("launch");
-    const recovered = await recoverSpecialistMission("turn-a", launched.missionId);
-    const again = await recoverSpecialistMission("turn-a", launched.missionId);
-    expect(recovered).toMatchObject({ ok: true, state: "COMPLETED", result: "constat" });
-    expect(again).toEqual(recovered);
+    const left = recoverSpecialistMission(turn, launched.missionId);
+    const right = recoverSpecialistMission(turn, launched.missionId);
+    first.finish("constat");
+    const [a, b] = await Promise.all([left, right]);
+    expect(a).toEqual(b);
+    expect(a).toMatchObject({ ok: true, state: "COMPLETED", result: "constat" });
+    expect(calls).toBe(1);
+    const again = await recoverSpecialistMission(turn, launched.missionId);
+    expect(again).toEqual(a);
+    expect(listTurnMissions(turn)[0]?.recovered).toBe(true);
     const next = launchSpecialistMission({
-      turnId: "turn-a",
+      turn,
       start: () => Promise.resolve("suivant"),
     });
     expect(next.ok).toBe(true);
-  });
-
-  it("joins one promise from two concurrent recoveries and refuses another turn", async () => {
-    const first = held();
-    let calls = 0;
-    const launched = launchSpecialistMission({
-      turnId: "turn-d",
-      start: () => {
-        calls += 1;
-        return first.promise;
-      },
-    });
-    if (!launched.ok) throw new Error("launch");
-    const left = recoverSpecialistMission("turn-d", launched.missionId);
-    const right = recoverSpecialistMission("turn-d", launched.missionId);
-    first.finish("même");
-    const [a, b] = await Promise.all([left, right]);
-    expect(a).toEqual(b);
-    expect(calls).toBe(1);
-    expect(await recoverSpecialistMission("turn-other", launched.missionId)).toEqual({
+    expect(await recoverSpecialistMission(openMissionTurn("other"), launched.missionId)).toEqual({
       ok: false,
       reason: "UNKNOWN_MISSION",
     });
   });

-  it("stops the child when the parent turn signal aborts", async () => {
+  it("rejects a late success after the parent signal aborts", async () => {
+    const turn = openMissionTurn("turn-signal");
     const parent = new AbortController();
-    let seen: AbortSignal | null = null;
+    const first = held();
     const launched = launchSpecialistMission({
-      turnId: "turn-e",
+      turn,
       parentSignal: parent.signal,
-      start: (signal) =>
-        new Promise<string>((_resolve, reject) => {
-          seen = signal;
-          signal.addEventListener("abort", () => reject(new Error("aborted")));
-        }),
+      start: () => first.promise,
     });
     if (!launched.ok) throw new Error("launch");
     parent.abort();
-    const recovered = await recoverSpecialistMission("turn-e", launched.missionId);
-    expect(seen?.aborted).toBe(true);
-    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED" });
+    const pending = recoverSpecialistMission(turn, launched.missionId);
+    first.finish("trop tard");
+    const recovered = await pending;
+    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED", error: "LATE_RESULT_REJECTED" });
+    expect(recovered).not.toMatchObject({ result: "trop tard" });
   });

-  it("rejects a late result after the turn closes", async () => {
+  it("does not free the slot on abandon until the child settles, and loses the race to recovery", async () => {
+    const turn = openMissionTurn("turn-race");
     const first = held();
     const launched = launchSpecialistMission({
-      turnId: "turn-b",
+      turn,
       start: () => first.promise,
     });
     if (!launched.ok) throw new Error("launch");
-    const closing = closeTurnMissions("turn-b");
-    first.finish("trop tard");
-    await closing;
-    const recovered = await recoverSpecialistMission("turn-b", launched.missionId);
-    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED", error: "LATE_RESULT_REJECTED" });
+    const pending = recoverSpecialistMission(turn, launched.missionId);
+    expect(abandonSpecialistMission(turn, launched.missionId)).toMatchObject({
+      ok: true,
+      state: "CANCELLED",
+    });
+    expect(abandonSpecialistMission(turn, launched.missionId)).toMatchObject({
+      ok: true,
+      state: "CANCELLED",
+    });
+    const stillHeld = launchSpecialistMission({
+      turn,
+      start: () => Promise.resolve("second"),
+    });
+    expect(stillHeld).toEqual({ ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" });
+    first.finish("secret");
+    const recovered = await pending;
+    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED" });
+    expect(recovered).not.toMatchObject({ result: "secret" });
+    const after = launchSpecialistMission({
+      turn,
+      start: () => Promise.resolve("apres"),
+    });
+    expect(after.ok).toBe(true);
+  });
+
+  it("records a start failure and a child error without leaving the slot busy", async () => {
+    const turn = openMissionTurn("turn-fail");
+    const refused = launchSpecialistMission({
+      turn,
+      start: () => {
+        throw new Error("boom");
+      },
+    });
+    expect(refused).toEqual({ ok: false, reason: "boom" });
+    const failed = launchSpecialistMission({
+      turn,
+      start: () => Promise.reject(new Error("child")),
+    });
+    if (!failed.ok) throw new Error("launch");
+    const recovered = await recoverSpecialistMission(turn, failed.missionId);
+    expect(recovered).toMatchObject({ ok: true, state: "FAILED", error: "child" });
+    const next = launchSpecialistMission({
+      turn,
+      start: () => Promise.resolve("ok"),
+    });
+    expect(next.ok).toBe(true);
   });

-  it("abandon is idempotent and an unknown mission is refused", async () => {
+  it("drops the register on close and does not resurrect the handle", async () => {
+    const turn = openMissionTurn("turn-close");
     const first = held();
     const launched = launchSpecialistMission({
-      turnId: "turn-c",
+      turn,
       start: (signal) =>
         new Promise<string>((_resolve, reject) => {
           signal.addEventListener("abort", () => reject(new Error("aborted")));
         }),
     });
     if (!launched.ok) throw new Error("launch");
-    expect(abandonSpecialistMission("turn-c", launched.missionId).ok).toBe(true);
-    expect(abandonSpecialistMission("turn-c", launched.missionId)).toMatchObject({
-      ok: true,
-      state: "CANCELLED",
-    });
-    await expect(recoverSpecialistMission("turn-c", "missing")).resolves.toEqual({
+    const closing = closeTurnMissions(turn);
+    first.finish("ignore");
+    await closing;
+    await closeTurnMissions(turn);
+    expect(missionRegisterSizeForTests()).toBe(0);
+    expect(await recoverSpecialistMission(turn, launched.missionId)).toEqual({
       ok: false,
       reason: "UNKNOWN_MISSION",
     });
-    expect(abandonSpecialistMission("other", launched.missionId)).toEqual({
+    expect(launchSpecialistMission({ turn, start: () => Promise.resolve("non") })).toEqual({
+      ok: false,
+      reason: "TURN_CLOSED",
+    });
+    expect(listTurnMissions(turn)).toEqual([]);
+    expect(missionRegisterSizeForTests()).toBe(0);
+    const unknown = { id: "never-opened" };
+    expect(await recoverSpecialistMission(unknown, "missing")).toEqual({
       ok: false,
       reason: "UNKNOWN_MISSION",
     });
-    void first;
+    expect(missionRegisterSizeForTests()).toBe(0);
+  });
+
+  it("removes the parent listener after success", async () => {
+    const turn = openMissionTurn("turn-listener");
+    const parent = new AbortController();
+    const launched = launchSpecialistMission({
+      turn,
+      parentSignal: parent.signal,
+      start: () => Promise.resolve("garde"),
+    });
+    if (!launched.ok) throw new Error("launch");
+    expect(await recoverSpecialistMission(turn, launched.missionId)).toMatchObject({
+      result: "garde",
+    });
+    parent.abort();
+    expect(await recoverSpecialistMission(turn, launched.missionId)).toMatchObject({
+      ok: true,
+      state: "COMPLETED",
+      result: "garde",
+    });
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts b/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
index b077736d..67ffd3b5 100644
--- a/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
@@ -1,6 +1,7 @@
 import { describe, expect, it } from "vitest";
 import {
   GIT_FILE_READ_MAX_CHARS,
+  fitGitTextReturn,
   gitReadVersionContinuity,
   pageGitTextRead,
 } from "@/domains/conversation/git-read-tools";
@@ -24,7 +25,7 @@ describe("git text page", () => {
       remainingChars: 300_000,
     });
     expect(last.ok && last.charsReturned).toBe(36_000);
-    expect(last.ok && last.coverage).toBe("COMPLETE");
+    expect(last.ok && last.coverage).toBe("PARTIAL");
     expect(last.ok && last.nextCharOffset).toBeNull();
   });

@@ -62,6 +63,24 @@ describe("git text page", () => {
     );
   });

+  it("fits the serialized payload, including escaped quotes, inside the budget", () => {
+    const fitted = fitGitTextReturn({
+      remainingChars: 180,
+      excerpt: `"`.repeat(500),
+      compose: (excerpt) => ({
+        status: "AVAILABLE",
+        excerpt,
+        charsReturned: excerpt.length,
+        note: "provenance et métadonnées",
+      }),
+    });
+    expect(fitted.ok).toBe(true);
+    if (!fitted.ok) return;
+    expect(JSON.stringify(fitted.payload).length).toBe(fitted.charsCharged);
+    expect(fitted.charsCharged).toBeLessThanOrEqual(180);
+    expect(String(fitted.payload.excerpt).length).toBeLessThan(500);
+  });
+
   it("refuses an offset past the file and a budget that cannot return a page", () => {
     expect(pageGitTextRead({ content: "abc", charOffset: 4, remainingChars: 100 }).ok).toBe(false);
     expect(pageGitTextRead({ content: "abc", remainingChars: 0 }).ok).toBe(false);
```

## 14. Instruction ChatGPT

Avant de répondre à Morris, lire sfia/review-handoff:sfia-review-handoff/latest-chatgpt-review.md au SHA publié par ce handoff. Consulter feat/next-parallel-cognitive-delegation à 5b9587617f1056394aa8c792a487d3d0a769bc81. Confronter au suivi v0.9 à 7cf54ef422ba4d77afec4199984d954a1d44399f, sections 4.4 et 4.5. Ne pas autoriser E3. Ne pas rouvrir E1 sans un défaut causé par ce cycle. Dire si les trois corrections sont réellement obtenues, quelles preuves les portent, ce qui reste pour E3, et quelle décision Morris doit prendre.
