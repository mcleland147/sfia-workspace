# SFIA Review Pack — FinOps final convergence

Date : 15 décembre 2026, 15:10 Europe/Paris
Cycle : 8 — Delivery
Profil : Critical
Objectif : convergence FinOps de Consommation et coûts, sans reconception.

## Git Truth Check

Dépôt `mcleland147/sfia-workspace`. Branche `feat/next-observability-finops`.
Entrée distante `c7f9d4809f59452d168c54d69ffc1639365f6135`.
HEAD local et distant après publication `c0a565616b11edc3bd1ab21000d824e5ce4d294a`.
Push fast-forward `c7f9d4809..c0a565616`. Aucun force push, aucune PR, aucun merge.
Base `main` `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`, non modifiée.
Arbre web de construction `96f211b892790db527ae1c3764e283e642ea719f`.
Commits de ce lot :

- `e1e3f2ee5608746a6a36c7e704e19fbb216a5f72` chronologie, couverture, ressources
- `ec9f29fdfc8e1ed91d46d8a3433425c175daa87a` sous-titres de synthèse
- `253fb448219c52fd5cffd82812e3e530c4d3689f` devise inséparable du montant
- `c0a565616b11edc3bd1ab21000d824e5ce4d294a` preuves et registre

## Sources consultées

Mandat du 15 décembre 2026. Cadrage `finition-consommation-et-couts/README.md`. Code FinOps servi. Export `dev-finops.json`. Captures du runtime DEV authentifié sur le projet de qualification Adaptive S3. PostgreSQL DEV en lecture seule. Figma non modifié.

## Changements

Quatre cartes de synthèse. La couverture affiche le ratio des requêtes estimées et le pourcentage d'estimations complètes. Exemple observé sur 30 jours, tous projets : `100 %`, `709/709 estimées · 0 % complètes`. Ce 100 % est le recensement des estimations disponibles, pas une preuve que tous les coûts sont connus.

Le panneau autonome « Allocation des ressources par segment » n'est plus rendu. Le KPI Segments reste. La chronologie repliée a six colonnes : chevron, date, activité, ressource et effort, tokens, coût. La vue dépliée porte l'estimation, la couverture, les requêtes, l'entrée, la sortie, le total, le cache inclus, le segment lorsqu'il existe, puis un tableau d'observations. Vérifié sur un travail de qualification : 3 requêtes, entrée 60201, sortie 1818, total 62019, cache 54257, trois lignes 01 à 03.

Une identité déjà présente en clair n'est plus répétée avec le suffixe demandé. Si seule la forme demandée existe, le suffixe reste. Le graphique garde ses trois vues. L'axe du jour affiche le début, le milieu et la fin de la fenêtre. Sur 30 jours au 15 décembre : `16 nov.`, `30 nov.`, `15 déc.`. La phrase permanente sous la répartition est retirée. `USD` est en haut à droite.

Le détail d'un travail contradictoire, ouvert avec un filtre projet, ne compte plus ses lignes dans ce projet. La synthèse excluait déjà ces travaux.

## Preuves

Tests unitaires : `npx vitest run tests/unit/ml5-finops-usage-projection.test.ts tests/unit/ml5-finops-consumption-panel-compare.test.ts` — 32 PASS.

Build Next réussi. BUILD_ID servi `xEo_pfv8gm825NMoW7out`. DEV `http://127.0.0.1:3100`, pid parent 39776, écoute 39815. Version `0.0.0-dev`. Schéma 033. Aucune migration.

PostgreSQL DEV, transaction `BEGIN READ ONLY`, `statement_timeout` 60s, `lock_timeout` 3s, `ROLLBACK`. Population identique à l'export publié : 2068 observations, 965 additives, 288 travaux, 380 tours, 244 projets. Première observation `1e6fd691-44ac-4fb7-8c63-7345c274ccfa`. Coût additif `4.6973698500` USD. Entrée additive `12066348`. Le SQL complet est dans le champ `sql` du JSON. Blob `4feab428e4f334041231a118ee2dac67a4f850d0`. SHA-256 `338c242c3b6e38e9de7a31d38dde20d81bdfa5a72754fba73c0606c089039b7f`. Taille 3664528 octets. Le projet réel de synchronisation Notion reste exclu.

Captures, branche projet, commit `c0a565616` :

- `preuves/captures/apres-synthese-kpi.png` — synthèse filtrée, desktop 1440
- `preuves/captures/apres-chrono-repli.png` — détail replié
- `preuves/captures/apres-chrono-deplie.png` — détail déplié
- `preuves/captures/apres-detail-etroit.png` — largeur 390, sans défilement horizontal, montant et devise sur la même ligne

Le dépliage clavier a fait passer `aria-expanded` de `true` à `false`.

RECETTE : port 3200, pid 52675 inchangé, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, schéma 032. Aucune mutation.

## Réserves

1. Les observations non additives restent hors du DTO de chronologie. Elles ne sont pas additionnées. Sortie : les exposer dans l'inspection si Morris le demande encore, sans changer P1–P3.
2. Les compteurs d'outillage ne sont pas affichés. Aucun événement n'a été inventé. Sortie : projection bornée lorsqu'un compteur attesté est utile.
3. Le grain du résultat cognitif reste le travail, pas la génération. Aucune qualification historique n'a été inventée. Sortie : arbitrage distinct si un fait plus fin doit être persisté.
4. La preuve PostgreSQL est une réconciliation en lecture seule du corpus DEV, pas une nouvelle base de test isolée pour chaque cas du mandat. Les 32 tests unitaires couvrent la projection. Sortie : suite d'intégration isolée au gate de qualification TRA-01.

Ces réserves ne changent pas les totaux affichés et ne créent pas de double comptage.

## Fake / Real

Déterministe prouvé sur les projections et le rendu DEV authentifié. L'export est le ledger DEV réel, hors le projet exclu. Aucun nouvel appel fournisseur. DETERMINISTIC PROVEN n'implique pas READY FOR REAL. N08 NOT RUN.

## Verdict

FINOPS FINAL CONVERGENCE CANDIDATE DELIVERED ON DEV — READY WITH RESERVES FOR INDEPENDENT REVIEW AND MORRIS FINAL ACCEPTANCE.

Non prononcé : MORRIS FINAL ACCEPTANCE, TRA-01 CLOSED, ML5 CLOSED, R5 CLOSED, R6 STARTED, N08 READY, ADOPTED, READY FOR STABLE.

ChatGPT doit relire le handoff, les commits `e1e3f2ee5`, `ec9f29fdf`, `253fb4482` et `c0a565616`, l'export et les quatre captures, puis contrôler l'attribution, la chronologie et l'identité DEV `xEo_pfv8gm825NMoW7out`.
