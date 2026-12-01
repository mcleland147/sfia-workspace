# SFIA v2.6 — Review Pack FULL

Date : 1er décembre 2026
GO : Morris explicite, transposition exhaustive L2
Cycle : 8 — Delivery
Profil : Critical
Branche produit : `sfia/next-ml5-integrated-delivery-20261123`

## 1. Verdict

VISUAL REFERENCE ISOLATION VERIFIED.

FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED.

La géométrie interne mesurée de 12.17 est corrigée pour les cartes, le badge et les boutons. La police Inter n'est pas chargée, donc l'encre des textes identiques reste plus étroite que Figma. Le shell partagé n'est pas modifié. 12.04e, 12.21 et les neuf variantes ne sont pas généralisés.

COMPONENT-LEVEL VISUAL CONVERGENCE PARTIAL — MORRIS DEV VISUAL REVIEW PENDING.

## 2. Git Truth

Dépôt `mcleland147/sfia-workspace`.
Workspace `/Users/morris/Projects/sfia-wt-next-ml5-20261123`.
Base `5fc99e378e3723be84c28820f88fb8a960a74211`.
HEAD publié `0e9179b7a26c6ecda6a2b252ccd250a6c8db9178`.
Tree `b974fc1c6613f2dac35c8fd3498db7adb57fcebe`.
`origin/sfia/next-ml5-integrated-delivery-20261123` vérifié au même SHA.
`origin/main` `997897fd7cf914771e7d08e8030dc7123fab7d25`.
Index propre. Les temporaires historiques restent non suivis.

## 3. Sources lues

Le cycle s'appuie sur le contrat d'exécution, le handoff `f64795fc`, l'archive précédente et le code des propriétaires modifiés. Les documents de méthode et de gouvernance cités par le contrat n'ont pas été relus intégralement pendant cette reprise. Cette limite est une réserve documentaire. Aucune doctrine n'est créée.

## 4. Isolation du harness

La route s'ouvre uniquement si `STUDIO_VISUAL_REFERENCE=1`, `STUDIO_E2E=1` et `STUDIO_LANE=DEV`. DEV nominal, flag absent ou faux, E2E absent, RECETTE, STABLE, lane inconnue et lane absente restent fermés. La page répond 404 hors de ce trio.

`instrumentation.ts` retourne avant la reprise des superviseurs et des restitutions quand la porte est ouverte. Le journal de qualification a affiché `SFIA_VISUAL_REFERENCE boot resume skipped` et `cursor=SCRIPTED github=SCRIPTED lane=DEV`.

`resolveCursorApiKey` retourne `NONE` avant la variable d'environnement et avant `~/.cursor/sdk/auth.json` quand la même porte est ouverte. La base de qualification est `postgresql://visual:visual@127.0.0.1:1/none`. Elle ne joint ni 5433 ni 5434.

Commande, après un build `.next-e2e` produit avec les trois drapeaux :

`projects/sfia-studio-next/web/scripts/visual-reference-start.sh`

Le script doit être lancé avec `PATH` disponible. Un `env -i` sans `PATH` ne trouve pas `node`.

## 5. CR-VIS-01 et CR-VIS-02

CR-VIS-01 est corrigé par l'autorisation positive. CR-VIS-02 est corrigé par le build distinct, l'écoute loopback, les credentials vidés, le fournisseur scripté, la base fermée et l'absence de reprise au démarrage. Le processus de qualification a été arrêté en fin de cycle. Le port 3110 est libre.

## 6. Contrat 12.17

Frame `1554:1893`, fichier `itgvCulInEnFY6DvgIegvP`, 1680 × 970.
PNG natif conservé : `.tmp-sfia-review/visual-comparison/12.17/figma-reference.png`.
SHA-256 `df9e2958766d63aedcc7fa55ed01af080acb97e97aa3ab0dc6a57a7f296c2da5`.

Le présent cycle n'a pas refait une extraction MCP complète de tous les descendants. Les rectangles utilisés sont ceux déjà extraits pour ce même nœud et reconfirmés par mesure DOM. Cette limite empêche de déclarer le contrat L2 exhaustif clos.

## 7. Mesures DOM finales

Viewport 1680 × 970, DPR 1.

- Situation : x 308, y 430, 559 × 130.
- Mandat : x 308, y 607, 559 × 120. Le haut natif est 603, delta 4 px.
- À retenir : x 308, y 738, 559 × 91.
- Badge : x 308, y 347, 96 × 28.
- Boutons gauches : x 308, y 854, 170 × 40. Le haut natif est 854.
- Activité : x 934, y 341, 683 × 191. Le x natif est 933.
- Groupes de statut : x 1439, largeur 163. Le x natif est 1438.

Les couleurs calculées correspondent aux tokens Figma : fond `#0b101b`, panneaux `#151d2c`, cartes `#1b2639`, badge `#17382f`, restriction `#e6ba76`. Les écarts relevés sur les PNG précédents sont des observations de raster.

## 8. Typographie

`document.fonts` ne prouve pas le chargement d'Inter. Aucun `@font-face` et aucun fichier Inter ne sont présents. La largeur mesurée de « Réalisation terminée » suit la police système, 314 px, contre 328 px d'encre visible dans Figma. Embarquer Inter est une nouvelle dépendance et un impact sur tout le produit.

MORRIS DECISION REQUIRED pour le fichier de police.

## 9. Shell

Le rail, le fil d'Ariane, le badge Espace projet, la navigation et les libellés partagés ne sont pas modifiés. Leur convergence demanderait un arbitrage transversal. Les régions restent ouvertes dans le verdict.

