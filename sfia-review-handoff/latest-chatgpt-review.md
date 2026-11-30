# Review Pack FULL — Convergence UX/UI du parcours de réalisation

Date et heure : 2026-11-30T19:15:12Z
GO Morris : explicite, borné à la convergence UX/UI du lot 2, aux corrections CR-C5 associées, à la publication produit DEV et au Review Handoff. Aucun PR, merge, promotion, run LIVE métier nouveau, ni ouverture des lots 3 ou 4.
Cycle : 8 — Delivery / implémentation. Profil Critical. Typologie EVOL/INC. SEF D3. Environnement DEV. Version 0.0.0-dev. NO RELEASE. NOT ADOPTED.
Exécutant : Cursor. Revue technique attendue : ChatGPT. Revue visuelle : Morris, personnelle, sur DEV.

## 1. Git Truth

Initial, vérifié avant modification :

- Workspace : /Users/morris/Projects/sfia-wt-next-ml5-20261123
- Remote : https://github.com/mcleland147/sfia-workspace.git
- Branche produit : sfia/next-ml5-integrated-delivery-20261123
- HEAD initial : 5c7b48f864bf5ed63322d507278b360e10f55321
- Tree initial : 8bdfe8254d834d4a42f047198ec6062ca6dea7e2
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire : docs/next-openai-studio-convergence-20261126 @ 9c93abc916c8db191d3127c8279bc0575ca99711
- Handoff initial : c82b88dca3f5346290542ec8cfacca5b39324c30
- Blob handoff initial : 82fb3f0f66bf1a3bdedd06d1e824c2d563f7fc3e
- Index propre. Temporaires historiques non suivis conservés et exclus.

Final :

- HEAD produit : d9449d0d4a075a599fa7de9d51237a7943dc8190
- Parent : 5c7b48f864bf5ed63322d507278b360e10f55321
- Tree : eee2e89857b8c701470c736aa67496f2367e89e5
- Message : feat(next): converge the governed realization journey
- Distant produit, ls-remote : d9449d0d4a075a599fa7de9d51237a7943dc8190
- Fast-forward 5c7b48f8..d9449d0d. Aucun force-push, aucun push main, aucun PR.
- 15 fichiers, +877 / -26.

## 2. Sources lues

SFIA v2.6 déjà ancré : routing 3315bbae4757ad42255d16cba47d9e32be2a7842, template f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1, guardrails 675de2df07602d8f88d51ee03ddddd4ca4ebd2ea, operating model 673545f945e0ba1e9e57647c0c316bbc46c1a402.
Conception v0.16 et suivi ML5 lus au cycle précédent, blobs 0ef923dd918631513807ba25453caeda6b1685f2 et 59a47605ec4d2394a4eff852678f41e5eb53aeef. La branche documentaire n'est pas modifiée.
Figma, lecture seule, fichier itgvCulInEnFY6DvgIegvP, page 1209:2, session 2c953532-8617-4ba7-9b74-d7ae2f1d9501. Métadonnées natives des frames de suivi. Aucune écriture Figma.
Propriétaires runtime lus : CursorRealizationSurface, realization-presentation, restitution-format, triple-restitution, cursor-attempt-service, SafeMarkdown, routes stop/reconcile/restitution.
Handoff précédent c82b88dc conservé comme preuve de collecte C5. Verdict antérieur inchangé : C5 — REAL RESTITUTION COLLECTED — DOCUMENTED FORMAT OR INTEGRITY RESERVES.

## 3. Contrat visuel extrait avant code

Verdict préalable : FIGMA CONTRACT READY — READY FOR DELIVERY.
Capture : métadonnées Figma MCP du 30 novembre 2026, session 2c953532-8617-4ba7-9b74-d7ae2f1d9501. Les node IDs ne sont pas traités comme une version immuable. get_design_context n'a pas été appelé sur les neuf frames : la hiérarchie, les textes et les dimensions natives suffisaient. Aucune capture d'écran Figma n'est jointe. Cette limite reste dans la revue visuelle, pas dans le contrat structurel.

Géométrie native confirmée :

- Frame 1680 × 970.
- Rail projet 246 px. Application x246, largeur 1434.
- En-tête y70. Padding de surface 38. Panneaux à x284 / y236.
- Largeur utile 1358. Colonne gauche 607. Colonne droite 733. Écart 18.
- Hauteur de référence 718, non figée au runtime.

Structure partagée des états 12.06a à 12.20 :

- Kicker ESPACE PROJET / SUIVI DE LA RÉALISATION.
- Titre Suivi de la réalisation.
- Panneau gauche : identité, titre métier, badge d'état, mode, situation, mandat, note, Voir le contrat, Retour au travail.
- Panneau droit : chronologie, trois restitutions, Traçabilité technique, une action principale selon l'état.
- 12.21 remplace le panneau droit par le rapport original, sa provenance, le corps en lecture seule, les liens handoff et productions, et Retour à la tentative.

Mapping runtime :

- Une seule surface, RealizationFollowup, data-testid realization-followup.
- Projection pure projectRealizationFollowup. Aucune page par frame.
- Shell projet et section Exécution conservés. Le registre est remplacé seulement pendant le suivi.
- Hauteur adaptative. Grille 607fr / 733fr, une colonne sous 1100 px. Classes existantes fig-exec-live-panel et fig-exec-detail-card.
- Rapport rendu par SafeMarkdown. Aucun HTML actif.

Inventaire :

| Frame | Node | État runtime |
|---|---|---|
| 12.04 | 1211:277 | Registre déplié, conservé |
| 12.04b | 1542:1007 | Registre replié, conservé |
| 12.04e | 1558:2248 | Tentative sélectionnée plus Ouvrir le suivi |
| 12.02c | 1553:1141 | Inspection Travail, conservée |
| 12.05c | 1553:1360 | Inspection Exécution, conservée |
| 12.14c | 1553:1433 | Instruction, conservée |
| 12.16c | 1558:2331 | Contrat incomplet, conservé |
| 12.06a | 1554:1533 | launch |
| 12.06b | 1554:1605 | running |
| 12.06c | 1554:1677 | blocked |
| 12.06d | 1554:1749 | stop_requested |
| 12.07c | 1554:1821 | confirm |
| 12.17 | 1554:1893 | finished_available |
| 12.18 | 1554:1965 | finished_partial |
| 12.19 | 1554:2037 | stopped |
| 12.20 | 1554:2109 | failed |
| 12.21 | 1556:2190 | panneau rapport dans la même surface |

Les frames supprimées 12.04c/d ne sont pas recréées. 12.20T1 n'existe pas dans la page et n'est pas un écran.

## 4. Architecture et blast radius

KEEP : HumanDecision, domaine d'exécution, superviseur, persistance, collecteur, accès Git, shell, inspection, bilan.
ADAPT : registre Exécution, navigation, projection, consultation, classification du rapport, manifeste, commitProviderCall.
BUILD : realization-followup.ts, RealizationFollowup.tsx, realization-followup.test.ts.
Aucun moteur concurrent, aucune migration, aucune dépendance nouvelle.
Fichiers exclus du commit : .tmp-sfia-review, projects/construction, web/.tmp-sfia-review.

## 5. Actions réalisées

- Projection déterministe des neuf états et des situations pré-effet.
- Surface unique branchée sur la tentative exacte.
- Après Oui, replaceState vers surface=execution&attempt=&suivi=1. Aucun second clic, aucun redispatch navigateur.
- Deep link suivi=1 rouvre le suivi sans nouvelle autorisation.
- Bouton Ouvrir le suivi de la tentative dans le registre.
- Retours contrat, registre, Travail et résultats par consultation.
- Rapport original en SafeMarkdown, empreinte affichée, retour à la tentative.
- Sélection rafraîchie depuis la liste courante. Poll ajouté pour AMBIGUOUS. COMPLETED ne poll pas.
- CR-C5-01 à CR-C5-03 et CR-C5-05 implémentés dans les propriétaires existants.
- Documents propriétaires synchronisés sans réécrire les statuts historiques.
- Commit, push fast-forward, build, remplacement du seul runtime DEV, vérification navigateur de la tentative réelle.

## 6. Raccordement du parcours

