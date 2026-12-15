# SFIA Review Pack LIGHT — finition UX inspection FinOps

Date : 15 décembre 2026, 15:50 Europe/Paris
Cycle : 8 — Delivery
Profil : Standard
Objectif : qualité visuelle de l'inspection détaillée. La synthèse et le moteur FinOps ne sont pas rouverts.

## Git Truth Check

Dépôt mcleland147/sfia-workspace. Branche feat/next-observability-finops.
Entrée distante c0a565616b11edc3bd1ab21000d824e5ce4d294a.
HEAD local et distant 220b06e80aee8b7f42bb7a5629da78d7d080f968.
Push fast-forward c0a565616..220b06e80. Base main e5fe0de5fde9f35de073f3f4116cbdc318b0f26d, inchangée.
Code UI : 727e6f78138d81447ee25e139c28ffa000c897c1. Arbre web 9ebb037e0810243ee3d4def05e525bda3a78866b.
Preuves : 220b06e80aee8b7f42bb7a5629da78d7d080f968.
Aucun usage-read-service.ts, usage-projection.ts, schéma, API ou ledger modifié.

## Contrat visuel

MCP Figma absent dans cette session. La frame 1334-706 n'a pas été ouverte. Le contrat exécuté est celui du mandat, prioritaire sur l'illustration chronologie-detail.svg, qui montrait encore couverture et requêtes sur la ligne repliée.

Composition retenue :

- quatre cartes, le bloc tokens plus large ;
- Entrée, Sortie et Total sur une ligne, cache en dessous ;
- une grille commune à toutes les lignes : chevron, date, activité, ressource, tokens, estimation ;
- « Luna · Moyen (demandés) » quand les deux sont demandés ;
- vue dépliée : estimation, requêtes, tokens avec barre entrée/sortie, segment seulement s'il existe, tableau d'observations ;
- pas de bandeau permanent sur l'inspection.

## Défauts constatés avant correction

Le bandeau d'invariant occupait une ligne. Entrée et Sortie étaient au-dessus d'un sous-texte Total et Cache. Chaque ligne de chronologie dimensionnait ses colonnes auto, donc les ressources ne partageaient pas une abscisse. Le libellé répétait « (demandé) ». La vue dépliée alignait sept mesures puis un tableau brut.

## Blast radius

CSS partagé. Les nouvelles règles sont préfixées finops-detail-. La synthèse conserve ses quatre cartes à valeur unique et son bandeau. Contrôle navigateur : Estimation 4,15 $, tokens 11,3 M, travaux 21, couverture 100 % et 709/709 estimées · 0 % complètes. Aucune grille à trois mesures sur la synthèse.

## Preuves

37 tests unitaires PASS, dont 5 nouveaux sur la présentation.
Build Next réussi. Typecheck du build : une erreur de narrowing corrigée avant livraison. Aucun diagnostic nouveau laissé dans le delta. Les avertissements lint du build sont préexistants et hors de ces fichiers.
DEV http://127.0.0.1:3100, BUILD_ID VEpCDoir2Xh88EPDR35DU, pid d'écoute 61640, schéma 033, version 0.0.0-dev.
Alignement mesuré à 1440 px sur deux lignes de longueurs différentes : dates x=338, activités x=470, ressources x=869, tokens x=1143, estimations x=1260. Identique sur les deux lignes.
Totaux inchangés sur le travail de qualification : entrée 119 362, sortie 4 015, total 123 377, cache 91 043, requêtes 8, segments 2. Le groupe déplié réconcilie 82 390 + 2 607 = 84 997 sur cinq observations.
Clavier : la seconde ligne passe à aria-expanded true sans refermer la première.
Largeur 390 : pas de défilement horizontal, montant « 0,0529 $ » inséparable.
RECETTE pid 52675, port 3200, build 3gfTFBfm5MbMCKmnkIlks, schéma 032, inchangée.
Export relu : 2 068 observations, même population. Blob 948dc2024c6538318369fe88a94dc422366baf60. SHA-256 3b4aa44985b2afa36f0a557a0ac910e56952d7fe9e7e27f3bdd2c46917ab3b71. Taille 3 664 528. Le projet Notion reste exclu. Le SQL du fichier est celui déjà exécuté.

