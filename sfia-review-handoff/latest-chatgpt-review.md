# Review pack — livraison RECETTE du candidat 40b9ad65

Date : 2026-12-06 07:33 CET.
Cycle 11, profil Critical, typologie INC, classe NO RELEASE.
Aucune modification de code. Aucun commit projet créé dans ce cycle.

Verdict de ce pack : RECETTE DELIVERED WITH RESERVES — ACCEPTANCE PENDING.

## Local Git Truth Check

Repository mcleland147/sfia-workspace.
Worktree projet : /Users/morris/Projects/sfia-wt-next-structured-output-20261205.
Branche : fix/next-structured-output-isolation.
HEAD local avant alignement : 68c21e316cee7aab6503b3ea94cd88731b976159, arbre propre.
HEAD distant consolidé : 40b9ad65a4f5dbcccafbbe40b413ad3b54828aa1.
Parent : 68c21e316cee7aab6503b3ea94cd88731b976159.
origin/main et merge-base : c767ec60d52e0dedc6943fc278eb8dc25150f9cb.
Position distante : 17 ahead / 0 behind.
Arbres du candidat consolidé : dépôt 3893c476bc912f432d03b4b731bdf29267cb95ea, Next fed69f1a6eb7b1a868e062e6c1a4faec9084172a, web d2e1b462783d4ab95feda65614d54d6da131fbe1, web/src 2473bdd5d2c994a0071c742f410bcc37f62b9aaf.
Les arbres web et web/src de 68c21e31 et de 40b9ad65 sont identiques.
Diff 68c21e31..40b9ad65 : 6 documents, +48 / −0, aucun fichier sous web/.
Alignement local : fast-forward uniquement. Le build DEV servi n'a pas été reconstruit ni redémarré.
Main local /Users/morris/Projects/sfia-workspace reste 4b1a0580, divergent, non modifié.
Aucun reset, rebase, amend, force push ou push de la branche projet.
État final de la branche projet : propre, HEAD 40b9ad65, identique à origin.

## Sources lues

Gouvernance au SHA 40b9ad65 : SEF, roadmap, nommage, environnements, versioning, décisions 05/12, 04/12, 03/12 et 12/11, dans leur rôle de cadre. Seule la consolidation déjà publiée est entrée dans le worktree.
Architecture : cartographie, qualification, conducteur, contrat Journal.
Qualification : dossier intégré et dossier de préparation, checkpoints du 06/12 en priorité. Les checkpoints de suspension DEV restent historiques.
Exploitation : db-migrate.sh s'arrête à 031. Migration 032 lue : un seul ALTER TABLE ADD COLUMN IF NOT EXISTS, nullable, sans backfill. product-version.ts : 0.0.0-dev, NO RELEASE.
Handoffs de référence : livraison précédente c4ec89b1, diagnostic N04 1ffbb980, diagnostic humanAct 615620c8, preuve technique 63494813.

## Réception DEV Morris

Morris a reçu le périmètre DEV exercé et validé les corrections Nora–Studio ainsi que le Journal. DEV-04 est NOT RUN IN DEV — TRANSFERRED TO RECETTE. Il n'est pas PASS.
Contrôle lecture seule sur Equipéo, projet proj_f25869b4-bb22-4e67-aa82-73e3c3de5446, base sfia_next_dev, sans rejeu :
- trajectoire retenue trj_6c2a5248, 9 étapes ; l'ancienne trj_06fb295e est SUPERSEDED, ce qui correspond à la rétention qui crée une nouvelle ligne ;
- cycle cyc_035e5039 CONCEPTION_FONCTIONNELLE ACTIVE ; l'objectif stocké reste la phrase d'ouverture historique, non réécrite ;
- trois décisions historiques du DEV-03C sans explication : dec_8b2e9c10, dec_5027fcc0, dec_a13fb5a3, compte 0 ;
- neuf décisions au total, dont les trois scénarios Journal : « Début du statut En transit » avec motivation humaine, « Annulation avant expédition » sans motivation attribuée, « Suivi des réceptions partielles » avec motivation humaine ;
- aucune décision supplémentaire pour l'exigence de référence unique, cohérente avec le PASS D4 sans HumanDecision.
Limite : cette lecture ne rejoue pas l'idempotence et ne prouve pas l'absence de tout effet parasite hors des lignes consultées. Aucune mutation DEV.

## RECETTE avant bascule

