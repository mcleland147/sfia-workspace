# Review Pack — Cycle 3, finitions UX Exécution

Date : 2026-11-30 07:09 CET.
Mandat : SFIA STUDIO NEXT — R5 / ML5 / LIVRAISON 2 / LOT 1. Finition de composition et régularisation des preuves.
Candidat produit : `50247ab226ec7c9eb894cbc2dee89409e6cd251b`.
Parent : `891e7a5a47814e1bb6668b3f41202c36405d65c1`.
Tree : `a32bb6b36ea3d9b1a58c84699ad5e6095cd83862`.
Branche : `sfia/next-ml5-integrated-delivery-20261123`.
Build DEV servi : `MHsAhKIEKi6qKeVIKB1ap` sur 127.0.0.1:3100. Cursor SCRIPTED.
Couverture : créations oui, modifications oui, contenu des sections modifiées oui, diff utile oui, synthesis-only no.

## Mandat

Morris juge l'arborescence publiée à `891e7a5a` globalement satisfaisante. Ce cycle ne la rouvre pas. Il borne les panneaux comme Travail, réduit la typographie de l'instruction contractuelle, aère les trois cartes de mandat, et conserve le contexte pendant la lecture intégrale. Il régularise aussi le handoff incomplet et les preuves READY et de filtre.

## Git truth

Début : HEAD local et origin `891e7a5a47814e1bb6668b3f41202c36405d65c1`, tree `02ec87a9e984dcf58d0b7029fde252ed1e346519`, parent `36f0ec15a53d1267d294ea384e60b181b10c7a14`. `origin/main` `997897fd7cf914771e7d08e8030dc7123fab7d25`. La branche documentaire, après fetch, est `7e59f3271b40cc17f84d455d4ff49849f11d6773`. Le premier `rev-parse` local pointait un cache périmé `04c3f579` ; le distant n'avait pas divergé. Handoff d'entrée `0bda4eb4ec9fbcf2b22172bbd7a3ff29a90b9dc2`, blob `3db4ce186106edcd83c5b6247968c9fe7f2dc088`.

Fichiers temporaires exclus : `.tmp-sfia-review/`, `projects/construction/`, `projects/sfia-studio-next/web/.tmp-sfia-review/`. Aucun staged étranger.

Fin : push fast-forward `891e7a5a..50247ab2`. `git ls-remote` confirme `50247ab226ec7c9eb894cbc2dee89409e6cd251b`. Aucune PR. Aucun run sur la branche. CI NOT RUN — BY MANDATE.

## ENV-01

DEV 127.0.0.1:3100, build `MHsAhKIEKi6qKeVIKB1ap`, SCRIPTED, workspace `/tmp/sfia-next-contract-qualification-ws`. PostgreSQL 5433. Schéma 031 inchangé. RECETTE observée sans mutation : processus `68594`, port 3200, worktree `sfia-workspace-next-ml5-recette-build-61976b98be2d`, commit `61976b98be2dfdfb92e9639e2fb10c51caa3276f`, build `jPuqiNPLoh9eKUdBF_ttz`, PostgreSQL 5434. `.env.local` non modifié. Aucun appel LIVE.

