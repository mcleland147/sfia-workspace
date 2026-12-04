# SFIA Studio Next — Mise à disposition RECETTE du candidat cognitif

Cycle 08 — Delivery / Critical — RUN
Date : 2026-12-04 14:13 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-RECETTE-DELIVERY

Verdict proposé : RECETTE AVAILABLE WITH RESERVES — MORRIS ACCEPTANCE PENDING

Aucun fichier produit n'a été modifié après la publication du commit. Pas de PR, pas de merge, pas de promotion, pas de reprise N03.

## Git

Repository : mcleland147/sfia-workspace
Branche : fix/next-cognitive-investigation-efficiency
Commit publié : 2611d937231abcf2c19e9da3bc224f63f1e37fcf
Parent : be1faaaa39576468d0f937d38c80ebb9b687c902
Main inchangée : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Base commune : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Arbre complet : 585d8f8c0041c1ea1e75d642899b172bd379206e
Arbre web : a1b08e51fcc01d75c617c96d8337cbf422bed0fe
Avance sur main : 28 commits, aucun retard.
Delta contre main, périmètre Next uniquement : 100 fichiers, +13069 / −941.
Commit local : 68 fichiers, +5786 / −483 par rapport à be1faaaa.
Écart avec le snapshot reçu d6a5fa36 : 5 fichiers documentaires. Le code web est identique.

Push fast-forward vérifié :
be1faaaa..2611d937 vers origin/fix/next-cognitive-investigation-efficiency.
Distant relu : 2611d937, parent be1faaaa, arbre web a1b08e51, main toujours d0544f44.

Consultation : https://github.com/mcleland147/sfia-workspace/commit/2611d937231abcf2c19e9da3bc224f63f1e37fcf

Les deux fichiers Figma assume-unchanged sont dans l'arbre committé, aux mêmes blobs que be1faaaa et que main :
cu-uxc-coverage-matrix.md 86236c4f9b06135144ef3bd82fa41fd5029965f1
cu-uxc-coverage.json 82094cd11c1168e75c19fcffc25858ebc92d0846
Ils n'ont pas été modifiés.

Intégration prospective : main est ancêtre du candidat. `git merge-tree --write-tree origin/main HEAD` produit 585d8f8c, l'arbre du candidat. Aucun merge réel.

Snapshot de revue réutilisé, contenu inchangé : 31ab4ae0fcc604f52861cac62fb077b2b94a109d, même arbre web a1b08e51.
Handoff d'entrée : cfd282a8e4eee26d73426a0a7ccad7091f24d38a

## Autorisation

Morris a validé READY FOR RECETTE PREPARATION et autorisé dans ce mandat le push, la qualification CI et la mise à disposition de ce SHA. Aucun nouveau GO n'a été demandé.

## Contrôles CI

Commande : `npm run ci:qualify` depuis projects/sfia-studio-next/web.
Script : scripts/ci/qualify-local.sh puis scripts/ci/run-controls.sh.
Base : conteneur dédié sfia-studio-next-ci-pg, postgres:16-alpine, 127.0.0.1:5436, base sfia_studio_next_ci, volume sans chemin utilisateur. DEV 5433 et RECETTE 5434 non utilisés.
Installation : 508 packages.
TypeScript : tsconfig.continuous-integration.json, sortie vide.
Lint produit : avertissements déjà connus, non bloquants pour ce script. Lint CI ciblé : sortie vide, max-warnings 0.
Secrets : secret_scan=pass.
Schéma : fresh_install 31 fichiers, latest 031_realization_continuity_operations.sql, évolution 029 vers l'actuel prouvée sur la base synthétique.
Vitest de la configuration CI : 36 tests, 36 réussis, 0 échec, 6 fichiers.
Build CI : Next.js 15.5.29, compilation réussie.
Navigateur CI : 2 tests réussis sur le port 3310, lane CI, session synthétique. Le login opérateur y est refusé.
Build DEV préservé : WbRA397NzCIeK0Hi_0fLt.
Résultat : LOCAL_CI_CONTROLS_COMPLETE puis LOCAL_CI_QUALIFICATION_COMPLETE, code de sortie 0.
Durée : 119 secondes.

Le script n'a pas pu écrire son fichier d'identité synthétique parce que le dossier .tmp-sfia-review/continuous-integration n'existait pas encore. Les contrôles eux-mêmes ont continué et se sont terminés. Les rapports sont dans ce dossier : typescript.txt, eslint.txt, eslint-ci.txt, secrets.txt, schema.txt, vitest.json, build.txt, browser.txt.