Runtime : PID 19349, CWD worktree 2fcf4c71, build 0okhoVe3MrL9ZDTdYWAYr, port 3200.
Base sfia_next_recette_ml4, rôle sfia_next_recette_ml4, port hôte 5434. Colonne human_expression_anchor absente.
34 projets, 23 décisions, 965 messages, 130 documents. Dernier tour : 2026-12-05 15:12 UTC, UNKNOWN. Aucun tour non terminé en cours. 9 sessions non révoquées, sans génération active.
Volume documentaire filesystem : 0 fichier. Les textes durables lus sont dans document_revisions.
Procura proj_5b3c6334, préparation prep_3b6c1e37, conversation conv_2ab58e41.
Cycle cyc_1bd6d05a CONCEPTION_FONCTIONNELLE ACTIVE, objectif « Finalité métier à préciser — CONCEPTION_FONCTIONNELLE ».
Trajectoire trj_e27ac923 PROPOSED, 3 étapes. Aucune trajectoire RETAINED.
Décisions : trois RECORD_DECISION (catalogue, auto-approbation, validation DSI) et une OPEN_CYCLE. Explications : 0.
Documents : doc_8918b034 révisions 1 drev_679d0fae et 2 drev_66e4302a ; doc_25890667 révision 1 drev_627981ad. 15 acquis, 2 questions ouvertes, 2 sujets.
Intervenio proj_5144a000 : cycle cadrage CLOSED, conception cyc_369cbdee ACTIVE, trajectoires PROPOSED 2, décisions OPEN_CYCLE et TRANSITION_CYCLE.

## Sauvegardes

Répertoire hors Git : /tmp/sfia-recette-cutover-40b9ad65.
Dump custom : recette-ml4.dump, 2311160 octets, SHA-256 c0dde3cab59bf05ba935df7f21a8ae5f066795b291856fc3336c2ce095d9e053. TOC : 414 lignes.
Archive documents.tar, 3584 octets, SHA-256 2625b3a2148f735051221f767bcc62da08f8bc592bdcaa332883c485bc663e07.
Restauration de contrôle dans sfia_next_recette_restore_check, puis suppression de cette base : 34 projets, 23 décisions, 965 messages. La base vivante est restée sfia_next_recette_ml4 avec 34 projets.
Configuration de lancement copiée hors Git pour le rollback, non publiée.
Ancien worktree et build 0okhoVe3MrL9ZDTdYWAYr conservés.
Rollback runtime : arrêter le PID RECETTE courant et relancer le worktree 2fcf4c71. Rollback données : ne pas restaurer le dump par-dessus des contributions nouvelles sans décision Morris. La colonne ajoutée est nullable et vide.

## Migration 032

Appliquée uniquement sur sfia_next_recette_ml4, après sauvegarde, dans une transaction.
Avant : colonne absente, 23 décisions.
SQL versionné : ALTER TABLE human_decisions ADD COLUMN IF NOT EXISTS human_expression_anchor text.
Après : text, nullable, 23 décisions, 0 valeur non nulle.
Empreintes inchangées avant/après et après démarrage :
- décisions Procura 701801200a7fd49c1ae72f90586b985e
- décisions Intervenio e36f5fdd04731550aa02ec9b26d4e269
- cycles 327ea22c0317603273fff80e99a8ce57
- révisions documentaires a1b4974a92d000d28e4cde446cbe3478
DEV non touché par cette transaction.

Réserve : web/scripts/db-migrate.sh s'arrête à 031 et vise le conteneur DEV par défaut. Il n'a pas été exécuté et n'a pas été modifié. Son alignement sur 032 reste à qualifier avant une PR, dans un candidat distinct.

## Cutover

Worktree détaché : /Users/morris/Projects/sfia-wt-next-recette-40b9ad65, HEAD 40b9ad65, arbres web et web/src identiques au candidat reçu.
Build bWwDEsIys_5gXYEYMFHKR. node_modules est le lien déjà utilisé par les builds, pas une copie des sources DEV.
Ancien processus 19349 arrêté. Nouveau processus PID 58109, CWD du worktree 40b9ad65, port 3200.
Démarrage : Ready, aucune erreur de schéma dans le journal de lancement.
Smoke : /login 200 ; /api/portfolio 401 ; /api/dev/login 403 ; /api/dev/auto-session 403.
/api/auth/status : lane RECETTE, provider github-oauth-studio-identity-only, configured true, testLoginAvailable false, autoSessionAvailable false. Le callback OAuth n'a pas été exécuté. Morris fera la connexion et la déconnexion.
Les cookies de 3100 et 3200 ne sont pas isolés sur 127.0.0.1. Utiliser des profils navigateur séparés. Cette réserve n'est pas levée.

## Manifeste

