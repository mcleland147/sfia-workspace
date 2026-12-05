/**
 * Editorial enrichment does not rewrite the official decision.
 * An equivalent acquis does not create a second row.
 * Database: sfia_next_e2e only.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { conversations, humanDecisions, knowledgeAcquis, messages } from "@/db/schema";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { executePilotageCommand } from "@/domains/pilotage/service";
import {
  appendDecisionExplanationRevision,
  getCurrentDecisionExplanation,
  getJournalProjection,
} from "@/domains/knowledge/journal";
import {
  composeDecisionEditorialDocument,
  decisionExplanationBody,
  parseDecisionEditorial,
  qualifyDecisionEditorial,
} from "@/domains/knowledge/journal-editorial";
import { capitalizeAcquis, ensureSubject, maybeCapitalizeFromExchange } from "@/domains/knowledge/service";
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
    const persisted =
      "Les transferts intersites sont un besoin opérationnel prioritaire pour le premier incrément.";
    const conversationId = newId("conv");
    const messageId = newId("msg");
    await db.insert(conversations).values({
      id: conversationId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      ownerPilotId: seeded.pilotId,
    });
    await db.insert(messages).values({
      id: messageId,
      conversationId,
      role: "user",
      content: persisted,
      status: "COMPLETE",
      ordinal: 1,
    });
    const qualified = qualifyDecisionEditorial({
      title: "Périmètre MVP — Transferts intersites",
      summary: "Les transferts font partie du premier incrément.",
      expressedMotivation:
        "Les transferts doivent être inclus car ils font partie des besoins opérationnels prioritaires.",
      supportFragments: ["Les transferts intersites sont un besoin opérationnel prioritaire"],
      persistedMessage: persisted,
    });
    expect(qualified.humanAttributed).toBe(true);
    const written = await appendDecisionExplanationRevision(
      seeded.pilotId,
      seeded.projectId,
      decisionId,
      {
        explanationMarkdown: composeDecisionEditorialDocument(qualified),
        provenance: {
          sourceKind: "message",
          sourceId: messageId,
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
    const explanation = await getCurrentDecisionExplanation(
      seeded.pilotId,
      seeded.projectId,
      decisionId,
    );
    expect(explanation.status).toBe("AVAILABLE");
    if (explanation.status !== "AVAILABLE" || !explanation.explanation) {
      throw new Error("explanation missing");
    }
    expect(explanation.explanation.provenanceJson).toContain(messageId);
    expect(explanation.explanation.provenanceJson).toContain("pilot_confirmation");
    expect(explanation.explanation.provenanceJson).not.toContain("msg_absent");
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
      provenance: {
        sourceKind: "message",
        sourceId: "msg_equivalent_source",
        epistemic: "hypothesized",
        contributionKind: "nora_analysis",
      },
    });
    expect(second.status).toBe("AVAILABLE");
    expect("deduplicated" in second && second.deduplicated).toBe(true);
    const rows = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(rows).toHaveLength(1);
    expect(rows[0]!.statement).toMatch(/besoin opérationnel/);
    const kept = JSON.parse(rows[0]!.provenanceJson) as { relatedMessageIds?: string[] };
    expect(kept.relatedMessageIds).toContain("msg_equivalent_source");
  });

  it("does not announce a revision when equivalence and revision are combined", async () => {
    const seeded = await seedProject("equiv-revision");
    const first = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Le pilote démarre sur deux sites.",
      kind: "HYPOTHESIS",
      provenance: { sourceKind: "pilot", epistemic: "hypothesized", contributionKind: "pilot_fact" },
    });
    const acquisId = "acquisId" in first ? first.acquisId : "";
    const combined = await maybeCapitalizeFromExchange(seeded.pilotId, seeded.preparationId, {
      userText: "Équivalence et révision.",
      assistantText: "Refus.",
      generationId: "gen-equiv-revision",
      userMessageId: "msg-equiv-revision",
      assistantMessageId: "msg-equiv-revision-nora",
      proposals: [
        {
          intentId: "both",
          kind: "ACQUIS",
          statement: "Le pilote démarre sur deux sites, reformulé.",
          epistemic: "hypothesized",
          knowledgeRelation: "EQUIVALENT",
          equivalentAcquisId: acquisId,
          supersedesAcquisId: acquisId,
          continuityReason: "combinaison incohérente",
        },
      ],
    });
    const row = combined.capitalisations.find((item) => item.intentId === "both");
    expect(row?.status).toBe("FAILED");
    expect(row?.reason).toBe("EQUIVALENCE_AND_REVISION");
    expect(String(row?.reason ?? "")).not.toMatch(/^SUPERSEDES:/);
    const stored = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(stored).toHaveLength(1);
    expect(stored[0]!.status).toBe("CURRENT");
  });

  it("refuses a foreign or stale equivalent target and a kind change", async () => {
    const seeded = await seedProject("equiv-target");
    const foreign = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Une formulation qui ne doit pas créer de doublon.",
      kind: "HYPOTHESIS",
      equivalentAcquisId: "acq_absent",
      provenance: { sourceKind: "nora", epistemic: "hypothesized", contributionKind: "nora_analysis" },
    });
    expect(foreign.status).toBe("FAILED");
    if (foreign.status === "FAILED") expect(foreign.reason).toBe("EQUIVALENT_TARGET_UNUSABLE");
    const first = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Le renouvellement reste calé sur quatre ans.",
      kind: "HYPOTHESIS",
      provenance: { sourceKind: "pilot", epistemic: "hypothesized", contributionKind: "pilot_fact" },
    });
    const changed = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Le renouvellement devient une recommandation.",
      kind: "RECOMMENDATION",
      equivalentAcquisId: "acquisId" in first ? first.acquisId : undefined,
      provenance: { sourceKind: "nora", epistemic: "recommended", contributionKind: "nora_analysis" },
    });
    expect(changed.status).toBe("FAILED");
    if (changed.status === "FAILED") expect(changed.reason).toBe("EQUIVALENT_KIND_DIFFERS");
    const subject = await ensureSubject(seeded.pilotId, seeded.preparationId, "Sujet distinct");
    const mismatched = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Le même acquis rattaché ailleurs.",
      kind: "HYPOTHESIS",
      subjectId: "subjectId" in subject ? subject.subjectId : undefined,
      equivalentAcquisId: "acquisId" in first ? first.acquisId : undefined,
      provenance: { sourceKind: "nora", epistemic: "hypothesized", contributionKind: "nora_analysis" },
    });
    expect(mismatched.status).toBe("FAILED");
    if (mismatched.status === "FAILED") expect(mismatched.reason).toBe("EQUIVALENT_SUBJECT_MISMATCH");
    const rows = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(rows).toHaveLength(1);
    expect(rows[0]!.statement).toBe("Le renouvellement reste calé sur quatre ans.");
    expect(rows[0]!.status).toBe("CURRENT");
  });

  it("keeps an unsupported motivation as Nora's reading", async () => {
    const seeded = await seedProject("nora-reading");
    const recorded = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement: "Le déploiement démarre par un pilote sur deux sites.",
      objectRef: "deploiement",
    });
    const qualified = qualifyDecisionEditorial({
      title: "Déploiement — Pilote",
      summary: "Deux sites avant la généralisation.",
      expressedMotivation: "Nora formule une motivation que le message ne contient pas.",
      persistedMessage: "Le déploiement démarre par un pilote sur deux sites.",
    });
    expect(qualified.humanAttributed).toBe(false);
    const written = await appendDecisionExplanationRevision(
      seeded.pilotId,
      seeded.projectId,
      recorded.decisionId!,
      {
        explanationMarkdown: composeDecisionEditorialDocument(qualified),
        provenance: {
          sourceKind: "nora",
          epistemic: "hypothesized",
          contributionKind: "nora_analysis",
        },
        preparationId: seeded.preparationId,
        operationId: `editorial-nora-${recorded.decisionId}`,
      },
    );
    expect(written.status).toBe("AVAILABLE");
    const explanation = await getCurrentDecisionExplanation(
      seeded.pilotId,
      seeded.projectId,
      recorded.decisionId!,
    );
    if (explanation.status !== "AVAILABLE" || !explanation.explanation) {
      throw new Error("explanation missing");
    }
    expect(explanation.explanation.provenanceJson).toContain("nora_analysis");
    expect(explanation.explanation.provenanceJson).not.toContain("pilot_confirmation");
    expect(decisionExplanationBody(explanation.explanation.explanationMarkdown)).not.toMatch(
      /Motivation exprimée par le Pilote/,
    );
    expect(decisionExplanationBody(explanation.explanation.explanationMarkdown)).toMatch(/Lecture de Nora/);
  });
});
