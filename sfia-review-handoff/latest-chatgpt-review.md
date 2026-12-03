# Review Pack — Consolidation cognitive du contexte initial

Date et heure : 2026-12-03 02:59 Europe/Paris.
Cycle : 8 — Delivery / implémentation. Profil CRITICAL. Typologie INC.
Mandat : macro-lot correctif, consolidation cognitive du contexte initial et transition vers le projet. GO Morris 03/12/2026.
Périmètre : projects/sfia-studio-next. Baseline SFIA v2.6. Méthode SEF v0.2. Jalon R5. Parcours N01. Capacités E2E01 / ML1 / ML2 / ML5.
Version : 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Git Truth Check

Initial :
- origin/main : a7942d3ffb3374069dc6a2c6b813c68cf29c601b
- arbre web de main : 1d12ea55efeb59f5599e0473a39ed33ca1f7815e
- branche créée : fix/next-initial-context-consolidation, worktree /Users/morris/Projects/sfia-wt-next-context-20261203, depuis a7942d3f
- la branche n'existait pas avant ce cycle
- fix/next-public-web-search n'a pas été reprise
- main historique local non déplacé
- aucun reset, clean, stash, rebase

Final :
- HEAD local et distant : 92544383b0fb8ce94082b91628a1337344e3ed49
- arbre web : 6b652ce47f48e7e18d23d0eaa5bb9161bef8828e
- parent de travail : 022290669dd1e9c61bb525769581173adc48521c puis le correctif de lint
- diff origin/main...HEAD : 18 fichiers, +1381 / -39
- push fast-forward, branche nouvelle, aucun force push
- aucun workflow run sur cette branche (gh run list vide)
- workflows observés : push uniquement sur main

## 2. Qualification SFIA

Repository mcleland147/sfia-workspace. Review Pack FULL. Review Handoff publish-in-cycle.
Profil Critical justifié par la mutation de connaissances durables, la continuité D2/D3/D4/D5, l'orchestration cognitive, la provenance et la reprise. Ce profil n'est pas un GO de hardening général.

## 3. Sources consultées

Code servi au départ : a7942d3f, arbre web 1d12ea55.
Diagnostic accepté : handoff f3010b98bc3c9685f72db1bfc0fba53198c354fd, blob c2f9ce2855bcfcded2f810536dd6ac76243a5541.
Branche documentaire non modifiée : docs/next-integrated-qualification @ 21fad6921f0c11f1f65e682e2624c2fd83b09df5.
Contrats lus dans le worktree de delivery : création de projet, qualification initiale, capitalisation D4, projection de continuité, fenêtre SAS, libellés, spinner.
Politique cognitive effective du run LIVE : ml5-cog-policy-v5-provisional-v0.2-20261126, Luna medium.

## 4. Arbitrage Morris du 03/12/2026

L'étape 2 est une consolidation cognitive obligatoire, globale et autonome. Nora relit le fil, les connaissances déjà capitalisées et l'aperçu, puis structure, synthétise et persiste. Une copie de questions, une concaténation d'acquis ou un GET réussi ne terminent pas l'étape.

La proposition déterministe du diagnostic précédent est écartée.

## 5. Causes reprises

- Le sas capitalise des propositions d4.record_knowledge. Sans proposition, aucune écriture D4. Les questions d'aperçu restent dans la projection D2.
- writeSubjectSummary ne fait rien sans projectId. Les synthèses du sas ne sont donc pas écrites.
- createProjectCommand ne consolide pas.
- La qualification de trajectoire ne consommait pas le Journal consolidé.
- contextPreloadVerdict marquait l'étape 2 terminée sur un GET réussi.
- focus-halo.svg était un disque plein. Sa rotation était invisible.
- Le sous-titre de clarification imposait une question à la fois, à tort.
- NEEDS_CONFIRMATION était affiché « À préciser » même quand le champ était rempli.
- La trajectoire PROPOSED affichait « Proposition non retenue ».

## 6. Conception retenue

