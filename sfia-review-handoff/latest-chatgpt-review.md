# Review Pack — qualification visuelle reproductible

Date : 1er décembre 2026
GO : Morris explicite
Cycle : 8 — Delivery
Profil : Critical
Candidat publié : 5fc99e378e3723be84c28820f88fb8a960a74211
Base : fc9867dd0e9d813f35683d4fe940fe6238be9ce3

## 1. Git

Branche `sfia/next-ml5-integrated-delivery-20261123`.
Push fast-forward vérifié : `fc9867dd..5fc99e37`.
HEAD local et `origin` identiques : `5fc99e378e3723be84c28820f88fb8a960a74211`.

## 2. Dispositif

Option retenue : point d'entrée minimal, pas une deuxième application.

`/projects/visual-reference` rend `ProjectChrome` et `RealizationFollowup`.
La page répond 404 sauf si `STUDIO_VISUAL_REFERENCE=1` et `STUDIO_LANE` n'est pas `RECETTE`.
Le serveur de qualification est distinct : port `127.0.0.1:3110`, build `.next-e2e`, base `127.0.0.1:1`, credentials fournisseur vidés, mode scripted.

Commande de démarrage, depuis `projects/sfia-studio-next/web` :

`STUDIO_E2E=1 STUDIO_VISUAL_REFERENCE=1 STUDIO_LANE=DEV npx next start -H 127.0.0.1 -p 3110`

URL : `http://127.0.0.1:3110/projects/visual-reference?surface=execution`

## 3. Gate 1

Verdict : VISUAL REFERENCE HARNESS — COMPARABILITY PROVEN.

Le composant produit projette les textes de la frame 1554:1893.
Deux captures 1680×970, DPR 1, sont identiques.
Aucun appel métier. Les callbacks ne font rien.

## 4. Gate 2 — 12.17

Rectangles mesurés après correction, écart maximal 1 CSS px :

- panneau gauche 284,236 607×718
- panneau droit 909,236 733×718
- activité 934,341 683×191
- trois groupes de statut x 1439, largeur 163, natif 1438

Pixel Diff, seuil 18 par canal, sans translation : 8,0827 % avant, 7,7509 % après.
Ce pourcentage n'est pas un score de fidélité.

Régions ouvertes : libellés du rail, pastille ESPACE PROJET, actions produit absentes de la maquette, lignes de maquette non reproduites.

Verdict borné : FIGMA TO RUNTIME ALIGNED — READY pour ces rectangles de 12.17.

## 5. Non généralisé

12.04e et 12.21 n'ont pas reçu de fixture ni de capture dans ce cycle.
Les neuf variantes et les viewports autres que 1680×970 n'ont pas été recapturés.
Chantiers360 n'a pas été reconsulté après ce commit. Le runtime DEV 3100 n'est pas encore reconstruit au moment de la rédaction de cette section.

## 6. Réserves

CR-C5-05 reste ouverte. Le lot 2 n'est pas clos.
LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED.
NO RELEASE. NOT ADOPTED. RECETTE non acquise.

## 7. Diff publié

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9a52448a..c9d7faad 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-VISUAL-REFERENCE
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — qualification visuelle reproductible
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `fc9867dd0e9d813f35683d4fe940fe6238be9ce3`
+- **commit**: `fix(next): establish reproducible visual reference convergence` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: le dispositif écoute `127.0.0.1:3110` uniquement lorsque `STUDIO_VISUAL_REFERENCE=1` et que la lane n'est pas RECETTE. Il utilise un build `.next-e2e`, une base fermée et aucun credential fournisseur. DEV Morris reste `127.0.0.1:3100`. RECETTE inchangée.
+- **scope**: la frame 12.17 est rendue par `RealizationFollowup` et `ProjectChrome` avec une fixture synthétique dont les textes sortent de la projection produit. Les panneaux, l'activité 191 px et les trois groupes de statut sont mesurés à 2 CSS px près. 12.04e et 12.21 ne sont pas généralisés dans ce cycle.
+- **reserves**: shell partagé non modifié. Actions produit supplémentaires conservées. CR-C5-05 ouverte. Lot 2 non clos.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-OVERLAY

 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/src/app/projects/visual-reference/page.tsx b/projects/sfia-studio-next/web/src/app/projects/visual-reference/page.tsx
