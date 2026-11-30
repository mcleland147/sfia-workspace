# Review Pack — C3 corrective — Supervision et contrôle de la tentative

- Date : 2026-11-30 12:43 CET
- Cycle : 08 Delivery projet
- Profil : Critical
- Typologie : INC
- Gouvernance : D3
- Environnement : DEV SCRIPTED
- Review Pack : FULL
- Review Handoff : required / publish-in-cycle
- GO Morris : finalisation corrective de C3. Aucun GO LIVE, C4 ou C5.

## Git Truth

Entrée :

- Dépôt : mcleland147/sfia-workspace
- Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
- Branche : sfia/next-ml5-integrated-delivery-20261123
- HEAD : a421d2fd44cf6167f7fc4732915ea31ee26a7f40
- Tree : a2f17986f2cead2e83ddf551f42e910cb94a2037
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire non modifiée : docs/next-openai-studio-convergence-20261126 à 9d08db3c5f3ab3d3adce1260704816fe88ddcd88
- Handoff précédent : 0978a18044986419c607ade3e4b8da0021280b7c
- Blob précédent : 29917cabd2872c2e630a9692a18a46c1bcf494d0

Sortie :

- HEAD : a33f9d4e70eaff026e951b1bd24c3f79cd1b6df3
- Tree : 8ab20dfbc590e154fa2a5936f83bc33fa59eb667
- Distant vérifié, fast-forward a421d2fd..a33f9d4e
- 18 fichiers, +755 / −149
- Aucune PR ouverte
- CI NOT RUN — BY MANDATE
- Aucun fichier créé. Les tests existants sont étendus.

## Sources lues

- Conception v0.12, blob fc1588fbe4b70afa36521cf45ef0f3f6dc420990, commit 9d08db3c : §5.12 et A3.1 à A3.13, §5.13 pour la frontière C4, §5.15 et §5.15.1, §5.16 et §5.16.1. Branche documentaire non modifiée.
- Suivi, blob 8179cf192032f78bfa7aec64344b7195c7ce7a33 : §7.6. Les réserves C2 y sont affectées à C3. Ce checkpoint prévaut.
- SDK installé @cursor/sdk 1.4.2. Aucun appel LIVE.
- Frames 12.04e, 12.06b, 12.06c, 12.06d et 12.07c lues comme contrat fonctionnel dans §5.15. Pas de nouvelle surface. La comparaison graphique exhaustive reste reportée en RECETTE.

## Corrections

B01. Après un dispatch SCRIPTED non terminal, `ensureCursorLiveSupervisor` démarre. Le premier tick observe sans navigateur. Une fin observée arrête le superviseur. Une tentative AMBIGUOUS SCRIPTED non terminale est reprise en observation, sans nouvel envoi. LIVE ne démarre pas ce superviseur.

B02. `commitProviderCall` verrouille la ligne immédiatement avant l'appel. Si `stopRequestedAt` est déjà persisté et qu'aucun run, ACK ou `providerInvokedAt` n'existe, l'adaptateur n'est pas appelé. Le claim refuse aussi une ligne déjà arrêtée. `resumeAuthorizedAttemptsWithoutEffect` ignore une autorisation arrêtée. Un STOP qui gagne le verrou pendant que l'envoi est engagé ne produit pas de second envoi : l'incertitude reste, la même tentative est arrêtée.

B03. L'issue du STOP est calculée sur la ligne verrouillée, pas sur la lecture d'avant l'appel. Une fin naturelle écrite avant cette écriture reste `finished`. Une observation tardive ne change pas un terminal établi. `mergeAttemptProjection` conserve payload, empreintes, STOP, terminal établi et références de restitution. Un refus de mandat avant l'appel retire le `sendRequestedAt` de circonstance, pour ne pas présenter un envoi qui n'a pas eu lieu.

B04. Les faits enregistrés quand ils existent : transmission, prise en charge, activité dont le résumé change, blocage déclaré par la fixture SCRIPTED, fin naturelle, échec, STOP demandé, confirmé ou non, trou d'observation. `observationFreshAt` est posé après une observation réussie et l'état redevient courant après une indisponibilité. `attemptSituation` n'a plus qu'un propriétaire. La surface affiche résumé, provenance, horodatage, mode et fraîcheur. Les observations répétitives sont bornées. Les transitions déterminantes ne sont pas supprimées pour tenir dans 40.

B05. Le superviseur réel est tiqué 801 fois avec une horloge contrôlée, sur l'adaptateur SCRIPTED retenu, après une indisponibilité injectée. La tentative reste non terminale pendant ces ticks, la fraîcheur revient, puis la fin observée arrête la surveillance. Ce n'est pas un appel isolé à `supervisorKeepsWatching`.

## Preuves

- `ml5-attempt-supervision.pg.test.ts` : STOP et observation concurrents ; STOP avant claim, zéro transmission, reprise sans envoi ; STOP qui gagne le verrou avant l'appel ; fin naturelle non écrasée ; 801 ticks, fraîcheur, fin, observation tardive sans régression.
- `ml5-c13-live-supervisor.test.ts` : le registre réel dépasse 800 ticks puis s'arrête sur une fin observée.
- `ml5-attempt-observation.test.ts` : un fait STOP reste quand 45 activités répétitives sont bornées.
- Régressions vertes : transmission, destination C1, dispatch, autorité, fencing, continuité, C21, C22, C24, C9, C12, présentation, invariants.
- TypeScript : 16 diagnostics, identiques à l'ensemble historique, aucun dans les fichiers C3.
- Build Next réussi. Build DEV : uFMpIe3QS7FcLxIdfSGTD. URL : http://127.0.0.1:3100. RECETTE 3200, PID 68594, inchangée.
- Schéma 031 inchangé. SDK 1.4.2 inchangé.

## Matrices

B01 à B05 : TENU, preuves ci-dessus. Réserve LIVE et run mémoire : C5.

C3-01 OBSERVÉ sans appel LIVE. C3-02 à C3-13 et C3-15 TENU en SCRIPTED. C3-06 PARTIEL : blocage affiché seulement s'il est déclaré, pas de catalogue. C3-14 HORS CYCLE.

A3.1 à A3.13 : le serveur observe, un seul superviseur, situation distincte de l'historique, pas d'événement fictif, blocage générique, fraîcheur distincte, STOP avant appel, pas de rollback, réconciliation sans envoi, pas d'arrêt à 40 minutes, une projection, pas de cognition par événement.

T-04, T-05 et T-06 sont SCRIPTED PROVEN sur ce parcours. Ils ne sont pas REAL PROVEN. CA-05, CA-09 et CA-10 couvrent le contrôle. Les 99 exigences ML5 ne sont pas requalifiées globalement. Les réserves du lot 1 restent ouvertes.

## Réserves

- Aucune observation, réconciliation ou STOP LIVE.
- Un run SCRIPTED en mémoire disparaît avec le processus.
- Permission d'écriture Cursor, confinement, idempotence réelle et plafond de taille : C5.
- Comparaison graphique Figma/runtime : RECETTE intégrée. Smoke DEV limité à la disponibilité du runtime.
- Seize diagnostics TypeScript hors périmètre, inchangés.
- C4 et C5 non autorisés.
- La branche documentaire doit recevoir plus tard les faits de ce pack dans §5.12 et le suivi §7.6. Elle n'est pas modifiée ici.

## Verdict du pack

C3 — CURSOR SUPERVISION AND ATTEMPT CONTROL IMPLEMENTED — DEV READY FOR CRITICAL REVIEW WITH DOCUMENTED RESERVES.

C1 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. C2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. C4 NON AUTORISÉ. C5 NON AUTORISÉ. LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Diff a421d2fd..a33f9d4e

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index af448490..dcb0dc15 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1647,4 +1647,4 @@ Le mandat Git de restitution n'est plus nul seulement parce que la branche et le

 ## 18.14.13. C3 — observation durable sans second envoi

