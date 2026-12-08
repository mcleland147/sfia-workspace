/**
 * Restitution incorporation follows the call that actually ran.
 * A durable context does not add the reply usage a second time.
 * Without that context, the existing recorder adds it once.
 */
import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks, pilots, preparations } from "@/db/schema";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import { newId } from "@/lib/ids";

const generateNoraReply = vi.fn();

vi.mock("@/domains/conversation/nora-adapter", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/conversation/nora-adapter")>();
  return {
    ...actual,
    generateNoraReply: (...args: unknown[]) => generateNoraReply(...args),
  };
});

import { cognitiveContinueFromFacts } from "@/domains/conversation/mission-continuity";

const workResources = {
  inputTokens: 1000,
  outputTokens: 200,
  segmentCalls: 1,
};

async function seed() {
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
    resourcesJson: JSON.stringify({ segmentCalls: 1, inputTokens: 1000, outputTokens: 200 }),
    productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
  });
  return { pilotId, workId };
}

async function tokens(workId: string) {
  const row = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!;
  return JSON.parse(row.resourcesJson) as { inputTokens: number; outputTokens: number };
}

describe("restitution ownership", () => {
  beforeEach(() => {
    generateNoraReply.mockReset();
  });

  it("adds a non-durable restitution once and ignores the same generation", async () => {
    const { pilotId, workId } = await seed();
    generateNoraReply.mockResolvedValue({
      content: "restitution",
      status: "COMPLETE",
      generationId: "gen_restitute_once",
      mode: "openai-agents-sdk-live",
      usage: { inputTokens: 40, outputTokens: 10 },
    });
    await cognitiveContinueFromFacts({
      userText: "restitue",
      factsBlock: "fait",
      contextSnippets: [],
      cognitiveWorkId: workId,
      workResources,
      usageIdentity: { ownerPilotId: pilotId },
    });
    const once = await tokens(workId);
    expect(once.inputTokens).toBe(1040);
    expect(once.outputTokens).toBe(210);
    await cognitiveContinueFromFacts({
      userText: "restitue",
      factsBlock: "fait",
      contextSnippets: [],
      cognitiveWorkId: workId,
      workResources,
      usageIdentity: { ownerPilotId: pilotId },
    });
    const twice = await tokens(workId);
    expect(twice.inputTokens).toBe(1040);
    expect(twice.outputTokens).toBe(210);
  });

  it("does not add known reply usage when the restitution has a durable context", async () => {
    const { pilotId, workId } = await seed();
    generateNoraReply.mockResolvedValue({
      content: "restitution",
      status: "COMPLETE",
      generationId: "gen_restitute_durable",
      mode: "openai-agents-sdk-live",
      usage: { inputTokens: 40, outputTokens: 10 },
    });
    const result = await cognitiveContinueFromFacts({
      userText: "restitue",
      factsBlock: "fait",
      contextSnippets: [],
      cognitiveWorkId: workId,
      workResources,
      usageIdentity: { ownerPilotId: pilotId },
      durableEmission: { pilotId, workId, ownerToken: "owner-a" },
    });
    expect(result.usage?.inputTokens).toBe(40);
    expect(String(result.streamingNotes ?? "")).not.toContain("COGNITIVE_USAGE_UNRECONCILED");
    const after = await tokens(workId);
    expect(after.inputTokens).toBe(1000);
    expect(after.outputTokens).toBe(200);
  });
});
