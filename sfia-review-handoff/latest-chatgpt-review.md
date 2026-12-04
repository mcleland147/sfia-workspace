# SFIA Studio Next — Mise à disposition RECETTE du rattachement cognitif

Cycle 08 — Delivery / Standard — INC / DEPLOY
Date : 2026-12-04 16:25 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WORK-ATTACHMENT

Verdict : RECETTE DEPLOYED — CANDIDATE IDENTITY VERIFIED — INTERVENIO DATA PRESERVED — DEV PRESERVED — ROLLBACK READY — READY FOR MORRIS N02 WEB RECEPTION

Aucun appel fournisseur. Aucun message envoyé à Nora. N02 non reçu. N03 ON HOLD. NO RELEASE. NOT ADOPTED.

## Git Truth Check

Repository mcleland147/sfia-workspace.
Worktree produit : /Users/morris/Projects/sfia-wt-next-cognitive-attachment-20261204
Branche : fix/next-cognitive-work-attachment
HEAD : 4ba2ce87fb6faa954a9144bc1f2bf1f963037efc
Parent : 3a4ecb6704773d52ee881ec3c5fa159b35437741
Premier correctif : 2e1985354f098cbf624b58d644fe5fd1b5b8ce47
origin/main, fetch effectué : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
merge-base : 28b4c93c
Source applicatif : a21c0c50b6a9326804ad60ea9597c647cdd2b271
Arbre web : dcd1806c6cda998688e00649a3b232e95fa50f6a
Aucune modification sous web/src depuis les preuves déterministes.
Suivi non commité : uniquement .tmp-sfia-review/
Worktree main historique non utilisé.
Aucun push produit, aucune PR, aucun merge.

Snapshot réutilisé, non republié : 0a8287631a5453d5e28070870e538c257b2568c8
Même source a21c0c50, même arbre web dcd1806c.
Handoff d'entrée : af117fc689fccde1ac0127f6938ccaaa845e69f6
Blob d'entrée : 2bff9c072e336805f4c5dc6a6f425a7f7f9d6dcf

## Sources lues

ENV-01 : governance/environnements-recette-et-promotions.md, réserve cookies A, rollback distinct du code.
Product versioning : 0.0.0-dev, NO RELEASE, STABLE NOT AVAILABLE.
product-version.ts et schema.ts : schemaRevision 031_realization_continuity_operations.
observability.ts : identité servie par SFIA_SOURCE_SHA et SFIA_BUILD_ID_PATH.
resource-admission.ts et provisional-cognitive-policy.ts : Luna n'est admis qu'avec la politique provisoire explicite.
Migration 031 : table realization_continuity_operations, présente en base RECETTE.

## Protections de ressources

Le fichier de test et resource-admission.ts sont identiques entre le candidat et origin/main.

Sans politique provisoire, le candidat refuse gpt-6-luna par UNCALIBRATED_MODEL_OPERATIONAL avant d'atteindre le plafond. Ce n'est pas une levée des plafonds.

Avec les mêmes indicateurs que la RECETTE réellement servie (lane RECETTE, politique v0.2, admission qualifiée v0.2, plafonds 2000000 / 1000000 / 120), les deux arbres donnent le même résultat :

- code servi auparavant, 2611d937 : 14 passed
- candidat 4ba2ce87 : 14 passed

Les neuf échecs du cycle précédent sont un écart de configuration du test, pas une régression et pas un contournement des plafonds. Base utilisée pour ce contrôle : sfia_next_e2e, port 5433. La base RECETTE n'a pas été utilisée par les tests.

Les preuves déterministes déjà acquises ne sont pas rejouées. Le source n'a pas changé. Probe 40/12, conducteur 100/25, checkpoint 140/37, reprise 240/62, travail non sélectionné inchangé.

## Préflight

DEV conservé : PID 6952, cwd du worktree d'efficience, port 3100, build WbRA397NzCIeK0Hi_0fLt. La page de login rend ce build et pas le build candidat.

RECETTE précédente : PID 90760, SHA 2611d937, build cecoMneqBdD2tIoX1OSpz, arrêtée par SIGTERM après la sauvegarde.

