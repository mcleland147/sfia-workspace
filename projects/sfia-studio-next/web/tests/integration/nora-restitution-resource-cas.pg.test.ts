/**
 * Restitution usage is added to the same cognitive work under revision CAS.
 * A repeated generation does not count twice. A stale revision does not overwrite.
 */
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorkCheckpoints, cognitiveWorks, documentRevisions, documents, pilots, preparations } from "@/db/schema";
import {
  recordRestitutionResourceDelta,
  nextUsageReconciliation,
  mergeUsageReconciliation,
  reserveDurableEmissionHold,
  settleDurableEmissionHold,
  durableUnsettledTokens,
  markCognitiveUsageReconciliation,
  checkpointCognitiveWork,
  __forceCognitiveResourceCasMisses,
  mergeCheckpointResources,
  settleHoldResources,
  durableEmissionAuthorityAllowsContact,
} from "@/domains/conversation/cognitive-work";
import { createHash } from "node:crypto";
import {
  bindCognitiveResourceGuard,
  bindDurableEmissionContext,
  createFrontierAwareFetch,
  observeEmissions,
  runWithCognitiveBranchAsync,
  runWithProviderEmissionStoreAsync,
  currentCognitiveResourceGuard,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import {
  DOCUMENT_REVISION_READ_MAX_CHARS,
  documentRevisionReadWindow,
  readProjectDocumentRevision,
} from "@/domains/conversation/d4-read-tools";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import { runCognitiveConductor } from "@/domains/conversation/cognitive-conductor";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import {
  carryUnconsumedProbeResources,
  runNoraCognitiveTurn,
  segmentTokenRemainder,
} from "@/domains/conversation/run-nora-cognitive-turn";
import type { NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { newId } from "@/lib/ids";

async function seedWork() {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: "Pilote restitution",
    githubUserId: `gh-${pilotId}`,
  });
  const preparationId = newId("prep");
  await db.insert(preparations).values({
    id: preparationId,
    ownerPilotId: pilotId,
    status: "OPEN",
    creationRevision: 1,
  });
  const workId = newId("cgw");
  await db.insert(cognitiveWorks).values({
    id: workId,
    ownerPilotId: pilotId,
    preparationId,
    status: "SUSPENDED",
    revision: 4,
    objective: "restitution",
    expectedOutcome: "compte",
    stateJson: JSON.stringify(createEmptyInvestigation("restitution")),
    resourcesJson: JSON.stringify({
      segmentCalls: 1,
      inputTokens: 1000,
      outputTokens: 200,
      limits: [],
    }),
    productionJson: "{}",
  });
  return { pilotId, workId, preparationId };
}

