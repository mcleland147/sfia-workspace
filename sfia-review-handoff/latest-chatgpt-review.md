# Review Pack — SFIA Studio Next — C5 gate de qualification

Date locale : 2026-11-30 16:09 CET
GO : Morris, poursuite C5. Raccordements, corrections résiduelles, tests SCRIPTED, contrôles read-only du bac à sable, publication DEV et handoff.
Cycle : 8 — Delivery projet. Profil : Critical. Typologie : INC. Gouvernance SEF : D3.
Aucun GO LIVE consommé. Aucun appel Nora LIVE. Aucune mutation de mcleland147/chantiers360.

Verdict de ce pack :
C5 — NOT READY FOR REAL — BLOCKING GATE CONDITION.

Le chemin réel est raccordé et le gate est fermé. La condition bloquante est le confinement : l'identité GitHub réellement utilisée par Cursor n'est pas observée, et main du bac à sable n'est pas protégée.

## Git Truth

Initial :
- Branche : sfia/next-ml5-integrated-delivery-20261123
- HEAD : 7febd238ac93df115e8bc9ec8ba797626ef174f6
- Tree : 0c0a707456bbc576c8f85990ebf57f0efbae5844
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Documentaire distant : e5dbdca36f89b42e51c13647076af041dd817df2
- Handoff précédent : f6c0110ad56f626f836a1dca28acebe4556ae003
- Blob précédent : 4038d53d0d29047eb3935a375eb8e4f0563200e2
- Aucune PR. Temporaires historiques conservés. Pack réinitialisé après le contrôle.

Final :
- HEAD : abc7b8dc5e98813bd7c518fc8b4b3b06dd76549e
- Tree : e17ccf642a14726f2467d92e7b501347265a1109
- Parent : 7febd238ac93df115e8bc9ec8ba797626ef174f6
- Push fast-forward 7febd238..abc7b8dc, remote vérifié
- Message : fix(next): bind the live path to a closed qualification gate
- Aucune PR. Aucun merge. Aucun push de main. CI NOT RUN — BY MANDATE.

## Sources lues

- Routing 3315bbae4757ad42255d16cba47d9e32be2a7842, titres et cycles projet, cycle Delivery.
- Template f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1, §8 et §9.1.
- Rules : en-tête et §1. Decision engine : en-tête et périmètre. Les STOP appliqués sont ceux du template.
- SEF §4.3–4.5, environnements §3–4, versioning §1–2. Non modifiés.
- Conception e5dbdca3, blob c40619ea3eb037abb5ce6bdd8cafce8e28a093be, §5.10 à §5.16.
- Suivi blob 7bf9389babed67932cac9931a6896511bcc79bb4, §7.8 lu en priorité, réserves reportées et §§8–11 repérés.
- Handoff C5 phase 1 identifié par SHA et blob. Les sections propriétaires C5 phase 1 des documents produit ont été relues pour être prolongées.
- SDK 1.4.2 : Agent.create, Agent.send, Agent.getRun, Run.cancel, idempotencyKey optionnelle. Aucun appel.

## Runtime

- DEV : http://127.0.0.1:3100
- Listener : PID 71153, parent 71141
- Build : sar-rgxVPWClmT_ZbEKRk
- Source : abc7b8dc5e98813bd7c518fc8b4b3b06dd76549e
- Boot : SFIA_EFFECTIVE_MODE cursor=SCRIPTED github=SCRIPTED lane=DEV
- GET /login : 200
- Aucune variable SFIA_C5_QUALIFICATION n'est présente dans le processus. Le gate réel est fermé.
- Le processus précédent 58464, build bYMrRReHm7YlYs15MZrgL, est arrêté.
- RECETTE : http://127.0.0.1:3200, PID 68594, build jPuqiNPLoh9eKUdBF_ttz, source 61976b98. Non modifiée.
- Schéma 031. SDK 1.4.2. Aucune migration.
- Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## A. Corrections résiduelles C4

R01. presentCursorResultForPilot applique le contrôle commun aux réponses de POST /stop et POST /reconcile. Le test HTTP, après révocation, ne contient ni le secret JSON ni le handoff, et indique l'inaccessibilité. La détection accepte maintenant une forme JSON usuelle. Elle n'est pas exhaustive.

R02. ContractViewer affiche inspectedRestitutionFormat, le même texte que projectIntegralContract. Un contrat sans texte figé affiche l'exigence de révision. Il n'est pas reconstruit avec le format courant.

## B. Raccordement LIVE

evaluateRealQualificationGate exige ensemble : voie DEV, gate égal à mcleland147/chantiers360, projet exact, identité non vide, workspace dédié, format figé, enregistrement gelé à la préparation, absence de STOP. Le Oui reste assertCurrentCursorAuthority.

dispatchCursorRun n'atteint Agent.create et Agent.send que si le service a posé realEffectAuthorized et que SFIA_C5_QUALIFICATION_SDK=sdk. Sans cet armement, l'appel s'arrête sur LIVE_SDK_NOT_ARMED. Les tests utilisent une substitution qui ne charge pas le SDK. Elle reçoit le contrat intégral, une seule fois, et porte la provenance SUBSTITUTE, pas LIVE_SDK.

L'observation et le STOP réels passent par le même gate. Run.cancel est raccordé, et sa réponse n'est pas traitée comme une confirmation. La collecte d'un plan LIVE n'est admise que si le gate est ouvert. Un fournisseur scripté est marqué C5_SUBSTITUTE. Une tentative préparée en SCRIPTED n'est pas réveillée par un changement de mode. Le superviseur ne reprend pas une tentative LIVE dont le gate est fermé. Le redémarrage des tentatives autorisées reste limité au mode SCRIPTED.

## C. Preuves du gate fermé

106 tests, 20 fichiers, tous passés, dont les nouveaux refus : mode LIVE seul, autre dépôt, autre projet, plan historique, préparation LIVE sans gate, tentative scriptée non réveillée, second envoi absent, réponse HTTP après révocation.

TypeScript : 16 diagnostics historiques. Aucun nouveau. Lint : 0 erreur. Build Next compilé. git diff --check propre.

## D. Identité Cursor

Le magasin local ~/.cursor/sdk/auth.json contient une clé et l'adresse m.cleland@live.fr. Aucune clé n'est reproduite ici. Cette identité n'a pas été utilisée pour Agent.create ou Agent.send. Ses dépôts, ses droits d'écriture et son périmètre GitHub ne sont pas observés. Le compte gh qui a lu le bac à sable n'est pas cette identité.

## E. Workspace

Le runtime DEV utilise /tmp/sfia-next-contract-qualification-ws. Ce chemin n'est pas une sandbox. Le gate exige un workspace distinct, égal à SFIA_C5_QUALIFICATION_WORKSPACE, gelé sur la tentative. Cette variable n'est pas posée sur le runtime de revue.

## F. Bac à sable

Contrôles read-only, aucune mutation :
- mcleland147/chantiers360, id 1275908888, public, branche par défaut main
- HEAD main : 8c398c494dd918272aab5b2653777c6c21d2e76e
- Rulesets : liste vide
- Protection de main : HTTP 404, branche non protégée
- Branches existantes conservées, notamment main, cursor/evol-001-upload-photos-lot-1.1-a, evol/EVOL-002-planning-ouvriers, evol/EVOL-003-budget-ressources, plusieurs sfia/pub-* et des branches dependabot. Aucune n'est signalée protégée.
- .github/workflows/ci.yml se déclenche sur push et pull request vers main, master et develop
- .github/workflows/docker-publish.yml se déclenche sur workflow_dispatch et les tags v*.*.*

Un agent Cursor qui peut pousser ce dépôt peut donc pousser main et déclencher la CI. Studio ne peut pas l'en empêcher par une consigne de mission.

## G. Mission proposée, non exécutée

Produire une courte note Markdown synthétique sur une branche neuve choisie par Cursor, avec le Review Handoff et le manifeste, sans donnée métier et sans modifier l'application. Une tentative. Quinze minutes. Taille du contrat intégral non tronquée. La borne de 8 000 caractères n'est pas une limite du SDK. Borne de coût proposée : un seul run, modèle déjà retenu par le plan, arrêt si le run dépasse quinze minutes. Aucun prix fournisseur n'est inventé. Morris doit confirmer le plafond de coût de son compte avant le GO.

## H. Conditions avant tout effet

1. Confirmer l'identité GitHub que Cursor utilisera.
2. Protéger main, master et develop, ou employer une identité qui ne peut pas les écrire.
3. Limiter cette identité à mcleland147/chantiers360, ou accepter explicitement qu'aucun contrôle Studio ne confine l'agent.
4. Choisir le projet synthétique et le workspace dédié.
5. Ouvrir le gate par la conjonction des variables, jamais par SFIA_CURSOR_EFFECT_MODE seule, et armer le SDK seulement pour ce processus.
6. Créer un contrat neuf, l'inspecter, et obtenir le Oui du Pilote.
7. Donner un GO distinct pour une seule tentative.