repository mcleland147/sfia-workspace
branche fix/next-structured-output-isolation
base c767ec60d52e0dedc6943fc278eb8dc25150f9cb
SHA 40b9ad65a4f5dbcccafbbe40b413ad3b54828aa1
arbres dépôt 3893c476, Next fed69f1a, web d2e1b462, web/src 2473bdd5
build bWwDEsIys_5gXYEYMFHKR
PID 58109
CWD /Users/morris/Projects/sfia-wt-next-recette-40b9ad65/projects/sfia-studio-next/web
URL http://127.0.0.1:3200
version technique 0.0.0-dev, NO RELEASE, STABLE NOT AVAILABLE
PostgreSQL 127.0.0.1:5434, base et rôle sfia_next_recette_ml4, schéma 032 colonne human_expression_anchor
documents /Users/morris/.config/sfia-studio-next/recette/documents, 0 fichier ; contenus documentaires en base
dataset historique RECETTE conservé, 34 projets
capacités : GitHub OAuth configuré pour l'identité Studio ; login de test et session automatique désactivés ; OpenAI présent, aucun appel de ce cycle ; GitHub provider real, mutations documentary, un dépôt d'écriture identique à DEV, ni sfia-workspace ni main ; le code refuse main et master ; aucun appel produit. Cursor effect mode déjà LIVE dans la configuration existante, aucun dispatch. Web search déjà activé, aucun appel.

## DEV préservé

http://127.0.0.1:3100, PID 73398, build i3-oJCXsVDVuzuIr62h52, SHA de sources runtime 68c21e31, login 200.
L'arbre web de 68c21e31 est celui de 40b9ad65. Le processus n'a pas été redémarré.
Equipéo : 9 décisions, 0 explication sur les trois décisions historiques. Base sfia_next_dev, colonne d'ancrage déjà présente. Aucune copie vers RECETTE.

## Reprise N04

Fil conv_2ab58e41, 17 tours. Le dernier est N04-01. Rien après lui.
Tour tcmd_1a606cd8-0dab-410f-b187-cb04056a5c41, statut UNKNOWN, error_category INTERRUPTED, message msg_b7fc7812-4638-4419-9968-de24da24a310.
Réponse assistant msg_e710a409 : restitution incomplète, limite technique, aucun acquis consolidé annoncé. Aucune décision, aucune rétention et aucun nouveau cycle ne sont apparus après ce tour.
Un UNKNOWN antérieur, tcmd_217af93d, existe le 05/12 à 11:48 UTC. Il n'est pas attribué ici à N04-02.
N04-02 reste EXERCÉ — NON QUALIFIÉ au statut de campagne, sans tour postérieur à N04-01 dans ce fil.
N04-03/04 NOT RUN.
À exercer par Morris, sans recréer le cycle déjà actif et sans retenir une trajectoire à la place du Pilote :
- reprendre la demande de trajectoire vers un MVP ;
- arbitrage et motivation lorsqu'un acte humain est réellement décidé ;
- production documentaire isolée si elle est demandée ;
- rétention ou ouverture seulement si l'acte est légitime ; l'ouverture de conception est déjà faite ;
- DEV-04 : déconnexion puis reconnexion GitHub dans un profil navigateur RECETTE, puis question de continuité sans rappeler les acquis.
Ne pas transposer Equipéo dans Procura. N06 reste sous GO distinct.

Message USER exact de N04-01 :

Maintenant que nous avons avancé sur le cadrage de Procura et démarré la conception fonctionnelle, j'aimerais que nous prenions un peu de recul sur la trajectoire globale du projet.

Peux-tu me proposer une organisation des travaux qui nous permettrait d'aller progressivement jusqu'à la livraison d'un MVP opérationnel ?

J'aimerais comprendre les grandes étapes à prévoir, leurs dépendances, les résultats attendus et les prochaines activités sur lesquelles nous devrions nous concentrer.

## Réserves

Cookies non isolés entre 3100 et 3200. Runner de migration non aligné sur 032. Écritures GitHub documentaires déjà activées, non modifiées, non appelées. Mode Cursor LIVE déjà configuré, non déclenché. Callback OAuth non exécuté par Cursor. Volume fichier documentaire vide. Réserves de qualification Morris non rouvertes : répétitions, fréquence RH, acquis redondants, analyse Nora seule, rétention et nouvel objectif de cycle non requalifiés LIVE, échec réel de persistance éditoriale non exercé, D7/D9 non qualifiés globalement. DEV-04 non exécuté.

## Contrôle Git de ce cycle

git status de la branche projet : propre.
Aucun fichier versionné modifié par Cursor.
Le fast-forward a seulement rendu le worktree égal au commit documentaire déjà publié.
