# SFIA Review Pack LIGHT — hiérarchie finale inspection FinOps

Date : 15 décembre 2026, 16:30 Europe/Paris
Cycle : 8 — Delivery
Profil : Standard
Objectif : hiérarchie visuelle finale de l'inspection. La chronologie repliée et les agrégats restent en place.

## Git Truth

Worktree /Users/morris/Projects/sfia-wt-next-observability-finops.
Entrée locale et distante 220b06e80aee8b7f42bb7a5629da78d7d080f968.
Main e5fe0de5fde9f35de073f3f4116cbdc318b0f26d.
HEAD final local et distant b877eb7a5ceb060b55cd073b57881b64d7315584.
Push fast-forward 220b06e80..b877eb7a5.
Code 26b01252272de49d0eeff3472c1d8f5822966833. Arbre web da3f1ee15d741b827b0d8a4567fce65bf0bbe237.
Aucun usage-read-service.ts ni usage-projection.ts modifié. Aucun staged résiduel hors le Review Pack local non versionné.

## Diagnostic des lignes vides

99 groupes du corpus mêlent une observation GENERATION_DURATION_ONLY à des requêtes réelles. Ces lignes sont additives au sens du filtre billable, donc présentes dans le DTO de chronologie, mais exclues des agrégats de tokens et de requêtes par summarizeFinOpsTimelineGroup. Le tableau parcourait group.events et affichait donc une ligne sans entrée, sortie ni estimation. Exemple observé avant correction : requête 01 chiffrée, requête 02 entièrement « — ».

Le correctif retire ces observations du tableau, dans la présentation seulement. Elles restent en base. Une requête réelle dont les mesures sont inconnues, sans cette limite, reste affichée.

## Contrat visuel

MCP Figma indisponible. Aucune conformité Figma formelle revendiquée. Le contrat exécuté est celui du mandat du 15 décembre 2026.

La ligne repliée est inchangée. Le détail ne répète pas le total de tokens ni le coût de la ligne. Il montre Entrée, Sortie, Cache inclus, la barre et les pourcentages, puis Requêtes, Couverture et Segment seulement s'il existe, puis le tableau des requêtes.

## Preuves

41 tests unitaires PASS. Baseline précédente 37. Quatre cas ajoutés : 16 732 / 1 381 = 92,4 % / 7,6 %, 100 % entrée, 100 % sortie, proportion non inventée, durée seule retirée et requête inconnue conservée.
Build Next réussi. Pas de nouveau diagnostic bloquant dans le delta. Avertissements lint préexistants hors de ces fichiers.
DEV http://127.0.0.1:3100, BUILD_ID w9ziWDKddsnH5PTcpHq_h, pid d'écoute 85108, schéma 033, version 0.0.0-dev.
Travail de qualification à deux segments : entrée 119 362, sortie 4 015, total 123 377, cache 91 043, requêtes 8, segments 2. Identique au rendu précédent.
Groupe déplié : entrée 82 390, sortie 2 607, cache 58 629, 96,9 % / 3,1 %, 5 requêtes, segment 01, cinq lignes chiffrées, aucune ligne vide.
Activité mono-requête : une seule ligne 01. Avant : deux lignes dont une vide.
Consommation non rattachée : pas de colonne Segment. Segments de la carte : « — ».
Synthèse : bandeau absent. Cartes 4,15 $, 11,3 M, 21, 100 % et 709/709 estimées · 0 % complètes.
Largeur 390 : pas de défilement horizontal. Montant « 0,002467 $ ».
Clavier : la seconde activité passe à aria-expanded true sans refermer la première.
RECETTE pid 52675, port 3200, build 3gfTFBfm5MbMCKmnkIlks, schéma 032.
Export : population relue 2068, identique. Blob cb4ed7dd77fdf330a275976d72e539f23fb0fe7f. SHA-256 a126c67c9f3bf3ca6aa93d44d937af90a57a3fe031545db02732a7279517a51d. Taille 3664610. Le projet Notion reste exclu. Le SQL déjà exécuté est inchangé. Ce correctif n'a pas modifié le ledger.

Captures sur b877eb7a5, preuves/captures :

- cycle-hierarchie-avant.png
- cycle-hierarchie-repli.png
- cycle-hierarchie-mono.png
- cycle-hierarchie-multi.png
- cycle-hierarchie-non-rattache.png
- cycle-hierarchie-synthese.png
- cycle-hierarchie-etroit.png

