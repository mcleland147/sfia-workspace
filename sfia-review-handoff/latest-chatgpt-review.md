# Review Pack — SFIA Studio Next — C5 qualification intégrée

Date locale : 2026-11-30 16:33 CET
GO Morris : poursuite C5 selon la trajectoire intégrée. Le dépôt mcleland147/chantiers360 est un bac à sable sacrifiable. L'absence de protection de ses branches n'est plus un STOP à elle seule. Aucun GO REAL n'est donné dans ce mandat. Aucun appel Nora LIVE. Aucun lot 3 ou 4.
Cycle : 8 — Delivery projet. Profil : Critical. Typologie : INC. Gouvernance SEF : D3.

Verdict de ce pack :
C5 — NOT READY FOR REAL — BLOCKING GATE CONDITION.

Les cinq raccordements sont construits et prouvés par substitution. Le gate réel reste fermé. La condition bloquante n'est plus la protection de main. Elle est le périmètre GitHub de l'agent : le seul compte d'écriture observé sur la machine, mcleland147, n'est pas borné à Chantiers360.

## Git Truth

Initial :
- Branche : sfia/next-ml5-integrated-delivery-20261123
- HEAD : abc7b8dc5e98813bd7c518fc8b4b3b06dd76549e
- Tree : e17ccf642a14726f2467d92e7b501347265a1109
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Documentaire : e5dbdca36f89b42e51c13647076af041dd817df2
- Handoff précédent : c16f6ca6dfc02be683efff128b90b3f7bd682b23
- Blob précédent : d80d49260c64e88a06a28be79a772b644d103fe7
- Aucune PR. Temporaires historiques conservés. Pack réinitialisé après le contrôle.

Final :
- HEAD : e7fb0c3c2d9bc56a91f29fc7d8fc9feeca3a897f
- Tree : 617677770aacdb610a05dd1cb1b4867bf3799c11
- Parent : abc7b8dc5e98813bd7c518fc8b4b3b06dd76549e
- Push fast-forward abc7b8dc..e7fb0c3c, distant vérifié
- Message : fix(next): supervise and bound the closed live qualification path
- Aucune PR. Aucun merge. Aucun push de main. CI NOT RUN — BY MANDATE.

## Sources lues

- Conception e5dbdca3, blob c40619ea3eb037abb5ce6bdd8cafce8e28a093be, §5.10 à §5.16, texte relu pour les axes de transmission, lancement, supervision, restitution et l'organisation C5.
- Suivi blob 7bf9389babed67932cac9931a6896511bcc79bb4, §7.8 relu. La décision de ce mandat actualise l'arbitrage des branches : l'absence de protection n'est plus un STOP à elle seule.
- Handoff précédent c16f6ca6 identifié et son constat de gate fermé repris comme base. Il n'est pas rejoué comme une nouvelle revue générale.
- SDK 1.4.2 installé : Agent.create, Agent.send, Agent.getRun, Run.cancel, idempotencyKey optionnelle. Aucun appel. Modèle par défaut du plan : composer-2.5 si le plan n'en nomme pas un autre. Le CLI local est sur le modèle default / Auto. Aucun plafond de prix n'est documenté par le SDK.
- Template f4fdb488, §8 et §9.1, règles de STOP et champs de rapport déjà appliqués. Routing 3315bbae, cycle Delivery.

## Runtime

- DEV : http://127.0.0.1:3100
- Listener : PID 83629, parent 83617
- Build : PESqKaGr0D4duvByAOLJC
- Source : e7fb0c3c2d9bc56a91f29fc7d8fc9feeca3a897f
- Boot : SFIA_EFFECTIVE_MODE cursor=SCRIPTED github=SCRIPTED lane=DEV
- GET /login : 200
- Aucune variable SFIA_C5_QUALIFICATION n'est posée. Le SDK n'est pas armé.
- Processus précédent 71153 arrêté.
- RECETTE : http://127.0.0.1:3200, PID 68594, build jPuqiNPLoh9eKUdBF_ttz, source 61976b98. Non modifiée.
- PostgreSQL DEV 5433, RECETTE 5434. Schéma 031. SDK 1.4.2.
- Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Corrections R01 à R05

R01. Un ACK non terminal démarre le superviseur existant, en SCRIPTED comme en LIVE. Le test substitué laisse le run non terminal, voit le superviseur actif, puis observe le même runId. Un seul envoi. SFIA_CURSOR_LIVE_WAIT n'est pas utilisé.

R02. onRunIdentified est appelé après l'identification du run sur la substitution et sur le chemin Agent.send. Une demande enregistrée pendant l'envoi déclenche l'annulation. Si le statut observé n'est pas cancelled, le terminal reste nul et la limite est CANCEL_REQUESTED_NOT_CONFIRMED. Une fin finished ou error n'est pas écrasée. Le chemin armé n'a pas été exécuté.

R03. realQualificationAllows ne reçoit plus le STOP comme fermeture de l'observation, de la reprise du superviseur ou de la collecte. Le dispatch d'un nouvel envoi reste refusé si le STOP est déjà demandé. La collecte après un arrêt ensuite observé n'est pas refusée.

R04. Les observations d'une substitution portent le mode SUBSTITUTE. Le rapport n'est marqué LIVE que si la limite LIVE_SDK est présente. Le handoff Git d'une lecture scriptée reste SCRIPTED. Une lecture GitHub REAL du bac à sable serait GITHUB_REAL. Aucune fixture ne porte cette provenance.

R05. Le gate exige le contrat nommé par SFIA_C5_QUALIFICATION_CONTRACT_ID et l'identité lue dans le magasin, égale à SFIA_C5_CURSOR_IDENTITY. Une valeur non vide qui ne correspond pas à l'e-mail observé est refusée. La préparation gèle attemptId. Une seconde préparation du même projet est refusée par QUALIFICATION_ATTEMPT_ALREADY_BOUND. Un autre projet est refusé. Le Oui reste assertCurrentCursorAuthority.

## Preuves

78 tests, 14 fichiers, verts sur le candidat final, après la dernière correction de provenance et le retrait de l'import inutilisé. Les 12 tests du gate C5 sont rejoués en dernier. TypeScript : 16 diagnostics historiques, aucun dans les fichiers du cycle. Lint : 0 erreur. Build Next compilé. git diff --check propre.

La substitution ne prouve pas le SDK. Aucun Agent.create ni Agent.send.

## Identité et droits

- Magasin SDK ~/.cursor/sdk/auth.json : e-mail m.cleland@live.fr, clé présente, non reproduite. CURSOR_API_KEY absent du shell. backend https://api2.cursor.sh.
- CLI Cursor : même e-mail, displayName Morris Cleland. Ce n'est pas une preuve d'acteur GitHub.
- gh local : compte mcleland147, id 295557155, keyring. Ce n'est pas l'identité prouvée de l'agent.
- Aucun jeton n'est affiché. Aucun appel fournisseur.

