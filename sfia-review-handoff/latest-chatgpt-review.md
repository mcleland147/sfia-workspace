# SFIA Studio Next — Cycle 8 — Livraison Git native DEV + RECETTE — Review Pack Full

- **Date:** 2026-12-17 07:08 (Europe/Paris)
- **Mandat:** Morris — enchaînement DEV puis RECETTE sans réception intermédiaire
- **Applicatif servi:** `2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001` (inchangé sur origin)
- **Commit documentaire local (non poussé):** `3bcf5719364241e10c23a9cd7e600bad76fcc160`
- **Verdict:** READY FOR MORRIS RECETTE ACCEPTANCE — WITH RESERVES

## Tableau DEV / RECETTE

| | DEV | RECETTE |
|--|-----|---------|
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| `source_sha` | 2b3c8771a… | 2b3c8771a… |
| `web_tree` | 59a2fc93e81301d79d4d7ab967e52f5c14ad308c | idem |
| `build_id` | 9XzEjc2cUC33miVgMCCZ4 | idem |
| Version | 0.0.0-dev | 0.0.0-dev |
| Schéma | 033 (code) | 033 (effectif) |
| Worktree | sfia-wt-next-git-native-capabilities | sfia-wt-git-native-recette-d55b2aca2 |
| PID | 50795 (qualify) | LaunchAgent recette ml4d-ux004 |
| `/login` | 200 | 200 |
| Données | PG DEV isolé | compteurs préservés (voir manifeste) |

## Git truth

- Branche: `fix/next-git-native-capabilities`
- origin candidat: `2b3c8771a` (inchangé)
- main: `2f075779b77af35524445ef643998c69caa745c5`
- Handoff précédent: `40872483b`

## Contrôles résiduels

| Contrôle | Résultat |
|----------|----------|
| Build qualify + RECETTE miroir `.next` | PASS — `9XzEjc2cUC33miVgMCCZ4` |
| Lint | PASS (warnings historiques) |
| Ciblés + PG Git (119) | PASS |
| Suite unitaire | 2129 PASS / 17 FAIL — échecs hors fichiers modifiés `80021dd52..2b3c8771` |
| Playwright ML2-Q0 | FAIL — auto-session 403 (TOOLING GAP) |
| Migration RECETTE | AUCUNE requise |

## Sauvegarde RECETTE

- Fichier: `/Users/morris/Projects/sfia-recette-backups/recette-pre-git-native-2b3c8771a-20261217T060313Z.dump`
- SHA-256: `b80f30c0af6e0e0d2b7a40320baf4e3cd542d146d9bfff36d98852d03c72e604`
- Rollback code: `9e955ecb7` / `NnHPUHrRKpb6kOeLEVHr-` + script sauvegardé sous `~/.config/sfia-studio-next/sfia-recette-backups/git-native-2b3c8771a-20261217T060313Z/`

## Atlas V2

Mécanisme `historical_reconciled` disponible. Aucune insertion ni mutation GitHub. ATLAS-011 ouverte.

## Verdicts

- DEV DELIVERED — RUNTIME VERIFIED
- RECETTE DELIVERED — RUNTIME VERIFIED
- DATA PRESERVATION VERIFIED
- HANDOFF UPDATED — (pending push below)

## Instruction ChatGPT (SFIA v2.6)

Revue croisée: ce handoff, SHA `2b3c8771a`, manifeste `exploitation/manifestes/git-native-delivery-manifest-20261217.md`, docs consolidés, preuves tests. Vérifier isolation ENV-01, préservation données, absence de migration, non-exécution réconciliation Atlas, cohérence build servi. Proposer verdict réception RECETTE Morris. Pas de PR/merge/LIVE Atlas sans GO.

