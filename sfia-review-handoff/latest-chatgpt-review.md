# Review Pack FULL — ML5 Macro-lot C — réception et intégration Git

Date : 2026-12-26 18:10 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT C — FINAL ACCEPTANCE RECORDING AND GIT INTEGRATION
Décision Morris : MACRO-LOT C ACCEPTED WITH CARRIED RESERVES BY MORRIS. INTEGRATION AUTHORIZED.
Profil : Standard
Typologie : RUN
Cycle principal : C13 — PR readiness
Cycles supports : C14 — Post-merge, C09 — QA / validation
CKC : C13/C14 carte synthétique ; C09 contrat candidat. Guidance expérimentale uniquement.
Processus : SFIA v2.6
Review Pack : FULL
Review Handoff : required / publish-in-cycle

Instruction ChatGPT : relire ce pack depuis Git, branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, au SHA publié, avant toute synthèse. Vérifier le merge, les parents, l'arbre web, les checks, les réserves et l'absence de promotion runtime.

## Git Truth initial

- Dépôt : `mcleland147/sfia-workspace` (GitHub ; remote `origin` = github.com)
- Workspace : `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c`
- Machine : `macbook-air.home`, macOS 27.4, arm64. Mac source RECETTE, pas le second Mac.
- Branche : `fix/next-ml5-consolidation-c`
- HEAD local et distant : `e6ee2a94c809384433c7160d128464b9ac3e8bf9`
- `origin/main` : `9d714b9728afd8a0b5097a42622f162cb8a2211f`
- merge-base : `9d714b9728afd8a0b5097a42622f162cb8a2211f`
- SHA de construction : `8b7e8df73ab151f360fc6c5bdea3836150aeea92`
- Arbre web : `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`
- Handoff de référence : `55c0921cf3e0b62e49eb74dc82300f5ebe9ac0a1`, blob `912b10b1e28a1dd2240ea75b63dcfee617b50258`
- Staged : aucun. Tracked modifié : aucun. Untracked : `.tmp-sfia-review/`
- Diff main → candidat avant consolidation : 29 chemins, tous sous `projects/sfia-studio-next/`

## Sources

Depuis `origin/main` : routing guide, execution template, operating model, rules and guardrails, validation checklist, `docs/architecture/sfia-delivery-pipeline.md`, templates PR readiness et post-merge.

Depuis Next : SEF, roadmap, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, product-versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, décisions 03/12, 06/12, 12/12, 16/12, delivery-history, chantier observabilité-et-finops, dossier de qualification intégrée, manifeste RECETTE 26/12.

Handoff de qualification finale relu au SHA `55c0921cf3e0b62e49eb74dc82300f5ebe9ac0a1`.

## ENV-01 avant intégration

| Champ | DEV | RECETTE |
| --- | --- | --- |
| Port | 3100 | 3200 |
| Build | `LBbICKS2A3EWwQoDY-mIZ` | `7Anxz_EngMLVzJUbbUM6Z` |
| Worktree | consolidation-c | `sfia-wt-recette-8b7e8df73` @ `8b7e8df73` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| GitHub / Cursor | REAL / LIVE | REAL / LIVE |

