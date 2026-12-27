# Review Pack FULL — ML5 Macro-lot D — consolidation finale et livraison RECETTE conditionnelle

Date : 2026-12-27 16:25 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT D — CONSOLIDATION FINALE ET LIVRAISON RECETTE CONDITIONNELLE
Profil : Critical
Typologie : EVOL correctif
Cycle principal : C08 — Delivery / implémentation
Cycles supports : C09 — QA / validation ; C12 — Observabilité / RUN readiness
Processus : SFIA v2.6
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Review pack réinitialisé au début du cycle : oui

Instruction ChatGPT : consulter depuis Git la branche sfia/review-handoff et sfia-review-handoff/latest-chatgpt-review.md avant toute synthèse à Morris.

## 1. Objectif et périmètre

Finaliser le macro-lot D après revue indépendante du candidat DEV, corriger les écarts FinOps et de chronologie démontrés, qualifier autorité Git et ATLAS-011, livrer un candidat immuable en DEV et RECETTE. La livraison RECETTE ne vaut pas réception Morris.

## 2. Git Truth

Initial :
- worktree `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d`
- branche `fix/next-ml5-consolidation-d`
- HEAD `1513328c186912b95a5c2e398d7e33a9cac8a89e` aligné distant
- base `origin/main` `0f37383901a3e3298a56352542a6638045aff842`
- arbre web `37eee54018f8e775f28bce7432fd986392b239d6`
- handoff d'entrée `40999db7f89802502719ffa6e235c30e6d29afb5` blob `5b9d59d3e428738b3a1985a049ea23474fb2f338`
- `.tmp-sfia-review/` non tracké
- worktree principal `sfia-workspace` non modifié

Final :
- HEAD documentaire `c776fbb283b4f07bed119564f816cf25817de192`
- SHA de construction `f54069d3219b964d2f01ad076233e7938bd06f7d`
- arbre web `6e747679a8d13a580749dde7219417c583fdbf22`
- distant candidate = HEAD local
- main distant inchangé `0f37383901a3e3298a56352542a6638045aff842`

Commits du cycle :
```
c776fbb28 docs(next): record the ML5 D final RECETTE delivery identities
d1b97dbc4 docs(next): record the ML5 D final consolidation candidate
f54069d32 fix(next): keep contradicted FinOps measures and current Git denials honest
```

Diff stat :
```
 .../observabilite-et-finops/suivi-construction.md  |   6 +-
 .../construction/delivery-history.md               |   6 +-
 .../ml5-d-final-delivery-manifest-20261227.md      |  23 +++
 projects/sfia-studio-next/governance/roadmap.md    |   6 +-
 .../campagne-atlas/README.md                       |   6 +-
 .../dossier-qualification-integree.md              |   6 +-
 .../conversation/investigation-continuation.ts     |  62 ++++++-
 .../domains/conversation/investigation-state.ts    |   6 +
 .../src/domains/conversation/usage-accounting.ts   |  44 ++++-
 .../publication-reconciliation-service.ts          |  25 ++-
 .../ml5-c-usage-model-correlation.pg.test.ts       | 107 ++++++++++++
 .../ml5-d-publication-reconciliation.pg.test.ts    | 186 +++++++++++++++++++++
 .../unit/consultation-evidence-integration.test.ts | 157 +++++++++++++++++
 13 files changed, 605 insertions(+), 35 deletions(-)
```

## 3. Sources Git lues

