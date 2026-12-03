/**
 * DETERMINISTIC persistence proof for initial context consolidation.
 * The provider is a test double. This file does not prove Nora's live judgement.
 */
import { beforeAll, describe, expect, it, vi } from "vitest";

const captured = vi.hoisted(() => ({
  snippets: [] as string[][],
  replies: [] as Array<Record<string, unknown>>,
}));

vi.mock("@/domains/conversation/nora-adapter", () => ({
  generateNoraReply: async (input: { userText?: string; contextSnippets?: string[] }) => {
    captured.snippets.push(input.contextSnippets ?? []);
    const text = input.userText ?? "";
    return text.includes("Consolide") ? captured.replies[0] : captured.replies[1];
  },
  mustUseNoraFixture: () => false,
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversations, humanDecisions, messages, preparations, pilots } from "@/db/schema";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import {
  ensureInitialQualification,
  processInitialQualification,
} from "@/domains/pilotage/initial-qualification";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { capitalizeAcquis, ensureSubject } from "@/domains/knowledge/service";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
import { newId } from "@/lib/ids";

function reply(qualification: ReturnType<typeof asNoraQualification>, content: string) {
  return {
    content,
    status: "COMPLETE",
    generationId: "gen_test",
    mode: "openai-agents-sdk-live",
    modelRequested: "test-double",
    modelApplied: null,
    effortRequested: "medium",
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    qualification,
    usage: null,
    policy: { policyVersion: "test", profile: "analyse", effortRequested: "medium" },
  };
}

describe("PG — initial context consolidation persistence", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    delete process.env.OPENAI_API_KEY;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    process.env.STUDIO_LANE = "DEV";
  });

  it("persists Nora proposals, feeds trajectory, and does not duplicate on replay", async () => {
    const pilotId = newId("pilot");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "Pilote consolidation",
      githubUserId: `gh-${pilotId}`,
    });
    const prep = await openOrCreatePreparation(pilotId);
    const preparationId = prep.id;
    const conversation = (
      await db
        .select({ id: conversations.id })
        .from(conversations)
        .where(eq(conversations.preparationId, preparationId))
        .limit(1)
    )[0];
    expect(conversation?.id).toBeTruthy();
    const thread = [
      "Nous avons trois sites, Rivage, Belvédère et Aurore-Centre, douze techniciens, et environ deux cents demandes par mois.",
      "Je retiens l'organisation multisite.",
      "Faut-il une file commune entre les sites ?",
      "Non. Cette question est tranchée : chaque site conserve sa file. Il reste à définir comment combiner l'urgence et l'impact.",
    ];
    for (let i = 0; i < thread.length; i += 1) {
      await db.insert(messages).values({
        id: newId("msg"),
        conversationId: conversation!.id,
        role: i % 2 === 0 ? "user" : "assistant",
        content: thread[i],
        status: "COMPLETE",
        ordinal: i + 1,
      });
    }
    await db
      .update(preparations)
      .set({
        previewName: "Interventions multisites",
        previewSummary:
          "Centraliser les interventions techniques. Les files restent séparées par site. Les règles d'urgence et d'impact restent ouvertes.",
        projectionJson: {
          schemaVersion: 1,
          preparationId,
          revision: 1,
          updatedFromTurnKey: "turn-test",
          observedAt: new Date().toISOString(),
          name: {
            value: "Interventions multisites",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m1" },
            isCurrent: true,
          },
          intention: {
            value: "Centraliser le suivi des interventions techniques multisites.",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m1" },
            isCurrent: true,
          },
          desiredOutcome: {
            value: "Un parcours de la demande jusqu'à la clôture.",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m4" },
            isCurrent: true,
          },
          initialScope: {
            value: "Trois sites et douze techniciens.",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "m1" },
            isCurrent: true,
          },
          openQuestions: [
            {
              value: "Comment combiner l'urgence et l'impact ?",
              status: "NEEDS_CONFIRMATION",
              source: { kind: "PILOT_TURN", ref: "m4" },
              isCurrent: true,
            },
          ],
          assessment: "BASE_SUFFICIENTE",
        },
      })
      .where(eq(preparations.id, preparationId));

    const seeded = await ensureSubject(pilotId, preparationId, "Organisation des sites");
    expect(seeded.status).toBe("AVAILABLE");
    const seededId = "subjectId" in seeded ? seeded.subjectId : "";
    expect(seededId.startsWith("subj_")).toBe(true);
    const seededAcquis = await capitalizeAcquis(pilotId, preparationId, {
      statement: "Le service couvre trois sites et douze techniciens.",
      kind: "HYPOTHESIS",
      subjectId: seededId,
      provenance: { sourceKind: "message", sourceId: "msg_seed", epistemic: "hypothesized" },
    });
    expect(seededAcquis.status).toBe("AVAILABLE");

    captured.replies = [
      reply(
        asNoraQualification({
          status: "QUALIFIED",
          goal: "consolider le contexte initial",
          replyDraft: "Le contexte peut être organisé.",
          intents: [
            {
              id: "i-org",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Synthèse organisation",
              parameters: {
                knowledgeKind: "SUBJECT",
                subjectId: seededId,
                subjectTitle: "Organisation des sites",
                knowledgeStatement:
                  "L'organisation repose sur trois sites, Rivage, Belvédère et Aurore-Centre, avec douze techniciens et des files de demandes séparées.",
                epistemic: "hypothesized",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
            {
              id: "i-path",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Parcours",
              parameters: {
                knowledgeKind: "SUBJECT",
                subjectTitle: "Parcours de traitement",
                parentSubjectId: seededId,
                knowledgeStatement:
                  "Le parcours va de la demande jusqu'à la clôture, avec un compte rendu du technicien et une visibilité pour le responsable de site.",
                epistemic: "hypothesized",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
            {
              id: "i-queue",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Files séparées",
              parameters: {
                knowledgeKind: "ACQUIS",
                subjectTitle: "Organisation des sites",
                knowledgeStatement: "Chaque site conserve sa propre file de demandes.",
                epistemic: "hypothesized",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
            {
              id: "i-open",
              capabilityId: "d4.record_knowledge",
              mode: "REQUEST_EFFECT",
              summary: "Règle ouverte",
              parameters: {
                knowledgeKind: "OPEN_POINT",
                subjectTitle: "Parcours de traitement",
                knowledgeStatement: "La combinaison de l'urgence et de l'impact reste à définir.",
                epistemic: "hypothesized",
                openPointTitle: "Urgence et impact",
              },
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
          ],
        }),
        "Consolidation structurée.",
      ),
      reply(
        asNoraQualification({
          status: "NEEDS_CLARIFICATION",
          goal: "qualifier la trajectoire",
          clarifications: ["Précise le premier résultat utile."],
          intents: [],
        }),
        "Clarification.",
      ),
    ];

    const created = await createProjectCommand({
      pilotId,
      preparationId,
      expectedCreationRevision: prep.creationRevision,
      projectName: "Interventions multisites",
      previewSummary:
        "Centraliser les interventions techniques. Les files restent séparées par site.",
      idempotencyKey: `consol-${preparationId}`,
      expectInitialQualification: true,
    });
    expect(created.status).toBe("CREATED");
    if (created.status !== "CREATED") return;
    await ensureInitialQualification({
      projectId: created.projectId,
      preparationId,
      pilotId,
    });
    const first = await processInitialQualification(created.projectId, { pilotId });
    expect(first?.contextConsolidation).toBe("confirmed");
    expect(first?.status === "CLARIFICATION" || first?.status === "PROPOSED").toBe(true);

    const knowledge = await listProjectKnowledge(pilotId, created.projectId);
    const titles = knowledge.subjects.map((subject) => subject.title);
    expect(titles).toContain("Organisation des sites");
    expect(titles).toContain("Parcours de traitement");
    const kept = knowledge.subjects.find((subject) => subject.id === seededId);
    expect(kept?.title).toBe("Organisation des sites");
    const child = knowledge.subjects.find((subject) => subject.title === "Parcours de traitement");
    expect(child?.parentSubjectId).toBe(seededId);
    expect(knowledge.summariesBySubjectId[seededId]?.summaryMarkdown).toContain("Rivage");
    expect(knowledge.acquis.some((row) => row.statement.includes("trois sites"))).toBe(true);
    expect(knowledge.acquis.some((row) => row.statement.includes("propre file"))).toBe(true);
    expect(knowledge.acquis.filter((row) => row.statement.includes("trois sites"))).toHaveLength(1);
    expect(
      knowledge.openPoints.some((row) => row.status === "OPEN" && row.statement.includes("urgence")),
    ).toBe(true);
    expect(knowledge.openPoints.some((row) => /file commune/i.test(row.statement))).toBe(false);
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, created.projectId));
    expect(decisions).toHaveLength(0);

    const forecastSnippets = captured.snippets.filter((rows) =>
      rows.some((row) => row.includes("Catalogue cycles") || row.includes("Contexte consolidé")),
    );
    expect(forecastSnippets.some((rows) => rows.some((row) => row.includes("Parcours de traitement")))).toBe(
      true,
    );

    const before = knowledge.subjects.length;
    const second = await processInitialQualification(created.projectId, { pilotId });
    expect(second?.operationId).toBe(first?.operationId);
    const after = await listProjectKnowledge(pilotId, created.projectId);
    expect(after.subjects).toHaveLength(before);
    expect(after.acquis).toHaveLength(knowledge.acquis.length);
    expect(after.openPoints).toHaveLength(knowledge.openPoints.length);
  });
});
