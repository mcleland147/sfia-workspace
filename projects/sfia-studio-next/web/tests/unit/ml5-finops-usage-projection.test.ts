import { describe, expect, it } from "vitest";
import type { FinOpsTimelineEvent } from "@/domains/finops/usage-projection";

function event(id: string, generationId: string | null, at: string): FinOpsTimelineEvent {
  return {
    id,
    at,
    operation: "nora.generate_reply",
    model: "gpt-6-luna (demandé)",
    effort: "moyen",
    status: "succeeded",
    costCoverage: "PARTIAL",
    generationId,
    segmentIndex: 0,
    accountingRole: "CONTRIBUTION",
    limits: [],
    inputTokens: 10,
    outputTokens: 2,
    cachedInputTokens: 0,
    providerRequests: 1,
    estimatedCostUsd: 0.0042,
  };
}
import {
  aggregateEstimatedCost,
  classifyObservedWorkCounts,
  costPerObservedCompletedWork,
  finOpsConfirmedValueLabel,
  finOpsShortModelLabel,
  aggregateTokenTotal,
  computeEstimationCompletenessPercent,
  computeMeasureCoveragePercent,
  sumBillableProviderRequests,
  formatMeasuredUsd,
  finOpsDailyChartScaleMax,
  finOpsDailyChartYTicks,
  finOpsDailyXAxisLabels,
  formatModelBreakdownCost,
  formatUsdAxisFr,
  formatUsdFr,
  groupFinOpsTimeline,
  mapCognitiveResultLabel,
  finOpsMeasureCoverageSubtext,
  finOpsOperationLabel,
  observationMatchesFinOpsModel,
  finOpsModelDisplayLabel,
  effectiveFinOpsProjectId,
  finOpsResourceBucket,
  periodStartDate,
  uniqueModelsLabel,
  summarizeFinOpsTimelineGroup,
  effectiveFinOpsProjectIdForWork,
  parseFinOpsPeriodDays,
  resolveObservedProjectId,
  resolvePersonalSettingsActive,
  tokenTotalForRow,
} from "@/domains/finops/usage-projection";

