# Review Pack FULL — TRA-01 — finition Consommation et coûts

Date: 15/12/2026
Verdict: FINOPS FINISHING CANDIDATE DELIVERED ON DEV — READY WITH RESERVES FOR INDEPENDENT REVIEW AND MORRIS VISUAL ACCEPTANCE

B1 OPEN. B2 OPEN. TRA-01 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. N08 NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

La réception Morris n'est pas prononcée. TRA-01 n'est pas clos.

## Instruction

Consulter ce handoff, la branche feat/next-observability-finops au HEAD `0b326aea6fd1c9a932fbec57ec25ec0522003fe5`, et le JSON `projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/preuves/dev-finops.json`. Le runtime servi est le commit de code `97d54d71876c966229075d8dee0e12822eaf060c`, pas le commit documentaire qui suit.

## Git

Base `32a54019c8840b3f16410762e4a72ecdab540c57`. Main `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
Code servi `97d54d718`. Arbre web `9b267794511e2025e4ad13da1a1e59ffd0a4eb2e`.
HEAD distant `0b326aea6`. Son arbre web est identique : le commit de preuves ne change pas le bundle.
BUILD_ID `B5bHyH13uNaWg3Y-e0IId`. DEV http://127.0.0.1:3100, schéma 033, pid 67722.
Push fast-forward. Aucune PR, aucun merge.

## ENV-01

RECETTE toujours en écoute sur le port 3200, source `31c98231`, build `3gfTFBfm5MbMCKmnkIlks`, schéma 032. Aucune migration. Aucun appel fournisseur. Drapeaux de dictée inchangés dans la configuration DEV. Retour arrière documenté vers le build `NRDwm8L8woC0uRTDKcdQa`.

## Comportement livré

SYN-01. Les sous-titres de synthèse traduisent les limites. Les codes bruts ne sont plus affichés.
SYN-02. La couverture dit 709/709 requêtes recensées, aucune estimation entièrement connue, et que le recensement n'est pas exhaustif. 0 % n'est pas présenté comme une absence de coût.
SYN-03. Abouti si le travail est complet, ou ouvert avec une suffisance et une production attestées. RUNNING est En cours. OPEN sans preuve est Non déterminé. SUSPENDU est Interrompu. INSUFFICIENT est Partiellement abouti. Le cycle de vie du travail n'est pas modifié.
SYN-04. L'encart Comparaison des coûts n'est plus rendu. Le calcul et le DTO restent.
SYN-05 et SYN-06. Un graphique, trois métriques, axe à zéro, pas de plancher à 1 $. Une journée sans mesure n'est pas un zéro de dépense. Les travaux du graphique sont des identifiants de travail distincts, pas des requêtes.
SYN-07 et SYN-08. Répartition par ressource, libellé demandé conservé, montants faibles visibles, colonne élargie.
SYN-09. Le tableau s'appelle Activité récente. Le titre complet est dans la cellule. Les services non rattachés ont un libellé de service.

DET-01 et DET-02. Entrée et sortie sont des indicateurs séparés. Le cache est indiqué comme inclus dans l'entrée.
DET-03. Les opérations connues ont un libellé français. Une opération inconnue devient « Opération non cataloguée ».
DET-04. Le segment affiche le libellé métier, la ressource, l'effort, les tokens et le coût.
DET-05. La chronologie regroupe uniquement les lignes qui partagent un generationId. Sans cet identifiant, la ligne reste seule et le détail dit que la corrélation n'est pas attestée. Le dépliage est indépendant.
DET-06. Les agrégats sans travail portent un titre de service, pas un objectif inventé.

REC-04 à REC-07 sont couverts par ces points. FIN-01/04 : le catalogue n'est pas recalculé ni inventé. FIN-05 : la référence n'a pas d'exit individuel dans le checkpoint ; elle reste ouverte, non close. QUAL-TYPECHECK : 114 erreurs préexistantes hors de ce delta. Le delta FinOps est propre.

## Preuves

Tests unitaires FinOps du delta : 32 PASS après correction des oracles de libellé et de sous-texte. Le typecheck global reste à 114 erreurs hors delta. Lint des fichiers touchés : aucune erreur.
Navigateur authentifié sur le DEV servi : synthèse sans comparaison, trois métriques, répartition lisible, coût 0,2342 $ visible, détail avec entrée/sortie, chronologie dépliée, retour conservant `period=30`.

## Export

Chemin Git ci-dessus. Commit `0b326aea6`. Blob `ea12c347c3177a1746900411e97537990a8f17bd`. SHA-256 `95561a02e8fe9d447be67c0e6bcae6f36cde34cd8221c954102c5d1ad22465c8`. Taille 3 662 123 octets.
Lecture seule. 2 068 observations, 965 additives, 288 travaux, 380 tours, 244 projets. Le projet réel `proj_597aaef0-c38d-49f1-9dbd-46687af9cd31` est exclu. Les corps de messages et les payloads d'état ne sont pas exportés. Les montants restent les numériques PostgreSQL.

## Réserves

Le 0 % de complétude reste le fait : aucune estimation n'est entièrement connue sur les 709 requêtes recensées. B2 OPEN. La revue visuelle Morris et la revue indépendante ne sont pas faites. FIN-05 non close.

## Diff du code servi

Intervalle `32a54019c8840b3f16410762e4a72ecdab540c57..97d54d71876c966229075d8dee0e12822eaf060c`. 7 fichiers, +634 / −244. Espaces de fin retirés.

```
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
index 92ec8eab4..f58898716 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
@@ -2,35 +2,22 @@

 import Link from "next/link";
 import { useCallback, useEffect, useMemo, useRef, useState } from "react";
-import type {
-  FinOpsProviderReconciliationDto,
-  FinOpsSummaryDto,
-  FinOpsWorkListItem,
-} from "@/domains/finops/usage-read-service";
+import type { FinOpsSummaryDto, FinOpsWorkListItem } from "@/domains/finops/usage-read-service";
 import {
   FINOPS_PERIOD_OPTIONS,
   finOpsDailyChartScaleMax,
   finOpsDailyChartYTicks,
   finOpsDailyXAxisLabels,
-  formatModelBreakdownCost,
+  finOpsMeasureCoverageSubtext,
+  finOpsResourceLabel,
+  formatIntegerFr,
   formatMeasuredPercent,
   formatMeasuredTokens,
   formatMeasuredUsd,
-  formatIntegerFr,
+  formatModelBreakdownCost,
+  formatTokenCountFr,
   formatUsdAxisFr,
-  displayModelShort,
-  finOpsMeasureCoverageSubtext,
 } from "@/domains/finops/usage-projection";