L'opération trajectory_qualification_operations reste le propriétaire durable de la transition. Aucune table, aucun moteur parallèle, aucun job générique.

Après le claim, et avant buildCognitiveForecast, consolidateInitialProjectContext :
- charge le fil user/assistant, l'aperçu, les sujets, acquis, synthèses, points ouverts, titres de documents et décisions existantes ;
- appelle generateNoraReply avec la politique analyse / medium, sans outil d'écriture pendant l'appel ;
- n'écrit que si le mode observé est openai-agents-sdk-live et le statut COMPLETE ;
- persiste uniquement par maybeCapitalizeFromExchange, donc par les propriétaires D4 existants ;
- relit le Journal et place ce bref dans le contexte de la trajectoire ;
- enregistre le résultat dans result_json.contextConsolidation.

confirmed exige : fournisseur réel, couverture complète, au moins une écriture durable.
partial : fournisseur simulé, fil tronqué, aucune proposition ou aucune écriture.
failed : fournisseur indisponible.
Un résultat confirmed ou partial déjà durable n'est pas relancé. Une opération terminale n'est pas retraitée.

Le verrou SQL du claim est relâché avant l'appel fournisseur. Aucun GET n'écrit.

Alternative écartée : copier les questions et concaténer les acquis. Refusée par Morris.
Alternative écartée : nouvelle table de jobs. Non nécessaire. Le result_json existant porte l'état.
Si une migration avait été indispensable, le cycle se serait arrêté. Elle ne l'était pas.

## 7. Responsabilités

D2 crée et rattache le projet. D3 produit les propositions. D4 valide et conserve sujets, synthèses, acquis et points ouverts. D5 qualifie la trajectoire à partir du bref consolidé et n'écrit pas le Journal. D6 n'est pas alimentée par l'analyse. Studio contrôle les droits, la déduplication, l'idempotence et les projections.

## 8. Contrats

Entrée : projet créé, préparation liée, fil, projection, Journal existant, operationId.
Sortie : contextConsolidation.status, coverage, providerMode, reason, writes, usage si le fournisseur le rapporte, contextBrief relu depuis le Journal.
La fenêtre lit contextConsolidation. Un GET ready ne termine plus l'étape pendant que la qualification est en cours. L'étape 3 reste pending tant que l'étape 2 est running. Le projet n'est pas bloqué.

Identité d'écriture : generationId consol:<operationId>. Les synthèses rejouent par cette clé. Les acquis identiques et les points ouverts identiques sont réutilisés.

Couverture : budget 24000 caractères. Au-delà, le milieu est omis, coverage=limited, et l'étape ne peut pas être confirmed.

## 9. Preuve de mobilisation réelle

Projet DEV isolé : proj_d9e6dee4-9473-4cdf-8400-d3428f3240b2
Préparation : prep_08541625-83e6-4c4b-9b90-fea96561c69c
Pilote : pilot_5050be2b-7963-4bdc-8acb-25645ce3df3f
Opération : iqop_b2b5ff8a-3fe4-41dc-aeb9-2d398f3c1bb3

Trois appels observés sur le chemin nominal, base sfia_next_dev, port 5433 :
- consolidation : gpt-6-luna, effort medium, politique v0.2, 16644 ms, couverture complete, 7 messages, 0 omis
- usage consolidation rapporté : input 9284, output 2521, total 11805. Coût non calculé.
- trajectoire : gpt-6-luna, effort medium
- récit : gpt-6-luna, effort low
Les jetons des deux derniers appels ne sont pas stockés sur l'opération. Ils ne sont pas inventés.

Statut enregistré : confirmed / live / DURABLE_WRITES_CONFIRMED.
Écritures comptées : subjects 2, summaries 2, acquis 0, openPoints 3, durable 8.
Relecture : 2 sujets, 1 acquis CURRENT, 3 points OPEN, 2 révisions de synthèse.
Rejeu de l'opération terminale : 2 ms, même statut. Aucune seconde consolidation.
Décisions humaines : 0. Cycle ouvert : aucun. Statut trajectoire : PROPOSED, un pas CONCEPTION_FONCTIONNELLE.

