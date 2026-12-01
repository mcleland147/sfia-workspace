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

SHA-256 du diff exact `git diff 5fc99e37..0e9179b7` : `6cf6d75b75ea64c4ac21a3bad4bc4674e6e6b186a32c178088dfa8a93c00e873`.
11 fichiers, 111 insertions, 24 suppressions.
Les six lignes de contexte vides du diff sont écrites `[blank-context]` aux lignes 20, 135, 278, 289, 298, 304 du bloc.
Les remplacer par un espace seul restitue le diff exact et le même SHA-256.
Le script créé est inclus intégralement dans ce diff. Aucun secret n'est inclus.

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c9d7faad..addee6dd 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-COMPONENT-LEVEL
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — transposition des composants de 12.17
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `5fc99e378e3723be84c28820f88fb8a960a74211`
+- **commit**: SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: qualification sur `127.0.0.1:3110` uniquement avec `STUDIO_VISUAL_REFERENCE=1`, `STUDIO_E2E=1` et `STUDIO_LANE=DEV`. Le démarrage ne reprend pas les superviseurs LIVE et ne lit pas le magasin de credentials Cursor. DEV nominal reste `127.0.0.1:3100`. RECETTE inchangée.
+- **scope**: badge, cartes Situation, Mandat et À retenir, restriction orange, boutons alignés à gauche, observation de fin limitée au fait terminal, accès courant distingué de la collecte. La police Inter n'est pas chargée : le navigateur retombe sur la police système. Le shell partagé n'est pas modifié.
+- **reserves**: fidélité 12.17 partielle. 12.04e, 12.21 et les variantes ne sont pas généralisés. CR-C5-05 ouverte. Lot 2 non clos. Décision Morris requise pour embarquer le fichier Inter.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-VISUAL-REFERENCE
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/scripts/visual-reference-start.sh b/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
new file mode 100755
index 00000000..a7fd54b2
--- /dev/null
+++ b/projects/sfia-studio-next/web/scripts/visual-reference-start.sh
@@ -0,0 +1,19 @@
+#!/bin/sh
+# Isolated visual qualification. Loopback only. No provider credentials.
+# Next.js does not override variables already present, including empty ones,
+# so the real .env.local values cannot replace these blanks.
+set -eu
+cd "$(dirname "$0")/.."
+export STUDIO_VISUAL_REFERENCE=1
+export STUDIO_E2E=1
+export STUDIO_LANE=DEV
+export STUDIO_PORT=3110
+export STUDIO_DEV_BIND=127.0.0.1
+export SFIA_CURSOR_EFFECT_MODE=SCRIPTED
+export STUDIO_GITHUB_PROVIDER=fake
+export STUDIO_NORA_SIMULATED_PROVIDER=1
+export CURSOR_API_KEY=
+export GITHUB_TOKEN=
+export GH_TOKEN=
+export DATABASE_URL="postgresql://visual:visual@127.0.0.1:1/none"
+exec npx next start -H 127.0.0.1 -p 3110
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 4c7691d1..27f5ff60 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -932,6 +932,7 @@ export function CursorRealizationSurface(props: {
       sdkAvailability: heroTriple?.sdk.availability,
       handoffAvailability: heroTriple?.handoff.availability,
       productionsAvailability: heroTriple?.productions.availability,
+      currentAccessAuthorized: heroTriple?.sdk.currentAccess === "authorized" && heroTriple.handoff.currentAccess === "authorized" && heroTriple.productions.currentAccess === "authorized",
       observations: heroObservations,
       terminalObservedAt: terminalBound({
         observations: heroObservations,
@@ -997,6 +998,7 @@ export function CursorRealizationSurface(props: {
             sdkAvailability: triple?.sdk.availability,
             handoffAvailability: triple?.handoff.availability,
             productionsAvailability: triple?.productions.availability,
+            currentAccessAuthorized: triple?.sdk.currentAccess === "authorized" && triple.handoff.currentAccess === "authorized" && triple.productions.currentAccess === "authorized",
             sdkReason: triple?.sdk.reason,
             handoffReason: triple?.handoff.reason,
             productionsReason: triple?.productions.reason,
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index d2d33bd7..3c77f77d 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -96,7 +96,15 @@ export function RealizationFollowup(props: Props) {
   const view = projectRealizationFollowup(props.source);
   const duration = realizationDuration(props.source);
   const events = projectFollowupEvents(props.source);
-  const notable = [...events].reverse().find((item) => item.summary.startsWith("Fin du run") || item.summary.startsWith("Échec du run")) ?? events.at(-1) ?? null;
+  const terminalObservation = [...(props.source.observations ?? [])].reverse().find((item) => item.kind === "natural_end") ?? null;
+  const finishedView = view.kind === "finished_available" || view.kind === "finished_partial";
+  const observedLine = finishedView
+    ? terminalObservation
+      ? `Fin observée ${terminalObservation.source ?? "SDK"} · ${formatFollowupTime(terminalObservation.observedAt ?? null)}`
+      : props.source.terminalObservedAt
+        ? `Fin observée · ${formatFollowupTime(props.source.terminalObservedAt)}`
+        : "Fin observée. Son instant exact n'est pas établi."
+    : null;
   const attemptRef = shortRef(props.technical.attemptId, "1");
   const contractRef = shortRef(props.contractKey, "contrat");
   const visibleLimits = (props.source.limits ?? []).map((item) => item.trim()).filter(Boolean);
@@ -129,23 +137,17 @@ export function RealizationFollowup(props: Props) {
           <section className="fig-followup-card" data-testid="followup-situation">
             <h4>{view.headline}</h4>
             <p>{view.situation}</p>
-            {notable ? (
-              <p className="fig-followup-observed">
-                {view.kind === "finished_available" || view.kind === "finished_partial"
-                  ? `Fin observée ${notable.source} · ${formatFollowupTime(notable.at)}`
-                  : `${notable.summary} · ${formatFollowupTime(notable.at)}`}
-              </p>
-            ) : null}
+            {observedLine ? <p className="fig-followup-observed">{observedLine}</p> : null}
           </section>
           <p className="fig-followup-kicker">Mandat et corrélation</p>
-          <section className="fig-followup-card">
+          <section className="fig-followup-card fig-followup-mandate">
             <p className="fig-followup-mandate-title">{props.projectName}{props.interventionTitle ? ` / ${props.interventionTitle}` : ""}</p>
-            <p>Contrat {contractRef} · V{props.contractVersion} · Tentative #{attemptRef}</p>
+            <p className="fig-followup-mandate-contract">Contrat {contractRef} · V{props.contractVersion} · Tentative #{attemptRef}</p>
             <p className="fig-followup-meta">{repositoryLine} · {props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
             <p className="fig-followup-limit">{limitLine}</p>
           </section>
           <section className="fig-followup-card" data-testid="followup-reminder">
-            <h4>À retenir</h4>
+            <h4 className="fig-followup-note-title">À retenir</h4>
             <p>{view.reminder}</p>
           </section>
           <div className="fig-followup-actions">
@@ -276,6 +278,7 @@ export function RealizationFollowup(props: Props) {
                     <div><dt>Réserves</dt><dd>{view.reserves.join(" · ") || "aucune réserve enregistrée"}</dd></div>
                   </dl>
                 </details>
+                <p className="fig-followup-meta">Agent, run, empreintes et événements bruts utiles</p>
               </div>
               <div className="fig-followup-actions">
                 {view.action === "stop" ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index 3375467d..55538bad 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -58,6 +58,8 @@ export type FollowupSource = {
   reportReceivedAt?: string | null;
   handoffCollectedAt?: string | null;
   productionsObservedAt?: string | null;
+  /** True only when each restitution's current access is authorized. */
+  currentAccessAuthorized?: boolean | null;
 };
[blank-context]
 export type RealizationFollowupView = {
@@ -180,14 +182,18 @@ export function projectRealizationFollowup(input: FollowupSource): RealizationFo
       badge: complete ? "Terminée" : "Retour partiel",
       title: complete ? "Réalisation terminée" : "Réalisation terminée avec retour partiel",
       description: complete
-        ? "La fin est observée et les trois éléments sont accessibles. La conformité reste à qualifier."
+        ? input.currentAccessAuthorized === true
+          ? "La fin est observée et les trois éléments sont accessibles. La conformité reste à qualifier."
+          : "La fin est observée. Les trois restitutions sont collectées. Leur accès courant n'est pas établi."
         : "La fin est observée. Une ou plusieurs restitutions manquent encore.",
       headline: complete ? "Retour technique disponible" : "Retour incomplet",
       situation: complete
         ? "Le run est terminé. Studio a reçu la synthèse SDK et retrouvé les deux références Git."
         : "Le run est terminé. Une ou plusieurs restitutions manquent encore.",
       reminder: complete
-        ? "3/3 disponibles · qualification D8/D9 au lot 3."
+        ? input.currentAccessAuthorized === true
+          ? "3/3 disponibles · qualification D8/D9 au lot 3."
+          : "3/3 collectées · l'accès courant se vérifie sur chaque ligne."
         : "Actualiser la collecte relit la même tentative.",
       action: complete ? "report" : "refresh",
       tone: complete ? "done" : "warn",
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index feb8a1cd..26f6b127 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7601,6 +7601,17 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   font-size: 17px;
   font-weight: 600;
 }
+.fig-followup-mandate-title { font-size: 14px; }
+.fig-followup-note-title { font-size: 14px; }
+.fig-followup-card p.fig-followup-mandate-contract { color: #f3f5ff; font-size: 13px; margin-top: 6px; }
+.fig-followup-card p.fig-followup-limit { color: #e6ba76; font-size: 11px; margin-top: 6px; }
+.fig-followup-card .fig-followup-meta { margin-top: 6px; }
+.fig-followup-mandate p.fig-followup-mandate-contract,
+.fig-followup-mandate .fig-followup-meta,
+.fig-followup-mandate p.fig-followup-limit { margin-top: 2px; }
+[data-testid="followup-reminder"] { min-height: 91px; box-sizing: border-box; }
+[data-testid="followup-situation"] { min-height: 130px; display: flex; flex-direction: column; box-sizing: border-box; }
+[data-testid="followup-situation"] .fig-followup-observed { margin-top: auto; }
 .fig-followup-card p { margin: 8px 0 0; color: #a3b0c7; font-size: 13px; }
 .fig-followup-observed { margin: 12px 0 0; color: #6cdbba; font-size: 11px; font-weight: 500; }
 .fig-followup-limit { margin: 8px 0 0; color: #e6ba76; font-size: 11px; }
@@ -7659,6 +7670,10 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   padding: 0;
 }
 .fig-followup-restitution-access .fig-followup-quiet { text-align: left; }
+.fig-followup-panel:not(.is-split) .fig-followup-mission { line-height: 22px; }
+.fig-followup-panel:not(.is-split) .fig-followup-badge-row { margin-top: 40px; }
+.fig-followup-panel:not(.is-split) .fig-followup-rule { margin: 12px 0 16px; }
+.fig-followup-panel:not(.is-split) .fig-followup-actions { margin-top: 25px; }
 .fig-followup-panel:not(.is-split) .fig-followup-button { width: 170px; }
 .fig-followup-panel.is-split .fig-followup-button-accent { width: 238px; }
 .fig-followup-dock { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; column-gap: 12px; }
@@ -7674,7 +7689,8 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   color: #f3f5ff;
   font-size: 13px;
   font-weight: 600;
-  padding: 0 14px;
+  padding: 0 11px;
+  text-align: left;
 }
 .fig-followup-button-accent { color: #7477ed; }
 .fig-followup-trace-row { margin-top: 16px; }
@@ -7713,6 +7729,9 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-badge {
   display: inline-flex;
   align-items: center;
+  justify-content: flex-start;
+  box-sizing: border-box;
+  min-width: 96px;
   height: 28px;
   padding: 0 10px;
   border-radius: 8px;
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
index 3456dc4b..f35b7eaa 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
@@ -1,8 +1,10 @@
 /**
- * Qualification gate for the visual reference route.
- * A URL parameter is not a boundary. The route exists in the build and
- * answers 404 unless this process was started for qualification.
+ * Positive gate for the visual qualification process.
+ * A URL parameter is not a boundary. Every other configuration stays closed,
+ * including RECETTE, STABLE, an empty lane, and DEV without the E2E build.
  */
 export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
-  return env["STUDIO_VISUAL_REFERENCE"] === "1" && env["STUDIO_LANE"] !== "RECETTE";
+  return env["STUDIO_VISUAL_REFERENCE"] === "1"
+    && env["STUDIO_E2E"] === "1"
+    && env["STUDIO_LANE"] === "DEV";
 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index 95727533..6518c021 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -23,6 +23,7 @@ export function finishedReferenceSource(): FollowupSource {
     handoffAvailability: "accessible",
     productionsAvailability: "publication_observed",
     limits: ["Publication bornée · aucune PR ni merge"],
+    currentAccessAuthorized: true,
     observations: [
       {
         observedAt: "2026-12-01T08:52:30.000Z",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 92badad9..9de29df0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -207,6 +207,8 @@ export function resolveCursorAdapterMode(
 export async function resolveCursorApiKey(
   env: NodeJS.ProcessEnv = process.env,
 ): Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }> {
+  const { visualReferenceAllowed } = await import("@/components/figma/visual-reference-access");
+  if (visualReferenceAllowed(env)) return { apiKey: null, source: "NONE" };
   const fromEnv = (env.CURSOR_API_KEY || "").trim();
   if (fromEnv) return { apiKey: fromEnv, source: "ENV" };
   try {
diff --git a/projects/sfia-studio-next/web/src/instrumentation.ts b/projects/sfia-studio-next/web/src/instrumentation.ts
index 86f72b95..427d3687 100644
--- a/projects/sfia-studio-next/web/src/instrumentation.ts
+++ b/projects/sfia-studio-next/web/src/instrumentation.ts
@@ -15,6 +15,11 @@ export async function register() {
   } catch {
     /* diagnostic must not crash boot */
   }
+  const { visualReferenceAllowed } = await import("@/components/figma/visual-reference-access");
+  if (visualReferenceAllowed(process.env)) {
+    console.info("SFIA_VISUAL_REFERENCE boot resume skipped");
+    return;
+  }
   try {
     const { ensureLiveSupervisorsResumedOnce } = await import(
       "@/domains/execution/cursor-live-supervisor"
diff --git a/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
index ef0ea643..06ffedf7 100644
--- a/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
@@ -3,25 +3,40 @@ import { projectRealizationFollowup, realizationDuration } from "@/components/fi
 import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
 import { finishedReferenceSource } from "@/components/figma/visual-reference-fixtures";
[blank-context]
+const open = { STUDIO_VISUAL_REFERENCE: "1", STUDIO_E2E: "1", STUDIO_LANE: "DEV" };
+
 describe("visual reference isolation", () => {
-  it("stays closed without the qualification flag", () => {
+  it("stays closed on nominal DEV", () => {
     expect(visualReferenceAllowed({ STUDIO_LANE: "DEV" })).toBe(false);
-    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "0", STUDIO_LANE: "DEV" })).toBe(false);
+    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "0", STUDIO_E2E: "1", STUDIO_LANE: "DEV" })).toBe(false);
+    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "DEV" })).toBe(false);
   });
[blank-context]
-  it("stays closed on RECETTE even if the flag is present", () => {
-    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "RECETTE" })).toBe(false);
+  it("stays closed on RECETTE, STABLE, an unknown lane and a missing lane", () => {
+    expect(visualReferenceAllowed({ ...open, STUDIO_LANE: "RECETTE" })).toBe(false);
+    expect(visualReferenceAllowed({ ...open, STUDIO_LANE: "STABLE" })).toBe(false);
+    expect(visualReferenceAllowed({ ...open, STUDIO_LANE: "QUAL" })).toBe(false);
+    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_E2E: "1" })).toBe(false);
   });
[blank-context]
-  it("opens only for an explicit qualification process", () => {
-    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "DEV" })).toBe(true);
+  it("opens only for the explicit DEV qualification build", () => {
+    expect(visualReferenceAllowed(open)).toBe(true);
   });
[blank-context]
   it("projects the finished reference through the product function", () => {
     const view = projectRealizationFollowup(finishedReferenceSource());
     expect(view.kind).toBe("finished_available");
     expect(view.title).toBe("Réalisation terminée");
+    expect(view.description).toContain("accessibles");
     expect(view.situation).toContain("synthèse SDK");
     expect(realizationDuration(finishedReferenceSource())).toBe("12 min 42 s");
   });
+
+  it("does not call collected restitutions accessible when current access is absent", () => {
+    const source = finishedReferenceSource();
+    source.currentAccessAuthorized = false;
+    const view = projectRealizationFollowup(source);
+    expect(view.description).not.toContain("accessibles");
+    expect(view.reminder).not.toContain("disponibles");
+  });
 });
```

## 19. Réserves

CR-C5-05 reste ouverte. Le lot 2 n'est pas accepté. ML5 et R5 restent ouverts. R6 n'est pas commencé. NO RELEASE. NOT ADOPTED. La préparation RECETTE n'est pas acquise.

Décisions Morris attendues : embarquer le fichier Inter, et autoriser ou refuser une correction transversale du shell. Aucune de ces deux décisions n'est prise par ce cycle.

## 20. Instruction ChatGPT

Avant de répondre à Morris, lire sur Git la branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier le SHA, le blob et l'identité avec ce pack. Comparer `0e9179b7` à `5fc99e37`. Examiner l'isolation, la garde de démarrage, le code partagé, les mesures et la consultation Chantiers360. Ne pas conclure à une fidélité graphique à partir des hashes. Les images restent locales tant que Morris ne transmet pas l'archive.