Travail et Exécution conservent l'inspection existante. Le Oui enregistre toujours la décision par POST authorize. Le suivi s'ouvre seulement si l'autorisation est établie et porte l'identifiant de la tentative préparée. Refus, obsolescence et incertitude restent sur la situation réelle.
Le registre conserve intervention, contrat, version, tentative. L'action ouvre la même surface.
Depuis le suivi : Voir le contrat ferme le suivi et ouvre l'inspection. Retour au registre conserve la tentative. Retour au travail assigne surface=travail. Voir les résultats assigne surface=publication. Aucune de ces navigations n'autorise ni n'engage le fournisseur.
Le bilan existant reste sur la surface résultats. Aucun dossier D8 n'est créé par l'ouverture. Le lot 3 et le lot 4 ne sont pas construits.

## 7. Matrice des neuf états

La projection confronte décision, transmission, identité agent/run, prise en charge, dernière observation, fraîcheur, blocage, STOP, confirmation, terminal et restitutions. Le statut agrégé seul ne décide pas.

| État | Condition | Action | Preuve |
|---|---|---|---|
| launch | Autorisé, sans run observé | STOP si applicable | Unitaire |
| running | runId, ACK ou run observé | STOP | Unitaire |
| blocked | Observation dont le résumé contient blocage constaté, non terminal | STOP | Unitaire |
| stop_requested | STOP persisté, arrêt non confirmé | aucune, pas de STOP dupliqué | Unitaire |
| confirm | Observation indisponible, suspendue, ambiguë ou inconnue | Réconcilier | Unitaire |
| finished_available | Fin observée et trois disponibilités | Consulter le rapport | Unitaire et navigateur DEV |
| finished_partial | Fin observée et moins de trois | Actualiser la collecte | Unitaire |
| stopped | Annulation confirmée | Actualiser la collecte | Unitaire |
| failed | Erreur terminale | Rapport si disponible, sinon collecte | Unitaire |
| pre_effect | Reprise pré-effet ouverte | Reprendre la réalisation | Unitaire, bouton existant |

Disponible compte received, accessible, publication_observed et format_incomplete. Trois disponibilités ne signifient pas conformité. Le texte de la vue le dit explicitement.
Blocked est volontairement étroit : une limite ordinaire ne devient pas un blocage. L'écran existe et est testé, mais il n'est pas naturellement accessible sur Chantiers360.
La durée n'est affichée que si les deux horodatages existent et si la fin n'est pas antérieure au début.

## 8. Matrice UX-01 à UX-09

| ID | Résultat | Limite |
|---|---|---|
| UX-01 | Le Oui pose suivi=1 sur la tentative exacte. Le deep link ouvre cette tentative. | Le clic Oui n'a pas été rejoué sur la tentative réelle. |
| UX-02 | Le poll couvre DISPATCHED, AUTHORIZED et AMBIGUOUS. La sélection relit la liste. | Le passage live d'un état à l'autre n'a pas été rejoué. |
| UX-03 | Les neuf états ont des badges, situations et actions distincts. | Huit états sont déterministes seulement. |
| UX-04 | Recharger le deep link et revenir au registre ne crée ni décision ni run. | Prouvé sur la tentative terminée. |
| UX-05 | Trois lignes distinctes, disponibilités et réserves séparées. | Prouvé dans le navigateur. |
| UX-06 | Rapport SafeMarkdown, empreinte 261571ec…, original not_json, 4697 octets. | Revue visuelle Morris encore due. |
| UX-07 | La traçabilité est dans un disclosure. | Revue visuelle Morris encore due. |
| UX-08 | Structure, textes et actions conformes au contrat extrait. | Pas de comparaison pixel. Capture/runtime requise. |
| UX-09 | commitProviderCall exige le claim détenu et applique STOP avant l'appel, y compris en reprise. | Pas de nouveau run réel. Tests PostgreSQL déterministes. |

## 9. Traitement CR-C5

CR-C5-01. Les clés racine dupliquées d'un JSON brut ou d'une copie fenced rejettent DUPLICATE_JSON_KEY. Deux copies fenced identiques sont acceptées. Une enveloppe Markdown ajoute envelope aux champs normalisés. Un objet interne conforme ne rend plus la pièce native. Tests négatifs ajoutés. Le test historique d'enveloppe native attend désormais normalized.

CR-C5-02. L'absence déclarée ne s'applique qu'à sdkRunId. Les marqueurs sont vide, absent, non fourni, non transmis, y compris après retrait des backticks et astérisques. run-absent-1 reste une identité concrète et peut contredire. Les autres champs d'identité ne sont jamais effacés par ce filtre. Aucun run SDK n'est inventé.

CR-C5-03. Une auto-référence sans SHA exige le chemin du manifeste, un commit nul et un motif d'absence. Une auto-référence portant le commit lu reste MANIFEST_SELF_REFERENCE. La référence SDK native sans chemin ni commit reste SDK_NATIVE_REFERENCE. Les trois productions Chantiers360 ne sont pas modifiées. Le manifeste affiché reste MANIFEST_SELF_REFERENCE_WITHOUT_SHA et la référence native SDK_NATIVE_REFERENCE.

CR-C5-04. L'écart 4697 contre 4656 est la différence entre octets UTF-8 et unités UTF-16 du même texte persisté. L'empreinte 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c est inchangée. parseStatus reste not_json. L'original n'a pas été réécrit. L'écart reproduit dans l'ancien pack est une transformation de présentation, pas une altération de donnée. La reprise concurrente reste couverte par le test de chevauchement C4, qui passe. Aucun nouveau test avant/après distinct n'a été ajouté au-delà de cette lecture reproductible.

CR-C5-05. commitProviderCall(attemptId, expectedClaimToken) verrouille la ligne, exige le claim détenu et non relâché, puis applique STOP_WON_BEFORE_PROVIDER même pour une reprise pré-effet qualifiée. La reprise qualifiée retourne call sans réécrire providerInvokedAt. Un effet déjà observable retourne already. Sinon le chemin normal horodate l'appel. Le contrôle SDK secondaire est conservé. Aucune migration et aucun nouveau moteur. La génération, l'empreinte de contrat et la révocation restent appliquées plus tôt dans le dispatch. La tentative réelle n'a pas été rouverte pour exercer ce correctif. Les suites PostgreSQL de dispatch, supervision et collecte passent.

Réserve conservée : après démarrage du nouveau runtime, l'interprétation persistée inclut envelope. L'original, son empreinte, son parseStatus, l'agent, le run et le nombre de tentatives sont inchangés. Cette réinterprétation ne constitue pas un nouveau run.

## 10. Tests

Unitaires et PostgreSQL après redémarrage de la seule base DEV sfia-next-dev-pg, port 5433 :

- realization-followup.test.ts
- ml5-c4-restitution-format.test.ts
- ml5-cursor-dispatch.pg.test.ts
- ml5-attempt-supervision.pg.test.ts
- ml5-c4-triple-restitution.pg.test.ts

Résultat : 4 fichiers, 41 tests, tous passés après correction de la connexion. Le premier échec était ECONNREFUSED parce que le conteneur DEV était arrêté. Ce n'était pas une assertion. RECETTE sur 5434 n'a pas été redémarrée.

ESLint du composant nouveau : propre après retrait des apostrophes JSX. Deux avertissements react-hooks préexistants dans CursorRealizationSurface restent, sur setInspection et openBilan.
TypeScript : 16 diagnostics historiques, aucun nouveau.
Build Next 15.5.29 : Compiled successfully. BUILD_ID x4fKhV-xaall4PJ3YU5Ac.
git diff --check : propre.
CI distante : NOT RUN — BY MANDATE. Aucun workflow n'a été déclenché manuellement. Aucun workflow automatique n'a été observé pendant le push.

Non exécutés :

- Campagne visuelle des neuf frames.
- Nouveau run LIVE pour chaque état.
- Recette fonctionnelle RECETTE.
- Clic Oui sur une nouvelle tentative.
- Concurrence STOP/reprise sur la tentative réelle.

## 11. Fake/Real

Frontières : Cursor SDK, GitHub, superviseur, persistance, consultation.
Entrée conservée : réalisation LIVE et publication REAL du scénario C5, collecte acceptée avec réserves.
Ce cycle : DETERMINISTIC PROVEN pour les neuf états, les négatifs de format, le claim et STOP. BROWSER PROVEN pour l'ouverture du suivi, le rapport, le retour au registre et l'absence de bouton de reprise sur la tentative terminée.
Aucune nouvelle preuve REAL métier. DETERMINISTIC PROVEN n'est pas READY FOR REAL.
Le runtime sert cursor=LIVE github=REAL lane=DEV. SFIA_C5_QUALIFICATION_SDK n'est pas armé. Nora reste scriptée. Aucun Agent.create ni Agent.send n'a été déclenché par ce cycle.

## 12. Revue visuelle

