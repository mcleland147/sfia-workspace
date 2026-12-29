# Review Pack FULL — E2-A-05 finalisation zoom, responsive et défilements

- Date : 2026-12-29 15:00 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle

## Git Truth Check initial

- Dépôt : `mcleland147/sfia-workspace`
- Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-e2-a`
- Branche : `fix/next-ml5-consolidation-e2-a`
- HEAD initial : `d2e81d4f3ce843e378ac83f0eaa18b31c46e4343`
- Base `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Avance / retard : 7 / 0
- Arbre web d'entrée : `4eb1458ba480a1b5374addd202360cc282306434`
- Working tree : propre hors `.tmp-sfia-review/`
- Handoff d'entrée : `3492a987cc0fbaba0e6af30af089ca9b912818fa` blob `3da561f978d84e2408f93b9b54a03813a4e79b7e`
- Runtime d'entrée relu : DEV build `kEL-yJGfLKHu1q_73iZH0`, RECETTE build `ygfg0gaBEIm0VVPf1_qnm`
- SHA documentaire consulté : `a0f5a7a4a261697d302970be2a5880dbfcaed1c4`

## Git Truth Check final

- SHA de construction : `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4`
- HEAD final : `f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0`
- Arbre web : `f910572f17c5ba99b250792207689777667d5153` identique au SHA de construction
- Branche distante : `origin/fix/next-ml5-consolidation-e2-a@f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0`
- `origin/main` inchangé
- Branche documentaire non mergée

## Sources consultées

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md blob `3315bbae4757ad42255d16cba47d9e32be2a7842`
- prompts/templates/sfia-cycle-execution-template.md blob `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`
- operating model, guardrails, CKC fallback 02-fifteen-cycles-synthetic-map.md
- gouvernance Next SEF, roadmap, naming, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`
- décisions UX 2026-11-07 et 2026-12-06
- dossier-architecture.md §§6.7 à 6.10 à `a0f5a7a4`
- handoff précédent, delivery-history, manifestes E2-A / R / R04
- Captures Morris d'entrée : NON OBSERVÉES dans le worktree ; constats repris du mandat uniquement

## Diagnostic

Causes confirmées en runtime DEV d'entrée, viewport 1920×1080, zoom 100 % :
- `.project-overview` plafonné à 1358 px alors que la zone utile faisait déjà plus de 1600 px
- grille Activité `repeat(3, minmax(0, 438px))` et cartes `width: 438`
- `--fig-content-max: 1434px` et `.fig-page` centré
- Journal split : colonnes fixes 526 / 784
- SAS : colonnes plafonnées 800 / 518
- Travail : colonnes 968 / 369, overflow hidden du shell Travail

Hypothèses non intégralement rejouées surface par surface : tous les `overflow: hidden` locaux de cartes/ellipsis restent légitimes s'ils ne masquent pas une commande.

## Stratégie

Corriger d'abord les plafonds et grilles transversales, puis les adaptations locales Journal / Travail / rail / paramètres. Aucune détection de zoom, aucun `transform: scale`, aucune compensation CSS zoom.

## Corrections Z01 à Z07

- Z01 : surfaces fluides, plus de bloc central 1358/1434
- Z02 : rail nav déjà `overflow-y: auto`, `min-height: 0` renforcé ; bandeau opaque conservé
- Z03 : cartes Projet `auto-fit` / `minmax(min(100%, 280px), 1fr)`
- Z04 : Journal liste/détail fluides, wrap sous 1280 px
- Z05 : Travail/SAS fluides ; sous 1100 px le shell peut défiler et le compositeur reste sticky
- Z06 : Trajectoire, Git, FinOps sans plafond 1358
- Z07 : 100 % conserve rail, cartes, En bref, badges, navigation

## Fichiers créés

- `projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts`
- `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-delivery-manifest-20261229.md`

## Fichiers modifiés

- `projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx`
- `projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx`
- `projects/sfia-studio-next/web/src/components/figma/tokens.css`
- `projects/sfia-studio-next/web/src/components/finops/finops-consumption.css` — surface Paramètres / consommation, plafond 1358
- `projects/sfia-studio-next/web/src/components/shell/studio-shell.css`
- `projects/sfia-studio-next/construction/delivery-history.md`

## Contenu complet des fichiers créés

### `projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts`

```
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "../..");

