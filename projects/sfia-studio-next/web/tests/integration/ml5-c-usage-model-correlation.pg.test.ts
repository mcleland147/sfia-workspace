/**
 * ML5-C — persisted FinOps contributions keep attested aggregates when
 * per-request details are incomplete, and never invent a model identity.
 */
import { describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.hoisted(() => {
  process.env.STUDIO_LANE = "DEV";
});

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { providerUsageObservations } from "@/db/schema";
import { recordNoraProviderUsageFromRunResult } from "@/domains/conversation/usage-accounting";
import { filterBillableFinOpsRows } from "@/domains/finops/usage-projection";

const hasDb = Boolean(process.env.DATABASE_URL);

async function rowsFor(generationId: string) {
  return db
    .select()
    .from(providerUsageObservations)
    .where(eq(providerUsageObservations.generationId, generationId));
}

function billable(rows: Awaited<ReturnType<typeof rowsFor>>) {
  return filterBillableFinOpsRows(rows);
}

function sum(rows: Array<{ inputTokens: number | null; outputTokens: number | null }>) {
  return {
    input: rows.reduce((total, row) => total + (row.inputTokens ?? 0), 0),
    output: rows.reduce((total, row) => total + (row.outputTokens ?? 0), 0),
  };
}

describe.skipIf(!hasDb)("ML5-C usage model and aggregate correlation (PostgreSQL)", () => {
  it("records the uniform attested model on each complete request row", async () => {
    const generationId = `gen_uni_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: { model: "gpt-6-luna" } },
        ],
        state: {
          usage: {
            requests: 2,
            inputTokens: 20,
            outputTokens: 4,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_uni_${Date.now()}`,
      operation: "test.model_uniform",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId)).filter(
      (row) => (row.inputTokens ?? 0) > 0,
    );
    expect(contributions).toHaveLength(2);
    expect(contributions.every((row) => row.modelApplied === "gpt-6-luna")).toBe(true);
    expect(sum(contributions)).toEqual({ input: 20, output: 4 });
  });

  it("keeps the SDK aggregate when a malformed detail would otherwise persist 24 of 36 tokens", async () => {
    const generationId = `gen_drop_${Date.now()}`;
    const runResult = {
      rawResponses: [
        { providerData: { model: "gpt-6-luna" } },
        { providerData: { model: "gpt-6.1-terra" } },
        { providerData: { model: "gpt-6.2-sol" } },
      ],
      state: {
        usage: {
          inputTokens: 30,
          outputTokens: 6,
          totalTokens: 36,
          requestUsageEntries: [
            { inputTokens: 10, outputTokens: 2 },
            { endpoint: "responses.create" },
            { inputTokens: 10, outputTokens: 2 },
          ],
        },
      },
    };
    const first = await recordNoraProviderUsageFromRunResult({
      runResult,
      status: "succeeded",
      generationId,
      attemptId: `att_drop_${Date.now()}`,
      operation: "test.dropped_aggregate",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    expect(first.inserted).toBe(true);
    const rows = await rowsFor(generationId);
    const contributions = billable(rows);
    expect(sum(contributions)).toEqual({ input: 30, output: 6 });
    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
    expect(contributions.some((row) => row.granularity === "GENERATION_AGGREGATE")).toBe(true);
    const details = rows.filter((row) => row.accountingRole === "DETAIL" && row.inputTokens === 10);
    expect(details).toHaveLength(2);

    const replay = await recordNoraProviderUsageFromRunResult({
      runResult,
      status: "succeeded",
      generationId,
      attemptId: `att_drop_${Date.now()}`,
      operation: "test.dropped_aggregate",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    expect(replay.inserted).toBe(false);
    expect(sum(billable(await rowsFor(generationId)))).toEqual({ input: 30, output: 6 });
  });

  it("prefers the aggregate when request count or detail sums diverge", async () => {
    const generationId = `gen_div_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 3,
            inputTokens: 30,
            outputTokens: 6,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_div_${Date.now()}`,
      operation: "test.detail_divergence",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    expect(sum(billable(await rowsFor(generationId)))).toEqual({ input: 30, output: 6 });
  });

  it("keeps partial observed details when no aggregate is available", async () => {
    const generationId = `gen_part_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: {} }],
        state: {
          usage: {
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { endpoint: "responses.create" },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_part_${Date.now()}`,
      operation: "test.partial_no_aggregate",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId));
    expect(sum(contributions)).toEqual({ input: 10, output: 2 });
    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
    expect(
      contributions.some((row) => (row.limitsJson ?? []).includes("PARTIAL_USAGE_COVERAGE")),
    ).toBe(true);
  });

  it("does not add cache or reasoning tokens on top of input and output", async () => {
    const generationId = `gen_cache_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 1,
            inputTokens: 100,
            outputTokens: 20,
            totalTokens: 120,
            inputTokensDetails: [{ cached_tokens: 40 }],
            outputTokensDetails: [{ reasoning_tokens: 8 }],
            requestUsageEntries: [
              {
                inputTokens: 100,
                outputTokens: 20,
                inputTokensDetails: [{ cached_tokens: 40 }],
                outputTokensDetails: [{ reasoning_tokens: 8 }],
              },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_cache_${Date.now()}`,
      operation: "test.cache_reasoning",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId)).filter(
      (row) => (row.inputTokens ?? 0) > 0,
    );
    expect(contributions).toHaveLength(1);
    expect(contributions[0]!.cachedInputTokens).toBe(40);
    expect(contributions[0]!.reasoningTokens).toBe(8);
    expect(contributions[0]!.totalTokens).toBe(120);
  });

  it("records UNVERIFIED when model attestation is absent or partial", async () => {
    const generationId = `gen_abs_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: {} },
        ],
        state: {
          usage: {
            requests: 2,
            inputTokens: 20,
            outputTokens: 4,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_abs_${Date.now()}`,
      operation: "test.partial_model",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId)).filter(
      (row) => (row.inputTokens ?? 0) > 0,
    );
    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
    expect(sum(contributions)).toEqual({ input: 20, output: 4 });
  });

  it("keeps known detail output when the aggregate output is absent", async () => {
    const generationId = `gen_partial_out_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 3,
            inputTokens: 30,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { endpoint: "responses.create" },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_partial_out_${Date.now()}`,
      operation: "test.partial_aggregate_output",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    const rows = await rowsFor(generationId);
    const contributions = billable(rows);
    expect(sum(contributions)).toEqual({ input: 30, output: 4 });
    expect(contributions.some((row) => (row.limitsJson ?? []).includes("PARTIAL_USAGE_COVERAGE"))).toBe(true);
    expect(contributions.every((row) => row.outputTokens !== 0 || row.outputTokens == null || row.outputTokens === 4)).toBe(true);
  });

  it("does not persist an SDK default zero when details expose a known output", async () => {
    const generationId = `gen_zero_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 3,
            inputTokens: 30,
            outputTokens: 0,
            totalTokens: 30,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { endpoint: "responses.create" },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_zero_${Date.now()}`,
      operation: "test.sdk_default_zero",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId));
    expect(sum(contributions)).toEqual({ input: 30, output: 4 });
    expect(contributions.some((row) => row.outputTokens === 0)).toBe(false);
    expect(
      contributions.some((row) => (row.limitsJson ?? []).includes("AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO")),
    ).toBe(true);
  });

  it("does not keep a contradicted positive aggregate output below known details", async () => {
    const generationId = `gen_contradict_out_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 3,
            inputTokens: 30,
            outputTokens: 1,
            totalTokens: 31,
            cachedInputTokens: 0,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { endpoint: "responses.create" },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_contradict_out_${Date.now()}`,
      operation: "test.contradicted_aggregate_output",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    const rows = await rowsFor(generationId);
    const contributions = billable(rows);
    expect(sum(contributions).output).toBeGreaterThanOrEqual(4);
    expect(sum(contributions).output).not.toBe(1);
    expect(contributions.some((row) => (row.limitsJson ?? []).includes("PARTIAL_USAGE_COVERAGE"))).toBe(true);
    expect(contributions.every((row) => row.costCoverage !== "KNOWN")).toBe(true);
    const details = rows.filter((row) => row.accountingRole === "DETAIL");
    expect(details.some((row) => row.outputTokens === 2)).toBe(true);
  });

  it("does not keep a contradicted aggregate input below known details", async () => {
    const generationId = `gen_contradict_in_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 3,
            inputTokens: 10,
            outputTokens: 6,
            totalTokens: 16,
            cachedInputTokens: 0,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { endpoint: "responses.create" },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_contradict_in_${Date.now()}`,
      operation: "test.contradicted_aggregate_input",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId));
    expect(sum(contributions).input).toBeGreaterThanOrEqual(20);
    expect(sum(contributions).input).not.toBe(10);
    expect(contributions.every((row) => row.costCoverage !== "KNOWN")).toBe(true);
  });

  it("does not classify a partial contribution as a complete estimate", async () => {
    const generationId = `gen_partial_known_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 3,
            inputTokens: 30,
            outputTokens: 6,
            totalTokens: 36,
            inputTokensDetails: [{ cached_tokens: 0 }],
            outputTokensDetails: [{ reasoning_tokens: 0 }],
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { endpoint: "responses.create" },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_partial_known_${Date.now()}`,
      operation: "test.partial_coverage_estimate",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId));
    expect(sum(contributions)).toEqual({ input: 30, output: 6 });
    expect(contributions.some((row) => row.estimatedCostUsd != null)).toBe(true);
    expect(contributions.every((row) => row.costCoverage !== "KNOWN")).toBe(true);
  });
});
