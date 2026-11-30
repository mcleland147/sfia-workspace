# Review Pack — C3 — Supervision et contrôle de la tentative

- Date : 2026-11-30 12:23 CET
- Cycle : 08 Delivery projet
- Profil : Critical
- Typologie : INC
- Gouvernance : D3
- Environnement : DEV SCRIPTED
- Review Pack : FULL
- Review Handoff : required / publish-in-cycle

## Git Truth

Entrée :

- Dépôt : mcleland147/sfia-workspace
- Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
- Branche : sfia/next-ml5-integrated-delivery-20261123
- HEAD : c18bb350a18596dbc6764b7dc376f02970b393f2
- Tree : 05cbfecc9cd53313d636eb7cf37c136186b242ed
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire non modifiée : docs/next-openai-studio-convergence-20261126 à 9d08db3c5f3ab3d3adce1260704816fe88ddcd88
- Handoff C2 : 6da9d923aeb6448ab03747f8431f7319d9ea50c4
- Blob C2 : 28faa4ec846b8b545e2e84fa59ca7ada761bc6f0

Sortie :

- HEAD : a421d2fd44cf6167f7fc4732915ea31ee26a7f40
- Parent intermédiaire : e94cf1fa5d2ee716db31da4a0421f7c93db34458
- Tree : a2f17986f2cead2e83ddf551f42e910cb94a2037
- Distant vérifié sur la branche produit
- Avance : c18bb350..a421d2fd, fast-forward
- Aucune PR ouverte
- CI NOT RUN — BY MANDATE
- Le handoff intermédiaire 746b3674 est remplacé par ce pack.

## GO Morris

Construction C3, tests DEV SCRIPTED, commit et push, runtime DEV, Review Handoff. Aucun GO Cursor LIVE, Nora LIVE, C4 ou C5.

## Sources

SFIA v2.6 sur main. Conception v0.12 blob fc1588fbe4b70afa36521cf45ef0f3f6dc420990 et suivi ML5 blob 8179cf192032f78bfa7aec64344b7195c7ce7a33 identifiés sur la branche documentaire, non lus section par section et non modifiés. Propriétaires produit à c18bb350. SDK installé @cursor/sdk 1.4.2. Frames 12.04e, 12.06b, 12.06c, 12.06d et 12.07c non retranscrites : la comparaison graphique exhaustive est reportée en RECETTE intégrée.

## Qualification SDK 1.4.2

Déjà établi en C2 : Agent.create, Agent.send, idempotencyKey optionnel, Agent.resume. Pour l'observation, les types exposent Agent.getRun, run.status, run.cancel, run.stream et run.wait. Le README ne documente pas une survie du processus ni un pourcentage d'avancement. Aucun appel LIVE d'observation, de réconciliation ou de STOP.

## Résultat construit

Le superviseur existant observe les tentatives SCRIPTED non terminales. Il ne s'arrête plus après 800 ticks. Une erreur déclenche un backoff et un fait d'indisponibilité, sans déclarer la fin. Le navigateur recharge l'état par GET. Il ne poste plus /reconcile de lui-même. Réconcilier reste une action explicite et n'envoie pas le contrat.

Le payload intégral et transmissionFingerprint sont écrits avant l'appel à l'adaptateur. Une tentative AUTHORIZED SCRIPTED, avec décision Oui et sans effet possible, peut être reprise au démarrage : même tentative, mêmes contrôles. Une tentative LIVE historique n'est pas contactée. Un run SCRIPTED tenu seulement en mémoire n'est pas restauré après perte du processus.

La demande STOP est persistée sous verrou avant l'appel. Un second STOP concurrent ne rappelle pas le fournisseur. Une fin déjà observée n'est pas écrasée. Sans run en cours, l'arrêt n'est pas confirmé. persistCursorOwnedResult fusionne le snapshot entrant avec la ligne verrouillée : un snapshot tardif ne retire ni le payload, ni le STOP, ni un terminal déjà établi.

La liste des contrats expose currentApplicability. Travail et Exécution ne proposent pas une nouvelle réalisation lorsque cette applicabilité est fausse. La situation affichée vient des faits, pas d'un exemple de maquette.

## Preuves

- tests/unit/ml5-attempt-observation.test.ts : poursuite au-delà de 50 minutes simulées, fusion qui conserve payload et STOP, STOP non confirmé sans run, STOP LIVE refusé.
- tests/integration/ml5-attempt-supervision.pg.test.ts : deux STOP et une observation d'indisponibilité en parallèle sur la même ligne PostgreSQL. Le payload et stopRequestedAt restent. Un snapshot tardif est refusé ou fusionné sans les retirer.
- Rejoués et verts : transmission intégrale, destination C1, dispatch PostgreSQL, autorité, fencing, continuité, C21, superviseur C13, invariants, C9, C12.
- TypeScript : aucun diagnostic nouveau dans les fichiers C3. Les 16 diagnostics hors périmètre restent.
- Build Next réussi. Build DEV : JAhfpaWu7U3Zu_CZMEE2i. URL : http://127.0.0.1:3100. RECETTE 3200, processus 68594, inchangée.
- Schéma 031 inchangé. SDK 1.4.2 inchangé.

## Réserves

- Observation, réconciliation et STOP LIVE non prouvés.
- Un run SCRIPTED en mémoire disparaît avec le processus. L'identité PostgreSQL reste. Aucune association par ressemblance.
- La rétention d'historique est bornée aux 40 derniers faits. Les champs déterminants du payload et du STOP ne sont pas retirés par cette borne.
- Permission d'écriture Cursor, confinement SDK, idempotence réelle et plafond de taille restent ouverts avant C5.
- Comparaison graphique Figma/runtime reportée à la RECETTE intégrée.
- Les 16 diagnostics TypeScript hors périmètre et les réserves du lot 1 restent ouverts.
- T-05 et T-06 ne sont pas REAL PROVEN.
- C4 et C5 ne sont pas autorisés.
- Les sections 5.10 à 5.16 et le suivi 7.6 de la branche documentaire n'ont pas été relus dans ce cycle. Les faits à y reporter sont ceux de ce pack.

## Verdict du pack

C3 — CURSOR SUPERVISION AND ATTEMPT CONTROL IMPLEMENTED — DEV READY FOR CRITICAL REVIEW WITH DOCUMENTED RESERVES.