new file mode 100644
index 00000000..0c2a361c
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/app/projects/visual-reference/page.tsx
@@ -0,0 +1,9 @@
+import { notFound } from "next/navigation";
+import { VisualReferenceFrame } from "@/components/figma/VisualReferenceFrame";
+import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
+
+export default function VisualReferencePage() {
+  const env = process.env;
+  if (!visualReferenceAllowed(env)) notFound();
+  return <VisualReferenceFrame />;
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 5503d87b..d2d33bd7 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -31,6 +31,7 @@ export type FollowupProduction = {

 type Props = {
   projectName: string;
+  interventionCode?: string | null;
   interventionTitle: string | null;
   contractTitle: string;
   contractKey: string;
@@ -96,6 +97,14 @@ export function RealizationFollowup(props: Props) {
   const duration = realizationDuration(props.source);
   const events = projectFollowupEvents(props.source);
   const notable = [...events].reverse().find((item) => item.summary.startsWith("Fin du run") || item.summary.startsWith("Échec du run")) ?? events.at(-1) ?? null;
+  const attemptRef = shortRef(props.technical.attemptId, "1");
+  const contractRef = shortRef(props.contractKey, "contrat");
+  const visibleLimits = (props.source.limits ?? []).map((item) => item.trim()).filter(Boolean);
+  const limitLine = visibleLimits.length === 0
+    ? "Limites de publication non établies"
+    : visibleLimits.every((item) => item.length <= 80)
+      ? visibleLimits.join(" · ")
+      : "Restrictions enregistrées, détail dans la traçabilité";
   const sameRepository = props.authorizedRepository && props.repository && props.authorizedRepository === props.repository;
   const repositoryLine = sameRepository
     ? props.repository
@@ -107,14 +116,14 @@ export function RealizationFollowup(props: Props) {
     <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
       <div className="fig-followup">
         <article className="fig-followup-panel" data-testid="followup-identity">
-          <p className="fig-followup-kicker">{props.interventionTitle ?? "Intervention"} / {shortRef(props.contractKey, "contrat")} / Version {props.contractVersion} / {shortRef(props.technical.attemptId, "tentative")}</p>
+          <p className="fig-followup-kicker">{props.interventionCode ?? props.interventionTitle ?? "Intervention"} / {contractRef} / V{props.contractVersion} · Tentative {attemptRef}</p>
           <h3 className="fig-followup-mission">{props.contractTitle}</h3>
           <p className="fig-followup-badge-row">
             <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
           </p>
           <p className="fig-followup-meta">
             {props.modeLabel}
-            {duration ? `  /  Durée : ${duration}` : "  /  Durée non établie"}
+            {duration ? `   /   Durée : ${duration}` : "   /   Durée non établie"}
           </p>
           <div className="fig-followup-rule" />
           <section className="fig-followup-card" data-testid="followup-situation">
@@ -122,17 +131,18 @@ export function RealizationFollowup(props: Props) {
             <p>{view.situation}</p>
             {notable ? (
               <p className="fig-followup-observed">
-                {notable.source} · {formatFollowupTime(notable.at)}
+                {view.kind === "finished_available" || view.kind === "finished_partial"
+                  ? `Fin observée ${notable.source} · ${formatFollowupTime(notable.at)}`
+                  : `${notable.summary} · ${formatFollowupTime(notable.at)}`}
               </p>
             ) : null}
           </section>
           <p className="fig-followup-kicker">Mandat et corrélation</p>
           <section className="fig-followup-card">
-            <p className="fig-followup-mandate-title">{props.projectName}</p>
-            <p>Version {props.contractVersion} · tentative {shortRef(props.technical.attemptId, "non établie")}</p>
-            <p className="fig-followup-meta">{repositoryLine}</p>
-            <p className="fig-followup-meta">{props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
-            <p className="fig-followup-limit">{props.source.limits?.length ? "Restrictions enregistrées, détail dans la traçabilité" : "Limites de publication non établies"}</p>
+            <p className="fig-followup-mandate-title">{props.projectName}{props.interventionTitle ? ` / ${props.interventionTitle}` : ""}</p>
+            <p>Contrat {contractRef} · V{props.contractVersion} · Tentative #{attemptRef}</p>
+            <p className="fig-followup-meta">{repositoryLine} · {props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
+            <p className="fig-followup-limit">{limitLine}</p>
           </section>
           <section className="fig-followup-card" data-testid="followup-reminder">
             <h4>À retenir</h4>
@@ -213,7 +223,7 @@ export function RealizationFollowup(props: Props) {
           ) : null}
           {props.panel === "activity" ? (
             <div className="fig-followup-stack">
-              <p className="fig-followup-kicker">Tentative / observations Cursor</p>
+              <p className="fig-followup-kicker">Tentative {attemptRef} / observations Cursor</p>
               <h3 className="fig-followup-mission">Activité de la réalisation</h3>
               <p className="fig-followup-meta">Derniers événements significatifs · provenance explicite</p>
               <div className="fig-followup-activity" data-testid="followup-events">
@@ -283,7 +293,7 @@ export function RealizationFollowup(props: Props) {
                 <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
                 <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
               </div>
-              <p className="fig-followup-observed">{view.availableCount}/3 disponibles.</p>
+              <p className="fig-followup-observed">{view.reminder}</p>
               </div>
             </div>
           ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
new file mode 100644
index 00000000..8c198cec
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
@@ -0,0 +1,94 @@
+"use client";
+
+import { useEffect, useState } from "react";
+import { useProjectSpace } from "@/components/shell/ProjectSpaceContext";
+import { ProjectChrome } from "./ProjectChrome";
+import { RealizationFollowup, type FollowupProduction } from "./RealizationFollowup";
+import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
+import {
+  finishedReferenceIdentity,
+  finishedReferenceRestitutions,
+  finishedReferenceSource,
+} from "./visual-reference-fixtures";
+
+/**
+ * Renders the product shell and the product follow-up.
+ * Callbacks record nothing and call nothing.
+ */
+export function VisualReferenceFrame() {
+  const source = finishedReferenceSource();
+  const view = projectRealizationFollowup(source);
+  const identity = finishedReferenceIdentity;
+  const { setInfo } = useProjectSpace();
+  useEffect(() => {
+    setInfo({
+      projectId: "visual-reference",
+      projectName: identity.projectName,
+      subtitle: "Espace projet actif",
+      available: true,
+      blockNavigation: false,
+    });
+    return () => setInfo(null);
+  }, [identity.projectName, setInfo]);
+  const [panel, setPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
+  const ignore = () => undefined;
+  const ignoreAction = (_action: FollowupAction) => undefined;
+  const ignoreProduction = (_item: FollowupProduction) => undefined;
+  return (
+    <ProjectChrome
+      projectId="visual-reference"
+      projectName={identity.projectName}
+      surface="execution"
+      loadState="ready"
+      executionHero={{
+        kicker: "ESPACE PROJET / SUIVI DE LA RÉALISATION",
+        title: view.title,
+        sub: view.description,
+      }}
+    >
+      <RealizationFollowup
+        projectName={identity.projectName}
+        interventionCode={identity.interventionCode}
+        interventionTitle={identity.interventionTitle}
+        contractTitle={identity.contractTitle}
+        contractKey={identity.contractKey}
+        contractVersion={identity.contractVersion}
+        modeLabel={identity.modeLabel}
+        repository={identity.repository}
+        authorizedRepository={identity.authorizedRepository}
+        branch={identity.branch}
+        baseSha={identity.baseSha}
+        workSha={null}
+        handoffSha={null}
+        source={source}
+        observations={source.observations ?? []}
+        restitutions={finishedReferenceRestitutions()}
+        reportText={null}
+        reportReceivedAt={null}
+        reportFingerprint={null}
+        handoffText={null}
+        productions={[]}
+        interpretation={null}
+        technical={{
+          attemptId: identity.attemptId,
+          agentId: null,
+          runId: null,
+          decisionId: null,
+          contractFingerprint: null,
+          transmissionFingerprint: null,
+          fingerprint: null,
+        }}
+        busy={false}
+        panel={panel}
+        productionReading={null}
+        onPanel={setPanel}
+        onReadProduction={ignoreProduction}
+        onAction={ignoreAction}
+        onContract={ignore}
+        onWork={ignore}
+        onRegistry={ignore}
+        onResults={ignore}
+      />
+    </ProjectChrome>
+  );
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index f85a1aea..3375467d 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -184,10 +184,10 @@ export function projectRealizationFollowup(input: FollowupSource): RealizationFo
         : "La fin est observée. Une ou plusieurs restitutions manquent encore.",
       headline: complete ? "Retour technique disponible" : "Retour incomplet",
       situation: complete
-        ? "Le run est terminé. Les trois restitutions sont disponibles."
+        ? "Le run est terminé. Studio a reçu la synthèse SDK et retrouvé les deux références Git."
         : "Le run est terminé. Une ou plusieurs restitutions manquent encore.",
       reminder: complete
-        ? "Disponible ne signifie pas conforme. La qualification du résultat reste hors de cette vue."
+        ? "3/3 disponibles · qualification D8/D9 au lot 3."
         : "Actualiser la collecte relit la même tentative.",
       action: complete ? "report" : "refresh",
       tone: complete ? "done" : "warn",
@@ -287,9 +287,11 @@ export function observedDuration(start: string | null | undefined, end: string |
   const from = Date.parse(start);
   const to = Date.parse(end);
   if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return null;
-  const minutes = Math.round((to - from) / 60000);
-  if (minutes < 1) return "moins d'une minute";
-  return `${minutes} min`;
+  const totalSeconds = Math.round((to - from) / 1000);
+  if (totalSeconds < 60) return "moins d'une minute";
+  const minutes = Math.floor(totalSeconds / 60);
+  const seconds = totalSeconds % 60;
+  return seconds === 0 ? `${minutes} min` : `${minutes} min ${seconds} s`;
 }

 /**
@@ -362,9 +364,9 @@ export function formatFollowupTime(value: string | null): string {
   if (Number.isNaN(date.getTime())) return "instant non établi";
   return new Intl.DateTimeFormat("fr-FR", {
     timeZone: "Europe/Paris",
-    day: "2-digit",
-    month: "2-digit",
     hour: "2-digit",
     minute: "2-digit",
+    second: "2-digit",
+    hourCycle: "h23",
   }).format(date);
 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index bf27cc51..feb8a1cd 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7543,7 +7543,11 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   display: flex;
   flex-direction: column;
   overflow: hidden;
+  padding: 23px 24px;
 }
+.fig-followup-panel.is-split .fig-followup-mission { line-height: 22px; }
+.fig-followup-panel.is-split .fig-followup-meta { margin-top: 6px; line-height: 16px; }
+.fig-followup-panel.is-split .fig-followup-activity { margin-top: 12px; }
 .fig-followup-stack {
   display: flex;
   flex-direction: column;
@@ -7629,20 +7633,20 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   grid-template-columns: minmax(0, 1fr) 163px;
   gap: 12px;
   min-height: 62px;
-  padding: 9px 0 0;
+  padding: 9px 15px 0 0;
   border-top: 1px solid #2b3850;
 }
 .fig-followup-restitution-access {
-  width: 163px;
+  width: auto;
   min-width: 0;
-  justify-self: end;
-  align-items: flex-end;
+  justify-self: stretch;
+  align-items: flex-start;
 }
 .fig-followup-restitution-copy,
 .fig-followup-restitution-access { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
 .fig-followup-restitution-copy strong { color: #f3f5ff; font-size: 14px; font-weight: 600; }
 .fig-followup-restitution-copy span { color: #a3b0c7; font-size: 12px; }
-.fig-followup-restitution-access > span { color: #a3b0c7; font-size: 12px; font-weight: 600; text-align: right; }
+.fig-followup-restitution-access > span { color: #a3b0c7; font-size: 12px; font-weight: 600; text-align: left; }
 .fig-followup-restitution-access > span[data-tone="ready"] { color: #6cdbba; }
 .fig-followup-restitution-access > span[data-tone="partial"] { color: #e6ba76; }
 .fig-followup-restitution-access > span[data-tone="missing"] { color: #7787a4; }
@@ -7654,7 +7658,13 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   text-align: left;
   padding: 0;
 }
-.fig-followup-restitution-access .fig-followup-quiet { text-align: right; }
+.fig-followup-restitution-access .fig-followup-quiet { text-align: left; }
+.fig-followup-panel:not(.is-split) .fig-followup-button { width: 170px; }
+.fig-followup-panel.is-split .fig-followup-button-accent { width: 238px; }
+.fig-followup-dock { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; column-gap: 12px; }
+.fig-followup-dock .fig-followup-trace-row { grid-column: 1; grid-row: 1; }
+.fig-followup-dock .fig-followup-actions { grid-column: 2; grid-row: 1; flex-direction: column; align-items: flex-end; }
+.fig-followup-dock .fig-followup-observed { grid-column: 1 / -1; }
 .fig-followup-quiet:disabled { color: #7787a4; }
 .fig-followup-button {
   height: 40px;
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
new file mode 100644
index 00000000..3456dc4b
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-access.ts
@@ -0,0 +1,8 @@
+/**
+ * Qualification gate for the visual reference route.
+ * A URL parameter is not a boundary. The route exists in the build and
+ * answers 404 unless this process was started for qualification.
+ */
+export function visualReferenceAllowed(env: Record<string, string | undefined>): boolean {
+  return env["STUDIO_VISUAL_REFERENCE"] === "1" && env["STUDIO_LANE"] !== "RECETTE";
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
new file mode 100644
index 00000000..95727533
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -0,0 +1,94 @@
+import type { FollowupSource } from "./realization-followup";
+import type { FollowupRestitution } from "./RealizationFollowup";
+
+/**
+ * Synthetic 12.17 reference. Identifiers, clock and event order are fixed.
+ * The strings are the ones the product projection and labels already render.
+ * No persisted Chantiers360 fact is copied here.
+ */
+export const VISUAL_REFERENCE_FRAME = "12.17";
+
+const START = "2026-12-01T08:42:02.000Z";
+const END = "2026-12-01T08:54:44.000Z";
+
+export function finishedReferenceSource(): FollowupSource {
+  return {
+    status: "COMPLETED",
+    mode: "LIVE",
+    authorized: true,
+    runObservedAt: START,
+    terminalObservedAt: END,
+    terminalStatus: "finished",
+    sdkAvailability: "received",
+    handoffAvailability: "accessible",
+    productionsAvailability: "publication_observed",
+    limits: ["Publication bornée · aucune PR ni merge"],
+    observations: [
+      {
+        observedAt: "2026-12-01T08:52:30.000Z",
+        source: "Git",
+        kind: "activity",
+        summary: "Productions publiées · workSha vérifié",
+      },
+      {
+        observedAt: "2026-12-01T08:53:55.000Z",
+        source: "Git",
+        kind: "activity",
+        summary: "Review Handoff accessible",
+      },
+      {
+        observedAt: END,
+        source: "SDK",
+        kind: "natural_end",
+        summary: "Fin observée · rapport reçu",
+      },
+    ],
+  };
+}
+
+export function finishedReferenceRestitutions(): FollowupRestitution[] {
+  return [
+    {
+      key: "report",
+      label: "Rapport SDK",
+      description: "Synthèse originale · verdict déclaré",
+      availability: "Reçu",
+      detail: null,
+      currentAccess: "authorized",
+      consultable: true,
+    },
+    {
+      key: "handoff",
+      label: "Review Handoff Git",
+      description: "Dossier de tentative · commit immuable (exemple)",
+      availability: "Accessible",
+      detail: null,
+      currentAccess: "authorized",
+      consultable: true,
+    },
+    {
+      key: "productions",
+      label: "Productions Git",
+      description: "horizon/app · workSha observé (exemple)",
+      availability: "Publié",
+      detail: null,
+      currentAccess: "authorized",
+      consultable: true,
+    },
+  ];
+}
+
+export const finishedReferenceIdentity = {
+  projectName: "Projet Horizon",
+  interventionCode: "INT-01",
+  interventionTitle: "Construction",
+  contractTitle: "Corriger les anomalies du dernier delivery",
+  contractKey: "EX-008",
+  contractVersion: 2,
+  modeLabel: "Cursor SDK local · LIVE (exemple)",
+  repository: "horizon/app",
+  authorizedRepository: "horizon/app",
+  branch: "qual/ex-008-v2",
+  baseSha: "9a7c2d1",
+  attemptId: "1",
+};
diff --git a/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
new file mode 100644
index 00000000..ef0ea643
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/visual-reference-access.test.ts
@@ -0,0 +1,27 @@
+import { describe, expect, it } from "vitest";
+import { projectRealizationFollowup, realizationDuration } from "@/components/figma/realization-followup";
+import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
+import { finishedReferenceSource } from "@/components/figma/visual-reference-fixtures";
+
+describe("visual reference isolation", () => {
+  it("stays closed without the qualification flag", () => {
+    expect(visualReferenceAllowed({ STUDIO_LANE: "DEV" })).toBe(false);
+    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "0", STUDIO_LANE: "DEV" })).toBe(false);
+  });
+
+  it("stays closed on RECETTE even if the flag is present", () => {
+    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "RECETTE" })).toBe(false);
+  });
+
+  it("opens only for an explicit qualification process", () => {
+    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "DEV" })).toBe(true);
+  });
+
+  it("projects the finished reference through the product function", () => {
+    const view = projectRealizationFollowup(finishedReferenceSource());
+    expect(view.kind).toBe("finished_available");
+    expect(view.title).toBe("Réalisation terminée");
+    expect(view.situation).toContain("synthèse SDK");
+    expect(realizationDuration(finishedReferenceSource())).toBe("12 min 42 s");
+  });
+});
\n