## UX-01 à UX-07

UX-01 repliée : tenue, grille et libellés inchangés.
UX-02 dépliée compacte : cartes imbriquées retirées.
UX-03 cache : troisième colonne, non additionnée au total.
UX-04 barre : pourcentages explicites, absents si le dénominateur ne permet pas la comparaison.
UX-05 complément : une ligne, segment omis s'il n'existe pas.
UX-06 requêtes : la durée seule n'est plus une ligne. Une contribution agrégée n'est pas découpée.
UX-07 synthèse : bandeau retiré, reste de l'écran inchangé.

## Réserves maintenues

Complétude comptable, tarifs, grain cognitif, observations non additives hors tableau de requêtes, compteurs d'outillage, qualification PostgreSQL isolée, B1/B2. Non closes. Aucune décision Morris supplémentaire requise pour ce rendu.

## Fake / Real

Navigateur authentifié sur des observations DEV déjà présentes. Aucune donnée créée. Aucun appel fournisseur. DETERMINISTIC PROVEN n'implique pas READY FOR REAL. N08 non démarré.

## Diff

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/README.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/README.md
index adf032078..5a5750b93 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/README.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/README.md
@@ -84,7 +84,7 @@ Conserver les KPI Requêtes et Segments. Le nombre de requêtes observées n'est

 **Décision Morris :** retenir la proposition de chronologie progressivement détaillable. Sa plus-value : comprendre d'où vient la consommation et inspecter les faits sous-jacents au lieu de parcourir des dizaines de lignes répétitives.

-**Arbitrage ultérieur du 15/12/2026 :** le panneau autonome « Allocation des ressources par segment » n'est plus une restitution. Les segments restent dans les données, le KPI Segments et la chronologie. La ligne repliée tient en six informations alignées : chevron, date, activité, ressource et effort, tokens, coût estimé. Une provenance demandée commune au modèle et à l'effort n'est écrite qu'une fois. La vue dépliée sépare l'estimation, les requêtes et les tokens, puis le tableau des observations. Le bandeau permanent d'invariant n'est pas répété sur l'inspection. DET-04 reste la hiérarchie d'information, désormais portée par la chronologie. L'illustration des segments n'est plus le contrat d'écran.
+**Arbitrage ultérieur du 15/12/2026 :** le panneau autonome « Allocation des ressources par segment » n'est plus une restitution. Les segments restent dans les données, le KPI Segments et la chronologie. La ligne repliée tient en six informations alignées : chevron, date, activité, ressource et effort, tokens, coût estimé. Une provenance demandée commune au modèle et à l'effort n'est écrite qu'une fois. La vue dépliée ne répète pas le total de la ligne. Elle montre l'entrée, la sortie et le cache inclus, puis la part entrée/sortie, puis les requêtes, la couverture et le segment lorsqu'il existe. Le tableau ne reprend pas une observation de durée seule. Le bandeau permanent de la synthèse est retiré. Les mentions d'estimation restent dans les cartes. DET-04 reste la hiérarchie d'information, désormais portée par la chronologie. L'illustration des segments n'est plus le contrat d'écran.

 ![Chronologie progressivement détaillable](illustrations/chronologie-detail.svg)

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/preuves/dev-finops.json b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/preuves/dev-finops.json
index 948dc2024..cb4ed7dd7 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/preuves/dev-finops.json
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/preuves/dev-finops.json
@@ -2,9 +2,9 @@
   "extractedAt": "2026-12-15T12:42:03Z",
   "environment": "DEV",
   "schemaVersion": "033",
