# SFIA v2.6 — Review Pack FULL

Date : 1er décembre 2026
GO : Morris explicite, cycle A uniquement
Profil : Critical
Branche : `sfia/next-ml5-integrated-delivery-20261123`

## 1. Verdict

VISUAL CAPTURE INTEGRITY VERIFIED.

LOCAL TYPOGRAPHY FOUNDATION — VERIFIED.

SHARED VISUAL FOUNDATION — NOT VERIFIED.

NOT READY — DELIVERY INCOMPLETE.

Publication produit : NON EFFECTUÉE. Le runtime DEV reste `0e9179b7`.

## 2. Git

HEAD local et distant `0e9179b7a26c6ecda6a2b252ccd250a6c8db9178`.
Tree `b974fc1c6613f2dac35c8fd3498db7adb57fcebe`.
Main `997897fd7cf914771e7d08e8030dc7123fab7d25`.
Handoff initial `047ff36bae5cb6c3cc53542c3b25b9a2ddd31632`, blob `74f02f2947b83cfc52f66fbd45411d2ac95959e1`.
Les travaux D1/D2 locaux sont toujours non commités. Aucun staged. Les temporaires historiques sont préservés.

## 3. A0 — Intégrité des captures

Les trois PNG du cycle précédent, 1680 × 970, ont les colonnes 1157 à 1679 identiques aux colonnes 0 à 522. 507 310 pixels, 100 %. Elles sont archivées dans `.tmp-sfia-review/history/visual-comparison-d1d2-capture-defect` et ne servent pas de preuve finale.

Cause : le webview Cursor mesurait 579 CSS px, soit 1158 px physiques à DPR 2. `Emulation.setDeviceMetricsOverride` annonçait 1680 × 970, et `Page.captureScreenshot` avec `fromSurface` produisait un PNG de cette taille dont la partie droite recopiait la gauche. Le DOM, au même moment, avait `innerWidth` 1680, `scrollWidth` 1680 et un seul rail. Ce n'est pas un second shell CSS.

Correction : capturer dans un viewport réellement dimensionné à 1680 × 970 et DPR 1. Playwright et `Page.captureScreenshot` produisent alors la même image, 0 pixel différent. Deux captures successives de l'inspection ont le même SHA. La copie du rail sur 246 px à x 1157 est de 0,005 % sur cette image. Le script de lancement porte maintenant cette contrainte.

## 4. A1 — Inter

Inter 4.1, tag `v4.1`, SIL OFL 1.1, chargement `next/font/local`.
`InterVariable.woff2` SHA-256 `693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3`.
`InterVariable-Italic.woff2` SHA-256 `e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a`.
`OFL.txt` SHA-256 `262481e844521b326f5ecd053e59b98c8b2da78c8ee1bdbb6e8174305e54935a`.
Les seules requêtes de police vont vers `127.0.0.1:3110`. Le titre est rendu par `Inter Variable`, PostScript `InterVariable_opsz200000_wght2BC0000`. La version embarquée par Figma reste non établie.

## 5. A2 — Shell

Mesures Playwright, 1680 × 970, DPR 1, une seule rail.

Inspection, frame 12.17 :

- Rail x 0, y 0, 246 × 970, fond `rgb(12, 16, 26)`.
- Bandeau x 246, y 0, 1434 × 70, fond `rgb(11, 16, 27)`.
- Fil d'Ariane x 284, y 27, 239 × 15. Cible native x 285, y 27,5, 239 × 15.
- Badge x 1535, y 28, 107 × 13, 11 px, graisse 600, `#7477ed`. Cible x 1534, y 28,5, 107 × 13.
- Item actif 213 × 42, fond `rgb(41, 46, 93)`, texte blanc, graisse 600, rayon 8. Cible de largeur 214.

Les quatre variantes du composant partagé mesurent 246 px : personnel sur `surface=journal`, conversation, projet et inspection. Les libellés « Documents Nora » et « Sources Git » sont conservés.

Contradiction : la décision F1 du 7 novembre 2026 fixe conversation à 240 et inspection à 244. Les frames ultérieures lues, notamment Travail `700:40` et le rail 12.17 `1554:1894`, mesurent 246. Le code avait déjà uniformisé les quatre variantes à 246 avant ce cycle. Rétablir 240 et 244 contredirait ces frames. Ce cycle ne choisit pas. MORRIS DECISION REQUIRED.

## 6. Gates

- A0 PASS. Preuve : deux captures identiques, sans duplication.
- A1 PASS.
- A2 FAIL. Les rectangles du bandeau 12.17 sont dans la borne de 2 px, mais les largeurs F1 240 et 244 ne sont pas rétablies.
- A3 NOT RUN pour Chantiers360. Le harness n'ouvre pas la base métier, et le candidat n'est pas publié sur DEV. Les 13 tests unitaires de police, d'isolation et de projection sont PASS.
- A4 PARTIEL. L'archive nouvelle est intègre. Elle ne contient pas de comparaison pixel des quatre variantes ni de capture Chantiers360 du nouveau candidat.

## 7. Runtime maintenu

DEV `http://127.0.0.1:3100`, PID 49579, BUILD_ID `CCrcE3Sl4m02Imvn9e54K`, source `0e9179b7`, mode `cursor=LIVE github=REAL lane=DEV`.
RECETTE PID 68594, source `61976b98`.
Le port 3110 est libre.

## 8. Archive

`.tmp-sfia-review/visual-comparison.zip` mesure 1398067 octets, SHA-256 `90bb00661bd6ef660bfa44ac5d283b0183a79cf36e147aeeeab228893942f9cc`. Elle contient les captures Playwright de ce cycle. L'archive défectueuse précédente n'y est pas mélangée.

## 9. Fichiers créés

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

Licence :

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

## 10. Diff non publié depuis 0e9179b7

SHA-256 `8087f7bc7919d11de56f81b8437c9f7418f918020ddd2d8d731f3e8979ded02b`.
Lignes de contexte vides écrites `[blank-context]` : 27, 40, 60, 87, 107, 118, 140, 181, 185, 194, 213, 217, 224, 262.
Un espace seul à ces lignes restitue le diff.

```diff
diff --git a/projects/sfia-studio-next/web/scripts/visual-reference-start.sh b/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
index a7fd54b2..06d12d5f 100755
--- a/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
+++ b/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
@@ -1,5 +1,7 @@
 #!/bin/sh
 # Isolated visual qualification. Loopback only. No provider credentials.
+# Capture at a real 1680x970 viewport. Emulating that size inside a
+# narrower webview makes Page.captureScreenshot duplicate the left columns.
 # Next.js does not override variables already present, including empty ones,
 # so the real .env.local values cannot replace these blanks.
 set -eu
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
index 26f6b127..7240dc11 100644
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
@@ -2862,20 +2863,27 @@
    (Page 10). Shorter copy still occupies the contracted description box. */
[blank-context]
 .project-space-breadcrumb {
-  min-height: 28px;
+  width: 100%;
+  min-height: 15px;
+  justify-content: space-between;
+  font-size: 12px;
+  line-height: 15px;
+  font-weight: 500;
+  color: #a3b0c7;
 }
[blank-context]
 .project-space-badge {
   flex-shrink: 0;
-  font-size: 0.65rem;
+  font-size: 11px;
+  line-height: 13px;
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

## 11. Instruction ChatGPT

Avant de répondre à Morris, lire `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Le produit distant reste `0e9179b7`. Les corrections sont locales. Ne pas utiliser les trois PNG dupliqués comme preuve. Lorsque Morris transmet la nouvelle archive, vérifier que les captures n'ont plus la copie des colonnes 0 à 522.