Méthode v2.6 : routing guide, template d'exécution, operating model, guardrails, validation checklist, carte des quinze cycles.
Gouvernance Next : SEF, roadmap, naming, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`.
Décisions : 2026-12-05, 2026-12-06, 2026-12-12, 2026-12-16 dont arbitrages 17/12.
Handoff d'entrée relu. Code : usage-accounting, investigation-state/continuation, publication-reconciliation-*.

## 4. ENV-01

DEV initial :3100 build `eJDU7pqlRSxIlu1eTZB0G`, base `sfia_next_dev` :5433.
RECETTE initiale :3200 build `7Anxz_EngMLVzJUbbUM6Z`, base `sfia_next_recette_ml4` :5434, worktree `sfia-wt-recette-8b7e8df73`.
CI :5436 `sfia_studio_next_ci`, schéma 033.
STABLE NOT AVAILABLE.
Aucun secret dans ce pack.

## 5. Reproductions avant correction

FinOps, candidat initial, PostgreSQL e2e :
- agrégat 30/1, détails connus 20/4, une entrée malformée : contribution additive sortie = 1. Écart confirmé.
- agrégat entrée 10, détails connus 20 : contribution additive entrée = 10. Écart confirmé.
- agrégat fiable 30/6, détails incomplets, cache 0 et raisonnement 0 attestés, modèle gpt-6-luna : contribution 30/6 conservée, mais `cost_coverage=KNOWN`. Écart confirmé.
Premier maillon : `aggregateDimensionReliable` ne traitait une dimension comme non fiable que si absente ou si `outputTokens=0` contredit. `estimateCostUsd` classait KNOWN dès que modèle et nombres étaient présents, sans tenir compte de `PER_REQUEST_USAGE_INCOMPLETE`.

Chronologie :
- `laterSuccessfulGitRead` utilisait l'index du tableau.
- REF_UNRESOLVED puis ACCESS_DENIED sur la même identité : notes concaténées, continuation affichait « pas une révocation du dépôt ». Écart confirmé.

## 6. Corrections

FinOps : fiabilité dimension par dimension ; si détails connus > agrégat, la dimension d'agrégat est contradictoire ; la contribution retient le minimum connu des détails, couverture PARTIAL, sans somme naïve ni remplacement d'un agrégat fiable 30/6 par 20/4. Estimation calculable d'une couverture incomplète reste PARTIAL.

Chronologie : `lastNotes` de la dernière observation ; plus d'ordre de tableau ; un ACCESS_DENIED courant n'est plus masqué par d'anciennes notes REF_UNRESOLVED. Pas de migration.

Autorité : la réconciliation passe par `resolvePilotGitRepository` (ACTIVE, intégration CONNECTED, installation courante). ATTACHED n'est pas rétabli.

## 7. Tests après correction

- PG FinOps ciblés PASS, y compris 30/1→sortie connue ≥4, entrée 10→≥20, estimation partielle ≠ KNOWN, agrégat 30/6 conservé.
- Chronologie A–E et notes concaténées PASS.
- Réconciliation PR fusionnée PG : HEAD publication accepté en preview ; merge SHA comme headSha refusé ; merge SHA appelant incorrect refusé ; dépôt REMOVED refusé ; autre Pilote refusé ; rejeu idempotent du cas historique simple PASS.
- C4/C5/C6/C18 et suites D ciblées PASS.
- CI `npm run ci:qualify` : 37/37, schéma 033, build production PASS, 2/2 navigateur, LOCAL_CI_QUALIFICATION_COMPLETE.
- Unitaires hors CI : 14 FAIL / 2214 PASS / 2228. Identiques au candidat initial. `ml5-a6-finops-read-attribution` : oracle source obsolète (`aggregateEstimatedCost(billableRows)`). `ml5-c24-d8-safety` : critère D8 historique hors lot. Non bloquants pour cette livraison.
- Playwright ATLAS-007 sur build production isolé :3101 : le projet se charge ; FAIL ensuite, fixture intercepte `/api/preparations/*/messages` alors que le fil projet n'emprunte pas cette route. Réserve harnais, pas une régression D.
- Cookie DEV→RECETTE : 401. Inverse RECETTE authentifiée : NOT PROVEN (login DEV RECETTE 403, pas de détournement d'auth).
- AMBIGUOUS / priorSend : 12/12 PASS. ATLAS-018 non rejouée.

## 8. LIVE DEV

Projet `proj_cedeb9f9-4dc5-46a3-82ef-cb5f058623f8`.
Tour `tcmd_22c24c09-9de7-471f-a8f9-af8e1939da31` COMPLETE.
Génération `gen_cd690a50-3137-4143-b1f9-2bd6e4809ba5`.
Travail `cgw_bd9a378a-bbb3-41e9-82f3-3f5284b046ea`.
Modèle appliqué attesté `gpt-6-luna`.
Contributions : 20103/188 cache 0 raisonnement 79 KNOWN ; 20772/537 cache 20100 raisonnement 313 KNOWN.
Réponse Nora : relecture des acquis, aucune investigation Git. Statut UI `openai-agents-sdk-live · COMPLETE`.
Activité rechargeable observée.
SHA source `f54069d3219b964d2f01ad076233e7938bd06f7d`, build `tthNxCqGj_cb5ZeIvFIK0`.

## 9. Autorité Git REAL

Session DEV courante : dépôt `mcleland147/chantiers360` `access=withdrawn`, lecture 403 « Intégration non connectée ». L'intégration de ce Pilote est `REQUIRES_REAUTH`. Le retrait REMOVED n'est donc pas isolé sur la frontière REAL. Preuve déterministe REMOVED conservée. Aucune permission GitHub modifiée. ATTACHED non utilisé comme gate.

## 10. ATLAS-011

REAL BOUNDARY PROVEN en lecture :
- PR 710 merged, head `58d66a425947859b8c0e9c102dcdf63777e14c00`, merge `2f075779b77af35524445ef643998c69caa745c5`
- blob GitHub aux deux refs `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`
- révision RECETTE `drev_7dbb41b3-2115-4023-b1f3-2bc1df3bbba9` même blob
- 0 `document_publication_refs` V2
- aucune décision `GIT_PUBLICATION_HISTORICAL_ATTACH` Atlas
Aucune écriture RECETTE. ATLAS-011 OPEN.

Paramètres du futur arbitrage Morris : projet `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f`, document `doc_ec206292-ec13-40cd-800e-7517f9cff065`, révision `drev_7dbb41b3-2115-4023-b1f3-2bc1df3bbba9`, chemin `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`, headSha de publication `58d66a425947859b8c0e9c102dcdf63777e14c00`, prNumber 710, merge observé `2f075779b77af35524445ef643998c69caa745c5`. Décision Pilote encore requise.

## 11. Livraison DEV et RECETTE

DEV :3100 worktree D, build `tthNxCqGj_cb5ZeIvFIK0`, login 200, cursor=LIVE github=REAL.
RECETTE :3200 worktree `/Users/morris/Projects/sfia-wt-recette-f54069d32`, HEAD `c776fbb283b4f07bed119564f816cf25817de192`, arbre web `6e747679a8d13a580749dde7219417c583fdbf22`, build `N89uatYhPfyfysTE5FbWT`, lane RECETTE, cursor=LIVE github=REAL, schéma 033, login 200, login DEV 403.
Sauvegarde `recette-pre-ml5-d-final-20261227T151923Z.dump` SHA-256 `3a42421ee28c74f220562e558e9b60cd1f95cf25839a6d83b01847f90610a2b1`, TOC 404.
Compteurs avant/après : 35 / 623 / 3896 / 6 / 32 / 132.
Rollback : `sfia-wt-recette-8b7e8df73` build `7Anxz_EngMLVzJUbbUM6Z`.
Smoke authentifié RECETTE : NOT RUN.
Aucun appel Nora LIVE Cursor en RECETTE.

## 12. Réserves

| Réserve | Propriétaire | Conséquence | Sortie |
| --- | --- | --- | --- |
| ATLAS-011 OPEN | Morris | V2 non rattachée dans le registre | GO d'écriture + décision Pilote + preuve |
| D1 REAL REMOVED sous intégration CONNECTED | Morris / ops | 403 actuel = intégration non connectée | Preuve REAL isolée sans changer les droits GitHub |
| ATLAS-007 harnais | QA | Historique sans bulle non rejoué jusqu'au bout | Fixture alignée sur la route projet |
| 14 unitaires hors CI | historique | Hors gate CI | Requalification individuelle hors D |
| Isolation cookies inverse | ENV-01 | Session RECETTE→DEV non prouvée | Profils séparés jusqu'à isolation technique |
| Smoke authentifié RECETTE | Morris | Login interactif requis | Recette Morris |

## 13. Matrice

| Sujet | Écart | Cause | Correction | Test | Preuve | Résultat | Limite | Décision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FinOps sortie contradictoire | 1 masquait 4 | fiabilité = présence / zéro | dimension contradictoire | PG 30/1 vs 20/4 | DETERMINISTIC | PASS | pas un incident fournisseur LIVE | réception D |
| FinOps entrée contradictoire | 10 masquait 20 | même | même | PG | DETERMINISTIC | PASS | idem | réception D |
| Estimation partielle | KNOWN | estimate ignore limites | PARTIAL si couverture incomplète | PG cache 0 attesté | DETERMINISTIC | PASS | LIVE nominal KNOWN si agrégat complet | réception D |
| Chronologie ACCESS_DENIED | notes concaténées | lastNotes absent | lastNotes + dernière tentative | unit | DETERMINISTIC | PASS | observations historiques sans lastNotes : repli prudent | réception D |
| ATLAS-011 PR fusionnée | HEAD vs merge | comparaison headSha | HEAD publication distinct | PG + GitHub lecture | DET + REAL lecture | qualifié | écriture RECETTE non faite | GO écriture |
| Autorité REMOVED REAL | 403 intégration | session REQUIRES_REAUTH | aucune | REAL lecture | limite documentée | NOT PROVEN isolé | droits GitHub inchangés | réception D |

## 14. Scénarios RECETTE Morris

1. Ouvrir RECETTE :3200, vérifier login et un projet existant, sans créer d'effet Git.
2. Consulter Consommation d'un travail déjà présent : contributions additives, DETAIL non sommées, couverture honnête.
3. Reprendre un fil Nora existant et vérifier que l'historique d'activité se recharge.
4. Sources Git : un dépôt retiré reste visible en historique et refuse la lecture courante.
5. ATLAS-011 : constater l'absence de publication V2 et l'absence de décision ; ne pas régulariser sans GO d'écriture.

## 15. Fichier créé

### projects/sfia-studio-next/exploitation/manifestes/ml5-d-final-delivery-manifest-20261227.md

```
# Manifeste ENV-01 — ML5 D consolidation finale — 2026-12-27

`delivery_id`: ML5-D-FINAL-CONSOLIDATION-20261227

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `f54069d3219b964d2f01ad076233e7938bd06f7d` | idem |
| `web_tree` | `6e747679a8d13a580749dde7219417c583fdbf22` | idem |
| `build_id` | `tthNxCqGj_cb5ZeIvFIK0` | `N89uatYhPfyfysTE5FbWT` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d` | `/Users/morris/Projects/sfia-wt-recette-f54069d32` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Modes | cursor=LIVE github=REAL | cursor=LIVE github=REAL |
| Version | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-d-final-20261227T151923Z.dump`
SHA-256 : `3a42421ee28c74f220562e558e9b60cd1f95cf25839a6d83b01847f90610a2b1`
Rollback runtime : worktree `sfia-wt-recette-8b7e8df73`, SHA `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, build `7Anxz_EngMLVzJUbbUM6Z`.
Compteurs avant/après : 35 projets / 623 tours / 3896 FinOps / 6 pubrefs / 32 attempts / 132 documents.
Smoke authentifié RECETTE : NOT RUN. Aucun appel Nora LIVE Cursor en RECETTE.
ATLAS-011 OPEN. MACRO-LOT D NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```

## 16. Diffs complets

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 81565cf8a..054bfe1e4 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -1,6 +1,10 @@
 # TRA-01 — Suivi de construction

-## Checkpoint ML5 D — candidat DEV — 27/12/2026
+## Checkpoint ML5 D — consolidation finale — 27/12/2026
+
+Writer : un agrégat positif inférieur aux détails connus (ex. 30/1 contre 20/4) ne sous-représente plus la consommation additive. Une estimation calculable avec détails incomplets ou `PER_REQUEST_USAGE_INCOMPLETE` reste PARTIAL, même si cache et raisonnement sont attestés. Agrégat fiable 30/6 conservé. Pas de second ledger ni de réécriture d’historique. NO RELEASE.
+
+## Checkpoint précédent — ML5 D — candidat DEV — 27/12/2026

 Writer : un agrégat SDK avec sortie absente ou `outputTokens=0` contredit par des détails connus ne persiste plus une contribution qui perd la sortie connue ni un zéro inventé. Couverture partielle honnête (`PARTIAL_USAGE_COVERAGE`, `AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO`). Agrégat fiable 30/6 conservé. DETAIL non additives. Pas de second ledger, pas de nouveau tarif, pas de réécriture d’historique. Preuve PG e2e. LIVE Morris non rejoué dans ce cycle. NO RELEASE.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 5704a8b6d..6de25095d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 27/12/2026 — candidat DEV du macro-lot D
+## ÉTAT COURANT — 27/12/2026 — consolidation finale du macro-lot D
+
+MACRO-LOT D NOT ACCEPTED. SHA de construction `f54069d3219b964d2f01ad076233e7938bd06f7d`. Arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. DEV build `tthNxCqGj_cb5ZeIvFIK0`. RECETTE build `N89uatYhPfyfysTE5FbWT`. Sauvegarde `recette-pre-ml5-d-final-20261227T151923Z.dump`. Compteurs 35 / 623 / 3896 / 6 / 32 / 132 inchangés. FinOps contradictoire et couverture d’estimation partielle corrigés. ATLAS-011 OPEN, aucune écriture RECETTE. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 27/12/2026 — candidat DEV du macro-lot D

 MACRO-LOT D NOT ACCEPTED. SHA de construction `ca9865f7ce0706b683568fd4b28c14ae93e26af2`. Arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. Branche `fix/next-ml5-consolidation-d`. CI 37/37. C4/C5/C6/C18 requalifiés. FinOps : sortie de détail connue conservée si agrégat partiel ou zéro SDK contredit. Chronologie Git : tentative `REF_UNRESOLVED` conservée sans écraser la lecture réussie ultérieure. ATLAS-011 non clôturée : égalité de contenu RECETTE/GitHub prouvée en lecture, réconciliation RECETTE sous GO distinct. Playwright ATLAS-007 FAIL à froid. RECETTE inchangée. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES sur `main@0f373839`. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-d-final-delivery-manifest-20261227.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-d-final-delivery-manifest-20261227.md
new file mode 100644
index 000000000..d9091f31a
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-d-final-delivery-manifest-20261227.md
@@ -0,0 +1,23 @@
+# Manifeste ENV-01 — ML5 D consolidation finale — 2026-12-27
+
+`delivery_id`: ML5-D-FINAL-CONSOLIDATION-20261227
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `f54069d3219b964d2f01ad076233e7938bd06f7d` | idem |
+| `web_tree` | `6e747679a8d13a580749dde7219417c583fdbf22` | idem |
+| `build_id` | `tthNxCqGj_cb5ZeIvFIK0` | `N89uatYhPfyfysTE5FbWT` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d` | `/Users/morris/Projects/sfia-wt-recette-f54069d32` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 033 | 033 |
+| Modes | cursor=LIVE github=REAL | cursor=LIVE github=REAL |
+| Version | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-d-final-20261227T151923Z.dump`
+SHA-256 : `3a42421ee28c74f220562e558e9b60cd1f95cf25839a6d83b01847f90610a2b1`
+Rollback runtime : worktree `sfia-wt-recette-8b7e8df73`, SHA `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, build `7Anxz_EngMLVzJUbbUM6Z`.
+Compteurs avant/après : 35 projets / 623 tours / 3896 FinOps / 6 pubrefs / 32 attempts / 132 documents.
+Smoke authentifié RECETTE : NOT RUN. Aucun appel Nora LIVE Cursor en RECETTE.
+ATLAS-011 OPEN. MACRO-LOT D NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 1f16c6df9..99ce640bf 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 27/12/2026 — candidat DEV du macro-lot D
+## Checkpoint courant — 27/12/2026 — consolidation finale du macro-lot D
+
+**MACRO-LOT D — CONSOLIDATED CANDIDATE / NOT ACCEPTED.** SHA de construction `f54069d3219b964d2f01ad076233e7938bd06f7d`, arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. FinOps : un agrégat positif inférieur aux détails connus ne sous-représente plus la consommation ; une estimation calculable d’une couverture partielle n’est plus classée KNOWN. Chronologie : la dernière tentative s’appuie sur `lastNotes` / `lastAttempt`, pas sur l’ordre du tableau ni sur des notes concaténées ; un `ACCESS_DENIED` postérieur reste visible. Réconciliation : autorité Git canonique `resolvePilotGitRepository` ; PR fusionnée qualifiée sur HEAD de publication distinct du merge. CI 37/37. DEV `tthNxCqGj_cb5ZeIvFIK0`. RECETTE `N89uatYhPfyfysTE5FbWT`, compteurs inchangés. ATLAS-011 OPEN. ATLAS-007 FAIL après chargement production isolé (fixture de route). 14 unitaires hors CI inchangés. MACRO-LOT D NOT ACCEPTED. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
+## Checkpoint précédent — 27/12/2026 — candidat DEV du macro-lot D

 **MACRO-LOT D — DEV CANDIDATE / NOT ACCEPTED.** GO Morris d’exécution corrective après diagnostic `1d95d3a568358db243e76bd3c73c24bf000acb96`. SHA de construction `ca9865f7ce0706b683568fd4b28c14ae93e26af2`, arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. Branche `fix/next-ml5-consolidation-d`. Correctifs : visibilité historique des dépôts retirés sans restaurer un droit courant ; le détachement projet n’est pas une révocation GitHub (décision 17/12) ; agrégat FinOps partiel ou `outputTokens=0` SDK par défaut ne fait plus perdre une sortie de détail connue ; le contexte de continuation ne présente plus un `REF_UNRESOLVED` antérieur comme dernière lecture réussie ; réconciliation historique possible sans exiger le rattachement projet. CI locale :5436 PASS 37/37, schéma 033, 2/2 parcours navigateur. C4 PG verts après requalification des oracles de détachement. C5/C6/C18 requalifiés. Playwright ATLAS-007 FAIL sur compilation à froid `:3101` (chargement projet > 60 s) — réserve portée. ATLAS-011 : contenu D4 V2 RECETTE = blob GitHub `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`, réconciliation RECETTE non exécutée. RECETTE non modifiée. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES (`main@0f37383901a3e3298a56352542a6638045aff842`, PR #716). MACRO-LOT D NOT ACCEPTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index cba48747c..21cef1fb2 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 27/12/2026 — macro-lot D, Atlas RECETTE non rejoué
+## Checkpoint courant — 27/12/2026 — consolidation D, ATLAS-011 toujours OPEN
+
+**MACRO-LOT D — CONSOLIDATED / NOT ACCEPTED.** Aucun rejeu Atlas RECETTE par Cursor. ATLAS-011 : PR #710 HEAD `58d66a425947859b8c0e9c102dcdf63777e14c00`, merge `2f075779b77af35524445ef643998c69caa745c5`, blob `003e94c7f1c32c43dcd7116b915cd0a32345f0ce` ; aucune `document_publication_refs` V2 ; aucune décision `GIT_PUBLICATION_HISTORICAL_ATTACH` Atlas. Réconciliation RECETTE sous GO d’écriture distinct. ATLAS-018 non rejouée. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE.
+
+## Checkpoint précédent — 27/12/2026 — macro-lot D, Atlas RECETTE non rejoué

 **MACRO-LOT D — DEV CANDIDATE / NOT ACCEPTED.** Aucun rejeu Atlas RECETTE par Cursor. ATLAS-011 : lecture seule — révision D4 V2 `drev_7dbb41b3` blob `003e94c7f1c32c43dcd7116b915cd0a32345f0ce` identique au fichier GitHub au merge `#710` `2f075779b77af35524445ef643998c69caa745c5` ; `document_publication_refs` Atlas RECETTE toujours sans V2. Réconciliation RECETTE sous GO Morris distinct. ATLAS-018 non rejouée LIVE/REAL ; pas de relance automatique d’un effet AMBIGUOUS. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. Écart de chronologie `REF_UNRESOLVED` corrigé dans le contexte de continuation, LIVE Atlas NOT RUN.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index b0dc5da78..0fd0231a2 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 27/12/2026 — candidat DEV du macro-lot D
+## ÉTAT COURANT — 27/12/2026 — consolidation finale du macro-lot D
+
+**MACRO-LOT D — NOT ACCEPTED.** SHA `f54069d3219b964d2f01ad076233e7938bd06f7d`, arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. FinOps contradictoire PG DETERMINISTIC PROVEN. Chronologie `lastNotes` DETERMINISTIC PROVEN. Réconciliation PR fusionnée PG DETERMINISTIC PROVEN. CI 37/37. ATLAS-011 OPEN. ATLAS-007 FAIL sur build production isolé après chargement, fixture de route. 14 unitaires hors CI. Cookie DEV→RECETTE 401 ; inverse RECETTE NOT PROVEN. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 27/12/2026 — candidat DEV du macro-lot D

 **MACRO-LOT D — NOT ACCEPTED.** SHA `ca9865f7ce0706b683568fd4b28c14ae93e26af2`, arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. CI 37/37 DETERMINISTIC PROVEN. C4 : détachement requalifié selon 17/12 ; retrait GitHub `REMOVED` retire le droit courant et conserve l’historique. FinOps partiel PG DETERMINISTIC PROVEN. Chronologie continuation DETERMINISTIC PROVEN. Réconciliation historique DEV PG DETERMINISTIC PROVEN ; RECETTE ATLAS-011 NOT RUN. Playwright ATLAS-007 FAIL à froid. Isolation cookies : cookie DEV refusé par l’API RECETTE ; session RECETTE authentifiée inverse NOT PROVEN. RECETTE lecture seule. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES. ML5 OPEN. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
index 3aabb78fc..000b4bb41 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
@@ -15,32 +15,75 @@ function gitFileResourceKey(source: InvestigationSourceRef): string | null {
   return at > "git-file:".length ? ref.slice(0, at) : ref;
 }

+function currentObservationNotes(source: InvestigationSourceRef): string {
+  const latest = source.lastNotes?.trim();
+  if (latest) return latest;
+  return source.notes ?? "";
+}
+
+function isCurrentAccessDenial(source: InvestigationSourceRef): boolean {
+  return /ACCESS_DENIED|FORBIDDEN|UNAUTHORIZED|intégration non connectée|dépôt retiré/i.test(
+    currentObservationNotes(source),
+  );
+}
+
 function isRefResolutionFailure(source: InvestigationSourceRef): boolean {
-  const notes = `${source.notes ?? ""} ${source.executedOperation ?? ""}`;
+  if (isCurrentAccessDenial(source)) return false;
+  const notes = currentObservationNotes(source);
+  if (source.lastNotes?.trim()) {
+    return /REF_UNRESOLVED|ref Git inaccessible|référence.*incompl/i.test(notes);
+  }
+  // Historical rows without lastNotes: concatenated notes are not a current cause
+  // when a later access denial is also present.
+  if (/ACCESS_DENIED|FORBIDDEN|UNAUTHORIZED/i.test(source.notes ?? "")) return false;
   return /REF_UNRESOLVED|ref Git inaccessible|référence.*incompl/i.test(notes);
 }

-function laterSuccessfulGitRead(
+function successfulGitReadExists(
   sources: InvestigationSourceRef[],
   failed: InvestigationSourceRef,
 ): boolean {
   const key = gitFileResourceKey(failed);
   if (!key) return false;
-  const failedIndex = sources.indexOf(failed);
-  return sources.some((item, index) => {
-    if (index <= failedIndex) return false;
+  return sources.some((item) => {
+    if (item === failed) return false;
     if (gitFileResourceKey(item) !== key) return false;
-    return item.coverage === "CONSULTED" || item.coverage === "VERIFIED";
+    if (item.coverage === "DENIED" && isCurrentAccessDenial(item)) return false;
+    return (
+      item.coverage === "CONSULTED" ||
+      item.coverage === "VERIFIED" ||
+      item.historicalCoverage === "CONSULTED" ||
+      item.historicalCoverage === "VERIFIED"
+    );
   });
 }

+function currentResourceAccessDenied(
+  sources: InvestigationSourceRef[],
+  source: InvestigationSourceRef,
+): boolean {
+  const key = gitFileResourceKey(source);
+  if (!key) return source.coverage === "DENIED" && isCurrentAccessDenial(source);
+  return sources.some(
+    (item) =>
+      gitFileResourceKey(item) === key &&
+      item.coverage === "DENIED" &&
+      (isCurrentAccessDenial(item) ||
+        item.historicalCoverage === "CONSULTED" ||
+        item.historicalCoverage === "VERIFIED"),
+  );
+}
+
 function sourceReach(s: InvestigationSourceRef, sources: InvestigationSourceRef[] = []): string {
   if (s.coverage === "DENIED") {
     if (s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED") {
       return "lecture antérieure conservée, accès maintenant refusé";
     }
-    if (laterSuccessfulGitRead(sources, s) || isRefResolutionFailure(s)) {
-      return laterSuccessfulGitRead(sources, s)
+    if (currentResourceAccessDenied(sources, s) && !isRefResolutionFailure(s)) {
+      return "inaccessible maintenant";
+    }
+    if (successfulGitReadExists(sources, s) || isRefResolutionFailure(s)) {
+      return successfulGitReadExists(sources, s)
         ? "tentative antérieure échouée — lecture ultérieure réussie conservée"
         : "échec de résolution de référence — pas une révocation du dépôt";
     }
@@ -119,7 +162,8 @@ export function formatInvestigationContinuationContext(
     (s) =>
       s.coverage === "DENIED" &&
       !(s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED") &&
-      (laterSuccessfulGitRead(state.sources, s) || isRefResolutionFailure(s)),
+      (successfulGitReadExists(state.sources, s) || isRefResolutionFailure(s)) &&
+      !currentResourceAccessDenied(state.sources, s),
   );
   const restricted = state.sources.filter((s) => {
     if (historicalFailures.includes(s)) return false;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index be2c0a135..9e43f6909 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -33,6 +33,11 @@ export type InvestigationSourceRef = {
    * Absent means the operation is not established. Never copied from notes or titles.
    */
   executedOperation?: string | null;
