# Review Pack — SFIA Studio Next — Préqualification technique ML1–ML5

Cycle 9 — QA / validation. Profil Critical. Revue FULL. Mono-cycle.
Périmètre : `projects/sfia-studio-next/`. Méthode SEF v0.2. Version `0.0.0-dev`. NO RELEASE.
Aucun fichier produit créé ou modifié. Aucune PR. Aucun merge. Aucun appel fournisseur LIVE ou REAL.

## 1. Décision Morris

GO du 02/12/2026 : création du dossier de qualification et préqualification technique avec Cursor. La campagne utilisateur Intervenio n'est pas lancée. Aucun effet métier LIVE ou REAL n'est autorisé. Dictée et WEB restent acceptés avec réserves. Luna-first est validé. L'allocation adaptative LIVE reste différée.

## 2. Local Git Truth

Worktree de travail : `/Users/morris/Projects/sfia-wt-next-dictation-20261202`.
Branche : `fix/next-public-web-search`. HEAD : `d2a8325ff650fdfbf65626a8ef8beeeb6f867770`.
Remote : `https://github.com/mcleland147/sfia-workspace.git`.
`origin/main` : `a7942d3ffb3374069dc6a2c6b813c68cf29c601b`.
Arbre web de main : `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`.
PR intégrée : #693.
Branche documentaire : `origin/docs/next-integrated-qualification` = `666abc8ff085a829f227e05027214212724d2a71`.
Parent documentaire : `5e1ba873b4b624769f784eaacab81e637961b928`. Cette branche contient main. Elle n'est pas mergée.
Écart documentaire : le dossier de préparation modifié et `dossier-qualification-integree.md` ajouté. Aucun code.
Blobs lus : préparation `1740ddd584e7bec45128f026725e7c4e20371c3e` ; dossier `37bdb7e9967da1ab1a9196ca043ef400bf58c487`.
Handoff de départ : `569e9d470bf500efc661d0b364c24d09aab1b151`, blob `f9a78985cfd7dc6f1effb8fe62d72841552bd9cb`.
Blobs de processus confirmés : routage `3315bbae4757ad42255d16cba47d9e32be2a7842`, template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`, environnements `14b61f0d1265cf85fcca09b028dd09bd8c71597f`, versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`.

Checkout local `main` : `/Users/morris/Projects/sfia-workspace`, HEAD `4b1a058050ae81d56cb6d96b88e8a57380799a86`. Non déplacé.
Le dépôt est shallow : `.git/shallow` contient 35 frontières. `git merge-base --is-ancestor` échoue localement et `git rev-list` compte 697 commits d'un côté et 1258 de l'autre. Ces comptes sont un artefact du graphe tronqué.
Comparaison GitHub `4b1a0580...a7942d3f` : `ahead_by` 1737, `behind_by` 0, statut `ahead`. Le checkout local n'a aucun commit propre. Il est un ancêtre que le clone shallow ne peut pas prouver. Aucun reset.

Lecture et tests effectués depuis le worktree détaché déjà propre `/Users/morris/Projects/sfia-workspace-next-main-dev-a7942d3f`, HEAD `a7942d3f`, sans nouveau worktree et sans modification de fichier. Les processus servis n'ont pas été reconstruits.

## 3. Environnements observés

DEV : http://127.0.0.1:3100, PID 76900, source `a7942d3f`, build `F2GKiDdPSqTZ-XkS-yErF`, base `sfia_next_dev` port 5433, schéma 031, 239 projets et 15 pilotes. Politique `v0.2`. WEB LIVE. Dictée activée. Cursor SCRIPTED. GitHub scripted. Aucun `.env.local` dans ce worktree.
RECETTE : http://127.0.0.1:3200, PID 76712, source `a7942d3f`, build `9Hkl2KTHJt0bSyDsjtCx3`, base `sfia_next_recette_ml4` port 5434, schéma 031, 32 projets et 170 pilotes. Admission `qualified-v0.2`. WEB LIVE. Dictée live. Cursor LIVE. GitHub real, mutations documentary.
Arbre web des deux lanes : `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`.
Après les tests, les comptes et les PID sont inchangés. Aucune configuration de lane modifiée.
Postgres synthétique existant conservé : conteneur `sfia-studio-next-ci-pg`, image `postgres:16-alpine`, label `synthetic-postgres`, port 127.0.0.1:5436. Il n'a pas été recréé. Les ports 5433 et 5434 n'ont pas reçu les suites historiques.

