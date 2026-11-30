# Review Pack FULL — Cycle 3, complément UX Exécution

Date : 30 novembre 2026, 05:56 UTC+1.

Verdict : READY WITH RESERVES — DEV UX CONVERGENCE COMPLETED — MORRIS REVIEW REQUIRED

## Contrat

Cycle 8, profil Standard, typologie INC. Lot 1, complément du cycle 3. Aucune acceptation du lot 1. Lot 2 non engagé. Pas de RECETTE, pas de LIVE, pas de release.

Objectif : transposer l'arborescence validée, retirer la hauteur fixe de 688 CSS px, compléter les panneaux de situation et de mandat avec les données réelles.

## Git

Dépôt mcleland147/sfia-workspace. Branche sfia/next-ml5-integrated-delivery-20261123.

HEAD initial et parent : 60c07d9c33176e6b59e9d80c2d27cf0d71b79279.
HEAD final : 36f0ec15a53d1267d294ea384e60b181b10c7a14.
Tree : 522a0d9b9e71b439df01f1f32cb9aa0c88a4d567.
origin confirme ce SHA. Poussée rapide. Aucune PR. Aucun run CI observé sur la branche. CI NOT RUN — BY MANDATE.
main : 997897fd7cf914771e7d08e8030dc7123fab7d25. merge-base identique.
Branche documentaire distante : 7e59f3271b40cc17f84d455d4ff49849f11d6773. Le suivi y dit encore que le lot 1 n'est pas publié. Il n'a pas été réécrit. Divergence documentaire déclarée, non mergée.
Handoff d'entrée : 44575da23922e5369e87d823035e8a0d7ee94946, blob 435d534680de0f3d8ce737ad2b21ae0e932025c2.

Worktree produit propre hors fichiers temporaires déjà présents : .tmp-sfia-review, projects/construction, web/.tmp-sfia-review. Aucun n'est dans le commit.

## ENV-01

COMPLETE. DEV 127.0.0.1:3100, PostgreSQL 5433, schéma 031, build servi PTZG014MB6NHFen9nYJGL. Processus lancé avec SFIA_CURSOR_EFFECT_MODE=SCRIPTED et le workspace de qualification. .env.local inchangé, il contient toujours LIVE. RECETTE 127.0.0.1:3200, processus 68594, PostgreSQL 5434, non touchée. Version 0.0.0-dev, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED.

## Sources

Routing Next §4.3.0b, blob 3315bbae. Template v2.6, blob f4fdb488. ENV-01 blob 14b61f0d. Versioning blob 8bc93e0f. Figma itgvCulInEnFY6DvgIegvP, lu sans écriture. Frames 12.04 1211:277, arbre 1544:1148, 12.04b 1542:1007, arbre 1544:1231, consultation 1211:424. Aucun CKI d'exécution. Le suivi documentaire ne donne pas d'autorité.

## Contrat visuel

Intervention 62 px, titre 18 px semibold, métadonnée 12 px, compteur 11 px accent. Contrat 52 px, titre 14 px. Version 34 px. Tentative 29 px. Sélection : fond #242c4b. L'objet sélectionné porte en plus la barre #7477ed de 3 px. Guides #2b3850. Les identifiants INT-01 et EX-008 restent illustratifs et ne sont pas persistés.

Largeurs conservées à 1680×970 : liste 553, détail 787, origine 284,236. Consultation : mandat 596, détail 744, origine 284 et 898. Hauteur adaptative. À 1680×1200 le partage mesure 1358×938. La hauteur de 688 n'est plus un rectangle contracté.

## Changements

A. L'arbre affiche intervention, contrat logique, version et tentative. Le titre d'intervention est lisible. Le compteur de contrats est séparé. La branche qui contient la sélection et l'objet sélectionné sont distincts. Une version historique ne devient pas courante parce qu'un filtre cache la version maximale : le calcul porte sur toutes les versions. Les filtres Date et Statut restent.

B. Les hauteurs fixes de 688 px sont retirées du shell de réalisation. Les panneaux occupent l'espace restant et grandissent avec le contenu. Le stage défile. Les proportions horizontales restent.

C. Le panneau de situation porte l'identification, le statut, le titre, le projet, l'intervention, la version, la situation, la consultation, les tentatives réelles ou leur absence, et le rappel d'autorité. « Reprendre avec Nora » n'est pas ajouté sur un contrat sans tentative. Le bouton existant reste sur une tentative lorsque le raccordement est déjà branché. Le retour contextualisé du lot 4 n'est pas anticipé.

D. Le mandat indique la version, l'intervention, les limites réellement inscrites, les contrôles déjà identifiés et ceux qui restent à revérifier. Les droits requis ne sont pas présentés comme accordés. Exécuter n'apparaît que si la version est courante, READY, et sans tentative déjà engagée. Une version historique reste en lecture seule. Un brouillon reste non exécutable. La transmission intégrale vers Cursor est dite non établie. Elle appartient au lot 2.

E. Le clic sur la référence « Besoin du prototype local », doc_eedca948, ouvre la visionneuse D4 existante, mesure 974,96,668×858. Le défaut rapporté au cycle précédent n'est pas reproduit. Aucun correctif n'a été nécessaire. La composition du contrat n'a pas été copiée sur les documents.

F. Le statut LOCAL — NOT READY de l'entrée précédente est complété par le SHA publié 60c07d9c. Les nouvelles frames et le build PTZG014MB6NHFen9nYJGL sont tracés.

Le sas reste « Lancer cette réalisation ? », Non et Oui. La carte 12.03 est inchangée : a369853fefe7696cd7f455509841da99af91ada5fd9f62358972386093aca2da, 595,370,490×230. Travail 12.02 est inchangé : 30ffe48023dc263ec61ff149fcbbdac5e1b3f67e0f64aa57c20731f6818cf585. Le compositeur reste à 1 CSS px.

