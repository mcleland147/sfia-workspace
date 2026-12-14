# TRA-01 — Suivi de construction

## Checkpoint courant — 14/12/2026 — reprise TRA-01 / ensemble 2

Ce checkpoint actualise les snapshots de l'ensemble 1 ci-dessous. Les statuts historiques sont conservés comme preuves de leurs étapes, pas comme état actuel de l'ensemble LIVE.

| Élément | État de reprise |
|---|---|
| Main | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
| Branche de construction | `feat/next-observability-finops` |
| Départ du mandat LIVE | `de79332ff40472484448959a49e8212aeae890e4` |
| Dernière source DEV rapportée (socle) | `5fa6c1630fddbf1404d42a002cb04209a70c0c6d` |
| Arbre web / BUILD_ID | `4378f64b99db0d3e6a2ed04989082224e1cab6db` / `l4s5Yf2ZMEcOvLze2Oaqr` |
| Dernier handoff socle | `42cbb153c622d052c9d130ffe0d23110923cd18d`, blob `3281b5d1539d8861abef7032acdd5c4f36bc70db` |
| Ensemble 1 | IMPLEMENTED ON CANDIDATE — réserve C1 résiduelle PARTIAL ; C2/C3 au périmètre revu ; réception définitive non prononcée |
| Ensemble 2 / LIVE | BUILD AUTHORIZED — EXECUTION STARTED (Morris) ; rapport et preuves NOT OBSERVED |
| Ensemble 3 / Consommation et coûts | NOT STARTED ; conception et cycle exclusifs après réception LIVE |
| Qualification intégrée TRA-01 | NOT RUN ; réception et gates d'intégration/livraison à venir |
| B1 / B2 | OPEN ; comportement cognitif à qualifier dans N08 |
| N08 / ML5 / R5 / R6 | NOT RUN / OPEN / IN PROGRESS / NOT STARTED |
| Version / adoption | 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

Le correctif résiduel C1 est inclus en prérequis du mandat LIVE ; ne pas créer un quatrième cycle de consolidation. Voir [contrat physique §19](contrat-physique-donnees-observabilite-et-finops.md) et [dossier LIVE §13](contrat-ux-activite-live.md). Le candidat doit ensuite prouver LIVE-Q01–16, la contextualisation Nora sans invocation supplémentaire, les faits Studio, la restitution unique et l'UX compacte. Cursor publie le code exact servi sur DEV en plus du handoff FULL. Aucun nouveau test, runtime ou résultat LIVE constaté ici. État local NON OBSERVÉ. Le prochain rapport fait l'objet d'une revue Git indépendante et d'une réception Morris distincte.

Checkpoint publié sur `docs/next-tra01-continuity-20261214` pour préserver la branche de construction active. Ne pas le substituer aux as-built ultérieurs ; réconcilier les seules informations encore valides à la prochaine revue. Voir [checkpoint global §17](dossier-conception-observabilite-et-finops.md).

| Champ | Valeur |
| --- | --- |
| Ensemble | 1 — Socle de traçabilité, observabilité et logs |
| Date | 14/12/2026 |
| Branche | `feat/next-observability-finops` |
| Baseline | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
| Décisions | P1, P2, P3 validées. Aucune nouvelle table. |
| Version | `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. |
| Schéma | `033_provider_usage_accounting_scope` |
| Source construite | `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e` |
| Arbre web | `d5185ecca386564925c44621b2e8b31581dcd162` |
| BUILD_ID consolidé | `o07HSRYd0P7Sa0hxMq3FB` |
| Source intégrité | `5fa6c1630fddbf1404d42a002cb04209a70c0c6d` |
| Arbre web intégrité | `4378f64b99db0d3e6a2ed04989082224e1cab6db` |
| BUILD_ID intégrité | `l4s5Yf2ZMEcOvLze2Oaqr` |
| Source consolidée | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
| Arbre web consolidé | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
| DEV | `http://127.0.0.1:3100` pid 27908 |
| Activité LIVE | NOT IMPLEMENTED dans cet ensemble |
| Consommation et coûts | refonte NOT STARTED |
| B1 / B2 | ouverts. L'instrumentation ne prouve pas le comportement cognitif. |
| N08 | NOT RUN |

## Ce qui est construit

Le ledger `provider_usage_observations` reçoit quatre colonnes nullables : `accounting_scope_id`, `accounting_role`, `observed_at`, `observation_context`. Les lignes historiques restent nulles. Aucun backfill.