Le mécanisme de publication d'un agent local est le Git du workspace. Le credential helper global de la machine sert ce compte. Le clone de qualification a un credential.helper local vide. Cela n'empêche pas le processus d'utiliser gh ou SSH. Le périmètre d'écriture de mcleland147 dépasse Chantiers360, y compris le dépôt de construction. Aucune restriction simple déjà présente ne retire ce périmètre.

## Workspace préparé

- Chemin : /private/tmp/sfia-c5-chantiers360-qualification
- Remote : https://github.com/mcleland147/chantiers360.git
- HEAD : 8c398c494dd918272aab5b2653777c6c21d2e76e
- Branche locale : qualification/c5-holding, non poussée
- Aucune donnée du dépôt de construction n'y est copiée
- Ce realpath n'est pas une sandbox

Le payload intégral contient la ligne Workspace. Une publication qui recopierait cette ligne exposerait ce chemin. La mission ne doit pas le recopier. Le contrat n'est pas tronqué pour l'éviter.

## Bac à sable

Relecture sans mutation. Id 1275908888, public, main 8c398c494dd918272aab5b2653777c6c21d2e76e. Rulesets : 0. Protection de main : HTTP 404. Morris accepte ce fait. CI : push et pull request vers main, master, develop. Publication Docker : workflow_dispatch et tags v*.*.*. Aucune CI lancée. Branches et PR existantes conservées.

## Mission proposée, non exécutée

Projet synthétique : Qualification Cursor — Chantiers360. Nora SCRIPTED. Contrat neuf, non créé dans ce cycle. Mission : produire une courte note Markdown, la publier dans Chantiers360, restituer le rapport SDK, le Review Handoff et les productions. Cursor choisit la branche et les chemins. Une tentative, un engagement, quinze minutes. La borne de 8 000 caractères n'est pas une limite du SDK. Aucun prix n'est inventé. Le modèle effectif prévu par le code, si le plan n'en impose pas, est composer-2.5. Le suivi de coût disponible est celui du compte Cursor, pas un plafond Studio. Quinze minutes ne sont pas un plafond financier.

GO REAL : non reçu. HumanDecision Oui : absente, aucun contrat de qualification n'a été créé. Aucun effet engagé.

## Conditions avant effet

1. Fournir au processus de qualification un credential GitHub qui ne peut écrire que mcleland147/chantiers360, ou accepter explicitement le périmètre actuel.
2. Créer le projet synthétique et le contrat neuf.
3. Ouvrir la conjonction du gate pour ce projet, ce contrat et l'identité m.cleland@live.fr, puis obtenir le Oui du Pilote.
4. Armer le SDK seulement pour ce processus, après un GO REAL distinct.
5. Ne pas recopier le chemin local dans la note publique.

## Statut

C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED.
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Fake / Real Qualification : REQUIRED.

Aucune création de fichier dans ce cycle. Le diff ci-dessous est le changement complet depuis abc7b8dc.

## Diff complet depuis abc7b8dc5e98813bd7c518fc8b4b3b06dd76549e

