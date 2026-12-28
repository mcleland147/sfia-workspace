import { describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  humanDecisions,
  conversationTurnCommands,
  importedSourceMessageLinks,
  importedSourceUploads,
  importedSources,
  knowledgeAcquis,
  messages,
  pilots,
  preparations,
} from "@/db/schema";
import { turnRaceHooks } from "@/domains/conversation/turn-command";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import {
  deleteImportedSource,
  drainImportedSourceJobs,
  listImportedSources,
  readImportedSourceText,
  stageImportedUpload,
} from "@/domains/imported-sources/service";
import { getJournalProjection } from "@/domains/knowledge/journal";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

async function pilot(name: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: name, githubUserId: `gh-${id}` });
  return id;
}

function qualification(partial: {
  goal: string;
  replyDraft: string;
  intents?: NoraGenerateResult["qualification"]["intents"];
}) {
  const raw = {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED" as const,
    goal: partial.goal,
    replyDraft: partial.replyDraft,
    intents: partial.intents ?? [],
  };
  const validated = validateNoraTurnQualification(raw);
  if (!validated.ok) throw new Error(validated.reason);
  return validated.value;
}

function replyFor(
  input: NoraGenerateInput,
  draft: ReturnType<typeof qualification>,
  observedToolSources: NoraGenerateResult["observedToolSources"] = [],
): NoraGenerateResult {
  const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
  return {
    content: draft.replyDraft ?? draft.goal,
    status: "COMPLETE",
    generationId: newId("gen"),
    mode: "deterministic-fixture",
    policy,
    modelRequested: policy.modelRequested,
    modelApplied: null,
    effortRequested: policy.effortRequested,
    effortApplied: null,
    attempts: [],
    toolCallsObserved: observedToolSources.length,
    d4CharsReturned: 0,
    observedToolSources,
    qualification: draft,
  };
}

async function seedProject(owner: string, name: string) {
  const prep = await openOrCreatePreparation(owner);
  await updatePreview(owner, prep.id, name, "Projet synthétique E1");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId: owner,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Projet synthétique E1",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") {
    throw new Error(`project create failed: ${created.status}`);
  }
  return { prep, projectId: created.projectId! };
}

