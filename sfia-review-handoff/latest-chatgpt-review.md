# Review Pack FULL — transposition Figma contrôlée du parcours de réalisation

Date : 2026-12-01 03:55 CET
GO : Morris explicite, 1er décembre 2026, transposition Figma contrôlée et finalisation du parcours de réalisation
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : EVOL / INC
SEF : D3
Environnement : DEV
Version : 0.0.0-dev
Versioning : NO RELEASE
Niveau : FULL
Mono-cycle : oui

Verdict technique :

REALIZATION UX CONVERGENCE VERIFIED — READY FOR MORRIS DEV REVIEW WITH DOCUMENTED RESERVES

Verdict visuel séparé :

MORRIS DEV VISUAL REVIEW PENDING

Aucune conformité F2 globale. Aucune acceptation Morris anticipée. LOT 2 reste IN PROGRESS. Les lots 3 et 4 ne sont pas ouverts.

## 1. Date, GO et qualification SFIA

Le cycle part du candidat f8ea24d5, jugé visuellement insuffisant. Il transpose la composition native de 12.17, puis le registre 12.04e et le rapport 12.21, dans les composants produit existants. Les gates A et B sont internes. La revue visuelle finale reste à Morris.

## 2. Git Truth

Dépôt : mcleland147/sfia-workspace
Workspace : /Users/morris/Projects/sfia-wt-next-ml5-20261123
Branche : sfia/next-ml5-integrated-delivery-20261123
HEAD initial : f8ea24d5f77965c0dcb8c9e244265b69a7a46776
Tree initial : f883ac3a5805397f815268ea7d635aed8a580ea7
Parent initial : 907afa5398c6b46fc63653d2f0b3dc67c2ff5dc4
HEAD final : 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1
Tree final : 12f175a977ddfd4e150d021aaf056bf77bad5a17
origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
Branche documentaire : docs/next-openai-studio-convergence-20261126 à 9c93abc916c8db191d3127c8279bc0575ca99711
Handoff initial : 7c09f51ca97fa33991a5815b1dc7d64375f53d7e
Blob initial : 53b96b932bde35022f6e15313780aa8fed9a378b

Distant produit vérifié : 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1
Push fast-forward uniquement. Aucun push main, force-push, PR ou merge.

Commits du cycle, du plus récent au plus ancien :

- 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1 fix(next): keep registry actions inside the situation card
- ffb4983e48b01effc142aacbd289e325630748c5 fix(next): keep formatted labels inside safe markdown links
- fbeee041adc4375f905747eecd2431359006a854 fix(next): render literal code tags as bounded inline code
- 7f94d47a855bf066d370284f485f5b69c1c2964e fix(next): keep the persisted SDK report consultable
- ffc55524759724022ddd2d9e80a2acc71b31b1a3 fix(next): complete measured realization UX convergence

Index produit propre après publication. Les temporaires historiques non suivis sont préservés. Ce pack et les PNG d'oracle ne sont pas commités sur la branche produit.

## 3. Sources réellement lues

SFIA : blobs de routage 3315bbae4757ad42255d16cba47d9e32be2a7842 et de template f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1 confirmés. Politique d'environnement 14b61f0d1265cf85fcca09b028dd09bd8c71597f. Versioning 8bc93e0fafac0f981c446e978a37f5f93d183875.

Méthode Figma : ux-ui/methodologie-contrat-figma-cursor.md, blob 906c6f602c7bcdab04145e8ea6c12dd07647dcc8, sections 4 à 6. Protocole de fidélité a39a01ef81b0c61279321af76056197f7de6a923, sections 3 à 5. Skill figma-design-to-code chargé avant get_design_context.

Conception : 9c93abc9, section 5.15 relue, y compris le tableau des frames 12.02c à 12.21 et les invariants 5.15.1. Section 5.16 localisée. Les lots 3 et 4 restent hors périmètre.

Code et propriétaires relus : RealizationFollowup, realization-followup, CursorRealizationSurface, tokens.css, SafeMarkdown, ProjectChrome, page de consultation Git, triple-restitution, types d'accès, et les six documents propriétaires mis à jour.

Réserve documentaire : SEF, roadmap, décisions et les handoffs 7c09f51c, 79b23a9c et c82b88dc n'ont pas été relus intégralement dans ce cycle. Leurs blobs et décisions déjà établis sont conservés. Cette réserve ne modifie pas le code livré.

## 4. Blast radius

11 fichiers dans le commit de composition, puis quatre corrections ciblées après contrôle navigateur.

Modifiés :

- web/src/components/figma/RealizationFollowup.tsx
- web/src/components/figma/realization-followup.ts
- web/src/components/figma/CursorRealizationSurface.tsx
- web/src/components/figma/tokens.css
- web/src/components/SafeMarkdown.tsx
- web/tests/unit/realization-followup.test.ts
- conception, architecture, contrat d'acceptation, as-built, registre, delivery-history

Non modifiés : services d'autorité, collecteur, persistance, schéma, SDK, gouvernance, méthode, Figma, branche documentaire, RECETTE.

Les styles d'en-tête 33 px sont limités à .project-ml5-realization-stage. Le shell commun n'est pas redessiné.

## 5. Design Implementation Pack

### L0 — 12.17

Frame : 1554:1893
Fichier : itgvCulInEnFY6DvgIegvP
Page : 1209:2
État : Réalisation terminée
Surface : suivi de la tentative
Dimensions : 1680 x 970
Extraction : 1er décembre 2026, MCP get_design_context et export PNG
Version Figma : non exposée. L'oracle est le PNG figé.
PNG : .tmp-sfia-review/figma-oracle/12.17.png
SHA-256 : df9e2958766d63aedcc7fa55ed01af080acb97e97aa3ab0dc6a57a7f296c2da5

Éléments visibles : rail, en-tête contextuel, panneau gauche de mission, badge, métadonnées, séparateur, carte de situation, mandat, restrictions, carte À retenir, deux actions de navigation, panneau droit d'activité en trois colonnes, trois restitutions, traçabilité et commandes.

### L1 — géométrie native confirmée

Rail 246. Surface interne padding 30 / 38 / 38 / 26, gap 18. Colonnes 1358, gap 18, hauteur de référence 718. Panneau gauche 607 x 718, rayon 10, fond #151d2c, bordure #2b3850. Panneau droit 733 x 718. Position de référence x284 y236. Bas y954.

### L2 — propriétés natives utilisées

Police Inter. Texte #f3f5ff. Secondaire #a3b0c7. Accent #7477ed. Vert #6cdbba sur fond #17382f. Ambre #e6ba76. Carte #1b2639.

En-tête : kicker 11 semibold accent, titre 33 bold, description 13.
Mission : kicker 11, titre 22 semibold, badge 28 de haut rayon 8, méta 12.
Situation : titre 17, corps 13, observation 11.
Mandat : titre 14, ligne de contrat 13, dépôt 12, restriction 11 ambre.
Activité : conteneur rayon 8, colonnes heure 72, source 69, événement flexible.
Restitution : ligne 62 de haut, groupe gauche titre 14 et description 12, groupe droit état 12 et action 11, largeur d'état 163.
Commandes : hauteur 40, rayon 8.

12.04e PNG SHA-256 : 20cbdab88a72464c27aa81101331f05bb5c9da6ce2476f20768031c2cb265059
12.21 PNG SHA-256 : 356841e93870e357b4c1e5870134f497b43838f54f5f23c5ab9ca0e59a5e6fb5

Les huit autres états n'ont pas été extraits frame par frame dans ce cycle. Leurs titres et actions restent ceux de la projection déjà construite. C'est une limite visuelle explicite.

## 6. Contrat Figma et oracle

Élément / observation / valeur / incertitude / impact

- Panneaux / frames natives / 607 et 733, x284 et x909, y236, h718, gap 18 / aucune sur ces rectangles / transposé et mesuré
- Titre de mission / 22 semibold #f3f5ff / mesuré 22 px, poids 600 / aucune / transposé
- En-tête / 33 bold / mesuré 33 px, poids 700 / aucune / transposé dans le stage ML5
- Badge / 28 px, vert #6cdbba, fond #17382f / mesuré / aucune / transposé
- Ligne de restitution / hauteur 62, largeur native 683 / hauteur exacte, largeur runtime 685 / delta de largeur 2 px, borne F2 / conservé
- Activité / conteneur natif 683 x 191 / runtime plus haut / le contenu réel a plus de trois événements / hauteur variable assumée
- Textes Horizon / fictifs / non recopiés / contenu Chantiers360 conservé / conforme au mandat
- Huit variantes / géométrie racine semblable / non réextraites / pas d'extrapolation de conformité

## 7. Mapping Figma, DOM, React et CSS

- 1554:1900 en-tête -> ProjectChrome intro dans project-ml5-realization-stage -> h1.fig-hero-title -> 33 px / 700
- 1554:1905 panneau gauche -> RealizationFollowup article.fig-followup-panel -> fond #151d2c, padding 23, rayon 10
- Titre de mission -> h3.fig-followup-mission -> 22 px / 600
- Badge -> span.fig-followup-badge[data-tone] -> hauteur 28
- Situation, mandat, rappel -> sections de cartes #1b2639
- 1554:1937 activité -> div.fig-followup-activity -> grille 72 / 69 / 1fr
- Restitutions -> fig-followup-restitution-copy et fig-followup-restitution-access
- Traçabilité -> details[data-testid=followup-trace]
- Commandes -> div.fig-followup-actions
- 12.04e -> panneau droit du registre dans CursorRealizationSurface
- 12.21 -> panneau rapport, SafeMarkdown, details du texte brut

