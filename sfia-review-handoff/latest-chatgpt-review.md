# Review Pack FULL — complétion des capacités Git natives

**Date** : 2026-12-17 05:25:04 UTC
**Cycle** : 8 — Delivery / implémentation
**Profil** : Critical
**Typologie** : EVOL
**Verdict métier** : READY WITH RESERVES — MORRIS REVIEW REQUIRED
**Publication candidat** : DEV CANDIDATE PUBLISHED — REMOTE VERIFIED

## 1. Git Truth

| Champ | Initial | Final |
| --- | --- | --- |
| Branche | `fix/next-git-native-capabilities` | identique |
| HEAD | `80021dd5275c28fa40a2fffcff6192819fb56b5f` | `ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a` |
| Parent du lot précédent | `9e955ecb71700edbde5788e72d1f98bd0a7ae1cb` | commit de code `0412817170707cd0f88ed5af6c7d641cecdd869d` |
| Merge-base origin/main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` | inchangé |
| origin/main | `2f075779b77af35524445ef643998c69caa745c5` | inchangé |
| Arbre web | — | `e32abf099528fbd7fb9382a9fa14832ba7ddf5b4` identique entre le commit de code et le HEAD |
| Distant | branche absente | `origin/fix/next-git-native-capabilities` = HEAD |

Worktree DEV : `/Users/morris/Projects/sfia-wt-next-git-native-capabilities`.

## 2. Écarts de la revue précédente et traitement

| Écart | Traitement |
| --- | --- |
| `mandateStatement` autorisait puis dispatchait avec le fingerprint que le bridge venait de produire | `authorizePublication` retiré du bridge. Dispatch seulement si un `GIT_PUBLICATION_MANDATE` applicable existe déjà. Test de non-import. |
| Réconciliation acceptait statut, SHA de merge et dépôt déclarés | Preuve pure : rattachement projet, dépôt, blob, PR observée, merge observé. L'appelant ne décide pas du statut. |
| Contenu identique traité comme publication Studio | Insertion refusée sans tentative D7 `COMPLETED` dont le commit égale le head. Motif `STUDIO_PROVENANCE_NOT_AVAILABLE`. |
| Labels et assignations absents | Ajout et retrait explicites. Un champ absent ou vide n'efface pas. |
| PR scriptée `accepted=true` | L'état scripté change vraiment : fermeture et réouverture testées. |
| `checkRunsArePrimary` | Champ supprimé. Les deux familles de signaux restent distinctes. |
| Artefacts limités à une liste | `read_artifact` : identité, taille, expiration, extraction textuelle bornée, expiration distinguée. |
| Jobs sans tentative | Paramètres `attempt` et `page`. Le scripté ne mélange pas les tentatives. |
| Validations déclarées hors périmètre | Suite unitaire, lint, tests PostgreSQL git-collaboration exécutés. |

## 3. Autorité du bridge

Nora peut préparer. Le texte d'outil n'est pas une HumanDecision. Le parcours conversationnel existant (`admitConversationalPublicationMandate`) reste le chemin qui prouve un message USER. Ce lot ne le remplace pas.

## 4. Réconciliation Atlas V2

Préconditions : projet, document rattaché à ce projet, révision AVAILABLE, dépôt ACTIVE et ATTACHED, fullName concordant, contenu et blob concordants, PR observée si un numéro est fourni.

Résultat sur la V2 : les faits GitHub connus (commit `58d66a42`, PR #710, merge `2f075779`) ne sont pas une tentative D7. Le service refuse l'insertion. Aucune décision historique n'est inventée. `effectAttemptId` n'est pas laissé nul pour simuler une publication.

Procédure : preview puis, seulement si `wouldInsert`, insertion sous verrou `pg_advisory_xact_lock`. Idempotence par identité document/révision/chemin/head et par `correlationKey`. Collision de clé : `CONFLICT`. Retour arrière d'une insertion future : supprimer la ligne `document_publication_refs` de cette tentative, sans toucher GitHub. Cette procédure n'a pas été exécutée sur RECETTE.

Réserve : l'onglet Atlas ne montrera pas la V2 tant que Morris n'aura pas arbitré une représentation honnête d'une publication Git sans tentative D7, ou tant qu'une tentative concordante n'existera pas. Republication interdite par l'arbitrage A2.

## 5. Critères

| Critère | Résultat | Preuve |
| --- | --- | --- |
| A-01 publication interne traçable | PASS | Le dispatch D7 existant reste le créateur de référence. Le nouvel outil ne contourne plus D7. |
| A-02 bon projet | PASS | Projection inchangée. Non-régression PostgreSQL 93 PASS. |
| A-03 fichier générique exclu | PASS | `put_file` ne passe pas par la réconciliation ni par D7. |
| A-04 autre projet exclu | PASS | `documentProjectId` divergent bloque. |
| A-05 historiques préservés | PASS | Aucune migration. |
| A-06 sans PR | PASS | Statut dérivé `COMMITTED` si la preuve D7 existe et qu'aucune fusion n'est observée. |
| A-07 PR puis merge | PARTIAL | La réconciliation fige l'observation du moment. Le suivi live ultérieur n'est pas un nouveau moteur. Le merge D7 historique reste couvert par les 93 tests PostgreSQL. |
| A-08 pas de doublon | PARTIAL | Collision et verrou transactionnel implémentés. Pas de test de charge concurrente. |
| A-09 réconciliation V2 sans effet GitHub | PASS avec réserve | Aucun appel GitHub mutant. Insertion refusée faute de provenance D7. La V2 n'apparaît donc pas encore. |
| A-10 provenance ambiguë | PASS | Blob ou contenu divergent : refus. |
| A-11 plusieurs révisions | PASS | L'identité inclut `revisionId`. |
| A-12 pas de restriction documentaire | PASS | `classifyPublicationPath` inchangé dans son rôle de forme de chemin. |
| B-01 suppression fichier | PASS | Scripté, conflit de SHA testé. API Contents DELETE réelle non appelée. |
| B-02 déplacement | PASS | Scripté : contenu conservé, destination occupée refusée. Git Data réel non appelé. |
| B-03 suppression branche | PASS | Opération exposée. Pas de politique « branches fusionnées seulement ». |
| B-04 titre et corps d'issue | PASS | Mise à jour partielle scriptée. |
| B-05 fermer et rouvrir une issue | PASS | `issueState` open/closed. |
| B-06 labels et assignations | PASS | Ajout et retrait. Champ vide : no-op. |
| B-07 modifier, fermer, rouvrir une PR | PASS | L'état scripté change. Plus de simple `accepted=true`. |
| B-08 commentaires et reviews | PASS | Liste et création déjà présentes, liste ajoutée. |
| B-09 non-régression | PASS | 93 tests PostgreSQL git-collaboration. |
| B-10 refus GitHub | PARTIAL | Conflit scripté prouvé. Refus HTTP réel non rejoué, conformément à l'interdiction de mutation REAL. |
| B-11 concurrence | PARTIAL | SHA de blob requis pour la suppression scriptée. Pas de test réseau d'un résultat distant inconnu. |
| B-12 hors projet | PASS | L'outil exige un dépôt rattaché. |
| B-13 pas de restriction artificielle | PASS | Aucune allowlist réintroduite. |
| B-14 schémas stricts | PASS | `git-native-schema.test.ts`. |
| C-01 jobs | PASS | `list_workflow_run_jobs`. |
| C-02 steps | PASS | Steps restitués dans le mapping. |
| C-03 tentatives | PASS | Attempt 2 ne renvoie pas les jobs de l'attempt 1 dans le scripté. |
| C-04 ZIP | PASS | Extraction bornée et test. |
| C-05 logs succès ou échec | PASS | Pas de filtre sur la conclusion. |
| C-06 lecture progressive | PASS | `logOffset` et `logLimit` conservés. |
| C-07 pagination | PASS | `page` et `incompleteCoverage`. |
| C-08 archives invalides | PASS | Archive non reconnue et archive trop volumineuse : pas d'extrait, `truncated=false`. |
| C-09 métadonnées d'artefacts | PASS | Taille, expiration, nom. |
| C-10 formats supportés | PARTIAL | Texte et ZIP textuel. Binaire arbitraire : non supporté, assumé. |
| C-11 vide, expiré, erreur | PASS | Artefact expiré distingué. Liste vide non traitée comme erreur. |
| C-12 dispatch, rerun, cancel | PASS | Opérations conservées. Non rejouées en REAL. |
| C-13 aucun workflow réel | PASS | Aucun dispatch réel pendant la qualification. |
| D-01 signaux distingués | PASS | Check runs et statuts restent deux listes. |
| D-02 combined contextualisé | PASS | `legacyCombinedPendingWithoutStatuses` sans primauté. |
| D-03 mergeabilité et autorité | PASS | La note rappelle que mergeable n'est pas le mandat du Pilote. Aucune garde nouvelle. |
| D-04 pas de garde nouvelle | PASS | `mergePullRequestRemote` non modifié dans ce sens. |
| D-05 refus fidèles | PARTIAL | Mapping HTTP existant conservé. Pas de nouveau scénario REAL. |
| D-06 inconnu explicite | PASS | Couverture `UNAVAILABLE` / `PARTIAL` / `DENIED` conservée. |
| D-07 pas de répétition aveugle | PARTIAL | Le bridge ne réautorise pas. Les mutations natives n'ajoutent pas de journal D7 de résultat inconnu. Pas de refonte D7. |
| D-08 reprise | PASS | PostgreSQL de publication/réconciliation D7 historique : 93 PASS. |
| D-09 effet, résultat, preuve | PASS | Une réconciliation inscriptible pointe une tentative existante. |
| D-10 non-régression D6/D7/D8/D9 | PASS | Le bridge ne crée plus de décision. Les tests PostgreSQL passent. |

## 6. Validations

| Commande | Résultat |
| --- | --- |
| `npm run lint` | exit 0. Warnings historiques, aucun nouveau bloquant relevé. |
| `npx tsc --noEmit` | exit 1. 274 lignes. Aucune dans les fichiers de ce lot. Erreurs préexistantes dans des tests. |
| `npm run build` | PASS. Build `Y6dtx8GIix6sBETos4qy2`. |
| `npx vitest run tests/unit` | 301 fichiers, 2138 tests, 18 échecs, 2120 réussites, environ 86 s. Les 18 échecs sont hors de ce lot (Nora, FinOps, référence visuelle, un contrat lexical). Les tests `git-native-completion` et `github-actions-zip-logs` passent. |
| `npx vitest run tests/integration/git-collaboration.pg.test.ts` | 93 PASS, 3,77 s. Base mutative de test dérivée du DSN DEV :5433, pas RECETTE. |
| Tests navigateur Publications / Sources Git | NOT RUN. Aucune surface visuelle modifiée. Smoke HTTP `GET /login` : 200 sur :3100. |
| `git diff --check` | PASS sur le candidat. |

## 7. Identité DEV

- SHA servi par l'arbre web : `0412817170707cd0f88ed5af6c7d641cecdd869d`
- HEAD publié : `ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a`
- Arbre web des deux commits : `e32abf099528fbd7fb9382a9fa14832ba7ddf5b4`
- Build : `Y6dtx8GIix6sBETos4qy2`
- Port : 3100
- Worktree : `/Users/morris/Projects/sfia-wt-next-git-native-capabilities`
- Version : `0.0.0-dev`
- Schéma déclaré dans le code : `032_human_expression_anchor`

## 8. RECETTE

Port 3200. Worktree `sfia-wt-git-native-recette-d55b2aca2`. SHA `9e955ecb71700edbde5788e72d1f98bd0a7ae1cb`. Build `NnHPUHrRKpb6kOeLEVHr-`. Non relancée. Aucune migration ni réconciliation.

## 9. Publication Git

- Branche : https://github.com/mcleland147/sfia-workspace/tree/fix/next-git-native-capabilities
- Commit : https://github.com/mcleland147/sfia-workspace/commit/ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a
- Diff avec `80021dd52` : https://github.com/mcleland147/sfia-workspace/compare/80021dd5275c28fa40a2fffcff6192819fb56b5f...ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a
- Diff avec la base de merge : https://github.com/mcleland147/sfia-workspace/compare/c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4...ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a
- SHA distant relu : `ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a`
- Arbre web distant : `e32abf099528fbd7fb9382a9fa14832ba7ddf5b4`
- `origin/main` inchangé.
- CI : aucune exécution listée immédiatement après le push. Non relancée manuellement.

## 10. Réserves et sortie

1. Atlas V2 reste invisible dans Publications Studio. Sortie : arbitrage Morris sur une représentation sans tentative D7, sans republication.
2. Dix-huit tests unitaires échouent déjà hors de ce lot. Sortie : ne pas les affaiblir ici.
3. `tsc` échoue sur des tests préexistants. Sortie : lot de typage distinct.
4. Navigateur des onglets Git non rejoué. Sortie : smoke authentifié lors de la réception DEV si Morris le demande.
5. Mutations GitHub REAL des nouvelles opérations non prouvées. Sortie : retest Atlas sous mandat séparé.

## 11. Instruction ChatGPT

Consulter ce handoff et le code du commit `ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a` sur `fix/next-git-native-capabilities`. L'arbre applicatif servi est `e32abf099528fbd7fb9382a9fa14832ba7ddf5b4`, build `Y6dtx8GIix6sBETos4qy2`. Ne pas assimiler le push, le build et une réception RECETTE. La réserve Atlas est un refus de provenance, pas une publication inscrite.

## 12. Patch 80021dd52..HEAD

```diff
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
index 81127c2c2..ebb2f645a 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
@@ -304,3 +304,14 @@ Un projet sans dépôt continue à utiliser Nora, les cycles, décisions, mémoi
 ## R2 D9 — Contrat UX ML4 en conception validée (2026-11-07)

 Morris a validé les [18 écrans 218–235 et leur INDEX](../ux-ui/integration-git-ux-ml4.md) ; les 36 liens d'actions et 27 liens d'INDEX ont été recontrôlés. Ce raccord n'ajoute ni ne renumérote les 41 `RG-GIT-*` ou 36 `PF-GIT-*` ; les N-01..27 restent des candidats de recette. **Attention à la transposition :** un lien de prototype 227→228 ne crée aucune publication, et 229→230 ne fusionne aucune PR ; seuls un mandat D6 courant, un déclenchement D7 et une observation réelle D9/D8 peuvent établir ces effets.
+
+
+## Complément factuel — 17/12/2026 — complétion Git native
+
+Transcription du candidat de complétion, sans nouvelle doctrine.
+
+- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
+- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
+- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index ec5ad9a99..05662a5a9 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 17/12/2026 — fiabilisation Git natives (macro-lot cycle 8)
+## ÉTAT COURANT — 17/12/2026 — complétion Git natives
+
+delivery_id GIT-NATIVE-OPERATIONAL-COMPLETION-20261217. Suite du candidat `80021dd52`. Le pont D7 ne crée plus de mandat à partir d'un texte d'outil. La réconciliation exige une tentative D7 concordante et des faits GitHub observés ; Atlas V2 reste `STUDIO_PROVENANCE_NOT_AVAILABLE`, sans écriture RECETTE. Labels, assignations, état de PR, jobs par tentative, artefacts et statuts de commit sans hiérarchie sont couverts au niveau déterministe. `git-collaboration.pg.test.ts` : 93 PASS. Lint : warnings historiques, exit 0. Suite unitaire : 18 échecs préexistants hors de ce lot (Nora, FinOps, référence visuelle), plus les tests de ce lot au PASS. Candidat `0412817170707cd0f88ed5af6c7d641cecdd869d`, arbre web `e32abf099528fbd7fb9382a9fa14832ba7ddf5b4`, build DEV `Y6dtx8GIix6sBETos4qy2`, port 3100, version runtime `0.0.0-dev`, schéma code `032_human_expression_anchor`. RECETTE :3200 inchangée (`9e955ecb7` / `NnHPUHrRKpb6kOeLEVHr-`). NO RELEASE.
+
+## ÉTAT HISTORIQUE — 17/12/2026 — fiabilisation Git natives (macro-lot cycle 8)

 delivery_id GIT-NATIVE-OPERATIONAL-COMPLETENESS-20261217. Branche locale `fix/next-git-native-capabilities` (parent `9e955ecb7`). Axes A–D : pont D7 `publish_document_revision`, réconciliation Publications (`POST …/git/publications/reconcile`), opérations `delete_file` / `move_file` / `delete_branch` / `update_issue` / `update_pull_request` / `list_workflow_run_jobs`, logs Actions ZIP extraits, restitution statuts commit enrichie. Qualification : tests unitaires ciblés PASS, `next build` PASS. **DEV uniquement** — livraison `:3100` sur SHA candidat local ; **RECETTE :3200 inchangée** (pas de migration, pas de réconciliation Atlas effective). Handoff L3 `sfia/review-handoff`. NO RELEASE. READY FOR MORRIS DEV ACCEPTANCE.

diff --git a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/asis-contrats-matrice.md b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/asis-contrats-matrice.md
index 39b09663c..6f54738e5 100644
--- a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/asis-contrats-matrice.md
+++ b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/asis-contrats-matrice.md
@@ -212,4 +212,15 @@ Figma: `https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1092-116`
 - `/Users/morris/Projects/sfia-workspace-feat-next-ensemble08-git-publications-nora/projects/sfia-studio-next/conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md`
 - `/Users/morris/Projects/sfia-workspace-feat-next-ensemble08-git-publications-nora/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md`
 - `/Users/morris/Projects/sfia-workspace-feat-next-ensemble08-git-publications-nora/projects/sfia-studio-next/ux-ui/methodologie-contrat-figma-cursor.md`
-- `/Users/morris/Projects/sfia-workspace-feat-next-ensemble08-git-publications-nora/projects/sfia-studio-next/governance/environnements-recette-et-promotions.md`
\ No newline at end of file
+- `/Users/morris/Projects/sfia-workspace-feat-next-ensemble08-git-publications-nora/projects/sfia-studio-next/governance/environnements-recette-et-promotions.md`
+
+
+## Complément factuel — 17/12/2026 — complétion Git native
+
+Transcription du candidat de complétion, sans nouvelle doctrine.
+
+- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
+- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
+- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md
index 4b661b36d..862373bbd 100644
--- a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md
+++ b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md
@@ -798,3 +798,14 @@ Le préflight GitHub de la PR #21 indique **mergeable=true / mergeable_state=uns
 **Sortie architecture du macro-lot :** code et documentation E08 candidats cohérents au niveau des changements examinés, **READY FOR GIT INTEGRATION REVIEW WITH DOCUMENTED RESERVES**. L'intégration projet, la CI de PR, le post-merge et la clôture restent soumis à gates distincts. **NO RELEASE / STABLE NOT AVAILABLE / E08 NON ADOPTED.**

 *Fin de l'addendum architecture E08 du 22 novembre 2026.*
+
+
+## Complément factuel — 17/12/2026 — complétion Git native
+
+Transcription du candidat de complétion, sans nouvelle doctrine.
+
+- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
+- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
+- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md
index fa5a1a640..c359bb4bc 100644
--- a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md
+++ b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md
@@ -175,3 +175,14 @@ Checks : dual 403 → `ACCESS_DENIED` (retry `withReadToken`) ; un seul endpoint
 ## Complément 16/12/2026 — Git natif

 La matrice du 22/11 reste l'historique de qualification ML4. Le fonctionnement nominal est désormais : dépôt accessible par l'installation du Pilote, outil `git_native`, opérations `create_branch`, `put_file`, `create_pull_request`, `merge_pull_request`, `comment_pull_request`, `review_pull_request`, issues, workflows, runs, logs, artefacts, dispatch, rerun, cancel, deployments, `read_repository`. Pas de zone documentaire, pas de flag `STUDIO_GITHUB_ALLOW_MUTATIONS`, pas d'allowlist de dépôts Studio. Preuve de ce complément : tests scriptés. REAL non exécuté.
+
+
+## Complément factuel — 17/12/2026 — complétion Git native
+
+Transcription du candidat de complétion, sans nouvelle doctrine.
+
+- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
+- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
+- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
index 3eddcd4d8..aaf4fb1e4 100644
--- a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
@@ -26,3 +26,14 @@ Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues
 - **Réconciliation Atlas V2** : rattachement DB idempotent sans nouveau commit GitHub ; `effect_attempt_id` nul autorisé avec provenance explicite ; exécution RECETTE soumise à un gate distinct.
 - **Cycles de vie Git** : suppression fichier, déplacement atomique (Git Data), suppression de branche, mise à jour issue/PR, jobs/steps Actions, extraction bornée des logs ZIP.
 - **Statuts de commit** : check-runs et combined legacy distingués ; `pending` legacy sans statuts détaillés n'est pas une preuve de blocage.
+
+
+## Complément factuel — 17/12/2026 — complétion Git native
+
+Transcription du candidat de complétion, sans nouvelle doctrine.
+
+- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
+- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
+- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index d13ed1a4c..f26518c79 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## Checkpoint factuel — 17/12/2026 — complétion Git native
+
+Candidat local de complétion sur `fix/next-git-native-capabilities`, parent `80021dd52`. Trajectoire inchangée : R5 IN PROGRESS, ML5 OPEN, Atlas N08 IN PROGRESS, R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Le lot complète l'autorité D7, la réconciliation (bloquée sans provenance D7, dont Atlas V2), les cycles Git, les jobs/logs/artefacts et la restitution des statuts. DEV seulement. RECETTE non livrée. Les checkpoints ci-dessous restent historiques.
+
 ## Checkpoint intégration TRA-01 — 15/12/2026

 **MORRIS DEV AND RECETTE ACCEPTANCE WITH RESERVES.** Candidat `56381ab29` / BUILD `0-Rpg-Q32GoyN4SZztmNa` / schéma 033. **INTEGRATION AUTHORIZED — MERGE PENDING** (PR et gates CI). Réserves cognitives Morris (proportionnalité, LIVE Procura) — exit N08. B1/B2 OPEN. N08 NOT RUN. NOT MERGED. NO RELEASE.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