Les nouvelles écritures portent un rôle `CONTRIBUTION` ou `DETAIL`. Les détails, les compagnons HTTP et les durées seules ne sont pas additionnés. Une clé `finops-obs-v3` ignore l'attribution tardive au travail. La clé v2 reste le filet de rejeu des émissions déjà écrites.

Le spécialiste écrit son usage dans le même writer, avec le scope `msn:<missionId>`, avant de réduire le résultat à un texte. Si le store du parent contient une autre branche, l'agrégat SDK parent devient un détail non additif. Les mesures natives de sa propre branche restent contributives.

La dictée enregistre une session : octets PCM, durée audio dérivée, durée de connexion, statut. Le tarif 0,017 USD/min reste une estimation partielle. Une session substituée est un détail, pas une consommation LIVE.

Les embeddings et la vision ne recopient plus le modèle demandé dans le modèle appliqué. La recherche WEB porte le nombre de recherches lorsqu'il est attesté.

Une proposition d'allocation et l'admission qui la consomme deviennent des événements d'activité. Une capitalisation D4 aussi, avec des comptes, pas le texte. Les logs `SFIA_OBS` acceptent les identités de corrélation et une lecture bornée.

## Migration

Qualifiée sur un Postgres jetable (`tra01-mig-pg`), puis appliquée à `sfia_next_dev` et à `sfia_next_e2e`. Sauvegarde DEV : `/tmp/tra01-dev-before-033-20261214-140227.dump`, SHA-256 `1839c52be2747640874994040a9cf9b22e6e01e7a34db7ac074cdd69a9493813`, 4 002 543 octets. 2398 observations avant et après. Aucune ligne historique n'a reçu de rôle. RECETTE non migrée.

Le retour de code ancien est sûr pour les nouveaux détails parce qu'ils portent aussi `HTTP_ATTEMPT_CORRELATION_ONLY`. Ne pas supprimer les colonnes pour simuler un rollback.

## Performance

`appendActivityEvent` lit la dernière séquence avec `ORDER BY sequence DESC LIMIT 1`. Sur DEV, le plan est un index-only scan backward, coût annoncé 0,28..6,30 pour une ligne. Aucun temps de bout en bout n'a été mesuré avant la modification. Aucune nouvelle génération IA n'est ajoutée pour observer.

## Consolidation du 14/12/2026

Revue ChatGPT du premier candidat : consolidation ciblée, pas une nouvelle conception. P1, P2 et P3 inchangés. Aucune nouvelle migration.

| Écart | Disposition |
| --- | --- |
| E1 scopes | Une recherche WEB porte `web:<generation>`. La branche ALS n'est plus le scope. Les tentatives ne prennent un scope que si l'opération l'a lié. |
| E2 atomicité | Un verrou transactionnel par scope. Un second agrégat ou un agrégat qui couvre déjà des requêtes devient un détail. |
| E3 résilience | Si le RunResult n'a pas de tokens, les mesures natives du scope sont conservées. Une perte d'écriture émet `finops.observation_lost`. |
| E4 qualité | Les totaux ignorent les détails. Une limite `OVERLAP_UNRESOLVED` laisse le total partiel. |
| E5 lecture | L'activité expose acteur, opération, mission, invocation, et une page bornée quand un plafond est demandé. Le détail FinOps groupe les scopes. |
| E6 allocation / D4 | Un refus d'allocation est un événement. La capitalisation distingue un effet confirmé d'une absence d'effet durable. |

Sur le tour le plus chargé de DEV, 291 événements : lire toutes les séquences triées a pris 4,718 ms ; lire la dernière avec `LIMIT 1` a pris 3,036 ms. Ce n'est pas une latence de bout en bout.

La sauvegarde `/tmp/tra01-dev-before-033-20261214-140227.dump` a été restaurée sur `tra01_restore_check`, puis cette base a été supprimée. 2398 observations, colonne 033 absente. DEV n'a pas été écrasé.

## Intégrité comptable du 14/12/2026

| Écart | Correction |
| --- | --- |
| C1 | Un agrégat fiable de 500 reste la contribution si un détail de 150 n'est pas attesté exhaustif. Le remplacement n'a lieu qu'avec `EXHAUSTIVE_REQUEST_COVERAGE`, et seulement après insertion réussie. |
| C2 | Nora lie `gen:<generationId>` avant ses émissions. Le WEB restaure le scope précédent. Une tentative sans scope n'entre pas dans un périmètre nommé. |
| C3 | Le coût estimé et les listes de travaux lisent les limites des détails. Une représentation remplacée ne dégrade pas la couverture. `OVERLAP_UNRESOLVED` la laisse partielle. |

## Réserves

Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche. Le tarif dictée 0,017 USD/min n'est pas revérifié.
