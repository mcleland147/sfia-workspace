/**
 * ML5-C — preparation cache vs repeated Git access checks.
 * Deterministic GitHub delay. Not a REAL Git proof.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  effectAttempts,
  integrationAuthorizations,
  knowledgeAcquis,
  pilots,
  projectGitLinks,
  projects,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { listKnowledge, selectRelevantKnowledgeContext } from "@/domains/knowledge/service";
import { listMessagesForCognitiveContext } from "@/domains/conversation/service";
import { conversations, messages } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  resolutionStats,
  runWithRequestResolutionCache,
} from "@/domains/integrations/request-resolution-cache";

const hasDb = Boolean(process.env.DATABASE_URL);
const DELAY_MS = 40;

describe.skipIf(!hasDb)("ML5-C preparation resolution cache (PostgreSQL)", () => {
  const pilotId = newId("pilot");
  const projectId = newId("proj");
  let preparationId = "";
  const attemptIds = Array.from({ length: 6 }, () => newId("efx"));

  beforeAll(async () => {
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `c-${pilotId.slice(-6)}`,
      displayName: "ML5-C",
    });
    const prep = await openOrCreatePreparation(pilotId);
    preparationId = prep.id;
    await db.insert(projects).values({
      id: projectId,
      ownerPilotId: pilotId,
      name: "ML5-C corpus",
    });
    const authorizationId = newId("auth");
    const repositoryId = newId("repo");
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
      appId: "6460584",
      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", appId: "6460584" }),
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "example",
      name: "ml5c",
      fullName: "example/ml5c",
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: newId("link"),
      projectId,
      pilotId,
      repositoryId,
      status: "ATTACHED",
    });
    const now = new Date();
    for (const attemptId of attemptIds) {
      await db.insert(effectAttempts).values({
        id: attemptId,
        pilotId,
        projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: `c-${attemptId}`,
        fingerprint: `fp-${attemptId}`,
        planJson: JSON.stringify({
          gitScope: { repositoryFullName: "example/ml5c", required: false },
        }),
        resultJson: JSON.stringify({ terminalStatus: "finished" }),
        createdAt: now,
        updatedAt: now,
      });
    }
    for (let i = 0; i < 18; i += 1) {
      const attemptId = attemptIds[i % attemptIds.length]!;
      await db.insert(knowledgeAcquis).values({
        id: newId("acq"),
        preparationId,
        projectId,
        ownerPilotId: pilotId,
        kind: "FACT",
        statement: `Acquis dérivé ${i + 1}`,
        provenanceJson: JSON.stringify({
          sourceKind: "nora",
          sourceId: attemptId,
          contributionKind: "nora_analysis",
        }),
        status: "CURRENT",
      });
    }
  });

  afterAll(() => {
    vi.restoreAllMocks();
  });

  it("reuses Git installation listing across derived acquis inside one preparation", async () => {
    const auth = await import("@/domains/integrations/authorization-service");
    let githubCalls = 0;
    const spy = vi
      .spyOn(auth, "listCurrentInstallationFullNames")
      .mockImplementation(async () => {
        githubCalls += 1;
        await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
        return new Set(["example/ml5c"]);
      });

    const beforeStarted = Date.now();
    const before = await listKnowledge(pilotId, preparationId);
    const beforeMs = Date.now() - beforeStarted;
    const beforeCalls = githubCalls;

    githubCalls = 0;
    const afterStarted = Date.now();
    const after = await runWithRequestResolutionCache(async () => {
      await listMessagesForCognitiveContext(pilotId, preparationId);
      const knowledge = await listKnowledge(pilotId, preparationId);
      return { knowledge, stats: resolutionStats() };
    });
    const afterMs = Date.now() - afterStarted;

    spy.mockRestore();

    expect(before.acquis.length).toBe(after.knowledge.acquis.length);
    expect(beforeCalls).toBeGreaterThan(1);
    expect(githubCalls).toBe(1);
    expect(after.stats?.reuses ?? 0).toBeGreaterThan(0);
    expect(afterMs).toBeLessThan(beforeMs);
    // Persist measured values for the review pack via assertion messages.
    expect({ beforeMs, afterMs, beforeCalls, afterCalls: githubCalls }).toEqual(
      expect.objectContaining({
        afterCalls: 1,
      }),
    );
    console.log(
      JSON.stringify({
        kind: "ml5-c-prep-cache",
        beforeMs,
        afterMs,
        beforeCalls,
        afterCalls: githubCalls,
        visibleAcquis: after.knowledge.acquis.length,
        stats: after.stats,
      }),
    );
  });

  it("compares the same full preparation with and without the request cache", async () => {
    const conversation = (
      await db
        .select({ id: conversations.id })
        .from(conversations)
        .where(eq(conversations.preparationId, preparationId))
        .limit(1)
    )[0];
    if (!conversation) throw new Error("conversation missing");
    for (let i = 1; i <= 200; i += 1) {
      await db.insert(messages).values({
        id: newId("msg"),
        conversationId: conversation.id,
        role: i % 2 === 0 ? "assistant" : "user",
        content: `Message historique ${i}`,
        status: "COMPLETE",
        ordinal: i,
      });
    }

    const auth = await import("@/domains/integrations/authorization-service");
    let githubCalls = 0;
    const spy = vi
      .spyOn(auth, "listCurrentInstallationFullNames")
      .mockImplementation(async () => {
        githubCalls += 1;
        await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
        return new Set(["example/ml5c"]);
      });

    const runPrep = async () => {
      const loaded = await listMessagesForCognitiveContext(pilotId, preparationId);
      const knowledge = await selectRelevantKnowledgeContext(
        pilotId,
        preparationId,
        "Comparer le contexte historique",
        { projectId },
      );
      return { loaded, knowledge };
    };

    githubCalls = 0;
    const beforeStarted = Date.now();
    const before = await runPrep();
    const beforeMs = Date.now() - beforeStarted;
    const beforeCalls = githubCalls;

    githubCalls = 0;
    const afterStarted = Date.now();
    const after = await runWithRequestResolutionCache(async () => {
      const result = await runPrep();
      return { ...result, stats: resolutionStats() };
    });
    const afterMs = Date.now() - afterStarted;
    const afterCalls = githubCalls;

    githubCalls = 0;
    await runWithRequestResolutionCache(() => runPrep());
    const secondRequestCalls = githubCalls;
    spy.mockRestore();

    expect(before.loaded.length).toBe(after.loaded.length);
    expect(before.knowledge.snippets.length).toBe(after.knowledge.snippets.length);
    expect(beforeCalls).toBeGreaterThan(1);
    expect(afterCalls).toBe(1);
    expect(secondRequestCalls).toBe(1);
    expect(after.stats?.reuses ?? 0).toBeGreaterThan(0);

    const otherPilot = newId("pilot");
    await db.insert(pilots).values({
      id: otherPilot,
      githubUserId: `d-${otherPilot.slice(-6)}`,
      displayName: "ML5-C-other",
    });
    githubCalls = 0;
    const otherSpy = vi
      .spyOn(auth, "listCurrentInstallationFullNames")
      .mockImplementation(async (pilot: string) => {
        githubCalls += 1;
        return new Set(pilot === otherPilot ? [] : ["example/ml5c"]);
      });
    await runWithRequestResolutionCache(() =>
      selectRelevantKnowledgeContext(pilotId, preparationId, "x", { projectId }),
    );
    const ownerCalls = githubCalls;
    githubCalls = 0;
    await runWithRequestResolutionCache(() =>
      listKnowledge(otherPilot, preparationId).catch(() => ({ acquis: [] })),
    );
    otherSpy.mockRestore();
    expect(ownerCalls).toBe(1);

    console.log(
      JSON.stringify({
        kind: "ml5-c-full-prep",
        messages: before.loaded.length,
        snippets: before.knowledge.snippets.length,
        beforeMs,
        afterMs,
        beforeCalls,
        afterCalls,
        secondRequestCalls,
        stats: after.stats,
      }),
    );
  });
});