Routing `3315bbae4757ad42255d16cba47d9e32be2a7842`. Template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`. Environnements `14b61f0d1265cf85fcca09b028dd09bd8c71597f`. Versioning sur main `8bc93e0fafac0f981c446e978a37f5f93d183875` (le libellé du mandat contient une coquille dans l'empreinte). Classe NO RELEASE, `0.0.0-dev`, STABLE NOT AVAILABLE, NOT ADOPTED. Aucun CKI n'a servi d'autorité d'exécution.

## Diagnostic

Avant correction, build `gKVLspt-u15WzQipMJ_03`, inspection de `tctr_172e5fec` :

- le stage mesurait 900 px de client et 1170 px de contenu, `overflow: auto` ;
- le partage mesurait 978 px, bas y 1214, au-delà du viewport 970 ;
- l'ouverture de l'instruction faisait défiler le stage et plaçait le titre à y -28 ;
- le Markdown de l'instruction était à 14 px, son titre à 20 px.

Cause : `.fig-exec-split` avait `flex: 1 0 auto` et `min-height: calc(100vh - 262px)`, et les panneaux `max-height: none`. Le parent réel de la surface est `div[data-testid=execution-surface-ml5]`, un bloc entre le stage et `.fig-cursor-realization`. Les règles posées seulement sur le partage ne pouvaient pas le borner.

Travail au même viewport : compositeur et stage s'arrêtent à y 954, soit 16 CSS px de marge basse. Conversation 284,231,668×614. Visionneuse 974,96,668×858.

## Correctif

Le stage ne défile plus. Le conteneur `execution-surface-ml5` et la surface sont `flex: 1 1 0%`, `min-height: 0`, `overflow: hidden`. Le partage prend la ligne restante. Les deux panneaux défilent à l'intérieur. Sous 1100 px, le stage redevient défilant pour ne pas imposer le modèle desktop.

L'instruction mise en forme est typographiée seulement sous `.fig-cv-instruction-read .safe-md`. `SafeMarkdown.tsx` et `.safe-md` global ne changent pas. La conversation et les documents gardent leurs portées.

Les cartes de mandat ont 20 px d'écart, 22 px de padding, 14 px sous le titre et 7 px par ligne de contrôle. Les actions sont dans `.fig-exec-mandate-actions`. Le bouton du mandat porte `execution-request-execute`.

L'ouverture de l'instruction pousse l'en-tête « ESPACE PROJET / INSTRUCTION INTÉGRALE » dans le même rendu. « Retour au contrat » referme la lecture et rétablit « Contrat d'exécution » sur la même version. Le retour aux interventions referme les deux.

L'arborescence, les retraits de 36 px, les guides, la sélection et le filtre logique ne sont pas repris.

## Mesures après correction

À 1680×970, les deux panneaux s'arrêtent à y 954, hauteur 718. Le titre reste à y 121 pendant l'instruction. Le mandat a un client de 716 et un contenu de 890. La visionneuse a un client de 674 et un contenu de 1008. Un défilement de 240 px dans la visionneuse laisse le mandat à 0 et le titre à y 121.

À 1680×1200 le partage mesure 1358×948. À 1280×900 il mesure 958×648. La marge basse reste 16 CSS px. Les retraits restent 343, 379, 415, 451.

Typographie calculée de l'instruction : titre 16 px, paragraphe 13 px, texte canonique 12 px.

Filtre ciblé `rctr_cgw_ed1bea13`, courant `tctr_172e5fec` : parent « Prêt à réaliser », « 1 affichée · 2 · version courante masquée », ligne « Version 1 · historique », courant masqué, aucun Exécuter. Ce manifeste remplace la lecture du premier contrat du DOM, qui disait à tort « En préparation ».

`tctr_172e5fec` est READY déjà réalisé : 0 Exécuter. `tctr_19033e86` sur `proj_62e2e92c` est READY courant éligible : 1 Exécuter dans le mandat. Le bouton n'a pas été activé. Le sas du même contrat reste 595,370,490×230 et se ferme par Échap. `tctr_16b0007e` est le brouillon, 0 Exécuter. `tctr_8d9ab023` reste Lecture seule.

## Captures

Dossier `projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/`.

- 12.04b-collapsed 1680x970 `6d6d5b08dbaa1eab7ad7cb9bcc3fed248bc908a3c2527df658b83a1ea1fc1ce3`
- 12.04-execution 1680x970 `e500cde80c7fc7457dda071b036618184dcd50fc334e013a879332c6ecad747a`
- 12.04-version-collapsed 1680x970 `a60c32e525e4ad8e54da405351d419751e541c2027f7516c227f43f1660fa063`
- 12.04-viewport-1200 1680x1200 `7eae298f8aa1d0e389a564a0a90ca0ff93beb50b814f89c73615b7be3399fd01`
- 12.04-viewport-narrow 1280x900 `a1a2ca2e099a0966f891f2115353b7980bcbf6cdb842d7a996a51c84a70e415f`
- 12.05-inspection 1680x970 `2f300b69479bbd906602bfc4376ff4d96480b55432983ec2d7276b18b10d9917` — `tctr_19033e86`, éligible, 1 Exécuter
- 12.05-realized 1680x970 `91a641f6805482c6394eddcefd48aabb685ab2d76351269ebdad2d9deac785af` — `tctr_172e5fec`, 0 Exécuter
- 12.14-instruction 1680x970 `a0da6a0a889a589e5c14def33117aa382fa847e0c034ed3361258cf4d5570e73`
- 12.15-execution-historical 1680x970 `f362f6b84905b61acbc7fc43d80339d514122ef0900e274d3e7fabf2e16ccf3a`
- 12.16-blocked 1680x970 `37e92d2e00795b5869b158bf9f80da81ddecda2a383273fda1c7102efe3399f2` — `tctr_16b0007e`
- 12.02-viewer 1680x970 `3e710429303f94d4112f11509cf71f96867b4aa077c589c46fe888b9d2899ead` — rectangles inchangés
- 12.03-travail 1680x970 `75ad2a4b4a0d9922e9435652a02971fc094f97fbb2a78e3c6036dbfeaab754c3` — carte 595,370,490×230

## Tests

66 tests passés, les mêmes suites que le candidat précédent : 30 unitaires et 36 PostgreSQL. Aucun test nouveau de logique métier : le correctif est de présentation. L'oracle navigateur du filtre et des cadres a été corrigé dans `page12-viewport-capture.mjs`. Le build Next s'est terminé sans erreur de type. `git diff --check` est vide.

## Réserves

Requalification cognitive positive `unchanged_applicable`, parcours navigateur Q1 vers Q2, campagne métier neuve. Non requalifiées. Aucune preuve REAL nouvelle. Le GO Nora LIVE reste consommé.

LOT 1 NOT ACCEPTED. LOT 2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Verdict

READY WITH RESERVES — DEV UX FINALIZATION COMPLETED — MORRIS REVIEW REQUIRED.

La capacité suivante, après décision de Morris, est le lot 2. Elle n'est pas engagée.

## Annexe A — diff de ce complément

`891e7a5a..50247ab2`, sources hors PNG. Les espaces de fin de ligne éventuellement présents dans le diff Git ont été retirés ici pour le contrôle du publisher. Le diff distant reste la référence exacte.

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 7bb4ad92..43102bc7 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -5969,3 +5969,14 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
 - **Statut** : SHA consigné dans le Review Pack · LOT 1 NOT ACCEPTED · LOT 2 NOT STARTED — NOT ADOPTED

+## DELIV-2026-11-30-ML5-CYCLE3-EXECUTION-UX-FINALIZATION
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Standard · lot 1 · finition UX
+- **Base** : `891e7a5a47814e1bb6668b3f41202c36405d65c1`
+- **Nature** : panneaux d'Exécution bornés comme Travail, instruction contractuelle à l'échelle du Studio, cartes de mandat aérées, en-tête de lecture intégrale. L'arborescence validée n'est pas reprise.
+- **Schéma** : 031 inchangé · aucune migration
+- **Build DEV** : `MHsAhKIEKi6qKeVIKB1ap` · 127.0.0.1:3100 · SCRIPTED
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Statut** : SHA consigné dans le Review Pack · LOT 1 NOT ACCEPTED · LOT 2 NOT STARTED — NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
index bb63e6c2..69a4e222 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
@@ -86,3 +86,13 @@ Les largeurs à 1680×970 restent liste 553, détail 787, écart 18, mandat 596.
 Les titres métier longs occupent plusieurs lignes. Ils ne sont pas comparés à la largeur d'un titre court de maquette. Le titre canonique reste dans l'attribut `title` et dans le texte affiché. Aucun titre court n'a été persisté.

 La version READY `tctr_172e5fec` a déjà une tentative terminée. Exécuter n'est donc pas proposé. Ce n'est pas un oubli de bouton : la condition d'éligibilité existante est conservée. Le brouillon `tctr_16b0007e` est un autre état, « Non exécutable », sans Exécuter. L'historique `tctr_8d9ab023` reste « Lecture seule ».
+
+## 30 novembre 2026 — délimitation et instruction
+
+Build servi `MHsAhKIEKi6qKeVIKB1ap`. Avant correction, l'inspection de `tctr_172e5fec` poussait le partage à une hauteur de 978 px et un bas à 1214. Le stage défilait. L'ouverture de l'instruction amenait le titre à y -28. Le corps Markdown mesurait 14 px et son titre 20 px.
+
+Après correction, à 1680×970, les deux panneaux s'arrêtent à y 954, comme le bas de Travail. Le titre reste à y 121, y compris pendant l'instruction. Le mandat défile en interne : client 716, contenu 890. La visionneuse défile seule : client 674, contenu 1008. Faire défiler la visionneuse laisse le mandat à scroll 0.
+
+À 1680×1200 le partage mesure 1358×948. À 1280×900 il mesure 958×648. Dans les deux cas, la marge basse reste 16 CSS px.
+
+L'instruction mise en forme mesure 16 px pour le premier titre, 13 px pour le paragraphe, 12 px pour le texte canonique. Le filtre ciblé sur `rctr_cgw_ed1bea13` donne le parent « Prêt à réaliser » et « version courante masquée », la ligne « Version 1 · historique », et aucun Exécuter. La version courante `tctr_172e5fec` est masquée. Le parcours éligible distinct est `tctr_19033e86` sur `proj_62e2e92c` : un bouton Exécuter dans le mandat, sans déclenchement. Le sas de ce même contrat reste 595,370,490×230 et se ferme par Échap.
diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
index f1aa26c6..f88d3dc3 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
@@ -73,3 +73,13 @@ Une tentative refusée n'utilise pas le vert de la réalisation terminée. Refus
 Le panneau 12.05 est composé de l'identification, du titre, du statut, puis des cartes Mandat et portée, Contrôles préalables et Tentatives. Les contrôles sont des lignes distinctes. La transmission intégrale vers Cursor est déclarée non établie. Les six volets de la visionneuse partagée portent les intitulés de la frame : Mission et résultats ; Périmètre et effets ; Exécuteur, capacités et autorité ; Limites, arrêt et réversibilité ; Vérifications, preuves et sources ; Identité, version et intégrité.

 L'en-tête d'inspection est « ESPACE PROJET / CONTRAT D'EXÉCUTION », titre « Contrat d'exécution ». Le retour aux interventions rétablit l'en-tête Exécution. Les largeurs contractées restent liste 553, détail 787, mandat 596, consultation 744, écart 18. La hauteur reste adaptative.
+
+## Délimitation — finition du 30 novembre 2026
+
+Morris demande que les deux panneaux d'Exécution restent délimités comme Travail. La référence mesurée à 1680×970 est le bas du compositeur et du stage Travail, à y 954, soit 16 CSS px sous le viewport de 970. Ce n'est pas une hauteur fixe de 688 px.
+
+Le stage d'Exécution ne défile pas. Le conteneur de la surface et le partage prennent l'espace restant après l'en-tête. Les deux panneaux partagent la même limite basse. Le contenu plus long défile dans le panneau, ou dans la visionneuse lorsqu'elle occupe le panneau de droite. L'ouverture de l'instruction ne déplace pas l'en-tête.
+
+La lecture intégrale porte l'en-tête « ESPACE PROJET / INSTRUCTION INTÉGRALE », titre « Instruction intégrale du contrat », sous-titre « Lecture de l'instruction exacte avant autorisation. » « Retour au contrat » referme cette lecture et rétablit « Contrat d'exécution » sur la même version.
+
+L'instruction mise en forme, dans sa portée propre, est à 16 px pour le titre principal, 14 px pour une section de second niveau, 13 px pour le corps, et 12 px pour le texte canonique monospace. Le moteur Markdown partagé n'est pas modifié. Les cartes de mandat sont séparées de 20 px, avec un padding interne de 22 px.
diff --git a/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs b/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
index 89b6f8c3..8da8abae 100644
--- a/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
+++ b/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
@@ -207,19 +207,18 @@ async function main() {
   });
   if (readyEarly) {
     await page.getByTestId("execution-status-filter").selectOption("draft");
-    const filter = await page.evaluate((readyId) => {
-      const status = document.querySelector(".fig-tree-row-contract .fig-tree-status")?.textContent ?? "";
-      const meta = document.querySelector(".fig-tree-row-contract .fig-tree-meta")?.textContent ?? "";
-      const ready = document.querySelector(`[data-testid="contract-select-${readyId}"]`);
-      const historical = document.querySelector("[data-historical='1']");
-      return {
-        parentStatus: status.trim(),
-        parentMeta: meta.replace(/\s+/g, " ").trim(),
-        readyVisible: Boolean(ready && ready.getClientRects().length),
-        historicalVisible: Boolean(historical && historical.getClientRects().length),
-        executeCount: document.querySelectorAll("[data-testid=contract-request-execute]").length,
-      };
-    }, readyEarly.id);
+    const parent = page.getByTestId(`contract-key-${readyEarly.contractKey}`);
+    if (!(await parent.locator("[data-historical='1']").isVisible().catch(() => false))) {
+      await parent.locator("summary").click();
+    }
+    const filter = {
+      contractKey: readyEarly.contractKey,
+      currentId: readyEarly.id,
+      parent: (await parent.locator("summary").innerText()).replace(/\s+/g, " ").trim(),
+      readyVisible: await page.getByTestId(`contract-select-${readyEarly.id}`).isVisible(),
+      historical: await parent.locator("[data-historical='1']").innerText(),
+      executeCount: await page.getByTestId("execution-request-execute").count(),
+    };
     shots[shots.length - 1].filter = filter;
     await page.getByTestId("execution-status-filter").selectOption("all");
   }
@@ -277,10 +276,19 @@ async function main() {
     await page.getByTestId("contract-viewer").waitFor({ timeout: 10_000 });
     await page.getByTestId("execution-mandate").waitFor({ timeout: 10_000 });
     await page.getByRole("heading", { name: "Contrat d'exécution" }).waitFor({ timeout: 10_000 });
-    await shot("12.05-inspection");
+    await shot("12.05-realized");
     shots[shots.length - 1].contractId = readyContract?.id ?? null;
-    shots[shots.length - 1].executeButtons = await page.getByTestId("contract-request-execute").count();
+    shots[shots.length - 1].executeButtons = await page.getByTestId("execution-request-execute").count();
     shots[shots.length - 1].heading = await page.getByTestId("project-surface-title").innerText();
+    shots[shots.length - 1].frames = await page.evaluate(() => {
+      const box = (selector) => {
+        const el = document.querySelector(selector);
+        if (!el) return null;
+        const r = el.getBoundingClientRect();
+        return { y: Math.round(r.y), h: Math.round(r.height), bottom: Math.round(r.bottom), client: el.clientHeight, scroll: el.scrollHeight };
+      };
+      return { stage: box("[data-testid=project-ml5-realization-stage]"), split: box("[data-testid=execution-split]"), mandate: box("[data-testid=execution-mandate]"), detail: box("[data-testid=execution-detail]") };
+    });
     shots[shots.length - 1].boxes = await boxes([
       "[data-testid=execution-mandate]",
       "[data-testid=execution-detail]",
@@ -292,11 +300,34 @@ async function main() {
     if (await toggle.isVisible().catch(() => false)) {
       await toggle.click();
       await page.locator(".fig-contract-viewer.is-instruction-open").waitFor({ timeout: 5_000 });
+      await page.getByRole("heading", { name: "Instruction intégrale du contrat" }).waitFor({ timeout: 10_000 });
+      await page.getByTestId("contract-instruction-canonical").locator("summary").click();
       await shot("12.14-instruction");
+      shots[shots.length - 1].heading = await page.getByTestId("project-surface-title").innerText();
+      shots[shots.length - 1].contractId = readyContract?.id ?? null;
+      shots[shots.length - 1].type = await page.evaluate(() => {
+        const md = document.querySelector(".fig-cv-instruction-read .safe-md");
+        const heading = md?.querySelector("h1, h2, h3");
+        const paragraph = md?.querySelector("p");
+        const canonical = document.querySelector(".fig-contract-instruction-full");
+        const read = (el) => el ? getComputedStyle(el).fontSize : null;
+        const title = document.querySelector("[data-testid=project-surface-title]");
+        return {
+          titleY: title ? Math.round(title.getBoundingClientRect().y) : null,
+          markdown: read(md),
+          section: read(heading),
+          paragraph: read(paragraph),
+          canonical: read(canonical),
+        };
+      });
       shots[shots.length - 1].boxes = await boxes([
         "[data-testid=contract-instruction]",
         "[data-testid=contract-instruction-full]",
       ]);
+      await page.getByRole("button", { name: "Retour au contrat" }).click();
+      await page.getByRole("heading", { name: "Contrat d'exécution" }).waitFor();
+      shots[shots.length - 1].returnedHeading = await page.getByTestId("project-surface-title").innerText();
+      shots[shots.length - 1].returnedContract = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
     }
   }
   await page.getByTestId("execution-back-to-interventions").click();
@@ -478,6 +509,32 @@ async function main() {
     status: contract.status,
     createdAt: contract.createdAt ?? null,
   }));
+  const eligibleProject = "proj_62e2e92c-f57a-498b-a36c-6f4be9cf0523";
+  const eligibleContract = "tctr_19033e86-5362-409c-bfdf-89bf27c3a901";
+  await readySurface(`/projects/${eligibleProject}?surface=execution`);
+  const eligibleSelect = page.getByTestId(`contract-select-${eligibleContract}`);
+  if (!(await eligibleSelect.isVisible().catch(() => false))) {
+    await eligibleSelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]").locator("> summary").click();
+    await eligibleSelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]").locator("summary").click();
+  }
+  await eligibleSelect.click();
+  await page.getByTestId("contract-consult").click();
+  await page.getByTestId("execution-request-execute").waitFor();
+  await page.getByRole("heading", { name: "Contrat d'exécution" }).waitFor();
+  await shot("12.05-inspection");
+  shots[shots.length - 1].contractId = eligibleContract;
+  shots[shots.length - 1].executeButtons = await page.getByTestId("execution-request-execute").count();
+  shots[shots.length - 1].viewerExecuteButtons = await page.getByTestId("contract-request-execute").count();
+  shots[shots.length - 1].heading = await page.getByTestId("project-surface-title").innerText();
+  shots[shots.length - 1].frames = await page.evaluate(() => {
+    const box = (selector) => {
+      const el = document.querySelector(selector);
+      if (!el) return null;
+      const r = el.getBoundingClientRect();
+      return { y: Math.round(r.y), h: Math.round(r.height), bottom: Math.round(r.bottom), client: el.clientHeight, scroll: el.scrollHeight };
+    };
+    return { split: box("[data-testid=execution-split]"), mandate: box("[data-testid=execution-mandate]"), detail: box("[data-testid=execution-detail]"), titleY: Math.round(document.querySelector("[data-testid=project-surface-title]").getBoundingClientRect().y) };
+  });
   await readySurface(`/projects/${PROJECT}?surface=projet`);
   const shell = await page.locator("[data-testid=studio-shell-main]").getAttribute("data-realization-layout");
   shots.push({ name: "shell-projet", realizationLayout: shell });
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 4246e21d..145fc7c6 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -332,6 +332,7 @@ export default function ProjectPage() {
   }>({ ready: false, repositoryIds: [], attemptIds: [] });
   const [surface, setSurface] = useState<Surface>(() => parseSurface(searchParams.get("surface")) ?? "travail");
   const [executionInspecting, setExecutionInspecting] = useState(false);
+  const [executionInstruction, setExecutionInstruction] = useState(false);
   const [draft, setDraft] = useState("");
   /** Figma 12.09 — durable retirable D8 dossier ref (survives draft edits). */
   const [dossierAttachment, setDossierAttachment] =
@@ -3705,13 +3706,19 @@ export default function ProjectPage() {
       documentHero={documentHero}
       travailHero={travailHero}
       executionHero={
-        surface === "execution" && executionInspecting
+        surface === "execution" && executionInstruction
           ? {
-              kicker: "ESPACE PROJET  /  CONTRAT D'EXÉCUTION",
-              title: "Contrat d'exécution",
-              sub: "Une version inspectable et son instruction. La transmission intégrale vers Cursor n'est pas encore établie.",
+              kicker: "ESPACE PROJET  /  INSTRUCTION INTÉGRALE",
+              title: "Instruction intégrale du contrat",
+              sub: "Lecture de l'instruction exacte avant autorisation.",
             }
-          : null
+          : surface === "execution" && executionInspecting
+            ? {
+                kicker: "ESPACE PROJET  /  CONTRAT D'EXÉCUTION",
+                title: "Contrat d'exécution",
+                sub: "Une version inspectable et son instruction. La transmission intégrale vers Cursor n'est pas encore établie.",
+              }
+            : null
       }
     >
       <PersonalSpaceOpenSignal
@@ -4330,6 +4337,7 @@ export default function ProjectPage() {
             mode="execution"
             focusContractId={executionContractId}
             onInspectionChange={setExecutionInspecting}
+            onInstructionChange={setExecutionInstruction}
             onDiscussWithNora={(att) => {
               setDossierAttachment(att);
               // Keep composer free for the Pilote's next ask — dossier is a chip (12.09).
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 7c1c7e1f..b702532f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -310,7 +310,9 @@ export function ContractViewer(props: {
           data-testid="contract-instruction-toggle"
           onClick={props.onToggleInstruction}
         >
-          Lire l&apos;instruction exacte de la version {c.version}
+          {props.instructionExpanded
+            ? "Retour au contrat"
+            : `Lire l'instruction exacte de la version ${c.version}`}
         </button>
         <div
           className={
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 56a146ef..20a0d485 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -100,6 +100,7 @@ export function CursorRealizationSurface(props: {
   }) => void;
   /** MP-08 — after a successful pilot consultation of attempt/bilan (no mutation). */
   onInspectionChange?: (inspecting: boolean) => void;
+  onInstructionChange?: (reading: boolean) => void;
   onPilotConsulted?: (item: {
     kind: "execution" | "result" | "bilan" | "proof";
     attemptId: string;
@@ -125,9 +126,15 @@ export function CursorRealizationSurface(props: {
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
   const [versionOpen, setVersionOpen] = useState<Record<string, boolean>>({});
   const notifyInspection = props.onInspectionChange;
+  const notifyInstruction = props.onInstructionChange;
+  const setInstruction = (next: boolean) => {
+    setInstructionExpanded(next);
+    notifyInstruction?.(next);
+  };
   const setInspection = (next: boolean) => {
     setInspecting(next);
     notifyInspection?.(next);
+    if (!next) setInstruction(false);
   };
   const [bilan, setBilan] = useState<{
     verdict: string;
@@ -864,7 +871,7 @@ export function CursorRealizationSurface(props: {
                   )}
                   <p>Une nouvelle réalisation reste un acte explicite. Un état terminal ne prouve pas la conformité.</p>
                 </section>
-                <div className="fig-exec-filters">
+                <div className="fig-exec-mandate-actions">
                   <button type="button" className="btn secondary" data-testid="execution-back-to-interventions" onClick={() => setInspection(false)}>
                     Retour aux interventions
                   </button>
@@ -884,6 +891,7 @@ export function CursorRealizationSurface(props: {
                     <button
                       type="button"
                       className="btn"
+                      data-testid="execution-request-execute"
                       disabled={busy}
                       onClick={() => void prepareFromContract(selectedContract)}
                     >
@@ -1168,7 +1176,7 @@ export function CursorRealizationSurface(props: {
                 <ContractViewer
                   contract={viewerModel}
                   instructionExpanded={instructionExpanded}
-                  onToggleInstruction={() => setInstructionExpanded((v) => !v)}
+                  onToggleInstruction={() => setInstruction(!instructionExpanded)}
                   onClose={() => setInspection(false)}
                   onRequestExecute={
                     selectedExecutable
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 08111a3c..ddf61464 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7007,6 +7007,14 @@
   border-radius: 10px;
   background: #151d2c;
 }
+.fig-exec-detail-panel {
+  display: flex;
+  flex-direction: column;
+}
+.fig-exec-detail-panel > .fig-contract-viewer {
+  flex: 1 1 auto;
+  min-height: 0;
+}
 .fig-exec-contract {
   display: block;
   padding: 0;
@@ -7167,22 +7175,30 @@
 .fig-tree-status.is-confirm,
 .fig-tree-bullet.is-confirm { color: #e0a36c; }
 .fig-mandate-card {
-  margin: 12px 0;
-  padding: 18px;
+  margin: 20px 0 0;
+  padding: 22px 22px 18px;
   border: 1px solid #2b3850;
   border-radius: 10px;
   background: #1b2639;
 }
 .fig-mandate-card h4 {
-  margin: 0 0 10px;
+  margin: 0 0 14px;
   font-size: 15px;
   line-height: 19px;
   font-weight: 600;
   color: #f3f5ff;
 }
 .fig-mandate-card p,
-.fig-mandate-card li { margin: 0 0 8px; font-size: 13px; line-height: 18px; color: #a3b0c7; }
-.fig-preflight-line { display: flex; justify-content: space-between; gap: 12px; }
+.fig-mandate-card li { margin: 0 0 10px; font-size: 13px; line-height: 20px; color: #a3b0c7; }
+.fig-mandate-card p:last-child,
+.fig-mandate-card li:last-child { margin-bottom: 0; }
+.fig-preflight-line { display: flex; justify-content: space-between; gap: 16px; padding: 7px 0; }
+.fig-exec-mandate-actions {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 10px;
+  margin-top: 22px;
+}
 .fig-preflight-line strong { color: #f3f5ff; font-weight: 500; }
 .fig-cv-transmission {
   margin: 8px 0 12px;
@@ -7240,9 +7256,40 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   font-size: 13px;
   line-height: 40px;
 }
-.fig-contract-viewer.is-instruction-open .fig-cv-instruction-read {
-  max-height: 445px;
-  overflow: auto;
+.fig-cv-instruction-read .safe-md {
+  font-size: 13px;
+  line-height: 1.55;
+}
+.fig-cv-instruction-read .safe-md h1 {
+  font-size: 16px;
+  font-weight: 600;
+  line-height: 1.35;
+  margin: 0 0 8px;
+}
+.fig-cv-instruction-read .safe-md h2 {
+  font-size: 14px;
+  font-weight: 600;
+  line-height: 1.35;
+  margin: 12px 0 6px;
+}
+.fig-cv-instruction-read .safe-md h3,
+.fig-cv-instruction-read .safe-md h4 {
+  font-size: 13px;
+  font-weight: 600;
+  line-height: 1.4;
+  margin: 10px 0 4px;
+}
+.fig-cv-instruction-read .safe-md p,
+.fig-cv-instruction-read .safe-md li,
+.fig-cv-instruction-read .safe-md td,
+.fig-cv-instruction-read .safe-md th {
+  font-size: 13px;
+  line-height: 1.55;
+}
+.fig-cv-instruction-read .safe-md pre,
+.fig-cv-instruction-read .safe-md code {
+  font-size: 12px;
+  line-height: 1.45;
 }
 .fig-exec-cards {
   list-style: none;
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index e48afe74..6c8ba398 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -286,8 +286,8 @@ html.studio-shell-lock body {
   flex: 1 1 auto;
   min-height: 0;
   max-height: none;
-  overflow: auto;
-  padding: 30px 38px 26px;
+  overflow: hidden;
+  padding: 30px 38px 16px;
   gap: 18px;
   box-sizing: border-box;
 }
@@ -318,16 +318,37 @@ html.studio-shell-lock body {
   font-size: 13px;
   line-height: 16px;
 }
+.studio-shell-main[data-realization-layout="1"] [data-testid="execution-surface-ml5"],
+.studio-shell-main[data-realization-layout="1"] .fig-cursor-realization {
+  flex: 1 1 0%;
+  min-height: 0;
+  display: flex;
+  flex-direction: column;
+  overflow: hidden;
+}
 .studio-shell-main[data-realization-layout="1"] .fig-exec-split {
-  flex: 1 0 auto;
+  flex: 1 1 0%;
+  min-height: 0;
   height: auto;
-  min-height: calc(100vh - 262px);
+  overflow: hidden;
+  grid-template-rows: minmax(0, 1fr);
 }
 .studio-shell-main[data-realization-layout="1"] .fig-exec-list-panel,
 .studio-shell-main[data-realization-layout="1"] .fig-exec-detail-panel {
+  min-height: 0;
   height: auto;
-  min-height: 100%;
   max-height: none;
+  overflow: auto;
+}
+@media (max-width: 1100px) {
+  .studio-shell-main[data-realization-layout="1"] .project-ml5-realization-stage {
+    overflow: auto;
+  }
+  .studio-shell-main[data-realization-layout="1"] .fig-exec-split {
+    flex: 1 0 auto;
+    overflow: visible;
+    grid-template-rows: auto;
+  }
 }
 .studio-shell-main[data-realization-layout="1"] .fig-exec-split.is-inspection {
   grid-template-columns: minmax(280px, 596fr) minmax(0, 744fr);
```

## Annexe B — régularisation du différentiel précédent

`36f0ec15..891e7a5a`, sources hors PNG. Cette annexe comble l'absence de diff dans le handoff `0bda4eb4`. Elle ne décrit pas le présent complément. Les espaces de fin de ligne éventuellement présents dans le diff Git ont été retirés ici. Le diff distant reste la référence exacte.

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index f7ede0b8..7bb4ad92 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -5958,3 +5958,14 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
 - **Statut** : SHA consigné dans le Review Pack · NOT ACCEPTED · lot 2 non engagé — NOT ADOPTED

+## DELIV-2026-11-30-ML5-CYCLE3-EXECUTION-UX-REMEDIATION
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Standard · lot 1 · correctif UX
+- **Base** : `36f0ec15a53d1267d294ea384e60b181b10c7a14`
+- **Nature** : retraits réels de l'arborescence, sélection limitée à l'objet choisi, repli des tentatives, mandat composé en cartes, en-tête de consultation, signal distinct d'une tentative refusée. La version courante affichée par un contrat est calculée sur toutes ses versions, pas sur le seul sous-ensemble filtré.
+- **Schéma** : 031 inchangé · aucune migration
+- **Build DEV** : `gKVLspt-u15WzQipMJ_03` · 127.0.0.1:3100 · SCRIPTED
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Statut** : SHA consigné dans le Review Pack · LOT 1 NOT ACCEPTED · LOT 2 NOT STARTED — NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
index 43197803..bb63e6c2 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
@@ -57,3 +57,32 @@ Le titre d'intervention est en 18 px. Le compteur est distinct. La branche qui c
 Une référence documentaire valide du fil, « Besoin du prototype local », ouvre la visionneuse D4 existante à 974,96,668×858. Aucun partage documentaire nouveau n'a été ajouté.

 12.04, 12.05 et 12.14 conservent les rectangles d'Exécution déjà tenus à 0 CSS px sur le même build. Le stage documentaire, après un clic sur une référence de document qui n'a pas ouvert la visionneuse, reste la composition normale : conversation 284,231,965×614 et colonne 1274,96,368×858. Le partage 50/50 du contrat n'a pas été appliqué à cette surface.
+
+## 30 novembre 2026 — remédiation de la hiérarchie
+
+Build servi `gKVLspt-u15WzQipMJ_03`, 127.0.0.1:3100, Playwright 1680×970, DPR 1, polices chargées. Le build précédent `PTZG014MB6NHFen9nYJGL` a servi de mesure avant correction.
+
+Avant correction, les titres d'intervention, de contrat et de version étaient à x 343, 344 et 345. La branche calculée avait marge 0, padding 0 et `display: flex`. Les règles génériques `.fig-cursor-realization ul` et `li` annulaient le retrait.
+
+Après correction, la même branche calcule `display: block`, marge gauche 18 px et padding gauche 18 px. Les titres sont à x 343, 379, 415 et 451. Les écarts sont 36, 36 et 36 CSS px, soit le retrait contracté de la frame. La version sélectionnée a le fond `rgb(36, 44, 75)` et la barre interne `rgb(116, 119, 237)`. La ligne de contrat mesurée n'a pas ce fond. La puce d'une tentative refusée est `rgb(240, 168, 168)`. La puce d'une réalisation terminée reste `rgb(108, 219, 186)`.
+
+Le repli d'une version masque ses tentatives et conserve la version historique voisine. Le filtre « En préparation » sur le contrat `rctr_cgw_ed1bea13` laisse le parent au statut « Prêt à réaliser », avec le texte « 1 affichée · 2 · version courante masquée ». La seule version visible est « Version 1 · historique ». Aucun Exécuter n'apparaît.
+
+Les largeurs à 1680×970 restent liste 553, détail 787, écart 18, mandat 596. À 1680×1200 le partage mesure 1358×938. À 1280×900 il mesure 958×770. La hauteur 688 n'est pas revenue.
+
+| Région | Figma | Runtime | Delta | Verdict |
+|---|---|---|---|---|
+| Largeurs 12.04 | 553 / 787 / écart 18 | 553 / 787 / écart 18 | 0 | tenu |
+| Retraits de titres | +36 px par niveau | 343, 379, 415, 451 | 36 px par niveau | tenu |
+| Sélection | contexte sur l'intervention, barre sur l'objet | fond seulement sur l'intervention ouverte qui contient la sélection ; barre sur la version | 0 de rôle | tenu |
+| Repli 12.04b | interventions fermées | deux interventions fermées, contexte conservé | 0 | tenu |
+| Chevron de version | replie les tentatives | tentatives absentes après repli | 0 | tenu |
+| Tentative refusée | pas le signal de succès | `#f0a8a8`, distinct du vert | 0 | tenu |
+| Mandat 12.05 | cartes et lignes de contrôle | trois cartes, quatre lignes, transmission non établie | composition tenue | tenu |
+| En-tête d'inspection | Contrat d'exécution | kicker et titre lus sur la capture | 0 | tenu |
+| Sas 12.03 | 595,370,490×230 | 595,370,490×230 | 0 | tenu |
+| Travail 12.02 | conversation 284,231,668×614 ; visionneuse 974,96,668×858 ; compositeur 284,869 | 284,231,668×614 ; 974,96,668×858 ; 284,870 | 1 CSS px en y, déjà connu | tenu |
+
+Les titres métier longs occupent plusieurs lignes. Ils ne sont pas comparés à la largeur d'un titre court de maquette. Le titre canonique reste dans l'attribut `title` et dans le texte affiché. Aucun titre court n'a été persisté.
+
+La version READY `tctr_172e5fec` a déjà une tentative terminée. Exécuter n'est donc pas proposé. Ce n'est pas un oubli de bouton : la condition d'éligibilité existante est conservée. Le brouillon `tctr_16b0007e` est un autre état, « Non exécutable », sans Exécuter. L'historique `tctr_8d9ab023` reste « Lecture seule ».
diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
index 3bc2c80e..f1aa26c6 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
@@ -54,3 +54,22 @@ Géométrie relue le 30 novembre par le MCP Figma, coordonnées absolues dans la
 Source de composition : page 5 `700:38`, visionneuse document `701:363`, visionneuse Git `701:406`. Frames corrigées : 12.02 `1211:117`, 12.03 `1211:676`, 12.15 `1517:1173`, 12.16 `1517:1255`.

 12.15 masque Exécuter et affiche « Lecture seule ». 12.16 masque Exécuter et affiche « Non exécutable ». Le sas 12.03 est une carte x 595, y 370, largeur 490, hauteur 230, avec Non et Oui.
+
+## Hiérarchie interne — remédiation du 30 novembre 2026
+
+Source relue sur les frames natives, sans modification Figma. Arborescence 12.04 `1544:1148`, repli 12.04b `1544:1231`, consultation 12.05 `1211:424`. Les abscisses ci-dessous sont relatives à l'arbre, pas à la frame entière.
+
+| Niveau | Retrait | Typographie | Sélection |
+|---|---|---|---|
+| Intervention | titre vers x 64 | 18 px, semibold, interligne 24 | fond `#242c4b` si la sélection est dans la branche, sans barre |
+| Contrat | +36 px, titre vers x 100 | 14 px, medium, interligne 20 | aucun fond de sélection |
+| Version | +36 px, titre vers x 134 | 13 px, medium, interligne 19 | fond `#242c4b` et barre 3 px `#7477ed` seulement si cette version est l'objet sélectionné |
+| Tentative | +36 px, titre vers x 170 | 13 px compact | même traitement, seulement si la tentative est sélectionnée |
+
+Le compteur d'intervention est sur la ligne de métadonnées, en 11 px `#7477ed`. Il ne réserve pas une colonne sur toute la hauteur du titre. Les statuts de contrat, de version et de tentative sont sur la même ligne que leur métadonnée. Les guides sont `#2b3850` : un segment vertical qui s'arrête au dernier enfant, et un trait horizontal de rattachement. Le repli 12.04b ne montre que les interventions. Le contexte de sélection reste visible sans rouvrir la branche.
+
+Une tentative refusée n'utilise pas le vert de la réalisation terminée. Refus `#f0a8a8`, attente `#d7c07a`, réalisation engagée `#9eb6e8`, terminée `#6cdbba`, état à confirmer `#e0a36c`. Terminée ne signifie pas conforme.
+
+Le panneau 12.05 est composé de l'identification, du titre, du statut, puis des cartes Mandat et portée, Contrôles préalables et Tentatives. Les contrôles sont des lignes distinctes. La transmission intégrale vers Cursor est déclarée non établie. Les six volets de la visionneuse partagée portent les intitulés de la frame : Mission et résultats ; Périmètre et effets ; Exécuteur, capacités et autorité ; Limites, arrêt et réversibilité ; Vérifications, preuves et sources ; Identité, version et intégrité.
+
+L'en-tête d'inspection est « ESPACE PROJET / CONTRAT D'EXÉCUTION », titre « Contrat d'exécution ». Le retour aux interventions rétablit l'en-tête Exécution. Les largeurs contractées restent liste 553, détail 787, mandat 596, consultation 744, écart 18. La hauteur reste adaptative.
diff --git a/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs b/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
index 331bc8a2..89b6f8c3 100644
--- a/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
+++ b/projects/sfia-studio-next/web/scripts/page12-viewport-capture.mjs
@@ -146,13 +146,83 @@ async function main() {
     await openBranches.nth(index).click();
   }
   await shot("12.04b-collapsed");
-  const firstIntervention = page.locator("[data-testid^=intervention-] > summary").first();
-  await firstIntervention.click();
-  await page.locator(".fig-exec-contract").first().waitFor({ timeout: 15_000 });
-  const firstContract = page.locator(".fig-exec-contract > summary").first();
-  await firstContract.click();
-  await page.locator(".fig-tree-row-version").first().click();
+  const listedEarly = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
+  const earlyBody = await listedEarly.json();
+  const readyEarly = (earlyBody.contracts ?? []).find((contract) => contract.status === "READY");
+  const versionTarget = readyEarly
+    ? page.getByTestId(`contract-select-${readyEarly.id}`)
+    : page.locator(".fig-tree-row-version").first();
+  if (!(await versionTarget.isVisible().catch(() => false))) {
+    await versionTarget.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]").locator("> summary").click();
+    await versionTarget.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]").locator("summary").click();
+  }
+  await versionTarget.click();
+  await page.locator(".fig-tree-row-attempt").first().waitFor({ timeout: 10_000 }).catch(() => undefined);
   await shot("12.04-execution");
+  shots[shots.length - 1].indents = await page.evaluate(() => {
+    const x = (selector) => {
+      const el = document.querySelector(selector);
+      return el ? Math.round(el.getBoundingClientRect().x) : null;
+    };
+    return {
+      intervention: x(".fig-tree-row-intervention .fig-tree-title"),
+      contract: x(".fig-tree-row-contract .fig-tree-title"),
+      version: x(".fig-tree-row-version .fig-tree-title"),
+      attempt: x(".fig-tree-row-attempt .fig-tree-title"),
+    };
+  });
+  shots[shots.length - 1].styles = await page.evaluate(() => {
+    const pick = (selector) => {
+      const el = document.querySelector(selector);
+      if (!el) return null;
+      const s = getComputedStyle(el);
+      const r = el.getBoundingClientRect();
+      return {
+        x: Math.round(r.x),
+        y: Math.round(r.y),
+        w: Math.round(r.width),
+        h: Math.round(r.height),
+        margin: s.margin,
+        padding: s.padding,
+        display: s.display,
+        fontSize: s.fontSize,
+        fontWeight: s.fontWeight,
+        lineHeight: s.lineHeight,
+        color: s.color,
+        background: s.backgroundColor,
+        borderLeft: `${s.borderLeftWidth} ${s.borderLeftStyle} ${s.borderLeftColor}`,
+        boxShadow: s.boxShadow,
+      };
+    };
+    return {
+      branch: pick("ul.fig-tree-branch"),
+      item: pick("li.fig-tree-item"),
+      intervention: pick(".fig-tree-row-intervention"),
+      contract: pick(".fig-tree-row-contract"),
+      version: pick(".fig-tree-row-version.is-selected"),
+      attempt: pick(".fig-tree-row-attempt"),
+      refusedBullet: pick("[data-attempt-tone=refused] .fig-tree-bullet"),
+      doneBullet: pick("[data-attempt-tone=done] .fig-tree-bullet"),
+    };
+  });
+  if (readyEarly) {
+    await page.getByTestId("execution-status-filter").selectOption("draft");
+    const filter = await page.evaluate((readyId) => {
+      const status = document.querySelector(".fig-tree-row-contract .fig-tree-status")?.textContent ?? "";
+      const meta = document.querySelector(".fig-tree-row-contract .fig-tree-meta")?.textContent ?? "";
+      const ready = document.querySelector(`[data-testid="contract-select-${readyId}"]`);
+      const historical = document.querySelector("[data-historical='1']");
+      return {
+        parentStatus: status.trim(),
+        parentMeta: meta.replace(/\s+/g, " ").trim(),
+        readyVisible: Boolean(ready && ready.getClientRects().length),
+        historicalVisible: Boolean(historical && historical.getClientRects().length),
+        executeCount: document.querySelectorAll("[data-testid=contract-request-execute]").length,
+      };
+    }, readyEarly.id);
+    shots[shots.length - 1].filter = filter;
+    await page.getByTestId("execution-status-filter").selectOption("all");
+  }
   shots[shots.length - 1].boxes = await boxes([
     "[data-testid=studio-rail]",
     "[data-testid=project-space-header]",
@@ -165,12 +235,52 @@ async function main() {
     "[data-testid=project-surface-title]",
     "[data-testid=contract-consult]",
   ]);
+  const versionToggle = page.locator("details[open] [data-testid^=version-toggle-]:not([disabled])").first();
+  if (await versionToggle.isVisible().catch(() => false)) {
+    await versionToggle.click();
+    await page.locator("[data-testid^=attempt-row-]").first().waitFor({ state: "hidden", timeout: 5_000 }).catch(() => {});
+    await shot("12.04-version-collapsed");
+    await versionToggle.click();
+    await page.locator("[data-testid^=attempt-row-]").first().waitFor({ timeout: 5_000 });
+  }
+  for (const viewport of [
+    { name: "12.04-viewport-1200", width: 1680, height: 1200 },
+    { name: "12.04-viewport-narrow", width: 1280, height: 900 },
+  ]) {
+    await page.setViewportSize({ width: viewport.width, height: viewport.height });
+    await page.evaluate(() => window.scrollTo(0, 0));
+    const file = path.join(OUT, `${viewport.name}.png`);
+    await page.screenshot({ path: file, fullPage: false, animations: "disabled" });
+    const size = pngSize(file);
+    const hash = createHash("sha256").update(fs.readFileSync(file)).digest("hex");
+    const split = await page.locator("[data-testid=execution-split]").evaluate((node) => {
+      const rect = node.getBoundingClientRect();
+      return { h: Math.round(rect.height), w: Math.round(rect.width) };
+    });
+    shots.push({ name: viewport.name, png: { ...size, sha256: hash }, split });
+  }
+  await page.setViewportSize({ width: 1680, height: 970 });
+  const listed = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
+  const listedBody = await listed.json();
+  const readyContract = (listedBody.contracts ?? []).find((contract) => contract.status === "READY");
+  if (readyContract) {
+    const readySelect = page.getByTestId(`contract-select-${readyContract.id}`);
+    if (!(await readySelect.isVisible().catch(() => false))) {
+      await readySelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]").locator("> summary").click();
+      await readySelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]").locator("summary").click();
+    }
+    await readySelect.click();
+  }
   const consult = page.getByTestId("contract-consult");
   if (await consult.isVisible().catch(() => false)) {
     await consult.click();
     await page.getByTestId("contract-viewer").waitFor({ timeout: 10_000 });
     await page.getByTestId("execution-mandate").waitFor({ timeout: 10_000 });
+    await page.getByRole("heading", { name: "Contrat d'exécution" }).waitFor({ timeout: 10_000 });
     await shot("12.05-inspection");
+    shots[shots.length - 1].contractId = readyContract?.id ?? null;
+    shots[shots.length - 1].executeButtons = await page.getByTestId("contract-request-execute").count();
+    shots[shots.length - 1].heading = await page.getByTestId("project-surface-title").innerText();
     shots[shots.length - 1].boxes = await boxes([
       "[data-testid=execution-mandate]",
       "[data-testid=execution-detail]",
@@ -196,7 +306,7 @@ async function main() {
     await attempt.click();
     await page.locator("[data-situation=attempt]").waitFor({ timeout: 5_000 });
     const attemptText = await page.locator("[data-situation=attempt] .fig-cv-meta").innerText();
-    await attempt.locator("xpath=ancestor::li[2]/button").click();
+    await attempt.locator("xpath=ancestor::li[contains(@class,'fig-tree-item')][2]").locator("[data-testid^=contract-select-]").click();
     await page.locator("[data-situation=contract]").waitFor({ timeout: 5_000 });
     shots.push({ name: "attempt-situation", text: attemptText });
   }
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 363fd981..4246e21d 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -331,6 +331,7 @@ export default function ProjectPage() {
     attemptIds: string[];
   }>({ ready: false, repositoryIds: [], attemptIds: [] });
   const [surface, setSurface] = useState<Surface>(() => parseSurface(searchParams.get("surface")) ?? "travail");
+  const [executionInspecting, setExecutionInspecting] = useState(false);
   const [draft, setDraft] = useState("");
   /** Figma 12.09 — durable retirable D8 dossier ref (survives draft edits). */
   const [dossierAttachment, setDossierAttachment] =
@@ -3703,6 +3704,15 @@ export default function ProjectPage() {
       travailLayout={travailLayout}
       documentHero={documentHero}
       travailHero={travailHero}
+      executionHero={
+        surface === "execution" && executionInspecting
+          ? {
+              kicker: "ESPACE PROJET  /  CONTRAT D'EXÉCUTION",
+              title: "Contrat d'exécution",
+              sub: "Une version inspectable et son instruction. La transmission intégrale vers Cursor n'est pas encore établie.",
+            }
+          : null
+      }
     >
       <PersonalSpaceOpenSignal
         spaceType="project"
@@ -4319,6 +4329,7 @@ export default function ProjectPage() {
             projectName={projectName}
             mode="execution"
             focusContractId={executionContractId}
+            onInspectionChange={setExecutionInspecting}
             onDiscussWithNora={(att) => {
               setDossierAttachment(att);
               // Keep composer free for the Pilote's next ask — dossier is a chip (12.09).
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 3825a841..7c1c7e1f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -60,12 +60,12 @@ const VOLET_META: Array<{
   key: keyof ContractViewerModel["volets"];
   label: string;
 }> = [
-  { key: "mission", label: "1 · Mission et résultat attendu" },
-  { key: "perimeter", label: "2 · Périmètre et exclusions" },
-  { key: "capabilitiesAuthority", label: "3 · Outils, capacités et permissions" },
-  { key: "stopConditions", label: "4 · Conditions d'arrêt et limites" },
-  { key: "proofsSources", label: "5 · Critères, preuves et dépôt" },
-  { key: "integrity", label: "6 · Version et filiation" },
+  { key: "mission", label: "1 · Mission et résultats" },
+  { key: "perimeter", label: "2 · Périmètre et effets" },
+  { key: "capabilitiesAuthority", label: "3 · Exécuteur, capacités et autorité" },
+  { key: "stopConditions", label: "4 · Limites, arrêt et réversibilité" },
+  { key: "proofsSources", label: "5 · Vérifications, preuves et sources" },
+  { key: "integrity", label: "6 · Identité, version et intégrité" },
 ];

 function Lines(props: { title: string; items: string[] | undefined; empty: string; testId: string }) {
@@ -153,7 +153,7 @@ export function ContractViewer(props: {
       </header>

       {props.transmissionNote ? (
-        <p className="fig-cv-meta" data-testid="contract-transmission-note">
+        <p className="fig-cv-meta fig-cv-transmission" data-testid="contract-transmission-note">
           {props.transmissionNote}
         </p>
       ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index c3df6732..56a146ef 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -12,10 +12,12 @@ import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
 import {
   attemptActivityLabel,
   attemptStatusLabel,
+  attemptTone,
   authorizationOutcome,
   contractStatusLabel,
   currentVersionsByKey,
   interventionStatusLabel,
+  logicalContractHead,
   pilotRealizationMessage,
   terminalLabel,
 } from "./realization-presentation";
@@ -97,6 +99,7 @@ export function CursorRealizationSurface(props: {
     pieces?: string[] | null;
   }) => void;
   /** MP-08 — after a successful pilot consultation of attempt/bilan (no mutation). */
+  onInspectionChange?: (inspecting: boolean) => void;
   onPilotConsulted?: (item: {
     kind: "execution" | "result" | "bilan" | "proof";
     attemptId: string;
@@ -120,6 +123,12 @@ export function CursorRealizationSurface(props: {
   const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(null);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
+  const [versionOpen, setVersionOpen] = useState<Record<string, boolean>>({});
+  const notifyInspection = props.onInspectionChange;
+  const setInspection = (next: boolean) => {
+    setInspecting(next);
+    notifyInspection?.(next);
+  };
   const [bilan, setBilan] = useState<{
     verdict: string;
     rubrics: D8Rubric[];
@@ -178,7 +187,7 @@ export function CursorRealizationSurface(props: {
     if (!hit) return;
     setSelectedContract(hit);
     setSelectedAttempt(null);
-    setInspecting(true);
+    setInspection(true);
   }, [props.focusContractId, contracts]);

   useEffect(() => {
@@ -808,39 +817,38 @@ export function CursorRealizationSurface(props: {
                 </div>
                 <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
                 <p className="fig-cv-meta">{contractStatusLabel(selectedContract.status)}</p>
-                <section className="fig-exec-situation" data-testid="execution-mandate-scope">
-                  <p className="fig-cv-kicker">MANDAT ET PORTÉE</p>
-                  <p className="fig-cv-meta">
+                <section className="fig-mandate-card" data-testid="execution-mandate-scope">
+                  <h4>Mandat et portée</h4>
+                  <p>
                     {props.projectName?.trim() || "Projet"} · version {selectedContract.version}.
                     L&apos;autorisation porte sur cette version exacte.
                   </p>
-                  {(selectedContract.body.exclusions ?? []).length > 0 ? (
-                    <ul>
-                      {selectedContract.body.exclusions.map((item) => (
-                        <li key={item}>{item}</li>
-                      ))}
-                    </ul>
-                  ) : (
-                    <p className="fig-cv-meta">Aucune limite supplémentaire n&apos;est inscrite sur cette version.</p>
-                  )}
-                </section>
-                <section className="fig-exec-situation" data-testid="execution-mandate-controls">
-                  <p className="fig-cv-kicker">CONTRÔLES PRÉALABLES</p>
-                  <p className="fig-cv-meta">Version du contrat identifiée.</p>
-                  <p className="fig-cv-meta">
-                    {(selectedContract.body.stopConditions ?? []).length > 0 ||
-                    (selectedContract.body.exclusions ?? []).length > 0
-                      ? "Limites et conditions d'arrêt présentes dans le contrat."
-                      : "Limites et conditions d'arrêt non renseignées."}
+                  <p>
+                    {(selectedContract.body.exclusions ?? []).length > 0 ||
+                    (selectedContract.body.stopConditions ?? []).length > 0
+                      ? "Des limites sont inscrites dans le contrat. Leur texte complet reste dans la visionneuse."
+                      : "Aucune limite supplémentaire n'est inscrite sur cette version."}
                   </p>
-                  <p className="fig-cv-meta">
-                    Les droits requis ne sont pas des droits déjà accordés. Ils sont revérifiés au déclenchement.
+                </section>
+                <section className="fig-mandate-card" data-testid="execution-mandate-controls">
+                  <h4>Contrôles préalables</h4>
+                  <p className="fig-preflight-line"><strong>Version</strong><span>Identifiée</span></p>
+                  <p className="fig-preflight-line">
+                    <strong>Limites</strong>
+                    <span>
+                      {(selectedContract.body.stopConditions ?? []).length > 0 ||
+                      (selectedContract.body.exclusions ?? []).length > 0
+                        ? "Présentes, à relire"
+                        : "Non renseignées"}
+                    </span>
                   </p>
+                  <p className="fig-preflight-line"><strong>Droits</strong><span>Non accordés — revus au déclenchement</span></p>
+                  <p className="fig-preflight-line"><strong>Transmission</strong><span>Non établie</span></p>
                 </section>
-                <section className="fig-exec-situation" data-testid="execution-mandate-attempts">
-                  <p className="fig-cv-kicker">TENTATIVES</p>
+                <section className="fig-mandate-card" data-testid="execution-mandate-attempts">
+                  <h4>Tentatives</h4>
                   {attempts.filter((attempt) => attempt.plan.contractId === selectedContract.id).length === 0 ? (
-                    <p className="fig-cv-meta">Aucune tentative. Aucun effet n&apos;a été déclaré.</p>
+                    <p>Aucune tentative. Aucun effet n&apos;a été déclaré.</p>
                   ) : (
                     <ul>
                       {attempts
@@ -854,12 +862,24 @@ export function CursorRealizationSurface(props: {
                         ))}
                     </ul>
                   )}
-                  <p className="fig-cv-meta">Une nouvelle réalisation reste un acte explicite.</p>
+                  <p>Une nouvelle réalisation reste un acte explicite. Un état terminal ne prouve pas la conformité.</p>
                 </section>
                 <div className="fig-exec-filters">
-                  <button type="button" className="btn secondary" data-testid="execution-back-to-interventions" onClick={() => setInspecting(false)}>
+                  <button type="button" className="btn secondary" data-testid="execution-back-to-interventions" onClick={() => setInspection(false)}>
                     Retour aux interventions
                   </button>
+                  {!selectedIsHistorical &&
+                  (selectedContract.status === "DRAFT" || selectedContract.status === "NEEDS_REVISION") ? (
+                    <button
+                      type="button"
+                      className="btn secondary"
+                      data-testid={`contract-ready-${selectedContract.id}`}
+                      disabled={busy}
+                      onClick={() => void qualifyReady(selectedContract)}
+                    >
+                      Vérifier si le contrat est prêt
+                    </button>
+                  ) : null}
                   {selectedExecutable ? (
                     <button
                       type="button"
@@ -931,18 +951,19 @@ export function CursorRealizationSurface(props: {
                     return true;
                   });
                   if (visibleRows.length === 0) return null;
-                  const contractCount = new Set(visibleRows.map((contract) => contract.contractKey)).size;
+                  const contractCount = new Set(rows.map((contract) => contract.contractKey)).size;
+                  const visibleContractCount = new Set(visibleRows.map((contract) => contract.contractKey)).size;
                   const intervention = interventions.find((item) => item.id === interventionId);
-                  const branchSelected = visibleRows.some((contract) => contract.id === selectedContract?.id);
+                  const branchSelected = rows.some((contract) => contract.id === selectedContract?.id);
                   const bilanCount = attempts.filter(
                     (attempt) =>
                       visibleRows.some((contract) => contract.id === attempt.plan.contractId) &&
                       attempt.live.restitutionHandoffId,
                   ).length;
                   return (
-                  <li key={`iv-${interventionId}`}>
+                  <li key={`iv-${interventionId}`} className="fig-tree-item">
                     <details
-                      open={interventionOpen[interventionId] ?? branchSelected}
+                      open={interventionOpen[interventionId] === true}
                       className="fig-exec-intervention"
                       data-testid={`intervention-${interventionId}`}
                       onToggle={(event) => {
@@ -952,24 +973,28 @@ export function CursorRealizationSurface(props: {
                         );
                       }}
                     >
-                      <summary className={branchSelected ? "fig-tree-row is-branch" : "fig-tree-row"}>
+                      <summary className={branchSelected ? "fig-tree-row fig-tree-row-intervention is-context" : "fig-tree-row fig-tree-row-intervention"}>
                         <span className="fig-tree-chevron" aria-hidden="true" />
-                        <span>
-                          <span className="fig-tree-title">
+                        <span className="fig-tree-body">
+                          <span className="fig-tree-title" title={intervention?.title || undefined}>
                             {interventionId === "unattached"
                               ? "Contrats sans intervention identifiée"
                               : intervention?.title || "Intervention"}
                           </span>
-                          <span className="fig-tree-meta">
-                            {intervention ? interventionStatusLabel(intervention.status) : "Rattachement non identifié"}
-                            {bilanCount > 0
-                              ? ` · ${bilanCount} bilan${bilanCount === 1 ? "" : "s"}`
-                              : ""}
+                          <span className="fig-tree-meta-line">
+                            <span className="fig-tree-meta">
+                              {intervention ? interventionStatusLabel(intervention.status) : "Rattachement non identifié"}
+                              {bilanCount > 0
+                                ? ` · ${bilanCount} bilan${bilanCount === 1 ? "" : "s"}`
+                                : ""}
+                            </span>
+                            <span className="fig-tree-count">
+                              {visibleContractCount === contractCount
+                                ? `${contractCount} CONTRAT${contractCount === 1 ? "" : "S"}`
+                                : `${visibleContractCount} affiché${visibleContractCount === 1 ? "" : "s"} · ${contractCount}`}
+                            </span>
                           </span>
                         </span>
-                        <span className="fig-tree-count">
-                          {contractCount} CONTRAT{contractCount === 1 ? "" : "S"}
-                        </span>
                       </summary>
                     <ul className="fig-tree-branch">
                       {Object.entries(
@@ -982,11 +1007,15 @@ export function CursorRealizationSurface(props: {
                         }, {}),
                       ).map(([contractKey, versions]) => {
                         const ordered = [...versions].sort((a, b) => b.version - a.version);
-                        const current = ordered[0];
-                        const opened = ordered.some((c) => c.id === selectedContract?.id);
-                        const detailsOpen = contractOpen[contractKey] ?? opened;
+                        const head = logicalContractHead(
+                          rows.filter((contract) => contract.contractKey === contractKey),
+                          versions,
+                        );
+                        const current = head.current ?? ordered[0];
+                        const opened = versions.some((c) => c.id === selectedContract?.id);
+                        const detailsOpen = contractOpen[contractKey] === true;
                         return (
-                          <li key={contractKey}>
+                          <li key={contractKey} className="fig-tree-item">
                             <details
                               open={detailsOpen}
                               className={opened ? "fig-exec-contract is-current" : "fig-exec-contract"}
@@ -998,17 +1027,22 @@ export function CursorRealizationSurface(props: {
                                 );
                               }}
                             >
-                              <summary className={opened ? "fig-tree-row fig-tree-row-contract is-branch" : "fig-tree-row fig-tree-row-contract"}>
+                              <summary className="fig-tree-row fig-tree-row-contract">
                               <span className="fig-tree-chevron" aria-hidden="true" />
-                              <span>
+                              <span className="fig-tree-body">
                               <span className="fig-tree-title" title={current?.body.title || "Contrat"}>
                                 {current?.body.title || "Contrat"}
                               </span>
+                              <span className="fig-tree-meta-line">
                               <span className="fig-tree-meta">
-                                {ordered.length} version{ordered.length === 1 ? "" : "s"}
-                              </span>
+                                {head.visibleCount === head.totalCount
+                                  ? `${head.totalCount} version${head.totalCount === 1 ? "" : "s"}`
+                                  : `${head.visibleCount} affichée${head.visibleCount === 1 ? "" : "s"} · ${head.totalCount}`}
+                                {head.currentVisible ? "" : " · version courante masquée"}
                               </span>
                               <span className="fig-tree-status">{contractStatusLabel(current?.status)}</span>
+                              </span>
+                              </span>
                               </summary>
                               <ul className="fig-tree-branch">
                                 {ordered.map((c) => {
@@ -1018,45 +1052,68 @@ export function CursorRealizationSurface(props: {
                                   const linked = filteredAttempts.filter(
                                     (attempt) => attempt.plan.contractId === c.id,
                                   );
+                                  const attemptsOpen = versionOpen[c.id] !== false;
+                                  const tone = (status: string) => `is-${attemptTone(status)}`;
                                   return (
-                                    <li key={`c-${c.id}`}>
-                                      <button
-                                        type="button"
+                                    <li key={`c-${c.id}`} className="fig-tree-item">
+                                      <div
                                         className={
                                           selected
                                             ? "fig-tree-row fig-tree-row-version is-selected"
                                             : "fig-tree-row fig-tree-row-version"
                                         }
-                                        data-testid={`contract-select-${c.id}`}
-                                        data-historical={historical ? "1" : "0"}
-                                        disabled={busy}
-                                        title={c.body.title}
-                                        onClick={() => {
-                                          setSelectedContract(c);
-                                          setSelectedAttempt(null);
-                                          setInspecting(false);
-                                          setBilan(null);
-                                          setInstructionExpanded(false);
-                                        }}
                                       >
-                                        <span
-                                          className={
-                                            linked.length > 0
-                                              ? "fig-tree-chevron is-open"
-                                              : "fig-tree-chevron is-empty"
+                                        <button
+                                          type="button"
+                                          className="fig-tree-chevron-btn"
+                                          aria-expanded={linked.length > 0 ? attemptsOpen : undefined}
+                                          aria-label={attemptsOpen ? "Replier les tentatives" : "Déplier les tentatives"}
+                                          data-testid={`version-toggle-${c.id}`}
+                                          disabled={linked.length === 0}
+                                          onClick={() =>
+                                            setVersionOpen((prev) => ({
+                                              ...prev,
+                                              [c.id]: prev[c.id] === false,
+                                            }))
                                           }
-                                          aria-hidden="true"
-                                        />
-                                        <span className="fig-tree-title">
-                                          Version {c.version}
-                                          {historical ? " · historique" : " · actuelle"}
-                                        </span>
+                                        >
+                                          <span
+                                            className={
+                                              linked.length === 0
+                                                ? "fig-tree-chevron is-empty"
+                                                : attemptsOpen
+                                                  ? "fig-tree-chevron is-open"
+                                                  : "fig-tree-chevron"
+                                            }
+                                            aria-hidden="true"
+                                          />
+                                        </button>
+                                        <button
+                                          type="button"
+                                          className="fig-tree-select"
+                                          data-testid={`contract-select-${c.id}`}
+                                          data-historical={historical ? "1" : "0"}
+                                          disabled={busy}
+                                          title={c.body.title}
+                                          onClick={() => {
+                                            setSelectedContract(c);
+                                            setSelectedAttempt(null);
+                                            setInspection(false);
+                                            setBilan(null);
+                                            setInstructionExpanded(false);
+                                          }}
+                                        >
+                                          <span className="fig-tree-title">
+                                            Version {c.version}
+                                            {historical ? " · historique" : " · actuelle"}
+                                          </span>
+                                        </button>
                                         <span className="fig-tree-status">{contractStatusLabel(c.status)}</span>
-                                      </button>
-                                      {linked.length > 0 ? (
+                                      </div>
+                                      {linked.length > 0 && attemptsOpen ? (
                                         <ul className="fig-tree-branch">
                                           {linked.map((attempt) => (
-                                            <li key={attempt.attemptId}>
+                                            <li key={attempt.attemptId} className="fig-tree-item">
                                               <button
                                                 type="button"
                                                 className={
@@ -1065,25 +1122,20 @@ export function CursorRealizationSurface(props: {
                                                     : "fig-tree-row fig-tree-row-attempt"
                                                 }
                                                 data-testid={`attempt-row-${attempt.attemptId}`}
+                                                data-attempt-tone={attemptTone(attempt.status)}
                                                 onClick={() => {
                                                   setSelectedAttempt(attempt);
                                                   setSelectedContract(c);
-                                                  setInspecting(false);
+                                                  setInspection(false);
                                                 }}
                                               >
-                                                <span className="fig-tree-bullet" aria-hidden="true">•</span>
+                                                <span className={`fig-tree-bullet ${tone(attempt.status)}`} aria-hidden="true">•</span>
                                                 <span className="fig-tree-title">
                                                   {attempt.plan.effectProviderMode === "SCRIPTED"
                                                     ? "Simulation"
                                                     : "Réalisation"}
                                                 </span>
-                                                <span
-                                                  className={
-                                                    attempt.status === "COMPLETED"
-                                                      ? "fig-tree-status is-done"
-                                                      : "fig-tree-status"
-                                                  }
-                                                >
+                                                <span className={`fig-tree-status ${tone(attempt.status)}`}>
                                                   {attemptStatusLabel(attempt.status)}
                                                 </span>
                                               </button>
@@ -1113,26 +1165,11 @@ export function CursorRealizationSurface(props: {
           <section className="fig-exec-detail-panel" data-testid="execution-detail">
             {viewerModel && selectedContract && inspecting ? (
               <>
-                <div className="fig-exec-detail-head">
-                  {!selectedIsHistorical &&
-                  (selectedContract.status === "DRAFT" ||
-                    selectedContract.status === "NEEDS_REVISION") ? (
-                    <button
-                      type="button"
-                      className="btn secondary"
-                      data-testid={`contract-ready-${selectedContract.id}`}
-                      disabled={busy}
-                      onClick={() => void qualifyReady(selectedContract)}
-                    >
-                      Vérifier si le contrat est prêt
-                    </button>
-                  ) : null}
-                </div>
                 <ContractViewer
                   contract={viewerModel}
                   instructionExpanded={instructionExpanded}
                   onToggleInstruction={() => setInstructionExpanded((v) => !v)}
-                  onClose={() => setInspecting(false)}
+                  onClose={() => setInspection(false)}
                   onRequestExecute={
                     selectedExecutable
                       ? () => void prepareFromContract(selectedContract)
@@ -1211,7 +1248,7 @@ export function CursorRealizationSurface(props: {
                       className="btn"
                       data-testid="contract-consult"
                       onClick={() => {
-                        setInspecting(true);
+                        setInspection(true);
                         setInstructionExpanded(false);
                       }}
                     >
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
index 5504b812..d3abc7ca 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
@@ -67,14 +67,18 @@ export function ProjectChrome(props: {
   documentHero?: { kicker: string; title: string; sub: string } | null;
   /** Travail states 08.07 / 08.08 — overrides default Travail hero. */
   travailHero?: { kicker: string; title: string; sub: string } | null;
+  /** Exécution inspection — frame 12.05 header, restored when inspection closes. */
+  executionHero?: { kicker: string; title: string; sub: string } | null;
   children: React.ReactNode;
 }) {
   const loadState = props.loadState ?? "ready";
   const hero =
     props.surface === "document" && props.documentHero
       ? props.documentHero
-      : props.surface === "travail" && props.travailHero
-        ? props.travailHero
+      :     props.surface === "travail" && props.travailHero
+      ? props.travailHero
+      : props.surface === "execution" && props.executionHero
+        ? props.executionHero
         : HERO[props.surface];
   const surfaceLabel = PROJECT_SURFACE_LABELS[props.surface];
   const displayName = props.projectName?.trim() || "Projet";
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index d919253c..93e32eae 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -34,6 +34,33 @@ const INTERVENTION_STATUS: Record<string, string> = {
   CLOSED: "Close",
 };

+export function attemptTone(
+  status: string | null | undefined,
+): "done" | "refused" | "waiting" | "engaged" | "confirm" {
+  if (status === "COMPLETED") return "done";
+  if (status === "CANCELLED") return "refused";
+  if (status === "PREPARED" || status === "REQUIRES_REQUALIFICATION") return "waiting";
+  if (status === "AUTHORIZED" || status === "DISPATCHED") return "engaged";
+  return "confirm";
+}
+
+export function logicalContractHead<
+  T extends { version: number; status: string; body: { title: string } },
+>(all: T[], visible: T[]): {
+  current: T | undefined;
+  currentVisible: boolean;
+  visibleCount: number;
+  totalCount: number;
+} {
+  const current = [...all].sort((a, b) => b.version - a.version)[0];
+  return {
+    current,
+    currentVisible: !!current && visible.some((item) => item.version === current.version),
+    visibleCount: visible.length,
+    totalCount: all.length,
+  };
+}
+
 export function interventionStatusLabel(status: string | null | undefined): string {
   if (!status) return "État non indiqué";
   return INTERVENTION_STATUS[status] ?? "État à confirmer";
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 3d2a5a18..08111a3c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7097,34 +7097,103 @@
   margin-top: 8px;
   padding-top: 8px;
 }
-.fig-tree-branch {
-  list-style: none;
-  margin: 4px 0 0 22px;
-  padding: 0 0 0 18px;
-  border-left: 1px solid #2b3850;
-}
 .fig-tree-row {
   display: grid;
   grid-template-columns: 22px minmax(0, 1fr) auto;
-  align-items: start;
+  align-items: center;
   gap: 8px;
   width: 100%;
-  min-height: 62px;
+  min-height: 34px;
   padding: 8px 12px 8px 8px;
   border: 0;
   border-radius: 8px;
   background: transparent;
   color: inherit;
   text-align: left;
+}
+.fig-tree-row-intervention,
+.fig-tree-row-contract {
+  grid-template-columns: 22px minmax(0, 1fr);
+  align-items: start;
+  min-height: 62px;
+}
+.fig-tree-row-contract { min-height: 52px; }
+.fig-tree-body { display: flex; flex-direction: column; min-width: 0; }
+.fig-tree-meta-line {
+  display: flex;
+  justify-content: space-between;
+  align-items: baseline;
+  gap: 12px;
+  min-width: 0;
+}
+.fig-tree-select {
+  display: block;
+  min-width: 0;
+  padding: 0;
+  border: 0;
+  background: transparent;
+  color: inherit;
+  text-align: left;
+  cursor: pointer;
+}
+.fig-tree-chevron-btn {
+  display: flex;
+  align-items: center;
+  justify-content: center;
+  width: 22px;
+  height: 22px;
+  padding: 0;
+  border: 0;
+  background: transparent;
+  color: inherit;
   cursor: pointer;
 }
+.fig-tree-chevron-btn:disabled { cursor: default; }
 .fig-tree-row-contract { min-height: 52px; }
 .fig-tree-row-version,
 .fig-tree-row-attempt { min-height: 34px; align-items: center; }
 .fig-tree-row-attempt { min-height: 29px; }
-.fig-tree-row.is-branch,
+.fig-tree-row.is-context,
 .fig-tree-row.is-selected { background: #242c4b; }
 .fig-tree-row.is-selected { box-shadow: inset 3px 0 0 #7477ed; }
+.fig-tree-status.is-done,
+.fig-tree-bullet.is-done { color: #6cdbba; }
+.fig-tree-status.is-refused,
+.fig-tree-bullet.is-refused { color: #f0a8a8; }
+.fig-tree-status.is-waiting,
+.fig-tree-bullet.is-waiting { color: #d7c07a; }
+.fig-tree-status.is-engaged,
+.fig-tree-bullet.is-engaged { color: #9eb6e8; }
+.fig-tree-status.is-confirm,
+.fig-tree-bullet.is-confirm { color: #e0a36c; }
+.fig-mandate-card {
+  margin: 12px 0;
+  padding: 18px;
+  border: 1px solid #2b3850;
+  border-radius: 10px;
+  background: #1b2639;
+}
+.fig-mandate-card h4 {
+  margin: 0 0 10px;
+  font-size: 15px;
+  line-height: 19px;
+  font-weight: 600;
+  color: #f3f5ff;
+}
+.fig-mandate-card p,
+.fig-mandate-card li { margin: 0 0 8px; font-size: 13px; line-height: 18px; color: #a3b0c7; }
+.fig-preflight-line { display: flex; justify-content: space-between; gap: 12px; }
+.fig-preflight-line strong { color: #f3f5ff; font-weight: 500; }
+.fig-cv-transmission {
+  margin: 8px 0 12px;
+  padding: 11px 13px;
+  border: 1px solid #2b3850;
+  border-radius: 8px;
+  background: #1b2639;
+  color: #a3b0c7;
+  font-size: 13px;
+  line-height: 18px;
+}
 .fig-tree-chevron {
   font-size: 17px;
   font-weight: 600;
@@ -7410,6 +7479,54 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   min-width: 0;
 }

+/* The generic list rules above must not flatten the execution tree. */
+.fig-cursor-realization ul.fig-tree-branch {
+  display: block;
+  margin: 0 0 0 18px;
+  padding: 0 0 0 18px;
+  gap: 0;
+}
+.fig-cursor-realization li.fig-tree-item {
+  display: block;
+  position: relative;
+  margin: 0;
+  padding: 0;
+  gap: 0;
+  flex-wrap: nowrap;
+  min-width: 0;
+}
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item::before,
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item::after {
+  content: "";
+  position: absolute;
+  left: -18px;
+  background: #2b3850;
+}
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item::before {
+  top: 26px;
+  width: 18px;
+  height: 1px;
+}
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item::after {
+  top: 0;
+  width: 1px;
+  height: 26px;
+}
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:not(:last-child)::after {
+  height: 100%;
+}
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:has(.fig-tree-row-version)::before { top: 17px; }
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:has(.fig-tree-row-version)::after { height: 17px; }
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:has(.fig-tree-row-version):not(:last-child)::after { height: 100%; }
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:has(.fig-tree-row-attempt)::before { top: 14px; }
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:has(.fig-tree-row-attempt)::after { height: 14px; }
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:has(.fig-tree-row-attempt):not(:last-child)::after { height: 100%; }
+.fig-cursor-realization .fig-tree-branch > .fig-tree-item:has(.fig-exec-contract) + .fig-tree-item:has(.fig-exec-contract) {
+  border-top: 1px solid #2b3850;
+  margin-top: 8px;
+  padding-top: 8px;
+}
+
 .fig-d6-confirm {
   position: fixed;
   inset: 0;
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
index 940f9bbc..83bbb5d8 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -2,8 +2,10 @@ import { describe, expect, it } from "vitest";
 import {
   attemptStatusLabel,
   contractStatusLabel,
+  attemptTone,
   currentVersionsByKey,
   interventionStatusLabel,
+  logicalContractHead,
   pilotRealizationMessage,
   presentPilotProse,
 } from "@/components/figma/realization-presentation";
@@ -52,4 +54,22 @@ describe("realization presentation", () => {
     expect(interventionStatusLabel("CLOSED")).toBe("Close");
     expect(interventionStatusLabel("INTERNAL")).toBe("État à confirmer");
   });
+
+  it("does not present a filtered historical version as the current contract", () => {
+    const head = logicalContractHead(
+      [
+        { version: 2, status: "READY", body: { title: "Version courante" } },
+        { version: 1, status: "DRAFT", body: { title: "Version conservée" } },
+      ],
+      [{ version: 1, status: "DRAFT", body: { title: "Version conservée" } }],
+    );
+    expect(head.current?.status).toBe("READY");
+    expect(head.current?.body.title).toBe("Version courante");
+    expect(head.currentVisible).toBe(false);
+    expect(head.totalCount).toBe(2);
+    expect(head.visibleCount).toBe(1);
+    expect(attemptTone("CANCELLED")).toBe("refused");
+    expect(attemptTone("COMPLETED")).toBe("done");
+    expect(attemptTone("CANCELLED")).not.toBe("done");
+  });
 });
```
