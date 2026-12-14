# Review Pack — TRA-01 ensemble 2 — finition produit de l'activité de Nora

Cycle 8 — Delivery. Critical. SEF v0.2. SFIA v2.6. Review Pack FULL. Mono-cycle.

Verdict :

PRODUCT OUTCOME PARTIAL — EARLY BUSINESS ORIENTATION DECISION REQUIRED.

La réception Morris reste obligatoire. TRA-01 ensemble 2 n'est pas clos. Ensemble 3 NOT STARTED. B1/B2 OPEN. N08 NOT RUN. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Version `0.0.0-dev`. Schéma `033_provider_usage_accounting_scope`. Aucune migration. Aucune dépendance. RECETTE non modifiée.

## 1. Résultat utilisateur

Morris a confirmé le rétablissement conversationnel E5. Il n'a pas accepté le résultat d'activité. Sur le projet SFIA — Synchronisation Notion, il ne voyait pas le travail métier de Nora. « Orientation du travail » ne lui apportait rien. L'historique reproduisait le bandeau LIVE. Le doublon persistait.

Ce candidat retire le titre générique, la fausse mission et le doublon. Il affiche une finalité lorsque Nora l'a réellement produite pendant un appel d'outil. Il ne peut pas afficher une finalité pendant un tour sans outil, parce que l'invocation nominale reste `stream: false` et qu'aucune qualification n'existe avant son retour. Cette limite n'a pas été contournée.

## 2. Les six questions d'orientation

1. Ce qui empêchait le Pilote de voir l'objectif. `service.ts` écrivait, avant Nora, l'objectif provisoire « Orientation du travail à partir de la demande du Pilote ». `resolveActivityDisplayHeadline` prenait cet objectif comme titre, même lorsqu'un `activityPurpose` existait déjà sur `nora.operation.engaged`. `groupKeyForPhase` classait `allocation.admission` en mission parce que « admission » contient « mission ».

2. Ce qui a changé. Le titre vivant préfère le dernier `activityPurpose` non générique. Sans finalité, le bandeau dit « Nora prépare sa réponse ». Le groupe « Orientation du travail » n'est plus créé s'il ne contient que le libellé provisoire. L'allocation a sa propre catégorie. À la fin de l'invocation déjà réalisée, un `qualification.goal` qui n'est pas le texte du Pilote est enregistré sur l'objectif terminal. Aucune invocation n'a été ajoutée. `stream` n'a pas changé. La politique cognitive n'a pas changé.

3. Moment de disponibilité. Pour un outil de lecture, `activityPurpose` est écrit au début de l'outil, avant son résultat, donc pendant le tour. Pour une qualification, `goal` n'existe qu'au retour de `run()`. Il est alors persisté, avant le message ASSISTANT, mais après l'attente. Il n'est pas une orientation anticipée.

4. Affichage avant la réponse finale. S'il existe, le `activityPurpose` est la ligne principale du bandeau LIVE. L'allocation et les sources sont dans « Activité détaillée », pas dans le titre.

5. Lorsque la finalité manque. Le Pilote voit « Nora prépare sa réponse », l'état et la durée si elle est connue. Pas de groupe vide. Pas de mission inventée. Pas d'allocation présentée comme le travail métier.

6. Limite sans appel supplémentaire. Un tour qui ne consulte aucun outil ne produit aucune finalité publique avant la fin de l'invocation. Le tour de réception Notion en est la preuve. Inventer une reformulation de la demande, extraire un raisonnement ou ajouter un appel serait hors contrat.

## 3. Cartographie temporelle

Acceptation du tour, puis objectif provisoire `provisional: true`, puis rattachement au travail cognitif, puis admission d'allocation, puis `run()` avec `stream: false`. Pendant `run()`, les outils de lecture peuvent écrire `nora.operation.engaged` avec `activityPurpose`. Au retour seulement, la qualification porte éventuellement `goal`. Ensuite clôture de l'objectif et message ASSISTANT.