Version `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE.
Aucun redémarrage, rebuild ou redéploiement.

CI locale : base isolée `sfia_studio_next_ci` :5436, distincte de DEV et RECETTE.

## Consolidation documentaire

Cinq fichiers autorisés uniquement. Historique des checkpoints conservé. Merge non annoncé avant réalisation.

Fichiers :

- `projects/sfia-studio-next/governance/roadmap.md`
- `projects/sfia-studio-next/construction/delivery-history.md`
- `projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md`
- `projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md`
- `projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md`

Commit documentaire : `0fa9ce828411dd65b62e2b3222e05453cf6f7a7e`
Message : `docs(next): record ML5 macro-lot C acceptance with reserves`
Arbre web après commit : `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`

### Diff complet du commit documentaire

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 31d987d11..46b4a7b45 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -1,6 +1,10 @@
 # TRA-01 — Suivi de construction

-## Checkpoint ML5 C consolidé — 26/12/2026
+## Checkpoint ML5 C — réception Morris, intégration autorisée — 26/12/2026
+
+MACRO-LOT C ACCEPTED WITH CARRIED RESERVES. INTEGRATION AUTHORIZED. Merge non encore exécuté. Tour `tcmd_f80fb62c` : 46 150 / 1 893 / 2 requêtes SDK, estimation Studio 0,0055615 USD, 6 DETAIL non additives. Réserve FinOps portée : un agrégat partiel ou `outputTokens=0` par défaut peut laisser hors contribution une sortie de détail connue. Défaut démontré sur données construites, non observé LIVE Morris. Dette avant qualification finale et STABLE. C reçu avec réserves. NO RELEASE.
+
+## Checkpoint précédent — ML5 C consolidé — 26/12/2026

 Candidat `8b7e8df73` servi en DEV et RECETTE. Si les détails de consommation sont incomplets ou divergents, l'agrégat SDK fiable reste la contribution comptable. Les détails restants sont conservés en DETAIL. C non réceptionné. NO RELEASE.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c97238b6c..adc3e30f0 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 26/12/2026 — candidat C consolidé, RECETTE livrée
+## ÉTAT COURANT — 26/12/2026 — Réception Morris du macro-lot C, intégration autorisée
+
+MACRO-LOT C ACCEPTED WITH CARRIED RESERVES BY MORRIS. INTEGRATION AUTHORIZED. Merge non encore exécuté à ce checkpoint. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`. Arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Tour Morris `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms. Handoff de qualification `55c0921cf3e0b62e49eb74dc82300f5ebe9ac0a1`, blob `912b10b1e28a1dd2240ea75b63dcfee617b50258`. RECETTE non redéployée. Macro-lot D non ouvert. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 26/12/2026 — candidat C consolidé, RECETTE livrée

 delivery_id ML5-C-FINAL-CONSOLIDATION-RECETTE-20261226. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`. Arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE build `7Anxz_EngMLVzJUbbUM6Z`. Sauvegarde `recette-pre-ml5-c-final-20261226T151941Z.dump`. Compteurs 35 / 1257 / 132 / 6 / 622 / 130 inchangés au cutover. Aucun appel Nora LIVE Cursor en RECETTE. C non réceptionné. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index fcbc88fc7..c2c62f8da 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 26/12/2026 — candidat C consolidé, RECETTE livrée
+## Checkpoint courant — 26/12/2026 — réception Morris du macro-lot C, intégration autorisée
+
+**MACRO-LOT C — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Réception LIVE Atlas RECETTE le 26/12/2026. Dernier tour `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms, relation CONTINUE, aucun outil métier, modèle admis et attesté `gpt-6-luna`, effort admis `medium`, effort appliqué `UNVERIFIED`. Préparation 948 ms, rattachement 4 402 ms, restitution fournisseur 10 055 ms. FinOps du tour : 46 150 entrée, 1 893 sortie, 2 requêtes SDK mesurées, raisonnement 501 inclus dans la sortie, 6 lignes DETAIL non additives, estimation Studio 0,0055615 USD, distincte d'une facture. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Acquis Morris du 24/12 conservés : préparation Atlas 0,9–1,9 s, modèle appliqué attesté, lecture Git au commit exact, aucune réalisation ni mutation documentaire. Aucun SLA nouveau. Le merge n'est pas encore exécuté. Macro-lot D non ouvert. Réserves : ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE, cause historique non établie ; ATLAS-011 ; ATLAS-018 ; inventaire 2/3 ; Playwright ATLAS-007 ; six échecs d'intégration ; quatre révocations C4 ; C18 productionInstruction ; `tcmd_28d7af57` UNKNOWN ; isolation cookies ; code HTTP S4 non conservé ; coût facturé non attesté ; effort UNVERIFIED ; escalade et délégation LIVE non démontrées ; absence de garantie générale de latence ; writer FinOps pouvant exclure une sortie de détail connue si un agrégat partiel ou `outputTokens=0` par défaut est retenu, défaut démontré sur données construites, non observé LIVE Morris, dette avant qualification finale et STABLE ; écart de chronologie Nora du 26/12 sur `REF_UNRESOLVED` du dossier 03. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## Checkpoint précédent — 26/12/2026 — candidat C consolidé, RECETTE livrée

 **MACRO-LOT C — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Correctif FinOps : un détail incomplet ne remplace plus un agrégat SDK fiable. CI :5436 PASS 37/37. C non réceptionné. ML5 OPEN. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index d761e40cc..93eac708b 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 26/12/2026 — candidat C consolidé, Atlas réservé à Morris
+## Checkpoint courant — 26/12/2026 — réception Morris Atlas, macro-lot C
+
+**MACRO-LOT C — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Tour Atlas `tcmd_f80fb62c` COMPLETE en 15 701 ms, restitution des acquis sans nouvelle lecture Git. Acquis du 24/12 conservés : préparation 0,9–1,9 s, modèle attesté, lecture Git au commit exact après `REF_UNRESOLVED` sur SHA incomplet. Écart porté : la restitution du 26/12 présente `REF_UNRESOLVED` comme dernière tentative, alors que la lecture réussie était postérieure. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. ATLAS-011 et ATLAS-018 non clôturés. Latence historique 24,7 s non transformée en SLA. Aucun rejeu Atlas par Cursor dans ce cycle.
+
+## Checkpoint précédent — 26/12/2026 — candidat C consolidé, Atlas réservé à Morris

 **MACRO-LOT C — RECETTE DEPLOYED / NOT ACCEPTED.** Acquis Atlas Morris du 24/12 préservés. Aucun nouveau rejeu Atlas par Cursor. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. ATLAS-011 et ATLAS-018 non clôturés. Latence historique 24,7 s non transformée en SLA.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 69dc54395..e63147f12 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 26/12/2026 — candidat C consolidé
+## ÉTAT COURANT — 26/12/2026 — réception Morris du macro-lot C
+
+**MACRO-LOT C — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Tour RECETTE `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms, CONTINUE, 0 outil métier, `gpt-6-luna` attesté, effort appliqué UNVERIFIED. Handoff `55c0921cf3e0b62e49eb74dc82300f5ebe9ac0a1`. Réserve FinOps : agrégat partiel ou sortie SDK par défaut 0 peut exclure une mesure de détail connue ; non observé LIVE. Réserve de fidélité : le 26/12, Nora dit que la dernière relecture du dossier 03 a échoué en `REF_UNRESOLVED`, alors que la lecture du 24/12 au commit exact `928d4eedac33b9bfcb309b48834de6e43af7479a` avait réussi ensuite. Réserves historiques A/B/N07/N08 conservées. Merge non encore exécuté. Macro-lot D non ouvert.
+
+## ÉTAT PRÉCÉDENT — 26/12/2026 — candidat C consolidé

 **MACRO-LOT C — CONSOLIDATED / NOT ACCEPTED.** Défaut reproduit : agrégat 36 tokens, détails incomplets, contributions persistées 24. Correction : contribution agrégée 30/6. CI 37/37. LIVE DEV `tcmd_854b6150` COMPLETE, `gpt-6-luna`. RECETTE livrée pour réception Morris.
