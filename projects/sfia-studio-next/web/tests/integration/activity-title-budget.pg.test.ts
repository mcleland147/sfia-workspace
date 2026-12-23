import { beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/proofs/realization-bilan", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/proofs/realization-bilan")>();
  return {
    ...actual,
    observeAttemptBusinessTitle: vi.fn(actual.observeAttemptBusinessTitle),
    observeAttemptBusinessTitles: vi.fn(actual.observeAttemptBusinessTitles),
  };
});

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, pilots, preparations, realizationInterventions, technicalContracts } from "@/db/schema";
import { newId } from "@/lib/ids";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { listProjectRealizations, readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
import { readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
import { observeAttemptBusinessTitle, observeAttemptBusinessTitles } from "@/domains/proofs/realization-bilan";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedAttempt(title: string) {
  const pilotId = await seedPilot(title);
  const prep = await openOrCreatePreparation(pilotId);
  const projectName = `Projet ${newId("p")}`;
  await updatePreview(pilotId, prep.id, projectName, "Budget titre");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName,
    previewSummary: "Budget titre",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project ${created.status}`);
  const interventionId = newId("rint");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId: created.projectId,
    ownerPilotId: pilotId,
    title: "Intervention",
    objective: "Budget",
  });
  const contractId = newId("tctr");
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId: created.projectId,
    pilotId,
    interventionId,
    contractKey: newId("rctr"),
    version: 1,
    fingerprint: "a".repeat(64),
    status: "DRAFT",
    title,
    instructionText: "Lire.",
  });
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId,
    projectId: created.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "b".repeat(64),
    planJson: JSON.stringify({ contractId, effectProviderMode: "SCRIPTED" }),
    resultJson: JSON.stringify({
      sdkOriginalReport: { originalText: "Rapport SDK de qualification.", parseStatus: "ok" },
    }),
  });
  return { pilotId, projectId: created.projectId, attemptId };
}

describe("activity title enrichment budget (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("keeps an authorized SDK read and the exact budget when title lookup throws", async () => {
    const world = await seedAttempt("Contrat budget");
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const budget = { remainingCalls: 4, remainingChars: 20_000 };
    const before = budget.remainingChars;
    const journal = createToolSourceJournal();
    let result: Awaited<ReturnType<typeof readRecordedRealization>> | null = null;
    let thrown: unknown = null;
    try {
      result = await readRecordedRealization({
        pilotId: world.pilotId,
        projectId: world.projectId,
        attemptId: world.attemptId,
        part: "sdk",
        budget,
        journal,
      });
    } catch (error) {
      thrown = error;
    }
    expect(thrown).toBeNull();
    expect(result?.found).toBe(true);
    expect(budget.remainingChars).toBeLessThanOrEqual(before);
    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
    const charged = before - budget.remainingChars;
    expect(charged).toBeGreaterThan(0);
    expect(charged).toBeLessThan(before);
    expect(observeAttemptBusinessTitle).toHaveBeenCalled();
  });

  it("keeps the realization list when title enrichment throws", async () => {
    const world = await seedAttempt("Contrat liste");
    vi.mocked(observeAttemptBusinessTitles).mockRejectedValueOnce(new Error("titles failed"));
    const listed = await listProjectRealizations({
      pilotId: world.pilotId,
      projectId: world.projectId,
      journal: createToolSourceJournal(),
      budget: { remainingCalls: 2, remainingChars: 20_000 },
    });
    expect(listed.coverage).not.toBe("DENIED");
    expect(JSON.stringify(listed)).toContain(world.attemptId);
  });

  it("keeps a bilan page when title lookup throws", async () => {
    const world = await seedAttempt("Contrat bilan");
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const page = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      section: "index",
      budget: { remainingCalls: 2, remainingChars: 20_000 },
      journal: createToolSourceJournal(),
    });
    expect(page.found).toBe(false);
  });

  it("records the budget left after a title exception on the starting path", async () => {
    const world = await seedAttempt("Contrat mesure");
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const budget = { remainingCalls: 4, remainingChars: 20_000 };
    const before = budget.remainingChars;
    let thrown = false;
    try {
      await readRecordedRealization({
        pilotId: world.pilotId,
        projectId: world.projectId,
        attemptId: world.attemptId,
        part: "sdk",
        budget,
        journal: createToolSourceJournal(),
      });
    } catch {
      thrown = true;
    }
    expect(thrown).toBe(false);
    expect(budget.remainingChars).toBeLessThan(before);
    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
    expect(before - budget.remainingChars).toBeLessThan(before);
  });
});
