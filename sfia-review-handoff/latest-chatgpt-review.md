# Review Pack FULL — correction intégrée du parcours de réalisation

## 1. Date et heure

2026-11-30T19:56:00Z
30 novembre 2026, 20:56 Europe/Paris

## 2. GO Morris

GO explicite du 30 novembre 2026, borné à la correction intégrée UX/UI du parcours de réalisation, aux réserves techniques CR-C5 associées, à la publication produit DEV et au Review Handoff.

Hors GO : PR, merge, promotion, lot 3, lot 4, nouvelle réalisation métier LIVE, modification RECETTE, modification Figma, modification de la branche documentaire.

## 3. Cycle, profil et typologie

Cycle projet : 8 — Delivery / implémentation
Profil : Critical
Typologie : EVOL / INC
SEF : D3
Environnement : DEV
Versioning : NO RELEASE
Version technique : 0.0.0-dev
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Périmètre : SFIA Studio Next, R5 / ML5 / Livraison 2 / Lot 2

## 4. Git Truth initial et final

Dépôt : mcleland147/sfia-workspace
Remote : https://github.com/mcleland147/sfia-workspace.git
Workspace : /Users/morris/Projects/sfia-wt-next-ml5-20261123
Branche produit : sfia/next-ml5-integrated-delivery-20261123

Initial, vérifié avant modification :

- HEAD : d9449d0d4a075a599fa7de9d51237a7943dc8190
- Tree : eee2e89857b8c701470c736aa67496f2367e89e5
- Parent : 5c7b48f864bf5ed63322d507278b360e10f55321
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire : docs/next-openai-studio-convergence-20261126 à 9c93abc916c8db191d3127c8279bc0575ca99711
- Review Handoff initial : 79b23a9c609af9544c432dee25e1cda8d91dc73e
- Blob initial : 8c9cbb5182c23366a614e3534733d7802af38243
- Index : propre
- Temporaires historiques non suivis : conservés, non commités

Final produit, fast-forward vérifié par HEAD local, ref locale et ls-remote :

- HEAD : f8ea24d5f77965c0dcb8c9e244265b69a7a46776
- Parent : 907afa5398c6b46fc63653d2f0b3dc67c2ff5dc4
- Tree : f883ac3a5805397f815268ea7d635aed8a580ea7
- Base du cycle : d9449d0d4a075a599fa7de9d51237a7943dc8190
- Premier commit : 907afa5398c6b46fc63653d2f0b3dc67c2ff5dc4, tree 36a9b8440e36e85adadad4d02682542958d11855, message `fix(next): complete realization journey UX convergence`
- Second commit : f8ea24d5f77965c0dcb8c9e244265b69a7a46776, message `fix(next): keep the terminal fact in the realization chronology`
- origin/main inchangé : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire inchangée : 9c93abc916c8db191d3127c8279bc0575ca99711

Stat : 15 fichiers au premier commit, +700/−353. Le second commit modifie 3 fichiers, +18/−5. Le diff intégral d9449d0d..f8ea24d5 est reproduit en section 12.

Index final : aucun fichier suivi modifié. Les temporaires historiques non suivis restent non suivis. Le pack local n'est pas commité sur la branche produit.

## 5. Sources lues et références

SFIA v2.6, blobs déjà vérifiés sur main@997897fd :

- Routing Guide : 3315bbae4757ad42255d16cba47d9e32be2a7842
- Template : f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1
- Guardrails : 675de2df07602d8f88d51ee03ddddd4ca4ebd2ea
- Operating model : 673545f945e0ba1e9e57647c0c316bbc46c1a402

Conception applicable, lue lors des cycles précédents et non rééditée :

- construction/convergence-realisation-gouvernee-et-resultats.md, blob 0ef923dd918631513807ba25453caeda6b1685f2
- construction/suivi-realisation-gouvernee-et-resultats-ml5.md, blob 59a47605ec4d2394a4eff852678f41e5eb53aeef

Politiques :

- ENV-01 : 14b61f0d1265cf85fcca09b028dd09bd8c71597f
- Versioning : 8bc93e0fafac0f981c446e978a37f5f93d183875

Figma, lecture seule, fichier itgvCulInEnFY6DvgIegvP, page 1209:2. Session MCP a5895a0e-a316-4b7a-a2df-ea130ead3e9c. Le skill figma-design-to-code a été chargé avant get_design_context.

Handoffs précédents conservés comme références : 79b23a9c pour la première convergence, c82b88dc pour la collecte C5. Ils n'ont pas été réécrits.

Limite de lecture de ce cycle : SEF, roadmap, décisions, protocole UX et les deux handoffs complets n'ont pas été relus intégralement avant le code. Les invariants déjà appliqués dans les cycles C5 et de première convergence ont été conservés. Cette limite est une réserve documentaire, pas une modification de gouvernance.

## 6. Design Implementation Pack L0/L1/L2

Verdict préalable utilisé pour coder :

FIGMA CONTRACT READY — READY FOR DELIVERY

Portée de ce verdict : les trois références principales 12.04e, 12.17 et 12.21, extraites par get_design_context avec capture. Les six autres états partagent le squelette à deux colonnes et leurs titres natifs. Ils n'ont pas été extraits frame par frame. Cette limite reste ouverte pour la revue visuelle Morris.

L0 :

| Frame | Node | État | Surface | Dimensions lues |
| --- | --- | --- | --- | --- |
| 12.04e | 1558:2248 | Registre, tentative sélectionnée | Exécution | 1680 × 970 |
| 12.17 | 1554:1893 | Réalisation terminée, trois restitutions | Suivi | 1680 × 970 |
| 12.21 | 1556:2190 | Rapport de réalisation Cursor | Même suivi, panneau droit rapport | 1680 × 970 |

Date de lecture : 30 novembre 2026. Aucun snapshot Figma immuable n'a été publié. Les node ID restent des références mutables. Les captures MCP ont servi de cible visuelle. Aucune empreinte PNG n'a été recalculée dans ce pack.

L1, propriétés communes observées :

- Rail projet : 246 px.
- Contenu principal : x 284, y 236, largeur 1358 px.
- Suivi : deux panneaux 607 et 733 px, gap 18 px, hauteur de référence 718 px, bas à y 954, marge basse 16 px.
- Registre : 553 / 787 px.
- Un seul en-tête de contenu. Le kicker est ESPACE PROJET / SUIVI DE LA RÉALISATION sur le suivi, ESPACE PROJET / EXÉCUTION sur le registre.
- Auto Layout vertical dans les panneaux, cartes internes, lignes de restitution de 683 × 62.
- Le runtime adapte la hauteur avec `min(718px, calc(100dvh - 250px))`, `align-items: stretch` et défilement interne. Les dimensions Figma ne sont pas figées sur tous les viewports.

L2, propriétés natives reprises :

- Texte principal #f3f5ff, texte secondaire #a3b0c7, succès #6cdbba, accent #7477ed, bordure #2b3850.
- Titre de restitution 14 semibold, description 12, état 12 vert, action 11 accent.
- Badge terminé vert. Les états d'alerte utilisent un ton ambre distinct du ton terminé.
- Boutons de navigation secondaires sombres. L'action principale du panneau droit est une action de contour, pas un bouton violet unique pour toutes les actions.
- Colonnes d'activité : heure, source, événement.

## 7. Inventaire Figma et propriétés natives

Références du mandat, conservées :

- Registre : 12.04 1211:277, 12.04b 1542:1007, 12.04e 1558:2248.
- Inspection : 12.02c 1553:1141, 12.05c 1553:1360, 12.14c 1553:1433, 12.16c 1558:2331.
- États : 12.06a 1554:1533, 12.06b 1554:1605, 12.06c 1554:1677, 12.06d 1554:1749, 12.07c 1554:1821, 12.17 1554:1893, 12.18 1554:1965, 12.19 1554:2037, 12.20 1554:2109.
- Rapport : 12.21 1556:2190.

12.04c et 12.04d ne sont pas recréées. 12.20T1 n'a pas été trouvé et aucun écran supplémentaire n'a été inventé.

Propriétés particulières extraites :

- 12.17 : titre « Réalisation terminée », identité métier, badge Terminée, mode et durée, carte Situation, carte Mandat, carte À retenir, actions Voir le contrat et Retour au travail. À droite, chronologie structurée puis trois lignes indépendantes.
- 12.04e : l'en-tête reste Exécution. Le panneau droit est une synthèse : identité, titre du contrat, situation, bouton Ouvrir le suivi de la tentative, trois statuts, publication autorisée, consultation contextuelle.
- 12.21 : l'en-tête devient Rapport de réalisation Cursor. Le panneau gauche reste stable. Le panneau droit présente le rapport reçu, sa provenance, une lecture seule et le retour à la tentative.

Incertitudes :

- Les frames 12.06a, 12.06b, 12.06c, 12.06d, 12.07c, 12.18, 12.19 et 12.20 n'ont pas eu d'extraction native individuelle dans ce cycle.
- Aucune comparaison pixel F2 n'a été exécutée.
- Les couleurs ont été reprises des captures et du code de référence MCP, puis adaptées au shell sombre existant.

## 8. Mapping Figma, composants, CSS et tests

| Nœud | Responsabilité | Composant | CSS / token | Oracle |
| --- | --- | --- | --- | --- |
| 12.04e | Recherche, sélection, accès | CursorRealizationSurface | panneaux registre existants | bouton unique, trois lignes, absence du journal brut |
| 12.17 | Suivi de la tentative | RealizationFollowup | fig-followup-grid, fig-followup-panel | un h1, deux panneaux, badge, chronologie, trois actions |
| 12.21 | Consultation du rapport | même surface, panneau report | fig-followup-raw | h1 rapport, empreinte, texte original brut |
| En-tête | Un hero contextuel | ProjectChrome via executionHero | shell existant | un seul h1, titre de l'état ou du rapport |
| Neuf états | Projection pure | projectRealizationFollowup | tons done, warn, neutral | tests unitaires des kinds |
| Durée | Période observée | realizationDuration | texte durée | null sans borne terminale |
| Chronologie | Faits persistés plus fait terminal | projectFollowupEvents | fig-followup-event | fin visible malgré un ancien échec |
| Restitutions | Trois objets indépendants | lignes du suivi | fig-followup-restitution | consultation non exclusive de l'actualisation |
| Traçabilité | Détail consultable | disclosure | fig-followup-trace | valeurs intégrales dans le disclosure |
| Autorité | Claim, génération, bail, STOP | commitProviderCall | aucun | suites PostgreSQL dispatch et supervision |

## 9. Architecture et blast radius

KEEP : HumanDecision, contrats, domaine D7, superviseur, persistance des tentatives, collecteur, contrôles Git, shell projet, RealizationFollowup, projectRealizationFollowup, SafeMarkdown, bilan existant.

ADAPT : registre, navigation page, hero contextuel, projection, composition, chronologie, restitutions, rapport, traçabilité, CR-C5 bornés.

Aucun nouveau moteur, aucune nouvelle table, aucune migration, aucune dépendance ajoutée. SDK Cursor 1.4.2 inchangé. Schéma 031 inchangé. Version 0.0.0-dev inchangée.

Blast radius : page projet, surface Exécution, projection et présentation du suivi, tokens du suivi, format de restitution, corrélation du handoff, contrôle de manifeste, engagement fournisseur dans le service de tentative. Les styles partagés du shell n'ont pas été redessinés.

## 10. Actions réellement réalisées

1. Git Truth conforme, pack réinitialisé à vide, ENV-01 contrôlé.
2. Extraction Figma des trois frames principales avec captures.
3. Registre réduit à une synthèse métier. Le titre n'est plus le code d'activité. Le cycle Construction codé en dur est retiré. Le journal technique et les rapports bruts quittent le registre. Le bouton Ouvrir le suivi de la tentative est dans la situation.
4. Navigation commune : Travail Oui et Exécution Oui ouvrent `surface=execution&attempt=<id>&suivi=1` par le routeur de la page. Le registre utilise le même passage. Quitter retire `suivi`. Une URL périmée ne rouvre pas immédiatement le suivi quitté.
5. Un seul hero. Le composant enfant ne rend plus son propre h1. Le hero devient le titre de l'état, ou Rapport de réalisation Cursor pendant la consultation.
6. Deux panneaux alignés, hauteur bornée par le viewport, défilement interne, textes longs en pre-wrap.
7. Panneau gauche : identité, titre, badge, mode, durée seulement si calculable, situation, mandat avec dépôt autorisé distinct du dépôt observé, conséquence opérationnelle dérivée des faits.
8. Chronologie heure / source / événement. Les observations persistées restent. Un fait terminal est ajouté quand la tentative est terminée et qu'aucune observation `natural_end` n'existe. Un ancien `failure` ne le supprime plus. L'instant inconnu est dit non horodaté.
9. Trois restitutions avec actions indépendantes. L'accès retiré est distingué de la disponibilité historique. Actualiser la collecte reste disponible à côté de la consultation.
10. Rapport lu avec SafeMarkdown `content`, empreinte, réserve de format distincte, disclosure du texte original brut.
11. Traçabilité en disclosure label / valeur.
12. CR-C5-01 : clés échappées et clés critiques imbriquées. CR-C5-02 : omission distincte de l'absence déclarée. CR-C5-03 : dépôt contrôlé avant les références particulières. CR-C5-04 : preuve que le classificateur ne modifie pas les octets. CR-C5-05 : le verrou de `commitProviderCall` exige le claim, la génération et un bail actif. STOP reste avant l'appel fournisseur.
13. Second commit après observation navigateur : la chronologie réelle omettait la fin parce qu'une observation historique `failure` existait, et l'heure des productions reprenait `collectedAt`, qui venait d'être réécrit. Ces deux présentations ont été corrigées.
14. Publication fast-forward des deux commits. Build de production depuis f8ea24d5. Redémarrage DEV uniquement.