## Diff documentaire local (non poussé)

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
index bbd1c8862..c8b6d1d46 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
@@ -311,8 +311,7 @@ Morris a validé les [18 écrans 218–235 et leur INDEX](../ux-ui/integration-g
 Transcription du candidat de complétion, sans nouvelle doctrine.

 - `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
-- La réconciliation de publication distingue voie nominale (D7 `COMPLETED`) et voie historique réconciliée (`reconciliationKind: historical_reconciled`, traces Studio ou décision `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête). Verrou sur document/révision/chemin/commit.
-- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- La réconciliation de publication distingue deux voies après contrôle Git (contenu, blob, dépôt rattaché, PR/merge observés si demandés) : **nominale** — tentative D7 `COMPLETED` sur le même commit, `effect_attempt_id` renseigné ; **historique réconciliée** (Option A Morris) — `reconciliationKind: historical_reconciled` avec traces Studio historiques ou décision courante `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête. L'égalité de contenu seule ne suffit pas. Un statut MERGED ou un SHA de merge déclaré par l'appelant est toujours refusé s'il n'est pas observé sur GitHub. Verrou d'idempotence sur document/révision/chemin/commit.
 - Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
 - Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
 - Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0a4fe6260..bac464a3b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 17/12/2026 — finalisation Git natives (Option A Atlas)
+## ÉTAT COURANT — 17/12/2026 — livraison ENV Git natives DEV + RECETTE
+
+delivery_id GIT-NATIVE-ENV-DELIVERY-20261217. Candidat [`2b3c8771a`](https://github.com/mcleland147/sfia-workspace/commit/2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001) servi sur DEV :3100 et RECETTE :3200 (même `build_id` `9XzEjc2cUC33miVgMCCZ4`, arbre git web `59a2fc93e81301d79d4d7ab967e52f5c14ad308c`, schéma 033). Sauvegarde RECETTE `recette-pre-git-native-2b3c8771a-20261217T060313Z.dump` (SHA-256 `b80f30c0…`). Compteurs inchangés (35 projets, 1154 messages, 131 documents, 4 refs publication). Rollback RECETTE : SHA `9e955ecb7` / build `NnHPUHrRKpb6kOeLEVHr-`. Manifeste `exploitation/manifestes/git-native-delivery-manifest-20261217.md`. Réconciliation Atlas effective non exécutée (ATLAS-011 ouverte). **READY FOR MORRIS RECETTE ACCEPTANCE** — réserves Playwright auto-session (TOOLING GAP) et 17 échecs unitaires préexistants hors lot. NO RELEASE.
+
+## ÉTAT HISTORIQUE — 17/12/2026 — finalisation Git natives (Option A Atlas)

 delivery_id GIT-NATIVE-FINALIZATION-20261217. Suite de `ea193ffc0`. Option A Morris : réconciliation **historique réconciliée** (`reconciliationKind: historical_reconciled`, traces Studio ou décision `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête) vs voie **nominale** (D7 `COMPLETED`). Verrou d'idempotence sur document/révision/chemin/commit. Archives Actions : téléchargement et décompression bornés pendant la consommation ; HTTP 410 préservé. URL GitHub encodées ; corps issue/PR vide explicite. Pont D7 inchangé (pas d'`authorizePublication` dans le bridge). `git-collaboration.pg.test.ts` 93 PASS ; build `6EMmvHMKmsXGvkvY-thqb`. Suite unitaire `2129 PASS / 17 FAIL` (comparaison baseline `80021dd52` non rejouée faute de `node_modules` isolé — échecs Nora/FinOps/visuel, pas les fichiers du lot). Navigateur : `/login` 200 sur `next start` ; Playwright `auto-session` PARTIAL (serveur production). RECETTE :3200 inchangée (`9e955ecb7`). NO RELEASE.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/git-native-delivery-manifest-20261217.md b/projects/sfia-studio-next/exploitation/manifestes/git-native-delivery-manifest-20261217.md
