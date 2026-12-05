/**
 * Real conversation conductor, substituted transport. One turn, one generation, several waves.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { knowledgeSubjectEvents, pilots, preparations } from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import { readSubjectKnowledge } from "@/domains/conversation/d4-read-tools";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";

function reply(
  input: NoraGenerateInput,
  qualification: ReturnType<typeof asNoraQualification>,
  content: string,
): NoraGenerateResult {
  const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
  return {
    content,
    status: "COMPLETE",
    generationId: "gen-wave-same-turn",
    mode: "deterministic-fixture",
    policy,
    modelRequested: policy.modelRequested,
    modelApplied: null,
    effortRequested: policy.effortRequested,
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    observedToolSources: [],
    qualification,
    cursorContractProduction: null,
  };
}

describe("knowledge relation conduction", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("e2e database required");
    }
    delete process.env.OPENAI_API_KEY;
  });

  it("QA-C01 QA-C04 one turn admits a relation in a later wave and the subject read returns it", async () => {
    const pilotId = newId("pilot");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "Pilote vagues",
      githubUserId: `gh-${pilotId}`,
    });
    const prep = await openOrCreatePreparation(pilotId);
    await updatePreview(pilotId, prep.id, "Vagues réelles", "Conducteur");
    const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
    const created = await createProjectCommand({
      pilotId,
      preparationId: prep.id,
      expectedCreationRevision: refreshed.creationRevision,
      projectName: "Vagues réelles",
      previewSummary: "Conducteur",
      idempotencyKey: newId("idem"),
    });
    expect(created.status === "CREATED" || created.status === "ALREADY_CREATED").toBe(true);
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Conserver deux règles incompatibles sur le même circuit",
      desiredOutcome: "La contradiction est enregistrée",
      replyDraft: "Les deux règles ne peuvent pas s'appliquer ensemble.",
      workDisposition: "COMPLETE",
      intents: [
        {
          id: "subj",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Créer le sujet du circuit",
          parameters: {
            knowledgeKind: "SUBJECT",
            knowledgeStatement: "Le circuit de validation porte une contradiction encore ouverte.",
            subjectTitle: "Circuit unique",
            epistemic: "recommended",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
        {
          id: "rule-a",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Règle A",
          parameters: {
            knowledgeKind: "ACQUIS",
            knowledgeStatement: "Le circuit unique impose une validation du responsable avant tout transfert.",
            subjectTitle: "Circuit unique",
            epistemic: "hypothesized",
          },
          constraints: [],
          dependsOn: ["subj"],
          sourceEvidence: [],
        },
        {
          id: "rule-b",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Règle B",
          parameters: {
            knowledgeKind: "ACQUIS",
            knowledgeStatement: "Le circuit unique permet au site d'origine de valider un transfert sans le responsable.",
            subjectTitle: "Circuit unique",
            epistemic: "hypothesized",
          },
          constraints: [],
          dependsOn: ["subj"],
          sourceEvidence: [],
        },
        {
          id: "relation",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Contradiction entre les deux règles",
          parameters: {
            materialContradiction: {
              leftRef: "rule-a",
              rightRef: "rule-b",
              reason: "Le même circuit ne peut pas à la fois imposer et dispenser la validation du responsable.",
              scope: "transferts du circuit unique",
              disposition: "OPEN",
            },
          },
          constraints: [],
          dependsOn: ["rule-a", "rule-b"],
          sourceEvidence: [],
        },
      ],
    });
    const turn = await postUserMessageAndNora(
      pilotId,
      prep.id,
      "Deux règles incompatibles sur le même circuit.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) =>
          reply(input, qualification, "Les deux hypothèses ne peuvent pas être vraies ensemble."),
      },
    );
    expect(turn.status).toBe("COMPLETE");
    const relationEffect = (turn.knowledgeEffects ?? []).find(
      (effect) => effect.proposalKind === "knowledge_relation",
    );
    expect(relationEffect?.status).toBe("AVAILABLE");
    expect(relationEffect?.ownerRef ?? "").toMatch(/^krel:/);
    expect(relationEffect?.reason).toBe("RELATION_OPEN_ADMITTED");
    const events = await db
      .select({ payloadJson: knowledgeSubjectEvents.payloadJson })
      .from(knowledgeSubjectEvents)
      .where(eq(knowledgeSubjectEvents.eventType, "KNOWLEDGE_RELATION_ASSERTED"));
    const ours = events.map((row) => JSON.parse(row.payloadJson) as { generationId?: string });
    expect(ours.some((row) => row.generationId === "gen-wave-same-turn")).toBe(true);

    const subjectId = (turn.knowledgeEffects ?? []).find((effect) => effect.proposalKind === "SUBJECT")
      ?.ownerRef;
    expect(subjectId).toMatch(/^subj_/);
    const reading = await readSubjectKnowledge(
      {
        pilotId,
        preparationId: prep.id,
        operationId: "op-read",
        generationId: "gen-read",
        budget: { remainingCalls: 4, remainingChars: 100000 },
      },
      { subjectId: subjectId! },
    );
    expect(reading.status).toBe("AVAILABLE");
    if (reading.status !== "AVAILABLE") return;
    expect(reading.relations?.length).toBe(1);
    expect(reading.relations?.[0]?.disposition).toBe("OPEN");
    expect(reading.relations?.[0]?.currency).toBe("CURRENT");
    expect(reading.relationTotal).toBe(1);
    expect(reading.nextRelationOffset).toBeNull();
  });
});