Verdict visuel : REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED / MORRIS DEV VISUAL REVIEW PENDING.
La structure et les interactions du chemin terminal ont été exercées. Les huit autres états sont construits et couverts par des tests déterministes. Aucun verdict F2, pixel-perfect ou FIGMA TO RUNTIME ALIGNED n'est déclaré.
Écarts connus :

- La hauteur n'est pas figée à 718 px.
- La durée observée de Chantiers360 affiche 137 min, calculée entre les deux horodatages persistés. Elle couvre toute la tentative, pas seulement l'activité du run.
- La branche publiée n'est pas affichée comme titre. Le dépôt et le SHA de travail le sont lorsqu'ils sont connus.
- Le registre historique reste visible après retour. Il n'est pas remplacé hors du suivi.

## 13. Publication et runtime DEV

- Branche : sfia/next-ml5-integrated-delivery-20261123
- SHA : d9449d0d4a075a599fa7de9d51237a7943dc8190
- Tree : eee2e89857b8c701470c736aa67496f2367e89e5
- BUILD_ID : x4fKhV-xaall4PJ3YU5Ac
- URL : http://127.0.0.1:3100
- PID node : 68289. Shell de lancement : 68261.
- Mode : cursor=LIVE github=REAL lane=DEV
- Schéma : 031, inchangé
- SDK : 1.4.2, non armé pour une nouvelle qualification
- Ancien runtime 49686, build 7ppxD0pEidz8ow3IDgUJY, arrêté uniquement pour ce remplacement.
- Le code construit est le commit publié. Le BUILD_ID n'a pas été recommité.

## 14. RECETTE

Port 3200, PID 68594, inchangé avant et après. PostgreSQL RECETTE 5434 inchangé. Aucun cutover, redémarrage, changement de configuration ou de données. Candidat RECETTE : NOT AVAILABLE. STABLE : NOT AVAILABLE.

## 15. Chantiers360

Lecture après actualisation :

- Tentatives du projet : 1
- efx_33074063-69f2-4a12-bbbe-f31074948a46
- COMPLETED, agent-ba38d316-135b-4c09-b940-8e32dea0dec0, run-f3ff27a8-d344-41c8-b1a3-30979e682638
- Empreinte originale 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c
- parseStatus not_json, 4697 octets
- Vue : finished_available, badge Terminée
- Rapport reçu, handoff accessible, productions publication observée au SHA 358025728863
- Réserves visibles : NORMALIZED avec envelope, SDK_RUN_DECLARED_ABSENT, COMPARE_BOUNDED_WITHOUT_HUNKS, variante normalisée
- Aucun bouton Reprendre la réalisation sur cette vue
- Contrat, décision et productions distantes non modifiés. Aucune qualification D8 créée.

## 16. Risques, réserves et sortie

Réserves non bloquantes :

- Revue visuelle Morris en attente.
- Huit états non exercés dans le navigateur.
- Durée observée large.
- Interprétation enrichie du champ envelope sans changement de l'original.
- CR-C5-04 expliqué et relu, sans nouveau test d'empreinte avant/après distinct.
- Les 16 diagnostics TypeScript historiques restent.

Conditions de sortie : revue technique ChatGPT du SHA d9449d0d et revue visuelle Morris sur http://127.0.0.1:3100. RECETTE et recette fonctionnelle exigent un mandat distinct. Le lot 2 n'est pas clos. STOP avant le lot 3.

Statuts conservés : C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Correctif C5 ACCEPTED IN DEV WITH RESERVES. LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 17. Verdict

Verdict technique : REALIZATION UX CONVERGENCE — READY FOR MORRIS DEV REVIEW WITH DOCUMENTED RESERVES.
Verdict visuel : MORRIS DEV VISUAL REVIEW PENDING.

## 18. Diff complet du cycle

Le diff ci-dessous est le contenu intégral des trois fichiers créés et le diff exploitable des douze fichiers modifiés, de 5c7b48f8 à d9449d0d.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 93c05811..b3d9f67b 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1691,4 +1691,8 @@ L'arbitrage Morris du 30 novembre 2026 maintient le risque de périmètre des cr

 La lecture du manifeste commence au `workSha`. Le repli vers `handoffCommitSha` ne s'applique qu'à une absence sur ce commit. Les empreintes portent sur les octets lus. La collecte n'appelle ni `Agent.create` ni `Agent.send`.

-Réserve distincte, non soldée : sur le chemin de reprise pré-effet, `commitProviderCall` retourne `call` avant le contrôle transactionnel de STOP et sans barrière de génération de claim. Elle doit être traitée avant l'acceptation du lot 2. Ce correctif de collecte ne rouvre pas le dispatch.
+## 18.14.22. Suivi et barrière de reprise
+
+`projectRealizationFollowup` dérive une présentation unique. Le composant de suivi ne stocke pas d'état métier. La sélection d'une tentative relit la projection courante de la liste actualisée.
+
+`commitProviderCall` refuse l'appel si le claim attendu n'est plus détenu ou si un STOP est déjà persisté. Cette vérification précède la reprise pré-effet. Le dispatch n'est pas rouvert pour la tentative réelle.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 02968e7b..4684d4e1 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -852,4 +852,4 @@ Le fait interne « le contrat intégral est persisté avant l'appel » est un fa

 Le rapport reçu de Cursor reste consultable tel quel. Studio peut l'interpréter ensuite sans le remplacer. Une variante de format, une liste structurée ou une URL du dépôt autorisé sont des écarts de représentation, pas une conformité native et pas une preuve métier.

-Le Review Handoff, la note et le manifeste sont lus aux commits annoncés. Une pièce lisible et autorisée reste consultable même si une autre pièce est incomplète. Trois objets présents ne sont pas présentés comme trois restitutions conformes. Aucune nouvelle réalisation n'est ouverte pour obtenir ces pièces. La revue visuelle du parcours reste un cycle distinct.
+Le Review Handoff, la note et le manifeste sont lus aux commits annoncés. Une pièce lisible et autorisée reste consultable même si une autre pièce est incomplète. Trois objets présents ne sont pas présentés comme trois restitutions conformes. Le suivi dédié est livré sur la branche produit. Après le Oui, la tentative exacte s'ouvre dans cette vue. Le registre Exécution y mène aussi. Les neuf situations sont des projections des faits déjà persistés. La revue visuelle sur DEV reste celle de Morris.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index eaafdda5..776ebe4b 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -208,4 +208,8 @@ CA-04, CA-05, CA-09 et CA-10 couvrent, sur données isolées, le refus avant eff

 ## 16. Fait de collecte des restitutions du 30 novembre 2026

-Le rapport original d'une tentative terminée peut être réinterprété. Cette réinterprétation ne modifie ni le texte, ni l'empreinte, ni le statut historique. Elle ne crée pas d'agent et n'envoie rien. Une référence Git concordante et autorisée peut être lue même si la forme du rapport n'est pas native. Une identité contradictoire ou un autre dépôt ne sont pas suivis. La présence de trois objets ne vaut pas leur conformité ni une qualification métier. La dette de `commitProviderCall` sur la reprise pré-effet reste ouverte avant l'acceptation du lot 2. La conformité ML5 n'est pas déclarée.
+Le rapport original d'une tentative terminée peut être réinterprété. Cette réinterprétation ne modifie ni le texte, ni l'empreinte, ni le statut historique. Elle ne crée pas d'agent et n'envoie rien. Une référence Git concordante et autorisée peut être lue même si la forme du rapport n'est pas native. Une identité contradictoire ou un autre dépôt ne sont pas suivis. La présence de trois objets ne vaut pas leur conformité ni une qualification métier. La barrière transactionnelle de `commitProviderCall` couvre maintenant le claim détenu et le STOP, y compris la reprise pré-effet. La conformité ML5 n'est pas déclarée.
+
+## 17. Fait de suivi du 30 novembre 2026
+
+Le Pilote dispose d'une vue de suivi pour la tentative exacte. Elle distingue transmission, prise en charge, blocage, STOP, confirmation, fin avec restitutions disponibles, fin partielle, arrêt et échec. Le rapport original reste lisible. Aucune de ces consultations ne qualifie D8 ni n'appelle Nora. La revue visuelle Morris et la recette RECETTE restent ouvertes. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index ae23a974..c8dc84c9 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-REALIZATION-UX
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — convergence du parcours de suivi d'une réalisation
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `5c7b48f864bf5ed63322d507278b360e10f55321`
+- **commit**: `feat(next): converge the governed realization journey` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Aucun nouvel engagement SDK. RECETTE inchangée.
+- **scope**: une vue de suivi unique projette les neuf situations depuis les faits persistés. Le Oui ouvre cette vue sur la tentative exacte. Le registre y donne accès. Le rapport original reste consultable. La reprise pré-effet respecte le STOP et le claim avant l'appel fournisseur.
+- **reserves**: la revue visuelle Morris sur DEV reste à faire. La comparaison graphique F2 n'est pas déclarée. Le lot 2 n'est pas clos. LOT 3 et LOT 4 ne sont pas ouverts.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C5-RESTITUTION-RECOVERY

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 548459ed..1c09c796 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -291,5 +291,9 @@ Le manifeste v1 est cherché au `workSha`. S'il est absent de ce commit immuable

 Sans dépôt identifié, la consultation dit que la collecte n'est pas faite. Un dépôt reconnu absent des sources courantes reste inaccessible. Un accès retiré n'est annoncé que dans ce dernier cas.

