# SFIA v2.6 Review Pack FULL — livraison RECETTE du candidat 343bd8b60

Date: 2026-12-18
Mandat: Morris GO « yep je fais tous les check en recette donc go »
G5 révisé: la qualification naturelle du bilan est transférée à Morris en RECETTE. L'absence d'envoi LIVE en DEV ne bloque plus la livraison.
Aucun fichier produit n'a été modifié dans ce cycle. Aucun nouveau commit produit.

## Git

Branche: fix/next-git-native-capabilities
HEAD local = distant = 343bd8b60facc84e5d35e05eb527b0008c3196a9
Tree: ec7729c117f265bce59f58729e56476a2c70c203
Main: 2f075779b77af35524445ef643998c69caa745c5
URL: https://github.com/mcleland147/sfia-workspace/commit/343bd8b60facc84e5d35e05eb527b0008c3196a9
Worktree de livraison, détaché à ce SHA: /Users/morris/Projects/sfia-wt-recette-343bd8b60
Handoff précédent: 1ee9e76066b2b9da7278ba37497411707f4f53ad blob e7a88cf7d1619a7d8c9d571fa22abfcfc78f3a8f

## Réconciliation de l'ancien runtime

Le processus qui écoutait 3200 était le service launchd com.sfia.studio.next.recette.ml4d-ux004.
Répertoire effectif: /Users/morris/Projects/sfia-wt-git-native-recette-d55b2aca2/projects/sfia-studio-next/web
Ce worktree est propre. HEAD 5432b798c3ffeb284bfdacf74bbefba64e9715ef, tree 0e8b7845512908f78b8d643738ce12e68167c444, message « stop unfinished missions from blocking new effects ».
BUILD_ID servi: Yi74NkfLAGLai9dAFf1TF, dans le .next de ce worktree.
PID avant arrêt: 96973, parent 96950.

Trois étiquettes ne concordaient pas:
- Le SHA 6d1e7f16c cité dans les cycles précédents est la valeur SFIA_SOURCE_SHA du fichier d'environnement RECETTE. Ce commit n'est pas ancêtre du HEAD du worktree servi.
- Le script de lancement écrasait cette valeur avec 45e4923822eba375cb1fd8eaa99f27a8dbff0c09.
- Le binaire réellement servi est le .next co-localisé avec le worktree 5432b798.

La provenance exacte de la compilation Yi74Nkf par rapport à un commit n'est pas reconstituée au-delà de cette co-localisation. Le worktree, son .next et l'ancien script sont conservés pour le retour arrière.

## Qualification canonique

Commande: bash scripts/ci/qualify-local.sh
Environnement: copie isolée, npm ci, PostgreSQL synthétique 127.0.0.1:5436, rôle ci, base sfia_studio_next_ci, lane CI.
Durée: environ 396 s. Code de sortie: 0.
Le répertoire de rapport n'existait pas au premier écrit du snapshot; le script a poursuivi. Les contrôles suivants sont passés.
- Typecheck: typescript.txt vide, pas d'erreur.
- Lint CI: eslint-ci.txt vide sous --max-warnings 0.
- Secrets: secret_scan=pass.
- Schéma: 33 migrations, latest 033, évolution 029 vers courant refusant un contrat sans intervention.
- Vitest gouverné: 7 fichiers, 37 réussis, 0 échec, 0 ignoré.
- Build de la copie: passé. Le BUILD DEV opérateur est resté p02xhHCMyjcqb5ufyTveg.
- Playwright: 2 réussis, 0 échec, 10,6 s. Entrée CI et session synthétique.

## Sauvegarde

Fichier, hors Git: /Users/morris/.config/sfia-studio-next/recette/backups/sfia_next_recette_ml4-20261218T055039Z-pre-343bd8b60.dump
Format: pg_dump custom. Taille: 3962886 octets.
SHA-256: d8eeac006839513f619c31e78292b1e285df331559c22fc90f927471a53f51a3
Table des matières pg_restore: 415 lignes. Pas de restauration destructive.
Base: sfia_next_recette_ml4 sur 127.0.0.1:5434. Schéma: les relations realization_interventions et realization_continuity_operations existent. Aucune migration nouvelle. Les fichiers de migration du candidat et de l'ancien worktree sont les mêmes jusqu'à 033.

Comptages avant et après, identiques:
projets 35, pilotes 170, préparations 205, contrats 25, tentatives 29, qualifications 10, handoffs 11, autorisations 18, activités Nora 2927, travaux cognitifs 121.

