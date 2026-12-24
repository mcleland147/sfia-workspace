/**
 * ML5-C — usage rows keep token measures, but a per-request model is recorded
 * only when every raw response attests the same identity.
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

const hasDb = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasDb)("ML5-C usage model correlation (PostgreSQL)", () => {
  it("records UNVERIFIED on mixed or shifted usage entries and keeps token measures", async () => {
    const generationId = `gen_mix_${Date.now()}`;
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
      attemptId: `att_mix_${Date.now()}`,
      operation: "test.model_shift",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    expect(first.inserted).toBe(true);
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.generationId, generationId));
    const contributions = rows.filter((row) => row.accountingRole !== "DETAIL");
    expect(contributions.length).toBeGreaterThan(0);
    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
    expect(contributions.some((row) => row.inputTokens === 10)).toBe(true);

    const replay = await recordNoraProviderUsageFromRunResult({
      runResult,
      status: "succeeded",
      generationId,
      attemptId: `att_mix_${Date.now()}`,
      operation: "test.model_shift",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    expect(replay.inserted).toBe(false);
  });

  it("records the uniform attested model on each request row", async () => {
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
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.generationId, generationId));
    const contributions = rows.filter((row) => (row.inputTokens ?? 0) > 0);
    expect(contributions).toHaveLength(2);
    expect(contributions.every((row) => row.modelApplied === "gpt-6-luna")).toBe(true);
  });
});
