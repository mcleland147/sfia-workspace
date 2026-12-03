/**
 * Probe consumption is attached to the work that consumed it.
 * The existing observation is updated. It is not inserted again.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db, sql as pgSql } from "@/db/client";
import {
  cognitiveWorks,
  pilots,
  preparations,
  projects,
  providerUsageObservations,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import {
  attributeConsumedProbeUsage,
  buildIdempotencyKey,
  failNextProbeClaimReadForTests,
  PROBE_CLAIM_GRACE_MS,
  probeUsageClaimHeld,
  recordNoraProviderUsageFromRunResult,
  recordNoraProviderUsageWithHttpCorrelation,
  recordProviderUsageObservation,
} from "@/domains/conversation/usage-accounting";
import { loadFinOpsSummary, loadFinOpsWorkDetail, loadFinOpsWorks } from "@/domains/finops/usage-read-service";

async function seedPilot() {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: "finops-probe",
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  return { pilotId, preparationId: prep.id };
}

describe("FinOps probe attribution (PG)", () => {
  let pilotId = "";
  let preparationId = "";
  let projectA = "";
  let projectB = "";
  let workComplete = "";
  let workOpen = "";
  let workOther = "";
  const observationIds: string[] = [];

  beforeAll(async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    process.env.STUDIO_LANE = "DEV";
    const seeded = await seedPilot();
    pilotId = seeded.pilotId;
    preparationId = seeded.preparationId;
    const projectName = `finops-${newId("p").slice(-6)}`;
    await updatePreview(pilotId, preparationId, projectName, "probe");
    const refreshed = (
      await db.select().from(preparations).where(eq(preparations.id, preparationId))
    )[0]!;
    const created = await createProjectCommand({
      pilotId,
      preparationId,
      expectedCreationRevision: refreshed.creationRevision,
      projectName,
      previewSummary: "probe",
      idempotencyKey: newId("idem"),
    });
    if (created.status !== "CREATED" || !created.projectId) {
      throw new Error(`project seed failed: ${created.status}`);
    }
    projectA = created.projectId;
    projectB = newId("proj");
    await db.insert(projects).values({
      id: projectB,
      ownerPilotId: pilotId,
      name: `finops-b-${projectB.slice(-6)}`,
    });
    workComplete = newId("cgw");
    workOpen = newId("cgw");
    workOther = newId("cgw");
    await db.insert(cognitiveWorks).values([
      {
        id: workComplete,
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        status: "COMPLETE",
        objective: "travail abouti",
        revision: 1,
      },
      {
        id: workOpen,
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        status: "OPEN",
        interruptCause: "AWAIT_PILOT",
        objective: "attente du pilote",
        revision: 1,
      },
      {
        id: workOther,
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectB,
        status: "COMPLETE",
        objective: "autre projet",
        revision: 1,
      },
    ]);
  });

  afterAll(async () => {
    if (observationIds.length) {
      await pgSql`DELETE FROM provider_usage_observations WHERE id = ANY(${observationIds})`;
    }
    await pgSql`DELETE FROM cognitive_works WHERE id = ANY(${[workComplete, workOpen, workOther]})`;
    if (projectB) await pgSql`DELETE FROM projects WHERE id = ${projectB}`;
  });

  async function remember(generationId: string) {
    const rows = await db
      .select({ id: providerUsageObservations.id })
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.generationId, generationId));
    for (const row of rows) observationIds.push(row.id);
    return rows.length;
  }

  it("attaches a recorded probe without duplicating tokens or cost", async () => {
    const generationId = newId("gen");
    const key = buildIdempotencyKey({
      granularity: "REQUEST",
      projectId: projectA,
      preparationId,
      cognitiveWorkId: null,
      operation: "nora.generate_reply",
      generationId,
      attemptId: "attempt-probe",
      callOrdinal: 0,
    });
    const first = await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId,
      operation: "nora.generate_reply",
      attemptId: "attempt-probe",
      cognitiveWorkId: null,
      modelRequested: "gpt-test",
      modelApplied: "UNVERIFIED",
      effortRequested: "medium",
      effortApplied: "UNVERIFIED",
      inputTokens: 100,
      outputTokens: 20,
      cachedInputTokens: 5,
      reasoningTokens: 7,
      totalTokens: 120,
      providerRequests: 1,
      estimatedCostUsd: 0.42,
      costCoverage: "PARTIAL",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: key,
      lane: "DEV",
    });
    expect(first.inserted).toBe(true);
    const companion = await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId,
      operation: "nora.generate_reply",
      attemptId: "http-1",
      cognitiveWorkId: null,
      inputTokens: null,
      outputTokens: null,
      totalTokens: null,
      providerRequests: null,
      estimatedCostUsd: null,
      costCoverage: "PARTIAL",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: `${key}:http`,
      limits: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
      lane: "DEV",
    });
    expect(companion.inserted).toBe(true);
    const before = await remember(generationId);
    expect(before).toBe(2);

    const attached = await attributeConsumedProbeUsage({
      generationId,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workComplete,
    });
    expect(attached.refused).toBe(false);
    expect(attached.updated).toBe(2);

    const again = await attributeConsumedProbeUsage({
      generationId,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workComplete,
    });
    expect(again).toEqual({ updated: 0, refused: false });

    const replay = await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId,
      operation: "nora.generate_reply",
      attemptId: "attempt-probe",
      cognitiveWorkId: workComplete,
      totalTokens: 999,
      estimatedCostUsd: 9,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: key,
      lane: "DEV",
    });
    expect(replay.inserted).toBe(false);

    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.generationId, generationId));
    expect(rows).toHaveLength(2);
    expect(rows.every((row) => row.cognitiveWorkId === workComplete)).toBe(true);
    const billable = rows.find((row) => row.attemptId === "attempt-probe")!;
    expect(billable.totalTokens).toBe(120);
    expect(Number(billable.estimatedCostUsd)).toBeCloseTo(0.42);
    expect(billable.cachedInputTokens).toBe(5);
    expect(billable.idempotencyKey).toBe(key);
    const http = rows.find((row) => row.attemptId === "http-1")!;
    expect(http.providerRequests).toBeNull();
    expect(http.totalTokens).toBeNull();
  });

  it("keeps an in-flight write and its later attachment as one observation", async () => {
    const generationId = newId("gen");
    const writing = recordNoraProviderUsageWithHttpCorrelation({
      runResult: {
        state: {
          usage: { inputTokens: 30, outputTokens: 4, totalTokens: 34, requests: 1 },
        },
      },
      status: "succeeded",
      operation: "nora.generate_reply",
      attemptId: "attempt-race",
      generationId,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: null,
      modelRequested: "gpt-test",
      modelApplied: "UNVERIFIED",
      effortRequested: "medium",
      effortApplied: "UNVERIFIED",
    });
    const attaching = attributeConsumedProbeUsage({
      generationId,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workComplete,
    });
    const [, attached] = await Promise.all([writing, attaching]);
    expect(attached.refused).toBe(false);
    const count = await remember(generationId);
    expect(count).toBe(1);
    const row = (
      await db
        .select()
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.generationId, generationId))
    )[0]!;
    expect(row.cognitiveWorkId).toBe(workComplete);
    expect(row.totalTokens).toBe(34);
  });

  it("refuses a cross-project or already attributed observation", async () => {
    const foreignGeneration = newId("gen");
    await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId: foreignGeneration,
      operation: "nora.generate_reply",
      cognitiveWorkId: null,
      totalTokens: 8,
      estimatedCostUsd: 0.01,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: `foreign-${foreignGeneration}`,
      lane: "DEV",
    });
    await remember(foreignGeneration);
    const foreign = await attributeConsumedProbeUsage({
      generationId: foreignGeneration,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workOther,
    });
    expect(foreign).toEqual({ updated: 0, refused: true });

    const takenGeneration = newId("gen");
    await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId: takenGeneration,
      operation: "nora.generate_reply",
      cognitiveWorkId: workOpen,
      modelRequested: "gpt-test",
      modelApplied: "UNVERIFIED",
      totalTokens: 9,
      estimatedCostUsd: 0.02,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: `taken-${takenGeneration}`,
      lane: "DEV",
    });
    await remember(takenGeneration);
    const taken = await attributeConsumedProbeUsage({
      generationId: takenGeneration,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workComplete,
    });
    expect(taken).toEqual({ updated: 0, refused: true });
    const still = (
      await db
        .select({ workId: providerUsageObservations.cognitiveWorkId })
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.generationId, takenGeneration))
    )[0]!;
    expect(still.workId).toBe(workOpen);

    const otherPilot = newId("pilot");
    await db.insert(pilots).values({
      id: otherPilot,
      displayName: "other-probe",
      githubUserId: `gh-${otherPilot}`,
    });
    const denied = await attributeConsumedProbeUsage({
      generationId: takenGeneration,
      ownerPilotId: otherPilot,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workComplete,
    });
    expect(denied.refused).toBe(true);
    expect(denied.updated).toBe(0);
  });

  it("reports linked, open and unattributed observations without a false ratio", async () => {
    const loose = newId("gen");
    await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId: loose,
      operation: "nora.generate_reply",
      cognitiveWorkId: null,
      modelRequested: "gpt-test",
      modelApplied: "UNVERIFIED",
      totalTokens: 11,
      providerRequests: 1,
      estimatedCostUsd: 0.03,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: `loose-${loose}`,
      lane: "DEV",
    });
    await remember(loose);

    const summary = await loadFinOpsSummary(pilotId, {
      period: "30",
      projectId: projectA,
      model: "gpt-test",
    });
    const works = await loadFinOpsWorks(pilotId, {
      period: "30",
      projectId: projectA,
      model: "gpt-test",
    });
    expect(summary.kpis.completedWorks.kind).toBe("partial");
    if (summary.kpis.completedWorks.kind === "partial") {
      expect(summary.kpis.completedWorks.value).toBeGreaterThanOrEqual(1);
      expect(summary.kpis.completedWorks.note).toContain("non attribuées");
      expect(summary.kpis.completedWorks.note).toContain("En cours");
    }
    expect(summary.kpis.costPerCompletedWorkUsd.kind).toBe("unknown");
    expect(works.items.some((item) => item.cognitiveWorkId === workComplete)).toBe(true);
    expect(works.items.some((item) => item.cognitiveWorkId === workOpen)).toBe(true);
    expect(works.items.some((item) => item.cognitiveWorkId === workOther)).toBe(false);

    const otherModel = await loadFinOpsSummary(pilotId, {
      period: "30",
      projectId: projectA,
      model: "model-absent-from-this-fixture",
    });
    const otherWorks = await loadFinOpsWorks(pilotId, {
      period: "30",
      projectId: projectA,
      model: "model-absent-from-this-fixture",
    });
    expect(otherModel.hasObservations).toBe(false);
    expect(otherWorks.items).toHaveLength(0);
  });

  it("drops a claim when no observation arrives, and still attaches a write that starts inside the grace", async () => {
    const absent = newId("gen");
    const missing = await attributeConsumedProbeUsage({
      generationId: absent,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workComplete,
    });
    expect(missing).toEqual({ updated: 0, refused: false });
    expect(probeUsageClaimHeld(absent)).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, PROBE_CLAIM_GRACE_MS + 250));
    expect(probeUsageClaimHeld(absent)).toBe(false);

    const lateId = newId("gen");
    const lateKey = `late-${lateId}`;
    const claimed = attributeConsumedProbeUsage({
      generationId: lateId,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workComplete,
    });
    const attached = await claimed;
    expect(attached).toEqual({ updated: 0, refused: false });
    expect(probeUsageClaimHeld(lateId)).toBe(true);
    const late = await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId: lateId,
      operation: "nora.generate_reply",
      attemptId: "attempt-late",
      cognitiveWorkId: null,
      modelRequested: "gpt-test",
      modelApplied: "UNVERIFIED",
      totalTokens: 17,
      providerRequests: 1,
      estimatedCostUsd: 0.07,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: lateKey,
      lane: "DEV",
    });
    expect(late.inserted).toBe(true);
    await remember(lateId);
    const row = (
      await db
        .select()
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.generationId, lateId))
    )[0]!;
    expect(row.cognitiveWorkId).toBe(workComplete);
    expect(row.totalTokens).toBe(17);
    expect(Number(row.estimatedCostUsd)).toBeCloseTo(0.07);
    expect(row.idempotencyKey).toBe(lateKey);
    const replay = await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      generationId: lateId,
      operation: "nora.generate_reply",
      attemptId: "attempt-late",
      cognitiveWorkId: workComplete,
      totalTokens: 999,
      estimatedCostUsd: 9,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: lateKey,
      lane: "DEV",
    });
    expect(replay.inserted).toBe(false);
    const still = (
      await db
        .select()
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.generationId, lateId))
    )[0]!;
    expect(still.totalTokens).toBe(17);
    expect(still.cognitiveWorkId).toBe(workComplete);
    await new Promise((resolve) => setTimeout(resolve, PROBE_CLAIM_GRACE_MS + 250));
    expect(probeUsageClaimHeld(lateId)).toBe(false);
  });

  it("releases a claim after a read failure without deleting it while the grace is open", async () => {
    const generationId = newId("gen");
    failNextProbeClaimReadForTests(new Error("probe read failed"));
    await expect(
      attributeConsumedProbeUsage({
        generationId,
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        cognitiveWorkId: workComplete,
      }),
    ).rejects.toThrow("probe read failed");
    expect(probeUsageClaimHeld(generationId)).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, PROBE_CLAIM_GRACE_MS + 250));
    expect(probeUsageClaimHeld(generationId)).toBe(false);
    expect(await remember(generationId)).toBe(0);
  });

  it("lists only works that have a billable observation on the same filters", async () => {
    const workCompanion = newId("cgw");
    const workMixed = newId("cgw");
    const workUnknown = newId("cgw");
    await db.insert(cognitiveWorks).values([
      {
        id: workCompanion,
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        status: "COMPLETE",
        objective: "companion only",
        revision: 1,
      },
      {
        id: workMixed,
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        status: "COMPLETE",
        objective: "mixed observations",
        revision: 1,
      },
      {
        id: workUnknown,
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        status: "OPEN",
        interruptCause: "AWAIT_PILOT",
        objective: "coût non calculable",
        revision: 1,
      },
    ]);
    try {
      const companionGen = newId("gen");
      await recordProviderUsageObservation({
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        generationId: companionGen,
        operation: "nora.generate_reply",
        attemptId: "http-only",
        cognitiveWorkId: workCompanion,
        modelRequested: "gpt-test",
        modelApplied: "UNVERIFIED",
        inputTokens: null,
        outputTokens: null,
        totalTokens: null,
        providerRequests: null,
        estimatedCostUsd: null,
        costCoverage: "PARTIAL",
        status: "succeeded",
        granularity: "REQUEST",
        idempotencyKey: `companion-${companionGen}`,
        limits: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
        lane: "DEV",
      });
      await remember(companionGen);

      const mixedGen = newId("gen");
      const mixedKey = `mixed-${mixedGen}`;
      await recordProviderUsageObservation({
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        generationId: mixedGen,
        operation: "nora.generate_reply",
        attemptId: "attempt-mixed",
        cognitiveWorkId: workMixed,
        modelRequested: "gpt-test",
        modelApplied: "UNVERIFIED",
        inputTokens: 30,
        outputTokens: 10,
        totalTokens: 40,
        providerRequests: 1,
        estimatedCostUsd: 0.11,
        costCoverage: "KNOWN",
        status: "succeeded",
        granularity: "REQUEST",
        idempotencyKey: mixedKey,
        lane: "DEV",
      });
      await recordProviderUsageObservation({
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        generationId: mixedGen,
        operation: "nora.generate_reply",
        attemptId: "http-mixed",
        cognitiveWorkId: workMixed,
        modelRequested: "gpt-test",
        modelApplied: "UNVERIFIED",
        totalTokens: null,
        providerRequests: null,
        estimatedCostUsd: null,
        costCoverage: "PARTIAL",
        status: "succeeded",
        granularity: "REQUEST",
        idempotencyKey: `${mixedKey}:http`,
        limits: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
        lane: "DEV",
      });
      expect(await remember(mixedGen)).toBe(2);

      const unknownGen = newId("gen");
      await recordProviderUsageObservation({
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
        generationId: unknownGen,
        operation: "nora.generate_reply",
        attemptId: "attempt-unknown",
        cognitiveWorkId: workUnknown,
        modelRequested: "gpt-test",
        modelApplied: "UNVERIFIED",
        inputTokens: 8,
        outputTokens: 2,
        totalTokens: 10,
        providerRequests: 1,
        estimatedCostUsd: null,
        costCoverage: "UNKNOWN",
        status: "succeeded",
        granularity: "REQUEST",
        idempotencyKey: `unknown-${unknownGen}`,
        lane: "DEV",
      });
      await remember(unknownGen);

      const filter = { period: "30", projectId: projectA, model: "gpt-test" };
      const summary = await loadFinOpsSummary(pilotId, filter);
      const works = await loadFinOpsWorks(pilotId, filter);
      const ids = works.items.map((item) => item.cognitiveWorkId);
      expect(ids).not.toContain(workCompanion);
      expect(ids).toContain(workMixed);
      expect(ids).toContain(workUnknown);
      expect(ids.filter((id) => id === workMixed)).toHaveLength(1);
      const mixed = works.items.find((item) => item.cognitiveWorkId === workMixed)!;
      expect(mixed.tokens).toEqual({ kind: "known", value: 40 });
      expect(mixed.estimatedCostUsd.kind).toBe("partial");
      if (mixed.estimatedCostUsd.kind === "partial") {
        expect(mixed.estimatedCostUsd.value).toBeCloseTo(0.11);
      }
      const unknown = works.items.find((item) => item.cognitiveWorkId === workUnknown)!;
      expect(unknown.estimatedCostUsd.kind).toBe("unknown");
      expect(unknown.tokens).toEqual({ kind: "known", value: 10 });
      expect(summary.hasObservations).toBe(true);
      expect(summary.kpis.estimatedCostUsd.kind === "empty").toBe(false);
      const stored = await db
        .select()
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.generationId, mixedGen));
      expect(stored).toHaveLength(2);
    } finally {
      await pgSql`DELETE FROM provider_usage_observations WHERE cognitive_work_id = ANY(${[workCompanion, workMixed, workUnknown]})`;
      await pgSql`DELETE FROM cognitive_works WHERE id = ANY(${[workCompanion, workMixed, workUnknown]})`;
    }
  });

  it("attaches a probe and two child web searches once, then keeps the partial cost", async () => {
    const parentGeneration = newId("gen");
    const firstChild = newId("web");
    const secondChild = newId("web");
    const workId = newId("cgw");
    await db.insert(cognitiveWorks).values({
      id: workId,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      status: "OPEN",
      objective: "filiation web",
      revision: 1,
    });
    const marker = `PARENT_GENERATION:${parentGeneration}`;
    const parentKey = buildIdempotencyKey({
      lane: "DEV",
      granularity: "REQUEST",
      projectId: projectA,
      preparationId,
      cognitiveWorkId: null,
      operation: "nora.generate_reply",
      generationId: parentGeneration,
      attemptId: "parent-attempt",
      callOrdinal: 0,
    });
    await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      conversationId: null,
      turnId: null,
      generationId: parentGeneration,
      operation: "nora.generate_reply",
      attemptId: "parent-attempt",
      cognitiveWorkId: null,
      modelRequested: "gpt-test",
      inputTokens: 10_000,
      outputTokens: 100,
      totalTokens: 10_100,
      cachedInputTokens: 0,
      providerRequests: 1,
      estimatedCostUsd: 0.1,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: parentKey,
      lane: "DEV",
      limits: ["TOOL_WEB_SEARCH:2"],
      durationMs: 2500,
    });
    for (const [generationId, ordinal] of [
      [firstChild, 0],
      [secondChild, 1],
    ] as const) {
      await recordProviderUsageObservation({
        ownerPilotId: pilotId,
        preparationId,
        projectId: projectA,
      conversationId: null,
      turnId: null,
        generationId,
        operation: "public_web.isolated_search",
        attemptId: `web-attempt-${ordinal}`,
        cognitiveWorkId: null,
        modelRequested: "terra",
        inputTokens: 100,
        outputTokens: 10,
        totalTokens: 110,
        providerRequests: 1,
        estimatedCostUsd: 0.025,
        costCoverage: "KNOWN",
        status: "succeeded",
        granularity: "REQUEST",
        idempotencyKey: buildIdempotencyKey({
          granularity: "REQUEST",
          projectId: projectA,
          preparationId,
          cognitiveWorkId: null,
          operation: "public_web.isolated_search",
          generationId,
          attemptId: `web-attempt-${ordinal}`,
          callOrdinal: 0,
        }),
        lane: "DEV",
        limits: [marker, "WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF", "WEB_SEARCH_NUM_REQUESTS_UNVERIFIED"],
      });
    }
    const lateChild = newId("web");
    const attached = await attributeConsumedProbeUsage({
      generationId: parentGeneration,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      conversationId: null,
      turnId: null,
      cognitiveWorkId: workId,
      segmentIndex: 4,
    });
    expect(attached.refused).toBe(false);
    expect(attached.updated).toBe(3);
    await recordProviderUsageObservation({
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      conversationId: null,
      turnId: null,
      generationId: lateChild,
      operation: "public_web.isolated_search",
      attemptId: "web-attempt-late",
      cognitiveWorkId: null,
      inputTokens: 50,
      outputTokens: 5,
      totalTokens: 55,
      providerRequests: 1,
      estimatedCostUsd: 0.01,
      costCoverage: "KNOWN",
      status: "succeeded",
      granularity: "REQUEST",
      idempotencyKey: buildIdempotencyKey({
        granularity: "REQUEST",
        projectId: projectA,
        preparationId,
        cognitiveWorkId: null,
        operation: "public_web.isolated_search",
        generationId: lateChild,
        attemptId: "web-attempt-late",
        callOrdinal: 0,
      }),
      lane: "DEV",
      limits: [marker, "WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF"],
    });
    const late = await attributeConsumedProbeUsage({
      generationId: parentGeneration,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      conversationId: null,
      turnId: null,
      cognitiveWorkId: workId,
      segmentIndex: 4,
    });
    expect(late.updated).toBe(1);
    const replay = await recordNoraProviderUsageFromRunResult({
      runResult: {
        usage: { inputTokens: 10_000, outputTokens: 100, totalTokens: 10_100, requests: 1 },
      },
      status: "succeeded",
      operation: "nora.generate_reply",
      attemptId: "parent-attempt",
      generationId: parentGeneration,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectA,
      cognitiveWorkId: workId,
      segmentIndex: 4,
      callOrdinal: 0,
    });
    expect(replay.inserted).toBe(false);
    const stored = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.cognitiveWorkId, workId));
    expect(stored).toHaveLength(4);
    expect(stored.every((row) => row.segmentIndex === 4)).toBe(true);
    expect(stored.every((row) => (row.limitsJson ?? []).includes(marker) || row.generationId === parentGeneration)).toBe(true);
    const detail = await loadFinOpsWorkDetail(pilotId, workId);
    expect(detail.kpis.segmentCount).toMatchObject({ kind: "known", value: 1 });
    expect(detail.measures.unattributedObservations).toBe(0);
    expect(detail.measures.coverageLabel).toContain("Frais WEB non déterminés");
    expect(detail.kpis.estimatedCostUsd.kind).toBe("partial");
    if (detail.kpis.estimatedCostUsd.kind === "partial") {
      expect(detail.kpis.estimatedCostUsd.value).toBeCloseTo(0.16);
    }
    const foreign = await attributeConsumedProbeUsage({
      generationId: parentGeneration,
      ownerPilotId: pilotId,
      preparationId,
      projectId: projectB,
      conversationId: null,
      turnId: null,
      cognitiveWorkId: workOther,
      segmentIndex: 0,
    });
    expect(foreign.refused).toBe(true);
    await pgSql`DELETE FROM provider_usage_observations WHERE cognitive_work_id = ${workId}`;
    await pgSql`DELETE FROM cognitive_works WHERE id = ${workId}`;
    await remember(parentGeneration);
  });
});
