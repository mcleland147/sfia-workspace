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
  effectAttempts,
  humanDecisions,
  knowledgeSubjects,
  noraActivityEvents,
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
import { listDocuments, savePreparationDocument } from "@/domains/document/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

const REPLY = "La trajectoire tient en trois étapes : cadrer, construire, vérifier.";
const FORBIDDEN = "Titre reconstruit interdit";
const EXPLICIT_DECISION =
  "Je décide que le premier incrément n'intégrera pas de catalogue.";

function syntheticEnvelope(
  statement = "Le pilote confirme que le premier incrément exclut le catalogue.",
  anchor = false,
) {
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
          statement,
          objectRef: "perimetre-premier-increment",
          ...(anchor
            ? { humanAct: { posture: "ESTABLISHED" as const, fragments: [{ text: statement }] } }
            : {}),
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
    ],
  };
}

function qualificationFromGuard(statement?: string, anchor = false) {
  const agent = {
    processFinalOutput(_output: string): unknown {
      throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
    },
  };
  const capture = bindLiveStructuredOutputGuard(agent);
  const returned = agent.processFinalOutput(JSON.stringify(syntheticEnvelope(statement, anchor)));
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

async function seedProject(label: string) {
  const pilotId = newId("pilot");
  const { pilots } = await import("@/db/schema");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: label,
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `${label} ${newId("nm").slice(-6)}`;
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
  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
  return { pilotId, preparationId: prep.id, projectId: created.projectId };
}

function replyFor(
  input: NoraGenerateInput,
  qualification: ReturnType<typeof qualificationFromGuard>,
): NoraGenerateResult {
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
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, created.projectId));
    expect(decisions).toHaveLength(1);
    expect(decisions[0]?.kind).toBe("RECORD_DECISION");
    const activity = await db
      .select({
        phase: noraActivityEvents.phase,
        status: noraActivityEvents.status,
        summary: noraActivityEvents.summary,
      })
      .from(noraActivityEvents)
      .where(eq(noraActivityEvents.turnCommandId, turn.turnCommandId ?? ""));
    expect(
      activity.some(
        (row) =>
          row.phase === "nora.effect.document" &&
          row.status === "LIMITED" &&
          row.summary.includes("n'a pas été retenue"),
      ),
    ).toBe(true);
    expect(activity.some((row) => row.phase === "nora.effect.document" && row.status === "COMPLETED")).toBe(
      false,
    );
    expect(activity.some((row) => row.phase === "nora.effect.knowledge" && row.status === "COMPLETED")).toBe(
      true,
    );
    expect(turn.pendingDocumentCandidate ?? null).toBeNull();
    expect(turn.status).toBe("COMPLETE");

    const messages = await listMessages(pilotId, prep.id);
    const assistant = messages.filter((message) => message.role === "assistant").map((message) => message.content).join("\n");
    expect(assistant).toContain(REPLY);
    expect(assistant).not.toContain("n'a pas été retenue");
    expect(assistant).not.toContain(FORBIDDEN);

    const works = await db
      .select({ productionJson: cognitiveWorks.productionJson })
      .from(cognitiveWorks)
      .where(eq(cognitiveWorks.preparationId, prep.id));
    expect(works.map((work) => work.productionJson).join("\n")).not.toContain(FORBIDDEN);
  });

  it("D01 records an explicit human arbitration and no technical authorization", async () => {
    const statement = EXPLICIT_DECISION;
    const qualification = qualificationFromGuard(statement, true);
    const seeded = await seedProject("Isolation explicite");
    const userText = `${statement} Peux-tu maintenant me proposer la trajectoire jusqu'au MVP ?`;
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, userText, {
      clientTurnKey: newId("ctk"),
      generateReply: async (input) => replyFor(input, qualification),
    });
    expect(turn.documentSave?.reason).toBe("DOCUMENT_PROPOSAL_INVALID");
    expect(await listDocuments(seeded.pilotId, seeded.preparationId)).toEqual([]);
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisions).toHaveLength(1);
    const decision = decisions[0]!;
    expect(decision.statement).toBe(statement);
    expect(userText.includes(statement)).toBe(true);
    expect(decision.sourceKind).toBe("USER_MESSAGE");
    expect(decision.sourceRef).toBe(turn.userMessageId);
    expect(decision.pilotId).toBe(seeded.pilotId);
    expect(decision.projectId).toBe(seeded.projectId);
    expect(decision.state).toBe("APPLICABLE");
    expect(decision.scope).toBe("PROJECT");
    expect(decision.kind).toBe("RECORD_DECISION");
    const anchor = JSON.parse(decision.humanExpressionAnchor ?? "{}") as {
      messageId?: string;
      fragments?: unknown;
    };
    expect(anchor.messageId).toBe(turn.userMessageId);
    expect(anchor.fragments).toBeUndefined();
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("D03 persists an unsupported qualified statement when the qualification is already valid", async () => {
    const statement = "Le pilote confirme que le premier incrément exclut le catalogue.";
    const validated = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Trajectoire jusqu'au MVP",
      replyDraft: REPLY,
      cognitiveWorkRelation: "MATERIAL_CHANGE",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [
        {
          id: "decide",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          summary: "Décision de périmètre",
          parameters: {
            pilotageOperation: "RECORD_DECISION",
            statement,
            objectRef: "perimetre-premier-increment",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    if (!validated.ok) throw new Error(validated.reason);
    const seeded = await seedProject("Isolation baseline");
    const userText = "Propose une trajectoire jusqu'au MVP.";
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, userText, {
      clientTurnKey: newId("ctk"),
      generateReply: async (input) => replyFor(input, validated.value),
    });
    expect(turn.documentSave?.status ?? null).not.toBe("AVAILABLE");
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisions).toHaveLength(1);
    expect(decisions[0]?.statement).toBe(statement);
    expect(userText.includes(statement)).toBe(false);
    expect(turn.userMessageId).toBeTruthy();
  });

  it("R05 keeps the existing revision when a revise proposal is invalid", async () => {
    const seeded = await seedProject("Isolation révision");
    const saved = await savePreparationDocument(
      seeded.pilotId,
      seeded.preparationId,
      "Dossier historique",
      "# Dossier historique\n\nVersion conservée.\n",
      undefined,
      { correlationKey: newId("ck") },
    );
    expect(saved.status).toBe("AVAILABLE");
    const raw = syntheticEnvelope(EXPLICIT_DECISION);
    raw.intents = raw.intents.map((intent) => {
      if (intent.id === "create") {
        return {
          ...intent,
          id: "revise",
          capabilityId: "d4.revise_document",
          summary: "Réviser le dossier",
        };
      }
      if (intent.id === "publish") return { ...intent, dependsOn: ["revise"] };
      return intent;
    }) as typeof raw.intents;
    const revisedQualification = validateNoraTurnQualification(raw);
    if (!revisedQualification.ok) throw new Error(revisedQualification.reason);
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      EXPLICIT_DECISION,
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) => replyFor(input, revisedQualification.value),
      },
    );
    expect(turn.documentSave?.status).toBe("NOT_EXECUTED");
    expect(turn.documentSave?.reason).toBe("DOCUMENT_PROPOSAL_INVALID");
    expect(turn.pendingDocumentCandidate ?? null).toBeNull();
    const revisions = await db
      .select({ id: documentRevisions.id, revisionNumber: documentRevisions.revisionNumber })
      .from(documentRevisions)
      .innerJoin(documents, eq(documents.id, documentRevisions.documentId))
      .where(eq(documents.preparationId, seeded.preparationId));
    expect(revisions).toHaveLength(1);
    expect(revisions[0]?.revisionNumber).toBe(1);
    void raw;
  });
});