-`cursor-live-supervisor` reste le seul observateur. `MAX_TICKS` n'interrompt plus la surveillance. Le backoff espace les tentatives après une erreur, sans déclarer la réalisation terminée. `mergeAttemptProjection` conserve le payload, l'empreinte, la demande STOP et l'historique lorsqu'une écriture plus tardive arrive. `stopCursorRun` et `observeLiveCursorRun` refusent le mode LIVE avant tout import utile du SDK. Le SDK 1.4.2 expose `Agent.getRun`, `run.status`, `run.cancel` et `run.stream`. Aucun de ces appels n'a été exécuté en LIVE. Un run SCRIPTED tenu en mémoire n'est pas restauré après la perte du processus.
+`cursor-live-supervisor` reste le seul observateur. Il démarre pour une tentative SCRIPTED non terminale. `MAX_TICKS` n'interrompt plus la surveillance. Le backoff espace les tentatives après une erreur, sans déclarer la réalisation terminée. `commitProviderCall` décide l'appel sous verrou de ligne. `mergeAttemptProjection` conserve le payload, l'empreinte, la demande STOP, le terminal établi et les transitions déterminantes. Les observations répétitives sont les seules à être bornées. `stopCursorRun` et `observeLiveCursorRun` refusent le mode LIVE avant tout import utile du SDK. Le SDK 1.4.2 expose `Agent.getRun`, `run.status`, `run.cancel` et `run.stream`. Aucun de ces appels n'a été exécuté en LIVE. Un run SCRIPTED tenu en mémoire n'est pas restauré après la perte du processus.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 4c0092bf..ba3be6ce 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -802,4 +802,4 @@ Le Pilote inspecte le contrat, confirme Oui, et Studio transmet ce contrat. Le t

 **Constat de construction du 30 novembre 2026, sur la branche produit.**

-Le Pilote retrouve la tentative après avoir quitté l'écran. Studio continue d'observer sans le navigateur. L'état affiché distingue l'autorisation, la transmission, la prise en charge, l'indisponibilité de l'observation, l'arrêt demandé et l'arrêt confirmé. Une fin de run n'est pas une conformité. Une demande d'arrêt est enregistrée avant l'appel, et elle n'efface pas les faits déjà acquis. Réconcilier ne renvoie pas le contrat.
+Le Pilote retrouve la tentative après avoir quitté l'écran. Studio continue d'observer sans le navigateur. L'état affiché distingue l'autorisation, la transmission, la prise en charge, l'indisponibilité de l'observation, l'arrêt demandé et l'arrêt confirmé. Une fin de run n'est pas une conformité. Une demande d'arrêt est enregistrée avant l'appel, et elle n'efface pas les faits déjà acquis. Réconcilier ne renvoie pas le contrat. Si l'arrêt est enregistré avant que l'appel fournisseur soit engagé, cet appel n'a pas lieu. Une observation réussie rafraîchit la date de dernière observation. Une fin déjà observée n'est pas réécrite par un arrêt tardif.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 394dbfc3..fcd06045 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -180,4 +180,4 @@ T-03 est qualifié pour le contrat intégral remis à l'adaptateur SCRIPTED. Il

 ## 9. Fait C3 du 30 novembre 2026

-T-04, T-05 et T-06 sont exercés en SCRIPTED pour la supervision, le STOP et la réconciliation sans nouvel envoi. Ils ne sont pas REAL PROVEN. CA-05, CA-09 et CA-10 couvrent ce parcours de contrôle. La collecte C4 et la qualification LIVE C5 restent hors cycle. La conformité ML5 n'est pas déclarée.
+T-04, T-05 et T-06 sont exercés en SCRIPTED pour la supervision, le STOP et la réconciliation sans nouvel envoi. Le correctif prouve le démarrage du superviseur, plus de 800 ticks, le backoff, la fraîcheur rétablie, le STOP avant l'appel et la fin naturelle concurrente. Ils ne sont pas REAL PROVEN. CA-05, CA-09 et CA-10 couvrent ce parcours de contrôle. La collecte C4 et la qualification LIVE C5 restent hors cycle. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9ab02eec..e22fc17d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -6025,3 +6025,14 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Réserve** : observation SDK LIVE non prouvée. Run SCRIPTED non restauré après perte du processus. Collecte C4 et qualification C5 hors cycle. Comparaison graphique reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
 - **Statut** : SHA et build consignés dans le Review Pack · C4 NON AUTORISÉ · C5 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED

+## DELIV-2026-11-30-ML5-C3-SUPERVISION-CORRECTIVE
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Critical · lot 2 · finalisation corrective C3
+- **Base** : `a421d2fd44cf6167f7fc4732915ea31ee26a7f40`
+- **Nature** : Le superviseur démarre pour une tentative SCRIPTED non terminale. Le STOP qui gagne avant l'appel empêche l'envoi. Les écritures concurrentes partent de la ligne verrouillée. L'historique conserve les transitions déterminantes et la fraîcheur se rétablit après une indisponibilité.
+- **Schéma** : 031 inchangé · aucune migration · SDK 1.4.2 inchangé
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Réserve** : observation SDK LIVE non prouvée. Run SCRIPTED non restauré après perte du processus. Collecte C4 et qualification C5 hors cycle. Comparaison graphique reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
+- **Statut** : SHA et build consignés dans le Review Pack · C4 NON AUTORISÉ · C5 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index eaec0083..62dce3d6 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -211,3 +211,11 @@ La demande STOP est écrite avant l'appel. Un second STOP ne rappelle pas le fou

 Les faits significatifs sont ajoutés à la projection de la tentative, avec une clé de déduplication, une provenance et un horodatage d'observation. Un tick n'est pas une activité métier. La liste des contrats expose l'applicabilité courante du dépôt. Le statut READY historique ne suffit pas.

+## Correctif C3 — raccordements B01 à B05
+
+Le superviseur démarre après un dispatch SCRIPTED non terminal. Il observe le run scripté sans le terminer à chaque tick lorsqu'une retenue de qualification est posée. Une fin observée arrête la surveillance. Une tentative AMBIGUOUS SCRIPTED non terminale est reprise en observation, sans nouvel envoi.
+
+`commitProviderCall` verrouille la tentative immédiatement avant l'appel. Si `stopRequestedAt` est déjà là et qu'aucun effet n'est observable, l'adaptateur n'est pas appelé. La reprise d'une autorisation arrêtée ne renvoie pas. Un `sendRequestedAt` posé par le claim puis retiré quand le mandat est refusé avant l'appel ne reste pas comme preuve d'envoi.
+
+L'issue d'un STOP est décidée sur la ligne verrouillée. Une fin naturelle ou un échec déjà établi n'est pas remplacé. `observationFreshAt` est posé après une observation réussie et l'état redevient courant après une indisponibilité. Les faits de transmission, de prise en charge, d'activité, de blocage déclaré, de fin et d'échec sont enregistrés quand ils existent. Les observations répétitives sont bornées. Les transitions déterminantes ne sont pas retirées pour respecter le plafond de 40. `attemptSituation` n'a plus qu'un propriétaire.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index f7934458..0852164e 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -635,17 +635,29 @@ Addendum append-only. Les 99 lignes conservent leur statut publié. C3 ne décla
 | Exigence | Statut | Propriétaire | Preuve | Réserve | Sortie |
 |---|---|---|---|---|---|
 | C3-01 | OBSERVÉ | SDK 1.4.2 | `Agent.getRun`, `run.cancel`, `run.status` | Aucun appel LIVE. | C5 |