Cette qualification ne rejoue pas la campagne cognitive. Aucun appel OpenAI.

## Ancien runtime

Worktree : /Users/morris/Projects/sfia-wt-next-recette-50c4bce3
SHA : 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b
Build : AuNZFsWq4nk3_01OOf6mV
Processus arrêtés : npm 96293 et next 96312
Port : 127.0.0.1:3200
Commande : npm exec next start -H 127.0.0.1 -p 3200
Base : sfia_next_recette_ml4 sur 127.0.0.1:5434, volume sfia-next-recette-pg-data, image postgres:16-alpine
Lane : RECETTE. Recherche web réelle déjà active. Cursor LIVE. GitHub réel, mutations documentaires. Login de test désactivé. Pas de transport substitué.
L'artefact .next de cet ancien worktree est intact.

## Sauvegarde et retour arrière

Dump avant bascule : /tmp/sfia-recette-pre-2611d937.dump, mode 600, 2098837 octets, magic PGDMP, 414 entrées.
Restauration prouvée dans un PostgreSQL jetable sur 127.0.0.1:5437, ensuite supprimé. Intervenio, 1 conversation et 23 messages y ont été relus. Le conteneur de contrôle n'existe plus.
L'environnement de l'ancien processus est conservé à part, avec le SHA 50c4bce3 et le build AuNZFsWq4nk3_01OOf6mV.

Retour arrière du code, sans toucher aux données tant qu'elles sont intactes :
1. Arrêter le processus qui écoute sur 3200.
2. Relancer `npm exec next start -H 127.0.0.1 -p 3200` depuis l'ancien worktree, avec l'environnement conservé.
3. Vérifier le build AuNZFsWq4nk3_01OOf6mV et le projet Intervenio.

Retour arrière des données, seulement si elles ont été endommagées :
restaurer le dump dans une base vide, puis rebrancher la lane. Ce n'est pas un retour automatique. Aucune migration n'a été appliquée à RECETTE. Les comptages sont identiques avant et après, donc la restauration n'a pas été faite sur la base servie.

## Intervenio

Projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0, préparation prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b.

| Élément | Avant | Après |
|---|---|---|
| Projet | 1 | 1 |
| Conversations | 1 | 1 |
| Messages | 23 | 23 |
| Documents | 1 | 1 |
| Décisions humaines | 1 | 1 |
| Acquis | 5 | 5 |
| Sujets | 1 | 1 |
| Points ouverts | 2 | 2 |
| Travaux cognitifs | 2 | 2 |
| Cycles | 1 | 1 |

Aucun contenu métier n'a été modifié. N01 et N02 n'ont pas été rejoués.

## Nouveau runtime

Worktree détaché : /Users/morris/Projects/sfia-wt-next-recette-2611d937
SHA : 2611d937231abcf2c19e9da3bc224f63f1e37fcf
Arbre web : a1b08e51fcc01d75c617c96d8337cbf422bed0fe
Build compilé dans ce worktree : cecoMneqBdD2tIoX1OSpz
Ce build n'est pas 46jsEaAfwGwF-AyLHP3hc ni N75IKkPhiz8OLawtqIGve. Même arbre web, autre compilation.
Processus : 90760
Commande : next start --hostname 127.0.0.1 --port 3200
URL : http://127.0.0.1:3200
Journal de démarrage : lane RECETTE, source_sha 2611d937231abcf2c19e9da3bc224f63f1e37fcf, build_id cecoMneqBdD2tIoX1OSpz.
Mode effectif : cursor=LIVE, github=REAL, lane=RECETTE. Les restrictions précédentes sont conservées : mutations GitHub documentaires, login de test désactivé, pas de fixture, pas d'appel OpenAI de contrôle.
Les tampons hérités 50c4bce3 et AuNZFsWq4nk3_01OOf6mV ont été retirés de ce processus. L'identité de build est lue dans le fichier BUILD_ID de cet artefact.
DEV inchangé : PID 6952, 127.0.0.1:3100, build WbRA397NzCIeK0Hi_0fLt, worktree de construction.

## Preuves d'accès

