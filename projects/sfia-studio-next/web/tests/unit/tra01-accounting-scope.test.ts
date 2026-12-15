import { describe, expect, it } from "vitest";
import {
  attemptsIncludeForeignBranch,
  buildAccountingIdempotencyKey,
  decideAccountingRepresentation,
  selectAccountingAttempts,
} from "@/domains/conversation/usage-accounting";
import {
  bindAccountingScope,
  runWithProviderEmissionStore,
} from "@/domains/conversation/provider-emission-frontier";
import { aggregateEstimatedCost } from "@/domains/finops/usage-projection";
import { parseObservationContext } from "@/domains/conversation/observation-context";
import {
  aggregateTokenTotal,
  finOpsSliceModelLabel,
  isBillableFinOpsObservationRow,
} from "@/domains/finops/usage-projection";
import type { HttpAttemptSnapshot } from "@/domains/conversation/provider-emission-frontier";

function attempt(partial: Partial<HttpAttemptSnapshot> & { attemptId: string }): HttpAttemptSnapshot {
  return {
    state: "COMMITTED",
    kind: "http.responses",
    campaignId: null,
    modelHint: null,
    urlHost: "api.openai.com",
    usageState: "MEASURED",
    measuredInputTokens: null,
    measuredOutputTokens: null,
    measuredTotalTokens: null,
    measuredCachedInputTokens: null,
    measuredReasoningTokens: null,
    providerResponseId: null,
    ...partial,
  };
}