-`commitProviderCall` peut encore retourner `call` sur une reprise pré-effet déjà consommée, avant le contrôle transactionnel de STOP et sans nouvelle génération de claim. Cette dette n'est pas rouverte ici. Elle doit être soldée avant l'acceptation du lot 2.
+`commitProviderCall` vérifie désormais, dans la même transaction, que le claim attendu est toujours détenu et qu'aucun STOP n'est enregistré, y compris sur une reprise pré-effet. La reprise ne réécrit pas `providerInvokedAt`. Un claim libéré ou un STOP arrivé avant l'appel ferme l'engagement.
+
+## Suivi de la réalisation — 30 novembre 2026
+
+Une seule surface remplace le registre lorsque le Pilote ouvre le suivi. Elle projette la situation depuis la décision, la transmission, la prise en charge, le STOP, l'observation et les trois restitutions. Les neuf présentations ne sont pas neuf pages ni neuf états persistés. Le rapport original s'affiche dans cette surface, distinct de son interprétation. Revenir au registre, au contrat, à Travail ou aux résultats ne crée ni décision ni run.

diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index a60174a5..c903ce46 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -755,4 +755,6 @@ Morris a accepté, pour la qualification bornée de Chantiers360, que le compte
 | Confinement général | RÉSERVE ACCEPTÉE | arbitrage Morris v0.15 | Non requalifié, non démontré |
 | Interprétation du rapport réel | DETERMINISTIC PROVEN | JSON natif, Markdown à un objet, variantes, listes, URL, contradictions | La collecte Git réelle est une preuve distincte |
 | Manifeste à deux commits | DETERMINISTIC PROVEN | lecture au `workSha`, repli d'absence seulement | Le HEAD de branche n'est pas une référence |
-| Consultation sans faux retrait | DETERMINISTIC PROVEN | collecte absente distincte d'un accès retiré | La convergence UX reste hors cycle |
+| Consultation sans faux retrait | DETERMINISTIC PROVEN | collecte absente distincte d'un accès retiré | La revue visuelle Morris reste ouverte |
+| Neuf situations de suivi | DETERMINISTIC PROVEN | projection pure des faits persistés | Pas une comparaison graphique F2 |
+| Barrière STOP de reprise | DETERMINISTIC PROVEN | claim détenu et STOP avant l'appel | La tentative réelle n'est pas relancée |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 760481ce..52392890 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -8,6 +8,8 @@

 import { useCallback, useEffect, useRef, useState } from "react";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