-| C3-02 | TENU | `cursor-live-supervisor` | le navigateur ne poste plus reconcile | Le superviseur est en processus. | — |
-| C3-03 | TENU | `supervisorKeepsWatching` | horloge 50 min, pas d'arrêt | Pas d'attente réelle de 40 min. | — |
-| C3-04 | TENU | `mergeAttemptProjection` | déduplication et conservation | Rétention bornée aux 40 derniers faits. | — |
+| C3-02 | TENU | `ensureCursorLiveSupervisor` après dispatch SCRIPTED | `ml5-attempt-supervision.pg.test.ts` | Le superviseur est dans le processus. LIVE n'est pas observé. | C5 |
+| C3-03 | TENU | `__tickCursorLiveSupervisorForTests` | 801 ticks réels, puis fin observée | Pas d'attente murale de 40 minutes. | — |
+| C3-04 | TENU | `boundObservations` | faits déterminants conservés au-delà de 40 répétitions | Les répétitions anciennes sont écartées. | — |
 | C3-05 | TENU | `attemptSituation` | libellés issus des faits | Pas de conformité D8. | C4 |
 | C3-06 | PARTIEL | faits d'observation | pas de regex métier | Pas de catalogue spécialisé de blocages. | C4 si un fait nouveau l'exige |
-| C3-07 | TENU | `requestStopCursorExecution` | persistance avant appel, second STOP sans rappel | Confirmation LIVE non prouvée. | C5 |
+| C3-07 | TENU | `commitProviderCall` | STOP avant claim et avant l'appel : zéro transmission | Confirmation LIVE non prouvée. | C5 |
 | C3-08 | TENU | `mergeLockedProjection`, `persistCursorOwnedResult` | `ml5-attempt-supervision.pg.test.ts` | Un snapshot tardif ne retire pas le payload ni le STOP. | — |
 | C3-09 | TENU | reconcile | pas de second envoi, LIVE refusé | Run non identifié reste explicite. | C5 |
 | C3-10 | TENU | persistance avant `dispatchCursorRun` | empreinte durable | Pas de garantie fournisseur exactly-once. | C5 |
-| C3-11 | TENU | `resumeAuthorizedAttemptsWithoutEffect` | même tentative, SCRIPTED seulement | Un run mémoire perdu n'est pas restauré. | C5 |
+| C3-11 | TENU | `resumeAuthorizedAttemptsWithoutEffect` | une autorisation arrêtée n'est pas renvoyée | Un run mémoire perdu n'est pas restauré. | C5 |
 | C3-12 | TENU | `currentApplicability` | liste des contrats | — | — |
 | C3-13 | TENU | surface d'exécution | situation et historique | Comparaison graphique reportée. | RECETTE |
 | C3-14 | HORS CYCLE | restitutions existantes | non requalifiées | C4 non autorisé. | GO distinct |
 | C3-15 | TENU | garde LIVE sur observation et STOP | tests de refus | Écriture Cursor, confinement, taille, idempotence réelle. | C5 |
+
+## 14. Correctif C3 — B01 à B05, 30 novembre 2026
+
+Les statuts C3-02, C3-03, C3-04, C3-07 et C3-11 ci-dessus sont ceux du correctif. Le premier candidat `a421d2fd` laissait le superviseur conditionné au mode LIVE, le STOP non opposable à la reprise, et la durée prouvée seulement par une fonction pure.
+
+| Exigence | Statut | Propriétaire | Preuve | Réserve | Sortie |
+|---|---|---|---|---|---|
+| B01 | TENU | démarrage SCRIPTED de `ensureCursorLiveSupervisor` | superviseur actif, même tentative, fin observée qui l'arrête | Pas de second superviseur. | — |
+| B02 | TENU | `commitProviderCall` | zéro appel si STOP avant le verrou d'envoi ; reprise sans envoi | Pas de garantie exactly-once fournisseur. | C5 |
+| B03 | TENU | transaction `FOR UPDATE` | fin naturelle concurrente, observation tardive, snapshot tardif | — | — |
+| B04 | TENU | observations de transmission, prise en charge, activité, fin ; `observationFreshAt` | fraîcheur rétablie ; faits déterminants conservés | Blocage seulement s'il est déclaré par la fixture. | — |
+| B05 | TENU | superviseur réel et adaptateur SCRIPTED | 801 ticks, backoff, récupération, fin | Horloge contrôlée, pas 40 minutes murales. | — |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 0f4f1f02..907de537 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -48,7 +48,14 @@ type AttemptRow = {
     stopObservedAt?: string | null;
     sendRequestedAt?: string | null;
     observationState?: string | null;
-    observations?: Array<{ key: string; summary: string; source: string }>;
+    observationFreshAt?: string | null;
+    observations?: Array<{
+      key: string;
+      summary: string;
+      source: string;
+      observedAt?: string;
+      mode?: string;
+    }>;
   };
   plan: {
     contractId: string;
@@ -1367,8 +1374,21 @@ export function CursorRealizationSurface(props: {
                       })}
                     </p>
                     <ul className="fig-exec-live-events">
+                      {focusAttempt.live.observationState ? (
+                        <li>
+                          Observation : {focusAttempt.live.observationState}
+                          {focusAttempt.live.observationFreshAt
+                            ? ` · dernière réussie ${focusAttempt.live.observationFreshAt}`
+                            : ""}
+                        </li>
+                      ) : null}
                       {(focusAttempt.live.observations ?? []).slice(-6).map((item) => (
-                        <li key={item.key}>{item.summary}</li>
+                        <li key={item.key}>
+                          {item.summary}
+                          {item.source ? ` · ${item.source}` : ""}
+                          {item.observedAt ? ` · ${item.observedAt}` : ""}
+                          {item.mode ? ` · ${item.mode}` : ""}
+                        </li>
                       ))}
                       <li>
                         Dernière activité :{" "}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index e3985f5e..c0651bec 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -92,47 +92,7 @@ export function contractStatusLabel(status: string | null | undefined): string {
   return CONTRACT_STATUS[status] ?? "État à confirmer";
 }