## 10. CR-VIS-03

Une fin affichée « Fin observée » vient d'une observation `natural_end` ou d'un instant terminal corrélé. Le dernier événement ne sert plus de repli. Si l'instant est inconnu, le texte le dit.

« Accessibles » et « 3/3 disponibles » ne sont produits que lorsque `currentAccessAuthorized` est vrai. Ce drapeau n'est vrai que si l'accès courant du rapport, du handoff et des productions vaut exactement `authorized`. La fixture Horizon porte ce drapeau. Les données réelles sans accès courant établi ne l'affichent pas.

## 11. Gate 1

FAIL pour le périmètre complet. Les rectangles internes principaux sont dans la borne de 2 px, sauf le mandat à 4 px. L'encre typographique et le shell restent divergents. Un rectangle externe conforme ne fait pas passer ce gate.

## 12. Généralisation

NOT RUN. 12.04e, 12.21 et les variantes 12.06a à 12.20 ne sont pas traités.

## 13. Chantiers360

Consultation réelle sur DEV, sans nouveau run et sans clic de reprise.

Projet `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`.
Tentative `efx_33074063-69f2-4a12-bbbe-f31074948a46`.

Textes observés :

- « La fin est observée. Les trois restitutions sont collectées. Leur accès courant n'est pas établi. »
- « Fin observée. Son instant exact n'est pas établi. »
- « 3/3 collectées · l'accès courant se vérifie sur chaque ligne. »
- Dépôt `mcleland147/chantiers360`.
- Handoff affiché par le préfixe `7b1f2281352b`.
- Travail affiché par le préfixe `358025728863`.

Les données historiques ne sont pas modifiées. Cette consultation est une adaptation, pas un oracle pixel.

## 14. Runtime

DEV `http://127.0.0.1:3100`.
PID 49579.
BUILD_ID `CCrcE3Sl4m02Imvn9e54K`.
Source `0e9179b7a26c6ecda6a2b252ccd250a6c8db9178`.
Tree `b974fc1c6613f2dac35c8fd3498db7adb57fcebe`.
Mode `cursor=LIVE github=REAL lane=DEV`.
Schéma 031. SDK 1.4.2. Version `0.0.0-dev`.
La route `/projects/visual-reference` répond 404 sur ce runtime.
RECETTE reste PID 68594 sur `127.0.0.1:3200`, source `61976b98`.
Le port 3110 est libre.

## 15. Preuves

Capture finale 1680 × 970 :

- runtime `fa5e193f4319e80b0c7cdca7a9d363eb1e3d27c9c7d89df7153ff089096c5e8b`
- overlay `f87fe0b7f9083b700edd364bc7cb0ea1de6eb6d6d8d8cb710bf486b1f915d7bd`
- pixel diff `577af8df0f42b818b79df3fafc1e62741fa419e05c819b42453361d28f60a855`

Pixel Diff, seuil 18, sans translation : 124 198 pixels, 7,6214 %. La baseline ChatGPT du candidat précédent était 126 309 pixels, 7,7509 %. La baisse ne constitue pas une note F2. L'archive historique reste `.tmp-sfia-review/history/visual-comparison-5fc99e37.zip`, SHA-256 `27614f916855deff887ee8849c0c017bdf3946a33ae09c7979c99a0eeb65e3b3`.

## 16. Tests

`vitest` sur `visual-reference-access.test.ts` et `realization-followup.test.ts` : 2 fichiers, 12 tests, PASS. Les cas couvrent la porte fermée, la porte ouverte et le refus de dire « accessibles » sans accès courant. La suite API et PostgreSQL n'est pas rejouée : les services d'autorité et le schéma ne sont pas modifiés. Les seize diagnostics TypeScript historiques ne sont pas recomptés dans cette reprise. ESLint et le build Next du bundle nominal sont passés par le build de publication. CI NOT RUN — BY MANDATE.

## 17. Fake / Real

La fixture Horizon est DETERMINISTIC / BROWSER. Les callbacks du harness n'ont pas d'effet. Chantiers360 est une consultation de données historiques persistées. Aucune nouvelle preuve LIVE/REAL n'est produite. Le résultat n'est pas READY FOR REAL et n'est pas ADOPTED.

## 18. Diff publié

Le diff intégral `git diff 5fc99e37..0e9179b7` couvre 11 fichiers, 111 insertions et 24 suppressions. Les propriétaires sont l'historique de livraison, le script de qualification, la surface, le suivi, la projection, les tokens, la porte, la fixture, l'adaptateur de clé, l'instrumentation et le test d'accès. Aucun secret n'est inclus. Les credentials du script sont des variables vides.

## 19. Réserves

CR-C5-05 reste ouverte. Le lot 2 n'est pas accepté. ML5 et R5 restent ouverts. R6 n'est pas commencé. NO RELEASE. NOT ADOPTED. La préparation RECETTE n'est pas acquise.

Décisions Morris attendues : embarquer le fichier Inter, et autoriser ou refuser une correction transversale du shell. Aucune de ces deux décisions n'est prise par ce cycle.

## 20. Instruction ChatGPT

Avant de répondre à Morris, lire sur Git la branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier le SHA, le blob et l'identité avec ce pack. Comparer `0e9179b7` à `5fc99e37`. Examiner l'isolation, la garde de démarrage, le code partagé, les mesures et la consultation Chantiers360. Ne pas conclure à une fidélité graphique à partir des hashes. Les images restent locales tant que Morris ne transmet pas l'archive.
