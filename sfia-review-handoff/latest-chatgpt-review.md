# Review Pack FULL — ML5 Macro-lot D — diagnostic transversal de consolidation finale

Date : 2026-12-27 12:59 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT D — DIAGNOSTIC TRANSVERSAL DE CONSOLIDATION FINALE
Profil : Critical
Typologie : RUN
Cycle principal : C09 — QA / validation
Cycles supports : C10, C07, C12
CKC : C09 pilote candidate ; C07/C10/C12 carte synthétique. Guidance expérimentale uniquement.
Processus : SFIA v2.6
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Mode : diagnostic uniquement. Aucune correction produit. Branche `fix/next-ml5-consolidation-d` non poussée.

Instruction ChatGPT : avant toute synthèse, relire depuis Git `sfia-review-handoff/latest-chatgpt-review.md` sur `sfia/review-handoff`, vérifier mandat, preuves, SHA, réserves et périmètre correctif proposé, puis soumettre revue indépendante et recommandation à Morris.

## Git Truth initial

- Dépôt : `mcleland147/sfia-workspace`
- Machine : MacBook Air, hostname `Host-001.lan`, macOS 27.4, arm64
- `origin/main` : `0f37383901a3e3298a56352542a6638045aff842` (baseline attendue, inchangée)
- PR #716 mergée ; CI post-merge `51979807563` SUCCESS (référence d'entrée)
- Branche C conservée : `fix/next-ml5-consolidation-c` @ `0fa9ce828411dd65b62e2b3222e05453cf6f7a7e`
- Arbre web : `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`
- Handoff d'entrée : `0d2a787f3eccd5e0ed072de01da3a253d64b9af2`, blob `563963ea4992739a1051a05a557e267f81066a6f`
- Worktree `main` local `/Users/morris/Projects/sfia-workspace` : divergé `ahead 1258, behind 1167`, non suivi `.tmp-sfia-review/` et `projects/sfia-studio-next/`. Non synchronisé, non nettoyé, non modifié.
- Worktree diagnostic créé : `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d`, branche locale `fix/next-ml5-consolidation-d` @ `0f37383901a3e3298a56352542a6638045aff842`, tracking `origin/main`, non poussée.
- Worktrees A/B/C et RECETTE préservés.

## Sources

Processus : routing guide, execution template, operating model, rules, validation checklist, carte des quinze cycles, CKC C09.
Next : SEF, roadmap, naming, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, product-versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, décisions 03/12, 05/12 exclusivité Nora, 06/12, 12/12, 16/12.
Doctrine v3 de référence : `projects/sfia-studio/sfia-v3-framing/30`, `32`, `34`, `37`. Contrats D4/D6/D7/D8/D9 sous `conception-fonctionnelle/`.
Handoff d'intégration C relu. Aucun document projet modifié.

## ENV-01

Observation initiale 12:44 : DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ` ; RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`.
DEV ensuite constaté arrêté (PID 6482 disparu). Redémarrage sans rebuild depuis le worktree C servant déjà ce build. RECETTE non touchée.

| Champ | DEV après redémarrage | RECETTE |
| --- | --- | --- |
| Port | 3100 | 3200 |
| Build | `LBbICKS2A3EWwQoDY-mIZ` | `7Anxz_EngMLVzJUbbUM6Z` |
| Worktree | `sfia-wt-next-ml5-consolidation-c` | `sfia-wt-recette-8b7e8df73` @ `8b7e8df73` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma 033 | 4/4 colonnes | 4/4 |
| GitHub / Cursor | REAL / LIVE | REAL / LIVE |
| Auth URL | `http://127.0.0.1:3100` | `http://127.0.0.1:3200` |