describe("E1 functional and cognitive correction", () => {
  it("F01 acknowledges file-only sends and keeps the pieces for the next turn", async () => {
    const owner = await pilot("Pilote F01");
    const preparation = await openOrCreatePreparation(owner);
    const sessionId = newId("sess");
    const first = await stageImportedUpload({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      filename: "brief-synthetique.txt",
      bytes: Buffer.from("Brief synthetique Atlas: jalon interne 12.", "utf8"),
    });
    const second = await stageImportedUpload({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      filename: "annexe-synthetique.txt",
      bytes: Buffer.from("Annexe synthetique: perimetre limite.", "utf8"),
    });
    const key = newId("turn");
    const seen: { context: string; userText: string } = { context: "", userText: "" };
    const turn = await postUserMessageAndNora(owner, preparation.id, "", {
      clientTurnKey: key,
      sessionId,
      importedUploadIds: [first.uploadId, second.uploadId],
      generateReply: async (input) => {
        seen.context = input.contextSnippets.join("\n");
        seen.userText = input.userText;
        return replyFor(
          input,
          qualification({
            goal: "Accuser réception",
            replyDraft:
              "J'ai bien reçu brief-synthetique.txt et annexe-synthetique.txt. Que souhaitez-vous en faire ?",
          }),
        );
      },
    });
    expect(turn.status).toBe("COMPLETE");
    expect(seen.userText).toMatch(/pièces sans instruction/i);
    expect(seen.context).toContain("brief-synthetique.txt");
    expect(seen.context).toContain("annexe-synthetique.txt");
    expect(seen.context).toContain("Réception n'est pas une lecture");
    const inventory = await listImportedSources(owner, preparation.id);
    expect(inventory).toHaveLength(2);

    const replay = await postUserMessageAndNora(owner, preparation.id, "", {
      clientTurnKey: key,
      sessionId,
      importedUploadIds: [first.uploadId, second.uploadId],
      generateReply: async () => {
        throw new Error("replay must not call the provider");
      },
    });
    expect(replay.idempotentReplay).toBe(true);
    expect(await listImportedSources(owner, preparation.id)).toHaveLength(2);
  });

  it("F04 F05 F06 capitalize durable knowledge with imported-source provenance", async () => {
    const owner = await pilot("Pilote F04");
    const { prep, projectId } = await seedProject(owner, "Projet F04");
    const sessionId = newId("sess");
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId: prep.id,
      sessionId,
      filename: "note-strategique.txt",
      bytes: Buffer.from(
        "Note synthetique: le canal commercial diverge de la decision actuelle. Hypothese, pas une decision.",
        "utf8",
      ),
    });
    await drainImportedSourceJobs();
    const admittedTurn = await postUserMessageAndNora(owner, prep.id, "", {
      clientTurnKey: newId("turn"),
      sessionId,
      importedUploadIds: [staged.uploadId],
      generateReply: async (input) =>
        replyFor(
          input,
          qualification({
            goal: "Accuser réception",
            replyDraft: "J'ai bien reçu note-strategique.txt. Que souhaitez-vous en faire ?",
          }),
        ),
    });
    expect(admittedTurn.status).toBe("COMPLETE");
    await drainImportedSourceJobs();
    const source = (await listImportedSources(owner, prep.id))[0]!;
    const read = await readImportedSourceText({
      pilotId: owner,
      preparationId: prep.id,
      sourceId: source.id,
    });
    expect(JSON.stringify(read)).toMatch(/canal commercial/);

    const analysis = await postUserMessageAndNora(
      owner,
      prep.id,
      "Analyse la note stratégique par rapport aux orientations actuelles.",
      {
        clientTurnKey: newId("turn"),
        generateReply: async (input) =>
          replyFor(
            input,
            qualification({
              goal: "Analyser la note",
              replyDraft:
                "La note rapporte un canal commercial distinct. Ce n'est pas une décision du Pilote.",
              intents: [
                {
                  id: "subj",
                  capabilityId: "d4.record_knowledge",
                  mode: "REQUEST_EFFECT",
                  summary: "Orientation commerciale",
                  parameters: {
                    knowledgeKind: "SUBJECT",
                    subjectTitle: "Orientation commerciale",
                    knowledgeStatement:
                      "Le projet examine un canal commercial distinct, encore à arbitrer.",
                    epistemic: "limited",
                    sourceImportedSourceIds: [source.id],
                  },
                  constraints: [],
                  dependsOn: [],
                  sourceEvidence: [],
                },
                {
                  id: "acq",
                  capabilityId: "d4.record_knowledge",
                  mode: "REQUEST_EFFECT",
                  summary: "Déclaration de la note",
                  parameters: {
                    knowledgeKind: "ACQUIS",
                    knowledgeStatement:
                      "La note stratégique déclare un canal commercial distinct des orientations actuelles.",
                    epistemic: "limited",
                    subjectTitle: "Orientation commerciale",
                    sourceImportedSourceIds: [source.id],
                  },
                  constraints: [],
                  dependsOn: [],
                  sourceEvidence: [],
                },
                {
                  id: "op",
                  capabilityId: "d4.record_knowledge",
                  mode: "REQUEST_EFFECT",
                  summary: "Divergence à arbitrer",
                  parameters: {
                    knowledgeKind: "OPEN_POINT",
                    openPointTitle: "Canal commercial",
                    knowledgeStatement:
                      "Faut-il retenir le canal commercial proposé par la note stratégique ?",
                    epistemic: "limited",
                    subjectTitle: "Orientation commerciale",
                    sourceImportedSourceIds: [source.id],
                  },
                  constraints: [],
                  dependsOn: [],
                  sourceEvidence: [],
                },
              ],
            }),
            [
              {
                kind: "OTHER",
                ref: `imported_source:${source.id}`,
                title: source.originalFilename,
                versionOrSha: source.contentSha256,
                coverage: "CONSULTED",
                executedOperation: "read_imported_source",
              },
            ],
          ),
      },
    );
    expect(analysis.status).toBe("COMPLETE");
    const journal = await getJournalProjection(owner, projectId);
    expect(journal.knowledge.subjects.some((subject) => subject.title === "Orientation commerciale")).toBe(true);
    expect(
      journal.knowledge.acquis.some((row) => row.statement.includes("canal commercial distinct")),
    ).toBe(true);
    expect(
      journal.knowledge.openPoints.some((row) => row.statement.includes("canal commercial")),
    ).toBe(true);
    const acquis = (
      await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, prep.id))
    ).find((row) => row.statement.includes("canal commercial distinct"));
    expect(acquis?.provenanceJson).toContain(source.id);
    expect(acquis?.provenanceJson).toContain(source.contentSha256);
    expect(acquis?.provenanceJson).toMatch(/imported_source|importedSources/);
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, projectId));
    expect(decisions).toHaveLength(0);

    const replay = await postUserMessageAndNora(
      owner,
      prep.id,
      "Analyse la note stratégique par rapport aux orientations actuelles.",
      {
        clientTurnKey: analysis.operationId ? undefined : newId("turn"),
        generateReply: async (input) =>
          replyFor(
            input,
            qualification({
              goal: "Analyser la note",
              replyDraft: "Je réutilise l'analyse déjà capitalisée.",
              intents: [
                {
                  id: "acq2",
                  capabilityId: "d4.record_knowledge",
                  mode: "REQUEST_EFFECT",
                  summary: "Même déclaration",
                  parameters: {
                    knowledgeKind: "ACQUIS",
                    knowledgeStatement:
                      "La note stratégique déclare un canal commercial distinct des orientations actuelles.",
                    epistemic: "limited",
                    subjectTitle: "Orientation commerciale",
                    sourceImportedSourceIds: [source.id],
                  },
                  constraints: [],
                  dependsOn: [],
                  sourceEvidence: [],
                },
              ],
            }),
            [
              {
                kind: "OTHER",
                ref: `imported_source:${source.id}`,
                title: source.originalFilename,
                versionOrSha: source.contentSha256,
                coverage: "CONSULTED",
                executedOperation: "read_imported_source",
              },
            ],
          ),
      },
    );
    expect(replay.status).toBe("COMPLETE");
    const acquisAfter = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, prep.id));
    expect(
      acquisAfter.filter((row) =>
        row.statement.includes("canal commercial distinct des orientations actuelles"),
      ),
    ).toHaveLength(1);
  });

  it("F10 F11 F12 reference an existing source without reimport, and refuse a deleted one", async () => {
    const owner = await pilot("Pilote F10");
    const other = await pilot("Pilote etranger");
    const { prep } = await seedProject(owner, "Projet F10");
    const foreign = await openOrCreatePreparation(other);
    const sessionId = newId("sess");
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId: prep.id,
      sessionId,
      filename: "contrat-synthetique.txt",
      bytes: Buffer.from("Contrat synthetique: duree 12 mois.", "utf8"),
    });
    await postUserMessageAndNora(owner, prep.id, "", {
      clientTurnKey: newId("turn"),
      sessionId,
      importedUploadIds: [staged.uploadId],
      generateReply: async (input) =>
        replyFor(
          input,
          qualification({
            goal: "Accuser réception",
            replyDraft: "J'ai bien reçu contrat-synthetique.txt.",
          }),
        ),
    });
    await drainImportedSourceJobs();
    const source = (await listImportedSources(owner, prep.id))[0]!;
    const before = await db.select().from(importedSources).where(eq(importedSources.preparationId, prep.id));
    expect(before).toHaveLength(1);

    let referencedContext = "";
    const referenced = await postUserMessageAndNora(
      owner,
      prep.id,
      "Que dit cette pièce sur la durée ?",
      {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
        generateReply: async (input) => {
          referencedContext = `${input.userText}\n${input.contextSnippets.join("\n")}`;
          return replyFor(
            input,
            qualification({
              goal: "Répondre sur la pièce référencée",
              replyDraft: "La pièce est référencée. Je peux la lire si le détail est nécessaire.",
            }),
          );
        },
      },
    );
    expect(referenced.status).toBe("COMPLETE");
    expect(referencedContext).toContain("contrat-synthetique.txt");
    expect(referencedContext).toContain("pièce existante de la bibliothèque");
    const after = await db.select().from(importedSources).where(eq(importedSources.preparationId, prep.id));
    expect(after).toHaveLength(1);
    expect(after[0]?.id).toBe(source.id);

    await expect(
      postUserMessageAndNora(other, foreign.id, "Lis cette pièce.", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/disponible|introuvable|appartient/i);

    await deleteImportedSource(owner, prep.id, source.id);
    await expect(
      postUserMessageAndNora(owner, prep.id, "Relis la pièce.", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/plus disponible|introuvable/i);
    await expect(
      readImportedSourceText({
        pilotId: owner,
        preparationId: prep.id,
        sourceId: source.id,
      }),
    ).rejects.toThrow();
    expect(await listImportedSources(owner, prep.id)).toHaveLength(0);
  });

  it("F10 F11 F12 refuse a missing fingerprint, a divergent fingerprint, another project, and a partial multi-ref turn", async () => {
    const owner = await pilot("Pilote F10b");
    const { prep, projectId } = await seedProject(owner, "Projet F10b");
    const otherPrep = await openOrCreatePreparation(owner);
    await updatePreview(owner, otherPrep.id, "Autre projet F10b", "Second projet du même pilote");
    const otherRefreshed = (await db.select().from(preparations).where(eq(preparations.id, otherPrep.id)))[0];
    const otherCreated = await createProjectCommand({
      pilotId: owner,
      preparationId: otherPrep.id,
      expectedCreationRevision: otherRefreshed?.creationRevision ?? 0,
      projectName: "Autre projet F10b",
      previewSummary: "Second projet du même pilote",
      idempotencyKey: newId("idem"),
    });
    expect(otherCreated.status).toBe("CREATED");
    const sessionId = newId("sess");
    const first = await stageImportedUpload({
      pilotId: owner,
      preparationId: prep.id,
      sessionId,
      filename: "piece-a.txt",
      bytes: Buffer.from("Piece A synthetique.", "utf8"),
    });
    const second = await stageImportedUpload({
      pilotId: owner,
      preparationId: prep.id,
      sessionId,
      filename: "piece-b.txt",
      bytes: Buffer.from("Piece B synthetique.", "utf8"),
    });
    await postUserMessageAndNora(owner, prep.id, "", {
      clientTurnKey: newId("turn"),
      sessionId,
      importedUploadIds: [first.uploadId, second.uploadId],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièces reçues." })),
    });
    await drainImportedSourceJobs();
    const sources = await listImportedSources(owner, prep.id);
    expect(sources).toHaveLength(2);
    const [a, b] = sources;

    await expect(
      postUserMessageAndNora(owner, prep.id, "Lis.", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: a!.id }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/empreinte/i);

    await expect(
      postUserMessageAndNora(owner, prep.id, "Lis.", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: a!.id, expectedSha256: "c".repeat(64) }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/changé|version/i);

    await expect(
      postUserMessageAndNora(owner, otherPrep.id, "Lis.", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/disponible|appartient|introuvable/i);

    const beforePartial = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.sourceId, a!.id));
    await expect(
      postUserMessageAndNora(owner, prep.id, "Lis les deux.", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [
          { sourceId: a!.id, expectedSha256: a!.contentSha256 },
          { sourceId: b!.id, expectedSha256: "d".repeat(64) },
        ],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/changé|version/i);
    const afterPartial = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.sourceId, a!.id));
    expect(afterPartial).toHaveLength(beforePartial.length);

    const replayKey = newId("turn");
    const firstReplay = await postUserMessageAndNora(owner, prep.id, "Référence seule", {
      clientTurnKey: replayKey,
      referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Réf", replyDraft: "Référence reçue." })),
    });
    expect(firstReplay.status).toBe("COMPLETE");
    const secondReplay = await postUserMessageAndNora(owner, prep.id, "Référence seule", {
      clientTurnKey: replayKey,
      referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Réf", replyDraft: "ne doit pas repartir" })),
    });
    expect(secondReplay.idempotentReplay).toBe(true);
    const links = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.sourceId, a!.id));
    const linkedMessages = new Set(links.map((row) => row.messageId));
    expect(linkedMessages.size).toBe(links.length);

    await deleteImportedSource(owner, prep.id, a!.id);
    await expect(
      postUserMessageAndNora(owner, prep.id, "Référence seule", {
        clientTurnKey: replayKey,
        referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/plus disponible|introuvable|conflit|payload/i);
    expect(projectId).toBeTruthy();
  });

  it("F12 does not revive a source deleted while a reference turn is in flight", async () => {
    const owner = await pilot("Pilote F12c");
    const { prep } = await seedProject(owner, "Projet F12c");
    const sessionId = newId("sess");
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId: prep.id,
      sessionId,
      filename: "course-synthetique.txt",
      bytes: Buffer.from("Course synthetique.", "utf8"),
    });
    await postUserMessageAndNora(owner, prep.id, "", {
      clientTurnKey: newId("turn"),
      sessionId,
      importedUploadIds: [staged.uploadId],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
    });
    await drainImportedSourceJobs();
    const source = (await listImportedSources(owner, prep.id))[0]!;
    const turn = postUserMessageAndNora(owner, prep.id, "Référence concurrente", {
      clientTurnKey: newId("turn"),
      referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Réf", replyDraft: "Référence traitée." })),
    });
    const deletion = deleteImportedSource(owner, prep.id, source.id);
    const settled = await Promise.allSettled([turn, deletion]);
    expect(settled[1]?.status).toBe("fulfilled");
    expect(await listImportedSources(owner, prep.id)).toHaveLength(0);
    await expect(
      readImportedSourceText({
        pilotId: owner,
        preparationId: prep.id,
        sourceId: source.id,
      }),
    ).rejects.toThrow();
    await expect(
      postUserMessageAndNora(owner, prep.id, "Relis.", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/plus disponible|introuvable/i);
  });

  it("F12 rolls back reservation and source admission together, then replays without duplication", async () => {
    const owner = await pilot("Pilote F12d");
    const { prep } = await seedProject(owner, "Projet F12d");
    const sessionId = newId("sess");
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId: prep.id,
      sessionId,
      filename: "admission-synthetique.txt",
      bytes: Buffer.from("Admission synthetique.", "utf8"),
    });
    await postUserMessageAndNora(owner, prep.id, "", {
      clientTurnKey: newId("turn"),
      sessionId,
      importedUploadIds: [staged.uploadId],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
    });
    await drainImportedSourceJobs();
    const source = (await listImportedSources(owner, prep.id))[0]!;
    const failKey = newId("turn");
    let providerCalled = false;
    turnRaceHooks.afterReserveBeforeAdmit = async () => {
      throw new Error("INJECTED_ADMISSION_FAILURE");
    };
    try {
      await expect(
        postUserMessageAndNora(owner, prep.id, "Référence après réservation", {
          clientTurnKey: failKey,
          referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
          generateReply: async (input) => {
            providerCalled = true;
            return replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" }));
          },
        }),
      ).rejects.toThrow(/INJECTED_ADMISSION_FAILURE/);
    } finally {
      delete turnRaceHooks.afterReserveBeforeAdmit;
    }
    expect(providerCalled).toBe(false);
    const failedCommands = await db
      .select()
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.clientTurnKey, failKey));
    expect(failedCommands).toHaveLength(0);
    const failedMessages = await db.select().from(messages).where(eq(messages.content, "Référence après réservation"));
    expect(failedMessages).toHaveLength(0);
    const linksAfterFail = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.sourceId, source.id));
    const linksBeforeReplay = linksAfterFail.length;

    const replayKey = newId("turn");
    const first = await postUserMessageAndNora(owner, prep.id, "Référence atomique", {
      clientTurnKey: replayKey,
      referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Réf", replyDraft: "Référence admise." })),
    });
    expect(first.status).toBe("COMPLETE");
    expect(first.userMessageId).toBeTruthy();
    const replay = await postUserMessageAndNora(owner, prep.id, "Référence atomique", {
      clientTurnKey: replayKey,
      referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Réf", replyDraft: "ne doit pas repartir" })),
    });
    expect(replay.idempotentReplay).toBe(true);
    await expect(
      postUserMessageAndNora(owner, prep.id, "Contenu incompatible", {
        clientTurnKey: replayKey,
        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/payload|divergent|conflit/i);
    const links = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.sourceId, source.id));
    expect(links.length).toBe(linksBeforeReplay + 1);
    const commands = await db
      .select()
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.clientTurnKey, replayKey));
    expect(commands).toHaveLength(1);
    const upload = (
      await db.select().from(importedSourceUploads).where(eq(importedSourceUploads.id, staged.uploadId))
    )[0];
    expect(upload?.status).toBe("CONSUMED");
  });
});