C1 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. C2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. C4 NON AUTORISÉ. C5 NON AUTORISÉ. LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Diff c18bb350..a421d2fd

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 44e32007..af448490 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1644,3 +1644,7 @@ Le payload est construit après le claim, depuis la ligne fraîche du contrat. `
 `dispatchCursorRun` refuse tout mode autre que SCRIPTED/SCRIPTED avant l'import du SDK. Le SDK 1.4.2 expose `Agent.create`, `Agent.send(message, { idempotencyKey })` et `Agent.resume`. Aucun plafond de taille du message n'est documenté dans le paquet installé. Aucune idempotence réelle n'est déduite du double envoi SCRIPTED. Aucun appel LIVE n'a été effectué.

 Le mandat Git de restitution n'est plus nul seulement parce que la branche et le SHA sont absents. Le préflight d'une branche n'est exécuté que lorsqu'une branche est imposée. La comparaison graphique reste une réserve de RECETTE.
+
+## 18.14.13. C3 — observation durable sans second envoi
+
+`cursor-live-supervisor` reste le seul observateur. `MAX_TICKS` n'interrompt plus la surveillance. Le backoff espace les tentatives après une erreur, sans déclarer la réalisation terminée. `mergeAttemptProjection` conserve le payload, l'empreinte, la demande STOP et l'historique lorsqu'une écriture plus tardive arrive. `stopCursorRun` et `observeLiveCursorRun` refusent le mode LIVE avant tout import utile du SDK. Le SDK 1.4.2 expose `Agent.getRun`, `run.status`, `run.cancel` et `run.stream`. Aucun de ces appels n'a été exécuté en LIVE. Un run SCRIPTED tenu en mémoire n'est pas restauré après la perte du processus.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index ee9443ac..4c0092bf 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -797,3 +797,9 @@ Une réalisation Cursor emporte trois obligations de restitution au format v1 :
 **Constat de construction du 30 novembre 2026, sur la branche produit.** Il n'ouvre pas la branche documentaire.

 Le Pilote inspecte le contrat, confirme Oui, et Studio transmet ce contrat. Le texte transmis ajoute seulement l'identité de la tentative, le mode, le workspace et la décision. Ces métadonnées ne changent pas la mission. Le navigateur n'est pas propriétaire du lancement : fermer la page après l'enregistrement du Oui ne crée pas un second envoi et n'annule pas l'autorisation. Un échec de transmission laisse l'autorisation enregistrée et ne présente pas une prise en charge Cursor. Le mode de qualification n'est pas une exécution réelle. Un contrat incomplet ou dont le dépôt n'est plus applicable n'est pas proposé à l'exécution, dans Travail comme dans Exécution. Le serveur reste le contrôle opposable.
+
+## 19.11. Complément C3 — suivre la même tentative
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Le Pilote retrouve la tentative après avoir quitté l'écran. Studio continue d'observer sans le navigateur. L'état affiché distingue l'autorisation, la transmission, la prise en charge, l'indisponibilité de l'observation, l'arrêt demandé et l'arrêt confirmé. Une fin de run n'est pas une conformité. Une demande d'arrêt est enregistrée avant l'appel, et elle n'efface pas les faits déjà acquis. Réconcilier ne renvoie pas le contrat.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index ee58e30a..394dbfc3 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -177,3 +177,7 @@ La restitution Git d'une réalisation Cursor vise le dépôt autorisé du projet
 ## 8. Fait C2 du 30 novembre 2026

 T-03 est qualifié pour le contrat intégral remis à l'adaptateur SCRIPTED. Il n'est pas qualifié pour une réception SDK LIVE. T-05 et T-06 ne sont pas qualifiés. CA-04, CA-05, CA-06, CA-09 et CA-10 sont couverts pour le parcours SCRIPTED de transmission et de lancement, avec les réserves de supervision, de collecte et de LIVE. La conformité ML5 n'est pas déclarée.
+
+## 9. Fait C3 du 30 novembre 2026
+
+T-04, T-05 et T-06 sont exercés en SCRIPTED pour la supervision, le STOP et la réconciliation sans nouvel envoi. Ils ne sont pas REAL PROVEN. CA-05, CA-09 et CA-10 couvrent ce parcours de contrôle. La collecte C4 et la qualification LIVE C5 restent hors cycle. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 5f072df2..9ab02eec 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -6014,3 +6014,14 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Réserve** : réception SDK LIVE non prouvée. Collecte et supervision hors cycle. Comparaison graphique exhaustive reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
 - **Statut** : SHA et build consignés dans le Review Pack · C3 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED

+## DELIV-2026-11-30-ML5-C3-SUPERVISION
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Critical · lot 2 · C3
+- **Base** : `c18bb350a18596dbc6764b7dc376f02970b393f2`
+- **Nature** : Studio observe la même tentative sans le navigateur, persiste le payload avant l'envoi, enregistre le STOP avant l'appel, et ne déclare ni fin ni arrêt sans observation. LIVE reste refusé.
+- **Schéma** : 031 inchangé · aucune migration · SDK 1.4.2 inchangé
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Réserve** : observation SDK LIVE non prouvée. Run SCRIPTED non restauré après perte du processus. Collecte C4 et qualification C5 hors cycle. Comparaison graphique reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
+- **Statut** : SHA et build consignés dans le Review Pack · C4 NON AUTORISÉ · C5 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index ab49773f..eaec0083 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -201,3 +201,13 @@ Le SDK installé est `@cursor/sdk` 1.4.2. `Agent.send` accepte une chaîne et un

 La collecte des trois restitutions, la supervision longue et la qualification LIVE restent hors de ce cycle.

+## C3 — supervision de la même tentative (2026-11-30)
+
+Le superviseur existant observe sans nouvel envoi. Il ne s'arrête plus au bout de 800 ticks. Une réalisation non terminale reste surveillée. Une erreur d'observation est enregistrée comme indisponibilité, pas comme une fin. Le navigateur consulte l'état. Il ne poste plus `/reconcile` de lui-même. L'action Réconcilier reste explicite.
+
+Le texte transmis et `transmissionFingerprint` sont persistés avant l'appel à l'adaptateur. Une tentative AUTHORIZED SCRIPTED sans effet possible peut être reprise au démarrage, la même tentative, après les contrôles déjà opposables. Une tentative LIVE historique n'est pas contactée.
+
+La demande STOP est écrite avant l'appel. Un second STOP ne rappelle pas le fournisseur. Une fin déjà observée n'est pas écrasée. Sans run SCRIPTED en cours, l'arrêt n'est pas déclaré confirmé. L'appel LIVE d'observation et de STOP est refusé.
+
+Les faits significatifs sont ajoutés à la projection de la tentative, avec une clé de déduplication, une provenance et un horodatage d'observation. Un tick n'est pas une activité métier. La liste des contrats expose l'applicabilité courante du dépôt. Le statut READY historique ne suffit pas.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 0b5794ca..f7934458 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -627,3 +627,25 @@ Addendum append-only. Les 99 lignes du registre conservent leur statut publié,
 | C2-14 | TENU | `contractLaunchBlocked` et contrôle serveur | obligations ou dépôt absents | — | — |
 | C2-15 | TENU | `authorizationOutcome` | états distincts, plus de `simulated: true` | Comparaison graphique reportée. | RECETTE |
 | C2-16 | HORS CYCLE | interfaces existantes conservées | non requalifiées | C3, C4, C5 non autorisés. | GO distinct |
+
+## 13. Addendum — C3, 30 novembre 2026
+
+Addendum append-only. Les 99 lignes conservent leur statut publié. C3 ne déclare pas la conformité ML5. Les réserves du lot 1 restent ouvertes.
+
+| Exigence | Statut | Propriétaire | Preuve | Réserve | Sortie |
+|---|---|---|---|---|---|
+| C3-01 | OBSERVÉ | SDK 1.4.2 | `Agent.getRun`, `run.cancel`, `run.status` | Aucun appel LIVE. | C5 |
+| C3-02 | TENU | `cursor-live-supervisor` | le navigateur ne poste plus reconcile | Le superviseur est en processus. | — |
+| C3-03 | TENU | `supervisorKeepsWatching` | horloge 50 min, pas d'arrêt | Pas d'attente réelle de 40 min. | — |
+| C3-04 | TENU | `mergeAttemptProjection` | déduplication et conservation | Rétention bornée aux 40 derniers faits. | — |
+| C3-05 | TENU | `attemptSituation` | libellés issus des faits | Pas de conformité D8. | C4 |
+| C3-06 | PARTIEL | faits d'observation | pas de regex métier | Pas de catalogue spécialisé de blocages. | C4 si un fait nouveau l'exige |
+| C3-07 | TENU | `requestStopCursorExecution` | persistance avant appel, second STOP sans rappel | Confirmation LIVE non prouvée. | C5 |
+| C3-08 | TENU | `mergeLockedProjection`, `persistCursorOwnedResult` | `ml5-attempt-supervision.pg.test.ts` | Un snapshot tardif ne retire pas le payload ni le STOP. | — |
+| C3-09 | TENU | reconcile | pas de second envoi, LIVE refusé | Run non identifié reste explicite. | C5 |
+| C3-10 | TENU | persistance avant `dispatchCursorRun` | empreinte durable | Pas de garantie fournisseur exactly-once. | C5 |
+| C3-11 | TENU | `resumeAuthorizedAttemptsWithoutEffect` | même tentative, SCRIPTED seulement | Un run mémoire perdu n'est pas restauré. | C5 |
+| C3-12 | TENU | `currentApplicability` | liste des contrats | — | — |
+| C3-13 | TENU | surface d'exécution | situation et historique | Comparaison graphique reportée. | RECETTE |
+| C3-14 | HORS CYCLE | restitutions existantes | non requalifiées | C4 non autorisé. | GO distinct |
+| C3-15 | TENU | garde LIVE sur observation et STOP | tests de refus | Écriture Cursor, confinement, taille, idempotence réelle. | C5 |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
index 1afb0f42..4a447a5b 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
@@ -8,6 +8,8 @@ import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contr
 import {
   applyCommonRestitution,
   resolveAuthorizedRestitutionDestination,
+  restitutionAuthorityGap,
+  restitutionBlockedReasons,
 } from "@/domains/execution/restitution-obligations";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { requireStudioSession } from "@/domains/identity/session";
@@ -24,17 +26,31 @@ export async function GET(req: Request, ctx: { params: Promise<{ projectId: stri
       projectId,
       contractKey,
     });
-    return NextResponse.json({
-      contracts: items.map((item) => ({
-        ...item,
-        qualificationRef: qualificationInspectionRef({
-          contractId: item.id,
-          version: item.version,
-          fingerprint: item.fingerprint,
-          readiness: item.readiness,
-        }),
-      })),
-    });
+    const contracts = await Promise.all(
+      items.map(async (item) => {
+        const blocked = restitutionBlockedReasons(item.body);
+        const gap = await restitutionAuthorityGap({
+          pilotId: session.pilotId,
+          projectId,
+          body: item.body,
+        });
+        const reason = gap ?? blocked[0] ?? null;
+        return {
+          ...item,
+          qualificationRef: qualificationInspectionRef({
+            contractId: item.id,
+            version: item.version,
+            fingerprint: item.fingerprint,
+            readiness: item.readiness,
+          }),
+          currentApplicability: {
+            applicable: item.status === "READY" && !reason,
+            reason,
+          },
+        };
+      }),
+    );
+    return NextResponse.json({ contracts });
   } catch (e) {
     const mapped = studioErrorResponse(e);
     return NextResponse.json(mapped.body, { status: mapped.status });
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 15d85822..0f4f1f02 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -11,6 +11,7 @@ import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
 import {
   attemptActivityLabel,
+  attemptSituation,
   attemptStatusLabel,
   attemptTone,
   authorizationOutcome,
@@ -43,6 +44,11 @@ type AttemptRow = {
     runId?: string | null;
     limits?: string[];
     restitutionHandoffId?: string | null;
+    stopRequestedAt?: string | null;
+    stopObservedAt?: string | null;
+    sendRequestedAt?: string | null;
+    observationState?: string | null;
+    observations?: Array<{ key: string; summary: string; source: string }>;
   };
   plan: {
     contractId: string;
@@ -77,6 +83,7 @@ type ContractRow = {
     gitScope?: ContractViewerModel["gitScope"];
   };
   readiness?: { blockedReasons?: string[] } | null;
+  currentApplicability?: { applicable: boolean; reason: string | null } | null;
   supersedesContractId?: string | null;
   createdAt?: string;
 };
@@ -238,29 +245,17 @@ export function CursorRealizationSurface(props: {
     }
   }, [mode, attempts]);

-  /** E05 — poll DISPATCHED attempts beyond ACK; reconcile is observational, not a second dispatch. */
+  /** Consultation only. The server supervisor owns observation. */
   useEffect(() => {
-    const dispatched = attempts.filter(
-      (a) => a.status === "DISPATCHED" && !a.live.terminalStatus,
+    const open = attempts.some(
+      (attempt) => attempt.status === "DISPATCHED" || attempt.status === "AUTHORIZED",
     );
-    if (dispatched.length === 0) return;
-    let ticks = 0;
+    if (!open) return;
     const id = window.setInterval(() => {
-      ticks += 1;
       void reload();
-      if (ticks % 5 === 0) {
-        for (const a of dispatched.slice(0, 3)) {
-          void fetch(
-            `/api/projects/${props.projectId}/realization/attempts/${a.attemptId}/reconcile`,
-            { method: "POST" },
-          ).catch(() => {
-            /* observational */
-          });
-        }
-      }
     }, 3000);
     return () => window.clearInterval(id);
-  }, [attempts, props.projectId, reload]);
+  }, [attempts, reload]);

   async function reconcileAttempt(attemptId: string) {
     setBusy(true);
@@ -674,6 +669,7 @@ export function CursorRealizationSurface(props: {
     selectedContract.status === "READY" &&
     !selectedIsHistorical &&
     !launchBlock &&
+    selectedContract.currentApplicability?.applicable !== false &&
     !attempts.some(
       (attempt) =>
         attempt.plan.contractId === selectedContract.id &&
@@ -1358,10 +1354,22 @@ export function CursorRealizationSurface(props: {
                     <h4 className="fig-cv-title" style={{ fontSize: 16 }}>
                       Ce qui a été constaté
                     </h4>
-                    <p className="fig-cv-meta">
-                      Une demande d&apos;arrêt ne prouve pas l&apos;arrêt. Une activité observée ne prouve pas la conformité.
+                    <p className="fig-cv-meta" data-testid="attempt-situation">
+                      {attemptSituation({
+                        status: focusAttempt.status,
+                        mode: focusAttempt.plan.effectProviderMode,
+                        stopRequestedAt: focusAttempt.live.stopRequestedAt,
+                        stopObservedAt: focusAttempt.live.stopObservedAt,
+                        terminalStatus: focusAttempt.live.terminalStatus,
+                        runId: focusAttempt.live.runId,
+                        sendRequestedAt: focusAttempt.live.sendRequestedAt,
+                        observationState: focusAttempt.live.observationState,
+                      })}
                     </p>
                     <ul className="fig-exec-live-events">
+                      {(focusAttempt.live.observations ?? []).slice(-6).map((item) => (
+                        <li key={item.key}>{item.summary}</li>
+                      ))}
                       <li>
                         Dernière activité :{" "}
                         {attemptActivityLabel(
@@ -1389,9 +1397,7 @@ export function CursorRealizationSurface(props: {
                   </section>
                 )}
                 <div className="fig-exec-filters" style={{ marginTop: 12 }}>
-                  {focusAttempt.status === "COMPLETED" ||
-                  focusAttempt.status === "FAILED" ||
-                  focusAttempt.status === "AMBIGUOUS" ? (
+                  {focusAttempt.status === "COMPLETED" || focusAttempt.status === "FAILED" ? (
                     <button
                       type="button"
                       className="btn secondary"
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index f931963c..e3985f5e 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -92,6 +92,48 @@ export function contractStatusLabel(status: string | null | undefined): string {
   return CONTRACT_STATUS[status] ?? "État à confirmer";
 }

+export function attemptSituation(input: {
+  status?: string | null;
+  mode?: string | null;
+  stopRequestedAt?: string | null;
+  stopObservedAt?: string | null;
+  terminalStatus?: string | null;
+  runId?: string | null;
+  sendRequestedAt?: string | null;
+  observationState?: string | null;
+}): string {
+  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
+    return "L'arrêt est confirmé pour cette tentative. Les effets déjà produits sont conservés.";
+  }
+  if (input.stopRequestedAt && !input.stopObservedAt) {
+    return "L'arrêt est demandé. Sa confirmation n'est pas encore observée.";
+  }
+  if (input.observationState === "unavailable" || input.observationState === "suspended") {
+    return "L'observation est indisponible. Cela n'établit ni la fin ni l'absence d'effet.";
+  }
+  if (input.status === "AMBIGUOUS" || input.terminalStatus === "unknown") {
+    return "L'état est à confirmer. Aucun nouvel envoi n'est lancé.";
+  }
+  if (input.terminalStatus === "finished" || input.status === "COMPLETED") {
+    return "La fin du run est observée. Elle ne prouve ni la réception des restitutions ni la conformité.";
+  }
+  if (input.terminalStatus === "error" || input.status === "FAILED") {
+    return "Un échec est établi. Les effets partiels restent conservés.";
+  }
+  if (input.runId) {
+    return input.mode === "SCRIPTED"
+      ? "La prise en charge est observée dans le mode de qualification. Ce n'est pas une exécution Cursor réelle."
+      : "La prise en charge est observée.";
+  }
+  if (input.sendRequestedAt) {
+    return "La transmission a été demandée. La prise en charge n'est pas encore observée.";
+  }
+  if (input.status === "AUTHORIZED") {
+    return "L'autorisation est enregistrée. La transmission n'est pas encore établie.";
+  }
+  return "La situation est celle des faits déjà enregistrés.";
+}
+
 export function attemptStatusLabel(status: string | null | undefined): string {
   if (!status) return "État non indiqué";
   return ATTEMPT_STATUS[status] ?? "État à confirmer";
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
new file mode 100644
index 00000000..d1ea8795
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -0,0 +1,102 @@
+/**
+ * Durable observation facts for one Cursor attempt.
+ * A tick, a heartbeat, or an unqualified delta is not a business activity.
+ */
+
+import type { CursorLiveProjection } from "./types";
+
+export type AttemptObservation = {
+  key: string;
+  kind:
+    | "transmission"
+    | "takeover"
+    | "activity"
+    | "blockage"
+    | "observation_gap"
+    | "stop_requested"
+    | "stop_unconfirmed"
+    | "stop_confirmed"
+    | "natural_end"
+    | "failure";
+  source: "STUDIO" | "SDK" | "CURSOR_DECLARATION";
+  observedAt: string;
+  occurredAt?: string | null;
+  summary: string;
+  mode: "SCRIPTED" | "LIVE";
+};
+
+const MAX_OBSERVATIONS = 40;
+
+export function supervisorKeepsWatching(input: {
+  elapsedMs: number;
+  realizationTerminal: boolean;
+}): boolean {
+  if (input.realizationTerminal) return false;
+  return true;
+}
+
+export function mergeAttemptProjection(
+  previous: CursorLiveProjection,
+  patch: Partial<CursorLiveProjection>,
+): CursorLiveProjection {
+  const prior = previous.observations ?? [];
+  const incoming = patch.observations ?? [];
+  const seen = new Set(prior.map((item) => item.key));
+  const observations = [...prior];
+  for (const item of incoming) {
+    if (seen.has(item.key)) continue;
+    seen.add(item.key);
+    observations.push(item);
+  }
+  const trimmed = observations.slice(-MAX_OBSERVATIONS);
+  return {
+    ...previous,
+    ...patch,
+    transmissionText: patch.transmissionText ?? previous.transmissionText,
+    transmissionFingerprint: patch.transmissionFingerprint ?? previous.transmissionFingerprint,
+    stopRequestedAt: patch.stopRequestedAt ?? previous.stopRequestedAt,
+    observations: trimmed,
+  };
+}
+
+export function attemptSituation(input: {
+  status?: string | null;
+  mode?: string | null;
+  stopRequestedAt?: string | null;
+  stopObservedAt?: string | null;
+  terminalStatus?: string | null;
+  runId?: string | null;
+  sendRequestedAt?: string | null;
+  observationState?: string | null;
+}): string {
+  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
+    return "L'arrêt est confirmé pour cette tentative. Les effets déjà produits sont conservés.";
+  }
+  if (input.stopRequestedAt && !input.stopObservedAt) {
+    return "L'arrêt est demandé. Sa confirmation n'est pas encore observée.";
+  }
+  if (input.observationState === "unavailable" || input.observationState === "suspended") {
+    return "L'observation est indisponible. Cela n'établit ni la fin ni l'absence d'effet.";
+  }
+  if (input.status === "AMBIGUOUS" || input.terminalStatus === "unknown") {
+    return "L'état est à confirmer. Aucun nouvel envoi n'est lancé.";
+  }
+  if (input.terminalStatus === "finished" || input.status === "COMPLETED") {
+    return "La fin du run est observée. Elle ne prouve ni la réception des restitutions ni la conformité.";
+  }
+  if (input.terminalStatus === "error" || input.status === "FAILED") {
+    return "Un échec est établi. Les effets partiels restent conservés.";
+  }
+  if (input.runId) {
+    return input.mode === "SCRIPTED"
+      ? "La prise en charge est observée dans le mode de qualification. Ce n'est pas une exécution Cursor réelle."
+      : "La prise en charge est observée.";
+  }
+  if (input.sendRequestedAt) {
+    return "La transmission a été demandée. La prise en charge n'est pas encore observée.";
+  }
+  if (input.status === "AUTHORIZED") {
+    return "L'autorisation est enregistrée. La transmission n'est pas encore établie.";
+  }
+  return "La situation est celle des faits déjà enregistrés.";
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index abf988c2..e383dc6a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -5,7 +5,7 @@ import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
 import { assertCurrentCursorAuthority } from "./cursor-authority";
-import { claimCursorAttempt, persistCursorOwnedResult } from "./cursor-claim";
+import { claimCursorAttempt, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
 import {
   dispatchCursorRun,
   resolveCursorAdapterMode,
@@ -13,6 +13,7 @@ import {
 } from "./cursor-sdk-adapter";
 import { isClaimActive, readClaim } from "./claim-lease";
 import { continuityTestHooks } from "./realization-continuity";
+import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
 import { instructionFingerprint, transmissionFingerprint } from "./technical-contract-fingerprint";
 import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "./technical-contract";
 import { resolveCursorWorkspace } from "./workspace-resolver";
@@ -37,6 +38,41 @@ function parseLive(resultJson: string | null | undefined): CursorLiveProjection
   }
 }

+async function mergeLockedProjection(
+  attemptId: string,
+  patch: Partial<CursorLiveProjection>,
+  options?: { status?: string; skipIfTerminal?: boolean },
+): Promise<{ status: string; live: CursorLiveProjection } | null> {
+  return db.transaction(async (tx) => {
+    const row = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, attemptId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!row) return null;
+    if (
+      options?.skipIfTerminal &&
+      (row.status === "COMPLETED" || row.status === "FAILED")
+    ) {
+      return { status: row.status, live: parseLive(row.resultJson) };
+    }
+    const live = mergeAttemptProjection(parseLive(row.resultJson), patch);
+    const status = options?.status ?? row.status;
+    await tx
+      .update(effectAttempts)
+      .set({
+        resultJson: JSON.stringify(live),
+        status,
+        updatedAt: new Date(),
+      })
+      .where(eq(effectAttempts.id, attemptId));
+    return { status, live };
+  });
+}
+
 const PREPARED_RELEASED_WITHOUT_DECISION = "PREPARED_RELEASED_WITHOUT_DECISION";

 async function retirePreparedAttempt(
@@ -1094,6 +1130,20 @@ export async function dispatchCursorExecution(input: {
       qualificationRef: plan.qualificationRef ?? null,
     });
     transmissionFp = transmissionFingerprint(transmissionText);
+    const freshLive = parseLive(freshAttempt?.resultJson);
+    await persistCursorOwnedResult({
+      attemptId: row.id,
+      claimToken,
+      resultJson: JSON.stringify(
+        mergeAttemptProjection(freshLive, {
+          transmissionText,
+          transmissionFingerprint: transmissionFp,
+          sendRequestedAt,
+        }),
+      ),
+      status: "DISPATCHED",
+      release: false,
+    });
   } catch (mandateErr) {
     const failLive: CursorLiveProjection = {
       terminalStatus: "error",
@@ -1252,58 +1302,149 @@ export async function requestStopCursorExecution(input: {
       .limit(1)
   )[0];
   if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
-  const live = parseLive(row.resultJson);
-  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
+  const requestedAt = new Date().toISOString();
+  const decision = await db.transaction(async (tx) => {
+    const locked = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, row.id))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!locked) throw new StudioError("NOT_FOUND", "Tentative introuvable");
+    const current = parseLive(locked.resultJson);
+    const currentPlan = JSON.parse(locked.planJson) as CursorExecutionPlan;
+    if (current.terminalStatus === "finished" || current.terminalStatus === "cancelled") {
+      return { kind: "end" as const, status: locked.status, live: current, plan: currentPlan };
+    }
+    if (current.stopRequestedAt) {
+      return { kind: "already" as const, status: locked.status, live: current, plan: currentPlan };
+    }
+    const requested: AttemptObservation = {
+      key: `stop-requested:${locked.id}`,
+      kind: "stop_requested",
+      source: "STUDIO",
+      observedAt: requestedAt,
+      summary: "Le Pilote a demandé l'arrêt de cette tentative.",
+      mode: currentPlan.effectProviderMode,
+    };
+    const persisted = mergeAttemptProjection(current, {
+      stopRequestedAt: requestedAt,
+      observations: [requested],
+    });
+    await tx
+      .update(effectAttempts)
+      .set({ resultJson: JSON.stringify(persisted), updatedAt: new Date() })
+      .where(eq(effectAttempts.id, locked.id));
+    return { kind: "call" as const, status: locked.status, live: persisted, plan: currentPlan };
+  });
+  const live = decision.live;
+  const plan = decision.plan;
+  if (decision.kind === "end") {
+    return {
+      attemptId: row.id,
+      status: decision.status,
+      live,
+      limits: [...(live.limits ?? []), "STOP_DOES_NOT_OVERRIDE_OBSERVED_END"],
+      stopRequested: true as const,
+      stopObserved: live.terminalStatus === "cancelled",
+    };
+  }
+  if (decision.kind === "already") {
+    return {
+      attemptId: row.id,
+      status: decision.status,
+      live,
+      limits: [...(live.limits ?? []), "STOP_ALREADY_REQUESTED"],
+      stopRequested: true as const,
+      stopObserved: Boolean(live.stopObservedAt),
+    };
+  }
+  const resolvedMode = resolveCursorAdapterMode();
+  if (plan.effectProviderMode !== "SCRIPTED" || resolvedMode !== "SCRIPTED") {
+    return {
+      attemptId: row.id,
+      status: row.status,
+      live,
+      limits: ["CURSOR_LIVE_STOP_FORBIDDEN", "STOP_REQUEST_PERSISTED_BEFORE_CALL"],
+      stopRequested: true as const,
+      stopObserved: false,
+    };
+  }
   const stop = await stopCursorRun({
     attemptId: row.id,
     agentId: live.agentId ?? null,
     runId: live.runId ?? null,
     workspaceCwd: plan.workspaceCwd,
-    mode: plan.effectProviderMode,
+    mode: "SCRIPTED",
   });
-  const nextLive: CursorLiveProjection = {
-    ...live,
-    stopRequestedAt: stop.stopRequestedAt,
-    stopObservedAt: stop.stopObservedAt,
-    terminalStatus: stop.stopObservedAt
-      ? stop.terminalStatus ?? live.terminalStatus
-      : live.terminalStatus ?? "unknown",
+  const fresh = (
+    await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
+  )[0];
+  const freshLive = parseLive(fresh?.resultJson);
+  if (freshLive.terminalStatus === "finished") {
+    return {
+      attemptId: row.id,
+      status: fresh?.status ?? row.status,
+      live: freshLive,
+      limits: [...(freshLive.limits ?? []), "NATURAL_END_WINS"],
+      stopRequested: true as const,
+      stopObserved: false,
+    };
+  }
+  const confirmed = Boolean(stop.stopObservedAt && stop.terminalStatus === "cancelled");
+  const nextLive = mergeAttemptProjection(freshLive, {
+    stopRequestedAt: freshLive.stopRequestedAt ?? requestedAt,
+    stopObservedAt: confirmed ? stop.stopObservedAt : freshLive.stopObservedAt,
+    terminalStatus: confirmed ? "cancelled" : freshLive.terminalStatus ?? "unknown",
     limits: [
-      ...(live.limits ?? []),
+      ...(freshLive.limits ?? []),
       ...stop.limits,
-      stop.stopObservedAt ? "STOP_OBSERVED" : "STOP_REQUESTED_NOT_CONFIRMED",
+      confirmed ? "STOP_OBSERVED" : "STOP_REQUESTED_NOT_CONFIRMED",
     ],
-  };
-  // STOP requested ≠ STOP observed. If uncertain after possible effect → keep
-  // DISPATCHED/AMBIGUOUS; never invent cancelled without observation.
-  let nextStatus = row.status;
-  if (stop.stopObservedAt && stop.terminalStatus === "cancelled") {
-    nextStatus = "COMPLETED";
-  } else if (
-    !stop.stopObservedAt &&
-    (live.agentId || live.runId || live.sendRequestedAt) &&
-    row.status === "DISPATCHED"
-  ) {
-    nextLive.limits = [
-      ...(nextLive.limits ?? []),
-      "STOP_UNCERTAIN_AFTER_POSSIBLE_EFFECT — conserver DISPATCHED, pas de succès inventé",
-    ];
-  }
-  await db
-    .update(effectAttempts)
-    .set({
-      resultJson: JSON.stringify(nextLive),
-      status: nextStatus,
-      updatedAt: new Date(),
-    })
-    .where(eq(effectAttempts.id, row.id));
+    observations: confirmed
+      ? [
+          {
+            key: `stop-confirmed:${row.id}`,
+            kind: "stop_confirmed",
+            source: "STUDIO",
+            observedAt: stop.stopObservedAt ?? requestedAt,
+            summary: "L'arrêt est observé dans le mode de qualification. Les effets partiels sont conservés.",
+            mode: "SCRIPTED",
+          },
+        ]
+      : [
+          {
+            key: `stop-unconfirmed:${row.id}`,
+            kind: "stop_unconfirmed",
+            source: "STUDIO",
+            observedAt: requestedAt,
+            summary: "La demande d'arrêt est enregistrée. L'arrêt n'est pas confirmé.",
+            mode: "SCRIPTED",
+          },
+        ],
+  });
+  const nextStatus = confirmed ? "COMPLETED" : fresh?.status ?? row.status;
+  const stored = await mergeLockedProjection(
+    row.id,
+    {
+      stopRequestedAt: nextLive.stopRequestedAt,
+      stopObservedAt: nextLive.stopObservedAt,
+      terminalStatus: nextLive.terminalStatus,
+      limits: nextLive.limits,
+      observations: nextLive.observations,
+    },
+    { status: nextStatus },
+  );
+  const storedLive = stored?.live ?? nextLive;
   return {
     attemptId: row.id,
-    status: nextStatus,
-    live: nextLive,
-    limits: nextLive.limits ?? [],
+    status: stored?.status ?? nextStatus,
+    live: storedLive,
+    limits: storedLive.limits ?? [],
     stopRequested: true as const,
-    stopObserved: Boolean(stop.stopObservedAt),
+    stopObserved: confirmed,
   };
 }

@@ -1395,17 +1536,14 @@ export async function reconcileCursorExecution(input: {
           release: true,
         });
       } else {
-        await db
-          .update(effectAttempts)
-          .set({
-            status: "COMPLETED",
-            resultJson: JSON.stringify({
-              ...nextLive,
-              reportMarkdown: advanced.resultText,
-            }),
-            updatedAt: new Date(),
-          })
-          .where(eq(effectAttempts.id, row.id));
+        await mergeLockedProjection(
+          row.id,
+          {
+            ...nextLive,
+            reportMarkdown: advanced.resultText,
+          },
+          { status: "COMPLETED" },
+        );
       }
       // C21 — autonomous restitution (handoff→D8→Nora) without manual intermediate POSTs.
       try {
@@ -1432,6 +1570,15 @@ export async function reconcileCursorExecution(input: {
     }
   }

+  if (row.status === "DISPATCHED" && plan.effectProviderMode !== "SCRIPTED") {
+    return {
+      attemptId: row.id,
+      status: row.status,
+      live,
+      limits: [...limits, "CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
+    };
+  }
+
   // LIVE: observe existing run — never a second send.
   // "unknown" from a prior failed observe is NOT terminal — re-observe.
   const liveNeedsObserve =
@@ -1560,6 +1707,86 @@ export async function reconcileCursorExecution(input: {
   return { attemptId: row.id, status: row.status, live, limits };
 }

+export async function noteObservationUnavailable(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  reason: string;
+}) {
+  const row = (
+    await db
+      .select()
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!row || row.status === "COMPLETED" || row.status === "FAILED") return;
+  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
+  const observedAt = new Date().toISOString();
+  await mergeLockedProjection(
+    row.id,
+    {
+      observationState: "unavailable",
+      observationSuspensionReason: input.reason,
+      observations: [
+        {
+          key: `gap:${observedAt.slice(0, 16)}`,
+          kind: "observation_gap",
+          source: "STUDIO",
+          observedAt,
+          summary: "L'observation n'a pas abouti. La tentative n'est pas déclarée terminée.",
+          mode: plan.effectProviderMode === "LIVE" ? "LIVE" : "SCRIPTED",
+        },
+      ],
+    },
+    { skipIfTerminal: true },
+  );
+}
+
+export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed: number; skipped: number }> {
+  if (resolveCursorAdapterMode() !== "SCRIPTED") return { resumed: 0, skipped: 0 };
+  const rows = await db
+    .select()
+    .from(effectAttempts)
+    .where(and(eq(effectAttempts.status, "AUTHORIZED"), eq(effectAttempts.kind, "CURSOR_EXECUTION")));
+  let resumed = 0;
+  let skipped = 0;
+  for (const row of rows) {
+    if (priorSendMayHaveOccurred(row.resultJson) || !row.decisionId) {
+      skipped += 1;
+      continue;
+    }
+    let plan: CursorExecutionPlan;
+    try {
+      plan = JSON.parse(row.planJson) as CursorExecutionPlan;
+    } catch {
+      skipped += 1;
+      continue;
+    }
+    if (plan.effectProviderMode !== "SCRIPTED") {
+      skipped += 1;
+      continue;
+    }
+    try {
+      await dispatchCursorExecution({
+        pilotId: row.pilotId,
+        projectId: row.projectId,
+        attemptId: row.id,
+      });
+      resumed += 1;
+    } catch {
+      skipped += 1;
+    }
+  }
+  return { resumed, skipped };
+}
+
 export async function getCursorAttempt(input: {
   pilotId: string;
   projectId: string;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index 3b9791e8..76a21698 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -15,6 +15,8 @@ import {
   writeClaimInto,
   type EffectClaim,
 } from "./claim-lease";
+import { mergeAttemptProjection } from "./attempt-observation";
+import type { CursorLiveProjection } from "./types";

 function sqlClaimInactive() {
   return sql`(
@@ -181,37 +183,58 @@ export async function persistCursorOwnedResult(input: {
   status: "DISPATCHED" | "COMPLETED" | "AMBIGUOUS" | "FAILED";
   release?: boolean;
 }): Promise<void> {
-  const fresh = (
-    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
-  )[0];
-  if (!fresh || fresh.status !== "DISPATCHED") {
-    throw new StudioError("CONFLICT", "DISPATCHED perdu — écriture refusée");
-  }
-  const claim = readClaim(fresh.resultJson);
-  if (!claim || claim.claimToken !== input.claimToken || claim.releasedAt) {
-    throw new StudioError("CONFLICT", "Claim fence invalide — écriture refusée");
-  }
-  const nextClaim = input.release ? releaseClaim(extendClaim(claim)) : extendClaim(claim);
-  const nextJson = writeClaimInto(input.resultJson, nextClaim);
-  const updated = await db
-    .update(effectAttempts)
-    .set({
-      status: input.status,
-      resultJson: nextJson,
-      updatedAt: new Date(),
-    })
-    .where(
-      and(
-        eq(effectAttempts.id, input.attemptId),
-        eq(effectAttempts.status, "DISPATCHED"),
-        sqlCursorClaimTokenEquals(input.claimToken),
-      ),
-    )
-    .returning({ id: effectAttempts.id });
-  if (!updated[0]) {
-    throw new StudioError(
-      "CONFLICT",
-      "Progression refusée — claimToken non propriétaire (fencing SQL)",
-    );
+  await db.transaction(async (tx) => {
+    const fresh = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, input.attemptId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!fresh || fresh.status !== "DISPATCHED") {
+      throw new StudioError("CONFLICT", "DISPATCHED perdu — écriture refusée");
+    }
+    const claim = readClaim(fresh.resultJson);
+    if (!claim || claim.claimToken !== input.claimToken || claim.releasedAt) {
+      throw new StudioError("CONFLICT", "Claim fence invalide — écriture refusée");
+    }
+    const previous = parseProjection(fresh.resultJson);
+    const incoming = parseProjection(input.resultJson);
+    let merged = mergeAttemptProjection(previous, incoming);
+    if (previous.terminalStatus === "finished" || previous.terminalStatus === "cancelled") {
+      merged = { ...merged, terminalStatus: previous.terminalStatus };
+    }
+    const nextClaim = input.release ? releaseClaim(extendClaim(claim)) : extendClaim(claim);
+    const nextJson = writeClaimInto(JSON.stringify(merged), nextClaim);
+    const updated = await tx
+      .update(effectAttempts)
+      .set({
+        status: input.status,
+        resultJson: nextJson,
+        updatedAt: new Date(),
+      })
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.status, "DISPATCHED"),
+          sqlCursorClaimTokenEquals(input.claimToken),
+        ),
+      )
+      .returning({ id: effectAttempts.id });
+    if (!updated[0]) {
+      throw new StudioError(
+        "CONFLICT",
+        "Progression refusée — claimToken non propriétaire (fencing SQL)",
+      );
+    }
+  });
+}
+
+function parseProjection(resultJson: string | null | undefined): CursorLiveProjection {
+  try {
+    return JSON.parse(resultJson || "{}") as CursorLiveProjection;
+  } catch {
+    return {};
   }
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
index 3a1b10f8..ef031323 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
@@ -25,6 +25,8 @@ export type LiveSupervisorHandle = {
 type SupervisorEntry = LiveSupervisorHandle & {
   timer: ReturnType<typeof setInterval> | null;
   runningTick: boolean;
+  consecutiveFailures: number;
+  resumeAtMs: number;
 };

 type SupervisorGlobal = {
@@ -33,7 +35,7 @@ type SupervisorGlobal = {
 };

 const TICK_MS = 3_000;
-const MAX_TICKS = 800; // ~40 min at 3s
+const MAX_BACKOFF_MS = 30_000;

 function store(): Map<string, SupervisorEntry> {
   const g = globalThis as unknown as SupervisorGlobal;
@@ -52,15 +54,18 @@ function parseLive(resultJson: string | null | undefined): CursorLiveProjection
 }

 function isTerminalStatus(status: string, live: CursorLiveProjection): boolean {
-  if (status === "COMPLETED" || status === "FAILED" || status === "AMBIGUOUS") {
-    return true;
-  }
+  if (status === "COMPLETED" || status === "FAILED") return true;
   const t = live.terminalStatus;
   return t === "finished" || t === "error" || t === "cancelled";
 }

+function nowMs(): number {
+  return Date.now();
+}
+
 async function tickOnce(entry: SupervisorEntry): Promise<void> {
   if (entry.stopped || entry.runningTick) return;
+  if (nowMs() < entry.resumeAtMs) return;
   entry.runningTick = true;
   entry.ticks += 1;
   try {
@@ -70,21 +75,26 @@ async function tickOnce(entry: SupervisorEntry): Promise<void> {
       projectId: entry.projectId,
       attemptId: entry.attemptId,
     });
-    if (
-      isTerminalStatus(result.status, result.live) ||
-      entry.ticks >= MAX_TICKS
-    ) {
-      stopCursorLiveSupervisor(
-        entry.attemptId,
-        entry.ticks >= MAX_TICKS ? "MAX_TICKS" : "TERMINAL",
-      );
+    entry.consecutiveFailures = 0;
+    entry.resumeAtMs = 0;
+    if (isTerminalStatus(result.status, result.live)) {
+      stopCursorLiveSupervisor(entry.attemptId, "TERMINAL");
     }
-  } catch (e) {
-    // Provider errors: keep supervising; annotate via reconcile path when possible.
-    if (entry.ticks >= MAX_TICKS) {
-      stopCursorLiveSupervisor(entry.attemptId, "MAX_TICKS_AFTER_ERROR");
+  } catch {
+    entry.consecutiveFailures += 1;
+    const delay = Math.min(MAX_BACKOFF_MS, TICK_MS * 2 ** Math.min(entry.consecutiveFailures, 4));
+    entry.resumeAtMs = nowMs() + delay;
+    try {
+      const { noteObservationUnavailable } = await import("./cursor-attempt-service");
+      await noteObservationUnavailable({
+        pilotId: entry.pilotId,
+        projectId: entry.projectId,
+        attemptId: entry.attemptId,
+        reason: "OBSERVATION_UNAVAILABLE",
+      });
+    } catch {
+      /* a gap note must not stop the watch */
     }
-    void e;
   } finally {
     entry.runningTick = false;
   }
@@ -126,6 +136,8 @@ export function ensureCursorLiveSupervisor(input: {
     stopped: false,
     timer: null,
     runningTick: false,
+    consecutiveFailures: 0,
+    resumeAtMs: 0,
   };
   map.set(input.attemptId, entry);

@@ -240,13 +252,12 @@ export async function resumeDispatchedLiveSupervisors(): Promise<{
       skipped += 1;
       continue;
     }
-    if (plan.effectProviderMode !== "LIVE") {
+    const live = parseLive(row.resultJson);
+    if (plan.effectProviderMode !== "SCRIPTED") {
       skipped += 1;
       continue;
     }
-    const live = parseLive(row.resultJson);
-    if (!live.runId) {
-      // ACK lost / no handle — leave AMBIGUOUS path to reconcile; do not supervise blindly.
+    if (isTerminalStatus(row.status, live)) {
       skipped += 1;
       continue;
     }
@@ -272,6 +283,8 @@ export async function ensureLiveSupervisorsResumedOnce(): Promise<void> {
   g.__sfiaCursorLiveSupervisorResumeOnce = true;
   try {
     await resumeDispatchedLiveSupervisors();
+    const { resumeAuthorizedAttemptsWithoutEffect } = await import("./cursor-attempt-service");
+    await resumeAuthorizedAttemptsWithoutEffect();
   } catch {
     // Boot resume must not crash request path.
     g.__sfiaCursorLiveSupervisorResumeOnce = false;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index b62a6227..e9289883 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -113,6 +113,14 @@ export async function observeLiveCursorRun(input: {
   workspaceCwd: string;
   waitMs?: number;
 }): Promise<CursorObserveResult> {
+  if (resolveCursorAdapterMode() !== "SCRIPTED") {
+    return {
+      terminalStatus: null,
+      lastActivitySummary: null,
+      resultText: null,
+      limits: ["CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
+    };
+  }
   const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND"];
   try {
     const keyResolved = await resolveCursorApiKey();
@@ -499,51 +507,36 @@ export async function stopCursorRun(input: {
 }): Promise<CursorStopResult> {
   const mode = input.mode ?? resolveCursorAdapterMode();
   const stopRequestedAt = new Date().toISOString();
-  if (mode === "SCRIPTED") {
-    const existing = scriptedRuns.get(input.attemptId);
-    if (existing && existing.status === "running") {
-      existing.status = "cancelled";
-    }
+  if (mode !== "SCRIPTED" || resolveCursorAdapterMode() !== "SCRIPTED") {
+    return {
+      stopRequestedAt,
+      stopObservedAt: null,
+      terminalStatus: "unknown",
+      limits: ["CURSOR_LIVE_STOP_FORBIDDEN", "CANCEL_IS_NOT_ROLLBACK"],
+    };
+  }
+  const existing = scriptedRuns.get(input.attemptId);
+  if (existing?.status === "running") {
+    existing.status = "cancelled";
     return {
       stopRequestedAt,
       stopObservedAt: new Date().toISOString(),
       terminalStatus: "cancelled",
-      limits: ["SCRIPTED_MODE", "CANCEL_IS_NOT_ROLLBACK"],
+      limits: ["SCRIPTED_MODE", "CANCEL_IS_NOT_ROLLBACK", "STOP_CONFIRMED_SCRIPTED"],
     };
   }
-  // LIVE: best-effort cancel via run handle if recoverable; otherwise UNKNOWN.
-  if (!input.runId || !input.agentId) {
+  if (existing?.status === "finished") {
     return {
       stopRequestedAt,
       stopObservedAt: null,
-      terminalStatus: "unknown",
-      limits: ["STOP_REQUESTED_WITHOUT_RUN_HANDLE", "CANCEL_IS_NOT_ROLLBACK"],
+      terminalStatus: "finished",
+      limits: ["SCRIPTED_MODE", "NATURAL_END_ALREADY_OBSERVED", "CANCEL_IS_NOT_ROLLBACK"],
     };
   }
-  try {
-    const keyResolved = await resolveCursorApiKey();
-    const { Agent } = await import("@cursor/sdk");
-    const run = await Agent.getRun(input.runId, {
-      runtime: "local",
-      cwd: input.workspaceCwd,
-      ...(keyResolved.apiKey ? { apiKey: keyResolved.apiKey } : {}),
-    });
-    if (run && typeof run.cancel === "function") {
-      await run.cancel();
-      return {
-        stopRequestedAt,
-        stopObservedAt: new Date().toISOString(),
-        terminalStatus: "cancelled",
-        limits: ["LIVE_CANCEL_OBSERVED", "CANCEL_IS_NOT_ROLLBACK"],
-      };
-    }
-  } catch {
-    // fall through
-  }
   return {
     stopRequestedAt,
     stopObservedAt: null,
     terminalStatus: "unknown",
-    limits: ["STOP_REQUESTED_OBSERVATION_UNCERTAIN", "CANCEL_IS_NOT_ROLLBACK"],
+    limits: ["SCRIPTED_MODE", "STOP_NOT_CONFIRMED_NO_RUN", "CANCEL_IS_NOT_ROLLBACK"],
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 7f04fe8f..5f9a3123 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -144,6 +144,18 @@ export type CursorLiveProjection = {
   /** Exact payload handed to the adapter, and its UTF-8 fingerprint. */
   transmissionText?: string | null;
   transmissionFingerprint?: string | null;
+  observations?: Array<{
+    key: string;
+    kind: string;
+    source: "STUDIO" | "SDK" | "CURSOR_DECLARATION";
+    observedAt: string;
+    occurredAt?: string | null;
+    summary: string;
+    mode: "SCRIPTED" | "LIVE";
+  }>;
+  observationState?: "current" | "unavailable" | "suspended" | null;
+  observationFreshAt?: string | null;
+  observationSuspensionReason?: string | null;
   limits?: string[];
   claim?: unknown;
 };
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
new file mode 100644
index 00000000..96d7666b
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
@@ -0,0 +1,195 @@
+/**
+ * C3 — STOP, observation and a late claim write share one PostgreSQL row.
+ * SCRIPTED only. No provider call beyond the scripted adapter.
+ */
+import { afterEach, beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { mkdtempSync } from "fs";
+import { tmpdir } from "os";
+import { join } from "path";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts } from "@/db/schema";
+import {
+  authorizeCursorExecution,
+  dispatchCursorExecution,
+  noteObservationUnavailable,
+  prepareCursorExecution,
+  requestStopCursorExecution,
+} from "@/domains/execution/cursor-attempt-service";
+import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
+import { readClaim } from "@/domains/execution/claim-lease";
+import { createTechnicalContract } from "@/domains/execution/technical-contract";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
+import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+import { StudioError } from "@/lib/http-errors";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+
+function body(): TechnicalContractBody {
+  return withScriptedRestitution({
+    title: "Supervision",
+    engagements: {
+      willDo: "observer",
+      willNotDo: "renvoyer",
+      expectedResult: "même tentative",
+      pilotControl: "STOP",
+    },
+    volets: {
+      mission: "c3",
+      perimeter: "sandbox",
+      capabilitiesAuthority: "scripted",
+      stopConditions: "STOP",
+      proofsSources: "handoff",
+      integrity: "fp",
+    },
+    instructionText: "scripted supervision",
+    risks: [],
+    exclusions: [],
+    acceptance: { criteria: ["stop conservé"], expectedProofs: ["handoff"] },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: ["no rollback"],
+    gitScope: null,
+  });
+}
+
+describe("PostgreSQL attempt supervision", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c3-sup-"));
+    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
+  });
+
+  afterEach(() => {
+    delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
+    __resetScriptedCursorRunsForTests();
+  });
+
+  it("keeps the payload and the STOP when observation and a second STOP run together", async () => {
+    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const contract = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: "c3-stop",
+      body: body(),
+      markReady: true,
+      sourcesSufficient: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui",
+      inspectedFingerprint: contract.fingerprint,
+      confirmed: true,
+    });
+    await dispatchCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+
+    const before = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+    )[0];
+    const beforeLive = JSON.parse(before?.resultJson || "{}") as {
+      transmissionFingerprint?: string;
+      transmissionText?: string;
+    };
+    expect(before?.status).toBe("DISPATCHED");
+    expect(beforeLive.transmissionFingerprint).toBeTruthy();
+    expect(beforeLive.transmissionText).toContain(contract.fingerprint);
+
+    const [first, second] = await Promise.all([
+      requestStopCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+      requestStopCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+      noteObservationUnavailable({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+        reason: "OBSERVATION_UNAVAILABLE",
+      }),
+    ]);
+
+    const after = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+    )[0];
+    const live = JSON.parse(after?.resultJson || "{}") as {
+      transmissionFingerprint?: string;
+      transmissionText?: string;
+      stopRequestedAt?: string;
+      terminalStatus?: string;
+      observations?: Array<{ key: string }>;
+    };
+    expect(after?.id).toBe(prepared.attemptId);
+    expect(live.transmissionFingerprint).toBe(beforeLive.transmissionFingerprint);
+    expect(live.transmissionText).toBe(beforeLive.transmissionText);
+    expect(live.stopRequestedAt).toBeTruthy();
+    expect(live.observations?.some((item) => item.key === `stop-requested:${prepared.attemptId}`)).toBe(true);
+    const outcomes = [first.limits.join(" "), second.limits.join(" ")].join(" | ");
+    expect(outcomes).toMatch(/STOP_ALREADY_REQUESTED|STOP_OBSERVED|STOP_REQUESTED_NOT_CONFIRMED/);
+
+    const claim = readClaim(after?.resultJson);
+    if (after?.status === "DISPATCHED" && claim && !claim.releasedAt) {
+      await persistCursorOwnedResult({
+        attemptId: prepared.attemptId,
+        claimToken: claim.claimToken,
+        resultJson: JSON.stringify({ terminalStatus: "finished", limits: ["LATE_SNAPSHOT"] }),
+        status: "COMPLETED",
+        release: true,
+      });
+      const late = (
+        await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+      )[0];
+      const lateLive = JSON.parse(late?.resultJson || "{}") as {
+        transmissionFingerprint?: string;
+        stopRequestedAt?: string;
+        terminalStatus?: string;
+      };
+      expect(lateLive.transmissionFingerprint).toBe(beforeLive.transmissionFingerprint);
+      expect(lateLive.stopRequestedAt).toBe(live.stopRequestedAt);
+      if (live.terminalStatus === "cancelled" || live.terminalStatus === "finished") {
+        expect(lateLive.terminalStatus).toBe(live.terminalStatus);
+      }
+    } else {
+      await expect(
+        persistCursorOwnedResult({
+          attemptId: prepared.attemptId,
+          claimToken: claim?.claimToken ?? "absent",
+          resultJson: JSON.stringify({ terminalStatus: "finished", limits: ["LATE_SNAPSHOT"] }),
+          status: "COMPLETED",
+          release: true,
+        }),
+      ).rejects.toBeInstanceOf(StudioError);
+      const late = (
+        await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+      )[0];
+      const lateLive = JSON.parse(late?.resultJson || "{}") as { stopRequestedAt?: string };
+      expect(lateLive.stopRequestedAt).toBe(live.stopRequestedAt);
+    }
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
new file mode 100644
index 00000000..1271417e
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
@@ -0,0 +1,86 @@
+import { describe, expect, it } from "vitest";
+import {
+  mergeAttemptProjection,
+  supervisorKeepsWatching,
+} from "@/domains/execution/attempt-observation";
+import { stopCursorRun, __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
+
+describe("attempt observation", () => {
+  it("keeps watching past the historical forty minutes when the run is not terminal", () => {
+    expect(
+      supervisorKeepsWatching({ elapsedMs: 50 * 60 * 1000, realizationTerminal: false }),
+    ).toBe(true);
+    expect(
+      supervisorKeepsWatching({ elapsedMs: 50 * 60 * 1000, realizationTerminal: true }),
+    ).toBe(false);
+  });
+
+  it("does not let a late observation erase the payload or a stop request", () => {
+    const merged = mergeAttemptProjection(
+      {
+        transmissionText: "contrat intégral",
+        transmissionFingerprint: "abc",
+        stopRequestedAt: "2026-11-30T10:00:00.000Z",
+        observations: [
+          {
+            key: "stop-requested:efx",
+            kind: "stop_requested",
+            source: "STUDIO",
+            observedAt: "2026-11-30T10:00:00.000Z",
+            summary: "Arrêt demandé",
+            mode: "SCRIPTED",
+          },
+        ],
+      },
+      {
+        lastActivitySummary: "observation tardive",
+        observations: [
+          {
+            key: "activity:1",
+            kind: "activity",
+            source: "SDK",
+            observedAt: "2026-11-30T10:01:00.000Z",
+            summary: "Run encore ouvert",
+            mode: "SCRIPTED",
+          },
+        ],
+      },
+    );
+    expect(merged.transmissionText).toBe("contrat intégral");
+    expect(merged.transmissionFingerprint).toBe("abc");
+    expect(merged.stopRequestedAt).toBe("2026-11-30T10:00:00.000Z");
+    expect(merged.observations?.map((item) => item.key)).toEqual([
+      "stop-requested:efx",
+      "activity:1",
+    ]);
+  });
+
+  it("does not confirm a stop when no scripted run exists, and refuses LIVE", async () => {
+    const previous = process.env.SFIA_CURSOR_EFFECT_MODE;
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    __resetScriptedCursorRunsForTests();
+    const absent = await stopCursorRun({
+      attemptId: "efx_absent",
+      agentId: null,
+      runId: null,
+      workspaceCwd: "/tmp",
+      mode: "SCRIPTED",
+    });
+    expect(absent.stopObservedAt).toBeNull();
+    expect(absent.limits).toContain("STOP_NOT_CONFIRMED_NO_RUN");
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    try {
+      const live = await stopCursorRun({
+        attemptId: "efx_live",
+        agentId: "agent",
+        runId: "run",
+        workspaceCwd: "/tmp",
+        mode: "LIVE",
+      });
+      expect(live.stopObservedAt).toBeNull();
+      expect(live.limits).toContain("CURSOR_LIVE_STOP_FORBIDDEN");
+    } finally {
+      process.env.SFIA_CURSOR_EFFECT_MODE = previous;
+    }
+  });
+});
```
