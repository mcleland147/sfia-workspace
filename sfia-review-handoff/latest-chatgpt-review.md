# SFIA v2.6 — Review Pack FULL

Date : 1er décembre 2026
GO : Morris explicite D1 et D2
Cycle : 8 — Delivery
Profil : Critical
Branche produit : `sfia/next-ml5-integrated-delivery-20261123`

## 1. Verdict

LOCAL TYPOGRAPHY FOUNDATION — VERIFIED.

SHARED VISUAL FOUNDATION — PARTIAL.

FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED.

Publication produit : NON EFFECTUÉE. Les gates G3, G4, G5, G6 et G7 ne sont pas satisfaits. Le runtime DEV nominal reste le candidat `0e9179b7`.

## 2. Git Truth

Workspace `/Users/morris/Projects/sfia-wt-next-ml5-20261123`.
HEAD initial et distant `0e9179b7a26c6ecda6a2b252ccd250a6c8db9178`.
Tree `b974fc1c6613f2dac35c8fd3498db7adb57fcebe`.
`origin/main` `997897fd7cf914771e7d08e8030dc7123fab7d25`.
Documentation `9c93abc916c8db191d3127c8279bc0575ca99711`.
Handoff initial `ff3d177d0a376d0cb91c365864d7c11162e71d2b`, blob `dc729503b4ec99ba72a2effc6017ae8ecc3ebb8c`.
Aucun staged. Les temporaires historiques restent non suivis. Les corrections de ce cycle sont locales et non publiées.

## 3. Sources lues

Contrat du cycle, template §9.1, `layout.tsx`, `globals.css`, `StudioShell`, `studio-shell.css`, `studio-rail.ts`, `ProjectChrome`, les tokens du bandeau, le handoff précédent, et l'extraction Figma du nœud `1554:1893`, du bandeau `1554:1896` et du rail `1554:1894`. Les documents de gouvernance et de méthode cités n'ont pas été relus intégralement. Réserve documentaire.

## 4. Baseline

Avant Inter, le titre « Réalisation terminée » était rendu par `.SF NS`, largeur d'encre 314 px. `document.fonts` était vide. Capture `runtime-reference-before.png`, 1680 × 970.

## 5. D1 — Inter

Version : Inter 4.1, tag `v4.1`, publiée le 16 novembre 2024.
Source : `https://github.com/rsms/inter/releases/download/v4.1/Inter-4.1.zip`.
SHA-256 de l'archive : `9883fdd4a49d4fb66bd8177ba6625ef9a64aa45899767dde3d36aa425756b11e`.
Licence : SIL Open Font License 1.1. Fichier `projects/sfia-studio-next/web/src/fonts/inter/OFL.txt`, SHA-256 `262481e844521b326f5ecd053e59b98c8b2da78c8ee1bdbb6e8174305e54935a`.
Fichiers retenus, format WOFF2 variable, latin couvrant le français :

- `InterVariable.woff2`, 352 240 octets, SHA-256 `693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3`.
- `InterVariable-Italic.woff2`, 387 976 octets, SHA-256 `e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a`.

La version exacte embarquée par Figma n'est pas exposée. Inter 4.1 est la distribution officielle figée, pas une preuve d'identité binaire avec Figma.

Chargement : `next/font/local` dans `src/app/layout.tsx`, classe sur `html` et `body`. Aucune nouvelle dépendance NPM. Aucun téléchargement au build ni à l'exécution. `--font-sans` consomme `--font-inter`.

Preuve navigateur sur le titre : `CSS.getPlatformFontsForNode` retourne `Inter Variable`, `isCustomFont: true`, PostScript `InterVariable_opsz200000_wght2BC0000`. Les ressources servies sont deux fichiers locaux `/_next/static/media/*.woff2`. Les graisses 400, 500, 600 et 700 répondent à `document.fonts.check`. L'italique est disponible et non synthétisé tant qu'aucun texte italique n'est affiché.

Après Inter, l'encre de « Réalisation terminée » mesure 312 px, contre 328 px relevés sur le raster Figma. Aucun letter-spacing n'a été ajouté pour compenser.

## 6. D2 — Shell

Référence projet lue : rail 246 × 970, fond `#0c101a`, item actif fond `#292e5d`, hauteur 42, rayon 8, texte 13 semibold `#f3f5ff`. Bandeau 1434 × 70, fond `#0b101b`, texte 12 medium `#a3b0c7` à gauche, badge texte 11 semibold `#7477ed` à droite.

Mesures après correction, viewport 1680 × 970 :

