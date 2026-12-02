# Review Pack FULL — finalisation structurelle et intégration CI

Date : 2026-12-02 10:20 Europe/Paris
Cycle : 8 — Delivery
Profil : Critical
Versioning : NO RELEASE
Review Handoff : required, publish-in-cycle

## Git Truth

Dépôt `mcleland147/sfia-workspace`.

Main `997897fd7cf914771e7d08e8030dc7123fab7d25`. Le socle produit `sfia/next-ml5-integrated-delivery-20261123` est `d265611b19508401df2f53b9808bb6dc04ba4c82`. `origin/main` est ancêtre de ce socle : la branche de travail est 0 derrière et 221 devant avant les commits de ce cycle.

Worktree documentaire `/Users/morris/Projects/sfia-wt-next-docs-20261202`, branche `docs/next-documentary-consolidation-20261202`. Entrée `d265611b`, index vide, D 270 / M 25 / ?? 291. Sortie `5b96ef53cb88e65f3804322724597c4c69c189eb`, index vide, seul `??` restant : `.tmp-sfia-review/`.

Worktree CI `/Users/morris/Projects/sfia-wt-next-ml5-20261123` inchangé : HEAD `d265611b`, D 0, M 10, ?? 51. Aucun reset, clean, stash ni force-push. Aucun merge.

## Sources

Mapping `03aa1ca85fdd8631233738edc87f0b34a428d948`. Preuves cumulées `231310e461c1d8331dece5bb9a174cf5b3015b27`. Snapshot accepté avant la note de pilotage : `21207efd156b1d63cf0847962f2ea32a61842634e33ecd68aea4e066e48f13b6`. Handoff CI `1ac64ab2174d2591387f7a64d7b31ac9e5e0a820`. Contrat parent v1.3 `03f8f15731058e3aa0ea859c44567ef2480c1f56`. Registre analytique v0.7 `3fa6acc9826e2ea2e73d763e55b5d5a732f3d3a2`.

## Rangement

Les 522 destinations du mapping sont présentes et uniques. Avant la note de pilotage, aucun blob final ne divergeait du mapping. Aucun ancien chemin déplacé ne subsistait. Treize dossiers vides laissés par les déplacements ont été retirés. Les 19 fichiers `construction/convergence-openai-studio/ml2-qualification/` restent en place, avec Ensemble 08 et `construction/evidence/`. Quatorze références de code vers `construction/` résolvent toutes.

Un seul lien relatif reste ouvert, la réserve R2 déjà gouvernée : `validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md` vers `construction/28376cd8-26ca-4d04-95ec-34395679e40f`. Aucune cible n'a été inventée.

Les points d'entrée `README.md` et `construction/delivery-history.md` sont conservés. `construction/contrat-specification-macro-lot.md` et `construction/reference-delivery-r5.md` restent à la racine de construction.

La décision Morris du 02/12 est consignée dans `construction/chantiers-actifs/consolidation-harmonisation-referentiel-documentaire.md`. L'analyse sémantique n'est plus une condition d'intégration. Les contenus ne sont ni fusionnés ni réécrits.

Commit : `5fe3679268611c06f1f150eddf09448f067bd368` — `docs(next): finalize the physical documentary structure`.

## CI récupérée

Source : worktree produit, comparée au handoff `1ac64ab2`. Les fichiers locaux plus récents que ce handoff sont conservés. La documentation est rangée dans `exploitation/procedures/integration-continue.md`.

Repris :

- `.github/workflows/sfia-studio-next-ci.yml`
- `web/src/lib/ci-database-gate.ts`
- `web/src/db/client.ts`, garde synthétique uniquement
- `web/scripts/ci/`
- `web/tsconfig.continuous-integration.json`
- `web/vitest.continuous-integration.config.ts`
- `web/playwright.continuous-integration.config.ts`
- `web/tests/continuous-integration/`
- `web/package.json`, seul ajout : `ci:qualify`
- quatre entrées CI déjà rédigées, en tête de `construction/delivery-history.md`
- `web/src/components/figma/held-production-access.ts`, importé par le test CI
- point d'entrée de test `generateReply` dans `web/src/domains/conversation/service.ts`. Les routes HTTP ne le passent pas.

Laissés dans le worktree CI, hors candidat :