+  /**
+   * Notes of the latest observation only. Concatenated historical notes are not
+   * a proof of the current failure cause. Absent on older persisted rows.
+   */
+  lastNotes?: string | null;
 };

 function readingStrength(coverage: SourceCoverage | null | undefined): number {
@@ -179,6 +184,7 @@ export function mergeSourceObservations(
       incoming.notes,
       prior && prior.coverage !== current ? `${prior.coverage}->${current}` : null,
     ),
+    lastNotes: incoming.notes?.trim() || prior?.lastNotes || null,
   };
   let next = index < 0 ? [...sources, merged] : sources.slice();
   if (index >= 0) next[index] = merged;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 38724f2fd..1d9f0694a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -240,6 +240,9 @@ const INCOMPLETE_AGGREGATE_LIMITS = [
   "TOKEN_AGGREGATES_INCOMPLETE",
   "PER_REQUEST_USAGE_INCOMPLETE",
   "AGGREGATE_USAGE_UNAVAILABLE",
+  "PARTIAL_USAGE_COVERAGE",
+  "REQUEST_USAGE_ENTRIES_DROPPED",
+  "AGGREGATE_DIMENSION_CONTRADICTED",
 ];

 /** Both sides measured, and no declared gap. Missing numbers are not coverage. */
@@ -515,6 +518,12 @@ export function estimateCostUsd(
   if (modelAppliedUnverified && costCoverage === "KNOWN") {
     costCoverage = "PARTIAL";
   }
+  if (
+    costCoverage === "KNOWN" &&
+    limits.some((item) => INCOMPLETE_AGGREGATE_LIMITS.includes(item))
+  ) {
+    costCoverage = "PARTIAL";
+  }

   const estimatedCostUsd =
     usdPerMillion(uncached, rates.inputUncachedUsdPerMillion) +
@@ -917,7 +926,8 @@ export async function recordProviderUsageObservation(
   const mergedLimits = [...new Set([...(input.limits ?? []), ...cost.limits])];
   const costCoverage =
     cost.costCoverage === "KNOWN" &&
-    mergedLimits.includes("WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF")
+    (mergedLimits.includes("WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF") ||
+      mergedLimits.some((item) => INCOMPLETE_AGGREGATE_LIMITS.includes(item)))
       ? "PARTIAL"
       : cost.costCoverage;
   const id = randomUUID();
@@ -1405,14 +1415,30 @@ function aggregateOutputIsUnreliableDefault(snapshot: ProviderUsageSnapshot): bo
   return known != null && known > 0;
 }

+function aggregateDimensionContradicted(
+  snapshot: ProviderUsageSnapshot,
+  dimension: "input" | "output",
+): boolean {
+  const aggregate = dimension === "input" ? snapshot.inputTokens : snapshot.outputTokens;
+  if (aggregate == null) return false;
+  const known = knownDetailDimensionSum(
+    snapshot.requestUsageEntries,
+    dimension === "input" ? "inputTokens" : "outputTokens",
+  );
+  return known != null && known > aggregate;
+}
+
 function aggregateDimensionReliable(
   snapshot: ProviderUsageSnapshot,
   dimension: "input" | "output",
 ): boolean {
-  if (dimension === "input") return snapshot.inputTokens != null;
+  if (dimension === "input") {
+    if (snapshot.inputTokens == null) return false;
+    return !aggregateDimensionContradicted(snapshot, "input");
+  }
   if (snapshot.outputTokens == null) return false;
   if (aggregateOutputIsUnreliableDefault(snapshot)) return false;
-  return true;
+  return !aggregateDimensionContradicted(snapshot, "output");
 }

 function aggregateFullyReliable(snapshot: ProviderUsageSnapshot): boolean {
@@ -1441,6 +1467,12 @@ function honestContributionFromPartialAggregate(snapshot: ProviderUsageSnapshot)
   if (aggregateOutputIsUnreliableDefault(snapshot)) {
     limits.push("AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO");
   }
+  if (
+    aggregateDimensionContradicted(snapshot, "input") ||
+    aggregateDimensionContradicted(snapshot, "output")
+  ) {
+    limits.push("AGGREGATE_DIMENSION_CONTRADICTED");
+  }
   return {
     inputTokens,
     outputTokens,
@@ -1509,11 +1541,7 @@ export async function recordNoraProviderUsageFromRunResult(

   // Incomplete or contradicted aggregate: keep every known dimension, never
   // drop a known detail output and never persist an SDK default zero as measured.
-  if (
-    aggregateAvailable &&
-    !aggregateReliable &&
-    forcedGranularity !== "GENERATION_AGGREGATE"
-  ) {
+  if (aggregateAvailable && !aggregateReliable) {
     const honest = honestContributionFromPartialAggregate(snapshot);
     if (perRequest && perRequest.length > 0) {
       await recordObservedRequestDetails(input, perRequest, [
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
index 8afc6ae33..e181e304c 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
@@ -14,6 +14,7 @@ import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
 import { classifyPublicationPath } from "./path-policy";
 import { resolveGitHubProvider } from "./github-provider";
+import { resolvePilotGitRepository } from "./git-repository-resolve";
 import {
   assessReconciliationProof,
   correlationIdentityCollision,
@@ -128,19 +129,17 @@ export async function reconcilePublicationRef(
   )[0];
   if (!rev) throw new StudioError("INVALID_REQUEST", "Révision non AVAILABLE");

-  const repo = (
-    await db
-      .select()
-      .from(authorizedRepositories)
-      .where(
-        and(
-          eq(authorizedRepositories.id, input.repositoryId),
-          eq(authorizedRepositories.pilotId, input.pilotId),
-          eq(authorizedRepositories.status, "ACTIVE"),
-        ),
-      )
-      .limit(1)
-  )[0];
+  let repo: typeof authorizedRepositories.$inferSelect | undefined;
+  try {
+    const resolved = await resolvePilotGitRepository({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      repositoryRef: input.repositoryId,
+    });
+    repo = resolved.repo;
+  } catch {
+    repo = undefined;
+  }
   const fullNameMatches = Boolean(
     repo && repo.fullName.toLowerCase() === input.repositoryFullName.trim().toLowerCase(),
   );
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
index 06c0f7e54..43cfadb6c 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
@@ -327,4 +327,111 @@ describe.skipIf(!hasDb)("ML5-C usage model and aggregate correlation (PostgreSQL
       contributions.some((row) => (row.limitsJson ?? []).includes("AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO")),
     ).toBe(true);
   });
+
+  it("does not keep a contradicted positive aggregate output below known details", async () => {
+    const generationId = `gen_contradict_out_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+        state: {
+          usage: {
+            requests: 3,
+            inputTokens: 30,
+            outputTokens: 1,
+            totalTokens: 31,
+            cachedInputTokens: 0,
+            requestUsageEntries: [
+              { inputTokens: 10, outputTokens: 2 },
+              { endpoint: "responses.create" },
+              { inputTokens: 10, outputTokens: 2 },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_contradict_out_${Date.now()}`,
+      operation: "test.contradicted_aggregate_output",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "gpt-6-luna",
+      segmentIndex: 0,
+    });
+    const rows = await rowsFor(generationId);
+    const contributions = billable(rows);
+    expect(sum(contributions).output).toBeGreaterThanOrEqual(4);
+    expect(sum(contributions).output).not.toBe(1);
+    expect(contributions.some((row) => (row.limitsJson ?? []).includes("PARTIAL_USAGE_COVERAGE"))).toBe(true);
+    expect(contributions.every((row) => row.costCoverage !== "KNOWN")).toBe(true);
+    const details = rows.filter((row) => row.accountingRole === "DETAIL");
+    expect(details.some((row) => row.outputTokens === 2)).toBe(true);
+  });
+
+  it("does not keep a contradicted aggregate input below known details", async () => {
+    const generationId = `gen_contradict_in_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+        state: {
+          usage: {
+            requests: 3,
+            inputTokens: 10,
+            outputTokens: 6,
+            totalTokens: 16,
+            cachedInputTokens: 0,
+            requestUsageEntries: [
+              { inputTokens: 10, outputTokens: 2 },
+              { endpoint: "responses.create" },
+              { inputTokens: 10, outputTokens: 2 },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_contradict_in_${Date.now()}`,
+      operation: "test.contradicted_aggregate_input",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "gpt-6-luna",
+      segmentIndex: 0,
+    });
+    const contributions = billable(await rowsFor(generationId));
+    expect(sum(contributions).input).toBeGreaterThanOrEqual(20);
+    expect(sum(contributions).input).not.toBe(10);
+    expect(contributions.every((row) => row.costCoverage !== "KNOWN")).toBe(true);
+  });
+
+  it("does not classify a partial contribution as a complete estimate", async () => {
+    const generationId = `gen_partial_known_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+        state: {
+          usage: {
+            requests: 3,
+            inputTokens: 30,
+            outputTokens: 6,
+            totalTokens: 36,
+            inputTokensDetails: [{ cached_tokens: 0 }],
+            outputTokensDetails: [{ reasoning_tokens: 0 }],
+            requestUsageEntries: [
+              { inputTokens: 10, outputTokens: 2 },
+              { endpoint: "responses.create" },
+              { inputTokens: 10, outputTokens: 2 },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_partial_known_${Date.now()}`,
+      operation: "test.partial_coverage_estimate",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "gpt-6-luna",
+      segmentIndex: 0,
+    });
+    const contributions = billable(await rowsFor(generationId));
+    expect(sum(contributions)).toEqual({ input: 30, output: 6 });
+    expect(contributions.some((row) => row.estimatedCostUsd != null)).toBe(true);
+    expect(contributions.every((row) => row.costCoverage !== "KNOWN")).toBe(true);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-d-publication-reconciliation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-d-publication-reconciliation.pg.test.ts
index 06ec1bbf0..a65968161 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-d-publication-reconciliation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-d-publication-reconciliation.pg.test.ts
@@ -20,6 +20,7 @@ import {
   projects,
 } from "@/db/schema";
 import { GIT_PUBLICATION_HISTORICAL_ATTACH } from "@/domains/integrations/publication-historical-provenance";
+import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
 import { gitBlobSha1 } from "@/domains/integrations/publication-reconciliation-proof";
 import { reconcilePublicationRef } from "@/domains/integrations/publication-reconciliation-service";
 import {
@@ -185,4 +186,189 @@ describe("ML5-D historical publication reconciliation", () => {
       }),
     ).rejects.toThrow();
   });
+
+  it("reconciles a merged pull request only from the publication HEAD, not the merge SHA", async () => {
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    const pilotId = newId("pilot");
+    const projectId = newId("proj");
+    const preparationId = newId("prep");
+    const documentId = newId("doc");
+    const revisionId = newId("drev");
+    const authorizationId = newId("auth");
+    const repositoryId = newId("arepo");
+    resetScriptedStore(pilotId);
+    scriptedPutFile(pilotId, FULL_NAME, PATH, "main", "# base\n");
+    const publicationHead = scriptedPutFile(
+      pilotId,
+      FULL_NAME,
+      PATH,
+      "docs/atlas-initial-publication",
+      CONTENT,
+    );
+    const provider = resolveGitHubProvider();
+    const pr = await provider.createPullRequest({
+      pilotId,
+      fullName: FULL_NAME,
+      title: "Publish V2",
+      head: "docs/atlas-initial-publication",
+      base: "main",
+    });
+    const merged = await provider.mergePullRequest({
+      pilotId,
+      fullName: FULL_NAME,
+      prNumber: pr.number,
+      expectedHeadSha: publicationHead,
+    });
+    expect(pr.headSha).toBe(publicationHead);
+    expect(merged.sha).not.toBe(publicationHead);
+
+    await db.insert(pilots).values({
+      id: pilotId,
+      githubUserId: `d4m-${pilotId.slice(-6)}`,
+      displayName: "Pilote D merge",
+    });
+    await db.insert(preparations).values({ id: preparationId, ownerPilotId: pilotId });
+    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "D4 merge" });
+    await db.insert(documents).values({
+      id: documentId,
+      preparationId,
+      projectId,
+      ownerPilotId: pilotId,
+      title: "Dossier architecture V2",
+    });
+    await db.insert(documentRevisions).values({
+      id: revisionId,
+      documentId,
+      revisionNumber: 2,
+      contentMarkdown: CONTENT,
+      status: "AVAILABLE",
+    });
+    await db.insert(integrationAuthorizations).values({
+      id: authorizationId,
+      pilotId,
+      provider: "github",
+      status: "CONNECTED",
+      installationId: "scripted-install-d4-merge",
+      accountLogin: "d4-pilot",
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId,
+      authorizationId,
+      owner: "mcleland147",
+      name: "sfia-workspace",
+      fullName: FULL_NAME,
+      status: "ACTIVE",
+    });
+    const decisionId = newId("hdec");
+    await db.insert(humanDecisions).values({
+      id: decisionId,
+      projectId,
+      pilotId,
+      sourceKind: "PILOT",
+      sourceRef: "d4-historical-attach-merge",
+      kind: GIT_PUBLICATION_HISTORICAL_ATTACH,
+      objectRef: documentId,
+      statement: "Rattacher la publication historique V2 fusionnée.",
+      state: "APPLICABLE",
+      effectConditions: JSON.stringify({
+        documentId,
+        revisionId,
+        repositoryId,
+        targetPath: PATH,
+        headSha: publicationHead,
+      }),
+    });
+
+    const wrongHead = await reconcilePublicationRef({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId,
+      repositoryFullName: FULL_NAME,
+      targetPath: PATH,
+      targetBranch: "main",
+      headSha: merged.sha,
+      prNumber: pr.number,
+      correlationKey: `d4-wrong-head-${revisionId}`,
+      reconciliationKind: "historical_reconciled",
+      pilotAttachmentDecisionId: decisionId,
+      preview: true,
+    });
+    expect(wrongHead.blocked).toBe(true);
+
+    const wrongMerge = await reconcilePublicationRef({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId,
+      repositoryFullName: FULL_NAME,
+      targetPath: PATH,
+      targetBranch: "main",
+      headSha: publicationHead,
+      prNumber: pr.number,
+      mergeCommitSha: "f".repeat(40),
+      status: "MERGED",
+      correlationKey: `d4-wrong-merge-${revisionId}`,
+      reconciliationKind: "historical_reconciled",
+      pilotAttachmentDecisionId: decisionId,
+      preview: true,
+    });
+    expect(wrongMerge.blocked).toBe(true);
+
+    const preview = await reconcilePublicationRef({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId,
+      repositoryFullName: FULL_NAME,
+      targetPath: PATH,
+      targetBranch: "main",
+      headSha: publicationHead,
+      prNumber: pr.number,
+      mergeCommitSha: merged.sha,
+      correlationKey: `d4-merge-${revisionId}`,
+      reconciliationKind: "historical_reconciled",
+      pilotAttachmentDecisionId: decisionId,
+      preview: true,
+    });
+    expect(preview.blocked).toBe(false);
+    expect(preview.wouldInsert).toBe(true);
+
+    await db
+      .update(authorizedRepositories)
+      .set({ status: "REMOVED" })
+      .where(eq(authorizedRepositories.id, repositoryId));
+    const withdrawn = await reconcilePublicationRef({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId,
+      repositoryFullName: FULL_NAME,
+      targetPath: PATH,
+      targetBranch: "main",
+      headSha: publicationHead,
+      prNumber: pr.number,
+      correlationKey: `d4-removed-${revisionId}`,
+      reconciliationKind: "historical_reconciled",
+      pilotAttachmentDecisionId: decisionId,
+      preview: true,
+    });
+    expect(withdrawn.blocked).toBe(true);
+
+    await db.delete(documentPublicationRefs).where(eq(documentPublicationRefs.projectId, projectId));
+    await db.delete(humanDecisions).where(eq(humanDecisions.projectId, projectId));
+    await db.delete(documentRevisions).where(eq(documentRevisions.id, revisionId));
+    await db.delete(documents).where(eq(documents.id, documentId));
+    await db.delete(preparations).where(eq(preparations.id, preparationId));
+    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
+    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
+    await db.delete(projects).where(eq(projects.id, projectId));
+    await db.delete(pilots).where(eq(pilots.id, pilotId));
+    resetScriptedStore(pilotId);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
index 7ed71165a..243890e3f 100644
--- a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
@@ -289,6 +289,163 @@ describe("consultation evidence reaches the producers", () => {
     expect(recovered).toHaveLength(2);
   });

+  it("keeps a later ACCESS_DENIED visible after a successful Git reading", () => {
+    const failed = mergeSourceObservations([], {
+      kind: "GIT",
+      ref: "git-file:mcleland147/sfia-workspace:docs/note.md@abc",
+      title: "note.md",
+      coverage: "DENIED",
+      versionOrSha: null,
+      notes: "read_git_file — REF_UNRESOLVED: ref Git inaccessible ou inexistante",
+      executedOperation: "read_git_file",
+    });
+    const recovered = mergeSourceObservations(failed, {
+      kind: "GIT",
+      ref: "git-file:mcleland147/sfia-workspace:docs/note.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+      title: "note.md",
+      coverage: "CONSULTED",
+      versionOrSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+      notes: "commit exact",
+      executedOperation: "read_git_file",
+    });
+    const denied = mergeSourceObservations(recovered, {
+      kind: "GIT",
+      ref: "git-file:mcleland147/sfia-workspace:docs/note.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+      title: "note.md",
+      coverage: "DENIED",
+      versionOrSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+      notes: "ACCESS_DENIED",
+      executedOperation: "read_git_file",
+    });
+    const state = createEmptyInvestigation("revocation after read");
+    state.sources = denied;
+    const text = formatInvestigationContinuationContext(state);
+    expect(text).toMatch(/accès maintenant refusé|Restrictions et contradictions de source/);
+    expect(text).not.toMatch(/Lectures effectuées:[\s\S]*note\.md/);
+    expect(denied.find((item) => item.versionOrSha)?.lastAttempt).toBe("DENIED");
+    expect(denied.find((item) => item.versionOrSha)?.historicalCoverage).toBe("CONSULTED");
+  });
+
+  it("uses last attempt rather than array position after success, failure, then success", () => {
+    const first = mergeSourceObservations([], {
+      kind: "GIT",
+      ref: "git-file:org/alpha:src/app.ts@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+      title: "app.ts",
+      coverage: "CONSULTED",
+      versionOrSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+      notes: "first read",
+      executedOperation: "read_git_file",
+    });
+    const failed = mergeSourceObservations(first, {
+      kind: "GIT",
+      ref: "git-file:org/alpha:src/app.ts@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+      title: "app.ts",
+      coverage: "DENIED",
+      versionOrSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+      notes: "ACCESS_DENIED",
+      executedOperation: "read_git_file",
+    });
+    const again = mergeSourceObservations(failed, {
+      kind: "GIT",
+      ref: "git-file:org/alpha:src/app.ts@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+      title: "app.ts",
+      coverage: "CONSULTED",
+      versionOrSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
+      notes: "second read",
+      executedOperation: "read_git_file",
+    });
+    expect(again).toHaveLength(1);
+    expect(again[0]?.coverage).toBe("CONSULTED");
+    expect(again[0]?.lastAttempt).toBe("CONSULTED");
+    const state = createEmptyInvestigation("reread");
+    state.sources = again;
+    const text = formatInvestigationContinuationContext(state);
+    expect(text).toContain("Lectures effectuées:");
+    expect(text).not.toMatch(/Restrictions et contradictions de source:[\s\S]*app\.ts/);
+  });
+
+  it("does not confuse two Git repositories or paths in continuation", () => {
+    let sources = mergeSourceObservations([], {
+      kind: "GIT",
+      ref: "git-file:org/alpha:docs/a.md@cccccccccccccccccccccccccccccccccccccccc",
+      title: "a.md",
+      coverage: "CONSULTED",
+      versionOrSha: "cccccccccccccccccccccccccccccccccccccccc",
+      executedOperation: "read_git_file",
+    });
+    sources = mergeSourceObservations(sources, {
+      kind: "GIT",
+      ref: "git-file:org/beta:docs/a.md@dddddddddddddddddddddddddddddddddddddddd",
+      title: "a.md",
+      coverage: "DENIED",
+      versionOrSha: null,
+      notes: "REF_UNRESOLVED",
+      executedOperation: "read_git_file",
+    });
+    const state = createEmptyInvestigation("two repos");
+    state.sources = sources;
+    const text = formatInvestigationContinuationContext(state);
+    expect(text).toContain("cccccccccccccccccccccccccccccccccccccccc");
+    expect(text).toMatch(/REF_UNRESOLVED|échec de résolution|inaccessible/);
+    expect(sources).toHaveLength(2);
+  });
+
+  it("keeps partial ranges and a later complete reading distinct", () => {
+    const partial = mergeSourceObservations([], {
+      kind: "GIT",
+      ref: "git-file:org/alpha:docs/long.md@eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
+      title: "long.md",
+      coverage: "PARTIAL",
+      versionOrSha: "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
+      ranges: ["1-20"],
+      executedOperation: "read_git_file",
+    });
+    const complete = mergeSourceObservations(partial, {
+      kind: "GIT",
+      ref: "git-file:org/alpha:docs/long.md@eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
+      title: "long.md",
+      coverage: "CONSULTED",
+      versionOrSha: "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
+      ranges: ["1-80"],
+      executedOperation: "read_git_file",
+    });
+    expect(complete[0]?.coverage).toBe("CONSULTED");
+    expect(complete[0]?.ranges).toEqual(["1-80"]);
+    const state = createEmptyInvestigation("ranges");
+    state.sources = complete;
+    const text = formatInvestigationContinuationContext(state);
+    expect(text).toContain("Lectures effectuées:");
+    expect(text).toContain("1-80");
+  });
+
+  it("does not treat concatenated REF_UNRESOLVED notes as the current ACCESS_DENIED cause", () => {
+    const failed = mergeSourceObservations([], {
+      kind: "GIT",
+      ref: "git-file:org/alpha:docs/note.md@abc",
+      title: "note.md",
+      coverage: "DENIED",
+      versionOrSha: null,
+      notes: "read_git_file — REF_UNRESOLVED: ref Git inaccessible ou inexistante",
+      executedOperation: "read_git_file",
+    });
+    const denied = mergeSourceObservations(failed, {
+      kind: "GIT",
+      ref: "git-file:org/alpha:docs/note.md@abc",
+      title: "note.md",
+      coverage: "DENIED",
+      versionOrSha: null,
+      notes: "ACCESS_DENIED",
+      executedOperation: "read_git_file",
+    });
+    expect(denied[0]?.lastNotes).toBe("ACCESS_DENIED");
+    const state = createEmptyInvestigation("later denial");
+    state.sources = denied;
+    const text = formatInvestigationContinuationContext(state);
+    expect(text).toContain("Restrictions et contradictions de source:");
+    expect(text).toContain("inaccessible maintenant");
+    expect(text).not.toContain("pas une révocation du dépôt");
+  });
+
   it("B-R04 replaying a consolidated observation does not grow its notes", () => {
     const once = mergeSourceObservations([], {
       kind: "GIT",

```

## 17. Verdict

READY FOR MORRIS FINAL RECETTE ACCEPTANCE — MACRO-LOT D CONSOLIDATED — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES. MACRO-LOT D NOT ACCEPTED. ATLAS-011 OPEN. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