RECETTE servie :
- PID 42507, parent 1
- cwd : worktree détaché 4ba2ce87
- http://127.0.0.1:3200
- build QUpBkuhIyHA8kcjAaPrky, présent dans le HTML servi
- source 4ba2ce87fb6faa954a9144bc1f2bf1f963037efc
- lane RECETTE
- journal de démarrage : cursor=LIVE github=REAL lane=RECETTE
- PostgreSQL 127.0.0.1:5434, base sfia_next_recette_ml4, rôle sfia_next_recette_ml4
- volume sfia-next-recette-pg-data
- schéma : table realization_continuity_operations présente, aucune migration entre 2611d937 et 4ba2ce87
- Web configuré, non appelé : SFIA_WEB_SEARCH_ENABLED=1, SFIA_WEB_SEARCH_LIVE=1
- plafonds inchangés : 2000000, 1000000, 120
- login de test absent : STUDIO_DEV_TEST_LOGIN=0
- DEV et RECETTE n'utilisent pas la même base. Le conteneur DEV reste sfia-next-dev-pg sur 5433.

Réserve A inchangée : les cookies de 127.0.0.1 ne sont pas isolés par le port. Le contrôle navigateur a utilisé le navigateur d'automatisation, distinct du navigateur de Morris. Aucun changement d'authentification.

## Rollback

Sauvegarde : /tmp/sfia-recette-pre-4ba2ce87.dump
Format custom PostgreSQL, 2104084 octets, mode 600.
Restauration d'épreuve sur un conteneur jetable, port 5437, puis suppression du conteneur.
Comptes restaurés : 25 messages, 1 document, 1 décision, 3 travaux.
Le worktree et le build cecoMneqBdD2tIoX1OSpz sont intacts.
Retour de code : arrêter le PID 42507 et redémarrer next start sur le worktree 2611d937, port 3200, avec son fichier d'environnement d'origine.
Les données n'ont pas changé. La restauration du dump n'est nécessaire que si une écriture ultérieure les modifie.

## Intervenio

Projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0.
Avant et après, lecture seule :

- 1 conversation
- 25 messages
- 1 document
- 1 révision
- 1 décision humaine
- 5 acquis
- 1 sujet
- 2 points ouverts
- 2 travaux COMPLETE rattachés au projet
- 1 travail OPEN sans project_id

Aucune différence.

## Navigateur

Login http://127.0.0.1:3200/login : page servie, bouton « Continuer avec GitHub », pas de bouton Pilote de test.
Portefeuille : l'état de chargement affiche NO RELEASE, puis la session du navigateur d'automatisation est renvoyée au login.
Intervenio sans session RECETTE : « Session non autorisée », lien vers le portefeuille. Aucun contenu de conversation, document ou décision affiché.
Aucun clic GitHub. Aucun message à Nora.

La traversée authentifiée d'Intervenio reste à Morris.

## Manifeste

product_version : 0.0.0-dev
release : NO RELEASE
stable : NOT AVAILABLE
source_sha : 4ba2ce87fb6faa954a9144bc1f2bf1f963037efc
build_id : QUpBkuhIyHA8kcjAaPrky
schema_revision : 031_realization_continuity_operations
environment : RECETTE
address : http://127.0.0.1:3200
pid : 42507

L'ancien build isolé Jvf7sZB9AsTRLkebCoPEF n'est pas servi. Il ne portait pas le manifeste de 4ba2ce87. Le build servi a été compilé dans le worktree détaché de ce SHA.

## Gate suivant

Morris effectue une seule recherche web dans Intervenio.
Aucune réception N02 n'est prononcée ici.
L'intégration Git attend un GO distinct.
N03 reste ON HOLD.

## Instruction ChatGPT

Lire ce handoff. Le snapshot de code reste 0a8287631a5453d5e28070870e538c257b2568c8. Le commit produit 4ba2ce87 n'est pas poussé. La RECETTE sert le build QUpBkuhIyHA8kcjAaPrky. Ne pas conclure à une preuve LIVE.
