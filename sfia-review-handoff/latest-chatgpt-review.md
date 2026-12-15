# Review Pack FULL — TRA-01 — convergence FinOps

Date: 15/12/2026
Verdict: FINOPS CONVERGENCE CANDIDATE DELIVERED ON DEV — READY WITH RESERVES FOR INDEPENDENT REVIEW AND MORRIS FINAL ACCEPTANCE

B1 OPEN. B2 OPEN. TRA-01 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. N08 NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

La réception Morris n'est pas prononcée.

## Instruction

Lire ce handoff, la branche feat/next-observability-finops au HEAD `c7f9d4809f59452d168c54d69ffc1639365f6135`, le JSON et les captures sous finition-consommation-et-couts/preuves/. Le runtime est construit depuis `5439707e140650e78b1fff89b9721b6708f28dc6`. Le commit de preuves ne change pas l'arbre web `06eaa08ac657645f4dc72b1d274d926f2033143e`.

## Identité

BUILD_ID `cZklMIM2HBRycqaH7Z3sv`. DEV http://127.0.0.1:3100, schéma 033. RECETTE pid 52675, port 3200, source `31c98231`, build `3gfTFBfm5MbMCKmnkIlks`, schéma 032, non mutée. Retour arrière : build `B5bHyH13uNaWg3Y-e0IId`.

## Corrections

Attribution. `narrowToSelection` utilise `effectiveFinOpsProjectId`. Une observation sans projet, sans travail concordant et sans tour concordant n'entre pas dans un filtre projet. Une contradiction observation/travail est exclue.

Résultat cognitif. COMPLETE sans suffisance attestée est Non déterminé. SUFFICIENT avec production ou statut complet est Abouti, même si le sujet reste ouvert. AWAIT_PILOT n'est pas une interruption. Un arrêt de processus avant finalisation est Interrompu. RUNNING est En cours.

Chronologie. Le coût et les requêtes passent par les agrégateurs. Une ligne de durée seule ne masque pas un coût partiel. Un compteur de requêtes absent n'est pas affiché comme zéro. Le regroupement est generationId plus segment. Plusieurs ressources ne sont pas résumées par la première ligne.

Ventilation. WEB, Embeddings et Transcribe sont des ressources propres. Une recherche WEB isolée n'est pas aussi comptée dans Terra.

Période. La borne UTC est aujourd'hui inclus et les periodDays-1 jours précédents, pour les KPI et le graphique.

Précision. Un montant positif inférieur à 0,000001 $ s'affiche `< 0,000001 $`, jamais `0,00 $`.

UX. Quatre cartes au détail, entrée et sortie dans le même bloc. Complétude affichée Partielle, avec les deux ratios. Titres du tableau limités à deux lignes, titre complet au survol. Chevron de chronologie. Dépliage structuré.

## Preuves

32 tests unitaires FinOps PASS. Typecheck du delta propre lors du cycle précédent ; le typecheck global reste à 114 erreurs préexistantes hors de ce delta. Lint des fichiers touchés sans erreur.
Captures : preuves/captures/avant-synthese.png, apres-synthese.png, apres-detail.png.
Le détail servi montre quatre cartes, une chronologie fermée puis ouverte, entrée 13 299, sortie 165, coût 0,001412 $, couverture partielle.

## Export

Chemin preuves/dev-finops.json. Commit `c7f9d4809`. Blob `53e2cc313f917da1dc75f45c59e98c1a26930c06`. SHA-256 `c44abe8d36bb426469704f2ff2da7442cd24b191a1e137bc4f4cc629a7182ddf`. Taille 3 662 272 octets.
2 068 observations, 965 additives, coût additif 4,6973698500 USD. Le SQL exact est dans le champ `sql`. Le projet `proj_597aaef0-c38d-49f1-9dbd-46687af9cd31` reste exclu. Lecture seule. Pas de corps de message.

## Réserves

La complétude reste Partielle : 0 estimation entièrement connue sur 709 requêtes recensées. Ce n'est pas requalifié en connu. FIN-05 n'est pas close. B2 OPEN. Les graduations du graphique tokens n'ont pas été recapturées séparément. La réception Morris n'est pas prononcée.

## Diff du code

`0b326aea6..5439707e1`. 6 fichiers, +297 / −101.