## Rollback

1. Restaurer start-recette-ml5.sh depuis start-recette-ml5.sh.20261218T055320Z.pre-343bd8b60.bak, ou le plist depuis son bak horodaté du même instant.
2. launchctl kickstart -k gui/$UID/com.sfia.studio.next.recette.ml4d-ux004
3. L'ancien .next Yi74Nkf reste dans le worktree 5432b798.
4. Ne restaurer le dump que si les données ont divergé. Elles n'ont pas divergé.

## Livraison

Le service a été redémarré par launchd après mise à jour du script et du répertoire de travail.
Processus: PID 33204, parent 33181, cwd du nouveau worktree.
Adresse: http://127.0.0.1:3200
BUILD_ID: O3TNWOhvwAjpvpjtNyILW
SHA: 343bd8b60facc84e5d35e05eb527b0008c3196a9
Tree: ec7729c117f265bce59f58729e56476a2c70c203
Le script exporte SFIA_SOURCE_SHA_EXPLICIT=1 et ce SHA. Il conserve STUDIO_LANE=RECETTE, retire les fixtures, et charge l'environnement RECETTE existant.
/login répond 200. La page affiche « Continuer avec GitHub » et n'offre pas l'accès de test DEV.
Aucun message Nora, aucun bilan, aucune réalisation, aucune écriture Git métier.

## Capacités configurées, non exercées

Nora: OPENAI_API_KEY présent, pas de fixture, pas de fournisseur simulé. Aucun appel effectué.
GitHub: STUDIO_GITHUB_PROVIDER=real, identifiants d'application et clé privée présents. Aucun appel effectué.
Cursor: SFIA_CURSOR_EFFECT_MODE=LIVE. Pas de CURSOR_API_KEY dans l'environnement. Le magasin de credentials fichier est présent. Aucun appel effectué.
SFIA_REALIZATION_ANALYSIS_LIVE=1 reste dans le fichier d'environnement. Le code du candidat ne s'en sert plus pour choisir une substitution.

## DEV et STABLE

DEV inchangé: PID 23245, BUILD p02xhHCMyjcqb5ufyTveg, SHA 343bd8b60, http://127.0.0.1:3100, /login 200.
STABLE non touché. Aucune release, aucun tag, aucun merge.

## Gates

G1 qualification canonique: PASS
G2 conducteur: preuves déjà acquises sur ce SHA, non rouvertes
G3 PostgreSQL réalisation: preuves déjà acquises, 80 tests du cycle précédent
G4 non-régression de la campagne canonique: PASS
G5 smoke technique: page de login réelle. Navigation authentifiée laissée à Morris. Le bilan LIVE n'est plus un blocage.
G6 régression bloquante: aucune
G7 documentation: ce handoff. Pas de commit produit.
G8 candidat distant: PASS
G9 DEV préservé: PASS
G10 isolation: bases, ports et worktrees distincts. PASS
G11 sauvegarde: PASS avant bascule
G12 changement structurant: aucun
G13 identité: ancien runtime réconcilié avec limite sur l'étiquette SHA, nouveau runtime identifié. PASS

## KNOWN GAPS

Cause de read_held_production sur tcmd_8a2d6b9d non établie.
Statut contractuel INCOMPLETE des handoffs de réalisation non recalculé.
Boucle native LIVE et qualité du bilan: à qualifier par Morris.

## Verdict

FULL TECHNICAL QUALIFICATION VERIFIED
RECETTE RUNTIME IDENTITY RECONCILED
RECETTE BACKUP VERIFIED
RECETTE CANDIDATE DELIVERED
RECETTE RUNTIME VERIFIED
RECETTE DATA INTEGRITY VERIFIED
PRODUCT CANDIDATE REMOTE VERIFIED
HANDOFF UPDATED — REMOTE VERIFIED
DOUBLE DELIVERY COMPLETE
ENV ROUTING COMPLETE
READY FOR MORRIS RECETTE ACCEPTANCE

Non prononcé: N07 BEHAVIOR PROVEN, N07 ACCEPTED, ADOPTED. NO RELEASE.
Trajectoire: R5 IN PROGRESS, ML5 OPEN, N07 LIVE REQUALIFICATION PENDING, N08 IN PROGRESS, R6 NOT STARTED, NOT ADOPTED.

Prochain gate: Morris sur http://127.0.0.1:3200, sans séquence imposée à Nora.