-  "sourceSha": "727e6f78138d81447ee25e139c28ffa000c897c1",
-  "webTree": "9ebb037e0810243ee3d4def05e525bda3a78866b",
-  "buildId": "VEpCDoir2Xh88EPDR35DU",
+  "sourceSha": "26b01252272de49d0eeff3472c1d8f5822966833",
+  "webTree": "da3f1ee15d741b827b0d8a4567fce65bf0bbe237",
+  "buildId": "w9ziWDKddsnH5PTcpHq_h",
   "period": "all DEV rows at extraction, UTC timestamps as stored",
   "sql": "BEGIN READ ONLY;\nSET LOCAL statement_timeout = '60s';\nSET LOCAL lock_timeout = '3s';\n\n-- Executed on sfia-next-dev-pg, database sfia_next_dev, 15 Dec 2026.\n-- One read-only transaction. No SELECT FOR UPDATE. No write.\n-- excluded_project_id = 'proj_597aaef0-c38d-49f1-9dbd-46687af9cd31'\n-- Reason: real Notion synchronization project, including works attached to it.\n\nWITH excluded AS (\n  SELECT 'proj_597aaef0-c38d-49f1-9dbd-46687af9cd31'::text AS id\n),\nobs AS (\n  SELECT o.*\n  FROM provider_usage_observations o\n  LEFT JOIN cognitive_works w ON w.id = o.cognitive_work_id\n  WHERE COALESCE(o.project_id, '') <> (SELECT id FROM excluded)\n    AND COALESCE(w.project_id, '') <> (SELECT id FROM excluded)\n)\nSELECT o.id, o.created_at, o.observed_at, o.lane, o.operation,\n       o.model_requested, o.model_applied, o.effort_requested, o.effort_applied,\n       o.input_tokens, o.output_tokens, o.cached_input_tokens, o.reasoning_tokens,\n       o.total_tokens, o.provider_requests, o.duration_ms, o.estimated_cost_usd,\n       o.cost_coverage, o.status, o.limits_json, o.tariff_version, o.granularity,\n       o.accounting_scope_id, o.accounting_role, o.segment_index, o.generation_id,\n       o.turn_id, o.conversation_id, o.cognitive_work_id, o.project_id,\n       o.preparation_id, o.owner_pilot_id\nFROM obs o\nORDER BY o.created_at, o.id;\n\nSELECT w.id, w.project_id, w.status, w.objective, w.interrupt_cause,\n       w.state_json::jsonb->>'sufficiency' AS sufficiency,\n       w.production_json::jsonb->>'status' AS production_status,\n       w.created_at, w.updated_at, w.owner_pilot_id\nFROM cognitive_works w\nWHERE COALESCE(w.project_id, '') <> 'proj_597aaef0-c38d-49f1-9dbd-46687af9cd31'\nORDER BY w.created_at, w.id;\n\nSELECT t.id, t.conversation_id, c.project_id, t.status, t.generation_id,\n       t.created_at, t.owner_pilot_id\nFROM conversation_turn_commands t\nLEFT JOIN conversations c ON c.id = t.conversation_id\nWHERE COALESCE(c.project_id, '') <> 'proj_597aaef0-c38d-49f1-9dbd-46687af9cd31'\nORDER BY t.created_at, t.id;\n\nSELECT p.id, p.name, p.owner_pilot_id, p.created_at\nFROM projects p\nWHERE p.id <> 'proj_597aaef0-c38d-49f1-9dbd-46687af9cd31'\nORDER BY p.created_at, p.id;\n\nROLLBACK;",
   "filters": {
@@ -96864,9 +96864,9 @@
       "createdAt": "2026-12-03T08:31:11.965+00:00"
     }
   ],
-  "verifiedAt": "2026-12-15T14:45:00Z",
+  "verifiedAt": "2026-12-15T15:25:00Z",
   "verification": {
-    "executed": "2026-12-15T14:45:00Z",
+    "executed": "2026-12-15T15:25:00Z",
     "transaction": "BEGIN READ ONLY; SET LOCAL statement_timeout=60s; SET LOCAL lock_timeout=3s; ... ROLLBACK",
     "matchedPublishedCorpus": true,
     "firstObservationId": "1e6fd691-44ac-4fb7-8c63-7345c274ccfa",
@@ -96878,6 +96878,7 @@
       "works": 288,
       "turns": 380,
       "projects": 244
-    }
+    },
+    "note": "Population relue identique. Ce correctif ne modifie pas le ledger."
   }
 }
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 54e908a8d..0fecef950 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -1,6 +1,10 @@
 # TRA-01 — Suivi de construction

