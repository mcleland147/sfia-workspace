/**
 * TRA-01 consolidation — persisted scopes, one additive representation, partial coverage.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { providerUsageObservations } from "@/db/schema";
import { aggregateTokenTotal } from "@/domains/finops/usage-projection";
import {
  recordProviderUsageObservation,
  recordNoraProviderUsageFromRunResult,
  buildAccountingIdempotencyKey,
} from "@/domains/conversation/usage-accounting";

describe("TRA-01 accounting consolidation (PostgreSQL)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    process.env.STUDIO_LANE = "DEV";
  });

  it("keeps two web scopes and does not double a replay", async () => {
    const stamp = Date.now();
    const firstScope = `web:web-gen-${stamp}-a`;
    const secondScope = `web:web-gen-${stamp}-b`;
    const lane = "DEV";
    const write = (scope: string, tokens: number) =>
      recordProviderUsageObservation({
        lane,
        operation: "public_web.isolated_search",
        accountingScopeId: scope,
        accountingRole: "CONTRIBUTION",
        status: "succeeded",
        granularity: "REQUEST",
        modelRequested: "gpt-6.1-terra",
        modelApplied: null,
        inputTokens: tokens,
        outputTokens: 0,
        costCoverage: "PARTIAL",
        idempotencyKey: buildAccountingIdempotencyKey({
          lane,
          accountingScopeId: scope,
          slot: "contribution:request:0",
        }),
        limits: ["WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF", "DISJOINT_SERVICE_SCOPE"],
      });

    await write(firstScope, 20);
    await write(secondScope, 30);
    await write(firstScope, 20);

    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.operation, "public_web.isolated_search"));
    const mine = rows.filter((row) =>
      [firstScope, secondScope].includes(row.accountingScopeId ?? ""),
    );
    expect(mine).toHaveLength(2);
    const total = aggregateTokenTotal(mine);
    expect(total.kind === "known" || total.kind === "partial").toBe(true);
    if (total.kind === "known" || total.kind === "partial") expect(total.value).toBe(50);
  });

  it("keeps a single additive aggregate when two finalisations race", async () => {
    const scope = `gen:race-${Date.now()}`;
    const lane = "DEV";
    const write = (slot: string) =>
      recordProviderUsageObservation({
        lane,
        operation: "nora.generate_reply",
        accountingScopeId: scope,
        accountingRole: "CONTRIBUTION",
        status: "succeeded",
        granularity: "GENERATION_AGGREGATE",
        modelRequested: "gpt-6-luna",
        inputTokens: 10,
        outputTokens: 1,
        idempotencyKey: buildAccountingIdempotencyKey({
          lane,
          accountingScopeId: scope,
          slot,
        }),
        limits: [],
      });
    await Promise.all([write("contribution:aggregate"), write("contribution:aggregate:retry")]);
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    const additive = rows.filter((row) => row.accountingRole === "CONTRIBUTION");
    expect(additive).toHaveLength(1);
    expect(aggregateTokenTotal(rows).kind === "partial" || aggregateTokenTotal(rows).kind === "known").toBe(
      true,
    );
    const total = aggregateTokenTotal(rows);
    if (total.kind === "known" || total.kind === "partial") expect(total.value).toBe(11);
  });

  it("keeps a reliable aggregate when a later detail covers only part of it", async () => {
    const scope = `gen:partial-${Date.now()}`;
    const lane = "DEV";
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "GENERATION_AGGREGATE",
      modelRequested: "gpt-6-luna",
      inputTokens: 500,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:aggregate",
      }),
      limits: [],
    });
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "REQUEST",
      modelRequested: "gpt-6-luna",
      inputTokens: 150,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:request:a",
      }),
      limits: ["NATIVE_BRANCH_MEASURE"],
    });
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    const aggregate = rows.find((row) => row.granularity === "GENERATION_AGGREGATE");
    const request = rows.find((row) => row.granularity === "REQUEST");
    expect(aggregate?.accountingRole).toBe("CONTRIBUTION");
    expect(request?.accountingRole).toBe("DETAIL");
    const total = aggregateTokenTotal(rows);
    expect(total).toEqual({ kind: "known", value: 500 });
  });

  it("replaces an aggregate only when the request set is attested exhaustive", async () => {
    const scope = `gen:exhaustive-${Date.now()}`;
    const lane = "DEV";
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "GENERATION_AGGREGATE",
      modelRequested: "gpt-6-luna",
      inputTokens: 500,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:aggregate",
      }),
      limits: [],
    });
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "REQUEST",
      modelRequested: "gpt-6-luna",
      inputTokens: 200,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:request:covered",
      }),
      limits: ["EXHAUSTIVE_REQUEST_COVERAGE"],
    });
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    expect(rows.find((row) => row.granularity === "GENERATION_AGGREGATE")?.accountingRole).toBe(
      "DETAIL",
    );
    expect(rows.find((row) => row.granularity === "REQUEST")?.accountingRole).toBe("CONTRIBUTION");
    expect(aggregateTokenTotal(rows)).toEqual({ kind: "known", value: 200 });
  });

  it("lets a later reliable aggregate replace earlier partial requests", async () => {
    const scope = `gen:later-${Date.now()}`;
    const lane = "DEV";
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "REQUEST",
      modelRequested: "gpt-6-luna",
      inputTokens: 150,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:request:early",
      }),
      limits: ["NATIVE_BRANCH_MEASURE"],
    });
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "GENERATION_AGGREGATE",
      modelRequested: "gpt-6-luna",
      inputTokens: 500,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:aggregate",
      }),
      limits: [],
    });
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    expect(rows.find((row) => row.granularity === "REQUEST")?.accountingRole).toBe("DETAIL");
    expect(rows.find((row) => row.granularity === "GENERATION_AGGREGATE")?.accountingRole).toBe(
      "CONTRIBUTION",
    );
    expect(aggregateTokenTotal(rows)).toEqual({ kind: "known", value: 500 });
  });

  it("does not let an unmeasured aggregate replace a certain native contribution", async () => {
    const scope = `gen:unknown-agg-${Date.now()}`;
    const lane = "DEV";
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "uncertain",
      granularity: "REQUEST",
      modelRequested: "gpt-6-luna",
      inputTokens: 150,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:request:native",
      }),
      limits: ["NATIVE_BRANCH_MEASURE"],
    });
    await recordNoraProviderUsageFromRunResult({
      runResult: {},
      status: "uncertain",
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      generationId: scope.slice(4),
      modelRequested: "gpt-6-luna",
    });
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    const native = rows.find((row) => row.limitsJson?.includes("NATIVE_BRANCH_MEASURE"));
    const aggregate = rows.find((row) => row.granularity === "GENERATION_AGGREGATE");
    expect(native?.accountingRole).toBe("CONTRIBUTION");
    expect(aggregate?.accountingRole).toBe("DETAIL");
    const total = aggregateTokenTotal(rows);
    expect(total.kind).toBe("partial");
    if (total.kind === "partial") expect(total.value).toBe(150);
  });

  it("lets a later measured request replace an earlier unmeasured aggregate", async () => {
    const scope = `gen:unknown-first-${Date.now()}`;
    const lane = "DEV";
    await recordNoraProviderUsageFromRunResult({
      runResult: {},
      status: "uncertain",
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      generationId: scope.slice(4),
      modelRequested: "gpt-6-luna",
    });
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "uncertain",
      granularity: "REQUEST",
      modelRequested: "gpt-6-luna",
      inputTokens: 150,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:request:native",
      }),
      limits: ["NATIVE_BRANCH_MEASURE"],
    });
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    const native = rows.find((row) => row.limitsJson?.includes("NATIVE_BRANCH_MEASURE"));
    const aggregate = rows.find((row) => row.granularity === "GENERATION_AGGREGATE");
    expect(native?.accountingRole).toBe("CONTRIBUTION");
    expect(aggregate?.accountingRole).toBe("DETAIL");
    expect(aggregate?.limitsJson ?? []).not.toContain("SUPERSEDED_REPRESENTATION");
    const total = aggregateTokenTotal(rows);
    expect(total.kind).toBe("partial");
    if (total.kind === "partial") expect(total.value).toBe(150);
  });

  it("does not let a one-sided aggregate replace a certain request", async () => {
    const scope = `gen:one-sided-${Date.now()}`;
    const lane = "DEV";
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "REQUEST",
      modelRequested: "gpt-6-luna",
      inputTokens: 150,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:request:native",
      }),
      limits: ["NATIVE_BRANCH_MEASURE"],
    });
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "uncertain",
      granularity: "GENERATION_AGGREGATE",
      modelRequested: "gpt-6-luna",
      inputTokens: 500,
      outputTokens: null,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:aggregate:partial",
      }),
      limits: [],
    });
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    expect(rows.find((row) => row.granularity === "REQUEST")?.accountingRole).toBe("CONTRIBUTION");
    expect(rows.find((row) => row.granularity === "GENERATION_AGGREGATE")?.accountingRole).toBe("DETAIL");
  });

  it("does not let a measured but incomplete aggregate replace a certain request", async () => {
    const scope = `gen:incomplete-agg-${Date.now()}`;
    const lane = "DEV";
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "succeeded",
      granularity: "REQUEST",
      modelRequested: "gpt-6-luna",
      inputTokens: 150,
      outputTokens: 0,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:request:native",
      }),
      limits: ["NATIVE_BRANCH_MEASURE"],
    });
    await recordProviderUsageObservation({
      lane,
      operation: "nora.generate_reply",
      accountingScopeId: scope,
      accountingRole: "CONTRIBUTION",
      status: "uncertain",
      granularity: "GENERATION_AGGREGATE",
      modelRequested: "gpt-6-luna",
      inputTokens: 500,
      outputTokens: 20,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: scope,
        slot: "contribution:aggregate:incomplete",
      }),
      limits: ["TOKEN_AGGREGATES_INCOMPLETE"],
    });
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, scope));
    expect(rows.find((row) => row.granularity === "REQUEST")?.accountingRole).toBe("CONTRIBUTION");
    expect(rows.find((row) => row.granularity === "GENERATION_AGGREGATE")?.accountingRole).toBe("DETAIL");
    expect(aggregateTokenTotal(rows).kind === "partial" || aggregateTokenTotal(rows).kind === "known").toBe(true);
  });
});