## I. Réserves qualifiables seulement en réel

Réception du rapport SDK original, identifiants réels, annulation effective, publication Git, lecture distante indépendante, CI non déclenchée, coût réel, idempotence réelle, comportement après ACK perdu.

## Réserves de statut

C1 à C4 : ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED.
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Fake / Real Qualification : REQUIRED.

## Créations

Deux fichiers de test. Leur contenu intégral est dans le diff ci-dessous.
- projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
- projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts

## Diff complet depuis 7febd238ac93df115e8bc9ec8ba797626ef174f6

```
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 599cb7f8..a05dc8e2 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1664,3 +1664,7 @@ Le mandat Git de restitution n'est plus nul seulement parce que la branche et le
 ## 18.14.16. C5 phase 1 — chemin réel maintenu fermé

 `dispatchCursorRun` refuse LIVE avant le contrôle d'empreinte. `collectTripleRestitution` refuse un fournisseur GitHub REAL avant lecture. L'observation et le STOP réels restent refusés. Le SDK 1.4.2, inspecté localement, expose `Agent.send`, `Run.cancel`, `Run.status` et `idempotencyKey` optionnelle. Aucune garantie d'idempotence ni aucun plafond de message n'y sont documentés. Aucune variable d'environnement ne lève ces refus. Un futur effet réel exige un dépôt de qualification isolé, une identité Cursor aux droits observés et un GO distinct.
+
+## 18.14.17. Gate C5 fermé sur Chantiers360
+
+Le refus temporaire est remplacé par `evaluateRealQualificationGate`. Le chemin `Agent.create`, `Agent.send`, `Agent.getRun` et `Run.cancel` est compilé derrière ce gate et derrière `SFIA_C5_QUALIFICATION_SDK=sdk`. Les tests passent par une substitution de frontière qui ne charge pas le SDK. `main` du bac à sable n'est pas protégée. L'identité du magasin local ne prouve pas les droits GitHub. Le runtime DEV ne porte pas les variables du gate.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 8363a3b6..04c0b423 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -821,3 +821,9 @@ Studio transmet le contrat intégral autorisé. L'instruction seule ne le rempla
 **Constat de construction du 30 novembre 2026, sur la branche produit.**

 Le Pilote voit l'inaccessibilité actuelle sans perte de l'historique. Un document incomplet reste consultable et n'est pas présenté comme un handoff corrélé. Le format inspecté est celui qui sera transmis. Une demande d'arrêt survenue pendant la prise en charge reste enregistrée. Ces conditions préparent la qualification réelle. Elles ne l'autorisent pas. La mission, le dépôt isolé et l'identité Cursor restent à valider par Morris.
+
+## 19.15. Gate de qualification Chantiers360
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Morris a désigné `mcleland147/chantiers360` comme bac à sable. Le premier effet réel exigera un contrat neuf, le Oui du Pilote, ce dépôt, un workspace dédié et une identité Cursor dont les droits auront été observés. Le GO de qualification ne remplace pas le Oui. Aucune mission n'est exécutée dans ce constat.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index af608509..015124bc 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -193,3 +193,7 @@ Le candidat `8f2560b9` ne suffit pas. La finalisation rend le payload intégral
 ## 12. Fait C5 phase 1 du 30 novembre 2026

 P01 à P05 sont prouvés en SCRIPTED. CA-04, CA-05, CA-06, CA-09 et CA-10 restent couverts sans devenir REAL PROVEN. T-05 et T-06 ne sont pas qualifiés sur un fournisseur réel. T-07, T-08 et T-09 ne sont pas qualifiés. P06 à P09 identifient les contrôles encore requis : identité Cursor, droits effectifs, branches protégées, dépôt isolé, workspace, absence de donnée métier, arrêt et préservation des effets partiels. C5 phase 2 n'est pas autorisée. La conformité ML5 n'est pas déclarée.
+
+## 13. Fait du gate C5 du 30 novembre 2026
+
+Le bac à sable désigné est `mcleland147/chantiers360`. Le chemin réel est raccordé et reste fermé. CA-04, CA-05, CA-06, CA-09 et CA-10 ne deviennent pas REAL PROVEN. Le blocage avant tout effet est le périmètre non observé de l'identité Cursor face à une branche `main` non protégée et à une CI déclenchée par un push sur `main`, `master` ou `develop`. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0e143b43..74ca497f 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-C5-LIVE-GATE-PREPARATION
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — raccordement du chemin réel, gate fermé, aucun effet LIVE
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `7febd238ac93df115e8bc9ec8ba797626ef174f6`
+- **commit**: `fix(next): bind the live path to a closed qualification gate` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED. Gate réel fermé. RECETTE inchangée.
+- **scope**: réponses HTTP sécurisées, format inspecté figé, chemin LIVE raccordé derrière un gate conjoint, bac à sable Chantiers360 observé sans mutation
+- **reserves**: droits GitHub de l'identité Cursor non observés. `main` n'est pas protégée. Le confinement de l'agent n'est pas démontré. Aucun GO LIVE consommé.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C5-PHASE1-PRELIVE-GATE

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 6200f470..7f8a99a2 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -253,3 +253,9 @@ C5 LIVE/REAL n'est pas autorisé. Les permissions Cursor, le confinement et l'id

 `onRunIdentified` relit le STOP persisté quand l'identité du run est connue, avant le choix du terminal scripté. Un terminal déjà `finished` ou `error` n'est pas écrasé. Aucune annulation fournisseur n'est fabriquée. Les refus LIVE et REAL restent en place.

+## Gate C5 — 30 novembre 2026
+
+`evaluateRealQualificationGate` exige conjointement la voie DEV, le dépôt `mcleland147/chantiers360`, le projet exact, une identité nommée, le workspace dédié, un format figé et un enregistrement gelé à la préparation. Le Oui du Pilote reste `assertCurrentCursorAuthority`. Une variable de mode ne suffit pas. Une tentative SCRIPTED ne devient pas réelle si le mode change ensuite.
+
+`/stop` et `/reconcile` passent par `presentCursorResultForPilot`. Le viewer affiche `inspectedRestitutionFormat`, le même texte que le contrat transmis. Le chemin `Agent.create` / `Agent.send` n'est atteint que si le gate est ouvert et que `SFIA_C5_QUALIFICATION_SDK=sdk`. Sans cet armement, aucun appel fournisseur n'est fait. Le runtime de revue ne pose aucune de ces variables.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 35ac9ea2..f8ae81e3 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -709,3 +709,13 @@ Les sections 15 et 16 ne sont pas réécrites. Cette section corrige les écarts
 | P06 à P09 | REAL PROOF REQUIRED | chemins existants encore refusés | cartographie, SDK 1.4.2 inspecté | Aucune preuve LIVE | GO Morris distinct |

 Les réserves C2 et C3 restent ouvertes pour le mode réel. Les réserves du lot 1 restent ouvertes. Les 99 exigences ne sont pas requalifiées.
+
+## 18. Gate C5 — bac à sable désigné, effet non autorisé, 30 novembre 2026
+
+| Point | Statut | Preuve | Limite |
+|---|---|---|---|
+| R01 réponses HTTP | SCRIPTED PROVEN | POST /stop après révocation, secret JSON absent | La détection reste non exhaustive |
+| R02 format inspecté | SCRIPTED PROVEN | `inspectedRestitutionFormat` aligné sur le contrat transmis | Un contrat ancien exige une révision |
+| Gate fermé | SCRIPTED PROVEN | préparation LIVE refusée, tentative ancienne non réveillée, un seul envoi substitué | La substitution n'est pas un appel SDK |
+| Chemin armé | IMPLEMENTED | `Agent.create` et `Run.cancel` restent derrière `SFIA_C5_QUALIFICATION_SDK=sdk` | Non exécuté |
+| Identité et confinement | BLOCKING GAP | e-mail du magasin local observé, droits GitHub non observés, `main` non protégée | Aucun effet réel |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/reconcile/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/reconcile/route.ts
index 3789e307..bbda663c 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/reconcile/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/reconcile/route.ts
@@ -1,5 +1,5 @@
 import { NextResponse } from "next/server";
-import { reconcileCursorExecution } from "@/domains/execution/cursor-attempt-service";
+import { presentCursorResultForPilot, reconcileCursorExecution } from "@/domains/execution/cursor-attempt-service";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";

@@ -15,7 +15,7 @@ export async function POST(
       projectId,
       attemptId,
     });
-    return NextResponse.json(result);
+    return NextResponse.json(await presentCursorResultForPilot(session.pilotId, projectId, result));
   } catch (e) {
     const mapped = studioErrorResponse(e);
     return NextResponse.json(mapped.body, { status: mapped.status });
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/stop/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/stop/route.ts
index b680eb36..3d1d9525 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/stop/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/stop/route.ts
@@ -1,5 +1,5 @@
 import { NextResponse } from "next/server";
-import { requestStopCursorExecution } from "@/domains/execution/cursor-attempt-service";
+import { presentCursorResultForPilot, requestStopCursorExecution } from "@/domains/execution/cursor-attempt-service";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";

@@ -15,7 +15,7 @@ export async function POST(
       projectId,
       attemptId,
     });
-    return NextResponse.json(result);
+    return NextResponse.json(await presentCursorResultForPilot(session.pilotId, projectId, result));
   } catch (e) {
     const mapped = studioErrorResponse(e);
     return NextResponse.json(mapped.body, { status: mapped.status });
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 3758a953..789347fe 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -8,7 +8,7 @@

 import { useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
-import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
+import { inspectedRestitutionFormat } from "@/domains/execution/restitution-format";
 import {
   blockedReasonLabel,
   contractStatusLabel,
@@ -51,6 +51,7 @@ export type ContractViewerModel = {
       sdkReport: string;
       reviewHandoff: string;
       gitProductions: string;
+      restitutionFormatText?: string | null;
     };
   };
   executor?: { capabilities: string[]; permissionsNeeded: string[] };
@@ -317,7 +318,9 @@ export function ContractViewer(props: {
                         testId="contract-restitution"
                       />
                       {c.acceptance?.commonObligations ? (
-                        <p data-testid="contract-restitution-format">{restitutionFormatMarkdown()}</p>
+                        <p data-testid="contract-restitution-format">
+                          {inspectedRestitutionFormat(c.acceptance.commonObligations.restitutionFormatText)}
+                        </p>
                       ) : null}
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                       <p data-testid="contract-git-ops">
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 6cdc9d49..43e4dcec 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -4,7 +4,7 @@ import { effectAttempts, projects, technicalContracts } from "@/db/schema";
 import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
-import { assertCurrentCursorAuthority } from "./cursor-authority";
+import { assertCurrentCursorAuthority, evaluateRealQualificationGate } from "./cursor-authority";
 import { claimCursorAttempt, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
 import {
   dispatchCursorRun,
@@ -220,13 +220,6 @@ export async function prepareCursorExecution(input: {
       { exposeMessage: true },
     );
   }
-  if (resolveCursorAdapterMode() === "LIVE") {
-    throw new StudioError(
-      "INVALID_REQUEST",
-      "Préparation Cursor LIVE refusée jusqu'à la transmission intégrale du contrat.",
-      { exposeMessage: true },
-    );
-  }
   // C19: READY historique ≠ applicabilité actuelle au point d'effet.
   const { assertTechnicalContractMandateApplicable } = await import(
     "./mandate-applicability"
@@ -309,6 +302,25 @@ export async function prepareCursorExecution(input: {
       );
     }
   }
+  const liveGate = mode === "LIVE"
+    ? evaluateRealQualificationGate({
+        projectId: input.projectId,
+        repositoryFullName: gitScope?.repositoryFullName ?? null,
+        workspaceCwd: workspace.workspaceCwd,
+        restitutionFormatText: restitutionBody.acceptance?.commonObligations?.restitutionFormatText ?? null,
+        contractId: contract.id,
+        contractFingerprint: contract.fingerprint,
+        frozen: null,
+        requireFrozen: false,
+      })
+    : null;
+  if (mode === "LIVE" && !liveGate?.allowed) {
+    throw new StudioError(
+      "INVALID_REQUEST",
+      `Qualification réelle fermée : ${(liveGate?.reasons ?? ["QUALIFICATION_GATE_CLOSED"]).join(", ")}. Aucun appel fournisseur.`,
+      { exposeMessage: true },
+    );
+  }
   const modelId = (process.env.SFIA_CURSOR_MODEL_ID || "").trim() || undefined;
   const { qualificationInspectionRef } = await import("./mandate-applicability");
   const qualificationRef = qualificationInspectionRef({
@@ -337,6 +349,7 @@ export async function prepareCursorExecution(input: {
     workspaceCwd: workspace.workspaceCwd,
     workspaceKey: workspace.workspaceKey,
     effectProviderMode: mode,
+    ...(liveGate?.freeze ? { qualificationGate: liveGate.freeze } : {}),
     ...(modelId ? { modelId } : {}),
     gitScope,
     mcpRequired,
@@ -937,13 +950,23 @@ export async function dispatchCursorExecution(input: {

   const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
   const resolvedMode = resolveCursorAdapterMode();
-  const { cursorLiveDispatchBlocked } = await import("./cursor-sdk-adapter");
-  if (cursorLiveDispatchBlocked(plan.effectProviderMode, resolvedMode)) {
-    throw new StudioError(
-      "INVALID_REQUEST",
-      "Mode divergent ou LIVE — aucun envoi fournisseur.",
-      { exposeMessage: true },
-    );
+  if (plan.effectProviderMode === "LIVE" || resolvedMode === "LIVE") {
+    if (plan.effectProviderMode !== "LIVE" || resolvedMode !== "LIVE") {
+      throw new StudioError("INVALID_REQUEST", "Mode divergent — aucun envoi fournisseur.", { exposeMessage: true });
+    }
+    const gate = await realQualificationDecision({
+      projectId: input.projectId,
+      plan,
+      stopRequested: Boolean(live.stopRequestedAt),
+      requireFrozen: true,
+    });
+    if (!gate.allowed) {
+      throw new StudioError(
+        "INVALID_REQUEST",
+        `Qualification réelle fermée : ${gate.reasons.join(", ")}. Aucun appel fournisseur.`,
+        { exposeMessage: true },
+      );
+    }
   }
   if (plan.contractFingerprint !== row.fingerprint) {
     throw new StudioError("REQUIRES_REQUALIFICATION", "Plan ≠ fingerprint tentative");
@@ -1110,6 +1133,7 @@ export async function dispatchCursorExecution(input: {
   }
   let transmissionText = "";
   let transmissionFp = "";
+  let realEffectAuthorized = false;
   try {
     const freshContract = (
       await db.select().from(technicalContracts).where(eq(technicalContracts.id, plan.contractId)).limit(1)
@@ -1174,12 +1198,24 @@ export async function dispatchCursorExecution(input: {
       );
     }
     const resolvedAfterClaim = resolveCursorAdapterMode();
-    if (cursorLiveDispatchBlocked(plan.effectProviderMode, resolvedAfterClaim)) {
-      throw new StudioError(
-        "INVALID_REQUEST",
-        "Mode divergent ou LIVE après le claim — aucun envoi",
-        { exposeMessage: true },
-      );
+    if (plan.effectProviderMode === "LIVE" || resolvedAfterClaim === "LIVE") {
+      if (plan.effectProviderMode !== "LIVE" || resolvedAfterClaim !== "LIVE") {
+        throw new StudioError("INVALID_REQUEST", "Mode divergent après le claim — aucun envoi", { exposeMessage: true });
+      }
+      const gate = await realQualificationDecision({
+        projectId: input.projectId,
+        plan,
+        stopRequested: Boolean(parseLive(freshAttempt?.resultJson).stopRequestedAt),
+        requireFrozen: true,
+      });
+      if (!gate.allowed) {
+        throw new StudioError(
+          "INVALID_REQUEST",
+          `Qualification réelle fermée après le claim : ${gate.reasons.join(", ")}. Aucun appel fournisseur.`,
+          { exposeMessage: true },
+        );
+      }
+      realEffectAuthorized = true;
     }
     const markdown = projectIntegralContract({
       contractId: freshContract.id,
@@ -1289,6 +1325,7 @@ export async function dispatchCursorExecution(input: {
       transmissionText,
       transmissionFingerprint: transmissionFp,
       stopAlreadyRequested: Boolean(pendingStopAt),
+      realEffectAuthorized,
       onRunIdentified: async () => {
         if (continuityTestHooks.duringProviderHandling) {
           await continuityTestHooks.duringProviderHandling();
@@ -1561,7 +1598,8 @@ export async function requestStopCursorExecution(input: {
     };
   }
   const resolvedMode = resolveCursorAdapterMode();
-  if (plan.effectProviderMode !== "SCRIPTED" || resolvedMode !== "SCRIPTED") {
+  const liveStop = plan.effectProviderMode === "LIVE" && resolvedMode === "LIVE";
+  if (!liveStop && (plan.effectProviderMode !== "SCRIPTED" || resolvedMode !== "SCRIPTED")) {
     return {
       attemptId: row.id,
       status: row.status,
@@ -1571,12 +1609,31 @@ export async function requestStopCursorExecution(input: {
       stopObserved: false,
     };
   }
+  if (liveStop) {
+    const gate = await realQualificationDecision({
+      projectId: input.projectId,
+      plan,
+      stopRequested: false,
+      requireFrozen: true,
+    });
+    if (!gate.allowed) {
+      return {
+        attemptId: row.id,
+        status: row.status,
+        live,
+        limits: ["CURSOR_LIVE_STOP_FORBIDDEN", "STOP_REQUEST_PERSISTED_BEFORE_CALL"],
+        stopRequested: true as const,
+        stopObserved: false,
+      };
+    }
+  }
   const stop = await stopCursorRun({
     attemptId: row.id,
     agentId: live.agentId ?? null,
     runId: live.runId ?? null,
     workspaceCwd: plan.workspaceCwd,
-    mode: "SCRIPTED",
+    mode: liveStop ? "LIVE" : "SCRIPTED",
+    realEffectAuthorized: liveStop,
   });
   if (continuityTestHooks.beforeStopOutcomeWrite) {
     await continuityTestHooks.beforeStopOutcomeWrite();
@@ -1860,7 +1917,22 @@ export async function reconcileCursorExecution(input: {
     }
   }

-  if (row.status === "DISPATCHED" && plan.effectProviderMode !== "SCRIPTED") {
+  if (row.status === "DISPATCHED" && plan.effectProviderMode === "LIVE") {
+    const gate = await realQualificationDecision({
+      projectId: input.projectId,
+      plan,
+      stopRequested: false,
+      requireFrozen: true,
+    });
+    if (!gate.allowed || resolveCursorAdapterMode() !== "LIVE") {
+      return {
+        attemptId: row.id,
+        status: row.status,
+        live,
+        limits: [...limits, "CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
+      };
+    }
+  } else if (row.status === "DISPATCHED" && plan.effectProviderMode !== "SCRIPTED") {
     return {
       attemptId: row.id,
       status: row.status,
@@ -1884,6 +1956,7 @@ export async function reconcileCursorExecution(input: {
       runId: live.runId,
       agentId: live.agentId ?? null,
       workspaceCwd: plan.workspaceCwd,
+      realEffectAuthorized: true,
     });
     const nextLive: CursorLiveProjection = {
       ...live,
@@ -2087,6 +2160,53 @@ export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed
   return { resumed, skipped };
 }

+async function realQualificationDecision(input: {
+  projectId: string;
+  plan: CursorExecutionPlan;
+  stopRequested: boolean;
+  requireFrozen: boolean;
+}) {
+  const contract = (
+    await db
+      .select({ acceptanceJson: technicalContracts.acceptanceJson })
+      .from(technicalContracts)
+      .where(eq(technicalContracts.id, input.plan.contractId))
+      .limit(1)
+  )[0];
+  const acceptance = JSON.parse(contract?.acceptanceJson || "{}") as {
+    commonObligations?: { restitutionFormatText?: string | null };
+  };
+  return evaluateRealQualificationGate({
+    projectId: input.projectId,
+    repositoryFullName: input.plan.gitScope?.repositoryFullName ?? null,
+    workspaceCwd: input.plan.workspaceCwd,
+    restitutionFormatText: acceptance.commonObligations?.restitutionFormatText ?? null,
+    contractId: input.plan.contractId,
+    contractFingerprint: input.plan.contractFingerprint,
+    frozen: input.plan.qualificationGate ?? null,
+    requireFrozen: input.requireFrozen,
+    stopRequested: input.stopRequested,
+  });
+}
+
+export async function realQualificationAllows(
+  plan: CursorExecutionPlan,
+  projectId: string,
+  stopRequested: boolean,
+): Promise<boolean> {
+  return (await realQualificationDecision({ projectId, plan, stopRequested, requireFrozen: true })).allowed;
+}
+
+/** HTTP projection. Internal callers keep the unfiltered service result. */
+export async function presentCursorResultForPilot<T extends { live: CursorLiveProjection; scriptedReportMarkdown?: string | null }>(
+  pilotId: string,
+  projectId: string,
+  result: T,
+) {
+  const secured = await presentLiveForConsultation(pilotId, projectId, result.live, true);
+  return { ...result, live: secured, scriptedReportMarkdown: undefined };
+}
+
 async function presentLiveForConsultation(
   pilotId: string,
   projectId: string,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
index a9c4d249..b02a0dd3 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
@@ -1,3 +1,4 @@
+import { realpathSync } from "node:fs";
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { governanceRestrictions, humanDecisions } from "@/db/schema";
@@ -106,3 +107,85 @@ export async function assertCurrentCursorAuthority(

   return { decisionId: decision.id };
 }
+
+/** Morris designated this repository as the only C5 qualification sandbox. */
+export const C5_QUALIFICATION_REPOSITORY = "mcleland147/chantiers360";
+
+export type QualificationGateRecord = {
+  repository: string;
+  projectId: string;
+  contractId: string;
+  contractFingerprint: string;
+  workspaceCwd: string;
+  cursorIdentity: string;
+};
+
+/**
+ * One qualification gate over the existing authority facts.
+ * No single environment variable opens it. A Morris GO does not replace the Pilot's Oui,
+ * which remains assertCurrentCursorAuthority. Historical plans have no frozen record.
+ */
+export function evaluateRealQualificationGate(input: {
+  env?: NodeJS.ProcessEnv;
+  projectId: string;
+  repositoryFullName: string | null;
+  workspaceCwd: string;
+  restitutionFormatText: string | null;
+  contractId: string;
+  contractFingerprint: string;
+  frozen: QualificationGateRecord | null;
+  requireFrozen: boolean;
+  stopRequested?: boolean;
+}): { allowed: boolean; reasons: string[]; freeze: QualificationGateRecord | null } {
+  const env = input.env ?? process.env;
+  const reasons: string[] = [];
+  const lane = (env.STUDIO_LANE || "").trim();
+  const gateRepository = (env.SFIA_C5_QUALIFICATION_GATE || "").trim();
+  const gateProjectId = (env.SFIA_C5_QUALIFICATION_PROJECT_ID || "").trim();
+  const cursorIdentity = (env.SFIA_C5_CURSOR_IDENTITY || "").trim();
+  const workspace = (env.SFIA_C5_QUALIFICATION_WORKSPACE || "").trim();
+  if (lane !== "DEV") reasons.push("LANE_NOT_DEV");
+  if (gateRepository !== C5_QUALIFICATION_REPOSITORY) reasons.push("QUALIFICATION_GATE_CLOSED");
+  if (!gateProjectId || gateProjectId !== input.projectId) reasons.push("QUALIFICATION_PROJECT_MISMATCH");
+  if (!cursorIdentity) reasons.push("CURSOR_IDENTITY_UNQUALIFIED");
+  if (input.repositoryFullName !== C5_QUALIFICATION_REPOSITORY) reasons.push("REPOSITORY_NOT_SANDBOX");
+  if (!input.restitutionFormatText?.trim()) reasons.push("RESTITUTION_FORMAT_NOT_FROZEN");
+  let workspaceReal: string | null = null;
+  if (!workspace) reasons.push("WORKSPACE_NOT_QUALIFIED");
+  else {
+    try {
+      workspaceReal = realpathSync(workspace);
+    } catch {
+      workspaceReal = null;
+    }
+    if (!workspaceReal || workspaceReal !== input.workspaceCwd) reasons.push("WORKSPACE_NOT_QUALIFIED");
+  }
+  if (input.stopRequested) reasons.push("STOP_OPPOSED");
+  const freeze: QualificationGateRecord | null =
+    reasons.length === 0 && cursorIdentity && workspaceReal
+      ? {
+          repository: C5_QUALIFICATION_REPOSITORY,
+          projectId: input.projectId,
+          contractId: input.contractId,
+          contractFingerprint: input.contractFingerprint,
+          workspaceCwd: workspaceReal,
+          cursorIdentity,
+        }
+      : null;
+  if (input.requireFrozen) {
+    const frozen = input.frozen;
+    if (!frozen) reasons.push("QUALIFICATION_GATE_NOT_FROZEN");
+    else if (
+      !freeze ||
+      frozen.repository !== freeze.repository ||
+      frozen.projectId !== freeze.projectId ||
+      frozen.contractId !== freeze.contractId ||
+      frozen.contractFingerprint !== freeze.contractFingerprint ||
+      frozen.workspaceCwd !== freeze.workspaceCwd ||
+      frozen.cursorIdentity !== freeze.cursorIdentity
+    ) {
+      reasons.push("QUALIFICATION_GATE_DIVERGED");
+    }
+  }
+  return { allowed: reasons.length === 0, reasons, freeze };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
index 3e83745b..ee37094e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
@@ -265,7 +265,13 @@ export async function resumeDispatchedLiveSupervisors(): Promise<{
       continue;
     }
     const live = parseLive(row.resultJson);
-    if (plan.effectProviderMode !== "SCRIPTED") {
+    if (plan.effectProviderMode === "LIVE") {
+      const { realQualificationAllows } = await import("./cursor-attempt-service");
+      if (!(await realQualificationAllows(plan, row.projectId, Boolean(live.stopRequestedAt)))) {
+        skipped += 1;
+        continue;
+      }
+    } else if (plan.effectProviderMode !== "SCRIPTED") {
       skipped += 1;
       continue;
     }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 881773d5..2ec3bc3e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -50,10 +50,36 @@ export type CursorDispatchInput = {
    * SCRIPTED still completes immediately. Full wait remains available for workers.
    */
   waitForTerminal?: boolean;
+  /** Set only by the service after the qualification gate and the Pilot's Oui both pass. */
+  realEffectAuthorized?: boolean;
 };

+export type LiveSdkBoundary = {
+  send: (input: {
+    payload: string;
+    idempotencyKey: string;
+    workspaceCwd: string;
+    modelId: string;
+  }) => Promise<{
+    agentId: string;
+    runId: string;
+    terminalStatus: "finished" | "error" | "cancelled" | null;
+    resultText: string | null;
+  }>;
+  cancel?: (input: { runId: string }) => Promise<{ status: string }>;
+  observe?: (input: { runId: string }) => Promise<{ status: string; resultText: string | null }>;
+};
+
+let liveSdkBoundary: LiveSdkBoundary | null = null;
+
+/** Test substitution at the provider boundary. It never proves a real SDK call. */
+export function __setLiveSdkBoundaryForTests(boundary: LiveSdkBoundary | null): void {
+  liveSdkBoundary = boundary;
+}
+
 export type CursorDispatchResult = {
   mode: CursorAdapterMode;
+  provenance: "SCRIPTED" | "SUBSTITUTE" | "SDK";
   sendRequestedAt: string;
   ackReceivedAt: string | null;
   runObservedAt: string | null;
@@ -129,8 +155,10 @@ export async function observeLiveCursorRun(input: {
   agentId: string | null;
   workspaceCwd: string;
   waitMs?: number;
+  realEffectAuthorized?: boolean;
 }): Promise<CursorObserveResult> {
-  if (resolveCursorAdapterMode() !== "SCRIPTED") {
+  const resolved = resolveCursorAdapterMode();
+  if (resolved !== "SCRIPTED" && input.realEffectAuthorized !== true) {
     return {
       terminalStatus: null,
       lastActivitySummary: null,
@@ -138,6 +166,27 @@ export async function observeLiveCursorRun(input: {
       limits: ["CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
     };
   }
+  if (resolved === "LIVE" && input.realEffectAuthorized === true) {
+    if (liveSdkBoundary?.observe) {
+      const observed = await liveSdkBoundary.observe({ runId: input.runId });
+      const status = observed.status.toLowerCase();
+      const terminal = status === "finished" || status === "error" || status === "cancelled" ? status : null;
+      return {
+        terminalStatus: terminal,
+        lastActivitySummary: "LIVE_PATH_SUBSTITUTED",
+        resultText: observed.resultText,
+        limits: ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "OBSERVE_NO_RESEND"],
+      };
+    }
+    if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
+      return {
+        terminalStatus: null,
+        lastActivitySummary: null,
+        resultText: null,
+        limits: ["LIVE_SDK_NOT_ARMED", "OBSERVE_NO_RESEND"],
+      };
+    }
+  }
   const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND"];
   try {
     const keyResolved = await resolveCursorApiKey();
@@ -267,6 +316,7 @@ export function __resetScriptedCursorRunsForTests(): void {
   scriptedTransmissions.clear();
   scriptedObserveFaultsLeft = null;
   scriptedResultFactory = null;
+  liveSdkBoundary = null;
 }

 function scriptedHoldCount(): number {
@@ -487,7 +537,9 @@ export async function dispatchCursorRun(
 ): Promise<CursorDispatchResult> {
   const sendRequestedAt = new Date().toISOString();
   const resolved = resolveCursorAdapterMode();
-  if (mode !== "SCRIPTED" || resolved !== "SCRIPTED") {
+  const scripted = mode === "SCRIPTED" && resolved === "SCRIPTED";
+  const authorizedLive = input.realEffectAuthorized === true && mode === "LIVE" && resolved === "LIVE";
+  if (!scripted && !authorizedLive) {
     throw new Error(
       "CURSOR_LIVE_DISPATCH_FORBIDDEN — effet LIVE non autorisé, aucun appel fournisseur",
     );
@@ -515,6 +567,7 @@ export async function dispatchCursorRun(
         agentId: existing.agentId,
         runId: existing.runId,
         terminalStatus: existing.status === "running" ? null : existing.status,
+        provenance: "SCRIPTED",
         lastActivitySummary: "SCRIPTED_IDEMPOTENT_REPLAY",
         resultText: existing.status === "finished" ? existing.resultText : null,
         limits: ["SCRIPTED_MODE", "IDEMPOTENT_REPLAY"],
@@ -567,6 +620,7 @@ export async function dispatchCursorRun(
         agentId,
         runId,
         terminalStatus: null,
+        provenance: "SCRIPTED",
         lastActivitySummary: "SCRIPTED_OBSERVATION_RUNNING",
         resultText: null,
         limits: [
@@ -585,18 +639,42 @@ export async function dispatchCursorRun(
       agentId,
       runId,
         terminalStatus: scriptedTerminal,
+        provenance: "SCRIPTED",
         lastActivitySummary: scriptedTerminal === "finished" ? "SCRIPTED_FINISHED" : "SCRIPTED_TERMINAL",
       resultText,
       limits: ["SCRIPTED_MODE", "NO_REAL_SIDE_EFFECT"],
     };
   }

-  // Integral transmission is built. LIVE effect remains unauthorized.
-  throw new Error(
-    "CURSOR_LIVE_DISPATCH_FORBIDDEN — effet LIVE non autorisé, aucun appel fournisseur",
-  );
+  if (input.stopAlreadyRequested) {
+    throw new Error("STOP_OPPOSED — aucun appel fournisseur");
+  }
+  if (liveSdkBoundary) {
+    const sent = await liveSdkBoundary.send({
+      payload,
+      idempotencyKey: input.idempotencyKey,
+      workspaceCwd: input.workspaceCwd,
+      modelId: resolveCursorModelId(input.modelId),
+    });
+    return {
+      mode: "LIVE",
+      provenance: "SUBSTITUTE",
+      sendRequestedAt,
+      ackReceivedAt: sendRequestedAt,
+      runObservedAt: sendRequestedAt,
+      agentId: sent.agentId,
+      runId: sent.runId,
+      terminalStatus: sent.terminalStatus,
+      lastActivitySummary: "LIVE_PATH_SUBSTITUTED",
+      resultText: sent.resultText,
+      limits: ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "NO_REAL_SIDE_EFFECT"],
+    };
+  }
+  if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
+    throw new Error("LIVE_SDK_NOT_ARMED — aucun appel fournisseur");
+  }

-  // LIVE path — dynamic import so unit tests without entitlement still load.
+  // Armed SDK path. Reached only after the qualification gate. Tests substitute the boundary above.
   const keyResolved = await resolveCursorApiKey();
   if (!keyResolved.apiKey) {
     throw new Error(
@@ -648,6 +726,7 @@ export async function dispatchCursorRun(
       agentId: agent.agentId,
       runId: run.id ?? null,
       terminalStatus: null,
+      provenance: "SDK",
       lastActivitySummary: lastActivitySummary ?? "SDK_ACK_ACCEPTED_NOT_TERMINAL",
       resultText: null,
       limits: [
@@ -677,6 +756,7 @@ export async function dispatchCursorRun(
     agentId: agent.agentId,
     runId: run.id ?? null,
     terminalStatus: terminal,
+    provenance: "SDK",
     lastActivitySummary: lastActivitySummary ?? `SDK_${String(waited.status).toUpperCase()}`,
     resultText: waitedResult,
     limits: [
@@ -695,10 +775,53 @@ export async function stopCursorRun(input: {
   runId: string | null;
   workspaceCwd: string;
   mode?: CursorAdapterMode;
+  realEffectAuthorized?: boolean;
 }): Promise<CursorStopResult> {
   const mode = input.mode ?? resolveCursorAdapterMode();
   const stopRequestedAt = new Date().toISOString();
   if (mode !== "SCRIPTED" || resolveCursorAdapterMode() !== "SCRIPTED") {
+    if (input.realEffectAuthorized === true && mode === "LIVE" && resolveCursorAdapterMode() === "LIVE" && input.runId) {
+      if (liveSdkBoundary?.cancel) {
+        const cancelled = await liveSdkBoundary.cancel({ runId: input.runId });
+        const confirmed = cancelled.status.toLowerCase() === "cancelled";
+        return {
+          stopRequestedAt,
+          stopObservedAt: confirmed ? new Date().toISOString() : null,
+          terminalStatus: confirmed ? "cancelled" : "unknown",
+          limits: ["LIVE_PATH_SUBSTITUTED", "CANCEL_IS_NOT_CONFIRMATION", "CANCEL_IS_NOT_ROLLBACK"],
+        };
+      }
+      if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
+        return {
+          stopRequestedAt,
+          stopObservedAt: null,
+          terminalStatus: "unknown",
+          limits: ["LIVE_SDK_NOT_ARMED", "STOP_REQUEST_PERSISTED", "CANCEL_IS_NOT_ROLLBACK"],
+        };
+      }
+      const keyResolved = await resolveCursorApiKey();
+      if (!keyResolved.apiKey) {
+        return {
+          stopRequestedAt,
+          stopObservedAt: null,
+          terminalStatus: "unknown",
+          limits: ["CURSOR_SDK_UNAVAILABLE", "STOP_REQUEST_PERSISTED", "CANCEL_IS_NOT_ROLLBACK"],
+        };
+      }
+      const { Agent } = await import("@cursor/sdk");
+      const run = await Agent.getRun(input.runId, {
+        runtime: "local",
+        cwd: input.workspaceCwd,
+        ...({ apiKey: keyResolved.apiKey } as Record<string, unknown>),
+      } as { runtime?: "local"; cwd?: string });
+      if (typeof run?.cancel === "function") await run.cancel();
+      return {
+        stopRequestedAt,
+        stopObservedAt: null,
+        terminalStatus: "unknown",
+        limits: ["LIVE_SDK", "CANCEL_REQUESTED_NOT_CONFIRMED", "CANCEL_IS_NOT_ROLLBACK"],
+      };
+    }
     return {
       stopRequestedAt,
       stopObservedAt: null,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts b/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts
index e8f5c3bf..e719c00d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts
@@ -73,7 +73,7 @@ export function classifyManifestHonesty(manifest: HandoffManifest): {
  * A text over the limit is refused whole. It is not truncated.
  */
 export const SENSITIVE_CONTENT_PATTERN =
-  /BEGIN PRIVATE KEY|\bsk-[A-Za-z0-9]{20,}\b|(?:api[_-]?key|secret|password)\s*[:=]\s*\S+/i;
+  /BEGIN PRIVATE KEY|\bsk-[A-Za-z0-9]{20,}\b|["']?(?:api[_-]?key|secret|password|access[_-]?token)["']?\s*[:=]\s*["']?[^\s"',}]{6,}/i;

 export const SENSITIVE_DETECTION_LIMIT = "REGEX_IS_NOT_EXHAUSTIVE_SECRET_DETECTION";

diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 6f7b00f1..5c3894cf 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -80,6 +80,15 @@ export const RESTITUTION_HANDOFF_HEADINGS = [
   "Référence du manifeste",
 ] as const;

+/** The format the Pilot inspects. A missing snapshot is the real historical state, not the current format. */
+export function inspectedRestitutionFormat(text: string | null | undefined): string {
+  const frozen = text?.trim();
+  if (!frozen) {
+    return "Format de restitution : non figé sur cette version. Une révision est requise avant un nouvel effet.";
+  }
+  return frozen;
+}
+
 export function restitutionFormatMarkdown(): string {
   const nullable = [
     "repository",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 2f033b76..2de4ff48 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -9,6 +9,7 @@ import {
 } from "./technical-contract-fingerprint";
 import { persistRealizationContractVersion } from "./realization-continuity";
 import { restitutionBlockedReasons } from "./restitution-obligations";
+import { inspectedRestitutionFormat } from "./restitution-format";

 export {
   instructionFingerprint,
@@ -127,9 +128,7 @@ export function projectIntegralContract(input: {
           `- ${input.body.acceptance.commonObligations.sdkReport}`,
           `- ${input.body.acceptance.commonObligations.reviewHandoff}`,
           `- ${input.body.acceptance.commonObligations.gitProductions}`,
-          input.body.acceptance.commonObligations.restitutionFormatText?.trim()
-            ? input.body.acceptance.commonObligations.restitutionFormatText
-            : "Format de restitution : non figé sur cette version. Une révision est requise avant un nouvel effet.",
+          inspectedRestitutionFormat(input.body.acceptance.commonObligations.restitutionFormatText),
         ]
       : ["- Aucune obligation commune n'est enregistrée sur cette version."]),
     "",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 53729e4a..ddb93ab9 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -269,7 +269,15 @@ export async function collectTripleRestitution(input: {
   const live = JSON.parse(row.resultJson || "{}") as CursorLiveProjection;
   if (!establishedTerminal(row.status, live)) return { ...refused, reason: "NOT_TERMINAL" };
   const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
-  if (plan.effectProviderMode !== "SCRIPTED" || resolveConfiguredEffectProviderMode() !== "SCRIPTED") {
+  if (plan.effectProviderMode === "LIVE") {
+    const { realQualificationAllows } = await import("./cursor-attempt-service");
+    const githubMode = resolveConfiguredEffectProviderMode();
+    const allowed = await realQualificationAllows(plan, input.projectId, Boolean(live.stopRequestedAt));
+    const repository = plan.gitScope?.repositoryFullName ?? null;
+    if (!allowed || (githubMode === "REAL" && repository !== "mcleland147/chantiers360") || (githubMode !== "SCRIPTED" && githubMode !== "REAL")) {
+      return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
+    }
+  } else if (plan.effectProviderMode !== "SCRIPTED" || resolveConfiguredEffectProviderMode() !== "SCRIPTED") {
     return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
   }

@@ -302,7 +310,7 @@ export async function collectTripleRestitution(input: {
     sdkOriginalFromAdapterText({
       text: fresh.reportMarkdown,
       attemptId: row.id,
-      mode: "SCRIPTED",
+      mode: (fresh.limits ?? []).includes("LIVE_SDK") ? "LIVE" : "SCRIPTED",
       agentId: fresh.agentId,
       runId: fresh.runId,
     });
@@ -650,7 +658,12 @@ export async function collectTripleRestitution(input: {
     expectedVersion: claim.version,
     patch: {
       sdkOriginalReport: original,
-      restitutionCollectionMode: "C4",
+      restitutionCollectionMode:
+        plan.effectProviderMode !== "LIVE"
+          ? "C4"
+          : resolveConfiguredEffectProviderMode() === "REAL"
+            ? "C5"
+            : "C5_SUBSTITUTE",
       restitutionPipelineStatus: "PARTIAL",
       tripleRestitution: triple,
     },
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 07fa7e66..7eb75a32 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -102,6 +102,18 @@ export type CursorExecutionPlan = {
   mcpRequired: string[];
   /** Qualification inspected at prepare. Authorize must still match this reference. */
   qualificationRef?: string;
+  /**
+   * Frozen only when prepare passed the C5 qualification gate.
+   * Absent on every historical or SCRIPTED plan. A later mode change cannot invent it.
+   */
+  qualificationGate?: {
+    repository: string;
+    projectId: string;
+    contractId: string;
+    contractFingerprint: string;
+    workspaceCwd: string;
+    cursorIdentity: string;
+  };
 };

 /**
@@ -155,7 +167,7 @@ export type CursorLiveProjection = {
     observedAt: string;
     occurredAt?: string | null;
     summary: string;
-    mode: "SCRIPTED" | "LIVE";
+    mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE";
   }>;
   observationState?: "current" | "unavailable" | "suspended" | null;
   observationFreshAt?: string | null;
@@ -165,7 +177,7 @@ export type CursorLiveProjection = {
   /** Adapter return, frozen at receipt. Never replaced by a workspace file or a Git handoff. */
   sdkOriginalReport?: SdkOriginalReport | null;
   /** C4 collection. Distinct from D8 qualification and from Nora's avis. */
-  restitutionCollectionMode?: "C4" | null;
+  restitutionCollectionMode?: "C4" | "C5" | "C5_SUBSTITUTE" | null;
   tripleRestitution?: TripleRestitution | null;
 };

diff --git a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
index a6b4a056..0211f2f4 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
@@ -145,6 +145,16 @@ function emptyRepo(fullName: string): RepoState {
   };
 }

+export function scriptedRegisterInstallationRepo(
+  pilotId: string,
+  repo: { id: string; owner: string; name: string; fullName: string; defaultBranch: string },
+): void {
+  const catalog = catalogFor(pilotId);
+  if (!catalog.installationRepos.some((item) => item.fullName === repo.fullName)) {
+    catalog.installationRepos.push(repo);
+  }
+}
+
 function catalogFor(pilotId: string): PilotCatalog {
   let c = catalogs().get(pilotId);
   if (!c) {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
new file mode 100644
index 00000000..4c9bc528
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
@@ -0,0 +1,314 @@
+import { mkdtempSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+vi.mock("@/domains/identity/session", () => ({ requireStudioSession: vi.fn() }));
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts } from "@/db/schema";
+import { requireStudioSession } from "@/domains/identity/session";
+import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
+import {
+  authorizeCursorExecution,
+  dispatchCursorExecution,
+  prepareCursorExecution,
+} from "@/domains/execution/cursor-attempt-service";
+import {
+  __resetScriptedCursorRunsForTests,
+  __setLiveSdkBoundaryForTests,
+} from "@/domains/execution/cursor-sdk-adapter";
+import { getTechnicalContract } from "@/domains/execution/technical-contract";
+import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
+import { resolveCursorWorkspace } from "@/domains/execution/workspace-resolver";
+import {
+  completeGitHubAuthorization,
+  startGitHubAuthorization,
+} from "@/domains/integrations/authorization-service";
+import { attachRepositoryToProject, detachProjectLink } from "@/domains/integrations/project-link-service";
+import { listGitRefs } from "@/domains/integrations/resource-service";
+import { resetScriptedStore, scriptedRegisterInstallationRepo } from "@/domains/integrations/scripted-github-provider";
+import { POST as stopRoute } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/stop/route";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+const saved = {
+  mode: process.env.SFIA_CURSOR_EFFECT_MODE,
+  lane: process.env.STUDIO_LANE,
+  gate: process.env.SFIA_C5_QUALIFICATION_GATE,
+  project: process.env.SFIA_C5_QUALIFICATION_PROJECT_ID,
+  identity: process.env.SFIA_C5_CURSOR_IDENTITY,
+  workspace: process.env.SFIA_C5_QUALIFICATION_WORKSPACE,
+  sdk: process.env.SFIA_C5_QUALIFICATION_SDK,
+};
+
+function restoreEnv() {
+  const write = (key: string, value: string | undefined) => {
+    if (value === undefined) delete process.env[key];
+    else process.env[key] = value;
+  };
+  write("SFIA_CURSOR_EFFECT_MODE", saved.mode);
+  write("STUDIO_LANE", saved.lane);
+  write("SFIA_C5_QUALIFICATION_GATE", saved.gate);
+  write("SFIA_C5_QUALIFICATION_PROJECT_ID", saved.project);
+  write("SFIA_C5_CURSOR_IDENTITY", saved.identity);
+  write("SFIA_C5_QUALIFICATION_WORKSPACE", saved.workspace);
+  write("SFIA_C5_QUALIFICATION_SDK", saved.sdk);
+}
+
+describe("C5 qualification gate", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
+    process.env.STUDIO_LANE = "DEV";
+    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c5-ws-"));
+  });
+
+  afterEach(() => {
+    __resetScriptedCursorRunsForTests();
+    restoreEnv();
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    process.env.STUDIO_LANE = "DEV";
+  });
+
+  async function qualificationProject() {
+    resetScriptedStore();
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c5-gate");
+    scriptedRegisterInstallationRepo(seeded.pilotId, {
+      id: "repo_chantiers",
+      owner: "mcleland147",
+      name: "chantiers360",
+      fullName: "mcleland147/chantiers360",
+      defaultBranch: "main",
+    });
+    const sessionId = newId("sid");
+    const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
+    const status = await completeGitHubAuthorization({
+      pilotId: seeded.pilotId,
+      state: started.state,
+      studioSessionId: sessionId,
+    });
+    const repo = status.repositories.find((item) => item.fullName === "mcleland147/chantiers360");
+    if (!repo) throw new Error("sandbox repository missing from scripted catalog");
+    const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
+    const listed = await listGitRefs({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      repositoryId: repo.id,
+      refPrefix: "main",
+    });
+    const base = listed.refs.find((ref) => ref.name === "main");
+    if (!base?.sha) throw new Error("scripted base missing");
+    const produced = await bridgeNoraTurnToContractPreparation({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Produire une note technique de qualification",
+      workId: seeded.cognitiveWorkId,
+      workRevision: seeded.cognitiveRevision,
+      qualification: {
+        status: "READY",
+        intents: [],
+        goal: "Note de qualification",
+        desiredOutcome: "Note consultable",
+        replyDraft: "",
+      } as never,
+      observedSources: [{ kind: "GIT", ref: `${repo.fullName}@main`, coverage: "CONSULTED" }],
+      productionInstruction: "Produire une note technique de qualification. Instruction technique assez longue.",
+      acceptanceCriteria: ["la note est publiée"],
+      expectedProofs: ["docs/qualification-c5.md"],
+      mission: "Produire une note technique de qualification",
+      willDo: "Publier la note",
+      expectedResult: "Note consultable",
+      attemptPrepare: true,
+      realizationOperation: "first",
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: repo.fullName,
+    });
+    const contract = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: produced.prepared!.contractId,
+    });
+    await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.id,
+      preparationId: seeded.preparationId,
+    });
+    const workspace = resolveCursorWorkspace({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      workspaceKey: "default",
+      ensureDir: true,
+    });
+    return { seeded, repo, contract, workspace, linkId: attached.linkId };
+  }
+
+  function openGate(projectId: string, workspaceCwd: string) {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    process.env.STUDIO_LANE = "DEV";
+    process.env.SFIA_C5_QUALIFICATION_GATE = "mcleland147/chantiers360";
+    process.env.SFIA_C5_QUALIFICATION_PROJECT_ID = projectId;
+    process.env.SFIA_C5_CURSOR_IDENTITY = "cursor-qualification";
+    process.env.SFIA_C5_QUALIFICATION_WORKSPACE = workspaceCwd;
+    delete process.env.SFIA_C5_QUALIFICATION_SDK;
+  }
+
+  it("refuses a live preparation while the gate is closed", async () => {
+    const ready = await qualificationProject();
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    delete process.env.SFIA_C5_QUALIFICATION_GATE;
+    await expect(
+      prepareCursorExecution({
+        pilotId: ready.seeded.pilotId,
+        projectId: ready.seeded.projectId,
+        contractId: ready.contract.id,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      }),
+    ).rejects.toThrow(/QUALIFICATION_GATE_CLOSED/);
+  });
+
+  it("sends the integral contract once through the substitute when the gate is open", async () => {
+    const ready = await qualificationProject();
+    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd);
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
+    let calls = 0;
+    let seen = "";
+    __setLiveSdkBoundaryForTests({
+      send: async (input) => {
+        calls += 1;
+        seen = input.payload;
+        return { agentId: "agent-qual", runId: "run-qual", terminalStatus: "finished", resultText: null };
+      },
+    });
+    const dispatched = await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(calls).toBe(1);
+    expect(seen).toContain(ready.contract.fingerprint);
+    expect(seen.length).toBeGreaterThan(80);
+    expect(dispatched.limits).toEqual(expect.arrayContaining(["LIVE_PATH_SUBSTITUTED"]));
+    expect(dispatched.limits).not.toContain("LIVE_SDK");
+    const again = await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(again.idempotent).toBe(true);
+    expect(calls).toBe(1);
+  });
+
+  it("does not revive a scripted attempt by switching the process mode", async () => {
+    const ready = await qualificationProject();
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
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
+    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd);
+    let calls = 0;
+    __setLiveSdkBoundaryForTests({
+      send: async () => {
+        calls += 1;
+        return { agentId: "a", runId: "r", terminalStatus: null, resultText: null };
+      },
+    });
+    await expect(
+      dispatchCursorExecution({
+        pilotId: ready.seeded.pilotId,
+        projectId: ready.seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+    ).rejects.toThrow(/Qualification réelle fermée|Mode divergent/);
+    expect(calls).toBe(0);
+  });
+
+  it("hides a JSON secret from the stop response after revocation", async () => {
+    const ready = await qualificationProject();
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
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
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1))[0]!;
+    const live = JSON.parse(row.resultJson);
+    live.reportMarkdown = '{"api_key":"quoted-secret-value"}';
+    live.terminalStatus = "finished";
+    live.tripleRestitution = {
+      handoff: { repository: "mcleland147/chantiers360", currentAccess: "authorized" },
+      productions: { repository: "mcleland147/chantiers360" },
+      handoffMarkdown: "handoff visible avant revocation",
+      manifestText: null,
+      productionRefs: [],
+    };
+    await db.update(effectAttempts).set({ resultJson: JSON.stringify(live), status: "COMPLETED" }).where(eq(effectAttempts.id, row.id));
+    await detachProjectLink(ready.seeded.pilotId, ready.seeded.projectId, ready.linkId);
+    vi.mocked(requireStudioSession).mockResolvedValue({
+      pilotId: ready.seeded.pilotId,
+      displayName: "owner",
+      sessionId: "sess",
+      authMode: "dev-test-login",
+    });
+    const response = await stopRoute(new Request("http://127.0.0.1/stop", { method: "POST" }), {
+      params: Promise.resolve({ projectId: ready.seeded.projectId, attemptId: prepared.attemptId }),
+    });
+    const body = await response.text();
+    expect(response.status).toBe(200);
+    expect(body).not.toContain("quoted-secret-value");
+    expect(body).not.toContain("handoff visible avant revocation");
+    expect(body).toContain("inaccessible");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
index 3a88c061..6a6866c1 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
@@ -58,6 +58,13 @@ describe("restitution format v1", () => {
     expect(frozen?.originalText).toBeNull();
     expect(frozen?.contentFingerprint).toMatch(/^[0-9a-f]{64}$/);
     expect(JSON.stringify(frozen)).not.toContain("super-secret-value");
+    const quoted = sdkOriginalFromAdapterText({
+      text: '{"api_key":"quoted-secret-value"}',
+      attemptId: "att_example",
+      mode: "SCRIPTED",
+    });
+    expect(quoted?.secretRestricted).toBe(true);
+    expect(JSON.stringify(quoted)).not.toContain("quoted-secret-value");
   });

   it("reports a missing handoff heading without inventing it", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
new file mode 100644
index 00000000..58cfa91a
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
@@ -0,0 +1,171 @@
+import { createHash } from "node:crypto";
+import { afterEach, describe, expect, it } from "vitest";
+import { evaluateRealQualificationGate } from "@/domains/execution/cursor-authority";
+import {
+  __resetScriptedCursorRunsForTests,
+  __setLiveSdkBoundaryForTests,
+  dispatchCursorRun,
+} from "@/domains/execution/cursor-sdk-adapter";
+
+const payload = "contrat intégral de qualification";
+const fingerprint = createHash("sha256").update(payload, "utf8").digest("hex");
+const previous = {
+  mode: process.env.SFIA_CURSOR_EFFECT_MODE,
+  sdk: process.env.SFIA_C5_QUALIFICATION_SDK,
+};
+
+afterEach(() => {
+  __resetScriptedCursorRunsForTests();
+  if (previous.mode === undefined) delete process.env.SFIA_CURSOR_EFFECT_MODE;
+  else process.env.SFIA_CURSOR_EFFECT_MODE = previous.mode;
+  if (previous.sdk === undefined) delete process.env.SFIA_C5_QUALIFICATION_SDK;
+  else process.env.SFIA_C5_QUALIFICATION_SDK = previous.sdk;
+});
+
+describe("C5 qualification gate", () => {
+  it("stays closed when only the provider mode is LIVE", () => {
+    const decision = evaluateRealQualificationGate({
+      env: { SFIA_CURSOR_EFFECT_MODE: "LIVE", STUDIO_LANE: "DEV" } as unknown as NodeJS.ProcessEnv,
+      projectId: "prj_qual",
+      repositoryFullName: "mcleland147/chantiers360",
+      workspaceCwd: "/tmp/unused",
+      restitutionFormatText: "format figé",
+      contractId: "ctr_new",
+      contractFingerprint: "fp",
+      frozen: null,
+      requireFrozen: false,
+    });
+    expect(decision.allowed).toBe(false);
+    expect(decision.reasons).toContain("QUALIFICATION_GATE_CLOSED");
+    expect(decision.reasons).toContain("CURSOR_IDENTITY_UNQUALIFIED");
+  });
+
+  it("refuses another repository, another project and a historical plan", () => {
+    const env = {
+      STUDIO_LANE: "DEV",
+      SFIA_C5_QUALIFICATION_GATE: "mcleland147/chantiers360",
+      SFIA_C5_QUALIFICATION_PROJECT_ID: "prj_qual",
+      SFIA_C5_CURSOR_IDENTITY: "cursor-identity",
+      SFIA_C5_QUALIFICATION_WORKSPACE: process.cwd(),
+    } as unknown as NodeJS.ProcessEnv;
+    const otherRepo = evaluateRealQualificationGate({
+      env,
+      projectId: "prj_qual",
+      repositoryFullName: "acme/docs-projet",
+      workspaceCwd: process.cwd(),
+      restitutionFormatText: "format figé",
+      contractId: "ctr_new",
+      contractFingerprint: "fp",
+      frozen: null,
+      requireFrozen: false,
+    });
+    expect(otherRepo.reasons).toContain("REPOSITORY_NOT_SANDBOX");
+    const otherProject = evaluateRealQualificationGate({
+      env,
+      projectId: "prj_other",
+      repositoryFullName: "mcleland147/chantiers360",
+      workspaceCwd: process.cwd(),
+      restitutionFormatText: "format figé",
+      contractId: "ctr_new",
+      contractFingerprint: "fp",
+      frozen: null,
+      requireFrozen: false,
+    });
+    expect(otherProject.reasons).toContain("QUALIFICATION_PROJECT_MISMATCH");
+    const historical = evaluateRealQualificationGate({
+      env,
+      projectId: "prj_qual",
+      repositoryFullName: "mcleland147/chantiers360",
+      workspaceCwd: process.cwd(),
+      restitutionFormatText: null,
+      contractId: "ctr_old",
+      contractFingerprint: "fp",
+      frozen: null,
+      requireFrozen: true,
+    });
+    expect(historical.allowed).toBe(false);
+    expect(historical.reasons).toContain("RESTITUTION_FORMAT_NOT_FROZEN");
+    expect(historical.reasons).toContain("QUALIFICATION_GATE_NOT_FROZEN");
+  });
+
+  it("does not call the provider when the gate flag is absent", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    let calls = 0;
+    __setLiveSdkBoundaryForTests({
+      send: async () => {
+        calls += 1;
+        return { agentId: "a", runId: "r", terminalStatus: null, resultText: null };
+      },
+    });
+    await expect(
+      dispatchCursorRun(
+        {
+          attemptId: "att_closed",
+          instructionText: "instruction",
+          transmissionText: payload,
+          transmissionFingerprint: fingerprint,
+          instructionFingerprint: "fp",
+          workspaceCwd: "/tmp/unused",
+          idempotencyKey: "att_closed",
+        },
+        "LIVE",
+      ),
+    ).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
+    expect(calls).toBe(0);
+  });
+
+  it("reaches the substituted provider once when the service has authorized the effect", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    delete process.env.SFIA_C5_QUALIFICATION_SDK;
+    let calls = 0;
+    let seen = "";
+    __setLiveSdkBoundaryForTests({
+      send: async (input) => {
+        calls += 1;
+        seen = input.payload;
+        return { agentId: "agent-qual", runId: "run-qual", terminalStatus: "finished", resultText: null };
+      },
+    });
+    const sent = await dispatchCursorRun(
+      {
+        attemptId: "att_open",
+        instructionText: "instruction seule",
+        transmissionText: payload,
+        transmissionFingerprint: fingerprint,
+        instructionFingerprint: "fp",
+        workspaceCwd: "/tmp/unused",
+        idempotencyKey: "att_open",
+        realEffectAuthorized: true,
+      },
+      "LIVE",
+    );
+    expect(calls).toBe(1);
+    expect(seen).toBe(payload);
+    expect(seen).not.toBe("instruction seule");
+    expect(sent.provenance).toBe("SUBSTITUTE");
+    expect(sent.limits).toContain("LIVE_PATH_SUBSTITUTED");
+    expect(sent.limits).not.toContain("LIVE_SDK");
+    expect(sent.runId).toBe("run-qual");
+  });
+
+  it("refuses an authorized live send when the SDK is not armed and no substitute is installed", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    delete process.env.SFIA_C5_QUALIFICATION_SDK;
+    __setLiveSdkBoundaryForTests(null);
+    await expect(
+      dispatchCursorRun(
+        {
+          attemptId: "att_unarmed",
+          instructionText: "instruction",
+          transmissionText: payload,
+          transmissionFingerprint: fingerprint,
+          instructionFingerprint: "fp",
+          workspaceCwd: "/tmp/unused",
+          idempotencyKey: "att_unarmed",
+          realEffectAuthorized: true,
+        },
+        "LIVE",
+      ),
+    ).rejects.toThrow(/LIVE_SDK_NOT_ARMED/);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
index fa0b2bfe..09ae9061 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
@@ -2,7 +2,7 @@ import { describe, expect, it } from "vitest";
 import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
 import { buildCursorGitMandateFromScope } from "@/domains/execution/cursor-git-option-a";
 import { evaluateContractReadiness, projectIntegralContract } from "@/domains/execution/technical-contract";
-import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
+import { inspectedRestitutionFormat, restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
 import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import {
   applyCommonRestitution,
@@ -246,7 +246,8 @@ describe("C1 restitution obligations", () => {
       interventionId: null,
       body: enriched,
     });
-    expect(projected).toContain(frozen);
+    expect(projected).toContain(inspectedRestitutionFormat(frozen));
+    expect(inspectedRestitutionFormat(null)).toContain("non figé");
     const historical = {
       ...enriched,
       acceptance: {

```