describe("TRA-01 accounting scope", () => {
  it("keeps a v3 key stable when work attribution arrives later", () => {
    const first = buildAccountingIdempotencyKey({
      lane: "DEV",
      accountingScopeId: "inv:parent",
      slot: "contribution:aggregate",
    });
    const replay = buildAccountingIdempotencyKey({
      lane: "DEV",
      accountingScopeId: "inv:parent",
      slot: "contribution:aggregate",
    });
    expect(first).toBe(replay);
    expect(first).not.toBe(
      buildAccountingIdempotencyKey({
        lane: "DEV",
        accountingScopeId: "msn:child",
        slot: "contribution:aggregate",
      }),
    );
  });

  it("does not treat another branch as part of the current scope", () => {
    const attempts = [
      attempt({ attemptId: "parent", branchId: "inv-parent" }),
      attempt({ attemptId: "child", branchId: "inv-child" }),
      attempt({ attemptId: "legacy" }),
    ];
    expect(selectAccountingAttempts(attempts, "inv-parent").map((row) => row.attemptId)).toEqual([
      "parent",
      "legacy",
    ]);
    expect(attemptsIncludeForeignBranch(attempts, "inv-parent")).toBe(true);
    expect(attemptsIncludeForeignBranch(attempts, "inv-child")).toBe(true);
  });

  it("keeps historical rows billable and excludes new DETAIL rows", () => {
    expect(isBillableFinOpsObservationRow({ limitsJson: [], accountingRole: null })).toBe(true);
    expect(
      isBillableFinOpsObservationRow({
        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
        accountingRole: null,
      }),
    ).toBe(false);
    expect(
      isBillableFinOpsObservationRow({
        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
        accountingRole: "DETAIL",
      }),
    ).toBe(false);
    expect(
      isBillableFinOpsObservationRow({
        limitsJson: [],
        accountingRole: "CONTRIBUTION",
      }),
    ).toBe(true);
  });

  it("does not attribute a mixed segment to the first model", () => {
    expect(
      finOpsSliceModelLabel([
        { modelRequested: "gpt-6-luna", modelApplied: null },
        { modelRequested: "gpt-6.1-terra", modelApplied: "gpt-6.1-terra" },
      ]),
    ).toBe("Mixte — ventilation non établie");
  });

  it("rejects a context that carries a secret or an unknown version", () => {
    expect(
      parseObservationContext({
        version: 1,
        mode: "LIVE",
        actor: "STUDIO",
        contact: "CONFIRMED",
        attribution: "EXACT",
        basis: "SERVICE_SESSION",
        coverage: "PARTIAL",
        sessionId: "sk-secretvalue123456",
      })?.sessionId,
    ).toBeUndefined();
    expect(parseObservationContext({ version: 2, mode: "LIVE" })).toBeNull();
    const audio = parseObservationContext({
      version: 1,
      mode: "LIVE",
      actor: "STUDIO",
      contact: "CONFIRMED",
      attribution: "EXACT",
      basis: "SERVICE_SESSION",
      coverage: "PARTIAL",
      serviceMeasures: { audioDurationMs: 60000, audioBytes: 1200, audioBasis: "PCM_ACCEPTED" },
    });
    expect(audio?.serviceMeasures?.audioDurationMs).toBe(60000);
    expect(audio?.serviceMeasures?.audioBytes).toBe(1200);
  });

  it("keeps a web scope out of the parent scope on the same branch", () => {
    const attempts = [
      attempt({ attemptId: "nora", branchId: "root-1", accountingScopeId: "gen:parent" }),
      attempt({ attemptId: "web-a", branchId: "root-1", accountingScopeId: "web:web-gen-a" }),
      attempt({ attemptId: "web-b", branchId: "root-1", accountingScopeId: "web:web-gen-b" }),
    ];
    expect(
      selectAccountingAttempts(attempts, {
        invocationId: "root-1",
        accountingScopeId: "gen:parent",
      }).map((row) => row.attemptId),
    ).toEqual(["nora"]);
    expect(
      selectAccountingAttempts(attempts, {
        invocationId: "root-1",
        accountingScopeId: "web:web-gen-a",
      }).map((row) => row.attemptId),
    ).toEqual(["web-a"]);
  });

  it("does not add an ambiguous aggregate to attested contributions", () => {
    const total = aggregateTokenTotal([
      {
        accountingRole: "DETAIL",
        totalTokens: 500_000,
        limitsJson: ["OVERLAP_UNRESOLVED", "HTTP_ATTEMPT_CORRELATION_ONLY"],
      },
      { accountingRole: "CONTRIBUTION", inputTokens: 150_000, outputTokens: 0, limitsJson: [] },
      { accountingRole: "CONTRIBUTION", inputTokens: 200_000, outputTokens: 0, limitsJson: [] },
    ]);
    expect(total.kind).toBe("partial");
    if (total.kind === "partial") expect(total.value).toBe(350_000);
    const cost = aggregateEstimatedCost([
      {
        accountingRole: "DETAIL",
        estimatedCostUsd: "9",
        costCoverage: "KNOWN",
        limitsJson: ["OVERLAP_UNRESOLVED", "HTTP_ATTEMPT_CORRELATION_ONLY"],
      },
      {
        accountingRole: "CONTRIBUTION",
        estimatedCostUsd: "1.5",
        costCoverage: "KNOWN",
        limitsJson: [],
      },
    ]);
    expect(cost.kind).toBe("partial");
    if (cost.kind === "partial") expect(cost.value).toBe(1.5);
  });

  it("does not let a partial request replace a reliable aggregate", () => {
    const decision = decideAccountingRepresentation({
      granularity: "REQUEST",
      limits: ["NATIVE_BRANCH_MEASURE"],
      lane: "DEV",
      siblings: [
        {
          id: "agg",
          granularity: "GENERATION_AGGREGATE",
          accountingRole: "CONTRIBUTION",
          limitsJson: [],
          lane: "DEV",
          inputTokens: 500,
          outputTokens: 0,
        },
      ],
    });
    expect(decision).toEqual({
      role: "DETAIL",
      demoteIds: [],
      detailReason: "PARTIAL_NOT_REPLACEMENT",
      demoteMode: "supersede",
    });
  });

  it("does not treat an incomplete measured aggregate as coverage", () => {
    const decision = decideAccountingRepresentation({
      granularity: "GENERATION_AGGREGATE",
      limits: ["TOKEN_AGGREGATES_INCOMPLETE"],
      inputTokens: 500,
      outputTokens: 20,
      lane: "DEV",
      siblings: [
        {
          id: "req",
          granularity: "REQUEST",
          accountingRole: "CONTRIBUTION",
          limitsJson: ["NATIVE_BRANCH_MEASURE"],
          lane: "DEV",
          inputTokens: 150,
          outputTokens: 0,
        },
      ],
    });
    expect(decision.role).toBe("DETAIL");
    expect(decision.demoteIds).toEqual([]);
    expect(decision.detailReason).toBe("AGGREGATE_USAGE_UNAVAILABLE");
  });

  it("restores the parent accounting scope after a nested bind", () => {
    runWithProviderEmissionStore(() => {
      expect(bindAccountingScope("gen:parent")).toBeNull();
      expect(bindAccountingScope("web:child")).toBe("gen:parent");
      expect(bindAccountingScope("gen:parent")).toBe("web:child");
    });
  });

  it("does not attribute an unscoped attempt to a named accounting scope", () => {
    const selected = selectAccountingAttempts(
      [attempt({ attemptId: "bare", branchId: "root-1" })],
      { invocationId: "root-1", accountingScopeId: "gen:parent" },
    );
    expect(selected).toEqual([]);
  });
});