Le fournisseur simulé des tests unitaires et PostgreSQL n'est pas cette preuve.

## 10. Résultat durable du scénario LIVE

Avant :
- sujet conservé subj_320ddd94-06f4-4404-8428-cdd10e9f13fa, « Organisation des sites »
- acquis HYPOTHESIS : « Le service couvre trois sites et douze techniciens. »
- aucune synthèse, aucun point ouvert

Après :
- le même sujet devient enfant de subj_005a99cc-256c-4fd1-8cd9-505cd5182717, « Suivi des interventions multisites »
- synthèse du parent : le projet vise le parcours de la demande à la clôture, le responsable suit l'avancement, le technicien clôture avec un compte rendu, environ deux cents demandes par mois arrivent par mail et téléphone, et ces éléments sont rapportés par le Pilote sans source indépendante
- synthèse de l'enfant : Rivage, Belvédère et Aurore-Centre, douze techniciens, files séparées, question tranchée et explicitement non rouverte, même réserve épistémique
- l'acquis initial reste HYPOTHESIS et n'est pas promu FACT
- points ouverts : indicateurs du responsable, qui peut saisir une demande, règle commune urgence et impact
- la question tranchée d'une file commune n'est pas un point ouvert

Limite de ce run : aucun acquis nouveau. Les faits absents de la capitalisation initiale ont été repris dans les synthèses et les points ouverts, pas dans une nouvelle ligne d'acquis. Le test PostgreSQL déterministe prouve que le même chemin peut écrire un acquis nouveau. Il ne prouve pas le jugement de Nora.

## 11. Trajectoire

Le pas proposé : CONCEPTION_FONCTIONNELLE, rationale « définir le parcours fonctionnel des demandes, de leur saisie à leur clôture avec compte rendu ». Cette formulation dépend du contexte consolidé, pas du seul nom.
Le test PostgreSQL a vérifié qu'un appel de trajectoire reçoit un snippet contenant le sujet consolidé « Parcours de traitement ».
Aucune décision de trajectoire n'a été acceptée à la place du Pilote.

## 12. Spinner

Asset servi par http://127.0.0.1:3100/figma/sas06/focus-halo.svg : arc ouvert, pas un disque.
Sur la page DEV, avec la feuille servie : animation fig-sas-progress-spin, playState running, transform passé de l'identité à une rotation réelle, 294 cellules d'encre différentes entre deux échantillons à 450 ms.
data-terminal=1 : animationName none.
prefers-reduced-motion de cette session : false. La règle CSS reduced-motion reste dans tokens.css et le test unitaire la vérifie.
Capture : arc violet ouvert sur fond sombre, trou visible. La rotation de cette forme est perceptible, contrairement à l'ancien disque.

## 13. Libellés

- Clarification : « Nora reformule ce qu'elle comprend et vous aide à préciser les éléments utiles pour démarrer. »
- Champ rempli non confirmé : « Proposé, non confirmé ». Champ vide : « À préciser ». Le statut NEEDS_CONFIRMATION n'est pas modifié. La création n'exige pas la confirmation de chaque champ.
- Trajectoire PROPOSED : « Proposition en attente de décision du Pilote. Aucun cycle n'est ouvert. »
Ces trois libellés n'ont pas été revus dans une session authentifiée. La page de login DEV n'offre que GitHub. Le bouton n'a pas été utilisé.

## 14. Tests

