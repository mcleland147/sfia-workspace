# Review Pack FULL — N07 livraison RECETTE

- Date : 17/12/2026
- Cycle : Validation projet / livraison candidat — RUN — Standard
- Capacité : N07 — Résultats et preuves
- Jalon : R5 IN PROGRESS · ML5 OPEN · R6 NOT STARTED
- Mandat : GO Morris « ok go livraison recette »
- Versioning : NO RELEASE · STABLE NOT AVAILABLE · NOT ADOPTED
- Fichier projet modifié : non
- Verdict : **RECETTE DELIVERED — READY FOR MORRIS N07 LIVE QUALIFICATION**

Les tests unitaires et d'intégration cités plus bas sont ceux du cycle de construction. Ils n'ont pas été rejoués. Les contrôles de cette livraison sont nouveaux.

---

## 1. Sources

Candidat publié `57307ce68fd1919a5b02d4f0723cb0de90503f8a` sur `fix/next-git-native-capabilities`. Handoff de référence `769709397`. ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`. Product versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`. Ces deux blobs sont inchangés dans le candidat. Aucune politique n'a été modifiée.

## 2. Git Truth

| Référence | Valeur |
|---|---|
| HEAD local et `origin/fix/next-git-native-capabilities` | `57307ce68fd1919a5b02d4f0723cb0de90503f8a` |
| Parent N07 | `5432b798c3ffeb284bfdacf74bbefba64e9715ef` |
| `origin/main` | `2f075779b77af35524445ef643998c69caa745c5` |
| Merge-base | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| Arbre racine | `9d80771fd340e1bfd1725325c9899dc1825a5d69` |
| Arbre `web/` | `ae2c409aa31864a595410d2de0e9bfddcf10cd47` |
| Arbre `web/src/` | `4eca744d256394bec64226fe7913a723c97d7333` |
| Worktree de construction | propre, seul untracked `.tmp-sfia-review/` |
| Worktree RECETTE neuf | `/Users/morris/Projects/sfia-wt-recette-n07-57307ce68`, détaché sur `57307ce68` |
| Ancien worktree RECETTE | `/Users/morris/Projects/sfia-wt-git-native-recette-d55b2aca2`, toujours `5432b798c`, build `Yi74NkfLAGLai9dAFf1TF` conservé |

Aucun merge de main. Aucun commit ni push projet.

## 3. Lanes

| | Avant | Après |
|---|---|---|
| DEV | port 3100, PID 11655, BUILD `RH4yoPflDEjQ_fNGkWyJd`, SHA `57307ce68`, cwd construction | identique, `/login` 200 |
| RECETTE | port 3200, PID 98699, BUILD `Yi74NkfLAGLai9dAFf1TF`, SHA `5432b798c` | port 3200, PID 23845, BUILD `WgHAoOgrVckpmNkG19uT2`, SHA `57307ce68` |

Le nouveau processus a pour cwd le worktree RECETTE isolé, pas le worktree DEV. Il est connecté à `127.0.0.1:5434` / `sfia_next_recette_ml4`. Il n'a pas de connexion vers le port 5433. `STUDIO_LANE=RECETTE`, `STUDIO_GITHUB_PROVIDER=real`, `SFIA_CURSOR_EFFECT_MODE=LIVE`, clé OpenAI présente et non affichée. `STUDIO_DEV_TEST_LOGIN=0` et `STUDIO_DEV_AUTO_SESSION=0`.

Le build RECETTE a été produit dans le worktree isolé par `npm run build`. BUILD_ID local et BUILD_ID servi : `WgHAoOgrVckpmNkG19uT2`. Il est distinct du build DEV `RH4yoPflDEjQ_fNGkWyJd`, qui vient d'un build antérieur du même SHA. Ready en 1016 ms. L'ancien PID 98699 ne sert plus le port.

## 4. Commandes exécutées