```

Les checkpoints documentaires restent au statut d'autorisation d'intégration, conformément à l'interdiction d'annoncer le merge avant sa réalisation. La preuve d'intégration est Git et ce handoff post-merge.

## Preuves d'acceptation capitalisées

Tour `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms.
Préparation 948 ms. Rattachement 4 402 ms. Restitution fournisseur 10 055 ms.
Relation CONTINUE. Aucun outil métier. `gpt-6-luna` admis et attesté. Effort admis `medium`. Effort appliqué `UNVERIFIED`.
FinOps du tour : 46 150 entrée, 1 893 sortie, 2 requêtes SDK mesurées, raisonnement 501 inclus dans la sortie, 6 DETAIL non additives, estimation Studio 0,0055615 USD.
L'estimation Studio n'est pas une facture. Les deux requêtes SDK mesurées ne prouvent pas l'exhaustivité de tous les contacts HTTP fournisseur.

Acquis Morris du 24/12 conservés : préparation Atlas 0,9–1,9 s ; modèle appliqué attesté ; lecture Git au commit exact ; aucune réalisation ni mutation documentaire. Aucun SLA nouveau.

## Réserves portées

- ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE ; cause historique non établie
- ATLAS-011 et ATLAS-018
- inventaire 2/3
- Playwright ATLAS-007
- six échecs historiques d'intégration
- quatre échecs historiques de révocation C4
- C18 productionInstruction
- `tcmd_28d7af57` UNKNOWN historique
- isolation cookies
- code HTTP historique S4 non conservé
- coût réellement facturé non attesté
- effort appliqué UNVERIFIED
- escalade et délégation LIVE non démontrées
- absence de garantie générale de latence
- N07 CLOSED WITH CARRIED RESERVES
- N08 ACCEPTED WITH CARRIED RESERVES
- réserves historiques A et B conservées

Réserve FinOps complémentaire : le writer peut exclure des contributions additives des mesures de détail observées lorsqu'un agrégat partiel ou incohérent est retenu. Le SDK peut produire `outputTokens=0` par défaut alors que les détails portent une sortie positive. Défaut démontré sur données construites. Non observé LIVE Morris. Dette acceptée pour l'intégration C, à résorber avant qualification finale et STABLE. Critères de sortie : aucune perte silencieuse ; aucun zéro inventé ; couverture partielle explicite ; pas de double comptage ; cohérence agrégat/détails ; tests déterministes adaptés au SDK réel.

Réserve de fidélité Nora : le 26/12, Nora indique que la dernière relecture du dossier 03 a échoué en `REF_UNRESOLVED`, alors qu'une lecture réussie était intervenue ensuite le 24/12. Écart de chronologie, sans prétention de nouvelle lecture.

Aucune de ces réserves n'a été corrigée dans ce cycle.

## PR readiness

