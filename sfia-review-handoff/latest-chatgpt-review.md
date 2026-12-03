# SFIA Studio Next — Remise en service DEV REAL — Review Pack Light

- Date : 2026-12-03T18:18:50Z (19:18 Europe/Paris)
- Cycle : RUN readiness, profil Standard, mono-cycle
- Méthode : SFIA v2.6, ENV-01, Fake/Real Qualification
- Review pack : light
- Review Handoff Git : required
- Mode handoff : publish-in-cycle
- Push handoff : oui — L3 borné
- Objectif : rendre le candidat DEV courant opérationnel pour l'essai utilisateur LIVE de recherche WEB, sans appel facturable lancé par Cursor
- Verdict : DEV REAL CONFIGURATION READY FOR USER TEST

Ce cycle ne reçoit pas le candidat produit. Il ne qualifie pas l'efficience, ne prononce pas READY FOR REAL, et ne lance pas l'essai LIVE. Morris réalise lui-même cet essai.

## Git Review Index

- base branch : main `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- HEAD avant : `7391b90ae93b25e12daae7383029458054b1a7f4`
- HEAD après : `7391b90ae93b25e12daae7383029458054b1a7f4`
- Branche produit : `fix/next-cognitive-investigation-efficiency`
- Relation à main : 0 derrière, 17 devant, distant produit identique au HEAD
- fichiers modifiés : aucun
- fichiers créés : aucun dans Git produit
- commits créés : aucun sur la branche produit
- tests / validations : contrôles runtime ci-dessous, sans suite de tests et sans appel de génération
- diff stat : vide
- diff name-status : vide
- décisions Morris requises : aucune pour cette remise en service ; l'essai LIVE reste à Morris
- review pack : light
- réserves : voir la section Réserves

Worktree de construction : `/Users/morris/Projects/sfia-wt-next-cognitive-efficiency-20261203`. Seul élément non suivi : `.tmp-sfia-review/`. Aucun reset, stash, rebase ou suppression de worktree.

## Sources consultées

| Source | Rôle | Sections |
| --- | --- | --- |
| `web/src/lib/openai-lane-guard.ts` | Garde d'admission OpenAI, fail-closed | Empreinte attendue obligatoire, empreintes interdites, aucun contournement |
| `web/src/domains/conversation/public-web-search-frontier.ts` | Mode de la frontière publique | `webMode` : OFF, SCRIPTED ou LIVE |
| `web/src/domains/conversation/nora-adapter.ts` | Chemin Nora réel, fixture, simulé, rattachement de la frontière | `mustUseNoraFixture`, `assertOpenAiKeyForLane`, `canUsePublicWebFrontier` |
| `web/src/domains/conversation/web-search-tools.ts` | Outil hébergé, distinct de la frontière | `canAttachWebSearchTool` |
| `web/src/db/migrations/031_realization_continuity_operations.sql` | Preuve de schéma 031 | Table `realization_continuity_operations` |
| Configuration locale DEV autorisée | `projects/sfia-studio-next/web/.env.local` du checkout principal | Clés et valeurs non secrètes seulement |
| Configuration RECETTE | Comparaison d'empreintes uniquement | La clé RECETTE n'a pas été chargée dans le processus DEV et n'a pas été envoyée au fournisseur |
| Template SFIA v2.6 | Review pack light et publication §7.10 | §§7.2–7.10 |

## Contrôle d'association avant empreinte

Le processus DEV précédent, PID 99943, portait déjà la clé du fichier DEV autorisé. Son empreinte attendue était absente. Le garde produit répondait donc `OPENAI_EXPECTED_FP_MISSING`. La recherche WEB y était désactivée.

Avant de renseigner l'empreinte attendue :

- l'empreinte locale de la clé DEV correspond à `SFIA_OPENAI_EXPECTED_KEY_FP` déjà présent dans le fichier autorisé ;
- cette clé est distincte de la clé RECETTE ;
- l'empreinte interdite du fichier DEV est celle de la clé RECETTE ;
- l'empreinte interdite du fichier RECETTE est celle de la clé DEV ;
- les deux fichiers DEV locaux comparés, checkout principal et worktree ML5, portent la même clé et la même empreinte attendue ;
- `GET https://api.openai.com/v1/models`, avec l'en-tête du projet OpenAI DEV autorisé par Morris le 27/11/2026 (`proj_HVZL4x3J77GXEVtq9EqRokpR`), a répondu 200 ;
- l'en-tête de réponse `openai-project` correspond à ce projet.

