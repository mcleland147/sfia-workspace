# Review Pack FULL — E2 délégation indépendante et lecture Git

Date : 2026-12-08 12:19 CET
Cycle : 8 — Delivery. Profil Critical. Un seul cycle E2.
Candidat : 24d597a456ee7441241a0c671c901856d01abcfb
Base E1 : 496af8a3859a6c3b469c94054aa736fad8990ca5
Parent de la base : f0b302d40c0c603d59603241fb4411295fbda716
Delivery : 2026-12-08-next-independent-cognitive-delegation
Version : 0.0.0-dev. Schéma 032 inchangé. NO RELEASE. NOT ADOPTED.
Verdict : READY WITH RESERVES — E2 INDEPENDENT DELEGATION CHECKPOINT
MORRIS E3 GO PENDING

## 1. Objectif

Nora peut lancer une mission de lecture, continuer son propre Runner pendant que le spécialiste est chez le fournisseur, puis récupérer le résultat ou abandonner la mission. La lecture textuelle Git est paginée à 64 000 caractères et reste sur le commit déjà observé. Le parcours nominal n'expose pas encore cette mission. Le compteur durable E1 n'est pas réécrit.

## 2. Git truth

Dépôt mcleland147/sfia-workspace. Branche feat/next-parallel-cognitive-delegation.
HEAD local = origin = 24d597a456ee7441241a0c671c901856d01abcfb.
Ascendant de 496af8a3 : oui. Push fast-forward 496af8a3..24d597a4. Aucun rebase, aucun force push, aucune PR, aucune modification de main.
Arbres du candidat :
- dépôt 83acc7df719062a20ea1bbd1e0dbc7e0b5c9376a
- projects/sfia-studio-next c64f5f9ba43f98117e64f4f65ef6c56544acac17
- web 0ac87634afc0cf1985c0d168b0e7febc2ac975f2
- web/src ecd101367934f3d8ba7d5220aad402eef34dfc3e
Compare : https://github.com/mcleland147/sfia-workspace/compare/496af8a3859a6c3b469c94054aa736fad8990ca5...24d597a456ee7441241a0c671c901856d01abcfb
Compare cumulatif C : https://github.com/mcleland147/sfia-workspace/compare/7d4e83afb91c42eef13a8162c72d16ac29a07ce1...24d597a456ee7441241a0c671c901856d01abcfb
Worktree de construction : sfia-wt-next-contract-reliability. Propre hormis .tmp-sfia-review/ non versionné.

## 3. Sources utilisées pour la réalisation

Le contrat d'exécution E2. Le code au SHA 496af8a3, en particulier cognitive-delegation.ts, nora-adapter.ts, git-read-tools.ts, resource-service.ts (résolution de ref déjà en place, non modifié) et provider-emission-frontier.ts (branche enfant, admission, garde). Le SDK installé 0.21.0 : run(), Agent, tool, signal, maxTurns. Les suites de délégation déjà présentes. Les documents de gouvernance, le suivi v0.8 et le dossier d'architecture ne sont pas modifiés.

## 4. Dépendances inverses

buildReadOnlySpecialistTool reste le spécialiste synchrone et reste dans la liste d'outils nominale. launchNativeSpecialist n'y est pas ajouté. prepareSpecialistInvocation, admitSpecialistResource, fenceSpecialistTool et specialistToolNames sont réutilisés. runWithCognitiveBranchAsync isole l'invocation enfant. Le garde, la campagne et le contexte durable restent ceux du parent. resource-service.ts n'est pas modifié : la pagination découpe le texte déjà lu et exige le même commit pour la page suivante.

## 5. Architecture livrée

Fichier nouveau : web/src/domains/conversation/cognitive-mission.ts.
Registre volatile par tour. États RUNNING, COMPLETED, FAILED, CANCELLED.
launchSpecialistMission acquiert le slot avant tout await. Un second lancement pendant que le premier n'est pas terminé reçoit SPECIALIST_ALREADY_ACTIVE. Aucune file.
launchNativeSpecialist construit un Agent spécialiste et appelle run() dans runWithCognitiveBranchAsync. L'admission modèle/effort est faite dans la branche enfant, pour que l'indice d'effort existe sur cette invocation et non par héritage silencieux. Le signal de l'enfant est un AbortController propre. Le signal du tour parent l'arrête. Le retour de l'outil de lancement ne l'arrête pas.
recoverSpecialistMission rejoint la même promesse. Deux récupérations n'exécutent pas deux fois. abandonSpecialistMission est idempotent. closeTurnMissions annule ce qui reste ouvert et refuse un résultat qui arrive après la clôture. listTurnMissions énumère le tour. C'est le contrat que E3 peut appeler à la fin du tour. Il n'est pas encore branché dans le conducteur ni dans le checkpoint.

Le fence gitCallAllowed refuse une opération sans chemin quand la mission n'autorise qu'un fichier, et refuse une opération dont la ref ne peut pas être vérifiée quand la mission est limitée à une ref. Une PR sans ref vérifiable est refusée. Le dépôt nu et une ref de dépôt restent une découverte bornée.

read_git_file accepte charOffset, maxChars, continuationCommitSha et expectedBlobSha. Plafond 64 000. Une demande plus petite est respectée. Un offset invalide ou un budget nul ne renvoie pas un extrait trompeur. gitReadVersionContinuity refuse VERSION_MOVED, BLOB_MISMATCH ou VERSION_UNRESOLVED avant de paginer. Le blob n'est pas utilisé comme commit.

## 6. API SDK

@openai/agents 0.21.0. Agent, tool, run(agent, input, { signal, maxTurns }). maxTurns enfant : 4. Aucun Agent.asTool pour la mission indépendante. Le spécialiste synchrone continue d'utiliser asTool. Aucun upgrade. Aucune dépendance nouvelle.

## 7. Preuve centrale

Test : independent-cognitive-delegation.integration.test.ts.
Transport substitué. Vrai Runner parent. Vrai Runner enfant. Frontière réelle. Barrière : la requête enfant attend, la requête parent suivante est observée pendant cette attente.
Observé : overlap vrai, inFlight du garde partagé au moins 1, texte parent « je poursuis », puis libération, puis recover du même missionId avec « constat enfant », puis seconde récupération identique.
Les deux rôles d'invocation sont distincts : la requête enfant est reconnue par invocationRole child.
Ce n'est pas un Promise.all de deux fonctions préparées.