-import {
-  costComparabilityBadgeClass,
-  costComparabilityLabel,
-  costFreshnessLabel,
-  formatCompareWindowUtc,
-  formatDeltaDisplay,
-  formatProviderCostDisplay,
-  formatStudioEstimateDisplay,
-  pilotCostComparisonMessages,
-} from "@/domains/finops/finops-cost-comparison-labels";
 import "./finops-consumption.css";

 type FilterOptions = {
@@ -43,15 +30,36 @@ type SummaryResponse = {
   filterOptions: FilterOptions;
 };

+const LIMIT_LABELS: Record<string, string> = {
+  OVERLAP_UNRESOLVED: "chevauchement non résolu",
+  PROVIDER_USAGE_UNAVAILABLE: "usage fournisseur non disponible",
+  EMISSION_COLLECTION_INCOMPLETE: "recensement incomplet",
+  USAGE_UNCERTAIN: "usage incertain",
+  PER_REQUEST_USAGE_UNAVAILABLE: "usage par requête non disponible",
+  PER_REQUEST_USAGE_INCOMPLETE: "usage par requête incomplet",
+  REQUEST_COUNT_UNKNOWN: "nombre de requêtes inconnu",
+};
+
+function humanNote(note: string | null | undefined, fallback: string): string {
+  if (!note) return fallback;
+  let text = note;
+  for (const [code, label] of Object.entries(LIMIT_LABELS)) {
+    text = text.split(code).join(label);
+  }
+  return text;
+}
+
 function kpiSubCost(metric: FinOpsSummaryDto["kpis"]["estimatedCostUsd"]): string {
-  if (metric.kind === "unknown") return "Estimation Studio indisponible";
-  if (metric.kind === "partial") return metric.note ?? "Estimation Studio partielle";
+  if (metric.kind === "unknown") return humanNote(metric.reason, "Estimation Studio indisponible");
+  if (metric.kind === "partial") return humanNote(metric.note, "Estimation Studio partielle");
+  if (metric.kind === "known" && metric.value === 0) return "Coût estimé nul";
   return "USD · estimation Studio";
 }

 function kpiSubTokens(metric: FinOpsSummaryDto["kpis"]["totalTokens"]): string {
-  if (metric.kind === "partial") return metric.note ?? "Mesure partielle";
-  return "Entrée + sortie · cache inclus";
+  if (metric.kind === "partial") return humanNote(metric.note, "Mesure partielle");
+  if (metric.kind === "unknown") return humanNote(metric.reason, "Mesure indisponible");
+  return "Entrée + sortie · cache inclus dans l'entrée";
 }

 function kpiSubCompleted(
@@ -91,6 +99,7 @@ export function FinOpsConsumptionPanel() {
   const [summary, setSummary] = useState<FinOpsSummaryDto | null>(null);
   const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
   const [works, setWorks] = useState<FinOpsWorkListItem[]>([]);
+  const [chartMetric, setChartMetric] = useState<"cost" | "tokens" | "works">("cost");
   const requestSeq = useRef(0);

   const query = useMemo(() => {
@@ -145,14 +154,19 @@ export function FinOpsConsumptionPanel() {
     void refresh();
   }, [refresh]);

-  const dailyScaleMax = summary
-    ? finOpsDailyChartScaleMax(summary.dailyCosts.map((d) => d.costUsd))
-    : 1;
+  const chartValues = summary
+    ? chartMetric === "tokens"
+      ? summary.dailyTokens.map((day) => day.tokens)
+      : chartMetric === "works"
+        ? summary.dailyWorks.map((day) => (day.hasData ? day.works : null))
+        : summary.dailyCosts.map((day) => day.costUsd)
+    : [];
+  const dailyScaleMax = finOpsDailyChartScaleMax(chartValues);
   const dailyYTicks = finOpsDailyChartYTicks(dailyScaleMax);
   const dailyChartTop = dailyYTicks[0] ?? dailyScaleMax;
   const dailyXLabels = finOpsDailyXAxisLabels(summary?.periodDays ?? Number(period));
   const maxModel =
-    summary?.modelBreakdown.reduce((m, d) => Math.max(m, d.costUsd ?? 0), 0) ?? 1;
+    summary?.modelBreakdown.reduce((max, row) => Math.max(max, row.costUsd ?? 0), 0) ?? 0;

   const completedMetric = summary?.kpis.completedWorks;
   const completedDisplay =
@@ -215,7 +229,7 @@ export function FinOpsConsumptionPanel() {
             <option value="">Tous les modèles</option>
             {(filterOptions?.models ?? []).map((m) => (
               <option key={m} value={m}>
-                {displayModelShort(m) ?? m}
+                {finOpsResourceLabel(m)}
               </option>
             ))}
           </select>
@@ -293,42 +307,74 @@ export function FinOpsConsumptionPanel() {
               </article>
             </div>

-            <CostComparisonBanner recon={summary.providerReconciliation} />
-
             <div className="finops-1306-charts">
               <section className="finops-1306-panel finops-1306-daily-panel">
                 <div className="finops-1306-panel-head">
-                  <h2>Évolution des dépenses</h2>
-                  <span className="finops-1306-chart-meta">
-                    USD · {summary.periodDays} jours
-                  </span>
+                  <h2>Évolution de l&apos;activité</h2>
+                  <span className="finops-1306-chart-meta">{summary.periodDays} jours</span>
+                </div>
+                <div className="finops-1306-metric-switch" role="tablist" aria-label="Métrique du graphique">
+                  {(
+                    [
+                      ["cost", "Dépenses estimées"],
+                      ["tokens", "Tokens consommés"],
+                      ["works", "Travaux cognitifs"],
+                    ] as const
+                  ).map(([id, label]) => (
+                    <button
+                      key={id}
+                      type="button"
+                      role="tab"
+                      aria-selected={chartMetric === id}
+                      className={chartMetric === id ? "is-selected" : ""}
+                      onClick={() => setChartMetric(id)}
+                    >
+                      {label}
+                    </button>
+                  ))}
                 </div>
-                <div className="finops-1306-daily-chart" data-testid="finops-daily-chart">
+                <div className="finops-1306-daily-chart" data-testid="finops-daily-chart" data-metric={chartMetric}>
                   <ul className="finops-1306-chart-y" aria-hidden>
                     {dailyYTicks.map((tick) => (
-                      <li key={tick}>{formatUsdAxisFr(tick)}</li>
+                      <li key={tick}>
+                        {chartMetric === "cost"
+                          ? formatUsdAxisFr(tick)
+                          : formatIntegerFr(tick)}
+                      </li>
                     ))}
                   </ul>
                   <div className="finops-1306-bars">
-                    {summary.dailyCosts.map((d) => {
+                    {(chartMetric === "tokens"
+                      ? summary.dailyTokens
+                      : chartMetric === "works"
+                        ? summary.dailyWorks
+                        : summary.dailyCosts
+                    ).map((day) => {
+                      const value =
+                        "costUsd" in day ? day.costUsd : "tokens" in day ? day.tokens : day.works;
+                      const unknown = chartMetric === "cost" && day.hasData && value == null;
                       const h =
-                        d.costUsd != null && dailyChartTop > 0
-                          ? Math.max(4, Math.round((d.costUsd / dailyChartTop) * 130))
-                          : d.hasData
+                        value != null && dailyChartTop > 0
+                          ? Math.max(value > 0 ? 4 : 2, Math.round((value / dailyChartTop) * 130))
+                          : unknown
                             ? 4
                             : 2;
-                      const title =
-                        d.costUsd != null
-                          ? `${d.day} · ${formatMeasuredUsd({ kind: "known", value: d.costUsd })}`
-                          : d.hasData
-                            ? `${d.day} · coût inconnu`
-                            : d.day;
+                      const exact =
+                        value == null
+                          ? unknown
+                            ? "coût inconnu"
+                            : "aucune mesure"
+                          : chartMetric === "cost"
+                            ? formatMeasuredUsd({ kind: "known", value })
+                            : chartMetric === "tokens"
+                              ? formatTokenCountFr(value)
+                              : `${formatIntegerFr(value)} travaux`;
                       return (
                         <div
-                          key={d.day}
-                          className={`finops-1306-bar ${d.costUsd == null ? "is-unknown" : ""} ${!d.hasData ? "is-empty" : ""}`}
+                          key={day.day}
+                          className={`finops-1306-bar ${unknown ? "is-unknown" : ""} ${!day.hasData ? "is-empty" : ""}`}
                           style={{ height: `${h}px` }}
-                          title={title}
+                          title={`${day.day} · ${exact}`}
                         />
                       );
                     })}
@@ -340,12 +386,13 @@ export function FinOpsConsumptionPanel() {
                 </div>
               </section>
               <section className="finops-1306-panel">
-                <h2>Répartition par modèle</h2>
+                <h2>Répartition par ressource</h2>
+                <p className="finops-1306-kpi-sub">USD estimés. Une barre absente n&apos;est pas un coût nul.</p>
                 {summary.modelBreakdown.length === 0 ? (
-                  <p className="muted text-sm m-0">Aucune ventilation par modèle.</p>
+                  <p className="muted text-sm m-0">Aucune ventilation par ressource.</p>
                 ) : (
                   summary.modelBreakdown.map((row) => {
-                    const label = displayModelShort(row.model) ?? row.model;
+                    const label = finOpsResourceLabel(row.model);
                     const width =
                       row.costUsd != null && maxModel > 0
                         ? `${Math.round((row.costUsd / maxModel) * 100)}%`
@@ -372,83 +419,10 @@ export function FinOpsConsumptionPanel() {
   );
 }

-function CostComparisonBanner({
-  recon,
-}: {
-  recon: FinOpsProviderReconciliationDto;
-}) {
-  const studio = formatStudioEstimateDisplay(
-    recon.studioEstimatedUsd,
-    recon.studioEstimationKind,
-  );
-  const provider = formatProviderCostDisplay(recon);
-  const delta = formatDeltaDisplay(recon);
-  const messages = pilotCostComparisonMessages(recon.limits);
-  const period = formatCompareWindowUtc(
-    recon.compareWindowStartUtc,
-    recon.compareWindowEndUtc,
-  );
-  const freshness = costFreshnessLabel(recon.freshness.status);
-  const badge = costComparabilityLabel(recon.comparability);
-  const badgeClass = costComparabilityBadgeClass(recon.comparability);
-
-  return (
-    <aside
-      className="finops-1306-compare"
-      data-testid="finops-cost-comparison"
-      data-comparability={recon.comparability}
-      aria-label="Comparaison des coûts"
-    >
-      <p className="finops-1306-compare-title">Comparaison des coûts</p>
-      <div className="finops-1306-compare-grid">
-        <div className="finops-1306-compare-cell" data-testid="finops-compare-studio">
-          <p className="finops-1306-compare-label">Estimation Studio</p>
-          <p className="finops-1306-compare-value">{studio.value}</p>
-          <p className="finops-1306-compare-hint">{studio.hint}</p>
-        </div>
-        <div className="finops-1306-compare-cell" data-testid="finops-compare-provider">
-          <p className="finops-1306-compare-label">Coût fournisseur</p>
-          <p className="finops-1306-compare-value">{provider.value}</p>
-          <p className="finops-1306-compare-hint">{provider.hint}</p>
-        </div>
-        <div className="finops-1306-compare-cell" data-testid="finops-compare-period">
-          <p className="finops-1306-compare-label">Période de comparaison</p>
-          <p className="finops-1306-compare-value finops-1306-compare-value-sm">{period}</p>
-          <p className="finops-1306-compare-hint">UTC</p>
-        </div>
-        <div className="finops-1306-compare-cell" data-testid="finops-compare-status">
-          <p className="finops-1306-compare-label">Comparabilité</p>
-          <p className="finops-1306-compare-value">
-            <span className={`finops-1306-compare-badge ${badgeClass}`}>{badge}</span>
-          </p>
-          <p className="finops-1306-compare-hint">
-            Fraîcheur : {freshness}
-            {recon.freshness.snapshotCount > 0
-              ? ` · ${recon.freshness.snapshotCount} collecte${recon.freshness.snapshotCount > 1 ? "s" : ""}`
-              : ""}
-          </p>
-        </div>
-      </div>
-      {delta ? (
-        <p className="finops-1306-compare-delta" data-testid="finops-compare-delta">
-          {delta}
-        </p>
-      ) : null}
-      {messages.length > 0 ? (
-        <ul className="finops-1306-compare-messages" data-testid="finops-compare-messages">
-          {messages.map((m) => (
-            <li key={m}>{m}</li>
-          ))}
-        </ul>
-      ) : null}
-    </aside>
-  );
-}
-
 function WorksTable({ works, query }: { works: FinOpsWorkListItem[]; query: string }) {
   return (
     <div className="finops-1306-table-wrap" data-testid="finops-works-table">
-      <h2 className="finops-1306-table-title">Travaux récents</h2>
+      <h2 className="finops-1306-table-title">Activité récente</h2>
       {works.length === 0 ? (
         <p className="finops-1306-state" data-testid="finops-works-empty">
           Aucun travail cognitif lié sur la période.
@@ -469,7 +443,7 @@ function WorksTable({ works, query }: { works: FinOpsWorkListItem[]; query: stri
           <tbody>
             {works.map((w) => (
               <tr key={w.cognitiveWorkId} data-testid={`finops-work-row-${w.cognitiveWorkId}`}>
-                <td>{w.title}</td>
+                <td title={w.title}>{w.title}</td>
                 <td>{w.projectName ?? "—"}</td>
                 <td>{w.modelsLabel}</td>
                 <td>{cellTokens(w.tokens)}</td>
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index af31d8583..018ce564e 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -4,12 +4,14 @@ import Link from "next/link";
 import { useSearchParams } from "next/navigation";
 import { useCallback, useEffect, useState } from "react";
 import type { FinOpsWorkDetailDto } from "@/domains/finops/usage-read-service";
+import type { FinOpsTimelineEvent } from "@/domains/finops/usage-projection";
 import {
   finOpsOperationLabel,
-  finOpsShortModelLabel,
+  finOpsResourceLabel,
   formatIntegerFr,
   formatMeasuredTokens,
   formatMeasuredUsd,
+  groupFinOpsTimeline,
   mapCostCoverageLabel,
 } from "@/domains/finops/usage-projection";
 import "./finops-consumption.css";
@@ -124,13 +126,21 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
                 <p className="finops-1306-kpi-sub">{detail.measures.coverageLabel}</p>
               </article>
               <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Tokens cumulés</p>
+                <p className="finops-1306-kpi-label">Tokens en entrée</p>
                 <p className="finops-1306-kpi-value">
-                  {formatMeasuredTokens(detail.kpis.totalTokens)}
+                  {formatMeasuredTokens(detail.measures.inputTokens)}
                 </p>
                 <p className="finops-1306-kpi-sub">
-                  Entrée {formatMeasuredTokens(detail.measures.inputTokens)} · sortie{" "}
-                  {formatMeasuredTokens(detail.measures.outputTokens)} · entrée maximale observée{" "}
+                  Cache {formatMeasuredTokens(detail.measures.cachedInputTokens)} · inclus dans l&apos;entrée
+                </p>
+              </article>
+              <article className="finops-1306-kpi">
+                <p className="finops-1306-kpi-label">Tokens en sortie</p>
+                <p className="finops-1306-kpi-value">
+                  {formatMeasuredTokens(detail.measures.outputTokens)}
+                </p>
+                <p className="finops-1306-kpi-sub">
+                  Cumul {formatMeasuredTokens(detail.kpis.totalTokens)} · entrée maximale{" "}
                   {formatMeasuredTokens(detail.measures.maxRequestInputTokens)}
                 </p>
               </article>
@@ -173,7 +183,7 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
                       </span>
                       <span>{s.label}</span>
                       <span>
-                        {finOpsShortModelLabel(s.model) ?? "—"}
+                        {finOpsResourceLabel(s.model)}
                         {s.effort ? ` · ${s.effort}` : ""}
                       </span>
                       <span>{formatMeasuredTokens(s.tokens)}</span>
@@ -194,24 +204,7 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
               {timelineChrono.length === 0 ? (
                 <p className="finops-1306-state">Aucune observation datée pour ce travail.</p>
               ) : (
-                <div className="finops-1306-timeline">
-                  {timelineChrono.map((ev) => (
-                    <div
-                      key={ev.id}
-                      className="finops-1306-timeline-row"
-                      data-testid={`finops-timeline-${ev.id}`}
-                    >
-                      <span className="finops-1306-timeline-at">{formatTimelineAt(ev.at)}</span>
-                      <span className="finops-1306-timeline-op">
-                        {finOpsOperationLabel(ev.operation)}
-                      </span>
-                      <span>{finOpsShortModelLabel(ev.model) ?? "—"}</span>
-                      <span className="finops-1306-timeline-coverage">
-                        {mapCostCoverageLabel(ev.costCoverage)}
-                      </span>
-                    </div>
-                  ))}
-                </div>
+                <FinOpsTimeline events={timelineChrono} formatAt={formatTimelineAt} />
               )}
             </section>
           </>
@@ -219,4 +212,70 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
       </div>
     </div>
   );
+}
+
+function FinOpsTimeline(props: {
+  events: FinOpsTimelineEvent[];
+  formatAt: (iso: string) => string;
+}) {
+  const [open, setOpen] = useState<Record<string, boolean>>({});
+  const groups = groupFinOpsTimeline(props.events);
+  return (
+    <div className="finops-1306-timeline">
+      {groups.map((group) => {
+        const first = group.events[0]!;
+        const operation = new Set(group.events.map((event) => event.operation ?? "")).size === 1
+          ? finOpsOperationLabel(first.operation)
+          : "Plusieurs opérations";
+        const requests = group.events.reduce((sum, event) => sum + (event.providerRequests ?? 0), 0);
+        const costValues = group.events.map((event) => event.estimatedCostUsd);
+        const costKnown = costValues.every((value) => value != null);
+        const cost = costKnown
+          ? costValues.reduce((sum, value) => sum + (value ?? 0), 0)
+          : null;
+        const coverage = group.events.some((event) => event.costCoverage === "UNKNOWN")
+          ? "UNKNOWN"
+          : group.events.some((event) => event.costCoverage === "PARTIAL")
+            ? "PARTIAL"
+            : "KNOWN";
+        const expanded = open[group.key] === true;
+        return (
+          <div key={group.key} className="finops-1306-timeline-group" data-testid={`finops-timeline-${group.key}`}>
+            <button
+              type="button"
+              className="finops-1306-timeline-row"
+              aria-expanded={expanded}
+              onClick={() => setOpen((current) => ({ ...current, [group.key]: !current[group.key] }))}
+            >
+              <span className="finops-1306-timeline-at">{props.formatAt(first.at)}</span>
+              <span className="finops-1306-timeline-op">{operation}</span>
+              <span>{finOpsResourceLabel(first.model)}</span>
+              <span>{first.effort ?? "—"}</span>
+              <span>{formatIntegerFr(requests)} req.</span>
+              <span>{cost == null ? "Inconnu" : formatMeasuredUsd({ kind: coverage === "PARTIAL" ? "partial" : "known", value: cost })}</span>
+              <span className="finops-1306-timeline-coverage">{mapCostCoverageLabel(coverage)}</span>
+            </button>
+            {expanded ? (
+              <ul className="finops-1306-timeline-detail">
+                {group.events.map((event) => (
+                  <li key={event.id}>
+                    <span>{finOpsOperationLabel(event.operation)}</span>
+                    <span>Entrée {event.inputTokens ?? "—"}</span>
+                    <span>Sortie {event.outputTokens ?? "—"}</span>
+                    <span>Cache {event.cachedInputTokens ?? "—"}</span>
+                    <span>
+                      {event.estimatedCostUsd == null
+                        ? "Inconnu"
+                        : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
+                    </span>
+                    {!group.correlated ? <span>Corrélation de génération non attestée</span> : null}
+                  </li>
+                ))}
+              </ul>
+            ) : null}
+          </div>
+        );
+      })}
+    </div>
+  );
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
index 6d2f5e9c0..7dba5c9c7 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
@@ -302,15 +302,47 @@
   background: #4a5270;
 }

+.finops-1306-metric-switch {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 8px;
+  margin: 0 0 12px;
+}
+
+.finops-1306-metric-switch button {
+  border: 1px solid #2b3850;
+  background: transparent;
+  color: #c5d0e2;
+  border-radius: 999px;
+  padding: 4px 10px;
+  font-size: 12px;
+  cursor: pointer;
+}
+
+.finops-1306-metric-switch button.is-selected {
+  background: #243056;
+  color: #fff;
+}
+
 .finops-1306-model-row {
   display: grid;
-  grid-template-columns: 52px 1fr auto;
+  grid-template-columns: minmax(7.5rem, 1.4fr) minmax(4rem, 1fr) auto;
   align-items: center;
   gap: 10px;
   margin-bottom: 10px;
   font-size: 13px;
 }

+.finops-1306-model-row > span:first-child {
+  min-width: 0;
+  overflow-wrap: anywhere;
+}
+
+.finops-1306-model-row > span:last-child {
+  text-align: right;
+  font-variant-numeric: tabular-nums;
+}
+
 .finops-1306-model-bar {
   height: 8px;
   background: #1b2232;
@@ -436,14 +468,35 @@ button.finops-1306-link {

 .finops-1306-timeline-row {
   display: grid;
-  grid-template-columns: 7rem 1fr 5rem 5rem;
+  grid-template-columns: 7rem minmax(8rem, 1.4fr) minmax(5rem, 0.8fr) 5rem 4rem auto 5rem;
   gap: 10px;
   align-items: center;
+  width: 100%;
   padding: 8px 12px;
   border: 1px solid #1f2738;
   border-radius: 8px;
+  background: transparent;
   font-size: 12px;
   color: #b8c2d6;
+  text-align: left;
+  cursor: pointer;
+}
+
+.finops-1306-timeline-detail {
+  list-style: none;
+  margin: 0;
+  padding: 8px 12px 4px 1.2rem;
+  display: flex;
+  flex-direction: column;
+  gap: 6px;
+}
+
+.finops-1306-timeline-detail li {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 10px;
+  font-size: 12px;
+  color: #9aabc4;
 }

 .finops-1306-timeline-at {
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index d39c994db..3e6f29bd2 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -195,10 +195,92 @@ export function finOpsOperationLabel(operation: string | null | undefined): stri
     case "":
       return "Observation fournisseur";
     default:
-      return operation!.trim();
+      return "Opération non cataloguée";
   }
 }

+const EFFORT_WORDS: Record<string, string> = {
+  none: "aucun",
+  low: "faible",
+  medium: "moyen",
+  high: "élevé",
+  xhigh: "très élevé",
+  max: "maximal",
+};
+
+export function finOpsEffortLabel(effort: string | null | undefined): string | null {
+  const raw = (effort || "").trim();
+  if (!raw) return null;
+  const key = raw.toLowerCase().replace(/ \(demandé\)$/i, "");
+  const word = EFFORT_WORDS[key];
+  if (!word) return raw;
+  return /\(demandé\)/i.test(raw) ? `${word} (demandé)` : word;
+}
+
+export type CognitiveResultFacts = {
+  workStatus?: string | null;
+  sufficiency?: string | null;
+  productionStatus?: string | null;
+  interruptCause?: string | null;
+};
+
+export type CognitiveResultLabel =
+  | "Abouti"
+  | "Partiellement abouti"
+  | "En cours"
+  | "Non abouti"
+  | "Interrompu"
+  | "Non déterminé";
+
+function readJsonObject(raw: string | null | undefined): Record<string, unknown> {
+  if (!raw) return {};
+  try {
+    const parsed = JSON.parse(raw) as unknown;
+    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
+    return parsed as Record<string, unknown>;
+  } catch {
+    return {};
+  }
+}
+
+export function cognitiveFactsFromWork(input: {
+  status?: string | null;
+  stateJson?: string | null;
+  productionJson?: string | null;
+  interruptCause?: string | null;
+}): CognitiveResultFacts {
+  const state = readJsonObject(input.stateJson);
+  const production = readJsonObject(input.productionJson);
+  return {
+    workStatus: input.status,
+    sufficiency: typeof state.sufficiency === "string" ? state.sufficiency : null,
+    productionStatus: typeof production.status === "string" ? production.status : null,
+    interruptCause: input.interruptCause,
+  };
+}
+
+/**
+ * FinOps result of a cognitive intervention.
+ * The work lifecycle stays untouched. An open subject is not an unfinished treatment.
+ */
+export function mapCognitiveResultLabel(facts: CognitiveResultFacts): CognitiveResultLabel {
+  const status = (facts.workStatus ?? "").toUpperCase();
+  const sufficiency = (facts.sufficiency ?? "").toUpperCase();
+  const production = (facts.productionStatus ?? "").toUpperCase();
+  const interrupted = Boolean((facts.interruptCause ?? "").trim()) || status === "SUSPENDED";
+  if (status === "RUNNING") return "En cours";
+  if (interrupted && status !== "COMPLETE") return "Interrompu";
+  if (sufficiency === "INSUFFICIENT") {
+    return production === "FAILED" || status === "FAILED" ? "Non abouti" : "Partiellement abouti";
+  }
+  if (sufficiency === "SUFFICIENT" && (production === "COMPLETE" || status === "COMPLETE" || status === "OPEN")) {
+    return "Abouti";
+  }
+  if (status === "COMPLETE") return "Abouti";
+  if (production === "FAILED" || status === "FAILED") return "Non abouti";
+  return "Non déterminé";
+}
+
 export function finOpsMeasureCoverageSubtext(kpis: {
   totalRequests: number;
   measuredRequests: number;
@@ -213,7 +295,7 @@ export function finOpsMeasureCoverageSubtext(kpis: {
       : "";
   const est = kpis.estimationCompletenessPercent;
   if (est.kind === "partial" && est.value === 0) {
-    return `${observed} · coûts entièrement PARTIAL ou inconnus${census}`;
+    return `${observed} · aucune estimation entièrement connue ; les autres restent partielles ou inconnues${census}`;
   }
   if (est.kind === "known" || est.kind === "partial") {
     return `${observed} · estimation connue ${est.value} %${census}`;
@@ -221,25 +303,27 @@ export function finOpsMeasureCoverageSubtext(kpis: {
   return `${observed}${census}`;
 }

-const OPEN_WORK_STATUSES = new Set(["OPEN", "RUNNING", "SUSPENDED"]);
-
 /**
  * Completed-work count from observations actually linked in the same filter.
  * Unattributed billable rows make the count partial. They do not invent a work.
  */
 export function classifyObservedWorkCounts(input: {
   statuses: string[];
+  results?: CognitiveResultFacts[];
   unattributedBillable: number;
   hasAnyObservation: boolean;
-}): { completed: MeasuredValue<number>; openCount: number } {
-  const openCount = input.statuses.filter((status) =>
-    OPEN_WORK_STATUSES.has(status.toUpperCase()),
-  ).length;
-  const complete = input.statuses.filter((status) => status.toUpperCase() === "COMPLETE").length;
+}): { completed: MeasuredValue<number>; openCount: number; undeterminedCount: number } {
+  const labels = (input.results ?? input.statuses.map((status) => ({ workStatus: status }))).map(
+    mapCognitiveResultLabel,
+  );
+  const openCount = labels.filter((label) => label === "En cours").length;
+  const undeterminedCount = labels.filter((label) => label === "Non déterminé").length;
+  const complete = labels.filter((label) => label === "Abouti").length;
   if (input.unattributedBillable > 0 && input.statuses.length === 0) {
     return {
       completed: { kind: "unknown", reason: "Observations non attribuées" },
       openCount,
+      undeterminedCount,
     };
   }
   if (input.unattributedBillable > 0) {
@@ -247,9 +331,10 @@ export function classifyObservedWorkCounts(input: {
       completed: {
         kind: "partial",
         value: complete,
-        note: `Travaux aboutis observés : ${complete}. En cours : ${openCount}. Observations non attribuées : ${input.unattributedBillable}.`,
+        note: `Travaux aboutis observés : ${complete}. En cours : ${openCount}. Non déterminé : ${undeterminedCount}. Observations non attribuées : ${input.unattributedBillable}.`,
       },
       openCount,
+      undeterminedCount,
     };
   }
   if (input.statuses.length === 0) {
@@ -258,9 +343,10 @@ export function classifyObservedWorkCounts(input: {
         ? { kind: "unknown", reason: "Travaux non liés" }
         : { kind: "empty" },
       openCount,
+      undeterminedCount,
     };
   }
-  return { completed: { kind: "known", value: complete }, openCount };
+  return { completed: { kind: "known", value: complete }, openCount, undeterminedCount };
 }

 /**
@@ -751,9 +837,13 @@ export function computeEstimationCompletenessPercent(
 }

 export function formatUsdFr(value: number): string {
+  if (!Number.isFinite(value)) return "Inconnu";
+  if (value === 0) return "0,00 $";
+  const abs = Math.abs(value);
+  const digits = abs >= 1 ? 2 : abs >= 0.01 ? 4 : 6;
   const s = value.toLocaleString("fr-FR", {
     minimumFractionDigits: 2,
-    maximumFractionDigits: 2,
+    maximumFractionDigits: digits,
   });
   return `${s} $`;
 }
@@ -772,26 +862,31 @@ export function finOpsDailyChartScaleMax(costs: Array<number | null>): number {
   for (const c of costs) {
     if (c != null && Number.isFinite(c) && c > max) max = c;
   }
-  return max > 0 ? max : 1;
+  return max > 0 ? max : 0;
 }

 function finOpsNiceChartTop(max: number): number {
-  if (max <= 1) return 1;
-  if (max <= 3) return 3;
-  if (max <= 6) return 6;
-  if (max <= 10) return 10;
+  if (max <= 0) return 0;
+  if (max > 1 && max <= 3) return 3;
+  if (max > 3 && max <= 6) return 6;
+  if (max > 6 && max <= 10) return 10;
   const mag = 10 ** Math.floor(Math.log10(max));
-  return Math.ceil(max / mag) * mag;
+  const norm = max / mag;
+  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
+  return nice * mag;
 }

-/** Descending USD ticks for a daily spend chart (top → 0). */
+/** Descending ticks for a daily chart (top → 0). The axis starts at zero. */
 export function finOpsDailyChartYTicks(scaleMax: number): number[] {
   const top = finOpsNiceChartTop(scaleMax);
+  if (top <= 0) return [0];
   const steps = top <= 1 ? 2 : 3;
   const step = top / steps;
+  const digits = top < 0.01 ? 6 : top < 1 ? 4 : 3;
+  const factor = 10 ** digits;
   const ticks: number[] = [];
   for (let i = steps; i >= 0; i--) {
-    ticks.push(Math.round(step * i * 1000) / 1000);
+    ticks.push(Math.round(step * i * factor) / factor);
   }
   return ticks;
 }
@@ -876,17 +971,62 @@ export function formatMeasuredPercent(metric: MeasuredValue<number>): string {
   }
 }

-export function mapCognitiveWorkStatusLabel(status: string | null | undefined): string {
-  switch ((status ?? "").toUpperCase()) {
-    case "COMPLETE":
-      return "Abouti";
-    case "OPEN":
-    case "RUNNING":
-    case "SUSPENDED":
-      return "En cours";
-    default:
-      return "Interrompu";
+export function mapCognitiveWorkStatusLabel(
+  status: string | null | undefined,
+  facts?: CognitiveResultFacts,
+): string {
+  return mapCognitiveResultLabel({ workStatus: status, ...facts });
+}
+
+export type FinOpsTimelineEvent = {
+  id: string;
+  at: string;
+  operation: string | null;
+  model: string | null;
+  effort: string | null;
+  status: string;
+  costCoverage: string;
+  generationId: string | null;
+  segmentIndex: number | null;
+  inputTokens: number | null;
+  outputTokens: number | null;
+  cachedInputTokens: number | null;
+  providerRequests: number | null;
+  estimatedCostUsd: number | null;
+};
+
+export function groupFinOpsTimeline(events: FinOpsTimelineEvent[]): Array<{
+  key: string;
+  events: FinOpsTimelineEvent[];
+  correlated: boolean;
+}> {
+  const sorted = [...events].sort((a, b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id));
+  const buckets = new Map<string, FinOpsTimelineEvent[]>();
+  const order: string[] = [];
+  for (const event of sorted) {
+    const key = event.generationId ? `gen:${event.generationId}` : `obs:${event.id}`;
+    if (!buckets.has(key)) {
+      buckets.set(key, []);
+      order.push(key);
+    }
+    buckets.get(key)!.push(event);
   }
+  return order.map((key) => ({
+    key,
+    events: buckets.get(key)!,
+    correlated: key.startsWith("gen:"),
+  }));
+}
+
+export function finOpsResourceLabel(model: string | null | undefined): string {
+  const raw = (model || "").trim();
+  if (!raw) return "Ressource non identifiée";
+  const requested = /\(demandé\)/i.test(raw);
+  const base = raw.replace(/\s*\(demandé\)\s*$/i, "");
+  const short = displayModelShort(base) ?? base;
+  const named =
+    /transcribe/i.test(base) ? "Transcribe" : /embed/i.test(base) ? "Embeddings" : short;
+  return requested ? `${named} (demandé)` : named;
 }

 export function resolvePersonalSettingsActive(
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index d70ac1863..0cdeee599 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -23,15 +23,18 @@ import {
   finOpsConfirmedValueLabel,
   finOpsModelDisplayLabel,
   observationMatchesFinOpsModel,
+  cognitiveFactsFromWork,
+  finOpsEffortLabel,
   finOpsOperationLabel,
   finOpsSliceModelLabel,
   isFinOpsWorkAttributionConflict,
+  mapCognitiveResultLabel,
   sumBillableProviderRequests,
-  mapCognitiveWorkStatusLabel,
   parseFinOpsPeriodDays,
   periodStartDate,
   uniqueModelsLabel,
   type FinOpsPeriodDays,
+  type FinOpsTimelineEvent,
   type MeasuredValue,
 } from "./usage-projection";
 import {
@@ -391,6 +394,8 @@ export type FinOpsSummaryDto = {
     totalRequests: number;
   };
   dailyCosts: Array<{ day: string; costUsd: number | null; hasData: boolean }>;
+  dailyTokens: Array<{ day: string; tokens: number | null; hasData: boolean }>;
+  dailyWorks: Array<{ day: string; works: number; hasData: boolean }>;
   modelBreakdown: Array<{ model: string; costUsd: number | null; coverage: string }>;
   /** Macro-lot 1 — Usage & Costs rapprochement (honest; may be UNAVAILABLE). */
   providerReconciliation: FinOpsProviderReconciliationDto;
@@ -421,6 +426,44 @@ function bucketDailyCosts(rows: ObservationRow[], periodDays: FinOpsPeriodDays):
   return out;
 }

+function dayKeys(periodDays: FinOpsPeriodDays): string[] {
+  const keys: string[] = [];
+  const now = new Date();
+  for (let i = periodDays - 1; i >= 0; i--) {
+    const d = new Date(now);
+    d.setUTCDate(d.getUTCDate() - i);
+    keys.push(d.toISOString().slice(0, 10));
+  }
+  return keys;
+}
+
+function bucketDailySeries(rows: ObservationRow[], periodDays: FinOpsPeriodDays): {
+  tokens: FinOpsSummaryDto["dailyTokens"];
+  works: FinOpsSummaryDto["dailyWorks"];
+} {
+  const byDay = new Map<string, ObservationRow[]>();
+  for (const row of filterBillableFinOpsRows(rows)) {
+    const key = row.createdAt.toISOString().slice(0, 10);
+    const list = byDay.get(key) ?? [];
+    list.push(row);
+    byDay.set(key, list);
+  }
+  const tokens: FinOpsSummaryDto["dailyTokens"] = [];
+  const works: FinOpsSummaryDto["dailyWorks"] = [];
+  for (const key of dayKeys(periodDays)) {
+    const slice = byDay.get(key) ?? [];
+    const agg = aggregateTokenTotal(slice);
+    const workIds = new Set(slice.map((row) => row.cognitiveWorkId).filter((id): id is string => Boolean(id)));
+    tokens.push({
+      day: key,
+      tokens: agg.kind === "known" || agg.kind === "partial" ? agg.value : null,
+      hasData: slice.length > 0,
+    });
+    works.push({ day: key, works: workIds.size, hasData: workIds.size > 0 });
+  }
+  return { tokens, works };
+}
+
 function bucketModelBreakdown(rows: ObservationRow[]): FinOpsSummaryDto["modelBreakdown"] {
   const byModel = new Map<string, ObservationRow[]>();
   for (const r of rows) {
@@ -482,7 +525,13 @@ export async function loadFinOpsSummary(
     workIds.length === 0
       ? []
       : await db
-          .select({ id: cognitiveWorks.id, status: cognitiveWorks.status })
+          .select({
+            id: cognitiveWorks.id,
+            status: cognitiveWorks.status,
+            stateJson: cognitiveWorks.stateJson,
+            productionJson: cognitiveWorks.productionJson,
+            interruptCause: cognitiveWorks.interruptCause,
+          })
           .from(cognitiveWorks)
           .where(
             and(
@@ -492,6 +541,14 @@ export async function loadFinOpsSummary(
           );
   const observedWorks = classifyObservedWorkCounts({
     statuses: linkedWorks.map((work) => work.status),
+    results: linkedWorks.map((work) =>
+      cognitiveFactsFromWork({
+        status: work.status,
+        stateJson: work.stateJson,
+        productionJson: work.productionJson,
+        interruptCause: work.interruptCause,
+      }),
+    ),
     unattributedBillable,
     hasAnyObservation: rows.length > 0,
   });
@@ -528,6 +585,10 @@ export async function loadFinOpsSummary(
       totalRequests,
     },
     dailyCosts: bucketDailyCosts(rows, periodDays),
+    ...(() => {
+      const series = bucketDailySeries(rows, periodDays);
+      return { dailyTokens: series.tokens, dailyWorks: series.works };
+    })(),
     modelBreakdown: bucketModelBreakdown(rows),
     providerReconciliation,
   };
@@ -826,6 +887,9 @@ export async function loadFinOpsWorks(
       objective: cognitiveWorks.objective,
       status: cognitiveWorks.status,
       projectId: cognitiveWorks.projectId,
+      stateJson: cognitiveWorks.stateJson,
+      productionJson: cognitiveWorks.productionJson,
+      interruptCause: cognitiveWorks.interruptCause,
     })
     .from(cognitiveWorks)
     .where(
@@ -862,9 +926,7 @@ export async function loadFinOpsWorks(
     const effectiveProjectId = conflictWorkIds.has(w.id)
       ? null
       : effectiveFinOpsProjectIdForWork(w.projectId, slice);
-    const title =
-      (w.objective?.trim() || "Travail cognitif").slice(0, 120) +
-      ((w.objective?.length ?? 0) > 120 ? "…" : "");
+    const title = w.objective?.trim() || "Travail cognitif";
     return {
       cognitiveWorkId: w.id,
       title,
@@ -882,7 +944,14 @@ export async function loadFinOpsWorks(
       ),
       tokens: aggregateTokenTotal(slice),
       estimatedCostUsd: aggregateEstimatedCost(slice),
-      statusLabel: mapCognitiveWorkStatusLabel(w.status),
+      statusLabel: mapCognitiveResultLabel(
+        cognitiveFactsFromWork({
+          status: w.status,
+          stateJson: w.stateJson,
+          productionJson: w.productionJson,
+          interruptCause: w.interruptCause,
+        }),
+      ),
       lastObservedAt: last.toISOString(),
     };
   });
@@ -899,7 +968,7 @@ export async function loadFinOpsWorks(
     const last = slice[0]?.createdAt ?? new Date();
     items.push({
       cognitiveWorkId: `svc:${encodeURIComponent(operation)}`,
-      title: finOpsOperationLabel(operation === "__sans_operation__" ? "" : operation),
+      title: finOpsAutonomousTitle(operation),
       projectId: input.projectId ?? null,
       projectName: null,
       modelsLabel: uniqueModelsLabel(
@@ -912,9 +981,7 @@ export async function loadFinOpsWorks(
       ),
       tokens: aggregateTokenTotal(slice),
       estimatedCostUsd: aggregateEstimatedCost(slice),
-      statusLabel: operation.startsWith("nora.")
-        ? "Sans travail cognitif"
-        : "Service autonome",
+      statusLabel: finOpsAutonomousStatus(operation),
       lastObservedAt: last.toISOString(),
     });
   }
@@ -950,14 +1017,7 @@ export type FinOpsWorkDetailDto = {
   };
   measures: ReturnType<typeof projectFinOpsWorkMeasures>;
   segments: FinOpsWorkSegment[];
-  timeline: Array<{
-    id: string;
-    at: string;
-    operation: string | null;
-    model: string | null;
-    status: string;
-    costCoverage: string;
-  }>;
+  timeline: FinOpsTimelineEvent[];
   tariffVersion: string | null;
   /** Present when the detail is narrower than the work's full history. */
   selectionLimits?: string[];
@@ -987,6 +1047,9 @@ export async function loadFinOpsWorkDetail(
         objective: cognitiveWorks.objective,
         status: cognitiveWorks.status,
         projectId: cognitiveWorks.projectId,
+        stateJson: cognitiveWorks.stateJson,
+        productionJson: cognitiveWorks.productionJson,
+        interruptCause: cognitiveWorks.interruptCause,
       })
       .from(cognitiveWorks)
       .where(
@@ -1052,12 +1115,14 @@ export async function loadFinOpsWorkDetail(
         label:
           segmentIndex < 0
             ? "Observation non attribuée à un segment"
-            : head?.operation?.trim() || `Segment ${String(segmentIndex + 1).padStart(2, "0")}`,
+            : finOpsOperationLabel(head?.operation),
         model: finOpsSliceModelLabel(slice),
-        effort: finOpsConfirmedValueLabel({
-          applied: head?.effortApplied,
-          requested: head?.effortRequested,
-        }),
+        effort: finOpsEffortLabel(
+          finOpsConfirmedValueLabel({
+            applied: head?.effortApplied,
+            requested: head?.effortRequested,
+          }),
+        ),
         tokens,
         estimatedCostUsd: aggregateEstimatedCost(slice),
       };
@@ -1085,7 +1150,14 @@ export async function loadFinOpsWorkDetail(
     title,
     projectId: effectiveProjectId,
     projectName,
-    statusLabel: mapCognitiveWorkStatusLabel(work.status),
+    statusLabel: mapCognitiveResultLabel(
+      cognitiveFactsFromWork({
+        status: work.status,
+        stateJson: work.stateJson,
+        productionJson: work.productionJson,
+        interruptCause: work.interruptCause,
+      }),
+    ),
     kpis: {
       estimatedCostUsd: aggregateEstimatedCost(selectedRows),
       totalTokens: aggregateTokenTotal(selectedRows),
@@ -1097,17 +1169,7 @@ export async function loadFinOpsWorkDetail(
       unattributedObservations: unattributed.length,
     },
     segments,
-    timeline: billableRows.map((r) => ({
-      id: r.id,
-      at: r.createdAt.toISOString(),
-      operation: r.operation,
-      model: finOpsModelDisplayLabel({
-        modelApplied: r.modelApplied,
-        modelRequested: r.modelRequested,
-      }),
-      status: r.status,
-      costCoverage: r.costCoverage,
-    })),
+    timeline: billableRows.map(timelineEvent),
     tariffVersion: selectedRows.find((r) => r.tariffVersion)?.tariffVersion ?? null,
     selectionLimits: narrowed.selectionLimits,
     accountingScopes: groupAccountingScopes(selectedRows),
@@ -1172,12 +1234,10 @@ async function loadAutonomousServiceDetail(
   const providerRequestsTotal = sumBillableProviderRequests(billableRows);
   return {
     cognitiveWorkId,
-    title: finOpsOperationLabel(operation === "__sans_operation__" ? "" : operation),
+    title: finOpsAutonomousTitle(operation),
     projectId: null,
     projectName: null,
-    statusLabel: operation.startsWith("nora.")
-      ? "Sans travail cognitif"
-      : "Service autonome",
+    statusLabel: finOpsAutonomousStatus(operation),
     kpis: {
       estimatedCostUsd: aggregateEstimatedCost(selectedRows),
       totalTokens: aggregateTokenTotal(selectedRows),
@@ -1191,17 +1251,7 @@ async function loadAutonomousServiceDetail(
     },
     measures,
     segments: [],
-    timeline: billableRows.map((row) => ({
-      id: row.id,
-      at: row.createdAt.toISOString(),
-      operation: row.operation,
-      model: finOpsModelDisplayLabel({
-        modelApplied: row.modelApplied,
-        modelRequested: row.modelRequested,
-      }),
-      status: row.status,
-      costCoverage: row.costCoverage,
-    })),
+    timeline: billableRows.map(timelineEvent),
     tariffVersion: selectedRows.find((row) => row.tariffVersion)?.tariffVersion ?? null,
     selectionLimits: narrowed.selectionLimits,
     accountingScopes: groupAccountingScopes(selectedRows),
@@ -1247,3 +1297,50 @@ function groupAccountingScopes(
     };
   });
 }
+
+function numericOrNull(value: string | number | null | undefined): number | null {
+  if (value == null || value === "") return null;
+  const parsed = typeof value === "number" ? value : Number(value);
+  return Number.isFinite(parsed) ? parsed : null;
+}
+
+function timelineEvent(row: ObservationRow): FinOpsTimelineEvent {
+  return {
+    id: row.id,
+    at: row.createdAt.toISOString(),
+    operation: row.operation,
+    model: finOpsModelDisplayLabel({
+      modelApplied: row.modelApplied,
+      modelRequested: row.modelRequested,
+    }),
+    effort: finOpsEffortLabel(
+      finOpsConfirmedValueLabel({
+        applied: row.effortApplied,
+        requested: row.effortRequested,
+      }),
+    ),
+    status: row.status,
+    costCoverage: row.costCoverage,
+    generationId: row.generationId,
+    segmentIndex: row.segmentIndex,
+    inputTokens: row.inputTokens,
+    outputTokens: row.outputTokens,
+    cachedInputTokens: row.cachedInputTokens,
+    providerRequests: row.providerRequests,
+    estimatedCostUsd: numericOrNull(row.estimatedCostUsd),
+  };
+}
+
+export function finOpsAutonomousTitle(operation: string): string {
+  if (operation === "__sans_operation__" || !operation) return "Consommations non rattachées";
+  if (operation === "audio.composer_dictation") return "Consommation du service de transcription";
+  if (operation.startsWith("public_web")) return "Consommation des recherches web";
+  if (operation.startsWith("embeddings")) return "Consommation des embeddings";
+  if (operation.startsWith("nora.")) return "Consommations conversationnelles non rattachées";
+  return finOpsOperationLabel(operation);
+}
+
+export function finOpsAutonomousStatus(operation: string): string {
+  if (operation.startsWith("nora.") || operation === "__sans_operation__") return "Sans travail cognitif";
+  return "Service autonome";
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-consumption-panel-compare.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-consumption-panel-compare.test.ts
index 247f879ef..0dc83fd67 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-consumption-panel-compare.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-consumption-panel-compare.test.ts
@@ -8,11 +8,11 @@ describe("FinOpsConsumptionPanel cost comparison transpose", () => {
     "utf8",
   );

-  it("uses Comparaison des coûts title and Pilot-safe labels", () => {
-    expect(src).toContain("Comparaison des coûts");
+  it("does not render the cost comparison block", () => {
+    expect(src).not.toContain("Comparaison des coûts");
+    expect(src).not.toContain("CostComparisonBanner");
+    expect(src).not.toContain('data-testid="finops-cost-comparison"');
     expect(src).toContain("Estimation Studio");
-    expect(src).toContain("Coût fournisseur");
-    expect(src).toContain('data-testid="finops-cost-comparison"');
     expect(src).not.toMatch(/Rapprochement fournisseur/);
     expect(src).not.toMatch(/org:unspecified/);
     expect(src).not.toMatch(/\bdisclosed\b/);
@@ -34,13 +34,12 @@ describe("FinOpsConsumptionPanel cost comparison transpose", () => {
     expect(failure).not.toBe(empty);
   });

-  it("places CostComparisonBanner between KPIs and charts in JSX", () => {
+  it("keeps the activity chart directly after the indicators", () => {
     const kpis = src.indexOf('data-testid="finops-kpis"');
-    const call = src.indexOf("<CostComparisonBanner");
     const charts = src.indexOf('className="finops-1306-charts"');
     expect(kpis).toBeGreaterThan(-1);
-    expect(call).toBeGreaterThan(kpis);
-    expect(charts).toBeGreaterThan(call);
+    expect(charts).toBeGreaterThan(kpis);
+    expect(src.slice(kpis, charts)).not.toContain("finops-cost-comparison");
   });
 });

diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
index 7fb7ecc52..3d1f72166 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
@@ -1,4 +1,24 @@
 import { describe, expect, it } from "vitest";
+import type { FinOpsTimelineEvent } from "@/domains/finops/usage-projection";
+
+function event(id: string, generationId: string | null, at: string): FinOpsTimelineEvent {
+  return {
+    id,
+    at,
+    operation: "nora.generate_reply",
+    model: "gpt-6-luna (demandé)",
+    effort: "moyen",
+    status: "succeeded",
+    costCoverage: "PARTIAL",
+    generationId,
+    segmentIndex: 0,
+    inputTokens: 10,
+    outputTokens: 2,
+    cachedInputTokens: 0,
+    providerRequests: 1,
+    estimatedCostUsd: 0.0042,
+  };
+}
 import {
   aggregateEstimatedCost,
   classifyObservedWorkCounts,
@@ -10,10 +30,14 @@ import {
   computeMeasureCoveragePercent,
   sumBillableProviderRequests,
   formatMeasuredUsd,
+  finOpsDailyChartScaleMax,
   finOpsDailyChartYTicks,
   finOpsDailyXAxisLabels,
   formatModelBreakdownCost,
   formatUsdAxisFr,
+  formatUsdFr,
+  groupFinOpsTimeline,
+  mapCognitiveResultLabel,
   finOpsMeasureCoverageSubtext,
   finOpsOperationLabel,
   observationMatchesFinOpsModel,
@@ -82,7 +106,7 @@ describe("ML5 E06 — FinOps usage projection", () => {
     if (mixed.completed.kind === "partial") {
       expect(mixed.completed.value).toBe(1);
       expect(mixed.completed.note).toContain("Observations non attribuées : 3");
-      expect(mixed.completed.note).toContain("En cours : 1");
+      expect(mixed.completed.note).toContain("Non déterminé : 1");
     }
     expect(
       costPerObservedCompletedWork({
@@ -168,6 +192,49 @@ describe("ML5 E06 — FinOps usage projection", () => {
     expect(resolvePersonalSettingsActive("/portfolio")).toBeNull();
   });

+  it("keeps a small positive cost visible and a true zero distinct", () => {
+    expect(formatUsdFr(0.0042)).toBe("0,0042 $");
+    expect(formatUsdFr(0)).toBe("0,00 $");
+    expect(formatUsdFr(1.2)).toContain("1,20");
+  });
+
+  it("scales a fractional chart from zero without a one-dollar floor", () => {
+    expect(finOpsDailyChartScaleMax([0.02, null])).toBe(0.02);
+    const ticks = finOpsDailyChartYTicks(0.02);
+    expect(ticks[0]).toBeGreaterThan(0);
+    expect(ticks[0]).toBeLessThan(1);
+    expect(ticks[ticks.length - 1]).toBe(0);
+  });
+
+  it("qualifies a sufficient open work as finished and a running work as active", () => {
+    expect(
+      mapCognitiveResultLabel({
+        workStatus: "OPEN",
+        sufficiency: "SUFFICIENT",
+        productionStatus: "COMPLETE",
+      }),
+    ).toBe("Abouti");
+    expect(mapCognitiveResultLabel({ workStatus: "RUNNING" })).toBe("En cours");
+    expect(mapCognitiveResultLabel({ workStatus: "OPEN" })).toBe("Non déterminé");
+    expect(mapCognitiveResultLabel({ workStatus: "SUSPENDED", interruptCause: "AWAIT_PILOT" })).toBe(
+      "Interrompu",
+    );
+    expect(
+      mapCognitiveResultLabel({ workStatus: "COMPLETE", sufficiency: "INSUFFICIENT", productionStatus: "PARTIAL" }),
+    ).toBe("Partiellement abouti");
+  });
+
+  it("groups timeline rows only when they share a generation", () => {
+    const groups = groupFinOpsTimeline([
+      event("a", "g1", "2026-12-15T09:00:00.000Z"),
+      event("b", "g1", "2026-12-15T09:00:01.000Z"),
+      event("c", null, "2026-12-15T09:00:02.000Z"),
+    ]);
+    expect(groups).toHaveLength(2);
+    expect(groups[0]?.events.map((row) => row.id)).toEqual(["a", "b"]);
+    expect(groups[1]?.correlated).toBe(false);
+  });
+
   it("formatUsdAxisFr uses compact dollars for chart ticks", () => {
     expect(formatUsdAxisFr(3)).toBe("3 $");
     expect(formatUsdAxisFr(0)).toBe("0 $");
@@ -245,7 +312,7 @@ describe("ML5 E06 — FinOps usage projection", () => {
     expect(finOpsOperationLabel("embeddings.derived_query")).toBe(
       "Embedding d'une recherche dérivée",
     );
-    expect(finOpsOperationLabel("custom.operation")).toBe("custom.operation");
+    expect(finOpsOperationLabel("custom.operation")).toBe("Opération non cataloguée");
   });

   it("finOpsMeasureCoverageSubtext explains zero KNOWN estimation with observed requests", () => {
@@ -254,7 +321,8 @@ describe("ML5 E06 — FinOps usage projection", () => {
       measuredRequests: 4,
       estimationCompletenessPercent: { kind: "partial", value: 0 },
     });
-    expect(sub).toContain("PARTIAL ou inconnus");
+    expect(sub).toContain("partielles ou inconnues");
+    expect(sub).not.toContain("PARTIAL");
     expect(sub).not.toContain("estimation connue 0");
   });

```
