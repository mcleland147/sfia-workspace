/**
 * Editorial enrichment does not rewrite the official decision.
 * An equivalent acquis does not create a second row.
 * Database: sfia_next_e2e only.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { humanDecisions, knowledgeAcquis } from "@/db/schema";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { executePilotageCommand } from "@/domains/pilotage/service";
import { appendDecisionExplanationRevision, getJournalProjection } from "@/domains/knowledge/journal";
import {
  decisionExplanationBody,
  parseDecisionEditorial,
} from "@/domains/knowledge/journal-editorial";
import { capitalizeAcquis } from "@/domains/knowledge/service";
import { newId } from "@/lib/ids";

async function seedProject(label: string) {
  const pilotId = newId("pilot");
  const { pilots, preparations } = await import("@/db/schema");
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
  return { pilotId, preparationId: prep.id, projectId: created.projectId };
}

describe("journal editorial quality (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing tests outside sfia_next_e2e");
    }
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE");
    }
  });

  it("attaches a sourced explanation without changing the official statement", async () => {
    const seeded = await seedProject("editorial");
    const statement = "Les transferts intersites sont inclus dès la première version du MVP.";
    const recorded = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement,
      objectRef: "perimetre-mvp",
    });
    expect(recorded.status).toBe("APPLIED");
    const decisionId = recorded.decisionId!;
    const written = await appendDecisionExplanationRevision(
      seeded.pilotId,
      seeded.projectId,
      decisionId,
      {
        explanationMarkdown: (
          await import("@/domains/knowledge/journal-editorial")
        ).composeDecisionEditorialDocument({
          title: "Périmètre MVP — Transferts intersites",
          summary: "Les transferts font partie du premier incrément.",
          expressedMotivation:
            "Les transferts doivent être inclus car ils font partie des besoins opérationnels prioritaires.",
        }),
        provenance: {
          sourceKind: "message",
          sourceId: "msg_absent_editorial",
          epistemic: "observed",
          contributionKind: "pilot_confirmation",
        },
        preparationId: seeded.preparationId,
        operationId: `editorial-${decisionId}`,
      },
    );
    expect(written.status).toBe("AVAILABLE");
    const row = (
      await db.select().from(humanDecisions).where(eq(humanDecisions.id, decisionId))
    )[0]!;
    expect(row.statement).toBe(statement);
    expect(row.objectRef).toBe("perimetre-mvp");
    const journal = await getJournalProjection(seeded.pilotId, seeded.projectId);
    const shown = journal.decisions.find((decision) => decision.id === decisionId);
    const markdown = shown?.explanation?.explanationMarkdown ?? "";
    expect(parseDecisionEditorial(markdown)?.title).toBe("Périmètre MVP — Transferts intersites");
    expect(decisionExplanationBody(markdown)).toMatch(/Motivation exprimée par le Pilote/);
    expect(decisionExplanationBody(markdown)).not.toMatch(/editorialVersion/);
    const replay = await appendDecisionExplanationRevision(
      seeded.pilotId,
      seeded.projectId,
      decisionId,
      {
        explanationMarkdown: "Une seconde explication qui ne doit pas être écrite.",
        provenance: { sourceKind: "nora", epistemic: "hypothesized", contributionKind: "nora_analysis" },
        operationId: `editorial-${decisionId}`,
      },
    );
    expect(replay.status).toBe("AVAILABLE");
    expect("idempotentReplay" in replay && replay.idempotentReplay).toBe(true);
  });

  it("does not create a second acquis when Nora points an existing equivalent", async () => {
    const seeded = await seedProject("equivalent");
    const first = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Les transferts intersites sont un besoin opérationnel du premier incrément.",
      kind: "HYPOTHESIS",
      provenance: { sourceKind: "pilot", epistemic: "hypothesized", contributionKind: "pilot_fact" },
    });
    expect(first.status).toBe("AVAILABLE");
    const second = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Les mouvements entre sites restent nécessaires pour le MVP, formulés autrement.",
      kind: "HYPOTHESIS",
      equivalentAcquisId: "acquisId" in first ? first.acquisId : undefined,
      provenance: { sourceKind: "nora", epistemic: "hypothesized", contributionKind: "nora_analysis" },
    });
    expect(second.status).toBe("AVAILABLE");
    expect("deduplicated" in second && second.deduplicated).toBe(true);
    const rows = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(rows).toHaveLength(1);
    expect(rows[0]!.statement).toMatch(/besoin opérationnel/);
  });
});
