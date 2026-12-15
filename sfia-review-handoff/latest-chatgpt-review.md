# Review Pack FULL — TRA-01 qualification intégrée et livraison RECETTE

Date : 15/12/2026, 17:05 Europe/Paris
Cycle : 8 — Delivery / implémentation · Profil Critical
Verdict : **TRA-01 INTEGRATED QUALIFICATION COMPLETED — CANDIDATE DELIVERED ON DEV AND RECETTE — READY FOR INDEPENDENT REVIEW AND MORRIS RECETTE ACCEPTANCE**

B1/B2 OPEN · TRA-01 IN PROGRESS / NOT MERGED · N08 NOT RUN · ML5 OPEN · R5 IN PROGRESS · NO RELEASE · NOT ADOPTED · MORRIS RECETTE ACCEPTANCE PENDING

## 1. Objectif

Clôturer le macro-lot TRA-01 sur le candidat unique : micro-correctifs FinOps UX-01/UX-02, correction du numérateur de couverture, qualification intégrée, migration RECETTE 032→033, livraison DEV+RECETTE, preuves et handoff. Aucune PR ni merge dans ce cycle.

## 2. Local Git Truth

- Repo : mcleland147/sfia-workspace (worktree /Users/morris/Projects/sfia-wt-next-observability-finops)
- Branche : feat/next-observability-finops
- HEAD : 56381ab29dae428b164c3a04da5c59b9f88e84d3 (poussé origin)
- Base main : e5fe0de5fde9f35de073f3f4116cbdc318b0f26d
- Commit documentaire préalable : ce40ad3beb08e64f88ae1aaf4813c7aedd2de0ae (docs seuls)
- Arbre web candidat : 8f333099a89d2e9980894cc84a4eb965c4cb90e1

## 3. Micro-correctifs

| ID | Résultat | Preuve |
| --- | --- | --- |
| UX-01 | PASS | Grille 3 colonnes Requêtes fournisseur / Couverture de l'estimation / Segment associé ; capture cycle-qualif-dev-detail-ux01.png |
| UX-02 | PASS | Activité récente « Luna · Terra (demandés) » ; snapshot navigateur DEV |
| COV-01 | PASS | KPI « 698/709 estimées · 98 % » ; `rowHasAttestedFinancialEstimate` exclut PARTIAL sans montant |

## 4. Matrice qualification (synthèse)

| Ensemble | Verdict | Preuve principale | Réserve |
| --- | --- | --- | --- |
| 1 Socle | QUALIFIED WITH RESERVES | tra01-accounting-consolidation.pg.test.ts 9/9 ; ledger unique | C1 SDK / census HTTP |
| 2 LIVE | QUALIFIED WITH RESERVES | Acquis Morris + suites historiques 63 PASS (non rejouées exhaustivement ce cycle) | B1/B2 → N08 |
| 3 FinOps | QUALIFIED WITH RESERVES | DEV navigateur + export JSON + réconciliation DEV | FIN-05 grain CognitiveWork ; 0 % estimations complètes |

## 5. Tests et CI

- `npm run lint` : PASS (warnings préexistants)
- `npm run build` : PASS (BUILD_ID 0-Rpg-Q32GoyN4SZztmNa)
- Unit FinOps : ml5-finops-detail-presentation + ml5-finops-usage-projection 40/40 PASS
- PG isolé tra01-accounting-consolidation : 9/9 PASS (DSN CI / base jetable via qualify-local)
- `npm run ci:qualify` : LOCAL_CI_QUALIFICATION_COMPLETE (synthetic snapshot)
- `npm run test:unit` global : 20 échecs hors delta FinOps (préexistants / hors périmètre actif) — non masqués

## 6. Migration RECETTE

- Avant : schéma 032, 1824 observations provider_usage_observations
- Sauvegarde : recette-pre-tra01-033-20261215T155721Z.dump (SHA-256 6874d874…)
- Restauration drill : OK sur sfia_next_recette_restore_drill
- Après 033 : colonnes accounting_scope_id, accounting_role, observed_at, observation_context + contrainte + index ; comptage 1824 inchangé

## 7. Identités runtime

**DEV** : http://127.0.0.1:3100 · SHA 56381ab29 · BUILD 0-Rpg-Q32GoyN4SZztmNa · PG 5433 schéma 033
**RECETTE** : http://127.0.0.1:3200 · même SHA/BUILD · PG 5434 schéma 033 · LaunchAgent ml4d-ux004