- Comptages SQL en lecture et présence de la colonne `accounting_scope_id`.
- `pg_dump -Fc` de `sfia_next_recette_ml4`, copie hors Git, `pg_restore -l` dans le conteneur.
- `git worktree add --detach` sur `57307ce68`.
- Copie APFS de `node_modules` depuis l'ancien worktree RECETTE. Le lockfile est identique entre `5432b798c` et `57307ce68`.
- `npm run build` dans le nouveau worktree.
- Arrêt du seul processus 3200, puis `npx next start -H 127.0.0.1 -p 3200` avec l'environnement RECETTE existant.
- Smoke HTTP et relecture des comptages.
- Ouverture du navigateur sur `http://127.0.0.1:3200/login`.

Aucune migration. Aucune écriture SQL. Aucune invocation Nora. Aucun dispatch Cursor.

## 5. Sauvegarde et retour arrière

| Champ | Valeur |
|---|---|
| Fichier | `/Users/morris/Projects/sfia-recette-backups/recette-pre-n07-57307ce68-20261217T162657Z.dump` |
| Horodatage archive | 2026-12-17 16:26:57 UTC |
| Taille | 3 811 766 octets |
| SHA-256 | `0a4312a36f830b0fcd935de16722fb048b2d261db5c666e66ee8935fb276bf39` |
| Lisibilité | format CUSTOM, 401 entrées TOC, données `projects` et `messages` listées |
| Base | `sfia_next_recette_ml4`, PostgreSQL 16.16 |

Restauration de données, seulement si une mutation était constatée : arrêter RECETTE, puis `pg_restore` de ce dump vers `sfia_next_recette_ml4`. Elle n'a pas été nécessaire : les comptages sont identiques.

Retour au runtime précédent, sans restaurer la base :

1. Arrêter le PID qui écoute sur 3200.
2. Depuis `/Users/morris/Projects/sfia-wt-git-native-recette-d55b2aca2/projects/sfia-studio-next/web`, charger `~/.config/sfia-studio-next/recette/.env.local` et lancer `npx next start -H 127.0.0.1 -p 3200`.
3. Le build conservé est `Yi74NkfLAGLai9dAFf1TF`, SHA `5432b798c`.

Script du candidat servi : `~/.config/sfia-studio-next/sfia-recette-backups/n07-57307ce68-20261217T162657Z/start-recette-ml5.sh`. Note de retour : `rollback.txt` dans le même dossier. Ces fichiers ne sont pas versionnés.

## 6. Comptages et Atlas

| Entité | Avant | Après |
|---|---:|---:|
| projects | 35 | 35 |
| conversations | 205 | 205 |
| messages | 1201 | 1201 |
| documents | 132 | 132 |
| document_revisions | 209 | 209 |
| human_decisions | 41 | 41 |
| technical_contracts | 23 | 23 |
| effect_attempts | 27 | 27 |
| realization_qualifications | 8 | 8 |
| document_publication_refs | 6 | 6 |

Atlas `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f` : 6 tentatives et 1 qualification avant et après. La colonne `provider_usage_observations.accounting_scope_id` est présente : le schéma 033 est déjà appliqué. Aucune migration du correctif N07.

## 7. Smoke

- `GET /login` : 200. Le navigateur affiche « Bienvenue dans Studio » et « Continuer avec GitHub ». Pas de contournement de session.
- `GET /api/portfolio` sans session : 401.
- Aucune session authentifiée n'a été ouverte. Les surfaces Exécution et Résultats d'Atlas n'ont donc pas été parcourues dans le navigateur. Leur disponibilité pour Morris repose sur les données préservées et sur le build nominal, pas sur un parcours authentifié de l'intégrateur.

## 8. Réserve TypeScript

Le Review Pack de publication disait qu'aucune erreur `tsc` ne concernait le diff. C'était inexact.

Le journal `/tmp/n07-tsc.txt` du cycle de construction, non rejoué, contient deux erreurs dans `tests/integration/ml5-c4-triple-restitution.pg.test.ts` :

- ligne 1338 du candidat : `observationFacts(stale)` n'est pas assignable à `Partial<CursorLiveProjection>` parce que `mode` manque sur l'observation ;
- ligne 1711 du candidat : `qualification.verdict` n'existe pas sur toutes les branches du résultat de `readStudioQualification`.