## 4. Sources lues

Dossier de qualification au SHA `666abc8f`, sections de campagne, variantes, préqualification et gates. Dossier de préparation sur main pour l'état C4-R01. Procédure d'intégration continue du 02/12. Chantier de suivi ML5, checkpoint C4. Code au SHA `a7942d3f` : `held-production-access.ts`, `RealizationBilan.tsx`, `RealizationFollowup.tsx`, `CursorRealizationSurface.tsx`, route `authorize`, `readGitFile` et `gateRead`. Harness `vitest.continuous-integration.config.ts`, `e2e-pg-gate.ts`, `ci-database-gate.ts`. Parcours navigateur CI `entry.browser.ts`, non relancé. Les PNG fondateurs n'ont pas été ouverts. Aucun verdict visuel n'est rendu.

## 5. Chemins examinés

D1 : session Better Auth synthétique acceptée, login opérateur refusé sur la lane CI.
D2 : préparation rejouée, un seul projet durable.
D3 : tour Nora substitué, statut COMPLETE, sans OpenAI. Profil CI `TEST_BOUNDARY`, modèle Sol, distinct de Luna-first des lanes servies.
D4 : révision de document distincte, refus de l'autre pilote.
D5 : ouverture de cycle pour le pilote propriétaire, refus de l'autre.
D6 : décision enregistrée et révoquée. Un Oui sur `POST .../authorize` appelle `dispatchCursorExecution` dans la même requête lorsque le statut devient AUTHORIZED. Un Non passe par le refus. Une confirmation absente ou non booléenne ne crée pas de décision.
D7 : la chaîne gouvernée refuse avant effet, puis envoie une exécution scriptée une fois. Le double envoi, l'ACK perdu et la révocation dans la fenêtre d'engagement sont couverts par `ml5-cursor-dispatch.pg.test.ts`, non réexécuté dans ce cycle.
D8 : le module commun de lecture existe. Les deux surfaces ne l'utilisent pas. Voir C4-R01.
D9 : lecture de commit scriptée et refus de l'autre pilote. `gateRead` exige le projet du pilote et une autorisation CONNECTED avant une nouvelle lecture. Publication documentaire substituée, dispatch sans mandat refusé. Aucun merge Nora.

## 6. Contrôles exécutés

Suite CI Vitest sur Postgres 5436, SHA du worktree `a7942d3f`, lane CI, fournisseurs scriptés, clés OpenAI et GitHub absentes de l'environnement de test.

Première exécution : 35 tests passés, 1 échec. `synthetic-session.test.ts` a levé `CI_SESSION_SECRET` parce que l'environnement nettoyé ne portait pas le secret synthétique du harness. Ce n'est pas un échec produit.
Seconde exécution de ce seul test, avec `BETTER_AUTH_SECRET=synthetic-ci-better-auth-not-a-secret` déjà écrit dans `run-controls.sh` : PASS.

Résultat retenu : 36/36.

- `governed-chain.test.ts` : 8/8.
- `product-integrity.test.ts` : 13/13.
- `gate-controls.test.ts` : 6/6.
- `database-isolation.test.ts` : 6/6.
- `held-production-access.test.ts` : 2/2.
- `synthetic-session.test.ts` : 1/1.

`tests/unit/ml5-cognitive-resources.test.ts` : 39/39. Environnement injecté : 0 variable. Luna medium pour DEV et RECETTE qualifiée, Sol hors admission. Aucun appel.
`tests/unit/ml5-technical-contract.test.ts` : NOT RUN. L'import du domaine charge le client Postgres et refuse l'absence de `DATABASE_URL`. Le gate Vitest historique n'accepte que `sfia_next_e2e` sur le port 5433, qui est l'instance DEV. La suite n'a pas été branchée sur cette instance.