-export function attemptSituation(input: {
-  status?: string | null;
-  mode?: string | null;
-  stopRequestedAt?: string | null;
-  stopObservedAt?: string | null;
-  terminalStatus?: string | null;
-  runId?: string | null;
-  sendRequestedAt?: string | null;
-  observationState?: string | null;
-}): string {
-  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
-    return "L'arrêt est confirmé pour cette tentative. Les effets déjà produits sont conservés.";
-  }
-  if (input.stopRequestedAt && !input.stopObservedAt) {
-    return "L'arrêt est demandé. Sa confirmation n'est pas encore observée.";
-  }
-  if (input.observationState === "unavailable" || input.observationState === "suspended") {
-    return "L'observation est indisponible. Cela n'établit ni la fin ni l'absence d'effet.";
-  }
-  if (input.status === "AMBIGUOUS" || input.terminalStatus === "unknown") {
-    return "L'état est à confirmer. Aucun nouvel envoi n'est lancé.";
-  }
-  if (input.terminalStatus === "finished" || input.status === "COMPLETED") {
-    return "La fin du run est observée. Elle ne prouve ni la réception des restitutions ni la conformité.";
-  }
-  if (input.terminalStatus === "error" || input.status === "FAILED") {
-    return "Un échec est établi. Les effets partiels restent conservés.";
-  }
-  if (input.runId) {
-    return input.mode === "SCRIPTED"
-      ? "La prise en charge est observée dans le mode de qualification. Ce n'est pas une exécution Cursor réelle."
-      : "La prise en charge est observée.";
-  }
-  if (input.sendRequestedAt) {
-    return "La transmission a été demandée. La prise en charge n'est pas encore observée.";
-  }
-  if (input.status === "AUTHORIZED") {
-    return "L'autorisation est enregistrée. La transmission n'est pas encore établie.";
-  }
-  return "La situation est celle des faits déjà enregistrés.";
-}
+export { attemptSituation } from "@/domains/execution/attempt-observation";

 export function attemptStatusLabel(status: string | null | undefined): string {
   if (!status) return "État non indiqué";
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index d1ea8795..fe27b510 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -27,6 +27,30 @@ export type AttemptObservation = {

 const MAX_OBSERVATIONS = 40;

+const DETERMINANT_KINDS = new Set<string>([
+  "transmission",
+  "takeover",
+  "blockage",
+  "stop_requested",
+  "stop_unconfirmed",
+  "stop_confirmed",
+  "natural_end",
+  "failure",
+]);
+
+/**
+ * Repetitive observations are bounded. Determinant transitions stay, even past 40.
+ * The oldest repetitive facts are dropped first. Nothing determinant is removed to make room.
+ */
+export function boundObservations<T extends { key: string; kind: string }>(items: T[]): T[] {
+  const determinant = items.filter((item) => DETERMINANT_KINDS.has(item.kind));
+  const repetitive = items.filter((item) => !DETERMINANT_KINDS.has(item.kind));
+  const room = Math.max(0, MAX_OBSERVATIONS - determinant.length);
+  const keptRepetitive = new Set(repetitive.slice(-room).map((item) => item.key));
+  const keptDeterminant = new Set(determinant.map((item) => item.key));
+  return items.filter((item) => keptDeterminant.has(item.key) || keptRepetitive.has(item.key));
+}
+
 export function supervisorKeepsWatching(input: {
   elapsedMs: number;
   realizationTerminal: boolean;
@@ -48,14 +72,33 @@ export function mergeAttemptProjection(
     seen.add(item.key);
     observations.push(item);
   }
-  const trimmed = observations.slice(-MAX_OBSERVATIONS);
+  const establishedTerminal =
+    previous.terminalStatus === "finished" ||
+    previous.terminalStatus === "cancelled" ||
+    previous.terminalStatus === "error"
+      ? previous.terminalStatus
+      : patch.terminalStatus ?? previous.terminalStatus;
+  const observationState =
+    establishedTerminal && patch.observationState === "unavailable"
+      ? previous.observationState
+      : patch.observationState ?? previous.observationState;
   return {
     ...previous,
     ...patch,
+    terminalStatus: establishedTerminal,
+    observationState,
     transmissionText: patch.transmissionText ?? previous.transmissionText,
     transmissionFingerprint: patch.transmissionFingerprint ?? previous.transmissionFingerprint,
     stopRequestedAt: patch.stopRequestedAt ?? previous.stopRequestedAt,
-    observations: trimmed,
+    sendRequestedAt:
+      patch.sendRequestedAt === null ? undefined : patch.sendRequestedAt ?? previous.sendRequestedAt,
+    reportMarkdown: patch.reportMarkdown ?? previous.reportMarkdown,
+    reportStatus: patch.reportStatus ?? previous.reportStatus,
+    restitutionPipelineStatus: patch.restitutionPipelineStatus ?? previous.restitutionPipelineStatus,
+    restitutionHandoffId: patch.restitutionHandoffId ?? previous.restitutionHandoffId,
+    restitutionQualificationId:
+      patch.restitutionQualificationId ?? previous.restitutionQualificationId,
+    observations: boundObservations(observations),
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index e383dc6a..eca6d57d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -53,13 +53,18 @@ async function mergeLockedProjection(
         .limit(1)
     )[0];
     if (!row) return null;
+    const current = parseLive(row.resultJson);
+    const established =
+      current.terminalStatus === "finished" ||
+      current.terminalStatus === "cancelled" ||
+      current.terminalStatus === "error";
     if (
       options?.skipIfTerminal &&
-      (row.status === "COMPLETED" || row.status === "FAILED")
+      (row.status === "COMPLETED" || row.status === "FAILED" || established)
     ) {
-      return { status: row.status, live: parseLive(row.resultJson) };
+      return { status: row.status, live: current };
     }
-    const live = mergeAttemptProjection(parseLive(row.resultJson), patch);
+    const live = mergeAttemptProjection(current, patch);
     const status = options?.status ?? row.status;
     await tx
       .update(effectAttempts)
@@ -73,6 +78,45 @@ async function mergeLockedProjection(
   });
 }

+function effectAlreadyObservable(live: CursorLiveProjection): boolean {
+  return Boolean(
+    live.providerInvokedAt || live.ackReceivedAt || live.runObservedAt || live.agentId || live.runId,
+  );
+}
+
+/** Lock the attempt and allow the provider call only when STOP has not won and no effect is already observable. */
+async function commitProviderCall(attemptId: string): Promise<"call" | "stopped" | "already"> {
+  return db.transaction(async (tx) => {
+    const row = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, attemptId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!row) return "stopped";
+    const live = parseLive(row.resultJson);
+    if (effectAlreadyObservable(live)) return "already";
+    if (live.stopRequestedAt) {
+      const next = mergeAttemptProjection(live, {
+        limits: [...(live.limits ?? []), "STOP_WON_BEFORE_PROVIDER"],
+      });
+      await tx
+        .update(effectAttempts)
+        .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
+        .where(eq(effectAttempts.id, attemptId));
+      return "stopped";
+    }
+    const next = mergeAttemptProjection(live, { providerInvokedAt: new Date().toISOString() });
+    await tx
+      .update(effectAttempts)
+      .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
+      .where(eq(effectAttempts.id, attemptId));
+    return "call";
+  });
+}
+
 const PREPARED_RELEASED_WITHOUT_DECISION = "PREPARED_RELEASED_WITHOUT_DECISION";

 async function retirePreparedAttempt(
@@ -1001,6 +1045,25 @@ export async function dispatchCursorExecution(input: {
       );
     }
   }
+  const stopBeforeClaim = await db.transaction(async (tx) => {
+    const locked = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, row.id))
+        .for("update")
+        .limit(1)
+    )[0];
+    const liveNow = parseLive(locked?.resultJson);
+    return Boolean(liveNow.stopRequestedAt) && !effectAlreadyObservable(liveNow);
+  });
+  if (stopBeforeClaim) {
+    throw new StudioError(
+      "CONFLICT",
+      "STOP enregistré avant l'envoi — aucun appel fournisseur",
+      { exposeMessage: true },
+    );
+  }
   // P0: claim + sendRequestedAt in one durable write BEFORE any external SDK call.
   // Crash between this point and SDK ⇒ priorSendMayHaveOccurred ⇒ no blind redispatch.
   const claimed = await claimCursorAttempt(row.id, fromStatus, { stampSendIntent: true });
@@ -1013,6 +1076,13 @@ export async function dispatchCursorExecution(input: {
         exposeMessage: true,
       });
     }
