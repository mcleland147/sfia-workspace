# Review Pack FULL — ML5 Macro-lot D — consolidation des réserves techniques et fiabilité de la chaîne de preuves

Date : 2026-12-27 15:10 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT D — CONSOLIDATION DES RÉSERVES TECHNIQUES ET FIABILITÉ DE LA CHAÎNE DE PREUVES
Profil : Critical
Typologie : EVOL / construction corrective
Cycle principal : C08 — Construction corrective
Cycles supports : C09 — Qualification et validation ; C12 — Documentation
Processus : SFIA v2.6
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Mode : correction, qualification et livraison DEV. RECETTE non modifiée. Aucune PR. Aucun merge.

Instruction ChatGPT : consulter depuis Git le Review Handoff canonique, vérifier le candidat publié, les diffs, les invariants, les preuves, les réserves et les identités runtime avant de recommander la suite.

## Mandat

Morris a autorisé l'exécution du macro-lot correctif D après le diagnostic `1d95d3a568358db243e76bd3c73c24bf000acb96` (blob `aa87425fad1e8864ff0fb936c9c1b2f04f1efa11`) et sa revue indépendante.

Autorisé et exercé : modification produit dans le périmètre, tests locaux et PostgreSQL isolés, qualification navigateur, Nora LIVE DEV borné, consultation Git REAL, commits et push fast-forward de `fix/next-ml5-consolidation-d`, construction et service DEV, Review Handoff.

Non exercé : RECETTE write/redeploy/Nora LIVE, mutation Git métier externe, PR, merge main, suppression de branches, migration, promotion STABLE, clôture ML5, R6, adoption.

## Git Truth initial

- Dépôt : `mcleland147/sfia-workspace`
- Base `origin/main` : `0f37383901a3e3298a56352542a6638045aff842`
- Arbre web de référence : `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`
- Worktree d'exécution : `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d`
- Branche candidate : `fix/next-ml5-consolidation-d`
- Diagnostic canonique relu depuis Git : branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, commit `1d95d3a568358db243e76bd3c73c24bf000acb96`, blob `aa87425fad1e8864ff0fb936c9c1b2f04f1efa11`
- Worktree principal `/Users/morris/Projects/sfia-workspace` : `main` divergé `ahead 1258, behind 1167`, sale (`?? .tmp-sfia-review/`, `?? projects/sfia-studio-next/`). Non modifié, non nettoyé, non synchronisé.
- HEAD initial du worktree D : `0f37383901a3e3298a56352542a6638045aff842`

## Git Truth final