GET /login : 200. La page propose « Continuer avec GitHub » et n'offre pas le login de test.
GET /api/projects/proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0 : 401.
GET /api/preparations/prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b/messages : 401, SESSION_INVALID, avec l'identité ci-dessus dans le journal.
Navigateur : la page de connexion s'affiche. L'URL du projet ne montre pas Intervenio ; elle indique que la session n'autorise pas cet espace, puis le portefeuille renvoie à la connexion. Le parcours authentifié du Pilote n'a pas été ouvert : le login de test est désactivé et aucune session GitHub n'a été utilisée.
Réserve ENV-01 A : les cookies de 127.0.0.1:3100 et :3200 ne sont pas isolés par hôte. Profils navigateur séparés recommandés.

## Manifeste

| Champ | Valeur |
|---|---|
| Repository | mcleland147/sfia-workspace |
| Branche | fix/next-cognitive-investigation-efficiency |
| Base main | d0544f44d8d9676dbe04682948f6daf90ec3a6a7 |
| Source SHA | 2611d937231abcf2c19e9da3bc224f63f1e37fcf |
| Arbre web | a1b08e51fcc01d75c617c96d8337cbf422bed0fe |
| Build servi | cecoMneqBdD2tIoX1OSpz |
| URL | http://127.0.0.1:3200 |
| Version | 0.0.0-dev |
| Classe | NO RELEASE |
| STABLE | NOT AVAILABLE |
| Schéma | 031_realization_continuity_operations |
| Dataset | Intervenio conservé, comptages ci-dessus |
| Capacités | Candidat cognitif reçu, avec les réserves déjà acceptées |
| Tests | CI locale ci-dessus ; pas de nouvelle émission LIVE |
| Décision Morris | PENDING |
| Rollback | Ancien artefact 50c4bce3 / AuNZFsWq4nk3_01OOf6mV conservé ; dump vérifié |

## Recette proposée à Morris

1. Ouvrir http://127.0.0.1:3200 dans un navigateur qui n'est pas celui du DEV.
2. Se connecter avec GitHub. Le login de test n'est pas activé.
3. Ouvrir Intervenio, le projet déjà existant.
4. Vérifier la conversation, le cadrage, le document, les acquis et la décision déjà présents. Ne rien y ajouter pour cette vérification.
5. Une nouvelle demande à Nora, et en particulier N03, attend une autorisation distincte. Ne pas introduire la source contradictoire ni modifier le score urgence × impact.

## AC

| Critère | Résultat |
|---|---|
| AC-01 push du SHA exact | PASS — distant 2611d937 |
| AC-02 arbre web | PASS — a1b08e51 |
| AC-03 CI canonique | PASS — sortie 0, 36 tests, 2 tests navigateur, schéma 031 |
| AC-04 compatibilité main | PASS — ancêtre, arbre prospectif identique, merge non fait |
| AC-05 retour arrière | PASS — ancien artefact intact, dump restauré puis conteneur supprimé |
| AC-06 Intervenio | PASS — comptages identiques |
| AC-07 runtime figé | PASS — worktree détaché, build cecoMneqBdD2tIoX1OSpz, PID 90760 |
| AC-08 parcours authentifié | PARTIAL — connexion GitHub affichée, projet refusé sans session du Pilote |
| AC-09 DEV inchangé | PASS — PID 6952, build WbRA397NzCIeK0Hi_0fLt |
| AC-10 manifeste | PASS — dans ce pack |
| AC-11 recette Morris | PASS — préparée, non prononcée |
| AC-12 hors mandat | PASS — pas de PR, merge, promotion ni N03 |

## Réserves

Réception cognitive inchangée : Git LIVE non joué, délégation LIVE non observée, modèle appliqué UNVERIFIED, comparaison non qualifiée, FinOps CT-10/11 différés, D7 non exhaustif, vigilance web.
Cookies DEV et RECETTE sur le même hôte.
Le contenu d'Intervenio dans l'interface reste à ouvrir par Morris.
N03 ON HOLD. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Instruction ChatGPT

Lire le commit 2611d937231abcf2c19e9da3bc224f63f1e37fcf, le snapshot 31ab4ae0fcc604f52861cac62fb077b2b94a109d, et ce handoff. Vérifier l'arbre a1b08e51, le diff contre main, les résultats CI, le manifeste, Intervenio et le retour arrière. Ne pas rouvrir la réception cognitive. La recette utilisateur et la PR restent des décisions de Morris.