Unitaires, sans base : initial-context-consolidation 6/6, project-projection-sync et sas-presentation passés dans le même passage initial. Le test de forme animée compare deux masques de l'arc et exige plus de 40 pixels différents.
PostgreSQL déterministe, base sfia_next_e2e du conteneur DEV, pas sfia_next_dev et pas RECETTE : 1/1. Sujet existant conservé, enfant rattaché, synthèse écrite, acquis nouveau, point ouvert, question résolue absente, zéro HumanDecision, snippet de trajectoire dépendant, second passage sans doublon.
Le double de ce test annonce mode live pour exercer le chemin d'écriture. Ce n'est pas une preuve LIVE.
Navigateur authentifié du parcours sas, fenêtre, Journal, Travail et Trajectoire : NOT OBSERVED, login GitHub non utilisé.
Spinner servi : BROWSER PROVEN, voir section 12.
LIVE Nora : OBSERVED, voir sections 9 et 10.

## 15. Reprise

Le rejeu de l'opération LIVE déjà terminale n'a pas rappelé Nora.
Le test PostgreSQL a rejoué processInitialQualification et conservé les comptes.
La même opération, pas une commande propre à Intervenio, est le mécanisme prévu pour une reconsolidation ultérieure. Elle n'a pas été exécutée sur le projet RECETTE proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0.

## 16. Critères

- CA-CONTEXT-01 : IMPLEMENTED, LIVE OBSERVED. L'étape 2 appelle Nora après la création.
- CA-CONTEXT-02 : LIVE OBSERVED. Sept messages, couverture complete.
- CA-CONTEXT-03 : LIVE OBSERVED dans les synthèses. Les noms de sites, le volume, les canaux et les files séparées n'étaient pas dans l'acquis initial.
- CA-CONTEXT-04 : LIVE OBSERVED. Parent et enfant, identifiant initial conservé.
- CA-CONTEXT-05 : LIVE OBSERVED. Deux synthèses rédigées, avec réserve de source.
- CA-CONTEXT-06 : PARTIEL sur le run LIVE. Aucun acquis nouveau. L'acquis existant reste HYPOTHESIS. Le chemin d'écriture d'un acquis est prouvé par le test PostgreSQL déterministe.
- CA-CONTEXT-07 : LIVE OBSERVED. Trois points ouverts rattachés.
- CA-CONTEXT-08 : LIVE OBSERVED. La file commune tranchée n'est pas rouverte.
- CA-CONTEXT-09 : LIVE OBSERVED. Même sujet, même acquis.
- CA-CONTEXT-10 : LIVE OBSERVED. Zéro HumanDecision.
- CA-CONTEXT-11 : données durables cohérentes en base. Surfaces authentifiées NOT OBSERVED.
- CA-CONTEXT-12 : dépendance prouvée par le test PostgreSQL. Le rationale LIVE reprend le parcours consolidé. Le prompt exact du second appel n'est pas archivé.
- CA-CONTEXT-13 : IMPLEMENTED. confirmed seulement après écriture durable. Le popup authentifié n'a pas été vu.
- CA-CONTEXT-14 : IMPLEMENTED. Le projet LIVE existe et reste adressable. Navigation authentifiée NOT OBSERVED.
- CA-CONTEXT-15 : rejeu terminal LIVE en 2 ms. Doublons absents du test PostgreSQL.
- CA-CONTEXT-16 : BROWSER PROVEN sur l'asset et la classe servis.
- CA-CONTEXT-17 : IMPLEMENTED. Non revu en session authentifiée.
- CA-CONTEXT-18 : le test PostgreSQL publie une issue de trajectoire sans décision ni cycle. Le parcours UI nominal n'a pas été rejoué.
- CA-CONTEXT-19 : LIVE OBSERVED sur un projet synthétique DEV.
- CA-CONTEXT-20 : le mécanisme n'est pas spécifique à Intervenio. Intervenio RECETTE n'a pas été modifié.

## 17. Anomalies

Les cinq anomalies restent ouvertes jusqu'au retest RECETTE.
N01-OBS-01 : correctif implémenté et observé en LIVE DEV, pas reçu en RECETTE.
N01-OBS-02 : spinner servi prouvé. Oracle navigateur du parcours complet non rejoué.
N01-OBS-03, 04, 05 : libellés implémentés, non revus en session authentifiée.
N01 : ACCEPTED BY MORRIS WITH RESERVES. N02 : SUSPENDED PENDING CORRECTIONS.

