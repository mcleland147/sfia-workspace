# SFIA v2.6 Review Pack FULL — qualification technique ML5

Date: 2026-12-18
Mandat: Morris GO — QA / Recette — livraison RECETTE conditionnelle
Candidat d'entrée: 55831348f851f24fad9bbb892d46eb465fc7cfd5 tree 4ad5026a6e98a7b2d8360ec7ed99114c83d21d0d
Handoff précédent: b9d36794baf8d198b5262d6e27afc528d3c4c782 blob f1e69090bc1c7927bd3e8c21fc1c728044b76544

## Git

Entrée: fix/next-git-native-capabilities, propre, égal au distant 55831348f.
Main: 2f075779b77af35524445ef643998c69caa745c5
Candidat final: 343bd8b60facc84e5d35e05eb527b0008c3196a9
Tree: ec7729c117f265bce59f58729e56476a2c70c203
URL: https://github.com/mcleland147/sfia-workspace/commit/343bd8b60facc84e5d35e05eb527b0008c3196a9
Push fast-forward vérifié. 5 fichiers. Le code produit ajouté est le passage optionnel du seam fournisseur déjà existant. Les routes ne le renseignent pas.

## Blocage CI précédent

La suite avait été lancée avec DATABASE_URL sur le port 5433. Le garde `assertApprovedCiDatabaseUrl` refuse les ports 5433 et 5434, les bases opérateur, et n'accepte en local que `postgresql://ci@127.0.0.1:5436/sfia_studio_next_ci` avec `SFIA_CI_DATABASE_ISOLATION=synthetic` et `STUDIO_LANE=CI`.

Configuration retenue: `scripts/ci/postgres-resource.sh` crée le conteneur `sfia-studio-next-ci-pg`, image postgres:16-alpine, port 127.0.0.1:5436, rôle ci, base sfia_studio_next_ci, sans montage du disque utilisateur. Schéma appliqué par `scripts/ci/apply-schema.ts` (33 migrations, déclencheur d'intervention présent). Le garde n'a pas été modifié.

## Chaîne gouvernée

Commande: npx vitest run --config vitest.continuous-integration.config.ts
Environnement: DATABASE_URL synthétique, BETTER_AUTH_SECRET préfixé synthetic-ci-, OPENAI_API_KEY vide.
Résultat: 7 fichiers, 37 tests, 0 échec, 0 ignoré. Sortie 0. Durée environ 20,5 s.
Fichiers: governed-chain, synthetic-session, database-isolation, gate-controls, cognitive-orchestration-boundary, product-integrity, held-production-access.
Le script complet `qualify-local.sh` (copie isolée, npm ci, Playwright) n'a pas été exécuté.

## Conducteur commun

Nouveau test `cognitive-orchestration-boundary.test.ts`, 1 test, environ 1,8 s, sortie 0.
Parcours réel: `analyzePersistedRealization` appelle `runNoraCognitiveTurn`.
Frontière simulée: `generateReply`, seam de test, non branché par les routes.
Opérations réelles dans le scénario: `readSdkOriginalReport`, `readGitCommit` scripté, `noteGitToolSource`.
Preuves: executedOperation contient read_sdk_original_report, read_git_commit et read_git_file. Une référence seulement déclarée n'entre pas dans l'avis. Un fournisseur non LIVE donne COGNITIVE_PROVIDER_UNAVAILABLE. Une interruption donne COGNITIVE_TURN_INTERRUPTED et n'efface pas l'avis ensuite attaché. La reprise du même avis renvoie NORA_OPINION_ALREADY_ATTACHED.
La chaîne gouvernée existante couvre aussi la reprise d'un travail cognitif et un tour de conversation via le conducteur réel.

## Autres suites

Sur sfia_next_e2e, port 5433, après le commit de travail et avant publication:
- activity-labels, cognitive-policy, consultation-evidence, realization-analysis-admission, c2b, finalization
- 6 fichiers, 80 tests, 0 échec. Durée environ 24 s. Sortie 0.
Build DEV `npm run qualify:start`: compilation, lint et types passés. BUILD_ID p02xhHCMyjcqb5ufyTveg.

## Navigateur DEV

Candidat servi: 343bd8b60, BUILD p02xhHCMyjcqb5ufyTveg, PID à l'écoute 23245, http://127.0.0.1:3100
Projet C18 FixCP, tentative efx_0237b061-1b11-4ca2-b106-0b2a9d071504.
Le suivi affiche « Réalisation refusée », « Aucune observation enregistrée », les restitutions en attente, et le bouton « Demander le bilan à Nora ».
Le bouton ouvre le travail avec la réalisation jointe et le texte de demande dans le compositeur. Le message n'a pas été envoyé: l'envoi contacterait Nora en LIVE et consommerait le scénario réservé à Morris.
La restitution d'un bilan produit n'a donc pas été observée dans le navigateur.

## Gate RECETTE

G1 Chaîne Vitest gouvernée: PASS. Le wrapper Playwright complet: NON EXÉCUTÉ.
G2 Conducteur commun: PASS sur le test de frontière.
G3 PostgreSQL réalisation: PASS, 11 tests.
G4 Non-régression ciblée: PASS sur les suites rejouées.
G5 Navigateur: PARTIEL. Suivi et composition du bilan observés. Envoi et restitution non exécutés.
G6 Régression bloquante: aucune dans les suites exécutées.
G7 Documentation: roadmap et registre mis à jour. Pas de changement de doctrine.
G8 Candidat distant: PASS, 343bd8b60.
G9 DEV: PASS, build p02xhHCMyjcqb5ufyTveg, PID 23245.
G10 Isolation RECETTE: la lane n'a pas été touchée.
G11 Sauvegarde: non réalisée, parce que la livraison n'est pas engagée.
G12 Changement structurant: non.

G5 n'est pas satisfait. La livraison RECETTE est bloquée. Aucune mutation RECETTE.

## RECETTE observée, non modifiée

Worktree servi: /Users/morris/Projects/sfia-wt-git-native-recette-d55b2aca2
HEAD: 5432b798c3ffeb284bfdacf74bbefba64e9715ef
BUILD_ID: Yi74NkfLAGLai9dAFf1TF
PID: 96973, parent 96950, http://127.0.0.1:3200
Le SHA 6d1e7f16c cité avant ce cycle n'est pas le HEAD de ce worktree.

## KNOWN GAPS

tcmd_8a2d6b9d: cause historique non établie.
Statut contractuel INCOMPLETE d'un Review Handoff de réalisation: non recalculé.

## Verdict

GOVERNED CHAIN VITEST VERIFIED
COMMON CONDUCTOR INTEGRATION VERIFIED
POSTGRESQL REALIZATION SUITES VERIFIED
DEV RUNTIME VERIFIED
PRODUCT CANDIDATE REMOTE VERIFIED
DEV BROWSER QUALIFICATION PARTIAL
RECETTE DELIVERY BLOCKED
HANDOFF UPDATED — REMOTE VERIFIED
ENV ROUTING COMPLETE

Non prononcé: RECETTE CANDIDATE DELIVERED, N07 BEHAVIOR PROVEN, N07 ACCEPTED, ADOPTED. NO RELEASE.

Prochain gate: Morris peut envoyer le bilan composé sur C18 FixCP, ou désigner une réalisation exploitable. Ensuite revue du candidat 343bd8b60 et décision de livraison RECETTE.