Sur le parent `5432b798c`, les mêmes instructions existent : `observationFacts(stale)` à la ligne 1338 et `qualification.verdict` à la ligne 1689. Le correctif N07 a décalé la seconde ligne en insérant la lecture Git du test. Il n'a pas introduit ces deux erreurs.

Ce sont des erreurs de typage de test, hors runtime. Le build Next de RECETTE a réussi. Aucun chantier de correction TypeScript n'a été ouvert. Les 122 erreurs du journal restent, dont celles-ci.

## 9. Manifeste ENV-01

```yaml
delivery_id: N07-INVESTIGATION-RECETTE-20261217
environment: RECETTE
source_repository: mcleland147/sfia-workspace
source_branch: fix/next-git-native-capabilities
base_main_sha: 2f075779b77af35524445ef643998c69caa745c5
candidate_sha: 57307ce68fd1919a5b02d4f0723cb0de90503f8a
source_tree: 9d80771fd340e1bfd1725325c9899dc1825a5d69
web_tree: ae2c409aa31864a595410d2de0e9bfddcf10cd47
web_src_tree: 4eca744d256394bec64226fe7913a723c97d7333
build_identifier: WgHAoOgrVckpmNkG19uT2
product_version: 0.0.0-dev
candidate_version: NOT AVAILABLE
release_tag: N/A
served_address: http://127.0.0.1:3200
schema_revision: 033
test_data_revision: unchanged sfia_next_recette_ml4
backup_reference: /Users/morris/Projects/sfia-recette-backups/recette-pre-n07-57307ce68-20261217T162657Z.dump
capabilities: OpenAI key present, GitHub provider real, Cursor effect LIVE, Nora not deferred
quality_evidence: build RECETTE, login 200, portfolio anonyme 401, counts unchanged, Atlas preserved
known_gaps: R01-R05 below, authenticated browser not exercised
review_decision: READY FOR MORRIS N07 LIVE QUALIFICATION
rollback_reference: SHA 5432b798c BUILD Yi74NkfLAGLai9dAFf1TF worktree sfia-wt-git-native-recette-d55b2aca2
```

## 10. Section préparée pour delivery-history

Non écrite dans le dépôt. À intégrer au prochain gate Git, sans changer le SHA livré.

```markdown
## ÉTAT COURANT — 17/12/2026 — N07 livraison RECETTE

delivery_id N07-INVESTIGATION-RECETTE-20261217. Candidat `57307ce68` servi en RECETTE sur le port 3200, worktree détaché `sfia-wt-recette-n07-57307ce68`, BUILD `WgHAoOgrVckpmNkG19uT2`, PID 23845, PostgreSQL 5434 `sfia_next_recette_ml4`, schéma 033 déjà présent, aucune migration. DEV inchangé : port 3100, PID 11655, BUILD `RH4yoPflDEjQ_fNGkWyJd`, même SHA. Sauvegarde `recette-pre-n07-57307ce68-20261217T162657Z.dump`, SHA-256 `0a4312a36f830b0fcd935de16722fb048b2d261db5c666e66ee8935fb276bf39`. Compteurs inchangés, Atlas conservé. Rollback runtime : SHA `5432b798c`, BUILD `Yi74NkfLAGLai9dAFf1TF`. Qualification LIVE non exécutée. NO RELEASE. NOT ADOPTED.
```

## 11. Réserves

- R01 — Autonomie cognitive réelle de Nora : LIVE/REAL NOT RUN.
- R02 — Actualisation du bilan en usage réel : LIVE/REAL NOT RUN.
- R03 — Plan substitut D8 : dette résiduelle, hors correction.
- R04 — TypeScript global non vert. Les deux erreurs du fichier de restitution sont préexistantes au parent. Elles ne bloquent pas le runtime.
- R05 — Réserves historiques Atlas conservées.

La livraison ne clôt aucune de ces réserves.

## 12. Acceptation

L01 à L08 et L11 sont établis par les preuves ci-dessus. L09 : les mêmes variables de lane RECETTE sont chargées, sans mode Atlas et sans changement de permissions. L10 : les réserves sont tracées. L12 : le handoff de ce cycle, une fois publié.

Aucun fichier suivi du projet n'a été modifié.

R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