```
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
index f58898716..0586db6fb 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
@@ -8,10 +8,8 @@ import {
   finOpsDailyChartScaleMax,
   finOpsDailyChartYTicks,
   finOpsDailyXAxisLabels,
-  finOpsMeasureCoverageSubtext,
   finOpsResourceLabel,
   formatIntegerFr,
-  formatMeasuredPercent,
   formatMeasuredTokens,
   formatMeasuredUsd,
   formatModelBreakdownCost,
@@ -30,36 +28,18 @@ type SummaryResponse = {
   filterOptions: FilterOptions;
 };

-const LIMIT_LABELS: Record<string, string> = {
-  OVERLAP_UNRESOLVED: "chevauchement non résolu",
-  PROVIDER_USAGE_UNAVAILABLE: "usage fournisseur non disponible",
-  EMISSION_COLLECTION_INCOMPLETE: "recensement incomplet",
-  USAGE_UNCERTAIN: "usage incertain",
-  PER_REQUEST_USAGE_UNAVAILABLE: "usage par requête non disponible",
-  PER_REQUEST_USAGE_INCOMPLETE: "usage par requête incomplet",
-  REQUEST_COUNT_UNKNOWN: "nombre de requêtes inconnu",
-};
-
-function humanNote(note: string | null | undefined, fallback: string): string {
-  if (!note) return fallback;
-  let text = note;
-  for (const [code, label] of Object.entries(LIMIT_LABELS)) {
-    text = text.split(code).join(label);
-  }
-  return text;
-}
-
 function kpiSubCost(metric: FinOpsSummaryDto["kpis"]["estimatedCostUsd"]): string {
-  if (metric.kind === "unknown") return humanNote(metric.reason, "Estimation Studio indisponible");
-  if (metric.kind === "partial") return humanNote(metric.note, "Estimation Studio partielle");
+  if (metric.kind === "unknown") return "Estimation indisponible";
+  if (metric.kind === "partial") return "Estimation partielle des consommations observées";
   if (metric.kind === "known" && metric.value === 0) return "Coût estimé nul";
-  return "USD · estimation Studio";
+  return "Estimation des consommations observées";
 }

 function kpiSubTokens(metric: FinOpsSummaryDto["kpis"]["totalTokens"]): string {
-  if (metric.kind === "partial") return humanNote(metric.note, "Mesure partielle");
-  if (metric.kind === "unknown") return humanNote(metric.reason, "Mesure indisponible");
-  return "Entrée + sortie · cache inclus dans l'entrée";
+  if (metric.kind === "partial" || metric.kind === "unknown") {
+    return "Total recensé. Certaines mesures restent indisponibles.";
+  }
+  return "Entrée et sortie. Le cache est inclus dans l'entrée.";
 }

 function kpiSubCompleted(
@@ -78,8 +58,20 @@ function kpiSubCompleted(
   return "Travaux aboutis observés";
 }

+function completenessHeadline(kpis: FinOpsSummaryDto["kpis"]): string {
+  const est = kpis.estimationCompletenessPercent;
+  if (kpis.totalRequests <= 0) return "Inconnue";
+  if (est.kind === "known" && est.value === 100) return "Complète";
+  if (est.kind === "unknown" || est.kind === "empty") return "Inconnue";
+  return "Partielle";
+}
+
 function kpiSubCoverage(kpis: FinOpsSummaryDto["kpis"]): string {
-  return finOpsMeasureCoverageSubtext(kpis);
+  if (kpis.totalRequests <= 0) return "Requêtes non recensées";
+  const known = kpis.estimationCompletenessPercent.kind === "known" || kpis.estimationCompletenessPercent.kind === "partial"
+    ? Math.round((kpis.estimationCompletenessPercent.value / 100) * kpis.totalRequests)
+    : 0;
+  return `${formatIntegerFr(kpis.measuredRequests)} / ${formatIntegerFr(kpis.totalRequests)} requêtes avec estimation connue ou partielle. ${formatIntegerFr(known)} / ${formatIntegerFr(kpis.totalRequests)} entièrement connues. Recensement non exhaustif.`;
 }

 function cellTokens(metric: FinOpsWorkListItem["tokens"]): string {
@@ -299,10 +291,8 @@ export function FinOpsConsumptionPanel() {
                 </p>
               </article>
               <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Couverture des estimations</p>
-                <p className="finops-1306-kpi-value">
-                  {formatMeasuredPercent(summary.kpis.estimationCompletenessPercent)}
-                </p>
+                <p className="finops-1306-kpi-label">Complétude des estimations</p>
+                <p className="finops-1306-kpi-value">{completenessHeadline(summary.kpis)}</p>
                 <p className="finops-1306-kpi-sub">{kpiSubCoverage(summary.kpis)}</p>
               </article>
             </div>
@@ -339,7 +329,9 @@ export function FinOpsConsumptionPanel() {
                       <li key={tick}>
                         {chartMetric === "cost"
                           ? formatUsdAxisFr(tick)
-                          : formatIntegerFr(tick)}
+                          : chartMetric === "tokens"
+                            ? formatTokenCountFr(Math.round(tick))
+                            : formatIntegerFr(Math.round(tick))}
                       </li>
                     ))}
                   </ul>
@@ -443,7 +435,7 @@ function WorksTable({ works, query }: { works: FinOpsWorkListItem[]; query: stri
           <tbody>
             {works.map((w) => (
               <tr key={w.cognitiveWorkId} data-testid={`finops-work-row-${w.cognitiveWorkId}`}>
-                <td title={w.title}>{w.title}</td>
+                <td title={w.title}><span className="finops-1306-title-clip">{w.title}</span></td>
                 <td>{w.projectName ?? "—"}</td>
                 <td>{w.modelsLabel}</td>
                 <td>{cellTokens(w.tokens)}</td>
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index 018ce564e..79d76d779 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -13,6 +13,7 @@ import {
   formatMeasuredUsd,
   groupFinOpsTimeline,
   mapCostCoverageLabel,
+  summarizeFinOpsTimelineGroup,
 } from "@/domains/finops/usage-projection";
 import "./finops-consumption.css";

@@ -125,22 +126,21 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
                 </p>
                 <p className="finops-1306-kpi-sub">{detail.measures.coverageLabel}</p>
               </article>
-              <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Tokens en entrée</p>
-                <p className="finops-1306-kpi-value">
-                  {formatMeasuredTokens(detail.measures.inputTokens)}
-                </p>
-                <p className="finops-1306-kpi-sub">
-                  Cache {formatMeasuredTokens(detail.measures.cachedInputTokens)} · inclus dans l&apos;entrée
-                </p>
-              </article>
-              <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Tokens en sortie</p>
-                <p className="finops-1306-kpi-value">
-                  {formatMeasuredTokens(detail.measures.outputTokens)}
-                </p>
+              <article className="finops-1306-kpi finops-1306-kpi-tokens">
+                <p className="finops-1306-kpi-label">Consommation de tokens</p>
+                <div className="finops-1306-token-split">
+                  <p>
+                    <span>Entrée</span>
+                    <strong>{formatMeasuredTokens(detail.measures.inputTokens)}</strong>
+                  </p>
+                  <p>
+                    <span>Sortie</span>
+                    <strong>{formatMeasuredTokens(detail.measures.outputTokens)}</strong>
+                  </p>
+                </div>
                 <p className="finops-1306-kpi-sub">
-                  Cumul {formatMeasuredTokens(detail.kpis.totalTokens)} · entrée maximale{" "}
+                  Total {formatMeasuredTokens(detail.kpis.totalTokens)} · cache{" "}
+                  {formatMeasuredTokens(detail.measures.cachedInputTokens)}, inclus dans l&apos;entrée · max. requête{" "}
                   {formatMeasuredTokens(detail.measures.maxRequestInputTokens)}
                 </p>
               </article>
@@ -227,18 +227,17 @@ function FinOpsTimeline(props: {
         const operation = new Set(group.events.map((event) => event.operation ?? "")).size === 1
           ? finOpsOperationLabel(first.operation)
           : "Plusieurs opérations";
-        const requests = group.events.reduce((sum, event) => sum + (event.providerRequests ?? 0), 0);
-        const costValues = group.events.map((event) => event.estimatedCostUsd);
-        const costKnown = costValues.every((value) => value != null);
-        const cost = costKnown
-          ? costValues.reduce((sum, value) => sum + (value ?? 0), 0)
-          : null;
-        const coverage = group.events.some((event) => event.costCoverage === "UNKNOWN")
-          ? "UNKNOWN"
-          : group.events.some((event) => event.costCoverage === "PARTIAL")
-            ? "PARTIAL"
-            : "KNOWN";
+        const summary = summarizeFinOpsTimelineGroup(group.events);
+        const resources = summary.resources.length > 1
+          ? "Ressources multiples"
+          : finOpsResourceLabel(summary.resources[0]);
         const expanded = open[group.key] === true;
+        const requests =
+          summary.requests.kind === "known" || summary.requests.kind === "partial"
+            ? `${formatIntegerFr(summary.requests.value)} req.`
+            : summary.requests.kind === "unknown"
+              ? "Requêtes inconnues"
+              : "Requêtes non observées";
         return (
           <div key={group.key} className="finops-1306-timeline-group" data-testid={`finops-timeline-${group.key}`}>
             <button
@@ -247,31 +246,46 @@ function FinOpsTimeline(props: {
               aria-expanded={expanded}
               onClick={() => setOpen((current) => ({ ...current, [group.key]: !current[group.key] }))}
             >
+              <span aria-hidden>{expanded ? "▾" : "▸"}</span>
               <span className="finops-1306-timeline-at">{props.formatAt(first.at)}</span>
               <span className="finops-1306-timeline-op">{operation}</span>
-              <span>{finOpsResourceLabel(first.model)}</span>
+              <span>{resources}</span>
               <span>{first.effort ?? "—"}</span>
-              <span>{formatIntegerFr(requests)} req.</span>
-              <span>{cost == null ? "Inconnu" : formatMeasuredUsd({ kind: coverage === "PARTIAL" ? "partial" : "known", value: cost })}</span>
-              <span className="finops-1306-timeline-coverage">{mapCostCoverageLabel(coverage)}</span>
+              <span>{requests}</span>
+              <span>{formatMeasuredTokens(summary.totalTokens)}</span>
+              <span>{formatMeasuredUsd(summary.cost)}</span>
+              <span className="finops-1306-timeline-coverage">
+                {summary.cost.kind === "partial"
+                  ? "Partiel"
+                  : summary.cost.kind === "known"
+                    ? "Estimé"
+                    : mapCostCoverageLabel(first.costCoverage)}
+              </span>
             </button>
             {expanded ? (
-              <ul className="finops-1306-timeline-detail">
-                {group.events.map((event) => (
-                  <li key={event.id}>
-                    <span>{finOpsOperationLabel(event.operation)}</span>
-                    <span>Entrée {event.inputTokens ?? "—"}</span>
-                    <span>Sortie {event.outputTokens ?? "—"}</span>
-                    <span>Cache {event.cachedInputTokens ?? "—"}</span>
-                    <span>
-                      {event.estimatedCostUsd == null
-                        ? "Inconnu"
-                        : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
-                    </span>
-                    {!group.correlated ? <span>Corrélation de génération non attestée</span> : null}
-                  </li>
-                ))}
-              </ul>
+              <div className="finops-1306-timeline-detail">
+                <div className="finops-1306-token-split">
+                  <p><span>Entrée</span><strong>{formatMeasuredTokens(summary.inputTokens)}</strong></p>
+                  <p><span>Sortie</span><strong>{formatMeasuredTokens(summary.outputTokens)}</strong></p>
+                  <p><span>Cache inclus</span><strong>{formatMeasuredTokens(summary.cachedInputTokens)}</strong></p>
+                  <p><span>Requêtes</span><strong>{requests}</strong></p>
+                </div>
+                <ul>
+                  {group.events.map((event) => (
+                    <li key={event.id}>
+                      <span>{finOpsOperationLabel(event.operation)}</span>
+                      <span>{finOpsResourceLabel(event.model)}</span>
+                      <span>{event.accountingRole === "DETAIL" ? "Détail non additif" : "Contribution"}</span>
+                      <span>
+                        {event.estimatedCostUsd == null || event.accountingRole === "DETAIL"
+                          ? "Hors total"
+                          : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
+                      </span>
+                    </li>
+                  ))}
+                </ul>
+                {!group.correlated ? <p>Corrélation de génération non attestée.</p> : null}
+              </div>
             ) : null}
           </div>
         );
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
index 7dba5c9c7..15f1bd7b2 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
@@ -326,7 +326,7 @@

 .finops-1306-model-row {
   display: grid;
-  grid-template-columns: minmax(7.5rem, 1.4fr) minmax(4rem, 1fr) auto;
+  grid-template-columns: 9.5rem minmax(0, 1fr) 6.5rem;
   align-items: center;
   gap: 10px;
   margin-bottom: 10px;
@@ -390,6 +390,39 @@
   font-size: 12px;
 }

+.finops-1306-title-clip {
+  display: -webkit-box;
+  -webkit-line-clamp: 2;
+  -webkit-box-orient: vertical;
+  overflow: hidden;
+  max-width: 22rem;
+}
+
+.finops-1306-table td:nth-child(5),
+.finops-1306-table td:nth-child(7) {
+  white-space: nowrap;
+}
+
+.finops-1306-token-split {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 16px;
+  margin-bottom: 8px;
+}
+
+.finops-1306-token-split p {
+  display: flex;
+  flex-direction: column;
+  gap: 2px;
+  margin: 0;
+  min-width: 6rem;
+}
+
+.finops-1306-token-split span {
+  color: #8ea0bb;
+  font-size: 12px;
+}
+
 .finops-1306-link {
   color: #8b94f0;
   text-decoration: none;
@@ -468,7 +501,7 @@ button.finops-1306-link {

 .finops-1306-timeline-row {
   display: grid;
-  grid-template-columns: 7rem minmax(8rem, 1.4fr) minmax(5rem, 0.8fr) 5rem 4rem auto 5rem;
+  grid-template-columns: 1.2rem 7rem minmax(8rem, 1.4fr) minmax(5rem, 0.8fr) 5rem 4.5rem 5.5rem auto 5rem;
   gap: 10px;
   align-items: center;
   width: 100%;
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index 3e6f29bd2..159c936af 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -17,9 +17,10 @@ export function parseFinOpsPeriodDays(raw: string | null | undefined): FinOpsPer
   return 30;
 }

+/** Inclusive UTC day window: today and the previous periodDays-1 days. */
 export function periodStartDate(periodDays: FinOpsPeriodDays, now = new Date()): Date {
   const d = new Date(now);
-  d.setUTCDate(d.getUTCDate() - periodDays);
+  d.setUTCDate(d.getUTCDate() - (periodDays - 1));
   d.setUTCHours(0, 0, 0, 0);
   return d;
 }
@@ -192,6 +193,14 @@ export function finOpsOperationLabel(operation: string | null | undefined): stri
       return "Recherche web publique";
     case "embeddings.derived_query":
       return "Embedding d'une recherche dérivée";
+    case "embeddings.derived_index_rebuild":
+      return "Reconstruction d'un index d'embeddings";
+    case "embeddings.derived_index_upsert":
+      return "Mise à jour d'un index d'embeddings";
+    case "bounded_judgment.decisions":
+      return "Qualification technique des décisions";
+    case "nora.ml2_integrated_e2e":
+      return "Génération de qualification technique";
     case "":
       return "Observation fournisseur";
     default:
@@ -267,17 +276,17 @@ export function mapCognitiveResultLabel(facts: CognitiveResultFacts): CognitiveR
   const status = (facts.workStatus ?? "").toUpperCase();
   const sufficiency = (facts.sufficiency ?? "").toUpperCase();
   const production = (facts.productionStatus ?? "").toUpperCase();
-  const interrupted = Boolean((facts.interruptCause ?? "").trim()) || status === "SUSPENDED";
+  const cause = (facts.interruptCause ?? "").trim().toUpperCase();
+  const awaitingPilot = cause === "AWAIT_PILOT" || cause.includes("AWAIT_PILOT");
+  const hardStop = Boolean(cause) && !awaitingPilot && cause !== "CONTINUE";
+  const finalized = production === "COMPLETE" || status === "COMPLETE";
   if (status === "RUNNING") return "En cours";
-  if (interrupted && status !== "COMPLETE") return "Interrompu";
-  if (sufficiency === "INSUFFICIENT") {
-    return production === "FAILED" || status === "FAILED" ? "Non abouti" : "Partiellement abouti";
+  if (sufficiency === "SUFFICIENT" && finalized) return "Abouti";
+  if (sufficiency === "INSUFFICIENT" && production && production !== "FAILED" && production !== "IDLE") {
+    return "Partiellement abouti";
   }
-  if (sufficiency === "SUFFICIENT" && (production === "COMPLETE" || status === "COMPLETE" || status === "OPEN")) {
-    return "Abouti";
-  }
-  if (status === "COMPLETE") return "Abouti";
   if (production === "FAILED" || status === "FAILED") return "Non abouti";
+  if (hardStop && !finalized) return "Interrompu";
   return "Non déterminé";
 }

@@ -840,6 +849,7 @@ export function formatUsdFr(value: number): string {
   if (!Number.isFinite(value)) return "Inconnu";
   if (value === 0) return "0,00 $";
   const abs = Math.abs(value);
+  if (abs > 0 && abs < 0.000001) return "< 0,000001 $";
   const digits = abs >= 1 ? 2 : abs >= 0.01 ? 4 : 6;
   const s = value.toLocaleString("fr-FR", {
     minimumFractionDigits: 2,
@@ -988,6 +998,8 @@ export type FinOpsTimelineEvent = {
   costCoverage: string;
   generationId: string | null;
   segmentIndex: number | null;
+  accountingRole: string | null;
+  limits: string[];
   inputTokens: number | null;
   outputTokens: number | null;
   cachedInputTokens: number | null;
@@ -1004,7 +1016,9 @@ export function groupFinOpsTimeline(events: FinOpsTimelineEvent[]): Array<{
   const buckets = new Map<string, FinOpsTimelineEvent[]>();
   const order: string[] = [];
   for (const event of sorted) {
-    const key = event.generationId ? `gen:${event.generationId}` : `obs:${event.id}`;
+    const key = event.generationId
+      ? `gen:${event.generationId}:seg:${event.segmentIndex ?? "na"}`
+      : `obs:${event.id}`;
     if (!buckets.has(key)) {
       buckets.set(key, []);
       order.push(key);
@@ -1018,6 +1032,78 @@ export function groupFinOpsTimeline(events: FinOpsTimelineEvent[]): Array<{
   }));
 }

+export function finOpsResourceBucket(input: {
+  operation?: string | null;
+  modelApplied?: string | null;
+  modelRequested?: string | null;
+}): string {
+  const operation = (input.operation || "").trim();
+  if (operation.startsWith("public_web")) return "WEB";
+  if (operation.startsWith("embeddings")) return "Embeddings";
+  if (operation === "audio.composer_dictation") return "Transcribe";
+  return (
+    finOpsModelDisplayLabel({
+      modelApplied: input.modelApplied,
+      modelRequested: input.modelRequested,
+    }) ?? "Autre"
+  );
+}
+
+export function summarizeFinOpsTimelineGroup(events: FinOpsTimelineEvent[]): {
+  cost: MeasuredValue<number>;
+  requests: MeasuredValue<number>;
+  inputTokens: MeasuredValue<number>;
+  outputTokens: MeasuredValue<number>;
+  cachedInputTokens: MeasuredValue<number>;
+  totalTokens: MeasuredValue<number>;
+  resources: string[];
+} {
+  const rows = events.map((event) => ({
+    estimatedCostUsd: event.estimatedCostUsd == null ? null : String(event.estimatedCostUsd),
+    costCoverage: event.costCoverage,
+    limitsJson: event.limits,
+    accountingRole: event.accountingRole,
+    providerRequests: event.providerRequests,
+    inputTokens: event.inputTokens,
+    outputTokens: event.outputTokens,
+    cachedInputTokens: event.cachedInputTokens,
+    totalTokens:
+      event.inputTokens != null && event.outputTokens != null
+        ? event.inputTokens + event.outputTokens
+        : null,
+  }));
+  const billable = filterBillableFinOpsRows(rows).filter(
+    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
+  );
+  let requestSum = 0;
+  let requestMissing = false;
+  for (const row of billable) {
+    if (row.providerRequests == null) requestMissing = true;
+    else requestSum += row.providerRequests;
+  }
+  const requests: MeasuredValue<number> =
+    billable.length === 0
+      ? { kind: "empty" }
+      : requestMissing && requestSum === 0
+        ? { kind: "unknown", reason: "Requêtes non quantifiées" }
+        : requestMissing
+          ? { kind: "partial", value: requestSum, note: "Décompte partiel" }
+          : { kind: "known", value: requestSum };
+  const resources = [...new Set(events.map((event) => event.model).filter((model): model is string => Boolean(model)))];
+  return {
+    cost: aggregateEstimatedCost(rows),
+    requests,
+    inputTokens: measuredNumericSum(billable.map((row) => row.inputTokens), "Entrée partielle"),
+    outputTokens: measuredNumericSum(billable.map((row) => row.outputTokens), "Sortie partielle"),
+    cachedInputTokens: measuredNumericSum(
+      billable.map((row) => row.cachedInputTokens),
+      "Cache non mesuré sur toutes les lignes",
+    ),
+    totalTokens: aggregateTokenTotal(rows),
+    resources,
+  };
+}
+
 export function finOpsResourceLabel(model: string | null | undefined): string {
   const raw = (model || "").trim();
   if (!raw) return "Ressource non identifiée";
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index 0cdeee599..fb0020035 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -22,6 +22,7 @@ import {
   projectFinOpsWorkMeasures,
   finOpsConfirmedValueLabel,
   finOpsModelDisplayLabel,
+  finOpsResourceBucket,
   observationMatchesFinOpsModel,
   cognitiveFactsFromWork,
   finOpsEffortLabel,
@@ -468,11 +469,11 @@ function bucketModelBreakdown(rows: ObservationRow[]): FinOpsSummaryDto["modelBr
   const byModel = new Map<string, ObservationRow[]>();
   for (const r of rows) {
     // E2 A.7 — never bucket UNVERIFIED applied as if it were a real applied model.
-    const m =
-      finOpsModelDisplayLabel({
-        modelApplied: r.modelApplied,
-        modelRequested: r.modelRequested,
-      }) ?? "inconnu";
+    const m = finOpsResourceBucket({
+      operation: r.operation,
+      modelApplied: r.modelApplied,
+      modelRequested: r.modelRequested,
+    });
     const list = byModel.get(m) ?? [];
     list.push(r);
     byModel.set(m, list);
@@ -1074,7 +1075,11 @@ export async function loadFinOpsWorkDetail(
       providerUsageObservations.segmentIndex,
       desc(providerUsageObservations.createdAt),
     );
-  const narrowed = narrowToSelection(rows, selection);
+  const turnById = selection.projectId ? await loadStrictTurnProjects(pilotId, rows) : new Map();
+  const narrowed = narrowToSelection(rows, selection, {
+    workProjectById: new Map([[work.id, work.projectId]]),
+    turnById,
+  });
   const selectedRows = narrowed.rows;

   const billableRows = filterBillableFinOpsRows(selectedRows);
@@ -1179,6 +1184,10 @@ export async function loadFinOpsWorkDetail(
 function narrowToSelection(
   rows: ObservationRow[],
   selection: FinOpsFilterInput,
+  context: {
+    workProjectById?: Map<string, string | null>;
+    turnById?: Map<string, { conversationId: string; projectId: string | null }>;
+  } = {},
 ): { rows: ObservationRow[]; selectionLimits: string[] } {
   const periodDays = selection.periodDays ?? 30;
   const since = periodStartDate(periodDays);
@@ -1187,8 +1196,25 @@ function narrowToSelection(
   const kept = rows.filter((row) => {
     if (row.createdAt < since) return false;
     if (!observationMatchesFinOpsModel(row, model)) return false;
-    if (projectId && row.projectId && row.projectId !== projectId) return false;
-    return true;
+    if (!projectId) return true;
+    const workPid = row.cognitiveWorkId
+      ? context.workProjectById?.get(row.cognitiveWorkId) ?? null
+      : null;
+    const turn = row.turnId ? context.turnById?.get(row.turnId) : undefined;
+    const turnProject =
+      turn &&
+      !row.projectId &&
+      !workPid &&
+      (!row.conversationId || row.conversationId === turn.conversationId)
+        ? turn.projectId
+        : null;
+    return (
+      effectiveFinOpsProjectId({
+        observationProjectId: row.projectId,
+        workProjectId: workPid,
+        turnProjectId: turnProject,
+      }) === projectId
+    );
   });
   const selectionLimits: string[] = [];
   const excluded = rows.length - kept.length;
@@ -1227,7 +1253,8 @@ async function loadAutonomousServiceDetail(
     )
     .orderBy(desc(providerUsageObservations.createdAt));
   if (rows.length === 0) throw new StudioError("NOT_FOUND", "Service introuvable");
-  const narrowed = narrowToSelection(rows, selection);
+  const turnById = selection.projectId ? await loadStrictTurnProjects(pilotId, rows) : new Map();
+  const narrowed = narrowToSelection(rows, selection, { turnById });
   const selectedRows = narrowed.rows;
   const billableRows = filterBillableFinOpsRows(selectedRows);
   const measures = projectFinOpsWorkMeasures(selectedRows);
@@ -1323,6 +1350,8 @@ function timelineEvent(row: ObservationRow): FinOpsTimelineEvent {
     costCoverage: row.costCoverage,
     generationId: row.generationId,
     segmentIndex: row.segmentIndex,
+    accountingRole: row.accountingRole,
+    limits: row.limitsJson ?? [],
     inputTokens: row.inputTokens,
     outputTokens: row.outputTokens,
     cachedInputTokens: row.cachedInputTokens,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
index 3d1f72166..2878cf6db 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
@@ -12,6 +12,8 @@ function event(id: string, generationId: string | null, at: string): FinOpsTimel
     costCoverage: "PARTIAL",
     generationId,
     segmentIndex: 0,
+    accountingRole: "CONTRIBUTION",
+    limits: [],
     inputTokens: 10,
     outputTokens: 2,
     cachedInputTokens: 0,
@@ -43,6 +45,9 @@ import {
   observationMatchesFinOpsModel,
   finOpsModelDisplayLabel,
   effectiveFinOpsProjectId,
+  finOpsResourceBucket,
+  periodStartDate,
+  summarizeFinOpsTimelineGroup,
   effectiveFinOpsProjectIdForWork,
   parseFinOpsPeriodDays,
   resolveObservedProjectId,
@@ -99,6 +104,10 @@ describe("ML5 E06 — FinOps usage projection", () => {
   it("keeps an unattributed observation from turning the completed count into a known zero", () => {
     const mixed = classifyObservedWorkCounts({
       statuses: ["COMPLETE", "OPEN"],
+      results: [
+        { workStatus: "COMPLETE", sufficiency: "SUFFICIENT", productionStatus: "COMPLETE" },
+        { workStatus: "OPEN" },
+      ],
       unattributedBillable: 3,
       hasAnyObservation: true,
     });
@@ -119,6 +128,10 @@ describe("ML5 E06 — FinOps usage projection", () => {
   it("keeps the global ratio only when every billable observation is linked", () => {
     const completed = classifyObservedWorkCounts({
       statuses: ["COMPLETE", "COMPLETE"],
+      results: [
+        { workStatus: "COMPLETE", sufficiency: "SUFFICIENT", productionStatus: "COMPLETE" },
+        { workStatus: "COMPLETE", sufficiency: "SUFFICIENT", productionStatus: "COMPLETE" },
+      ],
       unattributedBillable: 0,
       hasAnyObservation: true,
     }).completed;
@@ -194,6 +207,8 @@ describe("ML5 E06 — FinOps usage projection", () => {

   it("keeps a small positive cost visible and a true zero distinct", () => {
     expect(formatUsdFr(0.0042)).toBe("0,0042 $");
+    expect(formatUsdFr(0.0000002)).toBe("< 0,000001 $");
+    expect(formatUsdFr(0.0000002)).not.toBe("0,00 $");
     expect(formatUsdFr(0)).toBe("0,00 $");
     expect(formatUsdFr(1.2)).toContain("1,20");
   });
@@ -216,7 +231,11 @@ describe("ML5 E06 — FinOps usage projection", () => {
     ).toBe("Abouti");
     expect(mapCognitiveResultLabel({ workStatus: "RUNNING" })).toBe("En cours");
     expect(mapCognitiveResultLabel({ workStatus: "OPEN" })).toBe("Non déterminé");
+    expect(mapCognitiveResultLabel({ workStatus: "COMPLETE" })).toBe("Non déterminé");
     expect(mapCognitiveResultLabel({ workStatus: "SUSPENDED", interruptCause: "AWAIT_PILOT" })).toBe(
+      "Non déterminé",
+    );
+    expect(mapCognitiveResultLabel({ workStatus: "SUSPENDED", interruptCause: "PROCESS_OR_LEASE_INTERRUPT" })).toBe(
       "Interrompu",
     );
     expect(
@@ -233,6 +252,29 @@ describe("ML5 E06 — FinOps usage projection", () => {
     expect(groups).toHaveLength(2);
     expect(groups[0]?.events.map((row) => row.id)).toEqual(["a", "b"]);
     expect(groups[1]?.correlated).toBe(false);
+    const partial = summarizeFinOpsTimelineGroup([
+      event("a", "g1", "2026-12-15T09:00:00.000Z"),
+      {
+        ...event("b", "g1", "2026-12-15T09:00:01.000Z"),
+        estimatedCostUsd: null,
+        costCoverage: "UNKNOWN",
+        limits: ["GENERATION_DURATION_ONLY"],
+      },
+    ]);
+    expect(partial.cost.kind).toBe("partial");
+    if (partial.cost.kind === "partial") expect(partial.cost.value).toBeCloseTo(0.0042);
+    expect(finOpsResourceBucket({ operation: "public_web.isolated_search", modelRequested: "gpt-6.1-terra" })).toBe(
+      "WEB",
+    );
+    const start = periodStartDate(7, new Date("2026-12-15T15:00:00.000Z"));
+    expect(start.toISOString()).toBe("2026-12-09T00:00:00.000Z");
+    expect(
+      effectiveFinOpsProjectId({
+        observationProjectId: null,
+        workProjectId: null,
+        turnProjectId: null,
+      }),
+    ).toBeNull();
   });

   it("formatUsdAxisFr uses compact dollars for chart ticks", () => {
```