describe("restitution resource accounting", () => {
  it("records once, ignores the same generation, and follows the latest revision", async () => {
    const { pilotId, workId } = await seedWork();
    const first = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_restitution_1",
      inputTokens: 40,
      outputTokens: 10,
    });
    expect(first).toEqual({ recorded: true, reason: "RECORDED" });
    const second = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_restitution_1",
      inputTokens: 40,
      outputTokens: 10,
    });
    expect(second.reason).toBe("DUPLICATE");
    const row = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const resources = JSON.parse(row.resourcesJson) as {
      inputTokens: number;
      outputTokens: number;
    };
    expect(resources.inputTokens).toBe(1040);
    expect(resources.outputTokens).toBe(210);
    expect(row.revision).toBe(5);
    const durable = JSON.parse(row.resourcesJson) as {
      accountedRestitutionGenerations?: string[];
      limits?: string[];
    };
    expect(durable.accountedRestitutionGenerations).toContain("gen_restitution_1");
    await db
      .update(cognitiveWorks)
      .set({
        resourcesJson: JSON.stringify({ ...durable, limits: [] }),
      })
      .where(eq(cognitiveWorks.id, workId));
    const afterDiagnosticLoss = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_restitution_1",
      inputTokens: 40,
      outputTokens: 10,
    });
    expect(afterDiagnosticLoss.reason).toBe("DUPLICATE");

    await db
      .update(cognitiveWorks)
      .set({ revision: 9 })
      .where(eq(cognitiveWorks.id, workId));
    const raced = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_restitution_2",
      inputTokens: 5,
      outputTokens: 5,
    });
    expect(raced.reason).toBe("RECORDED");
    const after = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const afterResources = JSON.parse(after.resourcesJson) as { inputTokens: number };
    expect(afterResources.inputTokens).toBe(1045);
    expect(after.revision).toBe(10);
  });

  it("does not write an unknown usage as zero", async () => {
    const { pilotId, workId } = await seedWork();
    const result = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_unknown",
      inputTokens: null,
      outputTokens: null,
    });
    expect(result).toEqual({ recorded: false, reason: "USAGE_UNKNOWN" });
    const row = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const stored = JSON.parse(row.resourcesJson) as {
      inputTokens: number;
      usageReconciliation?: string;
    };
    expect(stored.inputTokens).toBe(1000);
    expect(stored.usageReconciliation).toBe("UNKNOWN");
  });

  it("keeps a one-sided usage partial and does not let a later full usage clear it", async () => {
    expect(nextUsageReconciliation(undefined, 10, null)).toBe("PARTIAL");
    expect(nextUsageReconciliation(undefined, null, 4)).toBe("PARTIAL");
    expect(nextUsageReconciliation("PARTIAL", 10, 4)).toBe("PARTIAL");
    expect(nextUsageReconciliation("UNRECONCILED", 10, 4)).toBe("UNRECONCILED");
    expect(nextUsageReconciliation("UNKNOWN", null, null)).toBe("UNKNOWN");
    expect(nextUsageReconciliation("UNRECONCILED", null, null)).toBe("UNRECONCILED");
    expect(nextUsageReconciliation("RECONCILED", 10, 4)).toBe("RECONCILED");

    const { pilotId, workId } = await seedWork();
    const inputOnly = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_input_only",
      inputTokens: 30,
      outputTokens: null,
    });
    expect(inputOnly).toEqual({ recorded: true, reason: "RECORDED" });
    const outputOnly = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_output_only",
      inputTokens: null,
      outputTokens: 7,
    });
    expect(outputOnly.reason).toBe("RECORDED");
    const laterKnown = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_later_known",
      inputTokens: 3,
      outputTokens: 3,
    });
    expect(laterKnown.reason).toBe("RECORDED");
    const replay = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_later_known",
      inputTokens: 3,
      outputTokens: 3,
    });
    expect(replay.reason).toBe("DUPLICATE");

    const row = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const stored = JSON.parse(row.resourcesJson) as {
      inputTokens: number;
      outputTokens: number;
      usageReconciliation?: string;
      accountedRestitutionGenerations?: string[];
    };
    expect(stored.inputTokens).toBe(1033);
    expect(stored.outputTokens).toBe(210);
    expect(stored.usageReconciliation).toBe("PARTIAL");
    expect(stored.accountedRestitutionGenerations).toEqual([
      "gen_input_only",
      "gen_output_only",
      "gen_later_known",
    ]);
  });

  it("reads a current internal document in one call and paginates past the window", async () => {
    expect(documentRevisionReadWindow(undefined, 300_000)).toBe(64_000);
    expect(documentRevisionReadWindow(22_596, 300_000)).toBe(22_596);
    expect(documentRevisionReadWindow(80_000, 300_000)).toBe(DOCUMENT_REVISION_READ_MAX_CHARS);
    expect(documentRevisionReadWindow(undefined, 1_000)).toBe(1_000);
    expect(DOCUMENT_REVISION_READ_MAX_CHARS).toBe(64_000);

    const { pilotId, preparationId } = await seedWork();
    const documentId = newId("doc");
    const revisionId = newId("drev");
    const body = "N".repeat(22_596);
    await db.insert(documents).values({
      id: documentId,
      preparationId,
      ownerPilotId: pilotId,
      title: "Document courant",
    });
    await db.insert(documentRevisions).values({
      id: revisionId,
      documentId,
      revisionNumber: 2,
      contentMarkdown: body,
      status: "AVAILABLE",
    });
    const scope = {
      pilotId,
      preparationId,
      operationId: "op_doc",
      generationId: "gen_doc",
      budget: { remainingCalls: 50, remainingChars: 300_000 },
    };
    const full = await readProjectDocumentRevision(scope, { documentId, revisionId });
    expect(full.status).toBe("AVAILABLE");
    if (full.status !== "AVAILABLE") return;
    expect(full.complete).toBe(true);
    expect(full.coverage).toBe("COMPLETE");
    expect(full.contentLength).toBe(22_596);
    expect(full.contentExcerpt).toBe(body);
    expect(full.revisionId).toBe(revisionId);
    expect(full.charOffset).toBe(0);

    const largeId = newId("drev");
    const largeBody = "L".repeat(70_000);
    await db.insert(documentRevisions).values({
      id: largeId,
      documentId,
      revisionNumber: 3,
      contentMarkdown: largeBody,
      status: "AVAILABLE",
    });
    const first = await readProjectDocumentRevision(scope, { documentId, revisionId: largeId });
    expect(first.status).toBe("AVAILABLE");
    if (first.status !== "AVAILABLE") return;
    expect(first.complete).toBe(false);
    expect(first.coverage).toBe("PARTIAL");
    expect(first.contentExcerpt).toHaveLength(64_000);
    expect(first.contentLength).toBe(70_000);
    expect(first.note).toContain("64000");
    const second = await readProjectDocumentRevision(scope, {
      documentId,
      revisionId: largeId,
      charOffset: 64_000,
    });
    expect(second.status).toBe("AVAILABLE");
    if (second.status !== "AVAILABLE") return;
    expect(second.contentExcerpt).toBe("L".repeat(6_000));
    expect(second.complete).toBe(false);
    expect(second.charOffset).toBe(64_000);
    expect(second.contentLength).toBe(70_000);

    const asked = await readProjectDocumentRevision(scope, {
      documentId,
      revisionId,
      maxChars: 100,
    });
    expect(asked.status).toBe("AVAILABLE");
    if (asked.status !== "AVAILABLE") return;
    expect(asked.contentExcerpt).toHaveLength(100);
    expect(asked.complete).toBe(false);

    const smallId = newId("drev");
    await db.insert(documentRevisions).values({
      id: smallId,
      documentId,
      revisionNumber: 1,
      contentMarkdown: "court",
      status: "AVAILABLE",
    });
    const small = await readProjectDocumentRevision(scope, { documentId, revisionId: smallId });
    expect(small.status).toBe("AVAILABLE");
    if (small.status !== "AVAILABLE") return;
    expect(small.complete).toBe(true);
    expect(small.contentExcerpt).toBe("court");

    const stored = (
      await db.select().from(documentRevisions).where(eq(documentRevisions.id, revisionId))
    )[0]!;
    expect(stored.contentMarkdown).toBe(body);
    expect(stored.revisionNumber).toBe(2);

    const stranger = newId("pilot");
    await db.insert(pilots).values({
      id: stranger,
      displayName: "autre",
      githubUserId: `gh-${stranger}`,
    });
    await expect(
      readProjectDocumentRevision({ ...scope, pilotId: stranger }, { documentId, revisionId }),
    ).rejects.toThrow(/NOT_FOUND/);
  });

  it("keeps an emission hold after a crash and does not claim a refused marker write", async () => {
    expect(mergeUsageReconciliation("PARTIAL", "RECONCILED")).toBe("PARTIAL");
    expect(mergeUsageReconciliation("UNRECONCILED", "UNKNOWN")).toBe("UNRECONCILED");
    expect(mergeUsageReconciliation(undefined, "RECONCILED")).toBe("RECONCILED");

    const { pilotId, workId } = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        ownerToken: "owner-a",
        status: "RUNNING",
        leaseUntil: new Date(Date.now() + 60 * 60 * 1000),
      })
      .where(eq(cognitiveWorks.id, workId));
    const reserved = await reserveDurableEmissionHold({
      pilotId,
      workId,
      ownerToken: "owner-a",
      hold: {
        emissionId: "em_before_contact",
        branchId: "child-1",
        phase: "RESERVED",
        reservedInput: 5_000,
        reservedOutput: 1_000,
        measuredInput: null,
        measuredOutput: null,
      },
    });
    expect(reserved).toBe(true);
    const duplicate = await reserveDurableEmissionHold({
      pilotId,
      workId,
      ownerToken: "owner-a",
      hold: {
        emissionId: "em_before_contact",
        branchId: "child-1",
        phase: "RESERVED",
        reservedInput: 9_000,
        reservedOutput: 9_000,
        measuredInput: null,
        measuredOutput: null,
      },
    });
    expect(duplicate).toBe(false);
    const reloaded = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const resources = JSON.parse(reloaded.resourcesJson) as {
      inputTokens: number;
      emissionHolds?: Array<{ emissionId: string; reservedInput: number; phase: string }>;
    };
    expect(durableUnsettledTokens(resources)).toBe(6_000);
    expect(resources.emissionHolds?.[0]?.reservedInput).toBe(5_000);
    expect(resources.inputTokens).toBe(1000);

    const wrongOwner = await settleDurableEmissionHold({
      pilotId,
      workId,
      ownerToken: "owner-b",
      emissionId: "em_before_contact",
      phase: "SETTLED",
      measuredInput: 10,
      measuredOutput: 4,
    });
    expect(wrongOwner).toBe(false);
    const marker = await markCognitiveUsageReconciliation({
      pilotId,
      workId,
      state: "UNKNOWN",
      ownerToken: "owner-b",
    });
    expect(marker).toBe(false);
    const untouched = JSON.parse(
      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!
        .resourcesJson,
    ) as { usageReconciliation?: string; emissionHolds?: Array<{ phase: string }> };
    expect(untouched.usageReconciliation).toBeUndefined();
    expect(untouched.emissionHolds?.[0]?.phase).toBe("RESERVED");

    const settled = await settleDurableEmissionHold({
      pilotId,
      workId,
      ownerToken: "owner-a",
      emissionId: "em_before_contact",
      phase: "UNCERTAIN",
    });
    expect(settled).toBe(true);
    const replay = await settleDurableEmissionHold({
      pilotId,
      workId,
      ownerToken: "owner-a",
      emissionId: "em_before_contact",
      phase: "SETTLED",
      measuredInput: 10,
      measuredOutput: 4,
    });
    expect(replay).toBe(true);
    const after = JSON.parse(
      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!
        .resourcesJson,
    ) as {
      inputTokens: number;
      usageReconciliation?: string;
      emissionHolds?: Array<{ phase: string; measuredInput: number | null }>;
    };
    expect(after.emissionHolds?.[0]?.phase).toBe("SETTLED");
    expect(after.emissionHolds?.[0]?.measuredInput).toBe(10);
    expect(after.inputTokens).toBe(1010);
    expect(after.usageReconciliation).toBe("RECONCILED");
    expect(durableUnsettledTokens(after)).toBe(0);
  });

  it("checkpoints after resource writes and refuses a revoked owner, an expired lease and a missed CAS", async () => {
    const { pilotId, workId } = await seedWork();
    const lease = new Date(Date.now() + 60 * 60 * 1000);
    await db
      .update(cognitiveWorks)
      .set({ ownerToken: "owner-a", status: "RUNNING", leaseUntil: lease })
      .where(eq(cognitiveWorks.id, workId));
    expect(
      await reserveDurableEmissionHold({
        pilotId,
        workId,
        ownerToken: "owner-a",
        hold: {
          emissionId: "em_a",
          branchId: "root",
          phase: "RESERVED",
          reservedInput: 5_000,
          reservedOutput: 1_000,
          measuredInput: null,
          measuredOutput: null,
        },
      }),
    ).toBe(true);
    expect(
      await reserveDurableEmissionHold({
        pilotId,
        workId,
        ownerToken: "owner-a",
        hold: {
          emissionId: "em_b",
          branchId: "child",
          phase: "RESERVED",
          reservedInput: 2_000,
          reservedOutput: 0,
          measuredInput: null,
          measuredOutput: null,
        },
      }),
    ).toBe(true);
    const saved = await checkpointCognitiveWork({
      pilotId,
      workId,
      ownerToken: "owner-a",
      expectedRevision: 4,
      cause: "SEGMENT_COMPLETE",
      state: createEmptyInvestigation("segment"),
      resources: { segmentCalls: 1, inputTokens: 1, outputTokens: 0 },
    });
    expect(saved.resources.emissionHolds).toHaveLength(2);
    expect(saved.resources.inputTokens).toBe(1000);
    await db.insert(cognitiveWorkCheckpoints).values({
      id: newId("cgcp"),
      workId,
      revision: saved.revision + 5,
      parentRevision: saved.revision,
      cause: "SEGMENT_COMPLETE",
      payloadJson: "{}",
      resourcesJson: "{}",
    });
    await db
      .update(cognitiveWorks)
      .set({ revision: saved.revision + 1 })
      .where(eq(cognitiveWorks.id, workId));
    await expect(
      checkpointCognitiveWork({
        pilotId,
        workId,
        ownerToken: "owner-a",
        expectedRevision: saved.revision,
        cause: "SEGMENT_COMPLETE",
        state: createEmptyInvestigation("collision"),
      }),
    ).rejects.toThrow(/révision métier/);

    await db
      .update(cognitiveWorks)
      .set({ leaseUntil: new Date(Date.now() - 60_000), revision: saved.revision })
      .where(eq(cognitiveWorks.id, workId));
    expect(
      await reserveDurableEmissionHold({
        pilotId,
        workId,
        ownerToken: "owner-a",
        hold: {
          emissionId: "em_late",
          branchId: "root",
          phase: "RESERVED",
          reservedInput: 10,
          reservedOutput: 10,
          measuredInput: null,
          measuredOutput: null,
        },
      }),
    ).toBe(false);

    __forceCognitiveResourceCasMisses(3);
    const marked = await markCognitiveUsageReconciliation({
      pilotId,
      workId,
      state: "UNKNOWN",
      ownerToken: "owner-a",
    });
    __forceCognitiveResourceCasMisses(0);
    expect(marked).toBe(false);
    const row = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    expect(JSON.parse(row.resourcesJson).usageReconciliation).toBeUndefined();
  });

  it("writes the durable hold before the substituted transport is contacted", async () => {
    const { pilotId, workId } = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        ownerToken: "owner-a",
        status: "RUNNING",
        leaseUntil: new Date(Date.now() + 60 * 60 * 1000),
      })
      .where(eq(cognitiveWorks.id, workId));
    const key = "sk-test-durable-frontier-dddd";
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = key;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16);
    let seen = 0;
    const transport: typeof fetch = async () => {
      const row = (
        await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
      )[0]!;
      const holds = JSON.parse(row.resourcesJson).emissionHolds as Array<{ phase: string }>;
      expect(holds.some((hold) => hold.phase === "RESERVED")).toBe(true);
      seen += 1;
      return new Response(
        JSON.stringify({
          id: "resp_durable",
          object: "response",
          status: "completed",
          model: "gpt-6-luna",
          output: [],
          usage: { input_tokens: 80, output_tokens: 40 },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };
    const guarded = createFrontierAwareFetch(transport);
    await runWithProviderEmissionStoreAsync(async () => {
      bindCognitiveResourceGuard({ inputTokens: 1000, outputTokens: 200, segmentCalls: 1 });
      bindDurableEmissionContext({ pilotId, workId, ownerToken: "owner-a" });
      const parent = guarded("https://api.openai.com/v1/responses", {
        method: "POST",
        body: JSON.stringify({
          model: "gpt-6-luna",
          reasoning: { effort: "medium" },
          sfia_native_input_tokens: 80,
          max_output_tokens: 40,
        }),
      });
      const child = runWithCognitiveBranchAsync(async () => {
        const view = observeEmissions();
        expect(view.collectionComplete).toBe(false);
        return guarded("https://api.openai.com/v1/responses", {
          method: "POST",
          body: JSON.stringify({
            model: "gpt-6-luna",
            reasoning: { effort: "medium" },
          sfia_native_input_tokens: 30,
          max_output_tokens: 20,
        }),
        });
      });
      await Promise.all([parent, child]);
      expect(observeEmissions().collectionComplete).toBe(true);
    });
    expect(seen).toBe(2);
    __resetProviderEmissionFrontierForTests();
  });

  it("sums distinct consumptions once each and keeps a second uncertainty", async () => {
    const stored = {
      segmentCalls: 1,
      inputTokens: 1200,
      outputTokens: 0,
      emissionHolds: [
        {
          emissionId: "A",
          branchId: "root",
          phase: "SETTLED" as const,
          reservedInput: 200,
          reservedOutput: 0,
          measuredInput: 200,
          measuredOutput: 0,
          incorporated: true,
        },
      ],
    };
    const resumed = mergeCheckpointResources(
      {
        segmentCalls: 1,
        inputTokens: 1500,
        outputTokens: 400,
        emissionHolds: stored.emissionHolds,
      },
      { segmentCalls: 1, inputTokens: 1500, outputTokens: 400 },
    );
    expect(resumed.inputTokens).toBe(1500);
    expect(resumed.outputTokens).toBe(400);
    const copiedCumulative = mergeCheckpointResources(
      stored,
      { segmentCalls: 1, inputTokens: 1500, outputTokens: 0 },
      { inputTokens: 0, outputTokens: 0 },
    );
    expect(copiedCumulative.inputTokens).toBe(1200);
    const distinct = mergeCheckpointResources(
      stored,
      { segmentCalls: 1 },
      { inputTokens: 300, outputTokens: 0 },
    );
    expect(distinct.inputTokens).toBe(1500);
    const same = mergeCheckpointResources(stored, {
      segmentCalls: 1,
      inputTokens: 1000,
      outputTokens: 0,
    });
    expect(same.inputTokens).toBe(1200);

    const open = settleHoldResources(
      {
        segmentCalls: 1,
        inputTokens: 1000,
        outputTokens: 0,
        usageReconciliation: "UNKNOWN",
        emissionHolds: [
          {
            emissionId: "A",
            branchId: "root",
            phase: "UNCERTAIN",
            reservedInput: 10,
            reservedOutput: 4,
            measuredInput: null,
            measuredOutput: null,
          },
          {
            emissionId: "B",
            branchId: "child",
            phase: "UNCERTAIN",
            reservedInput: 8,
            reservedOutput: 2,
            measuredInput: null,
            measuredOutput: null,
          },
        ],
      },
      { emissionId: "A", phase: "SETTLED", measuredInput: 10, measuredOutput: 4 },
    );
    expect(open).not.toBe("unchanged");
    expect(open).not.toBe("rejected");
    if (open === "unchanged" || open === "rejected") return;
    expect(open.emissionHolds?.find((hold) => hold.emissionId === "A")?.phase).toBe("SETTLED");
    expect(open.emissionHolds?.find((hold) => hold.emissionId === "B")?.phase).toBe("UNCERTAIN");
    expect(open.usageReconciliation).toBe("UNKNOWN");
    expect(open.inputTokens).toBe(1010);

    const { pilotId, workId } = await seedWork();
    __forceCognitiveResourceCasMisses(3);
    const failed = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_cas_miss",
      inputTokens: null,
      outputTokens: null,
    });
    __forceCognitiveResourceCasMisses(0);
    expect(failed).toEqual({ recorded: false, reason: "REVISION_CONFLICT" });
    const row = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    expect(row.status).toBe("SUSPENDED");
    expect(row.interruptCause).toBe("COGNITIVE_USAGE_UNRECONCILED");
    expect(
      await reserveDurableEmissionHold({
        pilotId,
        workId,
        ownerToken: "missing",
        hold: {
          emissionId: "em_after_cas",
          branchId: "root",
          phase: "RESERVED",
          reservedInput: 10,
          reservedOutput: 10,
          measuredInput: null,
          measuredOutput: null,
        },
      }),
    ).toBe(false);
  });

  it("keeps two branch consumptions opposable across an interrupt and a real checkpoint", async () => {
    const { pilotId, workId } = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        ownerToken: "owner-a",
        status: "RUNNING",
        leaseUntil: new Date(Date.now() + 60 * 60 * 1000),
      })
      .where(eq(cognitiveWorks.id, workId));
    const key = "sk-test-director-scenario-eeee";
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = key;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16);
    let generation = 0;
    let releaseParent: () => void = () => {};
    let releaseChild: () => void = () => {};
    const parentHold = new Promise<void>((resolve) => {
      releaseParent = resolve;
    });
    const childHold = new Promise<void>((resolve) => {
      releaseChild = resolve;
    });
    let bothInside: () => void = () => {};
    const inside = new Promise<void>((resolve) => {
      bothInside = resolve;
    });
    const transport: typeof fetch = async (_input, init) => {
      const isChild = String(init?.body ?? "").includes("\"branch\":\"child\"");
      generation += 1;
      if (generation >= 2) bothInside();
      if (isChild) {
        await childHold;
        throw new Error("child interrupted after reservation");
      }
      await parentHold;
      return new Response(
        JSON.stringify({
          id: "resp_parent",
          object: "response",
          status: "completed",
          model: "gpt-6-luna",
          output: [],
          usage: { input_tokens: 80, output_tokens: 40 },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };
    const guarded = createFrontierAwareFetch(transport);
    const body = JSON.stringify({
      model: "gpt-6-luna",
      reasoning: { effort: "medium" },
      sfia_native_input_tokens: 80,
      max_output_tokens: 40,
    });
    await runWithProviderEmissionStoreAsync(async () => {
      bindCognitiveResourceGuard({ inputTokens: 1000, outputTokens: 200, segmentCalls: 1 });
      bindDurableEmissionContext({ pilotId, workId, ownerToken: "owner-a" });
      const parent = guarded("https://api.openai.com/v1/responses", { method: "POST", body });
      const child = runWithCognitiveBranchAsync(() =>
        guarded("https://api.openai.com/v1/responses", {
          method: "POST",
          body: JSON.stringify({
            model: "gpt-6-luna",
            reasoning: { effort: "medium" },
            sfia_native_input_tokens: 30,
            max_output_tokens: 20,
            branch: "child",
          }),
        }).then(
          () => "ok" as const,
          () => "failed" as const,
        ),
      );
      await inside;
      const during = (
        await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
      )[0]!;
      const duringHolds = JSON.parse(during.resourcesJson).emissionHolds as Array<{ phase: string }>;
      expect(duringHolds.filter((hold) => hold.phase === "RESERVED")).toHaveLength(2);
      expect(JSON.parse(during.resourcesJson).inputTokens).toBe(1000);
      releaseChild();
      releaseParent();
      expect(await child).toBe("failed");
      expect((await parent).status).toBe(200);
    });
    const beforeCheckpoint = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const before = JSON.parse(beforeCheckpoint.resourcesJson) as {
      inputTokens: number;
      outputTokens: number;
      usageReconciliation?: string;
      emissionHolds: Array<{
        emissionId: string;
        phase: string;
        incorporated?: boolean;
        measuredInput: number | null;
      }>;
    };
    expect(before.inputTokens).toBe(1080);
    expect(before.outputTokens).toBe(240);
    expect(before.usageReconciliation).toBe("UNKNOWN");
    expect(before.emissionHolds.filter((hold) => hold.phase === "SETTLED" && hold.incorporated)).toHaveLength(1);
    expect(before.emissionHolds.filter((hold) => hold.phase === "UNCERTAIN")).toHaveLength(1);
    const saved = await checkpointCognitiveWork({
      pilotId,
      workId,
      ownerToken: "owner-a",
      expectedRevision: beforeCheckpoint.revision,
      cause: "SEGMENT_COMPLETE",
      state: createEmptyInvestigation("director"),
      resources: { segmentCalls: 1, inputTokens: 1000, outputTokens: 200 },
      tokenRemainder: { inputTokens: 300, outputTokens: 0 },
    });
    expect(saved.resources.inputTokens).toBe(1380);
    expect(saved.resources.outputTokens).toBe(240);
    expect(saved.resources.usageReconciliation).toBe("UNKNOWN");
    const reloaded = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const again = JSON.parse(reloaded.resourcesJson) as typeof before;
    expect(again.inputTokens).toBe(1380);
    expect(again.emissionHolds.filter((hold) => hold.phase === "UNCERTAIN")).toHaveLength(1);
    expect(durableUnsettledTokens(again)).toBeGreaterThan(0);
    const settled = again.emissionHolds.find((hold) => hold.phase === "SETTLED");
    expect(settled?.emissionId).toBeTruthy();
    expect(
      await settleDurableEmissionHold({
        pilotId,
        workId,
        ownerToken: "owner-a",
        emissionId: settled!.emissionId,
        phase: "SETTLED",
        measuredInput: 80,
        measuredOutput: 40,
      }),
    ).toBe(true);
    const afterReplay = JSON.parse(
      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!.resourcesJson,
    ) as { inputTokens: number };
    expect(afterReplay.inputTokens).toBe(1380);
    expect(
      await durableEmissionAuthorityAllowsContact({
        pilotId,
        workId,
        ownerToken: "owner-a",
      }),
    ).toBe(true);
    await db
      .update(cognitiveWorks)
      .set({ ownerToken: "owner-b" })
      .where(eq(cognitiveWorks.id, workId));
    expect(
      await durableEmissionAuthorityAllowsContact({
        pilotId,
        workId,
        ownerToken: "owner-a",
      }),
    ).toBe(false);
    await db
      .update(cognitiveWorks)
      .set({
        ownerToken: "owner-a",
        status: "RUNNING",
        leaseUntil: new Date(Date.now() - 60_000),
      })
      .where(eq(cognitiveWorks.id, workId));
    expect(
      await durableEmissionAuthorityAllowsContact({
        pilotId,
        workId,
        ownerToken: "owner-a",
      }),
    ).toBe(false);
    __resetProviderEmissionFrontierForTests();
  });

  it("resumes the conductor without recounting a historical hold, then adds one new consumption", async () => {
    const historical = {
      segmentCalls: 1,
      inputTokens: 1500,
      outputTokens: 400,
      emissionHolds: [
        {
          emissionId: "em_hist",
          branchId: "root",
          phase: "SETTLED",
          reservedInput: 200,
          reservedOutput: 50,
          measuredInput: 200,
          measuredOutput: 50,
          incorporated: true,
        },
      ],
    };
    const quiet = async (pilotId: string, preparationId: string, workId: string) =>
      runCognitiveConductor({
        pilotId,
        preparationId,
        objective: "reprise",
        workId,
        maxSegmentsThisInvocation: 1,
        runSegment: async () => ({
          replyText: "aucun nouvel usage",
          investigation: createEmptyInvestigation("reprise"),
          continueWork: false,
          resourcesDelta: {},
        }),
      });
    const firstSeed = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({ resourcesJson: JSON.stringify(historical), status: "SUSPENDED", ownerToken: null, leaseUntil: null })
      .where(eq(cognitiveWorks.id, firstSeed.workId));
    await quiet(firstSeed.pilotId, firstSeed.preparationId, firstSeed.workId);
    const quietRow = JSON.parse(
      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, firstSeed.workId)))[0]!.resourcesJson,
    ) as { inputTokens: number; outputTokens: number };
    expect(quietRow.inputTokens).toBe(1500);
    expect(quietRow.outputTokens).toBe(400);

    const secondSeed = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({ resourcesJson: JSON.stringify(historical), status: "SUSPENDED", ownerToken: null, leaseUntil: null })
      .where(eq(cognitiveWorks.id, secondSeed.workId));
    await runCognitiveConductor({
      pilotId: secondSeed.pilotId,
      preparationId: secondSeed.preparationId,
      objective: "nouvelle consommation",
      workId: secondSeed.workId,
      maxSegmentsThisInvocation: 1,
      runSegment: async ({ work }) => {
        expect(
          await reserveDurableEmissionHold({
            pilotId: secondSeed.pilotId,
            workId: work.id,
            ownerToken: work.ownerToken ?? "",
            hold: {
              emissionId: "em_new",
              branchId: "root",
              phase: "RESERVED",
              reservedInput: 200,
              reservedOutput: 40,
              measuredInput: null,
              measuredOutput: null,
            },
          }),
        ).toBe(true);
        expect(
          await settleDurableEmissionHold({
            pilotId: secondSeed.pilotId,
            workId: work.id,
            ownerToken: work.ownerToken ?? "",
            emissionId: "em_new",
            phase: "SETTLED",
            measuredInput: 200,
            measuredOutput: 40,
          }),
        ).toBe(true);
        return {
          replyText: "mesure nouvelle",
          investigation: createEmptyInvestigation("nouvelle"),
          continueWork: false,
          resourcesDelta: {},
        };
      },
    });
    const added = JSON.parse(
      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, secondSeed.workId)))[0]!.resourcesJson,
    ) as { inputTokens: number; outputTokens: number };
    expect(added.inputTokens).toBe(1700);
    expect(added.outputTokens).toBe(440);
    await quiet(secondSeed.pilotId, secondSeed.preparationId, secondSeed.workId);
    const reread = JSON.parse(
      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, secondSeed.workId)))[0]!.resourcesJson,
    ) as { inputTokens: number; outputTokens: number };
    expect(reread.inputTokens).toBe(1700);
    expect(reread.outputTokens).toBe(440);
  });

  it("keeps a known measurement engaged when durable settlement fails, then resumes", async () => {
    const { pilotId, workId, preparationId } = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        ownerToken: "owner-a",
        status: "RUNNING",
        leaseUntil: new Date(Date.now() + 60 * 60 * 1000),
      })
      .where(eq(cognitiveWorks.id, workId));
    const key = "sk-test-settle-fail-ffff";
    process.env.STUDIO_LANE = "DEV";
    process.env.OPENAI_API_KEY = key;
    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16);
    const transport: typeof fetch = async () => {
      __forceCognitiveResourceCasMisses(3);
      return new Response(
        JSON.stringify({
          id: "resp_known",
          object: "response",
          status: "completed",
          model: "gpt-6-luna",
          output: [],
          usage: { input_tokens: 80, output_tokens: 40 },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };
    const guarded = createFrontierAwareFetch(transport);
    await runWithProviderEmissionStoreAsync(async () => {
      bindCognitiveResourceGuard({ inputTokens: 1000, outputTokens: 200, segmentCalls: 1 });
      bindDurableEmissionContext({ pilotId, workId, ownerToken: "owner-a" });
      const response = await guarded("https://api.openai.com/v1/responses", {
        method: "POST",
        body: JSON.stringify({
          model: "gpt-6-luna",
          reasoning: { effort: "medium" },
          sfia_native_input_tokens: 80,
          max_output_tokens: 40,
        }),
      });
      expect(response.status).toBe(200);
      const view = observeEmissions();
      expect(view.attempts.some((attempt) => attempt.state === "COMMITTED" && attempt.measuredInputTokens === 80)).toBe(true);
      expect(currentCognitiveResourceGuard()?.partialUnreconciled).toBe(true);
    });
    __forceCognitiveResourceCasMisses(0);
    const failed = JSON.parse(
      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!.resourcesJson,
    ) as {
      inputTokens: number;
      outputTokens: number;
      emissionHolds: Array<{ phase: string; incorporated?: boolean }>;
    };
    expect(failed.inputTokens).toBe(1000);
    expect(failed.outputTokens).toBe(200);
    expect(failed.emissionHolds.some((hold) => hold.phase === "RESERVED" && !hold.incorporated)).toBe(true);
    expect(failed.emissionHolds.some((hold) => hold.phase === "SETTLED")).toBe(false);
    await db
      .update(cognitiveWorks)
      .set({ leaseUntil: new Date(Date.now() - 60_000) })
      .where(eq(cognitiveWorks.id, workId));
    await runCognitiveConductor({
      pilotId,
      preparationId,
      objective: "reprise apres reglement refuse",
      workId,
      maxSegmentsThisInvocation: 1,
      runSegment: async () => ({
        replyText: "pas de nouvelle mesure",
        investigation: createEmptyInvestigation("reprise"),
        continueWork: false,
        resourcesDelta: {},
      }),
    });
    const resumedRow = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const resumed = JSON.parse(resumedRow.resourcesJson) as typeof failed;
    expect(resumed.inputTokens).toBe(1000);
    expect(resumed.outputTokens).toBe(200);
    expect(resumed.emissionHolds.some((hold) => hold.phase === "RESERVED")).toBe(true);
    expect(resumedRow.ownerToken).not.toBe("owner-a");
    __resetProviderEmissionFrontierForTests();
  });

  it("keeps an unreconciled usage reason after a valid owner resumes", async () => {
    const { pilotId, workId, preparationId } = await seedWork();
    __forceCognitiveResourceCasMisses(3);
    const failed = await recordRestitutionResourceDelta({
      pilotId,
      workId,
      generationId: "gen_resume_cas",
      inputTokens: null,
      outputTokens: null,
    });
    __forceCognitiveResourceCasMisses(0);
    expect(failed.recorded).toBe(false);
    await runCognitiveConductor({
      pilotId,
      preparationId,
      objective: "reprise apres marqueur refuse",
      workId,
      maxSegmentsThisInvocation: 1,
      runSegment: async () => ({
        replyText: "reprise protegee",
        investigation: createEmptyInvestigation("reprise"),
        continueWork: false,
        resourcesDelta: {},
      }),
    });
    const row = (
      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
    )[0]!;
    const resources = JSON.parse(row.resourcesJson) as { inputTokens: number; usageReconciliation?: string };
    expect(resources.inputTokens).toBe(1000);
    expect(resources.usageReconciliation).toBe("UNRECONCILED");
    expect(row.interruptCause === "COGNITIVE_USAGE_UNRECONCILED" || resources.usageReconciliation === "UNRECONCILED").toBe(true);
    expect(row.ownerToken == null || row.ownerToken !== "").toBe(true);
  });
});