-## Checkpoint courant — 15/12/2026 — finition visuelle de l'inspection
+## Checkpoint courant — 15/12/2026 — hiérarchie finale de l'inspection
+
+La chronologie repliée est inchangée. Le détail déplié est compact : entrée, sortie, cache inclus, parts entrée/sortie, puis requêtes, couverture et segment s'il existe. Une observation de durée seule n'est plus une ligne de requête. Le bandeau permanent de la synthèse est retiré. Source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, BUILD_ID `w9ziWDKddsnH5PTcpHq_h`, port 3100, schéma 033, version `0.0.0-dev`. Les réserves comptables, tarifaires, de grain cognitif, d'observations non additives, d'outillage, de PostgreSQL isolé et B1/B2 restent ouvertes. Réception Morris non prononcée.
+
+## Checkpoint — 15/12/2026 — finition visuelle de l'inspection

 Correctif de présentation du détail uniquement. Source `727e6f78138d81447ee25e139c28ffa000c897c1`, arbre web `9ebb037e0810243ee3d4def05e525bda3a78866b`, BUILD_ID `VEpCDoir2Xh88EPDR35DU`, port 3100, schéma 033, version `0.0.0-dev`. La synthèse n'est pas rouverte. Les réserves comptables et le grain cognitif restent ouverts pour la qualification intégrée. Réception visuelle Morris non prononcée.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 770209d62..f0a8da5c1 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 15/12/2026 — hiérarchie finale de l'inspection FinOps
