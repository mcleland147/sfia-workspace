/**
 * Admission boundary: structured production is content, not a D7 intention.
 * Substituted reply. No provider call. Persistence is the e2e database.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  effectAttempts,
  noraActivityEvents,
  preparations,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import { listDocuments } from "@/domains/document/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";

const DOC_TITLE = "Dossier de cadrage fictif";
const DOC_BODY =
  "# Dossier de cadrage fictif\n\nContexte établi. Hypothèse ouverte. Recommandation non arbitrée.\n";
const CONTRACT_INSTRUCTION =
  "Créer le dossier de cadrage fictif à partir des éléments déjà consolidés dans la proposition.";
const CRITERIA = [
  "Les faits, hypothèses et recommandations sont distingués",
  "Le périmètre de la première version est explicite",
];

function procuraQualification(extra: Parameters<typeof asNoraQualification>[0]["intents"] = []) {
  return asNoraQualification({
    status: "QUALIFIED",
    goal: "Produire une première version du dossier de cadrage fictif",
    desiredOutcome: DOC_TITLE,
    replyDraft: "Le dossier est proposé. Studio enregistre le contenu.",
    workDisposition: "COMPLETE",
    investigationSufficiency: "SUFFICIENT",
    cognitiveWorkRelation: "MATERIAL_CHANGE",
    preparationAssessment: "PROPOSAL",
    productionInstruction: CONTRACT_INSTRUCTION,
    acceptanceCriteria: CRITERIA,
    documentProposal: { title: DOC_TITLE, contentMarkdown: DOC_BODY },
    intents: [
      {
        id: "create_framing",
        capabilityId: "d4.create_document",
        mode: "REQUEST_EFFECT",
        summary: "Créer le dossier dans l'espace projet",
        parameters: {},
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
      ...extra,
    ],
  });
}

function d7Intent(operation?: string) {
  return {
    id: "prepare_contract",
    capabilityId: "d7.prepare_cursor_contract" as const,
    mode: "PREPARE" as const,
    summary: "Préparer le contrat technique demandé",
    parameters: operation ? { realizationOperation: operation } : {},
    constraints: [],
    dependsOn: [],
    sourceEvidence: [],
  };
}

function reply(
  input: NoraGenerateInput,
  qualification: ReturnType<typeof asNoraQualification>,
  content: string,
  production?: NoraGenerateResult["cursorContractProduction"],
): NoraGenerateResult {
  const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
  return {
    content,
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
    cursorContractProduction: production ?? null,
  };
}

const typedProduction = {
  productionInstruction: CONTRACT_INSTRUCTION,
  acceptanceCriteria: CRITERIA,
  desiredOutcome: "Un dossier consultable dans l'espace projet",
} as const;

async function project() {
  const pilotId = newId("pilot");
  const { db: database } = await import("@/db/client");
  const { pilots } = await import("@/db/schema");
  await database.insert(pilots).values({
    id: pilotId,
    displayName: "Pilote admission",
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `Admission ${newId("nm").slice(-6)}`;
  await updatePreview(pilotId, prep.id, name, "Projet fictif d'admission");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: name,
    previewSummary: "Projet fictif d'admission",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !("projectId" in created)) {
    throw new Error(`project seed failed: ${created.status}`);
  }
  return { pilotId, preparationId: prep.id, projectId: created.projectId };
}

async function counts(projectId: string) {
  const contracts = await db
    .select({ id: technicalContracts.id, status: technicalContracts.status })
    .from(technicalContracts)
    .where(eq(technicalContracts.projectId, projectId));
  const interventions = await db
    .select({ id: realizationInterventions.id })
    .from(realizationInterventions)
    .where(eq(realizationInterventions.projectId, projectId));
  const attempts = await db
    .select({ id: effectAttempts.id })
    .from(effectAttempts)
    .where(eq(effectAttempts.projectId, projectId));
  return { contracts, interventions, attempts };
}

describe("capability effect admission", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("e2e database required");
    }
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE");
    }
    process.env.STUDIO_LANE = "DEV";
    delete process.env.OPENAI_API_KEY;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_E2E;
  });

  it("QA-02 persists the internal document and no Cursor contract", async () => {
    const seeded = await project();
    const qualification = procuraQualification();
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Je souhaite une première version du dossier dans notre espace projet.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) =>
          reply(input, qualification, "Le dossier de cadrage fictif, révision 1, est disponible."),
      },
    );
    expect(turn.status).toBe("COMPLETE");
    expect(turn.documentSave?.status).toBe("AVAILABLE");
    expect(turn.preparedContract ?? null).toBeNull();
    expect(turn.humanDecisionCreated).toBe(false);
    const docs = await listDocuments(seeded.pilotId, seeded.preparationId);
    expect(docs).toHaveLength(1);
    expect(docs[0]?.document.title).toBe(DOC_TITLE);
    expect(docs[0]?.latestRevision?.revisionNumber).toBe(1);
    const persisted = await counts(seeded.projectId);
    expect(persisted.contracts).toEqual([]);
    expect(persisted.interventions).toEqual([]);
    expect(persisted.attempts).toEqual([]);
    const activity = await db
      .select({ phase: noraActivityEvents.phase })
      .from(noraActivityEvents)
      .where(eq(noraActivityEvents.turnCommandId, turn.turnCommandId ?? ""));
    expect(activity.some((row) => row.phase === "nora.contract.prepare")).toBe(false);
  });

  it("QA-03 ignores a typed contract submission without a D7 intent", async () => {
    const seeded = await project();
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Expliquer le dossier",
      replyDraft: "Voici l'explication. Aucun contrat n'est demandé.",
      intents: [],
    });
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Explique le dossier, sans préparer de contrat.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) =>
          reply(input, qualification, qualification.replyDraft, typedProduction),
      },
    );
    expect(turn.status).toBe("COMPLETE");
    expect(turn.preparedContract ?? null).toBeNull();
    expect((await counts(seeded.projectId)).contracts).toEqual([]);
    expect((await counts(seeded.projectId)).interventions).toEqual([]);
  });

  it("QA-04 prepares an inspectable DRAFT from an explicit D7 intent and does not dispatch", async () => {
    const seeded = await project();
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Préparer le contrat technique demandé",
      desiredOutcome: "Mission locale inspectable",
      replyDraft: "Le brouillon de contrat est préparé. Il n'est pas autorisé.",
      workDisposition: "COMPLETE",
      productionInstruction: CONTRACT_INSTRUCTION,
      acceptanceCriteria: CRITERIA,
      intents: [d7Intent()],
    });
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Prépare le contrat technique de cette mission fictive.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) =>
          reply(input, qualification, qualification.replyDraft, {
            ...typedProduction,
            desiredOutcome: "Mission locale inspectable",
          }),
      },
    );
    expect(turn.preparedContract?.status).toBe("DRAFT");
    expect(turn.preparedContract?.version).toBe(1);
    expect(turn.documentSave ?? null).toBeNull();
    const persisted = await counts(seeded.projectId);
    expect(persisted.contracts).toHaveLength(1);
    expect(persisted.contracts[0]?.status).toBe("DRAFT");
    expect(persisted.interventions).toHaveLength(1);
    expect(persisted.attempts).toEqual([]);
  });

  it("QA-06 admits a document and a contract when both intentions are present", async () => {
    const seeded = await project();
    const qualification = procuraQualification([d7Intent()]);
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Rédige le dossier interne et prépare aussi le contrat technique.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) =>
          reply(input, qualification, "Le dossier et le brouillon de contrat sont préparés.", typedProduction),
      },
    );
    expect(turn.documentSave?.status).toBe("AVAILABLE");
    expect(turn.preparedContract?.status).toBe("DRAFT");
    const docs = await listDocuments(seeded.pilotId, seeded.preparationId);
    expect(docs).toHaveLength(1);
    expect((await counts(seeded.projectId)).contracts).toHaveLength(1);
    expect((await counts(seeded.projectId)).attempts).toEqual([]);
  });

  it("QA-09 does not version a contract when the turn only discusses it", async () => {
    const seeded = await project();
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Discuter du contrat",
      replyDraft: "Nous en discutons. Je ne prépare pas de nouvelle version.",
      intents: [d7Intent("discuss")],
    });
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Explique le contrat, sans nouvelle version.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) =>
          reply(input, qualification, qualification.replyDraft, {
            ...typedProduction,
            realizationOperation: "discuss",
          }),
      },
    );
    expect(turn.preparedContract ?? null).toBeNull();
    expect((await counts(seeded.projectId)).contracts).toEqual([]);
  });

  it("QA-10 does not attach a later document request to a previous contract", async () => {
    const seeded = await project();
    const firstQualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Préparer le contrat",
      desiredOutcome: "Mission locale",
      replyDraft: "Brouillon préparé.",
      productionInstruction: CONTRACT_INSTRUCTION,
      acceptanceCriteria: CRITERIA,
      intents: [d7Intent()],
    });
    const first = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Prépare le contrat technique.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input) =>
          reply(input, firstQualification, firstQualification.replyDraft, typedProduction),
      },
    );
    expect(first.preparedContract?.status).toBe("DRAFT");
    const second = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Maintenant, rédige seulement le dossier interne.",
      {
        clientTurnKey: newId("ctk"),
        forceNewCognitiveWork: true,
        generateReply: async (input) =>
          reply(input, procuraQualification(), "Le dossier est enregistré.", typedProduction),
      },
    );
    expect(second.documentSave?.status).toBe("AVAILABLE");
    expect(second.preparedContract ?? null).toBeNull();
    expect((await counts(seeded.projectId)).contracts).toHaveLength(1);
  });

  it("QA-12 replays the documentary turn without a second document or a contract", async () => {
    const seeded = await project();
    const key = newId("ctk");
    const qualification = procuraQualification();
    const send = () =>
      postUserMessageAndNora(
        seeded.pilotId,
        seeded.preparationId,
        "Je souhaite une première version du dossier dans notre espace projet.",
        {
          clientTurnKey: key,
          generateReply: async (input) =>
            reply(input, qualification, "Le dossier est disponible."),
        },
      );
    const first = await send();
    const second = await send();
    expect(first.documentSave?.status).toBe("AVAILABLE");
    expect(second.idempotentReplay).toBe(true);
    expect(second.documentSave?.documentId).toBe(first.documentSave?.documentId);
    const docs = await listDocuments(seeded.pilotId, seeded.preparationId);
    expect(docs).toHaveLength(1);
    expect((await counts(seeded.projectId)).contracts).toEqual([]);
  });
});