## 8. Gate A

FIGMA CONTRACT READY — READY FOR DELIVERY

Périmètre : 12.17 extrait en contexte, géométrie, typographie, couleurs et PNG hashé. 12.04e et 12.21 exportés en PNG et lus. Oracle navigateur reproductible à 1680 x 970, deviceScaleFactor 1.

Hors de ce gate : les huit autres frames, non réextraites individuellement.

## 9. Transposition de 12.17

Une seule surface. Le contenu vient de la tentative persistée. Kicker visible : Version et numéro, sans UUID. Titre de mission distinct. Badge terminal. Mode et durée, ou Durée non établie. Séparateur. Carte de situation avec titre, description et dernière observation. Mandat hiérarchisé : projet, contrat, dépôt autorisé ou observé, branche, base. Les restrictions brutes ne sont plus affichées dans la carte. La ligne visible est Restrictions enregistrées, détail dans la traçabilité. La clé de contrat et les limites exactes sont dans la traçabilité. À retenir reprend le rappel métier une fois. Actions Voir le contrat, Retour au travail et Retour au registre.

Activité dans un conteneur dédié, trois colonnes, textes longs qui reviennent à la ligne. Trois restitutions en deux groupes : intitulé et description à gauche, état et action à droite. La traçabilité est un disclosure indépendant des commandes.

## 10. Comparaisons avant et après correction

Avant le contrôle : la carte de mandat affichait le tableau brut des limites et le kicker portait la clé complète du contrat. Le rapport SDK était inaccessible parce que currentAccess est absent sur l'objet SDK alors que le texte original est persisté. Les cellules de tableau affichaient les balises code parce que le formateur rééchappait le libellé déjà formaté d'un lien. Le bouton Reprendre avec Nora du registre dépassait visuellement la carte sur la capture intermédiaire.

Après correction : kicker Version 1. Ligne de restriction courte. Rapport consultable. Cellules sans balises littérales. Le rectangle DOM du bouton Nora reste dans son parent : droite 1521 contre parent 1606.

## 11. Mesures DOM et styles calculés

Conditions : viewport émulé 1680 x 970, deviceScaleFactor 1, zoom navigateur par défaut, thème sombre du produit, locale du runtime, tentative réelle Chantiers360. La capture d'outil est un cadre plus étroit que le viewport émulé. Les mesures DOM priment sur le recadrage de l'image.

12.17, mesures reconduites sur les panneaux pendant l'ouverture du rapport du candidat final de composition :

- Un seul h1, 33 px, poids 700
- Panneau gauche x284 y236 607 x 718
- Panneau droit x909 y236 733 x 718
- Écart 18
- Titre de mission 22 px, poids 600, couleur rgb(243, 245, 255)
- Badge hauteur 28, rayon 8, couleur rgb(108, 219, 186)
- kind finished_available
- Mandate visible : Restrictions enregistrées, détail dans la traçabilité
- Défilement interne vertical seulement. Pas de débordement horizontal du document.
- Ligne de restitution hauteur 62. Largeur 685 contre 683 natif. Delta 2 px.
- Hauteur du conteneur d'activité supérieure à 191 parce que la chronologie réelle dépasse trois événements.

Ces rectangles stables sont à 0 CSS px, sauf la largeur interne déjà notée à la borne de 2 px.

## 12. Gate B

FIGMA TO RUNTIME ALIGNED — READY

Périmètre limité aux rectangles stables mesurés de 12.17 : panneaux, en-tête, titre, badge, hauteur de ligne de restitution, absence de débordement horizontal. Ce n'est pas une conformité pixel-perfect de l'écran, ni des textes, ni des huit autres états.

Les écarts de contenu et la hauteur d'activité sont expliqués et ne sont pas des défauts de composition.

## 13. Déclinaison des neuf états

La projection unique conserve les neuf kinds : launch, running, blocked, stop_requested, confirm, finished_available, finished_partial, stopped, failed, et le refus pré-effet. Les titres, badges, situations, rappels et actions restent dérivés des faits. Aucun nouveau composant par état.

Seul l'état terminé disponible de Chantiers360 a été ouvert dans le navigateur. Les huit autres restent qualifiés par les tests de projection, pas par une campagne visuelle.

## 14. Comparaisons des trois écrans

12.17 Figma df9e2958766d63aedcc7fa55ed01af080acb97e97aa3ab0dc6a57a7f296c2da5
Runtime local runtime-12.17.png SHA-256 ad1e5c63ad24db382cf52135e5443be0bb7bf7f3b05efcb281014540903923a5
Cette capture précède le dernier ajustement de texte du mandat. La géométrie des panneaux a été remesurée après cet ajustement et reste 607 / 733.

12.04e Figma 20cbdab88a72464c27aa81101331f05bb5c9da6ce2476f20768031c2cb265059
Runtime final runtime-12.04e-final.png SHA-256 59dd1eed90d85d08e4a7b6f4197c9fbd7e6aee2d76dafc3d3d47caddc682e94d
Build NoqpYc01OoyjGs-mdHWIz. H1 Exécution. Kicker Version 1. Situation, lien de suivi, trois lignes de restitution, carte Publication autorisée. Les grandes cartes Projet / Contrat / Version ne sont plus le contenu du panneau sélectionné.

12.21 Figma 356841e93870e357b4c1e5870134f497b43838f54f5f23c5ab9ca0e59a5e6fb5
Runtime runtime-12.21-final.png SHA-256 9bfc61a5bb2ea192d292972b1ca22fa2d3fcbd7ac3808eb8777f74349935a878
H1 Rapport de réalisation Cursor. Empreinte 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c visible. Texte brut présent. Les cellules de tableau n'affichent plus les balises code. Le panneau gauche reste stable. Les panneaux mesurés restent 607 / 733.

Ces PNG de runtime sont locaux. Ils ne sont pas dans Git et ne sont pas consultables par ChatGPT à distance. Les hashes et les mesures sont la preuve reproductible rapportée.

## 15. Matrice UX-01 à UX-09

- UX-01 : les deux chemins Oui du cycle précédent sont conservés. Non recliqués dans ce cycle.
- UX-02 : l'activité reste alimentée par les observations. Non rééprouvée en direct.
- UX-03 : les états restent distingués par la projection.
- UX-04 : ouvrir le suivi ne déclenche pas d'engagement. Vérifié par consultation.
- UX-05 : trois restitutions distinctes. Rapport, handoff et productions consultables selon l'accès. Rapport ouvert dans le navigateur.
- UX-06 : rapport original 4697 octets, empreinte inchangée, rendu sans réécriture. Balises de présentation corrigées à l'affichage seulement.
- UX-07 : traçabilité en disclosure clé / valeur.
- UX-08 : trois écrans confrontés aux PNG natifs. Conformité bornée aux mesures, revue Morris ouverte.
- UX-09 : services d'autorité non modifiés. Réserve de linéarisation hors verrou de claim conservée.

## 16. Matrice CV-01 à CV-10

- CV-01 : un seul h1 contextuel. Vérifié.
- CV-02 : registre synthétique. Vérifié par capture finale.
- CV-03 : panneaux 607 / 733, pas de débordement horizontal mesuré.
- CV-04 : hiérarchie 33 / 22 / 14 / 13 / 12 / 11 appliquée. Revue Morris ouverte.
- CV-05 : la fin n'utilise plus l'échec de 18:36. Instant terminal non établi, affiché après la prise en charge.
- CV-06 : rapport ouvert. Consultation Git des productions raccordée à l'API existante, non cliquée.
- CV-07 : traçabilité structurée, limites et clé complète à l'intérieur.
- CV-08 : retour au registre et au contrat présents. Retour Travail conserve l'identifiant de tentative dans l'URL. assign reste utilisé pour Travail et résultats.
- CV-09 : Durée non établie sur Chantiers360. Accepté.
- CV-10 : contrat extrait puis mesuré. Pas de F2 global.

## 17. CR-UX résiduels

- CR-UX-06 : l'en-tête et le panneau reçoivent les mêmes disponibilités et la même borne terminale. Les deux disent que les trois restitutions sont disponibles. Vérifié.
- CR-UX-07 et CR-UX-08 : inaccessible, non identifié et non collecté n'ouvrent pas la consultation. L'absence de currentAccess sur le rapport SDK ne retire pas la lecture du texte déjà persisté. Handoff et productions exigent authorized.
- CR-UX-09 : terminalBound ignore un échec antérieur à une reprise ou une prise en charge. Test unitaire ajouté.
- CR-UX-10 : le retour Travail ajoute attempt à l'URL. Le paramètre n'a pas été revérifié côté page Travail dans ce cycle.

## 18. CR-C5

CR-C5-01 à CR-C5-05 : services non modifiés. Les corrections précédentes restent dans f8ea24d5. Non-régression PostgreSQL non rejouée dans ce cycle. Le rapport original reste 4697 octets et l'empreinte 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c. parseStatus not_json. Une tentative unique.

