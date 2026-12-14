# TRA-01 — Suivi de construction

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
| BUILD_ID | `LDE1upXkEsj2fahHtGYI3` |
| DEV | `http://127.0.0.1:3100` pid 6738 |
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

## Réserves

Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche.