## Preuves

| Capture | Empreinte |
| --- | --- |
| 12.04 dépliée | 163947dec29a612b1fa28f39188d65e7f56307cad83b07e30b1bdefbde9f0d35 |
| 12.04b | 106cd5df993efeaf00428918b6122965bf2b1173be6671120366c4209439bb64 |
| 12.05 | 9dc389548f7a17a6a5ad7be5f6b9ffac79e6ad245a51fcc4818710df93e8cf2a |
| 12.14 | 7451b90aa907a7969679b966b9ed8b16cba832cbec406ea739961db56e19ee93 |
| 12.15 exécution | d87dcca463ac198c9817fce3efc3e12a5d0f77a66c8af2730cbbf789a53fa92e, Lecture seule, aucun Exécuter |
| 12.16 | 9dc389548f7a17a6a5ad7be5f6b9ffac79e6ad245a51fcc4818710df93e8cf2a, Non exécutable |

12.05 et 12.16 ont la même empreinte parce que la première consultation ouverte sur cette campagne est le brouillon non exécutable. 12.15 est une version historique distincte. 12.02 et 12.03 n'ont pas bougé.

La branche sélectionnée reste ouverte dans 12.04b. Ce n'est pas une capture où toutes les interventions sont fermées : la sélection courante garde sa branche visible.

## Tests

65 PASS, une exécution. Les 64 précédents, plus une assertion : la version maximale reste courante même si une version antérieure est encore visible, et un statut d'intervention inconnu n'est pas affiché tel quel. Build Next réussi. git diff --check passe. Aucun test en échec.

## Réserves

1. Requalification cognitive positive unchanged_applicable. Preuve actuelle : un tour déjà consommé, conclusion examen insuffisant. Preuve manquante : la confirmation structurée. Risque : Q2 ne peut pas être montré. Propriétaire : campagne de qualification. Critère : le même contrat, la même version, la même empreinte, résultat unchanged_applicable. Non transformé en PASS.

2. Parcours navigateur Q1 vers Q2. Preuve actuelle : protections déterministes. Preuve manquante : le parcours visible. Propriétaire : RECETTE. Critère : refus du Oui obsolète, nouvelle inspection, un seul envoi.

3. Campagne métier neuve. Preuve actuelle : campagne historique en lecture. Preuve manquante : un projet neuf. Propriétaire : RECETTE.

4. Ouverture documentaire depuis le fil. Reproduite sur une référence valide. La visionneuse existante s'ouvre. Cette réserve du cycle précédent n'est pas confirmée comme défaut.

Le retour Nora depuis un contrat sans tentative reste une dépendance du lot 4. La transmission intégrale et la supervision restent des dépendances du lot 2.

## Fake / Real

Aucun Nora LIVE. Aucun Cursor LIVE. Aucun effet Git métier. Frontières réelles non requalifiées.

## Suite

Morris revoit. Le lot 2 n'est pas commencé.

## Diff de ce complément

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3d864c93..f7ede0b8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -5945,5 +5945,16 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Schéma** : 031 inchangé · aucune migration
 - **Build DEV** : `FHLSCMTmqujqGfoxMYYwb` · 127.0.0.1:3100 · SCRIPTED
 - **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
-- **Statut** : LOCAL — NOT READY — NOT ACCEPTED — NOT ADOPTED
+- **Statut** : publié ensuite à `60c07d9c33176e6b59e9d80c2d27cf0d71b79279` · READY WITH RESERVES — RECETTE PENDING · NOT ACCEPTED — NOT ADOPTED
+
+## DELIV-2026-11-30-ML5-CYCLE3-EXECUTION-TREE
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Standard · lot 1 · complément UX
+- **Base** : `60c07d9c33176e6b59e9d80c2d27cf0d71b79279`
+- **Nature** : arborescence Exécution inspirée du Journal, hauteur des panneaux adaptée au contenu, mandat et situation complétés avec les données réelles.
+- **Schéma** : 031 inchangé · aucune migration
+- **Build DEV** : `PTZG014MB6NHFen9nYJGL` · 127.0.0.1:3100 · SCRIPTED
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Statut** : SHA consigné dans le Review Pack · NOT ACCEPTED · lot 2 non engagé — NOT ADOPTED

diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
index c6639552..43197803 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
@@ -46,4 +46,14 @@ Le compositeur est dans la borne maximale de 2 CSS px. Il n'est pas à l'objecti

 La carte du sas, après la simplification demandée par Morris, mesure 595,370,490×230. La frame 12.03 porte la même carte. Écart 0 CSS px. Elle contient seulement « Lancer cette réalisation ? », Non et Oui. Échap ferme la consultation sans décision humaine. La mention de simulation reste dans le message qui suit une décision, hors de la pop-up.