La réserve de linéarisation reste : le verrou de claim contrôle le jeton, la génération, le bail actif et STOP. Le contrat, l'autorisation, la révocation et l'obsolescence restent contrôlés plus tôt dans le dispatch. Aucun pivot d'architecture.

## 19. Actions réalisées

Extraction Figma. Transposition de 12.17. Projection partagée. Chronologie terminale. Registre synthétique. Rapport en lecture seule. Rendu borné des libellés de liens. Consultation du rapport persisté. Wrap des actions du registre. Mesures navigateur. Cinq commits fast-forward. Rebuild et redémarrage DEV uniquement.

Aucune nouvelle réalisation LIVE. Aucun Agent.create ou Agent.send. Aucune mutation Git métier. Nora non déclenchée.

## 20. Fichiers créés

Aucun fichier produit. Les PNG d'oracle et ce pack restent hors Git produit.

## 21. Fichiers modifiés — diff complet

Base : f8ea24d5f77965c0dcb8c9e244265b69a7a46776
Cible : 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1
Commande : git diff --no-ext-diff --unified=3 f8ea24d5f77965c0dcb8c9e244265b69a7a46776..HEAD
SHA-256 du diff brut : 247349b8a82c0401d9188d5edffea2ac6179632dca1c0e0011a7ed3432a40a0e
Lignes : 981
git diff --check : OK

Le diff ci-dessous retire les espaces de fin de ligne pour la publication. La carte de restauration est donnée après le diff. Réinjecter ces espaces aux lignes relatives du diff restaure l'empreinte brute.

~~~~~DIFF
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index af04f2db..945692e0 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1698,3 +1698,6 @@ La lecture du manifeste commence au `workSha`. Le repli vers `handoffCommitSha`
 `commitProviderCall` refuse l'appel si le claim attendu n'est plus détenu ou si un STOP est déjà persisté. Cette vérification précède la reprise pré-effet. Le dispatch n'est pas rouvert pour la tentative réelle.

 La correction du 30 novembre ajoute le bail actif et la génération du claim à ce même point. Une omission de `sdkRunId` n'est plus traitée comme une absence déclarée. Le contrôle de dépôt du manifeste précède les références particulières.
+
+
+La transposition du 1er décembre calcule une seule projection pour l'en-tête et le panneau. L'horodatage terminal ignore un échec antérieur à la reprise lorsqu'aucune fin naturelle n'est observée.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index d7794cb1..33b08c24 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -855,3 +855,6 @@ Le rapport reçu de Cursor reste consultable tel quel. Studio peut l'interpréte
 Le Review Handoff, la note et le manifeste sont lus aux commits annoncés. Une pièce lisible et autorisée reste consultable même si une autre pièce est incomplète. Trois objets présents ne sont pas présentés comme trois restitutions conformes. Le suivi dédié est livré sur la branche produit. Après le Oui, la tentative exacte s'ouvre dans cette vue. Le registre Exécution y mène aussi. Les neuf situations sont des projections des faits déjà persistés. La revue visuelle sur DEV reste celle de Morris.

 La correction suivante aligne l'en-tête, le registre et les trois consultations sur les maquettes lues. Elle ne déclare pas la conformité visuelle.
+
+
+La transposition du 1er décembre reprend la hiérarchie native de la frame terminée, du registre et du rapport. Elle ne déclare pas la conformité visuelle.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 720e3531..41e0783a 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -217,3 +217,8 @@ Le Pilote dispose d'une vue de suivi pour la tentative exacte. Elle distingue tr
 ## 18. Correction du parcours du 30 novembre 2026

 Le suivi corrige l'en-tête unique, le registre synthétique, la chronologie, les actions séparées des trois restitutions et la durée bornée au run. Le Oui depuis Travail ouvre la même tentative. Le bail et la génération du claim sont vérifiés au point d'engagement. La revue visuelle Morris reste ouverte. La conformité ML5 n'est pas déclarée.
+
+
+## 19. Transposition mesurée du 1er décembre 2026
+
+La composition du suivi, du registre et du rapport est contrôlée contre les frames natives. La revue visuelle Morris reste ouverte. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 5072b7a8..83a5a39a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-FIGMA-TRANSPOSITION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — transposition mesurée du parcours de réalisation
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `f8ea24d5f77965c0dcb8c9e244265b69a7a46776`
+- **commit**: `fix(next): complete measured realization UX convergence` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Aucun nouvel engagement SDK. RECETTE inchangée.
+- **scope**: la composition de 12.17 est transposée sur la surface unique. L'en-tête et le panneau partagent la même projection. La fin du run n'utilise plus un échec antérieur à la reprise. Le registre, le rapport et les productions suivent les frames 12.04e et 12.21.
+- **reserves**: la revue visuelle Morris reste à faire. La comparaison F2 est bornée aux rectangles mesurés. Le lot 2 n'est pas clos. LOT 3 et LOT 4 ne sont pas ouverts.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-REALIZATION-UX-CORRECTION

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 7afea62f..77f328a1 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -301,3 +301,7 @@ Une seule surface remplace le registre lorsque le Pilote ouvre le suivi. Elle pr

 L'en-tête de la surface Exécution devient celui de la situation suivie. Le registre conserve l'arborescence et une synthèse, puis ouvre le même suivi. Le Oui depuis Travail pose `suivi=1` sur la tentative autorisée. Quitter le suivi retire ce paramètre. La durée utilise la prise en charge et l'horodatage terminal, pas `updatedAt`. Un blocage n'est actuel que s'il n'est pas suivi d'une activité, d'une prise en charge ou d'une fin. Les trois restitutions ont chacune leur consultation. `commitProviderCall` exige en plus un bail actif et la génération du claim détenu. Une clé JSON identique échappée, ou une clé d'identité dupliquée dans un objet imbriqué, est refusée. L'absence motivée de `sdkRunId` reste distincte de son omission.

+## Transposition mesurée — 1er décembre 2026
+
+La même projection alimente l'en-tête et le panneau. Le titre de mission, le badge, la situation, le mandat et le rappel suivent la hiérarchie de la frame terminée. L'activité est un conteneur à trois colonnes. Chaque restitution sépare le libellé et la description, de l'état et de l'action. La fin affichée ignore un échec survenu avant une reprise ultérieure lorsque aucun horodatage de fin naturelle n'existe. Le registre ne reprend plus les trois cartes Projet, Contrat et Version. Les productions distinguent les fichiers Git, le manifeste et la référence native SDK. La lecture d'un fichier utilise le dépôt lié et le commit collecté.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index add7ca31..35b5ff6e 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -760,3 +760,5 @@ Morris a accepté, pour la qualification bornée de Chantiers360, que le compte
 | Barrière STOP de reprise | DETERMINISTIC PROVEN | claim détenu et STOP avant l'appel | La tentative réelle n'est pas relancée |
 | Bail et génération du claim | DETERMINISTIC PROVEN | `isClaimActive` et génération au point d'engagement | La tentative réelle n'est pas relancée |
 | Parcours de suivi corrigé | DETERMINISTIC PROVEN plus navigateur terminal | en-tête unique, registre synthétique, trois consultations | Revue visuelle Morris ouverte |
+
+| Transposition mesurée du suivi | DETERMINISTIC PROVEN plus comparaison navigateur | une projection, chronologie après reprise, trois écrans confrontés | Revue visuelle Morris ouverte |
diff --git a/projects/sfia-studio-next/web/src/components/SafeMarkdown.tsx b/projects/sfia-studio-next/web/src/components/SafeMarkdown.tsx
index b8c4d3ea..1f16e80f 100644
--- a/projects/sfia-studio-next/web/src/components/SafeMarkdown.tsx
+++ b/projects/sfia-studio-next/web/src/components/SafeMarkdown.tsx
@@ -21,13 +21,14 @@ function safeHref(href: string): string | null {

 function inlineFormat(text: string): string {
   let s = escapeHtml(text);
+  s = s.replace(/&lt;code&gt;([\s\S]*?)&lt;\/code&gt;/g, "<code>$1</code>");
   s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
   s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
   s = s.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");
   s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) => {
     const h = safeHref(String(href));
-    if (!h) return escapeHtml(String(label));
-    return `<a href="${escapeHtml(h)}" rel="noopener noreferrer" target="_blank">${escapeHtml(String(label))}</a>`;
+    if (!h) return String(label);
+    return `<a href="${escapeHtml(h)}" rel="noopener noreferrer" target="_blank">${String(label)}</a>`;
   });
   return s;
 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 54ad0ab1..347f2f06 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -9,7 +9,8 @@
 import { useCallback, useEffect, useRef, useState } from "react";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { RealizationFollowup } from "./RealizationFollowup";