+    if (parseLive(again?.resultJson).stopRequestedAt) {
+      throw new StudioError(
+        "CONFLICT",
+        "STOP enregistré avant l'envoi — aucun appel fournisseur",
+        { exposeMessage: true },
+      );
+    }
     const { priorSendMayHaveOccurred } = await import("./cursor-claim");
     if (fromStatus === "AMBIGUOUS" && priorSendMayHaveOccurred(again?.resultJson)) {
       throw new StudioError(
@@ -1139,6 +1209,16 @@ export async function dispatchCursorExecution(input: {
           transmissionText,
           transmissionFingerprint: transmissionFp,
           sendRequestedAt,
+          observations: [
+            {
+              key: `transmission:${transmissionFp}`,
+              kind: "transmission",
+              source: "STUDIO",
+              observedAt: new Date().toISOString(),
+              summary: "Le contrat intégral est persisté avant l'appel.",
+              mode: "SCRIPTED",
+            },
+          ],
         }),
       ),
       status: "DISPATCHED",
@@ -1147,6 +1227,7 @@ export async function dispatchCursorExecution(input: {
   } catch (mandateErr) {
     const failLive: CursorLiveProjection = {
       terminalStatus: "error",
+      sendRequestedAt: null,
       limits: [
         "MANDATE_OBSOLETE_AFTER_CLAIM",
         String((mandateErr as Error)?.message ?? "mandate").slice(0, 160),
@@ -1162,6 +1243,26 @@ export async function dispatchCursorExecution(input: {
     throw mandateErr;
   }

+  if (continuityTestHooks.beforeProviderCall) {
+    await continuityTestHooks.beforeProviderCall();
+  }
+  const gate = await commitProviderCall(row.id);
+  if (gate !== "call") {
+    const current = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
+    )[0];
+    const currentLive = parseLive(current?.resultJson);
+    return {
+      attemptId: row.id,
+      status: (current?.status ?? "DISPATCHED") as "DISPATCHED",
+      idempotent: false as const,
+      live: currentLive,
+      scriptedReportMarkdown: null,
+      limits: currentLive.limits ?? ["STOP_WON_BEFORE_PROVIDER"],
+      claimToken,
+    };
+  }
+
   let dispatched;
   try {
     const { isScriptedPhasedMode } = await import("./cursor-sdk-adapter");
@@ -1218,6 +1319,46 @@ export async function dispatchCursorExecution(input: {
     transmissionText,
     transmissionFingerprint: transmissionFp,
     limits: dispatched.limits,
+    observationState: "current" as const,
+    observationFreshAt: dispatched.runObservedAt ?? new Date().toISOString(),
+    observations: [
+      ...(dispatched.runId
+        ? [
+            {
+              key: `takeover:${dispatched.runId}`,
+              kind: "takeover",
+              source: "SDK" as const,
+              observedAt: dispatched.runObservedAt ?? new Date().toISOString(),
+              summary: "La prise en charge du run est observée.",
+              mode: "SCRIPTED" as const,
+            },
+          ]
+        : []),
+      ...(dispatched.terminalStatus === "finished"
+        ? [
+            {
+              key: `natural-end:${row.id}`,
+              kind: "natural_end",
+              source: "SDK" as const,
+              observedAt: new Date().toISOString(),
+              summary: "La fin du run est observée. Les restitutions ne sont pas déclarées reçues.",
+              mode: "SCRIPTED" as const,
+            },
+          ]
+        : []),
+      ...(dispatched.terminalStatus === "error"
+        ? [
+            {
+              key: `failure:${row.id}`,
+              kind: "failure",
+              source: "SDK" as const,
+              observedAt: new Date().toISOString(),
+              summary: "Un échec du run est observé. Les effets partiels sont conservés.",
+              mode: "SCRIPTED" as const,
+            },
+          ]
+        : []),
+    ],
   };

   const terminal =
@@ -1235,11 +1376,7 @@ export async function dispatchCursorExecution(input: {

   // C13 — durable observation independent of browser/HTTP when LIVE ACK returns early.
   // Observation only (reconcile); never a second send.
-  if (
-    !terminal &&
-    plan.effectProviderMode === "LIVE" &&
-    nextLive.runId
-  ) {
+  if (!terminal && plan.effectProviderMode === "SCRIPTED" && resolveCursorAdapterMode() === "SCRIPTED") {
     try {
       const { ensureCursorLiveSupervisor } = await import(
         "./cursor-live-supervisor"
@@ -1379,72 +1516,88 @@ export async function requestStopCursorExecution(input: {
     workspaceCwd: plan.workspaceCwd,
     mode: "SCRIPTED",
   });
-  const fresh = (
-    await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
-  )[0];
-  const freshLive = parseLive(fresh?.resultJson);
-  if (freshLive.terminalStatus === "finished") {
+  if (continuityTestHooks.beforeStopOutcomeWrite) {
+    await continuityTestHooks.beforeStopOutcomeWrite();
+  }
+  const confirmed = Boolean(stop.stopObservedAt && stop.terminalStatus === "cancelled");
+  const stored = await db.transaction(async (tx) => {
+    const locked = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, row.id))
+        .for("update")
+        .limit(1)
+    )[0];
+    const current = parseLive(locked?.resultJson);
+    const established =
+      current.terminalStatus === "finished" ||
+      current.terminalStatus === "cancelled" ||
+      current.terminalStatus === "error" ||
+      locked?.status === "COMPLETED" ||
+      locked?.status === "FAILED";
+    if (established && current.terminalStatus !== "cancelled") {
+      return { status: locked?.status ?? row.status, live: current, confirmed: false, natural: true };
+    }
+    const next = mergeAttemptProjection(current, {
+      stopRequestedAt: current.stopRequestedAt ?? requestedAt,
+      stopObservedAt: confirmed ? stop.stopObservedAt : current.stopObservedAt,
+      terminalStatus: confirmed ? "cancelled" : current.terminalStatus ?? "unknown",
+      limits: [
+        ...(current.limits ?? []),
+        ...stop.limits,
+        confirmed ? "STOP_OBSERVED" : "STOP_REQUESTED_NOT_CONFIRMED",
+      ],
+      observations: confirmed
+        ? [
+            {
+              key: `stop-confirmed:${row.id}`,
+              kind: "stop_confirmed",
+              source: "STUDIO",
+              observedAt: stop.stopObservedAt ?? requestedAt,
+              summary: "L'arrêt est observé dans le mode de qualification. Les effets partiels sont conservés.",
+              mode: "SCRIPTED",
+            },
+          ]
+        : [
+            {
+              key: `stop-unconfirmed:${row.id}`,
+              kind: "stop_unconfirmed",
+              source: "STUDIO",
+              observedAt: requestedAt,
+              summary: "La demande d'arrêt est enregistrée. L'arrêt n'est pas confirmé.",
+              mode: "SCRIPTED",
+            },
+          ],
+    });
+    const nextStatus = confirmed ? "COMPLETED" : locked?.status ?? row.status;
+    await tx
+      .update(effectAttempts)
+      .set({
+        resultJson: JSON.stringify(next),
+        status: nextStatus,
+        updatedAt: new Date(),
+      })
+      .where(eq(effectAttempts.id, row.id));
+    return { status: nextStatus, live: next, confirmed, natural: false };
+  });
+  if (stored.natural) {
     return {
       attemptId: row.id,
-      status: fresh?.status ?? row.status,
-      live: freshLive,
-      limits: [...(freshLive.limits ?? []), "NATURAL_END_WINS"],
+      status: stored.status,
+      live: stored.live,
+      limits: [...(stored.live.limits ?? []), "NATURAL_END_WINS"],
       stopRequested: true as const,
       stopObserved: false,
     };
   }
-  const confirmed = Boolean(stop.stopObservedAt && stop.terminalStatus === "cancelled");
-  const nextLive = mergeAttemptProjection(freshLive, {
-    stopRequestedAt: freshLive.stopRequestedAt ?? requestedAt,
-    stopObservedAt: confirmed ? stop.stopObservedAt : freshLive.stopObservedAt,
-    terminalStatus: confirmed ? "cancelled" : freshLive.terminalStatus ?? "unknown",
-    limits: [
-      ...(freshLive.limits ?? []),
-      ...stop.limits,
-      confirmed ? "STOP_OBSERVED" : "STOP_REQUESTED_NOT_CONFIRMED",
-    ],
-    observations: confirmed
-      ? [
-          {
-            key: `stop-confirmed:${row.id}`,
-            kind: "stop_confirmed",
-            source: "STUDIO",
-            observedAt: stop.stopObservedAt ?? requestedAt,
-            summary: "L'arrêt est observé dans le mode de qualification. Les effets partiels sont conservés.",
-            mode: "SCRIPTED",
-          },
-        ]
-      : [
-          {
-            key: `stop-unconfirmed:${row.id}`,
-            kind: "stop_unconfirmed",
-            source: "STUDIO",
-            observedAt: requestedAt,
-            summary: "La demande d'arrêt est enregistrée. L'arrêt n'est pas confirmé.",
-            mode: "SCRIPTED",
-          },
-        ],
-  });
-  const nextStatus = confirmed ? "COMPLETED" : fresh?.status ?? row.status;
-  const stored = await mergeLockedProjection(
-    row.id,
-    {
-      stopRequestedAt: nextLive.stopRequestedAt,
-      stopObservedAt: nextLive.stopObservedAt,
-      terminalStatus: nextLive.terminalStatus,
-      limits: nextLive.limits,
-      observations: nextLive.observations,
-    },
-    { status: nextStatus },
-  );
-  const storedLive = stored?.live ?? nextLive;
   return {
     attemptId: row.id,
-    status: stored?.status ?? nextStatus,
-    live: storedLive,
-    limits: storedLive.limits ?? [],
+    status: stored.status,
+    live: stored.live,
+    limits: stored.live.limits ?? [],
     stopRequested: true as const,
-    stopObserved: confirmed,
+    stopObserved: stored.confirmed,
   };
 }

@@ -1481,35 +1634,62 @@ export async function reconcileCursorExecution(input: {
   const limits = [...(live.limits ?? [])];
   const plan = JSON.parse(row.planJson) as CursorExecutionPlan;

-  // Re-attach durable observer only for LIVE DISPATCHED with known run handle.
+  // SCRIPTED observation of the same run. A hold leaves it running. No second send.
   if (
-    row.status === "DISPATCHED" &&
-    plan.effectProviderMode === "LIVE" &&
-    live.runId
-  ) {
-    try {
-      const { ensureCursorLiveSupervisor } = await import(
-        "./cursor-live-supervisor"
-      );
-      ensureCursorLiveSupervisor({
-        pilotId: input.pilotId,
-        projectId: input.projectId,
-        attemptId: input.attemptId,
-      });
-    } catch {
-      /* ensure must not block reconcile */
-    }
-  }
-
-  // SCRIPTED phased: advance in-memory run → COMPLETED without a second send.
-  if (
-    row.status === "DISPATCHED" &&
+    (row.status === "DISPATCHED" || row.status === "AMBIGUOUS") &&
     plan.effectProviderMode === "SCRIPTED" &&
     !live.terminalStatus
   ) {
-    const { advanceScriptedRunToFinished } = await import("./cursor-sdk-adapter");
-    const advanced = advanceScriptedRunToFinished(row.id);
-    if (advanced) {
+    const { observeScriptedRun } = await import("./cursor-sdk-adapter");
+    const advanced = observeScriptedRun(row.id);
+    if (advanced && advanced.status === "running") {
+      const observedAt = new Date().toISOString();
+      const running = await mergeLockedProjection(row.id, {
+        agentId: advanced.agentId,
+        runId: advanced.runId,
+        lastActivitySummary: advanced.lastActivitySummary,
+        observationState: "current",
+        observationFreshAt: observedAt,
+        observationSuspensionReason: null,
+        observations: [
+          {
+            key: `takeover:${advanced.runId}`,
+            kind: "takeover",
+            source: "SDK",
+            observedAt,
+            summary: "La prise en charge du run est observée.",
+            mode: "SCRIPTED",
+          },
+          {
+            key: `activity:${advanced.lastActivitySummary}`,
+            kind: "activity",
+            source: "SDK",
+            observedAt,
+            summary: "Le run est toujours en cours.",
+            mode: "SCRIPTED",
+          },
+          ...(advanced.declaredBlockage
+            ? [
+                {
+                  key: `blockage:${advanced.declaredBlockage}`,
+                  kind: "blockage",
+                  source: "SDK" as const,
+                  observedAt,
+                  summary: `Blocage déclaré par la qualification : ${advanced.declaredBlockage}.`,
+                  mode: "SCRIPTED" as const,
+                },
+              ]
+            : []),
+        ],
+      });
+      return {
+        attemptId: row.id,
+        status: running?.status ?? row.status,
+        live: running?.live ?? live,
+        limits,
+      };
+    }
+    if (advanced && advanced.status === "finished") {
       const nextLive: CursorLiveProjection = {
         ...live,
         agentId: advanced.agentId,
@@ -1523,6 +1703,18 @@ export async function reconcileCursorExecution(input: {
           "SCRIPTED_PHASED_RECONCILED",
           "NO_REAL_SIDE_EFFECT",
         ],
+        observationState: "current",
+        observationFreshAt: new Date().toISOString(),
+        observations: [
+          {
+            key: `natural-end:${row.id}`,
+            kind: "natural_end",
+            source: "SDK",
+            observedAt: new Date().toISOString(),
+            summary: "La fin du run est observée. Les restitutions ne sont pas déclarées reçues.",
+            mode: "SCRIPTED",
+          },
+        ],
       };
       if (claim && isClaimActive(claim)) {
         await persistCursorOwnedResult({
@@ -1758,7 +1950,8 @@ export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed
   let resumed = 0;
   let skipped = 0;
   for (const row of rows) {
-    if (priorSendMayHaveOccurred(row.resultJson) || !row.decisionId) {
+    const live = parseLive(row.resultJson);
+    if (live.stopRequestedAt || priorSendMayHaveOccurred(row.resultJson) || !row.decisionId) {
       skipped += 1;
       continue;
     }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index 76a21698..e80e79bf 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -81,7 +81,12 @@ export async function claimCursorAttempt(
     if (!current || current.status !== fromStatus || current.kind !== "CURSOR_EXECUTION") return null;
     await lockRealization(tx, current.projectId);
     const row = (
-      await tx.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, attemptId))
+        .for("update")
+        .limit(1)
     )[0];
     if (!row || row.status !== fromStatus) return null;
     let plan: { contractId?: string; contractKey?: string } = {};
@@ -126,6 +131,8 @@ export async function claimCursorAttempt(
       if (error instanceof StudioError) return null;
       throw error;
     }
+    const prevLive = parseProjection(row.resultJson);
+    if (prevLive.stopRequestedAt && !effectAlreadyObservable(prevLive)) return null;
     const prev = readClaim(row.resultJson);
   if (fromStatus === "AMBIGUOUS") {
     if (isClaimActive(prev, now.getTime())) return null;
@@ -166,6 +173,7 @@ export async function claimCursorAttempt(
           eq(effectAttempts.id, attemptId),
           eq(effectAttempts.status, fromStatus),
           eq(effectAttempts.kind, "CURSOR_EXECUTION"),
+          sql`NULLIF(${effectAttempts.resultJson}::jsonb->>'stopRequestedAt', '') IS NULL`,
         );
     const claimed = await tx
       .update(effectAttempts)
@@ -231,6 +239,10 @@ export async function persistCursorOwnedResult(input: {
   });
 }

+function effectAlreadyObservable(live: CursorLiveProjection): boolean {
+  return Boolean(live.providerInvokedAt || live.ackReceivedAt || live.runObservedAt || live.agentId || live.runId);
+}
+
 function parseProjection(resultJson: string | null | undefined): CursorLiveProjection {
   try {
     return JSON.parse(resultJson || "{}") as CursorLiveProjection;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
index ef031323..3e83745b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
@@ -7,7 +7,7 @@
  * Process restart: call resumeDispatchedLiveSupervisors() (observation only).
  */

-import { and, eq } from "drizzle-orm";
+import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts } from "@/db/schema";
 import type { CursorExecutionPlan, CursorLiveProjection } from "./types";
@@ -59,8 +59,20 @@ function isTerminalStatus(status: string, live: CursorLiveProjection): boolean {
   return t === "finished" || t === "error" || t === "cancelled";
 }

+let supervisorClock: (() => number) | null = null;
+
+export function __setCursorSupervisorClockForTests(clock: (() => number) | null): void {
+  supervisorClock = clock;
+}
+
 function nowMs(): number {
-  return Date.now();
+  return supervisorClock ? supervisorClock() : Date.now();
+}
+
+export async function __tickCursorLiveSupervisorForTests(attemptId: string): Promise<void> {
+  const entry = store().get(attemptId);
+  if (!entry || entry.stopped) return;
+  await tickOnce(entry);
 }

 async function tickOnce(entry: SupervisorEntry): Promise<void> {
@@ -236,8 +248,8 @@ export async function resumeDispatchedLiveSupervisors(): Promise<{
     .from(effectAttempts)
     .where(
       and(
-        eq(effectAttempts.status, "DISPATCHED"),
         eq(effectAttempts.kind, "CURSOR_EXECUTION"),
+        sql`${effectAttempts.status} in ('DISPATCHED', 'AMBIGUOUS')`,
       ),
     );

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index e9289883..c69abb06 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -234,8 +234,10 @@ const scriptedRuns = new Map<
     status: "running" | "finished" | "error" | "cancelled";
     instructionFingerprint: string;
     resultText: string;
+    observationsLeft: number;
   }
 >();
+let scriptedObserveFaultsLeft: number | null = null;

 const scriptedTransmissions = new Map<string, string>();

@@ -246,6 +248,72 @@ export function readScriptedTransmission(attemptId: string): string | null {
 export function __resetScriptedCursorRunsForTests(): void {
   scriptedRuns.clear();
   scriptedTransmissions.clear();
+  scriptedObserveFaultsLeft = null;
+}
+
+function scriptedHoldCount(): number {
+  const raw = Number(process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS || "0");
+  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
+}
+
+function consumeScriptedObserveFault(): boolean {
+  if (scriptedObserveFaultsLeft === null) {
+    const raw = Number(process.env.SFIA_CURSOR_SCRIPTED_OBSERVE_FAULTS || "0");
+    scriptedObserveFaultsLeft = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
+  }
+  if (scriptedObserveFaultsLeft <= 0) return false;
+  scriptedObserveFaultsLeft -= 1;
+  return true;
+}
+
+export type ScriptedObservation = {
+  agentId: string;
+  runId: string;
+  status: "running" | "finished" | "error" | "cancelled";
+  resultText: string | null;
+  lastActivitySummary: string;
+  declaredBlockage: string | null;
+};
+
+/** Observe one scripted run. A hold keeps it running. The first observation does not finish it when a hold is set. */
+export function observeScriptedRun(attemptId: string): ScriptedObservation | null {
+  const existing = scriptedRuns.get(attemptId);
+  if (!existing) return null;
+  if (consumeScriptedObserveFault()) {
+    throw new Error("SCRIPTED_OBSERVE_UNAVAILABLE");
+  }
+  if (existing.status !== "running") {
+    return {
+      agentId: existing.agentId,
+      runId: existing.runId,
+      status: existing.status,
+      resultText: existing.resultText,
+      lastActivitySummary:
+        existing.status === "finished" ? "SCRIPTED_ALREADY_FINISHED" : `SCRIPTED_${existing.status.toUpperCase()}`,
+      declaredBlockage: null,
+    };
+  }
+  if (existing.observationsLeft > 0) {
+    existing.observationsLeft -= 1;
+    const declared = (process.env.SFIA_CURSOR_SCRIPTED_BLOCKAGE || "").trim();
+    return {
+      agentId: existing.agentId,
+      runId: existing.runId,
+      status: "running",
+      resultText: null,
+      lastActivitySummary: "SCRIPTED_OBSERVATION_RUNNING",
+      declaredBlockage: declared || null,
+    };
+  }
+  existing.status = "finished";
+  return {
+    agentId: existing.agentId,
+    runId: existing.runId,
+    status: "finished",
+    resultText: existing.resultText,
+    lastActivitySummary: "SCRIPTED_OBSERVATION_FINISHED",
+    declaredBlockage: null,
+  };
 }

 /** When true, SCRIPTED returns DISPATCHED/RUNNING first; reconcile advances to finished. */
@@ -253,6 +321,11 @@ export function isScriptedPhasedMode(env: NodeJS.ProcessEnv = process.env): bool
   return (env.SFIA_CURSOR_SCRIPTED_PHASED || "").trim() === "1";
 }

+export function __setScriptedObservationsLeftForTests(attemptId: string, left: number): void {
+  const existing = scriptedRuns.get(attemptId);
+  if (existing) existing.observationsLeft = left;
+}
+
 export function getScriptedRun(attemptId: string) {
   return scriptedRuns.get(attemptId) ?? null;
 }
@@ -360,6 +433,7 @@ export async function dispatchCursorRun(
       status: phased ? "running" : "finished",
       instructionFingerprint: input.instructionFingerprint,
       resultText,
+      observationsLeft: phased ? scriptedHoldCount() : 0,
     });
     // C12 T-04 — same DROP_ACK fault as LIVE (deterministic SCRIPTED path).
     if ((process.env.SFIA_CURSOR_FAULT_AFTER_SEND || "").trim().toUpperCase() === "DROP_ACK") {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 5877c708..45af7e9a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -64,6 +64,8 @@ export const continuityTestHooks: {
   beforePrepareLock: null | (() => Promise<void>);
   beforeAuthorityLock: null | (() => Promise<void>);
   afterClaimBeforeRecheck: null | (() => Promise<void>);
+  beforeProviderCall: null | (() => Promise<void>);
+  beforeStopOutcomeWrite: null | (() => Promise<void>);
 } = {
   beforeReadyLock: null,
   beforeVersionLock: null,
@@ -71,6 +73,8 @@ export const continuityTestHooks: {
   beforePrepareLock: null,
   beforeAuthorityLock: null,
   afterClaimBeforeRecheck: null,
+  beforeProviderCall: null,
+  beforeStopOutcomeWrite: null,
 };

 type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 5f9a3123..b955ea97 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -144,6 +144,8 @@ export type CursorLiveProjection = {
   /** Exact payload handed to the adapter, and its UTF-8 fingerprint. */
   transmissionText?: string | null;
   transmissionFingerprint?: string | null;
+  /** Set under the row lock immediately before the provider call. Absent means the call has not been committed. */
+  providerInvokedAt?: string | null;
   observations?: Array<{
     key: string;
     kind: string;
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
index 96d7666b..9ac12e9a 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
@@ -18,9 +18,18 @@ import {
   noteObservationUnavailable,
   prepareCursorExecution,
   requestStopCursorExecution,
+  resumeAuthorizedAttemptsWithoutEffect,
 } from "@/domains/execution/cursor-attempt-service";
 import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
 import { readClaim } from "@/domains/execution/claim-lease";
+import { continuityTestHooks } from "@/domains/execution/realization-continuity";
+import { readScriptedTransmission, __setScriptedObservationsLeftForTests } from "@/domains/execution/cursor-sdk-adapter";
+import {
+  __setCursorSupervisorClockForTests,
+  __tickCursorLiveSupervisorForTests,
+  getCursorLiveSupervisor,
+  stopCursorLiveSupervisor,
+} from "@/domains/execution/cursor-live-supervisor";
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
 import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
@@ -65,13 +74,20 @@ describe("PostgreSQL attempt supervision", () => {
     process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
   });

-  afterEach(() => {
+  afterEach(async () => {
+    const { continuityTestHooks } = await import("@/domains/execution/realization-continuity");
+    continuityTestHooks.beforeProviderCall = null;
+    continuityTestHooks.beforeStopOutcomeWrite = null;
     delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
+    delete process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS;
+    delete process.env.SFIA_CURSOR_SCRIPTED_OBSERVE_FAULTS;
+    delete process.env.SFIA_CURSOR_SCRIPTED_BLOCKAGE;
     __resetScriptedCursorRunsForTests();
   });

   it("keeps the payload and the STOP when observation and a second STOP run together", async () => {
     process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
+    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "20";
     const seeded = await seedPilotProjectWithCognitiveFiliation();
     const contract = await createTechnicalContract({
       pilotId: seeded.pilotId,
@@ -191,5 +207,191 @@ describe("PostgreSQL attempt supervision", () => {
       const lateLive = JSON.parse(late?.resultJson || "{}") as { stopRequestedAt?: string };
       expect(lateLive.stopRequestedAt).toBe(live.stopRequestedAt);
     }
+    stopCursorLiveSupervisor(prepared.attemptId, "TEST");
+  });
+
+  async function authorizedAttempt() {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const contract = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: "c3-gate",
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
+    return { seeded, prepared };
+  }
+
+  it("does not call the adapter when STOP is already stored on an authorized attempt", async () => {
+    const { seeded, prepared } = await authorizedAttempt();
+    await requestStopCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    await expect(
+      dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+    ).rejects.toThrow(/aucun appel fournisseur/);
+    expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
+    const again = await resumeAuthorizedAttemptsWithoutEffect();
+    expect(again.resumed).toBe(0);
+    expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
+  });
+
+  it("lets a STOP that commits before the provider gate cancel the call", async () => {
+    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
+    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "5";
+    const { seeded, prepared } = await authorizedAttempt();
+    let release: () => void = () => undefined;
+    const entered = new Promise<void>((resolve) => {
+      continuityTestHooks.beforeProviderCall = async () => {
+        resolve();
+        await new Promise<void>((done) => {
+          release = done;
+        });
+      };
+    });
+    const pending = dispatchCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    await entered;
+    await requestStopCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    release();
+    const result = await pending;
+    expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
+    expect(result.live.stopRequestedAt).toBeTruthy();
+    expect(result.limits?.join(" ")).toContain("STOP_WON_BEFORE_PROVIDER");
   });
+
+  it("does not let a late STOP overwrite an observed natural end", async () => {
+    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
+    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "5";
+    const { seeded, prepared } = await authorizedAttempt();
+    await dispatchCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    continuityTestHooks.beforeStopOutcomeWrite = async () => {
+      const row = (
+        await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+      )[0];
+      const live = JSON.parse(row?.resultJson || "{}") as Record<string, unknown>;
+      live.terminalStatus = "finished";
+      await db
+        .update(effectAttempts)
+        .set({ status: "COMPLETED", resultJson: JSON.stringify(live), updatedAt: new Date() })
+        .where(eq(effectAttempts.id, prepared.attemptId));
+    };
+    const stopped = await requestStopCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(stopped.limits.join(" ")).toContain("NATURAL_END_WINS");
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+    )[0];
+    const live = JSON.parse(row?.resultJson || "{}") as {
+      terminalStatus?: string;
+      transmissionFingerprint?: string;
+      stopRequestedAt?: string;
+    };
+    expect(live.terminalStatus).toBe("finished");
+    expect(live.transmissionFingerprint).toBeTruthy();
+    expect(live.stopRequestedAt).toBeTruthy();
+    stopCursorLiveSupervisor(prepared.attemptId, "TEST");
+  });
+
+  it("observes a long scripted run, recovers freshness, and stops on the observed end", async () => {
+    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
+    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "900";
+    process.env.SFIA_CURSOR_SCRIPTED_OBSERVE_FAULTS = "1";
+    let now = 0;
+    __setCursorSupervisorClockForTests(() => now);
+    const { seeded, prepared } = await authorizedAttempt();
+    await dispatchCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(getCursorLiveSupervisor(prepared.attemptId)?.stopped).toBe(false);
+    await new Promise((resolve) => setTimeout(resolve, 50));
+    now = 120_000;
+    for (let tick = 0; tick < 801; tick += 1) {
+      now += 3000;
+      await __tickCursorLiveSupervisorForTests(prepared.attemptId);
+    }
+    const midway = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+    )[0];
+    const midLive = JSON.parse(midway?.resultJson || "{}") as {
+      observationState?: string;
+      observationFreshAt?: string | null;
+      observations?: Array<{ kind: string }>;
+      terminalStatus?: string | null;
+    };
+    expect(midway?.status).toBe("DISPATCHED");
+    expect(midLive.terminalStatus ?? null).toBeNull();
+    expect(midLive.observationState).toBe("current");
+    expect(midLive.observationFreshAt).toBeTruthy();
+    expect(midLive.observations?.some((item) => item.kind === "transmission")).toBe(true);
+    expect(midLive.observations?.some((item) => item.kind === "takeover")).toBe(true);
+    __setScriptedObservationsLeftForTests(prepared.attemptId, 0);
+    now += 3000;
+    await __tickCursorLiveSupervisorForTests(prepared.attemptId);
+    const done = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+    )[0];
+    const doneLive = JSON.parse(done?.resultJson || "{}") as {
+      terminalStatus?: string;
+      observations?: Array<{ kind: string }>;
+    };
+    expect(done?.status).toBe("COMPLETED");
+    expect(doneLive.terminalStatus).toBe("finished");
+    expect(doneLive.observations?.some((item) => item.kind === "natural_end")).toBe(true);
+    expect(getCursorLiveSupervisor(prepared.attemptId)?.stopped).toBe(true);
+    await noteObservationUnavailable({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      reason: "LATE",
+    });
+    const afterGap = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+    )[0];
+    const afterLive = JSON.parse(afterGap?.resultJson || "{}") as { terminalStatus?: string };
+    expect(afterGap?.status).toBe("COMPLETED");
+    expect(afterLive.terminalStatus).toBe("finished");
+    __setCursorSupervisorClockForTests(null);
+  }, 120_000);
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
index 1271417e..76bd72cb 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
@@ -1,11 +1,34 @@
 import { describe, expect, it } from "vitest";
 import {
+  boundObservations,
   mergeAttemptProjection,
   supervisorKeepsWatching,
 } from "@/domains/execution/attempt-observation";
 import { stopCursorRun, __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";

 describe("attempt observation", () => {
+  it("keeps determinant facts when repetitive observations pass forty", () => {
+    const repetitive = Array.from({ length: 45 }, (_, index) => ({
+      key: `activity:${index}`,
+      kind: "activity",
+      source: "SDK" as const,
+      observedAt: "2026-11-30T10:00:00.000Z",
+      summary: `tick ${index}`,
+      mode: "SCRIPTED" as const,
+    }));
+    const determinant = {
+      key: "stop-requested:efx",
+      kind: "stop_requested" as const,
+      source: "STUDIO" as const,
+      observedAt: "2026-11-30T10:00:00.000Z",
+      summary: "Arrêt demandé",
+      mode: "SCRIPTED" as const,
+    };
+    const bounded = boundObservations([...repetitive, determinant]);
+    expect(bounded.some((item) => item.key === determinant.key)).toBe(true);
+    expect(bounded.filter((item) => item.kind === "activity").length).toBeLessThanOrEqual(39);
+  });
+
   it("keeps watching past the historical forty minutes when the run is not terminal", () => {
     expect(
       supervisorKeepsWatching({ elapsedMs: 50 * 60 * 1000, realizationTerminal: false }),
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c13-live-supervisor.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c13-live-supervisor.test.ts
index 1d3b6f88..acb25ebb 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c13-live-supervisor.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c13-live-supervisor.test.ts
@@ -70,4 +70,34 @@ describe("ML5 C13 cursor live supervisor registry", () => {
     ]);
     mod.stopCursorLiveSupervisor("efx_b");
   });
+
+  it("keeps the real supervisor past 800 ticks until an observed end", async () => {
+    let calls = 0;
+    vi.doMock("@/domains/execution/cursor-attempt-service", () => ({
+      reconcileCursorExecution: vi.fn(async () => {
+        calls += 1;
+        if (calls > 801) {
+          return { status: "COMPLETED", live: { terminalStatus: "finished", runId: "run_long" } };
+        }
+        return { status: "DISPATCHED", live: { terminalStatus: null, runId: "run_long" } };
+      }),
+    }));
+    const mod = await import("@/domains/execution/cursor-live-supervisor");
+    let now = 0;
+    mod.__setCursorSupervisorClockForTests(() => now);
+    mod.ensureCursorLiveSupervisor({
+      pilotId: "p1",
+      projectId: "proj1",
+      attemptId: "efx_long",
+    });
+    await new Promise((resolve) => setTimeout(resolve, 30));
+    while ((mod.getCursorLiveSupervisor("efx_long")?.stopped ?? true) === false && calls <= 801) {
+      now += 3000;
+      await mod.__tickCursorLiveSupervisorForTests("efx_long");
+    }
+    expect(calls).toBeGreaterThan(800);
+    expect(mod.getCursorLiveSupervisor("efx_long")?.stopped).toBe(true);
+    expect(mod.getCursorLiveSupervisor("efx_long")?.stopReason).toBe("TERMINAL");
+    mod.__setCursorSupervisorClockForTests(null);
+  });
 });
```
