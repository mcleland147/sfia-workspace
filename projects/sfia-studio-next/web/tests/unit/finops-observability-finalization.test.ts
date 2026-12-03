import { describe, expect, it } from "vitest";
import { projectFinOpsWorkMeasures } from "@/domains/finops/usage-projection";

describe("FinOps work measures", () => {
  it("keeps cumulative input distinct from the largest request and does not invent a segment", () => {
    const measures = projectFinOpsWorkMeasures([
      {
        generationId: "nora-1",
        granularity: "REQUEST",
        operation: "nora.generate_reply",
        segmentIndex: 0,
        inputTokens: 10_000,
        outputTokens: 100,
        cachedInputTokens: 1_000,
        totalTokens: 10_100,
        providerRequests: 1,
        costCoverage: "KNOWN",
        estimatedCostUsd: "0.10",
        createdAt: new Date("2026-12-03T10:00:00Z"),
        limitsJson: ["TOOL_WEB_SEARCH:1", "TOOL_GIT_READ:1", "TOOL_INTERNAL_READ:0"],
      },
      {
        generationId: "nora-1",
        granularity: "REQUEST",
        operation: "nora.generate_reply",
        segmentIndex: 0,
        inputTokens: 20_000,
        outputTokens: 100,
        cachedInputTokens: 0,
        totalTokens: 20_100,
        providerRequests: 1,
        costCoverage: "KNOWN",
        estimatedCostUsd: "0.00",
        createdAt: new Date("2026-12-03T10:01:00Z"),
        limitsJson: ["TOOL_WEB_SEARCH:1", "TOOL_GIT_READ:1", "TOOL_INTERNAL_READ:0"],
      },
      {
        generationId: "nora-1",
        granularity: "REQUEST",
        operation: "nora.generate_reply",
        segmentIndex: 1,
        inputTokens: 30_000,
        outputTokens: 100,
        cachedInputTokens: 0,
        totalTokens: 30_100,
        providerRequests: 1,
        costCoverage: "KNOWN",
        estimatedCostUsd: "0.00",
        createdAt: new Date("2026-12-03T10:02:00Z"),
        limitsJson: ["TOOL_WEB_SEARCH:1", "TOOL_GIT_READ:1", "TOOL_INTERNAL_READ:0"],
      },
      {
        generationId: "nora-1",
        granularity: "GENERATION_AGGREGATE",
        operation: "nora.generate_reply",
        segmentIndex: null,
        durationMs: 4_000,
        inputTokens: null,
        outputTokens: null,
        totalTokens: null,
        costCoverage: "UNKNOWN",
        estimatedCostUsd: null,
        limitsJson: ["GENERATION_DURATION_ONLY"],
      },
      {
        generationId: "web-1",
        granularity: "REQUEST",
        operation: "public_web.isolated_search",
        segmentIndex: null,
        inputTokens: 500,
        outputTokens: 50,
        totalTokens: 550,
        providerRequests: 1,
        costCoverage: "PARTIAL",
        estimatedCostUsd: "0.05",
        limitsJson: [
          "WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF",
          "WEB_SEARCH_NUM_REQUESTS_UNVERIFIED",
        ],
      },
      {
        generationId: "web-2",
        granularity: "REQUEST",
        operation: "public_web.isolated_search",
        segmentIndex: null,
        inputTokens: null,
        outputTokens: null,
        totalTokens: null,
        providerRequests: null,
        costCoverage: "UNKNOWN",
        estimatedCostUsd: null,
        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
      },
    ]);
    expect(measures.identifiedSegments).toBe(2);
    expect(measures.unattributedObservations).toBe(1);
    expect(measures.inputTokens).toMatchObject({ kind: "known", value: 60_500 });
    expect(measures.maxRequestInputTokens).toMatchObject({ kind: "known", value: 30_000 });
    expect(measures.lastRequestInputTokens).toMatchObject({ kind: "known", value: 30_000 });
    expect(measures.generationDurationMs).toMatchObject({ kind: "known", value: 4_000 });
    expect(measures.operations.webSearches).toMatchObject({ kind: "known", value: 1 });
    expect(measures.operations.gitReads).toMatchObject({ kind: "known", value: 1 });
    expect(measures.operations.internalReads).toMatchObject({ kind: "known", value: 0 });
    expect(measures.operations.hostedWebSearches.kind).toBe("unknown");
    expect(measures.cost.kind).toBe("partial");
    if (measures.cost.kind === "partial") expect(measures.cost.value).toBeCloseTo(0.15);
    expect(measures.coverageLabel).toContain("Frais WEB non déterminés");
    expect(measures.tokens.kind === "known" || measures.tokens.kind === "partial").toBe(true);
  });

  it("does not turn an absent maximum into zero when only an aggregate exists", () => {
    const measures = projectFinOpsWorkMeasures([
      {
        generationId: "agg",
        granularity: "GENERATION_AGGREGATE",
        segmentIndex: 3,
        inputTokens: 60_000,
        outputTokens: 300,
        totalTokens: 60_300,
        costCoverage: "KNOWN",
        estimatedCostUsd: "0.10",
        limitsJson: ["PER_REQUEST_USAGE_UNAVAILABLE"],
      },
    ]);
    expect(measures.maxRequestInputTokens.kind).toBe("unknown");
    expect(measures.inputTokens).toMatchObject({ kind: "known", value: 60_000 });
    expect(measures.identifiedSegments).toBe(1);
    expect(measures.unattributedObservations).toBe(0);
  });
});