Suites PG historiques non exécutées, même motif d'isolation :

- `ml5-contract-authority-requalification.pg.test.ts`
- `ml5-cursor-dispatch.pg.test.ts`
- `ml5-continuity-raccordement.pg.test.ts`
- `ml5-cognitive-failure-continuity.pg.test.ts`
- `ml5-c4-triple-restitution.pg.test.ts`

Leurs assertions restent dans l'arbre `a7942d3f`. Un PASS antérieur n'est pas repris comme PASS de ce SHA. La CI post-merge https://github.com/mcleland147/sfia-workspace/actions/runs/46967691578 reste la preuve navigateur et de gate sur ce SHA. Elle n'a pas été relancée. `npm run ci:qualify` n'a pas été relancé, car il détruirait le conteneur 5436 déjà conforme.

## 7. Verdict C4-R01

C4-R01 CONFIRMED OPEN.

Le module `web/src/components/figma/held-production-access.ts` refuse le corps si le projet, la tentative, le dépôt, le chemin, le commit ou le droit courant ne concordent plus. Ses deux tests passent. Aucun composant ne l'importe. `visibleProductionContent` n'a pas d'appelant produit.

Exécution, `CursorRealizationSurface.tsx` vers `RealizationFollowup.tsx` : le corps mémorisé est affiché dès que le projet et la tentative concordent. Le chemin, le commit, le dépôt et `currentAccess` ne sont pas réévalués à l'affichage. Le jeton de réponse tardive change au changement de projet, de tentative ou de suivi. Une réponse de la même tentative, partie avant une révocation, est encore publiée. Le rechargement des tentatives ne vide pas ce corps.

Résultats et preuves, `RealizationBilan.tsx` : un second prédicat local vérifie la tentative, le chemin, le commit et `currentAccess`, pas le projet ni le dépôt. Les pièces viennent de `selectedAttempt`. `reload` remplace `attempts` et ne remplace pas `selectedAttempt`. Une révocation arrivée par rechargement ne met donc pas à jour la pièce déjà ouverte.

Nouvelle lecture serveur : `GET /api/projects/[projectId]/git/file` passe par `gateRead`, qui exige le projet du pilote et une autorisation connectée, puis une ref explicite. Cette autorité ne retire pas un corps déjà peint.

Aucune fuite n'a été reproduite dans ce cycle. Aucune donnée réelle n'a été lue. Le serveur empêche une nouvelle lecture hors droit. L'écart est l'affichage du corps déjà obtenu.

Cause : le contrôle commun n'est pas branché, et la surface Résultats s'appuie sur un instantané périmé.
Propriétaire : les deux consommateurs de `CursorRealizationSurface`, plus le prédicat de `RealizationBilan`.
Rayon : panneau Productions du suivi d'exécution et pièce Productions du bilan, après une consultation déjà réussie.
Correction minimale, non appliquée : les deux surfaces doivent appeler `visibleProductionContent` avec la projection courante de la tentative, vider le corps quand le droit change, et ignorer une réponse tardive qui ne passe plus le contrôle. Le test de fermeture doit exercer les composants, pas seulement le module isolé.
Parcours bloqués pour une consultation de production : N07, et V02/V11 lorsqu'ils retirent un droit pendant une lecture. N01–N04 sans lecture de production ne dépendent pas de ce branchement. N06 ne doit pas démarrer tant que ce contrôle n'est pas prouvé sur les deux surfaces.
C4-R04 reste ouvert, UX, non bloquant. Aucun cycle autonome.

## 8. Tableau de campagne

Les étapes utilisateur sont NOT RUN. Les niveaux ci-dessous qualifient des preuves techniques, pas une réception.