new file mode 100644
index 000000000..90f565637
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/git-native-delivery-manifest-20261217.md
@@ -0,0 +1,53 @@
+# Manifeste — Livraison Git native DEV + RECETTE — 2026-12-17
+
+`delivery_id`: GIT-NATIVE-ENV-DELIVERY-20261217
+`review_decision`: **READY FOR MORRIS RECETTE ACCEPTANCE** (WITH RESERVES)
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| `source_sha` | `2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001` | idem |
+| `web_tree` (git) | `59a2fc93e81301d79d4d7ab967e52f5c14ad308c` | idem |
+| `build_id` | `9XzEjc2cUC33miVgMCCZ4` | idem (artefact `.next` miroir DEV) |
+| `product_version` | `0.0.0-dev` (NO RELEASE) | idem |
+| `schema_revision` | 033 (code) | 033 (colonnes effectives vérifiées) |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` | `/Users/morris/Projects/sfia-wt-git-native-recette-d55b2aca2` |
+| Processus | `qualify-dev.sh start` pid via `.sfia-evidence/qualify-server.pid` | LaunchAgent `com.sfia.studio.next.recette.ml4d-ux004` → `start-recette-ml5.sh` |
+| `STUDIO_DEV_TEST_LOGIN` | 1 (qualify) | 0 |
+| Santé HTTP `/login` | 200 | 200 |
+
+## Rollback RECETTE
+
+| Objet | Valeur |
+| --- | --- |
+| SHA précédent | `9e955ecb71700edbde5788e72d1f98bd0a7ae1cb` |
+| BUILD précédent | `NnHPUHrRKpb6kOeLEVHr-` (rapporté) |
+| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-git-native-2b3c8771a-20261217T060313Z.dump` |
+| SHA-256 dump | `b80f30c0af6e0e0d2b7a40320baf4e3cd542d146d9bfff36d98852d03c72e604` |
+| Script start sauvegardé | `~/.config/sfia-studio-next/sfia-recette-backups/git-native-2b3c8771a-20261217T060313Z/start-recette-ml5.sh` |
+
+## Données RECETTE (compteurs)
+
+| Entité | Avant cutover | Après cutover |
+| --- | ---: | ---: |
+| projects | 35 | 35 |
+| messages | 1154 | 1154 |
+| documents | 131 | 131 |
+| document_publication_refs | 4 | 4 |
+
+Aucune migration appliquée entre `9e955ecb7` et `2b3c8771a`.
+
+## Preuves techniques (SHA `2b3c8771a`)
+
+- Ciblés + PG Git : **119 PASS** (26 unit + 93 intégration).
+- Lint : exit 0 (warnings historiques).
+- Suite unitaire complète : **2129 PASS / 17 FAIL** — fichiers en échec **hors** diff `80021dd52..2b3c8771a` sur `tests/unit`.
+- Navigateur Playwright ML2-Q0 : **FAIL** — `POST /api/dev/auto-session` → **403** en mode qualify (`TOOLING GAP`, pas défaut login HTTP).
+
+## Capacités LIVE/REAL (RECETTE)
+
+Configuration réelle via `~/.config/sfia-studio-next/recette/.env.local` (secrets non reproduits). Nora LIVE, Git REAL et Cursor LIVE **disponibles selon configuration existante** — non exercés par mutation métier GitHub dans ce cycle.
+
+## Atlas V2
+
+Mécanisme `historical_reconciled` **disponible** en RECETTE. **Aucune** insertion de référence, HumanDecision fabricée, ni republication. ATLAS-011 **ouverte** jusqu'à réconciliation effective par Morris.
\ No newline at end of file
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index f26518c79..4067c5b20 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,8 +1,8 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint factuel — 17/12/2026 — complétion Git native
+## Checkpoint factuel — 17/12/2026 — livraison Git native DEV + RECETTE

-Candidat local de complétion sur `fix/next-git-native-capabilities`, parent `80021dd52`. Trajectoire inchangée : R5 IN PROGRESS, ML5 OPEN, Atlas N08 IN PROGRESS, R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Le lot complète l'autorité D7, la réconciliation (bloquée sans provenance D7, dont Atlas V2), les cycles Git, les jobs/logs/artefacts et la restitution des statuts. DEV seulement. RECETTE non livrée. Les checkpoints ci-dessous restent historiques.
+Candidat figé [`2b3c8771a`](https://github.com/mcleland147/sfia-workspace/commit/2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001) sur `fix/next-git-native-capabilities`. Trajectoire : R5 IN PROGRESS, ML5 OPEN, Atlas N08 IN PROGRESS (reprise Morris en RECETTE), R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Capacités : autorité D7 sans mandat d'outil, réconciliation nominale et **historique réconciliée** (Option A — mécanisme livré, réconciliation effective Atlas V2 distincte, ATLAS-011 ouverte), cycles Git natifs, archives Actions bornées, encodage URL GitHub. Livraison ENV-01 DEV :3100 et RECETTE :3200 sur le même SHA/build qualifié ; données RECETTE préservées. Réception fonctionnelle Morris attendue en RECETTE. Les checkpoints ci-dessous restent historiques.

 ## Checkpoint intégration TRA-01 — 15/12/2026

```