## 8. Matrice E2.1 à E2.7

E2.1 Réutilisation. Statut : PASS au périmètre exercé. Preuve : cognitive-delegation.test.ts (admission, refus, refs vides non illimitées, fence invoke) et les trois suites d'intégration synchrones, 5 tests PASS. Limite : le Runner indépendant n'appelle pas generateNoraReply. Exit : aucun.

E2.2 Lancement. Statut : PASS. Preuve : le test central retourne le handle avant la fin de l'enfant, puis le parent émet encore. Le test unitaire refuse le second slot et autorise une mission suivante. Limite : un seul scénario de chevauchement fournisseur. Exit : aucun pour le checkpoint.

E2.3 Récupération et abandon. Statut : PASS sur le registre. Preuve : même résultat deux fois, deux récupérations concurrentes, une seule exécution, mission inconnue, autre tour, abandon répété, résultat tardif après closeTurnMissions. Limite : la course récupération/abandon n'a pas de chronogramme séparé au-delà de l'abandon puis de la clôture. Exit : E3 si Morris veut un cas de course supplémentaire avant le branchement nominal.

E2.4 Signal. Statut : PASS WITH RESERVE. Preuve : le signal parent abort arrête l'enfant ; la clôture refuse le résultat tardif ; le signal de l'enfant n'est pas celui de l'outil de lancement. Les suites synchrones existantes couvrent l'annulation déjà abortée et l'absence d'une seconde requête enfant. Limite : pas de barrière distincte pour input_tokens_count, la génération et l'intervalle entre outils sur le Runner indépendant. Exit : ces trois barrières peuvent être ajoutées en E3 avant l'exposition nominale. Elles ne cassent pas le registre ni le garde.

E2.5 Droits. Statut : PASS sur le fence SDK. Preuve : chemin interdit, ref interdite, compare des deux refs, liste sans chemin refusée pour une mission limitée à un fichier, PR refusée pour une mission limitée à un commit. Web et récursion exclus par specialistToolNames et par l'absence de handoff. Limite : le Runner enfant de la preuve centrale n'a pas d'outil de lecture. Le fence est sur invoke, qui est le chemin exercé par le test SDK. Exit : E3 branchera les outils déjà admis, pas un droit nouveau.

E2.6 Activation. Statut : PASS pour l'absence d'activation nominale. Preuve : nora-adapter ajoute seulement un commentaire. La liste d'outils nominale conserve le spécialiste synchrone et n'ajoute pas lancer_mission_lecture. Aucun flag projet, campagne ou Pilote. Limite : les instructions Nora de poursuite pendant la mission ne sont pas injectées dans le prompt nominal, pour ne pas devenir un workflow avant E3. Exit : E3.

E2.7 Git. Statut : PASS WITH RESERVE. Preuve : pageGitTextRead sur fichier court, 20 000, 100 000, taille 10 000, offset invalide, budget nul. gitReadVersionContinuity sur commit identique, branche déplacée, commit absent, blob différent. L'outil appelle ces deux fonctions avant de facturer le budget. Limite : pas de provider GitHub substitué qui déplace une branche entre deux appels de readGitFile. Le service de lecture n'a pas été modifié. Exit : un test de service pourra être ajouté sans changer le contrat de page.

## 9. Matrice AC

AC01 réponse directe simple. Non exercé sur un modèle LIVE. Le parcours nominal est inchangé. Contribution E2 : aucune bascule obligatoire. Non validé globalement.

AC02 délégation et raisonnement parent. Contribution E2 prouvée dans le harness : le parent continue pendant l'enfant. Non branché au Pilote.

AC03 émissions concurrentes et protection. Contribution E2 : le garde partagé voit l'enfant encore en vol pendant l'émission parent. Le second slot est refusé. La réserve n'est pas réécrite.

AC04 consultation et consolidation. Le résultat récupéré est le texte enfant. La consolidation dans le tour nominal reste E3.

AC05 annulation et terminaison. Abandon, signal parent et clôture du registre sont exercés. Les trois timings fournisseur fins restent la réserve E2.4.

AC06 usages uniques et reprise. Aucune modification de l'incorporation. Les oracles 1200, 1500, 1700 et le hold refusé ne sont pas rejoués. Référence immuable 496af8a3. Raison : cognitive-work.ts, le conducteur, usage-accounting.ts et la frontière ne sont pas modifiés. Limite : le test central ne relit pas le registre de settlement. Les deux réponses substituées se terminent par le chemin de frontière existant.

AC07 droits et périmètres. Fence renforcé, voir E2.5. Pas d'effet métier enfant.

AC08 travail unique et production gouvernée. Le registre est volatile. Aucune production durable autonome. La clôture du travail principal reste E3.

AC09 non-régression. Suites synchrones de délégation rejouées, PASS. Incorporation E1 non rejouée, voir AC06.

AC10 efficience. Le lancement n'attend pas la conclusion. Aucune cible de latence. La comparaison naturelle reste E4. Budgets inchangés.

AC11 livraison exacte et revue. Candidat poussé. DEV servi depuis ce SHA. Handoff publié dans ce cycle. Revue Morris en attente.

AC12 pagination Git. Contrat de page et de version livré. Réserve de provider, voir E2.7.

## 10. Tests

Commandes, depuis projects/sfia-studio-next/web, DATABASE_URL réécrit vers sfia_next_e2e par vitest-pg-target, port 5433. PostgreSQL sfia-next-dev-pg. Aucun appel LIVE.

- vitest tests/unit/git-text-page.test.ts tests/unit/cognitive-mission.test.ts tests/unit/cognitive-delegation.test.ts tests/integration/independent-cognitive-delegation.integration.test.ts : 19 tests, PASS.
- vitest des trois suites synchrones cognitive-delegation.integration, cancel, refusal : 5 tests, PASS.
- tsc -p tsconfig.continuous-integration.json : exit 0.
- next build dans le worktree détaché du SHA publié : exit 0. Début 2026-12-08T11:15:04Z. Fin 2026-12-08T11:16:56Z. BUILD_ID 89MELE1Eo0ZuzD3V_bjym.

