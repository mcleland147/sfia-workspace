/**
 * Macro-lot B — owned project context and cognitive question projection on isolated PG.
 * No Nora LIVE call.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { cognitiveWorks, documentRevisions, pilots, preparations } from "@/db/schema";
import { searchProjectResources } from "@/domains/conversation/d4-read-tools";
import { savePreparationDocument } from "@/domains/document/service";
import { newId } from "@/lib/ids";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { getPreparationContext, openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { getOwnedProjectContext } from "@/domains/preparation/project-context";
import { ownedCognitiveIdentitySnippets } from "@/domains/preparation/cognitive-identity-context";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedLinkedProject(pilotId: string, name: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "ML5 B context");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "ML5 B context",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") {
    throw new Error(`project create failed: ${created.status}`);
  }
  return { prep, projectId: created.projectId! };
}

describe("ML5 B project context projection (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
  });

  it("exposes the owned project name to the identity snippets Nora receives", async () => {
    const pilotId = await seedPilot("ML5 B identity");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Projet Identité B");
    const ctx = await getPreparationContext(pilotId, prep.id);
    expect(ctx.project?.id).toBe(projectId);
    expect(ctx.project?.name).toBe("Projet Identité B");
    const snippets = ownedCognitiveIdentitySnippets({
      preparationId: prep.id,
      preparationTitle: ctx.preparation.title,
      previewName: ctx.preparation.previewName,
      project: ctx.project ? { id: ctx.project.id, name: ctx.project.name } : null,
      intention: ctx.projection?.intention?.value ?? null,
    }).join("\n");
    expect(snippets).toContain("Nom du projet : Projet Identité B.");
    expect(snippets).not.toContain("Aucun projet créé");
  });

  it("keeps a determinant question visible when more than eight questions are open", async () => {
    const pilotId = await seedPilot("ML5 B questions");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Projet Questions B");
    const investigation = createEmptyInvestigation("questions");
    investigation.questions = [
      ...Array.from({ length: 8 }, (_, index) => ({
        id: `useful-${index + 1}`,
        text: `Précision ${index + 1}`,
        status: "OPEN" as const,
        importance: "USEFUL" as const,
      })),
      {
        id: "det-visible",
        text: "Quel mandat manque encore ?",
        status: "OPEN" as const,
        importance: "DETERMINANT" as const,
      },
    ];
    await db.insert(cognitiveWorks).values({
      id: newId("cgw"),
      ownerPilotId: pilotId,
      preparationId: prep.id,
      projectId,
      status: "OPEN",
      revision: 1,
      objective: "questions",
      expectedOutcome: "projection",
      stateJson: JSON.stringify(investigation),
      resourcesJson: JSON.stringify({ segmentCalls: 0, limits: [] }),
      productionJson: "{}",
    });
    const owned = await getOwnedProjectContext(pilotId, projectId);
    expect(owned.project.name).toBe("Projet Questions B");
    expect(owned.cognitiveQuestions).toHaveLength(8);
    expect(owned.cognitiveQuestions[0]?.id).toBe("det-visible");
    expect(owned.cognitiveQuestions.some((question) => question.id === "useful-8")).toBe(false);
    expect(owned.knowledge.openPoints).toEqual([]);
  });

  it("lists conserved older revision identities in document search", async () => {
    const pilotId = await seedPilot("ML5 B revisions");
    const { prep } = await seedLinkedProject(pilotId, "Projet Révisions B");
    const v1 = await savePreparationDocument(
      pilotId,
      prep.id,
      "Conception",
      "# V1\nRM-02 obligatoire.",
    );
    expect(v1.status).toBe("AVAILABLE");
    if (v1.status !== "AVAILABLE") throw new Error("v1");
    const documentId = v1.documentId;
    const v2 = await savePreparationDocument(
      pilotId,
      prep.id,
      "Conception",
      "# V2\nRM-02 obligatoire, trois caractères.",
      documentId,
    );
    expect(v2.status).toBe("AVAILABLE");
    const found = await searchProjectResources(
      {
        pilotId,
        preparationId: prep.id,
        operationId: "op_rev",
        generationId: "gen_rev",
        budget: { remainingCalls: 10, remainingChars: 20_000 },
      },
      { types: ["document"], query: "Conception" },
    );
    expect(found.status).toBe("AVAILABLE");
    const hit = (found.items ?? []).find((row) => row.type === "document" && row.id === documentId);
    expect(hit).toBeTruthy();
    const revisions = (hit as { availableRevisions?: Array<{ revisionNumber: number; id: string }> })
      .availableRevisions;
    expect(revisions?.map((revision) => revision.revisionNumber)).toEqual([1, 2]);
    const stored = await db
      .select()
      .from(documentRevisions)
      .where(eq(documentRevisions.documentId, documentId));
    expect(stored).toHaveLength(2);
  });

  it("refuses another pilot's project context", async () => {
    const owner = await seedPilot("ML5 B owner");
    const stranger = await seedPilot("ML5 B stranger");
    const { projectId } = await seedLinkedProject(owner, "Projet Isolé B");
    await expect(getOwnedProjectContext(stranger, projectId)).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });
});