## 18. Identité DEV

URL : http://127.0.0.1:3100
Processus : 94041, cwd du worktree de delivery.
Build : nfBUUv3DnytIXS2Pk6SJl
Source : 92544383b0fb8ce94082b91628a1337344e3ed49
Arbre web : 6b652ce47f48e7e18d23d0eaa5bb9161bef8828e
Lane DEV. Cursor SCRIPTED. GitHub SCRIPTED. startupHold historical.
RECETTE : http://127.0.0.1:3200, processus 76712, non redémarré.
Schéma : 031, aucune migration.
Ancien build DEV F2GKiDdPSqTZ-XkS-yErF remplacé uniquement sur le port 3100.

RUNTIME DEV SOURCE SNAPSHOT — REMOTE VERIFIED
BUILD IDENTITY VERIFIED pour le build nfBUUv3DnytIXS2Pk6SJl servi par le processus dont le cwd est le worktree au commit publié.

## 19. Git Review Index

Branche : fix/next-initial-context-consolidation
Commit : 92544383b0fb8ce94082b91628a1337344e3ed49
https://github.com/mcleland147/sfia-workspace/commit/92544383b0fb8ce94082b91628a1337344e3ed49

Fichier créé, blob a6a0522d9043d6e6aea7ff9410aafdde96dec07a :
projects/sfia-studio-next/web/src/domains/preparation/initial-context-consolidation.ts

Autres créations du même commit :
- web/scripts/dev-initial-context-live.ts
- web/tests/unit/initial-context-consolidation.test.ts
- web/tests/integration/initial-context-consolidation.pg.test.ts

Modifications : qualification initiale, types, service de connaissance (déduplication des points ouverts), projection de continuité, popup, asset, trois libellés, tests d'animation, conception de création, as-built E1, delivery history.

## 20. Bloc pour le dossier de qualification canonique

Ne pas pousser docs/next-integrated-qualification dans ce mandat.

Diagnostic validé : l'étape 2 ne faisait pas de consolidation cognitive. Les synthèses et les points ouverts D4 n'étaient pas produits. Le GET terminait l'étape. Le spinner était un disque. Trois libellés étaient inexacts.

Proposition écartée : copie déterministe des questions et concaténation des acquis.

Arbitrage Morris : consolidation cognitive obligatoire.

Implémenté : appel Nora après création, persistance D4, trajectoire dépendante, états honnêtes, arc visible, libellés corrigés.

Prouvé en DEV : un projet synthétique, Luna medium, synthèses et points ouverts durables, aucune décision, reprise sans second appel. Spinner servi mesuré.

Non prouvé : parcours authentifié, réception RECETTE, reconsolidation d'Intervenio.

Statut des anomalies : ouvertes. Gate restant : revue ChatGPT, puis GO Morris distinct pour RECETTE, puis consolidation d'Intervenio, puis retest N01. N02 reste suspendu.

## 21. Réserves

- Le run LIVE n'a pas créé d'acquis supplémentaire.
- Les surfaces Journal, Travail, Projet et Trajectoire n'ont pas été ouvertes dans le navigateur.
- Les trois libellés n'ont pas été vus en session.
- Le coût monétaire n'est pas calculé.
- Intervenio RECETTE est inchangé et non reconsolidé.
- Aucune promotion, aucune PR, aucun merge.

## 22. Verdict

INITIAL PROJECT CONTEXT CONSOLIDATION — READY FOR REVIEW WITH RESERVES

La preuve cognitive principale existe et a produit un Journal durable exploitable. Les réserves ci-dessus empêchent de présenter le parcours authentifié et la réception RECETTE comme faits. N01 n'est pas clos. N02 n'est pas repris. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

Prochaine capacité : revue ChatGPT du delivery et des sources DEV, puis arbitrage Morris pour une mise à disposition RECETTE distincte.

END OF REVIEW PACK