function scriptedReply(partial: {
  content: string;
  inputTokens: number;
  outputTokens: number;
  relation?: "CONTINUE" | "INDEPENDENT";
  proposedId?: string;
  contacted?: boolean;
}): NoraGenerateResult {
  const policy = buildCognitivePolicy("mesure");
  return {
    content: partial.content,
    status: "COMPLETE",
    generationId: `gen_${partial.content}`,
    mode: partial.contacted ? "openai-agents-sdk-live" : "deterministic-fixture",
    policy,
    modelRequested: policy.modelRequested,
    modelApplied: policy.modelRequested,
    effortRequested: policy.effortRequested,
    effortApplied: policy.effortRequested,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    usage: { inputTokens: partial.inputTokens, outputTokens: partial.outputTokens },
    qualification: partial.relation
      ? ({
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: partial.content,
          projectIntention: "",
          desiredOutcome: "",
          initialScope: "",
          proposedProjectName: "",
          cognitiveWorkRelation: partial.relation,
          proposedCognitiveWorkId: partial.proposedId ?? null,
          intents: [],
        } as NoraGenerateResult["qualification"])
      : null,
  } as NoraGenerateResult;
}

async function settleNominalEmission(input: {
  durable: { pilotId: string; workId: string; ownerToken: string };
  inputTokens: number;
  outputTokens: number;
  failSettle?: boolean;
  omitHttpUsage?: boolean;
}) {
  const key = "sk-test-ownership-separation-ffff";
  process.env.STUDIO_LANE = "DEV";
  process.env.OPENAI_API_KEY = key;
  process.env.SFIA_OPENAI_EXPECTED_KEY_FP = createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16);
  return runWithProviderEmissionStoreAsync(async () => {
    bindCognitiveResourceGuard({ inputTokens: 0, outputTokens: 0, segmentCalls: 0 });
    bindDurableEmissionContext(input.durable);
    const transport: typeof fetch = async () => {
      if (input.failSettle) __forceCognitiveResourceCasMisses(3);
      return new Response(
        JSON.stringify({
          id: "resp_owned",
          object: "response",
          status: "completed",
          model: "gpt-6-luna",
          output: [],
          usage: input.omitHttpUsage
            ? undefined
            : { input_tokens: input.inputTokens, output_tokens: input.outputTokens },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };
    const guarded = createFrontierAwareFetch(transport);
    const response = await guarded("https://api.openai.com/v1/responses", {
      method: "POST",
      body: JSON.stringify({
        model: "gpt-6-luna",
        reasoning: { effort: "medium" },
        sfia_native_input_tokens: input.inputTokens,
        max_output_tokens: input.outputTokens,
      }),
    });
    return {
      status: response.status,
      view: observeEmissions(),
      partial: currentCognitiveResourceGuard()?.partialUnreconciled === true,
    };
  });
}

async function resourcesOf(workId: string) {
  const row = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!;
  return {
    row,
    resources: JSON.parse(row.resourcesJson) as {
      inputTokens: number;
      outputTokens: number;
      emissionHolds?: Array<{ phase: string; incorporated?: boolean }>;
    },
  };
}

describe("cognitive usage has one incorporator", () => {
  it("keeps a durable measurement out of the conductor remainder", async () => {
    expect(
      segmentTokenRemainder({
        replyUsesDurableIncorporation: true,
        replyInputTokens: 200,
        replyOutputTokens: 40,
        probeAddedInputTokens: 0,
        probeAddedOutputTokens: 0,
      }),
    ).toEqual({ inputTokens: null, outputTokens: null });
    expect(
      segmentTokenRemainder({
        replyUsesDurableIncorporation: true,
        replyInputTokens: 200,
        replyOutputTokens: 40,
        probeAddedInputTokens: 300,
        probeAddedOutputTokens: 20,
      }),
    ).toEqual({ inputTokens: 300, outputTokens: 20 });

    const seeded = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        status: "SUSPENDED",
        ownerToken: null,
        leaseUntil: null,
        resourcesJson: JSON.stringify({ segmentCalls: 1, inputTokens: 1000, outputTokens: 100 }),
        productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
      })
      .where(eq(cognitiveWorks.id, seeded.workId));
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      workId: seeded.workId,
      userText: "mesure durable",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async (call) => {
        expect(call.durableEmission?.ownerToken).toBeTruthy();
        const settled = await settleNominalEmission({
          durable: call.durableEmission!,
          inputTokens: 200,
          outputTokens: 40,
        });
        expect(settled.status).toBe(200);
        expect(
          settled.view.attempts.some(
            (attempt) => attempt.state === "COMMITTED" && attempt.measuredInputTokens === 200,
          ),
        ).toBe(true);
        return scriptedReply({ content: "durable-200", inputTokens: 900, outputTokens: 400 });
      },
    });
    const after = await resourcesOf(seeded.workId);
    expect(after.resources.inputTokens).toBe(1200);
    expect(after.resources.outputTokens).toBe(140);
    __resetProviderEmissionFrontierForTests();
  });

  it("adds an unconsumed probe once beside a durable emission", async () => {
    const seeded = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        status: "SUSPENDED",
        ownerToken: null,
        leaseUntil: null,
        resourcesJson: JSON.stringify({ segmentCalls: 1, inputTokens: 1000, outputTokens: 100 }),
        productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
      })
      .where(eq(cognitiveWorks.id, seeded.workId));
    let calls = 0;
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      userText: "probe puis segment",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async (call) => {
        calls += 1;
        if (!call.durableEmission) {
          return scriptedReply({
            content: "probe-300",
            inputTokens: 300,
            outputTokens: 20,
            relation: "CONTINUE",
            proposedId: seeded.workId,
            contacted: true,
          });
        }
        await settleNominalEmission({
          durable: call.durableEmission,
          inputTokens: 200,
          outputTokens: 30,
        });
        return scriptedReply({ content: "segment-200", inputTokens: 200, outputTokens: 30 });
      },
    });
    const unknownProbe = carryUnconsumedProbeResources({
      workInputTokens: 1000,
      workOutputTokens: 100,
      workSegmentCalls: 1,
      probeContacted: true,
      probeConsumed: false,
      probeInputTokens: null,
      probeOutputTokens: null,
    });
    expect(unknownProbe.unknownUnreconciled).toBe(true);
    expect(unknownProbe.addedInputTokens).toBe(0);
    const partialProbe = carryUnconsumedProbeResources({
      workInputTokens: 1000,
      workOutputTokens: 100,
      workSegmentCalls: 1,
      probeContacted: true,
      probeConsumed: false,
      probeInputTokens: 300,
      probeOutputTokens: null,
    });
    expect(partialProbe.partialUnreconciled).toBe(true);
    expect(partialProbe.addedInputTokens).toBe(300);
    expect(calls).toBe(2);
    const after = await resourcesOf(seeded.workId);
    expect(after.resources.inputTokens).toBe(1500);
    expect(after.resources.outputTokens).toBe(150);
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      workId: seeded.workId,
      userText: "sans nouvelle emission",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async () => scriptedReply({ content: "relecture", inputTokens: 300, outputTokens: 20 }),
    });
    const reread = await resourcesOf(seeded.workId);
    expect(reread.resources.inputTokens).toBe(1500);
    expect(reread.resources.outputTokens).toBe(150);
    __resetProviderEmissionFrontierForTests();
  });

  it("incorporates a consumed probe once when it is the only reply", async () => {
    const seeded = await seedWork();
    await db.delete(cognitiveWorks).where(eq(cognitiveWorks.id, seeded.workId));
    let calls = 0;
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      userText: "probe consomme",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async (call) => {
        calls += 1;
        if (calls === 1) {
          expect(call.durableEmission ?? null).toBeNull();
          return scriptedReply({
            content: "seul",
            inputTokens: 120,
            outputTokens: 30,
            relation: "INDEPENDENT",
            contacted: true,
          });
        }
        expect(call.durableEmission?.ownerToken).toBeTruthy();
        await settleNominalEmission({
          durable: call.durableEmission!,
          inputTokens: 0,
          outputTokens: 0,
        });
        return scriptedReply({ content: "seul-segment", inputTokens: 500, outputTokens: 200 });
      },
    });
    expect(calls).toBe(2);
    const rows = await db
      .select()
      .from(cognitiveWorks)
      .where(eq(cognitiveWorks.preparationId, seeded.preparationId));
    const resources = JSON.parse(rows[0]!.resourcesJson) as { inputTokens: number; outputTokens: number };
    expect(resources.inputTokens).toBe(120);
    expect(resources.outputTokens).toBe(30);
  });

  it("resumes at 1500, adds one durable emission, and does not copy a later aggregate", async () => {
    const seeded = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        status: "SUSPENDED",
        ownerToken: null,
        leaseUntil: null,
        resourcesJson: JSON.stringify({
          segmentCalls: 1,
          inputTokens: 1500,
          outputTokens: 400,
          emissionHolds: [
            {
              emissionId: "em_hist",
              branchId: "root",
              phase: "SETTLED",
              reservedInput: 200,
              reservedOutput: 50,
              measuredInput: 200,
              measuredOutput: 50,
              incorporated: true,
            },
          ],
        }),
        productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
      })
      .where(eq(cognitiveWorks.id, seeded.workId));
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      workId: seeded.workId,
      userText: "nouvelle emission",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async (call) => {
        await settleNominalEmission({
          durable: call.durableEmission!,
          inputTokens: 200,
          outputTokens: 40,
        });
        return scriptedReply({ content: "plus-200", inputTokens: 200, outputTokens: 40 });
      },
    });
    const added = await resourcesOf(seeded.workId);
    expect(added.resources.inputTokens).toBe(1700);
    expect(added.resources.outputTokens).toBe(440);
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      workId: seeded.workId,
      userText: "agregat sans contact",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async () => scriptedReply({ content: "fantome", inputTokens: 200, outputTokens: 40 }),
    });
    const stayed = await resourcesOf(seeded.workId);
    expect(stayed.resources.inputTokens).toBe(1700);
    expect(stayed.resources.outputTokens).toBe(440);
    __resetProviderEmissionFrontierForTests();
  });

  it("does not copy the SDK aggregate when durable settlement fails", async () => {
    const seeded = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        status: "SUSPENDED",
        ownerToken: null,
        leaseUntil: null,
        resourcesJson: JSON.stringify({ segmentCalls: 1, inputTokens: 1000, outputTokens: 200 }),
        productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
      })
      .where(eq(cognitiveWorks.id, seeded.workId));
    let observedCommitted = false;
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      workId: seeded.workId,
      userText: "reglement refuse",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async (call) => {
        const settled = await settleNominalEmission({
          durable: call.durableEmission!,
          inputTokens: 80,
          outputTokens: 40,
          failSettle: true,
        });
        observedCommitted = settled.view.attempts.some(
          (attempt) => attempt.state === "COMMITTED" && attempt.measuredInputTokens === 80,
        );
        expect(settled.partial).toBe(true);
        return scriptedReply({ content: "connu-non-incorpore", inputTokens: 80, outputTokens: 40 });
      },
    });
    __forceCognitiveResourceCasMisses(0);
    expect(observedCommitted).toBe(true);
    const failed = await resourcesOf(seeded.workId);
    expect(failed.resources.inputTokens).toBe(1000);
    expect(failed.resources.outputTokens).toBe(200);
    expect(failed.resources.emissionHolds?.some((hold) => hold.phase === "RESERVED")).toBe(true);
    expect(failed.resources.emissionHolds?.some((hold) => hold.phase === "SETTLED")).toBe(false);

    let reloadedEngagement = 0;
    await runNoraCognitiveTurn({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      workId: seeded.workId,
      userText: "garde recharge",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async (call) => {
        const holds = call.workResources?.emissionHolds ?? [];
        const reserved = holds.find((hold) => hold.phase === "RESERVED");
        expect(reserved?.reservedInput).toBeGreaterThan(0);
        await runWithProviderEmissionStoreAsync(async () => {
          bindCognitiveResourceGuard({
            inputTokens: call.workResources?.inputTokens ?? 0,
            outputTokens: call.workResources?.outputTokens ?? 0,
            segmentCalls: call.workResources?.segmentCalls ?? 0,
            emissionHolds: holds,
          });
          const guard = currentCognitiveResourceGuard();
          expect(guard?.durableHoldsApplied).toBe(true);
          reloadedEngagement = guard?.uncertainTokens ?? 0;
        });
        return scriptedReply({ content: "garde-rechargee", inputTokens: 80, outputTokens: 40 });
      },
    });
    expect(reloadedEngagement).toBeGreaterThan(0);
    const afterReload = await resourcesOf(seeded.workId);
    expect(afterReload.resources.inputTokens).toBe(1000);
    expect(afterReload.resources.outputTokens).toBe(200);
    expect(afterReload.resources.emissionHolds?.some((hold) => hold.phase === "RESERVED")).toBe(true);

    const missing = await seedWork();
    await db
      .update(cognitiveWorks)
      .set({
        status: "SUSPENDED",
        ownerToken: null,
        leaseUntil: null,
        resourcesJson: JSON.stringify({ segmentCalls: 1, inputTokens: 1000, outputTokens: 200 }),
        productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
      })
      .where(eq(cognitiveWorks.id, missing.workId));
    await runNoraCognitiveTurn({
      pilotId: missing.pilotId,
      preparationId: missing.preparationId,
      workId: missing.workId,
      userText: "mesure http absente",
      contextSnippets: [],
      maxSegmentsThisInvocation: 1,
      generateReply: async (call) => {
        await settleNominalEmission({
          durable: call.durableEmission!,
          inputTokens: 80,
          outputTokens: 40,
          omitHttpUsage: true,
        });
        return scriptedReply({ content: "agregat-seul", inputTokens: 80, outputTokens: 40 });
      },
    });
    const held = await resourcesOf(missing.workId);
    expect(held.resources.inputTokens).toBe(1000);
    expect(held.resources.outputTokens).toBe(200);
    expect(held.resources.emissionHolds?.some((hold) => hold.phase === "SETTLED" && hold.incorporated)).toBe(false);
    __resetProviderEmissionFrontierForTests();
  });
});