+## Complément du 30 novembre — arborescence
+
+Morris a validé les frames 12.04 `1211:277` / arborescence `1544:1148` et 12.04b `1542:1007` / arborescence `1544:1231`. Les anciennes captures de 12.04 ne sont plus l'oracle de l'arbre.
+
+Les largeurs restent contractées : liste 553, détail 787, écart 18 ; en consultation, mandat 596 et détail 744. À 1680×970, origine x 284 et y 236. La hauteur n'est plus fixée à 688. Elle suit le contenu, avec un plancher qui occupe l'espace restant. À 1680×1200, le partage mesure 1358×938. Ce n'est pas une dérogation générale de F2 : les rectangles horizontaux stables restent à l'objectif 0. La hauteur est une zone adaptative.
+
+Le titre d'intervention est en 18 px. Le compteur est distinct. La branche qui contient la sélection et l'objet sélectionné ne portent pas le même trait : le second a la barre violette. Les guides sont les filets du groupe. Les identifiants INT-01 et EX-008 de la maquette ne sont pas persistés.
+
+Une référence documentaire valide du fil, « Besoin du prototype local », ouvre la visionneuse D4 existante à 974,96,668×858. Aucun partage documentaire nouveau n'a été ajouté.
+
 12.04, 12.05 et 12.14 conservent les rectangles d'Exécution déjà tenus à 0 CSS px sur le même build. Le stage documentaire, après un clic sur une référence de document qui n'a pas ouvert la visionneuse, reste la composition normale : conversation 284,231,965×614 et colonne 1274,96,368×858. Le partage 50/50 du contrat n'a pas été appliqué à cette surface.
diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/capture-report.json b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/capture-report.json
index 01df90c8..7d492116 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/capture-report.json
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/capture-report.json
@@ -40,7 +40,7 @@
         "x": 284,
         "y": 236,
         "w": 1358,
-        "h": 688,
+        "h": 730,
         "fontSize": "16px",
         "color": "rgb(243, 245, 255)",
         "background": "rgba(0, 0, 0, 0)",
@@ -51,7 +51,7 @@
         "x": 284,
         "y": 236,
         "w": 553,
-        "h": 688,
+        "h": 730,
         "fontSize": "16px",
         "color": "rgb(243, 245, 255)",
         "background": "rgb(21, 29, 44)",
@@ -62,11 +62,33 @@
         "x": 855,
         "y": 236,
         "w": 787,
-        "h": 688,
+        "h": 730,
         "fontSize": "16px",
         "color": "rgb(243, 245, 255)",
         "background": "rgb(21, 29, 44)",
         "overflow": "auto"
+      },
+      {
+        "selector": ".fig-exec-contract",
+        "x": 306,
+        "y": 438,
+        "w": 510,
+        "h": 76,
+        "fontSize": "16px",
+        "color": "rgb(243, 245, 255)",
+        "background": "rgba(0, 0, 0, 0)",
+        "overflow": "visible"
+      },
+      {
+        "selector": ".fig-exec-situation",
+        "x": 876,
+        "y": 516.58,
+        "w": 745,
+        "h": 128.89,
+        "fontSize": "16px",
+        "color": "rgb(243, 245, 255)",
+        "background": "rgb(27, 38, 57)",
+        "overflow": "visible"
       }
     ]
   },
