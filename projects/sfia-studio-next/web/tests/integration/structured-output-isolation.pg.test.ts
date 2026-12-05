/**
 * Integrated proof: an invalid documentary production does not mutate D4,
 * while an independent knowledge record and an independent decision do.
 * Synthetic qualification. Not the N04-01 payload. Database: sfia_next_e2e only.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  cognitiveWorks,
  documentRevisions,
  documents,
  humanDecisions,
  knowledgeSubjects,
  preparations,
  technicalContracts,
} from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import {
  bindLiveStructuredOutputGuard,
  SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
} from "@/domains/conversation/nora-adapter";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import {
  applyDocumentProposalIsolation,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import { listDocuments } from "@/domains/document/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

const REPLY = "La trajectoire tient en trois étapes : cadrer, construire, vérifier.";
const FORBIDDEN = "Titre reconstruit interdit";

function syntheticEnvelope() {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    goal: "Trajectoire jusqu'au MVP",
    replyDraft: `${REPLY}\n\n\`\`\`sfia-document\n# ${FORBIDDEN}\n\nCorps qui ne doit pas être conservé.\n\`\`\``,
    cognitiveWorkRelation: "MATERIAL_CHANGE",
    workDisposition: "COMPLETE",
    investigationSufficiency: "SUFFICIENT",
    documentProposal: { title: { bad: true }, contentMarkdown: "Corps qui ne doit pas être conservé." },
    intents: [
      {
        id: "create",
        capabilityId: "d4.create_document",
        mode: "REQUEST_EFFECT",
        summary: "Créer le document de trajectoire",
        parameters: {},
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
      {
        id: "publish",
        capabilityId: "d7.prepare_publication",
        mode: "REQUEST_EFFECT",
        summary: "Publier le document refusé",
        parameters: { publicationPath: "docs/trajectoire.md" },
        constraints: [],
        dependsOn: ["create"],
        sourceEvidence: [],
      },
      {
        id: "know",
        capabilityId: "d4.record_knowledge",
        mode: "REQUEST_EFFECT",
        summary: "Retenir le périmètre",
        parameters: {
          knowledgeKind: "SUBJECT",
          knowledgeStatement: "Le périmètre du premier incrément reste à confirmer avec le pilote.",
          subjectTitle: "Périmètre du premier incrément",
          epistemic: "hypothesized",
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
      {
        id: "decide",
        capabilityId: "d6.human_decision",
        mode: "REQUEST_EFFECT",
        summary: "Décision de périmètre",
        parameters: {
          pilotageOperation: "RECORD_DECISION",
          statement: "Le pilote confirme que le premier incrément exclut le catalogue.",
          objectRef: "perimetre-premier-increment",
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
    ],
  };
}

function qualificationFromGuard() {
  const agent = {
    processFinalOutput(_output: string): unknown {
      throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
    },
  };
  const capture = bindLiveStructuredOutputGuard(agent);
  const returned = agent.processFinalOutput(JSON.stringify(syntheticEnvelope()));
  const validated = validateNoraTurnQualification(returned);
  if (!validated.ok) throw new Error(validated.reason);
  const qualification = applyDocumentProposalIsolation(
    validated.value,
    capture.documentProposalDetachReason,
  );
  expect(capture.sdkRedacted).toBe(true);
  expect(capture.recoveredLocallyValid).toBe(true);
  expect(qualification.documentProposal).toBeUndefined();
  return qualification;
}

describe("structured output isolation (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing isolation tests outside sfia_next_e2e");
    }
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE");
    }
    process.env.STUDIO_LANE = "DEV";
    delete process.env.OPENAI_API_KEY;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_E2E;
  });

  it("does not write a document and still executes the independent effects", async () => {
    const qualification = qualificationFromGuard();
    const pilotId = newId("pilot");
    const { pilots } = await import("@/db/schema");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "Pilote isolation",
      githubUserId: `gh-${pilotId}`,
    });
    const prep = await openOrCreatePreparation(pilotId);
    const name = `Isolation ${newId("nm").slice(-6)}`;
    await updatePreview(pilotId, prep.id, name, "Projet fictif d'isolation");
    const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
    const created = await createProjectCommand({
      pilotId,
      preparationId: prep.id,
      expectedCreationRevision: row.creationRevision,
      projectName: name,
      previewSummary: "Projet fictif d'isolation",
      idempotencyKey: newId("idem"),
    });
    if (created.status !== "CREATED" || !("projectId" in created)) {
      throw new Error(created.status);
    }

    const turn = await postUserMessageAndNora(pilotId, prep.id, "Propose une trajectoire jusqu'au MVP.", {
      clientTurnKey: newId("ctk"),
      generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
        const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
        return {
          content: qualification.replyDraft,
          status: "COMPLETE",
          generationId: newId("gen"),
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
        };
      },
    });

    expect(turn.documentSave?.status).toBe("NOT_EXECUTED");
    expect(turn.documentSave?.reason).toBe("DOCUMENT_PROPOSAL_INVALID");
    expect(await listDocuments(pilotId, prep.id)).toEqual([]);
    const storedDocs = await db
      .select({ id: documents.id })
      .from(documents)
      .where(eq(documents.preparationId, prep.id));
    expect(storedDocs).toEqual([]);
    const revisions = await db
      .select({ id: documentRevisions.id })
      .from(documentRevisions)
      .innerJoin(documents, eq(documents.id, documentRevisions.documentId))
      .where(eq(documents.preparationId, prep.id));
    expect(revisions).toEqual([]);
    const contracts = await db
      .select({ id: technicalContracts.id })
      .from(technicalContracts)
      .where(eq(technicalContracts.projectId, created.projectId));
    expect(contracts).toEqual([]);

    const subjects = await db
      .select({ title: knowledgeSubjects.title })
      .from(knowledgeSubjects)
      .where(eq(knowledgeSubjects.projectId, created.projectId));
    expect(subjects.map((row) => row.title)).toContain("Périmètre du premier incrément");
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, created.projectId));
    expect(decisions).toHaveLength(1);

    const messages = await listMessages(pilotId, prep.id);
    const assistant = messages.filter((message) => message.role === "assistant").map((message) => message.content).join("\n");
    expect(assistant).toContain(REPLY);
    expect(assistant).toContain("n'a pas été retenue");
    expect(assistant).not.toContain(FORBIDDEN);

    const works = await db
      .select({ productionJson: cognitiveWorks.productionJson })
      .from(cognitiveWorks)
      .where(eq(cognitiveWorks.preparationId, prep.id));
    expect(works.map((work) => work.productionJson).join("\n")).not.toContain(FORBIDDEN);
  });
});