Ne sont pas une finalité de Nora : le texte du Pilote, l'objectif provisoire, l'objectif d'un travail précédent, `intentSummary` replié sur la demande, une allocation, deux événements RUNNING.

## 4. Stratégie retenue et options non prises

Retenu : afficher ce que Nora a déjà produit, au moment où le fait existe. Fallback neutre sinon. Enregistrer le `goal` de la qualification existante s'il n'est pas la demande.

Non pris, et à arbitrer si Morris veut une orientation avant tout outil :

- Invocation de qualification supplémentaire uniquement pour le bandeau. Coût : un tour fournisseur de plus à chaque message. Interdit sans arbitrage.
- Passage du Runner en streaming pour extraire un objectif en cours de génération. Changement structurant du contrat SDK. Le contenu utile n'est pas attesté avant la fin avec le contrat actuel.
- Reformulation déterministe de la demande, classification linguistique, ou superviseur. Interdits.

## 5. Preuve temporelle

Tour Notion `tcmd_aa7fbc4e-823f-4c03-9da2-b70789836df3`, projet `proj_597aaef0-c38d-49f1-9dbd-46687af9cd31`. Créé `2026-12-14 18:13:18Z` (19:13 Europe/Paris). Statut COMPLETE. Un message utilisateur, un message assistant à `18:13:43Z`. Aucun second tour depuis `17:50Z`. Huit observations d'usage, deux contributions. Faits d'activité, non modifiés : `nora.objective` RUNNING provisoire, `allocation.admission` COMPLETED, `nora.objective` COMPLETED. Aucun `activityPurpose`. Aucune finalité n'a donc été visible pendant ces 25 secondes. Ce n'est pas une preuve LIVE d'orientation.

Tour d'investigation déjà consommé `tcmd_3798f73f-54f7-4efd-910c-1f908d04eccb`. Les faits `nora.operation.engaged` portent la finalité « Rechercher les échanges antérieurs qui définissent le contrat d'observabilité ou ses preuves. » Elle est visible dans l'historique servi par ce build. Ce rendu est historique. Il ne prouve pas une nouvelle orientation produite pendant un tour de ce cycle. LIVE NOT EXERCISED. Aucun appel fournisseur lancé par Cursor.

## 6. Disposition E1 à E7

E1. `requestTerminal` est borné à 12 secondes. Chaque lecture du drain est bornée à 4 secondes. Une erreur de lecture ne relance pas la conversation. Le compositeur n'attend plus une lecture sans limite. Réserve : le délai n'a pas été exercé par une horloge de test dédiée.

E2. `drainActivityPages` renvoie les pages déjà reçues si une lecture échoue. Une continuation vide ne remplace plus l'historique déjà affiché. Le curseur reste le dernier fait fusionné.

E3. Le titre vivant ne prend plus le dernier RUNNING historique générique. Il prend le dernier `activityPurpose` exprimé. Un objectif provisoire ne reste pas affiché comme finalité.

E4. Le projet réinitialise l'horloge au départ du tour sur « Nora prépare sa réponse ». L'historique ne pulse pas et n'affiche pas de minuteur actif. Un refus local ne devient pas l'échec du tour : le badge global n'utilise toujours pas `anyFailed`. `degraded` reste porté par les limites déjà projetées. Réserve : la fraîcheur réseau n'a pas été coupée dans le navigateur pendant ce cycle.

E5. Conservé. Un 404 n'est une absence que si `errorCategory` est `TURN_NOT_FOUND`. Un 404 générique et un HTTP 200 incomplet sont indisponibles et ne provoquent pas de POST. `recoverOrphanPendingFromMessages` exige `clientTurnKey`. Le même texte seul ne retire plus l'intention. Le tour Notion après 18:57 est unique : `tcmd_aa7fbc4e-823f-4c03-9da2-b70789836df3`. La cause de la perte de session et la réserve Better Auth restent ouvertes. Le projet Notion n'a pas été modifié.