## 11. Fichiers créés

Aucun fichier applicatif nouveau dans ce cycle. Les composants de suivi existaient déjà au candidat d9449d0d. Ils ont été repris et corrigés. Leur contenu modifié est dans le diff intégral.

## 12. Fichiers modifiés et diff intégral

Fichiers du premier commit :

- projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
- projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
- projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
- projects/sfia-studio-next/construction/delivery-history.md
- projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
- projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-de-developpement.md
- projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
- projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
- projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
- projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
- projects/sfia-studio-next/web/src/components/figma/tokens.css
- projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
- projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
- projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
- projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts

Le second commit reprend la projection, la surface et le test unitaire.

Commande source :

`git diff --no-ext-diff --unified=3 d9449d0d4a075a599fa7de9d51237a7943dc8190..f8ea24d5f77965c0dcb8c9e244265b69a7a46776`

SHA-256 du diff exporté : 56c66a727f0d12f29d286678d606298437e8ddde00bd6720aac530bdf4e2bdfc

Le diff est copié tel quel, hors fence Markdown, pour conserver les backticks.



Les espaces en fin de ligne du diff sont retirés pour `git diff --check`. Pour retrouver le diff exact, ajouter le nombre d'espaces indiqué à la ligne relative du diff. Le SHA-256 restauré doit rester 56c66a727f0d12f29d286678d606298437e8ddde00bd6720aac530bdf4e2bdfc.

Lignes relatives et nombre d'espaces :

7 1
17 1
27 1
52 1
59 1
61 1
104 1
236 1
259 1
562 1
574 1
584 1
625 1
638 1
921 1
943 1
957 1
960 1
964 1
988 1
992 1
1017 1
1215 1
1421 1
1576 1
1578 1
1580 1
1588 1
1607 1
1634 1
1653 1
1681 1
1714 1

<<<GIT_DIFF_d9449d0d_f8ea24d5
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index b3d9f67b..af04f2db 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1696,3 +1696,5 @@ La lecture du manifeste commence au `workSha`. Le repli vers `handoffCommitSha`
 `projectRealizationFollowup` dérive une présentation unique. Le composant de suivi ne stocke pas d'état métier. La sélection d'une tentative relit la projection courante de la liste actualisée.

 `commitProviderCall` refuse l'appel si le claim attendu n'est plus détenu ou si un STOP est déjà persisté. Cette vérification précède la reprise pré-effet. Le dispatch n'est pas rouvert pour la tentative réelle.
+
+La correction du 30 novembre ajoute le bail actif et la génération du claim à ce même point. Une omission de `sdkRunId` n'est plus traitée comme une absence déclarée. Le contrôle de dépôt du manifeste précède les références particulières.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 4684d4e1..d7794cb1 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -853,3 +853,5 @@ Le fait interne « le contrat intégral est persisté avant l'appel » est un fa
 Le rapport reçu de Cursor reste consultable tel quel. Studio peut l'interpréter ensuite sans le remplacer. Une variante de format, une liste structurée ou une URL du dépôt autorisé sont des écarts de représentation, pas une conformité native et pas une preuve métier.

 Le Review Handoff, la note et le manifeste sont lus aux commits annoncés. Une pièce lisible et autorisée reste consultable même si une autre pièce est incomplète. Trois objets présents ne sont pas présentés comme trois restitutions conformes. Le suivi dédié est livré sur la branche produit. Après le Oui, la tentative exacte s'ouvre dans cette vue. Le registre Exécution y mène aussi. Les neuf situations sont des projections des faits déjà persistés. La revue visuelle sur DEV reste celle de Morris.
+
+La correction suivante aligne l'en-tête, le registre et les trois consultations sur les maquettes lues. Elle ne déclare pas la conformité visuelle.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 776ebe4b..720e3531 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -213,3 +213,7 @@ Le rapport original d'une tentative terminée peut être réinterprété. Cette
 ## 17. Fait de suivi du 30 novembre 2026

 Le Pilote dispose d'une vue de suivi pour la tentative exacte. Elle distingue transmission, prise en charge, blocage, STOP, confirmation, fin avec restitutions disponibles, fin partielle, arrêt et échec. Le rapport original reste lisible. Aucune de ces consultations ne qualifie D8 ni n'appelle Nora. La revue visuelle Morris et la recette RECETTE restent ouvertes. La conformité ML5 n'est pas déclarée.
+
+## 18. Correction du parcours du 30 novembre 2026
+
+Le suivi corrige l'en-tête unique, le registre synthétique, la chronologie, les actions séparées des trois restitutions et la durée bornée au run. Le Oui depuis Travail ouvre la même tentative. Le bail et la génération du claim sont vérifiés au point d'engagement. La revue visuelle Morris reste ouverte. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c8dc84c9..5072b7a8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-REALIZATION-UX-CORRECTION
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — correction de la convergence du parcours de réalisation
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `d9449d0d4a075a599fa7de9d51237a7943dc8190`
+- **commit**: `fix(next): complete realization journey UX convergence` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Aucun nouvel engagement SDK. RECETTE inchangée.
+- **scope**: un seul en-tête contextuel. Le registre résume la tentative et ouvre le suivi. Le suivi aligne les panneaux, structure la chronologie, sépare les trois restitutions et calcule la durée sur les horodatages du run. Le Oui depuis Travail ouvre la tentative exacte. Le claim vérifie le bail et la génération avant l'appel fournisseur.
+- **reserves**: la revue visuelle Morris reste à faire. Huit états restent couverts de façon déterministe. La durée n'est affichée que si la fin du run est horodatée. Le lot 2 n'est pas clos. LOT 3 et LOT 4 ne sont pas ouverts.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-REALIZATION-UX

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 1c09c796..7afea62f 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -297,3 +297,7 @@ Sans dépôt identifié, la consultation dit que la collecte n'est pas faite. Un

 Une seule surface remplace le registre lorsque le Pilote ouvre le suivi. Elle projette la situation depuis la décision, la transmission, la prise en charge, le STOP, l'observation et les trois restitutions. Les neuf présentations ne sont pas neuf pages ni neuf états persistés. Le rapport original s'affiche dans cette surface, distinct de son interprétation. Revenir au registre, au contrat, à Travail ou aux résultats ne crée ni décision ni run.

+## Correction du parcours — 30 novembre 2026
+
+L'en-tête de la surface Exécution devient celui de la situation suivie. Le registre conserve l'arborescence et une synthèse, puis ouvre le même suivi. Le Oui depuis Travail pose `suivi=1` sur la tentative autorisée. Quitter le suivi retire ce paramètre. La durée utilise la prise en charge et l'horodatage terminal, pas `updatedAt`. Un blocage n'est actuel que s'il n'est pas suivi d'une activité, d'une prise en charge ou d'une fin. Les trois restitutions ont chacune leur consultation. `commitProviderCall` exige en plus un bail actif et la génération du claim détenu. Une clé JSON identique échappée, ou une clé d'identité dupliquée dans un objet imbriqué, est refusée. L'absence motivée de `sdkRunId` reste distincte de son omission.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index c903ce46..add7ca31 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -758,3 +758,5 @@ Morris a accepté, pour la qualification bornée de Chantiers360, que le compte
 | Consultation sans faux retrait | DETERMINISTIC PROVEN | collecte absente distincte d'un accès retiré | La revue visuelle Morris reste ouverte |
 | Neuf situations de suivi | DETERMINISTIC PROVEN | projection pure des faits persistés | Pas une comparaison graphique F2 |
 | Barrière STOP de reprise | DETERMINISTIC PROVEN | claim détenu et STOP avant l'appel | La tentative réelle n'est pas relancée |
+| Bail et génération du claim | DETERMINISTIC PROVEN | `isClaimActive` et génération au point d'engagement | La tentative réelle n'est pas relancée |
+| Parcours de suivi corrigé | DETERMINISTIC PROVEN plus navigateur terminal | en-tête unique, registre synthétique, trois consultations | Revue visuelle Morris ouverte |
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index e2624dda..2ccffc21 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -339,6 +339,7 @@ export default function ProjectPage() {
   const [surface, setSurface] = useState<Surface>(() => parseSurface(searchParams.get("surface")) ?? "travail");
   const [executionInspecting, setExecutionInspecting] = useState(false);
   const [executionInstruction, setExecutionInstruction] = useState(false);
+  const [executionFollowHero, setExecutionFollowHero] = useState<{ kicker: string; title: string; sub: string } | null>(null);
   const [draft, setDraft] = useState("");
   /** Figma 12.09 — durable retirable D8 dossier ref (survives draft edits). */
   const [dossierAttachment, setDossierAttachment] =
@@ -1236,10 +1237,11 @@ export default function ProjectPage() {
           mode: travailD6Mode,
         }),
       );
+      const openedAttemptId = travailD6AttemptId;
       setTravailD6AttemptId(null);
       setTravailD6Origin(null);
       setTravailD6Mode(null);
-      selectSurface("execution");
+      openRealizationFollowup(openedAttemptId);
     } finally {
       setTravailD6Busy(false);
     }
@@ -1537,6 +1539,17 @@ export default function ProjectPage() {
     setDocHistoryLoading(false);
   }

+  function openRealizationFollowup(attemptId: string) {
+    surfaceNavGenRef.current += 1;
+    pendingSurfaceRef.current = "execution";
+    noteProjectSurfaceNavIntent(params.projectId, "execution");
+    setSurface("execution");
+    const href = buildSurfaceUrl("execution", null, attemptId);
+    const url = new URL(href, "http://127.0.0.1");
+    url.searchParams.set("suivi", "1");
+    router.push(`${url.pathname}${url.search}`, { scroll: false });
+  }
+
   function selectSurface(next: Surface) {
     surfaceNavGenRef.current += 1;
     const projectIdAtNav = params.projectId;
@@ -3755,7 +3768,7 @@ export default function ProjectPage() {
                 title: "Contrat d'exécution",
                 sub: "Une version inspectable et son instruction. La transmission intégrale vers Cursor n'est pas encore établie.",
               }
-            : null
+            : executionFollowHero
       }
     >
       <PersonalSpaceOpenSignal
