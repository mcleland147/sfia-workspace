import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  effectAttempts,
  knowledgeAcquis,
  pilots,
  preparations,
  realizationQualifications,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { capitalizeAcquis } from "@/domains/knowledge/service";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { parseBilan, readRealizationBilanAvailability } from "@/domains/proofs/realization-bilan";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedLinkedProject(pilotId: string, name: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Atlas 023");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Atlas 023",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project create failed: ${created.status}`);
  return { prepId: prep.id, projectId: created.projectId };
}

async function seedAttempt(pilotId: string, projectId: string) {
  const id = newId("efx");
  await db.insert(effectAttempts).values({
    id,
    pilotId,
    projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "f".repeat(64),
    planJson: JSON.stringify({ effectProviderMode: "SCRIPTED" }),
  });
  return id;
}

function bilanMarkdown() {
  return `nora-realization-bilan/v1\n${JSON.stringify({
    kind: "nora-realization-bilan",
    version: 1,
    analysis: "Bilan canonique de qualification.",
    contentFingerprint: "a".repeat(64),
    complements: [],
    rectifications: [],
    references: [],
  })}`;
}

async function seedQualification(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  markdown: string | null;
}) {
  const id = newId("rqual");
  await db.insert(realizationQualifications).values({
    id,
    attemptId: input.attemptId,
    pilotId: input.pilotId,
    projectId: input.projectId,
    status: "RECORDED",
    noraAnalysisMarkdown: input.markdown,
  });
  return id;
}

describe("ATLAS-023 bilan and limits (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("hides only the provenance-matched absence limit when a canonical bilan exists", async () => {
    const pilotId = await seedPilot("A023");
    const { prepId, projectId } = await seedLinkedProject(pilotId, `A023 ${Date.now()}`);
    const attemptId = await seedAttempt(pilotId, projectId);
    const otherAttemptId = await seedAttempt(pilotId, projectId);
    await seedQualification({ pilotId, projectId, attemptId, markdown: bilanMarkdown() });
    expect(parseBilan(bilanMarkdown())?.kind).toBe("nora-realization-bilan");

    await capitalizeAcquis(pilotId, prepId, {
      statement: `Analyse Nora absente pour la tentative ${attemptId}.`,
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: attemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });
    await capitalizeAcquis(pilotId, prepId, {
      statement: `Analyse Nora absente pour la tentative ${otherAttemptId}.`,
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: otherAttemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });
    await capitalizeAcquis(pilotId, prepId, {
      statement: "Preuve insuffisante, non une non-conformité avérée : couverture partielle",
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: attemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });

    const visible = await listProjectKnowledge(pilotId, projectId);
    const statements = visible.acquis.map((row) => row.statement);
    expect(statements).not.toContain(`Analyse Nora absente pour la tentative ${attemptId}.`);
    expect(statements).toContain(`Analyse Nora absente pour la tentative ${otherAttemptId}.`);
    expect(statements).toContain("Preuve insuffisante, non une non-conformité avérée : couverture partielle");

    const stored = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, prepId));
    expect(stored.some((row) => row.statement.includes(attemptId))).toBe(true);

    const again = await listProjectKnowledge(pilotId, projectId);
    expect(again.acquis.map((row) => row.statement)).toEqual(statements);
  });

  it("keeps the absence limit when the bilan is missing or invalid, and does not cross pilots", async () => {
    const pilotId = await seedPilot("A023-invalid");
    const otherPilot = await seedPilot("A023-other");
    const { prepId, projectId } = await seedLinkedProject(pilotId, `A023 invalid ${Date.now()}`);
    const attemptId = await seedAttempt(pilotId, projectId);
    await seedQualification({
      pilotId,
      projectId,
      attemptId,
      markdown: "nora-realization-bilan/v1\n{",
    });
    await capitalizeAcquis(pilotId, prepId, {
      statement: `Analyse Nora absente pour la tentative ${attemptId}.`,
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: attemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });
    const visible = await listProjectKnowledge(pilotId, projectId);
    expect(visible.acquis.map((row) => row.statement)).toContain(
      `Analyse Nora absente pour la tentative ${attemptId}.`,
    );
    const foreign = await listProjectKnowledge(otherPilot, projectId).catch(() => null);
    expect(foreign?.acquis ?? []).toEqual([]);

    const availability = await readRealizationBilanAvailability({ pilotId, projectId, attemptId });
    expect(availability.bilanAvailable).toBe(false);
  });

  it("does not treat a recorded bilan as an authorized read when attempt content is withheld", async () => {
    const pilotId = await seedPilot("A023-restrict");
    const { projectId } = await seedLinkedProject(pilotId, `A023 restrict ${Date.now()}`);
    const attemptId = await seedAttempt(pilotId, projectId);
    await db.update(effectAttempts).set({
      planJson: JSON.stringify({ effectProviderMode: "REAL" }),
    }).where(eq(effectAttempts.id, attemptId));
    await seedQualification({ pilotId, projectId, attemptId, markdown: bilanMarkdown() });
    expect(parseBilan(bilanMarkdown())).not.toBeNull();
    const availability = await readRealizationBilanAvailability({ pilotId, projectId, attemptId });
    expect(availability.bilanAvailable).toBe(false);
  });
});