function read(rel: string): string {
  return readFileSync(resolve(root, rel), "utf8");
}

describe("E2-A-05 display contract", () => {
  it("lets shared surfaces use available width instead of a rigid content cap", () => {
    const tokens = read("src/components/figma/tokens.css");
    expect(tokens).toContain("--fig-content-max: 100%");
    expect(tokens).toMatch(/\.fig-page \{[\s\S]*max-width: none;/);
    expect(tokens).toMatch(/\.project-overview,[\s\S]*max-width: none;/);
    expect(tokens).not.toMatch(/grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*438px\)\)/);
  });

  it("keeps project activity cards fluid and wrap-capable", () => {
    const overview = read("src/components/figma/ProjectOverview.tsx");
    expect(overview).toContain('repeat(auto-fit, minmax(min(100%, 280px), 1fr))');
    expect(overview).toContain('width: "100%"');
    expect(overview).not.toContain("width: 438");
  });

  it("lets journal split panes shrink or wrap instead of forcing 784px", () => {
    const tokens = read("src/components/figma/tokens.css");
    expect(tokens).toContain("min-width: min(320px, 100%)");
    expect(tokens).toContain(".journal-layout-split .journal-viewer");
    expect(tokens).not.toMatch(/\.journal-viewer \{[\s\S]*min-width: var\(--journal-viewer-w\);/);
  });

  it("keeps the rail navigation vertically scrollable", () => {
    const shell = read("src/components/shell/studio-shell.css");
    expect(shell).toMatch(/\.studio-shell-rail-nav \{[\s\S]*overflow-y: auto;/);
    expect(shell).toContain("min-height: 0");
  });
});
```
### `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-delivery-manifest-20261229.md`

```
# Manifeste ENV-01 — ML5 E2-A-05 zoom, responsive et défilements — 2026-12-29

`delivery_id`: ML5-E2A-05-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4` | idem |
| `web_tree` | `f910572f17c5ba99b250792207689777667d5153` | idem |
| `build_id` | `ysnizvthznHYnKUYRvRgz` | `9Oh06010p2TDClDB62qZC` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-0b02ca9b8` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a05-20261229T135512Z.dump`
SHA-256 : `bc7d98589b704fbfca78cd265e65a01b95f142eb83261f5d0cfe4af1d8505e34`
Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-6ef8461d3`, SHA `d2e81d4f3ce843e378ac83f0eaa18b31c46e4343`, build `ygfg0gaBEIm0VVPf1_qnm`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E2-A-05 CORRECTIVE CANDIDATE DELIVERED. MORRIS FINAL DISPLAY RECETTE PENDING. E2-A NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```


## Validations

- TypeScript CI : PASS
- Tests ciblés display : 4/4
- CI canonique : 66/66
- Navigateur CI : 13/13
- Première CI : FAIL uniquement parce que le build DEV opérateur a changé pendant la qualification ; relance PASS, build préservé `ysnizvthznHYnKUYRvRgz`
- Zoom natif DEV : exercé via raccourcis navigateur Meta+- / Meta+= / Meta+0
- Viewport 390 : CONTRÔLE VIEWPORT, pas une preuve de zoom
- deviceScaleFactor : NON UTILISÉ comme preuve de zoom

## Matrice navigateur

Référence 100 % : innerWidth 1920, dpr 2.

| Niveau visé | Observation | Preuve |
| --- | --- | --- |
| 100 % | Projet fluide, 3 cartes sans chevauchement, En bref conservé | REAL BROWSER ZOOM + capture |
| ~75 % | innerWidth 2524, overview 2202, cartes 719 sans overlap | REAL BROWSER ZOOM |
| ~53 % | innerWidth 3634, Travail + compositeur + En bref | REAL BROWSER ZOOM |
| ~120-125 % | innerWidth 1600, compositeur et aside visibles | REAL BROWSER ZOOM |
| ~158 % | innerWidth 1217, compositeur visible, 4 accès directs dans le rail | REAL BROWSER ZOOM |
| ~189 % | innerWidth 1014, outils Portefeuille scrollables horizontalement | REAL BROWSER ZOOM |
| 390 px | bande mobile avec 8 surfaces, Journal overflow-x auto | VIEWPORT ONLY |

Niveaux exacts 50 / 75 / 125 / 150 / 200 : le navigateur a produit des paliers proches (≈53, 76, 120, 158, 189) selon innerWidth/1920. Les pourcentages nominaux exacts restent à confirmer par Morris.

## Non-régression

En bref, Documents Nora / Sources importées, rail, Portefeuille, compositeur, CI E1 : observés ou CI PASS. R01-R06 non rouverts.

## Captures

- `.tmp-sfia-review/e2a05-captures/e2a05-projet-100-reference.png`
- `.tmp-sfia-review/e2a05-captures/e2a05-projet-75-fluid.png`
- `.tmp-sfia-review/e2a05-captures/e2a05-travail-50-structure.png`
- `.tmp-sfia-review/e2a05-captures/e2a05-travail-zoom-in-composer.png`
- `.tmp-sfia-review/e2a05-captures/e2a05-portfolio-200-tools.png`

## Identités runtime

| Lane | URL | SHA | Build | Worktree |
| --- | --- | --- | --- | --- |
| DEV | http://127.0.0.1:3100 | `f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0` | `ysnizvthznHYnKUYRvRgz` | `sfia-wt-next-ml5-e2-a` |
| RECETTE | http://127.0.0.1:3200 | `f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0` | `9Oh06010p2TDClDB62qZC` | `sfia-wt-recette-0b02ca9b8` |

## ENV-01

Sauvegarde `recette-pre-ml5-e2a05-20261229T135512Z.dump` SHA-256 `bc7d98589b704fbfca78cd265e65a01b95f142eb83261f5d0cfe4af1d8505e34`. Restore isolé 39/211/10/1344. Compteurs avant/après inchangés. Rollback : `sfia-wt-recette-6ef8461d3` / `d2e81d4f3ce843e378ac83f0eaa18b31c46e4343` / `ygfg0gaBEIm0VVPf1_qnm`.

## Réserves

- Recette visuelle finale Morris pending
- Paliers de zoom navigateur approximatifs, pas une campagne exhaustive
- Cookies same-host
- 14 échecs unitaires historiques
- Réserves E1 et ML5
- Imperfections esthétiques possibles aux zooms extrêmes

## Verdict

READY FOR MORRIS FINAL E2-A DISPLAY RECETTE — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

## Diff utile complet d2e81d4f...HEAD

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2f34f65bf..a139a612b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — finalisation E2A-R04 panneau En bref
+## ÉTAT COURANT — 29/12/2026 — finalisation E2-A-05 zoom, responsive et défilements
+
+E1 ACCEPTED AND INTEGRATED. E2-A INITIAL FINISHES ACCEPTED BY MORRIS. Candidat E2-A-05 `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4`, arbre web `f910572f17c5ba99b250792207689777667d5153`. DEV `http://127.0.0.1:3100` build `ysnizvthznHYnKUYRvRgz`. RECETTE `http://127.0.0.1:3200` build `9Oh06010p2TDClDB62qZC`, worktree `sfia-wt-recette-0b02ca9b8`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a05-20261229T135512Z.dump` SHA-256 `bc7d98589b704fbfca78cd265e65a01b95f142eb83261f5d0cfe4af1d8505e34`, restore isolé vérifié. CI 66/66, navigateur 13/13. Zoom navigateur natif exercé sur DEV. Recette visuelle finale Morris pending. E2-A NOT FINALLY ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — finalisation E2A-R04 panneau En bref

 E1 ACCEPTED AND INTEGRATED. E2A-R01/R02/R03/R05/R06 ACCEPTED BY MORRIS ON TARGETED RECETTE. Candidat E2A-R04 `6ef8461d3c9bb0bc0acac5e654f7dc03e8598b30`, arbre web `4eb1458ba480a1b5374addd202360cc282306434`. DEV `http://127.0.0.1:3100` build `kEL-yJGfLKHu1q_73iZH0`. RECETTE `http://127.0.0.1:3200` build `ygfg0gaBEIm0VVPf1_qnm`, worktree `sfia-wt-recette-6ef8461d3`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-r04-20261229T122454Z.dump` SHA-256 `6b48686eb60ccd950c3193a8b86fa9972c239e7302605d6a2f1d08247ea277c4`, restore isolé vérifié. CI 66/66, navigateur 13/13. Recette ciblée Morris du panneau En bref pending. Zoom / responsive / défilements non traités. E2-A NOT ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-delivery-manifest-20261229.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-delivery-manifest-20261229.md
new file mode 100644
index 000000000..ec628a006
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-delivery-manifest-20261229.md
@@ -0,0 +1,25 @@
+# Manifeste ENV-01 — ML5 E2-A-05 zoom, responsive et défilements — 2026-12-29
+
+`delivery_id`: ML5-E2A-05-20261229
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4` | idem |
+| `web_tree` | `f910572f17c5ba99b250792207689777667d5153` | idem |
+| `build_id` | `ysnizvthznHYnKUYRvRgz` | `9Oh06010p2TDClDB62qZC` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-0b02ca9b8` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 035 | 035 |
+| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a05-20261229T135512Z.dump`
+SHA-256 : `bc7d98589b704fbfca78cd265e65a01b95f142eb83261f5d0cfe4af1d8505e34`
+Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
+Rollback runtime : worktree `sfia-wt-recette-6ef8461d3`, SHA `d2e81d4f3ce843e378ac83f0eaa18b31c46e4343`, build `ygfg0gaBEIm0VVPf1_qnm`.
+Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
+Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
+Réserve cookies same-host portée, non aggravée.
+E2-A-05 CORRECTIVE CANDIDATE DELIVERED. MORRIS FINAL DISPLAY RECETTE PENDING. E2-A NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
index 7ed473464..d75c224c2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
@@ -109,7 +109,7 @@ export function ProjectOverview(props: {
           minHeight: 222,
           padding: "22px 28px",
           width: "100%",
-          maxWidth: 1358,
+          maxWidth: "100%",
         }}
       >
         {cycle ? (
@@ -205,7 +205,7 @@ export function ProjectOverview(props: {
         <div
           className="grid"
           style={{
-            gridTemplateColumns: "repeat(3, minmax(0, 438px))",
+            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
             gap: 22,
             marginTop: 17 /* 532+32+17=581 */,
           }}
@@ -281,7 +281,8 @@ function ActivityCard(props: {
       className="fig-panel flex flex-col"
       data-testid={props.testId}
       style={{
-        width: 438,
+        width: "100%",
+        minWidth: 0,
         minHeight: 278,
         background: "#151D2C",
         borderColor: "#2B3850",
diff --git a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
index 24c7cef24..8212a7832 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
@@ -214,7 +214,7 @@ export function TrajectoryBoard(props: {
         <section
           className="fig-panel space-y-3 text-center py-10 mx-auto"
           data-testid="trajectory-clarification"
-          style={{ width: "100%", maxWidth: 1358, minHeight: 502, background: "#151D2C" }}
+          style={{ width: "100%", maxWidth: "100%", minHeight: 502, background: "#151D2C" }}
         >
           <div
             className="mx-auto flex items-center justify-center rounded-full"
@@ -335,7 +335,7 @@ function AnalyzingCard(props: { uiStep: number; onOpenTravail: () => void }) {
       data-step={step}
       style={{
         width: "100%",
-        maxWidth: 1358,
+        maxWidth: "100%",
         minHeight: 502,
         background: "#151D2C",
         borderColor: "#2B3850",
@@ -404,7 +404,7 @@ function PropositionInitialeCard(props: {
       style={{
         borderColor: "#2b3850",
         width: "100%",
-        maxWidth: 1358,
+        maxWidth: "100%",
         minHeight: 545,
         padding: "32px 36px",
       }}
@@ -599,7 +599,7 @@ function ParcoursPrincipal(props: {
         data-testid="trajectory-parcours-panel"
         style={{
           width: "100%",
-          maxWidth: 1358,
+          maxWidth: "100%",
           minHeight: 198,
           padding: "15px 24px 16px",
           background: "#151D2C",
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 1d6a7fd02..2b5d15e25 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -25,7 +25,7 @@
   --fig-radius: 13px;
   --fig-radius-sm: 12px;
   --fig-gap: 18px;
-  --fig-content-max: 1434px;
+  --fig-content-max: 100%;
   --sas-rail: 246px;
   --sas-header: 72px;
   --sas-conversation-w: 800px;
@@ -39,8 +39,8 @@
   flex-direction: column;
   gap: 28px;
   width: 100%;
-  max-width: var(--fig-content-max);
-  margin: 0 auto;
+  max-width: none;
+  margin: 0;
 }

 .fig-breadcrumb {
@@ -1795,7 +1795,7 @@

 .sas-workspace {
   display: grid;
-  grid-template-columns: minmax(0, var(--sas-conversation-w)) minmax(280px, var(--sas-preview-w));
+  grid-template-columns: minmax(0, 1.45fr) minmax(260px, 0.9fr);
   gap: 28px;
   align-items: stretch;
   flex: 1 1 auto;
@@ -3200,7 +3200,7 @@
   margin-bottom: 19px; /* Page 10 Projet: sep 269 → panel 289 (Δ0) */
   height: 1px;
   width: 100%;
-  max-width: 1358px;
+  max-width: none;
   background: #2b3850;
 }

@@ -3209,7 +3209,8 @@
 .trajectory-cki {
   display: flex;
   flex-direction: column;
-  max-width: 1358px;
+  max-width: none;
+  width: 100%;
 }

 /* Trajectoire / CKI Page 10: first panel at y≈287 after sep 269. */
@@ -3312,7 +3313,7 @@
   flex: 1 1 auto;
   min-height: 0;
   display: grid;
-  grid-template-columns: minmax(0, 968fr) minmax(260px, 369fr);
+  grid-template-columns: minmax(0, 1.6fr) minmax(240px, 0.7fr);
   grid-template-rows: auto auto minmax(0, 1fr) auto;
   column-gap: 25px;
   /* Figma conversation→composer gap ≈ 25px; intro→rule stays compact via rule margin. */
@@ -5235,15 +5236,15 @@
 .journal-layout-full .journal-main-column {
   flex: 1 1 auto;
   width: 100%;
-  max-width: 1330px;
+  max-width: none;
 }
 .journal-layout-split .journal-main-column {
-  flex: 0 0 var(--journal-compact-w);
-  width: var(--journal-compact-w);
-  max-width: var(--journal-compact-w);
-  min-width: 280px;
+  flex: 1 1 280px;
+  width: auto;
+  max-width: none;
+  min-width: min(280px, 100%);
   min-height: 0;
-  overflow: hidden;
+  overflow: auto;
 }
 .journal-layout-enlarged .journal-main-column {
   display: none;
@@ -5674,11 +5675,11 @@
   background: #efce96;
 }
 .journal-viewer {
-  /* Figma 853:42 — 784×832 at x=830 y=95 */
-  flex: 0 0 var(--journal-viewer-w);
-  width: var(--journal-viewer-w);
-  max-width: var(--journal-viewer-w);
-  min-width: var(--journal-viewer-w);
+  /* Nominal split keeps a readable detail pane; constrained widths may shrink. */
+  flex: 1 1 320px;
+  width: auto;
+  max-width: none;
+  min-width: min(320px, 100%);
   margin-left: auto;
   align-self: stretch;
   border: 1px solid #35415c;
@@ -5693,8 +5694,8 @@
 .journal-layout-enlarged .journal-viewer {
   flex: 1 1 auto;
   width: 100%;
-  max-width: 1330px;
-  margin: 0 auto;
+  max-width: none;
+  margin: 0;
   height: 100%;
   min-height: 0;
 }
@@ -5728,7 +5729,7 @@
 .journal-layout-enlarged .journal-viewer-banner {
   margin: 0 0 20px;
   width: 100%;
-  max-width: 1330px;
+  max-width: none;
   min-height: 198px;
   border-radius: 16px;
 }
@@ -6294,7 +6295,7 @@
   flex-direction: column;
   gap: 24px;
   width: 100%;
-  max-width: 1358px;
+  max-width: none;
   color: var(--fig-ink);
 }
 .git-error {
@@ -6865,7 +6866,7 @@
 .integrations-1106-page {
   /* Shell already provides ~38px inset (Figma content x=284 after rail 246). */
   width: 100%;
-  max-width: 1358px;
+  max-width: none;
   margin: 0;
   padding: 16px 0 32px;
   box-sizing: border-box;
@@ -9545,3 +9546,58 @@ button.fig-travail-composer-plus {
     flex-direction: column;
   }
 }
+
+/* E2-A-05 — fluid surfaces, constrained redistribution, reachable commands. */
+.project-activity-grid,
+[data-testid="project-activity-grid"] {
+  width: 100%;
+  min-width: 0;
+}
+.journal-shell {
+  min-width: 0;
+  overflow-x: auto;
+  overflow-y: hidden;
+}
+.journal-viewer,
+.journal-main-column,
+.fig-travail-aside,
+.fig-conversation-panel,
+.fig-travail-composer-stack {
+  min-width: 0;
+}
+@media (max-width: 1280px) {
+  .journal-layout-split.journal-shell,
+  .journal-shell.journal-layout-split {
+    flex-wrap: wrap;
+  }
+  .journal-layout-split .journal-main-column,
+  .journal-layout-split .journal-viewer {
+    flex: 1 1 100%;
+    min-width: 0;
+    width: 100%;
+    max-width: none;
+  }
+}
+@media (max-width: 1100px) {
+  .studio-shell-main[data-travail-layout="1"],
+  .studio-shell-main[data-sas-layout="1"],
+  .studio-shell-main[data-journal-layout="1"],
+  .studio-shell-main[data-project-figma-layout="1"] {
+    overflow-x: auto;
+    overflow-y: auto;
+  }
+  .fig-travail-composer-stack {
+    position: sticky;
+    bottom: 0;
+    z-index: 4;
+    background: #0b101b;
+  }
+}
+@media (max-height: 720px) {
+  .studio-shell-rail-nav {
+    overflow-y: auto;
+  }
+  .studio-shell-main[data-travail-layout="1"] {
+    overflow-y: auto;
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
index d145f5508..006674486 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
@@ -1,7 +1,7 @@
 .finops-1306-page {
   width: 100%;
-  max-width: 1358px;
-  margin-inline: auto;
+  max-width: none;
+  margin-inline: 0;
 }

 .finops-1306 {
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index cc8131b87..4816a617b 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -684,3 +684,20 @@ button.studio-rail-nav-item:disabled {
   opacity: 0.55;
   cursor: not-allowed;
 }
+
+/* E2-A-05 — keep rail navigation reachable when height is constrained. */
+.studio-shell-rail,
+.studio-shell-rail-inner,
+.studio-shell-rail-nav {
+  min-height: 0;
+}
+.studio-shell-topbar {
+  background: #0b1019;
+  z-index: 8;
+}
+@media (max-height: 720px) {
+  .studio-shell-rail-nav {
+    overflow-y: auto;
+    padding-bottom: 1rem;
+  }
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts b/projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts
new file mode 100644
index 000000000..9e77cee1f
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts
@@ -0,0 +1,39 @@
+import { readFileSync } from "node:fs";
+import { resolve } from "node:path";
+import { describe, expect, it } from "vitest";
+
+const root = resolve(__dirname, "../..");
+
+function read(rel: string): string {
+  return readFileSync(resolve(root, rel), "utf8");
+}
+
+describe("E2-A-05 display contract", () => {
+  it("lets shared surfaces use available width instead of a rigid content cap", () => {
+    const tokens = read("src/components/figma/tokens.css");
+    expect(tokens).toContain("--fig-content-max: 100%");
+    expect(tokens).toMatch(/\.fig-page \{[\s\S]*max-width: none;/);
+    expect(tokens).toMatch(/\.project-overview,[\s\S]*max-width: none;/);
+    expect(tokens).not.toMatch(/grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*438px\)\)/);
+  });
+
+  it("keeps project activity cards fluid and wrap-capable", () => {
+    const overview = read("src/components/figma/ProjectOverview.tsx");
+    expect(overview).toContain('repeat(auto-fit, minmax(min(100%, 280px), 1fr))');
+    expect(overview).toContain('width: "100%"');
+    expect(overview).not.toContain("width: 438");
+  });
+
+  it("lets journal split panes shrink or wrap instead of forcing 784px", () => {
+    const tokens = read("src/components/figma/tokens.css");
+    expect(tokens).toContain("min-width: min(320px, 100%)");
+    expect(tokens).toContain(".journal-layout-split .journal-viewer");
+    expect(tokens).not.toMatch(/\.journal-viewer \{[\s\S]*min-width: var\(--journal-viewer-w\);/);
+  });
+
+  it("keeps the rail navigation vertically scrollable", () => {
+    const shell = read("src/components/shell/studio-shell.css");
+    expect(shell).toMatch(/\.studio-shell-rail-nav \{[\s\S]*overflow-y: auto;/);
+    expect(shell).toContain("min-height: 0");
+  });
+});
```