@@ -101,13 +123,29 @@
     }
   ],
   "shots": [
+    {
+      "name": "12.04b-collapsed",
+      "png": {
+        "width": 1680,
+        "height": 970,
+        "bytes": 169304,
+        "sha256": "106cd5df993efeaf00428918b6122965bf2b1173be6671120366c4209439bb64"
+      },
+      "probe": {
+        "innerWidth": 1680,
+        "innerHeight": 970,
+        "devicePixelRatio": 1,
+        "visualScale": 1,
+        "scrollY": 0
+      }
+    },
     {
       "name": "12.04-execution",
       "png": {
         "width": 1680,
         "height": 970,
-        "bytes": 79801,
-        "sha256": "eb5650493dbd3dc9c2d5fb1ec9c969dcf625a587e53ab07a36cc5e80057d9d72"
+        "bytes": 163326,
+        "sha256": "163947dec29a612b1fa28f39188d65e7f56307cad83b07e30b1bdefbde9f0d35"
       },
       "probe": {
         "innerWidth": 1680,
@@ -146,7 +184,7 @@
           "x": 284,
           "y": 236,
           "w": 1358,
-          "h": 688,
+          "h": 708,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -158,7 +196,7 @@
           "x": 284,
           "y": 236,
           "w": 553,
-          "h": 688,
+          "h": 708,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -170,7 +208,7 @@
           "x": 855,
           "y": 236,
           "w": 787,
-          "h": 688,
+          "h": 708,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -180,9 +218,9 @@
         {
           "selector": "[data-testid=execution-situation]",
           "x": 876,
-          "y": 454,
+          "y": 450,
           "w": 745,
-          "h": 129,
+          "h": 131,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -191,10 +229,10 @@
         },
         {
           "selector": ".fig-exec-contract",
-          "x": 305,
-          "y": 378,
-          "w": 411,
-          "h": 62,
+          "x": 306,
+          "y": 438,
+          "w": 510,
+          "h": 111,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -228,9 +266,9 @@
         {
           "selector": "[data-testid=contract-consult]",
           "x": 891,
-          "y": 514,
+          "y": 510,
           "w": 179,
-          "h": 42,
+          "h": 44,
           "fontSize": "16px",
           "fontWeight": "600",
           "lineHeight": "24px",
@@ -244,8 +282,8 @@
       "png": {
         "width": 1680,
         "height": 970,
-        "bytes": 196379,
-        "sha256": "d838fd121a464c1a3229125b56b75a6e0789ab1c341ad87014bad9acc6812600"
+        "bytes": 208193,
+        "sha256": "9dc389548f7a17a6a5ad7be5f6b9ffac79e6ad245a51fcc4818710df93e8cf2a"
       },
       "probe": {
         "innerWidth": 1680,
@@ -260,7 +298,7 @@
           "x": 284,
           "y": 236,
           "w": 596,
-          "h": 688,
+          "h": 905,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -272,7 +310,7 @@
           "x": 898,
           "y": 236,
           "w": 744,
-          "h": 688,
+          "h": 905,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -282,9 +320,9 @@
         {
           "selector": "[data-testid=contract-viewer]",
           "x": 919,
-          "y": 261,
+          "y": 305,
           "w": 702,
-          "h": 646,
+          "h": 863,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -294,9 +332,9 @@
         {
           "selector": "[data-testid=contract-engagements]",
           "x": 940,
-          "y": 387,
+          "y": 433,
           "w": 660,
-          "h": 238,
+          "h": 205,
           "fontSize": "16px",
           "fontWeight": "400",
           "lineHeight": "24px",
@@ -306,7 +344,7 @@
         {
           "selector": "[data-testid=contract-volets]",
           "x": 940,
-          "y": 665,
+          "y": 678,
           "w": 660,
           "h": 235,
           "fontSize": "16px",
@@ -322,8 +360,8 @@
       "png": {
         "width": 1680,
         "height": 970,
-        "bytes": 217125,
-        "sha256": "e540b54130f1880152a17fbbc86ea3ca1abc774cfe37230fb70f9123e6cca009"
+        "bytes": 231755,
+        "sha256": "7451b90aa907a7969679b966b9ed8b16cba832cbec406ea739961db56e19ee93"
       },
       "probe": {
         "innerWidth": 1680,
@@ -336,7 +374,7 @@
         {
           "selector": "[data-testid=contract-instruction]",
           "x": 940,
-          "y": 387,
+          "y": 433,
           "w": 660,
           "h": 520,
           "fontSize": "16px",
@@ -348,7 +386,7 @@
         {
           "selector": "[data-testid=contract-instruction-full]",
           "x": 953,
-          "y": 420,
+          "y": 466,
           "w": 634,
           "h": 445,
           "fontSize": "16px",
@@ -359,17 +397,13 @@
         }
       ]
     },
-    {
-      "name": "attempt-situation",
-      "text": "Réalisation refusée. Aucune réalisation n'a été lancée."
-    },
     {
       "name": "12.15-execution-historical",
       "png": {
         "width": 1680,
         "height": 970,
-        "bytes": 191465,
-        "sha256": "25c722e3da72b60f892363a7c98b4dbffb33421b5a969eaf5980f9971ea997c1"
+        "bytes": 228875,
+        "sha256": "d87dcca463ac198c9817fce3efc3e12a5d0f77a66c8af2730cbbf789a53fa92e"
       },
       "probe": {
         "innerWidth": 1680,
@@ -387,8 +421,8 @@
       "png": {
         "width": 1680,
         "height": 970,
-        "bytes": 177347,
-        "sha256": "f82977f3a1568a98f74dd1b97c767d6dca1728dc2b6a2df233cc55bb1fedd85d"
+        "bytes": 208193,
+        "sha256": "9dc389548f7a17a6a5ad7be5f6b9ffac79e6ad245a51fcc4818710df93e8cf2a"
       },
       "probe": {
         "innerWidth": 1680,
diff --git a/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs b/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
index 6e655237..331bc8a2 100644
--- a/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
+++ b/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
@@ -38,7 +38,7 @@ async function main() {
   }
   await page.goto(`/projects/${PROJECT}?surface=execution`, { waitUntil: "domcontentloaded" });
   await page.getByTestId("execution-split").waitFor({ timeout: 30_000 });
-  await page.locator(".fig-exec-contract").first().waitFor({ timeout: 15_000 });
+  await page.locator("[data-testid^=intervention-]").first().waitFor({ timeout: 15_000 });
   await page.evaluate(() => document.fonts.ready);
   await page.evaluate(() => window.scrollTo(0, 0));
   const metrics = await page.evaluate(() => {
@@ -140,6 +140,18 @@ async function main() {
     await page.evaluate(() => document.fonts.ready);
   }

+  const openBranches = page.locator("details[open] > summary");
+  const openCount = await openBranches.count();
+  for (let index = openCount - 1; index >= 0; index -= 1) {
+    await openBranches.nth(index).click();
+  }
+  await shot("12.04b-collapsed");
+  const firstIntervention = page.locator("[data-testid^=intervention-] > summary").first();
+  await firstIntervention.click();
+  await page.locator(".fig-exec-contract").first().waitFor({ timeout: 15_000 });
+  const firstContract = page.locator(".fig-exec-contract > summary").first();
+  await firstContract.click();
+  await page.locator(".fig-tree-row-version").first().click();
   await shot("12.04-execution");
   shots[shots.length - 1].boxes = await boxes([
     "[data-testid=studio-rail]",
@@ -191,6 +203,8 @@ async function main() {
   const historicalButton = page.locator("[data-historical='1']").first();
   if (await historicalButton.count()) {
     if (!(await historicalButton.isVisible().catch(() => false))) {
+      const intervention = historicalButton.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]");
+      await intervention.locator("> summary").click();
       await historicalButton
         .locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]")
         .locator("summary")
@@ -228,6 +242,9 @@ async function main() {
   async function revealVersion(contractId) {
     const select = page.getByTestId(`contract-select-${contractId}`);
     if (!(await select.isVisible().catch(() => false))) {
+      const intervention = select.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]");
+      const interventionSummary = intervention.locator("> summary");
+      if (await interventionSummary.isVisible().catch(() => false)) await interventionSummary.click();
       const card = select.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]");
       await card.locator("summary").click();
       await select.waitFor({ state: "visible", timeout: 5_000 });
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 9762bbec..3825a841 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -99,6 +99,7 @@ export function ContractViewer(props: {
   onOpenInExecution?: () => void;
   onRequestExecute?: () => void;
   executeDisabled?: boolean;
+  transmissionNote?: string;
 }) {
   const c = props.contract;
   const [openVolet, setOpenVolet] = useState<string | null>(null);
@@ -151,6 +152,12 @@ export function ContractViewer(props: {
         ) : null}
       </header>

+      {props.transmissionNote ? (
+        <p className="fig-cv-meta" data-testid="contract-transmission-note">
+          {props.transmissionNote}
+        </p>
+      ) : null}
+
       <section
         data-testid="contract-engagements"
         className="fig-cv-engagements"
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 28e56b49..c3df6732 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -14,6 +14,8 @@ import {
   attemptStatusLabel,
   authorizationOutcome,
   contractStatusLabel,
+  currentVersionsByKey,
+  interventionStatusLabel,
   pilotRealizationMessage,
   terminalLabel,
 } from "./realization-presentation";
@@ -678,13 +680,7 @@ export function CursorRealizationSurface(props: {
     }
   }

-  const currentVersionByKey = new Map<string, number>();
-  for (const contract of contracts) {
-    currentVersionByKey.set(
-      contract.contractKey,
-      Math.max(currentVersionByKey.get(contract.contractKey) ?? 0, contract.version),
-    );
-  }
+  const currentVersionByKey = currentVersionsByKey(contracts);
   const selectedIsHistorical = selectedContract
     ? selectedContract.version < (currentVersionByKey.get(selectedContract.contractKey) ?? selectedContract.version)
     : false;
@@ -798,29 +794,68 @@ export function CursorRealizationSurface(props: {
           >
             {inspecting && selectedContract ? (
               <>
-                <p className="fig-cv-kicker">
-                  Contrat · version {selectedContract.version}
-                  {selectedIsHistorical ? " · historique" : " · actuelle"}
-                </p>
+                <div className="fig-exec-detail-head">
+                  <p className="fig-cv-kicker">
+                    Contrat
+                    {selectedContract.interventionId
+                      ? ` · ${interventionTitle.get(selectedContract.interventionId) || "intervention rattachée"}`
+                      : ""}
+                  </p>
+                  <span className="fig-tag">
+                    Version {selectedContract.version}
+                    {selectedIsHistorical ? " · historique" : " · actuelle"}
+                  </span>
+                </div>
                 <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
                 <p className="fig-cv-meta">{contractStatusLabel(selectedContract.status)}</p>
-                <section className="fig-exec-situation">
+                <section className="fig-exec-situation" data-testid="execution-mandate-scope">
                   <p className="fig-cv-kicker">MANDAT ET PORTÉE</p>
                   <p className="fig-cv-meta">
                     {props.projectName?.trim() || "Projet"} · version {selectedContract.version}.
                     L&apos;autorisation porte sur cette version exacte.
                   </p>
+                  {(selectedContract.body.exclusions ?? []).length > 0 ? (
+                    <ul>
+                      {selectedContract.body.exclusions.map((item) => (
+                        <li key={item}>{item}</li>
+                      ))}
+                    </ul>
+                  ) : (
+                    <p className="fig-cv-meta">Aucune limite supplémentaire n&apos;est inscrite sur cette version.</p>
+                  )}
+                </section>
+                <section className="fig-exec-situation" data-testid="execution-mandate-controls">
+                  <p className="fig-cv-kicker">CONTRÔLES PRÉALABLES</p>
+                  <p className="fig-cv-meta">Version du contrat identifiée.</p>
                   <p className="fig-cv-meta">
-                    La transmission intégrale vers Cursor n&apos;est pas encore établie.
+                    {(selectedContract.body.stopConditions ?? []).length > 0 ||
+                    (selectedContract.body.exclusions ?? []).length > 0
+                      ? "Limites et conditions d'arrêt présentes dans le contrat."
+                      : "Limites et conditions d'arrêt non renseignées."}
                   </p>
-                </section>
-                <section className="fig-exec-situation">
-                  <p className="fig-cv-kicker">CONTRÔLES</p>
-                  <p className="fig-cv-meta">Le contrat et son instruction sont identifiés.</p>
                   <p className="fig-cv-meta">
-                    Les droits effectifs ne sont pas tous vérifiés à ce stade.
+                    Les droits requis ne sont pas des droits déjà accordés. Ils sont revérifiés au déclenchement.
                   </p>
                 </section>
+                <section className="fig-exec-situation" data-testid="execution-mandate-attempts">
+                  <p className="fig-cv-kicker">TENTATIVES</p>
+                  {attempts.filter((attempt) => attempt.plan.contractId === selectedContract.id).length === 0 ? (
+                    <p className="fig-cv-meta">Aucune tentative. Aucun effet n&apos;a été déclaré.</p>
+                  ) : (
+                    <ul>
+                      {attempts
+                        .filter((attempt) => attempt.plan.contractId === selectedContract.id)
+                        .map((attempt) => (
+                          <li key={attempt.attemptId}>
+                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Simulation" : "Réalisation"}
+                            {" · "}
+                            {attemptStatusLabel(attempt.status)}
+                          </li>
+                        ))}
+                    </ul>
+                  )}
+                  <p className="fig-cv-meta">Une nouvelle réalisation reste un acte explicite.</p>
+                </section>
                 <div className="fig-exec-filters">
                   <button type="button" className="btn secondary" data-testid="execution-back-to-interventions" onClick={() => setInspecting(false)}>
                     Retour aux interventions
@@ -897,10 +932,17 @@ export function CursorRealizationSurface(props: {
                   });
                   if (visibleRows.length === 0) return null;
                   const contractCount = new Set(visibleRows.map((contract) => contract.contractKey)).size;
+                  const intervention = interventions.find((item) => item.id === interventionId);
+                  const branchSelected = visibleRows.some((contract) => contract.id === selectedContract?.id);
+                  const bilanCount = attempts.filter(
+                    (attempt) =>
+                      visibleRows.some((contract) => contract.id === attempt.plan.contractId) &&
+                      attempt.live.restitutionHandoffId,
+                  ).length;
                   return (
                   <li key={`iv-${interventionId}`}>
                     <details
-                      open={interventionOpen[interventionId] !== false}
+                      open={interventionOpen[interventionId] ?? branchSelected}
                       className="fig-exec-intervention"
                       data-testid={`intervention-${interventionId}`}
                       onToggle={(event) => {
@@ -910,17 +952,26 @@ export function CursorRealizationSurface(props: {
                         );
                       }}
                     >
-                      <summary>
-                        <span className="fig-exec-card-kicker">
-                          {interventionId === "unattached"
-                            ? "Contrats sans intervention identifiée"
-                            : interventionTitle.get(interventionId) || "Intervention"}
+                      <summary className={branchSelected ? "fig-tree-row is-branch" : "fig-tree-row"}>
+                        <span className="fig-tree-chevron" aria-hidden="true" />
+                        <span>
+                          <span className="fig-tree-title">
+                            {interventionId === "unattached"
+                              ? "Contrats sans intervention identifiée"
+                              : intervention?.title || "Intervention"}
+                          </span>
+                          <span className="fig-tree-meta">
+                            {intervention ? interventionStatusLabel(intervention.status) : "Rattachement non identifié"}
+                            {bilanCount > 0
+                              ? ` · ${bilanCount} bilan${bilanCount === 1 ? "" : "s"}`
+                              : ""}
+                          </span>
                         </span>
-                        <span className="fig-exec-card-meta">
-                          {contractCount} contrat{contractCount === 1 ? "" : "s"} · {visibleRows.length} version{visibleRows.length === 1 ? "" : "s"}
+                        <span className="fig-tree-count">
+                          {contractCount} CONTRAT{contractCount === 1 ? "" : "S"}
                         </span>
                       </summary>
-                    <ul className="fig-exec-cards">
+                    <ul className="fig-tree-branch">
                       {Object.entries(
                         visibleRows.reduce<Record<string, ContractRow[]>>((groups, contract) => {
                           groups[contract.contractKey] = [
@@ -947,15 +998,19 @@ export function CursorRealizationSurface(props: {
                                 );
                               }}
                             >
-                              <summary>
-                              <p className="fig-exec-card-title" title={current?.body.title || "Contrat"}>
+                              <summary className={opened ? "fig-tree-row fig-tree-row-contract is-branch" : "fig-tree-row fig-tree-row-contract"}>
+                              <span className="fig-tree-chevron" aria-hidden="true" />
+                              <span>
+                              <span className="fig-tree-title" title={current?.body.title || "Contrat"}>
                                 {current?.body.title || "Contrat"}
-                              </p>
-                              <p className="fig-exec-card-meta">
-                                Version {current?.version ?? "—"} · {contractStatusLabel(current?.status)}
-                              </p>
+                              </span>
+                              <span className="fig-tree-meta">
+                                {ordered.length} version{ordered.length === 1 ? "" : "s"}
+                              </span>
+                              </span>
+                              <span className="fig-tree-status">{contractStatusLabel(current?.status)}</span>
                               </summary>
-                              <ul className="fig-exec-versions">
+                              <ul className="fig-tree-branch">
                                 {ordered.map((c) => {
                                   const currentVersion = currentVersionByKey.get(c.contractKey) ?? c.version;
                                   const historical = c.version < currentVersion;
@@ -968,7 +1023,9 @@ export function CursorRealizationSurface(props: {
                                       <button
                                         type="button"
                                         className={
-                                          selected ? "fig-exec-version is-selected" : "fig-exec-version"
+                                          selected
+                                            ? "fig-tree-row fig-tree-row-version is-selected"
+                                            : "fig-tree-row fig-tree-row-version"
                                         }
                                         data-testid={`contract-select-${c.id}`}
                                         data-historical={historical ? "1" : "0"}
@@ -982,18 +1039,31 @@ export function CursorRealizationSurface(props: {
                                           setInstructionExpanded(false);
                                         }}
                                       >
-                                        Version {c.version}
-                                        {historical ? " · historique" : " · actuelle"}
-                                        {" · "}
-                                        {contractStatusLabel(c.status)}
+                                        <span
+                                          className={
+                                            linked.length > 0
+                                              ? "fig-tree-chevron is-open"
+                                              : "fig-tree-chevron is-empty"
+                                          }
+                                          aria-hidden="true"
+                                        />
+                                        <span className="fig-tree-title">
+                                          Version {c.version}
+                                          {historical ? " · historique" : " · actuelle"}
+                                        </span>
+                                        <span className="fig-tree-status">{contractStatusLabel(c.status)}</span>
                                       </button>
                                       {linked.length > 0 ? (
-                                        <ul className="fig-exec-versions">
+                                        <ul className="fig-tree-branch">
                                           {linked.map((attempt) => (
                                             <li key={attempt.attemptId}>
                                               <button
                                                 type="button"
-                                                className="fig-exec-version"
+                                                className={
+                                                  selectedAttempt?.attemptId === attempt.attemptId
+                                                    ? "fig-tree-row fig-tree-row-attempt is-selected"
+                                                    : "fig-tree-row fig-tree-row-attempt"
+                                                }
                                                 data-testid={`attempt-row-${attempt.attemptId}`}
                                                 onClick={() => {
                                                   setSelectedAttempt(attempt);
@@ -1001,11 +1071,21 @@ export function CursorRealizationSurface(props: {
                                                   setInspecting(false);
                                                 }}
                                               >
-                                                {attempt.plan.effectProviderMode === "SCRIPTED"
-                                                  ? "Simulation"
-                                                  : "Réalisation"}
-                                                {" · "}
-                                                {attemptStatusLabel(attempt.status)}
+                                                <span className="fig-tree-bullet" aria-hidden="true">•</span>
+                                                <span className="fig-tree-title">
+                                                  {attempt.plan.effectProviderMode === "SCRIPTED"
+                                                    ? "Simulation"
+                                                    : "Réalisation"}
+                                                </span>
+                                                <span
+                                                  className={
+                                                    attempt.status === "COMPLETED"
+                                                      ? "fig-tree-status is-done"
+                                                      : "fig-tree-status"
+                                                  }
+                                                >
+                                                  {attemptStatusLabel(attempt.status)}
+                                                </span>
                                               </button>
                                             </li>
                                           ))}
@@ -1059,6 +1139,7 @@ export function CursorRealizationSurface(props: {
                       : undefined
                   }
                   executeDisabled={busy || !selectedExecutable}
+                  transmissionNote="La transmission intégrale vers Cursor n'est pas encore établie. Le contrat inspecté reste la seule instruction."
                 />
               </>
             ) : selectedContract && !selectedAttempt ? (
@@ -1085,11 +1166,11 @@ export function CursorRealizationSurface(props: {
                     </p>
                   </div>
                   <div className="fig-exec-detail-card">
-                    <p className="fig-exec-detail-card-label">RÉALISATION</p>
+                    <p className="fig-exec-detail-card-label">INTERVENTION</p>
                     <p className="fig-exec-detail-card-value">
-                      {attempts.filter((a) => a.plan.contractId === selectedContract.id).length === 0
-                        ? "Aucune"
-                        : `${attempts.filter((a) => a.plan.contractId === selectedContract.id).length}`}
+                      {selectedContract.interventionId
+                        ? interventionTitle.get(selectedContract.interventionId) || "Intervention rattachée"
+                        : "Rattachement non identifié"}
                     </p>
                   </div>
                 </div>
@@ -1151,6 +1232,28 @@ export function CursorRealizationSurface(props: {
                     ) : null}
                   </div>
                 </section>
+                <section className="fig-exec-situation" data-testid="execution-attempts">
+                  <p className="fig-cv-kicker">TENTATIVES TECHNIQUES</p>
+                  {attempts.filter((attempt) => attempt.plan.contractId === selectedContract.id).length === 0 ? (
+                    <>
+                      <p className="fig-cv-meta">Aucune tentative</p>
+                      <p className="fig-cv-meta">Le suivi apparaîtra après une décision explicite.</p>
+                    </>
+                  ) : (
+                    <ul>
+                      {attempts
+                        .filter((attempt) => attempt.plan.contractId === selectedContract.id)
+                        .map((attempt) => (
+                          <li key={attempt.attemptId}>
+                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Simulation" : "Réalisation"}
+                            {" · "}
+                            {attemptStatusLabel(attempt.status)}
+                          </li>
+                        ))}
+                    </ul>
+                  )}
+                </section>
+                <p className="fig-cv-meta">Le lancement reste soumis aux contrôles d&apos;autorité.</p>
               </>
             ) : focusAttempt ? (
               <>
@@ -1227,6 +1330,7 @@ export function CursorRealizationSurface(props: {
                     >
                       Consulter le contrat
                     </button>
+                    {props.onDiscussWithNora ? (
                     <button
                       type="button"
                       className="btn secondary"
@@ -1246,6 +1350,7 @@ export function CursorRealizationSurface(props: {
                     >
                       Reprendre avec Nora
                     </button>
+                    ) : null}
                   </div>
                 </section>
                 {focusAttempt.status === "DISPATCHED" ||
@@ -1282,9 +1387,9 @@ export function CursorRealizationSurface(props: {
                   <section className="fig-exec-situation" data-testid="execution-tentatives">
                     <p className="fig-cv-kicker">TENTATIVES TECHNIQUES</p>
                     <p className="fig-cv-meta">
-                      {focusAttempt.status === "AUTHORIZED"
-                        ? "Aucune tentative. Après autorisation, l'activité LIVE se rattache à cette intervention."
-                        : `Tentative ${focusAttempt.attemptId} · ${focusAttempt.status}.`}
+                      {focusAttempt.plan.effectProviderMode === "SCRIPTED" ? "Simulation" : "Réalisation"}
+                      {" · "}
+                      {attemptStatusLabel(focusAttempt.status)}
                     </p>
                   </section>
                 )}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index fd1224f2..d919253c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -29,6 +29,29 @@ const BLOCKED_REASON: Record<string, string> = {
   SOURCES_INSUFFICIENT: "Les sources ne suffisent pas encore à préparer la réalisation.",
 };

+const INTERVENTION_STATUS: Record<string, string> = {
+  OPEN: "Ouverte",
+  CLOSED: "Close",
+};
+
+export function interventionStatusLabel(status: string | null | undefined): string {
+  if (!status) return "État non indiqué";
+  return INTERVENTION_STATUS[status] ?? "État à confirmer";
+}
+
+export function currentVersionsByKey(
+  contracts: Array<{ contractKey: string; version: number }>,
+): Map<string, number> {
+  const versions = new Map<string, number>();
+  for (const contract of contracts) {
+    versions.set(
+      contract.contractKey,
+      Math.max(versions.get(contract.contractKey) ?? 0, contract.version),
+    );
+  }
+  return versions;
+}
+
 export function contractStatusLabel(status: string | null | undefined): string {
   if (!status) return "État non indiqué";
   return CONTRACT_STATUS[status] ?? "État à confirmer";
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index b48f86d9..3d2a5a18 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7001,7 +7001,6 @@
 .fig-exec-list-panel,
 .fig-exec-detail-panel {
   min-width: 0;
-  max-height: min(688px, calc(100vh - 220px));
   overflow: auto;
   padding: 20px;
   border: 1px solid #2b3850;
@@ -7009,15 +7008,13 @@
   background: #151d2c;
 }
 .fig-exec-contract {
-  display: flex;
-  flex-direction: column;
-  gap: 4px;
-  padding: 10px 12px;
-  border-radius: 10px;
-  border: 1px solid #2b3850;
-  background: #1b2639;
+  display: block;
+  padding: 0;
+  border: 0;
+  border-radius: 0;
+  background: transparent;
 }
-.fig-exec-contract.is-current { background: #242c4b; }
+.fig-exec-contract.is-current { background: transparent; }
 .fig-exec-versions {
   list-style: none;
   margin: 4px 0 0;
@@ -7095,6 +7092,67 @@
   padding: 0 12px;
   font-size: 12px;
 }
+.fig-exec-cards > li + li {
+  border-top: 1px solid #2b3850;
+  margin-top: 8px;
+  padding-top: 8px;
+}
+.fig-tree-branch {
+  list-style: none;
+  margin: 4px 0 0 22px;
+  padding: 0 0 0 18px;
+  border-left: 1px solid #2b3850;
+}
+.fig-tree-row {
+  display: grid;
+  grid-template-columns: 22px minmax(0, 1fr) auto;
+  align-items: start;
+  gap: 8px;
+  width: 100%;
+  min-height: 62px;
+  padding: 8px 12px 8px 8px;
+  border: 0;
+  border-radius: 8px;
+  background: transparent;
+  color: inherit;
+  text-align: left;
+  cursor: pointer;
+}
+.fig-tree-row-contract { min-height: 52px; }
+.fig-tree-row-version,
+.fig-tree-row-attempt { min-height: 34px; align-items: center; }
+.fig-tree-row-attempt { min-height: 29px; }
+.fig-tree-row.is-branch,
+.fig-tree-row.is-selected { background: #242c4b; }
+.fig-tree-row.is-selected { box-shadow: inset 3px 0 0 #7477ed; }
+.fig-tree-chevron {
+  font-size: 17px;
+  font-weight: 600;
+  line-height: 24px;
+  color: #a3b0c7;
+}
+.fig-tree-chevron::before { content: "▸"; }
+details[open] > .fig-tree-row .fig-tree-chevron::before,
+details[open] > summary.fig-tree-row .fig-tree-chevron::before,
+.fig-tree-chevron.is-open::before { content: "▾"; }
+.fig-tree-chevron.is-empty::before { content: ""; }
+.fig-tree-title {
+  display: block;
+  font-size: 18px;
+  font-weight: 600;
+  line-height: 24px;
+  color: #f3f5ff;
+  overflow-wrap: anywhere;
+}
+.fig-tree-row-contract .fig-tree-title { font-size: 14px; font-weight: 500; line-height: 20px; }
+.fig-tree-row-version .fig-tree-title,
+.fig-tree-row-attempt .fig-tree-title { font-size: 13px; font-weight: 500; line-height: 19px; }
+.fig-tree-meta { display: block; margin-top: 2px; font-size: 12px; line-height: 18px; color: #a3b0c7; }
+.fig-tree-count,
+.fig-tree-status { font-size: 11px; font-weight: 600; line-height: 18px; color: #a3b0c7; }
+.fig-tree-count { color: #7477ed; }
+.fig-tree-status.is-done { color: #6cdbba; }
+.fig-tree-bullet { color: #6cdbba; font-size: 13px; }
 .fig-exec-intervention > summary,
 .fig-exec-contract > summary {
   cursor: pointer;
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index d267dbcd..e48afe74 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -258,7 +258,7 @@ html.studio-shell-lock body {
   width: 100%;
 }

-/* Page 12 — bandeau flush with the rail, panels at the native 688px. */
+/* Page 12 — bandeau flush with the rail. Panel height follows the content. */
 .studio-shell-main[data-realization-layout="1"] {
   padding: 0;
   display: flex;
@@ -319,12 +319,15 @@ html.studio-shell-lock body {
   line-height: 16px;
 }
 .studio-shell-main[data-realization-layout="1"] .fig-exec-split {
-  height: 688px;
+  flex: 1 0 auto;
+  height: auto;
+  min-height: calc(100vh - 262px);
 }
 .studio-shell-main[data-realization-layout="1"] .fig-exec-list-panel,
 .studio-shell-main[data-realization-layout="1"] .fig-exec-detail-panel {
-  height: 688px;
-  max-height: 688px;
+  height: auto;
+  min-height: 100%;
+  max-height: none;
 }
 .studio-shell-main[data-realization-layout="1"] .fig-exec-split.is-inspection {
   grid-template-columns: minmax(280px, 596fr) minmax(0, 744fr);
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
index bab801db..940f9bbc 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -2,6 +2,8 @@ import { describe, expect, it } from "vitest";
 import {
   attemptStatusLabel,
   contractStatusLabel,
+  currentVersionsByKey,
+  interventionStatusLabel,
   pilotRealizationMessage,
   presentPilotProse,
 } from "@/components/figma/realization-presentation";
@@ -38,4 +40,16 @@ describe("realization presentation", () => {
       "Document de référence — titre indisponible",
     );
   });
+
+  it("keeps the current version when a filter hides it", () => {
+    const versions = currentVersionsByKey([
+      { contractKey: "same", version: 1 },
+      { contractKey: "same", version: 2 },
+    ]);
+    expect(versions.get("same")).toBe(2);
+    expect(1 < (versions.get("same") ?? 0)).toBe(true);
+    expect(interventionStatusLabel("OPEN")).toBe("Ouverte");
+    expect(interventionStatusLabel("CLOSED")).toBe("Close");
+    expect(interventionStatusLabel("INTERNAL")).toBe("État à confirmer");
+  });
 });