+
+delivery_id FINOPS-HIERARCHY-2026-12-15. Lane DEV, port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. Source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, BUILD_ID `w9ziWDKddsnH5PTcpHq_h`. Retour arrière : rebuild de `727e6f78138d81447ee25e139c28ffa000c897c1`, arbre `9ebb037e0810243ee3d4def05e525bda3a78866b`, build `VEpCDoir2Xh88EPDR35DU`. RECETTE inchangée : pid 52675, port 3200, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, schéma 032. Population PostgreSQL relue : 2068 observations, inchangée par ce correctif. Aucune migration. Aucun appel fournisseur. Réception Morris NOT PRONOUNCED.
+
 ## ÉTAT COURANT — 15/12/2026 — finition visuelle de l'inspection FinOps

 delivery_id FINOPS-INSPECTION-UX-2026-12-15. Lane DEV, port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. Source `727e6f78138d81447ee25e139c28ffa000c897c1`, arbre web `9ebb037e0810243ee3d4def05e525bda3a78866b`, BUILD_ID `VEpCDoir2Xh88EPDR35DU`. Retour arrière : rebuild de `253fb448219c52fd5cffd82812e3e530c4d3689f`, arbre `96f211b892790db527ae1c3764e283e642ea719f`, build `xEo_pfv8gm825NMoW7out`. RECETTE non modifiée : pid 52675, port 3200, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, schéma 032. Aucune migration. Aucun appel fournisseur. Réception Morris NOT PRONOUNCED.
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
index f29abfa42..7a001c7c5 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
@@ -164,11 +164,6 @@ export function FinOpsConsumptionPanel() {
           </p>
         </header>

-        <p className="finops-1306-banner" data-testid="finops-disclaimer">
-          Données observées Studio — estimations tarifaires locales, non rapprochées d&apos;une
-          facture fournisseur.
-        </p>
-
         <div className="finops-1306-filters" data-testid="finops-filters">
           <select
             className="finops-1306-select"
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index 99807429c..33dbf8433 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -14,8 +14,11 @@ import {
   summarizeFinOpsTimelineGroup,
 } from "@/domains/finops/usage-projection";
 import {
-  estimationCoverageLine,
+  coverageShortLabel,
+  formatSplitPercent,
   presentResourceEffort,
+  tokenSplitPercents,
+  visibleRequestEvents,
 } from "./finops-detail-presentation";
 import "./finops-consumption.css";

@@ -208,6 +211,97 @@ function TokenMeasures(props: {
   );
 }

+function measuredOrNull(metric: MeasuredValue<number>): number | null {
+  return metric.kind === "known" || metric.kind === "partial" ? metric.value : null;
+}
+
+function ExpandedActivity(props: {
+  summary: ReturnType<typeof summarizeFinOpsTimelineGroup>;
+  events: FinOpsTimelineEvent[];
+  requests: string;
+  segment: string | null;
+  operations: Set<string>;
+  correlated: boolean;
+}) {
+  const split = tokenSplitPercents(
+    measuredOrNull(props.summary.inputTokens),
+    measuredOrNull(props.summary.outputTokens),
+  );
+  const partial = props.summary.inputTokens.kind === "partial" || props.summary.outputTokens.kind === "partial";
+  const rows = visibleRequestEvents(props.events);
+  const requestCount = props.summary.requests.kind === "known" || props.summary.requests.kind === "partial"
+    ? props.summary.requests.value
+    : null;
+  const aggregated = rows.length === 1 && (rows[0]?.providerRequests ?? 0) > 1;
+  const ventilationGap = requestCount != null && rows.length > 0 && rows.length < requestCount && !aggregated;
+  return (
+    <div className="finops-detail-inspect">
+      <p className="finops-detail-kicker">Décomposition de la consommation</p>
+      <div className="finops-detail-split">
+        <p><span>Entrée</span><strong>{inspectionTokens(props.summary.inputTokens)}</strong></p>
+        <p><span>Sortie</span><strong>{inspectionTokens(props.summary.outputTokens)}</strong></p>
+        <p><span>Cache inclus</span><strong>{inspectionTokens(props.summary.cachedInputTokens)}</strong></p>
+      </div>
+      {split ? (
+        <>
+          <div className="finops-detail-token-bar" aria-hidden="true">
+            <span style={{ width: `${split.input}%` }} />
+            <span style={{ width: `${split.output}%` }} />
+          </div>
+          <p className="finops-detail-legend">
+            <span><i className="finops-detail-swatch-in" /> Entrée {formatSplitPercent(split.input)}</span>
+            <span>Sortie {formatSplitPercent(split.output)} <i className="finops-detail-swatch-out" /></span>
+          </p>
+          {partial ? <p className="finops-detail-limit">Répartition des tokens recensés.</p> : null}
+        </>
+      ) : null}
+      <div className="finops-detail-facts">
+        <p><span>Requêtes</span><strong>{props.requests}</strong></p>
+        <p><span>Couverture</span><strong>{coverageShortLabel(props.summary.cost.kind)}</strong></p>
+        {props.segment ? <p><span>Segment</span><strong>{props.segment}</strong></p> : null}
+      </div>
+      {rows.length > 0 ? (
+        <section className="finops-detail-observations">
+          <h3>Détail des requêtes</h3>
+          <table className="finops-detail-obs">
+            <thead>
+              <tr>
+                <th>Requête</th>
+                <th>Entrée</th>
+                <th>Sortie</th>
+                <th>Estimation</th>
+              </tr>
+            </thead>
+            <tbody>
+              {rows.map((event, index) => (
+                <tr key={event.id}>
+                  <td>
+                    {aggregated && event.providerRequests
+                      ? `Contribution · ${formatIntegerFr(event.providerRequests)} requêtes`
+                      : String(index + 1).padStart(2, "0")}
+                    {props.operations.size > 1 ? ` · ${finOpsOperationLabel(event.operation)}` : ""}
+                  </td>
+                  <td>{event.inputTokens == null ? "—" : formatIntegerFr(event.inputTokens)}</td>
+                  <td>{event.outputTokens == null ? "—" : formatIntegerFr(event.outputTokens)}</td>
+                  <td>
+                    {event.estimatedCostUsd == null
+                      ? "—"
+                      : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
+                  </td>
+                </tr>
+              ))}
+            </tbody>
+          </table>
+          {aggregated || ventilationGap ? (
+            <p className="finops-detail-limit">Ventilation individuelle non disponible.</p>
+          ) : null}
+        </section>
+      ) : null}
+      {!props.correlated ? <p className="finops-detail-limit">Corrélation de génération non attestée.</p> : null}
+    </div>
+  );
+}
+
 function FinOpsTimeline(props: {
   events: FinOpsTimelineEvent[];
   formatAt: (iso: string) => string;
@@ -244,9 +338,9 @@ function FinOpsTimeline(props: {
           (index): index is number => index != null && index >= 0,
         );
         const segment = segments.length === 1
-          ? `Segment ${String(segments[0]! + 1).padStart(2, "0")}`
+          ? String(segments[0]! + 1).padStart(2, "0")
           : segments.length > 1
-            ? "Plusieurs segments"
+            ? "Plusieurs"
             : null;
         return (
           <div key={group.key} className="finops-detail-timeline-group" data-testid={`finops-timeline-${group.key}`}>
@@ -264,62 +358,14 @@ function FinOpsTimeline(props: {
               <span className="finops-detail-timeline-num">{formatMeasuredUsd(summary.cost)}</span>
             </button>
             {expanded ? (
-              <div className="finops-detail-inspect">
-                <div className="finops-detail-inspect-top">
-                  <article className="finops-detail-mini">
-                    <p className="finops-1306-kpi-label">Estimation Studio</p>
-                    <p className="finops-detail-mini-value">{formatMeasuredUsd(summary.cost)}</p>
-                    <p className="finops-1306-kpi-sub">{estimationCoverageLine(summary.cost.kind)}</p>
-                  </article>
-                  <article className="finops-detail-mini">
-                    <p className="finops-1306-kpi-label">Requêtes fournisseur</p>
-                    <p className="finops-detail-mini-value">{requests}</p>
-                  </article>
-                </div>
-                <article className="finops-detail-mini">
-                  <p className="finops-1306-kpi-label">Consommation de tokens</p>
-                  <TokenMeasures
-                    input={summary.inputTokens}
-                    output={summary.outputTokens}
-                    total={summary.totalTokens}
-                    cache={summary.cachedInputTokens}
-                    showBar
-                  />
-                </article>
-                {segment ? <p className="finops-detail-segment">{segment}</p> : null}
-                <section className="finops-detail-observations">
-                  <h3>Observations individuelles</h3>
-                  <table className="finops-detail-obs">
-                    <thead>
-                      <tr>
-                        <th>Observation</th>
-                        <th>Entrée</th>
-                        <th>Sortie</th>
-                        <th>Estimation</th>
-                      </tr>
-                    </thead>
-                    <tbody>
-                      {group.events.map((event, index) => (
-                        <tr key={event.id}>
-                          <td>
-                            {String(index + 1).padStart(2, "0")}
-                            {event.accountingRole === "DETAIL" ? " · non additif" : ""}
-                            {operations.size > 1 ? ` · ${finOpsOperationLabel(event.operation)}` : ""}
-                          </td>
-                          <td>{event.inputTokens == null ? "—" : formatIntegerFr(event.inputTokens)}</td>
-                          <td>{event.outputTokens == null ? "—" : formatIntegerFr(event.outputTokens)}</td>
-                          <td>
-                            {event.accountingRole === "DETAIL" || event.estimatedCostUsd == null
-                              ? "—"
-                              : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
-                          </td>
-                        </tr>
-                      ))}
-                    </tbody>
-                  </table>
-                </section>
-                {!group.correlated ? <p className="finops-detail-limit">Corrélation de génération non attestée.</p> : null}
-              </div>
+              <ExpandedActivity
+                summary={summary}
+                events={group.events}
+                requests={requests}
+                segment={segment}
+                operations={operations}
+                correlated={group.correlated}
+              />
             ) : null}
           </div>
         );
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
index e2994db0a..e4371607b 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
@@ -721,6 +721,68 @@ button.finops-1306-link {
   border-top: 1px solid #243044;
 }

+.finops-detail-kicker {
+  margin: 0;
+  font-size: 12px;
+  font-weight: 600;
+  color: #c5cedf;
+}
+
+.finops-detail-split {
+  display: grid;
+  grid-template-columns: repeat(3, minmax(0, 1fr));
+  gap: 16px;
+}
+
+.finops-detail-split p,
+.finops-detail-facts p {
+  display: flex;
+  flex-direction: column;
+  gap: 4px;
+  margin: 0;
+}
+
+.finops-detail-split span,
+.finops-detail-facts span,
+.finops-detail-legend {
+  font-size: 12px;
+  color: #8ea0bb;
+}
+
+.finops-detail-split strong,
+.finops-detail-facts strong {
+  font-size: 18px;
+  font-weight: 600;
+  color: #f3f5ff;
+  font-variant-numeric: tabular-nums;
+}
+
+.finops-detail-legend {
+  display: flex;
+  justify-content: space-between;
+  margin: 0;
+}
+
+.finops-detail-legend i {
+  display: inline-block;
+  width: 8px;
+  height: 8px;
+  margin: 0 6px;
+  border-radius: 2px;
+  vertical-align: baseline;
+}
+
+.finops-detail-swatch-in { background: #7c86f0; }
+.finops-detail-swatch-out { background: #3a4d6e; }
+
+.finops-detail-facts {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 28px;
+  padding-top: 10px;
+  border-top: 1px solid #243044;
+}
+
 .finops-detail-inspect-top {
   display: grid;
   grid-template-columns: 1fr 1fr;
@@ -767,6 +829,7 @@ button.finops-1306-link {
 .finops-detail-obs td {
   padding: 7px 8px;
   border-top: 1px solid #243044;
+  text-align: left;
   white-space: nowrap;
 }

diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts b/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
index 79844e9d1..005d64e78 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
@@ -52,3 +52,40 @@ export function estimationCoverageLine(kind: string): string {
   if (kind === "unknown") return "Estimation inconnue";
   return "Estimation non observée";
 }
+
+export function coverageShortLabel(kind: string): string {
+  if (kind === "known") return "Connue";
+  if (kind === "partial") return "Partielle";
+  if (kind === "unknown") return "Inconnue";
+  return "Non observée";
+}
+
+/** Duration rows explain a generation. They are not provider requests. */
+export function isDurationOnlyObservation(limits: readonly string[] | null | undefined): boolean {
+  return limits?.includes("GENERATION_DURATION_ONLY") === true;
+}
+
+export function visibleRequestEvents<T extends { limits: readonly string[] }>(events: readonly T[]): T[] {
+  return events.filter((event) => !isDurationOnlyObservation(event.limits));
+}
+
+/**
+ * Input and output shares of the counted tokens.
+ * Null when the two measures cannot be compared. Cache is not a third share.
+ */
+export function tokenSplitPercents(
+  input: number | null,
+  output: number | null,
+): { input: number; output: number } | null {
+  if (input == null || output == null) return null;
+  if (input < 0 || output < 0) return null;
+  const sum = input + output;
+  if (sum <= 0) return null;
+  const inputPercent = Math.round((input / sum) * 1000) / 10;
+  const outputPercent = Math.round((100 - inputPercent) * 10) / 10;
+  return { input: inputPercent, output: outputPercent };
+}
+
+export function formatSplitPercent(value: number): string {
+  return `${value.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
index 3a86a46ae..9bf505741 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
@@ -1,7 +1,12 @@
 import { describe, expect, it } from "vitest";
 import {
+  coverageShortLabel,
   estimationCoverageLine,
+  formatSplitPercent,
+  isDurationOnlyObservation,
   presentResourceEffort,
+  tokenSplitPercents,
+  visibleRequestEvents,
 } from "../../src/components/finops/finops-detail-presentation";

 describe("presentResourceEffort", () => {
@@ -30,5 +35,35 @@ describe("estimationCoverageLine", () => {
   it("names partial coverage as a subtitle, not a status column", () => {
     expect(estimationCoverageLine("partial")).toBe("Estimation partielle");
     expect(estimationCoverageLine("unknown")).toBe("Estimation inconnue");
+    expect(coverageShortLabel("partial")).toBe("Partielle");
+  });
+});
+
+describe("expanded token split", () => {
+  it("splits the Morris example without counting cache as a third share", () => {
+    expect(tokenSplitPercents(16732, 1381)).toEqual({ input: 92.4, output: 7.6 });
+    expect(formatSplitPercent(92.4)).toBe("92,4 %");
+  });
+
+  it("keeps a pure input or pure output comparable", () => {
+    expect(tokenSplitPercents(100, 0)).toEqual({ input: 100, output: 0 });
+    expect(tokenSplitPercents(0, 40)).toEqual({ input: 0, output: 100 });
+  });
+
+  it("does not invent a proportion when a measure is missing or the denominator is zero", () => {
+    expect(tokenSplitPercents(null, 10)).toBeNull();
+    expect(tokenSplitPercents(0, 0)).toBeNull();
+    expect(tokenSplitPercents(null, null)).toBeNull();
+  });
+});
+
+describe("visibleRequestEvents", () => {
+  it("drops a duration-only companion and keeps a request whose consumption is unknown", () => {
+    const rows = visibleRequestEvents([
+      { id: "req", limits: ["MODEL_APPLIED_UNVERIFIED"], inputTokens: null },
+      { id: "dur", limits: ["GENERATION_DURATION_ONLY"], inputTokens: null },
+    ]);
+    expect(rows.map((row) => row.id)).toEqual(["req"]);
+    expect(isDurationOnlyObservation(["GENERATION_DURATION_ONLY"])).toBe(true);
   });
 });
```

## Verdict

FINOPS FINAL UX FINISHING DELIVERED ON DEV — READY FOR INDEPENDENT REVIEW AND MORRIS FINAL ACCEPTANCE.

Non prononcé : réception Morris, TRA-01 CLOSED, qualification intégrée, ML5 CLOSED, R5 CLOSED, R6, N08, ADOPTED, STABLE.

ChatGPT lit ce handoff, le commit 26b012522, les captures cycle-hierarchie-* et l'export, puis juge la hiérarchie du détail déplié.