- `CursorRealizationSurface.tsx`, `RealizationBilan.tsx`, `RealizationFollowup.tsx`
- `web/tests/unit/derived-consultation-mobilized.test.ts`
- `construction/ml5-as-built-cursor-realization.md`
- `projects/construction/evidence/realization-contract-ux/runtime/calibrated/`
- `.tmp-sfia-review/` de ce worktree

Le document d'exploitation le dit : le module et son test sont repris, le branchement visuel des trois surfaces ne l'est pas. C4-R01 reste ouvert.

Aucun autre workflow n'est modifié. Les tests historiques ne sont ni collectés ni supprimés.

Commit : `d44224ea10e9ec8073ea6ab2baccaf043dfa722d` — `feat(next): integrate the synthetic continuous-integration gate`.

## Qualification locale

`npm run ci:qualify` depuis `projects/sfia-studio-next/web`, base `127.0.0.1:5436` / `sfia_studio_next_ci`, mot de passe synthétique. Durée 66 s.

- Schéma : `fresh_install files=31`, évolution 029, trigger présent.
- Scan : pass.
- Vitest : 36/36.
- Playwright : 2/2.
- Build de production du candidat : succès.
- `operator_build_preserved=MISSING` : ce worktree n'avait pas de `.next` opérateur, et la commande n'en a pas créé.

DEV et RECETTE non modifiés. Aucun appel OpenAI, Cursor, GitHub métier ou web live.

## Résiduel distant et correction

Premier run `46848644764` sur `d44224ea` : Technical integrity pass, Browser journey pass, Functional and data integrity fail, donc `SFIA Studio Next Required Gate` fail.

Trois tests échouaient parce que le job GitHub pose `CI_DATABASE_RUNTIME=github-actions` et le port 5432, alors que deux assertions supposaient le runtime local, et parce que le job d'intégrité ne recevait pas le secret Better Auth synthétique déjà fixé par `scripts/ci/run-controls.sh` et par le job navigateur.

Correction bornée, commit `5b96ef53cb88e65f3804322724597c4c69c189eb` — `fix(next): align the CI database tests with the GitHub runtime` :

- les assertions de port local et de port 5432 fixent explicitement leur runtime ;
- le job d'intégrité reçoit le même secret synthétique et la même URL que le job navigateur.

Rejeu local : 6/6 avec le runtime GitHub, puis 7/7 avec le runtime local, dont la session synthétique.

## PR et checks

PR 692 : https://github.com/mcleland147/sfia-workspace/pull/692
Base `main`. Head `5b96ef53cb88e65f3804322724597c4c69c189eb`. Non mergée.

Run Next `46849403969`, check-runs attachés à ce SHA :

| Check | Résultat |
| --- | --- |
| Detect SFIA Studio Next changes | pass |
| Technical integrity | pass |
| Functional and data integrity | pass |
| Browser journey | pass |
| SFIA Studio Next Required Gate | pass |
| Detect SFIA Studio changes | pass |
| SFIA Studio Required Gate | pass |
| Build and validate SFIA Studio | skipping |

L'endpoint legacy des statuts de commit reste vide. La preuve retenue est la liste des check-runs du SHA.

## Réserves

- C4-R01 ouvert. Le contrôle commun existe, les surfaces du worktree CI ne sont pas dans le candidat.
- C4-R04 ouvert.
- Lien R2 UUID sans cible.
- Couverture fonctionnelle partielle du dispositif CI, déjà décrite dans le handoff `1ac64ab2`.
- Livraison 1 NOT ACCEPTED. Lots non clos. NO RELEASE. NOT ADOPTED.
- Le clone documentaire est shallow. L'ascendance utile vérifiée ici est `merge-base(origin/main, HEAD) = origin/main`.
- STOP avant merge. Revue ChatGPT et GO Morris requis sur `5b96ef53` et sur ces checks.

## Verdict

DOCUMENTARY STRUCTURE FINALIZED
INTEGRATED CANDIDATE COMMITTED
PR OPEN
REMOTE CI VERIFIED

La CI verte ne constitue pas une qualification produit.

R5 IN PROGRESS
ML5 OPEN
NO RELEASE
STABLE NOT AVAILABLE
NOT ADOPTED

END OF REVIEW PACK