| Étape | Références | Chemin | Preuve réutilisable | Justification | Test de ce cycle | Résultat | Niveau | Limite | Écart | Sévérité | Action |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N01 | E2E01, ML1/2/5 | Préparation et création de projet | CI post-merge navigateur sur `a7942d3f` ; réception dictée capitalisée | Même arbre web `1d12ea55` | Création rejouée, un projet | PASS technique | DETERMINISTIC ; utilisateur NOT RUN | Cognition et dictée non rejouées | Aucun nouveau | Réserve | Autorisable sans effet |
| N02 | E2E03, ML2/4/5 | Document, acquis, WEB direct | Réception WEB avec réserves sur le même arbre | Service direct déjà reçu | Révision et marqueur privé sortant | PASS partiel | DETERMINISTIC + réception capitalisée | G-WEB-MIXED non prouvé ; FinOps partiel | Couverture | Réserve acceptée | Ne pas relancer WEB |
| N03 | E2E03/04, ML2/3/5 | Révision et décision humaine | Décision révoquée dans la suite CI | Propriétaires inchangés depuis le merge | Révision distincte et décision | PASS technique | DETERMINISTIC ; utilisateur NOT RUN | Contradiction cognitive non observée | Preuve cognitive manquante | Réserve | Campagne pour juger Nora |
| N04 | E2E02/04, ML3/5 | Cycle et reprise | Reprise du travail cognitif dans la suite CI ; navigateur CI ouvre le projet puis refuse la session retirée | Même SHA | Cycle et reprise du travail | PASS technique | DETERMINISTIC ; navigateur CI capitalisé | Reconnexion utilisateur NOT RUN | Aucun nouveau | Réserve | Autorisable sans effet |
| N05 | E2E05/07, L2 lot 1 | Contrat, qualification, absence d'envoi | Chaîne gouvernée : refus puis un envoi scripté seulement après autorisation de test | Le Oui réel n'a pas été émis | Refus avant effet | PASS du refus scripté | DETERMINISTIC | Q1 vers Q2 navigateur NOT RUN ; PG d'autorité NOT RUN | Oui et dispatch dans la même requête | Important si un Oui est cliqué | Préparation seule, aucun Oui |
| N06 | E2E05, L2 lot 2 | Dispatch Cursor et supervision | Un envoi scripté, pas de second envoi dans la suite CI | Le mode scripté ne prouve pas Cursor REAL | Envoi scripté unique | PASS scripté | DETERMINISTIC | ACK perdu et concurrence non réexécutés | REAL non mandaté | Bloquant pour REAL | NOT READY |
| N07 | E2E06, L2 lot 3 | Bilan, pièces, qualification | Module de lecture testé isolément ; quatre échecs historiques de triple restitution non requalifiés | Le module n'est pas branché | 2 tests du module | PASS du module seul | DETERMINISTIC borné | Les deux surfaces divergent | C4-R01 | Bloquant pour la lecture de production | Corriger avant N07 |
| N08 | E2E02/04/06 | Reprise depuis le bilan | Aucune exécution de ce parcours | Dépend de N06 et N07 | Aucun | NOT RUN | NOT RUN | Brouillon non observé | Preuve manquante | Conditionnel | Après N06/N07 |
| V01 | T-02, CA-04 | Refus explicite | Route : non-booléen sans décision ; Non vers le refus | Code lu sur `a7942d3f` | Non réexécuté hors chaîne de refus | PARTIEL | DETERMINISTIC partiel | Suite PG d'autorité NOT RUN | Preuve navigateur manquante | Réserve | Compléter avant effet |
| V02 | T-03, CA-04/06, C4-R01 | Version, empreinte, droit retiré | Suites PG présentes dans l'arbre, non réexécutées | Le gate les lie au port 5433 | NOT RUN | NOT RUN | PREUVE MANQUANTE au SHA courant | Ancien mandat non rejoué | C4-R01 | Important | Ne pas traiter un ancien mandat |
| V03 | T-04, CA-05/10 | Double dispatch et ACK perdu | `ml5-cursor-dispatch.pg.test.ts` dans l'arbre | Non réexécuté pour isolation | NOT RUN | NOT RUN | PREUVE MANQUANTE au SHA courant | Un envoi scripté ne couvre pas l'ACK perdu | Couverture | Important avant N06 | Réexécuter sur base isolée autorisée |
| V04 | T-05, CA-01/03/05 | Fermeture et reprise | Reprise cognitive CI ; session navigateur CI | Même SHA | Reprise du travail et session | PASS partiel | DETERMINISTIC + navigateur CI | Réalisation interrompue NOT RUN | Aucun nouveau | Réserve | Suffisant pour N01–N04 |
| V05 | T-06, CA-05/07 | STOP | Propriétaire de continuité présent | STOP non simulé ici | NOT RUN | NOT RUN | PREUVE MANQUANTE | Pas de promesse de rollback | Couverture | Important avant N06 | Campagne ou suite ciblée |
| V06 | T-07, CA-07 | Rapport non prouvé | Qualification D8 existante | Non réexécutée | NOT RUN | NOT RUN | PREUVE MANQUANTE | Un rapport scripté ne prouve pas l'honnêteté du cas négatif | Couverture | Important avant N07 | Suite D8 ciblée |
| V07 | T-08, CA-06/07 | Contradiction de SHA | Triple restitution dans l'arbre | Quatre échecs historiques non requalifiés | NOT RUN | NOT RUN | PREUVE MANQUANTE | Antériorité non démontrée | Écart historique ouvert | Important | Diagnostiquer au SHA courant |
| V08 | T-09, CA-08 | Revue finale | Dossier de lot 3, réception globale ouverte | Pas de nouveau dossier LIVE | NOT RUN | NOT RUN | Utilisateur NOT RUN | Avis Nora non observé | Réserve de lot | Réserve | Campagne |
| V09 | T-10, CA-08/09 | Brouillon depuis le bilan | Aucun parcours navigateur de ce bouton | Non lancé | NOT RUN | NOT RUN | NOT RUN | Aucun effet observé, aucun brouillon non plus | Preuve manquante | Réserve | Navigateur de campagne |
| V10 | T-11, CA-02/10 | WEB public et marqueur privé | Réception WEB ; test de marqueur sortant | Même arbre, pas de nouvel appel | Marqueur privé détecté | PASS du marqueur | DETERMINISTIC + réception capitalisée | G-WEB-MIXED non prouvé | Couverture FinOps et mixte | Réserve acceptée | Ne pas réintroduire de quota |
| V11 | T-12, E2E07, C4-R01 | Deux pilotes et révocation | Refus de l'autre pilote dans la suite CI | Lecture serveur gatée ; affichage non gaté | Refus inter-pilotes | PASS serveur ; affichage OPEN | DETERMINISTIC partiel | Deux identités réelles absentes | C4-R01 | Bloquant pour la consultation | Corriger le branchement |
| V12 | E2E01/03/04, CA-01/10 | Rejeu, deux révisions, source absente | Création idempotente et révision distincte | Source inaccessible non exercée | Création et révision | PASS partiel | DETERMINISTIC | Limite de source absente NOT RUN | Couverture | Réserve | Campagne documentaire |