+import { RealizationFollowup } from "./RealizationFollowup";
+import type { FollowupAction } from "./realization-followup";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
 import {
   attemptActivityLabel,
@@ -214,6 +216,8 @@ export function CursorRealizationSurface(props: {
   const [pendingOrigin, setPendingOrigin] = useState<"fresh" | "resume" | null>(null);
   const [pendingMode, setPendingMode] = useState<string | null>(null);
   const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(null);
+  const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
+  const [followReport, setFollowReport] = useState(false);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
   const [versionOpen, setVersionOpen] = useState<Record<string, boolean>>({});
@@ -326,13 +330,17 @@ export function CursorRealizationSurface(props: {
     } else {
       setSelectedAttempt(hit);
       setSelectedContract(null);
+      if (params.get("suivi") === "1") setFollowedAttemptId(id);
     }
   }, [mode, attempts]);

   /** Consultation only. The server supervisor owns observation. */
   useEffect(() => {
     const open = attempts.some(
-      (attempt) => attempt.status === "DISPATCHED" || attempt.status === "AUTHORIZED",
+      (attempt) =>
+        attempt.status === "DISPATCHED" ||
+        attempt.status === "AUTHORIZED" ||
+        attempt.status === "AMBIGUOUS",
     );
     if (!open) return;
     const id = window.setInterval(() => {
@@ -501,6 +509,15 @@ export function CursorRealizationSurface(props: {
       setConfirmOpen(false);
       setPendingOrigin(null);
       setPendingMode(null);
+      setFollowedAttemptId(pendingAttemptId);
+      setFollowReport(false);
+      if (typeof window !== "undefined") {
+        const url = new URL(window.location.href);
+        url.searchParams.set("surface", "execution");
+        url.searchParams.set("attempt", pendingAttemptId);
+        url.searchParams.set("suivi", "1");
+        window.history.replaceState(null, "", url);
+      }
       await reload();
     } finally {
       setBusy(false);
@@ -855,7 +872,126 @@ export function CursorRealizationSurface(props: {

   const filteredAttempts = attempts;

-  const focusAttempt = selectedAttempt;
+  const focusAttempt = selectedAttempt
+    ? attempts.find((attempt) => attempt.attemptId === selectedAttempt.attemptId) ?? selectedAttempt
+    : null;
+  const followedAttempt = followedAttemptId
+    ? attempts.find((attempt) => attempt.attemptId === followedAttemptId) ?? null
+    : null;
+
+  if (mode === "execution" && followedAttempt) {
+    const contract = contracts.find((item) => item.id === followedAttempt.plan.contractId) ?? null;
+    const triple = followedAttempt.live.tripleRestitution;
+    const observations = followedAttempt.live.observations ?? [];
+    const repository =
+      triple?.productions.repository ??
+      triple?.handoff.repository ??
+      contract?.body.gitScope?.repositoryFullName ??
+      null;
+    return (
+      <div className="fig-cursor-realization" data-testid="cursor-realization-surface" data-mode={mode}>
+        <RealizationFollowup
+          projectName={props.projectName ?? "Projet"}
+          interventionTitle={contract?.interventionId ? interventionTitle.get(contract.interventionId) ?? null : null}
+          contractTitle={contract?.body.title ?? followedAttempt.plan.contractKey}
+          contractKey={followedAttempt.plan.contractKey}
+          contractVersion={followedAttempt.plan.contractVersion}
+          modeLabel={
+            followedAttempt.plan.effectProviderMode === "SCRIPTED"
+              ? "Mode de qualification"
+              : followedAttempt.plan.effectProviderMode === "LIVE"
+                ? "Cursor SDK · LIVE"
+                : "Mode non établi"
+          }
+          repository={repository}
+          branch={null}
+          workSha={triple?.productions.commitSha ?? null}
+          handoffSha={triple?.handoff.commitSha ?? null}
+          source={{
+            status: followedAttempt.status,
+            mode: followedAttempt.plan.effectProviderMode ?? null,
+            runId: followedAttempt.live.runId,
+            agentId: followedAttempt.live.agentId,
+            sendRequestedAt: followedAttempt.live.sendRequestedAt,
+            ackReceivedAt: followedAttempt.live.ackReceivedAt,
+            stopRequestedAt: followedAttempt.live.stopRequestedAt,
+            stopObservedAt: followedAttempt.live.stopObservedAt,
+            terminalStatus: followedAttempt.live.terminalStatus,
+            observationState: followedAttempt.live.observationState,
+            limits: followedAttempt.live.limits,
+            observations,
+            preEffectResume: preEffectResumeOpen(followedAttempt),
+            sdkAvailability: triple?.sdk.availability,
+            handoffAvailability: triple?.handoff.availability,
+            productionsAvailability: triple?.productions.availability,
+            sdkReason: triple?.sdk.reason,
+            handoffReason: triple?.handoff.reason,
+            productionsReason: triple?.productions.reason,
+            interpretation: triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null,
+          }}
+          observations={observations}
+          restitutions={[
+            {
+              label: "Rapport SDK",
+              availability: restitutionAvailabilityLabel(triple?.sdk.availability),
+              detail: triple?.sdk.reason ?? null,
+            },
+            {
+              label: "Review Handoff Git",
+              availability: restitutionAvailabilityLabel(triple?.handoff.availability),
+              detail: triple?.handoff.path ?? null,
+            },
+            {
+              label: "Productions Git",
+              availability: restitutionAvailabilityLabel(triple?.productions.availability),
+              detail: triple?.productions.commitSha ? triple.productions.commitSha.slice(0, 12) : null,
+            },
+          ]}
+          reportText={followedAttempt.live.sdkOriginalReport?.originalText ?? null}
+          reportReceivedAt={followedAttempt.live.sdkOriginalReport?.receivedAt ?? null}
+          reportFingerprint={followedAttempt.live.sdkOriginalReport?.contentFingerprint ?? null}
+          interpretation={triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null}
+          startedAt={followedAttempt.live.sendRequestedAt ?? null}
+          endedAt={followedAttempt.live.terminalStatus ? followedAttempt.updatedAt : null}
+          technical={{
+            attemptId: followedAttempt.attemptId,
+            agentId: followedAttempt.live.agentId ?? null,
+            runId: followedAttempt.live.runId ?? null,
+            fingerprint: followedAttempt.live.sdkOriginalReport?.contentFingerprint ?? null,
+          }}
+          busy={busy}
+          showReport={followReport}
+          onShowReport={setFollowReport}
+          onAction={(action: FollowupAction) => {
+            if (action === "stop") void requestStop(followedAttempt.attemptId);
+            if (action === "reconcile") void reconcileAttempt(followedAttempt.attemptId);
+            if (action === "refresh") void refreshCollection(followedAttempt.attemptId);
+            if (action === "resume") void resumeRealization(followedAttempt.attemptId);
+          }}
+          onContract={() => {
+            setFollowedAttemptId(null);
+            setFollowReport(false);
+            if (contract) setSelectedContract(contract);
+            setSelectedAttempt(followedAttempt);
+            setInspection(true);
+          }}
+          onWork={() => {
+            window.location.assign(`/projects/${props.projectId}?surface=travail`);
+          }}
+          onRegistry={() => {
+            setFollowedAttemptId(null);
+            setFollowReport(false);
+            setSelectedAttempt(followedAttempt);
+          }}
+          onResults={() => {
+            window.location.assign(
+              `/projects/${props.projectId}?surface=publication&attempt=${followedAttempt.attemptId}`,
+            );
+          }}
+        />
+      </div>
+    );
+  }

   return (
     <div
@@ -1578,6 +1714,17 @@ export function CursorRealizationSurface(props: {
                         preEffectRefusal: focusAttempt.live.preEffectRefusal,
                       })}
                     </p>
+                    <button
+                      type="button"
+                      className="btn"
+                      data-testid="open-realization-followup"
+                      onClick={() => {
+                        setFollowedAttemptId(focusAttempt.attemptId);
+                        setFollowReport(false);
+                      }}
+                    >
+                      Ouvrir le suivi de la tentative
+                    </button>
                     {preEffectResumeOpen(focusAttempt) ? (
                       <button
                         type="button"
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
new file mode 100644
index 00000000..fa6ab3da
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -0,0 +1,207 @@
+"use client";
+
+import { SafeMarkdown } from "@/components/SafeMarkdown";
+import {
+  observedDuration,
+  projectRealizationFollowup,
+  type FollowupAction,
+  type FollowupObservation,
+  type FollowupSource,
+} from "./realization-followup";
+
+export type FollowupRestitution = {
+  label: string;
+  availability: string;
+  detail: string | null;
+};
+
+type Props = {
+  projectName: string;
+  interventionTitle: string | null;
+  contractTitle: string;
+  contractKey: string;
+  contractVersion: number;
+  modeLabel: string;
+  repository: string | null;
+  branch: string | null;
+  workSha: string | null;
+  handoffSha: string | null;
+  source: FollowupSource;
+  observations: FollowupObservation[];
+  restitutions: FollowupRestitution[];
+  reportText: string | null;
+  reportReceivedAt: string | null;
+  reportFingerprint: string | null;
+  interpretation: string | null;
+  startedAt: string | null;
+  endedAt: string | null;
+  technical: {
+    attemptId: string;
+    agentId: string | null;
+    runId: string | null;
+    fingerprint: string | null;
+  };
+  busy: boolean;
+  showReport: boolean;
+  onShowReport: (open: boolean) => void;
+  onAction: (action: FollowupAction) => void;
+  onContract: () => void;
+  onWork: () => void;
+  onRegistry: () => void;
+  onResults: () => void;
+};
+
+const ACTION_LABEL: Record<FollowupAction, string> = {
+  stop: "Demander STOP",
+  reconcile: "Réconcilier",
+  refresh: "Actualiser la collecte",
+  report: "Consulter le rapport",
+  resume: "Reprendre la réalisation",
+};
+
+export function RealizationFollowup(props: Props) {
+  const view = projectRealizationFollowup(props.source);
+  const duration = observedDuration(props.startedAt, props.endedAt);
+  const last = props.observations.at(-1) ?? null;
+  return (
+    <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
+      <header className="fig-followup-head">
+        <p className="fig-cv-kicker">Espace projet / Suivi de la réalisation</p>
+        <h2>Suivi de la réalisation</h2>
+        <p>Suivre la tentative autorisée, ses observations et ses restitutions.</p>
+      </header>
+      <div className="fig-followup">
+        <article className="fig-exec-live-panel">
+          <p className="fig-cv-kicker">
+            {[props.interventionTitle, props.contractKey, `version ${props.contractVersion}`]
+              .filter(Boolean)
+              .join(" · ")}
+          </p>
+          <h3>{props.contractTitle}</h3>
+          <p className="fig-followup-badge" data-testid="followup-badge">{view.badge}</p>
+          <p>{props.modeLabel}</p>
+          {duration ? <p>Durée observée : {duration}</p> : null}
+          <div className="fig-exec-detail-card">
+            <p className="fig-exec-detail-card-label">Situation actuelle</p>
+            <p className="fig-exec-detail-card-value" data-testid="followup-headline">{view.headline}</p>
+            <p data-testid="followup-situation">{view.situation}</p>
+            {last ? (
+              <p>
+                Dernière observation
+                {last.source ? ` · ${last.source}` : ""}
+                {last.observedAt ? ` · ${last.observedAt}` : ""}
+                {last.summary ? ` · ${last.summary}` : ""}
+              </p>
+            ) : null}
+          </div>
+          <p className="fig-exec-detail-card-label">Mandat et corrélation</p>
+          <div className="fig-exec-detail-card">
+            <p>{props.projectName}</p>
+            <p>
+              {props.contractKey} · version {props.contractVersion}
+            </p>
+            {props.repository ? (
+              <p>
+                {props.repository}
+                {props.branch ? ` · ${props.branch}` : ""}
+                {props.workSha ? ` · ${props.workSha.slice(0, 12)}` : ""}
+              </p>
+            ) : (
+              <p>Aucune référence Git observée pour cette tentative.</p>
+            )}
+          </div>
+          <div className="fig-exec-detail-card">
+            <p className="fig-exec-detail-card-label">À retenir</p>
+            <p data-testid="followup-reminder">{view.reminder}</p>
+            {view.reserves.length > 0 ? <p>Réserves : {view.reserves.join(" · ")}</p> : null}
+          </div>
+          <div className="fig-followup-actions">
+            <button type="button" className="btn" onClick={props.onContract}>Voir le contrat</button>
+            <button type="button" className="btn" onClick={props.onWork}>Retour au travail</button>
+            <button type="button" className="btn" data-testid="followup-back-registry" onClick={props.onRegistry}>
+              Retour au registre
+            </button>
+          </div>
+        </article>
+        <article className="fig-exec-live-panel">
+          {props.showReport ? (
+            <div data-testid="followup-report">
+              <p className="fig-cv-kicker">Rapport SDK</p>
+              <h3>Rapport original</h3>
+              <p>
+                {props.reportReceivedAt ? `Reçu le ${props.reportReceivedAt}` : "Date de réception non établie"}
+                {" · provenance SDK · lecture seule"}
+              </p>
+              {props.interpretation ? <p>Interprétation : {props.interpretation}. Le texte original ci-dessous reste inchangé.</p> : null}
+              {props.reportFingerprint ? <p>Empreinte {props.reportFingerprint}</p> : null}
+              {props.reportText ? (
+                <div className="fig-followup-report">
+                  <SafeMarkdown content={props.reportText} />
+                </div>
+              ) : (
+                <p>Le rapport original est indisponible.</p>
+              )}
+              <button type="button" className="btn" data-testid="followup-report-back" onClick={() => props.onShowReport(false)}>
+                Retour à la tentative
+              </button>
+            </div>
+          ) : (
+            <div>
+              <p className="fig-cv-kicker">Observations</p>
+              <h3>Activité de la réalisation</h3>
+              <p>Événements enregistrés, avec leur provenance.</p>
+              <ul className="fig-exec-live-events" data-testid="followup-events">
+                {props.observations.length === 0 ? <li>Aucune observation enregistrée.</li> : null}
+                {props.observations.slice(-6).map((item, index) => (
+                  <li key={`${item.observedAt ?? "t"}-${index}`}>
+                    {item.observedAt ? `${item.observedAt} · ` : ""}
+                    {item.source ? `${item.source} · ` : ""}
+                    {item.summary}
+                    {item.mode ? ` · ${item.mode}` : ""}
+                  </li>
+                ))}
+              </ul>
+              <p className="fig-cv-kicker">Restitution de la tentative</p>
+              <p>{view.availableCount}/3 disponibles. La disponibilité ne vaut pas conformité.</p>
+              <ul className="fig-exec-live-events" data-testid="followup-restitutions">
+                {props.restitutions.map((item) => (
+                  <li key={item.label}>
+                    {item.label} · {item.availability}
+                    {item.detail ? ` · ${item.detail}` : ""}
+                  </li>
+                ))}
+              </ul>
+              <details>
+                <summary>Traçabilité technique</summary>
+                <p>Tentative {props.technical.attemptId}</p>
+                <p>Agent {props.technical.agentId ?? "non observé"}</p>
+                <p>Run {props.technical.runId ?? "non observé"}</p>
+                <p>Empreinte {props.technical.fingerprint ?? "non établie"}</p>
+                {props.handoffSha ? <p>Handoff {props.handoffSha}</p> : null}
+              </details>
+              <div className="fig-followup-actions">
+                {view.action ? (
+                  <button
+                    type="button"
+                    className="btn"
+                    data-testid={`followup-action-${view.action}`}
+                    disabled={props.busy}
+                    onClick={() => {
+                      if (view.action === "report") props.onShowReport(true);
+                      else if (view.action) props.onAction(view.action);
+                    }}
+                  >
+                    {ACTION_LABEL[view.action]}
+                  </button>
+                ) : null}
+                <button type="button" className="btn" data-testid="followup-results" onClick={props.onResults}>
+                  Voir les résultats
+                </button>
+              </div>
+            </div>
+          )}
+        </article>
+      </div>
+    </section>
+  );
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
new file mode 100644
index 00000000..7c100874
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -0,0 +1,215 @@
+/**
+ * Presentation of one persisted realization attempt.
+ * The nine screens are views of the same facts, not nine stored states.
+ */
+
+export type FollowupKind =
+  | "launch"
+  | "running"
+  | "blocked"
+  | "stop_requested"
+  | "confirm"
+  | "finished_available"
+  | "finished_partial"
+  | "stopped"
+  | "failed"
+  | "pre_effect";
+
+export type FollowupAction = "stop" | "reconcile" | "refresh" | "report" | "resume";
+
+export type FollowupObservation = {
+  summary: string;
+  source?: string | null;
+  observedAt?: string | null;
+  mode?: string | null;
+};
+
+export type FollowupSource = {
+  status?: string | null;
+  mode?: string | null;
+  runId?: string | null;
+  agentId?: string | null;
+  sendRequestedAt?: string | null;
+  ackReceivedAt?: string | null;
+  runObservedAt?: string | null;
+  stopRequestedAt?: string | null;
+  stopObservedAt?: string | null;
+  terminalStatus?: string | null;
+  observationState?: string | null;
+  limits?: string[] | null;
+  observations?: FollowupObservation[] | null;
+  preEffectResume?: boolean;
+  sdkAvailability?: string | null;
+  handoffAvailability?: string | null;
+  productionsAvailability?: string | null;
+  sdkReason?: string | null;
+  handoffReason?: string | null;
+  productionsReason?: string | null;
+  interpretation?: string | null;
+};
+
+export type RealizationFollowupView = {
+  kind: FollowupKind;
+  badge: string;
+  headline: string;
+  situation: string;
+  reminder: string;
+  action: FollowupAction | null;
+  availableCount: number;
+  reserves: string[];
+};
+
+const AVAILABLE = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
+
+function available(value: string | null | undefined): boolean {
+  return AVAILABLE.has(value ?? "");
+}
+
+function blocked(input: FollowupSource): boolean {
+  return (input.observations ?? []).some((item) => /blocage constat/i.test(item.summary));
+}
+
+function finished(input: FollowupSource): boolean {
+  return input.terminalStatus === "finished" || input.status === "COMPLETED";
+}
+
+export function projectRealizationFollowup(input: FollowupSource): RealizationFollowupView {
+  const sdk = available(input.sdkAvailability);
+  const handoff = available(input.handoffAvailability);
+  const productions = available(input.productionsAvailability);
+  const availableCount = [sdk, handoff, productions].filter(Boolean).length;
+  const reserves = [input.sdkReason, input.handoffReason, input.productionsReason, input.interpretation]
+    .filter((item): item is string => Boolean(item));
+
+  if (input.preEffectResume) {
+    return {
+      kind: "pre_effect",
+      badge: "Non démarrée",
+      headline: "La réalisation n'a pas démarré",
+      situation: "L'autorisation reste enregistrée. Aucun agent n'a été créé.",
+      reminder: "Reprendre cette tentative n'ouvre pas une seconde réalisation.",
+      action: "resume",
+      availableCount,
+      reserves,
+    };
+  }
+  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
+    return {
+      kind: "stopped",
+      badge: "Arrêtée",
+      headline: "Arrêt confirmé",
+      situation: "L'arrêt est observé. Les effets déjà produits restent.",
+      reminder: "Un arrêt confirmé n'est pas un refus de mandat.",
+      action: "refresh",
+      availableCount,
+      reserves,
+    };
+  }
+  if (input.terminalStatus === "error" || input.status === "FAILED") {
+    return {
+      kind: "failed",
+      badge: "En échec",
+      headline: "Échec établi",
+      situation: "Une erreur terminale est enregistrée. Elle ne relance rien.",
+      reminder: "Les restitutions disponibles restent consultables.",
+      action: sdk ? "report" : "refresh",
+      availableCount,
+      reserves,
+    };
+  }
+  if (finished(input)) {
+    const complete = availableCount === 3;
+    return {
+      kind: complete ? "finished_available" : "finished_partial",
+      badge: complete ? "Terminée" : "Terminée · retour partiel",
+      headline: complete ? "Retour technique disponible" : "Retour incomplet",
+      situation: complete
+        ? "La fin du run est observée. Les trois restitutions sont disponibles."
+        : "La fin du run est observée. Une ou plusieurs restitutions manquent encore.",
+      reminder: complete
+        ? "Disponible ne signifie pas conforme. La qualification du résultat reste hors de cette vue."
+        : "Actualiser la collecte relit la même tentative. Cela ne crée pas de run.",
+      action: complete ? "report" : "refresh",
+      availableCount,
+      reserves,
+    };
+  }
+  if (input.stopRequestedAt && !input.stopObservedAt) {
+    return {
+      kind: "stop_requested",
+      badge: "STOP demandé",
+      headline: "Arrêt demandé",
+      situation: "La demande est enregistrée. L'arrêt n'est pas encore confirmé.",
+      reminder: "Une seconde demande n'est pas proposée tant que la première n'est pas observée.",
+      action: null,
+      availableCount,
+      reserves,
+    };
+  }
+  if (
+    input.observationState === "unavailable" ||
+    input.observationState === "suspended" ||
+    input.status === "AMBIGUOUS" ||
+    input.terminalStatus === "unknown"
+  ) {
+    return {
+      kind: "confirm",
+      badge: "À confirmer",
+      headline: "État à confirmer",
+      situation: "L'observation est insuffisante. Cela n'établit ni la fin ni l'échec.",
+      reminder: "Réconcilier interroge la même tentative.",
+      action: "reconcile",
+      availableCount,
+      reserves,
+    };
+  }
+  if (blocked(input)) {
+    return {
+      kind: "blocked",
+      badge: "Bloquée",
+      headline: "Blocage constaté",
+      situation: "Un blocage est observé. La tentative n'est pas terminée.",
+      reminder: "Le blocage n'est pas une fin de run.",
+      action: "stop",
+      availableCount,
+      reserves,
+    };
+  }
+  if (input.runId || input.ackReceivedAt || input.runObservedAt) {
+    return {
+      kind: "running",
+      badge: "En cours",
+      headline: "Prise en charge observée",
+      situation:
+        input.mode === "SCRIPTED"
+          ? "La prise en charge est observée dans le mode de qualification."
+          : "La prise en charge est observée.",
+      reminder: "Une activité observée n'est pas une preuve de conformité.",
+      action: "stop",
+      availableCount,
+      reserves,
+    };
+  }
+  return {
+    kind: "launch",
+    badge: input.sendRequestedAt ? "Transmission en cours" : "Autorisée",
+    headline: input.sendRequestedAt ? "Transmission demandée" : "Autorisation enregistrée",
+    situation: input.sendRequestedAt
+      ? "Le contrat est transmis. La prise en charge n'est pas encore observée."
+      : "L'autorisation est enregistrée. La transmission n'est pas encore établie.",
+    reminder: "La transmission n'est pas la prise en charge.",
+    action: "stop",
+    availableCount,
+    reserves,
+  };
+}
+
+export function observedDuration(start: string | null | undefined, end: string | null | undefined): string | null {
+  if (!start || !end) return null;
+  const from = Date.parse(start);
+  const to = Date.parse(end);
+  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return null;
+  const minutes = Math.round((to - from) / 60000);
+  if (minutes < 1) return "moins d'une minute";
+  return `${minutes} min`;
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index ddf61464..5d5ee47f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7493,6 +7493,49 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-top: 1px solid #272e49;
 }

+.fig-followup-screen {
+  display: flex;
+  flex-direction: column;
+  gap: 18px;
+  min-width: 0;
+}
+.fig-followup-head h2 {
+  margin: 4px 0;
+  font-size: 32px;
+  line-height: 40px;
+}
+.fig-followup {
+  display: grid;
+  grid-template-columns: minmax(280px, 607fr) minmax(320px, 733fr);
+  gap: 18px;
+  align-items: start;
+}
+.fig-followup-badge {
+  display: inline-block;
+  margin: 8px 0;
+  padding: 6px 10px;
+  border-radius: 8px;
+  background: #243044;
+  color: #f3f5ff;
+  font-size: 13px;
+}
+.fig-followup-actions {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 8px;
+  margin-top: 12px;
+}
+.fig-followup-report {
+  max-height: min(52vh, 520px);
+  overflow: auto;
+  padding: 12px;
+  border-radius: 10px;
+  background: #121a28;
+}
+@media (max-width: 1100px) {
+  .fig-followup { grid-template-columns: 1fr; }
+}
+
 .fig-cursor-realization {
   display: flex;
   flex-direction: column;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 3b2bc38d..4c0e6584 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -101,7 +101,10 @@ function effectAlreadyObservable(live: CursorLiveProjection): boolean {
 }

 /** Lock the attempt and allow the provider call only when STOP has not won and no effect is already observable. */
-async function commitProviderCall(attemptId: string): Promise<"call" | "stopped" | "already"> {
+async function commitProviderCall(
+  attemptId: string,
+  expectedClaimToken: string,
+): Promise<"call" | "stopped" | "already"> {
   return db.transaction(async (tx) => {
     const row = (
       await tx
@@ -120,8 +123,11 @@ async function commitProviderCall(attemptId: string): Promise<"call" | "stopped"
       !live.runId &&
       !live.ackReceivedAt &&
       !live.runObservedAt;
-    if (effectAlreadyObservable(live) && !qualifiedResume) return "already";
-    if (qualifiedResume) return "call";
+    const claim = live.claim && typeof live.claim === "object"
+      ? live.claim as { claimToken?: string; releasedAt?: string | null }
+      : null;
+    const claimHeld = claim?.claimToken === expectedClaimToken && !claim?.releasedAt;
+    if (!claimHeld) return "stopped";
     if (live.stopRequestedAt) {
       const next = mergeAttemptProjection(live, {
         limits: [...(live.limits ?? []), "STOP_WON_BEFORE_PROVIDER"],
@@ -132,6 +138,8 @@ async function commitProviderCall(attemptId: string): Promise<"call" | "stopped"
         .where(eq(effectAttempts.id, attemptId));
       return "stopped";
     }
+    if (qualifiedResume) return "call";
+    if (effectAlreadyObservable(live)) return "already";
     const next = mergeAttemptProjection(live, { providerInvokedAt: new Date().toISOString() });
     await tx
       .update(effectAttempts)
@@ -1402,7 +1410,7 @@ export async function dispatchCursorExecution(input: {
   if (continuityTestHooks.beforeProviderCall) {
     await continuityTestHooks.beforeProviderCall();
   }
-  const gate = await commitProviderCall(row.id);
+  const gate = await commitProviderCall(row.id, claimToken);
   if (gate !== "call") {
     const current = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index fa636dbb..381b153f 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -302,29 +302,131 @@ function isReportRecord(value: unknown): value is Record<string, unknown> {
   return record.format === "sfia.cursor.sdk-report" || record.schema === "sfia.cursor.sdk-report";
 }

-function extractReportRecord(text: string): { record: Record<string, unknown> | null; kind: FormatIssueKind; errors: string[] } {
+function rootDuplicateKeys(json: string): string[] {
+  const source = json.trim();
+  if (!source.startsWith("{")) return [];
+  const duplicates: string[] = [];
+  const seen = new Set<string>();
+  let index = 1;
+  const skipSpace = () => {
+    while (index < source.length && /\s/.test(source[index] ?? "")) index += 1;
+  };
+  const readString = () => {
+    index += 1;
+    let value = "";
+    while (index < source.length) {
+      const char = source[index] ?? "";
+      if (char === "\\") {
+        index += 2;
+        continue;
+      }
+      if (char === "\"") {
+        index += 1;
+        return value;
+      }
+      value += char;
+      index += 1;
+    }
+    return value;
+  };
+  const skipValue = () => {
+    skipSpace();
+    const char = source[index];
+    if (char === "\"") {
+      readString();
+      return;
+    }
+    if (char === "{" || char === "[") {
+      const close = char === "{" ? "}" : "]";
+      let depth = 0;
+      let inString = false;
+      while (index < source.length) {
+        const current = source[index] ?? "";
+        if (inString) {
+          if (current === "\\") index += 2;
+          else {
+            if (current === "\"") inString = false;
+            index += 1;
+          }
+          continue;
+        }
+        if (current === "\"") {
+          inString = true;
+          index += 1;
+          continue;
+        }
+        if (current === char) depth += 1;
+        if (current === close) {
+          depth -= 1;
+          if (depth === 0) {
+            index += 1;
+            return;
+          }
+        }
+        index += 1;
+      }
+      return;
+    }
+    while (index < source.length && source[index] !== "," && source[index] !== "}") index += 1;
+  };
+  while (index < source.length) {
+    skipSpace();
+    if (source[index] === "}") break;
+    if (source[index] !== "\"") break;
+    const key = readString();
+    skipSpace();
+    if (source[index] !== ":") break;
+    index += 1;
+    if (seen.has(key)) duplicates.push(key);
+    seen.add(key);
+    skipValue();
+    skipSpace();
+    if (source[index] === ",") {
+      index += 1;
+      continue;
+    }
+    break;
+  }
+  return duplicates;
+}
+
+function extractReportRecord(text: string): {
+  record: Record<string, unknown> | null;
+  kind: FormatIssueKind;
+  errors: string[];
+  enveloped: boolean;
+} {
   const trimmed = text.trim();
   if (trimmed.startsWith("{")) {
+    if (rootDuplicateKeys(trimmed).length > 0) {
+      return { record: null, kind: "rejected", errors: ["DUPLICATE_JSON_KEY"], enveloped: false };
+    }
     try {
       const parsed = JSON.parse(trimmed);
       const record = asRecord(parsed);
-      if (!record) return { record: null, kind: "not_object", errors: ["SDK_REPORT_NOT_OBJECT"] };
-      return { record, kind: "incomplete", errors: [] };
+      if (!record) return { record: null, kind: "not_object", errors: ["SDK_REPORT_NOT_OBJECT"], enveloped: false };
+      return { record, kind: "incomplete", errors: [], enveloped: false };
     } catch {
-      return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
+      return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"], enveloped: false };
     }
   }
   const fenced = fencedJsonObjects(text);
+  const pattern = /``\`(?:json)?\s*\n([\s\S]*?)``\`/g;
+  for (const match of text.matchAll(pattern)) {
+    if (rootDuplicateKeys(match[1] ?? "").length > 0) {
+      return { record: null, kind: "rejected", errors: ["DUPLICATE_JSON_KEY"], enveloped: true };
+    }
+  }
   const reports = fenced.objects.filter(isReportRecord);
   if (reports.length > 1) {
     const serialized = reports.map((item) => JSON.stringify(item));
     if (new Set(serialized).size > 1) {
-      return { record: null, kind: "rejected", errors: ["AMBIGUOUS_SDK_REPORT"] };
+      return { record: null, kind: "rejected", errors: ["AMBIGUOUS_SDK_REPORT"], enveloped: true };
     }
   }
-  if (reports.length === 1) return { record: reports[0] ?? null, kind: "incomplete", errors: [] };
-  if (fenced.malformed > 0) return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
-  return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
+  if (reports.length >= 1) return { record: reports[0] ?? null, kind: "incomplete", errors: [], enveloped: true };
+  if (fenced.malformed > 0) return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"], enveloped: true };
+  return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"], enveloped: false };
 }

 function utf8Size(text: string): number {
@@ -344,6 +446,7 @@ export function validateSdkReportText(text: string): FormatValidation<SdkReportV
   }
   const normalizedFields: string[] = [];
   if (!discriminant.native) normalizedFields.push("format");
+  if (extracted.enveloped) normalizedFields.push("envelope");
   const errors: string[] = [];
   const requiredStrings = [
     "projectId",
@@ -577,10 +680,10 @@ export type HandoffIdentityRead = {
   duplicateKeys: string[];
 };

-function declaredAbsence(value: string): boolean {
-  const text = value.replace(/^[`*_\s]+|[`*_\s]+$/g, "").trim();
-  if (!text) return true;
-  return /absent|non fourni|non transmis|non renseign/i.test(text);
+function declaredSdkAbsence(value: string): boolean {
+  const text = value.replace(/[`*_]/g, "").trim().toLowerCase();
+  if (!text || text === "absent" || text === "non fourni" || text === "non transmis") return true;
+  return /^\(?\s*non fourni\b/.test(text) || /^\(?\s*non transmis\b/.test(text);
 }

 function rememberIdentity(
@@ -590,7 +693,7 @@ function rememberIdentity(
   raw: string,
 ): void {
   const value = raw.trim().replace(/^`+|`+$/g, "");
-  if (declaredAbsence(value)) return;
+  if (key === "sdkRunId" && declaredSdkAbsence(value)) return;
   if (found[key] !== undefined && found[key] !== value) duplicateKeys.push(key);
   else if (found[key] === undefined) found[key] = value;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 3e5eba70..54119778 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -569,7 +569,7 @@ export async function collectTripleRestitution(input: {
             if (handoffInsert) handoffInsert.manifest = manifest.value;
             productionRefs = [];
             for (const entry of manifest.value.entries) {
-              if (entry.path === parsed.manifestPath && !entry.commit) {
+              if (entry.path === parsed.manifestPath && !entry.commit && entry.absenceReason) {
                 productionRefs.push({
                   path: entry.path,
                   commitSha: null,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
index 074f76ac..4c2d5c9d 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
@@ -77,7 +77,10 @@ describe("restitution format v1", () => {
     const body = JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, schema: undefined });
     const wrapped = validateSdkReportText(`Synthèse\n\n\`\`\`json\n${JSON.stringify(VALID_SDK_REPORT_EXAMPLE)}\n\`\`\``);
     expect(wrapped.ok).toBe(true);
-    if (wrapped.ok) expect(wrapped.conformance).toBe("native");
+    if (wrapped.ok) {
+      expect(wrapped.conformance).toBe("normalized");
+      expect(wrapped.normalizedFields).toContain("envelope");
+    }
     const other = JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, summary: "autre" });
     const ambiguous = validateSdkReportText(`\`\`\`json\n${body}\n\`\`\`\n\`\`\`json\n${other}\n\`\`\``);
     expect(ambiguous.ok).toBe(false);
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
new file mode 100644
index 00000000..4469cb78
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -0,0 +1,98 @@
+import { describe, expect, it } from "vitest";
+import { observedDuration, projectRealizationFollowup } from "@/components/figma/realization-followup";
+import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
+import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";
+
+const base = {
+  status: "DISPATCHED",
+  mode: "LIVE",
+  sdkAvailability: "not_received",
+  handoffAvailability: "not_received",
+  productionsAvailability: "not_observed",
+};
+
+describe("realization follow-up projection", () => {
+  it("keeps transmission distinct from observed handling", () => {
+    expect(projectRealizationFollowup({ ...base, sendRequestedAt: "2026-11-30T17:00:00Z" }).kind).toBe("launch");
+    expect(projectRealizationFollowup({ ...base, runId: "run-1", ackReceivedAt: "2026-11-30T17:01:00Z" }).kind).toBe("running");
+  });
+
+  it("projects stop, confirmation, blockage, failure and the two finished forms", () => {
+    expect(projectRealizationFollowup({ ...base, runId: "run-1", stopRequestedAt: "t" }).kind).toBe("stop_requested");
+    expect(projectRealizationFollowup({ ...base, status: "AMBIGUOUS", observationState: "unavailable" }).kind).toBe("confirm");
+    expect(projectRealizationFollowup({
+      ...base,
+      runId: "run-1",
+      observations: [{ summary: "Blocage constaté sur la publication" }],
+    }).kind).toBe("blocked");
+    expect(projectRealizationFollowup({ ...base, status: "FAILED", terminalStatus: "error" }).kind).toBe("failed");
+    expect(projectRealizationFollowup({
+      ...base,
+      status: "COMPLETED",
+      terminalStatus: "finished",
+      sdkAvailability: "received",
+      handoffAvailability: "accessible",
+      productionsAvailability: "publication_observed",
+      interpretation: "variante normalisée",
+    }).kind).toBe("finished_available");
+    expect(projectRealizationFollowup({
+      ...base,
+      status: "COMPLETED",
+      terminalStatus: "finished",
+      sdkAvailability: "received",
+      handoffAvailability: "not_received",
+      productionsAvailability: "publication_observed",
+    }).kind).toBe("finished_partial");
+    expect(projectRealizationFollowup({
+      ...base,
+      terminalStatus: "cancelled",
+      stopRequestedAt: "t",
+      stopObservedAt: "t2",
+    }).kind).toBe("stopped");
+    expect(projectRealizationFollowup({ ...base, status: "AMBIGUOUS", preEffectResume: true }).kind).toBe("pre_effect");
+  });
+
+  it("does not invent a duration", () => {
+    expect(observedDuration(null, "2026-11-30T17:10:00Z")).toBeNull();
+    expect(observedDuration("2026-11-30T17:00:00Z", "2026-11-30T17:05:00Z")).toBe("5 min");
+  });
+});
+
+describe("restitution reserves", () => {
+  it("treats a Markdown envelope as normalized even when the inner object is native", () => {
+    const wrapped = validateSdkReportText(`Synthèse\n\n\`\`\`json\n${JSON.stringify(VALID_SDK_REPORT_EXAMPLE)}\n\`\`\``);
+    expect(wrapped.ok).toBe(true);
+    if (wrapped.ok) {
+      expect(wrapped.conformance).toBe("normalized");
+      expect(wrapped.normalizedFields).toContain("envelope");
+    }
+  });
+
+  it("rejects a duplicated contradictory JSON key and accepts identical fenced copies", () => {
+    const duplicated = `{"format":"sfia.cursor.sdk-report","format":"other","version":"v1"}`;
+    const rejected = validateSdkReportText(duplicated);
+    expect(rejected.ok).toBe(false);
+    if (!rejected.ok) expect(rejected.errors).toContain("DUPLICATE_JSON_KEY");
+    const body = JSON.stringify(VALID_SDK_REPORT_EXAMPLE);
+    const same = validateSdkReportText(`\`\`\`json\n${body}\n\`\`\`\n\`\`\`json\n${body}\n\`\`\``);
+    expect(same.ok).toBe(true);
+  });
+
+  it("keeps an sdkRunId that merely contains the word absent", () => {
+    const markdown = [
+      "## Identification",
+      "",
+      "sdkRunId: run-absent-1",
+      "projectId: prj_example",
+    ].join("\n");
+    expect(readHandoffIdentity(markdown)?.identity.sdkRunId).toBe("run-absent-1");
+    const missing = [
+      "## Identification",
+      "",
+      "| sdkRunId | *(non fourni par Studio — absent)* |",
+      "| projectId | `prj_example` |",
+    ].join("\n");
+    expect(readHandoffIdentity(missing)?.identity.sdkRunId).toBeUndefined();
+    expect(readHandoffIdentity(missing)?.identity.projectId).toBe("prj_example");
+  });
+});
```