E6. `groupKeyForPhase` traite `allocation.` avant toute mission, et `nora.mission` par préfixe exact. Une allocation admise n'est pas une consultation. Les étapes `STEP` terminées sont « Terminée ». L'algorithme d'allocation n'est pas modifié. Demandé, admis et appliqué restent des champs distincts.

E7. Le bandeau de bas de fil n'existe que pendant `preparing`, dans le projet et dans le sas. Après la réponse, une entrée « Activité de cette réponse » est rattachée par `turnCommandId`. Le mode historique n'affiche pas l'en-tête LIVE, le badge, le pulse, le second bouton, ni « Issue du tour ». La projection reste `buildActivityGroups`.

## 7. Fichiers

Aucun fichier créé. Aucun moteur nouveau.

Modifiés, observation et restitution seulement :

- `web/src/domains/conversation/activity-labels.ts`
- `web/src/domains/conversation/activity-client.ts`
- `web/src/domains/conversation/service.ts` — un enregistrement du `goal` déjà retourné
- `web/src/domains/pilotage/thread-recovery.ts`
- `web/src/components/figma/NoraConversation.tsx`
- `web/src/components/figma/NoraLiveActivity.tsx`
- `web/src/components/figma/PreparationConversation.tsx`
- `web/src/app/projects/[projectId]/page.tsx`
- `web/tests/unit/activity-labels.test.ts`
- `web/tests/unit/thread-pending-turn-in-progress.test.ts`
- as-built : contrat UX, suivi, delivery-history

`git diff --stat a3cf01f1b8d4bad48456933f104472276800a494..bd67d50f5491f080339a7d9b4669260cc9a22051` : 10 fichiers, +187 / −33, hors documentation.

## 8. Preuves P1 à P12

P1. DETERMINISTIC. Sans finalité, le titre actif est « Nora prépare sa réponse ». Le groupe générique est absent. Test `activity-labels.test.ts`.

P2. BROWSER OBSERVED sur l'historique du tour `tcmd_3798f73f-54f7-4efd-910c-1f908d04eccb`. La finalité d'outil est la ligne principale. LIVE NOT EXERCISED pour un tour nouveau.

P3. Le `goal` de qualification existant est conservé s'il diffère de la demande. Test `publicQualificationGoal`. Aucune invocation ajoutée. Pendant l'attente sans outil, le fallback neutre reste. LIVE NOT EXERCISED.

P4. BROWSER OBSERVED. Le même historique montre pourquoi la recherche a eu lieu et « Consultation des sources · 1 inaccessible ».

P5. BROWSER OBSERVED. « Allocation cognitive · Allocation admise gpt-6-luna ». Aucune « Mission spécialisée ». Aucune « Consultée » sur l'allocation. DETERMINISTIC : le test refuse la clé `mission` pour `allocation.admission`.

P6. NOT EXERCISED. Aucune mission spécialisée n'a été lancée. La classification `nora.mission` par préfixe est en place. Pas de délégation forcée.

P7. BROWSER OBSERVED. Après la réponse, le compositeur n'a pas de second bandeau. Une seule entrée dans le message.

P8. BROWSER OBSERVED. Historique sans en-tête LIVE, sans second bouton, sans statut anglais, sans minuteur.

P9. DETERMINISTIC partiel. Le drain renvoie les faits déjà lus. Le compositeur n'est pas relancé par une erreur d'observation. La coupure réseau navigateur n'a pas été rejouée.

P10. Le rattachement reste `turnCommandId`. Une continuation vide ne vide pas l'historique. La navigation de deux projets au-delà de l'isolation du Pilote de session n'a pas mélangé les fils : le projet Notion est refusé à la session de l'agent.

P11. DETERMINISTIC. 404 générique et 200 incomplet ne sont pas une absence. Le même contenu sans clé ne retire pas l'intention. Le tour Notion réel est unique. Aucun POST effectué sur ce projet.

P12. BROWSER OBSERVED desktop et largeur 390. Le fil, les rails et le compositeur sont conservés. La visionneuse ouverte, le clavier et la réduction d'animation n'ont pas été reparcourus dans ce cycle.

