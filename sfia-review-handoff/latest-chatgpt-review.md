# SFIA Studio Next — Review Pack FULL — Découplage mission / admission

**Date:** 2026-12-17 12:10 UTC
**Verdict:** READY FOR MORRIS RECETTE ACCEPTANCE WITH RESERVES

## Instruction ChatGPT obligatoire

Relire le handoff distant : `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`.

## Arbitrage Morris

Une mission est un objet de continuité opérationnelle de Nora, et non une autorité de blocage globale. Studio protège les invariants des opérations et des ressources, sans sérialiser les missions.

## Git

| | Avant | Après |
|---|---|---|
| HEAD | a9e6d32b040a884d4f87b5ccc40880fef15a8b5a | 5432b798c3ffeb284bfdacf74bbefba64e9715ef |
| Arbre web | 90bc3057e7ddbb7094efe3d4be4cc92bd5ab27b5 | cb2bd7e2886e7f9f456425ae391d8f6a6a626247 |
| origin/main | 2f075779 | inchangé |
| Branche | fix/next-git-native-capabilities, non poussée | ahead 8 |

## Ce qui a changé

Le veto `S05_MISSION_BLOCKS_*` est retiré. Une mission ACTIVE, WAITING ou non terminée n'interdit plus les effets suivants. Les tours dont la commande est encore RUNNING ou UNKNOWN restent couverts par la politique de tours frères. Les conflits de ressource restent sur la corrélation, le fingerprint et le claim D7.

La projection relit le statut propriétaire de la tentative. Une tentative AMBIGUOUS n'est plus présentée comme un dispatch en cours. Elle n'est pas reclassée FAILED, COMPLETED ou SUPERSEDED, et elle n'est pas rejouée.

Un document créé pendant qu'une mission D2 attend le Pilote ne clôt plus cette mission.

Si le post-tour n'a pas de vue d'effet mais qu'une tentative du tour existe, les faits disent PREPARED_AWAITING_AUTH, DISPATCHED/AMBIGUOUS ou COMPLETED, pas NOT_ATTEMPTED. Le retour d'outil `PREPARED` est un règlement COMPLETED du geste, avec `toolStatus=PREPARED`. Ce n'est pas une publication GitHub.

## Preuves

- M01 PostgreSQL : mission ACTIVE/WAITING dont l'effet est AMBIGUOUS, nouveau tour `d7.dispatch_publication`, outil `git_native`, admission et dispatch. Résultat COMMITTED sur `docs/atlas-documentation`, `PUBLISH_FILE` seul, createBranch 0, createPR 0. L'ancienne tentative reste AMBIGUOUS.
- R01 du cycle précédent : toujours PASS.
- MISSION-10 : un document est créé alors qu'une mission D2 reste `AWAITING_PILOT_ACT`.
- `git-collaboration.pg.test.ts` : PASS dans un environnement sans variables RECETTE.
- Nouveaux tests unitaires d'alignement, de faits et de règlement : PASS.

Les tests scriptés ne prouvent pas le choix LIVE de Nora ni GitHub REAL.

## Validations

- Lint : PASS, warnings historiques.
- Typecheck : aucune erreur dans `src/` après correction. Les erreurs restantes sont dans les tests, dette antérieure. Le helper `extractProposedProjectName` attendu par un test unitaire est déjà absent au parent `a9e6d32`.
- Suite unitaire lancée dans un shell qui héritait d'une clé OpenAI : 2142 PASS / 19 FAIL. Le rapport précédent était 2140 / 17. Les quatre tests de frontière Nora/RECETTE échouent quand une clé est présente dans l'environnement ; ce n'est pas le veto de mission. Les tests ajoutés par ce lot passent.

## Environnements

| | DEV | RECETTE |
|---|---|---|
| Port | 3100 | 3200 |
| SHA servi | 5432b798c | 5432b798c |
| Build dans la réponse HTTP | 7Q1yatCCK4eQ7Rlx133Iv | Yi74NkfLAGLai9dAFf1TF |
| `/login` | 200 | 200 |
| Processus | nouveau, lane DEV, sans base RECETTE | pid 98699, démarré 17/12 13:05, cwd worktree RECETTE, lane RECETTE |

Ancien RECETTE : pid 67194, build `KlLrTHrX4DTNvknYFBOYs`, arrêté avant ce démarrage. Le port était libre pendant le build.

## Conservation

Avant = après : 35 projets, 1185 messages, 132 documents, 24 tentatives, 4 références de publication.

`efx_83572005` reste AMBIGUOUS. `efx_bc671c59` reste PREPARED. Aucune reprise automatique au démarrage.

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-n08-mission-decouple-20261217T120144Z.dump`
SHA-256 : `04d631820e08054c5620c3bff799bd3fad8b38857e6d2002f4c720b5efc1bded`
Rollback : SHA `a9e6d32b0`, build `KlLrTHrX4DTNvknYFBOYs`, restauration de ce dump.

## Prochaine action Morris

Dans la conversation Atlas existante, demander la publication de la V1 du document « Complément d'architecture fonctionnelle — Système documentaire » sur `docs/atlas-documentation`, chemin `atlas/architecture/systeme-documentaire/v1.md`, sans nouvelle branche ni pull request. Aucune clôture manuelle préalable. La PR n°712 est préexistante.

ATLAS-018 et N08 restent ouvertes. NO RELEASE. NOT ADOPTED.

## Diff stat

```
 .../construction/delivery-history.md               |   6 +-
 .../2026-12-05-exclusivite-cognitive-nora.md       |   6 +
 projects/sfia-studio-next/governance/roadmap.md    |   2 +-
 .../campagne-atlas/README.md                       |   2 +-
 .../dossier-qualification-integree.md              |   6 +-
 .../src/domains/conversation/activity-purpose.ts   |  23 ++-
 .../src/domains/conversation/intent-conduction.ts  |  16 ++-
 .../src/domains/conversation/mission-continuity.ts |  37 +++++
 .../web/src/domains/conversation/service.ts        |  68 +++++++--
 .../web/tests/e2e/ml4c-d2-mission-real-s05.spec.ts |  11 +-
 .../web/tests/e2e/ml4c-s05-real-api.spec.ts        |  14 +-
 .../integration/ml4c-d2-mission-s05.pg.test.ts     |   9 +-
 .../n08-conversational-git-native.pg.test.ts       | 159 ++++++++++++++++++++-
 .../mission-continuity-owner-alignment.test.ts     |  62 ++++++++
 14 files changed, 377 insertions(+), 44 deletions(-)

```