- Bandeau x 246, y 0, 1434 × 70.
- Fil d'Ariane x 284, y 26, largeur 239. Cible x 285, y 27,5, largeur 239.
- Badge x 1535, y 26, 107 × 17, couleur `rgb(116, 119, 237)`, graisse 600. Cible x 1534, y 28,5, largeur 107.
- Item Exécution 213 × 42, fond `rgb(41, 46, 93)`, texte `rgb(243, 245, 255)`, graisse 600.

Les largeurs F1 déjà codées restent 246 pour les quatre variantes. Les valeurs historiques 240 et 244 ne sont pas réimposées : le code courant les a déjà unifiées sur le rail projet et le contrat interdit d'appliquer une ancienne variante à une surface évoluée. Personnel, conversation et inspection n'ont pas été recapturés. G3 n'est donc pas passé.

Les libellés produit « Documents Nora » et « Sources Git » sont conservés. Les libellés Figma « Documents » et « Dépôts Git » restent un écart nommé.

## 7. 12.17

L'inventaire natif du nœud `1554:1893` a été relu. Il ne constitue pas une matrice de styles calculés pour chaque descendant. Le mandat reste à y 607 contre une cible 604. Le titre produit reste « Réalisation terminée », alors que le bandeau de contenu Figma dit « Suivi de la réalisation ». Les actions produit supplémentaires sont conservées. 12.04e, 12.21 et les neuf états ne sont pas généralisés.

## 8. Gates

- G0 isolation : PASS. Porte positive inchangée, déplacée vers `src/lib/visual-reference-gate.ts`. Le port 3110 est arrêté. DEV nominal répond toujours 404 sur la route de qualification.
- G1 contrat L2 exhaustif : FAIL. Géométrie relue, styles complets non produits pour chaque descendant.
- G2 police : PASS.
- G3 shell : FAIL. Variante projet mesurée, trois variantes non recapturées.
- G4 fidélité 12.17 : FAIL.
- G5 généralisation : NOT RUN.
- G6 non-régression des surfaces : NOT RUN.
- G7 Chantiers360 sur ce candidat : NOT RUN. Le runtime nominal n'a pas été remplacé.
- G8 preuves et tests : PARTIEL. 13 tests unitaires PASS. TypeScript : 16 diagnostics, les mêmes fichiers historiques, aucun nouveau. CI NOT RUN — BY MANDATE.

## 9. Runtime maintenu

DEV `http://127.0.0.1:3100`, PID 49579, BUILD_ID `CCrcE3Sl4m02Imvn9e54K`, source `0e9179b7`, mode `cursor=LIVE github=REAL lane=DEV`.
RECETTE PID 68594 sur `http://127.0.0.1:3200`, source `61976b98`.
Les travaux locaux ne sont pas dans ce runtime.

## 10. Archive

`.tmp-sfia-review/visual-comparison.zip`, 485 364 octets, SHA-256 `a4d6524f32772f93aa5ebbde72d919276048101f0f2858f20db8ae37c21876ac`. Elle contient uniquement les captures de ce cycle : avant Inter, après Inter, et après le shell. Elle ne contient pas les preuves des cycles précédents. L'ancien dossier est dans `.tmp-sfia-review/history/visual-comparison-0e9179b7`.

## 11. Fichiers créés

`src/lib/visual-reference-gate.ts` :

```ts
/**
 * Positive gate for the visual qualification process.
 * A URL parameter is not a boundary. Every other configuration stays closed,
 * including RECETTE, STABLE, an empty lane, and DEV without the E2E build.
 */
export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
  return env["STUDIO_VISUAL_REFERENCE"] === "1"
    && env["STUDIO_E2E"] === "1"
    && env["STUDIO_LANE"] === "DEV";
}
```

`tests/unit/local-inter-font.test.ts` :

```ts
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

const root = new URL("../../src/fonts/inter/", import.meta.url);

function sha(name: string): string {
  return createHash("sha256").update(readFileSync(new URL(name, root))).digest("hex");
}

describe("local Inter", () => {
  it("matches the official Inter 4.1 variable files and the SIL license", () => {
    expect(sha("InterVariable.woff2")).toBe(
      "693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3",
    );
    expect(sha("InterVariable-Italic.woff2")).toBe(
      "e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a",
    );
    const license = readFileSync(new URL("OFL.txt", root), "utf8");
    expect(license).toContain("SIL OPEN FONT LICENSE Version 1.1");
    expect(license).toContain("Copyright (c) 2016 The Inter Project Authors");
  });
});
```

Licence intégrale `OFL.txt` :