```
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index a05dc8e2..cf0adc16 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1668,3 +1668,7 @@ Le mandat Git de restitution n'est plus nul seulement parce que la branche et le
 ## 18.14.17. Gate C5 fermé sur Chantiers360

 Le refus temporaire est remplacé par `evaluateRealQualificationGate`. Le chemin `Agent.create`, `Agent.send`, `Agent.getRun` et `Run.cancel` est compilé derrière ce gate et derrière `SFIA_C5_QUALIFICATION_SDK=sdk`. Les tests passent par une substitution de frontière qui ne charge pas le SDK. `main` du bac à sable n'est pas protégée. L'identité du magasin local ne prouve pas les droits GitHub. Le runtime DEV ne porte pas les variables du gate.
+
+## 18.14.18. Supervision, STOP différé et tentative unique
+
+Le superviseur existant démarre après un ACK non terminal. Le STOP relu à l'identification du run peut demander `Run.cancel` sans déclarer l'arrêt confirmé. La collecte reste ouverte après cette demande. Le gate compare l'identité déclarée à l'e-mail du magasin SDK et gèle une seule tentative pour le contrat nommé. Le workspace préparé est `/private/tmp/sfia-c5-chantiers360-qualification`, remote `mcleland147/chantiers360`, HEAD `8c398c49`, branche locale `qualification/c5-holding`, sans push. Vider `credential.helper` dans ce clone ne retire ni `gh` ni les clés SSH du processus. Le compte `mcleland147` reste hors confinement.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 04c0b423..454be81a 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -827,3 +827,5 @@ Le Pilote voit l'inaccessibilité actuelle sans perte de l'historique. Un docume
 **Constat de construction du 30 novembre 2026, sur la branche produit.**

 Morris a désigné `mcleland147/chantiers360` comme bac à sable. Le premier effet réel exigera un contrat neuf, le Oui du Pilote, ce dépôt, un workspace dédié et une identité Cursor dont les droits auront été observés. Le GO de qualification ne remplace pas le Oui. Aucune mission n'est exécutée dans ce constat.
+
+Le 30 novembre 2026, Morris accepte le caractère sacrifiable du contenu de ce dépôt. L'absence de protection de branche n'est plus un STOP à elle seule. Le premier effet reste soumis à un GO distinct. L'identité GitHub utilisée pour publier doit être bornée à ce dépôt. Le compte machine observé ne l'est pas.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 015124bc..8af3c34a 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -196,4 +196,4 @@ P01 à P05 sont prouvés en SCRIPTED. CA-04, CA-05, CA-06, CA-09 et CA-10 resten

 ## 13. Fait du gate C5 du 30 novembre 2026

-Le bac à sable désigné est `mcleland147/chantiers360`. Le chemin réel est raccordé et reste fermé. CA-04, CA-05, CA-06, CA-09 et CA-10 ne deviennent pas REAL PROVEN. Le blocage avant tout effet est le périmètre non observé de l'identité Cursor face à une branche `main` non protégée et à une CI déclenchée par un push sur `main`, `master` ou `develop`. La conformité ML5 n'est pas déclarée.
+Le bac à sable désigné est `mcleland147/chantiers360`. Le chemin réel est raccordé et reste fermé. CA-04, CA-05, CA-06, CA-09 et CA-10 ne deviennent pas REAL PROVEN. Morris accepte ensuite que l'absence de protection de branche ne bloque pas à elle seule. Le blocage qui demeure est le périmètre GitHub du compte machine `mcleland147`, non borné à ce dépôt. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 74ca497f..824ff429 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-C5-INTEGRATED-GATE
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — raccordements R01 à R05, aucun effet LIVE
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `abc7b8dc5e98813bd7c518fc8b4b3b06dd76549e`
+- **commit**: `fix(next): supervise and bound the closed live qualification path` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED. Gate réel fermé. RECETTE inchangée.
+- **scope**: superviseur après ACK non terminal, STOP différé sur le run identifié, collecte après STOP, provenance distincte, une seule tentative gelée
+- **reserves**: l'identité GitHub de publication de l'agent n'est pas bornée à Chantiers360. Le compte machine `mcleland147` reste plus large. Aucun GO LIVE consommé. Morris a accepté l'absence de protection de branche ; ce n'est pas le motif de blocage.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C5-LIVE-GATE-PREPARATION

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 7f8a99a2..ed4efd52 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -259,3 +259,11 @@ C5 LIVE/REAL n'est pas autorisé. Les permissions Cursor, le confinement et l'id

 `/stop` et `/reconcile` passent par `presentCursorResultForPilot`. Le viewer affiche `inspectedRestitutionFormat`, le même texte que le contrat transmis. Le chemin `Agent.create` / `Agent.send` n'est atteint que si le gate est ouvert et que `SFIA_C5_QUALIFICATION_SDK=sdk`. Sans cet armement, aucun appel fournisseur n'est fait. Le runtime de revue ne pose aucune de ces variables.

+## Raccordements du 30 novembre 2026, avant GO réel
+
+Un ACK non terminal, scripté ou réel, démarre le superviseur existant. `SFIA_CURSOR_LIVE_WAIT` n'est pas le mécanisme de supervision. `onRunIdentified` est appelé sur la substitution et sur le chemin SDK dès que le run est identifié. `Run.cancel` peut être demandé ; son retour n'est pas une confirmation. Une fin `finished` ou `error` n'est pas écrasée.
+
+Le STOP ferme un nouvel envoi. Il ne ferme pas l'observation, l'annulation du run déjà identifié, ni la collecte. La provenance distingue `SCRIPTED`, `SUBSTITUTE`, `LIVE_SDK` et `GITHUB_REAL`. Une substitution n'est pas marquée réelle.
+
+Le gate exige en plus le contrat nommé par `SFIA_C5_QUALIFICATION_CONTRACT_ID` et l'identité lue dans le magasin SDK, pas une chaîne non vide. La préparation gèle `attemptId`. Une autre tentative du même projet qui porterait déjà un gate est refusée. Le Oui du Pilote reste distinct.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index f8ae81e3..0b458e05 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -719,3 +719,16 @@ Les réserves C2 et C3 restent ouvertes pour le mode réel. Les réserves du lot
 | Gate fermé | SCRIPTED PROVEN | préparation LIVE refusée, tentative ancienne non réveillée, un seul envoi substitué | La substitution n'est pas un appel SDK |
 | Chemin armé | IMPLEMENTED | `Agent.create` et `Run.cancel` restent derrière `SFIA_C5_QUALIFICATION_SDK=sdk` | Non exécuté |
 | Identité et confinement | BLOCKING GAP | e-mail du magasin local observé, droits GitHub non observés, `main` non protégée | Aucun effet réel |
+
+## 19. Raccordements intégrés avant le GO réel — 30 novembre 2026
+
+Morris accepte que l'absence de protection des branches de Chantiers360 ne soit pas, à elle seule, un STOP. Le dépôt reste le seul bac à sable autorisé.
+
+| Point | Statut | Preuve | Limite |
+|---|---|---|---|
+| R01 supervision | SCRIPTED PROVEN | ACK non terminal, superviseur démarré, même run observé, un seul envoi | Substitution, pas un run SDK |
+| R02 STOP différé | SCRIPTED PROVEN | demande pendant l'envoi, `Run.cancel` substitué, statut non confirmé | Le chemin armé n'a pas été exécuté |
+| R03 collecte après STOP | SCRIPTED PROVEN | arrêt observé ensuite, collecte non refusée | Pas une annulation réelle |
+| R04 provenance | SCRIPTED PROVEN | observations `SUBSTITUTE`, rapport non étiqueté `LIVE_SDK` | Aucune fixture REAL |
+| R05 tentative unique | SCRIPTED PROVEN | autre projet refusé, seconde préparation refusée | Le gate reste fermé sur le runtime |
+| Publication GitHub | BLOCKING GAP | compte machine `mcleland147` non borné au bac à sable | Aucun effet réel |
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 43e4dcec..61bb3382 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -8,6 +8,7 @@ import { assertCurrentCursorAuthority, evaluateRealQualificationGate } from "./c
 import { claimCursorAttempt, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
 import {
   dispatchCursorRun,
+  readObservedCursorIdentity,
   resolveCursorAdapterMode,
   stopCursorRun,
 } from "./cursor-sdk-adapter";
@@ -33,6 +34,15 @@ async function assertProject(pilotId: string, projectId: string) {
   if (!p) throw new StudioError("NOT_FOUND", "Projet introuvable");
 }

+function effectObservationMode(
+  planMode: "SCRIPTED" | "LIVE",
+  limits: string[] | undefined,
+): "SCRIPTED" | "LIVE" | "SUBSTITUTE" {
+  if (limits?.includes("LIVE_SDK")) return "LIVE";
+  if (planMode === "LIVE" || limits?.includes("LIVE_PATH_SUBSTITUTED")) return "SUBSTITUTE";
+  return "SCRIPTED";
+}
+
 function parseLive(resultJson: string | null | undefined): CursorLiveProjection {
   try {
     return JSON.parse(resultJson || "{}") as CursorLiveProjection;
@@ -310,6 +320,7 @@ export async function prepareCursorExecution(input: {
         restitutionFormatText: restitutionBody.acceptance?.commonObligations?.restitutionFormatText ?? null,
         contractId: contract.id,
         contractFingerprint: contract.fingerprint,
+        observedCursorIdentity: readObservedCursorIdentity(),
         frozen: null,
         requireFrozen: false,
       })
@@ -471,6 +482,32 @@ export async function prepareCursorExecution(input: {
       );
     }
     const attemptId = newId("efx");
+    if (mode === "LIVE" && plan.qualificationGate) {
+      const siblings = await tx
+        .select({ planJson: effectAttempts.planJson })
+        .from(effectAttempts)
+        .where(
+          and(
+            eq(effectAttempts.projectId, input.projectId),
+            eq(effectAttempts.kind, "CURSOR_EXECUTION"),
+          ),
+        );
+      for (const sibling of siblings) {
+        try {
+          const siblingPlan = JSON.parse(sibling.planJson) as CursorExecutionPlan;
+          if (siblingPlan.qualificationGate) {
+            throw new StudioError(
+              "CONFLICT",
+              "QUALIFICATION_ATTEMPT_ALREADY_BOUND — un seul engagement pour ce projet",
+              { exposeMessage: true },
+            );
+          }
+        } catch (error) {
+          if (error instanceof StudioError) throw error;
+        }
+      }
+      plan.qualificationGate = { ...plan.qualificationGate, attemptId };
+    }
     const now = new Date();
     await tx.insert(effectAttempts).values({
       id: attemptId,
@@ -957,6 +994,7 @@ export async function dispatchCursorExecution(input: {
     const gate = await realQualificationDecision({
       projectId: input.projectId,
       plan,
+      attemptId: row.id,
       stopRequested: Boolean(live.stopRequestedAt),
       requireFrozen: true,
     });
@@ -1205,6 +1243,7 @@ export async function dispatchCursorExecution(input: {
       const gate = await realQualificationDecision({
         projectId: input.projectId,
         plan,
+        attemptId: row.id,
         stopRequested: Boolean(parseLive(freshAttempt?.resultJson).stopRequestedAt),
         requireFrozen: true,
       });
@@ -1255,7 +1294,7 @@ export async function dispatchCursorExecution(input: {
               source: "STUDIO",
               observedAt: new Date().toISOString(),
               summary: "Le contrat intégral est persisté avant l'appel.",
-              mode: "SCRIPTED",
+              mode: plan.effectProviderMode === "LIVE" ? "SUBSTITUTE" : "SCRIPTED",
             },
           ],
         }),
@@ -1384,10 +1423,11 @@ export async function dispatchCursorExecution(input: {
     throw e;
   }

+  const observedMode = effectObservationMode(plan.effectProviderMode, dispatched.limits);
   const sdkOriginal = sdkOriginalFromAdapterText({
     text: dispatched.resultText,
     attemptId: row.id,
-    mode: "SCRIPTED",
+    mode: observedMode,
     agentId: dispatched.agentId,
     runId: dispatched.runId,
   });
@@ -1418,7 +1458,7 @@ export async function dispatchCursorExecution(input: {
               source: "SDK" as const,
               observedAt: dispatched.runObservedAt ?? new Date().toISOString(),
               summary: "La prise en charge du run est observée.",
-              mode: "SCRIPTED" as const,
+              mode: observedMode,
             },
           ]
         : []),
@@ -1430,7 +1470,7 @@ export async function dispatchCursorExecution(input: {
               source: "SDK" as const,
               observedAt: new Date().toISOString(),
               summary: "La fin du run est observée. Les restitutions ne sont pas déclarées reçues.",
-              mode: "SCRIPTED" as const,
+              mode: observedMode,
             },
           ]
         : []),
@@ -1442,7 +1482,7 @@ export async function dispatchCursorExecution(input: {
               source: "STUDIO" as const,
               observedAt: new Date().toISOString(),
               summary: "La demande d'arrêt déjà enregistrée est appliquée à l'apparition du run.",
-              mode: "SCRIPTED" as const,
+              mode: observedMode,
             },
           ]
         : []),
@@ -1454,7 +1494,7 @@ export async function dispatchCursorExecution(input: {
               source: "SDK" as const,
               observedAt: new Date().toISOString(),
               summary: "Un échec du run est observé. Les effets partiels sont conservés.",
-              mode: "SCRIPTED" as const,
+              mode: observedMode,
             },
           ]
         : []),
@@ -1476,7 +1516,7 @@ export async function dispatchCursorExecution(input: {

   // C13 — durable observation independent of browser/HTTP when LIVE ACK returns early.
   // Observation only (reconcile); never a second send.
-  if (!terminal && plan.effectProviderMode === "SCRIPTED" && resolveCursorAdapterMode() === "SCRIPTED") {
+  if (!terminal && plan.effectProviderMode === resolveCursorAdapterMode()) {
     try {
       const { ensureCursorLiveSupervisor } = await import(
         "./cursor-live-supervisor"
@@ -1613,6 +1653,7 @@ export async function requestStopCursorExecution(input: {
     const gate = await realQualificationDecision({
       projectId: input.projectId,
       plan,
+      attemptId: row.id,
       stopRequested: false,
       requireFrozen: true,
     });
@@ -1675,7 +1716,7 @@ export async function requestStopCursorExecution(input: {
               source: "STUDIO",
               observedAt: stop.stopObservedAt ?? requestedAt,
               summary: "L'arrêt est observé dans le mode de qualification. Les effets partiels sont conservés.",
-              mode: "SCRIPTED",
+              mode: effectObservationMode(plan.effectProviderMode, stop.limits),
             },
           ]
         : [
@@ -1685,7 +1726,7 @@ export async function requestStopCursorExecution(input: {
               source: "STUDIO",
               observedAt: requestedAt,
               summary: "La demande d'arrêt est enregistrée. L'arrêt n'est pas confirmé.",
-              mode: "SCRIPTED",
+              mode: effectObservationMode(plan.effectProviderMode, stop.limits),
             },
           ],
     });
@@ -1921,6 +1962,7 @@ export async function reconcileCursorExecution(input: {
     const gate = await realQualificationDecision({
       projectId: input.projectId,
       plan,
+      attemptId: row.id,
       stopRequested: false,
       requireFrozen: true,
     });
@@ -1976,7 +2018,7 @@ export async function reconcileCursorExecution(input: {
         ? sdkOriginalFromAdapterText({
             text: observed.resultText,
             attemptId: row.id,
-            mode: "LIVE",
+            mode: effectObservationMode(plan.effectProviderMode, observed.limits),
             agentId: nextLive.agentId,
             runId: nextLive.runId,
           })
@@ -2163,6 +2205,7 @@ export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed
 async function realQualificationDecision(input: {
   projectId: string;
   plan: CursorExecutionPlan;
+  attemptId: string;
   stopRequested: boolean;
   requireFrozen: boolean;
 }) {
@@ -2183,6 +2226,8 @@ async function realQualificationDecision(input: {
     restitutionFormatText: acceptance.commonObligations?.restitutionFormatText ?? null,
     contractId: input.plan.contractId,
     contractFingerprint: input.plan.contractFingerprint,
+    attemptId: input.attemptId,
+    observedCursorIdentity: readObservedCursorIdentity(),
     frozen: input.plan.qualificationGate ?? null,
     requireFrozen: input.requireFrozen,
     stopRequested: input.stopRequested,
@@ -2193,8 +2238,11 @@ export async function realQualificationAllows(
   plan: CursorExecutionPlan,
   projectId: string,
   stopRequested: boolean,
+  attemptId: string,
 ): Promise<boolean> {
-  return (await realQualificationDecision({ projectId, plan, stopRequested, requireFrozen: true })).allowed;
+  return (
+    await realQualificationDecision({ projectId, plan, attemptId, stopRequested, requireFrozen: true })
+  ).allowed;
 }

 /** HTTP projection. Internal callers keep the unfiltered service result. */
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
index b02a0dd3..3608fb78 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
@@ -118,6 +118,7 @@ export type QualificationGateRecord = {
   contractFingerprint: string;
   workspaceCwd: string;
   cursorIdentity: string;
+  attemptId: string;
 };

 /**
@@ -133,6 +134,9 @@ export function evaluateRealQualificationGate(input: {
   restitutionFormatText: string | null;
   contractId: string;
   contractFingerprint: string;
+  attemptId?: string;
+  /** Identity read from the credential store. A non-empty environment value is not this proof. */
+  observedCursorIdentity?: string | null;
   frozen: QualificationGateRecord | null;
   requireFrozen: boolean;
   stopRequested?: boolean;
@@ -142,12 +146,19 @@ export function evaluateRealQualificationGate(input: {
   const lane = (env.STUDIO_LANE || "").trim();
   const gateRepository = (env.SFIA_C5_QUALIFICATION_GATE || "").trim();
   const gateProjectId = (env.SFIA_C5_QUALIFICATION_PROJECT_ID || "").trim();
+  const gateContractId = (env.SFIA_C5_QUALIFICATION_CONTRACT_ID || "").trim();
+  const gateAttemptId = (env.SFIA_C5_QUALIFICATION_ATTEMPT_ID || "").trim();
   const cursorIdentity = (env.SFIA_C5_CURSOR_IDENTITY || "").trim();
+  const observedIdentity = (input.observedCursorIdentity || "").trim();
   const workspace = (env.SFIA_C5_QUALIFICATION_WORKSPACE || "").trim();
+  const attemptId = (input.attemptId || "").trim();
   if (lane !== "DEV") reasons.push("LANE_NOT_DEV");
   if (gateRepository !== C5_QUALIFICATION_REPOSITORY) reasons.push("QUALIFICATION_GATE_CLOSED");
   if (!gateProjectId || gateProjectId !== input.projectId) reasons.push("QUALIFICATION_PROJECT_MISMATCH");
-  if (!cursorIdentity) reasons.push("CURSOR_IDENTITY_UNQUALIFIED");
+  if (!gateContractId || gateContractId !== input.contractId) reasons.push("QUALIFICATION_CONTRACT_MISMATCH");
+  if (!observedIdentity) reasons.push("CURSOR_IDENTITY_UNOBSERVED");
+  if (!cursorIdentity || cursorIdentity !== observedIdentity) reasons.push("CURSOR_IDENTITY_UNQUALIFIED");
+  if (gateAttemptId && gateAttemptId !== attemptId) reasons.push("QUALIFICATION_ATTEMPT_MISMATCH");
   if (input.repositoryFullName !== C5_QUALIFICATION_REPOSITORY) reasons.push("REPOSITORY_NOT_SANDBOX");
   if (!input.restitutionFormatText?.trim()) reasons.push("RESTITUTION_FORMAT_NOT_FROZEN");
   let workspaceReal: string | null = null;
@@ -170,6 +181,7 @@ export function evaluateRealQualificationGate(input: {
           contractFingerprint: input.contractFingerprint,
           workspaceCwd: workspaceReal,
           cursorIdentity,
+          attemptId,
         }
       : null;
   if (input.requireFrozen) {
@@ -182,7 +194,8 @@ export function evaluateRealQualificationGate(input: {
       frozen.contractId !== freeze.contractId ||
       frozen.contractFingerprint !== freeze.contractFingerprint ||
       frozen.workspaceCwd !== freeze.workspaceCwd ||
-      frozen.cursorIdentity !== freeze.cursorIdentity
+      frozen.cursorIdentity !== freeze.cursorIdentity ||
+      frozen.attemptId !== freeze.attemptId
     ) {
       reasons.push("QUALIFICATION_GATE_DIVERGED");
     }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
index ee37094e..3f2d0a9c 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
@@ -267,7 +267,7 @@ export async function resumeDispatchedLiveSupervisors(): Promise<{
     const live = parseLive(row.resultJson);
     if (plan.effectProviderMode === "LIVE") {
       const { realQualificationAllows } = await import("./cursor-attempt-service");
-      if (!(await realQualificationAllows(plan, row.projectId, Boolean(live.stopRequestedAt)))) {
+      if (!(await realQualificationAllows(plan, row.projectId, false, row.id))) {
         skipped += 1;
         continue;
       }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 2ec3bc3e..d64fbc59 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -14,6 +14,9 @@
  */

 import { createHash } from "crypto";
+import { readFileSync } from "fs";
+import { homedir } from "os";
+import { join } from "path";
 import { scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
 import { RESTITUTION_HANDOFF_HEADINGS } from "./restitution-format";
 import type { CursorLiveProjection } from "./types";
@@ -71,6 +74,25 @@ export type LiveSdkBoundary = {
 };

 let liveSdkBoundary: LiveSdkBoundary | null = null;
+let cursorIdentityReader: (() => string | null) | null = null;
+
+/** Test seam. Production reads the local SDK store email and never the key. */
+export function __setCursorIdentityReaderForTests(reader: (() => string | null) | null): void {
+  cursorIdentityReader = reader;
+}
+
+export function readObservedCursorIdentity(): string | null {
+  if (cursorIdentityReader) return cursorIdentityReader();
+  try {
+    const parsed = JSON.parse(
+      readFileSync(join(homedir(), ".cursor", "sdk", "auth.json"), "utf8"),
+    ) as { email?: unknown };
+    const email = typeof parsed.email === "string" ? parsed.email.trim() : "";
+    return email || null;
+  } catch {
+    return null;
+  }
+}

 /** Test substitution at the provider boundary. It never proves a real SDK call. */
 export function __setLiveSdkBoundaryForTests(boundary: LiveSdkBoundary | null): void {
@@ -317,6 +339,7 @@ export function __resetScriptedCursorRunsForTests(): void {
   scriptedObserveFaultsLeft = null;
   scriptedResultFactory = null;
   liveSdkBoundary = null;
+  cursorIdentityReader = null;
 }

 function scriptedHoldCount(): number {
@@ -656,6 +679,22 @@ export async function dispatchCursorRun(
       workspaceCwd: input.workspaceCwd,
       modelId: resolveCursorModelId(input.modelId),
     });
+    let terminalStatus = sent.terminalStatus;
+    const limits = ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "NO_REAL_SIDE_EFFECT"];
+    const naturalEnd = terminalStatus === "finished" || terminalStatus === "error";
+    if (!naturalEnd && sent.runId && input.onRunIdentified) {
+      const handling = await input.onRunIdentified({ agentId: sent.agentId, runId: sent.runId });
+      if (handling === "stop") {
+        limits.push("DEFERRED_STOP_APPLIED", "CANCEL_IS_NOT_CONFIRMATION", "CANCEL_IS_NOT_ROLLBACK");
+        if (liveSdkBoundary.cancel) {
+          const cancelled = await liveSdkBoundary.cancel({ runId: sent.runId });
+          if (cancelled.status.toLowerCase() === "cancelled") terminalStatus = "cancelled";
+          else limits.push("CANCEL_REQUESTED_NOT_CONFIRMED");
+        } else {
+          limits.push("CANCEL_REQUESTED_NOT_CONFIRMED");
+        }
+      }
+    }
     return {
       mode: "LIVE",
       provenance: "SUBSTITUTE",
@@ -664,10 +703,10 @@ export async function dispatchCursorRun(
       runObservedAt: sendRequestedAt,
       agentId: sent.agentId,
       runId: sent.runId,
-      terminalStatus: sent.terminalStatus,
+      terminalStatus,
       lastActivitySummary: "LIVE_PATH_SUBSTITUTED",
       resultText: sent.resultText,
-      limits: ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "NO_REAL_SIDE_EFFECT"],
+      limits,
     };
   }
   if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
@@ -715,6 +754,33 @@ export async function dispatchCursorRun(
   }
   ackReceivedAt = new Date().toISOString();
   if (!runObservedAt) runObservedAt = ackReceivedAt;
+  const identifiedRunId = run.id ?? null;
+  if (identifiedRunId && input.onRunIdentified) {
+    const handling = await input.onRunIdentified({ agentId: agent.agentId, runId: identifiedRunId });
+    if (handling === "stop") {
+      if (typeof run.cancel === "function") await run.cancel();
+      return {
+        mode,
+        sendRequestedAt,
+        ackReceivedAt,
+        runObservedAt,
+        agentId: agent.agentId,
+        runId: identifiedRunId,
+        terminalStatus: null,
+        provenance: "SDK",
+        lastActivitySummary: lastActivitySummary ?? "SDK_CANCEL_REQUESTED_NOT_CONFIRMED",
+        resultText: null,
+        limits: [
+          "LIVE_SDK",
+          `API_KEY_SOURCE_${keyResolved.source}`,
+          `MODEL_${modelId}`,
+          "DEFERRED_STOP_APPLIED",
+          "CANCEL_REQUESTED_NOT_CONFIRMED",
+          "CANCEL_IS_NOT_ROLLBACK",
+        ],
+      };
+    }
+  }

   const waitForTerminal = input.waitForTerminal === true;
   if (!waitForTerminal) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index ddb93ab9..8ba6d98b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -113,7 +113,7 @@ function state(
 export function sdkOriginalFromAdapterText(input: {
   text: string | null | undefined;
   attemptId: string;
-  mode: "SCRIPTED" | "LIVE";
+  mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE";
   agentId?: string | null;
   runId?: string | null;
   receivedAt?: string;
@@ -272,7 +272,7 @@ export async function collectTripleRestitution(input: {
   if (plan.effectProviderMode === "LIVE") {
     const { realQualificationAllows } = await import("./cursor-attempt-service");
     const githubMode = resolveConfiguredEffectProviderMode();
-    const allowed = await realQualificationAllows(plan, input.projectId, Boolean(live.stopRequestedAt));
+    const allowed = await realQualificationAllows(plan, input.projectId, false, row.id);
     const repository = plan.gitScope?.repositoryFullName ?? null;
     if (!allowed || (githubMode === "REAL" && repository !== "mcleland147/chantiers360") || (githubMode !== "SCRIPTED" && githubMode !== "REAL")) {
       return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
@@ -280,6 +280,15 @@ export async function collectTripleRestitution(input: {
   } else if (plan.effectProviderMode !== "SCRIPTED" || resolveConfiguredEffectProviderMode() !== "SCRIPTED") {
     return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
   }
+  const githubMode = resolveConfiguredEffectProviderMode();
+  const liveLimits = live.limits ?? [];
+  const sdkMode: "SCRIPTED" | "LIVE" | "SUBSTITUTE" = liveLimits.includes("LIVE_SDK")
+    ? "LIVE"
+    : plan.effectProviderMode === "LIVE" || liveLimits.includes("LIVE_PATH_SUBSTITUTED")
+      ? "SUBSTITUTE"
+      : "SCRIPTED";
+  const gitMode: "SCRIPTED" | "SUBSTITUTE" | "REAL" =
+    githubMode === "REAL" ? "REAL" : plan.effectProviderMode === "LIVE" ? "SUBSTITUTE" : "SCRIPTED";

   const claim = await claimRestitutionPipelineAtomic({ attemptId: row.id });
   if (!claim.claimed || !claim.ownerToken || claim.version == null) {
@@ -310,7 +319,7 @@ export async function collectTripleRestitution(input: {
     sdkOriginalFromAdapterText({
       text: fresh.reportMarkdown,
       attemptId: row.id,
-      mode: (fresh.limits ?? []).includes("LIVE_SDK") ? "LIVE" : "SCRIPTED",
+      mode: sdkMode,
       agentId: fresh.agentId,
       runId: fresh.runId,
     });
@@ -318,7 +327,7 @@ export async function collectTripleRestitution(input: {
   let sdk = state(original ? "received" : "not_received", "SDK", {
     contentFingerprint: original?.contentFingerprint ?? null,
     receivedAt: original?.receivedAt ?? null,
-    mode: "SCRIPTED",
+    mode: sdkMode,
     reason: original ? null : "SDK_RESULT_ABSENT",
   });
   let parsed: SdkReportV1 | null = null;
@@ -352,8 +361,8 @@ export async function collectTripleRestitution(input: {
   }

   const prior = fresh.tripleRestitution;
-  let handoff = prior?.handoff ?? state("not_received", "GIT", { mode: "SCRIPTED" });
-  let productions = prior?.productions ?? state("not_observed", "GIT", { mode: "SCRIPTED", bounded: true });
+  let handoff = prior?.handoff ?? state("not_received", "GIT", { mode: gitMode });
+  let productions = prior?.productions ?? state("not_observed", "GIT", { mode: gitMode, bounded: true });
   let manifestAvailability: RestitutionAvailability = prior?.manifestAvailability ?? "not_received";
   let manifestReason = prior?.manifestReason ?? null;
   let handoffMarkdown = prior?.handoffMarkdown ?? null;
@@ -373,12 +382,12 @@ export async function collectTripleRestitution(input: {
     const source = sources.find((item) => item.fullName === repository);
     if (!repository || !source) {
       handoff = state("rejected", "GIT", {
-        mode: "SCRIPTED",
+        mode: gitMode,
         repository,
         reason: "REPOSITORY_NOT_AUTHORIZED",
       });
       productions = state("rejected", "GIT", {
-        mode: "SCRIPTED",
+        mode: gitMode,
         repository,
         reason: "REPOSITORY_NOT_AUTHORIZED",
         bounded: true,
@@ -390,9 +399,9 @@ export async function collectTripleRestitution(input: {
         handoff = prior.handoff;
         handoffMarkdown = prior.handoffMarkdown;
       } else if (!parsed.handoffCommitSha || !parsed.handoffPath) {
-        handoff = state("not_received", "GIT", { mode: "SCRIPTED", repository, reason: "HANDOFF_REF_ABSENT" });
+        handoff = state("not_received", "GIT", { mode: gitMode, repository, reason: "HANDOFF_REF_ABSENT" });
       } else if (pathReason) {
-        handoff = state("rejected", "GIT", { mode: "SCRIPTED", repository, reason: pathReason });
+        handoff = state("rejected", "GIT", { mode: gitMode, repository, reason: pathReason });
       } else {
         const read = await readExact({
           pilotId: input.pilotId,
@@ -404,7 +413,7 @@ export async function collectTripleRestitution(input: {
         if (read.error) {
           const missing = /NOT_FOUND|COMMIT_NOT_FOUND|introuvable/i.test(read.error);
           handoff = state(missing ? "not_observed" : "inaccessible", "GIT", {
-            mode: "SCRIPTED",
+            mode: gitMode,
             repository,
             commitSha: parsed.handoffCommitSha,
             path: parsed.handoffPath,
@@ -415,7 +424,7 @@ export async function collectTripleRestitution(input: {
           const guarded = restrictIncomingContent(read.content, HANDOFF_MAX_BYTES);
           if (guarded.restricted || guarded.tooLarge || !guarded.text) {
             handoff = state("rejected", "GIT", {
-              mode: "SCRIPTED",
+              mode: gitMode,
               repository,
               commitSha: parsed.handoffCommitSha,
               path: parsed.handoffPath,
@@ -435,7 +444,7 @@ export async function collectTripleRestitution(input: {
           });
           if (assessment.kind === "contradictory") {
             handoff = state("incoherent", "GIT", {
-              mode: "SCRIPTED",
+              mode: gitMode,
               repository,
               commitSha: parsed.handoffCommitSha,
               path: parsed.handoffPath,
@@ -448,7 +457,7 @@ export async function collectTripleRestitution(input: {
           const incomplete = assessment.kind !== "coherent" || gaps.length > 0;
           handoffMarkdown = guarded.text;
           handoff = state(incomplete ? "format_incomplete" : "accessible", "GIT", {
-            mode: "SCRIPTED",
+            mode: gitMode,
             repository,
             commitSha: parsed.handoffCommitSha,
             blobSha: read.blobSha,
@@ -592,7 +601,7 @@ export async function collectTripleRestitution(input: {
         productions = prior.productions;
       } else if (!parsed.workSha) {
         productions = state("not_received", "GIT", {
-          mode: "SCRIPTED",
+          mode: gitMode,
           repository,
           bounded: true,
           reason: parsed.absences[0] ?? "WORK_SHA_ABSENT",
@@ -620,7 +629,7 @@ export async function collectTripleRestitution(input: {
               : "not_observed",
             "GIT",
             {
-              mode: "SCRIPTED",
+              mode: gitMode,
               repository,
               commitSha: parsed.workSha,
               observedAt: new Date().toISOString(),
@@ -630,7 +639,7 @@ export async function collectTripleRestitution(input: {
           );
         } catch {
           productions = state("publication_declared", "GIT", {
-            mode: "SCRIPTED",
+            mode: gitMode,
             repository,
             commitSha: parsed.workSha,
             bounded: true,
@@ -678,6 +687,7 @@ export async function collectTripleRestitution(input: {
             markdown: handoffInsert.markdown,
             status: handoffInsert.status,
             manifest: handoffInsert.manifest,
+            sourceKind: gitMode === "REAL" ? "GITHUB_REAL" : gitMode === "SUBSTITUTE" ? "SUBSTITUTE" : "SCRIPTED",
           }
         : null,
   });
@@ -704,6 +714,7 @@ export async function persistCollectionMerge(input: {
     markdown: string;
     status: "RECEIVED" | "INCOMPLETE" | "REJECTED";
     manifest: ManifestV1 | null;
+    sourceKind?: "SCRIPTED" | "SUBSTITUTE" | "GITHUB_REAL";
   } | null;
 }): Promise<boolean> {
   const leaseExpiresAt = new Date(Date.now() + 120_000).toISOString();
@@ -772,7 +783,7 @@ export async function persistCollectionMerge(input: {
             reportMarkdown: input.handoffInsert.markdown,
             manifest: JSON.parse(manifestJson) as import("./handoff-integrity").HandoffManifest,
           }),
-          sourceKind: "SCRIPTED",
+          sourceKind: input.handoffInsert.sourceKind ?? "SCRIPTED",
           limitsJson: JSON.stringify(["C4_GIT_HANDOFF", "NOT_A_D8_QUALIFICATION"]),
           createdAt: now,
           updatedAt: now,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 7eb75a32..a20a5070 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -113,6 +113,8 @@ export type CursorExecutionPlan = {
     contractFingerprint: string;
     workspaceCwd: string;
     cursorIdentity: string;
+    /** The only attempt this qualification GO may engage. */
+    attemptId: string;
   };
 };

@@ -201,7 +203,7 @@ export type SdkOriginalReport = {
   contentFingerprint: string;
   receivedAt: string;
   provenance: "SDK";
-  mode: "SCRIPTED" | "LIVE";
+  mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE";
   attemptId: string;
   agentId?: string | null;
   runId?: string | null;
@@ -222,7 +224,7 @@ export type RestitutionObjectState = {
   path?: string | null;
   repository?: string | null;
   observedAt?: string | null;
-  mode?: "SCRIPTED" | "LIVE" | null;
+  mode?: "SCRIPTED" | "LIVE" | "SUBSTITUTE" | "REAL" | null;
   bounded?: boolean;
   /** First availability recorded. A later access check does not erase it. */
   historicalAvailability?: RestitutionAvailability | null;
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
index 4c9bc528..eddd9301 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
@@ -16,11 +16,17 @@ import {
   authorizeCursorExecution,
   dispatchCursorExecution,
   prepareCursorExecution,
+  reconcileCursorExecution,
 } from "@/domains/execution/cursor-attempt-service";
 import {
   __resetScriptedCursorRunsForTests,
+  __setCursorIdentityReaderForTests,
   __setLiveSdkBoundaryForTests,
 } from "@/domains/execution/cursor-sdk-adapter";
+import {
+  getCursorLiveSupervisor,
+  stopCursorLiveSupervisor,
+} from "@/domains/execution/cursor-live-supervisor";
 import { getTechnicalContract } from "@/domains/execution/technical-contract";
 import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
 import { resolveCursorWorkspace } from "@/domains/execution/workspace-resolver";
@@ -42,6 +48,8 @@ const saved = {
   project: process.env.SFIA_C5_QUALIFICATION_PROJECT_ID,
   identity: process.env.SFIA_C5_CURSOR_IDENTITY,
   workspace: process.env.SFIA_C5_QUALIFICATION_WORKSPACE,
+  contract: process.env.SFIA_C5_QUALIFICATION_CONTRACT_ID,
+  attempt: process.env.SFIA_C5_QUALIFICATION_ATTEMPT_ID,
   sdk: process.env.SFIA_C5_QUALIFICATION_SDK,
 };

@@ -56,6 +64,8 @@ function restoreEnv() {
   write("SFIA_C5_QUALIFICATION_PROJECT_ID", saved.project);
   write("SFIA_C5_CURSOR_IDENTITY", saved.identity);
   write("SFIA_C5_QUALIFICATION_WORKSPACE", saved.workspace);
+  write("SFIA_C5_QUALIFICATION_CONTRACT_ID", saved.contract);
+  write("SFIA_C5_QUALIFICATION_ATTEMPT_ID", saved.attempt);
   write("SFIA_C5_QUALIFICATION_SDK", saved.sdk);
 }

@@ -153,14 +163,17 @@ describe("C5 qualification gate", () => {
     return { seeded, repo, contract, workspace, linkId: attached.linkId };
   }

-  function openGate(projectId: string, workspaceCwd: string) {
+  function openGate(projectId: string, workspaceCwd: string, contractId: string) {
     process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
     process.env.STUDIO_LANE = "DEV";
     process.env.SFIA_C5_QUALIFICATION_GATE = "mcleland147/chantiers360";
     process.env.SFIA_C5_QUALIFICATION_PROJECT_ID = projectId;
+    process.env.SFIA_C5_QUALIFICATION_CONTRACT_ID = contractId;
     process.env.SFIA_C5_CURSOR_IDENTITY = "cursor-qualification";
     process.env.SFIA_C5_QUALIFICATION_WORKSPACE = workspaceCwd;
+    delete process.env.SFIA_C5_QUALIFICATION_ATTEMPT_ID;
     delete process.env.SFIA_C5_QUALIFICATION_SDK;
+    __setCursorIdentityReaderForTests(() => "cursor-qualification");
   }

   it("refuses a live preparation while the gate is closed", async () => {
@@ -180,7 +193,7 @@ describe("C5 qualification gate", () => {

   it("sends the integral contract once through the substitute when the gate is open", async () => {
     const ready = await qualificationProject();
-    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd);
+    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
     const prepared = await prepareCursorExecution({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
@@ -242,7 +255,7 @@ describe("C5 qualification gate", () => {
       inspectedFingerprint: ready.contract.fingerprint,
       confirmed: true,
     });
-    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd);
+    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
     let calls = 0;
     __setLiveSdkBoundaryForTests({
       send: async () => {
@@ -260,6 +273,111 @@ describe("C5 qualification gate", () => {
     expect(calls).toBe(0);
   });

+  it("supervises the same non-terminal attempt and collects after an observed stop", async () => {
+    const ready = await qualificationProject();
+    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
+    const prepared = await prepareCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      contractId: ready.contract.id,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui",
+      inspectedFingerprint: ready.contract.fingerprint,
+      confirmed: true,
+    });
+    let sends = 0;
+    let observedRun = "";
+    __setLiveSdkBoundaryForTests({
+      send: async () => {
+        sends += 1;
+        const current = (
+          await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+        )[0]!;
+        const live = JSON.parse(current.resultJson || "{}");
+        live.stopRequestedAt = new Date().toISOString();
+        await db
+          .update(effectAttempts)
+          .set({ resultJson: JSON.stringify(live) })
+          .where(eq(effectAttempts.id, prepared.attemptId));
+        return { agentId: "agent-live", runId: "run-live", terminalStatus: null, resultText: null };
+      },
+      cancel: async () => ({ status: "running" }),
+      observe: async (input) => {
+        observedRun = input.runId;
+        return { status: "cancelled", resultText: null };
+      },
+    });
+    const dispatched = await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(sends).toBe(1);
+    expect(dispatched.live.runId).toBe("run-live");
+    expect(dispatched.live.terminalStatus).not.toBe("cancelled");
+    expect(dispatched.limits).toContain("CANCEL_REQUESTED_NOT_CONFIRMED");
+    expect(dispatched.live.observations?.some((item) => item.mode === "SUBSTITUTE")).toBe(true);
+    expect(dispatched.live.observations?.every((item) => item.mode !== "SCRIPTED")).toBe(true);
+    expect(getCursorLiveSupervisor(prepared.attemptId)?.stopped).toBe(false);
+    const reconciled = await reconcileCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(observedRun).toBe("run-live");
+    expect(reconciled.live.terminalStatus).toBe("cancelled");
+    expect(sends).toBe(1);
+    const stored = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1))[0]!
+        .resultJson,
+    );
+    expect(JSON.stringify(stored.limits ?? [])).not.toContain("CURSOR_OR_GITHUB_REAL_FORBIDDEN");
+    expect(stored.tripleRestitution?.sdk?.mode).not.toBe("LIVE");
+    stopCursorLiveSupervisor(prepared.attemptId, "TEST");
+  });
+
+  it("refuses another project and a second qualified attempt", async () => {
+    const ready = await qualificationProject();
+    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
+    await prepareCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      contractId: ready.contract.id,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    process.env.SFIA_C5_QUALIFICATION_PROJECT_ID = "prj_other";
+    await expect(
+      prepareCursorExecution({
+        pilotId: ready.seeded.pilotId,
+        projectId: ready.seeded.projectId,
+        contractId: ready.contract.id,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      }),
+    ).rejects.toThrow(/QUALIFICATION_PROJECT_MISMATCH/);
+    process.env.SFIA_C5_QUALIFICATION_PROJECT_ID = ready.seeded.projectId;
+    await db
+      .update(effectAttempts)
+      .set({ status: "CANCELLED" })
+      .where(eq(effectAttempts.projectId, ready.seeded.projectId));
+    await expect(
+      prepareCursorExecution({
+        pilotId: ready.seeded.pilotId,
+        projectId: ready.seeded.projectId,
+        contractId: ready.contract.id,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      }),
+    ).rejects.toThrow(/QUALIFICATION_ATTEMPT_ALREADY_BOUND/);
+  });
+
   it("hides a JSON secret from the stop response after revocation", async () => {
     const ready = await qualificationProject();
     process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
index 58cfa91a..0dd9e464 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
@@ -148,6 +148,43 @@ describe("C5 qualification gate", () => {
     expect(sent.runId).toBe("run-qual");
   });

+  it("applies a stop recorded during the substituted send without calling it a confirmed stop", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    let sends = 0;
+    let cancels = 0;
+    __setLiveSdkBoundaryForTests({
+      send: async () => {
+        sends += 1;
+        return { agentId: "agent-stop", runId: "run-stop", terminalStatus: null, resultText: null };
+      },
+      cancel: async () => {
+        cancels += 1;
+        return { status: "running" };
+      },
+    });
+    const sent = await dispatchCursorRun(
+      {
+        attemptId: "att_stop",
+        instructionText: "instruction seule",
+        transmissionText: payload,
+        transmissionFingerprint: fingerprint,
+        instructionFingerprint: "fp",
+        workspaceCwd: "/tmp/unused",
+        idempotencyKey: "att_stop",
+        realEffectAuthorized: true,
+        onRunIdentified: async () => "stop",
+      },
+      "LIVE",
+    );
+    expect(sends).toBe(1);
+    expect(cancels).toBe(1);
+    expect(sent.agentId).toBe("agent-stop");
+    expect(sent.runId).toBe("run-stop");
+    expect(sent.terminalStatus).toBeNull();
+    expect(sent.limits).toContain("CANCEL_REQUESTED_NOT_CONFIRMED");
+    expect(sent.provenance).toBe("SUBSTITUTE");
+  });
+
   it("refuses an authorized live send when the SDK is not armed and no substitute is installed", async () => {
     process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
     delete process.env.SFIA_C5_QUALIFICATION_SDK;

```
