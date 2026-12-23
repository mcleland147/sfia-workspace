/**
 * Isolated PostgreSQL proof for the consultation readers.
 * Not the RECETTE database and not a live Nora call.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { effectAttempts, humanDecisions, pilots, preparations, trajectoryRevisions } from "@/db/schema";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { readProjectDecision, listProjectDecisions } from "@/domains/conversation/decision-read-tools";
import { listProjectRealizations, readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
import { readProjectTrajectory } from "@/domains/conversation/trajectory-read-tools";
import { createSharedToolBudget, OPERATIONAL_CONSULTATION_CAPACITY } from "@/domains/conversation/cognitive-policy";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

async function seedProject(label: string) {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: label,
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `${label} ${newId("nm").slice(-6)}`;
  await updatePreview(pilotId, prep.id, name, "Projet fictif");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: name,
    previewSummary: "Projet fictif",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
  return { pilotId, projectId: created.projectId };
}

function budget() {
  return createSharedToolBudget({
    maxProviderCalls: 8,
    maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
    maxGitToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxGitToolCalls,
    wallClockMs: 600_000,
    maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
  });
}

describe("consultation readers on isolated PostgreSQL", () => {
  let pilotId = "";
  let projectId = "";
  let otherProjectId = "";
  let applicableId = "";
  let historicalId = "";
  let attemptA = "";
  let attemptB = "";

  beforeAll(async () => {
    const first = await seedProject("Consultation");
    const second = await seedProject("Autre projet");
    pilotId = first.pilotId;
    projectId = first.projectId;
    otherProjectId = second.projectId;
    applicableId = newId("hdec");
    historicalId = newId("hdec");
    await db.insert(humanDecisions).values([
      {
        id: applicableId,
        projectId,
        pilotId,
        sourceKind: "pilot",
        sourceRef: "message-applicable",
        kind: "record",
        objectRef: "perimetre",
        scope: "PROJECT",
        statement: "Le périmètre applicable tient en une phrase complète.",
        state: "APPLICABLE",
      },
      {
        id: historicalId,
        projectId,
        pilotId,
        sourceKind: "pilot",
        sourceRef: "message-historique",
        kind: "record",
        objectRef: "perimetre",
        scope: "PROJECT",
        statement: "Ancienne décision, conservée mais plus applicable.",
        state: "SUPERSEDED",
        supersedesDecisionId: null,
      },
    ]);
    await db.insert(trajectoryRevisions).values({
      id: newId("trj"),
      projectId,
      revisionNumber: 1,
      status: "RETAINED",
      orientation: "Trajectoire retenue pour la consultation.",
      sourceKind: "pilot",
      sourceRef: "orientation",
    });
    attemptA = newId("efx");
    attemptB = newId("efx");
    const plan = {
      kind: "CURSOR_EXECUTION",
      contractId: "tctr_consultation",
      contractKey: "consultation",
      contractVersion: 1,
      contractFingerprint: "c".repeat(64),
      instructionFingerprint: "d".repeat(64),
      workspaceCwd: "/tmp/consultation",
      effectProviderMode: "SCRIPTED",
      mcpRequired: [],
    };
    await db.insert(effectAttempts).values([
      {
        id: attemptA,
        pilotId,
        projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: newId("ck"),
        fingerprint: "a".repeat(16),
        planJson: JSON.stringify(plan),
        resultJson: "{}",
      },
      {
        id: attemptB,
        pilotId,
        projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: newId("ck"),
        fingerprint: "b".repeat(16),
        planJson: JSON.stringify({ ...plan, contractId: "tctr_autre" }),
        resultJson: "{}",
      },
    ]);
  });

  it("lists two realizations and refuses another project's attempt", async () => {
    const listed = await listProjectRealizations({ pilotId, projectId, budget: budget() });
    expect(listed.total).toBeGreaterThanOrEqual(2);
    const ids = (listed.items ?? []).map((item) => item.attemptId);
    expect(ids).toEqual(expect.arrayContaining([attemptA, attemptB]));
    const foreign = await readRecordedRealization({
      pilotId,
      projectId,
      attemptId: newId("efx"),
      part: "sdk",
      budget: budget(),
    });
    expect(foreign.found).toBe(false);
    await expect(readRecordedRealization({
      pilotId,
      projectId: otherProjectId,
      attemptId: attemptA,
      part: "sdk",
      budget: budget(),
    })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  it("reads an applicable decision and keeps a historical one distinct", async () => {
    const journal = createToolSourceJournal();
    const shared = budget();
    const index = await listProjectDecisions({ pilotId, projectId, budget: shared, journal });
    expect(index.items?.some((item) => item.decisionId === applicableId && item.applicable)).toBe(true);
    expect(index.items?.some((item) => item.decisionId === historicalId && item.applicable === false)).toBe(true);
    const applicable = await readProjectDecision({
      pilotId,
      projectId,
      decisionId: applicableId,
      budget: shared,
      journal,
    });
    expect(applicable.excerpt).toContain("périmètre applicable");
    expect(applicable.applicable).toBe(true);
    const historical = await readProjectDecision({
      pilotId,
      projectId,
      decisionId: historicalId,
      budget: shared,
      journal,
    });
    expect(historical.applicable).toBe(false);
    expect(historical.state).toBe("SUPERSEDED");
    expect(historical.excerpt).toContain("Ancienne décision");
    const consulted = journal.observedThisTurn.filter((item) => item.coverage === "CONSULTED");
    expect(consulted.map((item) => item.ref)).toEqual(
      expect.arrayContaining([`decision:${applicableId}`, `decision:${historicalId}`]),
    );
    const discovered = journal.observedThisTurn.filter((item) => item.coverage === "DISCOVERED");
    expect(discovered.length).toBeGreaterThan(0);
  });

  it("reads the retained trajectory and does not call it proposed", async () => {
    const journal = createToolSourceJournal();
    const page = await readProjectTrajectory({
      pilotId,
      projectId,
      which: "retained",
      budget: budget(),
      journal,
    });
    expect(page.status).toBe("RETAINED");
    expect(page.excerpt).toContain("Trajectoire retenue");
    expect(page.note).toMatch(/pas une proposition/);
    expect(journal.observedThisTurn.some((item) => item.coverage === "CONSULTED" && item.ref.startsWith("trajectory:"))).toBe(true);
    const missing = await readProjectTrajectory({
      pilotId,
      projectId,
      which: "proposed",
      budget: budget(),
    });
    expect(missing.found).toBe(false);
  });
});
