/**
 * Restitution usage is added to the same cognitive work under revision CAS.
 * A repeated generation does not count twice. A stale revision does not overwrite.
 */
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks, pilots, preparations } from "@/db/schema";
import { recordRestitutionResourceDelta } from "@/domains/conversation/cognitive-work";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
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
  return { pilotId, workId };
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
});