Non rejoués, sans impact d'interface : nora-restitution-resource-cas, cognitive-restitution-ownership, concurrent-cognitive-admission, cognitive-resource-guard, ml5-provider-emission-frontier, ml5-provider-sdk-frontier, native-nora-integrated-reserve, ml5-provider-sdk-agents-tool-loop. Référence 496af8a3. Les quatre tests documentaires historiques déjà en échec depuis 085283aa ne sont pas rouverts.

## 11. Fake / Real

E2 DETERMINISTIC PROVEN au périmètre exercé. Transport IA substitué. Runner parent réel. Runner enfant réel. Frontière réelle. Fence réel. Pagination réelle sur le texte déjà obtenu. Pas de REAL BOUNDARY PROVEN. Pas de READY FOR REAL. Pas de dépense LIVE. Pas de dispatch Cursor. Pas de mutation Git métier.

## 12. DEV

URL http://127.0.0.1:3100
PID 56829
SHA 24d597a456ee7441241a0c671c901856d01abcfb
BUILD_ID 89MELE1Eo0ZuzD3V_bjym
Worktree /Users/morris/Projects/sfia-wt-next-dev-24d597a4
Version 0.0.0-dev
Schéma 032, fichier de version inchangé
SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV
Flags STUDIO_DEV_TEST_LOGIN=0 et STUDIO_DEV_AUTO_SESSION=0
Workspace /tmp/sfia-c12-cursor-live-ws
Smoke : /login 200, /api/portfolio 401. Ceci n'active pas la mission parallèle.
RECETTE : PID 985, port 3200, worktree sfia-wt-next-recette-50c4bce3, non arrêtée, non reconstruite.
Rollback E2 : 496af8a3, worktree sfia-wt-next-dev-496af8a3 conservé.
Rollback global C : 7d4e83af, worktree sfia-wt-next-dev-7d4e83af conservé.
PostgreSQL DEV 5433 et RECETTE 5434 laissés en service. Aucune migration.

## 13. Contrat livré à E3

Fonctions : launchSpecialistMission, launchNativeSpecialist, recoverSpecialistMission, abandonSpecialistMission, closeTurnMissions, listTurnMissions.
E3 doit les appeler depuis le tour nominal, lier closeTurnMissions à la fin du tour, donner au spécialiste les outils déjà admis par prepareSpecialistInvocation, et faire la qualification des usages par invocation. E3 ne doit pas créer un second mécanisme à côté du slot. Le spécialiste synchrone reste jusqu'à ce remplacement explicite.

## 14. Réserves

R-E2-1. Les annulations pendant input_tokens_count, pendant la génération et entre deux outils ne sont pas trois barrières distinctes du Runner indépendant. Le signal parent et le résultat tardif sont prouvés. Exit : E3, avant exposition nominale, si Morris l'exige.

R-E2-2. La continuité de version Git est prouvée par la fonction appelée par l'outil, pas par un provider qui déplace une branche. Exit : test de service, sans changer le contrat.

R-E2-3. La preuve de chevauchement n'exerce pas une lecture D4 ou Git dans l'enfant. Le fence est prouvé à part. Exit : E3, avec les outils déjà admis.

R-E2-4. L'attribution par invocation, la restitution durable et la clôture du travail principal restent E3, comme le contrat le prévoit. Ce n'est pas un défaut E1 nouveau.

Les réserves E1 R1 à R4 ne sont pas rouvertes.

## 15. Documentation

delivery-history.md, conducteur-cognitif-et-production-nora.md et contrat-efficience-investigations-cognitives.md portent une note courte. Le SHA de la note est le commit qui la contient. Suivi v0.8 et dossier d'architecture non modifiés.

## 16. Diff complet du cycle

Le diff ci-dessous est 496af8a3..24d597a4. Il contient les fichiers créés en entier et les fichiers modifiés.

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index b9b1f5fe..a61dc65b 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — mission de lecture indépendante
+
+Nora peut lancer un Runner spécialiste et poursuivre son propre tour. Le lancement rend une identité. La récupération rejoint la même promesse. L'abandon et la clôture du tour empêchent d'utiliser un résultat tardif. Cet outil n'est pas branché dans le parcours nominal. Le spécialiste synchrone reste en place. Le compteur durable n'est pas modifié par ce cycle.
+
 # Note factuelle — 08/12/2026 — une incorporation par consommation

 La frontière incorpore les tokens d'un appel lancé avec un contexte durable, et seulement si le règlement est confirmé. Le conducteur n'ajoute pas l'agrégat SDK de cet appel. Le checkpoint ajoute un reliquat explicite, nul par défaut : le probe non consommé, ou l'usage d'une réponse émise sans ce contexte. Le maximum de deux cumuls n'est plus la règle d'incorporation. Un règlement refusé laisse l'engagement et n'écrit pas l'agrégat dans le compteur.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
index f0821e9d..7c0640cd 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — lecture Git paginée
+
+`read_git_file` retourne au plus 64 000 caractères de texte, ou moins si la demande ou le budget restant est plus petit. La page indique l'offset suivant. Une continuation qui ne retrouve pas le même commit ou le même blob est refusée, sans mélange. Le SHA de blob n'est pas un commit. Aucune hausse de budget.
+
 # Note factuelle — 08/12/2026 — admissions simultanées

 E1 autorise deux générations cognitives sous les plafonds déjà arbitrés. Aucune hausse de budget. La réserve de restitution reste fermée à une branche enfant. Les états PARTIAL, UNKNOWN et UNRECONCILED ne sont pas effacés par une mesure ultérieure.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index b50ea747..681a8c8a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — délégation cognitive indépendante
+
+Base `496af8a3859a6c3b469c94054aa736fad8990ca5`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-independent-cognitive-delegation`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E3 non autorisé.
+
+Une mission de lecture se lance sans attendre sa conclusion. Le Runner enfant est distinct du Runner Nora. Un seul enfant est actif. Nora peut reprendre le même résultat, ou abandonner la mission. La clôture du tour refuse un résultat tardif. Le spécialiste synchrone reste le seul branchement nominal. La lecture textuelle Git retourne au plus 64 000 caractères, avec l'offset suivant et le commit déjà observé. Les calibrations E1 ne changent pas.
+
 ## ÉTAT COURANT — 08/12/2026 — séparation des incorporations

 Base `0b6dd1b959499376a0a6a9019e35e49b6fc74ced`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-cognitive-resource-ownership`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