## 8. Export JSON

`construction/chantiers-actifs/observabilite-et-finops/finition-consommation-et-couts/preuves/dev-finops.json`
SHA-256 af8b8c812f9db7384886a18ebf35b392a968e22f841597513147a5b0f3983738 (métadonnées cycle + corpus inchangé)

Captures : preuves/captures/cycle-qualif-dev-synthese.png, cycle-qualif-dev-detail-ux01.png

## 9. Fake / Real

- PostgreSQL DEV/RECETTE : REAL lecture seule / migration RECETTE réelle sur dataset opérateur
- SDK/HTTP fournisseur : non consommé ce cycle (N08 hors périmètre)
- Navigateur DEV : authentifié REAL lane DEV
- RECETTE login : HTTP 200 ; parcours métier Morris à compléter

## 10. Diff code cycle (commit 56381ab29)

```diff
commit 56381ab29dae428b164c3a04da5c59b9f88e84d3
Author: Morris Cleland <morris@Host-001.lan>
Date:   Tue Dec 15 16:55:00 2026 +0100

    fix(next): TRA-01 FinOps UX-01/UX-02 and coverage numerator

    Align expanded detail facts to full-width token columns, normalize multi-model requested provenance in recent activity, and count only financially attested rows in estimation availability.

    Co-authored-by: Grok Build <cursoragent@cursor.com>

diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index 33dbf8433..97b375297 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -255,10 +255,18 @@ function ExpandedActivity(props: {
           {partial ? <p className="finops-detail-limit">Répartition des tokens recensés.</p> : null}
         </>
       ) : null}
-      <div className="finops-detail-facts">
-        <p><span>Requêtes</span><strong>{props.requests}</strong></p>
-        <p><span>Couverture</span><strong>{coverageShortLabel(props.summary.cost.kind)}</strong></p>
-        {props.segment ? <p><span>Segment</span><strong>{props.segment}</strong></p> : null}
+      <div
+        className={
+          props.segment
+            ? "finops-detail-facts finops-detail-facts-cols-3"
+            : "finops-detail-facts finops-detail-facts-cols-2"
+        }
+      >
+        <p><span>Requêtes fournisseur</span><strong>{props.requests}</strong></p>
+        <p><span>Couverture de l&apos;estimation</span><strong>{coverageShortLabel(props.summary.cost.kind)}</strong></p>
+        {props.segment ? (
+          <p><span>Segment associé</span><strong>{props.segment}</strong></p>
+        ) : null}
       </div>
       {rows.length > 0 ? (
         <section className="finops-detail-observations">
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
index e4371607b..d145f5508 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
@@ -776,13 +776,20 @@ button.finops-1306-link {
 .finops-detail-swatch-out { background: #3a4d6e; }

 .finops-detail-facts {
-  display: flex;
-  flex-wrap: wrap;
-  gap: 28px;
+  display: grid;
+  gap: 16px;
   padding-top: 10px;
   border-top: 1px solid #243044;
 }

+.finops-detail-facts-cols-3 {
+  grid-template-columns: repeat(3, minmax(0, 1fr));
+}
+
+.finops-detail-facts-cols-2 {
+  grid-template-columns: repeat(2, minmax(0, 1fr));
+}
+
 .finops-detail-inspect-top {
   display: grid;
   grid-template-columns: 1fr 1fr;
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts b/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
index 005d64e78..805d5a148 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-detail-presentation.ts
@@ -16,6 +16,24 @@ function capitalizeWord(value: string): string {
  * One provenance mark when the model and the effort share it.
  * A requested resource is never shown as applied.
  */
+/** Several models sharing the same requested provenance — one suffix. */
+export function presentModelsProvenance(
+  resources: Array<string | null | undefined>,
+): string {
+  const parts = [...new Set(resources.filter((value): value is string => Boolean(value)))].map(
+    splitProvenance,
+  );
+  if (parts.length === 0) return "—";
+  const allRequested = parts.every((part) => part.requested);
+  const noneRequested = parts.every((part) => !part.requested);
+  const names = parts.map((part) => part.name).join(" · ");
+  if (allRequested) {
+    return parts.length === 1 ? `${names} (demandé)` : `${names} (demandés)`;
+  }
+  if (noneRequested) return names;
+  return parts.map((part) => (part.requested ? `${part.name} (demandé)` : part.name)).join(" · ");
+}
+
 export function presentResourceEffort(
   resources: Array<string | null | undefined>,
   efforts: Array<string | null | undefined>,
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index ab25517df..7c114c66d 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -412,21 +412,27 @@ export function finOpsShortModelLabel(label: string | null | undefined): string
   return displayModelShort(label);
 }

+export function rowHasAttestedFinancialEstimate(row: {
+  costCoverage?: string;
+  estimatedCostUsd?: string | null;
+}): boolean {
+  if (row.costCoverage !== "KNOWN" && row.costCoverage !== "PARTIAL") return false;
+  if (row.estimatedCostUsd == null) return false;
+  return Number.isFinite(Number(row.estimatedCostUsd));
+}
+
 export function sumBillableProviderRequests(
   rows: Array<{
     providerRequests: number | null;
     limitsJson?: string[] | null;
     costCoverage?: string;
+    estimatedCostUsd?: string | null;
   }>,
   opts?: { onlyWithObservedCost?: boolean },
 ): number {
   return rows.reduce((acc, r) => {
     if (!isBillableFinOpsObservationRow(r)) return acc;
-    if (
-      opts?.onlyWithObservedCost &&
-      r.costCoverage !== "KNOWN" &&
-      r.costCoverage !== "PARTIAL"
-    ) {
+    if (opts?.onlyWithObservedCost && !rowHasAttestedFinancialEstimate(r)) {
       return acc;
     }
     const pr = r.providerRequests;
@@ -744,8 +750,8 @@ export function projectFinOpsWorkMeasures(rows: FinOpsMeasureRow[]) {

 /**
  * Observation coverage: share of *recorded* provider requests that have *some*
- * cost observation (KNOWN or PARTIAL). PARTIAL still counts as observed — not as
- * financially complete.
+ * financial estimate attested on the row (KNOWN or PARTIAL with amount). PARTIAL
+ * without amount is recensed but not counted as availability.
  *
  * The denominator is the observation set, not a proven complete HTTP-emission
  * census. Without an independent emission census, never present coverage as a
@@ -755,6 +761,7 @@ export function computeMeasureCoveragePercent(
   rows: Array<{
     costCoverage: string;
     providerRequests: number | null;
+    estimatedCostUsd?: string | null;
     limitsJson?: string[] | null;
   }>,
   opts?: { emissionCensusComplete?: boolean },
@@ -770,7 +777,7 @@ export function computeMeasureCoveragePercent(
       continue;
     }
     totalReq += r.providerRequests;
-    if (r.costCoverage === "KNOWN" || r.costCoverage === "PARTIAL") {
+    if (rowHasAttestedFinancialEstimate(r)) {
       observedReq += r.providerRequests;
     }
   }
@@ -1160,8 +1167,21 @@ export function uniqueModelsLabel(models: Iterable<string | null | undefined>):
     else current.plain = true;
     flags.set(base, current);
   }
-  const labels = [...flags.entries()].map(([base, state]) =>
-    state.plain ? base : `${base} (demandé)`,
-  );
-  return labels.sort().join(" · ") || "—";
+  const entries = [...flags.entries()]
+    .sort(([a], [b]) => a.localeCompare(b, "fr"))
+    .map(([base, state]) => ({
+      name: base,
+      requested: state.requested && !state.plain,
+    }));
+  if (entries.length === 0) return "—";
+  const allRequested = entries.every((entry) => entry.requested);
+  const noneRequested = entries.every((entry) => !entry.requested);
+  const names = entries.map((entry) => entry.name).join(" · ");
+  if (allRequested) {
+    return entries.length === 1 ? `${names} (demandé)` : `${names} (demandés)`;
+  }
+  if (noneRequested) return names;
+  return entries
+    .map((entry) => (entry.requested ? `${entry.name} (demandé)` : entry.name))
+    .join(" · ");
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
index 9bf505741..ccf334e61 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-detail-presentation.test.ts
@@ -4,11 +4,23 @@ import {
   estimationCoverageLine,
   formatSplitPercent,
   isDurationOnlyObservation,
+  presentModelsProvenance,
   presentResourceEffort,
   tokenSplitPercents,
   visibleRequestEvents,
 } from "../../src/components/finops/finops-detail-presentation";

+describe("presentModelsProvenance", () => {
+  it("groups several requested models under one provenance mark", () => {
+    expect(presentModelsProvenance(["Luna (demandé)", "Terra (demandé)"])).toBe(
+      "Luna · Terra (demandés)",
+    );
+    expect(presentModelsProvenance(["Luna (demandé)"])).toBe("Luna (demandé)");
+    expect(presentModelsProvenance(["Luna", "Terra"])).toBe("Luna · Terra");
+    expect(presentModelsProvenance(["Luna (demandé)", "Terra"])).toBe("Luna (demandé) · Terra");
+  });
+});
+
 describe("presentResourceEffort", () => {
   it("mentions a shared requested provenance once", () => {
     expect(presentResourceEffort(["Luna (demandé)"], ["moyen (demandé)"])).toBe(
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
index 58e639842..72692ee2c 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
@@ -47,6 +47,7 @@ import {
   effectiveFinOpsProjectId,
   finOpsResourceBucket,
   periodStartDate,
+  uniqueModelsLabel,
   summarizeFinOpsTimelineGroup,
   effectiveFinOpsProjectIdForWork,
   parseFinOpsPeriodDays,
@@ -155,6 +156,15 @@ describe("ML5 E06 — FinOps usage projection", () => {
     expect(finOpsShortModelLabel("non vérifié")).toBe("non vérifié");
   });

+  it("uniqueModelsLabel groups a shared requested provenance", () => {
+    expect(uniqueModelsLabel(["gpt-6-luna (demandé)", "gpt-6.1-terra (demandé)"])).toBe(
+      "Luna · Terra (demandés)",
+    );
+    expect(uniqueModelsLabel(["gpt-6-luna (demandé)", "gpt-6.1-terra"])).toBe(
+      "Luna (demandé) · Terra",
+    );
+  });
+
   it("computeMeasureCoveragePercent handles empty", () => {
     expect(computeMeasureCoveragePercent([]).kind).toBe("empty");
   });
@@ -165,7 +175,7 @@ describe("ML5 E06 — FinOps usage projection", () => {
     ]);
     expect(unknown.kind).toBe("unknown");
     const mixed = computeMeasureCoveragePercent([
-      { costCoverage: "KNOWN", providerRequests: 2 },
+      { costCoverage: "KNOWN", providerRequests: 2, estimatedCostUsd: "1" },
       { costCoverage: "UNKNOWN", providerRequests: null },
     ]);
     expect(mixed.kind).toBe("partial");
@@ -173,18 +183,17 @@ describe("ML5 E06 — FinOps usage projection", () => {
   });

   it("estimation completeness excludes PARTIAL from fully-known rate", () => {
-    // Without independent emission census, observation coverage stays PARTIAL.
     const obs = computeMeasureCoveragePercent([
-      { costCoverage: "KNOWN", providerRequests: 2 },
+      { costCoverage: "KNOWN", providerRequests: 2, estimatedCostUsd: "1" },
       { costCoverage: "PARTIAL", providerRequests: 2 },
     ]);
     expect(obs.kind).toBe("partial");
-    if (obs.kind === "partial") expect(obs.value).toBe(100);
+    if (obs.kind === "partial") expect(obs.value).toBe(50);

     const obsCensus = computeMeasureCoveragePercent(
       [
-        { costCoverage: "KNOWN", providerRequests: 2 },
-        { costCoverage: "PARTIAL", providerRequests: 2 },
+        { costCoverage: "KNOWN", providerRequests: 2, estimatedCostUsd: "1" },
+        { costCoverage: "PARTIAL", providerRequests: 2, estimatedCostUsd: "0.5" },
       ],
       { emissionCensusComplete: true },
     );
@@ -409,8 +418,8 @@ describe("ML5 E06 — FinOps usage projection", () => {
     const tokens = aggregateTokenTotal(rows);
     expect(tokens.kind).not.toBe("known");
     expect(sumBillableProviderRequests(rows)).toBe(2);
-    // PARTIAL+USAGE_UNKNOWN still has coverage class PARTIAL → counted in measured census.
-    expect(sumBillableProviderRequests(rows, { onlyWithObservedCost: true })).toBe(2);
+    // PARTIAL without amount is recensed but not financially attested.
+    expect(sumBillableProviderRequests(rows, { onlyWithObservedCost: true })).toBe(1);
     expect(
       sumBillableProviderRequests(
         rows.map((r) =>
```

## 11. Intégration Git (préparation)

Branche 65+ commits ahead main ; workflow sfia-studio-next-ci.yml ; gate Required Gate attendu au cycle merge futur. Aucune PR créée.

## 12. Décision Morris attendue

Réception du candidat sur http://127.0.0.1:3200 puis GO cycle merge unique (commit si besoin, PR, CI, merge, post-merge).