## 9. LIVE-Q01 à LIVE-Q16

Les exigences précédentes restent. Ce cycle ne les remplace pas. Q visuelles rejouées sur l'historique existant : bandeau absent après réponse, finalité lisible, allocation distincte, largeur 390, pas de doublon. Non rejouées en LIVE : un tour simple en cours, une mission, une perte réseau, une pagination de plus de 200 faits sur un tour nouveau. Le tour historique de 291 faits n'a pas été réécrit. Ses compteurs restent ceux de la section 19 du contrat.

## 10. Captures

Locales uniquement. ChatGPT ne les voit pas dans ce dépôt.

- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/tra01-history-purpose-allocation.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/tra01-history-390-activity.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/tra01-history-investigation-open.png`

Scénario : historique du tour `tcmd_3798f73f-54f7-4efd-910c-1f908d04eccb` sur Adaptive S3. Résultat : finalité, sources inaccessibles, allocation cognitive, pas de bandeau au-dessus du compositeur. Limite : ce n'est pas un tour LIVE de ce cycle. Le projet Notion n'est pas accessible dans la session navigateur de l'agent. Aucun message n'y a été envoyé.

## 11. Tests

`activity-labels.test.ts`, `thread-pending-turn-in-progress.test.ts`, `nora-activity-error-banner.test.ts`, `ml5-activity-hierarchy.test.ts`, `activity-purpose.test.ts` : PASS sur le candidat. PostgreSQL de consolidation non rejoué : le ledger n'est pas modifié. `git diff --check` sans écart sur le diff de code.

## 12. Git et runtime

HEAD d'entrée `a3cf01f1b8d4bad48456933f104472276800a494`. Branche `feat/next-observability-finops`. Worktree `/Users/morris/Projects/sfia-wt-next-observability-finops`.

Source servie `bd67d50f5491f080339a7d9b4669260cc9a22051`. Arbre web `5fea33f0bcb6eefb826e7519911f93f4c7c4a2cc`, identique sur le commit documentaire `3751620b30752dcea3f6150d2e51422b48bdcc10`. BUILD_ID `Z-tsjH6ixwt-XmnC5pQ_M`. DEV `http://127.0.0.1:3100`, pid d'écoute 13022, pid qualify 12974. RECETTE `http://127.0.0.1:3200`, pid 39419. Lane DEV. Schéma 033. Version `0.0.0-dev`.

## 13. Décisions non prises et réserves

Orientation métier avant tout outil : décision Morris / ChatGPT requise. Trois options au §4.

Réserves ouvertes : cause de la perte de session du 14/12 à 18:57 ; cookies Better Auth non préfixés par la lane ; mission spécialisée NOT EXERCISED ; aucun nouveau tour LIVE ; délai E1 non minuté par un test ; coupure réseau non rejouée.

## 14. Instruction ChatGPT

Avant toute réponse à Morris, lire indépendamment :

SOURCE 1 — `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, commit et blob publiés avec ce cycle.

SOURCE 2 — `feat/next-observability-finops`, source servie `bd67d50f5491f080339a7d9b4669260cc9a22051`, HEAD documentaire `3751620b30752dcea3f6150d2e51422b48bdcc10`, arbre web `5fea33f0bcb6eefb826e7519911f93f4c7c4a2cc`, BUILD_ID `Z-tsjH6ixwt-XmnC5pQ_M`, et le diff depuis `a3cf01f1b8d4bad48456933f104472276800a494`.

Vérifier dans le code, pas dans ce résumé : qu'aucune invocation cognitive n'a été ajoutée ; que `stream: false` est inchangé ; que `allocation.admission` n'est plus une mission ; que le bandeau LIVE disparaît après la réponse ; qu'un 404 sans `TURN_NOT_FOUND` ne rejoue pas ; que le `goal` n'est pas publié s'il répète la demande du Pilote ; que le tour Notion n'a pas été modifié.

Ne pas déclarer l'orientation anticipée acquise.