index c7a12689..156ace66 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
@@ -152,7 +152,11 @@ function gitCallAllowed(allowedRefs: string[], repo: string, path: string, ref:
   } else if (refScoped && path) {
     return false;
   }
-  if (!path) return true;
+  if (!path) {
+    // A file-only or unverified ref cannot authorize a pathless repository operation.
+    if (refScoped && !ref) return false;
+    return relevant.some((item) => item === repo || item.startsWith(`${repo}@`));
+  }
   return relevant.some((item) => {
     if (item === repo && !refScoped) return true;
     if (ref && item === `${repo}@${ref}`) return true;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
new file mode 100644
index 00000000..8845c631
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
@@ -0,0 +1,195 @@
+/**
+ * Volatile mission register for one conversational turn.
+ * One specialist at a time. The launch returns before the child runner finishes.
+ * The child keeps its own signal: the launch tool returning does not cancel it.
+ */
+import { Agent, run } from "@openai/agents";
+import {
+  assertSdkInvocationAdmission,
+  runWithCognitiveBranchAsync,
+} from "./provider-emission-frontier";
+
+export const SPECIALIST_MAX_TURNS = 4;
+
+export type MissionState = "RUNNING" | "COMPLETED" | "FAILED" | "CANCELLED";
+
+type Mission = {
+  turnId: string;
+  state: MissionState;
+  controller: AbortController;
+  promise: Promise<string>;
+  result?: string;
+  error?: string;
+};
+
+type TurnBucket = {
+  active: number;
+  closed: boolean;
+  missions: Map<string, Mission>;
+};
+
+const turns = new Map<string, TurnBucket>();
+
+function bucket(turnId: string): TurnBucket {
+  let found = turns.get(turnId);
+  if (!found) {
+    found = { active: 0, closed: false, missions: new Map() };
+    turns.set(turnId, found);
+  }
+  return found;
+}
+
+export function resetMissionRegistersForTests(): void {
+  turns.clear();
+}
+
+/**
+ * Acquire the single child slot synchronously, then start work.
+ * A second call before the first settles is refused. No queue.
+ */
+export function launchSpecialistMission(input: {
+  turnId: string;
+  parentSignal?: AbortSignal;
+  start: (signal: AbortSignal) => Promise<string>;
+}):
+  | { ok: true; missionId: string; state: "RUNNING" }
+  | { ok: false; reason: string } {
+  const turn = bucket(input.turnId);
+  if (turn.closed) return { ok: false, reason: "TURN_CLOSED" };
+  if (input.parentSignal?.aborted) return { ok: false, reason: "CANCELLED" };
+  if (turn.active >= 1) return { ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" };
+  turn.active += 1;
+  const controller = new AbortController();
+  const stop = () => controller.abort();
+  input.parentSignal?.addEventListener("abort", stop, { once: true });
+  const missionId = `msn_${crypto.randomUUID()}`;
+  const mission: Mission = {
+    turnId: input.turnId,
+    state: "RUNNING",
+    controller,
+    promise: Promise.resolve(""),
+  };
+  let started: Promise<string>;
+  try {
+    started = Promise.resolve(input.start(controller.signal));
+  } catch (error) {
+    turn.active = Math.max(0, turn.active - 1);
+    return { ok: false, reason: error instanceof Error ? error.message : "START_FAILED" };
+  }
+  mission.promise = started.then(
+    (text) => {
+      turn.active = Math.max(0, turn.active - 1);
+      if (turn.closed || mission.state === "CANCELLED") {
+        mission.state = "CANCELLED";
+        mission.error = "LATE_RESULT_REJECTED";
+        throw new Error("LATE_RESULT_REJECTED");
+      }
+      mission.state = "COMPLETED";
+      mission.result = text;
+      return text;
+    },
+    (error: unknown) => {
+      turn.active = Math.max(0, turn.active - 1);
+      if (mission.state !== "CANCELLED") {
+        mission.state = controller.signal.aborted ? "CANCELLED" : "FAILED";
+      }
+      mission.error = error instanceof Error ? error.message : "FAILED";
+      throw error;
+    },
+  );
+  void mission.promise.catch(() => undefined);
+  turn.missions.set(missionId, mission);
+  return { ok: true, missionId, state: "RUNNING" };
+}
+
+/** Native child runner. Does not wait for the investigation to finish. */
+export function launchNativeSpecialist(input: {
+  turnId: string;
+  prompt: string;
+  parentSignal?: AbortSignal;
+  model?: string;
+  effort?: "low" | "medium" | "high";
+  maxTurns?: number;
+}):
+  | { ok: true; missionId: string; state: "RUNNING" }
+  | { ok: false; reason: string } {
+  const agent = new Agent({
+    name: "SpecialisteLecture",
+    instructions:
+      "Tu rends des constats sourcés. Tu ne décides pas. Tu ne parles pas au Pilote.",
+    model: input.model ?? "gpt-6-luna",
+    modelSettings: { reasoning: { effort: input.effort ?? "medium" } },
+    tools: [],
+    handoffs: [],
+  });
+  const effort = input.effort ?? "medium";
+  return launchSpecialistMission({
+    turnId: input.turnId,
+    parentSignal: input.parentSignal,
+    start: (signal) =>
+      runWithCognitiveBranchAsync(async () => {
+        const admission = assertSdkInvocationAdmission({
+          kind: "nora.generate_reply",
+          modelId: input.model ?? "gpt-6-luna",
+          effort,
+        });
+        if (!admission.ok) throw new Error(admission.reason);
+        const result = await run(agent, input.prompt, {
+          signal,
+          maxTurns: input.maxTurns ?? SPECIALIST_MAX_TURNS,
+        });
+        const output = result.finalOutput;
+        return typeof output === "string" ? output : JSON.stringify(output ?? "");
+      }),
+  });
+}
+
+export async function recoverSpecialistMission(
+  turnId: string,
+  missionId: string,
+): Promise<
+  | { ok: true; state: MissionState; result?: string; error?: string }
+  | { ok: false; reason: string }
+> {
+  const mission = bucket(turnId).missions.get(missionId);
+  if (!mission || mission.turnId !== turnId) return { ok: false, reason: "UNKNOWN_MISSION" };
+  try {
+    const result = await mission.promise;
+    return { ok: true, state: mission.state, result };
+  } catch {
+    return { ok: true, state: mission.state, error: mission.error };
+  }
+}
+
+export function abandonSpecialistMission(
+  turnId: string,
+  missionId: string,
+): { ok: true; state: MissionState } | { ok: false; reason: string } {
+  const mission = bucket(turnId).missions.get(missionId);
+  if (!mission || mission.turnId !== turnId) return { ok: false, reason: "UNKNOWN_MISSION" };
+  if (mission.state === "RUNNING") {
+    mission.state = "CANCELLED";
+    mission.controller.abort();
+  }
+  return { ok: true, state: mission.state };
+}
+
+/** E3 will call this when the parent turn closes. Late results stay rejected. */
+export async function closeTurnMissions(turnId: string): Promise<void> {
+  const turn = bucket(turnId);
+  turn.closed = true;
+  for (const mission of turn.missions.values()) {
+    if (mission.state === "RUNNING") {
+      mission.state = "CANCELLED";
+      mission.controller.abort();
+    }
+  }
+  await Promise.all([...turn.missions.values()].map((mission) => mission.promise.catch(() => undefined)));
+}
+
+export function listTurnMissions(turnId: string): Array<{ missionId: string; state: MissionState }> {
+  return [...bucket(turnId).missions.entries()].map(([missionId, mission]) => ({
+    missionId,
+    state: mission.state,
+  }));
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
index 8906a254..39124886 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
@@ -71,6 +71,77 @@ function budgetExhaustedPayload() {
  * Structured read outcomes for Nora — never authority for D6/D7 publication.
  * FILE_ABSENT means path missing under a verified ref tip; it does not authorize write.
  */
+/** One textual Git page. Default and maximum, aligned with the D4 window. */
+export const GIT_FILE_READ_MAX_CHARS = 64_000;
+
+export type GitTextPage =
+  | { ok: false; status: "INVALID_REQUEST"; reason: string }
+  | {
+      ok: true;
+      excerpt: string;
+      charOffset: number;
+      charsReturned: number;
+      totalChars: number;
+      nextCharOffset: number | null;
+      coverage: "COMPLETE" | "PARTIAL";
+    };
+
+/** A continuation stays on the commit and blob already observed. */
+export function gitReadVersionContinuity(input: {
+  commitSha?: string | null;
+  blobSha?: string | null;
+  continuationCommitSha?: string;
+  expectedBlobSha?: string;
+}): "OK" | "VERSION_MOVED" | "BLOB_MISMATCH" | "VERSION_UNRESOLVED" {
+  if (input.continuationCommitSha) {
+    if (!input.commitSha) return "VERSION_UNRESOLVED";
+    if (input.continuationCommitSha.toLowerCase() !== input.commitSha.toLowerCase()) {
+      return "VERSION_MOVED";
+    }
+  }
+  if (input.expectedBlobSha) {
+    if (!input.blobSha) return "VERSION_UNRESOLVED";
+    if (input.expectedBlobSha.toLowerCase() !== input.blobSha.toLowerCase()) {
+      return "BLOB_MISMATCH";
+    }
+  }
+  return "OK";
+}
+
+/** Slice a file already read at one immutable version. Does not invent a length. */
+export function pageGitTextRead(input: {
+  content: string;
+  charOffset?: number;
+  maxChars?: number;
+  remainingChars: number;
+}): GitTextPage {
+  const offset = input.charOffset ?? 0;
+  if (!Number.isInteger(offset) || offset < 0 || offset > input.content.length) {
+    return { ok: false, status: "INVALID_REQUEST", reason: "charOffset hors du fichier" };
+  }
+  const asked = input.maxChars ?? GIT_FILE_READ_MAX_CHARS;
+  if (!Number.isInteger(asked) || asked < 1 || asked > GIT_FILE_READ_MAX_CHARS) {
+    return { ok: false, status: "INVALID_REQUEST", reason: "taille de lecture invalide" };
+  }
+  const room = Math.max(0, Math.floor(input.remainingChars));
+  if (room < 1 && offset < input.content.length) {
+    return { ok: false, status: "INVALID_REQUEST", reason: "budget de lecture insuffisant" };
+  }
+  const take = Math.min(asked, room, input.content.length - offset);
+  const excerpt = input.content.slice(offset, offset + take);
+  const next = offset + excerpt.length;
+  const done = next >= input.content.length;
+  return {
+    ok: true,
+    excerpt,
+    charOffset: offset,
+    charsReturned: excerpt.length,
+    totalChars: input.content.length,
+    nextCharOffset: done ? null : next,
+    coverage: done ? "COMPLETE" : "PARTIAL",
+  };
+}
+
 export type GitReadToolStatus =
   | "AVAILABLE"
   | "FILE_ABSENT"
@@ -314,6 +385,10 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
         repositoryId: z.string(),
         path: z.string(),
         ref: z.string(),
+        charOffset: z.number().int().min(0).optional(),
+        maxChars: z.number().int().min(1).max(GIT_FILE_READ_MAX_CHARS).optional(),
+        continuationCommitSha: z.string().optional(),
+        expectedBlobSha: z.string().optional(),
       }),
       execute: async (args) => {
         if (gitCallsRemaining(scope) <= 0) {
@@ -493,12 +568,39 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             return { ...payload, charsCharged };
           }

-          const max = Math.min(8000, scope.budget.remainingChars);
-          const excerpt = result.content.slice(0, max);
+          const version = gitReadVersionContinuity({
+            commitSha: prov.commitSha,
+            blobSha: prov.blobSha,
+            continuationCommitSha: args.continuationCommitSha,
+            expectedBlobSha: args.expectedBlobSha,
+          });
+          if (version !== "OK") {
+            return {
+              status: "INVALID_REQUEST" as const,
+              reason: version,
+              requestedRef: args.ref,
+              commitSha: prov.commitSha,
+              blobSha: prov.blobSha,
+            };
+          }
+          const page = pageGitTextRead({
+            content: result.content,
+            charOffset: args.charOffset,
+            maxChars: args.maxChars,
+            remainingChars: scope.budget.remainingChars,
+          });
+          if (!page.ok) {
+            return { status: page.status, reason: page.reason };
+          }
+          const excerpt = page.excerpt;
           const payload = {
             status: "AVAILABLE" as const,
             contentKind: result.contentKind,
             excerpt,
+            charOffset: page.charOffset,
+            charsReturned: page.charsReturned,
+            totalChars: page.totalChars,
+            nextCharOffset: page.nextCharOffset,
             provenance: {
               owner: prov.owner,
               fullName: prov.fullName,
@@ -522,7 +624,7 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
                 "Use permalink only when commitShaVerified is true; otherwise state that no commit permalink is available.",
             },
             authorityReminder: result.authorityReminder,
-            coverage: (excerpt.length < result.content.length ? "PARTIAL" : "COMPLETE") as ToolCoverage,
+            coverage: page.coverage,
           };
           const charsCharged = chargeBudget(scope, payload);
           noteGitToolSource(scope, {
@@ -532,7 +634,9 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             path: args.path,
             sha: prov.commitSha,
             ranges:
-              payload.coverage === "PARTIAL" ? [`0-${excerpt.length}`] : undefined,
+              payload.coverage === "PARTIAL"
+                ? [`${page.charOffset}-${page.charOffset + page.charsReturned}`]
+                : undefined,
             notes: prov.blobSha
               ? `commit ${prov.commitSha} ; blob ${prov.blobSha}`
               : payload.coverage === "PARTIAL"
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 3292764a..5109a998 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1390,6 +1390,8 @@ async function runLiveWithToolsInner(
       });
       tools = [...tools, ...gitTools];
     }
+    // The independent mission stays off this list until E3.
+    // The synchronous specialist remains the only nominal delegation.
     const { buildReadOnlySpecialistTool } = await import("./cognitive-delegation");
     tools = [
       ...tools,
diff --git a/projects/sfia-studio-next/web/tests/integration/independent-cognitive-delegation.integration.test.ts b/projects/sfia-studio-next/web/tests/integration/independent-cognitive-delegation.integration.test.ts
new file mode 100644
index 00000000..8c9829fb
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/independent-cognitive-delegation.integration.test.ts
@@ -0,0 +1,190 @@
+/**
+ * E2 central proof: a real parent Runner continues a provider call
+ * while a real child Runner is still inside its own provider call.
+ */
+import { createHash } from "node:crypto";
+import { afterEach, describe, expect, it } from "vitest";
+import {
+  assertSdkInvocationAdmission,
+  beginCampaignEnvelope,
+  bindCognitiveResourceGuard,
+  createFrontierAwareFetch,
+  currentCognitiveResourceGuard,
+  ensureFrontierOpenAIClientInstalled,
+  getFrontierAlsStore,
+  runWithProviderEmissionStoreAsync,
+  __resetFrontierOpenAIClientInstallForTests,
+  __resetProviderEmissionFrontierForTests,
+} from "@/domains/conversation/provider-emission-frontier";
+import {
+  launchNativeSpecialist,
+  recoverSpecialistMission,
+  resetMissionRegistersForTests,
+} from "@/domains/conversation/cognitive-mission";
+
+const TEST_KEY = "sk-test-independent-delegation-eeeeeeeeeeee";
+const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
+const MODEL = "gpt-6.1-terra";
+
+function responsesBody(id: string, output: unknown[]) {
+  return JSON.stringify({
+    id,
+    object: "response",
+    status: "completed",
+    model: MODEL,
+    output,
+    usage: { input_tokens: 20, output_tokens: 10 },
+  });
+}
+
+describe("independent specialist runner", () => {
+  afterEach(() => {
+    resetMissionRegistersForTests();
+    __resetProviderEmissionFrontierForTests();
+    __resetFrontierOpenAIClientInstallForTests();
+  });
+
+  it("keeps the child provider call open while the parent continues", async () => {
+    await runWithProviderEmissionStoreAsync(async () => {
+      beginCampaignEnvelope({
+        campaignId: "camp-e2-overlap",
+        maxHttpAttempts: 8,
+        maxOutputTokensPerRequest: 512,
+        maxInputTokensPerRequest: 50_000,
+        required: true,
+      });
+      bindCognitiveResourceGuard(null);
+      const parentAdmission = assertSdkInvocationAdmission({
+        kind: "nora.generate_reply",
+        modelId: MODEL,
+        effort: "medium",
+      });
+      if (!parentAdmission.ok) throw new Error(parentAdmission.reason);
+      const prev = { ...process.env };
+      Object.assign(process.env, {
+        STUDIO_LANE: "DEV",
+        SFIA_COG_PROVISIONAL_POLICY: "v0.2",
+        OPENAI_API_KEY: TEST_KEY,
+        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
+      });
+      try {
+        let releaseChild = () => undefined;
+        const childHold = new Promise<void>((resolve) => {
+          releaseChild = resolve;
+        });
+        let childEntered = () => undefined;
+        const childInProvider = new Promise<void>((resolve) => {
+          childEntered = resolve;
+        });
+        let parentCalls = 0;
+        let childWaiting = false;
+        let overlap = false;
+        let overlapInFlight = 0;
+        let missionId = "";
+
+        const transport = (async (input: RequestInfo | URL) => {
+          const url = String(input);
+          if (url.includes("/input_tokens")) {
+            return new Response(
+              JSON.stringify({ object: "response.input_tokens", input_tokens: 40 }),
+              { status: 200, headers: { "content-type": "application/json" } },
+            );
+          }
+          const role = getFrontierAlsStore()?.invocationRole;
+          if (role === "child") {
+            childWaiting = true;
+            childEntered();
+            await childHold;
+            childWaiting = false;
+            return new Response(
+              responsesBody("resp_child", [
+                {
+                  type: "message",
+                  role: "assistant",
+                  content: [{ type: "output_text", text: "constat enfant" }],
+                },
+              ]),
+              { status: 200, headers: { "content-type": "application/json" } },
+            );
+          }
+          parentCalls += 1;
+          if (parentCalls === 1) {
+            return new Response(
+              responsesBody("resp_parent_tool", [
+                {
+                  type: "function_call",
+                  call_id: "call_launch_1",
+                  name: "lancer_mission_lecture",
+                  arguments: "{}",
+                },
+              ]),
+              { status: 200, headers: { "content-type": "application/json" } },
+            );
+          }
+          overlap = childWaiting;
+          overlapInFlight = currentCognitiveResourceGuard()?.inFlight ?? 0;
+          return new Response(
+            responsesBody("resp_parent_next", [
+              {
+                type: "message",
+                role: "assistant",
+                content: [{ type: "output_text", text: "je poursuis" }],
+              },
+            ]),
+            { status: 200, headers: { "content-type": "application/json" } },
+          );
+        }) as typeof fetch;
+
+        await ensureFrontierOpenAIClientInstalled({
+          forceReinstall: true,
+          fetch: transport,
+          maxRetries: 0,
+        });
+        const { Agent, tool, run, setDefaultOpenAIClient } = await import("@openai/agents");
+        const OpenAI = (await import("openai")).default;
+        setDefaultOpenAIClient(
+          new OpenAI({
+            apiKey: TEST_KEY,
+            fetch: createFrontierAwareFetch(transport),
+            maxRetries: 0,
+          }) as never,
+        );
+
+        const launch = tool({
+          name: "lancer_mission_lecture",
+          description: "Lance une mission de lecture et rend la main",
+          parameters: { type: "object", properties: {}, additionalProperties: false },
+          execute: async () => {
+            const handle = launchNativeSpecialist({
+              turnId: "turn-e2",
+              prompt: "constate",
+              model: MODEL,
+              effort: "medium",
+            });
+            if (handle.ok) missionId = handle.missionId;
+            await childInProvider;
+            return JSON.stringify(handle);
+          },
+        });
+        const parent = new Agent({
+          name: "Nora",
+          instructions: "Tu peux lancer une mission de lecture.",
+          model: MODEL,
+          tools: [launch],
+        });
+
+        const result = await run(parent, "question", { maxTurns: 3 });
+        expect(overlap).toBe(true);
+        expect(overlapInFlight).toBeGreaterThanOrEqual(1);
+        expect(String(result.finalOutput)).toContain("je poursuis");
+        releaseChild();
+        const recovered = await recoverSpecialistMission("turn-e2", missionId);
+        expect(recovered).toMatchObject({ ok: true, state: "COMPLETED", result: "constat enfant" });
+        const again = await recoverSpecialistMission("turn-e2", missionId);
+        expect(again).toEqual(recovered);
+      } finally {
+        Object.assign(process.env, prev);
+      }
+    });
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts
index 432c4bf4..2e5cc3ef 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-delegation.test.ts
@@ -135,6 +135,35 @@ describe("read-only specialist admission", () => {
     }));
     expect(String(bothMain)).toContain("diff");
     expect(reads).toBe(3);
+    const listing = tool({
+      name: "list_git_directory",
+      description: "list",
+      parameters: z.object({ repositoryId: z.string() }),
+      execute: async () => {
+        reads += 1;
+        return "tree";
+      },
+    });
+    const fileLimited = fenceSpecialistTool(listing, ["repo_ok:src/a.ts"]);
+    const pathless = await fileLimited.invoke?.({}, JSON.stringify({ repositoryId: "repo_ok" }));
+    expect(String(pathless)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
+    expect(reads).toBe(3);
+    const pull = tool({
+      name: "read_git_pull_request",
+      description: "pr",
+      parameters: z.object({ repositoryId: z.string(), pullNumber: z.number() }),
+      execute: async () => {
+        reads += 1;
+        return "pr";
+      },
+    });
+    const commitLimited = fenceSpecialistTool(pull, ["repo_ok@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"]);
+    const wholePr = await commitLimited.invoke?.(
+      {},
+      JSON.stringify({ repositoryId: "repo_ok", pullNumber: 12 }),
+    );
+    expect(String(wholePr)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
+    expect(reads).toBe(3);
     expect(READ_ONLY_SPECIALIST_TOOL).toBe("consulter_specialiste_lecture");
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
new file mode 100644
index 00000000..1bf9de03
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
@@ -0,0 +1,127 @@
+import { afterEach, describe, expect, it } from "vitest";
+import {
+  abandonSpecialistMission,
+  closeTurnMissions,
+  launchSpecialistMission,
+  recoverSpecialistMission,
+  resetMissionRegistersForTests,
+} from "@/domains/conversation/cognitive-mission";
+
+afterEach(() => resetMissionRegistersForTests());
+
+function held(): { promise: Promise<string>; finish: (text: string) => void } {
+  let finish: (text: string) => void = () => undefined;
+  const promise = new Promise<string>((resolve) => {
+    finish = resolve;
+  });
+  return { promise, finish };
+}
+
+describe("specialist mission register", () => {
+  it("refuses a second active mission and returns the same result twice", async () => {
+    const first = held();
+    const launched = launchSpecialistMission({
+      turnId: "turn-a",
+      start: () => first.promise,
+    });
+    const refused = launchSpecialistMission({
+      turnId: "turn-a",
+      start: () => Promise.resolve("other"),
+    });
+    expect(launched.ok).toBe(true);
+    expect(refused).toEqual({ ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" });
+    first.finish("constat");
+    if (!launched.ok) throw new Error("launch");
+    const recovered = await recoverSpecialistMission("turn-a", launched.missionId);
+    const again = await recoverSpecialistMission("turn-a", launched.missionId);
+    expect(recovered).toMatchObject({ ok: true, state: "COMPLETED", result: "constat" });
+    expect(again).toEqual(recovered);
+    const next = launchSpecialistMission({
+      turnId: "turn-a",
+      start: () => Promise.resolve("suivant"),
+    });
+    expect(next.ok).toBe(true);
+  });
+
+  it("joins one promise from two concurrent recoveries and refuses another turn", async () => {
+    const first = held();
+    let calls = 0;
+    const launched = launchSpecialistMission({
+      turnId: "turn-d",
+      start: () => {
+        calls += 1;
+        return first.promise;
+      },
+    });
+    if (!launched.ok) throw new Error("launch");
+    const left = recoverSpecialistMission("turn-d", launched.missionId);
+    const right = recoverSpecialistMission("turn-d", launched.missionId);
+    first.finish("même");
+    const [a, b] = await Promise.all([left, right]);
+    expect(a).toEqual(b);
+    expect(calls).toBe(1);
+    expect(await recoverSpecialistMission("turn-other", launched.missionId)).toEqual({
+      ok: false,
+      reason: "UNKNOWN_MISSION",
+    });
+  });
+
+  it("stops the child when the parent turn signal aborts", async () => {
+    const parent = new AbortController();
+    let seen: AbortSignal | null = null;
+    const launched = launchSpecialistMission({
+      turnId: "turn-e",
+      parentSignal: parent.signal,
+      start: (signal) =>
+        new Promise<string>((_resolve, reject) => {
+          seen = signal;
+          signal.addEventListener("abort", () => reject(new Error("aborted")));
+        }),
+    });
+    if (!launched.ok) throw new Error("launch");
+    parent.abort();
+    const recovered = await recoverSpecialistMission("turn-e", launched.missionId);
+    expect(seen?.aborted).toBe(true);
+    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED" });
+  });
+
+  it("rejects a late result after the turn closes", async () => {
+    const first = held();
+    const launched = launchSpecialistMission({
+      turnId: "turn-b",
+      start: () => first.promise,
+    });
+    if (!launched.ok) throw new Error("launch");
+    const closing = closeTurnMissions("turn-b");
+    first.finish("trop tard");
+    await closing;
+    const recovered = await recoverSpecialistMission("turn-b", launched.missionId);
+    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED", error: "LATE_RESULT_REJECTED" });
+  });
+
+  it("abandon is idempotent and an unknown mission is refused", async () => {
+    const first = held();
+    const launched = launchSpecialistMission({
+      turnId: "turn-c",
+      start: (signal) =>
+        new Promise<string>((_resolve, reject) => {
+          signal.addEventListener("abort", () => reject(new Error("aborted")));
+        }),
+    });
+    if (!launched.ok) throw new Error("launch");
+    expect(abandonSpecialistMission("turn-c", launched.missionId).ok).toBe(true);
+    expect(abandonSpecialistMission("turn-c", launched.missionId)).toMatchObject({
+      ok: true,
+      state: "CANCELLED",
+    });
+    await expect(recoverSpecialistMission("turn-c", "missing")).resolves.toEqual({
+      ok: false,
+      reason: "UNKNOWN_MISSION",
+    });
+    expect(abandonSpecialistMission("other", launched.missionId)).toEqual({
+      ok: false,
+      reason: "UNKNOWN_MISSION",
+    });
+    void first;
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts b/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
new file mode 100644
index 00000000..b077736d
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
@@ -0,0 +1,69 @@
+import { describe, expect, it } from "vitest";
+import {
+  GIT_FILE_READ_MAX_CHARS,
+  gitReadVersionContinuity,
+  pageGitTextRead,
+} from "@/domains/conversation/git-read-tools";
+
+describe("git text page", () => {
+  it("returns a short file in one page", () => {
+    const page = pageGitTextRead({ content: "abcd", remainingChars: 300_000 });
+    expect(page.ok && page.coverage).toBe("COMPLETE");
+    expect(page.ok && page.excerpt).toBe("abcd");
+    expect(page.ok && page.nextCharOffset).toBeNull();
+  });
+
+  it("pages a file larger than 64 000 and continues at the exact offset", () => {
+    const content = "x".repeat(100_000);
+    const first = pageGitTextRead({ content, remainingChars: 300_000 });
+    expect(first.ok && first.charsReturned).toBe(GIT_FILE_READ_MAX_CHARS);
+    expect(first.ok && first.nextCharOffset).toBe(64_000);
+    const last = pageGitTextRead({
+      content,
+      charOffset: 64_000,
+      remainingChars: 300_000,
+    });
+    expect(last.ok && last.charsReturned).toBe(36_000);
+    expect(last.ok && last.coverage).toBe("COMPLETE");
+    expect(last.ok && last.nextCharOffset).toBeNull();
+  });
+
+  it("returns a 20 000 character file in one page when the budget allows", () => {
+    const page = pageGitTextRead({ content: "z".repeat(20_000), remainingChars: 300_000 });
+    expect(page.ok && page.coverage).toBe("COMPLETE");
+    expect(page.ok && page.charsReturned).toBe(20_000);
+  });
+
+  it("honors a smaller explicit size", () => {
+    const page = pageGitTextRead({
+      content: "y".repeat(20_000),
+      maxChars: 10_000,
+      remainingChars: 300_000,
+    });
+    expect(page.ok && page.charsReturned).toBe(10_000);
+    expect(page.ok && page.nextCharOffset).toBe(10_000);
+  });
+
+  it("keeps a continuation on the same commit and refuses a moved branch or another blob", () => {
+    expect(
+      gitReadVersionContinuity({
+        commitSha: "abc",
+        blobSha: "blob1",
+        continuationCommitSha: "abc",
+        expectedBlobSha: "blob1",
+      }),
+    ).toBe("OK");
+    expect(gitReadVersionContinuity({ commitSha: "def", continuationCommitSha: "abc" })).toBe(
+      "VERSION_MOVED",
+    );
+    expect(gitReadVersionContinuity({ continuationCommitSha: "abc" })).toBe("VERSION_UNRESOLVED");
+    expect(gitReadVersionContinuity({ commitSha: "abc", blobSha: "blob2", expectedBlobSha: "blob1" })).toBe(
+      "BLOB_MISMATCH",
+    );
+  });
+
+  it("refuses an offset past the file and a budget that cannot return a page", () => {
+    expect(pageGitTextRead({ content: "abc", charOffset: 4, remainingChars: 100 }).ok).toBe(false);
+    expect(pageGitTextRead({ content: "abc", remainingChars: 0 }).ok).toBe(false);
+  });
+});
```

## 17. Instruction ChatGPT

Avant de répondre à Morris, lire sfia/review-handoff:sfia-review-handoff/latest-chatgpt-review.md au SHA publié par ce handoff. Consulter feat/next-parallel-cognitive-delegation à 24d597a456ee7441241a0c671c901856d01abcfb. Confronter au suivi v0.8 à 8b464ceda593331d6bc6c9f0d1e0a7fb57726ec3, sections 3.13 et 4. Ne pas autoriser E3. Ne pas rouvrir E1 sans un défaut causé par ce cycle. Restituer la capacité réellement construite, la preuve de chevauchement, les sept travaux, les réserves, le verdict indépendant, les dépendances utiles à E3, et la décision demandée à Morris.