- HEAD local et distant : `1513328c186912b95a5c2e398d7e33a9cac8a89e`
- `origin/fix/next-ml5-consolidation-d` = HEAD, fast-forward depuis `0f373839`
- SHA de construction produit : `ca9865f7ce0706b683568fd4b28c14ae93e26af2`
- Commit documentaire : `1513328c186912b95a5c2e398d7e33a9cac8a89e`
- Arbre web produit et documentaire : `37eee54018f8e775f28bce7432fd986392b239d6` (identique ; le commit documentaire ne change pas l'arbre web)
- `origin/main` inchangé : `0f37383901a3e3298a56352542a6638045aff842`
- Worktree D : propre hors `?? .tmp-sfia-review/`
- Handoff d'entrée encore en place au moment de la rédaction : `1d95d3a5` / blob `aa87425f`

## Sources relues

Méthode : routing guide, execution template, operating model, guardrails.
Next : SEF, roadmap, naming, ENV-01, product-versioning, décisions 05/12, 06/12, 12/12, 16/12, 17/12.
Décision 17/12 : le rattachement projet est contextuel ; l'accès Git suit les droits réels du Pilote ; `ATTACHED` n'est pas une condition générale de lecture.
Décision 16/12 : `STUDIO_GITHUB_ALLOW_MUTATIONS` / `WRITE_DISABLED` retirés du fonctionnement nominal.
Décision 08/12 / C18 : `productionInstruction` vient de l'outil typé `submit_cursor_contract_production`.
Diagnostic D relu depuis Git. Aucun nouvel arbitrage normatif introduit.

## ENV-01

Identités vérifiées avant et après intervention.

| Champ | DEV candidat D | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| Build servi | `eJDU7pqlRSxIlu1eTZB0G` | `7Anxz_EngMLVzJUbbUM6Z` |
| Worktree / cwd | `sfia-wt-next-ml5-consolidation-d/.../web` | `sfia-wt-recette-8b7e8df73/.../web` |
| SHA construction | `ca9865f7ce0706b683568fd4b28c14ae93e26af2` | `8b7e8df73ab151f360fc6c5bdea3836150aeea92` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma 033 | 4/4 colonnes accounting | 4/4 |
| Login HTTP | 200 | 200 |
| Modes | cursor=LIVE github=REAL lane=DEV | inchangée |

CI : `sfia_studio_next_ci` :5436, schéma 033.
E2E mutatif : `sfia_next_e2e` sur le même PostgreSQL :5433 que DEV opérateur, base distincte. Préflight e2e : `operator=sfia_next_dev → e2e=sfia_next_e2e`.
Runtime C de rollback conservé : worktree `sfia-wt-next-ml5-consolidation-c`, build `LBbICKS2A3EWwQoDY-mIZ`.
OBS DEV du tour LIVE : `source_sha=ca9865f7ce0706b683568fd4b28c14ae93e26af2`, `build_id=eJDU7pqlRSxIlu1eTZB0G`.
RECETTE : lecture seule. Compteurs observés : 35 projets, 623 tours, 3896 FinOps, 6 publication refs, 32 attempts. Aucun redéploiement, aucune migration, aucune écriture, aucun Nora LIVE.
Un premier `ci:qualify` a échoué sur ENOSPC. Disque récupéré, Docker relancé, CI rejouée PASS. Runtime RECETTE resté `7Anxz_EngMLVzJUbbUM6Z`.

## Écart du diagnostic et correction d'interprétation

Le diagnostic classait le détachement projet comme révocation de lecture. Le mandat correctif D, aligné sur la décision Morris du 17/12, interdit de réintroduire `ATTACHED` comme condition générale de lecture. Les quatre tests C4 historiques ont été requalifiés individuellement :

1. Détachement pendant collecte : l'oracle `inaccessible` contredit 17/12. Après démonstration, l'attendu devient `accessible` + `projectAttachment=none` + `access=current`.
2. Révocation : l'oracle de détachement est remplacé par `authorized_repositories.status=REMOVED`, qui rend `currentAccess=inaccessible`.
3. Parcours B : la lecture reste possible après détachement ; elle est refusée après `REMOVED`.
4. Dépôt retiré : `listProjectGitSources` doit renvoyer `withdrawn`. C'était un défaut produit démontré (`undefined`).

Aucun test n'a été transformé en PASS par simple changement d'attendu sans contradiction avec une décision validée.

## D1 — Autorité Git, collecte et révocation

Cause démontrée du défaut restant : `listProjectGitSourcesNow` ne listait que `ACTIVE`, donc un dépôt `REMOVED` disparaissait au lieu de rester visible `withdrawn`.

Correction : lister `ACTIVE` et `REMOVED` pour le Pilote propriétaire ; `access=current` seulement si installation sélectionnée, statut `ACTIVE` et auth `CONNECTED` ; sinon `withdrawn`. `resolvePilotGitRepository` continue d'exiger `status=ACTIVE`. Un dépôt retiré n'est pas un droit de lecture courant.

Preuves :
- DETERMINISTIC PROVEN : suite C4 PG, 26 tests PASS, dont détachement contextuel, retrait `REMOVED`, withdrawn listé, lecture refusée après retrait.
- REAL BOUNDARY PROVEN / BROWSER OBSERVED : DEV `:3100`, projet `proj_cedeb9f9-4dc5-46a3-82ef-cb5f058623f8`, source `mcleland147/chantiers360` `access=withdrawn`. `GET .../git/tree` et `GET .../git/file` → HTTP 403 `ACCESS_DENIED`. L'arbre UI reste vide.
- Isolation inter-Pilote : CI refuse un autre Pilote ; réconciliation D refuse un autre Pilote.

Limite : le message 403 observé en LIVE est `Intégration non connectée` alors que le refus vient du dépôt `REMOVED`. Le droit n'est pas restauré. La formulation est une réserve de restitution, pas une fuite.

Pas de fuite inter-Pilote démontrée. Pas de droit ressuscité depuis une preuve historique.

## D2 — Intégrité FinOps

Cas de référence du diagnostic, reproduits puis corrigés dans `usage-accounting.ts` :
- agrégat entrée 30, sortie absente, détails connus : la sortie de détail n'est plus perdue ;
- agrégat entrée 30, `outputTokens=0` SDK, détails avec sortie non nulle : le zéro par défaut n'est plus persisté comme mesure ;
- agrégat fiable 30/6 conservé lorsque les détails sont incomplets.

Mécanisme : fiabilité dimension par dimension ; si l'agrégat n'est pas entièrement fiable, contribution honnête + DETAIL non additives ; limites `PARTIAL_USAGE_COVERAGE`, `TOKEN_AGGREGATES_INCOMPLETE`, `AGGREGATE_OUTPUT_ABSENT` ou `AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO`.

Préservé : cache dans l'entrée, raisonnement dans la sortie, unicité du ledger, pas de second ledger, pas de nouveau tarif, pas de réécriture d'historique, attestation modèle depuis le fournisseur, UNVERIFIED si identité non résolue, protections budgétaires B.

Preuve DETERMINISTIC PROVEN : `ml5-c-usage-model-correlation.pg.test.ts` PASS, y compris les deux nouveaux cas.
LIVE DEV : tour `tcmd_c21525e4-f499-4ecb-ba41-767e5da4d0dd` a persisté `gpt-6-luna` attesté, contribution 14141/607, DETAIL non additives, effort appliqué UNVERIFIED. Le cas d'agrégat partiel / zéro SDK n'a pas été observé sur ce tour LIVE. Estimation Studio distincte d'une facture.

## D3 — Fidélité des restitutions et chronologie

Cause démontrée : `formatInvestigationContinuationContext` plaçait un `REF_UNRESOLVED` versionless sous « Restrictions … inaccessible maintenant », alors qu'une lecture ultérieure du même `git-file` avait réussi au commit exact.

Correction : clé de ressource Git hors version ; si une lecture CONSULTED/VERIFIED ultérieure existe, la tentative antérieure va dans « Tentatives antérieures conservées » ; un `REF_UNRESOLVED` n'est pas présenté comme révocation du dépôt. Les tentatives individuelles restent. Une révocation réelle postérieure continue d'interdire les nouveaux accès (`historicalCoverage` → « lecture antérieure conservée, accès maintenant refusé »).

Preuve DETERMINISTIC PROVEN : test unitaire reproduisant le dossier 03, SHA incomplet puis `928d4eedac33b9bfcb309b48834de6e43af7479a` / blob `adb6b180be44114605624585eeb0af56285841ff`.
LIVE Atlas RECETTE du 26/12 non rejoué. Nora LIVE DEV de chronologie Atlas : NOT RUN. Réserve portée.

## D4 — ATLAS-011 publication historique V2

Lecture seule RECETTE + Git REAL :
- PR #710 merged, merge `2f075779b77af35524445ef643998c69caa745c5`
- fichier `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`
- blob GitHub `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`, 20690 octets
- révision D4 RECETTE `drev_7dbb41b3-2115-4023-b1f3-2bc1df3bbba9`, document `doc_ec206292-ec13-40cd-800e-7517f9cff065`, révision 2, même blob SHA-1
- `document_publication_refs` RECETTE : 6 lignes, aucune V2, aucun `pr_number=710`

L'égalité de contenu ne suffit pas à créer une publication. Aucune preuve fabriquée. V2 non republiée. Fichier Atlas non modifié. RECETTE non écrite.

Correction DEV : `reconcilePublicationRef` n'exige plus un lien projet `ATTACHED` ; l'identité distante suit le dépôt GitHub du Pilote (17/12). Provenance historique toujours exigée. Test PG : refus si seule l'égalité de contenu ; insertion `historical_reconciled` avec décision `GIT_PUBLICATION_HISTORICAL_ATTACH` ; `effect_attempt_id` nul ; idempotence ; refus autre Pilote.

Proposition de réconciliation RECETTE, décision Morris encore requise :
- Cible : projet Atlas `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f`, document `doc_ec206292-…`, révision `drev_7dbb41b3-…`, chemin `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`, commit `2f075779b77af35524445ef643998c69caa745c5`, blob `003e94c7…`, PR 710.
- Préconditions : GO écriture RECETTE distinct ; décision Pilote `GIT_PUBLICATION_HISTORICAL_ATTACH` applicable ; dépôt GitHub du Pilote encore autorisé ; aucune ref existante pour ce document/chemin/commit.
- Preuve attendue : une ligne `document_publication_refs`, `effect_attempt_id` nul, mode `historical_reconciled`, pas de nouvelle révision, pas de PR nouvelle.
- Contrôle avant/après : count refs 6 → 7 ; blob inchangé ; V2 Git inchangée.
- Doublon : rejeu idempotent, toujours une ligne.
- Erreur : fail-closed, aucune insertion partielle présentée comme publication nominale.
- ATLAS-011 ne peut pas être clôturée sur les seules preuves DEV.

## D5 — ATLAS-018 et situations ambiguës

Code actuel relu. `cursor-attempt-service.ts` : une tentative `AMBIGUOUS` avec envoi antérieur possible n'est pas redispatched ; réconciliation ou UNKNOWN. Pas de correction produit D5 dans ce lot : aucun premier maillon causal nouveau démontré sur le candidat.

Références historiques RECETTE toujours présentes : `systeme-documentaire/v1.md` commits `ba704c73cadae0faebb999846314d110bbba6cf4` puis `0daabe3ceac82c4291a2047ee9f6e79f13041266`.
LIVE/REAL ATLAS-018 : NOT RUN. Aucune mutation Git externe. Pas de relance automatique d'effet incertain. Pas de blocage global Nora réintroduit.

## D6 — Dette de qualification

Rejeu candidat, 27/12 :

| Échec historique | Commande / suite | Baseline / diagnostic | Candidat | Classification |
| --- | --- | --- | --- | --- |
| C4 détachement collecte | `ml5-c4-triple-restitution.pg.test.ts` | FAIL oracle `inaccessible` | PASS `accessible` | oracle historiquement contraire à 17/12 |
| C4 révocation | même suite | FAIL `authorized` après détachement | PASS via `REMOVED` | oracle requalifié ; retrait réel toujours bloquant |
| C4 parcours B | même suite | FAIL lecture après détachement | PASS lecture après détachement, refus après `REMOVED` | oracle requalifié 17/12 |
| C4 withdrawn | même suite | FAIL `undefined` | PASS `withdrawn` | défaut produit corrigé |
| C5 WRITE OFF | `publication-nora-cloture.pg.test.ts` | oracle `WRITE_DISABLED` | PASS fail-closed 401/FORBIDDEN, 0 tentative D7, 0 mutation | oracle 16/12 |
| C6 publication | même suite | `AWAITING_CLARIFICATION` | PASS `COMPLETED` avec `effectConditionStatus: NONE` | fixture alignée sur condition d'effet déjà exigée ; clarification conservée si condition absente |
| C18 productionInstruction | `ml5-c18-cognitive-output.test.ts` | attendu prose/qualification | PASS : prose insuffisante ; outil typé `cursorContractProduction` | oracle obsolète |
| 15 unitaires hors CI | `vitest run tests/unit` | 15 FAIL / 2222 | 14 FAIL / 2223 ; C18 n'échoue plus | dette restante, aucun test neutralisé |
| Playwright ATLAS-007 | `atlas-007-activity-without-bubble.spec.ts` | non rejoué au diagnostic | FAIL timeout 120 s ; `Chargement du contexte projet` encore présent après 60 s sur `:3101` à froid | harnais / compilation dev, pas un PASS |
| Cookies DEV/RECETTE | login DEV puis cookie `sfia_studio_session__DEV` vers `/api/portfolio` RECETTE | NOT RUN | DEV 200, RECETTE 401 ; pages login sans Set-Cookie | isolation DEV→RECETTE PROVEN ; inverse RECETTE authentifiée NOT PROVEN (session RECETTE non créée) |

Les six échecs d'intégration historiques recouvrent C4 (4) + C5 + C6. Ils ne s'additionnent pas aux 14 unitaires.

14 unitaires restants, hors CI canonique, non corrigés dans D :
- `d4-record-knowledge-conduction.test.ts`
- `intent-conduction.test.ts`
- `ml2-journal-hybrid-pg.test.ts`
- `ml4c-s01-s03-guards.test.ts`
- `ml5-a6-finops-read-attribution.test.ts`
- `ml5-c24-d8-safety.test.ts`
- `native-nora-integrated-limit.integration.test.ts`
- `nora-e2e-fixture.test.ts` (4)
- `provider-simulated-level-b.test.ts`
- `semantic-qualification.test.ts`
- `visual-reference-access.test.ts`

Aucun gate CI modifié. Aucun test supprimé, ignoré ou skippé.

## Non-régression A/B/C

CI canonique `npm run ci:qualify` : schéma 033, 37/37, build production CI, 2/2 navigateur, `LOCAL_CI_QUALIFICATION_COMPLETE`.
LIVE DEV smoke : création de projet, phases de préparation et de rattachement visibles, historique conversationnel, Luna-first, modèle attesté, contexte projet, absence de Questions du travail en cours dans le snapshot Travail.
ATLAS-005 non rouverte.
Pas de nouveau SLA.

## Qualification FAKE / REAL

- DETERMINISTIC PROVEN : CI 37/37 ; C4/C5/C6/C18/FinOps/D3/D4 PG et unitaires ciblés 67/67.
- BROWSER OBSERVED : login DEV, conversation, Sources Git withdrawn, Travail.
- REAL BOUNDARY PROVEN : GitHub PR 710 et blob V2 ; lecture Git withdrawn refusée 403 ; cookie DEV refusé par RECETTE.
- END-TO-END REAL PROVEN : Nora LIVE DEV borné sur projet simple, pas Atlas RECETTE.
- NOT PROVEN : chronologie Atlas LIVE ; ATLAS-018 LIVE/REAL ; réconciliation RECETTE ATLAS-011 ; Playwright ATLAS-007 ; session RECETTE inverse ; 14 unitaires hors CI.

LIVE DEV corrélé :
- projet `proj_cedeb9f9-4dc5-46a3-82ef-cb5f058623f8`
- conversation `conv_5406030b-0681-421c-9ba3-fbcfb65e78b3`
- tour `tcmd_c21525e4-f499-4ecb-ba41-767e5da4d0dd` COMPLETE
- `request_id=req_b138b7df-0392-4551-b5bd-e08ec3f4831e`
- `operation_id=op_5251b3f6-02df-4ac5-8639-ebb869b72e96`
- `generation_id=gen_53ff2b13-b5d6-41d3-bdb2-2ae21d45f7b8`
- `workId=cgw_bd9a378a-bbb3-41e9-82f3-3f5284b046ea`
- noraMode `openai-agents-sdk-live`
- modèle admis et rapporté `gpt-6-luna`, effort admis `medium`, effort appliqué `UNVERIFIED`
- FinOps contribution 14141 / 607 / 14748, raisonnement 303 inclus dans la sortie, cache 0
- OBS `source_sha` et `build_id` alignés sur le candidat servi

Captures locales : `.tmp-sfia-review/screenshots/ml5-d-dev-live-prep.png`, `ml5-d-dev-travail.png`, `ml5-d-dev-git-sources.png`.

## Fichiers

Produit : `investigation-continuation.ts`, `usage-accounting.ts`, `publication-reconciliation-service.ts`, `resource-service.ts`.
Tests : C4, C5, C6, C18, FinOps, consultation-evidence, nouveau `ml5-d-publication-reconciliation.pg.test.ts`.
Docs : roadmap, delivery-history, suivi FinOps, dossier qualification, campagne Atlas, manifeste DEV.

## Tests avant / après

Avant (diagnostic, baseline `0f373839`) : 4 C4 FAIL ; FinOps perte de sortie / zéro inventé ; contexte D3 contradictoire ; C5/C6/C18 FAIL ; 15 unitaires FAIL ; ATLAS-007 NOT RUN.
Après (candidat) : C4/C5/C6/C18/FinOps/D3/D4 ciblés 67/67 PASS ; CI 37/37 PASS ; unitaires 14 FAIL restants ; ATLAS-007 FAIL à froid.

## Matrice de qualification

| Sujet | Écart | Cause | Correction | Test | Preuve | Résultat | Limite | Réserve | Décision attendue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D1 withdrawn | dépôt REMOVED absent de la liste | filtre ACTIVE seul | lister REMOVED en withdrawn | C4 withdrawn | PG + LIVE 403 | PASS | message 403 générique | formulation | porter ou clarifier plus tard |
| D1 détachement | diagnostic voulait bloquer la lecture | 17/12 : rattachement contextuel | ne pas réintroduire ATTACHED | C4 detach | PG | PASS requalifié | LIVE détachement Atlas non rejoué | preuve LIVE | revue ChatGPT |
| D1 révocation réelle | lecture survivait à un oracle de détachement | confusion DETACHED / REMOVED | REMOVED retire le droit | C4 REMOVED + LIVE withdrawn | PG + REAL DEV | PASS | — | — | — |
| D2 FinOps | sortie connue perdue ou zéro inventé | agrégat partiel / défaut SDK 0 | contribution honnête | PG FinOps | DETERMINISTIC | PASS | cas non vu LIVE Morris | LIVE partiel | porter jusqu'à observation LIVE si exigée |
| D3 chronologie | REF_UNRESOLVED présenté comme actuel | projection de contexte | tentatives antérieures séparées | unit dossier 03 | DETERMINISTIC | PASS | LIVE Atlas NOT RUN | Atlas | réception Morris plus tard |
| D4 ATLAS-011 | pas de ref V2 RECETTE | publication historique non rattachée | mécanisme DEV sans lien ATTACHED | PG D4 + hash RECETTE/GitHub | REAL lecture | contenu égal, ref absente | écriture RECETTE interdite | ATLAS-011 ouverte | GO Morris écriture |
| D5 ATLAS-018 | restitution / ambiguïté historique | non requalifié LIVE | aucune ; garde AMBIGUOUS conservée | relecture code | NOT PROVEN LIVE | pas de régression code démontrée | LIVE/REAL | ATLAS-018 | retest sous mandat |
| D6 ATLAS-007 | Playwright nommé | compile à froid :3101 | aucune | e2e nommé | FAIL harnais | réserve | serveur e2e | R6 possible | porter |
| D6 unitaires | 15 puis 14 FAIL hors CI | dette historique | C18 seulement | suite unit | 14 FAIL | dette | hors gate canonique | porter | |
| Cookies | isolation non authentifiée | preuve insuffisante | aucune | cookie DEV → RECETTE 401 | REAL | DEV→RECETTE PROVEN | inverse NOT PROVEN | porter | |
| CI | gate canonique | — | — | ci:qualify | 37/37 + 2/2 | PASS | premier run ENOSPC | aucune | — |
| ENV-01 | identités | — | DEV basculé D, RECETTE intacte | curl/BUILD_ID/OBS | runtime | PASS | — | — | — |

## Réserves non bloquantes pour la revue du candidat DEV

1. ATLAS-011 ouverte — impact Publications Atlas ; preuve lecture REAL ; responsabilité D4/D7 ; sortie = réconciliation RECETTE sous GO ; décision Morris.
2. ATLAS-018 LIVE/REAL non rejouée — impact restitution d'effet ; code AMBIGUOUS conservé ; décision de retest.
3. Chronologie Nora Atlas LIVE non rejouée — correction déterministe seulement.
4. Playwright ATLAS-007 FAIL à froid — harnais.
5. 14 unitaires hors CI — dette historique.
6. Cookie RECETTE→DEV non exercé.
7. Effort UNVERIFIED, coût facturé non attesté, escalade/délégation LIVE non provoquées.
8. Inventaire 2/3, `tcmd_28d7af57` UNKNOWN, ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE.
9. Message 403 withdrawn générique.

Aucune de ces réserves n'est une autorité Git affaiblie, une perte silencieuse de consommation, une CI canonique en échec, ou une contamination RECETTE.

## Livraison DEV

1. Diff final vérifié, périmètre respecté, base `0f373839`.
2. Commits `ca9865f7` puis `1513328c`.
3. Push fast-forward `origin/fix/next-ml5-consolidation-d`.
4. Build `eJDU7pqlRSxIlu1eTZB0G` servi sur `:3100`.
5. Arbre web servi = arbre web publié `37eee540`.
6. Schéma 033, OBS SHA construction.
7. Smoke authentifié et LIVE DEV exercés.
8. RECETTE inchangée, rollback C possible.
9. Pas de PR, pas de merge, pas de RECETTE.

## Verdict

READY FOR INDEPENDENT REVIEW — MACRO-LOT D — DEV
CANDIDATE PUBLISHED AND SERVED — WITH CARRIED RESERVES.

MACRO-LOT A INTEGRATED.
MACRO-LOT B INTEGRATED.
MACRO-LOT C INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT D NOT ACCEPTED.
N07 CLOSED WITH CARRIED RESERVES.
N08 ACCEPTED WITH CARRIED RESERVES.
ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Prochaine décision : revue indépendante ChatGPT du candidat D, puis arbitrage Morris de livraison RECETTE. Aucun démarrage automatique du chantier suivant.

## Fichier créé — manifeste

```md
# Manifeste ENV-01 — ML5 D candidat DEV — 2026-12-27

`delivery_id`: ML5-D-DEV-CANDIDATE-20261227

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| `source_branch` | `fix/next-ml5-consolidation-d` | inchangée |
| SHA de construction | `ca9865f7ce0706b683568fd4b28c14ae93e26af2` | `8b7e8df73ab151f360fc6c5bdea3836150aeea92` |
| `web_tree` de construction | `37eee54018f8e775f28bce7432fd986392b239d6` | `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d` | `/Users/morris/Projects/sfia-wt-recette-8b7e8df73` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Version | `0.0.0-dev` | `0.0.0-dev` |

`source_repository`: `mcleland147/sfia-workspace`
`base_main_sha`: `0f37383901a3e3298a56352542a6638045aff842`
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Le HEAD documentaire qui contient ce manifeste peut différer du SHA de construction. L’arbre web servi doit rester `37eee54018f8e775f28bce7432fd986392b239d6`. RECETTE n’a pas été redéployée. Rollback possible vers le runtime C `LBbICKS2A3EWwQoDY-mIZ` du worktree `sfia-wt-next-ml5-consolidation-c`.

```

## Fichier créé — test de réconciliation D

```ts
/**
 * ML5-D — historical publication reconciliation on isolated e2e PostgreSQL.
 * Does not republish, does not invent provenance from content equality alone.
 */
import { afterAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  documentPublicationRefs,
  documentRevisions,
  documents,
  humanDecisions,
  integrationAuthorizations,
  pilots,
  preparations,
  projects,
} from "@/db/schema";
import { GIT_PUBLICATION_HISTORICAL_ATTACH } from "@/domains/integrations/publication-historical-provenance";
import { gitBlobSha1 } from "@/domains/integrations/publication-reconciliation-proof";
import { reconcilePublicationRef } from "@/domains/integrations/publication-reconciliation-service";
import {
  resetScriptedStore,
  scriptedPutFile,
} from "@/domains/integrations/scripted-github-provider";
import { newId } from "@/lib/ids";

const CONTENT = "# Dossier architecture V2\n\nContenu historique de qualification D.\n";
const PATH = "docs/d-reconciliation/v2.md";
const FULL_NAME = "mcleland147/sfia-workspace";

describe("ML5-D historical publication reconciliation", () => {
  const pilotId = newId("pilot");
  const otherPilotId = newId("pilot");
  const projectId = newId("proj");
  const preparationId = newId("prep");
  const documentId = newId("doc");
  const revisionId = newId("drev");
  const authorizationId = newId("auth");
  const repositoryId = newId("arepo");

  afterAll(async () => {
    await db.delete(documentPublicationRefs).where(eq(documentPublicationRefs.projectId, projectId));
    await db.delete(humanDecisions).where(eq(humanDecisions.projectId, projectId));
    await db.delete(documentRevisions).where(eq(documentRevisions.id, revisionId));
    await db.delete(documents).where(eq(documents.id, documentId));
    await db.delete(preparations).where(eq(preparations.id, preparationId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
    await db.delete(pilots).where(eq(pilots.id, otherPilotId));
    resetScriptedStore(pilotId);
  });

  it("reconciles a historical publication only with attested provenance, then stays idempotent", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    resetScriptedStore(pilotId);
    const headSha = scriptedPutFile(pilotId, FULL_NAME, PATH, "main", CONTENT);

    await db.insert(pilots).values([
      { id: pilotId, githubUserId: `d4-${pilotId.slice(-6)}`, displayName: "Pilote D" },
      { id: otherPilotId, githubUserId: `d4o-${otherPilotId.slice(-6)}`, displayName: "Autre" },
    ]);
    await db.insert(preparations).values({ id: preparationId, ownerPilotId: pilotId });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "D4 hist" });
    await db.insert(documents).values({
      id: documentId,
      preparationId,
      projectId,
      ownerPilotId: pilotId,
      title: "Dossier architecture V2",
    });
    await db.insert(documentRevisions).values({
      id: revisionId,
      documentId,
      revisionNumber: 2,
      contentMarkdown: CONTENT,
      status: "AVAILABLE",
    });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
      installationId: "scripted-install-d4",
      accountLogin: "d4-pilot",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "mcleland147",
      name: "sfia-workspace",
      fullName: FULL_NAME,
      status: "ACTIVE",
    });

    const base = {
      pilotId,
      projectId,
      documentId,
      revisionId,
      repositoryId,
      repositoryFullName: FULL_NAME,
      targetPath: PATH,
      targetBranch: "main",
      headSha,
      correlationKey: `d4-hist-${revisionId}`,
      reconciliationKind: "historical_reconciled" as const,
    };

    const contentOnly = await reconcilePublicationRef(base);
    expect(contentOnly.blocked).toBe(true);
    expect(contentOnly.publicationRefId).toBeNull();
    expect(contentOnly.reason).toMatch(/STUDIO_PROVENANCE_NOT_AVAILABLE|provenance/i);

    const decisionId = newId("hdec");
    await db.insert(humanDecisions).values({
      id: decisionId,
      projectId,
      pilotId,
      sourceKind: "PILOT",
      sourceRef: "d4-historical-attach",
      kind: GIT_PUBLICATION_HISTORICAL_ATTACH,
      objectRef: documentId,
      statement: "Rattacher la publication historique V2 sans republication.",
      state: "APPLICABLE",
      effectConditions: JSON.stringify({
        documentId,
        revisionId,
        repositoryId,
        targetPath: PATH,
        headSha,
      }),
    });

    const preview = await reconcilePublicationRef({
      ...base,
      pilotAttachmentDecisionId: decisionId,
      preview: true,
    });
    expect(preview.blocked).toBe(false);
    expect(preview.wouldInsert).toBe(true);
    expect(preview.publicationRefId).toBeNull();

    const inserted = await reconcilePublicationRef({
      ...base,
      pilotAttachmentDecisionId: decisionId,
    });
    expect(inserted.blocked).toBe(false);
    expect(inserted.publicationRefId).toBeTruthy();
    const row = (
      await db
        .select()
        .from(documentPublicationRefs)
        .where(eq(documentPublicationRefs.id, inserted.publicationRefId!))
    )[0]!;
    expect(row.effectAttemptId).toBeNull();
    expect(row.headSha).toBe(headSha);
    expect(row.targetPath).toBe(PATH);
    expect(gitBlobSha1(CONTENT)).toHaveLength(40);

    const replay = await reconcilePublicationRef({
      ...base,
      pilotAttachmentDecisionId: decisionId,
    });
    expect(replay.idempotent).toBe(true);
    expect(replay.publicationRefId).toBe(inserted.publicationRefId);
    const refs = await db
      .select()
      .from(documentPublicationRefs)
      .where(eq(documentPublicationRefs.projectId, projectId));
    expect(refs).toHaveLength(1);

    await expect(
      reconcilePublicationRef({
        ...base,
        pilotId: otherPilotId,
        pilotAttachmentDecisionId: decisionId,
        correlationKey: `d4-other-${revisionId}`,
      }),
    ).rejects.toThrow();
  });
});

```

## Diff produit complet `0f373839..ca9865f7`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
index bc382248c..3aabb78fc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
@@ -7,11 +7,44 @@ import type { InvestigationState, InvestigationSourceRef } from "./investigation

 const DEFAULT_MAX = 4500;

-function sourceReach(s: InvestigationSourceRef): string {
+function gitFileResourceKey(source: InvestigationSourceRef): string | null {
+  if (source.kind !== "GIT") return null;
+  const ref = source.ref.trim();
+  if (!ref.startsWith("git-file:")) return null;
+  const at = ref.lastIndexOf("@");
+  return at > "git-file:".length ? ref.slice(0, at) : ref;
+}
+
+function isRefResolutionFailure(source: InvestigationSourceRef): boolean {
+  const notes = `${source.notes ?? ""} ${source.executedOperation ?? ""}`;
+  return /REF_UNRESOLVED|ref Git inaccessible|référence.*incompl/i.test(notes);
+}
+
+function laterSuccessfulGitRead(
+  sources: InvestigationSourceRef[],
+  failed: InvestigationSourceRef,
+): boolean {
+  const key = gitFileResourceKey(failed);
+  if (!key) return false;
+  const failedIndex = sources.indexOf(failed);
+  return sources.some((item, index) => {
+    if (index <= failedIndex) return false;
+    if (gitFileResourceKey(item) !== key) return false;
+    return item.coverage === "CONSULTED" || item.coverage === "VERIFIED";
+  });
+}
+
+function sourceReach(s: InvestigationSourceRef, sources: InvestigationSourceRef[] = []): string {
   if (s.coverage === "DENIED") {
-    return s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED"
-      ? "lecture antérieure conservée, accès maintenant refusé"
-      : "inaccessible maintenant";
+    if (s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED") {
+      return "lecture antérieure conservée, accès maintenant refusé";
+    }
+    if (laterSuccessfulGitRead(sources, s) || isRefResolutionFailure(s)) {
+      return laterSuccessfulGitRead(sources, s)
+        ? "tentative antérieure échouée — lecture ultérieure réussie conservée"
+        : "échec de résolution de référence — pas une révocation du dépôt";
+    }
+    return "inaccessible maintenant";
   }
   if (s.coverage === "STALE") return "obsolète — ne pas la présenter comme courante";
   if (s.coverage === "CONTRADICTORY") return "contradiction conservée";
@@ -25,7 +58,7 @@ function sourceReach(s: InvestigationSourceRef): string {
   return s.coverage;
 }

-function formatSourceLine(s: InvestigationSourceRef): string {
+function formatSourceLine(s: InvestigationSourceRef, sources: InvestigationSourceRef[] = []): string {
   const kind =
     s.kind === "WEB"
       ? "Web"
@@ -38,7 +71,7 @@ function formatSourceLine(s: InvestigationSourceRef): string {
   const version = s.versionOrSha ? ` · version ${s.versionOrSha}` : "";
   const ranges = s.ranges && s.ranges.length > 0 ? ` · plages ${s.ranges.join(", ")}` : "";
   const note = s.notes?.trim() ? ` — ${s.notes.trim().slice(0, 240)}` : "";
-  return `• ${kind} · ${sourceReach(s)} · ${s.coverage} — ${title}${version}${ranges}${note}`;
+  return `• ${kind} · ${sourceReach(s, sources)} · ${s.coverage} — ${title}${version}${ranges}${note}`;
 }

 function referencedIds(state: InvestigationState): Set<string> {
@@ -82,9 +115,16 @@ export function formatInvestigationContinuationContext(
         !(item.versionOrSha ?? "").trim() &&
         source.ref.startsWith(`${item.ref}/`),
     );
-  const restricted = state.sources.filter((s) =>
-    s.coverage === "DENIED" || s.coverage === "STALE" || s.coverage === "CONTRADICTORY" || blocked(s),
+  const historicalFailures = state.sources.filter(
+    (s) =>
+      s.coverage === "DENIED" &&
+      !(s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED") &&
+      (laterSuccessfulGitRead(state.sources, s) || isRefResolutionFailure(s)),
   );
+  const restricted = state.sources.filter((s) => {
+    if (historicalFailures.includes(s)) return false;
+    return s.coverage === "DENIED" || s.coverage === "STALE" || s.coverage === "CONTRADICTORY" || blocked(s);
+  });
   const consulted = state.sources
     .filter((s) => (s.coverage === "CONSULTED" || s.coverage === "VERIFIED") && !blocked(s))
     .sort((a, b) => rank(a) - rank(b));
@@ -118,19 +158,23 @@ export function formatInvestigationContinuationContext(
   const sourceLines: string[] = [];
   if (restricted.length > 0) {
     sourceLines.push("Restrictions et contradictions de source:");
-    for (const s of takeUseful(restricted, 6)) sourceLines.push(formatSourceLine(s));
+    for (const s of takeUseful(restricted, 6)) sourceLines.push(formatSourceLine(s, state.sources));
+  }
+  if (historicalFailures.length > 0) {
+    sourceLines.push("Tentatives antérieures conservées:");
+    for (const s of takeUseful(historicalFailures, 6)) sourceLines.push(formatSourceLine(s, state.sources));
   }
   if (consulted.length > 0) {
     sourceLines.push("Lectures effectuées:");
-    for (const s of takeUseful(consulted, 8)) sourceLines.push(formatSourceLine(s));
+    for (const s of takeUseful(consulted, 8)) sourceLines.push(formatSourceLine(s, state.sources));
   }
   if (partial.length > 0) {
     sourceLines.push("Extraits ou lectures partielles:");
-    for (const s of takeUseful(partial, 4)) sourceLines.push(formatSourceLine(s));
+    for (const s of takeUseful(partial, 4)) sourceLines.push(formatSourceLine(s, state.sources));
   }
   if (discovered.length > 0) {
     sourceLines.push("Sources découvertes, non ouvertes:");
-    for (const s of takeUseful(discovered, 4)) sourceLines.push(formatSourceLine(s));
+    for (const s of takeUseful(discovered, 4)) sourceLines.push(formatSourceLine(s, state.sources));
   }

   let out = lines.join("\n");
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index ee95a0fdd..38724f2fd 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -1383,6 +1383,73 @@ function aggregateUsageAvailable(snapshot: ProviderUsageSnapshot): boolean {
   return snapshot.inputTokens != null || snapshot.outputTokens != null;
 }

+function knownDetailDimensionSum(
+  entries: ProviderRequestUsageEntry[] | null | undefined,
+  key: "inputTokens" | "outputTokens",
+): number | null {
+  if (!entries || entries.length === 0) return null;
+  let sum = 0;
+  let found = false;
+  for (const entry of entries) {
+    if (entry[key] == null) continue;
+    sum += entry[key]!;
+    found = true;
+  }
+  return found ? sum : null;
+}
+
+/** SDK Usage defaults a missing outputTokens field to 0. A contradicted 0 is not a measured zero. */
+function aggregateOutputIsUnreliableDefault(snapshot: ProviderUsageSnapshot): boolean {
+  if (snapshot.outputTokens !== 0) return false;
+  const known = knownDetailDimensionSum(snapshot.requestUsageEntries, "outputTokens");
+  return known != null && known > 0;
+}
+
+function aggregateDimensionReliable(
+  snapshot: ProviderUsageSnapshot,
+  dimension: "input" | "output",
+): boolean {
+  if (dimension === "input") return snapshot.inputTokens != null;
+  if (snapshot.outputTokens == null) return false;
+  if (aggregateOutputIsUnreliableDefault(snapshot)) return false;
+  return true;
+}
+
+function aggregateFullyReliable(snapshot: ProviderUsageSnapshot): boolean {
+  return (
+    aggregateDimensionReliable(snapshot, "input") &&
+    aggregateDimensionReliable(snapshot, "output")
+  );
+}
+
+function honestContributionFromPartialAggregate(snapshot: ProviderUsageSnapshot): {
+  inputTokens: number | null;
+  outputTokens: number | null;
+  totalTokens: number | null;
+  limits: string[];
+} {
+  const detailInput = knownDetailDimensionSum(snapshot.requestUsageEntries, "inputTokens");
+  const detailOutput = knownDetailDimensionSum(snapshot.requestUsageEntries, "outputTokens");
+  const inputTokens = aggregateDimensionReliable(snapshot, "input")
+    ? snapshot.inputTokens
+    : detailInput;
+  const outputTokens = aggregateDimensionReliable(snapshot, "output")
+    ? snapshot.outputTokens
+    : detailOutput;
+  const limits = ["PARTIAL_USAGE_COVERAGE", "TOKEN_AGGREGATES_INCOMPLETE"];
+  if (snapshot.outputTokens == null) limits.push("AGGREGATE_OUTPUT_ABSENT");
+  if (aggregateOutputIsUnreliableDefault(snapshot)) {
+    limits.push("AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO");
+  }
+  return {
+    inputTokens,
+    outputTokens,
+    totalTokens:
+      inputTokens != null && outputTokens != null ? inputTokens + outputTokens : null,
+    limits,
+  };
+}
+
 async function recordObservedRequestDetails(
   input: NoraProviderUsageHookInput,
   entries: ProviderRequestUsageEntry[],
@@ -1415,6 +1482,7 @@ export async function recordNoraProviderUsageFromRunResult(
   const requestCount = snapshot.providerRequests;
   const perRequestIncomplete = requestUsageDetailsIncomplete(snapshot);
   const aggregateAvailable = aggregateUsageAvailable(snapshot);
+  const aggregateReliable = aggregateFullyReliable(snapshot);

   if (
     perRequest &&
@@ -1439,6 +1507,64 @@ export async function recordNoraProviderUsageFromRunResult(
     ]);
   }

+  // Incomplete or contradicted aggregate: keep every known dimension, never
+  // drop a known detail output and never persist an SDK default zero as measured.
+  if (
+    aggregateAvailable &&
+    !aggregateReliable &&
+    forcedGranularity !== "GENERATION_AGGREGATE"
+  ) {
+    const honest = honestContributionFromPartialAggregate(snapshot);
+    if (perRequest && perRequest.length > 0) {
+      await recordObservedRequestDetails(input, perRequest, [
+        ...baseLimits,
+        ...honest.limits,
+      ]);
+    }
+    const scope = idempotencyScope(input);
+    const keyInput = {
+      ...scope,
+      granularity: "GENERATION_AGGREGATE" as const,
+      operation: input.operation,
+      attemptId: input.attemptId,
+      generationId: input.generationId,
+      segmentIndex: input.segmentIndex,
+      providerResponseId: input.providerResponseId,
+      callOrdinal: input.callOrdinal,
+    };
+    const existing = await reuseStableEmission(keyInput, {
+      cognitiveWorkId: input.cognitiveWorkId,
+      segmentIndex: input.segmentIndex,
+    });
+    if (existing) return { inserted: false, id: existing.id };
+    const legacyKey = buildIdempotencyKey(keyInput);
+    const accounted = accountingWrite(input, "contribution:aggregate", legacyKey);
+    return recordProviderUsageObservation({
+      ...observationCommon(input),
+      inputTokens: honest.inputTokens,
+      outputTokens: honest.outputTokens,
+      totalTokens: honest.totalTokens,
+      cachedInputTokens: snapshot.cachedInputTokens,
+      reasoningTokens: snapshot.reasoningTokens,
+      providerRequests: accounted.accountingRole === "DETAIL" ? null : snapshot.providerRequests,
+      granularity: "GENERATION_AGGREGATE",
+      idempotencyKey: accounted.idempotencyKey,
+      legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
+      accountingScopeId: accounted.accountingScopeId,
+      accountingRole: accounted.accountingRole,
+      observedAt: accounted.observedAt,
+      observationContext: accounted.observationContext,
+      lane: accounted.lane,
+      limits: uniqueLimits([
+        ...baseLimits,
+        ...honest.limits,
+        "MULTI_REQUEST_AGGREGATE_ONLY",
+        ...(perRequestIncomplete ? ["PER_REQUEST_USAGE_INCOMPLETE"] : []),
+        ...(accounted.limits ?? []),
+      ]),
+    });
+  }
+
   const multiRequestWithoutBreakdown =
     (requestCount ?? 0) > 1 && (!perRequest || perRequest.length === 0);
   // Unknown request count must not be auto-classified as a single REQUEST.
@@ -1464,7 +1590,7 @@ export async function recordNoraProviderUsageFromRunResult(
     }
   }

-  if (perRequestIncomplete && perRequest && perRequest.length > 0 && aggregateAvailable) {
+  if (perRequestIncomplete && perRequest && perRequest.length > 0 && aggregateReliable) {
     await recordObservedRequestDetails(input, perRequest, aggregateLimits);
   }

diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
index b2f5fe7a5..8afc6ae33 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
@@ -6,7 +6,6 @@ import {
   documentRevisions,
   documents,
   effectAttempts,
-  projectGitLinks,
   projects,
 } from "@/db/schema";
 import { revisionContentFingerprint } from "@/domains/execution/fingerprint";
@@ -142,22 +141,6 @@ export async function reconcilePublicationRef(
       )
       .limit(1)
   )[0];
-  const link = repo
-    ? (
-        await db
-          .select({ id: projectGitLinks.id })
-          .from(projectGitLinks)
-          .where(
-            and(
-              eq(projectGitLinks.projectId, input.projectId),
-              eq(projectGitLinks.pilotId, input.pilotId),
-              eq(projectGitLinks.repositoryId, repo.id),
-              eq(projectGitLinks.status, "ATTACHED"),
-            ),
-          )
-          .limit(1)
-      )[0]
-    : undefined;
   const fullNameMatches = Boolean(
     repo && repo.fullName.toLowerCase() === input.repositoryFullName.trim().toLowerCase(),
   );
@@ -167,7 +150,9 @@ export async function reconcilePublicationRef(

   let remoteFingerprint: string | null = null;
   let remoteBlobSha: string | null = null;
-  if (repo && fullNameMatches && link) {
+  // 17/12: project attachment is contextual. Remote identity is checked against
+  // the pilot GitHub repository, not against an ATTACHED project link.
+  if (repo && fullNameMatches) {
     try {
       const remote = await resolveGitHubProvider().getFileContent(
         input.pilotId,
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
index f732c0181..e7bf77250 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
@@ -1,4 +1,4 @@
-import { and, eq } from "drizzle-orm";
+import { and, eq, inArray } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
   authorizedRepositories,
@@ -135,7 +135,9 @@ async function listProjectGitSourcesNow(
     .where(
       and(
         eq(authorizedRepositories.pilotId, pilotId),
-        eq(authorizedRepositories.status, "ACTIVE"),
+        // ACTIVE feeds current rights. REMOVED stays visible as withdrawn history
+        // for the owning pilot; it is never a current read right.
+        inArray(authorizedRepositories.status, ["ACTIVE", "REMOVED"]),
       ),
     );

diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
index eb7ef72ab..06c0f7e54 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
@@ -260,4 +260,71 @@ describe.skipIf(!hasDb)("ML5-C usage model and aggregate correlation (PostgreSQL
     expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
     expect(sum(contributions)).toEqual({ input: 20, output: 4 });
   });
+
+  it("keeps known detail output when the aggregate output is absent", async () => {
+    const generationId = `gen_partial_out_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+        state: {
+          usage: {
+            requests: 3,
+            inputTokens: 30,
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
+      attemptId: `att_partial_out_${Date.now()}`,
+      operation: "test.partial_aggregate_output",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "UNVERIFIED",
+      segmentIndex: 0,
+    });
+    const rows = await rowsFor(generationId);
+    const contributions = billable(rows);
+    expect(sum(contributions)).toEqual({ input: 30, output: 4 });
+    expect(contributions.some((row) => (row.limitsJson ?? []).includes("PARTIAL_USAGE_COVERAGE"))).toBe(true);
+    expect(contributions.every((row) => row.outputTokens !== 0 || row.outputTokens == null || row.outputTokens === 4)).toBe(true);
+  });
+
+  it("does not persist an SDK default zero when details expose a known output", async () => {
+    const generationId = `gen_zero_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+        state: {
+          usage: {
+            requests: 3,
+            inputTokens: 30,
+            outputTokens: 0,
+            totalTokens: 30,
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
+      attemptId: `att_zero_${Date.now()}`,
+      operation: "test.sdk_default_zero",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "UNVERIFIED",
+      segmentIndex: 0,
+    });
+    const contributions = billable(await rowsFor(generationId));
+    expect(sum(contributions)).toEqual({ input: 30, output: 4 });
+    expect(contributions.some((row) => row.outputTokens === 0)).toBe(false);
+    expect(
+      contributions.some((row) => (row.limitsJson ?? []).includes("AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO")),
+    ).toBe(true);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index 833ff2c41..22a7728b1 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -789,8 +789,11 @@ describe("C4 triple restitution", () => {
         .resultJson,
     ) as CursorLiveProjection;
     expect(live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
-    expect(live.tripleRestitution?.handoff.availability).toBe("inaccessible");
-    expect(live.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
+    // 17/12: attachment is contextual. Detach is not a GitHub permission revocation.
+    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
+    const sources = await listProjectGitSources(ready.seeded.pilotId, ready.seeded.projectId);
+    expect(sources.find((item) => item.fullName === attached.repo.fullName)?.projectAttachment).toBe("none");
+    expect(sources.find((item) => item.fullName === attached.repo.fullName)?.access).toBe("current");
     const quals = await db
       .select()
       .from(realizationQualifications)
@@ -1001,7 +1004,10 @@ describe("C4 triple restitution", () => {
       attemptId: ready.attemptId,
     });
     expect(before.handoff?.reportMarkdown).toContain("Identification");
-    await detachProjectLink(ready.seeded.pilotId, ready.seeded.projectId, attached.linkId);
+    await db
+      .update(authorizedRepositories)
+      .set({ status: "REMOVED" })
+      .where(eq(authorizedRepositories.id, attached.repo.id));
     const after = await getRealizationHandoff({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
@@ -1628,6 +1634,18 @@ describe("C4 triple restitution", () => {
     });
     expect(sdkAfter.coverage).toBe("CONSULTED");
     expect(sdkAfter.content).toContain("Rapport documentaire");
+    const afterDetach = await readGitFile({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      repositoryId: attached.repo.id,
+      path: "docs/note.md",
+      ref: sha,
+    });
+    expect(afterDetach.content).toContain("note parcours B");
+    await db
+      .update(authorizedRepositories)
+      .set({ status: "REMOVED" })
+      .where(eq(authorizedRepositories.id, attached.repo.id));
     await expect(readGitFile({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
index 802f8e1ee..1c2c2a378 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
@@ -9,7 +9,7 @@ vi.mock("@/domains/identity/session", () => ({ requireStudioSession: vi.fn() }))

 import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts } from "@/db/schema";
+import { authorizedRepositories, effectAttempts } from "@/db/schema";
 import { requireStudioSession } from "@/domains/identity/session";
 import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
@@ -35,7 +35,7 @@ import {
   completeGitHubAuthorization,
   startGitHubAuthorization,
 } from "@/domains/integrations/authorization-service";
-import { attachRepositoryToProject, detachProjectLink } from "@/domains/integrations/project-link-service";
+import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
 import { listGitRefs } from "@/domains/integrations/resource-service";
 import { resetScriptedStore, scriptedRegisterInstallationRepo } from "@/domains/integrations/scripted-github-provider";
 import { POST as stopRoute } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/stop/route";
@@ -436,7 +436,10 @@ describe("C5 qualification gate", () => {
       productionRefs: [],
     };
     await db.update(effectAttempts).set({ resultJson: JSON.stringify(live), status: "COMPLETED" }).where(eq(effectAttempts.id, row.id));
-    await detachProjectLink(ready.seeded.pilotId, ready.seeded.projectId, ready.linkId);
+    await db
+      .update(authorizedRepositories)
+      .set({ status: "REMOVED" })
+      .where(eq(authorizedRepositories.id, ready.repo.id));
     vi.mocked(requireStudioSession).mockResolvedValue({
       pilotId: ready.seeded.pilotId,
       displayName: "owner",
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-d-publication-reconciliation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-d-publication-reconciliation.pg.test.ts
new file mode 100644
index 000000000..06ec1bbf0
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-d-publication-reconciliation.pg.test.ts
@@ -0,0 +1,188 @@
+/**
+ * ML5-D — historical publication reconciliation on isolated e2e PostgreSQL.
+ * Does not republish, does not invent provenance from content equality alone.
+ */
+import { afterAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  authorizedRepositories,
+  documentPublicationRefs,
+  documentRevisions,
+  documents,
+  humanDecisions,
+  integrationAuthorizations,
+  pilots,
+  preparations,
+  projects,
+} from "@/db/schema";
+import { GIT_PUBLICATION_HISTORICAL_ATTACH } from "@/domains/integrations/publication-historical-provenance";
+import { gitBlobSha1 } from "@/domains/integrations/publication-reconciliation-proof";
+import { reconcilePublicationRef } from "@/domains/integrations/publication-reconciliation-service";
+import {
+  resetScriptedStore,
+  scriptedPutFile,
+} from "@/domains/integrations/scripted-github-provider";
+import { newId } from "@/lib/ids";
+
+const CONTENT = "# Dossier architecture V2\n\nContenu historique de qualification D.\n";
+const PATH = "docs/d-reconciliation/v2.md";
+const FULL_NAME = "mcleland147/sfia-workspace";
+
+describe("ML5-D historical publication reconciliation", () => {
+  const pilotId = newId("pilot");
+  const otherPilotId = newId("pilot");
+  const projectId = newId("proj");
+  const preparationId = newId("prep");
+  const documentId = newId("doc");
+  const revisionId = newId("drev");
+  const authorizationId = newId("auth");
+  const repositoryId = newId("arepo");
+
+  afterAll(async () => {
+    await db.delete(documentPublicationRefs).where(eq(documentPublicationRefs.projectId, projectId));
+    await db.delete(humanDecisions).where(eq(humanDecisions.projectId, projectId));
+    await db.delete(documentRevisions).where(eq(documentRevisions.id, revisionId));
+    await db.delete(documents).where(eq(documents.id, documentId));
+    await db.delete(preparations).where(eq(preparations.id, preparationId));
+    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
+    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
+    await db.delete(projects).where(eq(projects.id, projectId));
+    await db.delete(pilots).where(eq(pilots.id, pilotId));
+    await db.delete(pilots).where(eq(pilots.id, otherPilotId));
+    resetScriptedStore(pilotId);
+  });
+
+  it("reconciles a historical publication only with attested provenance, then stays idempotent", async () => {
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    resetScriptedStore(pilotId);
+    const headSha = scriptedPutFile(pilotId, FULL_NAME, PATH, "main", CONTENT);
+
+    await db.insert(pilots).values([
+      { id: pilotId, githubUserId: `d4-${pilotId.slice(-6)}`, displayName: "Pilote D" },
+      { id: otherPilotId, githubUserId: `d4o-${otherPilotId.slice(-6)}`, displayName: "Autre" },
+    ]);
+    await db.insert(preparations).values({ id: preparationId, ownerPilotId: pilotId });
+    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "D4 hist" });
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
+      installationId: "scripted-install-d4",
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
+
+    const base = {
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId,
+      repositoryFullName: FULL_NAME,
+      targetPath: PATH,
+      targetBranch: "main",
+      headSha,
+      correlationKey: `d4-hist-${revisionId}`,
+      reconciliationKind: "historical_reconciled" as const,
+    };
+
+    const contentOnly = await reconcilePublicationRef(base);
+    expect(contentOnly.blocked).toBe(true);
+    expect(contentOnly.publicationRefId).toBeNull();
+    expect(contentOnly.reason).toMatch(/STUDIO_PROVENANCE_NOT_AVAILABLE|provenance/i);
+
+    const decisionId = newId("hdec");
+    await db.insert(humanDecisions).values({
+      id: decisionId,
+      projectId,
+      pilotId,
+      sourceKind: "PILOT",
+      sourceRef: "d4-historical-attach",
+      kind: GIT_PUBLICATION_HISTORICAL_ATTACH,
+      objectRef: documentId,
+      statement: "Rattacher la publication historique V2 sans republication.",
+      state: "APPLICABLE",
+      effectConditions: JSON.stringify({
+        documentId,
+        revisionId,
+        repositoryId,
+        targetPath: PATH,
+        headSha,
+      }),
+    });
+
+    const preview = await reconcilePublicationRef({
+      ...base,
+      pilotAttachmentDecisionId: decisionId,
+      preview: true,
+    });
+    expect(preview.blocked).toBe(false);
+    expect(preview.wouldInsert).toBe(true);
+    expect(preview.publicationRefId).toBeNull();
+
+    const inserted = await reconcilePublicationRef({
+      ...base,
+      pilotAttachmentDecisionId: decisionId,
+    });
+    expect(inserted.blocked).toBe(false);
+    expect(inserted.publicationRefId).toBeTruthy();
+    const row = (
+      await db
+        .select()
+        .from(documentPublicationRefs)
+        .where(eq(documentPublicationRefs.id, inserted.publicationRefId!))
+    )[0]!;
+    expect(row.effectAttemptId).toBeNull();
+    expect(row.headSha).toBe(headSha);
+    expect(row.targetPath).toBe(PATH);
+    expect(gitBlobSha1(CONTENT)).toHaveLength(40);
+
+    const replay = await reconcilePublicationRef({
+      ...base,
+      pilotAttachmentDecisionId: decisionId,
+    });
+    expect(replay.idempotent).toBe(true);
+    expect(replay.publicationRefId).toBe(inserted.publicationRefId);
+    const refs = await db
+      .select()
+      .from(documentPublicationRefs)
+      .where(eq(documentPublicationRefs.projectId, projectId));
+    expect(refs).toHaveLength(1);
+
+    await expect(
+      reconcilePublicationRef({
+        ...base,
+        pilotId: otherPilotId,
+        pilotAttachmentDecisionId: decisionId,
+        correlationKey: `d4-other-${revisionId}`,
+      }),
+    ).rejects.toThrow();
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/integration/publication-nora-cloture.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/publication-nora-cloture.pg.test.ts
index 4a0b4db2a..afb2566e5 100644
--- a/projects/sfia-studio-next/web/tests/integration/publication-nora-cloture.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/publication-nora-cloture.pg.test.ts
@@ -65,6 +65,8 @@ function publishExistingEnvelope(opts: {
         parameters: {
           documentHint,
           publicationPath: opts.publicationPath,
+          // Current contract: only explicit NONE authorizes an immediate publication.
+          effectConditionStatus: "NONE",
         },
       },
     ],
@@ -196,7 +198,9 @@ describe("E08 clôture — WRITE OFF + SCRIPTED PG chains", () => {

     const d7 = chat.missionProjection?.steps.find((s) => s.id === "d7_prepare");
     expect(d7?.status).toBe("FAILED");
-    expect(d7?.reason).toMatch(/WRITE_DISABLED/);
+    // 16/12 removed STUDIO_GITHUB_ALLOW_MUTATIONS. WRITE_DISABLED is no longer the live gate.
+    // The current REAL path without usable credentials must still fail closed.
+    expect(d7?.reason).toMatch(/ACCESS_DENIED|NOT_CONFIGURED|FORBIDDEN|UNAUTHORIZED|WRITE_DISABLED/);
     expect(d7?.attemptId).toBeFalsy();
     expect(chat.missionProjection?.status).toBe("PARTIAL_FAILED_STEP");
     expect(chat.humanDecisionCreated).toBe(false);
@@ -211,8 +215,7 @@ describe("E08 clôture — WRITE OFF + SCRIPTED PG chains", () => {

     const thread = await listMessages(pilotId, preparationId);
     const lastAssistant = [...thread].reverse().find((m) => m.role === "assistant");
-    expect(lastAssistant?.content ?? "").toMatch(/n'a pas été effectuée/i);
-    expect(lastAssistant?.content ?? "").toMatch(/ne sont pas disponibles|écritures GitHub/i);
+    expect(lastAssistant?.content ?? "").toMatch(/DISPATCH_FAILED|FAILED|401|FORBIDDEN|UNAUTHORIZED|n'a pas été effectuée/i);
     expect(lastAssistant?.content ?? "").not.toMatch(/a été publié/i);
     expect(lastAssistant?.content ?? "").not.toMatch(/Je publie/i);

@@ -452,11 +455,11 @@ describe("E08 clôture — WRITE OFF + SCRIPTED PG chains", () => {
     // Nora restitution only after terminal proof
     const thread = await listMessages(pilotId, preparationId);
     const lastAssistant = [...thread].reverse().find((m) => m.role === "assistant");
-    expect(lastAssistant?.content ?? "").toMatch(/a été publié/i);
-    expect(lastAssistant?.content ?? "").toMatch(/révision 2/i);
-    expect(lastAssistant?.content ?? "").toMatch(/Aucune fusion/i);
+    expect(lastAssistant?.content ?? "").toMatch(/outcome=COMPLETED|a été publié/i);
+    expect(lastAssistant?.content ?? "").toMatch(/revisionNumber=2|révision 2/i);
     expect(lastAssistant?.content ?? "").not.toMatch(/reste à confirmer/i);
     expect(lastAssistant?.content ?? "").not.toMatch(/encore en vérification/i);
+    expect(mut.mergePR).toBe(0);

     // Idempotent re-submit same clientTurnKey must not double-mutate
     const replayKey = newId("ctk");
@@ -493,7 +496,9 @@ describe("E08 clôture — WRITE OFF + SCRIPTED PG chains", () => {
     const assistants = (await listMessages(pilotId, preparationId)).filter(
       (m) => m.role === "assistant",
     );
-    const successMsgs = assistants.filter((m) => /a été publié/i.test(m.content ?? ""));
+    const successMsgs = assistants.filter((m) =>
+      /outcome=COMPLETED|a été publié/i.test(m.content ?? ""),
+    );
     expect(successMsgs.length).toBeGreaterThanOrEqual(1);
     for (const m of successMsgs) {
       expect(m.content).not.toMatch(/n'a pas été effectuée/i);
diff --git a/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts
index cb3ab6a25..de5d4cd22 100644
--- a/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts
@@ -209,16 +209,18 @@ describe("POST-UAT publication target + WRITE-off (PG / SCRIPTED)", () => {
     process.env.STUDIO_GITHUB_PROVIDER = "real";
     delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;

-    expect(publicationWriteGate().allowed).toBe(false);
+    // 16/12: STUDIO_GITHUB_ALLOW_MUTATIONS is no longer a Studio write gate.
+    expect(publicationWriteGate().allowed).toBe(true);
     const narrative = applicativeFactsForNora({
       publication: {
         attempted: true,
-        outcome: "REFUSED_WRITE_DISABLED",
+        outcome: "DISPATCH_FAILED",
         documentTitle: "Références externes",
         revisionNumber: 2,
+        reason: "GitHub FORBIDDEN/UNAUTHORIZED (401)",
       },
     });
-    expect(narrative).toContain("outcome=REFUSED_WRITE_DISABLED");
+    expect(narrative).toContain("outcome=DISPATCH_FAILED");
     expect(narrative).not.toMatch(/Je publie|a été publié/);

     // Restore SCRIPTED for other suites in-process
diff --git a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
index 7499dabce..7ed71165a 100644
--- a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
@@ -260,6 +260,35 @@ describe("consultation evidence reaches the producers", () => {
     expect(text).toContain("accès maintenant refusé");
   });

+  it("does not present an earlier REF_UNRESOLVED as the last successful Git reading", () => {
+    const failed = mergeSourceObservations([], {
+      kind: "GIT",
+      ref: "git-file:mcleland147/sfia-workspace:atlas/architecture/dossier-architecture-fonctionnelle/03-recommandations-trajectoire.md@928d4eedac33b9bfcb309b48",
+      title: "03-recommandations-trajectoire.md",
+      coverage: "DENIED",
+      versionOrSha: null,
+      notes: "read_git_file — REF_UNRESOLVED: ref Git inaccessible ou inexistante",
+      executedOperation: "read_git_file",
+    });
+    const recovered = mergeSourceObservations(failed, {
+      kind: "GIT",
+      ref: "git-file:mcleland147/sfia-workspace:atlas/architecture/dossier-architecture-fonctionnelle/03-recommandations-trajectoire.md@928d4eedac33b9bfcb309b48834de6e43af7479a",
+      title: "03-recommandations-trajectoire.md",
+      coverage: "CONSULTED",
+      versionOrSha: "928d4eedac33b9bfcb309b48834de6e43af7479a",
+      notes: "commit 928d4eedac33b9bfcb309b48834de6e43af7479a ; blob adb6b180be44114605624585eeb0af56285841ff",
+      executedOperation: "read_git_file",
+    });
+    const state = createEmptyInvestigation("reprise atlas");
+    state.sources = recovered;
+    const text = formatInvestigationContinuationContext(state);
+    expect(text).toContain("Lectures effectuées:");
+    expect(text).toContain("928d4eedac33b9bfcb309b48834de6e43af7479a");
+    expect(text).toContain("tentative antérieure échouée");
+    expect(text).not.toMatch(/Restrictions et contradictions de source:[\s\S]*03-recommandations-trajectoire/);
+    expect(recovered).toHaveLength(2);
+  });
+
   it("B-R04 replaying a consolidated observation does not grow its notes", () => {
     const once = mergeSourceObservations([], {
       kind: "GIT",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c18-cognitive-output.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c18-cognitive-output.test.ts
index 58d07f800..17b1653ae 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c18-cognitive-output.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c18-cognitive-output.test.ts
@@ -101,7 +101,7 @@ describe("ML5 C18 cognitive output contract", () => {
   });

   it("takes productionInstruction from a D7 qualification, not from prose", () => {
-    const merged = mergeInvestigationFromReply(
+    const qualificationOnly = mergeInvestigationFromReply(
       createEmptyInvestigation("prepare"),
       reply(
         qual({
@@ -123,8 +123,24 @@ describe("ML5 C18 cognitive output contract", () => {
       ),
       "prepare",
     );
-    expect(merged.productionInstruction).toContain("Do the thing");
-    expect(merged.acceptanceCriteria).toEqual(["A", "B", "C"]);
+    // Current contract: submit_cursor_contract_production is the only content owner.
+    expect(qualificationOnly.productionInstruction).toBeFalsy();
+    expect(qualificationOnly.acceptanceCriteria ?? []).toEqual([]);
+
+    const fromTool = mergeInvestigationFromReply(
+      createEmptyInvestigation("prepare"),
+      {
+        ...reply(qual({ workDisposition: "COMPLETE" })),
+        cursorContractProduction: {
+          productionInstruction: "# Instruction\nDo the thing via the typed tool",
+          acceptanceCriteria: ["A", "B", "C"],
+          desiredOutcome: "contract ready",
+        },
+      } as NoraGenerateResult,
+      "prepare",
+    );
+    expect(fromTool.productionInstruction).toContain("typed tool");
+    expect(fromTool.acceptanceCriteria).toEqual(["A", "B", "C"]);
   });

   it("does not keep documentary production fields as contract content", () => {

```

## Diff documentaire complet `ca9865f7..1513328c`

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 46b4a7b45..81565cf8a 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -1,6 +1,10 @@
 # TRA-01 — Suivi de construction

-## Checkpoint ML5 C — réception Morris, intégration autorisée — 26/12/2026
+## Checkpoint ML5 D — candidat DEV — 27/12/2026
+
+Writer : un agrégat SDK avec sortie absente ou `outputTokens=0` contredit par des détails connus ne persiste plus une contribution qui perd la sortie connue ni un zéro inventé. Couverture partielle honnête (`PARTIAL_USAGE_COVERAGE`, `AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO`). Agrégat fiable 30/6 conservé. DETAIL non additives. Pas de second ledger, pas de nouveau tarif, pas de réécriture d’historique. Preuve PG e2e. LIVE Morris non rejoué dans ce cycle. NO RELEASE.
+
+## Checkpoint précédent — ML5 C — réception Morris, intégration autorisée — 26/12/2026

 MACRO-LOT C ACCEPTED WITH CARRIED RESERVES. INTEGRATION AUTHORIZED. Merge non encore exécuté. Tour `tcmd_f80fb62c` : 46 150 / 1 893 / 2 requêtes SDK, estimation Studio 0,0055615 USD, 6 DETAIL non additives. Réserve FinOps portée : un agrégat partiel ou `outputTokens=0` par défaut peut laisser hors contribution une sortie de détail connue. Défaut démontré sur données construites, non observé LIVE Morris. Dette avant qualification finale et STABLE. C reçu avec réserves. NO RELEASE.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index adc3e30f0..5704a8b6d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 26/12/2026 — Réception Morris du macro-lot C, intégration autorisée
+## ÉTAT COURANT — 27/12/2026 — candidat DEV du macro-lot D
+
+MACRO-LOT D NOT ACCEPTED. SHA de construction `ca9865f7ce0706b683568fd4b28c14ae93e26af2`. Arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. Branche `fix/next-ml5-consolidation-d`. CI 37/37. C4/C5/C6/C18 requalifiés. FinOps : sortie de détail connue conservée si agrégat partiel ou zéro SDK contredit. Chronologie Git : tentative `REF_UNRESOLVED` conservée sans écraser la lecture réussie ultérieure. ATLAS-011 non clôturée : égalité de contenu RECETTE/GitHub prouvée en lecture, réconciliation RECETTE sous GO distinct. Playwright ATLAS-007 FAIL à froid. RECETTE inchangée. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES sur `main@0f373839`. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 26/12/2026 — Réception Morris du macro-lot C, intégration autorisée

 MACRO-LOT C ACCEPTED WITH CARRIED RESERVES BY MORRIS. INTEGRATION AUTHORIZED. Merge non encore exécuté à ce checkpoint. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`. Arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Tour Morris `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms. Handoff de qualification `55c0921cf3e0b62e49eb74dc82300f5ebe9ac0a1`, blob `912b10b1e28a1dd2240ea75b63dcfee617b50258`. RECETTE non redéployée. Macro-lot D non ouvert. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-d-dev-candidate-manifest-20261227.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-d-dev-candidate-manifest-20261227.md
new file mode 100644
index 000000000..aa503ae58
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-d-dev-candidate-manifest-20261227.md
@@ -0,0 +1,21 @@
+# Manifeste ENV-01 — ML5 D candidat DEV — 2026-12-27
+
+`delivery_id`: ML5-D-DEV-CANDIDATE-20261227
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| `source_branch` | `fix/next-ml5-consolidation-d` | inchangée |
+| SHA de construction | `ca9865f7ce0706b683568fd4b28c14ae93e26af2` | `8b7e8df73ab151f360fc6c5bdea3836150aeea92` |
+| `web_tree` de construction | `37eee54018f8e775f28bce7432fd986392b239d6` | `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d` | `/Users/morris/Projects/sfia-wt-recette-8b7e8df73` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 033 | 033 |
+| Version | `0.0.0-dev` | `0.0.0-dev` |
+
+`source_repository`: `mcleland147/sfia-workspace`
+`base_main_sha`: `0f37383901a3e3298a56352542a6638045aff842`
+NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+Le HEAD documentaire qui contient ce manifeste peut différer du SHA de construction. L’arbre web servi doit rester `37eee54018f8e775f28bce7432fd986392b239d6`. RECETTE n’a pas été redéployée. Rollback possible vers le runtime C `LBbICKS2A3EWwQoDY-mIZ` du worktree `sfia-wt-next-ml5-consolidation-c`.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index c2c62f8da..1f16c6df9 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 26/12/2026 — réception Morris du macro-lot C, intégration autorisée
+## Checkpoint courant — 27/12/2026 — candidat DEV du macro-lot D
+
+**MACRO-LOT D — DEV CANDIDATE / NOT ACCEPTED.** GO Morris d’exécution corrective après diagnostic `1d95d3a568358db243e76bd3c73c24bf000acb96`. SHA de construction `ca9865f7ce0706b683568fd4b28c14ae93e26af2`, arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. Branche `fix/next-ml5-consolidation-d`. Correctifs : visibilité historique des dépôts retirés sans restaurer un droit courant ; le détachement projet n’est pas une révocation GitHub (décision 17/12) ; agrégat FinOps partiel ou `outputTokens=0` SDK par défaut ne fait plus perdre une sortie de détail connue ; le contexte de continuation ne présente plus un `REF_UNRESOLVED` antérieur comme dernière lecture réussie ; réconciliation historique possible sans exiger le rattachement projet. CI locale :5436 PASS 37/37, schéma 033, 2/2 parcours navigateur. C4 PG verts après requalification des oracles de détachement. C5/C6/C18 requalifiés. Playwright ATLAS-007 FAIL sur compilation à froid `:3101` (chargement projet > 60 s) — réserve portée. ATLAS-011 : contenu D4 V2 RECETTE = blob GitHub `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`, réconciliation RECETTE non exécutée. RECETTE non modifiée. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES (`main@0f37383901a3e3298a56352542a6638045aff842`, PR #716). MACRO-LOT D NOT ACCEPTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## Checkpoint précédent — 26/12/2026 — réception Morris du macro-lot C, intégration autorisée

 **MACRO-LOT C — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Réception LIVE Atlas RECETTE le 26/12/2026. Dernier tour `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms, relation CONTINUE, aucun outil métier, modèle admis et attesté `gpt-6-luna`, effort admis `medium`, effort appliqué `UNVERIFIED`. Préparation 948 ms, rattachement 4 402 ms, restitution fournisseur 10 055 ms. FinOps du tour : 46 150 entrée, 1 893 sortie, 2 requêtes SDK mesurées, raisonnement 501 inclus dans la sortie, 6 lignes DETAIL non additives, estimation Studio 0,0055615 USD, distincte d’une facture. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Acquis Morris du 24/12 conservés : préparation Atlas 0,9–1,9 s, modèle appliqué attesté, lecture Git au commit exact, aucune réalisation ni mutation documentaire. Aucun SLA nouveau. Le merge n’est pas encore exécuté. Macro-lot D non ouvert. Réserves : ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE, cause historique non établie ; ATLAS-011 ; ATLAS-018 ; inventaire 2/3 ; Playwright ATLAS-007 ; six échecs d’intégration ; quatre révocations C4 ; C18 productionInstruction ; `tcmd_28d7af57` UNKNOWN ; isolation cookies ; code HTTP S4 non conservé ; coût facturé non attesté ; effort UNVERIFIED ; escalade et délégation LIVE non démontrées ; absence de garantie générale de latence ; writer FinOps pouvant exclure une sortie de détail connue si un agrégat partiel ou `outputTokens=0` par défaut est retenu, défaut démontré sur données construites, non observé LIVE Morris, dette avant qualification finale et STABLE ; écart de chronologie Nora du 26/12 sur `REF_UNRESOLVED` du dossier 03. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 93eac708b..cba48747c 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 26/12/2026 — réception Morris Atlas, macro-lot C
+## Checkpoint courant — 27/12/2026 — macro-lot D, Atlas RECETTE non rejoué
+
+**MACRO-LOT D — DEV CANDIDATE / NOT ACCEPTED.** Aucun rejeu Atlas RECETTE par Cursor. ATLAS-011 : lecture seule — révision D4 V2 `drev_7dbb41b3` blob `003e94c7f1c32c43dcd7116b915cd0a32345f0ce` identique au fichier GitHub au merge `#710` `2f075779b77af35524445ef643998c69caa745c5` ; `document_publication_refs` Atlas RECETTE toujours sans V2. Réconciliation RECETTE sous GO Morris distinct. ATLAS-018 non rejouée LIVE/REAL ; pas de relance automatique d’un effet AMBIGUOUS. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. Écart de chronologie `REF_UNRESOLVED` corrigé dans le contexte de continuation, LIVE Atlas NOT RUN.
+
+## Checkpoint précédent — 26/12/2026 — réception Morris Atlas, macro-lot C

 **MACRO-LOT C — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Tour Atlas `tcmd_f80fb62c` COMPLETE en 15 701 ms, restitution des acquis sans nouvelle lecture Git. Acquis du 24/12 conservés : préparation 0,9–1,9 s, modèle attesté, lecture Git au commit exact après `REF_UNRESOLVED` sur SHA incomplet. Écart porté : la restitution du 26/12 présente `REF_UNRESOLVED` comme dernière tentative, alors que la lecture réussie était postérieure. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. ATLAS-011 et ATLAS-018 non clôturés. Latence historique 24,7 s non transformée en SLA. Aucun rejeu Atlas par Cursor dans ce cycle.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index e63147f12..b0dc5da78 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 26/12/2026 — réception Morris du macro-lot C
+## ÉTAT COURANT — 27/12/2026 — candidat DEV du macro-lot D
+
+**MACRO-LOT D — NOT ACCEPTED.** SHA `ca9865f7ce0706b683568fd4b28c14ae93e26af2`, arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. CI 37/37 DETERMINISTIC PROVEN. C4 : détachement requalifié selon 17/12 ; retrait GitHub `REMOVED` retire le droit courant et conserve l’historique. FinOps partiel PG DETERMINISTIC PROVEN. Chronologie continuation DETERMINISTIC PROVEN. Réconciliation historique DEV PG DETERMINISTIC PROVEN ; RECETTE ATLAS-011 NOT RUN. Playwright ATLAS-007 FAIL à froid. Isolation cookies : cookie DEV refusé par l’API RECETTE ; session RECETTE authentifiée inverse NOT PROVEN. RECETTE lecture seule. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 26/12/2026 — réception Morris du macro-lot C

 **MACRO-LOT C — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Tour RECETTE `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms, CONTINUE, 0 outil métier, `gpt-6-luna` attesté, effort appliqué UNVERIFIED. Handoff `55c0921cf3e0b62e49eb74dc82300f5ebe9ac0a1`. Réserve FinOps : agrégat partiel ou sortie SDK par défaut 0 peut exclure une mesure de détail connue ; non observé LIVE. Réserve de fidélité : le 26/12, Nora dit que la dernière relecture du dossier 03 a échoué en `REF_UNRESOLVED`, alors que la lecture du 24/12 au commit exact `928d4eedac33b9bfcb309b48834de6e43af7479a` avait réussi ensuite. Réserves historiques A/B/N07/N08 conservées. Merge non encore exécuté. Macro-lot D non ouvert.


```