describe("ML5 E06 — FinOps usage projection", () => {
  it("parseFinOpsPeriodDays defaults to 30", () => {
    expect(parseFinOpsPeriodDays(null)).toBe(30);
    expect(parseFinOpsPeriodDays("7")).toBe(7);
    expect(parseFinOpsPeriodDays("999")).toBe(30);
  });

  it("aggregateEstimatedCost returns partial when any row is PARTIAL", () => {
    const r = aggregateEstimatedCost([
      { estimatedCostUsd: "1.5", costCoverage: "KNOWN" },
      { estimatedCostUsd: "0.5", costCoverage: "PARTIAL" },
    ]);
    expect(r.kind).toBe("partial");
    if (r.kind === "partial") expect(r.value).toBeCloseTo(2);
  });

  it("aggregateEstimatedCost never invents zero when all costs unknown", () => {
    const r = aggregateEstimatedCost([
      { estimatedCostUsd: null, costCoverage: "UNKNOWN" },
      { estimatedCostUsd: null, costCoverage: "UNKNOWN" },
    ]);
    expect(r.kind).toBe("unknown");
    expect(formatMeasuredUsd(r)).toBe("Inconnu");
  });

  it("aggregateTokenTotal returns unknown when token rows incomplete", () => {
    const r = aggregateTokenTotal([
      { totalTokens: null, inputTokens: 10, outputTokens: null },
    ]);
    expect(r.kind).not.toBe("known");
    expect(formatMeasuredUsd({ kind: "unknown" })).toBe("Inconnu");
  });

  it("tokenTotalForRow uses input+output only when both present", () => {
    expect(tokenTotalForRow({ totalTokens: 5, inputTokens: 1, outputTokens: 1 })).toBe(5);
    expect(tokenTotalForRow({ totalTokens: null, inputTokens: 3, outputTokens: 4 })).toBe(7);
    expect(tokenTotalForRow({ totalTokens: null, inputTokens: 3, outputTokens: null })).toBeNull();
    expect(
      tokenTotalForRow({
        totalTokens: 12,
        inputTokens: 10,
        outputTokens: 4,
      }),
    ).toBe(12);
  });

  it("keeps an unattributed observation from turning the completed count into a known zero", () => {
    const mixed = classifyObservedWorkCounts({
      statuses: ["COMPLETE", "OPEN"],
      results: [
        { workStatus: "COMPLETE", sufficiency: "SUFFICIENT", productionStatus: "COMPLETE" },
        { workStatus: "OPEN" },
      ],
      unattributedBillable: 3,
      hasAnyObservation: true,
    });
    expect(mixed.completed.kind).toBe("partial");
    if (mixed.completed.kind === "partial") {
      expect(mixed.completed.value).toBe(1);
      expect(mixed.completed.note).toContain("Observations non attribuées : 3");
      expect(mixed.completed.note).toContain("Non déterminé : 1");
    }
    expect(
      costPerObservedCompletedWork({
        cost: { kind: "known", value: 1.2 },
        completed: mixed.completed,
      }).kind,
    ).toBe("unknown");
  });

  it("keeps the global ratio only when every billable observation is linked", () => {
    const completed = classifyObservedWorkCounts({
      statuses: ["COMPLETE", "COMPLETE"],
      results: [
        { workStatus: "COMPLETE", sufficiency: "SUFFICIENT", productionStatus: "COMPLETE" },
        { workStatus: "COMPLETE", sufficiency: "SUFFICIENT", productionStatus: "COMPLETE" },
      ],
      unattributedBillable: 0,
      hasAnyObservation: true,
    }).completed;
    const ratio = costPerObservedCompletedWork({
      cost: { kind: "partial", value: 2 },
      completed,
    });
    expect(completed).toEqual({ kind: "known", value: 2 });
    expect(ratio.kind).toBe("partial");
    if (ratio.kind === "partial") {
      expect(ratio.value).toBe(1);
      expect(ratio.note).toContain("global");
    }
  });

  it("does not present a requested model or effort as confirmed", () => {
    expect(
      finOpsConfirmedValueLabel({ applied: "UNVERIFIED", requested: "medium" }),
    ).toBe("medium (demandé)");
    expect(finOpsShortModelLabel("gpt-6.1-terra (demandé)")).toBe("Terra (demandé)");
    expect(finOpsShortModelLabel("non vérifié")).toBe("non vérifié");
  });

  it("uniqueModelsLabel groups a shared requested provenance", () => {
    expect(uniqueModelsLabel(["gpt-6-luna (demandé)", "gpt-6.1-terra (demandé)"])).toBe(
      "Luna · Terra (demandés)",
    );
    expect(uniqueModelsLabel(["gpt-6-luna (demandé)", "gpt-6.1-terra"])).toBe(
      "Luna (demandé) · Terra",
    );
  });

  it("computeMeasureCoveragePercent handles empty", () => {
    expect(computeMeasureCoveragePercent([]).kind).toBe("empty");
  });

  it("computeMeasureCoveragePercent does not assume request count 1", () => {
    const unknown = computeMeasureCoveragePercent([
      { costCoverage: "KNOWN", providerRequests: null },
    ]);
    expect(unknown.kind).toBe("unknown");
    const mixed = computeMeasureCoveragePercent([
      { costCoverage: "KNOWN", providerRequests: 2, estimatedCostUsd: "1" },
      { costCoverage: "UNKNOWN", providerRequests: null },
    ]);
    expect(mixed.kind).toBe("partial");
    if (mixed.kind === "partial") expect(mixed.value).toBe(100);
  });

  it("estimation completeness excludes PARTIAL from fully-known rate", () => {
    const obs = computeMeasureCoveragePercent([
      { costCoverage: "KNOWN", providerRequests: 2, estimatedCostUsd: "1" },
      { costCoverage: "PARTIAL", providerRequests: 2 },
    ]);
    expect(obs.kind).toBe("partial");
    if (obs.kind === "partial") expect(obs.value).toBe(50);

    const obsCensus = computeMeasureCoveragePercent(
      [
        { costCoverage: "KNOWN", providerRequests: 2, estimatedCostUsd: "1" },
        { costCoverage: "PARTIAL", providerRequests: 2, estimatedCostUsd: "0.5" },
      ],
      { emissionCensusComplete: true },
    );
    expect(obsCensus.kind).toBe("known");
    if (obsCensus.kind === "known") expect(obsCensus.value).toBe(100);

    const fin = computeEstimationCompletenessPercent([
      { costCoverage: "KNOWN", providerRequests: 2 },
      { costCoverage: "PARTIAL", providerRequests: 2 },
    ]);
    expect(fin.kind).toBe("partial");
    if (fin.kind === "partial") expect(fin.value).toBe(50);
  });

  it("resolvePersonalSettingsActive maps settings routes", () => {
    expect(resolvePersonalSettingsActive("/settings/integrations")).toBe("integrations");
    expect(resolvePersonalSettingsActive("/settings/consumption/travaux/x")).toBe("consumption");
    expect(resolvePersonalSettingsActive("/portfolio")).toBeNull();
  });

  it("keeps a small positive cost visible and a true zero distinct", () => {
    expect(formatUsdFr(0.0042)).toBe("0,0042 $");
    expect(formatUsdFr(0.0000002)).toBe("< 0,000001 $");
    expect(formatUsdFr(0.0000002)).not.toBe("0,00 $");
    expect(formatUsdFr(0)).toBe("0,00 $");
    expect(formatUsdFr(1.2)).toContain("1,20");
  });

  it("scales a fractional chart from zero without a one-dollar floor", () => {
    expect(finOpsDailyChartScaleMax([0.02, null])).toBe(0.02);
    const ticks = finOpsDailyChartYTicks(0.02);
    expect(ticks[0]).toBeGreaterThan(0);
    expect(ticks[0]).toBeLessThan(1);
    expect(ticks[ticks.length - 1]).toBe(0);
  });

  it("qualifies a sufficient open work as finished and a running work as active", () => {
    expect(
      mapCognitiveResultLabel({
        workStatus: "OPEN",
        sufficiency: "SUFFICIENT",
        productionStatus: "COMPLETE",
      }),
    ).toBe("Abouti");
    expect(mapCognitiveResultLabel({ workStatus: "RUNNING" })).toBe("En cours");
    expect(mapCognitiveResultLabel({ workStatus: "OPEN" })).toBe("Non déterminé");
    expect(mapCognitiveResultLabel({ workStatus: "COMPLETE" })).toBe("Non déterminé");
    expect(mapCognitiveResultLabel({ workStatus: "SUSPENDED", interruptCause: "AWAIT_PILOT" })).toBe(
      "Non déterminé",
    );
    expect(mapCognitiveResultLabel({ workStatus: "SUSPENDED", interruptCause: "PROCESS_OR_LEASE_INTERRUPT" })).toBe(
      "Interrompu",
    );
    expect(
      mapCognitiveResultLabel({ workStatus: "COMPLETE", sufficiency: "INSUFFICIENT", productionStatus: "PARTIAL" }),
    ).toBe("Partiellement abouti");
  });

  it("groups timeline rows only when they share a generation", () => {
    const groups = groupFinOpsTimeline([
      event("a", "g1", "2026-12-15T09:00:00.000Z"),
      event("b", "g1", "2026-12-15T09:00:01.000Z"),
      event("c", null, "2026-12-15T09:00:02.000Z"),
    ]);
    expect(groups).toHaveLength(2);
    expect(groups[0]?.events.map((row) => row.id)).toEqual(["a", "b"]);
    expect(groups[1]?.correlated).toBe(false);
    const partial = summarizeFinOpsTimelineGroup([
      event("a", "g1", "2026-12-15T09:00:00.000Z"),
      {
        ...event("b", "g1", "2026-12-15T09:00:01.000Z"),
        estimatedCostUsd: null,
        costCoverage: "UNKNOWN",
        limits: ["GENERATION_DURATION_ONLY"],
      },
    ]);
    expect(partial.cost.kind).toBe("partial");
    if (partial.cost.kind === "partial") expect(partial.cost.value).toBeCloseTo(0.0042);
    expect(finOpsResourceBucket({ operation: "public_web.isolated_search", modelRequested: "gpt-6.1-terra" })).toBe(
      "WEB",
    );
    const start = periodStartDate(7, new Date("2026-12-15T15:00:00.000Z"));
    expect(start.toISOString()).toBe("2026-12-09T00:00:00.000Z");
    expect(
      effectiveFinOpsProjectId({
        observationProjectId: null,
        workProjectId: null,
        turnProjectId: null,
      }),
    ).toBeNull();
  });

  it("formatUsdAxisFr uses compact dollars for chart ticks", () => {
    expect(formatUsdAxisFr(3)).toBe("3 $");
    expect(formatUsdAxisFr(0)).toBe("0 $");
  });

  it("finOpsDailyXAxisLabels uses the inclusive calendar window", () => {
    expect(finOpsDailyXAxisLabels(30, new Date("2026-12-15T12:00:00.000Z"))).toEqual({
      start: "16 nov.",
      mid: "30 nov.",
      end: "15 déc.",
    });
  });

  it("finOpsDailyChartYTicks descends from scale max", () => {
    const ticks = finOpsDailyChartYTicks(2.4);
    expect(ticks[0]).toBe(3);
    expect(ticks[ticks.length - 1]).toBe(0);
  });

  it("formatModelBreakdownCost never shows zero for unknown coverage", () => {
    expect(formatModelBreakdownCost({ costUsd: null, coverage: "UNKNOWN" })).toBe("Inconnu");
    expect(formatModelBreakdownCost({ costUsd: 1.2, coverage: "PARTIAL" })).toContain("1,20");
  });

  it("uses a turn project only when the observation and the work have none", () => {
    expect(
      effectiveFinOpsProjectId({
        observationProjectId: null,
        workProjectId: null,
        turnProjectId: "proj_a",
      }),
    ).toBe("proj_a");
    expect(
      effectiveFinOpsProjectId({
        observationProjectId: "proj_b",
        workProjectId: null,
        turnProjectId: "proj_a",
      }),
    ).toBe("proj_b");
    expect(
      effectiveFinOpsProjectId({
        observationProjectId: "proj_b",
        workProjectId: "proj_a",
      }),
    ).toBeNull();
  });

  it("does not treat UNVERIFIED as the model selected by a filter", () => {
    expect(
      observationMatchesFinOpsModel(
        { modelApplied: "UNVERIFIED", modelRequested: "gpt-6-luna" },
        "gpt-6-luna",
      ),
    ).toBe(true);
    expect(
      observationMatchesFinOpsModel(
        { modelApplied: "UNVERIFIED", modelRequested: "gpt-6-luna" },
        "UNVERIFIED",
      ),
    ).toBe(false);
    expect(
      observationMatchesFinOpsModel(
        { modelApplied: "gpt-6.1-terra", modelRequested: "gpt-6-luna" },
        "terra",
      ),
    ).toBe(true);
  });

  it("labels known provider operations without inventing a purpose", () => {
    expect(finOpsOperationLabel("nora.generate_reply")).toBe(
      "Génération d'une réponse par Nora",
    );
    expect(finOpsOperationLabel("public_web.isolated_search")).toBe(
      "Recherche web publique",
    );
    expect(finOpsOperationLabel("audio.composer_dictation")).toBe(
      "Transcription d'une dictée",
    );
    expect(finOpsOperationLabel("embeddings.derived_query")).toBe(
      "Embedding d'une recherche dérivée",
    );
    expect(finOpsOperationLabel("nora.specialist_read")).toBe("Lecture déléguée au spécialiste");
    expect(finOpsOperationLabel("custom.operation")).toBe("Opération non cataloguée");
  });

  it("finOpsMeasureCoverageSubtext explains zero KNOWN estimation with observed requests", () => {
    const sub = finOpsMeasureCoverageSubtext({
      totalRequests: 4,
      measuredRequests: 4,
      estimationCompletenessPercent: { kind: "partial", value: 0 },
    });
    expect(sub).toContain("partielles ou inconnues");
    expect(sub).not.toContain("PARTIAL");
    expect(sub).not.toContain("estimation connue 0");
  });

  it("excludes HTTP attempt correlation rows from cost and request totals", () => {
    const rows = [
      {
        estimatedCostUsd: "2.00",
        costCoverage: "KNOWN",
        totalTokens: 100,
        inputTokens: 60,
        outputTokens: 40,
        providerRequests: 1,
        limitsJson: ["MULTI_HTTP_ATTEMPT_AGGREGATE"],
      },
      {
        estimatedCostUsd: null,
        costCoverage: "PARTIAL",
        totalTokens: null,
        inputTokens: null,
        outputTokens: null,
        providerRequests: null,
        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY", "HTTP_ATTEMPT_USAGE_UNKNOWN"],
      },
      {
        // E2-REL-05 — USAGE_UNKNOWN alone is NOT a correlation companion; keep in request census.
        estimatedCostUsd: null,
        costCoverage: "PARTIAL",
        totalTokens: null,
        inputTokens: null,
        outputTokens: null,
        providerRequests: 1,
        limitsJson: ["HTTP_ATTEMPT_USAGE_UNKNOWN"],
      },
    ];
    const cost = aggregateEstimatedCost(rows);
    expect(cost.kind).toBe("partial");
    if (cost.kind === "partial") expect(cost.value).toBeCloseTo(2);
    const tokens = aggregateTokenTotal(rows);
    expect(tokens.kind).not.toBe("known");
    expect(sumBillableProviderRequests(rows)).toBe(2);
    // PARTIAL without amount is recensed but not financially attested.
    expect(sumBillableProviderRequests(rows, { onlyWithObservedCost: true })).toBe(1);
    expect(
      sumBillableProviderRequests(
        rows.map((r) =>
          r.limitsJson?.includes("HTTP_ATTEMPT_USAGE_UNKNOWN") &&
          !r.limitsJson?.includes("HTTP_ATTEMPT_CORRELATION_ONLY")
            ? { ...r, costCoverage: "UNKNOWN", providerRequests: 1 }
            : r,
        ),
        { onlyWithObservedCost: true },
      ),
    ).toBe(1);
  });

  it("E2-REL-05 — effectiveFinOpsProjectId refuses obs≠work conflict", () => {
    expect(
      effectiveFinOpsProjectId({ observationProjectId: "pA", workProjectId: "pA" }),
    ).toBe("pA");
    expect(
      effectiveFinOpsProjectId({ observationProjectId: null, workProjectId: "pA" }),
    ).toBe("pA");
    expect(
      effectiveFinOpsProjectId({ observationProjectId: "pA", workProjectId: null }),
    ).toBe("pA");
    expect(
      effectiveFinOpsProjectId({ observationProjectId: "pB", workProjectId: "pA" }),
    ).toBeNull();
  });

  it("E2-REL-05 — effectiveFinOpsProjectIdForWork null on any conflicting row", () => {
    expect(
      effectiveFinOpsProjectIdForWork("pA", [
        { projectId: "pA" },
        { projectId: null },
      ]),
    ).toBe("pA");
    expect(
      effectiveFinOpsProjectIdForWork("pA", [
        { projectId: "pA" },
        { projectId: "pB" },
      ]),
    ).toBeNull();
    expect(
      effectiveFinOpsProjectIdForWork(null, [{ projectId: "pA" }, { projectId: "pB" }]),
    ).toBeNull();
  });

  it("E2 A.7 — resolveObservedProjectId refuses multi-project attribution", () => {
    expect(resolveObservedProjectId([])).toBeNull();
    expect(resolveObservedProjectId([{ projectId: null }])).toBeNull();
    expect(
      resolveObservedProjectId([{ projectId: "p1" }, { projectId: "p1" }]),
    ).toBe("p1");
    expect(
      resolveObservedProjectId([{ projectId: "p1" }, { projectId: "p2" }]),
    ).toBeNull();
  });

  it("E2 A.7 — finOpsModelDisplayLabel never presents UNVERIFIED as applied", () => {
    expect(
      finOpsModelDisplayLabel({
        modelApplied: "UNVERIFIED",
        modelRequested: "gpt-6.2-sol",
      }),
    ).toBe("gpt-6.2-sol (demandé)");
    expect(
      finOpsModelDisplayLabel({
        modelApplied: "gpt-6.1-terra",
        modelRequested: "gpt-6.2-sol",
      }),
    ).toBe("gpt-6.1-terra");
    expect(
      finOpsModelDisplayLabel({ modelApplied: null, modelRequested: null }),
    ).toBeNull();
  });
});