@@ -4426,6 +4439,14 @@ export default function ProjectPage() {
             focusContractId={executionContractId}
             onInspectionChange={setExecutionInspecting}
             onInstructionChange={setExecutionInstruction}
+            followupAttemptId={searchParams.get("surface") === "execution" && searchParams.get("suivi") === "1" ? searchParams.get("attempt") : null}
+            onFollowupNavigation={(attemptId, open) => {
+              const href = buildSurfaceUrl("execution", null, attemptId);
+              const url = new URL(href, "http://127.0.0.1");
+              if (open) url.searchParams.set("suivi", "1");
+              router.replace(`${url.pathname}${url.search}`, { scroll: false });
+            }}
+            onSurfaceHero={setExecutionFollowHero}
             onDiscussWithNora={(att) => {
               setDossierAttachment(att);
               // Keep composer free for the Pilote's next ask — dossier is a chip (12.09).
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 52392890..54ad0ab1 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -9,7 +9,7 @@
 import { useCallback, useEffect, useRef, useState } from "react";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { RealizationFollowup } from "./RealizationFollowup";
-import type { FollowupAction } from "./realization-followup";
+import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
 import {
   attemptActivityLabel,
@@ -54,6 +54,8 @@ type AttemptRow = {
     stopObservedAt?: string | null;
     sendRequestedAt?: string | null;
     ackReceivedAt?: string | null;
+    runObservedAt?: string | null;
+    transmissionFingerprint?: string | null;
     preEffectRefusal?: {
       phase?: string;
       code?: string;
@@ -64,6 +66,7 @@ type AttemptRow = {
     observationFreshAt?: string | null;
     observations?: Array<{
       key: string;
+      kind?: string;
       summary: string;
       source: string;
       observedAt?: string;
@@ -79,7 +82,14 @@ type AttemptRow = {
       mode?: string;
     } | null;
     tripleRestitution?: {
-      sdk: { availability: string; reason?: string | null; provenance?: string };
+      collectedAt?: string | null;
+      sdk: {
+        availability: string;
+        reason?: string | null;
+        provenance?: string;
+        receivedAt?: string | null;
+        currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
+      };
       handoff: {
         availability: string;
         reason?: string | null;
@@ -87,6 +97,8 @@ type AttemptRow = {
         path?: string | null;
         repository?: string | null;
         provenance?: string;
+        observedAt?: string | null;
+        currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
       };
       productions: {
         availability: string;
@@ -193,6 +205,9 @@ export function CursorRealizationSurface(props: {
   /** MP-08 — after a successful pilot consultation of attempt/bilan (no mutation). */
   onInspectionChange?: (inspecting: boolean) => void;
   onInstructionChange?: (reading: boolean) => void;
+  followupAttemptId?: string | null;
+  onFollowupNavigation?: (attemptId: string, open: boolean) => void;
+  onSurfaceHero?: (hero: { kicker: string; title: string; sub: string } | null) => void;
   onPilotConsulted?: (item: {
     kind: "execution" | "result" | "bilan" | "proof";
     attemptId: string;
@@ -203,6 +218,9 @@ export function CursorRealizationSurface(props: {
   }) => void;
 }) {
   const mode = props.mode ?? "execution";
+  const followupAttemptId = props.followupAttemptId;
+  const onSurfaceHero = props.onSurfaceHero;
+  const onFollowupNavigation = props.onFollowupNavigation;
   const [contracts, setContracts] = useState<ContractRow[]>([]);
   const [interventions, setInterventions] = useState<
     Array<{ id: string; title: string; objective?: string | null; status: string }>
@@ -217,7 +235,8 @@ export function CursorRealizationSurface(props: {
   const [pendingMode, setPendingMode] = useState<string | null>(null);
   const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(null);
   const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
-  const [followReport, setFollowReport] = useState(false);
+  const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
+  const dismissedFollowupRef = useRef<string | null>(null);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
   const [versionOpen, setVersionOpen] = useState<Record<string, boolean>>({});
@@ -330,7 +349,7 @@ export function CursorRealizationSurface(props: {
     } else {
       setSelectedAttempt(hit);
       setSelectedContract(null);
-      if (params.get("suivi") === "1") setFollowedAttemptId(id);
+      if (params.get("suivi") === "1" && dismissedFollowupRef.current !== id) setFollowedAttemptId(id);
     }
   }, [mode, attempts]);

@@ -509,15 +528,10 @@ export function CursorRealizationSurface(props: {
       setConfirmOpen(false);
       setPendingOrigin(null);
       setPendingMode(null);
+      dismissedFollowupRef.current = null;
       setFollowedAttemptId(pendingAttemptId);
-      setFollowReport(false);
-      if (typeof window !== "undefined") {
-        const url = new URL(window.location.href);
-        url.searchParams.set("surface", "execution");
-        url.searchParams.set("attempt", pendingAttemptId);
-        url.searchParams.set("suivi", "1");
-        window.history.replaceState(null, "", url);
-      }
+      setFollowPanel("activity");
+      onFollowupNavigation?.(pendingAttemptId, true);
       await reload();
     } finally {
       setBusy(false);
@@ -879,6 +893,36 @@ export function CursorRealizationSurface(props: {
     ? attempts.find((attempt) => attempt.attemptId === followedAttemptId) ?? null
     : null;

+  useEffect(() => {
+    const id = followupAttemptId;
+    if (!id || dismissedFollowupRef.current === id) return;
+    if (attempts.some((item) => item.attemptId === id)) setFollowedAttemptId(id);
+  }, [followupAttemptId, attempts]);
+
+  useEffect(() => {
+    if (mode !== "execution" || !followedAttempt) {
+      onSurfaceHero?.(null);
+      return;
+    }
+    const projected = projectRealizationFollowup({
+      status: followedAttempt.status,
+      terminalStatus: followedAttempt.live.terminalStatus,
+      stopRequestedAt: followedAttempt.live.stopRequestedAt,
+      stopObservedAt: followedAttempt.live.stopObservedAt,
+      runId: followedAttempt.live.runId,
+      sendRequestedAt: followedAttempt.live.sendRequestedAt,
+      observationState: followedAttempt.live.observationState,
+      preEffectResume: preEffectResumeOpen(followedAttempt),
+    });
+    onSurfaceHero?.({
+      kicker: "ESPACE PROJET / SUIVI DE LA RÉALISATION",
+      title: followPanel === "report" ? "Rapport de réalisation Cursor" : projected.title,
+      sub: followPanel === "report"
+        ? "Synthèse originale reçue, rattachée à la tentative. Les preuves détaillées restent consultables."
+        : projected.description,
+    });
+  }, [mode, followedAttempt, followPanel, onSurfaceHero]);
+
   if (mode === "execution" && followedAttempt) {
     const contract = contracts.find((item) => item.id === followedAttempt.plan.contractId) ?? null;
     const triple = followedAttempt.live.tripleRestitution;
@@ -904,7 +948,9 @@ export function CursorRealizationSurface(props: {
                 : "Mode non établi"
           }
           repository={repository}
-          branch={null}
+          authorizedRepository={contract?.body.gitScope?.repositoryFullName ?? null}
+          branch={contract?.body.gitScope?.workBranch ?? null}
+          baseSha={contract?.body.gitScope?.baseSha ?? null}
           workSha={triple?.productions.commitSha ?? null}
           handoffSha={triple?.handoff.commitSha ?? null}
           source={{
@@ -914,6 +960,8 @@ export function CursorRealizationSurface(props: {
             agentId: followedAttempt.live.agentId,
             sendRequestedAt: followedAttempt.live.sendRequestedAt,
             ackReceivedAt: followedAttempt.live.ackReceivedAt,
+            runObservedAt: followedAttempt.live.runObservedAt,
+            terminalObservedAt: observations.find((item) => item.kind === "natural_end" || item.kind === "failure" || item.kind === "stop_confirmed")?.observedAt ?? null,
             stopRequestedAt: followedAttempt.live.stopRequestedAt,
             stopObservedAt: followedAttempt.live.stopObservedAt,
             terminalStatus: followedAttempt.live.terminalStatus,
@@ -928,40 +976,58 @@ export function CursorRealizationSurface(props: {
             handoffReason: triple?.handoff.reason,
             productionsReason: triple?.productions.reason,
             interpretation: triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null,
+            reportReceivedAt: followedAttempt.live.sdkOriginalReport?.receivedAt ?? null,
+            handoffCollectedAt: triple?.handoff.observedAt ?? null,
+            productionsObservedAt: null,
           }}
           observations={observations}
           restitutions={[
             {
+              key: "report",
               label: "Rapport SDK",
+              description: "Synthèse originale reçue",
               availability: restitutionAvailabilityLabel(triple?.sdk.availability),
               detail: triple?.sdk.reason ?? null,
+              currentAccess: triple?.sdk.currentAccess,
+              consultable: Boolean(followedAttempt.live.sdkOriginalReport?.originalText) && triple?.sdk.currentAccess !== "inaccessible",
             },
             {
+              key: "handoff",
               label: "Review Handoff Git",
+              description: triple?.handoff.commitSha ? `Commit ${triple.handoff.commitSha.slice(0, 12)}` : "Référence non établie",
               availability: restitutionAvailabilityLabel(triple?.handoff.availability),
               detail: triple?.handoff.path ?? null,
+              currentAccess: triple?.handoff.currentAccess,
+              consultable: Boolean(triple?.handoffMarkdown) && triple?.handoff.currentAccess !== "inaccessible",
             },
             {
+              key: "productions",
               label: "Productions Git",
+              description: triple?.productions.commitSha ? `Travail ${triple.productions.commitSha.slice(0, 12)}` : "Référence non observée",
               availability: restitutionAvailabilityLabel(triple?.productions.availability),
               detail: triple?.productions.commitSha ? triple.productions.commitSha.slice(0, 12) : null,
+              currentAccess: triple?.productions.currentAccess === "authorized" || triple?.productions.currentAccess === "inaccessible" || triple?.productions.currentAccess === "unidentified" || triple?.productions.currentAccess === "not_collected" ? triple.productions.currentAccess : null,
+              consultable: Boolean(triple?.productions.commitSha) && triple?.productions.currentAccess !== "inaccessible",
             },
           ]}
           reportText={followedAttempt.live.sdkOriginalReport?.originalText ?? null}
           reportReceivedAt={followedAttempt.live.sdkOriginalReport?.receivedAt ?? null}
           reportFingerprint={followedAttempt.live.sdkOriginalReport?.contentFingerprint ?? null}
+          handoffText={triple?.handoffMarkdown ?? null}
+          productionLines={(triple?.productionRefs ?? []).map((item) => `${item.path} · ${item.commitSha ?? "sans commit"} · ${restitutionAvailabilityLabel(item.availability)}`)}
           interpretation={triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null}
-          startedAt={followedAttempt.live.sendRequestedAt ?? null}
-          endedAt={followedAttempt.live.terminalStatus ? followedAttempt.updatedAt : null}
           technical={{
             attemptId: followedAttempt.attemptId,
             agentId: followedAttempt.live.agentId ?? null,
             runId: followedAttempt.live.runId ?? null,
+            decisionId: followedAttempt.decisionId,
+            contractFingerprint: contract?.fingerprint ?? null,
+            transmissionFingerprint: followedAttempt.live.transmissionFingerprint ?? null,
             fingerprint: followedAttempt.live.sdkOriginalReport?.contentFingerprint ?? null,
           }}
           busy={busy}
-          showReport={followReport}
-          onShowReport={setFollowReport}
+          panel={followPanel}
+          onPanel={setFollowPanel}
           onAction={(action: FollowupAction) => {
             if (action === "stop") void requestStop(followedAttempt.attemptId);
             if (action === "reconcile") void reconcileAttempt(followedAttempt.attemptId);
@@ -969,8 +1035,10 @@ export function CursorRealizationSurface(props: {
             if (action === "resume") void resumeRealization(followedAttempt.attemptId);
           }}
           onContract={() => {
+            dismissedFollowupRef.current = followedAttempt.attemptId;
             setFollowedAttemptId(null);
-            setFollowReport(false);
+            setFollowPanel("activity");
+            onFollowupNavigation?.(followedAttempt.attemptId, false);
             if (contract) setSelectedContract(contract);
             setSelectedAttempt(followedAttempt);
             setInspection(true);
@@ -979,9 +1047,11 @@ export function CursorRealizationSurface(props: {
             window.location.assign(`/projects/${props.projectId}?surface=travail`);
           }}
           onRegistry={() => {
+            dismissedFollowupRef.current = followedAttempt.attemptId;
             setFollowedAttemptId(null);
-            setFollowReport(false);
+            setFollowPanel("activity");
             setSelectedAttempt(followedAttempt);
+            onFollowupNavigation?.(followedAttempt.attemptId, false);
           }}
           onResults={() => {
             window.location.assign(
@@ -1610,10 +1680,7 @@ export function CursorRealizationSurface(props: {
                   </span>
                 </div>
                 <h3 className="fig-cv-title">
-                  {attemptActivityLabel(
-                    focusAttempt.live.lastActivitySummary,
-                    focusAttempt.plan.contractVersion,
-                  )}
+                  {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.title ?? focusAttempt.plan.contractKey}
                 </h3>
                 <p className="fig-cv-meta">
                   Une intervention conserve un contrat, ses versions et ses tentatives.
@@ -1629,8 +1696,8 @@ export function CursorRealizationSurface(props: {
                     </p>
                   </div>
                   <div className="fig-exec-detail-card">
-                    <p className="fig-exec-detail-card-label">CYCLE D&apos;ORIGINE</p>
-                    <p className="fig-exec-detail-card-value">Construction</p>
+                    <p className="fig-exec-detail-card-label">CONTRAT</p>
+                    <p className="fig-exec-detail-card-value">{focusAttempt.plan.contractKey}</p>
                   </div>
                   <div className="fig-exec-detail-card">
                     <p className="fig-exec-detail-card-label">VERSION</p>
@@ -1655,6 +1722,19 @@ export function CursorRealizationSurface(props: {
                     <button
                       type="button"
                       className="btn"
+                      data-testid="open-realization-followup"
+                      onClick={() => {
+                        dismissedFollowupRef.current = null;
+                        setFollowedAttemptId(focusAttempt.attemptId);
+                        setFollowPanel("activity");
+                        onFollowupNavigation?.(focusAttempt.attemptId, true);
+                      }}
+                    >
+                      Ouvrir le suivi de la tentative
+                    </button>
+                    <button
+                      type="button"
+                      className="btn secondary"
                       data-testid={`attempt-open-contract-${focusAttempt.attemptId}`}
                       onClick={() => {
                         const c = contracts.find(
@@ -1714,17 +1794,6 @@ export function CursorRealizationSurface(props: {
                         preEffectRefusal: focusAttempt.live.preEffectRefusal,
                       })}
                     </p>
-                    <button
-                      type="button"
-                      className="btn"
-                      data-testid="open-realization-followup"
-                      onClick={() => {
-                        setFollowedAttemptId(focusAttempt.attemptId);
-                        setFollowReport(false);
-                      }}
-                    >
-                      Ouvrir le suivi de la tentative
-                    </button>
                     {preEffectResumeOpen(focusAttempt) ? (
                       <button
                         type="button"
@@ -1737,91 +1806,25 @@ export function CursorRealizationSurface(props: {
                       </button>
                     ) : null}
                     <ul className="fig-exec-live-events">
-                      {focusAttempt.live.observationState ? (
-                        <li>
-                          Observation : {focusAttempt.live.observationState}
-                          {focusAttempt.live.observationFreshAt
-                            ? ` · dernière réussie ${focusAttempt.live.observationFreshAt}`
-                            : ""}
-                        </li>
-                      ) : null}
-                      {(focusAttempt.live.observations ?? []).slice(-6).map((item) => (
-                        <li key={item.key}>
-                          {item.summary}
-                          {item.source ? ` · ${item.source}` : ""}
-                          {item.observedAt ? ` · ${item.observedAt}` : ""}
-                          {item.mode ? ` · ${item.mode}` : ""}
-                        </li>
-                      ))}
                       <li data-testid="restitution-sdk">
                         Rapport SDK · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}
-                        {focusAttempt.live.tripleRestitution?.interpretation?.conformance === "normalized"
-                          ? " · interprété"
-                          : ""}
-                        {focusAttempt.live.tripleRestitution?.sdk.reason
-                          ? ` · ${focusAttempt.live.tripleRestitution.sdk.reason}`
-                          : ""}
+                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.sdk.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.sdk.currentAccess)}` : ""}
                       </li>
                       <li data-testid="restitution-handoff">
                         Review Handoff Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.handoff.availability)}
                         {focusAttempt.live.tripleRestitution?.handoff.commitSha
                           ? ` · ${focusAttempt.live.tripleRestitution.handoff.commitSha.slice(0, 12)}`
                           : ""}
-                        {focusAttempt.live.tripleRestitution?.handoff.path
-                          ? ` · ${focusAttempt.live.tripleRestitution.handoff.path}`
-                          : ""}
+                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.handoff.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.handoff.currentAccess)}` : ""}
                       </li>
                       <li data-testid="restitution-productions">
                         Productions Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}
-                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess)
-                          ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess)}`
-                          : ""}
                         {focusAttempt.live.tripleRestitution?.productions.commitSha
                           ? ` · ${focusAttempt.live.tripleRestitution.productions.commitSha.slice(0, 12)}`
                           : ""}
-                        {focusAttempt.live.tripleRestitution?.productions.bounded
-                          ? " · comparaison bornée"
-                          : ""}
-                        <ul>
-                          {(focusAttempt.live.tripleRestitution?.productionRefs ?? []).map((item) => (
-                            <li key={`${item.commitSha ?? "none"}:${item.path}`}>
-                              {item.path} · {restitutionAvailabilityLabel(item.availability)}
-                              {restitutionAccessLabel(item.currentAccess)
-                                ? ` · ${restitutionAccessLabel(item.currentAccess)}`
-                                : ""}
-                              {item.reason ? ` · ${item.reason}` : ""}
-                              {item.content ? <pre>{item.content}</pre> : null}
-                            </li>
-                          ))}
-                        </ul>
-                      </li>
-                      <li>
-                        Dernière activité :{" "}
-                        {attemptActivityLabel(
-                          focusAttempt.live.lastActivitySummary,
-                          focusAttempt.plan.contractVersion,
-                        )}
-                      </li>
-                      <li>
-                        Agent : {focusAttempt.live.agentId ?? "non observé"} · Run :{" "}
-                        {focusAttempt.live.runId ?? "non observé"}
+                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess)}` : ""}
                       </li>
-                      {(focusAttempt.live.limits ?? []).slice(0, 4).map((l) => (
-                        <li key={l}>{l}</li>
-                      ))}
                     </ul>
-                    {focusAttempt.live.sdkOriginalReport?.originalText ? (
-                      <details data-testid="sdk-original-report">
-                        <summary>Rapport SDK original</summary>
-                        <pre>{focusAttempt.live.sdkOriginalReport.originalText}</pre>
-                      </details>
-                    ) : null}
-                    {focusAttempt.live.tripleRestitution?.handoffMarkdown ? (
-                      <details data-testid="git-handoff-report">
-                        <summary>Review Handoff lu au commit</summary>
-                        <pre>{focusAttempt.live.tripleRestitution.handoffMarkdown}</pre>
-                      </details>
-                    ) : null}
                     <button
                       type="button"
                       className="btn secondary"
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index fa6ab3da..f59f0ed5 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -2,17 +2,23 @@

 import { SafeMarkdown } from "@/components/SafeMarkdown";
 import {
-  observedDuration,
+  formatFollowupTime,
+  projectFollowupEvents,
   projectRealizationFollowup,
+  realizationDuration,
   type FollowupAction,
   type FollowupObservation,
   type FollowupSource,
 } from "./realization-followup";

 export type FollowupRestitution = {
+  key: "report" | "handoff" | "productions";
   label: string;
+  description: string;
   availability: string;
   detail: string | null;
+  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
+  consultable: boolean;
 };

 type Props = {
@@ -23,7 +29,9 @@ type Props = {
   contractVersion: number;
   modeLabel: string;
   repository: string | null;
+  authorizedRepository: string | null;
   branch: string | null;
+  baseSha: string | null;
   workSha: string | null;
   handoffSha: string | null;
   source: FollowupSource;
@@ -32,18 +40,21 @@ type Props = {
   reportText: string | null;
   reportReceivedAt: string | null;
   reportFingerprint: string | null;
+  handoffText: string | null;
+  productionLines: string[];
   interpretation: string | null;
-  startedAt: string | null;
-  endedAt: string | null;
   technical: {
     attemptId: string;
     agentId: string | null;
     runId: string | null;
+    decisionId: string | null;
+    contractFingerprint: string | null;
+    transmissionFingerprint: string | null;
     fingerprint: string | null;
   };
   busy: boolean;
-  showReport: boolean;
-  onShowReport: (open: boolean) => void;
+  panel: "activity" | "report" | "handoff" | "productions";
+  onPanel: (panel: "activity" | "report" | "handoff" | "productions") => void;
   onAction: (action: FollowupAction) => void;
   onContract: () => void;
   onWork: () => void;
@@ -51,155 +62,160 @@ type Props = {
   onResults: () => void;
 };

-const ACTION_LABEL: Record<FollowupAction, string> = {
-  stop: "Demander STOP",
-  reconcile: "Réconcilier",
-  refresh: "Actualiser la collecte",
-  report: "Consulter le rapport",
-  resume: "Reprendre la réalisation",
-};
+function accessLabel(item: FollowupRestitution): string {
+  if (item.currentAccess === "inaccessible") return "Accès retiré";
+  if (item.currentAccess === "unidentified") return "Non identifié";
+  return item.availability;
+}

 export function RealizationFollowup(props: Props) {
   const view = projectRealizationFollowup(props.source);
-  const duration = observedDuration(props.startedAt, props.endedAt);
-  const last = props.observations.at(-1) ?? null;
+  const duration = realizationDuration(props.source);
+  const events = projectFollowupEvents(props.source);
+  const identity = [props.interventionTitle, props.contractKey, `version ${props.contractVersion}`]
+    .filter(Boolean)
+    .join(" / ");
   return (
     <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
-      <header className="fig-followup-head">
-        <p className="fig-cv-kicker">Espace projet / Suivi de la réalisation</p>
-        <h2>Suivi de la réalisation</h2>
-        <p>Suivre la tentative autorisée, ses observations et ses restitutions.</p>
-      </header>
       <div className="fig-followup">
-        <article className="fig-exec-live-panel">
-          <p className="fig-cv-kicker">
-            {[props.interventionTitle, props.contractKey, `version ${props.contractVersion}`]
-              .filter(Boolean)
-              .join(" · ")}
-          </p>
+        <article className="fig-followup-panel" data-testid="followup-identity">
+          <p className="fig-cv-kicker">{identity}</p>
           <h3>{props.contractTitle}</h3>
-          <p className="fig-followup-badge" data-testid="followup-badge">{view.badge}</p>
-          <p>{props.modeLabel}</p>
-          {duration ? <p>Durée observée : {duration}</p> : null}
-          <div className="fig-exec-detail-card">
-            <p className="fig-exec-detail-card-label">Situation actuelle</p>
-            <p className="fig-exec-detail-card-value" data-testid="followup-headline">{view.headline}</p>
-            <p data-testid="followup-situation">{view.situation}</p>
-            {last ? (
-              <p>
-                Dernière observation
-                {last.source ? ` · ${last.source}` : ""}
-                {last.observedAt ? ` · ${last.observedAt}` : ""}
-                {last.summary ? ` · ${last.summary}` : ""}
-              </p>
-            ) : null}
-          </div>
-          <p className="fig-exec-detail-card-label">Mandat et corrélation</p>
-          <div className="fig-exec-detail-card">
+          <p>
+            <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
+          </p>
+          <p className="fig-cv-meta">
+            {props.modeLabel}
+            {duration ? ` · Durée observée : ${duration}` : " · Durée non établie"}
+          </p>
+          <section className="fig-followup-card" data-testid="followup-situation">
+            <h4>{view.headline}</h4>
+            <p>{view.situation}</p>
+          </section>
+          <section className="fig-followup-card">
+            <p className="fig-cv-kicker">Mandat et corrélation</p>
             <p>{props.projectName}</p>
-            <p>
-              {props.contractKey} · version {props.contractVersion}
-            </p>
-            {props.repository ? (
-              <p>
-                {props.repository}
-                {props.branch ? ` · ${props.branch}` : ""}
-                {props.workSha ? ` · ${props.workSha.slice(0, 12)}` : ""}
-              </p>
-            ) : (
-              <p>Aucune référence Git observée pour cette tentative.</p>
-            )}
-          </div>
-          <div className="fig-exec-detail-card">
-            <p className="fig-exec-detail-card-label">À retenir</p>
-            <p data-testid="followup-reminder">{view.reminder}</p>
-            {view.reserves.length > 0 ? <p>Réserves : {view.reserves.join(" · ")}</p> : null}
-          </div>
+            <p>{props.contractTitle} · version {props.contractVersion}</p>
+            <p>Dépôt autorisé : {props.authorizedRepository ?? "non établi"}</p>
+            <p>Dépôt observé : {props.repository ?? "aucune référence observée"}</p>
+            <p>Branche autorisée : {props.branch ?? "non établie"}</p>
+            <p>Base autorisée : {props.baseSha ? props.baseSha.slice(0, 12) : "non établie"}</p>
+            <p>Référence de travail : {props.workSha ? props.workSha.slice(0, 12) : "non observée"}</p>
+          </section>
+          <section className="fig-followup-card" data-testid="followup-reminder">
+            <p className="fig-cv-kicker">À retenir</p>
+            <p>{view.reminder}</p>
+            <p>{view.availableCount}/3 disponibles. La disponibilité ne vaut pas conformité.</p>
+          </section>
           <div className="fig-followup-actions">
-            <button type="button" className="btn" onClick={props.onContract}>Voir le contrat</button>
-            <button type="button" className="btn" onClick={props.onWork}>Retour au travail</button>
-            <button type="button" className="btn" data-testid="followup-back-registry" onClick={props.onRegistry}>
-              Retour au registre
-            </button>
+            <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
+            <button type="button" className="fig-followup-button" onClick={props.onWork}>Retour au travail</button>
+            <button type="button" className="fig-followup-button" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
           </div>
         </article>
-        <article className="fig-exec-live-panel">
-          {props.showReport ? (
+        <article className="fig-followup-panel">
+          {props.panel === "report" ? (
             <div data-testid="followup-report">
-              <p className="fig-cv-kicker">Rapport SDK</p>
               <h3>Rapport original</h3>
-              <p>
-                {props.reportReceivedAt ? `Reçu le ${props.reportReceivedAt}` : "Date de réception non établie"}
+              <p className="fig-cv-meta">
+                {props.reportReceivedAt ? `Reçu le ${formatFollowupTime(props.reportReceivedAt)}` : "Date de réception non établie"}
                 {" · provenance SDK · lecture seule"}
               </p>
-              {props.interpretation ? <p>Interprétation : {props.interpretation}. Le texte original ci-dessous reste inchangé.</p> : null}
-              {props.reportFingerprint ? <p>Empreinte {props.reportFingerprint}</p> : null}
-              {props.reportText ? (
-                <div className="fig-followup-report">
-                  <SafeMarkdown content={props.reportText} />
-                </div>
-              ) : (
-                <p>Le rapport original est indisponible.</p>
-              )}
-              <button type="button" className="btn" data-testid="followup-report-back" onClick={() => props.onShowReport(false)}>
-                Retour à la tentative
-              </button>
+              {props.interpretation ? <p>Réserve de format : {props.interpretation}. Le texte ci-dessous reste le texte reçu.</p> : null}
+              {props.reportFingerprint ? <p className="fig-cv-meta">Empreinte {props.reportFingerprint}</p> : null}
+              <div className="fig-followup-report">
+                {props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original est indisponible.</p>}
+              </div>
+              <details>
+                <summary>Texte original brut</summary>
+                <pre className="fig-followup-raw">{props.reportText ?? ""}</pre>
+              </details>
+              <button type="button" className="fig-followup-button" data-testid="followup-report-back" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
+            </div>
+          ) : null}
+          {props.panel === "handoff" ? (
+            <div data-testid="followup-handoff">
+              <h3>Review Handoff</h3>
+              <p className="fig-cv-meta">Commit {props.handoffSha ?? "non établi"}</p>
+              <div className="fig-followup-report">
+                {props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff collecté est indisponible.</p>}
+              </div>
+              <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
+            </div>
+          ) : null}
+          {props.panel === "productions" ? (
+            <div data-testid="followup-productions">
+              <h3>Productions Git</h3>
+              <p className="fig-cv-meta">Référence de travail {props.workSha ?? "non observée"}</p>
+              <ul>
+                {props.productionLines.length === 0 ? <li>Aucune production identifiée.</li> : props.productionLines.map((line) => <li key={line}>{line}</li>)}
+              </ul>
+              <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
             </div>
-          ) : (
+          ) : null}
+          {props.panel === "activity" ? (
             <div>
               <p className="fig-cv-kicker">Observations</p>
               <h3>Activité de la réalisation</h3>
-              <p>Événements enregistrés, avec leur provenance.</p>
-              <ul className="fig-exec-live-events" data-testid="followup-events">
-                {props.observations.length === 0 ? <li>Aucune observation enregistrée.</li> : null}
-                {props.observations.slice(-6).map((item, index) => (
-                  <li key={`${item.observedAt ?? "t"}-${index}`}>
-                    {item.observedAt ? `${item.observedAt} · ` : ""}
-                    {item.source ? `${item.source} · ` : ""}
-                    {item.summary}
-                    {item.mode ? ` · ${item.mode}` : ""}
-                  </li>
+              <p className="fig-cv-meta">Derniers événements significatifs. Provenance explicite.</p>
+              <div data-testid="followup-events">
+                {events.length === 0 ? <p>Aucune observation enregistrée.</p> : events.map((event, index) => (
+                  <p className="fig-followup-event" key={`${event.at ?? "none"}-${index}`}>
+                    <span>{formatFollowupTime(event.at)}</span>
+                    <span>{event.source}</span>
+                    <span>{event.summary}</span>
+                  </p>
                 ))}
-              </ul>
+              </div>
               <p className="fig-cv-kicker">Restitution de la tentative</p>
-              <p>{view.availableCount}/3 disponibles. La disponibilité ne vaut pas conformité.</p>
-              <ul className="fig-exec-live-events" data-testid="followup-restitutions">
+              <ul className="fig-followup-restitutions" data-testid="followup-restitutions">
                 {props.restitutions.map((item) => (
-                  <li key={item.label}>
-                    {item.label} · {item.availability}
-                    {item.detail ? ` · ${item.detail}` : ""}
+                  <li key={item.key}>
+                    <strong>{item.label}</strong>
+                    <span>{item.description}</span>
+                    <span data-testid={`followup-restitution-${item.key}`}>{accessLabel(item)}</span>
+                    <button
+                      type="button"
+                      className="fig-followup-link"
+                      disabled={!item.consultable || props.busy}
+                      onClick={() => props.onPanel(item.key === "report" ? "report" : item.key)}
+                    >
+                      {item.key === "report" ? "Consulter le rapport" : item.key === "handoff" ? "Ouvrir le handoff" : "Consulter les productions"}
+                    </button>
                   </li>
                 ))}
               </ul>
-              <details>
-                <summary>Traçabilité technique</summary>
-                <p>Tentative {props.technical.attemptId}</p>
-                <p>Agent {props.technical.agentId ?? "non observé"}</p>
-                <p>Run {props.technical.runId ?? "non observé"}</p>
-                <p>Empreinte {props.technical.fingerprint ?? "non établie"}</p>
-                {props.handoffSha ? <p>Handoff {props.handoffSha}</p> : null}
-              </details>
-              <div className="fig-followup-actions">
-                {view.action ? (
-                  <button
-                    type="button"
-                    className="btn"
-                    data-testid={`followup-action-${view.action}`}
-                    disabled={props.busy}
-                    onClick={() => {
-                      if (view.action === "report") props.onShowReport(true);
-                      else if (view.action) props.onAction(view.action);
-                    }}
-                  >
-                    {ACTION_LABEL[view.action]}
-                  </button>
-                ) : null}
-                <button type="button" className="btn" data-testid="followup-results" onClick={props.onResults}>
-                  Voir les résultats
-                </button>
+              <div className="fig-followup-toolbar">
+                <details data-testid="followup-trace">
+                  <summary>Traçabilité technique</summary>
+                  <dl>
+                    <div><dt>Tentative</dt><dd>{props.technical.attemptId}</dd></div>
+                    <div><dt>Décision</dt><dd>{props.technical.decisionId ?? "non établie"}</dd></div>
+                    <div><dt>Agent</dt><dd>{props.technical.agentId ?? "non observé"}</dd></div>
+                    <div><dt>Run</dt><dd>{props.technical.runId ?? "non observé"}</dd></div>
+                    <div><dt>Empreinte du contrat</dt><dd>{props.technical.contractFingerprint ?? "non établie"}</dd></div>
+                    <div><dt>Empreinte de transmission</dt><dd>{props.technical.transmissionFingerprint ?? "non établie"}</dd></div>
+                    <div><dt>Empreinte du rapport</dt><dd>{props.technical.fingerprint ?? "non établie"}</dd></div>
+                    <div><dt>Commit du handoff</dt><dd>{props.handoffSha ?? "non établi"}</dd></div>
+                    <div><dt>Réserves</dt><dd>{view.reserves.join(" · ") || "aucune réserve enregistrée"}</dd></div>
+                  </dl>
+                </details>
+                <div className="fig-followup-actions">
+                  {view.action === "stop" ? (
+                    <button type="button" className="fig-followup-button" data-testid="followup-action-stop" disabled={props.busy} onClick={() => props.onAction("stop")}>Demander STOP</button>
+                  ) : null}
+                  {view.action === "reconcile" ? (
+                    <button type="button" className="fig-followup-button" data-testid="followup-action-reconcile" disabled={props.busy} onClick={() => props.onAction("reconcile")}>Réconcilier</button>
+                  ) : null}
+                  {view.action === "resume" ? (
+                    <button type="button" className="fig-followup-button" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
+                  ) : null}
+                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
+                  <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
+                </div>
               </div>
             </div>
-          )}
+          ) : null}
         </article>
       </div>
     </section>
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index 7c100874..9da0252c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -22,6 +22,13 @@ export type FollowupObservation = {
   source?: string | null;
   observedAt?: string | null;
   mode?: string | null;
+  kind?: string | null;
+};
+
+export type FollowupEvent = {
+  at: string | null;
+  source: string;
+  summary: string;
 };

 export type FollowupSource = {
@@ -29,9 +36,11 @@ export type FollowupSource = {
   mode?: string | null;
   runId?: string | null;
   agentId?: string | null;
+  authorized?: boolean | null;
   sendRequestedAt?: string | null;
   ackReceivedAt?: string | null;
   runObservedAt?: string | null;
+  terminalObservedAt?: string | null;
   stopRequestedAt?: string | null;
   stopObservedAt?: string | null;
   terminalStatus?: string | null;
@@ -46,33 +55,77 @@ export type FollowupSource = {
   handoffReason?: string | null;
   productionsReason?: string | null;
   interpretation?: string | null;
+  reportReceivedAt?: string | null;
+  handoffCollectedAt?: string | null;
+  productionsObservedAt?: string | null;
 };

 export type RealizationFollowupView = {
   kind: FollowupKind;
   badge: string;
+  title: string;
+  description: string;
   headline: string;
   situation: string;
   reminder: string;
   action: FollowupAction | null;
   availableCount: number;
   reserves: string[];
+  tone: "done" | "warn" | "neutral";
 };

 const AVAILABLE = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
+const BLOCK_TEXT = /blocage constat|blocage déclaré/i;

 function available(value: string | null | undefined): boolean {
   return AVAILABLE.has(value ?? "");
 }

-function blocked(input: FollowupSource): boolean {
-  return (input.observations ?? []).some((item) => /blocage constat/i.test(item.summary));
+function isBlockage(item: FollowupObservation): boolean {
+  return item.kind === "blockage" || BLOCK_TEXT.test(item.summary);
+}
+
+function currentBlockage(input: FollowupSource): boolean {
+  const observations = input.observations ?? [];
+  let last = -1;
+  observations.forEach((item, index) => {
+    if (isBlockage(item)) last = index;
+  });
+  if (last < 0) return false;
+  const later = observations.slice(last + 1);
+  const movedOn = later.some((item) =>
+    item.kind === "natural_end" ||
+    item.kind === "stop_confirmed" ||
+    item.kind === "failure" ||
+    item.kind === "activity" ||
+    item.kind === "takeover",
+  );
+  return !movedOn;
 }

 function finished(input: FollowupSource): boolean {
   return input.terminalStatus === "finished" || input.status === "COMPLETED";
 }

+function authorized(input: FollowupSource): boolean {
+  if (input.authorized === false) return false;
+  return (
+    input.authorized === true ||
+    input.status === "AUTHORIZED" ||
+    input.status === "DISPATCHED" ||
+    input.status === "AMBIGUOUS" ||
+    Boolean(input.sendRequestedAt)
+  );
+}
+
+function view(
+  partial: Omit<RealizationFollowupView, "availableCount" | "reserves">,
+  availableCount: number,
+  reserves: string[],
+): RealizationFollowupView {
+  return { ...partial, availableCount, reserves };
+}
+
 export function projectRealizationFollowup(input: FollowupSource): RealizationFollowupView {
   const sdk = available(input.sdkAvailability);
   const handoff = available(input.handoffAvailability);
@@ -82,69 +135,76 @@ export function projectRealizationFollowup(input: FollowupSource): RealizationFo
     .filter((item): item is string => Boolean(item));

   if (input.preEffectResume) {
-    return {
+    return view({
       kind: "pre_effect",
       badge: "Non démarrée",
+      title: "Lancement de la réalisation",
+      description: "L'autorisation reste enregistrée. Aucun agent n'a été créé.",
       headline: "La réalisation n'a pas démarré",
       situation: "L'autorisation reste enregistrée. Aucun agent n'a été créé.",
       reminder: "Reprendre cette tentative n'ouvre pas une seconde réalisation.",
       action: "resume",
-      availableCount,
-      reserves,
-    };
+      tone: "warn",
+    }, availableCount, reserves);
   }
   if (input.stopObservedAt && input.terminalStatus === "cancelled") {
-    return {
+    return view({
       kind: "stopped",
       badge: "Arrêtée",
+      title: "Réalisation arrêtée",
+      description: "L'arrêt est confirmé. Les restitutions déjà reçues restent consultables.",
       headline: "Arrêt confirmé",
       situation: "L'arrêt est observé. Les effets déjà produits restent.",
-      reminder: "Un arrêt confirmé n'est pas un refus de mandat.",
+      reminder: "Un arrêt confirmé se distingue d'un refus de mandat.",
       action: "refresh",
-      availableCount,
-      reserves,
-    };
+      tone: "warn",
+    }, availableCount, reserves);
   }
   if (input.terminalStatus === "error" || input.status === "FAILED") {
-    return {
+    return view({
       kind: "failed",
       badge: "En échec",
+      title: "Réalisation en échec",
+      description: "Une erreur terminale est enregistrée. Elle ne relance rien.",
       headline: "Échec établi",
       situation: "Une erreur terminale est enregistrée. Elle ne relance rien.",
       reminder: "Les restitutions disponibles restent consultables.",
       action: sdk ? "report" : "refresh",
-      availableCount,
-      reserves,
-    };
+      tone: "warn",
+    }, availableCount, reserves);
   }
   if (finished(input)) {
     const complete = availableCount === 3;
-    return {
+    return view({
       kind: complete ? "finished_available" : "finished_partial",
-      badge: complete ? "Terminée" : "Terminée · retour partiel",
+      badge: complete ? "Terminée" : "Retour partiel",
+      title: complete ? "Réalisation terminée" : "Réalisation terminée",
+      description: complete
+        ? "La fin est observée et les trois éléments sont accessibles. La conformité reste à qualifier."
+        : "La fin est observée. Une ou plusieurs restitutions manquent encore.",
       headline: complete ? "Retour technique disponible" : "Retour incomplet",
       situation: complete
-        ? "La fin du run est observée. Les trois restitutions sont disponibles."
-        : "La fin du run est observée. Une ou plusieurs restitutions manquent encore.",
+        ? "Le run est terminé. Les trois restitutions sont disponibles."
+        : "Le run est terminé. Une ou plusieurs restitutions manquent encore.",
       reminder: complete
         ? "Disponible ne signifie pas conforme. La qualification du résultat reste hors de cette vue."
-        : "Actualiser la collecte relit la même tentative. Cela ne crée pas de run.",
+        : "Actualiser la collecte relit la même tentative.",
       action: complete ? "report" : "refresh",
-      availableCount,
-      reserves,
-    };
+      tone: complete ? "done" : "warn",
+    }, availableCount, reserves);
   }
   if (input.stopRequestedAt && !input.stopObservedAt) {
-    return {
+    return view({
       kind: "stop_requested",
-      badge: "STOP demandé",
+      badge: "Arrêt demandé",
+      title: "Arrêt demandé",
+      description: "La demande est enregistrée. L'arrêt n'est pas encore confirmé.",
       headline: "Arrêt demandé",
       situation: "La demande est enregistrée. L'arrêt n'est pas encore confirmé.",
       reminder: "Une seconde demande n'est pas proposée tant que la première n'est pas observée.",
       action: null,
-      availableCount,
-      reserves,
-    };
+      tone: "warn",
+    }, availableCount, reserves);
   }
   if (
     input.observationState === "unavailable" ||
@@ -152,56 +212,74 @@ export function projectRealizationFollowup(input: FollowupSource): RealizationFo
     input.status === "AMBIGUOUS" ||
     input.terminalStatus === "unknown"
   ) {
-    return {
+    return view({
       kind: "confirm",
       badge: "À confirmer",
+      title: "État à confirmer",
+      description: "L'observation est insuffisante. Cela n'établit ni la fin ni l'échec.",
       headline: "État à confirmer",
       situation: "L'observation est insuffisante. Cela n'établit ni la fin ni l'échec.",
       reminder: "Réconcilier interroge la même tentative.",
       action: "reconcile",
-      availableCount,
-      reserves,
-    };
+      tone: "warn",
+    }, availableCount, reserves);
   }
-  if (blocked(input)) {
-    return {
+  if (currentBlockage(input)) {
+    return view({
       kind: "blocked",
       badge: "Bloquée",
+      title: "Réalisation bloquée",
+      description: "Un blocage actuel est observé. La tentative n'est pas terminée.",
       headline: "Blocage constaté",
-      situation: "Un blocage est observé. La tentative n'est pas terminée.",
-      reminder: "Le blocage n'est pas une fin de run.",
+      situation: "Un blocage actuel est observé. La tentative n'est pas terminée.",
+      reminder: "Un blocage ancien, suivi d'une activité plus récente, ne maintient pas cet état.",
       action: "stop",
-      availableCount,
-      reserves,
-    };
+      tone: "warn",
+    }, availableCount, reserves);
   }
   if (input.runId || input.ackReceivedAt || input.runObservedAt) {
-    return {
+    return view({
       kind: "running",
       badge: "En cours",
+      title: "Réalisation en cours",
+      description: "La prise en charge est observée. Le suivi est indépendant du navigateur.",
       headline: "Prise en charge observée",
-      situation:
-        input.mode === "SCRIPTED"
-          ? "La prise en charge est observée dans le mode de qualification."
-          : "La prise en charge est observée.",
+      situation: input.mode === "SCRIPTED"
+        ? "La prise en charge est observée dans le mode de qualification."
+        : "La prise en charge est observée.",
       reminder: "Une activité observée n'est pas une preuve de conformité.",
       action: "stop",
-      availableCount,
-      reserves,
-    };
+      tone: "done",
+    }, availableCount, reserves);
+  }
+  if (!authorized(input)) {
+    return view({
+      kind: "launch",
+      badge: "Préparée",
+      title: "Lancement de la réalisation",
+      description: "La tentative est préparée. L'autorisation n'est pas établie.",
+      headline: "Tentative préparée",
+      situation: "Aucune transmission n'est engagée.",
+      reminder: "Une consultation ne constitue pas une autorisation.",
+      action: null,
+      tone: "neutral",
+    }, availableCount, reserves);
   }
-  return {
+  return view({
     kind: "launch",
-    badge: input.sendRequestedAt ? "Transmission en cours" : "Autorisée",
+    badge: input.sendRequestedAt ? "Transmission" : "Autorisée",
+    title: "Lancement de la réalisation",
+    description: input.sendRequestedAt
+      ? "Le contrat est transmis. La prise en charge n'est pas encore observée."
+      : "L'autorisation est enregistrée. La transmission n'est pas encore établie.",
     headline: input.sendRequestedAt ? "Transmission demandée" : "Autorisation enregistrée",
     situation: input.sendRequestedAt
       ? "Le contrat est transmis. La prise en charge n'est pas encore observée."
       : "L'autorisation est enregistrée. La transmission n'est pas encore établie.",
     reminder: "La transmission n'est pas la prise en charge.",
     action: "stop",
-    availableCount,
-    reserves,
-  };
+    tone: "neutral",
+  }, availableCount, reserves);
 }

 export function observedDuration(start: string | null | undefined, end: string | null | undefined): string | null {
@@ -213,3 +291,58 @@ export function observedDuration(start: string | null | undefined, end: string |
   if (minutes < 1) return "moins d'une minute";
   return `${minutes} min`;
 }
+
+/** Duration of the observed run. A later collection must not move the end. */
+export function realizationDuration(input: FollowupSource): string | null {
+  const start = input.runObservedAt ?? input.ackReceivedAt ?? null;
+  const end = input.terminalObservedAt ?? input.stopObservedAt ?? null;
+  return observedDuration(start, end);
+}
+
+export function projectFollowupEvents(input: FollowupSource): FollowupEvent[] {
+  const events: FollowupEvent[] = (input.observations ?? []).map((item) => ({
+    at: item.observedAt ?? null,
+    source: item.source ?? "Studio",
+    summary: item.summary,
+  }));
+  const hasNaturalEnd = (input.observations ?? []).some((item) => item.kind === "natural_end");
+  const finishedNow = input.terminalStatus === "finished" || input.status === "COMPLETED";
+  if (finishedNow && !hasNaturalEnd) {
+    events.push({
+      at: input.terminalObservedAt ?? null,
+      source: "Studio",
+      summary: input.terminalObservedAt
+        ? "Fin du run enregistrée."
+        : "Fin du run enregistrée. Son instant exact n'est pas horodaté.",
+    });
+  } else if (input.terminalStatus === "error" && !(input.observations ?? []).some((item) => item.kind === "failure")) {
+    events.push({
+      at: input.terminalObservedAt ?? null,
+      source: "Studio",
+      summary: "Échec du run enregistré. Son instant exact n'est pas horodaté.",
+    });
+  }
+  if (input.reportReceivedAt) {
+    events.push({ at: input.reportReceivedAt, source: "SDK", summary: "Rapport original reçu." });
+  }
+  if (input.handoffCollectedAt) {
+    events.push({ at: input.handoffCollectedAt, source: "Git", summary: "Review Handoff collecté." });
+  }
+  if (input.productionsObservedAt) {
+    events.push({ at: input.productionsObservedAt, source: "Git", summary: "Productions Git observées." });
+  }
+  return events;
+}
+
+export function formatFollowupTime(value: string | null): string {
+  if (!value) return "instant non établi";
+  const date = new Date(value);
+  if (Number.isNaN(date.getTime())) return "instant non établi";
+  return new Intl.DateTimeFormat("fr-FR", {
+    timeZone: "Europe/Paris",
+    day: "2-digit",
+    month: "2-digit",
+    hour: "2-digit",
+    minute: "2-digit",
+  }).format(date);
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 5d5ee47f..c998f718 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7508,7 +7508,78 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   display: grid;
   grid-template-columns: minmax(280px, 607fr) minmax(320px, 733fr);
   gap: 18px;
-  align-items: start;
+  align-items: stretch;
+  height: min(718px, calc(100dvh - 250px));
+  min-height: 420px;
+}
+.fig-followup-panel {
+  min-width: 0;
+  min-height: 0;
+  overflow: auto;
+  padding: 16px 18px;
+  border: 1px solid #2b3850;
+  border-radius: 16px;
+  background: #151c2c;
+}
+.fig-followup-card {
+  margin-top: 12px;
+  padding: 12px 14px;
+  border-radius: 12px;
+  background: #101722;
+}
+.fig-followup-event {
+  display: grid;
+  grid-template-columns: 108px 64px minmax(0, 1fr);
+  gap: 8px;
+  margin: 0;
+  padding: 8px 0;
+  border-top: 1px solid #2b3850;
+  overflow-wrap: anywhere;
+}
+.fig-followup-restitutions {
+  list-style: none;
+  margin: 8px 0 0;
+  padding: 0;
+}
+.fig-followup-restitutions li {
+  display: grid;
+  grid-template-columns: minmax(0, 1fr) auto;
+  gap: 2px 12px;
+  padding: 8px 0;
+  border-top: 1px solid #2b3850;
+}
+.fig-followup-restitutions span:nth-child(2) {
+  grid-column: 1;
+  color: #a3b0c7;
+  font-size: 12px;
+}
+.fig-followup-link {
+  grid-column: 2;
+  grid-row: 2;
+  border: 0;
+  background: transparent;
+  color: #7477ed;
+  font-size: 12px;
+  text-align: right;
+}
+.fig-followup-button {
+  border: 1px solid #2b3850;
+  border-radius: 10px;
+  background: #101722;
+  color: #f3f5ff;
+  padding: 8px 12px;
+}
+.fig-followup-toolbar {
+  display: flex;
+  justify-content: space-between;
+  gap: 12px;
+  align-items: flex-start;
+  margin-top: 12px;
+}
+.fig-followup-raw,
+.fig-followup-panel dd {
+  white-space: pre-wrap;
+  overflow-wrap: anywhere;
 }
 .fig-followup-badge {
   display: inline-block;
@@ -7519,6 +7590,14 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   color: #f3f5ff;
   font-size: 13px;
 }
+.fig-followup-badge[data-tone="done"] {
+  background: #14352c;
+  color: #6cdbba;
+}
+.fig-followup-badge[data-tone="warn"] {
+  background: #3a2e14;
+  color: #e6c27a;
+}
 .fig-followup-actions {
   display: flex;
   flex-wrap: wrap;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 4c0e6584..221e920f 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -104,6 +104,7 @@ function effectAlreadyObservable(live: CursorLiveProjection): boolean {
 async function commitProviderCall(
   attemptId: string,
   expectedClaimToken: string,
+  expectedGeneration: number,
 ): Promise<"call" | "stopped" | "already"> {
   return db.transaction(async (tx) => {
     const row = (
@@ -123,10 +124,10 @@ async function commitProviderCall(
       !live.runId &&
       !live.ackReceivedAt &&
       !live.runObservedAt;
-    const claim = live.claim && typeof live.claim === "object"
-      ? live.claim as { claimToken?: string; releasedAt?: string | null }
-      : null;
-    const claimHeld = claim?.claimToken === expectedClaimToken && !claim?.releasedAt;
+    const claim = readClaim(row.resultJson);
+    const claimHeld = claim?.claimToken === expectedClaimToken
+      && claim.generation === expectedGeneration
+      && isClaimActive(claim);
     if (!claimHeld) return "stopped";
     if (live.stopRequestedAt) {
       const next = mergeAttemptProjection(live, {
@@ -1410,7 +1411,10 @@ export async function dispatchCursorExecution(input: {
   if (continuityTestHooks.beforeProviderCall) {
     await continuityTestHooks.beforeProviderCall();
   }
-  const gate = await commitProviderCall(row.id, claimToken);
+  const heldClaim = readClaim(
+    (await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1))[0]?.resultJson,
+  );
+  const gate = await commitProviderCall(row.id, claimToken, heldClaim?.generation ?? -1);
   if (gate !== "call") {
     const current = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 381b153f..a03bf952 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -302,12 +302,24 @@ function isReportRecord(value: unknown): value is Record<string, unknown> {
   return record.format === "sfia.cursor.sdk-report" || record.schema === "sfia.cursor.sdk-report";
 }

+const CRITICAL_JSON_KEYS = new Set([
+  "attemptId",
+  "sdkRunId",
+  "projectId",
+  "contractId",
+  "contractFingerprint",
+  "repository",
+  "interventionId",
+  "format",
+  "schema",
+  "version",
+]);
+
 function rootDuplicateKeys(json: string): string[] {
   const source = json.trim();
   if (!source.startsWith("{")) return [];
   const duplicates: string[] = [];
-  const seen = new Set<string>();
-  let index = 1;
+  let index = 0;
   const skipSpace = () => {
     while (index < source.length && /\s/.test(source[index] ?? "")) index += 1;
   };
@@ -317,6 +329,15 @@ function rootDuplicateKeys(json: string): string[] {
     while (index < source.length) {
       const char = source[index] ?? "";
       if (char === "\\") {
+        const next = source[index + 1] ?? "";
+        if (next === "u") {
+          const hex = source.slice(index + 2, index + 6);
+          value += Number.isNaN(Number.parseInt(hex, 16)) ? next : String.fromCharCode(Number.parseInt(hex, 16));
+          index += 6;
+          continue;
+        }
+        const decoded: Record<string, string> = { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", "\"": "\"", "\\": "\\", "/": "/" };
+        value += decoded[next] ?? next;
         index += 2;
         continue;
       }
@@ -329,64 +350,64 @@ function rootDuplicateKeys(json: string): string[] {
     }
     return value;
   };
-  const skipValue = () => {
-    skipSpace();
-    const char = source[index];
-    if (char === "\"") {
-      readString();
-      return;
-    }
-    if (char === "{" || char === "[") {
-      const close = char === "{" ? "}" : "]";
-      let depth = 0;
-      let inString = false;
-      while (index < source.length) {
-        const current = source[index] ?? "";
-        if (inString) {
-          if (current === "\\") index += 2;
-          else {
-            if (current === "\"") inString = false;
-            index += 1;
-          }
-          continue;
-        }
-        if (current === "\"") {
-          inString = true;
-          index += 1;
-          continue;
-        }
-        if (current === char) depth += 1;
-        if (current === close) {
-          depth -= 1;
-          if (depth === 0) {
-            index += 1;
-            return;
-          }
-        }
+  const scanObject = (criticalOnly: boolean) => {
+    const seen = new Set<string>();
+    index += 1;
+    while (index < source.length) {
+      skipSpace();
+      if (source[index] === "}") {
+        index += 1;
+        return;
+      }
+      if (source[index] !== "\"") return;
+      const key = readString();
+      skipSpace();
+      if (source[index] !== ":") return;
+      index += 1;
+      if (seen.has(key) && (!criticalOnly || CRITICAL_JSON_KEYS.has(key))) duplicates.push(key);
+      seen.add(key);
+      skipSpace();
+      if (source[index] === "{") scanObject(true);
+      else if (source[index] === "[") scanArray();
+      else if (source[index] === "\"") readString();
+      else while (index < source.length && source[index] !== "," && source[index] !== "}" && source[index] !== "]") index += 1;
+      skipSpace();
+      if (source[index] === ",") {
+        index += 1;
+        continue;
+      }
+      if (source[index] === "}") {
         index += 1;
+        return;
       }
       return;
     }
-    while (index < source.length && source[index] !== "," && source[index] !== "}") index += 1;
   };
-  while (index < source.length) {
-    skipSpace();
-    if (source[index] === "}") break;
-    if (source[index] !== "\"") break;
-    const key = readString();
-    skipSpace();
-    if (source[index] !== ":") break;
+  const scanArray = () => {
     index += 1;
-    if (seen.has(key)) duplicates.push(key);
-    seen.add(key);
-    skipValue();
-    skipSpace();
-    if (source[index] === ",") {
-      index += 1;
-      continue;
+    while (index < source.length) {
+      skipSpace();
+      if (source[index] === "]") {
+        index += 1;
+        return;
+      }
+      if (source[index] === "{") scanObject(true);
+      else if (source[index] === "[") scanArray();
+      else if (source[index] === "\"") readString();
+      else while (index < source.length && source[index] !== "," && source[index] !== "]") index += 1;
+      skipSpace();
+      if (source[index] === ",") {
+        index += 1;
+        continue;
+      }
+      if (source[index] === "]") {
+        index += 1;
+        return;
+      }
+      return;
     }
-    break;
-  }
+  };
+  if (source[index] === "{") scanObject(false);
   return duplicates;
 }

@@ -675,9 +696,12 @@ const HANDOFF_IDENTITY_KEYS = [

 export type HandoffIdentity = Partial<Record<(typeof HANDOFF_IDENTITY_KEYS)[number], string>>;

+export type SdkRunDisposition = "present" | "absent_declared" | "omitted";
+
 export type HandoffIdentityRead = {
   identity: HandoffIdentity;
   duplicateKeys: string[];
+  sdkRunDisposition: SdkRunDisposition;
 };

 function declaredSdkAbsence(value: string): boolean {
@@ -691,11 +715,17 @@ function rememberIdentity(
   duplicateKeys: string[],
   key: keyof HandoffIdentity,
   raw: string,
+  disposition: { sdkRun: SdkRunDisposition },
 ): void {
   const value = raw.trim().replace(/^`+|`+$/g, "");
-  if (key === "sdkRunId" && declaredSdkAbsence(value)) return;
+  if (key === "sdkRunId" && declaredSdkAbsence(value)) {
+    if (found.sdkRunId) duplicateKeys.push("sdkRunId");
+    else if (disposition.sdkRun === "omitted") disposition.sdkRun = "absent_declared";
+    return;
+  }
   if (found[key] !== undefined && found[key] !== value) duplicateKeys.push(key);
   else if (found[key] === undefined) found[key] = value;
+  if (key === "sdkRunId" && found.sdkRunId) disposition.sdkRun = "present";
 }

 /** Exact `key: value` lines or one Identification table. A repeated key with another value is a duplicate. */
@@ -704,21 +734,22 @@ export function readHandoffIdentity(markdown: string): HandoffIdentityRead | nul
   if (!section) return null;
   const found: HandoffIdentity = {};
   const duplicateKeys: string[] = [];
+  const disposition = { sdkRun: "omitted" as SdkRunDisposition };
   const keys = HANDOFF_IDENTITY_KEYS.join("|");
   for (const line of section.split("\n")) {
     const match = new RegExp(`^(${keys}): (\\S.*)$`).exec(line.trim());
     if (match) {
-      rememberIdentity(found, duplicateKeys, match[1] as keyof HandoffIdentity, match[2] ?? "");
+      rememberIdentity(found, duplicateKeys, match[1] as keyof HandoffIdentity, match[2] ?? "", disposition);
       continue;
     }
     if (!line.trim().startsWith("|")) continue;
     const cells = line.split("|").map((cell) => cell.trim()).filter((cell) => cell.length > 0);
     if (cells.length < 2 || /^[-: ]+$/.test(cells[0] ?? "")) continue;
     if (!new RegExp(`^(${keys})$`).test(cells[0] ?? "")) continue;
-    rememberIdentity(found, duplicateKeys, cells[0] as keyof HandoffIdentity, cells[1] ?? "");
+    rememberIdentity(found, duplicateKeys, cells[0] as keyof HandoffIdentity, cells[1] ?? "", disposition);
   }
-  if (Object.keys(found).length === 0) return null;
-  return { identity: found, duplicateKeys };
+  if (Object.keys(found).length === 0 && disposition.sdkRun === "omitted") return null;
+  return { identity: found, duplicateKeys, sdkRunDisposition: disposition.sdkRun };
 }

 export function parseHandoffIdentity(markdown: string): HandoffIdentity | null {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 54119778..92dfa34b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -91,9 +91,12 @@ function assessHandoffIdentity(
   );
   if (expected.interventionId && !identity.interventionId) missing.push("interventionId");
   if (missing.length > 0) return { kind: "incomplete", reason: "HANDOFF_IDENTITY_INCOMPLETE" };
-  if (expected.runId && !identity.sdkRunId) {
+  if (expected.runId && read.sdkRunDisposition === "absent_declared") {
     return { kind: "coherent", reason: "SDK_RUN_DECLARED_ABSENT" };
   }
+  if (expected.runId && !identity.sdkRunId) {
+    return { kind: "incomplete", reason: "SDK_RUN_OMITTED" };
+  }
   return { kind: "coherent", reason: null };
 }

@@ -569,6 +572,15 @@ export async function collectTripleRestitution(input: {
             if (handoffInsert) handoffInsert.manifest = manifest.value;
             productionRefs = [];
             for (const entry of manifest.value.entries) {
+              if (entry.repository && entry.repository !== repository) {
+                productionRefs.push({
+                  path: entry.path ?? entry.nativeRef ?? "",
+                  commitSha: entry.commit,
+                  availability: "rejected",
+                  reason: "OTHER_REPOSITORY",
+                });
+                continue;
+              }
               if (entry.path === parsed.manifestPath && !entry.commit && entry.absenceReason) {
                 productionRefs.push({
                   path: entry.path,
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
index 4469cb78..99b7993f 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -1,5 +1,6 @@
 import { describe, expect, it } from "vitest";
-import { observedDuration, projectRealizationFollowup } from "@/components/figma/realization-followup";
+import { createHash } from "node:crypto";
+import { observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration } from "@/components/figma/realization-followup";
 import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
 import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";

@@ -23,8 +24,17 @@ describe("realization follow-up projection", () => {
     expect(projectRealizationFollowup({
       ...base,
       runId: "run-1",
-      observations: [{ summary: "Blocage constaté sur la publication" }],
+      observations: [{ kind: "blockage", summary: "Blocage déclaré par la qualification : publication" }],
     }).kind).toBe("blocked");
+    expect(projectRealizationFollowup({
+      ...base,
+      runId: "run-1",
+      observations: [
+        { kind: "blockage", summary: "Blocage déclaré par la qualification : publication" },
+        { kind: "activity", summary: "Le run est toujours en cours." },
+      ],
+    }).kind).toBe("running");
+    expect(projectRealizationFollowup({ ...base, status: "PREPARED" }).action).toBeNull();
     expect(projectRealizationFollowup({ ...base, status: "FAILED", terminalStatus: "error" }).kind).toBe("failed");
     expect(projectRealizationFollowup({
       ...base,
@@ -55,6 +65,13 @@ describe("realization follow-up projection", () => {
   it("does not invent a duration", () => {
     expect(observedDuration(null, "2026-11-30T17:10:00Z")).toBeNull();
     expect(observedDuration("2026-11-30T17:00:00Z", "2026-11-30T17:05:00Z")).toBe("5 min");
+    expect(realizationDuration({ runObservedAt: "2026-11-30T17:00:00Z" })).toBeNull();
+    const events = projectFollowupEvents({
+      status: "COMPLETED",
+      terminalStatus: "finished",
+      observations: [{ kind: "failure", summary: "Ancien refus", observedAt: "2026-11-30T16:00:00Z" }],
+    });
+    expect(events.some((item) => item.summary.startsWith("Fin du run"))).toBe(true);
   });
 });

@@ -94,5 +111,22 @@ describe("restitution reserves", () => {
     ].join("\n");
     expect(readHandoffIdentity(missing)?.identity.sdkRunId).toBeUndefined();
     expect(readHandoffIdentity(missing)?.identity.projectId).toBe("prj_example");
+    expect(readHandoffIdentity(missing)?.sdkRunDisposition).toBe("absent_declared");
+  });
+
+  it("rejects an escaped duplicate identity and keeps the original octets", () => {
+    const escaped = "{\"sdkRunId\":\"run-1\",\"sdkRun\\u0049d\":\"run-2\"}";
+    const rejected = validateSdkReportText(escaped);
+    expect(rejected.ok).toBe(false);
+    if (!rejected.ok) expect(rejected.errors).toContain("DUPLICATE_JSON_KEY");
+    const nested = "{\"meta\":{\"attemptId\":\"a\",\"attemptId\":\"b\"}}";
+    const nestedRejected = validateSdkReportText(nested);
+    expect(nestedRejected.ok).toBe(false);
+    if (!nestedRejected.ok) expect(nestedRejected.errors).toContain("DUPLICATE_JSON_KEY");
+    const original = `Synthèse\n\n\`\`\`json\n${JSON.stringify(VALID_SDK_REPORT_EXAMPLE)}\n\`\`\``;
+    const before = createHash("sha256").update(original, "utf8").digest("hex");
+    validateSdkReportText(original);
+    expect(createHash("sha256").update(original, "utf8").digest("hex")).toBe(before);
+    expect(Buffer.byteLength(original, "utf8")).not.toBe(original.length);
   });
 });
GIT_DIFF_d9449d0d_f8ea24d5>>>

## 13. Matrice des neuf états

| État | Kind | Titre | Action principale | Preuve |
| --- | --- | --- | --- | --- |
| 12.06a lancement | launch | Lancement de la réalisation | STOP si autorisée, aucune si seulement préparée | unitaire |
| 12.06b en cours | running | Réalisation en cours | STOP | unitaire |
| 12.06c bloquée | blocked | Réalisation bloquée | Réconcilier | unitaire, kind blockage structuré |
| 12.06d STOP demandé | stop_requested | Arrêt demandé | Réconcilier | unitaire |
| 12.07c à confirmer | confirm | État à confirmer | Réconcilier | unitaire |
| 12.17 terminée | finished_available | Réalisation terminée | Actualiser, consultations indépendantes | unitaire et navigateur Chantiers360 |
| 12.18 partielle | finished_partial | Réalisation terminée avec retour partiel | Actualiser et consultation des objets présents | unitaire |
| 12.19 arrêtée | stopped | Réalisation arrêtée | aucune reprise automatique | unitaire |
| 12.20 échec | failed | Réalisation en échec | Reprendre seulement avant effet établi | unitaire |

Priorités codées : reprise pré-effet, STOP confirmé, erreur ou FAILED, fin disponible ou partielle, STOP demandé, observation indisponible, blocage courant, activité observée, préparation sans autorisation, lancement autorisé. Un blocage suivi d'une activité, d'une prise en charge ou d'un fait terminal n'est plus l'état courant.

Seul l'état terminé disponible a été exercé dans le navigateur, sur la tentative réelle. Les huit autres sont DETERMINISTIC PROVEN.

## 14. Matrice UX-01 à UX-09

| Critère | Résultat | Limite |
| --- | --- | --- |
| UX-01 Oui vers le suivi exact | raccordé dans page.tsx et la surface | le clic Oui n'a pas été rejoué, car il engagerait une réalisation |
| UX-02 activité sans refresh manuel | polling existant conservé | non remesuré sur un run vivant |
| UX-03 états distingués | projection des neuf kinds | huit états seulement en test |
| UX-04 quitter et rouvrir sans nouvel engagement | deep link, refresh et retour registre exercés sur la tentative terminée | pas de nouvel effet observé |
| UX-05 trois restitutions séparées | trois lignes et trois actions vues | conformité métier non déclarée |
| UX-06 rapport lisible, original intact | empreinte et texte brut vus | Markdown n'est pas présenté comme l'original |
| UX-07 technique accessible sans encombrer | disclosure et registre synthétique | revue visuelle Morris ouverte |
| UX-08 parcours conforme aux références | structure des trois frames principales | F2 non mesuré |
| UX-09 réserves d'autorité | claim, génération, bail et STOP au point d'engagement | les contrôles amont ne sont pas tous requalifiés |

## 15. Matrice CV-01 à CV-10

| Complément | Résultat |
| --- | --- |
| CV-01 un en-tête | BROWSER PROVEN : un h1, Réalisation terminée puis Rapport de réalisation Cursor |
| CV-02 registre synthétique | BROWSER PROVEN : bouton, trois lignes, pas de code SDK_OBSERVED_FINISHED |
| CV-03 deux panneaux | structure et absence de débordement horizontal observées sur le viewport de l'outil |
| CV-04 hiérarchie métier | identité, badge, situation, mandat et restitutions présents |
| CV-05 chronologie | BROWSER PROVEN : fin du run, rapport, handoff, productions |
| CV-06 actions indépendantes | rapport ouvert sans empêcher l'actualisation |
| CV-07 traçabilité | disclosure structuré, valeurs intégrales copiables |
| CV-08 aller-retour | registre vers suivi vérifié par URL | contrat, travail et bilan non recliqués dans cette passe |
| CV-09 durée | non affichée quand la borne terminale manque | Chantiers360 affiche Durée non établie |
| CV-10 contrat Figma utilisé | trois frames extraites et appliquées | six frames non extraites individuellement |

## 16. Traitement CR-UX-01 à CR-UX-05

CR-UX-01 : les deux Oui passent par `onFollowupNavigation` et `router.push` de la page. `window.history.replaceState` n'est plus le chemin du Oui. `window.location.assign` reste pour le retour Travail et les résultats.

CR-UX-02 : chaque restitution a son action. L'accès courant retiré affiche Accès retiré sans effacer la disponibilité historique. Actualiser la collecte reste une opération de la même tentative.

CR-UX-03 : le blocage utilise `kind === "blockage"` et le résumé produit par le service. Une préparation sans autorisation n'affiche pas STOP.

CR-UX-04 : `suivi=1` rouvre la même tentative. Le quitter pose une référence de fermeture pour ne pas rouvrir immédiatement l'URL encore présente. Un retour navigateur vers une URL qui contient encore `suivi=1` rouvre le suivi, sans autorisation ni dispatch.

CR-UX-05 : la durée utilise la prise en charge ou l'accusé, puis l'observation terminale. `updatedAt` n'est pas une fin. Sans borne, la durée n'est pas affichée. Sur Chantiers360 elle reste non établie, parce que la fin n'a pas d'horodatage d'observation propre.

## 17. Traitement CR-C5-01 à CR-C5-05

CR-C5-01 : le lecteur décode les échappements, y compris `\uXXXX`, et parcourt les objets. Toute clé racine dupliquée est rejetée. Dans les objets imbriqués, les clés critiques dupliquées sont rejetées : attemptId, sdkRunId, projectId, contractId, contractFingerprint, repository, interventionId, format, schema, version. Les copies fenced identiques restent acceptées. Une enveloppe Markdown reste normalisée. Tests négatifs ajoutés.

CR-C5-02 : `sdkRunDisposition` distingue present, absent_declared et omitted. Seule l'absence déclarée produit `SDK_RUN_DECLARED_ABSENT`. Une omission produit `SDK_RUN_OMITTED`. Une valeur présente combinée à un marqueur d'absence reste une duplication. Le cas Chantiers360, cellule explicite d'absence, reste `SDK_RUN_DECLARED_ABSENT`.

CR-C5-03 : une entrée de manifeste dont le dépôt déclaré diffère du dépôt autorisé est rejetée avant les branches d'auto-référence, de référence SDK native et de chemin. Les productions distantes n'ont pas été modifiées.

CR-C5-04 : un test unitaire calcule le SHA-256 avant et après `validateSdkReportText` et vérifie l'égalité. Il vérifie aussi que la longueur UTF-8 et la longueur JavaScript diffèrent sur un échantillon accentué. Cela prouve l'absence de mutation par le classificateur. Cela ne reproduit pas l'écart de transcription de l'ancien Review Pack. Cette réserve reste ouverte. La collecte concurrente reste couverte par la suite C4 existante, exécutée avant le second commit.

CR-C5-05 : `commitProviderCall` verrouille la ligne, relit le claim et exige le jeton, la génération et `isClaimActive`. Un claim relâché ou un bail expiré échoue. STOP est contrôlé avant le retour qui autorise l'appel, y compris pour une reprise pré-effet qualifiée. Le point de linéarisation garanti est ce verrou, pour l'identité du claim, sa génération, son bail et STOP. Le contrat, l'autorisation, la révocation et le mode restent contrôlés plus tôt dans le dispatch. Aucune migration. La tentative réelle n'a pas été rouverte. Les suites PostgreSQL dispatch, supervision et collecte ont passé avant le second commit. Le second commit ne touche pas ce service.

## 18. Résultats détaillés des tests

Avant le second commit :

- `tests/unit/realization-followup.test.ts` et `tests/unit/ml5-c4-restitution-format.test.ts` : 2 fichiers, 15 tests, passed.
- `tests/integration/ml5-cursor-dispatch.pg.test.ts`, `tests/integration/ml5-attempt-supervision.pg.test.ts`, `tests/integration/ml5-c4-triple-restitution.pg.test.ts` : 3 fichiers, 35 tests, passed.
- Total déterministe de cette base : 5 fichiers, 50 tests.

Après le second commit :

- `tests/unit/realization-followup.test.ts` relancé : 1 fichier, 7 tests, passed. Il couvre la fin de chronologie malgré une observation `failure` antérieure.
- Les suites PostgreSQL n'ont pas été relancées après ce commit de présentation.

TypeScript : `tsc --noEmit --pretty false --incremental false` a rapporté 16 diagnostics, tous dans `tests/`, après correction de l'appel SafeMarkdown. Aucun diagnostic nouveau hors de cette base historique.

ESLint des fichiers UI touchés : deux avertissements préexistants dans CursorRealizationSurface, `setInspection` et `openBilan`. Aucun avertissement nouveau retenu.

`next build` : succès sur 907afa53, BUILD_ID intermédiaire `s_D6e9Woo03Vz10LBMrrp`, puis succès sur f8ea24d5, BUILD_ID servi `QCwdo9I0SCMYsM8ivAcru`.

`git diff --check` : propre avant le premier commit. Le second diff est le correctif de chronologie, sans marqueur de conflit.

CI distante : NOT RUN — BY MANDATE. Aucun pipeline manuel déclenché. Aucun déclenchement automatique observé.

## 19. Matrice Figma / runtime et limites

| Propriété | Qualification |
| --- | --- |
| Un seul h1 contextuel | observé : Réalisation terminée, puis Rapport de réalisation Cursor |
| Badge Terminée | observé |
| Trois actions de restitution | observées |
| Chronologie avec fin, rapport, handoff et productions | observée |
| Durée non inventée | observée : Durée non établie |
| Absence du code interne dans le registre | observée |
| Bouton Ouvrir le suivi | observé, navigation URL confirmée |
| Rapport : empreinte 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c et texte original brut | observés |
| Débordement horizontal du document | non observé sur le viewport de l'outil |
| Hauteurs 607/733 et 718 px | non mesurées en CSS px runtime |
| Viewports 1680×970, 1680×1200, 1280×900 | non exercés comme campagne de mesure |
| Huit autres états visuels | non capturés |
| F2 | non exécuté |

Verdict visuel de cette matrice : REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED pour une conformité F2. MORRIS DEV VISUAL REVIEW PENDING.

Les omissions structurelles connues du cycle précédent ont été corrigées. Cette correction ne prononce pas FIGMA TO RUNTIME ALIGNED.

## 20. Qualification Fake / Real

Frontières : Cursor SDK, GitHub, supervision, autorité, persistance, consultation.

Entrée conservée : réalisation LIVE historique C5 et publication Git REAL, collecte acceptée avec réserves.

Ce cycle :

- DETERMINISTIC PROVEN : projection, format, corrélation, manifeste, conservation d'octets, dispatch, supervision et collecte sur les suites nommées.
- BROWSER PROVEN : consultation de la tentative terminée réelle, registre, ouverture du suivi, ouverture du rapport, retour d'en-tête. Aucune action STOP, reprise, Nora ou nouvelle autorisation n'a été cliquée.
- LIVE/REAL nouveau : aucun. Aucun Agent.create, aucun Agent.send, aucun appel Nora LIVE, aucune mutation Git métier.
- Les fixtures ne sont pas présentées comme la réalisation Chantiers360.
- DETERMINISTIC PROVEN n'est pas READY FOR REAL.

Observation de collecte : après le premier redémarrage, `tripleRestitution.collectedAt` valait `2026-11-30T19:52:37.333Z`. L'empreinte originale, les 4697 octets, `parseStatus=not_json`, l'agent, le run et le nombre de tentatives sont restés identiques. Le second correctif ne présente plus cette heure comme l'heure d'observation des productions. Aucune seconde tentative n'existe.

## 21. Publication Git produit

Branche : sfia/next-ml5-integrated-delivery-20261123
HEAD publié : f8ea24d5f77965c0dcb8c9e244265b69a7a46776
Parent : 907afa5398c6b46fc63653d2f0b3dc67c2ff5dc4
Base : d9449d0d4a075a599fa7de9d51237a7943dc8190
Tree : f883ac3a5805397f815268ea7d635aed8a580ea7
Remote vérifié par ls-remote : f8ea24d5f77965c0dcb8c9e244265b69a7a46776
Mode : fast-forward. Pas de force-push, pas de push main, pas de PR, pas de merge.
Le BUILD_ID n'a pas été commité dans le produit.

## 22. Identité runtime DEV

URL : http://127.0.0.1:3100
PID node : 83537
BUILD_ID : QCwdo9I0SCMYsM8ivAcru
SOURCE_SHA : f8ea24d5f77965c0dcb8c9e244265b69a7a46776
Mode observé au démarrage : cursor=LIVE github=REAL lane=DEV
Schéma : 031
SDK : 1.4.2, non armé pour une nouvelle qualification
Concordance : le processus sert le build produit après le commit f8ea24d5. Le BUILD_ID est celui de ce build local. Il n'est pas inscrit dans Git, conformément à l'interdiction de boucle documentaire.
Fichier d'environnement temporaire supprimé après démarrage.

## 23. Préservation RECETTE

URL : http://127.0.0.1:3200
PID : 68594, inchangé après les deux remplacements DEV
PostgreSQL RECETTE : 127.0.0.1:5434, non modifié
Worktree RECETTE : /Users/morris/Projects/sfia-workspace-next-ml5-recette-build-61976b98be2d
Source RECETTE : 61976b98be2dfdfb92e9639e2fb10c51caa3276f
Aucun cutover, redémarrage, changement de configuration, de base ou de build RECETTE.
Candidat RECETTE de cette correction : NOT AVAILABLE.
STABLE : NOT AVAILABLE.

## 24. Préservation Chantiers360

Projet : proj_31db2993-dbff-47fb-9f8e-0dc02ac64035
Tentative unique : efx_33074063-69f2-4a12-bbbe-f31074948a46
Contrat : tctr_a2196875-7488-49d6-afb3-479224197300, version 1
Décision : dec_62ec7328-94c9-4122-adc4-4f54a603b99d
Agent : agent-ba38d316-135b-4c09-b940-8e32dea0dec0
Run : run-f3ff27a8-d344-41c8-b1a3-30979e682638
Statut : COMPLETED, terminal finished
Rapport : 4697 octets UTF-8, parseStatus not_json
Empreinte : 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c
Dépôt : mcleland147/chantiers360
Handoff : 7b1f2281352bad34eb195054d9a6fd5c88e7d929
Travail : 3580257288630c6a29378753efd4d0f1dc1f8388

Contrôle API après le runtime final : une tentative, mêmes agent, run, empreinte, octets et parseStatus. Aucun nouveau run. Aucune production distante modifiée. Aucune reprise Nora. Aucun verdict D8 inventé.

URL de revue :

http://127.0.0.1:3100/projects/proj_31db2993-dbff-47fb-9f8e-0dc02ac64035?surface=execution&attempt=efx_33074063-69f2-4a12-bbbe-f31074948a46&suivi=1

## 25. Risques, réserves et conditions de sortie

Réserves ouvertes :

- Revue visuelle Morris non réalisée. F2 non mesuré. Six frames d'état non extraites individuellement.
- Huit états visuels seulement prouvés par tests déterministes.
- Durée non établie sur Chantiers360, faute d'horodatage terminal d'observation.
- L'écart historique de transcription du Review Pack n'est pas reproduit.
- `window.location.assign` demeure pour Travail et les résultats.
- Le clic Oui n'a pas de preuve navigateur nouvelle.
- `collectedAt` a bougé lors du premier redémarrage. L'original n'a pas bougé.
- 16 diagnostics TypeScript historiques.
- CI non exécutée.
- Lecture intégrale de la gouvernance et des handoffs précédents non répétée dans ce cycle.
- Lot 2 non clos. Lots 3 et 4 non ouverts.

Aucune de ces réserves n'est une régression d'autorité constatée, une altération de l'original, une seconde tentative, ou une contamination RECETTE.

Conditions de sortie : revue technique ChatGPT du SHA f8ea24d5 et du handoff publié, puis revue visuelle Morris sur le runtime ci-dessus. RECETTE, recette fonctionnelle et sortie du lot 2 exigent un mandat distinct.

## 26. Verdict du cycle

REALIZATION UX CONVERGENCE CORRECTED — READY FOR MORRIS DEV REVIEW WITH DOCUMENTED RESERVES

Verdict visuel séparé :

MORRIS DEV VISUAL REVIEW PENDING

Statuts conservés :

- C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES
- Correctif de collecte C5 ACCEPTED IN DEV WITH RESERVES
- LOT 1 NOT ACCEPTED
- LOT 2 IN PROGRESS
- ML5 OPEN
- R5 IN PROGRESS
- R6 NOT STARTED
- NO RELEASE
- NOT ADOPTED

Gate suivant : revue technique ChatGPT, puis revue visuelle Morris sur DEV. STOP avant lot 3.