-import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
+import { projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
+import type { FollowupProduction } from "./RealizationFollowup";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
 import {
   attemptActivityLabel,
@@ -236,6 +237,7 @@ export function CursorRealizationSurface(props: {
   const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(null);
   const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
   const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
+  const [productionReading, setProductionReading] = useState<string | null>(null);
   const dismissedFollowupRef = useRef<string | null>(null);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
@@ -904,6 +906,8 @@ export function CursorRealizationSurface(props: {
       onSurfaceHero?.(null);
       return;
     }
+    const heroTriple = followedAttempt.live.tripleRestitution;
+    const heroObservations = followedAttempt.live.observations ?? [];
     const projected = projectRealizationFollowup({
       status: followedAttempt.status,
       terminalStatus: followedAttempt.live.terminalStatus,
@@ -913,6 +917,15 @@ export function CursorRealizationSurface(props: {
       sendRequestedAt: followedAttempt.live.sendRequestedAt,
       observationState: followedAttempt.live.observationState,
       preEffectResume: preEffectResumeOpen(followedAttempt),
+      sdkAvailability: heroTriple?.sdk.availability,
+      handoffAvailability: heroTriple?.handoff.availability,
+      productionsAvailability: heroTriple?.productions.availability,
+      observations: heroObservations,
+      terminalObservedAt: terminalBound({
+        observations: heroObservations,
+        terminalStatus: followedAttempt.live.terminalStatus,
+        status: followedAttempt.status,
+      }),
     });
     onSurfaceHero?.({
       kicker: "ESPACE PROJET / SUIVI DE LA RÉALISATION",
@@ -961,7 +974,7 @@ export function CursorRealizationSurface(props: {
             sendRequestedAt: followedAttempt.live.sendRequestedAt,
             ackReceivedAt: followedAttempt.live.ackReceivedAt,
             runObservedAt: followedAttempt.live.runObservedAt,
-            terminalObservedAt: observations.find((item) => item.kind === "natural_end" || item.kind === "failure" || item.kind === "stop_confirmed")?.observedAt ?? null,
+            terminalObservedAt: terminalBound({ observations, terminalStatus: followedAttempt.live.terminalStatus, status: followedAttempt.status }),
             stopRequestedAt: followedAttempt.live.stopRequestedAt,
             stopObservedAt: followedAttempt.live.stopObservedAt,
             terminalStatus: followedAttempt.live.terminalStatus,
@@ -989,7 +1002,7 @@ export function CursorRealizationSurface(props: {
               availability: restitutionAvailabilityLabel(triple?.sdk.availability),
               detail: triple?.sdk.reason ?? null,
               currentAccess: triple?.sdk.currentAccess,
-              consultable: Boolean(followedAttempt.live.sdkOriginalReport?.originalText) && triple?.sdk.currentAccess !== "inaccessible",
+              consultable: Boolean(followedAttempt.live.sdkOriginalReport?.originalText) && triple?.sdk.currentAccess !== "inaccessible" && triple?.sdk.currentAccess !== "unidentified" && triple?.sdk.currentAccess !== "not_collected",
             },
             {
               key: "handoff",
@@ -998,7 +1011,7 @@ export function CursorRealizationSurface(props: {
               availability: restitutionAvailabilityLabel(triple?.handoff.availability),
               detail: triple?.handoff.path ?? null,
               currentAccess: triple?.handoff.currentAccess,
-              consultable: Boolean(triple?.handoffMarkdown) && triple?.handoff.currentAccess !== "inaccessible",
+              consultable: Boolean(triple?.handoffMarkdown) && triple?.handoff.currentAccess === "authorized",
             },
             {
               key: "productions",
@@ -1007,14 +1020,20 @@ export function CursorRealizationSurface(props: {
               availability: restitutionAvailabilityLabel(triple?.productions.availability),
               detail: triple?.productions.commitSha ? triple.productions.commitSha.slice(0, 12) : null,
               currentAccess: triple?.productions.currentAccess === "authorized" || triple?.productions.currentAccess === "inaccessible" || triple?.productions.currentAccess === "unidentified" || triple?.productions.currentAccess === "not_collected" ? triple.productions.currentAccess : null,
-              consultable: Boolean(triple?.productions.commitSha) && triple?.productions.currentAccess !== "inaccessible",
+              consultable: Boolean(triple?.productions.commitSha) && triple?.productions.currentAccess === "authorized",
             },
           ]}
           reportText={followedAttempt.live.sdkOriginalReport?.originalText ?? null}
           reportReceivedAt={followedAttempt.live.sdkOriginalReport?.receivedAt ?? null}
           reportFingerprint={followedAttempt.live.sdkOriginalReport?.contentFingerprint ?? null}
           handoffText={triple?.handoffMarkdown ?? null}
-          productionLines={(triple?.productionRefs ?? []).map((item) => `${item.path} · ${item.commitSha ?? "sans commit"} · ${restitutionAvailabilityLabel(item.availability)}`)}
+          productions={(triple?.productionRefs ?? []).map((item) => ({
+            path: item.path,
+            commitSha: item.commitSha,
+            availability: restitutionAvailabilityLabel(item.availability),
+            reason: item.reason ?? null,
+            currentAccess: item.currentAccess === "authorized" || item.currentAccess === "inaccessible" || item.currentAccess === "unidentified" || item.currentAccess === "not_collected" ? item.currentAccess : null,
+          }))}
           interpretation={triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null}
           technical={{
             attemptId: followedAttempt.attemptId,
@@ -1027,7 +1046,25 @@ export function CursorRealizationSurface(props: {
           }}
           busy={busy}
           panel={followPanel}
+          productionReading={productionReading}
           onPanel={setFollowPanel}
+          onReadProduction={(item: FollowupProduction) => {
+            void (async () => {
+              if (!item.commitSha) return;
+              setProductionReading("Lecture du fichier au commit immuable.");
+              const linksResponse = await fetch(`/api/projects/${props.projectId}/git/links`);
+              const linksBody = await linksResponse.json().catch(() => ({})) as { links?: Array<{ repositoryId?: string; fullName?: string }> };
+              const link = (linksBody.links ?? []).find((candidate) => candidate.fullName === repository);
+              if (!linksResponse.ok || !link?.repositoryId) {
+                setProductionReading(`Référence conservée : ${item.path} @ ${item.commitSha}. Aucun dépôt lié ne permet la lecture.`);
+                return;
+              }
+              const query = new URLSearchParams({ repositoryId: link.repositoryId, path: item.path, ref: item.commitSha });
+              const fileResponse = await fetch(`/api/projects/${props.projectId}/git/file?${query.toString()}`);
+              const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string; message?: string };
+              setProductionReading(fileResponse.ok && fileBody.content ? fileBody.content : `Lecture refusée pour ${item.path} @ ${item.commitSha}.`);
+            })();
+          }}
           onAction={(action: FollowupAction) => {
             if (action === "stop") void requestStop(followedAttempt.attemptId);
             if (action === "reconcile") void reconcileAttempt(followedAttempt.attemptId);
@@ -1044,7 +1081,7 @@ export function CursorRealizationSurface(props: {
             setInspection(true);
           }}
           onWork={() => {
-            window.location.assign(`/projects/${props.projectId}?surface=travail`);
+            window.location.assign(`/projects/${props.projectId}?surface=travail&attempt=${followedAttempt.attemptId}`);
           }}
           onRegistry={() => {
             dismissedFollowupRef.current = followedAttempt.attemptId;
@@ -1665,47 +1702,14 @@ export function CursorRealizationSurface(props: {
               </>
             ) : focusAttempt ? (
               <>
-                <div className="fig-exec-detail-head">
-                  <p className="fig-cv-kicker">Réalisation</p>
-                  <span
-                    className={
-                      focusAttempt.status === "COMPLETED"
-                        ? "fig-tag fig-tag-ok"
-                        : focusAttempt.status === "FAILED" || focusAttempt.status === "AMBIGUOUS"
-                          ? "fig-tag fig-tag-warn"
-                          : "fig-tag"
-                    }
-                  >
-                    {attemptStatusLabel(focusAttempt.status)}
-                  </span>
-                </div>
-                <h3 className="fig-cv-title">
+                <p className="fig-followup-kicker">Version {focusAttempt.plan.contractVersion}</p>
+                <h3 className="fig-followup-mission">
                   {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.title ?? focusAttempt.plan.contractKey}
                 </h3>
-                <p className="fig-cv-meta">
-                  Une intervention conserve un contrat, ses versions et ses tentatives.
-                  {focusAttempt.status === "AMBIGUOUS"
-                    ? " · état à réconcilier (UNKNOWN ≠ échec certain)"
-                    : ""}
+                <p className="fig-followup-observed">
+                  {attemptStatusLabel(focusAttempt.status)}
+                  {focusAttempt.plan.effectProviderMode ? ` · ${focusAttempt.plan.effectProviderMode}` : ""}
                 </p>
-                <div className="fig-exec-detail-grid fig-exec-detail-grid--3">
-                  <div className="fig-exec-detail-card">
-                    <p className="fig-exec-detail-card-label">PROJET</p>
-                    <p className="fig-exec-detail-card-value">
-                      {props.projectName?.trim() || props.projectId}
-                    </p>
-                  </div>
-                  <div className="fig-exec-detail-card">
-                    <p className="fig-exec-detail-card-label">CONTRAT</p>
-                    <p className="fig-exec-detail-card-value">{focusAttempt.plan.contractKey}</p>
-                  </div>
-                  <div className="fig-exec-detail-card">
-                    <p className="fig-exec-detail-card-label">VERSION</p>
-                    <p className="fig-exec-detail-card-value">
-                      Version {focusAttempt.plan.contractVersion}
-                    </p>
-                  </div>
-                </div>
                 <section className="fig-exec-situation" data-testid="execution-situation" data-situation="attempt">
                   <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
                   <p className="fig-cv-meta">
@@ -1775,12 +1779,7 @@ export function CursorRealizationSurface(props: {
                 focusAttempt.status === "AMBIGUOUS" ||
                 focusAttempt.live.lastActivitySummary ? (
                   <div className="fig-exec-live-panel" data-testid="ml5-live-panel">
-                    <p className="fig-cv-kicker">
-                      Activité observée
-                    </p>
-                    <h4 className="fig-cv-title" style={{ fontSize: 16 }}>
-                      Ce qui a été constaté
-                    </h4>
+                    <p className="fig-followup-kicker">Restitution de la tentative</p>
                     <p className="fig-cv-meta" data-testid="attempt-situation">
                       {attemptSituation({
                         status: focusAttempt.status,
@@ -1805,7 +1804,7 @@ export function CursorRealizationSurface(props: {
                         Reprendre la réalisation
                       </button>
                     ) : null}
-                    <ul className="fig-exec-live-events">
+                    <ul className="fig-followup-files">
                       <li data-testid="restitution-sdk">
                         Rapport SDK · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}
                         {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.sdk.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.sdk.currentAccess)}` : ""}
@@ -1825,6 +1824,16 @@ export function CursorRealizationSurface(props: {
                         {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess)}` : ""}
                       </li>
                     </ul>
+                    <section className="fig-followup-card">
+                      <h4>Publication autorisée</h4>
+                      <p>
+                        {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.gitScope?.repositoryFullName ?? "Dépôt non établi"}
+                        {" · "}
+                        {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.gitScope?.workBranch ?? "branche non établie"}
+                        {" · base "}
+                        {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.gitScope?.baseSha?.slice(0, 12) ?? "non établie"}
+                      </p>
+                    </section>
                     <button
                       type="button"
                       className="btn secondary"
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index f59f0ed5..597fcbfe 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -21,6 +21,14 @@ export type FollowupRestitution = {
   consultable: boolean;
 };

+export type FollowupProduction = {
+  path: string;
+  commitSha: string | null;
+  availability: string;
+  reason?: string | null;
+  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
+};
+
 type Props = {
   projectName: string;
   interventionTitle: string | null;
@@ -41,7 +49,7 @@ type Props = {
   reportReceivedAt: string | null;
   reportFingerprint: string | null;
   handoffText: string | null;
-  productionLines: string[];
+  productions: FollowupProduction[];
   interpretation: string | null;
   technical: {
     attemptId: string;
@@ -54,7 +62,9 @@ type Props = {
   };
   busy: boolean;
   panel: "activity" | "report" | "handoff" | "productions";
+  productionReading: string | null;
   onPanel: (panel: "activity" | "report" | "handoff" | "productions") => void;
+  onReadProduction: (item: FollowupProduction) => void;
   onAction: (action: FollowupAction) => void;
   onContract: () => void;
   onWork: () => void;
@@ -65,79 +75,96 @@ type Props = {
 function accessLabel(item: FollowupRestitution): string {
   if (item.currentAccess === "inaccessible") return "Accès retiré";
   if (item.currentAccess === "unidentified") return "Non identifié";
+  if (item.currentAccess === "not_collected") return "Non collecté";
   return item.availability;
 }

+function shortRef(value: string | null, empty: string): string {
+  if (!value) return empty;
+  return value.length > 12 ? value.slice(0, 12) : value;
+}
+
 export function RealizationFollowup(props: Props) {
   const view = projectRealizationFollowup(props.source);
   const duration = realizationDuration(props.source);
   const events = projectFollowupEvents(props.source);
-  const identity = [props.interventionTitle, props.contractKey, `version ${props.contractVersion}`]
-    .filter(Boolean)
-    .join(" / ");
+  const notable = [...events].reverse().find((item) => item.summary.startsWith("Fin du run") || item.summary.startsWith("Échec du run")) ?? events.at(-1) ?? null;
+  const sameRepository = props.authorizedRepository && props.repository && props.authorizedRepository === props.repository;
+  const repositoryLine = sameRepository
+    ? props.repository
+    : `Autorisé ${props.authorizedRepository ?? "non établi"} · observé ${props.repository ?? "non observé"}`;
+  const gitFiles = props.productions.filter((item) => item.reason !== "SDK_NATIVE_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
+  const nativeRefs = props.productions.filter((item) => item.reason === "SDK_NATIVE_REFERENCE");
+  const manifestRefs = props.productions.filter((item) => item.reason === "MANIFEST_SELF_REFERENCE" || item.reason === "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
   return (
     <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
       <div className="fig-followup">
         <article className="fig-followup-panel" data-testid="followup-identity">
-          <p className="fig-cv-kicker">{identity}</p>
-          <h3>{props.contractTitle}</h3>
-          <p>
+          <p className="fig-followup-kicker">Version {props.contractVersion}</p>
+          <h3 className="fig-followup-mission">{props.contractTitle}</h3>
+          <p className="fig-followup-badge-row">
             <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
           </p>
-          <p className="fig-cv-meta">
+          <p className="fig-followup-meta">
             {props.modeLabel}
-            {duration ? ` · Durée observée : ${duration}` : " · Durée non établie"}
+            {duration ? `  /  Durée : ${duration}` : "  /  Durée non établie"}
           </p>
+          <div className="fig-followup-rule" />
           <section className="fig-followup-card" data-testid="followup-situation">
             <h4>{view.headline}</h4>
             <p>{view.situation}</p>
+            {notable ? (
+              <p className="fig-followup-observed">
+                {notable.source} · {formatFollowupTime(notable.at)}
+              </p>
+            ) : null}
           </section>
+          <p className="fig-followup-kicker">Mandat et corrélation</p>
           <section className="fig-followup-card">
-            <p className="fig-cv-kicker">Mandat et corrélation</p>
-            <p>{props.projectName}</p>
+            <p className="fig-followup-mandate-title">{props.projectName}{props.interventionTitle ? `  /  ${props.interventionTitle}` : ""}</p>
             <p>{props.contractTitle} · version {props.contractVersion}</p>
-            <p>Dépôt autorisé : {props.authorizedRepository ?? "non établi"}</p>
-            <p>Dépôt observé : {props.repository ?? "aucune référence observée"}</p>
-            <p>Branche autorisée : {props.branch ?? "non établie"}</p>
-            <p>Base autorisée : {props.baseSha ? props.baseSha.slice(0, 12) : "non établie"}</p>
-            <p>Référence de travail : {props.workSha ? props.workSha.slice(0, 12) : "non observée"}</p>
+            <p className="fig-followup-meta">{repositoryLine} · {props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
+            <p className="fig-followup-limit">{props.source.limits?.length ? "Restrictions enregistrées, détail dans la traçabilité" : "Limites de publication non établies"}</p>
           </section>
           <section className="fig-followup-card" data-testid="followup-reminder">
-            <p className="fig-cv-kicker">À retenir</p>
-            <p>{view.reminder}</p>
-            <p>{view.availableCount}/3 disponibles. La disponibilité ne vaut pas conformité.</p>
+            <h4>À retenir</h4>
+            <p>{view.reminder}{props.interpretation ? ` ${props.interpretation}.` : ""}</p>
           </section>
           <div className="fig-followup-actions">
             <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
             <button type="button" className="fig-followup-button" onClick={props.onWork}>Retour au travail</button>
-            <button type="button" className="fig-followup-button" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
           </div>
+          <button type="button" className="fig-followup-quiet" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
         </article>
         <article className="fig-followup-panel">
           {props.panel === "report" ? (
             <div data-testid="followup-report">
-              <h3>Rapport original</h3>
-              <p className="fig-cv-meta">
-                {props.reportReceivedAt ? `Reçu le ${formatFollowupTime(props.reportReceivedAt)}` : "Date de réception non établie"}
+              <p className="fig-followup-kicker">Rapport SDK · {props.contractKey} · version {props.contractVersion}</p>
+              <h3 className="fig-followup-mission">Rapport original</h3>
+              <p className="fig-followup-observed">
+                {props.reportReceivedAt ? `Reçu à ${formatFollowupTime(props.reportReceivedAt)}` : "Date de réception non établie"}
                 {" · provenance SDK · lecture seule"}
               </p>
-              {props.interpretation ? <p>Réserve de format : {props.interpretation}. Le texte ci-dessous reste le texte reçu.</p> : null}
-              {props.reportFingerprint ? <p className="fig-cv-meta">Empreinte {props.reportFingerprint}</p> : null}
-              <div className="fig-followup-report">
+              {props.interpretation ? <p className="fig-followup-limit">Réserve de format : {props.interpretation}. Le texte ci-dessous reste le texte reçu.</p> : null}
+              {props.reportFingerprint ? <p className="fig-followup-meta">Empreinte {props.reportFingerprint}</p> : null}
+              <div className="fig-followup-reader">
                 {props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original est indisponible.</p>}
               </div>
               <details>
                 <summary>Texte original brut</summary>
                 <pre className="fig-followup-raw">{props.reportText ?? ""}</pre>
               </details>
+              <button type="button" className="fig-followup-quiet" onClick={() => props.onPanel("handoff")}>Ouvrir le Review Handoff Git</button>
+              <button type="button" className="fig-followup-quiet" onClick={() => props.onPanel("productions")}>Consulter les productions</button>
               <button type="button" className="fig-followup-button" data-testid="followup-report-back" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
             </div>
           ) : null}
           {props.panel === "handoff" ? (
             <div data-testid="followup-handoff">
-              <h3>Review Handoff</h3>
-              <p className="fig-cv-meta">Commit {props.handoffSha ?? "non établi"}</p>
-              <div className="fig-followup-report">
+              <p className="fig-followup-kicker">Review Handoff · commit immuable</p>
+              <h3 className="fig-followup-mission">Review Handoff</h3>
+              <p className="fig-followup-meta">Commit {props.handoffSha ?? "non établi"}</p>
+              <div className="fig-followup-reader">
                 {props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff collecté est indisponible.</p>}
               </div>
               <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
@@ -145,20 +172,43 @@ export function RealizationFollowup(props: Props) {
           ) : null}
           {props.panel === "productions" ? (
             <div data-testid="followup-productions">
-              <h3>Productions Git</h3>
-              <p className="fig-cv-meta">Référence de travail {props.workSha ?? "non observée"}</p>
-              <ul>
-                {props.productionLines.length === 0 ? <li>Aucune production identifiée.</li> : props.productionLines.map((line) => <li key={line}>{line}</li>)}
+              <p className="fig-followup-kicker">Productions · commit immuable</p>
+              <h3 className="fig-followup-mission">Productions Git</h3>
+              <p className="fig-followup-meta">Référence de travail {props.workSha ?? "non observée"}</p>
+              <h4>Fichiers Git produits</h4>
+              <ul className="fig-followup-files">
+                {gitFiles.length === 0 ? <li>Aucun fichier Git produit identifié.</li> : gitFiles.map((item) => (
+                  <li key={`${item.path}-${item.commitSha ?? "none"}`}>
+                    <span>{item.path}</span>
+                    <span>{shortRef(item.commitSha, "sans commit")} · {item.currentAccess === "inaccessible" ? "Accès retiré" : item.availability}</span>
+                    {item.commitSha && item.currentAccess === "authorized" ? (
+                      <button type="button" className="fig-followup-quiet" onClick={() => props.onReadProduction(item)}>Consulter</button>
+                    ) : null}
+                  </li>
+                ))}
+              </ul>
+              <h4>Manifeste de collecte</h4>
+              <ul className="fig-followup-files">
+                {manifestRefs.length === 0 ? <li>Manifeste non distingué dans les références collectées.</li> : manifestRefs.map((item) => (
+                  <li key={item.path}><span>{item.path}</span><span>{item.reason}</span></li>
+                ))}
               </ul>
+              <h4>Référence native au rapport SDK</h4>
+              <ul className="fig-followup-files">
+                {nativeRefs.length === 0 ? <li>Aucune référence native distincte des fichiers Git.</li> : nativeRefs.map((item) => (
+                  <li key={item.path}><span>{item.path}</span><span>Référence native, pas un fichier Git produit</span></li>
+                ))}
+              </ul>
+              {props.productionReading ? <pre className="fig-followup-raw">{props.productionReading}</pre> : null}
               <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
             </div>
           ) : null}
           {props.panel === "activity" ? (
             <div>
-              <p className="fig-cv-kicker">Observations</p>
-              <h3>Activité de la réalisation</h3>
-              <p className="fig-cv-meta">Derniers événements significatifs. Provenance explicite.</p>
-              <div data-testid="followup-events">
+              <p className="fig-followup-kicker">Tentative / observations Cursor</p>
+              <h3 className="fig-followup-mission">Activité de la réalisation</h3>
+              <p className="fig-followup-meta">Derniers événements significatifs · provenance explicite</p>
+              <div className="fig-followup-activity" data-testid="followup-events">
                 {events.length === 0 ? <p>Aucune observation enregistrée.</p> : events.map((event, index) => (
                   <p className="fig-followup-event" key={`${event.at ?? "none"}-${index}`}>
                     <span>{formatFollowupTime(event.at)}</span>
@@ -167,53 +217,64 @@ export function RealizationFollowup(props: Props) {
                   </p>
                 ))}
               </div>
-              <p className="fig-cv-kicker">Restitution de la tentative</p>
+              <p className="fig-followup-kicker">Restitution de la tentative</p>
+              <p className="fig-followup-meta">Trois éléments distincts · disponibilité, pas conformité</p>
               <ul className="fig-followup-restitutions" data-testid="followup-restitutions">
                 {props.restitutions.map((item) => (
                   <li key={item.key}>
-                    <strong>{item.label}</strong>
-                    <span>{item.description}</span>
-                    <span data-testid={`followup-restitution-${item.key}`}>{accessLabel(item)}</span>
-                    <button
-                      type="button"
-                      className="fig-followup-link"
-                      disabled={!item.consultable || props.busy}
-                      onClick={() => props.onPanel(item.key === "report" ? "report" : item.key)}
-                    >
-                      {item.key === "report" ? "Consulter le rapport" : item.key === "handoff" ? "Ouvrir le handoff" : "Consulter les productions"}
-                    </button>
+                    <span className="fig-followup-restitution-copy">
+                      <strong>{item.label}</strong>
+                      <span>{item.description}</span>
+                    </span>
+                    <span className="fig-followup-restitution-access">
+                      <span data-testid={`followup-restitution-${item.key}`}>{accessLabel(item)}</span>
+                      <button
+                        type="button"
+                        className="fig-followup-quiet"
+                        disabled={!item.consultable || props.busy}
+                        onClick={() => props.onPanel(item.key === "report" ? "report" : item.key)}
+                      >
+                        {item.key === "report" ? "Consulter le rapport" : item.key === "handoff" ? "Ouvrir le handoff" : "Consulter les productions"}
+                      </button>
+                    </span>
                   </li>
                 ))}
               </ul>
-              <div className="fig-followup-toolbar">
+              <div className="fig-followup-trace-row">
                 <details data-testid="followup-trace">
                   <summary>Traçabilité technique</summary>
                   <dl>
-                    <div><dt>Tentative</dt><dd>{props.technical.attemptId}</dd></div>
-                    <div><dt>Décision</dt><dd>{props.technical.decisionId ?? "non établie"}</dd></div>
-                    <div><dt>Agent</dt><dd>{props.technical.agentId ?? "non observé"}</dd></div>
-                    <div><dt>Run</dt><dd>{props.technical.runId ?? "non observé"}</dd></div>
-                    <div><dt>Empreinte du contrat</dt><dd>{props.technical.contractFingerprint ?? "non établie"}</dd></div>
-                    <div><dt>Empreinte de transmission</dt><dd>{props.technical.transmissionFingerprint ?? "non établie"}</dd></div>
-                    <div><dt>Empreinte du rapport</dt><dd>{props.technical.fingerprint ?? "non établie"}</dd></div>
-                    <div><dt>Commit du handoff</dt><dd>{props.handoffSha ?? "non établi"}</dd></div>
+                    <div><dt>Tentative</dt><dd><code>{props.technical.attemptId}</code></dd></div>
+                    <div><dt>Décision</dt><dd><code>{props.technical.decisionId ?? "non établie"}</code></dd></div>
+                    <div><dt>Agent</dt><dd><code>{props.technical.agentId ?? "non observé"}</code></dd></div>
+                    <div><dt>Run</dt><dd><code>{props.technical.runId ?? "non observé"}</code></dd></div>
+                    <div><dt>Empreinte du contrat</dt><dd><code>{props.technical.contractFingerprint ?? "non établie"}</code></dd></div>
+                    <div><dt>Empreinte de transmission</dt><dd><code>{props.technical.transmissionFingerprint ?? "non établie"}</code></dd></div>
+                    <div><dt>Empreinte du rapport</dt><dd><code>{props.technical.fingerprint ?? "non établie"}</code></dd></div>
+                    <div><dt>Commit du handoff</dt><dd><code>{props.handoffSha ?? "non établi"}</code></dd></div>
+                    <div><dt>Référence du contrat</dt><dd><code>{props.contractKey}</code></dd></div>
+                    <div><dt>Limites</dt><dd>{props.source.limits?.join(" · ") || "non établies"}</dd></div>
                     <div><dt>Réserves</dt><dd>{view.reserves.join(" · ") || "aucune réserve enregistrée"}</dd></div>
                   </dl>
                 </details>
-                <div className="fig-followup-actions">
-                  {view.action === "stop" ? (
-                    <button type="button" className="fig-followup-button" data-testid="followup-action-stop" disabled={props.busy} onClick={() => props.onAction("stop")}>Demander STOP</button>
-                  ) : null}
-                  {view.action === "reconcile" ? (
-                    <button type="button" className="fig-followup-button" data-testid="followup-action-reconcile" disabled={props.busy} onClick={() => props.onAction("reconcile")}>Réconcilier</button>
-                  ) : null}
-                  {view.action === "resume" ? (
-                    <button type="button" className="fig-followup-button" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
-                  ) : null}
-                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
-                  <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
-                </div>
               </div>
+              <div className="fig-followup-actions">
+                {view.action === "stop" ? (
+                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-stop" disabled={props.busy} onClick={() => props.onAction("stop")}>Demander STOP</button>
+                ) : null}
+                {view.action === "reconcile" ? (
+                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-reconcile" disabled={props.busy} onClick={() => props.onAction("reconcile")}>Réconcilier</button>
+                ) : null}
+                {view.action === "resume" ? (
+                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
+                ) : null}
+                {view.action === "report" ? (
+                  <button type="button" className="fig-followup-button fig-followup-button-accent" onClick={() => props.onPanel("report")}>Consulter le rapport</button>
+                ) : null}
+                <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
+                <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
+              </div>
+              <p className="fig-followup-observed">{view.availableCount}/3 disponibles. La conformité reste à qualifier.</p>
             </div>
           ) : null}
         </article>
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index 9da0252c..f85a1aea 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -178,7 +178,7 @@ export function projectRealizationFollowup(input: FollowupSource): RealizationFo
     return view({
       kind: complete ? "finished_available" : "finished_partial",
       badge: complete ? "Terminée" : "Retour partiel",
-      title: complete ? "Réalisation terminée" : "Réalisation terminée",
+      title: complete ? "Réalisation terminée" : "Réalisation terminée avec retour partiel",
       description: complete
         ? "La fin est observée et les trois éléments sont accessibles. La conformité reste à qualifier."
         : "La fin est observée. Une ou plusieurs restitutions manquent encore.",
@@ -292,6 +292,28 @@ export function observedDuration(start: string | null | undefined, end: string |
   return `${minutes} min`;
 }

+/**
+ * Timestamp of the terminal fact of the observed run.
+ * A refusal or failure recorded before a later takeover is not that end.
+ */
+export function terminalBound(input: Pick<FollowupSource, "observations" | "terminalStatus" | "status">): string | null {
+  const observations = input.observations ?? [];
+  let resumeAt = -1;
+  observations.forEach((item, index) => {
+    if (item.kind === "takeover" || item.kind === "resume") resumeAt = index;
+  });
+  const scoped = observations.slice(resumeAt + 1);
+  const finishedNow = input.terminalStatus === "finished" || input.status === "COMPLETED";
+  if (finishedNow) return scoped.find((item) => item.kind === "natural_end")?.observedAt ?? null;
+  if (input.terminalStatus === "error" || input.status === "FAILED") {
+    return [...scoped].reverse().find((item) => item.kind === "failure")?.observedAt ?? null;
+  }
+  if (input.terminalStatus === "cancelled") {
+    return scoped.find((item) => item.kind === "stop_confirmed")?.observedAt ?? null;
+  }
+  return null;
+}
+
 /** Duration of the observed run. A later collection must not move the end. */
 export function realizationDuration(input: FollowupSource): string | null {
   const start = input.runObservedAt ?? input.ackReceivedAt ?? null;
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index c998f718..0103d033 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7077,6 +7077,13 @@
   margin: 12px 0;
   flex-wrap: wrap;
 }
+.fig-exec-situation .fig-exec-filters {
+  width: 100%;
+  min-width: 0;
+}
+.fig-exec-situation .fig-exec-filters .btn {
+  white-space: normal;
+}
 .fig-exec-filter {
   font-size: 11px;
   padding: 6px 10px;
@@ -7493,17 +7500,28 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-top: 1px solid #272e49;
 }

+.project-ml5-realization-stage .fig-hero-title {
+  font-size: 33px;
+  font-weight: 700;
+  letter-spacing: 0;
+  line-height: 1.15;
+}
+.project-ml5-realization-stage .fig-kicker {
+  color: #7477ed;
+  font-size: 11px;
+  font-weight: 600;
+}
+.project-ml5-realization-stage .fig-hero-sub {
+  margin-top: 8px;
+  color: #a3b0c7;
+  font-size: 13px;
+  line-height: 1.4;
+}
 .fig-followup-screen {
   display: flex;
   flex-direction: column;
-  gap: 18px;
   min-width: 0;
 }
-.fig-followup-head h2 {
-  margin: 4px 0;
-  font-size: 32px;
-  line-height: 40px;
-}
 .fig-followup {
   display: grid;
   grid-template-columns: minmax(280px, 607fr) minmax(320px, 733fr);
@@ -7516,103 +7534,157 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   min-width: 0;
   min-height: 0;
   overflow: auto;
-  padding: 16px 18px;
+  padding: 23px;
   border: 1px solid #2b3850;
-  border-radius: 16px;
-  background: #151c2c;
+  border-radius: 10px;
+  background: #151d2c;
+}
+.fig-followup-kicker {
+  margin: 18px 0 0;
+  color: #7477ed;
+  font-size: 11px;
+  font-weight: 600;
+  letter-spacing: 0.02em;
+  text-transform: uppercase;
+}
+.fig-followup-panel > .fig-followup-kicker:first-child,
+.fig-followup-panel > div > .fig-followup-kicker:first-child {
+  margin-top: 0;
+}
+.fig-followup-mission {
+  margin: 8px 0 0;
+  color: #f3f5ff;
+  font-size: 22px;
+  font-weight: 600;
+  line-height: 1.25;
+}
+.fig-followup-badge-row { margin: 28px 0 0; }
+.fig-followup-meta {
+  margin: 10px 0 0;
+  color: #a3b0c7;
+  font-size: 12px;
+  line-height: 1.4;
+}
+.fig-followup-rule {
+  height: 1px;
+  margin: 16px 0;
+  background: #2b3850;
 }
 .fig-followup-card {
   margin-top: 12px;
-  padding: 12px 14px;
-  border-radius: 12px;
-  background: #101722;
+  padding: 15px 17px;
+  border: 1px solid #2b3850;
+  border-radius: 8px;
+  background: #1b2639;
+}
+.fig-followup-card h4,
+.fig-followup-mandate-title {
+  margin: 0;
+  color: #f3f5ff;
+  font-size: 17px;
+  font-weight: 600;
+}
+.fig-followup-card p { margin: 8px 0 0; color: #a3b0c7; font-size: 13px; }
+.fig-followup-observed { margin: 12px 0 0; color: #6cdbba; font-size: 11px; font-weight: 500; }
+.fig-followup-limit { margin: 8px 0 0; color: #e6ba76; font-size: 11px; }
+.fig-followup-activity {
+  margin-top: 12px;
+  padding: 4px 13px;
+  border: 1px solid #2b3850;
+  border-radius: 8px;
+  background: #1b2639;
 }
 .fig-followup-event {
   display: grid;
-  grid-template-columns: 108px 64px minmax(0, 1fr);
+  grid-template-columns: 72px 69px minmax(0, 1fr);
   gap: 8px;
   margin: 0;
-  padding: 8px 0;
+  padding: 11px 0;
   border-top: 1px solid #2b3850;
   overflow-wrap: anywhere;
 }
-.fig-followup-restitutions {
-  list-style: none;
-  margin: 8px 0 0;
-  padding: 0;
-}
+.fig-followup-event:first-child { border-top: 0; }
+.fig-followup-event span:first-child { color: #a3b0c7; font-size: 12px; font-weight: 500; }
+.fig-followup-event span:nth-child(2) { color: #7477ed; font-size: 11px; font-weight: 600; }
+.fig-followup-event span:nth-child(3) { color: #f3f5ff; font-size: 13px; }
+.fig-followup-restitutions { list-style: none; margin: 8px 0 0; padding: 0; }
 .fig-followup-restitutions li {
   display: grid;
-  grid-template-columns: minmax(0, 1fr) auto;
-  gap: 2px 12px;
-  padding: 8px 0;
+  grid-template-columns: minmax(0, 1fr) 163px;
+  gap: 12px;
+  min-height: 62px;
+  padding: 9px 0 0;
   border-top: 1px solid #2b3850;
 }
-.fig-followup-restitutions span:nth-child(2) {
-  grid-column: 1;
-  color: #a3b0c7;
-  font-size: 12px;
-}
-.fig-followup-link {
-  grid-column: 2;
-  grid-row: 2;
+.fig-followup-restitution-copy,
+.fig-followup-restitution-access { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
+.fig-followup-restitution-copy strong { color: #f3f5ff; font-size: 14px; font-weight: 600; }
+.fig-followup-restitution-copy span { color: #a3b0c7; font-size: 12px; }
+.fig-followup-restitution-access > span { color: #6cdbba; font-size: 12px; font-weight: 600; text-align: right; }
+.fig-followup-quiet {
   border: 0;
   background: transparent;
   color: #7477ed;
-  font-size: 12px;
-  text-align: right;
+  font-size: 11px;
+  text-align: left;
+  padding: 0;
 }
+.fig-followup-restitution-access .fig-followup-quiet { text-align: right; }
+.fig-followup-quiet:disabled { color: #7787a4; }
 .fig-followup-button {
+  height: 40px;
   border: 1px solid #2b3850;
-  border-radius: 10px;
-  background: #101722;
+  border-radius: 8px;
+  background: #1b2639;
   color: #f3f5ff;
-  padding: 8px 12px;
-}
-.fig-followup-toolbar {
-  display: flex;
-  justify-content: space-between;
-  gap: 12px;
-  align-items: flex-start;
-  margin-top: 12px;
+  font-size: 13px;
+  font-weight: 600;
+  padding: 0 14px;
 }
+.fig-followup-button-accent { color: #7477ed; }
+.fig-followup-trace-row { margin-top: 16px; }
+.fig-followup-trace-row summary { color: #7477ed; font-size: 12px; font-weight: 500; }
+.fig-followup-trace-row dl { margin: 8px 0 0; }
+.fig-followup-trace-row div { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 8px; padding: 4px 0; }
+.fig-followup-trace-row dt { color: #a3b0c7; font-size: 11px; }
+.fig-followup-trace-row dd { margin: 0; min-width: 0; }
 .fig-followup-raw,
-.fig-followup-panel dd {
+.fig-followup-panel dd,
+.fig-followup-reader,
+.fig-followup-reader pre,
+.fig-followup-reader code,
+.fig-followup-reader table {
   white-space: pre-wrap;
   overflow-wrap: anywhere;
 }
+.fig-followup-reader {
+  max-height: min(52vh, 520px);
+  overflow: auto;
+  margin-top: 12px;
+  padding: 14px;
+  border: 1px solid #2b3850;
+  border-radius: 8px;
+  background: #1b2639;
+}
+.fig-followup-reader table { display: block; overflow-x: auto; }
 .fig-followup-badge {
-  display: inline-block;
-  margin: 8px 0;
-  padding: 6px 10px;
+  display: inline-flex;
+  align-items: center;
+  height: 28px;
+  padding: 0 10px;
   border-radius: 8px;
   background: #243044;
   color: #f3f5ff;
-  font-size: 13px;
-}
-.fig-followup-badge[data-tone="done"] {
-  background: #14352c;
-  color: #6cdbba;
-}
-.fig-followup-badge[data-tone="warn"] {
-  background: #3a2e14;
-  color: #e6c27a;
-}
-.fig-followup-actions {
-  display: flex;
-  flex-wrap: wrap;
-  gap: 8px;
-  margin-top: 12px;
-}
-.fig-followup-report {
-  max-height: min(52vh, 520px);
-  overflow: auto;
-  padding: 12px;
-  border-radius: 10px;
-  background: #121a28;
+  font-size: 12px;
+  font-weight: 500;
 }
+.fig-followup-badge[data-tone="done"] { background: #17382f; color: #6cdbba; }
+.fig-followup-badge[data-tone="warn"] { background: #3a2e14; color: #e6ba76; }
+.fig-followup-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 16px; }
+.fig-followup-files { list-style: none; margin: 8px 0 0; padding: 0; }
+.fig-followup-files li { display: grid; gap: 2px; padding: 8px 0; border-top: 1px solid #2b3850; }
 @media (max-width: 1100px) {
-  .fig-followup { grid-template-columns: 1fr; }
+  .fig-followup { grid-template-columns: 1fr; height: auto; }
 }

 .fig-cursor-realization {
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
index 99b7993f..a9ebb114 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { createHash } from "node:crypto";
-import { observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration } from "@/components/figma/realization-followup";
+import { observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
 import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
 import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";

@@ -72,6 +72,14 @@ describe("realization follow-up projection", () => {
       observations: [{ kind: "failure", summary: "Ancien refus", observedAt: "2026-11-30T16:00:00Z" }],
     });
     expect(events.some((item) => item.summary.startsWith("Fin du run"))).toBe(true);
+    expect(terminalBound({
+      status: "COMPLETED",
+      terminalStatus: "finished",
+      observations: [
+        { kind: "failure", summary: "Ancien refus", observedAt: "2026-11-30T17:36:00Z" },
+        { kind: "takeover", summary: "Prise en charge", observedAt: "2026-11-30T17:45:00Z" },
+      ],
+    })).toBeNull();
   });
 });

~~~~~

Carte de restauration des espaces finaux du diff, format ligne relative, nombre, caractères :

7 1 ' '
18 1 ' '
29 1 ' '
55 1 ' '
62 1 ' '
64 1 ' '
84 1 ' '
332 1 ' '
370 1 ' '
655 1 ' '
702 1 ' '
953 1 ' '
966 1 ' '
981 1 ' '

Empreinte restaurée vérifiée : 247349b8a82c0401d9188d5edffea2ac6179632dca1c0e0011a7ed3432a40a0e

## 22. Résultats des tests

- tests/unit/realization-followup.test.ts : 1 fichier, 7 tests, passed, sur le propriétaire de projection avant les commits de rendu. Ces commits ne modifient pas realization-followup.ts.
- TypeScript : 16 diagnostics historiques, aucun nouveau sur le candidat de composition. Les commits suivants ne touchent que SafeMarkdown, l'accès du rapport et une règle CSS.
- next build du candidat final : compiled successfully. BUILD_ID NoqpYc01OoyjGs-mdHWIz. Les avertissements ESLint rapportés sont historiques, dont deux hooks dans CursorRealizationSurface.
- git diff --check f8ea24d5..HEAD : OK.
- PostgreSQL, API et suites élargies : NOT RERUN. Le résultat antérieur de 3 fichiers et 35 tests n'est pas une preuve nouvelle.
- CI : NOT RUN — BY MANDATE. Aucun workflow déclenché par ce cycle.

## 23. Qualification Fake/Real

DETERMINISTIC PROVEN pour la projection, la borne terminale et les neuf kinds couverts par le test unitaire.
BROWSER PROVEN pour le suivi terminé, le rapport et le registre de la tentative Chantiers360 sur le runtime DEV final.
F2 borné aux rectangles stables mesurés de 12.17.
LIVE/REAL historiques préservés. Aucune nouvelle réalisation LIVE. Aucune mutation Git métier. DETERMINISTIC PROVEN n'est pas READY FOR REAL.

## 24. Préservation Chantiers360

Projet proj_31db2993-dbff-47fb-9f8e-0dc02ac64035
Tentative unique efx_33074063-69f2-4a12-bbbe-f31074948a46
Rapport 4697 octets UTF-8
Empreinte 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c
Handoff currentAccess authorized
Productions currentAccess authorized
SDK currentAccess absent. Le texte original reste consultable parce qu'il est persisté et qu'aucun retrait d'accès n'est enregistré.
Aucune nouvelle tentative. Aucun horodatage historique réécrit. collectedAt n'est pas utilisé comme fin de run.

## 25. Publication produit

Branche sfia/next-ml5-integrated-delivery-20261123
HEAD 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1
Tree 12f175a977ddfd4e150d021aaf056bf77bad5a17
Distant vérifié égal au HEAD local.
Base f8ea24d5f77965c0dcb8c9e244265b69a7a46776
Cinq commits fast-forward. Aucun secret, aucun .next, aucun pack, aucun PNG.

## 26. Identité runtime

URL http://127.0.0.1:3100
PID 10015
BUILD_ID NoqpYc01OoyjGs-mdHWIz
SOURCE_SHA 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1
Mode : cursor=LIVE github=REAL lane=DEV
Schéma 031 inchangé
SDK 1.4.2 inchangé
Le binaire servi est le build de production du commit publié. Le fichier d'environnement temporaire a été supprimé après démarrage.

## 27. Préservation RECETTE

URL http://127.0.0.1:3200
PID 68594 inchangé
PostgreSQL 5434 non touché
Source RECETTE 61976b98be2dfdfb92e9639e2fb10c51caa3276f
Aucun redémarrage, cutover ou changement de données RECETTE.
Candidat RECETTE : NOT AVAILABLE
STABLE : NOT AVAILABLE

## 28. Réserves, risques et conditions de sortie

- Revue visuelle Morris encore ouverte.
- Les huit états autres que terminé disponible n'ont pas été ouverts dans le navigateur.
- Ces huit frames n'ont pas été réextraites individuellement.
- La capture 12.17 date d'avant le dernier ajustement de texte. La géométrie a été remesurée ensuite.
- La capture 12.21 date du commit de rendu, un commit CSS de registre plus tard. Ce commit ne change pas le rapport.
- Durée non établie sur Chantiers360, assumée.
- Consultation Git des productions raccordée mais non cliquée.
- Les deux Oui n'ont pas été recliqués.
- window.location.assign reste pour Travail et les résultats.
- 16 diagnostics TypeScript historiques.
- Suites PostgreSQL non rejouées.
- CI non exécutée.
- Réserve d'autorité hors verrou de claim inchangée.
- Écart historique de transcription du Review Pack distinct de l'intégrité du rapport.
- Les captures locales ne sont pas consultables à distance.

Sortie : revue technique ChatGPT, puis revue visuelle Morris sur DEV. RECETTE, recette fonctionnelle et sortie du lot 2 exigent un GO distinct. STOP avant le lot 3.

## 29. Verdict

REALIZATION UX CONVERGENCE VERIFIED — READY FOR MORRIS DEV REVIEW WITH DOCUMENTED RESERVES

MORRIS DEV VISUAL REVIEW PENDING

C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
Correctif de collecte C5 ACCEPTED IN DEV WITH RESERVES.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
NOT ADOPTED.

Gate suivant : revue technique ChatGPT, revue visuelle Morris sur DEV.