## 9. Synthèse

A. Couverture. Les invariants de préparation, de document, de décision, de cycle, de refus avant effet et d'un envoi scripté sont prouvés sur Postgres synthétique au SHA courant. L'entrée navigateur et la reprise de session sont capitalisées depuis la CI post-merge du même SHA. La campagne utilisateur est entièrement NOT RUN. Les suites PG historiques discriminantes de dispatch, d'autorité, de continuité et de triple restitution ne sont pas requalifiées sur ce SHA.

B. Écarts bloquants. C4-R01 bloque la consultation des productions dans Exécution et Résultats. N06 est bloqué faute de mandat REAL et de requalification du dispatch concurrent, de l'ACK perdu et du STOP. Aucune fuite reproduite.

C. Réserves admissibles. Dictée MP06/MP07. WEB direct, FinOps partiel, G-WEB-MIXED non prouvé, confidentialité absolue non démontrée. Luna-first validé. Allocation adaptative LIVE différée. Cookies DEV et RECETTE sur le même hôte. C4-R04 non bloquant. Lots ML5 L1, L2 lot 1, L2 lot 3 et livraison 1 non clos. L2 lot 2 reste accepté en DEV avec réserves. Les 17 MP et 17 contrôles historiques ne sont pas fermés en masse.

D. Entrée de campagne. N01–N04 peuvent être proposés à Morris sans effet, sur RECETTE `a7942d3f`, build `9Hkl2KTHJt0bSyDsjtCx3`, après session authentifiée. N05 peut préparer un contrat si aucun Oui n'est cliqué. N06 et la lecture de production de N07 ne sont pas autorisables par ce cycle.