CI : `sfia_studio_next_ci` :5436. Tests mutatifs Vitest : `sfia_next_e2e` :5433, schéma 033.
Version `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE.
RECETTE : lecture seule uniquement. Aucun appel Nora/Cursor LIVE RECETTE.

## D1 — Sécurité et frontières d'autorité

Contrat fonctionnel : dépôt détaché ou GitHub déconnecté ⇒ lecture suspendue.

Comportement actuel démontré :

- `detachProjectLink` passe le lien à `DETACHED`.
- `resolvePilotGitRepository` n'exige pas un lien `ATTACHED` pour résoudre le dépôt.
- `gateRead` / `readGitFile` n'utilisent pas `projectAttached`.
- `repositoryReadCurrentlyAllowed` considère `access === "current"` dès que le dépôt est `ACTIVE` et l'auth `CONNECTED`, sans exiger l'attache projet.
- `listProjectGitSources` ne liste que les dépôts `ACTIVE` : un dépôt `REMOVED` disparaît au lieu d'apparaître `withdrawn`.

Rejeu PG e2e, baseline actuelle :

| Test | Résultat |
| --- | --- |
| detach pendant collecte : handoff `inaccessible` | FAIL, reçu `accessible` |
| révocation : `currentAccess` `inaccessible` | FAIL, reçu `authorized` |
| parcours B : lecture Git refusée après détachement | FAIL, lecture réussie `docs/note.md` |
| dépôt retiré listé `withdrawn` | FAIL, entrée `undefined` |

Les quatre échecs C4 historiques sont reproduits sur la baseline actuelle. Ce n'est pas un test seulement obsolète. Cause démontrée : le détachement projet et le retrait de dépôt ne ferment plus le droit de lecture courant au point de restitution.

Ce n'est pas une fuite inter-Pilote démontrée. CI : refus d'accès d'un autre Pilote PASS. C'est une révocation de rattachement inopérante pour le même Pilote.

C5 WRITE OFF : le test bascule en provider REAL sans mutation ; reçu `ACCESS_DENIED` 401 au lieu de `WRITE_DISABLED`. Aucune nouvelle tentative D7. Fail-closed observé, oracle `WRITE_DISABLED` incompatible avec la décision 16/12 qui retire ce gate. Dette de test, pas un bypass.

Isolation cookies : cookies Studio lane-scopés ; `BETTER_AUTH_URL` distinct par lane. Pages login sans `Set-Cookie`. Session authentifiée croisée DEV/RECETTE : NOT RUN.

Risque bloquant à remonter : révocation de rattachement inopérante. Pas de STOP immédiat du diagnostic : contrôle sûr, pas de mutation RECETTE.

## D2 — Intégrité Git et documentaire

ATLAS-011, RECETTE lecture seule :

- 6 `document_publication_refs`
- aucune ligne `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`
- aucune `pr_number=710`
- Git REAL : PR #710 merged, merge `2f075779b77af35524445ef643998c69caa745c5`, blob V2 `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`

Cause : l'onglet Publications ne liste que les refs D7. La V2 #710 n'a pas de rattachement D7. Mécanisme de réconciliation historique existe (`historical_reconciled`, `GIT_PUBLICATION_HISTORICAL_ATTACH`) sans republication. Écriture RECETTE non autorisée dans ce diagnostic.

Réconciliation possible sans republier : rattacher document/révision/chemin/commit/PR observés, `effect_attempt_id` nul si honnête, idempotence sur identité stable, sans inventer de HumanDecision. GO Morris distinct requis.

ATLAS-018 : refs RECETTE montrent commit `ba704c73` sur `systeme-documentaire/v1.md` puis correction `0daabe3c`. Restitution dégradée historique OBS-02 non rejouée LIVE. Protections PG N08 scriptées existent. LIVE/REAL RETEST PENDING.

Inventaire 2/3 : SHA déclaré incomplet, non réparé, pas de recollecte. Pièce historiquement absente de l'inventaire propriétaire, distincte d'une défaillance actuelle de lecture Nora.

Handoffs métier INCOMPLETE : réserve documentaire non recalculée.

## D3 — Fiabilité et reprise

C6 : `AWAITING_CLARIFICATION` au lieu de `COMPLETED` pour publication de révision explicite malgré focus UI. Reproduit. Défaut potentiel de continuité/sélection, à qualifier dans D.

C18 : `productionInstruction` n'est plus pris depuis la qualification ; le code le prend de `cursorContractProduction`. Test unitaire obsolète par rapport à cette décision. Pas un défaut C18 actuel démontré.

ATLAS-007 : test unitaire de restitution non présent dans les 15 échecs. Playwright nommé non rejoué ce cycle. Dette de preuve navigateur.

`tcmd_28d7af57` UNKNOWN : réserve historique, non reconstruite.

Effet réalisé vs restitution : C4 montre qu'après détachement le contenu Git reste lisible. Inverse du risque "rejouer un effet parce que la restitution a échoué" : ici la lecture survit à la révocation de rattachement.

Mission ancienne : décision 17/12, non rejouée LIVE ce cycle.

## D4 — Fidélité et allocation cognitives

Chronologie technique 24/12 confirmée en lecture RECETTE :

1. `REF_UNRESOLVED` sur SHA 38 caractères
2. lecture réussie au commit `928d4eedac33b9bfcb309b48834de6e43af7479a`, blob `adb6b180…`

Inventaire du travail `cgw_801a718f` conserve les deux observations :

- CONSULTED, SHA exact, blob `adb6b180…`
- DENIED, `versionOrSha=null`, note `REF_UNRESOLVED` du SHA incomplet

`formatInvestigationContinuationContext` place d'abord :

`Restrictions : Git · inaccessible maintenant · DENIED — 03-recommandations-trajectoire.md — REF_UNRESOLVED …`

puis plus bas la lecture CONSULTED au commit exact.

Cause démontrée : projection de contexte. Une restriction versionless du même titre est présentée comme inaccessibilité actuelle, sans chronologie de dernière tentative. La restitution Nora du 26/12 est cohérente avec ce contexte. Le défaut n'est pas attribué au modèle.

LIVE DEV non lancé : l'incertitude de cause est levée par l'état persisté et le formateur. Escalade/délégation LIVE : toujours non démontrées, non provoquées. Luna-first et exclusivité Nora conservées. ATLAS-005 non rouverte. Effort appliqué UNVERIFIED.

## D5 — FinOps

Writer : `aggregateUsageAvailable` vrai si entrée ou sortie présente. Persisté sur `sfia_next_e2e`.

| Cas | Observé | Contributif billable | DETAIL | Couverture | Perte | Double compte |
| --- | --- | --- | --- | --- | --- | --- |
| entrée 30, sortie absente, détails 10/2 + malformé | détails 4 sortie | 30 / null | 20/4 | UNKNOWN, coût null | sortie connue hors contribution | non |
| sortie SDK 0, détails 4 sortie | détails 4 | 30 / 0 | 20/4 | PARTIAL, coût 0.000003 | zéro inventé en contribution | non |
| agrégat 30/6, détails incomplets | agrégat fiable | 30/6 | 20/4 | PARTIAL | non | non |
| pas d'agrégat, détail partiel | 10/2 | 10/2 | — | PARTIAL_USAGE_COVERAGE | partie inconnue non inventée | non |
| détails exhaustifs 20/4 | 20/4 | 20/4 | — | PARTIAL cache/reasoning unverified | non | non |
| modèles mixtes | 20/4 | 20/4 | — | modèle UNVERIFIED | non | non |

Tests C de corrélation agrégat : PASS dans le rejeu PG.
Cache inclus dans l'entrée, raisonnement dans la sortie : conservé. Facture fournisseur : non attestée. Tarifs/budget inchangés.

Critères de correction ultérieure : conserver chaque mesure connue ; ne pas inventorier un zéro ; représenter la couverture partielle ; pas de double compte ; cohérence agrégat/détails ; tests alignés sur le SDK réel (`Usage` défaut 0).

## D6 — Non-régression et sortie ML5/R5

CI canonique `npm run ci:qualify` sur :5436 :

- schéma 033
- 37/37
- build CI réussi
- 2 parcours navigateur PASS
- `operator_build_preserved=MISSING` car le worktree D n'a pas de `.next` opérateur
- build DEV opérateur C toujours `LBbICKS2A3EWwQoDY-mIZ` après CI

Suite unitaire hors CI : 15 failed / 2207 passed / 2222. Ce ne sont pas 15 défauts produit distincts. Majorité : oracles de contrat source, messages fail-closed vides, C18, FinOps helper, visuel.

Playwright ATLAS-007 nommé : NOT RUN ce cycle.

Documents à actualiser après intégration C : roadmap, delivery-history, suivi FinOps, dossier qualification, campagne Atlas — mentions `NOT YET MERGED`. Non modifiés ici.

Acquis A/B/C non rouverts intégralement. CI 37/37 et login DEV/RECETTE observés. Pas de nouveau SLA.

## LIVE / REAL

- RECETTE : lecture seule SQL et GitHub PR 710. REAL BOUNDARY PROVEN pour l'identité V2. Aucune mutation.
- DEV : login BROWSER OBSERVED. LIVE Nora NOT RUN.
- C4/FinOps : DETERMINISTIC PROVEN sur e2e.
- ATLAS-018 LIVE : NOT PROVEN.

## Matrice de consolidation D

| Référence | Nature | Observé | Sévérité | Traitement | Sortie | Morris |
| --- | --- | --- | --- | --- | --- | --- |
| C4 révocation / détachement | défaut produit confirmé | 4 tests FAIL ; lecture et handoff restent autorisés après détachement | bloquant avant sortie ML5/R5 | correction D : suspendre lecture et exposition handoff si lien DETACHED ou dépôt retiré ; lister withdrawn | tests C4 verts ; lecture refusée après détachement | arbitrer correction D |
| C4 dépôt REMOVED non listé | défaut produit confirmé | `withdrawn` absent | recommandé D | réintroduire visibilité historique withdrawn sans droit courant | liste withdrawn | inclus D |
| Isolation inter-Pilote CI | non-régression acquise | CI refuse autre Pilote | — | conserver | CI | — |
| Cookies DEV/RECETTE | dette de preuve | login sans cookie ; session croisée NOT RUN | réserve | qualifier sessions authentifiées | preuve d'isolation | R6 possible si non bloquant |
| ATLAS-011 V2 #710 | dette de preuve / réconciliation | 0 ref RECETTE ; PR merged ; blob connu | recommandé D sous GO écriture | réconciliation historique sans republication | ref persistée, pas de doublon | GO écriture distinct |
| ATLAS-018 | défaut potentiel / preuve LIVE manquante | refs ba704c73 puis 0daabe3c ; LIVE non rejoué | recommandé D | retest LIVE/REAL borné | restitution fidèle d'un effet réel | réception Morris |
| Inventaire 2/3 | réserve historique | SHA déclaré incomplet | acceptable sous arbitrage | ne pas réparer silencieusement | inventaire honnête | porter ou recollecter |
| Handoffs métier INCOMPLETE | écart documentaire | statut non recalculé | acceptable | recalcul documentaire | statut à jour | porter |
| C6 publication | défaut potentiel | AWAITING_CLARIFICATION vs COMPLETED | recommandé D | qualifier cause sélection/continuité | test C6 vert sans assouplir | inclus D |
| C18 productionInstruction | dette de test | test attend qualification ; code lit l'outil | dette | aligner test sur contrat outil, sans assouplir l'invariant | test à jour | inclus D |
| ATLAS-007 Playwright | dette de preuve | unitaire non en échec ; e2e nommé non rejoué | dette | rejouer e2e nommé | parcours nommé vert ou réserve | R6 possible |
| 15 unitaires hors CI | dette de test | 15 FAIL / 2222 | dette | inventorier et requalifier, aucun test neutralisé | échecs expliqués | inclus D |
| C5 WRITE_DISABLED | dette de test / décision 16/12 | 401 fail-closed, oracle obsolète | dette | aligner oracle sur refus actuel | test à jour | inclus D |
| D4 chronologie 03 | défaut produit confirmé | contexte présente DENIED actuel + CONSULTED | recommandé D | projeter dernière tentative et lecture réussie sans contradiction | restitution fidèle | inclus D |
| FinOps agrégat partiel / 0 | défaut produit confirmé | persisté e2e | bloquant avant STABLE ; recommandé D avant sortie R5 | conserver mesures connues, pas de zéro inventé | ledger honnête | inclus D |
| Effort UNVERIFIED | limite externe | non attesté | acceptable | ne pas inventer | UNVERIFIED honnête | porter |
| Coût facturé | limite externe | estimation Studio seulement | acceptable | pas de facture inventée | distinction conservée | porter |
| Escalade/délégation LIVE | dette de preuve | non provoquée | R6 | qualifier sans forcer | preuve bornée | R6 |
| Checkpoints NOT YET MERGED | écart documentaire | docs encore pré-merge C | recommandé D | sync documentaire | docs alignés Git | inclus D |
| ATLAS-005 | réserve historique | CLOSED WITH CARRIED HISTORICAL RESERVE | — | ne pas rouvrir | — | porter |
| tcmd_28d7af57 UNKNOWN | réserve historique | non reconstruit | acceptable | porter | — | porter |
| Latence | pas de SLA | mesures historiques | acceptable | pas de nouvel objectif | — | porter |

Aucune réserve fermée administrativement.

## Proposition du macro-lot correctif D

Un seul lot. Non lancé.

Résultat utilisateur : après détachement ou retrait, plus de lecture ni de handoff présentés comme autorisés ; consommation connue non perdue ni inventée à zéro ; restitution d'historique Git fidèle à la dernière lecture réussie ; Publications Atlas V2 réconciliable sans republication ; tests historiques requalifiés sans être neutralisés.

Corrections :

1. Autorité de lecture au point d'effet : détachement projet et retrait dépôt suspendent lecture et exposition ; historique withdrawn visible.
2. FinOps : agrégat partiel ou sortie 0 par défaut ne doit pas exclure une sortie de détail connue ni inventorier un zéro.
3. Projection cognitive : ne plus présenter comme inaccessible actuelle une pièce relue ensuite avec succès.
4. C6 : publication de révision explicite ne doit pas rester en clarification si le mandat est complet.
5. ATLAS-011 : réconciliation RECETTE seulement sous GO Morris d'écriture.
6. ATLAS-018 : retest LIVE/REAL borné.
7. Tests : requalifier C18, C5, 15 unitaires, Playwright ATLAS-007 ; aucun test supprimé.
8. Docs : checkpoints post-merge C.

Blast radius : `git-repository-resolve.ts`, `resource-service.ts`, `cursor-handoff.ts`, `usage-accounting.ts`, `investigation-continuation.ts` / merge sources, publication conversationnelle, tests C4/C6/C18/FinOps, 5 docs de checkpoint.

Gates : CI 37/37+ ; C4 PG verts ; FinOps ledger ; DEV LIVE borné ; RECETTE lecture puis réconciliation seulement si GO ; pas de promotion runtime.

Réception DEV puis RECETTE sous GO distinct. R6 seulement après sortie ML5/R5 arbitrée.

## Risques

Bloquants avant sortie ML5/R5 :

- révocation de rattachement inopérante (C4)
- dette FinOps d'agrégat partiel / zéro SDK, exigée avant STABLE et recommandée avant sortie R5

Non bloquants sous arbitrage : inventaire 2/3, handoffs INCOMPLETE, effort UNVERIFIED, coût facturé, ATLAS-005, latence, cookies non exercés en session.

## Preuves et limites

CI 37/37 DETERMINISTIC PROVEN.
C4/C6/FinOps PG DETERMINISTIC PROVEN.
Contexte D4 DETERMINISTIC PROVEN sur état RECETTE.
PR 710 REAL BOUNDARY PROVEN.
Login DEV/RECETTE BROWSER OBSERVED.
LIVE Nora DEV NOT RUN.
Playwright ATLAS-007 NOT RUN.
Réconciliation ATLAS-011 NOT RUN (écriture interdite).

## Git Truth final

- Diagnostic : `fix/next-ml5-consolidation-d` @ `0f37383901a3e3298a56352542a6638045aff842`, non poussée
- `origin/main` inchangé
- Arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`
- Worktree D : `.tmp-sfia-review/` non suivi ; `.env.local` local de test, ignoré
- DEV redémarré, build inchangé ; RECETTE inchangée
- Aucun fichier produit modifié

## Verdict

MACRO-LOT D DIAGNOSTIC COMPLETE — READY FOR MORRIS ARBITRATION

MACRO-LOT A INTEGRATED.
MACRO-LOT B INTEGRATED.
MACRO-LOT C INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT D DIAGNOSTIC ONLY — CORRECTIVE DELIVERY NOT AUTHORIZED.
N07 CLOSED WITH CARRIED RESERVES.
N08 ACCEPTED WITH CARRIED RESERVES.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Décision Morris attendue : arbitrer le diagnostic, le caractère bloquant de la révocation C4 et de la dette FinOps, puis un GO distinct pour le macro-lot correctif D. Aucun démarrage automatique.