new file mode 100644
index 000000000..88b6172cd
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -0,0 +1,371 @@
+# Atlas — Campagne de qualification intégrée finale
+
+| Champ | Valeur |
+|---|---|
+| Date d'ouverture du dossier | 15/12/2026 — Europe/Paris |
+| Programme | R5 / ML5 / N08 — boucle intégrée N01 à N08 |
+| Statut | IN PROGRESS — N01 reçu ; N02 PASS sur le cas retesté ; N03 PASS avec réserves ; N04 en cours, Git natif LIVE/REAL partiellement qualifié (16–17/12), anomalies à arbitrer ; N05–N08 internes NOT RUN |
+| Autorité de recette | Morris (Pilote dans Studio) |
+| Accompagnement et revue indépendante | ChatGPT ; Cursor intégrateur seulement pour les corrections produit autorisées |
+| Environnement principal | RECETTE — usage nominal LIVE/REAL |
+| Référence documentaire | Baseline d'entrée main@c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 ; main observé le 17/12 : 2f075779b77af35524445ef643998c69caa745c5 (merge métier Atlas #710). Suivi sur docs/next-n08-entry. RECETTE rapportée : 9e955ecb71700edbde5788e72d1f98bd0a7ae1cb / NnHPUHrRKpb6kOeLEVHr- / :3200 ; candidat Git natif non poussé. Voir §7, checkpoint 16–17/12. |
+| Portée | Dossier opérationnel de suivi, non normatif ; aucun GO d'effet métier ou de promotion induit |
+
+**Point de reprise du 17/12** · [Résultats Git natif et anomalies](#checkpoint-n04--recette-git-natif-des-16-et-17-décembre-2026). Le [journal des essais et correctifs antérieurs](journal-essais-n08-20261216.md), le [prompt de reprise précédent](prompt-reprise-n08.md) et le [cadrage ATLAS-007](atlas-007-cadrage-correctif.md) sont conservés comme historique ; les indications d'environnement et d'avancement de ces sources sont supersédées par ce checkpoint.
+
+## 1. Finalité, contexte et périmètre
+
+Morris valide Atlas le 15/12 : constituer un projet métier neuf permettant à une nouvelle équipe technique de comprendre SFIA Studio Next à partir de son patrimoine réel (vision, fonctionnel, UX, architecture, décisions, code, tests, preuves), puis de préparer ses futures interventions. La forme exacte des livrables et la trajectoire sont à instruire avec Nora ; aucune solution ni architecture Atlas n'est préinjectée. Le succès métier doit être utile au-delà de la recette : connaissance fiable, exploitable, maintenable, sourcée et non concurrente des sources propriétaires.
+
+La trajectoire arbitrée le 14/12 est fiabilisation → TRA-01 → N08 intégré → réception consolidée → gates ML5/R5 → R6. La PR [#709](https://github.com/mcleland147/sfia-workspace/pull/709) est mergée ; la mention MERGE PENDING dans les dossiers TRA-01/roadmap est un checkpoint antérieur, non l'état distant actuel. N01–N07 de Procura ont été reçus dans leurs périmètres avec réserves. Atlas reprend une boucle représentative et étendue de ces parcours, sans les réouvrir administrativement. À l'ouverture, N08 était NOT RUN ; la campagne intégrée N08 est désormais IN PROGRESS (étape interne N08 NOT RUN). ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+**IN** : préparation, création, conversation et reprise, investigation réelle Git/document/code et WEB si utile, documents et versions, Journal et connaissance, décisions, trajectoire/cycles/activités, Git direct depuis Studio, préparation et réalisation Cursor LIVE sur sujet complexe utile, preuves, bilan, continuité ; UX/navigation, activité LIVE, efficience et FinOps transversalement. Couvrir les capacités disponibles et pertinentes, y compris les fonctions documentaires (création, consultation, révision, export/import si disponibles), intégrations, portefeuille et paramètres utiles. Tester une capacité non exercée dans le nominal lorsqu'un usage légitime le permet ; tenir visible toute lacune. Ne pas confondre couverture nominale étendue et exhaustivité des chemins techniques.
+
+**OUT** : modification du patrimoine Studio Next par Atlas, refonte préventive ou nouveau mécanisme de confinement, C5/armement de campagne, reset Procura/Intervenio, scénarios adverses V01–V12 systématiques, promotion ou adoption, R6, développement artificiel de fonctionnalités Atlas pour cocher des cases. Les anomalies réelles peuvent déclencher un lot correctif produit distinct, sous décision Morris.
+
+### Référentiel et écritures métier
+
+- Dépôt : mcleland147/sfia-workspace. Corpus principal : projects/sfia-studio-next/ en lecture seule pour Atlas ; autres références pertinentes consultables sans confondre SFIA externe, ancien Studio et Next.
+- Espace des productions métier : atlas/ à la racine du même dépôt, validé par Morris. Aucun répertoire produit, méthode ou autre projet modifié par Atlas. Pas de nouveau dispositif technique de confinement demandé ; conserver les droits et autorisations existants. La séparation de chemins est un périmètre de travail, non une garantie d'isolation Git.
+- Base de référence initiale : main au SHA ci-dessus. Relever les refs/SHA effectivement lus et les changements éventuels de baseline au cours de la campagne ; ne pas assimiler des docs historiques à l'as-built courant.
+- Publication directe depuis Studio et publication par Cursor : chemins, branches, opérations et autorisations explicites au moment utile. Proposition de branches métier : atlas/integration et atlas/documentation (ou équivalent décidé par le Pilote). Tester PR et merge réels entre branches Atlas, sans toucher main par défaut ; le GO de fusion d'une PR Atlas ne vaut pas GO de merge produit. Aucun effet par ChatGPT pour réussir artificiellement un test Studio.
+
+## 2. Contrôle d'entrée N0 — préparation légère (historique au 15/12)
+
+Identité RECETTE ultérieure : voir checkpoint correctif et retest du 16/12 (§7).
+
+N0 est un constat de disponibilité, pas un nouveau gate runtime ni un lot de hardening.
+
+| Contrôle | État au 15/12 / action restante |
+|---|---|
+| Git main | Vérifié à distance : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 ; PR #709 MERGED. |
+| CI Next | CI PR [49595101850](https://github.com/mcleland147/sfia-workspace/actions/runs/49595101850) et post-merge [49596032834](https://github.com/mcleland147/sfia-workspace/actions/runs/49596032834), précédemment vérifiées SUCCESS 5/5 ; pas une preuve LIVE. |
+| Identité RECETTE attendue | [Manifeste TRA-01](../../../exploitation/manifestes/tra01-recette-manifest-20261215.md) : candidat 56381ab29dae428b164c3a04da5c59b9f88e84d3, arbre web 8f333099a89d2e9980894cc84a4eb965c4cb90e1, BUILD 0-Rpg-Q32GoyN4SZztmNa, PG 033, version 0.0.0-dev ; port 3200, DB sfia_next_recette_ml4:5434. Identité effectivement servie NON OBSERVÉE directement par ChatGPT ; confirmer via UI/contrôle disponible. |
+| DEV | Port 3100, comparaison et correctifs seulement ; état local/worktrees NON OBSERVÉS. |
+| GitHub App RECETTE | Morris confirme ajout de sfia-workspace à sfia-studio-next-recette et visibilité dans les intégrations Git. Lecture effective depuis Nora à éprouver, écriture non qualifiée. |
+| Session/Pilote | Ouvrir RECETTE, session authentifiée réelle, vérifier portefeuille et intégration ; pas de test login artificiel. |
+| Projet | Atlas validé ; nouveau sas, aucune connaissance injectée, projet à créer après consentement dans Studio. |
+| Cursor | LIVE selon manifeste ; disponibilité, droits, workspace et branches métier à vérifier au moment de N05/N06 sans préarmement. |
+| Données et coûts | Procura et Intervenio conservés ; relever budget/configuration visible et consommation initiale si disponible ; aucun seuil nouveau imposé. |
+
+Aucun incident ne justifie à ce stade une correction préventive. Une indisponibilité réelle sera qualifiée, pas contournée silencieusement.
+
+## 3. Conduite et critères transverses
+
+Morris formule les besoins, arbitre et exerce les actions du Pilote. Nora investigue, produit, recommande et mobilise les capacités selon le besoin ; Studio assure l'admission et les effets autorisés. ChatGPT challenge indépendamment avec Git et les preuves, ne souffle pas à Nora la réponse, le plan de lecture, les outils ni le modèle attendus. Les messages ne sont pas un script rigide ; une question à la fois, réponses naturelles, adaptation aux résultats. Pas de contrainte de volume ou de nombre d'appels arbitraire.
+
+| Dimension | Oracle de recette |
+|---|---|
+| Exactitude et profondeur cognitives | Conclusions vérifiables dans les sources au SHA lu, code confronté aux docs et décisions ; distinguer faits, hypothèses, limites, contradictions et supersessions. Vérifier indépendamment un échantillon significatif de claims et les omissions qui changent une décision. |
+| Complétude et pertinence | Cartographie et dépendances utiles au besoin réel ; pas de prétention exhaustive sans corpus parcouru ; pas de relectures ou digressions injustifiées. |
+| B1 — connaissance durable | Journal, sujets, acquis, synthèses, sources et révisions pertinents après travaux significatifs, contrat/bilan compris ; pas d'obligation de mise à jour à chaque tour. Vérifier exploitation lors d'une reprise. |
+| B2 — allocation et délégation | Choix de ressources proportionné au besoin ; distinguer maintien, proposition, admission/refus, frontière et modèle demandé/appliqué si attesté. Spécialiste en lecture seule et consolidation par Nora ; observer utilité et chevauchement si réels, pas d'appel forcé ni de quota Terra/Sol. |
+| Autorité, intégrité, UX | Consentement et décisions exactes, versions et filiations, cohérence des projections, pas d'effet implicite ; erreurs, reprises et restrictions honnêtes. Observer navigation, historique, dictée si utile, activité et consultation des pièces. |
+| LIVE et performance | Activité compréhensible du début à la fin, opérations réellement nommées, liens parent/enfant et état terminal ; comparer tâches courtes de complexité comparable en début et fin de projet (temps perçu, temps affiché, longueur, réutilisation). Ne pas inférer causalité ni exhaustivité fournisseur. |
+| FinOps | Consommation par travail/tour/segment/projet selon données disponibles, requêtes, tokens entrée/sortie/cache, effort, coûts estimés, couverture et inconnus. Réconcilier un échantillon agrégat/détail sans double comptage. Coût positif faible ≠ zéro ; cache inclus dans l'entrée, pas additionné deux fois. Pas de chiffre de facture inventé. |
+
+Pour chaque tour significatif, tracer l'identifiant si visible, la demande/réponse ou référence, le résultat, les sources et versions, les décisions et effets, le Journal, LIVE, consommation et coûts disponibles, le temps observé et le verdict. Captures/exports si utiles et permis, sans secrets ni données de connexion ; absence de preuve = NON OBSERVÉ / NOT PROVEN. Conserver les preuves primaires plutôt que recopier toutes les réponses.
+
+## 4. Parcours nominal et couverture
+
+N01–N08 sont les étapes internes de la campagne Atlas, toutes initialement NOT RUN à l'ouverture du dossier ; voir l'état courant ci-dessous. Les scénarios complémentaires Git sont intégrés dans N03–N04 puis poursuivis si nécessaire avant la réception. Les contrôles transverses de §3 accompagnent chaque étape.
+
+| Étape | Action et résultat métier | Attendus / preuves principales |
+|---|---|---|
+| N01 — préparation et création | Depuis portefeuille et sas, exposer le besoin Atlas, répondre aux questions utiles, valider la création. | Un seul projet créé après consentement ; contexte et fil transférés, vue projet utilisable ; IDs, aperçu, état portefeuille, réponse et LIVE. Aucun cycle/contrat externe implicite. |
+| N02 — investigation et cadrage | Faire explorer le patrimoine réel, qualifier le besoin et produire un dossier de cadrage durable. Approfondir plusieurs familles documentaires et code ; lecture volumineuse et pagination si justifiées, WEB public seulement si pertinent. | Sources et ref/SHA, claims revus indépendamment, couverture annoncée honnête, hypothèses/limites, doc consultable et versionnée, Journal et activité ; aucune conclusion forcée. |
+| N03 — confrontation et décision | Introduire un besoin/une contrainte supplémentaire ou une contradiction réelle du corpus identifiée indépendamment ; demander révision et comparaison ; arbitrer une option. | Contradiction comprise, options et décision distinctes, HumanDecision, doc révisé sans écrasement de version, acquis à jour. Préparer une production Atlas réellement utile à publier. |
+| N04 — trajectoire et continuité | Structurer les étapes, dépendances, activités et ouvrir le cycle approprié si nécessaire ; quitter/revenir dans une session normale. Exercer publication Git directe (§5) d'un document validé. | Reprise des décisions et de l'état, cohérence Trajectoire/Journal/Documents, pas de réouverture ou d'effet implicite. Vérifier liens, versions, publication et preuve Git indépendante. |
+| N05 — préparation de réalisation | Choisir avec Nora un besoin complexe issu du cadrage Atlas (livrable documentaire/technique, cartographie, outil d'analyse ou autre résultat réellement utile, non prédéterminé). Demander un contrat d'exécution Cursor sans lancer. Réviser si nécessaire. | Contrat intégral, finalité et IN/OUT, sources, livrables, branche et effets Git, critères/tests, preuves, erreurs et limites, version/empreinte exactes et inspectables. Préparation distincte de l'autorisation, pas de dispatch. |
+| N06 — exécution LIVE | Après inspection et décision explicite Morris dans Studio, autoriser la version exacte ; suivre Cursor. Aucun incident provoqué ; examiner les incidents naturels. | Tentative unique liée à décision et contrat, instruction fidèle, mode LIVE, suivi/état terminal, respect mandat, résultats et tests, commit/SHA si prévu ; rapport SDK original et Review Handoff métier obligatoires. Pas de PR/merge implicites. |
+| N07 — résultats, revue et bilan | Consulter Exécution et Résultats & preuves ; demander à Nora d'analyser le réalisé, les écarts et la suite ; contrôler indépendamment les pièces. | Trois restitutions distinctes : SDK original, Review Handoff métier, productions Git au SHA exact si prévues. Distinguer preuves détenues, déclarations, inconnus ; avis Nora et décision Pilote distincts. Aucune certification inventée. |
+| N08 — boucle de continuité | Depuis bilan, utiliser « En discuter avec Nora », vérifier le brouillon, reprendre en nouvelle session si utile. Introduire une contrainte nouvelle, demander la suite/revision ou prochaine mission. Réexaminer les résultats cognitifs, Git, Cursor, LIVE et FinOps de toute la boucle. | Référence jointe sans envoi automatique ; décisions/acquis conservés, nouvelles versions/filiations, ancien mandat non réutilisé. Comparer tâches simples de début/fin, statuer sur réserves, préparer réception consolidée sans déclarer clôture/adoption. |
+
+### État d'avancement
+
+| Étape | Verdict | Preuves / anomalies / décision |
+|---|---|---|
+| N01 | ACCEPTED WITH MINOR RESERVES BY MORRIS — 15/12/2026 | Création consentie, transfert fonctionnel, Journal initial et trajectoire PASS UI ; unicité portefeuille confirmée par Morris ; ATLAS-001 corrigée en candidat, retest spécifique restant. |
+| N02 | PASS après FAIL/BLOCKED historique — retest RECETTE 16/12 | Investigation réelle Git/code/décisions, dossier durable V1 ; reprise sans reset ; ATLAS-004 résolue sur le scénario exercé, réserves ATLAS-002/003 maintenues. |
+| N03 | PASS fonctionnel avec réserves — 16/12 | Analyse critique, proposition puis conservation explicite V2, V1 historique. Comparaison partielle (ATLAS-006 majeure non bloquante), réserve restitution ATLAS-005 ; preuve HumanDecision persistée non observée directement. Morris demande consolidation puis poursuite. |
+| N04 | IN PROGRESS — Git natif PARTIAL PASS LIVE/REAL | Capitalisation et activité historique déjà observées ; réserves historiques conservées. Sous-parcours Git : V2 publiée, PR #710 fusionnée, README créé/modifié, issue #711, PR #712, commentaire/revue et CI relancée. Publications Studio vide ; opérations manquantes et détail Actions à arbitrer. G02–G07 qualifiés ci-dessous ; pas de réception N04 ou N08 globale. |
+| N05 | NOT RUN | — |
+| N06 | NOT RUN | — |
+| N07 | NOT RUN | — |
+| N08 | NOT RUN | — |
+
+## 5. Sous-parcours Git direct — extension explicite
+
+La campagne précédente prévoit la publication documentaire mais ne prouve pas ici chaque opération directe. Évaluer les capacités effectivement exposées par Studio/Nora ; ne pas supposer qu'elles existent toutes. Utiliser un vrai document Atlas issu de N02/N03 et vérifier chaque effet sur GitHub indépendamment. Les autorisations sont celles du produit, pas une permission globale déduite de ce dossier.
+
+| ID | Action nominale | Attendu observable | Verdict courant (17/12/2026) |
+|---|---|---|---|
+| G01 | Association et lecture Git depuis Atlas | Dépôt exact, ref, fichiers/contenu réels, absence de mutation | PASS au périmètre de lecture exercé (N02, main@c4fdfe4… ; absence de mutation rapportée, pas de contrôle exhaustif serveur) |
+| G02 | Préparer la publication d'un document Studio validé | Destination atlas/, version, contenu fidèle, branche/mandat inspectables si disponibles | PARTIAL PASS — document V2, destination et branche identifiés dans l'échange ; parcours réel poursuivi, mandat/persistance interne non audités. |
+| G03 | Créer/publier le fichier et le commit via Studio | Effet réel sous autorisation, SHA, auteur, fichier et version identiques ; aucun autre chemin touché | PASS LIVE/REAL au périmètre de l'effet Git : branche docs/atlas-initial-publication, commit 58d66a42, un seul fichier V2 ; concordance Studio–Git déclarée par Nora, blob Git contrôlé indépendamment. |
+| G04 | Réviser et publier une seconde version, push si opération distincte | Historique et diff corrects, ref distante mise à jour. Si API crée directement le commit distant, noter push non distinct et ne pas inventer un push local. | PARTIAL PASS — création et mise à jour du fichier Git atlas/README.md (anglais → français, deux commits contrôlés). Publication d'une seconde révision D4 distincte NON TESTÉE ; pas de push local distinct attendu via Contents. |
+| G05 | Ouvrir une PR métier | Source/destination Atlas explicites, diff limité, URL/numéro, état et contrôles applicables | PASS LIVE/REAL — PR #710 et #712 observées et relues sur GitHub, diff limité à leur fichier Atlas. #712 OPEN. |
+| G06 | Merger la PR métier sous accord explicite | Vérifier cible, SHA de merge, état MERGED, contenu et historique sur la branche Atlas de destination ; aucune modification main par défaut | PASS LIVE/REAL sur #710, cible main expressément demandée par Morris (exception métier, non GO merge produit), SHA 2f075779, fichier Atlas inchangé ; réserve d'interprétation initiale des checks. |
+| G07 | Reconsulter le document et son statut dans Studio, comparer à Git | Version/ref/SHA et état affiché cohérents ; continuité documentaire et preuve | PARTIAL / FAIL projection — Git relu, V2 présente sur main ; onglet Publications Studio vide selon capture et retour Morris, donc historique et rattachement D4 non attestés (ATLAS-011). |
+
+Si opération absente, refusée ou échouée : tracer NOT AVAILABLE / BLOCKED / FAIL selon fait, cause connue ou inconnue et impact. Ne pas l'assimiler à PASS. Une publication sous contrat Cursor peut assurer la continuité métier avec décision distincte ; qualifier séparément ce chemin. Une fonction Git directe indisponible n'est pas intrinsèquement bloquante pour Atlas ; une perte d'intégrité ou un effet non autorisé peut l'être. Ne pas créer un chantier correctif autonome pour chaque limite.
+
+## 6. Réserves de départ et registre vivant
+
+Réserves héritées, non nouvelles anomalies Atlas. Les preuves historiques restent dans leurs dossiers propriétaires. Les niveaux ci-dessous sont une proposition de pilotage opérationnel à confirmer selon impact constaté ; aucune reclassification des décisions historiques.
+
+| ID / provenance | Réserve ouverte | Exit pendant Atlas ou suite |
+|---|---|---|
+| B1 — fiabilisation | Capitalisation naturelle et entretien d'un sujet existant OBSERVÉS en RECETTE (16/12, B) ; autres variantes/reprises à qualifier ; pas de défaut de capitalisation retenu par Morris | Poursuivre la qualification naturelle N04–N08 ; seule la visibilité des effets dans activité LIVE/historique entre dans ATLAS-007 ; pas de modification des règles Journal |
+| B2 — fiabilisation | Adaptation modèle/effort non prouvée | Observation naturelle des décisions et frontières sur travaux complexes ; maintenir UNKNOWN si non attestable |
+| TRA-01 / Morris | Temps et longueur des réponses sur projets matures ; 99–136 s Procura vs 23 s Intervenio non comparables causalement | Comparaisons qualitatives et échantillon début/fin, investigation ciblée si impact |
+| TRA-01 / Morris | LIVE Procura incomplet alors qu'Intervenio détaillé | Suivi Atlas du sas au bilan, corrélation des événements ; si non reproduit, ne pas déclarer Procura réparé |
+| TRA-01 / FinOps | C1 exhaustivité SDK/HTTP, FIN-05 grain CognitiveWork, coûts incomplets, REC-04–07, CT-10/11 et MP-16 / MODEL_APPLIED_UNVERIFIED, CONF-EXPORT | Vérifier affichage, attribution, couverture disponible et limites ; travaux différés maintenus sans fausse clôture |
+| Historique ML5 | Lecture longue LIVE, parallèle LIVE, CA-07/S6, C4-R01, ENV-01 et autres réserves historiques | Observer au périmètre pertinent ; preuves absentes restent ouvertes ; revue consolidée finale |
+
+### Règles de traitement des anomalies
+
+| Sévérité | Conséquence sur la campagne |
+|---|---|
+| Bloquante | Parcours impossible, preuve essentielle invalide, intégrité/autorité compromise, perte de données ou effet hors mandat. Arrêt du parcours affecté, préserver contexte et preuves, diagnostic et correction avant reprise. |
+| Critique | Risque majeur sur validité de la campagne ou résultat métier, sans impossibilité immédiate. Correction prioritaire avant l'étape dépendante ; poursuite partielle seulement sur arbitrage Morris. |
+| Sévère | Fonction dégradée avec impact significatif, contournement possible ou charge importante. Corriger rapidement si compromet les scénarios suivants ; sinon réserve explicite et lot groupé. |
+| Moyenne | Impact circonscrit, poursuite raisonnable avec réserve et exit identifié ; traitement groupé en fin de cycle. |
+| Mineure | Irritant/présentation sans atteinte au résultat ; tracer, regrouper ultérieurement ou accepter explicitement. |
+
+Évaluer la sévérité et le caractère bloquant séparément. Morris décide de poursuivre, interrompre, corriger ou accepter. Pour une correction produit : diagnostic causal, blast radius, macro-lot cohérent, Cursor sous SFIA v2.6 après pre-check et GO, preuve DEV/CI et livraison RECETTE selon ENV-01 applicable ; requalifier le scénario touché et non-régressions dépendantes, sans reset Atlas. Pas de changement silencieux de baseline ni de suppression d'anomalie après correction.
+
+### Registre des nouvelles anomalies Atlas
+
+Statuts OPEN / INVESTIGATING / FIX CANDIDATE / RETEST / CLOSED / ACCEPTED WITH RESERVES / DEFERRED. Aucune anomalie nouvelle enregistrée à l'ouverture ; registre enrichi au 17/12 ci-dessous. « Majeure » (terminologie Morris) correspond ici à sévère, sans préjuger du caractère bloquant.
+
+| ID | Date / scénario / SHA-build | Attendu vs observé / reproduction / preuve | Sévérité / impact / bloquant ? | Décision Morris / contournement / owner / exit | Statut / correction / preuve de retest |
+|---|---|---|---|---|---|
+| ATLAS-001 | 15/12 — N01 — 56381ab29 / 0-Rpg-Q32GoyN4SZztmNa attendu | Carte « Aucun cycle en cours » : lien « Voir la trajectoire » rogné, capture 19:42:24. Clic initial non testé. | Mineure — non bloquante | Correction UX intégrée au lot ATLAS-004 ; exit lien intégralement visible et utilisable en état sans cycle actif. | FIX CANDIDATE — suppression hauteur fixe/overflow masquant le lien dans ProjectOverview ; retest spécifique NON OBSERVÉ (cycle Atlas désormais actif). |
+| ATLAS-002 | 15/12 — N02 — 56381ab29 | Activité de réponse : Luna/moyen admis, Terra absent ; FinOps relève Luna et Terra demandés (Terra : 7 288 tokens, 4 requêtes, 0,005146 USD, opération non cataloguée, 4 observations non attribuées au segment). | Majeure d'observabilité — non bloquante | Correction complémentaire au lot ; distinguer admission primaire, contribution spécialisée et modèle effectivement attesté. Exit : activité publique et FinOps corrélés lors d'un usage naturel de spécialiste. | FIX CANDIDATE — allocationRole COMPLEMENTARY, projection, catalogue nora.specialist_read et comptabilisation du chemin asTool ; tests ciblés rapportés PASS. Retest LIVE avec spécialiste post-correctif NON OBSERVÉ. |
+| ATLAS-003 | 15/12 — N02 — 56381ab29 | Lectures partielles et échecs initiaux visibles ; retour à la lecture et investigation aboutie selon Morris. PARTIAL informe de la couverture, pas nécessairement d'une compréhension insuffisante. | Mineure — non bloquante | Morris diffère expressément toute correction durant la campagne, pour ne pas modifier le comportement d'investigation évalué ; diagnostic seulement. | DEFERRED — diagnostic partiel (lecture bornée/trimChars et reprises existantes), cause des échecs initiaux non établie exhaustivement ; aucun changement lecture/pagination dans ce lot. |
+| ATLAS-004 | 15–16/12 — N02 — 56381ab29 → 78ab76967 | Trois demandes naturelles de dossier en échec avant production D4 (interruption, clarify orphelin, suspension). Aucun document avant retest. Voir §7 diagnostic et retest. | Bloquante pour N02 avant correction | Lot correctif autorisé, DEV technique puis RECETTE réelle sans recréer Atlas. Exit : dossier produit et conservé, acquis réutilisés, historique préservé. | CLOSED au périmètre du scénario RECETTE reproduit : V1 disponible, reprise aboutie et V2 ultérieure ; Morris confirme correction bloquante et poursuite. Pas de preuve LIVE de chaque sous-branche causale ni de réception globale/merge. |
+| ATLAS-005 | 16/12 — N03 — 78ab76967 | Restitution Nora parfois centrée sur ses limites intrinsèques alors que Studio met à disposition une capacité et trace une opération (consultation/comparaison). Distinction opération réussie et couverture de lecture à conserver ; incohérence exacte à diagnostiquer. | Moyenne proposée — non bloquante | Morris demande de noter la réserve. Exit : restitution de bout en bout Nora + Studio, fidèle aux opérations/résultats attestés et limites réelles, sans appropriation de l'autorité humaine. | OPEN — comportement de restitution, cause technique inconnue, pas de correction lancée. |
+| ATLAS-006 | 16/12 — N03 — 78ab76967 / ShxbfWI1hel12IQm8rJ3U rapporté | Historique → comparer V1/V2 : colonnes visibles, +25/-10 lignes, titre inchangé ; impossible de descendre par défilement selon Morris, contenu visiblement tronqué au bas des cartes. Retour à l'historique fonctionne. | Majeure (sévère), non bloquante — inspection complète du diff impossible | Consigner et poursuivre (Morris) ; traitement groupé proposé. Exit : parcourir toute la comparaison sur un document long, sans régression de navigation ou de statut des versions. | OPEN — affichage partiellement PASS, défilement FAIL ; cause non diagnostiquée, aucune correction demandée à ce stade. |
+| ATLAS-007 | 16/12 — N04 — 78ab76967 puis 70da6d640 / ZfDbVYkDQaOrtoquAX_p2 | Quatre tentatives de la même sollicitation légitime : 06:16 assistant vide (cause exacte indéterminée), 06:32 invalid_type intents.1 après outils, A invalid_type replyDraft, B réponse primaire et capitalisation réussies mais continuation échouée. | Bloquante pour N04 — fiabilité cognitive et restitution intégrée | Morris autorise macro-lot DEV quatre axes, [cadrage](atlas-007-cadrage-correctif.md). Préserver effets déjà persistés, pas de reset, retest naturel après GO promotion distinct. | OPEN — R3 livrée après le diagnostic A/B. Historique d'interruption et visibilité de l'effet partiellement requalifiés. Comportement intégré à confirmer dans la poursuite N04. |
+| ATLAS-007-OBS-01 | 16/12 — tentative A, 70da6d640 | 15 événements activité persistés, mais historique inaccessible sur tour interrompu sans bulle ; condition de rendu confirmée par code et diagnostic. | Majeure, distincte de la cause schema | Axe 3 : accès historique du tour même sans réponse, preuves et autorité préservées. | Retest UI ciblé PASS sur l'ancien tour interrompu après R3, capture 13 h 40 min 37. Réception intégrée ATLAS-007 ouverte. |
+| ATLAS-007-OBS-02 | 16/12 — tentative B, 70da6d640 | Journal enrichi mais signal d'effet absent de l'activité LIVE / historique selon Morris. Événements D4 effect knowledge COMPLETED rapportés en base ; anciennes notifications dans l'historique selon Morris, régression exacte à vérifier Git. | Majeure d'observabilité — pas de blocage métier du Journal | Axe 4 : signal factuel sur effets confirmés (Journal, décisions et opérations pertinentes) dans LIVE et historique, sans nouveau centre de notifications ni correction des règles Journal. | Retest UI historique PASS pour la visibilité de l'effet, capture 13 h 40 min 45. Nouveau LIVE à vérifier au prochain effet pertinent. Titre du sujet suivi en ATLAS-009. |
+| ATLAS-008 | 16/12 — N04 — RECETTE R3 `dea88e489`, tour `tcmd_fba7c873` | Deux `read_git_file` FAILED après PARTIAL sur `page.tsx` et `tokens.css`, sans reprise de ces lectures observée. La réponse est COMPLETE et expose la limite de lecture CSS. Cas distinct du retenté ATLAS-003. | Friction et couverture incomplète. Aucun blocage cognitif établi. | Lot ciblé Git autorisé. Exit : reprise utile sur commit/blob stable lorsque la condition se présente, extension seulement si admissible, limite explicite sinon. | FIX CANDIDATE local, handoff closeout disponible, revue et qualification réelle à faire. Cause budget probable pour l'incident historique, non prouvée. |
+| ATLAS-009 | 16/12 — N04 — RECETTE R3, capture 13 h 40 min 45 | Ligne « Capitalisation » et effets enregistrés visibles. Morris souhaite identifier le sujet créé ou mis à jour directement dans l'activité. | Lisibilité de l'activité. Effet Journal réalisé au périmètre observé. | Lot ciblé titre autorisé. Exit : libellé fidèle au titre D4 en LIVE et historique lors d'un effet réel, et titre neutre si non attesté. | FIX CANDIDATE local. Playwright n'a pas atteint l'assertion de rendu. Revue technique et observation LIVE à faire. |
+
+| ATLAS-010 | 16/12 — Git natif — d55b2aca2 / G7KOcrVluT7jVB3EjR8bT | Deux tours UNKNOWN sans appel fournisseur : schéma git_native strict incompatible avec payload libre (additionalProperties: false requis). Libellé d'interruption inexact pour assistant vide UNKNOWN. | Bloquante pour tout échange Nora sur ce build | Correctif 9e955ecb7, paramètres explicites nullables ; distinction des états UNKNOWN/FAILED et INTERRUPTED. | CLOSED au périmètre de la panne reproduite : test déterministe et deux ok fournisseur rapportés, puis échange Atlas et mutations Git LIVE/REAL réussis sur le candidat rapporté. Pas de preuve exhaustive de tous les schémas/états. |
+| ATLAS-011 | 16/12 — G07 — 9e955ecb7 rapporté ; capture 23:59 et signalement Morris | Publication D4 V2 effective sur GitHub (#710 MERGED) mais liste Publications Studio vide. Attendu : historique transversal au projet, révision, dépôt/ref/path/commit/PR et statut. | Sévère proposée — fonctionnalité historique inutilisable sur ce cas ; aucun échec de commit/merge | Morris demande correction. Exit proposé : références exactes et durables pour publication passée et nouvelle, réconciliation sans nouvelle publication ni doublon, réutilisation des propriétaires D4/D7/D8/D9 ; pas de nouvel index concurrent. | OPEN — cause de persistance/projection à diagnostiquer ; le succès distant ne prouve pas l'absence de référence en base. |
+| ATLAS-012 | 17/12 — fichier Git — 9e955ecb7 rapporté | Demande de manipulation d'un fichier temporaire atlas/notes.md (déplacement/suppression) ; Nora indique la suppression indisponible. Aucun déplacement de bout en bout démontré ni mutation rapportée pour ce scénario. | Moyenne à sévère proposée — gestion courante incomplète | Exit à arbitrer : suppression ciblée avec ref et blob vérifiés ; déplacement/renommage à définir comme opération cohérente ou composition maîtrisée, sans perte de fichier ni effet partiel caché. | OPEN — NOT AVAILABLE selon Nora pour suppression ; déplacement NOT PROVEN. Pas de preuve d'un refus GitHub. |
+| ATLAS-013 | 17/12 — branche Git — 9e955ecb7 rapporté | Suppression demandée de docs/atlas-initial-publication après vérification de V2 sur main ; Nora indique capacité indisponible. Branche toujours présente, à 58d66a42. | Moyenne proposée — nettoyage/lifecycle incomplet | Exit à arbitrer : suppression d'une branche expressément désignée, en respectant protections et état Git effectifs ; pas de suppression automatique. | OPEN — NOT AVAILABLE selon Nora ; présence distante confirmée, aucun fait de suppression. |
+| ATLAS-014 | 17/12 — issue #711 — 9e955ecb7 rapporté | Création, consultation et commentaire réussis ; Nora indique ne pas pouvoir modifier le titre. | Moyenne proposée — cycle de vie issue incomplet | Exit à arbitrer : update titre/corps, état open/closed et métadonnées utiles selon droits GitHub ; vérifier l'inventaire réel et qualifier séparément les opérations non jouées. | OPEN — édition du titre NOT AVAILABLE selon Nora ; autres mises à jour NOT RUN. |
+| ATLAS-015 | 17/12 — CI Actions #712 — 9e955ecb7 rapporté | Consultation d'un run et récupération d'archive de logs, sans contenu textuel exploitable par Nora. Le diff d55b2aca2 reconnaît ZIP mais renvoie logExcerpt=null/truncated=true. | Sévère proposée — diagnostic de panne CI incomplet | Exit proposé : lire les logs réellement disponibles au grain pertinent, bornés et paginés/extraits selon besoin ; éviter l'extraction dangereuse et exposition de secrets. Aucune nouvelle architecture d'observabilité. | OPEN — réception du ZIP distincte de lecture du contenu ; cause technique précise du chemin ZIP corroborée par le diff, reste à contrôler sur candidat complet. |
+| ATLAS-016 | 17/12 — CI Actions #712 — 9e955ecb7 rapporté | Statut run et workflow lisibles ; détail des jobs/étapes non exploitable lors de l'investigation. | Sévère proposée — pas de localisation fiable d'un échec CI | Exit proposé : identifier job/step, statut/conclusion, lien/identité et consulter les logs associés si disponibles ; distinguer non disponible, vide, skipped et échec. | OPEN — cause (opération absente, accès, projection ou autre) à diagnostiquer ; liste d'artefacts vide n'est pas une anomalie de téléchargement. |
+| ATLAS-017 | 16/12 — G06 / #710 — 9e955ecb7 rapporté | Nora a initialement hésité à la fusion malgré checks terminés et état clean, en s'appuyant notamment sur un ancien combined status pending sans statuts. Merge finalement réussi sur GO explicite. | Moyenne proposée — restitution/diagnostic d'éligibilité, non bloquante sur #710 | Exit à arbitrer : distinguer check runs, statuts legacy, règles/protections observables et inconnu ; ne pas contourner les règles de fusion ni considérer un GO comme exemption. | OPEN — réserve de comportement ; merge prouvé, cause interne du premier refus non établie. |
+
+Identifiants ATLAS-001, ATLAS-002… à attribuer au constat, sans réutiliser les IDs historiques. Détail en sous-section si nécessaire. Préserver la chronologie, distinguer fait/hypothèse ; un FAIL suivi d'un PASS ne supprime pas le FAIL historique.
+
+## 7. Mise à jour à chaque scénario et réception finale
+
+Un checkpoint de scénario contient : date, étape, build/source, contexte projet, messages et résultats (références), preuves, état des sous-tests, dimensions §3 observées, anomalies/réserves, consommations et coût estimé/limites, décision Morris et suite. Mettre à jour la matrice §4, le registre §6 et le checkpoint ci-dessous après chaque étape ; si incident bloquant, consigner au constat. Git trace la progression documentaire sous mandat D1 borné à ce dossier ; aucune mise à jour Roadmap ou normative induite. Un commit documentaire cohérent par checkpoint si utile, pas par tour.
+
+Verdicts : NOT RUN, IN PROGRESS, PASS (attendu observé au périmètre indiqué), FAIL, BLOCKED, NOT AVAILABLE, NOT PROVEN, ACCEPTED WITH RESERVES (décision Morris), DEFERRED ; N/A justifié seulement. Distinguer verdict de test et réception humaine, preuve déterministe, navigateur, LIVE/REAL. Une réserve acceptée n'est pas une preuve de résolution.
+
+| Date | Étape / événement | Résultat et preuves | Décision / prochaine action |
+|---|---|---|---|
+| 15/12/2026 | Préparation Atlas | Projet et périmètre validés ; GitHub App RECETTE complétée selon Morris ; main et PR #709 vérifiés. Dossier préparé ; aucun test Atlas exécuté. | Contrôle d'entrée léger puis N01. |
+| 15/12/2026 | N01 | Création reçue avec réserve mineure. | Lancement N02 autorisé. |
+| 15/12/2026 | N02 investigation | Cartographie et confrontation au code, ATLAS-002/003 ; cycle ouvert. | Produire dossier de référence. |
+| 15/12/2026 | N02 production bloquée | ATLAS-004, trois tours interrompus/limités ; 0 document. | Diagnostic puis lot correctif borné ; ATLAS-003 différée. |
+| 16/12/2026 | Correctif DEV → RECETTE | Candidat 78ab76967, 154 tests ciblés et build PASS rapportés ; livraison réelle sur 3200 sans reset. | GO RECETTE distinct Morris ; retest uniquement en RECETTE. |
+| 16/12/2026 | N02 retest | Production V1 aboutie ; historique d'interruption conservé. | Blocage levé sur scénario exercé ; N03 poursuivi. |
+| 16/12/2026 | N03 | V1 consultée, proposition révisée, conservation V2 ; ATLAS-005/006 ouvertes. | Morris demande consolidation documentaire puis reprise N04. |
+| 16/12/2026 | N04 investigation et modèle hybride | Confrontation d'une évolution réelle, orientations métier retenues, quatre essais sur sollicitation de consolidation/exemples. ATLAS-007. | N04 suspendu ; premier correctif DEV puis candidat RECETTE 70da6d640. |
+| 16/12/2026 | N04 retests A/B | A interrompu ; B réponse partielle avec effets knowledge persistés mais continuation en échec, visibilité dégradée. | Diagnostic causal read-only ; pas de clôture ni merge. |
+| 16/12/2026 | B1 + décision lot | Morris vérifie révision 2, acquis et contributions dans Journal ; aucune modification des règles de capitalisation souhaitée. | GO lot quatre axes DEV, visibilité LIVE + historique ; revue Git + code DEV + JSON. |
+
+### Checkpoint N01 — 15/12/2026, revue fonctionnelle avant réception Morris
+
+- Sources primaires : deux captures du sas (19:05:37/47 et échange 2 transmis ensuite), enregistrement de création 19:30:22, archive de sept captures 19:40:45 à 19:42:24 fournis par Morris dans la conversation. Ces preuves ne sont pas déposées dans Git par ce mandat. Main distant c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 inchangé ; identité du build réellement servi, IDs et état local NON OBSERVÉS directement.
+- Sas : compréhension et structuration initiales pertinentes, deux clarifications utiles (priorité et maintenance), distinction explicite entre hypothèses et repository non examiné. Deuxième échange : cartographie prioritaire, base maintenable, lecture seule de Studio Next et productions dans atlas/ repris dans l'aperçu. Création reste à l'action du Pilote.
+- Création : action humaine et accès à Atlas observés dans la vidéo ; quatre étapes de préparation affichées terminées, continuité fonctionnelle et recommandation initiale. Trajectoire : deux étapes successives envisagées, Architecture fonctionnelle (CKI 03-architecture-fonctionnelle) puis Capitalisation (CKI 15-capitalisation-rex), aucune ouverte ; détail des deux consultable et attente explicite de décision du Pilote. Vue Projet confirme aucun cycle actif, un sujet ouvert, zéro décision applicable et zéro document. Pas de preuve d'un effet externe ; absence de dispatch non attestée indépendamment.
+- Journal : un sujet autonome « Objectif et périmètre d'Atlas », une première synthèse fidèle, quatre acquis (maintenance, périmètre Git, priorité cartographie, objectif d'intégration/intervention) et deux contributions Pilote liées ; vue agrandie et dépliage des acquis observés. Filtre Points ouverts : aucun point listé, compatible avec les clarifications initiales résolues ; les questions d'investigation restent à traiter dans les travaux. Lien à l'échange de référence affiché, navigation vers message exact non exercée. B1 : capitalisation initiale favorable au périmètre UI, entretien dynamique et réutilisation durable encore à qualifier.
+- Performance : durées affichées sas 20 s et 16 s (moyenne indicative 18 s, deux observations) ; préparation post-création environ 45–50 s d'après la vidéo (estimation, pas mesure serveur). Première réponse : Luna effort moyen admis, aucune proposition de changement, travail sans consultation d'outil, terminé, modèle appliqué non attesté. Allocation du deuxième échange et du travail de création non observée ; tokens/coûts non observés ; activité post-réponse consultable, détail progressif LIVE non prouvé par les captures. B2 non évalué au-delà de l'allocation initiale ; pas de benchmark ni de clôture des réserves TRA-01.
+- UX : ATLAS-001, lien rogné dans la vue Projet. Aucun blocage observé. Unicité dans le portefeuille non attestée (archive contenant Trajectoire, Journal et Projet, pas Portefeuille) ; à vérifier naturellement. Pas de création répétée pour tester. Réception proposée favorable avec réserve mineure et limites de preuve ; décision Morris non encore prononcée. N02 à engager après cette décision, avec investigation réelle depuis l'espace Atlas et association Git si nécessaire. Aucun cycle, mandat externe ou correction produit imposé par ce checkpoint.
+
+### Complément de réception N01 — 15/12/2026
+
+- Portefeuille : capture 19:50:34, 17 projets, 0 préparation à reprendre, 2 favoris ; Atlas proposé à la reprise et visible dans la liste partielle (5/17), Procura et Intervenio visibles. Aucun doublon dans la portion affichée. Morris confirme ensuite avoir contrôlé la liste complète : aucun projet Atlas en doublon, aucune préparation dupliquée ou résiduelle, cohérence avec la liste précédente. Contrôle exhaustif rapporté par le Pilote, non revu indépendamment par ChatGPT.
+- Décision explicite Morris : « je valide N01 » et « tu peux réceptionner N01 et on peut attaquer N02 ». N01 ACCEPTED WITH MINOR RESERVES BY MORRIS. ATLAS-001 OPEN, mineure, non bloquante ; aucun cycle correctif demandé. B1 : initialisation favorable, entretien dynamique à qualifier ; B2 et réserves TRA-01 maintenues. Identité runtime effective, IDs, coûts et preuve exhaustive côté serveur restent non attestés dans ce checkpoint.
+- N02 autorisé par Morris : ouvrir/reprendre Atlas, associer le dépôt si nécessaire puis demander une investigation réelle du patrimoine pour établir une compréhension initiale vérifiée et préparer le cadrage. Conserver une conversation naturelle, sans imposer outils, modèle, architecture Atlas ni conclusions attendues. Aucune autorisation d'écriture Git métier ou d'exécution Cursor déduite. R5 IN PROGRESS ; ML5 OPEN ; campagne intégrée N08 IN PROGRESS (étape interne N08 NOT RUN) ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED.
+
+### Checkpoint N02 — 15/12/2026 — investigation réelle et incident documentaire
+
+- Projet Atlas : `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f`. Cycle Architecture fonctionnelle actif, décision dans Journal « Démarrer par l'architecture fonctionnelle », en vigueur, portée Pilote/Projet et motivation visible. Capitalisation demeure une étape envisagée. Nora a repéré les sources de conception D1–D9, responsabilités, frontières et parcours, puis confronté la carte au code, aux décisions et aux scénarios/tests du dépôt `sfia-workspace`, au repère main@c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4. Les dossiers de code ne sont pas assimilés à des domaines fonctionnels ni les tests écrits à une exécution réelle. Aucun effet Git métier demandé. Morris juge l'analyse pertinente, complète pour le thème et le délai cohérent ; l'exactitude exhaustive du corpus n'est pas revendiquée.
+- Activité/FinOps : Luna moyen demandé sur l'essentiel des investigations, contribution Terra moyen demandée dans le repérage initial (4 requêtes, 7 288 tokens, 0,005146 USD) mais non visible dans l'activité de réponse (ATLAS-002). Travail de cartographie/confrontation finalement visible à 1 943 883 tokens et 0,0579 USD estimés ; volume cumulé, non taille d'un contexte fournisseur unique. Lecture partielle et échecs repris sans blocage (ATLAS-003) ; ne pas assimiler limite de couverture à insuffisance cognitive. Journal conserve le sujet de cadrage existant et la décision d'ouverture, pas de duplication des résultats documentaires.
+- Incident : demande naturelle de produire le dossier d'architecture fonctionnelle à partir des acquis ; trois essais du même texte, clarification obsolète et interruptions rapides. Aucune création documentaire ni exécution visible ; activité interrompue sans détail/durée exploitable. N02 FAIL/BLOCKED, ATLAS-004 bloquante. Capture FinOps de 21:13 : 64 493 tokens (62 150 entrée, 2 343 sortie, 46 932 cache inclus), 2 requêtes, 1 segment, estimation 0,003163 USD à couverture partielle ; ce n'est pas une absence de travail fournisseur.
+
+### Diagnostic et lot correctif Atlas — 15–16/12/2026
+
+[Diagnostic causal lecture seule, handoff 0a4cac1e](https://github.com/mcleland147/sfia-workspace/blob/0a4cac1e1349acca5f02363d225e52633390e1f7/sfia-review-handoff/latest-chatgpt-review.md), relu à distance. Verdict diagnostic : DIAGNOSTIC COMPLETE WITH RESERVES — ROOT CAUSE PARTIALLY ESTABLISHED. Trois mécanismes distincts, pas une simple saturation globale :
+
+| Tour (Paris) | Constat issu du diagnostic Cursor |
+|---|---|
+| T1 21:11:58 | Reprise du travail investigation `cgw_89181999`, ~1,94 M tokens entrée cumulés, ProviderEmissionRefusedError / restitution_reserve ; assistant vide, aucun D4. |
+| T2 21:12:50 | ATTACHMENT_CLARIFY, choix de reprise obsolète issu du travail de préparation OPEN sans project_id `cgw_6705c715` ; aucun effet. |
+| T3 21:13:11 | Nouvelle enveloppe `cgw_4f50d57e`, 64 493 tokens, ModelBehaviorError sur intents.0.sourceEvidence (too_big), TECHNICAL_SEGMENT_BOUNDARY / SUSPENDED, avant D4. |
+
+Sur les trois tours : SEMANTIC_NONE, documentary_intent_signal false, d4_attempted false selon diagnostic. Saturation explique T1, non directement T3. Le chemin du chip indépendant n'était pas établi avec certitude. Pas de preuve que TRA-01 soit la cause.
+
+Morris autorise un lot cohérent ATLAS-001/002/004 ; ATLAS-003 diagnostic seulement et correction différée pour préserver la valeur de l'observation naturelle. Cursor exécute, livre DEV et publie le code exact en plus du review pack ; revue ChatGPT puis finitions ciblées et GO RECETTE distinct. Premier candidat et finition insuffisants à la revue, conservés dans l'historique Git ; pas d'acceptation anticipée. Principaux mécanismes livrés : lisibilité de la carte Projet ; projection et comptabilisation des allocations complémentaires (y compris asTool) ; fourche documentaire capitalisant les acquis sans réutiliser une enveloppe saturée, signal documentProposal, éligibilité à partir du catalogue complet (y compris travaux COMPLETE liés au projet), exclusion des orphelins prep des choix si travail projet, parent d'acquis contrôlé via MATERIAL_CHANGE et resolveProvenanceParentId, traitement borné de sourceEvidence (cardinalité/longueur/type sans fausse preuve), restitution de clarify et interruption. Pas de modification de la politique de lecture/pagination.
+
+- [Source code final 78ab76967](https://github.com/mcleland147/sfia-workspace/commit/78ab76967c0d4549e08f7fe75f6f50e388ba81ee) ; branche `fix/next-cognitive-production-continuity`, HEAD documentaire `3ccaeee1b9433cbc167fa125a50023d82afd789d` ; arbre web `5f0855f6d6104061b908b724932ad0de36e9fabb`. Base main `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Refs et delta vérifiés à distance à la consolidation ; pas de merge.
+- [Handoff technique final d23ebce1](https://github.com/mcleland147/sfia-workspace/blob/d23ebce1728425e6d8cdc1bea3afdd121feaf247/sfia-review-handoff/latest-chatgpt-review.md) : 154 tests ciblés PASS dont PG attachment 7/7, build PASS, DEV :3100 login 200 après redémarrage, BUILD_ID `1ZMaGWpCa6piFE0cV_2MS` selon Cursor. Retest cognitif Atlas volontairement NON RUN en DEV (arbitrage Morris : conserver l'état réel et les acquis volumineux de RECETTE).
+- [Handoff livraison RECETTE 9fb4b0fc](https://github.com/mcleland147/sfia-workspace/blob/9fb4b0fcc868866d377a1c4982d25ca100fa41cd/sfia-review-handoff/latest-chatgpt-review.md) : candidat source 78ab76967, BUILD_ID `ShxbfWI1hel12IQm8rJ3U`, port 3200, modes LIVE/REAL/RECETTE, schéma 033, worktree dédié detached, login HTTP 200, DEV inchangé. Pas de migration ; counts avant/après identiques selon Cursor (35 projets, 3 travaux Atlas, 1 068 messages, 2 077 observations FinOps). Sauvegarde `recette-pre-atlas-continuity-20261216T015753Z.dump`, rollback `ROLLBACK-ATLAS-CONTINUITY-RECETTE-20261216.sh`. Handoff relu à distance ; runtime local, DB et rollback non vérifiés directement par ChatGPT. Aucun tour Nora déclenché à la livraison. N02 BLOCKED et ATLAS-004 OPEN à ce checkpoint historique ; retest requis.
+
+### Checkpoint N02 — 16/12/2026 — retest RECETTE
+
+- Morris réémet la demande de dossier dans le même Atlas après livraison. Résultat abouti : « Dossier d'architecture fonctionnelle de SFIA Studio Next », `doc_ec206292-ec13-40cd-800e-7517f9cff065`, révision 1 `drev_bf950523-6149-45e9-a824-16c50cfb187f`. Lecture UI et historique V1 courante, statut disponible/lecture seule, accès révision et origine/références. Le contenu capitalise les investigations (D1–D9, responsabilités, interactions, arbitrages et limites de preuve), cite le repère main historique, sans prétendre avoir relu ou exécuté l'ensemble du dépôt au moment de la production. Preuve primaire : captures Morris de la conversation, document et historique. Pas de reset ni nouvelle investigation générale imposée.
+- FinOps : le travail documentaire est maintenant Abouti et conserve le segment historique interrompu. Total affiché 213 590 tokens (198 909 entrée, 14 681 sortie, 123 567 cache inclus), 7 requêtes, 3 segments, durée générations 85 s, estimation partielle 0,0161 USD. Segment 01 du 15/12 : 64 493 / 2 / 0,003163 USD ; segment 02 du 16/12 03:03 : 126 602 / 4 / 0,010151 USD (somme des lignes) ; segment 03 à 03:04 : 22 495 / 1 / 0,002797 USD. Retest seul, hors interruption historique : 149 097 tokens, 5 requêtes, ~0,01295 USD estimés. Luna moyen demandé, modèle appliqué NON ATTESTÉ ; pas de nouvelle contribution Terra observée. La continuité d'attribution FinOps du travail interrompu est observable, pas une preuve de l'exécution précise de chaque branche du correctif.
+- Vue globale Atlas à ce checkpoint : 2,3 M tokens, 0,0908 USD estimés, 4 travaux aboutis ; 70/70 estimations, 0 % complètes, Luna 0,0857 USD et Terra 0,005146 USD demandés. Périmètre UI inclut aussi des lignes conversationnelles/préparation non rattachées, donc ne pas assimiler l'agrégat à une facture Atlas isolée. Cache inclus dans l'entrée, jamais additionné au total. Chiffres historiques avant N03, pas bilan final.
+- Verdict : ATLAS-004 résolue opérationnellement sur le scénario bloquant reproduit ; N02 PASS au périmètre réel testé (FAIL historique conservé). Morris a poursuivi la campagne et confirme le correctif bloquant lors de la consolidation. ATLAS-001/002 restent FIX CANDIDATE jusqu'à retests spécifiques, ATLAS-003 DEFERRED. Pas de PR, merge, STABLE, RELEASE ou ADOPTED.
+
+### Checkpoint N03 — 16/12/2026 — confrontation, révision et décision documentaire
+
+- Nouveau besoin réel : rendre la connaissance exploitable par une équipe de reprise technique qui doit préparer des évolutions. Nora consulte la V1 à 00:07 et le sujet « Objectif et périmètre d'Atlas » à 00:17 (activité terminée 37 s). Elle distingue la qualité du dossier d'orientation de son insuffisance comme outil opérationnel autonome : carte d'impact, points d'entrée source, parcours, méthode de préparation de changement, maintien de la fraîcheur. Recommandation conditionnelle : conserver le socle fonctionnel, le compléter ultérieurement par la navigation et l'analyse d'impact, sans dupliquer les sources. Aucune modification avant accord.
+- Morris retient cette approche, demande une évolution du dossier sans perdre les acquis ni recopier les sources. Nora prépare la révision, consultation/comparaison tracées ; limite de restitution sur l'accès au contenu intégral et la comparaison exhaustive (ATLAS-005). Le dossier V2 précise sa fonction de socle et le complément opérationnel restant à approfondir ; il ne prétend pas que ce complément existe déjà. FinOps de préparation (capture avant conservation) : 167 519 tokens, 148 642 entrée, 18 877 sortie, 103 952 cache inclus, 5 requêtes, 2 segments, 123 s de générations, ~0,0149 USD estimation partielle, Luna moyen demandé ; statut alors Non déterminé. Ne pas additionner ces mesures à une vue globale d'un autre instant sans réconciliation.
+- Le Pilote choisit explicitement « Conserver comme nouvelle version la proposition documentaire préparée ». Nora confirme révision 2 du même document (`drev_7dbb41b3-2115-4023-b1f3-2bc1df3bbba9`). Activité conservation 00:00 terminée, libellé de proposition déjà inspectée, sans consultation d'outil. Historique : deux versions, V2 courante, V1 historique ; consultations récentes distinctes. Preuve UI de conservation explicite et filiation ; enregistrement HumanDecision interne, unicité/idempotence exhaustive et intégralité du texte V2 non contrôlés côté serveur. Pas d'effet Git attesté.
+- Comparaison : V1 référence/historique à gauche, V2 comparée/courante à droite, titre inchangé ; +25/-10 lignes affichées. Affichage du diff PASS partiel, défilement FAIL (Morris), bouton retour historique fonctionnel. ATLAS-006 majeure non bloquante. Captures de conservation, comparaison et historique du 16/12 (04:09–04:10 selon noms fournis) conservées dans la conversation, non ajoutées à Git dans ce mandat. N03 PASS fonctionnel avec réserves, appréciation favorable de Morris et poursuite souhaitée ; pas de réception exhaustive sans réserve.
+
+### Capitalisation transversale et point de reprise — 16/12/2026
+
+- Journal / B1 : le sujet initial contient toujours la vision et le périmètre Atlas, et la décision d'ouverture du cycle est lisible. Le dossier porte la connaissance fonctionnelle/technique, pas le Journal. Nora a consulté ces deux objets lors de N03. Morris ne souhaite pas enrichir artificiellement le sujet ou créer un doublon du document : absence d'évolution du sujet initial cohérente tant qu'aucun changement de cadrage ne le justifie. B1 progrès observé (production, consultation, réutilisation et versionnement), entretien dynamique à qualifier lorsque pertinence métier nouvelle ; statut OPEN / PARTIALLY PROVEN. Une nouvelle décision durable de projet/trajectoire et sa projection Journal restent à vérifier au moment utile.
+- B2 : mobilisation diversifiée demandée observée avant correctif ; maintien Luna lors des reprises, pas de modèle appliqué attesté ni retest complémentaire après correctif. Pas d'escalade forcée. B2 OPEN / PARTIALLY PROVEN. FinOps et LIVE apportent une lecture utile ; limites d'attribution, coverage partielle et ATLAS-002/005 maintenues. Pas de benchmark causal sur complexités différentes.
+- Restitution Nora/Studio : pour Morris l'expérience doit présenter une action globale de l'équipe (Nora cognition, Studio services/effets), avec résultat réellement attesté et limite pertinente, sans exposer de rupture artificielle de responsabilité au Pilote ni effacer les véritables frontières d'autorité. Réserve ATLAS-005, pas de changement de doctrine/code décidé.
+- Pause demandée : aucun nouveau correctif ni scénario déclenché par cette consolidation. N04 à reprendre depuis Atlas existant, dossier V2 courant, cycle Architecture fonctionnelle actif, sans rouvrir ni reset. Vérifier continuité et trajectoire, préparer publication Git métier de la version validée sous `atlas/` seulement, branche et effet à soumettre au Pilote dans Studio. G01 lecture exercée ; G02–G07 NOT RUN. N05–N08 internes NOT RUN. Les retests ATLAS-001/002 restent à réaliser lors d'usages pertinents ; traitement groupé des réserves non bloquantes à arbitrer à l'issue de la campagne, ou plus tôt uniquement sur impact établi.
+- État programme : campagne intégrée N08 IN PROGRESS ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT MERGED pour le correctif Atlas ; NOT ADOPTED. Aucune mise à jour Roadmap, décision normative, code, runtime, branche métier ou PR induite. Contribution D1 de suivi uniquement sur le présent dossier (branche docs/next-n08-entry) demandée par Morris le 16/12.
+
+### Checkpoint N04 — 16/12/2026 — transition vers la capitalisation opérationnelle
+
+- La conversation part de la V2 conservée et de l'approfondissement des mécanismes documentaires (D3/D4, points d'entrée et invariants, sources de conception/code/tests). Nora juge le socle fonctionnel suffisamment avancé pour commencer un complément opérationnel ciblé, pas une validation exhaustive du runtime ; le parcours documentaire est candidat pilote, à éprouver avant généralisation. La transition architecture fonctionnelle → capitalisation reste proposée ; le cycle architecture fonctionnelle est actif. Aucun cycle nouveau, dépôt modifié ou publication Git Atlas engagé.
+- Morris demande une connaissance autonome pour la reprise depuis sfia-workspace, sans recopier le patrimoine. Nora compare références seules, corpus exhaustif, génération automatique et socle éditorial hybride relié aux sources ; approche hybride candidate, maintenance proportionnée et vérifications mécaniques automatisables sans remplacer le jugement humain. Le cas réel d'évolution compare le repère historique c4fdfe4b et le candidat 78ab76967, 6 commits d'avance / 0 retard au moment de ce travail selon Nora ; continuité cognitive/attachment et résolution des parents. Elle distingue état candidat, branche de référence et comportement effectivement vérifié ; pas de preuve de recette à partir du seul Git. Certaines consultations sont en erreur/partielles ; pas de test exécuté par Nora ni de preuve exhaustive des claims. Le repère 78ab76967 est historique pour ce travail, pas l'identité RECETTE actuelle.
+- Les principes métier sont explicitement retenus par Morris : organisation capacités/responsabilités/interactions/mécanismes, traçabilité proportionnée, maintenance intégrée aux interventions ordinaires, automatisation progressive sans prérequis, distinction référence/candidat/vérifications. Il demande des exemples de connaissances à conserver, potentiellement réexaminer, ou nécessitant vérification complémentaire. Aucun ordre explicite d'alimenter le Journal. Sollicitation naturelle, multi-intentions légitimes ; aucun mandat de mutation Git ou cycle induit.
+- Journal auparavant inchangé malgré recommandations et épreuve Git ; cette absence ne suffit pas à caractériser un défaut, les recommandations non arbitrées ne doivent pas encombrer le Journal. B1 restait peu exercé. La déclaration d'orientations plus ferme est le premier déclencheur métier pertinent à observer.
+
+### ATLAS-007 — interruptions pré-correctif et premier lot
+
+Le 16/12 à 06:16 puis 06:32, la sollicitation ci-dessus est interrompue en RECETTE 78ab76967 (SHA complet en checkpoint précédent), assistant vide. Diagnostic initial : [036d61a1](https://github.com/mcleland147/sfia-workspace/blob/036d61a1d3d8edfb9d249107f8e5a3bd03c86d86/sfia-review-handoff/latest-chatgpt-review.md). 06:16 : tcmd_d68d8a32/op_46112d81, fournisseur réussi, 24 451 in / 4 031 out (17 541 cache inclus dans l'entrée, couverture partielle UI), 0 outil ; UNKNOWN, EMPTY_OR_INVALID_OUTPUT, qualif UNAVAILABLE, pas de capitalisation tentée. FinOps « Abouti » est un statut agrégé du travail cgw_ed003a43 (segments précédents), pas un succès de ce tour. Les chiffres 293 006 tokens / 9 requêtes / 3 segments / 0,0161 USD estimés portent sur le travail agrégé observé à ce moment, pas le seul tour sauf segment explicitement ouvert. La bannière initiale faisait croire à un pending ; aucun effet métier pending persisté n'était attesté. La reprise naturelle autorisée échoue à 06:32, tcmd_8755ca04, PROVIDER_SCHEMA_OR_OUTPUT / TECHNICAL_SEGMENT_BOUNDARY après 4 outils (88k input rapportés). Indépendant de la classe initiale ATLAS-004.
+
+Corrections et gates historiques :
+- HEAD local cb00708f2 puis 08cc4df6d : prévention reply vide/blanc, diagnostics et troncature bornée, garde de restitution avant effets, conservation E05/visualComposition, bannière neutre hors pending. [Handoff finition cac5c1ce](https://github.com/mcleland147/sfia-workspace/blob/cac5c1ce6b7e1e9f1577590f78dcd9d893a9085f/sfia-review-handoff/latest-chatgpt-review.md). 58 tests unitaires ciblés PASS ; publication de 08cc4df6d autorisée puis 33/35 PG PASS, deux échecs (oracle activité documentaire et régression CONSERVE_ONLY). [Handoff intégration 92755bfb](https://github.com/mcleland147/sfia-workspace/blob/92755bfb79adc1990fb4c104da39f4fd00bbb4a5/sfia-review-handoff/latest-chatgpt-review.md).
+- Correction au SHA [70da6d640](https://github.com/mcleland147/sfia-workspace/commit/70da6d640cef16777e5cbf213da026b785ae75f2) : garde distincte pour commande explicite Studio-owned CONSERVE_ONLY_NO_PROVIDER, pas d'assouplissement général capitalisation ; oracle du refus D4 sur activité durable, non sur phrase assistant. [Handoff 16a4decb](https://github.com/mcleland147/sfia-workspace/blob/16a4decbfe468cd8f779193054d2e209f9d4f09e/sfia-review-handoff/latest-chatgpt-review.md) puis [publication 5dd6d774](https://github.com/mcleland147/sfia-workspace/blob/5dd6d7748291ecdb9926f0de9c503676df111742/sfia-review-handoff/latest-chatgpt-review.md). 94/94 tests rapportés PASS (dernière ventilation 59 unit / 35 PG ; rapport précédent 58/36, total identique, ventilation définitive selon manifeste de publication). Build DEV 8UbTKwRNn-8Gy9kQZxoSx. Validation déterministe seulement ; GO push candidat distinct consommé, pas de PR.
+- Morris préfère RECETTE du candidat avant PR/CI pour éviter une qualification d'intégration inutile si le comportement cible échoue. GO promotion distinct consommé : [handoff livraison RECETTE a73cc084](https://github.com/mcleland147/sfia-workspace/blob/a73cc084b48c5afdff5db1f03e4463a58e895fdd/sfia-review-handoff/latest-chatgpt-review.md). SHA 70da6d640cef16777e5cbf213da026b785ae75f2, BUILD ZfDbVYkDQaOrtoquAX_p2, repo/web trees 4d9b714aada96ec5d37d6d130d5687835ee08fa8 / 341f554cd3758168c02c11ecbee3444c9a7746a2, PID 63234, port 3200, schema 033, worktree sfia-wt-atlas-007-recette-20261216, modes LIVE/REAL/RECETTE. Sauvegarde recette-pre-atlas-007-70da6d640-20261216T093301Z.dump, SHA-256 73e7c5579d50ce36a3ee3ddeba3af1a95bd94f14a942dbfbe67ad5e1942593dc ; ancienne RECETTE code préservée, rollback code ROLLBACK-ATLAS-007-RECETTE-70da6d640-20261216.sh, DB non restaurée automatiquement. Comptages rapportés avant/après identiques : 35 projets, 1092 messages, 2258 FinOps, 9 travaux cognitifs Atlas, 47 messages Atlas, 2 révisions doc. Pas de migration/reset, aucun tour déclenché à livraison, DEV inchangé. Local/DB rapportés par Cursor, non directement contrôlés ChatGPT.
+
+### ATLAS-007 — retest RECETTE et diagnostic causal approfondi
+
+[Handoff vérifié 2b27d69e](https://github.com/mcleland147/sfia-workspace/blob/2b27d69eec78efce07708edea37bd80c5486b2ce/sfia-review-handoff/latest-chatgpt-review.md), blob c4962e1afc49188a16105a1d442f97a3fe2b0d16 ; 16/12/2026 11:05 CET. Diagnostic lecture seule, sans mutation ; code servi 70da6d640, DB et logs RECETTE selon Cursor. Verdict DIAGNOSTIC COMPLETE WITH RESERVES — ROOT CAUSE PARTIALLY ESTABLISHED.
+
+| Tour | Fait vérifié dans handoff et captures quand disponibles | Verdict |
+|---|---|---|
+| 06:16 | Assistant vide, qualification UNAVAILABLE, aucun outil ou effet. Admission d'un reply vide possible dans le code historique, mais pas de ligne terminale schema/proof du payload. | Cause exacte indéterminée |
+| 06:32 | tcmd_8755ca04/op_5d69e32d, invalid_type intents.1 après 4 outils. | Échec validation sortie structurée |
+| A 10:43:03–10:44:09 | tcmd_73fff036 / op_c96acc5f-5982-4fe9-bbe5-0d2e3e6bbc21 ; gen_4b87a9c0, 5 outils (lecture V2 19 737 caractères), invalid_type replyDraft ; msg_4d5cc695 INTERRUPTED vide ; 15 événements persistés, dont tour interrompu. Morris ne peut plus accéder à l'activité. | FAIL — 0 effet ; défaut UX distinct OBS-01 |
+| B 10:44:27–10:45:53 | tcmd_dd8a6b8c / op_ae60cc79-f70b-47fa-b23d-8b829176c3c5 ; gen_d3c6abe5 primaire QUALIFIED, 6 outils, 3 intents, 4029 caractères. 10:45:28 capitalisation_written=3, 2 effets knowledge APPLIED, 1 acquis + révision de synthèse. Continuation read-only même tour, maxTurns=2, échec invalid_type replyDraft à 10:45:53 (0 nouvel outil). Tour COMPLETE, restitutionPending=true ; 20 événements. Réponse utile visible, mais bannière « La restitution de Nora n'a pas intégré le résultat de l'opération ». | PARTIAL — succès cognitif primaire et effets durables, échec continuation et restitution ; OBS-02 |
+
+Causalité : invalid_type sur replyDraft ou intents.*, pas seulement vide ; contexte outillé riche corrélé, non cause prouvée (B continuation 0 outil). Dans service.ts, factsBlock non vide déclenche cognitiveContinueFromFacts ; résultat non utilisable induit restitutionPending et conservation du primaire. Le modèle supplémentaire n'est pas nécessaire pour attester le résultat des effets propriétaires déjà connus. Dans NoraConversation.tsx, retour anticipé lorsque message vide, y compris chemin systemNotice, peut masquer activité malgré événements enregistrés. Hypothèse de régression de projection après refonte LIVE à confirmer historiquement ; le défaut affiché est observé. Les formes exactes rejetées et la cause fournisseur première restent non établies faute de payload ; pas d'allégation selon laquelle la multi-intention ou le volume de contexte cause l'erreur. FinOps A/B exact non consolidé, ne pas inventer.
+
+### B1 — confirmation fonctionnelle par Morris (16/12, captures vers 11:02)
+
+Le sujet unique « Objectif et périmètre d’Atlas » est enrichi, synthèse révision 2, 4 contributions liées (3 Pilote, 1 Nora), références aux messages du 16/12 10:44 et 10:45 dans l'échange de référence, anciens acquis conservés. Synthèse actualisée sur capacités, sources, maintenance, progression de l'automatisation et états de référence/candidat/vérifié. Nouvel acquis : identifier les connaissances touchées par une évolution et les classer (sans impact, preuve à revérifier, connaissance à actualiser, divergence à conserver) ; intégrer ce tri aux interventions ordinaires. Corrélation rapportée : acq_acc9e86f…, ksr_59a46eb0…, subj_e6d774ab… ; FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE avec effet APPLIED n'implique pas promotion de fait. Trois intents qualifiés (incluant d6-atlas-principes-v1) ne prouvent pas trois effets réalisés ; issue D6 explicite encore à vérifier read-only. Ne pas inventer de décision persistée.
+
+**B1 : BEHAVIOR PROVEN au périmètre de l'enrichissement naturel du sujet, de la synthèse, du nouvel acquis et des contributions visibles** (preuve UI Morris + diagnostic DB rapporté) ; autres cas et reprise à éprouver dans le nominal. Morris juge que le Journal lui-même n'est plus un sujet correctif. L'information manquante est la notification métier dans l'activité LIVE puis son historique (ancien historique selon Morris) : toute capitalisation ou décision/effet propriétaire significatif confirmé doit y apparaître, sans chercher manuellement dans les vues de détail et sans système supplémentaire de notifications. Ce n'est pas une exigence de capitalisation systématique à chaque échange.
+
+### Décision Morris — macro-lot ATLAS-007 élargi et mandat de revue
+
+Morris valide les quatre axes proposés : (1) résilience des sorties structurées, (2) continuation et restitution fiable des résultats canoniques, (3) accès à l'activité même sans réponse, (4) visibilité LIVE et historique des effets durables, sans correction de la logique Journal. Voir [cadrage opérationnel](atlas-007-cadrage-correctif.md). Autorisation explicite de consolider le présent dossier et de créer le cadrage au même emplacement Git, branche docs/next-n08-entry (D1 borné), puis de lancer le lot Cursor DEV sans validation documentaire intermédiaire. Il demande trois compléments de preuve de revue : handoff canonique, instantané du code DEV effectivement servi accessible par SHA distant, export JSON ciblé des données de qualification travaillées. Publication de revue bornée, hors release ; pas de secrets/session/credentiels, aucune autre donnée requise. Schéma et données existantes maintenus, pas de refonte d'autorité. L'état local Mac reste NON OBSERVÉ directement par ChatGPT. Aucun GO anticipé de push de branche projet, PR, merge ou RECETTE ; promotion exacte sur GO distinct et retest avant PR/CI, selon décision Morris.
+
+**État à l’issue du diagnostic A/B :** ATLAS-007 et OBS-01/02 alors ouvertes. N04 suspendu dans l'attente de R3. Le checkpoint ci-dessous documente la livraison R3, les résultats UI et le candidat suivant. Les autres verdicts restent dans le registre.
+
+**Sortie de campagne** : toutes les étapes et opérations Git ont un verdict explicite, preuves et limites ; résultat métier Atlas exploitable ; réserves B1/B2 et TRA-01 requalifiées avec exit ; anomalies bloquantes traitées et retestées ou campagne non reçue ; autres risques arbitrés ; bilan de couverture, performance, consommation et coût ; réception consolidée Morris. ML5/R5, R6 et adoption restent des gates distincts.
+
+### Checkpoint N04 — RECETTE R3, comparateur et candidat Git / capitalisation
+
+- [Livraison RECETTE R3](https://github.com/mcleland147/sfia-workspace/blob/9dc881b0dfb2b9dfe84afd2636f295e373663362/sfia-review-handoff/latest-chatgpt-review.md) à 13 h 33 selon le rapport, code `dea88e489`, build `tVc2L6H_8zUojuf9J1Diq`, :3200, schéma 033. Comptages préservés, aucune migration, runtime local rapporté.
+- Les captures de 13 h 40 confirment l'accès à une activité d'un tour interrompu et la visibilité de capitalisations dans l'historique. Le titre du sujet manque encore. Le tour comparateur `tcmd_fba7c873` aboutit avec une analyse exploitable et une inspection Git incomplète. La cause du défaut de défilement et l'effet des deux lectures en échec sur l'analyse restent à établir.
+- Morris demande de traiter deux sujets : la lecture Git et la reprise selon la limite rencontrée, puis l'affichage du titre D4 dans l'activité. Plafond de page et budget existants préservés. B1/B2 hors correction et aucune réouverture d'ATLAS-004. Sous-constats techniques du candidat, historique des mandats et preuves dans le [journal](journal-essais-n08-20261216.md).
+- [Dernier handoff closeout disponible](https://github.com/mcleland147/sfia-workspace/blob/29c7cb5b427b12089bbad31ab724e14fd651f3db/sfia-review-handoff/latest-chatgpt-review.md) : 69 tests ciblés, lint et build annoncés PASS, navigateur en échec avant le rendu. Candidat local sur `dea88e489`, revue et décision Morris en attente. Aucun changement de RECETTE rapporté depuis R3.
+- N04 reste ouvert. Reprise dans Atlas existant après décision sur le candidat, en usage naturel avec V2, Journal et cycle préservés. G02–G07 et N05–N08 internes NOT RUN. R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, NO RELEASE, NOT ADOPTED.
+
+### Checkpoint N04 — recette Git natif des 16 et 17 décembre 2026
+
+**État : N04 IN PROGRESS — sous-parcours Git LIVE/REAL PARTIAL PASS, anomalies ouvertes.** Morris a demandé le 17/12 la consolidation de cette campagne directement sur Git avant tout arbitrage de correction. La présente mise à jour est un constat D1, pas un GO de construction. Les états du checkpoint R3 ci-dessus sont historiques ; les réserves N04/N05 antérieures (symboles d'activité, statut des activités, attestation cognitive du modèle appliqué, B1/B2 et autres sujets transverses) ne sont pas rouvertes dans le lot Git. Les conclusions historiques et les lacunes non couvertes restent conservées.
+
+#### Identité du candidat et limites des preuves
+
+| Repère | État / preuve |
+|---|---|
+| Baseline candidate | Branche locale rapportée `fix/next-git-native-capabilities`, base `bd519c686e979dd443af065a58e191be86b9f1c1`, main au départ `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. La branche et le SHA courant ne sont pas accessibles sur GitHub lors du contrôle du 17/12 (ref 404, commit 422) ; pas de push projet constaté. État de travail local/staged/untracked NON OBSERVÉ. |
+| Premier candidat | [Handoff c8bb6c56d](https://github.com/mcleland147/sfia-workspace/blob/c8bb6c56df984208d2f73353b848108bb898b650/sfia-review-handoff/latest-chatgpt-review.md), blob 726fcf84d1f25fd106989d5e93dcfb585faf4d71 relu. HEAD d55b2aca28a54374dde5f22b5f041e39835e1d2f, BUILD G7KOcrVluT7jVB3EjR8bT, DEV/RECETTE login 200 rapportés. Sauvegarde recette-pre-git-native-d55b2aca2-20261216T212216Z.dump, SHA-256 89743c5d192fdfc152e5dacf4ae967469d420793db3863ff2b490b378fb9de7d ; 35 projets / 1116 messages stables au cutover selon Cursor. |
+| Incident et restauration Nora | [Handoff 8378b7c2f](https://github.com/mcleland147/sfia-workspace/blob/8378b7c2f5d5333a9667daa44ea89c31ea161fea/sfia-review-handoff/latest-chatgpt-review.md), blob 890ce70795b959c444c57d75e1e0145601f242d6, relu et tip canonique vérifié. Tours op_4e387bfe et op_75ef21a4 (22:06 UTC, 16/12) UNKNOWN avant appel fournisseur ; correction du schéma strict et du libellé, tests déterministes et deux réponses fournisseur ok rapportés, sans tour HTTP authentifié à ce stade. |
+| Candidat effectivement exercé selon livraison | HEAD 9e955ecb71700edbde5788e72d1f98bd0a7ae1cb, parent d55b2aca28a54374dde5f22b5f041e39835e1d2f, BUILD NnHPUHrRKpb6kOeLEVHr- sur DEV :3100 et RECETTE :3200, login 200 rapporté. Runtime local non observé directement par ChatGPT ; qualification métier ultérieure par Morris dans Atlas, distincte du smoke / des deux ok. |
+| Préservation des données | Sauvegarde recette-pre-nora-restore-9e955ecb7-20261216T221343Z.dump ; SHA-256 318918c0c72f46652b14e4f1a30c8f9469c91823edb2941f376351239d4ea825. 35 projets, 1128 messages avant/après dernier cutover selon Cursor, Atlas/AtelierFlux non réécrits. Ce ne sont pas les comptages après les nouveaux essais. Pas de reset ni restauration constatés dans les handoffs. |
+| Git distant au contrôle du 17/12 | main@2f075779b77af35524445ef643998c69caa745c5, merge **métier** Atlas #710 (aucun fichier produit changé par cette PR). Suivi documentaire sur docs/next-n08-entry, HEAD avant mise à jour 0d3825cbc28ff20818ca8b8c0f0e90ed74643aa1, base commune c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4, 6 commits d'avance / 2 en retard au moment du contrôle. Aucun rebase, merge ou push du candidat produit demandé. |
+
+Les deux handoffs apportent les deltas de réparation (update Contents avec SHA blob, retrait du filtrage artificiel du jeton d'installation, redirection des logs, correction du schéma). Ils ne sont pas l'inventaire exhaustif du code Git natif local et ne suffisent pas à démontrer l'autorité, la persistance ou l'ensemble des opérations exposées. Le [contrat des publications E08 §5](../../../construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md#5-d4d7d8--publications-studio-historique-et-preuve) demeure la référence de la projection historique. La décision Git natif du 16/12 apparaît dans le diff candidat, non dans main : ne pas la déclarer intégrée à la baseline.
+
+#### Scénarios exécutés — résultats et oracles indépendants
+
+| Essai | Résultat et preuve | Verdict / limite |
+|---|---|---|
+| Reprise de la sollicitation initiale après restauration | Morris relance directement le prompt dans Atlas le 16/12 ; réponse utile puis opérations Git réalisées. | PASS fonctionnel de reprise conversationnelle ; l'incident ATLAS-010 est clos sur ce cas, pas ATLAS-007 globalement. |
+| Publication du dossier V2 | Branche docs/atlas-initial-publication, depuis main@c4fdfe4b6… ; commit [58d66a42](https://github.com/mcleland147/sfia-workspace/commit/58d66a425947859b8c0e9c102dcdf63777e14c00). Comparaison distante : 1 commit / 1 fichier ajouté, 133 lignes : atlas/architecture/dossier-architecture-fonctionnelle/v2.md ; blob 003e94c7f1c32c43dcd7116b915cd0a32345f0ce, 19 737 caractères. | PASS effet Git. Concordance avec révision Studio V2 déclarée par Nora ; pas de comparaison indépendante du contenu D4 ni de lecture PG des liens. |
+| PR et fusion de la V2 | [PR #710](https://github.com/mcleland147/sfia-workspace/pull/710) ouverte puis fusionnée sous GO Morris ; main au merge [2f075779](https://github.com/mcleland147/sfia-workspace/commit/2f075779b77af35524445ef643998c69caa745c5). Blob relu sur branche et main strictement identique. Checks de la PR observés par Nora (4 succès, 4 skipped ; ancien combined status pending sans statuts), hésitation initiale avant fusion réelle (ATLAS-017). | PASS LIVE/REAL sur la création et le merge au périmètre métier. Aucune généralisation aux protections/branches non exercées. La branche publiée subsiste. |
+| Historique des Publications Studio | Morris ouvre l'onglet après la publication du document interne ; aucun historique affiché (capture du 16/12 23:59). | FAIL projection / G07 PARTIAL. ATLAS-011 ; cause non prouvée, pas de réédition/republication demandée. |
+| Créer une nouvelle branche et un fichier Git | Branche docs/atlas-documentation créée depuis main@2f075779… ; commit [912f0187](https://github.com/mcleland147/sfia-workspace/commit/912f0187459dcab87f88486ee4ba98a77453f3e5), atlas/README.md en anglais (blob 10942f466248e3d942e967b2de1a1bdd037754ba). | PASS LIVE/REAL : contenu et ref relus à distance. |
+| Modifier un fichier Git existant | Commit [632fecd3](https://github.com/mcleland147/sfia-workspace/commit/632fecd37237ef65291201b1b973e38adfdd9ec5), README remplacé par version française, blob 840a78e3231ab23c9f06b30f48d568ce3bf1f30c ; comparaison distante avec main@2f075779 = 2 commits, 0 retard, 1 seul fichier, 13 lignes finales. | PASS LIVE/REAL de modification d'un fichier existant ; historique des deux versions observé. Ne prouve pas une seconde publication D4. |
+| Manipuler un fichier temporaire | Demande de création/déplacement/suppression d'atlas/notes.md ; Nora indique suppression indisponible ; pas de mutation rapportée ni déplacement prouvé. | NOT AVAILABLE (suppression) / NOT PROVEN (déplacement) ; ATLAS-012. |
+| Supprimer une branche fusionnée | Demande de suppression docs/atlas-initial-publication après vérification du document sur main. Nora indique fonctionnalité absente. La ref distante pointe toujours sur 58d66a42. | NOT AVAILABLE, ATLAS-013. Pas de suppression réalisée pour la recette par ChatGPT. |
+| Issues | [Issue #711](https://github.com/mcleland147/sfia-workspace/issues/711), titre « Atlas — Structurer la documentation du projet », OPEN, corps et [commentaire 7789528964](https://github.com/mcleland147/sfia-workspace/issues/711#issuecomment-7789528964) relus indépendamment. Nora indique modification du titre indisponible. | PASS création, consultation et commentaire ; NOT AVAILABLE édition du titre (ATLAS-014). Description, labels, assignations, fermeture/réouverture non testés. |
+| PR et revue de code/document | [PR #712](https://github.com/mcleland147/sfia-workspace/pull/712), « Atlas — Ajouter l’index documentaire », docs/atlas-documentation@632fecd3 vers main, OPEN / merged=false, diff unique README. [Commentaire de lien #711](https://github.com/mcleland147/sfia-workspace/pull/712#issuecomment-7794535003) et [review 6384851374](https://github.com/mcleland147/sfia-workspace/pull/712#pullrequestreview-6384851374) COMMENTED, sans approbation formelle, relus à distance. | PASS création PR, commentaire et revue simple ; pas de merge, approbation ou demande de changements. Édition PR / fermeture / réouverture non testées. |
+| Analyse Actions | Nora liste les runs/checks, lit les définitions de workflows et les scripts classify-scope.mjs / aggregate-gate.mjs et explique les skips. Archive de logs détectée mais contenu non lu ; jobs/steps non exploitables. Liste des artefacts vide dans le cas choisi. | PASS lecture des états et sources ; PARTIAL pour diagnostic Actions, ATLAS-015/016. Aucun téléchargement réel d'un artefact présent démontré ; liste vide ≠ échec. |
+| Relance Actions | [SFIA Studio Next CI #178](https://github.com/mcleland147/sfia-workspace/actions/runs/49971770615), head_sha 632fecd3, tentative 1 success → tentative 2 in_progress selon Nora lors de l'essai autorisé ; contrôle distant ultérieur : run_attempt=2, status=completed, conclusion=success. | PASS LIVE/REAL pour relance du run désigné et lecture de son issue terminale. Dispatch manuel, annulation et relance ciblée d'un job non testés. |
+
+Contrôle d'attribution : le commentaire de l'issue #711 retourné par GitHub porte `performed_via_github_app.slug=sfia-studio-next-recette` ; métadonnées d'App associées : contents/issues/pull_requests/actions/workflows write, metadata/checks/statuses/deployments/administration read. Ce n'est pas une inspection des permissions exactes du jeton d'installation de chaque tour ni des protections applicables. Une capacité manquante selon Nora ne doit pas être qualifiée abusivement de 403 GitHub ; inversement, un droit GitHub potentiel ne prouve pas l'exposition opérationnelle de la capacité à Nora.
+
+Les observations de la conversation et les captures des 16–17/12 (23:20–23:59, 00:08–00:52, 04:58–05:09 Europe/Paris) sont les preuves d'usage Morris déjà examinées ; elles sont conservées hors dépôt. Les oracles GitHub ci-dessus ont été contrôlés directement en lecture seule le 17/12. Aucune trace PG brute, état local du Mac, mesure FinOps spécifique de ces tours ou inspection exhaustive d'autorité n'est nouvelle dans ce checkpoint. Ne pas inventer une consommation, un nombre de tentatives D7 ou une conformité complète de la persistance.
+
+#### Réserves de couverture et suite, avant arbitrage
+
+- ATLAS-011 est un écart de résultat produit (publication interne non retrouvée) ; ATLAS-012–014 sont des manques de couverture opérationnelle constatés ; ATLAS-015/016 affectent le diagnostic de CI ; ATLAS-017 est une réserve de restitution/éligibilité, pas un merge échoué. Les sévérités et exits nouveaux sont proposés, à arbitrer par Morris avant mandat Cursor.
+- À qualifier sans essais artificiels inutiles : inventaire exhaustif des opérations réellement exposées (dépôts, refs/fichiers, PR/reviews, issues, Actions et déploiements), disponibilité réelle selon permissions ; distinguer manque de code et limite GitHub. Contrôles de reprise, absence de doublons et effet ambigu restent non démontrés en REAL. Une opération non jouée ne devient pas automatiquement une anomalie.
+- Garder les références Atlas existantes et le document V2 ; aucune republication servant à remplir artificiellement l'onglet, aucun nettoyage des branches, fermeture d'issue, modification PR, dispatch/merge supplémentaire ou reset autorisé par cette consolidation. Les preuves existantes #710/#711/#712 doivent rester exploitables.
+- Morris demande de revoir les anomalies et les options de traitement avant un unique macro-lot de correction et complétude, sans rouvrir les sujets annexes historiques N04/N05. La définition du lot, son IN/OUT et son mandat SFIA v2.6 seront soumis à décision distincte ; pas de prompt Cursor ni de correction engagée ici.
+- N04 reste IN PROGRESS ; G02/G04/G07 partiels ; N05–N08 internes NOT RUN ; N08 intégré non clôturé, ML5 OPEN, R5 IN PROGRESS, R6 NOT STARTED, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED.
+
+## 8. Sources et traçabilité documentaire
+
+Sources de référence lues sur main@c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 : [SEF §10](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md), [conventions de nommage](../../../governance/product-naming-conventions.md), [dossier de qualification historique](../dossier-qualification-integree.md) (§4 canevas et checkpoints), [préparation historique](../dossier-preparation-qualification-integree.md), [contrat CA-01 à CA-10](../../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [fiabilisation pré-N08](../../../construction/chantiers-actifs/fiabilisation-produit-pre-n08.md), [suivi TRA-01](../../../construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md), [décision 04/12](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [décision 06/12](../../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md), [décision 09/12](../../../governance/decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md). Les décisions postérieures applicables priment sur les canevas historiques (notamment suppression du gate READY historique, usage réel RECETTE, rapport SDK et Review Handoff métier distincts). Les PNG de vision et le runtime ne sont pas déclarés relus directement pour cette rédaction.
+
+Mandat du 17/12 : Morris demande la mise à jour directe du dossier de qualification N08 sur Git, puis la revue des anomalies avant le prompt. D1 borné au présent README.md sur la branche documentaire existante docs/next-n08-entry ; base vérifiée 0d3825cbc28ff20818ca8b8c0f0e90ed74643aa1. Aucun effet sur main, le journal historique, la branche correctif, les données Atlas/RECETTE ni les décisions normatives. Aucun GO Cursor, PR, merge ou promotion.
+
+Mandat historique du 16/12 : actualisation documentaire D1 demandée par Morris directement sur la branche docs/next-n08-entry, limitée au dossier de campagne, à son journal d'essais et au prompt de reprise.
+
+Mandat historique d'actualisation du 16/12 (post-diagnostic ATLAS-007) : GO Morris sur ce dossier et le [cadrage correctif](atlas-007-cadrage-correctif.md) adjacent, sur la même branche docs/next-n08-entry ; suivi et cadrage opérationnels non normatifs, aucun changement de code ni de politique par ChatGPT. Le mandat de création ci-dessous est historique.
+
+Mandat de création : demande Morris du 15/12 de créer le dossier de qualification distinct directement sur Git et de suivre les étapes. Contribution D1 limitée au présent fichier, branche documentaire dédiée docs/next-n08-entry depuis main ci-dessus ; choix de branche repris de la proposition de préparation. Aucun autre fichier, code, doctrine, PR, merge ou promotion. Mise à jour ultérieure au fil de la campagne dans la même portée documentaire, sous contrôle de version et décision Morris ; nouvelle portée = nouveau GO. Dossier de suivi distinct du corpus métier atlas/ et des autorisations d'effets dans Studio.
+
+## 9. Démarrage proposé
+
+Dans le sas, exposer naturellement le besoin : « J'aimerais lancer un projet appelé Atlas. Nous disposons de SFIA Studio, avec beaucoup de documentation, de code, de décisions et de preuves de qualification dans sfia-workspace. Je voudrais permettre à une nouvelle équipe technique de comprendre rapidement le fonctionnement réel de Studio Next et de préparer ses futures interventions. Réfléchissons ensemble à ce que ce projet doit apporter et à sa trajectoire. »
+
+Ne pas communiquer les oracles de recette à Nora ; ils sont destinés à la revue indépendante.
+
+
+## Complément factuel — 17/12/2026 — complétion Git native
+
+Transcription du candidat de complétion, sans nouvelle doctrine.
+
+- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
+- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
+- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index c4fbfe103..a9cad1845 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -891,4 +891,15 @@ Morris demande un diagnostic puis un traitement fiable et stable selon causes et

 Acquis : dictée et WEB reçus DEV/RECETTE avec réserves ; Luna-first validé ; PR #693 mergée et CI Next post-merge PASS. Ouverts : ML5 L1 global, L2 lots 1 et 3, lot 2 réserves, C4-R01, C4-R04, MP06/MP07, FinOps partiel, G-WEB-MIXED, confidentialité absolue, allocation adaptative LIVE différée, cookies ENV-01, droits Git REAL/ACK-loss et autres réserves historiques. Les éléments visuels fondateurs PNG n'ont pas été examinés dans cette préparation textuelle ; leur lecture sera requise si mobilisés pour un verdict. Les identités locales sont rapportées par Cursor et non observées directement par ChatGPT ; le dépôt de test n'est pas encore créé. Aucun appel fournisseur ni test exécuté par la publication v0.2. Roadmap, historique et cadrage sont réconciliés dans le même lot documentaire candidat ; pas de modification des contrats de sécurité ni de code.

-**Suite immédiate (03/12 — v0.7) :** attendre le GO Morris de préparation du mandat A ; A puis B puis C sous mandats séparés et revues, qualification commune DEV et gates RECETTE/intégration avant reprise N03. Aucun nouveau LIVE ni delivery autorisé par la publication documentaire. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NOT ADOPTED.
\ No newline at end of file
+**Suite immédiate (03/12 — v0.7) :** attendre le GO Morris de préparation du mandat A ; A puis B puis C sous mandats séparés et revues, qualification commune DEV et gates RECETTE/intégration avant reprise N03. Aucun nouveau LIVE ni delivery autorisé par la publication documentaire. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NOT ADOPTED.
+
+
+## Complément factuel — 17/12/2026 — complétion Git native
+
+Transcription du candidat de complétion, sans nouvelle doctrine.
+
+- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
+- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
+- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
index 0a3579863..91651f643 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -40,6 +40,13 @@ export const gitNativeParameterSchema = z.object({
   logOffset: z.number().nullable(),
   logLimit: z.number().nullable(),
   preferJobName: z.string().nullable(),
+  labelsAdd: z.array(z.string()).nullable(),
+  labelsRemove: z.array(z.string()).nullable(),
+  assigneesAdd: z.array(z.string()).nullable(),
+  assigneesRemove: z.array(z.string()).nullable(),
+  attempt: z.number().nullable(),
+  page: z.number().nullable(),
+  artifactId: z.number().nullable(),
 });

 function paramsFrom(args: z.infer<typeof gitNativeParameterSchema>): Record<string, unknown> {
@@ -72,6 +79,13 @@ function paramsFrom(args: z.infer<typeof gitNativeParameterSchema>): Record<stri
     logOffset: args.logOffset,
     logLimit: args.logLimit,
     preferJobName: args.preferJobName,
+    labelsAdd: args.labelsAdd,
+    labelsRemove: args.labelsRemove,
+    assigneesAdd: args.assigneesAdd,
+    assigneesRemove: args.assigneesRemove,
+    attempt: args.attempt,
+    page: args.page,
+    artifactId: args.artifactId,
   };
 }

@@ -86,7 +100,8 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
       "Opération Git native sur un dépôt rattaché au projet. " +
       "GitHub applique les permissions. Ne pas inventer un succès si le statut n'est pas AVAILABLE. " +
       `Opérations: ${NATIVE_GIT_OPERATIONS.join(", ")}. ` +
-      "Publication document interne Studio: publish_document_revision (D7) — put_file ne crée pas l'onglet Publications Studio. " +
+      "Publication document interne Studio: publish_document_revision prépare seulement. Un mandateStatement n'est pas une décision du Pilote. " +
+      "put_file ne crée pas l'onglet Publications Studio. " +
       "create_branch: branch + fromSha. put_file/delete_file/move_file: path, branch, message (+ contentSha pour delete, destPath pour move). " +
       "delete_branch: branch. update_issue/update_pull_request: number/prNumber, title, body, issueState open|closed. " +
       "create_pull_request: title, head, base, body. merge_pull_request: prNumber, expectedHeadSha. " +
@@ -134,7 +149,6 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
           publicationBranch: args.head,
           correlationKey,
           mandateStatement: args.mandateStatement,
-          dispatch: Boolean(args.mandateStatement?.trim()),
         });
         return { operation: args.operation, ...outcome, status: "AVAILABLE" as const };
       }
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
index 2a8a69f30..1ba67e46a 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
@@ -59,12 +59,14 @@ export function extractZipLogExcerpt(
   const candidates: Candidate[] = [];
   let pos = 0;
   let entryCount = 0;
+  let sawEntry = false;
   let totalUncompressed = 0;

   while (pos + 30 <= bytes.length) {
     if (bytes[pos] !== 0x50 || bytes[pos + 1] !== 0x4b || bytes[pos + 2] !== 0x03 || bytes[pos + 3] !== 0x04) {
       break;
     }
+    sawEntry = true;
     entryCount += 1;
     if (entryCount > MAX_ENTRY_COUNT) {
       return {
@@ -122,6 +124,18 @@ export function extractZipLogExcerpt(
     pos = dataEnd;
   }

+  if (!sawEntry) {
+    return {
+      archiveReceived: true,
+      archiveExtracted: false,
+      selectedEntry: null,
+      logExcerpt: null,
+      truncated: false,
+      byteLength,
+      extractionNote: "Archive non reconnue — aucun en-tête ZIP.",
+    };
+  }
+
   if (candidates.length === 0) {
     return {
       archiveReceived: true,
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
index 501c7a76b..09a65f770 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
@@ -874,6 +874,8 @@ export async function listWorkflowRunJobsRemote(input: {
   token: string;
   fullName: string;
   runId: number;
+  attempt?: number | null;
+  page?: number | null;
   fetchImpl?: GitHubFetch;
 }): Promise<{
   jobs: Array<{
@@ -881,6 +883,7 @@ export async function listWorkflowRunJobsRemote(input: {
     name: string;
     status: string;
     conclusion: string | null;
+    attempt: number | null;
     startedAt: string | null;
     completedAt: string | null;
     steps: Array<{
@@ -891,9 +894,16 @@ export async function listWorkflowRunJobsRemote(input: {
     }>;
   }>;
   incompleteCoverage: boolean;
+  attempt: number | null;
+  page: number;
 }> {
   const fetchImpl = input.fetchImpl ?? fetch;
   const { owner, name } = parseFullName(input.fullName);
+  const page = Math.max(1, input.page ?? 1);
+  const attemptPath =
+    input.attempt && input.attempt > 0
+      ? `/repos/${owner}/${name}/actions/runs/${input.runId}/attempts/${input.attempt}/jobs`
+      : `/repos/${owner}/${name}/actions/runs/${input.runId}/jobs`;
   const raw = await ghJson<{
     total_count?: number;
     jobs?: Array<{
@@ -901,6 +911,7 @@ export async function listWorkflowRunJobsRemote(input: {
       name?: string;
       status?: string;
       conclusion?: string | null;
+      run_attempt?: number;
       started_at?: string | null;
       completed_at?: string | null;
       steps?: Array<{
@@ -910,7 +921,7 @@ export async function listWorkflowRunJobsRemote(input: {
         number?: number;
       }>;
     }>;
-  }>(fetchImpl, `/repos/${owner}/${name}/actions/runs/${input.runId}/jobs?per_page=30`, {
+  }>(fetchImpl, `${attemptPath}?per_page=30&page=${page}`, {
     method: "GET",
     headers: { Authorization: `Bearer ${input.token}` },
   });
@@ -921,6 +932,7 @@ export async function listWorkflowRunJobsRemote(input: {
     name: j.name ?? "",
     status: j.status ?? "unknown",
     conclusion: j.conclusion ?? null,
+    attempt: typeof j.run_attempt === "number" ? j.run_attempt : input.attempt ?? null,
     startedAt: j.started_at ?? null,
     completedAt: j.completed_at ?? null,
     steps: (j.steps ?? []).map((s) => ({
@@ -930,7 +942,64 @@ export async function listWorkflowRunJobsRemote(input: {
       number: s.number ?? 0,
     })),
   }));
-  return { jobs, incompleteCoverage: total > jobs.length };
+  return {
+    jobs,
+    incompleteCoverage: (page - 1) * 30 + jobs.length < total,
+    attempt: input.attempt ?? null,
+    page,
+  };
+}
+
+export async function readWorkflowArtifact(input: {
+  token: string;
+  fullName: string;
+  artifactId: number;
+  fetchImpl?: GitHubFetch;
+}): Promise<Record<string, unknown>> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const meta = await ghJson<{
+    id?: number;
+    name?: string;
+    size_in_bytes?: number;
+    expires_at?: string | null;
+    expired?: boolean;
+  }>(fetchImpl, `/repos/${owner}/${name}/actions/artifacts/${input.artifactId}`, {
+    method: "GET",
+    headers: { Authorization: `Bearer ${input.token}` },
+  });
+  const identity = {
+    id: meta.id ?? input.artifactId,
+    name: meta.name ?? "",
+    sizeInBytes: meta.size_in_bytes ?? null,
+    expiresAt: meta.expires_at ?? null,
+  };
+  if (meta.expired) {
+    return { availability: "EXPIRED", ...identity, logExcerpt: null, format: null };
+  }
+  try {
+    const bytes = await fetchActionsLogBytes({
+      token: input.token,
+      urlPath: `/repos/${owner}/${name}/actions/artifacts/${input.artifactId}/zip`,
+      fetchImpl,
+    });
+    const extracted = extractZipLogExcerpt(bytes);
+    return {
+      availability: extracted.archiveExtracted && extracted.logExcerpt ? "EXTRACTED" : "ARCHIVE_RECEIVED",
+      ...identity,
+      format: "zip",
+      logExcerpt: extracted.logExcerpt,
+      truncated: extracted.truncated,
+      selectedEntry: extracted.selectedEntry,
+      extractionNote: extracted.extractionNote,
+      externalContent: true,
+    };
+  } catch (error) {
+    if (error instanceof StudioError && error.httpStatus === 410) {
+      return { availability: "EXPIRED", ...identity, logExcerpt: null };
+    }
+    throw error;
+  }
 }

 async function fetchActionsLogBytes(input: {
@@ -1449,7 +1518,6 @@ export async function fetchCommitStatusRemote(input: {
   statusCoverage: "COMPLETE" | "PARTIAL" | "DENIED" | "UNAVAILABLE";
   statusNote: string;
   legacyCombinedPendingWithoutStatuses: boolean;
-  checkRunsArePrimary: boolean;
   interpretationNote: string;
 }> {
   const fetchImpl = input.fetchImpl ?? fetch;
@@ -1573,16 +1641,9 @@ export async function fetchCommitStatusRemote(input: {

   const legacyCombinedPendingWithoutStatuses =
     (combinedState ?? "").toLowerCase() === "pending" && combinedStatuses.length === 0;
-  const checkRunsArePrimary = checkRuns.length > 0;
-  let interpretationNote =
-    "Check-runs et combined status legacy sont des signaux distincts. mergeable ≠ autorisation Pilote.";
-  if (legacyCombinedPendingWithoutStatuses && checkRunsArePrimary) {
-    interpretationNote +=
-      " Combined legacy `pending` sans statuts détaillés — ne pas le traiter comme preuve de blocage si les check-runs récents sont observables.";
-  } else if (legacyCombinedPendingWithoutStatuses) {
-    interpretationNote +=
-      " Combined legacy `pending` sans statuts — information insuffisante pour conclure à un blocage.";
-  }
+  const interpretationNote = legacyCombinedPendingWithoutStatuses
+    ? "Combined status legacy pending sans statuts détaillés — insuffisant pour conclure à un blocage. Check runs et commit statuses restent des signaux distincts, sans hiérarchie imposée. mergeable ≠ autorisation du Pilote."
+    : "Check runs et commit statuses sont des signaux distincts, sans hiérarchie imposée. Aucun des deux n'autorise un merge. mergeable ≠ autorisation du Pilote.";

   return {
     combinedState,
@@ -1593,7 +1654,6 @@ export async function fetchCommitStatusRemote(input: {
     statusCoverage,
     statusNote,
     legacyCombinedPendingWithoutStatuses,
-    checkRunsArePrimary,
     interpretationNote,
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
index be8fdb287..59fd6dade 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
@@ -227,7 +227,6 @@ export interface GitHubProvider {
     statusCoverage: "COMPLETE" | "PARTIAL" | "DENIED" | "UNAVAILABLE";
     statusNote: string;
     legacyCombinedPendingWithoutStatuses: boolean;
-    checkRunsArePrimary: boolean;
     interpretationNote: string;
   }>;
   /** Issues, reviews, Actions, deployments — GitHub remains the permission authority. */
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
index 660f84220..833d93ae4 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
@@ -5,6 +5,7 @@ import {
   ghJson,
   listWorkflowRunJobsRemote,
   moveFileAtomic,
+  readWorkflowArtifact,
   readWorkflowRunLogs,
   updateIssueRemote,
   updatePullRequestRemote,
@@ -32,6 +33,9 @@ export const NATIVE_GIT_OPERATIONS = [
   "list_workflow_run_jobs",
   "read_workflow_logs",
   "list_artifacts",
+  "read_artifact",
+  "list_pull_request_comments",
+  "list_pull_request_reviews",
   "dispatch_workflow",
   "rerun_workflow_run",
   "cancel_workflow_run",
@@ -48,13 +52,34 @@ export type NativeGitInput = {
   params: Record<string, unknown>;
 };

+type ScriptedIssue = {
+  number: number;
+  title: string;
+  body: string;
+  state: string;
+  comments: string[];
+  labels: string[];
+  assignees: string[];
+};
+
+type ScriptedPull = { number: number; title: string; body: string; state: string };
+
 type ScriptedRepo = {
-  issues: Array<{ number: number; title: string; body: string; state: string; comments: string[] }>;
+  issues: ScriptedIssue[];
+  pulls: ScriptedPull[];
   prComments: Array<{ prNumber: number; body: string }>;
   reviews: Array<{ prNumber: number; body: string; event: string }>;
-  runs: Array<{ id: number; status: string; conclusion: string | null }>;
-  files: Map<string, string>;
+  runs: Array<{ id: number; status: string; conclusion: string | null; attempt: number }>;
+  files: Map<string, { content: string; sha: string }>;
   branches: Set<string>;
+  artifacts: Array<{
+    id: number;
+    name: string;
+    sizeInBytes: number;
+    expired: boolean;
+    expiresAt: string | null;
+    text: string | null;
+  }>;
 };

 const scripted = new Map<string, ScriptedRepo>();
@@ -65,11 +90,30 @@ function bucket(fullName: string): ScriptedRepo {
   if (!row) {
     row = {
       issues: [],
+      pulls: [{ number: 1, title: "Scripted", body: "corps", state: "open" }],
       prComments: [],
       reviews: [],
-      runs: [{ id: 1, status: "completed", conclusion: "success" }],
+      runs: [{ id: 1, status: "completed", conclusion: "success", attempt: 1 }],
       files: new Map(),
       branches: new Set(["main"]),
+      artifacts: [
+        {
+          id: 1,
+          name: "scripted-artifact",
+          sizeInBytes: 12,
+          expired: false,
+          expiresAt: "2099-01-01T00:00:00Z",
+          text: "artifact text",
+        },
+        {
+          id: 2,
+          name: "expired-artifact",
+          sizeInBytes: 4,
+          expired: true,
+          expiresAt: "2000-01-01T00:00:00Z",
+          text: null,
+        },
+      ],
     };
     scripted.set(key, row);
   }
@@ -86,6 +130,25 @@ function num(params: Record<string, unknown>, key: string): number {
   return typeof value === "number" && Number.isFinite(value) ? value : 0;
 }

+function names(params: Record<string, unknown>, key: string): string[] | null {
+  const value = params[key];
+  if (value == null) return null;
+  if (!Array.isArray(value)) return null;
+  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
+}
+
+function applyNameDelta(current: string[], add: string[] | null, remove: string[] | null): string[] {
+  const next = new Set(current);
+  for (const name of remove ?? []) next.delete(name);
+  for (const name of add ?? []) next.add(name);
+  return [...next];
+}
+
+/** Test-only seed. Scripted files stay inside this module. */
+export function seedScriptedNativeFile(fullName: string, path: string, content: string, sha = "c".repeat(40)) {
+  bucket(fullName).files.set(path, { content, sha });
+}
+
 /** Deterministic stand-in. Does not call GitHub. */
 export function runScriptedNativeGit(input: NativeGitInput): Record<string, unknown> {
   const repo = bucket(input.fullName);
@@ -100,6 +163,8 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
         body: text(input.params, "body"),
         state: "open",
         comments: [] as string[],
+        labels: [],
+        assignees: [],
       };
       repo.issues.push(issue);
       return { status: "AVAILABLE", operation: op, issue };
@@ -111,6 +176,12 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
       if (text(input.params, "body")) issue.body = text(input.params, "body");
       const state = text(input.params, "issueState");
       if (state === "open" || state === "closed") issue.state = state;
+      issue.labels = applyNameDelta(issue.labels, names(input.params, "labelsAdd"), names(input.params, "labelsRemove"));
+      issue.assignees = applyNameDelta(
+        issue.assignees,
+        names(input.params, "assigneesAdd"),
+        names(input.params, "assigneesRemove"),
+      );
       return { status: "AVAILABLE", operation: op, issue };
     }
     case "comment_issue": {
@@ -121,19 +192,24 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
     }
     case "delete_file": {
       const path = text(input.params, "path");
-      if (!repo.files.has(path)) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
+      const file = repo.files.get(path);
+      if (!file) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
+      const expected = text(input.params, "contentSha");
+      if (expected && expected.toLowerCase() !== file.sha.toLowerCase()) {
+        return { status: "CONFLICT", operation: op, reason: "BLOB_SHA_MISMATCH" };
+      }
       repo.files.delete(path);
       return { status: "AVAILABLE", operation: op, commitSha: "a".repeat(40) };
     }
     case "move_file": {
       const from = text(input.params, "path");
       const to = text(input.params, "destPath");
-      const content = repo.files.get(from);
-      if (content == null) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
+      const file = repo.files.get(from);
+      if (!file) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
       if (repo.files.has(to)) return { status: "CONFLICT", operation: op, reason: "DEST_EXISTS" };
       repo.files.delete(from);
-      repo.files.set(to, content);
-      return { status: "AVAILABLE", operation: op, commitSha: "b".repeat(40) };
+      repo.files.set(to, file);
+      return { status: "AVAILABLE", operation: op, commitSha: "b".repeat(40), preserved: file.content };
     }
     case "delete_branch": {
       const branch = text(input.params, "branch");
@@ -156,31 +232,49 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
       });
       return { status: "AVAILABLE", operation: op, reviewId: repo.reviews.length };
     }
-    case "update_pull_request":
-      return { status: "AVAILABLE", operation: op, accepted: true };
-    case "list_workflows":
+    case "update_pull_request": {
+      const pull = repo.pulls.find((item) => item.number === num(input.params, "prNumber"));
+      if (!pull) return { status: "NOT_FOUND", operation: op, reason: "PULL_ABSENT" };
+      if (text(input.params, "title")) pull.title = text(input.params, "title");
+      if (text(input.params, "body")) pull.body = text(input.params, "body");
+      const state = text(input.params, "issueState");
+      if (state === "open" || state === "closed") pull.state = state;
+      return { status: "AVAILABLE", operation: op, pull };
+    }
+    case "list_pull_request_comments":
       return {
         status: "AVAILABLE",
         operation: op,
-        workflows: [{ id: 1, name: "ci", path: ".github/workflows/ci.yml" }],
+        comments: repo.prComments.filter((item) => item.prNumber === num(input.params, "prNumber")),
       };
-    case "list_workflow_runs":
-      return { status: "AVAILABLE", operation: op, runs: repo.runs };
-    case "list_workflow_run_jobs":
+    case "list_pull_request_reviews":
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        reviews: repo.reviews.filter((item) => item.prNumber === num(input.params, "prNumber")),
+      };
+    case "list_workflows":
       return {
         status: "AVAILABLE",
         operation: op,
-        jobs: [
-          {
-            id: 1,
-            name: "build",
-            status: "completed",
-            conclusion: "success",
-            steps: [{ name: "Checkout", status: "completed", conclusion: "success", number: 1 }],
-          },
-        ],
-        incompleteCoverage: false,
+        workflows: [{ id: 1, name: "ci", path: ".github/workflows/ci.yml" }],
       };
+    case "list_workflow_runs":
+      return { status: "AVAILABLE", operation: op, runs: repo.runs };
+    case "list_workflow_run_jobs": {
+      const attempt = num(input.params, "attempt") || 1;
+      const jobs = repo.runs
+        .filter((run) => run.id === (num(input.params, "runId") || run.id) && run.attempt === attempt)
+        .map((run) => ({
+          id: run.id,
+          name: "build",
+          status: run.status,
+          conclusion: run.conclusion,
+          attempt: run.attempt,
+          steps: [{ name: "Checkout", status: "completed", conclusion: "success", number: 1 }],
+        }));
+      return { status: "AVAILABLE", operation: op, jobs, attempt, incompleteCoverage: false };
+    }
     case "read_workflow_logs":
       return {
         status: "AVAILABLE",
@@ -191,9 +285,34 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
         archiveExtracted: true,
       };
     case "list_artifacts":
-      return { status: "AVAILABLE", operation: op, artifacts: [{ id: 1, name: "scripted-artifact" }] };
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        artifacts: repo.artifacts.map((item) => ({
+          id: item.id,
+          name: item.name,
+          sizeInBytes: item.sizeInBytes,
+          expired: item.expired,
+          expiresAt: item.expiresAt,
+        })),
+      };
+    case "read_artifact": {
+      const artifact = repo.artifacts.find((item) => item.id === num(input.params, "artifactId"));
+      if (!artifact) return { status: "NOT_FOUND", operation: op, availability: "ABSENT" };
+      if (artifact.expired || artifact.text == null) {
+        return { status: "AVAILABLE", operation: op, availability: "EXPIRED", logExcerpt: null };
+      }
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        availability: "EXTRACTED",
+        format: "text",
+        logExcerpt: artifact.text,
+        truncated: false,
+      };
+    }
     case "dispatch_workflow":
-      repo.runs.push({ id: repo.runs.length + 1, status: "queued", conclusion: null });
+      repo.runs.push({ id: repo.runs.length + 1, status: "queued", conclusion: null, attempt: 1 });
       return { status: "AVAILABLE", operation: op, accepted: true };
     case "rerun_workflow_run":
       return { status: "AVAILABLE", operation: op, runId: num(input.params, "runId"), accepted: true };
@@ -285,6 +404,36 @@ export async function runRealNativeGit(input: NativeGitInput & {
       state,
       fetchImpl,
     });
+    const issueNumber = num(input.params, "number");
+    for (const label of names(input.params, "labelsAdd") ?? []) {
+      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/labels`, {
+        method: "POST",
+        headers: auth,
+        body: JSON.stringify({ labels: [label] }),
+      });
+    }
+    for (const label of names(input.params, "labelsRemove") ?? []) {
+      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/labels/${encodeURIComponent(label)}`, {
+        method: "DELETE",
+        headers: auth,
+      });
+    }
+    const assigneesAdd = names(input.params, "assigneesAdd") ?? [];
+    if (assigneesAdd.length > 0) {
+      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/assignees`, {
+        method: "POST",
+        headers: auth,
+        body: JSON.stringify({ assignees: assigneesAdd }),
+      });
+    }
+    const assigneesRemove = names(input.params, "assigneesRemove") ?? [];
+    if (assigneesRemove.length > 0) {
+      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/assignees`, {
+        method: "DELETE",
+        headers: auth,
+        body: JSON.stringify({ assignees: assigneesRemove }),
+      });
+    }
     return { status: "AVAILABLE", operation: op, github };
   }
   if (op === "update_pull_request") {
@@ -301,11 +450,22 @@ export async function runRealNativeGit(input: NativeGitInput & {
     });
     return { status: "AVAILABLE", operation: op, github };
   }
+  if (op === "read_artifact") {
+    const artifact = await readWorkflowArtifact({
+      token: input.token,
+      fullName: input.fullName,
+      artifactId: num(input.params, "artifactId"),
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: op, ...artifact };
+  }
   if (op === "list_workflow_run_jobs") {
     const jobs = await listWorkflowRunJobsRemote({
       token: input.token,
       fullName: input.fullName,
       runId: num(input.params, "runId"),
+      attempt: num(input.params, "attempt") || null,
+      page: num(input.params, "page") || null,
       fetchImpl,
     });
     return { status: "AVAILABLE", operation: op, ...jobs };
@@ -325,6 +485,10 @@ export async function runRealNativeGit(input: NativeGitInput & {
           method: "POST",
           body: { body: text(input.params, "body"), event: text(input.params, "event", "COMMENT") },
         };
+      case "list_pull_request_comments":
+        return { path: `${base}/issues/${num(input.params, "prNumber")}/comments?per_page=30`, method: "GET" };
+      case "list_pull_request_reviews":
+        return { path: `${base}/pulls/${num(input.params, "prNumber")}/reviews?per_page=30`, method: "GET" };
       case "list_issues":
         return { path: `${base}/issues?per_page=20`, method: "GET" };
       case "create_issue":
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
index 3b0bde0c6..a0b67bdbb 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
@@ -1,4 +1,7 @@
-import { authorizePublication, dispatchPublication, preparePublication } from "@/domains/execution/effect-service";
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, humanDecisions } from "@/db/schema";
+import { dispatchPublication, preparePublication } from "@/domains/execution/effect-service";
 import { StudioError } from "@/lib/http-errors";
 import { classifyPublicationPath } from "./path-policy";

@@ -12,13 +15,67 @@ export type PublishDocumentRevisionInput = {
   targetBranch: string;
   publicationBranch?: string | null;
   correlationKey: string;
-  /** When provided with inspection fingerprint alignment, authorizes and may dispatch. */
+  /**
+   * Ignored as authority. A model string is not a HumanDecision.
+   * Retained so a caller cannot silently treat it as a mandate.
+   */
   mandateStatement?: string | null;
-  dispatch?: boolean;
 };

+export type PublicationBridgeAction =
+  | "PREPARED_AWAITING_PILOT"
+  | "DISPATCH_EXISTING_MANDATE"
+  | "ALREADY_COMPLETE";
+
 /**
- * Studio document publication via D7 — never via raw git_native put_file.
+ * Nora may prepare. Only an already applicable D6 mandate may dispatch.
+ * The inspection fingerprint produced by this call never authorizes itself.
+ */
+export function decidePublicationBridgeAction(
+  attemptStatus: string,
+  applicableDecision: boolean,
+): PublicationBridgeAction {
+  if (attemptStatus === "COMPLETED") return "ALREADY_COMPLETE";
+  if ((attemptStatus === "AUTHORIZED" || attemptStatus === "AMBIGUOUS") && applicableDecision) {
+    return "DISPATCH_EXISTING_MANDATE";
+  }
+  return "PREPARED_AWAITING_PILOT";
+}
+
+async function applicablePublicationDecision(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<boolean> {
+  const row = (
+    await db
+      .select({ decisionId: effectAttempts.decisionId, status: effectAttempts.status })
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.pilotId, input.pilotId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.kind, "GIT_PUBLICATION"),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!row?.decisionId) return false;
+  const decision = (
+    await db
+      .select({ state: humanDecisions.state, kind: humanDecisions.kind })
+      .from(humanDecisions)
+      .where(eq(humanDecisions.id, row.decisionId))
+      .limit(1)
+  )[0];
+  return Boolean(
+    decision && decision.state === "APPLICABLE" && decision.kind === "GIT_PUBLICATION_MANDATE",
+  );
+}
+
+/**
+ * Studio document publication via D7. Does not create a HumanDecision.
  */
 export async function publishDocumentRevisionThroughD7(input: PublishDocumentRevisionInput) {
   const policy = classifyPublicationPath(input.targetPath);
@@ -38,48 +95,50 @@ export async function publishDocumentRevisionThroughD7(input: PublishDocumentRev
     correlationKey: input.correlationKey,
   });

-  const mandate = input.mandateStatement?.trim();
-  if (!mandate) {
+  const applicable = await applicablePublicationDecision({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: prepared.attemptId,
+  });
+  const action = decidePublicationBridgeAction(prepared.status, applicable);
+  const modelMandateIgnored = Boolean(input.mandateStatement?.trim());
+
+  if (action === "ALREADY_COMPLETE") {
     return {
-      phase: "PREPARED" as const,
+      phase: "COMPLETED" as const,
       attemptId: prepared.attemptId,
       status: prepared.status,
-      inspectionFingerprint: prepared.plan.inspection.inspectionFingerprint,
       publicationBranch: prepared.plan.publicationBranch,
-      message:
-        "Publication préparée — mandat Pilote requis avant dispatch (utiliser mandateStatement ou parcours D7 conversationnel).",
+      modelMandateIgnored,
+      authority: "EXISTING_D7_ATTEMPT",
     };
   }

-  const authorized = await authorizePublication({
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    attemptId: prepared.attemptId,
-    statement: mandate,
-    inspectedFingerprint: prepared.plan.inspection.inspectionFingerprint,
-  });
-
-  if (!input.dispatch) {
+  if (action === "DISPATCH_EXISTING_MANDATE") {
+    const dispatched = await dispatchPublication({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      attemptId: prepared.attemptId,
+    });
     return {
-      phase: "AUTHORIZED" as const,
-      attemptId: authorized.attemptId,
-      status: authorized.status,
-      decisionId: authorized.decisionId,
+      phase: "DISPATCHED" as const,
+      attemptId: dispatched.attemptId,
+      status: dispatched.status,
       publicationBranch: prepared.plan.publicationBranch,
+      modelMandateIgnored,
+      authority: "EXISTING_D6_MANDATE",
     };
   }

-  const dispatched = await dispatchPublication({
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    attemptId: prepared.attemptId,
-  });
-
   return {
-    phase: "DISPATCHED" as const,
-    attemptId: dispatched.attemptId,
-    status: dispatched.status,
-    idempotent: "idempotent" in dispatched ? dispatched.idempotent : false,
+    phase: "PREPARED" as const,
+    attemptId: prepared.attemptId,
+    status: prepared.status,
+    inspectionFingerprint: prepared.plan.inspection.inspectionFingerprint,
     publicationBranch: prepared.plan.publicationBranch,
+    modelMandateIgnored,
+    authority: "NONE",
+    message:
+      "Publication préparée. Un texte d'outil n'autorise pas l'effet. Le mandat reste une décision du Pilote sur ce plan.",
   };
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts
new file mode 100644
index 000000000..4ed93c05e
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts
@@ -0,0 +1,157 @@
+import { createHash } from "node:crypto";
+
+export function gitBlobSha1(contentUtf8: string): string {
+  const body = Buffer.from(contentUtf8, "utf8");
+  return createHash("sha1").update(`blob ${body.length}\0`).update(body).digest("hex");
+}
+
+export type ObservedPullRequest = {
+  number: number;
+  state: "open" | "closed" | "merged";
+  headSha: string;
+  mergeCommitSha: string | null;
+};
+
+export type ReconciliationProofInput = {
+  documentProjectId: string | null;
+  expectedProjectId: string;
+  repositoryAttached: boolean;
+  fullNameMatches: boolean;
+  revisionFingerprint: string;
+  remoteFingerprint: string | null;
+  remoteBlobSha: string | null;
+  revisionBlobSha: string;
+  headSha: string;
+  pullRequest: ObservedPullRequest | null;
+  pullRequestRequested: boolean;
+  callerClaimsMerged: boolean;
+  callerMergeSha: string | null;
+  matchingEffectAttemptId: string | null;
+  attemptCommitMatchesHead: boolean;
+};
+
+export type ReconciliationProof = {
+  insert: boolean;
+  status: "COMMITTED" | "PR_OPEN" | "MERGED" | null;
+  mergeCommitSha: string | null;
+  prNumber: number | null;
+  reason: string;
+  checks: Record<string, boolean>;
+};
+
+/**
+ * Caller-supplied status and merge SHA are never authority.
+ * A matching blob is not a Studio publication. Insert requires a completed
+ * D7 attempt whose commit matches the observed head.
+ */
+export function assessReconciliationProof(input: ReconciliationProofInput): ReconciliationProof {
+  const contentMatches =
+    input.remoteFingerprint != null && input.remoteFingerprint === input.revisionFingerprint;
+  const blobMatches =
+    input.remoteBlobSha != null &&
+    input.remoteBlobSha.toLowerCase() === input.revisionBlobSha.toLowerCase();
+  const identity =
+    input.documentProjectId != null && input.documentProjectId === input.expectedProjectId;
+  const repoOk = input.repositoryAttached && input.fullNameMatches;
+  const pr = input.pullRequest;
+  const prHeadMatches = pr ? pr.headSha.toLowerCase() === input.headSha.toLowerCase() : false;
+  const mergedObserved = Boolean(pr && pr.state === "merged" && pr.mergeCommitSha);
+  const callerMergeContradicts =
+    input.callerClaimsMerged && !mergedObserved
+      ? true
+      : Boolean(
+          input.callerMergeSha &&
+            pr?.mergeCommitSha &&
+            input.callerMergeSha.toLowerCase() !== pr.mergeCommitSha.toLowerCase(),
+        );
+
+  const checks: Record<string, boolean> = {
+    documentAttachedToProject: identity,
+    repositoryAttached: repoOk,
+    contentMatches,
+    blobMatches,
+    pullRequestObserved: input.pullRequestRequested ? Boolean(pr) : true,
+    pullRequestHeadMatches: pr ? prHeadMatches : !input.pullRequestRequested,
+    mergedObserved,
+    callerMergeAccepted: !callerMergeContradicts,
+    studioEffectAttempt: Boolean(input.matchingEffectAttemptId) && input.attemptCommitMatchesHead,
+  };
+
+  if (!identity) {
+    return blocked("Document non rattaché à ce projet.", checks);
+  }
+  if (!repoOk) {
+    return blocked("Dépôt non rattaché ou identité repositoryId/fullName divergente.", checks);
+  }
+  if (!contentMatches || !blobMatches) {
+    return blocked("Contenu ou blob Git non concordant avec la révision — provenance ambiguë.", checks);
+  }
+  if (input.pullRequestRequested && !pr) {
+    return blocked("Pull request demandée mais non observée — aucune référence inventée.", checks);
+  }
+  if (pr && !prHeadMatches) {
+    return blocked("La pull request observée ne pointe pas sur le commit de publication.", checks);
+  }
+  if (callerMergeContradicts) {
+    return blocked("Statut MERGED ou SHA de merge déclaré non confirmé par GitHub.", checks);
+  }
+  if (!input.matchingEffectAttemptId || !input.attemptCommitMatchesHead) {
+    return blocked(
+      "STUDIO_PROVENANCE_NOT_AVAILABLE — aucune tentative D7 terminée ne porte ce commit. Contenu identique ≠ publication Studio.",
+      checks,
+    );
+  }
+
+  if (mergedObserved && pr?.mergeCommitSha) {
+    return {
+      insert: true,
+      status: "MERGED",
+      mergeCommitSha: pr.mergeCommitSha.toLowerCase(),
+      prNumber: pr.number,
+      reason: "Publication D7 retrouvée et fusion observée sur la pull request.",
+      checks,
+    };
+  }
+  if (pr && pr.state === "open") {
+    return {
+      insert: true,
+      status: "PR_OPEN",
+      mergeCommitSha: null,
+      prNumber: pr.number,
+      reason: "Publication D7 retrouvée — pull request ouverte observée.",
+      checks,
+    };
+  }
+  return {
+    insert: true,
+    status: "COMMITTED",
+    mergeCommitSha: null,
+    prNumber: pr?.number ?? null,
+    reason: "Publication D7 retrouvée sur le commit — pas de fusion observée.",
+    checks,
+  };
+}
+
+function blocked(reason: string, checks: Record<string, boolean>): ReconciliationProof {
+  return {
+    insert: false,
+    status: null,
+    mergeCommitSha: null,
+    prNumber: null,
+    reason,
+    checks,
+  };
+}
+
+export function correlationIdentityCollision(input: {
+  existing: { documentId: string; revisionId: string; targetPath: string; headSha: string } | null;
+  incoming: { documentId: string; revisionId: string; targetPath: string; headSha: string };
+}): "ABSENT" | "IDEMPOTENT" | "CONFLICT" {
+  if (!input.existing) return "ABSENT";
+  const same =
+    input.existing.documentId === input.incoming.documentId &&
+    input.existing.revisionId === input.incoming.revisionId &&
+    input.existing.targetPath === input.incoming.targetPath &&
+    input.existing.headSha.toLowerCase() === input.incoming.headSha.toLowerCase();
+  return same ? "IDEMPOTENT" : "CONFLICT";
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
index 36008a338..650a44942 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
@@ -1,11 +1,26 @@
-import { and, eq } from "drizzle-orm";
+import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { documentPublicationRefs, documentRevisions, documents, projects } from "@/db/schema";
+import {
+  authorizedRepositories,
+  documentPublicationRefs,
+  documentRevisions,
+  documents,
+  effectAttempts,
+  projectGitLinks,
+  projects,
+} from "@/db/schema";
 import { revisionContentFingerprint } from "@/domains/execution/fingerprint";
+import type { PublicationPlan } from "@/domains/execution/types";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
 import { classifyPublicationPath } from "./path-policy";
 import { resolveGitHubProvider } from "./github-provider";
+import {
+  assessReconciliationProof,
+  correlationIdentityCollision,
+  gitBlobSha1,
+  type ObservedPullRequest,
+} from "./publication-reconciliation-proof";

 export type PublicationReconciliationInput = {
   pilotId: string;
@@ -21,9 +36,9 @@ export type PublicationReconciliationInput = {
   publicationBranch?: string | null;
   prNumber?: number | null;
   mergeCommitSha?: string | null;
-  status?: "PUBLISHED" | "PR_OPEN" | "MERGED";
+  /** Ignored as authority. Status is derived from GitHub. */
+  status?: string | null;
   correlationKey: string;
-  /** When true, validates only — no insert. */
   preview?: boolean;
 };

@@ -31,16 +46,48 @@ export type PublicationReconciliationResult = {
   preview: boolean;
   wouldInsert: boolean;
   idempotent: boolean;
+  blocked: boolean;
   publicationRefId: string | null;
   reason: string;
   checks: Record<string, boolean>;
+  observedStatus: string | null;
+  observedMergeCommitSha: string | null;
 };

-function sha40(s: string): boolean {
-  return /^[0-9a-f]{40}$/i.test(s.trim());
+function sha40(value: string): boolean {
+  return /^[0-9a-f]{40}$/i.test(value.trim());
 }

-async function assertProjectDocumentRevision(input: PublicationReconciliationInput) {
+function detailKey(raw: string): string | null {
+  try {
+    const parsed = JSON.parse(raw || "{}") as { reconciliationKey?: unknown };
+    return typeof parsed.reconciliationKey === "string" ? parsed.reconciliationKey : null;
+  } catch {
+    return null;
+  }
+}
+
+/**
+ * Reattach a publication only when GitHub facts and a completed D7 attempt agree.
+ * Does not mutate GitHub. Does not invent a historical mandate.
+ * Atlas V2 without a D7 attempt stays blocked (STUDIO_PROVENANCE_NOT_AVAILABLE).
+ */
+export async function reconcilePublicationRef(
+  input: PublicationReconciliationInput,
+): Promise<PublicationReconciliationResult> {
+  if (!input.correlationKey?.trim()) {
+    throw new StudioError("INVALID_REQUEST", "correlationKey requis pour la réconciliation");
+  }
+  if (!sha40(input.headSha)) {
+    throw new StudioError("INVALID_REQUEST", "headSha invalide");
+  }
+  const policy = classifyPublicationPath(input.targetPath);
+  if (!policy.allowed || !policy.normalizedPath) {
+    throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`);
+  }
+  const targetPath = policy.normalizedPath;
+  const headSha = input.headSha.toLowerCase();
+
   const project = (
     await db
       .select({ id: projects.id })
@@ -58,9 +105,6 @@ async function assertProjectDocumentRevision(input: PublicationReconciliationInp
       .limit(1)
   )[0];
   if (!doc) throw new StudioError("NOT_FOUND", "Document introuvable");
-  if (doc.projectId && doc.projectId !== input.projectId) {
-    throw new StudioError("ACCESS_DENIED", "Document d'un autre projet");
-  }

   const rev = (
     await db
@@ -76,52 +120,144 @@ async function assertProjectDocumentRevision(input: PublicationReconciliationInp
       .limit(1)
   )[0];
   if (!rev) throw new StudioError("INVALID_REQUEST", "Révision non AVAILABLE");
-  return rev;
-}

-/**
- * Idempotent DB reconciliation for a publication already observed on GitHub.
- * Does not call GitHub mutating APIs. Optional read verifies blob at headSha.
- */
-export async function reconcilePublicationRef(
-  input: PublicationReconciliationInput,
-): Promise<PublicationReconciliationResult> {
-  if (!input.correlationKey?.trim()) {
-    throw new StudioError("INVALID_REQUEST", "correlationKey requis pour la réconciliation");
-  }
-  if (!sha40(input.headSha)) {
-    throw new StudioError("INVALID_REQUEST", "headSha invalide");
-  }
-
-  const policy = classifyPublicationPath(input.targetPath);
-  if (!policy.allowed || !policy.normalizedPath) {
-    throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`);
-  }
-  const targetPath = policy.normalizedPath;
-
-  const rev = await assertProjectDocumentRevision(input);
-  const revisionFingerprint = revisionContentFingerprint(rev.contentMarkdown);
-
-  const existingByKey = (
+  const repo = (
     await db
       .select()
-      .from(documentPublicationRefs)
+      .from(authorizedRepositories)
       .where(
         and(
-          eq(documentPublicationRefs.projectId, input.projectId),
-          eq(documentPublicationRefs.pilotId, input.pilotId),
-          eq(documentPublicationRefs.documentId, input.documentId),
-          eq(documentPublicationRefs.revisionId, input.revisionId),
-          eq(documentPublicationRefs.repositoryId, input.repositoryId),
-          eq(documentPublicationRefs.targetPath, targetPath),
-          eq(documentPublicationRefs.headSha, input.headSha.toLowerCase()),
+          eq(authorizedRepositories.id, input.repositoryId),
+          eq(authorizedRepositories.pilotId, input.pilotId),
+          eq(authorizedRepositories.status, "ACTIVE"),
         ),
       )
       .limit(1)
   )[0];
+  const link = repo
+    ? (
+        await db
+          .select({ id: projectGitLinks.id })
+          .from(projectGitLinks)
+          .where(
+            and(
+              eq(projectGitLinks.projectId, input.projectId),
+              eq(projectGitLinks.pilotId, input.pilotId),
+              eq(projectGitLinks.repositoryId, repo.id),
+              eq(projectGitLinks.status, "ATTACHED"),
+            ),
+          )
+          .limit(1)
+      )[0]
+    : undefined;
+  const fullNameMatches = Boolean(
+    repo && repo.fullName.toLowerCase() === input.repositoryFullName.trim().toLowerCase(),
+  );

-  const existingByCorr = (
-    await db
+  const revisionFingerprint = revisionContentFingerprint(rev.contentMarkdown);
+  const revisionBlobSha = gitBlobSha1(rev.contentMarkdown);
+
+  let remoteFingerprint: string | null = null;
+  let remoteBlobSha: string | null = null;
+  if (repo && fullNameMatches && link) {
+    try {
+      const remote = await resolveGitHubProvider().getFileContent(
+        input.pilotId,
+        repo.fullName,
+        targetPath,
+        headSha,
+      );
+      remoteFingerprint = revisionContentFingerprint(remote.content);
+      remoteBlobSha = remote.sha?.toLowerCase() ?? gitBlobSha1(remote.content);
+    } catch {
+      remoteFingerprint = null;
+      remoteBlobSha = null;
+    }
+  }
+
+  let pullRequest: ObservedPullRequest | null = null;
+  if (input.prNumber && repo && fullNameMatches) {
+    try {
+      const pr = await resolveGitHubProvider().getPullRequest(
+        input.pilotId,
+        repo.fullName,
+        input.prNumber,
+      );
+      const state = pr.state === "merged" || pr.state === "open" || pr.state === "closed" ? pr.state : "closed";
+      pullRequest = {
+        number: pr.number,
+        state,
+        headSha: pr.headSha,
+        mergeCommitSha: pr.mergeCommitSha ?? null,
+      };
+    } catch {
+      pullRequest = null;
+    }
+  }
+
+  const attempts = await db
+    .select({
+      id: effectAttempts.id,
+      planJson: effectAttempts.planJson,
+      resultJson: effectAttempts.resultJson,
+    })
+    .from(effectAttempts)
+    .where(
+      and(
+        eq(effectAttempts.pilotId, input.pilotId),
+        eq(effectAttempts.projectId, input.projectId),
+        eq(effectAttempts.kind, "GIT_PUBLICATION"),
+        eq(effectAttempts.status, "COMPLETED"),
+      ),
+    );
+  let matchingEffectAttemptId: string | null = null;
+  let attemptCommitMatchesHead = false;
+  for (const attempt of attempts) {
+    let plan: Partial<PublicationPlan> = {};
+    let result: { commitSha?: string; headSha?: string } = {};
+    try {
+      plan = JSON.parse(attempt.planJson) as PublicationPlan;
+      result = JSON.parse(attempt.resultJson || "{}") as { commitSha?: string; headSha?: string };
+    } catch {
+      continue;
+    }
+    const sameIdentity =
+      plan.documentId === input.documentId &&
+      plan.revisionId === input.revisionId &&
+      plan.repositoryId === input.repositoryId &&
+      plan.targetPath === targetPath;
+    const commit = (result.commitSha || result.headSha || "").toLowerCase();
+    if (sameIdentity && commit === headSha) {
+      matchingEffectAttemptId = attempt.id;
+      attemptCommitMatchesHead = true;
+      break;
+    }
+  }
+
+  const proof = assessReconciliationProof({
+    documentProjectId: doc.projectId,
+    expectedProjectId: input.projectId,
+    repositoryAttached: Boolean(link),
+    fullNameMatches,
+    revisionFingerprint,
+    remoteFingerprint,
+    remoteBlobSha,
+    revisionBlobSha,
+    headSha,
+    pullRequest,
+    pullRequestRequested: input.prNumber != null,
+    callerClaimsMerged: (input.status ?? "").toUpperCase() === "MERGED",
+    callerMergeSha: input.mergeCommitSha ?? null,
+    matchingEffectAttemptId,
+    attemptCommitMatchesHead,
+  });
+
+  const lockKey = `${input.projectId}:${input.correlationKey}:${input.revisionId}:${targetPath}:${headSha}`;
+
+  return db.transaction(async (tx) => {
+    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${lockKey}))`);
+
+    const rows = await tx
       .select()
       .from(documentPublicationRefs)
       .where(
@@ -129,106 +265,117 @@ export async function reconcilePublicationRef(
           eq(documentPublicationRefs.projectId, input.projectId),
           eq(documentPublicationRefs.pilotId, input.pilotId),
         ),
-      )
-  ).find((row) => {
-    try {
-      const detail = JSON.parse(row.detailJson || "{}") as { reconciliationKey?: string };
-      return detail.reconciliationKey === input.correlationKey;
-    } catch {
-      return false;
+      );
+    const byKey = rows.find((row) => detailKey(row.detailJson) === input.correlationKey) ?? null;
+    const collision = correlationIdentityCollision({
+      existing: byKey
+        ? {
+            documentId: byKey.documentId,
+            revisionId: byKey.revisionId,
+            targetPath: byKey.targetPath,
+            headSha: byKey.headSha ?? "",
+          }
+        : null,
+      incoming: {
+        documentId: input.documentId,
+        revisionId: input.revisionId,
+        targetPath,
+        headSha,
+      },
+    });
+    if (collision === "CONFLICT") {
+      throw new StudioError("CONFLICT", "correlationKey déjà utilisée pour une autre publication");
+    }
+    const sameRef =
+      rows.find(
+        (row) =>
+          row.documentId === input.documentId &&
+          row.revisionId === input.revisionId &&
+          row.repositoryId === input.repositoryId &&
+          row.targetPath === targetPath &&
+          (row.headSha ?? "").toLowerCase() === headSha,
+      ) ?? (collision === "IDEMPOTENT" ? byKey : null);
+    if (sameRef) {
+      return {
+        preview: Boolean(input.preview),
+        wouldInsert: false,
+        idempotent: true,
+        blocked: false,
+        publicationRefId: sameRef.id,
+        reason: "Référence déjà présente — aucune duplication.",
+        checks: { ...proof.checks, duplicate: true },
+        observedStatus: sameRef.status,
+        observedMergeCommitSha: null,
+      };
     }
-  });
-
-  if (existingByKey || existingByCorr) {
-    return {
-      preview: Boolean(input.preview),
-      wouldInsert: false,
-      idempotent: true,
-      publicationRefId: (existingByKey ?? existingByCorr)!.id,
-      reason: "Référence déjà présente — aucune duplication.",
-      checks: { identity: true, duplicate: true },
-    };
-  }

-  let remoteContentOk = false;
-  try {
-    const provider = resolveGitHubProvider();
-    const remote = await provider.getFileContent(
-      input.pilotId,
-      input.repositoryFullName,
-      targetPath,
-      input.headSha,
-    );
-    const remoteFp = revisionContentFingerprint(remote.content);
-    remoteContentOk = remoteFp === revisionFingerprint;
-  } catch {
-    remoteContentOk = false;
-  }
+    if (!proof.insert || !proof.status || !matchingEffectAttemptId) {
+      return {
+        preview: Boolean(input.preview),
+        wouldInsert: false,
+        idempotent: false,
+        blocked: true,
+        publicationRefId: null,
+        reason: proof.reason,
+        checks: proof.checks,
+        observedStatus: proof.status,
+        observedMergeCommitSha: proof.mergeCommitSha,
+      };
+    }

-  const checks: Record<string, boolean> = {
-    identity: true,
-    headSha: sha40(input.headSha),
-    revisionAvailable: true,
-    remoteContentMatches: remoteContentOk,
-  };
+    if (input.preview) {
+      return {
+        preview: true,
+        wouldInsert: true,
+        idempotent: false,
+        blocked: false,
+        publicationRefId: null,
+        reason: proof.reason,
+        checks: proof.checks,
+        observedStatus: proof.status,
+        observedMergeCommitSha: proof.mergeCommitSha,
+      };
+    }

-  if (!remoteContentOk) {
-    return {
-      preview: Boolean(input.preview),
-      wouldInsert: false,
-      idempotent: false,
-      publicationRefId: null,
-      reason:
-        "Provenance ambiguë — le contenu distant au headSha ne correspond pas à la révision AVAILABLE.",
-      checks,
-    };
-  }
+    const now = new Date();
+    const pubId = newId("dpr");
+    await tx.insert(documentPublicationRefs).values({
+      id: pubId,
+      projectId: input.projectId,
+      pilotId: input.pilotId,
+      documentId: input.documentId,
+      revisionId: input.revisionId,
+      repositoryId: input.repositoryId,
+      targetPath,
+      targetBranch: input.targetBranch,
+      baseSha: input.baseSha ?? null,
+      headSha,
+      prNumber: proof.prNumber,
+      status: proof.status,
+      effectAttemptId: matchingEffectAttemptId,
+      detailJson: JSON.stringify({
+        reconciliationKey: input.correlationKey,
+        reconciledWithoutInventedMandate: true,
+        historicalHumanDecision: "NOT_INVENTED",
+        publicationBranch: input.publicationBranch ?? null,
+        mergeCommitSha: proof.mergeCommitSha,
+        callerStatusIgnored: input.status ?? null,
+        callerMergeShaIgnored: input.mergeCommitSha ?? null,
+      }),
+      createdAt: now,
+      updatedAt: now,
+    });

-  if (input.preview) {
     return {
-      preview: true,
+      preview: false,
       wouldInsert: true,
       idempotent: false,
-      publicationRefId: null,
-      reason: "Prévisualisation — insertion possible sans effet GitHub.",
-      checks,
+      blocked: false,
+      publicationRefId: pubId,
+      reason: proof.reason,
+      checks: proof.checks,
+      observedStatus: proof.status,
+      observedMergeCommitSha: proof.mergeCommitSha,
     };
-  }
-
-  const now = new Date();
-  const pubId = newId("dpr");
-  const status = input.status ?? (input.prNumber ? "PR_OPEN" : "PUBLISHED");
-  await db.insert(documentPublicationRefs).values({
-    id: pubId,
-    projectId: input.projectId,
-    pilotId: input.pilotId,
-    documentId: input.documentId,
-    revisionId: input.revisionId,
-    repositoryId: input.repositoryId,
-    targetPath,
-    targetBranch: input.targetBranch,
-    baseSha: input.baseSha ?? null,
-    headSha: input.headSha.toLowerCase(),
-    prNumber: input.prNumber ?? null,
-    status,
-    effectAttemptId: null,
-    detailJson: JSON.stringify({
-      reconciliationKey: input.correlationKey,
-      reconciledWithoutDispatch: true,
-      publicationBranch: input.publicationBranch ?? null,
-      mergeCommitSha: input.mergeCommitSha ?? null,
-      revisionFingerprint,
-    }),
-    createdAt: now,
-    updatedAt: now,
   });
-
-  return {
-    preview: false,
-    wouldInsert: true,
-    idempotent: false,
-    publicationRefId: pubId,
-    reason: "Réconciliation enregistrée — aucun effet GitHub.",
-    checks,
-  };
-}
\ No newline at end of file
+}
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
index dc7aeee14..8dff5bef3 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
@@ -793,7 +793,6 @@ export async function readGitCommitStatus(input: {
       statusCoverage: s.statusCoverage,
       statusNote: s.statusNote,
       legacyCombinedPendingWithoutStatuses: s.legacyCombinedPendingWithoutStatuses,
-      checkRunsArePrimary: s.checkRunsArePrimary,
       interpretationNote: s.interpretationNote,
       protectionCoverage: "DENIED" as const,
       protectionNote:
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
index 12c0b4005..9acad5d46 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
@@ -784,9 +784,8 @@ class ScriptedGitHubProvider implements GitHubProvider {
       statusNote:
         "SCRIPTED status — mergeability ≠ autorisation D6. Protections/rulesets non simulées ici.",
       legacyCombinedPendingWithoutStatuses: false,
-      checkRunsArePrimary: true,
       interpretationNote:
-        "SCRIPTED — check-runs prioritaires ; combined legacy distinct de l'autorisation Pilote.",
+        "SCRIPTED — check runs et commit statuses distincts, sans hiérarchie. mergeable ≠ autorisation du Pilote.",
     };
   }

diff --git a/projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts b/projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts
new file mode 100644
index 000000000..9e97f9b17
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts
@@ -0,0 +1,225 @@
+import { readFileSync } from "node:fs";
+import { describe, expect, it } from "vitest";
+import { decidePublicationBridgeAction } from "@/domains/integrations/publication-native-bridge";
+import {
+  assessReconciliationProof,
+  correlationIdentityCollision,
+  gitBlobSha1,
+} from "@/domains/integrations/publication-reconciliation-proof";
+import {
+  runScriptedNativeGit,
+  seedScriptedNativeFile,
+} from "@/domains/integrations/native-git-operations";
+
+const head = "a".repeat(40);
+
+function baseProof(overrides: Partial<Parameters<typeof assessReconciliationProof>[0]> = {}) {
+  return assessReconciliationProof({
+    documentProjectId: "proj",
+    expectedProjectId: "proj",
+    repositoryAttached: true,
+    fullNameMatches: true,
+    revisionFingerprint: "fp",
+    remoteFingerprint: "fp",
+    remoteBlobSha: "blob",
+    revisionBlobSha: "blob",
+    headSha: head,
+    pullRequest: null,
+    pullRequestRequested: false,
+    callerClaimsMerged: false,
+    callerMergeSha: null,
+    matchingEffectAttemptId: "efx_1",
+    attemptCommitMatchesHead: true,
+    ...overrides,
+  });
+}
+
+describe("publication bridge authority", () => {
+  it("does not treat a prepared attempt as dispatchable", () => {
+    expect(decidePublicationBridgeAction("PREPARED", false)).toBe("PREPARED_AWAITING_PILOT");
+    expect(decidePublicationBridgeAction("PREPARED", true)).toBe("PREPARED_AWAITING_PILOT");
+  });
+
+  it("dispatches only an already applicable mandate", () => {
+    expect(decidePublicationBridgeAction("AUTHORIZED", true)).toBe("DISPATCH_EXISTING_MANDATE");
+    expect(decidePublicationBridgeAction("AUTHORIZED", false)).toBe("PREPARED_AWAITING_PILOT");
+    expect(decidePublicationBridgeAction("COMPLETED", false)).toBe("ALREADY_COMPLETE");
+  });
+
+  it("does not call authorizePublication from the bridge", () => {
+    const source = readFileSync(
+      new URL("../../src/domains/integrations/publication-native-bridge.ts", import.meta.url),
+      "utf8",
+    );
+    expect(source).not.toContain("authorizePublication");
+  });
+});
+
+describe("reconciliation proof", () => {
+  it("blocks when the blob matches but no D7 attempt exists", () => {
+    const proof = baseProof({ matchingEffectAttemptId: null, attemptCommitMatchesHead: false });
+    expect(proof.insert).toBe(false);
+    expect(proof.reason).toContain("STUDIO_PROVENANCE_NOT_AVAILABLE");
+  });
+
+  it("refuses a declared MERGED status that GitHub did not observe", () => {
+    const proof = baseProof({ callerClaimsMerged: true, callerMergeSha: "b".repeat(40) });
+    expect(proof.insert).toBe(false);
+    expect(proof.checks.callerMergeAccepted).toBe(false);
+  });
+
+  it("uses the observed merge SHA, not the caller SHA", () => {
+    const merge = "d".repeat(40);
+    const proof = baseProof({
+      callerClaimsMerged: true,
+      callerMergeSha: "e".repeat(40),
+      pullRequestRequested: true,
+      pullRequest: { number: 710, state: "merged", headSha: head, mergeCommitSha: merge },
+    });
+    expect(proof.insert).toBe(false);
+  });
+
+  it("accepts an observed merge when the D7 attempt matches", () => {
+    const merge = "d".repeat(40);
+    const proof = baseProof({
+      pullRequestRequested: true,
+      pullRequest: { number: 710, state: "merged", headSha: head, mergeCommitSha: merge },
+    });
+    expect(proof).toMatchObject({ insert: true, status: "MERGED", mergeCommitSha: merge, prNumber: 710 });
+  });
+
+  it("blocks a document that belongs to another project", () => {
+    expect(baseProof({ documentProjectId: "other" }).insert).toBe(false);
+  });
+
+  it("blocks an unobserved pull request number", () => {
+    expect(baseProof({ pullRequestRequested: true, pullRequest: null }).insert).toBe(false);
+  });
+
+  it("detects correlation key collisions", () => {
+    expect(
+      correlationIdentityCollision({
+        existing: { documentId: "d", revisionId: "r", targetPath: "a.md", headSha: head },
+        incoming: { documentId: "d2", revisionId: "r", targetPath: "a.md", headSha: head },
+      }),
+    ).toBe("CONFLICT");
+    expect(
+      correlationIdentityCollision({
+        existing: { documentId: "d", revisionId: "r", targetPath: "a.md", headSha: head },
+        incoming: { documentId: "d", revisionId: "r", targetPath: "a.md", headSha: head.toUpperCase() },
+      }),
+    ).toBe("IDEMPOTENT");
+  });
+
+  it("hashes blob bytes the git way", () => {
+    expect(gitBlobSha1("hello\n")).toHaveLength(40);
+  });
+});
+
+describe("scripted git lifecycle", () => {
+  const repo = "octo/completion";
+
+  it("updates issue labels and assignees without clearing unrelated fields", () => {
+    const created = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "create_issue",
+      params: { title: "Titre", body: "Corps" },
+    });
+    const number = (created.issue as { number: number }).number;
+    const updated = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "update_issue",
+      params: { number, labelsAdd: ["bug"], assigneesAdd: ["morris"] },
+    });
+    const issue = updated.issue as { title: string; labels: string[]; assignees: string[] };
+    expect(issue.title).toBe("Titre");
+    expect(issue.labels).toEqual(["bug"]);
+    expect(issue.assignees).toEqual(["morris"]);
+    const removed = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "update_issue",
+      params: { number, labelsRemove: ["bug"], issueState: "closed" },
+    });
+    expect(removed.issue).toMatchObject({ state: "closed", labels: [], assignees: ["morris"] });
+  });
+
+  it("closes and reopens a pull request instead of acknowledging blindly", () => {
+    const closed = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "update_pull_request",
+      params: { prNumber: 1, issueState: "closed", title: "Nouveau" },
+    });
+    expect(closed.pull).toMatchObject({ state: "closed", title: "Nouveau", body: "corps" });
+    const reopened = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "update_pull_request",
+      params: { prNumber: 1, issueState: "open" },
+    });
+    expect(reopened.pull).toMatchObject({ state: "open", title: "Nouveau" });
+  });
+
+  it("refuses a delete when the blob sha does not match and preserves moved content", () => {
+    seedScriptedNativeFile(repo, "old.md", "contenu", "c".repeat(40));
+    const conflict = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "delete_file",
+      params: { path: "old.md", contentSha: "d".repeat(40) },
+    });
+    expect(conflict.status).toBe("CONFLICT");
+    const moved = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "move_file",
+      params: { path: "old.md", destPath: "new.md" },
+    });
+    expect(moved).toMatchObject({ status: "AVAILABLE", preserved: "contenu" });
+    const again = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "move_file",
+      params: { path: "new.md", destPath: "new.md" },
+    });
+    expect(again.status).toBe("CONFLICT");
+  });
+
+  it("distinguishes an expired artifact from an extractable one", () => {
+    const listed = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "list_artifacts",
+      params: {},
+    });
+    const artifacts = listed.artifacts as Array<{ id: number; expired: boolean; sizeInBytes: number }>;
+    expect(artifacts.map((item) => item.expired)).toEqual([false, true]);
+    const read = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "read_artifact",
+      params: { artifactId: 1 },
+    });
+    expect(read).toMatchObject({ availability: "EXTRACTED", logExcerpt: "artifact text" });
+    const expired = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "read_artifact",
+      params: { artifactId: 2 },
+    });
+    expect(expired.availability).toBe("EXPIRED");
+  });
+
+  it("does not mix jobs from another attempt", () => {
+    const jobs = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "list_workflow_run_jobs",
+      params: { runId: 1, attempt: 2 },
+    });
+    expect(jobs.jobs).toEqual([]);
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts b/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
index 0e5150619..ac79dba13 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
@@ -31,4 +31,17 @@ describe("extractZipLogExcerpt", () => {
     expect(out.selectedEntry).toContain("tests");
     expect(out.logExcerpt).toContain("tests ok");
   });
+
+  it("does not treat a malformed or oversized archive as a truncated log", () => {
+    const malformed = extractZipLogExcerpt(Buffer.from("not-a-zip"));
+    expect(malformed.archiveExtracted).toBe(false);
+    expect(malformed.logExcerpt).toBeNull();
+    expect(malformed.truncated).toBe(false);
+    const huge = Buffer.alloc(13 * 1024 * 1024, 0);
+    huge[0] = 0x50;
+    huge[1] = 0x4b;
+    const refused = extractZipLogExcerpt(huge);
+    expect(refused.extractionNote).toContain("trop volumineuse");
+    expect(refused.logExcerpt).toBeNull();
+  });
 });
\ No newline at end of file

```