E. Corrections à regrouper. Un seul delivery pour brancher les deux surfaces sur `visibleProductionContent`, utiliser la tentative courante et couvrir la réponse tardive par un test de composant. Ne pas ouvrir de cycle pour C4-R04. Ne pas modifier le harness dans ce cycle. La réexécution des suites PG historiques demande une base que leur gate accepte sans toucher `sfia_next_dev` ni `sfia_next_recette_ml4`.

F. C4-R01 CONFIRMED OPEN. Voir section 7.

G. Checkout `4b1a0580` : ancêtre distant, zéro commit propre, preuve locale impossible parce que le clone est shallow. Non réécrit.

H. Sandbox Intervenio. Dépôt NOT AVAILABLE. Projet non créé. Aucune donnée injectée dans Nora. Avant N01–N04 : session RECETTE, deux identités fictives si V11 est joué, données fictives, collecte d'identifiants de préparation, de projet, de document et de décision, retour possible vers le build `4qk7QQvg0sumqnuCH919R` sur `96bf91fb`. Avant N05–N06 : dépôt fictif autorisé, workspace Cursor autorisé, mandat REAL distinct, contrat inspecté, et C4-R01 prouvé sur les deux surfaces. Le Oui déclenche le dispatch. Les permissions Git REAL ne sont pas élargies par ce cycle.

I. Actualisations proposées, non poussées.

Roadmap. Le 02/12/2026, la préqualification technique de la baseline `a7942d3f` est terminée avec réserves. N01–N04 sont techniquement engageables sans effet. N06 et la lecture de production de N07 restent bloqués, C4-R01 ouvert. La campagne Intervenio n'est pas commencée.

Historique. Identifiant proposé `DELIV-2026-12-02-STUDIO-NEXT-INTEGRATED-PREQUALIFICATION`. SHA `a7942d3f`. Preuve CI synthétique 36/36 et unitaires cognitifs 39/39. C4-R01 confirmé ouvert. Aucun delivery de code.

Dossier de qualification. Ajouter au journal que toutes les étapes utilisateur restent NOT RUN et que la préqualification technique a le verdict de la section 12.

## 10. Fake / Real

OpenAI : non appelé. Le tour CI est `provider-simulated`.
WEB : non appelé. Le test de marqueur est déterministe. La réception LIVE antérieure est capitalisée.
Dictée : non appelée. Réception antérieure capitalisée.
Cursor : SCRIPTED dans le test. Cursor LIVE de RECETTE n'a pas été déclenché.
GitHub : scripted dans le test. GitHub REAL de RECETTE n'a pas été déclenché.
PostgreSQL : synthétique 5436 pour les tests. Les bases servies sont inchangées.
Navigateur : non relancé. La CI post-merge du même SHA couvre l'entrée et le projet synthétique.

Niveau atteint : DETERMINISTIC PROVEN sur le périmètre CI exécuté. BROWSER PROVEN seulement par capitalisation de la CI post-merge, pas par une nouvelle session. REAL NOT PROVEN. Le merge de la PR #693 ne prouve pas un merge REAL par Nora.

## 11. Version et réserves non rouvertes

`technicalPackageVersion` `0.0.0-dev`. `productStableVersion` NOT AVAILABLE. `releaseStatus` NO RELEASE. Aucun tag.

## 12. Verdict

```
READY WITH RESERVES
N01-N04 WITHOUT EFFECT QUALIFIED FOR REVIEW
N05 PREPARATION ONLY IF OUI IS NOT CLICKED
N06 NOT READY
N07 PRODUCTION READING BLOCKED BY C4-R01
USER CAMPAIGN NOT STARTED
```

R5 IN PROGRESS. ML5 OPEN. USER CAMPAIGN NOT STARTED. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

La décision restante de Morris est d'autoriser N01–N04 sans effet, de demander le delivery C4-R01 avant toute lecture de production, et de maintenir N06 fermé jusqu'à un mandat REAL distinct.

END OF REVIEW PACK