Après consolidation :

- seuls les cinq fichiers documentaires modifiés
- arbre web identique `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`
- aucune migration nouvelle
- aucun changement de dépendance
- `git diff --check` PASS
- scan secrets CI `secret_scan=pass`
- merge prospectif sans conflit
- arbre web prospectif `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`

## CI locale

`npm run ci:qualify` dans `projects/sfia-studio-next/web`, base isolée :5436.

- schéma 033 : `fresh_install files=33 latest=033_provider_usage_accounting_scope.sql`
- Vitest : 37/37 PASS, 23 suites
- build CI réussi
- navigateur : 2/2 PASS
- `operator_build_preserved=LBbICKS2A3EWwQoDY-mIZ`
- `LOCAL_CI_QUALIFICATION_COMPLETE`

Aucun test supprimé, neutralisé ou rendu optionnel. Aucun appel Nora/Cursor/Git métier applicatif.

## PR et CI pré-merge

Push fast-forward : `e6ee2a94c` → `0fa9ce828411dd65b62e2b3222e05453cf6f7a7e`
HEAD distant = HEAD local. Arbre web inchangé.

PR : https://github.com/mcleland147/sfia-workspace/pull/716
Titre : `fix(next): integrate ML5 macro-lot C consolidation`
SHA PR : `0fa9ce828411dd65b62e2b3222e05453cf6f7a7e`
Base : `main`
Mergeable : MERGEABLE / CLEAN
Aucune PR concurrente pour cette intégration.

Checks pré-merge, run `51979264850` :

- Detect SFIA Studio Next changes : PASS
- Technical integrity : PASS
- Functional and data integrity : PASS
- Browser journey : PASS
- SFIA Studio Next Required Gate : PASS
- Detect SFIA Studio changes : PASS
- SFIA Studio Required Gate : PASS (contrôle requis ruleset main)
- Build and validate SFIA Studio : SKIPPED — workflow legacy `projects/sfia-studio/**`, hors chemins Next, non requis pour Next

## Merge

Merge commit, deux parents, sans squash ni rebase, sans bypass :

- SHA merge : `0f37383901a3e3298a56352542a6638045aff842`
- Parent 1 : `9d714b9728afd8a0b5097a42622f162cb8a2211f`
- Parent 2 : `0fa9ce828411dd65b62e2b3222e05453cf6f7a7e`
- Merged at : 2026-12-26T17:05:01Z
- Candidat présent dans main : oui
- Arbre web main : `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`
- Diff `9d714b972..0f3738390` : 29 chemins, tous `projects/sfia-studio-next`
- Branche candidate conservée localement et à distance : `fix/next-ml5-consolidation-c` @ `0fa9ce828`

## CI post-merge

Run `51979807563` : https://github.com/mcleland147/sfia-workspace/actions/runs/51979807563
SHA : `0f37383901a3e3298a56352542a6638045aff842`
Conclusion : SUCCESS

- Detect SFIA Studio Next changes : SUCCESS
- Technical integrity : SUCCESS
- Functional and data integrity : SUCCESS
- Browser journey : SUCCESS
- SFIA Studio Next Required Gate : SUCCESS

Le workflow legacy Studio ne s'est pas déclenché au push main : filtre de chemins `projects/sfia-studio/**`. Inapplicable, non requis Next.

## ENV-01 après intégration

DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`, base `sfia_next_dev`.
RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73` @ `8b7e8df73`, base `sfia_next_recette_ml4`.
Runtime inchangé. Merge Git ≠ promotion runtime.

## Git Truth final

- Branche projet : `fix/next-ml5-consolidation-c` @ `0fa9ce828411dd65b62e2b3222e05453cf6f7a7e`
- `origin/main` : `0f37383901a3e3298a56352542a6638045aff842`
- Arbre web HEAD et main : `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`
- Worktree local : seul `.tmp-sfia-review/` non suivi
- Worktree `sfia-workspace` sur `main` local : divergé (`ahead 1258, behind 1167`) et sale (`?? .tmp-sfia-review/`, `?? projects/sfia-studio-next/`). Non synchronisé. Réserve d'état local hors candidat.

## Verdict

INTEGRATION COMPLETE — MACRO-LOT C MERGED ON MAIN —
POST-MERGE CI PASSED — WITH CARRIED RESERVES.

MACRO-LOT A INTEGRATED.
MACRO-LOT B INTEGRATED.
MACRO-LOT C INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT D NOT STARTED.
N07 CLOSED WITH CARRIED RESERVES.
N08 ACCEPTED WITH CARRIED RESERVES.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Prochaine étape : revue indépendante ChatGPT de l'intégration C, puis préparation du macro-lot D pour arbitrage Morris. D n'est pas démarré.
