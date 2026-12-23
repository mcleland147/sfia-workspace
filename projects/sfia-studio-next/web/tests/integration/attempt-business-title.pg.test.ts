import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, pilots, preparations, realizationInterventions, technicalContracts } from "@/db/schema";
import { newId } from "@/lib/ids";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { readAttemptBusinessTitle } from "@/domains/proofs/realization-bilan";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedLinkedProject(pilotId: string, name: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Titre métier");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Titre métier",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project create failed: ${created.status}`);
  return created.projectId;
}

describe("attempt business title (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("returns the owner contract title and hides a foreign attempt", async () => {
    const pilotId = await seedPilot("Title-owner");
    const otherPilot = await seedPilot("Title-other");
    const projectId = await seedLinkedProject(pilotId, `Projet ${Date.now()}`);
    const interventionId = newId("rint");
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "Intervention",
      objective: "Titre métier",
    });
    const contractId = newId("tctr");
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: newId("rctr"),
      version: 1,
      fingerprint: "a".repeat(64),
      status: "DRAFT",
      title: "Investigation de la chaîne d'autorité",
      instructionText: "Lire le contrat.",
    });
    const attemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("corr"),
      fingerprint: "b".repeat(64),
      planJson: JSON.stringify({ contractId }),
    });

    await expect(readAttemptBusinessTitle({ pilotId, projectId, attemptId })).resolves.toBe(
      "Investigation de la chaîne d'autorité",
    );
    await expect(readAttemptBusinessTitle({ pilotId: otherPilot, projectId, attemptId })).resolves.toBeNull();
  });

  it("does not substitute the project name when the contract title is blank", async () => {
    const pilotId = await seedPilot("Title-blank");
    const projectId = await seedLinkedProject(pilotId, `Atlas ${Date.now()}`);
    const interventionId = newId("rint");
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "Intervention",
      objective: "Titre vide",
    });
    const contractId = newId("tctr");
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: newId("rctr"),
      version: 1,
      fingerprint: "c".repeat(64),
      status: "DRAFT",
      title: "   ",
      instructionText: "Lire le contrat.",
    });
    const attemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("corr"),
      fingerprint: "d".repeat(64),
      planJson: JSON.stringify({ contractId }),
    });
    await expect(readAttemptBusinessTitle({ pilotId, projectId, attemptId })).resolves.toBeNull();
  });
});