Cet appel liste les modèles. Ce n'est pas une génération, ni une recherche WEB, ni une écriture FinOps. Les empreintes et les clés ne sont pas publiées.

## Runtime restauré

Seul le serveur DEV a été arrêté puis relancé. Le nouveau processus est le PID 6952, parent 1, détaché.

| Contrôle | Résultat |
| --- | --- |
| `STUDIO_LANE` | DEV |
| URL | `http://127.0.0.1:3100` |
| `BETTER_AUTH_URL` | `http://127.0.0.1:3100` |
| Base | `sfia_next_dev` sur `127.0.0.1:5433` |
| Schéma | table `realization_continuity_operations` présente, migration 031, aucune migration lancée |
| Build | `WbRA397NzCIeK0Hi_0fLt` |
| Candidat servi | construction `822bead2`, arbre web inchangé par la note `7391b90a` |
| Clé OpenAI | présente, clé DEV autorisée |
| Empreinte attendue | présente et acceptée par le garde produit |
| Empreinte interdite | présente |
| Garde produit | `ADMISSION_OK`, lane DEV |
| `SFIA_WEB_SEARCH_ENABLED` | 1 |
| `SFIA_WEB_SEARCH_LIVE` | 1 |
| Mode frontière | LIVE |
| `STUDIO_NORA_SIMULATED_PROVIDER` | absent |
| `STUDIO_FORCE_NORA_FIXTURE` | absent |
| `STUDIO_E2E` | absent |
| Chemin Nora | REAL |
| Admission cognitive | `operational` |
| Fournisseur GitHub | `real` |
| Login `GET /login` | 200 |
| Origine de connexion | acceptée, plus de `Invalid origin` |
| Version | `0.0.0-dev`, NO RELEASE, NOT ADOPTED |

Le fichier local autorisé conserve `SFIA_WEB_SEARCH_ENABLED=0` et `SFIA_WEB_SEARCH_LIVE=0`. Ces deux valeurs sont forcées à 1 dans le processus DEV seulement. Le fichier n'a pas été réécrit.

La frontière publique utilisée par Nora s'arme lorsque ces deux variables valent 1 et que la politique autorise `public_web_search`. L'outil hébergé `webSearchTool` reste détaché : `SFIA_WEB_SEARCH_ISOLATION_PROVEN` n'est pas activé, conformément au code actuel.

## RECETTE

Inchangée.

- PID 96312
- `http://127.0.0.1:3200`
- build `AuNZFsWq4nk3_01OOf6mV`
- worktree `sfia-wt-next-recette-50c4bce3`
- base `sfia_next_recette_ml4`, port hôte 5434
- sa clé n'a pas été utilisée

## Hors périmètre

Aucune modification de code. Aucune migration. Aucun nettoyage de données. Aucune modification FinOps. Aucun commit produit, PR, merge ou promotion. Aucun essai LIVE de recherche WEB lancé par Cursor. Aucune génération Nora. Aucun contournement du garde.

## Réserves

- La configuration REAL est celle du processus 6952. Un redémarrage ultérieur qui reprendrait le fichier local sans les deux variables WEB les remettrait à 0.
- L'admission et le mode LIVE sont prouvés par la configuration et par le garde produit. Ils ne prouvent pas une recherche WEB réussie. Cet essai appartient à Morris.
- Le passage Nora REAL exclut fixture et fournisseur simulé. Il n'est pas une réponse Nora observée.
- Le candidat produit `7391b90a` reste en attente de revue. Cette remise en service ne le reçoit pas et ne l'adopte pas.
- L'analyse de réalisation reste sur son interrupteur historique : `SFIA_REALIZATION_ANALYSIS_LIVE` est absent. Ce n'est pas le chemin de la recherche WEB.

## Review pack content coverage

- review pack réinitialisé au début : oui, fichier mono-cycle remplacé
- review pack complété avant rapport final : oui
- niveau appliqué : light
- absence de stub final : confirmé
- created files full content : not applicable
- modified sections complete : not applicable
- useful diff included : not applicable
- synthesis only : no
- review pack verdict : complete

## Décisions Morris

Aucune décision supplémentaire n'est demandée pour utiliser `http://127.0.0.1:3100`. L'essai LIVE de recherche WEB reste l'action de Morris.
