/**
 * Canonical bilan persistence on the isolated test database.
 * Not RECETTE and not a live Nora call.
 */
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { effectAttempts, pilots, preparations, realizationQualifications } from "@/db/schema";
import { projectBilanSurfaces, readRealizationBilan, writeRealizationBilan } from "@/domains/proofs/realization-bilan";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

async function seed() {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: "Bilan", githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `Bilan ${newId("nm").slice(-6)}`;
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
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId,
    projectId: created.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("ck"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      contractId: "tctr_bilan",
      contractVersion: 2,
      contractFingerprint: "c".repeat(64),
    }),
    resultJson: "{}",
  });
  return { pilotId, projectId: created.projectId, attemptId };
}

const body = {
  synthesis: "Synthèse courte.",
  analysis: "Analyse détaillée.",
  gaps: "Une réserve.",
  impact: "Impact limité.",
  recommendation: "Poursuivre.",
};

describe("canonical realization bilan", () => {
  it("records once, complements without a duplicate, and rectifies while keeping the previous text", async () => {
    const world = await seed();
    const created = await writeRealizationBilan({ ...world, write: { operation: "create", ...body } });
    expect(created.result).toBe("created");
    if (created.result !== "created") return;
    expect(created.bilan.contractId).toBe("tctr_bilan");
    expect(created.bilan.contractVersion).toBe(2);
    const replay = await writeRealizationBilan({ ...world, write: { operation: "create", ...body } });
    expect(replay.result).toBe("already_recorded");
    const other = await writeRealizationBilan({
      ...world,
      attemptId: newId("efx"),
      write: { operation: "create", ...body },
    });
    expect(other.result).toBe("refused");
    const complement = await writeRealizationBilan({
      ...world,
      write: { operation: "complement", title: "Précision", content: "Un fait utile.", sourceMessageId: "msg_1" },
    });
    expect(complement.result).toBe("complemented");
    const again = await writeRealizationBilan({
      ...world,
      write: { operation: "complement", title: "Précision", content: "Un fait utile.", sourceMessageId: "msg_1" },
    });
    expect(again.result).toBe("already_recorded");
    const rectified = await writeRealizationBilan({
      ...world,
      write: { operation: "rectify", ...body, recommendation: "Corriger la recommandation.", sourceMessageId: "msg_2" },
    });
    expect(rectified.result).toBe("rectified");
    if (rectified.result !== "rectified") return;
    expect(rectified.bilan.recommendation).toBe("Corriger la recommandation.");
    expect(rectified.bilan.rectifications[0]?.previous.recommendation).toBe("Poursuivre.");
    expect(rectified.bilan.complements).toHaveLength(1);
    const read = await readRealizationBilan(world);
    expect(read.found).toBe(true);
    if (!read.found) return;
    expect(read.studioVerdict).toBeNull();
    expect(read.bilan.contentFingerprint).toBe(rectified.bilan.contentFingerprint);
    const surfaces = projectBilanSurfaces(read.bilan);
    expect(surfaces.analysis.recommendation).toBe("Corriger la recommandation.");
    expect(surfaces.deliverables.facts).toHaveLength(1);
    expect(surfaces.deliverables.facts[0]?.origin).toBe("nora_consultation");
    expect(surfaces.sources.established).toBe(false);
  });

  it("keeps a historical studio verdict and refuses a second different bilan", async () => {
    const world = await seed();
    await db.insert(realizationQualifications).values({
      id: newId("rqual"),
      attemptId: world.attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      status: "RECORDED",
      verdict: "CONFORMING",
      noraAnalysisMarkdown: "Avis Studio antérieur.",
      limitsJson: "[]",
      historyJson: "[]",
      rubricsJson: "{}",
    });
    const created = await writeRealizationBilan({
      ...world,
      write: {
        operation: "create",
        ...body,
        references: [{ label: "Rapport SDK", origin: "held_proof", note: null }],
      },
    });
    expect(created.result).toBe("created");
    const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
    expect(row.verdict).toBe("CONFORMING");
    expect(row.historyJson).toContain("Avis Studio antérieur.");
    const read = await readRealizationBilan(world);
    expect(read.found).toBe(true);
    if (!read.found) return;
    expect(read.studioVerdict).toBe("CONFORMING");
    const surfaces = projectBilanSurfaces(read.bilan);
    expect(surfaces.sources.established).toBe(true);
    expect(surfaces.sources.references[0]?.origin).toBe("held_proof");
    const conflict = await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body, recommendation: "Autre recommandation." },
    });
    expect(conflict.result).toBe("conflict");
  });
});