```text
Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION AND CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

## 12. Diff des fichiers modifiés

SHA-256 du diff exact non publié : `d66eacac7381551c52a53cd25ff362781931f555730ce37357697acc4ae0d325`.
Les lignes de contexte vides sont écrites `[blank-context]` aux lignes 15, 28, 48, 75, 95, 105, 126, 167, 171, 180, 199, 203, 210, 248.
Un espace seul à ces lignes restitue le diff et le SHA-256.
Les deux WOFF2 ne sont pas inclus dans ce bloc. Leurs empreintes sont en section 5.

```diff
diff --git a/projects/sfia-studio-next/web/src/app/globals.css b/projects/sfia-studio-next/web/src/app/globals.css
index f2ea2f24..3bd8f239 100644
--- a/projects/sfia-studio-next/web/src/app/globals.css
+++ b/projects/sfia-studio-next/web/src/app/globals.css
@@ -21,9 +21,8 @@
   --bad: #e35d6a;
   --msg-nora: #151d2c;
   --msg-pilot: #1b2639;
-  /* Prefer Inter if installed; never fetch Google fonts at build time (CI-stable). */
-  --font-inter: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
-  --font-sans: var(--font-inter);
+  /* --font-inter is defined by the local next/font class on html. */
+  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
 }
[blank-context]
 html, body {
diff --git a/projects/sfia-studio-next/web/src/app/layout.tsx b/projects/sfia-studio-next/web/src/app/layout.tsx
index e33aaa90..91e893a9 100644
--- a/projects/sfia-studio-next/web/src/app/layout.tsx
+++ b/projects/sfia-studio-next/web/src/app/layout.tsx
@@ -1,23 +1,34 @@
 import type { Metadata } from "next";
+import localFont from "next/font/local";
 import { Suspense } from "react";
 import "./globals.css";
 import "../components/figma/tokens.css";
 import { StudioShell } from "@/components/shell/StudioShell";
[blank-context]
+/**
+ * Inter 4.1 variable, rsms/inter release v4.1, SIL OFL 1.1.
+ * Files live in src/fonts/inter. The build does not download a font.
+ */
+const inter = localFont({
+  src: [
+    { path: "../fonts/inter/InterVariable.woff2", weight: "100 900", style: "normal" },
+    { path: "../fonts/inter/InterVariable-Italic.woff2", weight: "100 900", style: "italic" },
+  ],
+  variable: "--font-inter",
+  display: "swap",
+  adjustFontFallback: false,
+  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
+});
+
 export const metadata: Metadata = {
   title: "SFIA Studio",
   description: "SFIA Studio Next — accès, sas et continuité",
 };
[blank-context]
-/**
- * No next/font/google: CI runners intermittently fail Google font downloads
- * (webpack null deref / turbopack "exactly one entry"). Stack in globals.css
- * still prefers Inter when present, then system UI.
- */
 export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
-    <html lang="fr">
-      <body>
+    <html lang="fr" className={inter.variable}>
+      <body className={inter.className}>
         <Suspense
           fallback={
             <div className="min-h-screen flex">
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
index d3abc7ca..6ea4d0ff 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
@@ -139,7 +139,7 @@ export function ProjectChrome(props: {
             {surfaceLabel}
           </span>
           <span className="project-space-badge" data-testid="project-espace-badge">
-            ESPACE PROJET
+            ESPACE PROJET&nbsp;&nbsp;&nbsp;●
           </span>
         </div>
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 26f6b127..8b9a7404 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -2780,9 +2780,10 @@
   flex-shrink: 0;
   box-sizing: border-box;
   display: flex;
+  flex-direction: row;
   align-items: center;
-  background: #0a0e18;
-  border-bottom: 1px solid #273148;
+  background: #0b101b;
+  border-bottom: 1px solid #2b3850;
   position: sticky;
   top: 0;
   z-index: 3;
@@ -2862,20 +2863,25 @@
    (Page 10). Shorter copy still occupies the contracted description box. */
[blank-context]
 .project-space-breadcrumb {
-  min-height: 28px;
+  width: 100%;
+  min-height: 15px;
+  justify-content: space-between;
+  font-size: 12px;
+  font-weight: 500;
+  color: #a3b0c7;
 }
[blank-context]
 .project-space-badge {
   flex-shrink: 0;
-  font-size: 0.65rem;
+  font-size: 11px;
   font-weight: 600;
-  letter-spacing: 0.08em;
-  text-transform: uppercase;
-  color: var(--fig-accent-soft);
-  border: 1px solid var(--fig-line);
-  border-radius: 999px;
-  padding: 0.2rem 0.55rem;
-  background: rgba(101, 111, 225, 0.12);
+  letter-spacing: 0;
+  text-transform: none;
+  color: #7477ed;
+  border: 0;
+  border-radius: 0;
+  padding: 0;
+  background: transparent;
 }
[blank-context]
 .project-space-kicker {
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
index f35b7eaa..b5ea3f46 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
@@ -1,10 +1 @@
-/**
- * Positive gate for the visual qualification process.
- * A URL parameter is not a boundary. Every other configuration stays closed,
- * including RECETTE, STABLE, an empty lane, and DEV without the E2E build.
- */
-export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
-  return env["STUDIO_VISUAL_REFERENCE"] === "1"
-    && env["STUDIO_E2E"] === "1"
-    && env["STUDIO_LANE"] === "DEV";
-}
+export { visualReferenceAllowed } from "@/lib/visual-reference-gate";
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 6c8ba398..6aa219e2 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -539,15 +539,15 @@ html.studio-shell-lock body {
 .studio-rail-nav-item {
   display: flex;
   align-items: center;
-  gap: 11px;
-  border-radius: 9px;
-  padding: 0.45rem 0.875rem;
+  gap: 9px;
+  border-radius: 8px;
+  padding: 0 12px 0 13px;
   min-height: 42px;
-  color: #94a2bb;
+  color: #a3b0c7;
   text-decoration: none;
   font-size: 13px;
   font-weight: 500;
-  border: 1px solid transparent;
+  border: 0;
 }
[blank-context]
 .studio-rail-nav-item:hover {
@@ -556,9 +556,8 @@ html.studio-shell-lock body {
 }
[blank-context]
 .studio-rail-nav-item.is-active {
-  background: var(--fig-accent-bg, #242c4b);
-  border-color: var(--fig-line, transparent);
-  color: var(--fig-ink, #f3f5ff);
+  background: #292e5d;
+  color: #f3f5ff;
   font-weight: 600;
 }
[blank-context]
@@ -579,14 +578,14 @@ html.studio-shell-lock body {
 .studio-rail-direct-link {
   display: flex;
   align-items: center;
-  gap: 11px;
-  padding: 0.4rem 0.5rem;
+  gap: 9px;
+  padding: 0 12px 0 13px;
   border-radius: 8px;
-  color: #94a2bb;
-  font-size: 12px;
+  color: #a3b0c7;
+  font-size: 13px;
   font-weight: 500;
   text-decoration: none;
-  min-height: 34px;
+  min-height: 42px;
 }
[blank-context]
 .studio-rail-direct-link:hover {
@@ -595,7 +594,9 @@ html.studio-shell-lock body {
 }
[blank-context]
 .studio-rail-direct-link.is-active {
-  color: #afa5ff;
+  background: #292e5d;
+  color: #f3f5ff;
+  font-weight: 600;
 }
[blank-context]
 .studio-rail-direct-link .studio-rail-nav-glyph {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 9de29df0..8b3597c4 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -207,7 +207,7 @@ export function resolveCursorAdapterMode(
 export async function resolveCursorApiKey(
   env: NodeJS.ProcessEnv = process.env,
 ): Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }> {
-  const { visualReferenceAllowed } = await import("@/components/figma/visual-reference-access");
+  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
   if (visualReferenceAllowed(env)) return { apiKey: null, source: "NONE" };
   const fromEnv = (env.CURSOR_API_KEY || "").trim();
   if (fromEnv) return { apiKey: fromEnv, source: "ENV" };
diff --git a/projects/sfia-studio-next/web/src/instrumentation.ts b/projects/sfia-studio-next/web/src/instrumentation.ts
index 427d3687..ef1c46f6 100644
--- a/projects/sfia-studio-next/web/src/instrumentation.ts
+++ b/projects/sfia-studio-next/web/src/instrumentation.ts
@@ -15,7 +15,7 @@ export async function register() {
   } catch {
     /* diagnostic must not crash boot */
   }
-  const { visualReferenceAllowed } = await import("@/components/figma/visual-reference-access");
+  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
   if (visualReferenceAllowed(process.env)) {
     console.info("SFIA_VISUAL_REFERENCE boot resume skipped");
     return;
diff --git a/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
index 06ffedf7..df1573e5 100644
--- a/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { projectRealizationFollowup, realizationDuration } from "@/components/figma/realization-followup";
-import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
+import { visualReferenceAllowed } from "@/lib/visual-reference-gate";
 import { finishedReferenceSource } from "@/components/figma/visual-reference-fixtures";
[blank-context]
 const open = { STUDIO_VISUAL_REFERENCE: "1", STUDIO_E2E: "1", STUDIO_LANE: "DEV" };
```

## 13. Décisions

Aucune publication. CR-C5-05 reste ouverte. LOT 2 IN PROGRESS. NO RELEASE. NOT ADOPTED.

## 14. Instruction ChatGPT

Avant de répondre à Morris, lire `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier le SHA et le blob. Le candidat produit publié reste `0e9179b7` : le comparer aux travaux locaux décrits ici, sans les traiter comme publiés. Ne pas conclure à une fidélité graphique à partir des hashes. Les images sont locales.