Captures sur 220b06e80, dossier preuves/captures :

- cycle-ux-avant-detail.png
- cycle-ux-apres-repli.png
- cycle-ux-apres-deplie.png
- cycle-ux-apres-etroit.png
- cycle-ux-synthese.png

## Comparaison

| Exigence | Avant | Après | Verdict |
| --- | --- | --- | --- |
| UX-01 tokens | Entrée et Sortie, total dans le sous-texte | Trois colonnes et cache en dessous | Tenu |
| UX-02 alignement | Colonnes auto | Grille commune, abscisses identiques | Tenu |
| UX-03 provenance | Luna (demandé) · moyen (demandé) | Terra · Moyen (demandés) | Tenu |
| UX-04 déplié | Rangée de mesures puis tableau | Estimation, requêtes, tokens, observations | Tenu |
| UX-05 bandeau | Présent sur l'inspection | Retiré. Bandeau de synthèse conservé | Tenu |
| UX-06 interaction | Chevron faible | Chevron visible, clavier, 390 sans débordement | Tenu |

## Réserves maintenues, hors cycle

Couverture, graphique de synthèse, grain cognitif, observations non additives, compteurs d'outillage, tests PostgreSQL isolés, attribution contradictoire, contrats propriétaires, exclusion Notion indirecte, tarifs, qualification multi-segments. Non closes.

## Fake / Real

Rendu observé sur le DEV authentifié avec des travaux de qualification déjà présents. Aucune donnée créée. Aucun appel fournisseur. DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## Diff du code

```
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index 507cb8fc4..99807429c 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -4,17 +4,19 @@ import Link from "next/link";
 import { useSearchParams } from "next/navigation";
 import { useCallback, useEffect, useState } from "react";
 import type { FinOpsWorkDetailDto } from "@/domains/finops/usage-read-service";
-import type { FinOpsTimelineEvent } from "@/domains/finops/usage-projection";
+import type { FinOpsTimelineEvent, MeasuredValue } from "@/domains/finops/usage-projection";
 import {
   finOpsOperationLabel,
   finOpsResourceLabel,
   formatIntegerFr,
-  formatMeasuredTokens,
   formatMeasuredUsd,
   groupFinOpsTimeline,
-  mapCostCoverageLabel,
   summarizeFinOpsTimelineGroup,
 } from "@/domains/finops/usage-projection";
+import {
+  estimationCoverageLine,
+  presentResourceEffort,
+} from "./finops-detail-presentation";
 import "./finops-consumption.css";

 export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
@@ -84,10 +86,6 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
           </p>
         </header>

-        <p className="finops-1306-banner" data-testid="finops-detail-disclaimer">
-          Les consommations non observées restent inconnues — jamais présentées comme nulles.
-        </p>
-
         <Link
           href={`/settings/consumption${selection ? `?${selection}` : ""}`}
           className="finops-1306-back"
@@ -118,7 +116,7 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
               </p>
             ) : null}

-            <div className="finops-1306-kpis" data-testid="finops-detail-kpis">
+            <div className="finops-1306-kpis finops-detail-kpis" data-testid="finops-detail-kpis">
               <article className="finops-1306-kpi">
                 <p className="finops-1306-kpi-label">Estimation Studio</p>
                 <p className="finops-1306-kpi-value">
@@ -126,22 +124,14 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
                 </p>
                 <p className="finops-1306-kpi-sub">{detail.measures.coverageLabel}</p>
               </article>
-              <article className="finops-1306-kpi finops-1306-kpi-tokens">
+              <article className="finops-1306-kpi finops-detail-kpi-tokens">
                 <p className="finops-1306-kpi-label">Consommation de tokens</p>
-                <div className="finops-1306-token-split">
-                  <p>
-                    <span>Entrée</span>
-                    <strong>{formatMeasuredTokens(detail.measures.inputTokens)}</strong>
-                  </p>
-                  <p>
-                    <span>Sortie</span>
-                    <strong>{formatMeasuredTokens(detail.measures.outputTokens)}</strong>
-                  </p>
-                </div>
-                <p className="finops-1306-kpi-sub">
-                  Total {formatMeasuredTokens(detail.kpis.totalTokens)}. Cache{" "}
-                  {formatMeasuredTokens(detail.measures.cachedInputTokens)}, inclus dans l&apos;entrée.
-                </p>
+                <TokenMeasures
+                  input={detail.measures.inputTokens}
+                  output={detail.measures.outputTokens}
+                  total={detail.kpis.totalTokens}
+                  cache={detail.measures.cachedInputTokens}
+                />
               </article>
               <article className="finops-1306-kpi">
                 <p className="finops-1306-kpi-label">Requêtes</p>
@@ -163,7 +153,7 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
               </article>
             </div>

-            <section className="finops-1306-panel" data-testid="finops-timeline">
+            <section className="finops-1306-panel finops-detail-timeline-panel" data-testid="finops-timeline">
               <h2>Chronologie des observations</h2>
               {timelineChrono.length === 0 ? (
                 <p className="finops-1306-state">Aucune observation datée pour ce travail.</p>
@@ -178,6 +168,46 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
   );
 }

+function inspectionTokens(metric: MeasuredValue<number>): string {
+  if (metric.kind === "known" || metric.kind === "partial") return formatIntegerFr(metric.value);
+  return "—";
+}
+
+function cacheCaption(metric: MeasuredValue<number>): string {
+  if (metric.kind !== "known" && metric.kind !== "partial") return "Cache non mesuré.";
+  const word = metric.value === 1 ? "token inclus" : "tokens inclus";
+  return `Cache : ${formatIntegerFr(metric.value)} ${word} dans l'entrée.`;
+}
+
+function TokenMeasures(props: {
+  input: MeasuredValue<number>;
+  output: MeasuredValue<number>;
+  total: MeasuredValue<number>;
+  cache: MeasuredValue<number>;
+  showBar?: boolean;
+}) {
+  const inputValue = props.input.kind === "known" || props.input.kind === "partial" ? props.input.value : null;
+  const outputValue = props.output.kind === "known" || props.output.kind === "partial" ? props.output.value : null;
+  const sum = inputValue != null && outputValue != null ? inputValue + outputValue : 0;
+  const inputShare = sum > 0 && inputValue != null ? (inputValue / sum) * 100 : 0;
+  return (
+    <>
+      <div className="finops-detail-token-metrics">
+        <p><span>Entrée</span><strong>{inspectionTokens(props.input)}</strong></p>
+        <p><span>Sortie</span><strong>{inspectionTokens(props.output)}</strong></p>
+        <p><span>Total</span><strong>{inspectionTokens(props.total)}</strong></p>
+      </div>
+      {props.showBar && sum > 0 ? (
+        <div className="finops-detail-token-bar" aria-hidden="true">
+          <span style={{ width: `${inputShare}%` }} />
+          <span style={{ width: `${100 - inputShare}%` }} />
+        </div>
+      ) : null}
+      <p className="finops-1306-kpi-sub">{cacheCaption(props.cache)}</p>
+    </>
+  );
+}
+
 function FinOpsTimeline(props: {
   events: FinOpsTimelineEvent[];
   formatAt: (iso: string) => string;
@@ -185,87 +215,110 @@ function FinOpsTimeline(props: {
   const [open, setOpen] = useState<Record<string, boolean>>({});
   const groups = groupFinOpsTimeline(props.events);
   return (
-    <div className="finops-1306-timeline">
+    <div className="finops-detail-timeline">
+      <div className="finops-detail-timeline-head" aria-hidden="true">
+        <span />
+        <span>Date</span>
+        <span>Activité</span>
+        <span>Ressource</span>
+        <span>Tokens</span>
+        <span>Estimation</span>
+      </div>
       {groups.map((group) => {
         const first = group.events[0]!;
-        const operation = new Set(group.events.map((event) => event.operation ?? "")).size === 1
+        const operations = new Set(group.events.map((event) => event.operation ?? ""));
+        const operation = operations.size === 1
           ? finOpsOperationLabel(first.operation)
           : "Plusieurs opérations";
         const summary = summarizeFinOpsTimelineGroup(group.events);
-        const resources = summary.resources.length > 1
-          ? "Ressources multiples"
-          : finOpsResourceLabel(summary.resources[0]);
-        const efforts = [...new Set(group.events.map((event) => event.effort).filter((value): value is string => Boolean(value)))];
-        const effort = efforts.length > 1 ? "Efforts multiples" : efforts[0] ?? null;
-        const resourceEffort = [resources, effort].filter(Boolean).join(" · ");
+        const resourceEffort = presentResourceEffort(
+          summary.resources.map((resource) => finOpsResourceLabel(resource)),
+          group.events.map((event) => event.effort),
+        );
         const expanded = open[group.key] === true;
         const requests =
           summary.requests.kind === "known" || summary.requests.kind === "partial"
             ? formatIntegerFr(summary.requests.value)
-            : summary.requests.kind === "unknown"
-              ? "Inconnu"
-              : "—";
-        const segment = first.segmentIndex != null && first.segmentIndex >= 0
-          ? `Segment ${String(first.segmentIndex + 1).padStart(2, "0")}`
-          : null;
+            : "—";
+        const segments = [...new Set(group.events.map((event) => event.segmentIndex))].filter(
+          (index): index is number => index != null && index >= 0,
+        );
+        const segment = segments.length === 1
+          ? `Segment ${String(segments[0]! + 1).padStart(2, "0")}`
+          : segments.length > 1
+            ? "Plusieurs segments"
+            : null;
         return (
-          <div key={group.key} className="finops-1306-timeline-group" data-testid={`finops-timeline-${group.key}`}>
+          <div key={group.key} className="finops-detail-timeline-group" data-testid={`finops-timeline-${group.key}`}>
             <button
               type="button"
-              className="finops-1306-timeline-row"
+              className="finops-detail-timeline-row"
               aria-expanded={expanded}
               onClick={() => setOpen((current) => ({ ...current, [group.key]: !current[group.key] }))}
             >
-              <span aria-hidden>{expanded ? "▾" : "▸"}</span>
-              <span className="finops-1306-timeline-at">{props.formatAt(first.at)}</span>
-              <span className="finops-1306-timeline-op">{operation}</span>
-              <span>{resourceEffort}</span>
-              <span>{formatMeasuredTokens(summary.totalTokens)}</span>
-              <span>{formatMeasuredUsd(summary.cost)}</span>
+              <span className="finops-detail-chevron" aria-hidden="true" />
+              <span className="finops-detail-timeline-at">{props.formatAt(first.at)}</span>
+              <span className="finops-detail-timeline-op">{operation}</span>
+              <span className="finops-detail-timeline-resource">{resourceEffort}</span>
+              <span className="finops-detail-timeline-num">{inspectionTokens(summary.totalTokens)}</span>
+              <span className="finops-detail-timeline-num">{formatMeasuredUsd(summary.cost)}</span>
             </button>
             {expanded ? (
-              <div className="finops-1306-timeline-detail">
-                <div className="finops-1306-token-split">
-                  <p><span>Estimation</span><strong>{formatMeasuredUsd(summary.cost)}</strong></p>
-                  <p><span>Couverture</span><strong>{mapCostCoverageLabel(summary.cost.kind === "partial" ? "PARTIAL" : summary.cost.kind === "known" ? "KNOWN" : "UNKNOWN")}</strong></p>
-                  <p><span>Requêtes</span><strong>{requests}</strong></p>
-                  <p><span>Entrée</span><strong>{formatMeasuredTokens(summary.inputTokens)}</strong></p>
-                  <p><span>Sortie</span><strong>{formatMeasuredTokens(summary.outputTokens)}</strong></p>
-                  <p><span>Total</span><strong>{formatMeasuredTokens(summary.totalTokens)}</strong></p>
-                  <p><span>Cache inclus</span><strong>{formatMeasuredTokens(summary.cachedInputTokens)}</strong></p>
-                  {segment ? <p><span>Segment</span><strong>{segment}</strong></p> : null}
+              <div className="finops-detail-inspect">
+                <div className="finops-detail-inspect-top">
+                  <article className="finops-detail-mini">
+                    <p className="finops-1306-kpi-label">Estimation Studio</p>
+                    <p className="finops-detail-mini-value">{formatMeasuredUsd(summary.cost)}</p>
+                    <p className="finops-1306-kpi-sub">{estimationCoverageLine(summary.cost.kind)}</p>
+                  </article>
+                  <article className="finops-detail-mini">
+                    <p className="finops-1306-kpi-label">Requêtes fournisseur</p>
+                    <p className="finops-detail-mini-value">{requests}</p>
+                  </article>
                 </div>
-                <table className="finops-1306-obs-table">
-                  <thead>
-                    <tr>
-                      <th>Observation</th>
-                      <th>Entrée</th>
-                      <th>Sortie</th>
-                      <th>Estimation</th>
-                    </tr>
-                  </thead>
-                  <tbody>
-                    {group.events.map((event, index) => (
-                      <tr key={event.id}>
-                        <td>
-                          {String(index + 1).padStart(2, "0")}
-                          {event.accountingRole === "DETAIL" ? " · non additif" : ""}
-                          {new Set(group.events.map((item) => item.operation)).size > 1
-                            ? ` · ${finOpsOperationLabel(event.operation)}`
-                            : ""}
-                        </td>
-                        <td>{event.inputTokens ?? "—"}</td>
-                        <td>{event.outputTokens ?? "—"}</td>
-                        <td>
-                          {event.accountingRole === "DETAIL" || event.estimatedCostUsd == null
-                            ? "—"
-                            : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
-                        </td>
+                <article className="finops-detail-mini">
+                  <p className="finops-1306-kpi-label">Consommation de tokens</p>
+                  <TokenMeasures
+                    input={summary.inputTokens}
+                    output={summary.outputTokens}
+                    total={summary.totalTokens}
+                    cache={summary.cachedInputTokens}
+                    showBar
+                  />
+                </article>
+                {segment ? <p className="finops-detail-segment">{segment}</p> : null}
+                <section className="finops-detail-observations">
+                  <h3>Observations individuelles</h3>
+                  <table className="finops-detail-obs">
+                    <thead>
+                      <tr>
+                        <th>Observation</th>
+                        <th>Entrée</th>
+                        <th>Sortie</th>
+                        <th>Estimation</th>
                       </tr>
-                    ))}
-                  </tbody>
-                </table>
-                {!group.correlated ? <p>Corrélation de génération non attestée.</p> : null}
+                    </thead>
+                    <tbody>
+                      {group.events.map((event, index) => (
+                        <tr key={event.id}>
+                          <td>
+                            {String(index + 1).padStart(2, "0")}
+                            {event.accountingRole === "DETAIL" ? " · non additif" : ""}
+                            {operations.size > 1 ? ` · ${finOpsOperationLabel(event.operation)}` : ""}
+                          </td>
+                          <td>{event.inputTokens == null ? "—" : formatIntegerFr(event.inputTokens)}</td>
+                          <td>{event.outputTokens == null ? "—" : formatIntegerFr(event.outputTokens)}</td>
+                          <td>
+                            {event.accountingRole === "DETAIL" || event.estimatedCostUsd == null
+                              ? "—"
+                              : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
+                          </td>
+                        </tr>
+                      ))}
+                    </tbody>
+                  </table>
+                </section>
+                {!group.correlated ? <p className="finops-detail-limit">Corrélation de génération non attestée.</p> : null}
               </div>
             ) : null}
           </div>
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
index 17b42052f..e2994db0a 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
@@ -568,10 +568,228 @@ button.finops-1306-link {
   font-size: 14px;
 }

+.finops-detail-kpis {
+  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.55fr) minmax(0, 0.75fr) minmax(0, 0.8fr);
+}
+
+.finops-detail-token-metrics {
+  display: grid;
+  grid-template-columns: 1fr 1fr 1fr;
+  gap: 12px;
+  margin: 0;
+}
+
+.finops-detail-token-metrics p {
+  display: flex;
+  flex-direction: column;
+  gap: 4px;
+  margin: 0;
+  min-width: 0;
+}
+
+.finops-detail-token-metrics span {
+  font-size: 11px;
+  color: #94a2bb;
+}
+
+.finops-detail-token-metrics strong {
+  font-size: 20px;
+  font-weight: 600;
+  color: #f3f5ff;
+  font-variant-numeric: tabular-nums;
+  white-space: nowrap;
+}
+
+.finops-detail-token-metrics p:last-child {
+  text-align: right;
+}
+
+.finops-detail-token-bar {
+  display: flex;
+  height: 6px;
+  margin-top: 10px;
+  border-radius: 99px;
+  overflow: hidden;
+  background: #243044;
+}
+
+.finops-detail-token-bar span:first-child {
+  background: #7c86f0;
+}
+
+.finops-detail-token-bar span:last-child {
+  background: #3a4d6e;
+}
+
+.finops-detail-timeline {
+  display: grid;
+  grid-template-columns: 1.4rem 7.4rem minmax(8rem, 1.7fr) minmax(9rem, 1.15fr) 6.4rem 7.8rem;
+  column-gap: 14px;
+  row-gap: 8px;
+  align-items: center;
+}
+
+.finops-detail-timeline-head,
+.finops-detail-timeline-group,
+.finops-detail-timeline-row {
+  display: grid;
+  grid-template-columns: subgrid;
+  grid-column: 1 / -1;
+}
+
+.finops-detail-timeline-head {
+  padding: 0 12px 2px;
+  font-size: 11px;
+  color: #7d8aa3;
+}
+
+.finops-detail-timeline-head span:nth-child(5),
+.finops-detail-timeline-head span:nth-child(6) {
+  text-align: right;
+}
+
+.finops-detail-timeline-group {
+  border: 1px solid #1f2738;
+  border-radius: 10px;
+  background: #101722;
+}
+
+.finops-detail-timeline-row {
+  width: 100%;
+  padding: 10px 12px;
+  border: 0;
+  background: transparent;
+  color: #c5cedf;
+  font-size: 13px;
+  text-align: left;
+  cursor: pointer;
+  border-radius: 10px;
+}
+
+.finops-detail-timeline-row:hover {
+  background: #162033;
+}
+
+.finops-detail-timeline-row:focus-visible {
+  outline: 2px solid #9095f3;
+  outline-offset: 2px;
+}
+
+.finops-detail-chevron {
+  width: 0.45rem;
+  height: 0.45rem;
+  margin-left: 0.15rem;
+  border-right: 2px solid #d7def2;
+  border-bottom: 2px solid #d7def2;
+  transform: rotate(-45deg);
+}
+
+.finops-detail-timeline-row[aria-expanded="true"] .finops-detail-chevron {
+  transform: rotate(45deg);
+  margin-top: -0.15rem;
+}
+
+.finops-detail-timeline-at,
+.finops-detail-timeline-num {
+  font-variant-numeric: tabular-nums;
+  white-space: nowrap;
+}
+
+.finops-detail-timeline-op,
+.finops-detail-timeline-resource {
+  overflow: hidden;
+  text-overflow: ellipsis;
+  white-space: nowrap;
+}
+
+.finops-detail-timeline-op {
+  color: #e8ecfa;
+}
+
+.finops-detail-timeline-num {
+  text-align: right;
+  color: #f3f5ff;
+}
+
+.finops-detail-inspect {
+  grid-column: 1 / -1;
+  display: flex;
+  flex-direction: column;
+  gap: 12px;
+  margin: 0 12px 12px;
+  padding-top: 12px;
+  border-top: 1px solid #243044;
+}
+
+.finops-detail-inspect-top {
+  display: grid;
+  grid-template-columns: 1fr 1fr;
+  gap: 12px;
+}
+
+.finops-detail-mini {
+  border: 1px solid #243044;
+  background: #161e2c;
+  border-radius: 10px;
+  padding: 12px 14px;
+}
+
+.finops-detail-mini-value {
+  margin: 2px 0 0;
+  font-size: 22px;
+  font-weight: 600;
+  color: #f3f5ff;
+  font-variant-numeric: tabular-nums;
+  white-space: nowrap;
+}
+
+.finops-detail-segment,
+.finops-detail-limit {
+  margin: 0;
+  font-size: 12px;
+  color: #8ea0bb;
+}
+
+.finops-detail-observations h3 {
+  margin: 0 0 8px;
+  font-size: 13px;
+  font-weight: 600;
+  color: #e8ecfa;
+}
+
+.finops-detail-obs {
+  width: 100%;
+  border-collapse: collapse;
+  font-size: 12px;
+}
+
+.finops-detail-obs th,
+.finops-detail-obs td {
+  padding: 7px 8px;
+  border-top: 1px solid #243044;
+  white-space: nowrap;
+}
+
+.finops-detail-obs th:nth-child(n + 2),
+.finops-detail-obs td:nth-child(n + 2) {
+  text-align: right;
+  font-variant-numeric: tabular-nums;
+}
+
+.finops-detail-obs th {
+  color: #8ea0bb;
+  font-weight: 500;
+}
+
 @media (max-width: 960px) {
-  .finops-1306-kpis {
+  .finops-1306-kpis,
+  .finops-1306-kpis.finops-detail-kpis {
     grid-template-columns: repeat(2, minmax(0, 1fr));
   }
+  .finops-detail-timeline {
+    grid-template-columns: 1.2rem 6.4rem minmax(6rem, 1.5fr) minmax(7rem, 1fr) 5.2rem 6.6rem;
+    column-gap: 10px;
+  }
   .finops-1306-charts {
     grid-template-columns: 1fr;
   }
@@ -590,4 +808,36 @@ button.finops-1306-link {
   .finops-1306-kpi-value {
     font-size: 22px;
   }
+  .finops-detail-timeline,
+  .finops-detail-timeline-head,
+  .finops-detail-timeline-group,
+  .finops-detail-timeline-row {
+    display: block;
+  }
+  .finops-detail-timeline-head {
+    display: none;
+  }
+  .finops-detail-timeline-row {
+    display: grid;
+    grid-template-columns: 1.2rem minmax(0, 1fr) auto;
+    grid-template-areas:
+      "chev date cost"
+      "chev activity cost"
+      "chev resource tokens";
+    row-gap: 4px;
+  }
+  .finops-detail-chevron { grid-area: chev; align-self: center; }
+  .finops-detail-timeline-at { grid-area: date; }
+  .finops-detail-timeline-op { grid-area: activity; }
+  .finops-detail-timeline-resource { grid-area: resource; }
+  .finops-detail-timeline-row > :nth-child(5) { grid-area: tokens; }
+  .finops-detail-timeline-row > :nth-child(6) { grid-area: cost; align-self: start; }
+  .finops-detail-inspect-top,
+  .finops-detail-token-metrics {
+    grid-template-columns: 1fr;
+  }
+  .finops-detail-obs {
+    display: block;
+    overflow-x: auto;
+  }
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts b/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
new file mode 100644
index 000000000..79844e9d1
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
@@ -0,0 +1,54 @@
+const REQUESTED = /\s*\(demandé\)\s*$/i;
+
+function splitProvenance(label: string): { name: string; requested: boolean } {
+  return {
+    requested: REQUESTED.test(label),
+    name: label.replace(REQUESTED, "").trim(),
+  };
+}
+
+function capitalizeWord(value: string): string {
+  if (!value) return value;
+  return value.charAt(0).toLocaleUpperCase("fr-FR") + value.slice(1);
+}
+
+/**
+ * One provenance mark when the model and the effort share it.
+ * A requested resource is never shown as applied.
+ */
+export function presentResourceEffort(
+  resources: Array<string | null | undefined>,
+  efforts: Array<string | null | undefined>,
+): string {
+  const resourceParts = [...new Set(resources.filter((value): value is string => Boolean(value)))].map(splitProvenance);
+  const effortParts = [...new Set(efforts.filter((value): value is string => Boolean(value)))].map(splitProvenance);
+  if (resourceParts.length === 0 && effortParts.length === 0) return "Ressource non identifiée";
+
+  const parts = [...resourceParts, ...effortParts];
+  const allRequested = parts.every((part) => part.requested);
+  const noneRequested = parts.every((part) => !part.requested);
+  const resourceText = resourceParts.map((part) => part.name).join(" · ");
+  const effortText = effortParts.map((part) => capitalizeWord(part.name)).join(" · ");
+  const body = [resourceText, effortText].filter(Boolean).join(" · ");
+
+  if (allRequested) return `${body} (demandés)`;
+  if (noneRequested) return body;
+
+  const resourceShown = resourceParts
+    .map((part) => (part.requested ? `${part.name} (demandé)` : part.name))
+    .join(" · ");
+  const effortShown = effortParts
+    .map((part) => {
+      const name = capitalizeWord(part.name);
+      return part.requested ? `${name} (demandé)` : name;
+    })
+    .join(" · ");
+  return [resourceShown, effortShown].filter(Boolean).join(" · ");
+}
+
+export function estimationCoverageLine(kind: string): string {
+  if (kind === "known") return "Estimation connue";
+  if (kind === "partial") return "Estimation partielle";
+  if (kind === "unknown") return "Estimation inconnue";
+  return "Estimation non observée";
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
new file mode 100644
index 000000000..3a86a46ae
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
@@ -0,0 +1,34 @@
+import { describe, expect, it } from "vitest";
+import {
+  estimationCoverageLine,
+  presentResourceEffort,
+} from "../../src/components/finops/finops-detail-presentation";
+
+describe("presentResourceEffort", () => {
+  it("mentions a shared requested provenance once", () => {
+    expect(presentResourceEffort(["Luna (demandé)"], ["moyen (demandé)"])).toBe(
+      "Luna · Moyen (demandés)",
+    );
+  });
+
+  it("keeps a requested effort distinct from an applied model", () => {
+    expect(presentResourceEffort(["Luna"], ["moyen (demandé)"])).toBe("Luna · Moyen (demandé)");
+  });
+
+  it("keeps a requested model distinct from an applied effort", () => {
+    expect(presentResourceEffort(["Terra (demandé)"], ["élevé"])).toBe("Terra (demandé) · Élevé");
+  });
+
+  it("lists several resources without inventing a single representative", () => {
+    expect(presentResourceEffort(["Luna (demandé)", "Terra (demandé)"], ["moyen (demandé)"])).toBe(
+      "Luna · Terra · Moyen (demandés)",
+    );
+  });
+});
+
+describe("estimationCoverageLine", () => {
+  it("names partial coverage as a subtitle, not a status column", () => {
+    expect(estimationCoverageLine("partial")).toBe("Estimation partielle");
+    expect(estimationCoverageLine("unknown")).toBe("Estimation inconnue");
+  });
+});
```

## Verdict

FINOPS INSPECTION UX FINISHING DELIVERED ON DEV — READY FOR INDEPENDENT REVIEW AND MORRIS VISUAL ACCEPTANCE.

Non prononcé : réception Morris, TRA-01 CLOSED, qualification intégrée, ML5 CLOSED, R5 CLOSED, R6, N08, ADOPTED, STABLE.

ChatGPT lit ce handoff, le commit 727e6f781, les cinq captures et l'export, puis juge la composition visuelle du détail.
