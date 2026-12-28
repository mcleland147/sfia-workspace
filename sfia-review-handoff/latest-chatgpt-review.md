# Review Pack FULL — ML5 E1 consolidation technique finale

Date : 2026-12-28T10:55:09.794351+01:00
Cycle : C08 Delivery / implémentation
Supports : C09, C10, C12, C15
Profil : Critical
Typologie : EVOL
Branche : fix/next-ml5-consolidation-e1-a
HEAD initial : 6ca65e3488be6197d3e9908b3654869bf13ce6fe
HEAD final : 96bb2561134b3c495fd9ddb41c5246d95ba1fa42
Commit code livré en DEV : b6d6576bb843bbd9bf7555f359aba90a2efc9854
Arbre Git final : 998ddb58840895d0a0efa4d1300c3d084ebb3440
Arbre web final : 82fd9f420a10be12ab811cc1450d5993e682d424
Base origin/main : dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
Branche documentaire E : docs/next-ml5-consolidation-e @ 8a066e8753d11b436259b270c3c1b72313d451d6
Handoff précédent : 433b0a0fabbac69a969d9e5e0d27828602e5e213
Blob handoff précédent : 375cad7308764e2fa4f4ddabd7c27446b5c4487b

## Verdict proposé

READY FOR INDEPENDENT DEV REVIEW WITH EXPLICIT RESERVES

E1 NOT ACCEPTED. RECETTE UNCHANGED. E1 UX/UI CORRECTIVE LOT NOT STARTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Truth initial

- Worktree /Users/morris/Projects/sfia-wt-next-ml5-e1-a
- Branche fix/next-ml5-consolidation-e1-a
- HEAD 6ca65e3488be6197d3e9908b3654869bf13ce6fe
- Arbre 2ed9056ca186c030f0243b03f59075b400ab83fe
- Arbre web 85e1d0b62b5c5fb711c88eb26fdbdb8ff030355c
- origin/main dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
- docs/next-ml5-consolidation-e 8a066e8753d11b436259b270c3c1b72313d451d6
- sfia/review-handoff 433b0a0fabbac69a969d9e5e0d27828602e5e213 blob 375cad7308764e2fa4f4ddabd7c27446b5c4487b
- Worktree propre hors .tmp-sfia-review/ ; aucun fichier staged
- Fetch distant confirmé, aucune divergence

## ENV-01

ENV ROUTING COMPLETE
DEV 127.0.0.1:3100, PostgreSQL 5433, schéma 035, STUDIO_LANE=DEV
CI PostgreSQL 5436, user ci, db sfia_studio_next_ci
RECETTE 127.0.0.1:3200 PID 32684 build lBxfx0HHggDQQXJCL34h- worktree recette-856476170 inchangé
Candidat DEV livré : build pNzCvR6PMWPqVTaS5KDrP, digest f4b1bfdd3a49725eccdea6eb1cac597f1d95ebcb9dc513a8b7081721a7c4de4d, source code b6d6576bb843bbd9bf7555f359aba90a2efc9854
HEAD documentaire après delivery-history : 96bb2561134b3c495fd9ddb41c5246d95ba1fa42 (arbre web inchangé)
Aucun appel OpenAI LIVE. Aucune livraison RECETTE.

## Sources lues

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md
- prompts/templates/sfia-cycle-execution-template.md
- method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/04-cycle-to-ckc-routing-matrix.md
- method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/02-fifteen-cycles-synthetic-map.md
- method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/pilots/04-qa-validation.md
- projects/sfia-studio-next/governance/SEF.md
- projects/sfia-studio-next/governance/roadmap.md
- projects/sfia-studio-next/governance/product-naming-conventions.md
- projects/sfia-studio-next/governance/environnements-recette-et-promotions.md blob 5d5fa3e50b10060bf9161bac5d22e6650819c477
- projects/sfia-studio-next/governance/product-versioning.md blob 8bc93e0fafac0f981c446e978a37f5f93d183875
- décisions Nora 12/11, 05/12, 06/12, 12/12
- conception continuité cognitive, connaissances, sujets, décisions
- architecture-technique/e1-continuite-cognitive-as-built.md
- construction/delivery-history.md
- dossier E et suivi-travaux depuis 8a066e8753
- Review Handoff précédent 433b0a0f intégral
- code pending/reconcile, compositeur, API messages, admission, restitution

## Diagnostic confirmé

E-ANO-014.b CONFIRMÉ
- ThreadPendingTurn ne stockait que content, clientTurnKey, clientCommandKey.
- reconcilePending rejouait POST avec seulement content et clientTurnKey.
- L'API renvoyait turnCommandId = operationId.
- Les uploads pending étaient en mémoire seulement.
- Un pending legacy pouvait être rejoué en texte seul.

E-ANO-014.c CONFIRMÉ
- admitImportedSourcesInTurn faisait continue si upload absent, source supprimée, ou upload CONSUMED.
- Un upload consommé par un autre message pouvait être ignoré silencieusement.
- Une source disparue après prévalidation pouvait laisser un message admis sans rattachement.

E-ANO-013.a CONFIRMÉ sur le chemin continuation échouée
- Si la continuation n'était pas utilisable et keepPrimaryWithoutContinuation était faux, assistantBody restait la réponse primaire et le tour pouvait rester COMPLETE.
- restitutionPending était vrai, mais la projection COMPLETE pouvait encore présenter l'effet comme abouti.

## Corrections

- Capture du payload soumis dans le pending Travail et préparation.
- Rejeu uniquement si payloadCaptured ; sinon refus du rejeu texte seul.
- API turnCommandId canonique.
- Distinction HTTP 5xx = UNKNOWN, 4xx = REJECTED.
- Effacement des seules pièces acquittées.
- Admission fail-closed dans la transaction de réservation.
- Rejeu compatible après suppression sans résurrection.
- Continuation échouée + effet non confirmé => tour UNKNOWN + restitutionPending.

## Fichiers créés

Aucun nouveau module de production. Tests ajoutés dans les fichiers existants.

## Contenu complet des tests unitaires E1

```
import { describe, expect, it } from "vitest";
import {
  applicativeFactsForNora,
  pilotFacingApplicativeFacts,
} from "@/domains/conversation/mission-continuity";
import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
import { admissionFromHttpResponse } from "@/components/figma/imported-source-client";
import { pendingReplayBody } from "@/domains/pilotage/thread-recovery";
import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
import {
  cognitiveMessageWithImportedSources,
  currentTurnImportedSourcesBlock,
} from "@/domains/imported-sources/turn-binding";
import { formatSourceActivitySummary } from "@/domains/conversation/activity-labels";

describe("E1 functional and cognitive correction (DET)", () => {
  it("acknowledges received files without treating receipt as a reading", () => {
    const block = currentTurnImportedSourcesBlock({
      sources: [
        { filename: "brief-synthetique.pdf", family: "PDF", userStatusLabel: "Disponible" },
        { filename: "notes-synthetiques.docx", family: "WORD", userStatusLabel: "Disponible" },
      ],
      textualInstruction: false,
      referencedExisting: false,
    });
    expect(block).toContain("brief-synthetique.pdf");
    expect(block).toContain("Réception n'est pas une lecture");
    expect(block).toContain("aucune instruction textuelle");
    expect(block).not.toMatch(/j'ai lu|lecture effectuée/i);
  });

  it("keeps historical file-only messages visible to cognitive context", () => {
    const text = cognitiveMessageWithImportedSources("", [
      { filename: "piece-a.txt", family: "TEXT", userStatusLabel: "Disponible" },
    ]);
    expect(text).toContain("aucune instruction textuelle");
    expect(text).toContain("piece-a.txt");
    expect(text).toContain("pas une lecture");
  });

  it("extracts imported-source provenance ids from qualified proposals", () => {
    const q = asNoraQualification({
      status: "QUALIFIED",
      goal: "Capitaliser l'analyse",
      replyDraft: "La note apporte un canal commercial distinct.",
      intents: [
        {
          id: "k1",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Canal commercial",
          parameters: {
            knowledgeKind: "ACQUIS",
            knowledgeStatement: "La note stratégique propose un canal commercial distinct.",
            epistemic: "limited",
            sourceImportedSourceIds: ["src_note_synthetique"],
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    const proposals = extractKnowledgeProposals(q);
    expect(proposals).toHaveLength(1);
    expect(proposals[0]?.sourceImportedSourceIds).toEqual(["src_note_synthetique"]);
  });

  it("accepts an imported-source id cited in sourceEvidence when the parameter is absent", () => {
    const q = asNoraQualification({
      status: "QUALIFIED",
      goal: "Capitaliser l'écart",
      replyDraft: "L'annexe propose un autre canal.",
      intents: [
        {
          id: "k2",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Écart de canal",
          parameters: {
            knowledgeKind: "OPEN_POINT",
            knowledgeStatement: "L'annexe propose un canal distinct de l'orientation en vigueur.",
            epistemic: "limited",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: ["src_annexe_synthetique"],
        },
      ],
    });
    expect(extractKnowledgeProposals(q)[0]?.sourceImportedSourceIds).toEqual(["src_annexe_synthetique"]);
  });

  it("keeps machine facts for Nora and métier presentation for the Pilot", () => {
    const input = {
      knowledge: [
        {
          attempted: true,
          status: "AVAILABLE",
          proposalKind: "ACQUIS",
          ownerRef: "acq_secret",
          reason: null,
        },
      ],
      pilotage: [
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          decisionId: "dec_secret",
          reasonCode: "OK",
        },
      ],
    };
    const facts = applicativeFactsForNora(input);
    expect(facts).toContain("ownerRef=acq_secret");
    expect(facts).toContain("decisionId=dec_secret");
    expect(facts).toContain("operation=RECORD_DECISION");
    const presented = pilotFacingApplicativeFacts(input);
    expect(presented).toContain("connaissance : enregistré");
    expect(presented).toContain("décision : enregistré");
    expect(presented).not.toMatch(/acq_secret|dec_secret|ownerRef|decisionId|RECORD_DECISION/);
  });

  it("requires a canonical fingerprint and accepts the previous client alias", () => {
    expect(
      normalizeReferencedImportedSourceDto({
        sourceId: "src_1",
        expectedSha256: "a".repeat(64),
      }),
    ).toEqual({ sourceId: "src_1", expectedSha256: "a".repeat(64) });
    expect(
      normalizeReferencedImportedSourceDto({
        sourceId: "src_1",
        contentSha256: "b".repeat(64),
      }),
    ).toEqual({ sourceId: "src_1", expectedSha256: "b".repeat(64) });
    expect(() => normalizeReferencedImportedSourceDto({ sourceId: "src_1" })).toThrow(/empreinte/i);
    expect(() =>
      normalizeReferencedImportedSourceDto({ sourceId: "src_1", expectedSha256: "not-a-hash" }),
    ).toThrow(/empreinte/i);
  });

  it("distinguishes confirmed admission, rejection, and an indeterminate result", () => {
    expect(admissionFromHttpResponse(true, { admission: { status: "ADMITTED", userMessageId: "msg_1" } }).status).toBe(
      "ADMITTED",
    );
    expect(admissionFromHttpResponse(false, { errorCategory: "CONFLICT" }, 409).status).toBe("REJECTED");
    expect(admissionFromHttpResponse(false, { errorCategory: "DEPENDENCY_UNAVAILABLE" }, 500).status).toBe(
      "UNKNOWN",
    );
    expect(admissionFromHttpResponse(true, { status: "COMPLETE" } as never).status).toBe("UNKNOWN");
  });

  it("never replays a pending documentary send as text-only when the payload was not captured", () => {
    expect(
      pendingReplayBody({
        content: "Lis la note",
        clientTurnKey: "turn-legacy",
        clientCommandKey: "conv-auth:turn-legacy",
      }),
    ).toBeNull();
    expect(
      pendingReplayBody({
        content: "Lis la note",
        clientTurnKey: "turn-1",
        clientCommandKey: "conv-auth:turn-1",
        payloadCaptured: true,
        importedUploadIds: ["upl_1"],
        referencedImportedSources: [{ sourceId: "src_1", expectedSha256: "a".repeat(64) }],
      }),
    ).toEqual({
      content: "Lis la note",
      clientTurnKey: "turn-1",
      importedUploadIds: ["upl_1"],
      referencedImportedSources: [{ sourceId: "src_1", expectedSha256: "a".repeat(64) }],
    });
  });

  it("labels an attested imported-source reading by filename", () => {
    const summary = formatSourceActivitySummary({
      kind: "OTHER",
      ref: "imported_source:src_1",
      title: "bilan-synthetique.txt",
      coverage: "CONSULTED",
      executedOperation: "read_imported_source",
    });
    expect(summary).toContain("bilan-synthetique.txt");
    expect(summary).toMatch(/lue/i);
  });
});

```

## Contenu complet du test PG E1

```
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
    const replayAfterDelete = await postUserMessageAndNora(owner, prep.id, "Référence seule", {
      clientTurnKey: replayKey,
      referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
      generateReply: async () => {
        throw new Error("replay must not call the provider");
      },
    });
    expect(replayAfterDelete.idempotentReplay).toBe(true);
    expect(await listImportedSources(owner, prep.id)).toHaveLength(1);
    await expect(
      postUserMessageAndNora(owner, prep.id, "Nouvelle référence", {
        clientTurnKey: newId("turn"),
        referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/plus disponible|introuvable/i);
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

  it("F12 keeps valid files and text when one upload was refused before admission", async () => {
    const owner = await pilot("Pilote F12e");
    const preparation = await openOrCreatePreparation(owner);
    const sessionId = newId("sess");
    const valid = await stageImportedUpload({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      filename: "valide-synthetique.txt",
      bytes: Buffer.from("Fichier valide.", "utf8"),
    });
    const refused = await stageImportedUpload({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      filename: "refuse-synthetique.exe",
      bytes: Buffer.from("MZ unsupported", "utf8"),
    });
    expect(refused.status).toBe("REFUSED");
    const turn = await postUserMessageAndNora(owner, preparation.id, "Voici les pièces.", {
      clientTurnKey: newId("turn"),
      sessionId,
      importedUploadIds: [valid.uploadId, refused.uploadId],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce valide reçue." })),
    });
    expect(turn.status).toBe("COMPLETE");
    expect(turn.userMessageId).toBeTruthy();
    const inventory = await listImportedSources(owner, preparation.id);
    expect(inventory.map((row) => row.originalFilename)).toEqual(["valide-synthetique.txt"]);
    const links = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.messageId, turn.userMessageId!));
    expect(links).toHaveLength(1);
  });

  it("F12 rolls back when an expected source disappears after prevalidation", async () => {
    const owner = await pilot("Pilote F12f");
    const { prep } = await seedProject(owner, "Projet F12f");
    const sessionId = newId("sess");
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId: prep.id,
      sessionId,
      filename: "disparue-synthetique.txt",
      bytes: Buffer.from("Source a disparaitre.", "utf8"),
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
      await deleteImportedSource(owner, prep.id, source.id);
    };
    try {
      await expect(
        postUserMessageAndNora(owner, prep.id, "Référence disparue", {
          clientTurnKey: failKey,
          referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
          generateReply: async (input) => {
            providerCalled = true;
            return replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" }));
          },
        }),
      ).rejects.toThrow(/plus disponible|introuvable|rattachement/i);
    } finally {
      delete turnRaceHooks.afterReserveBeforeAdmit;
    }
    expect(providerCalled).toBe(false);
    expect(
      await db
        .select()
        .from(conversationTurnCommands)
        .where(eq(conversationTurnCommands.clientTurnKey, failKey)),
    ).toHaveLength(0);
    expect(await db.select().from(messages).where(eq(messages.content, "Référence disparue"))).toHaveLength(0);
  });

  it("F12 rolls back a multi-source admission after the first association", async () => {
    const owner = await pilot("Pilote F12g");
    const { prep } = await seedProject(owner, "Projet F12g");
    const sessionId = newId("sess");
    for (const name of ["piece-a.txt", "piece-b.txt"]) {
      const staged = await stageImportedUpload({
        pilotId: owner,
        preparationId: prep.id,
        sessionId,
        filename: name,
        bytes: Buffer.from(`${name} synthetique.`, "utf8"),
      });
      await postUserMessageAndNora(owner, prep.id, "", {
        clientTurnKey: newId("turn"),
        sessionId,
        importedUploadIds: [staged.uploadId],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
      });
    }
    await drainImportedSourceJobs();
    const sources = await listImportedSources(owner, prep.id);
    expect(sources).toHaveLength(2);
    const failKey = newId("turn");
    let providerCalled = false;
    turnRaceHooks.afterFirstImportedSourceAssociation = async () => {
      throw new Error("INJECTED_AFTER_FIRST_LINK");
    };
    try {
      await expect(
        postUserMessageAndNora(owner, prep.id, "Deux références", {
          clientTurnKey: failKey,
          referencedImportedSources: sources.map((source) => ({
            sourceId: source.id,
            expectedSha256: source.contentSha256,
          })),
          generateReply: async (input) => {
            providerCalled = true;
            return replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" }));
          },
        }),
      ).rejects.toThrow(/INJECTED_AFTER_FIRST_LINK/);
    } finally {
      delete turnRaceHooks.afterFirstImportedSourceAssociation;
    }
    expect(providerCalled).toBe(false);
    expect(
      await db
        .select()
        .from(conversationTurnCommands)
        .where(eq(conversationTurnCommands.clientTurnKey, failKey)),
    ).toHaveLength(0);
    expect(await db.select().from(messages).where(eq(messages.content, "Deux références"))).toHaveLength(0);
    const links = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.sourceId, sources[0]!.id));
    expect(links.every((row) => row.messageId !== failKey)).toBe(true);
  });

  it("F12 refuses a consumed upload on a later distinct message", async () => {
    const owner = await pilot("Pilote F12h");
    const preparation = await openOrCreatePreparation(owner);
    const sessionId = newId("sess");
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      filename: "consommee-synthetique.txt",
      bytes: Buffer.from("Deja consommee.", "utf8"),
    });
    const first = await postUserMessageAndNora(owner, preparation.id, "", {
      clientTurnKey: newId("turn"),
      sessionId,
      importedUploadIds: [staged.uploadId],
      generateReply: async (input) =>
        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
    });
    expect(first.userMessageId).toBeTruthy();
    await expect(
      postUserMessageAndNora(owner, preparation.id, "Autre message", {
        clientTurnKey: newId("turn"),
        sessionId,
        importedUploadIds: [staged.uploadId],
        generateReply: async (input) =>
          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
      }),
    ).rejects.toThrow(/autre message|consommée|admissible/i);
    const links = await db
      .select()
      .from(importedSourceMessageLinks)
      .where(eq(importedSourceMessageLinks.messageId, first.userMessageId!));
    expect(links).toHaveLength(1);
  });

  const anticipatedKnowledgeIntent = {
    id: "acq-inject",
    capabilityId: "d4.record_knowledge" as const,
    mode: "REQUEST_EFFECT" as const,
    summary: "Consigne synthetique",
    parameters: {
      knowledgeKind: "ACQUIS" as const,
      knowledgeStatement: "Les ateliers du projet se tiennent le mardi matin.",
      epistemic: "limited" as const,
      supersedesAcquisId: "acq_missing_target",
    },
    constraints: [],
    dependsOn: [],
    sourceEvidence: [],
  };

  it("E-ANO-013.a does not present a refused knowledge effect as achieved", async () => {
    const owner = await pilot("Pilote 013");
    const { prep, projectId } = await seedProject(owner, "Projet 013");
    const turn = await postUserMessageAndNora(owner, prep.id, "Consigne cette orientation.", {
      clientTurnKey: newId("turn"),
      generateReply: async (input) =>
        replyFor(
          input,
          qualification({
            goal: "Capitaliser",
            replyDraft: "L'acquis est enregistré dans le Journal.",
            intents: [anticipatedKnowledgeIntent],
          }),
        ),
    });
    const journal = await getJournalProjection(owner, projectId);
    expect(journal.knowledge.acquis).toHaveLength(0);
    const effect = (turn.knowledgeEffects ?? [])[0];
    expect(effect).toBeTruthy();
    expect(["AVAILABLE", "APPLIED", "CREATED", "UPDATED", "OK", "SUCCESS", "COMPLETED"]).not.toContain(
      String(effect?.status ?? "").toUpperCase(),
    );
    if (turn.status === "COMPLETE") {
      expect(turn.turnProjection?.restitutionPending).not.toBe(true);
    } else {
      expect(turn.turnProjection?.restitutionPending).toBe(true);
    }
    expect(turn.turnCommandId).toBeTruthy();
    expect(turn.turnCommandId).not.toBe(turn.operationId);
  });

  it("E-ANO-013.a keeps restitution pending when continuation fails after a refused effect", async () => {
    process.env.STUDIO_NORA_FACTS_CONTINUE = "fail";
    try {
      const owner = await pilot("Pilote 013b");
      const { prep, projectId } = await seedProject(owner, "Projet 013b");
      const turn = await postUserMessageAndNora(owner, prep.id, "Consigne cette orientation.", {
        clientTurnKey: newId("turn"),
        generateReply: async (input) =>
          replyFor(
            input,
            qualification({
              goal: "Capitaliser",
              replyDraft: "L'acquis est enregistré dans le Journal.",
              intents: [anticipatedKnowledgeIntent],
            }),
          ),
      });
      const journal = await getJournalProjection(owner, projectId);
      expect(journal.knowledge.acquis).toHaveLength(0);
      expect(turn.turnProjection?.restitutionPending).toBe(true);
      expect(turn.status).not.toBe("COMPLETE");
    } finally {
      delete process.env.STUDIO_NORA_FACTS_CONTINUE;
    }
  });
});

```

## Contenu complet du test navigateur E1

```
import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import { importedSourceMessageLinks, importedSources, preparations } from "../../src/db/schema";
import { createProjectCommand } from "../../src/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
import { newId } from "../../src/lib/ids";
import { createSyntheticCiSession } from "./synthetic-session";

test("F10 transports the selected source fingerprint through the real composer and API", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet ref ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Référence synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Référence synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;

  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);

  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-synthetique.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique de reference.", "utf8"),
        },
      },
    },
  );
  expect(upload.ok()).toBe(true);
  const staged = (await upload.json()) as { uploadId?: string };
  expect(staged.uploadId).toBeTruthy();

  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "",
      clientTurnKey: newId("turn"),
      importedUploadIds: [staged.uploadId],
    },
  });

  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.contentSha256).toMatch(/^[a-f0-9]{64}$/);

  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${source!.id}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-synthetique.txt");
  await expect(page.getByTestId("thread-send")).toBeEnabled();

  const postPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await page.getByTestId("thread-send").click();
  const posted = await postPromise;
  const payload = posted.postDataJSON() as {
    content?: string;
    referencedImportedSources?: Array<{
      sourceId?: string;
      expectedSha256?: string;
      contentSha256?: string;
    }>;
    importedUploadIds?: string[];
  };
  expect(payload.content ?? "").toBe("");
  expect(payload.importedUploadIds ?? []).toEqual([]);
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
  ]);

  const missing = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "Lis",
      clientTurnKey: newId("turn"),
      referencedImportedSources: [{ sourceId: source!.id }],
    },
  });
  expect(missing.status()).toBe(400);

  const wrong = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "Lis",
      clientTurnKey: newId("turn"),
      referencedImportedSources: [{ sourceId: source!.id, expectedSha256: "e".repeat(64) }],
    },
  });
  expect(wrong.status()).toBe(409);

  const remaining = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.preparationId, preparation.id));
  expect(remaining).toHaveLength(1);
  expect(remaining[0]?.id).toBe(source!.id);
});

test("F10 keeps the Travail draft and reference when admission is rejected", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet ack ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Admission synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Admission synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;

  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);

  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-ack.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique admission.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let sourceId = "";
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.id) {
      sourceId = rows[0].id;
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(sourceId).toBeTruthy();

  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${sourceId}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
  await page.getByTestId("thread-draft").fill("Brouillon à conserver");

  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "ADMISSION_FAILED", errorCategory: "DEPENDENCY_UNAVAILABLE" }),
      });
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon à conserver");
});

test("F10 sends a SAS reference alone and confirms admission", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-sas.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique SAS.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.id).toBeTruthy();

  await page.goto(`/preparations/${preparation.id}`);
  const composer = page.getByRole("main").getByTestId("prep-composer");
  await expect(composer).toBeVisible({ timeout: 20_000 });
  await page.evaluate(
    ({ scope, sourceId, sha }) => {
      sessionStorage.setItem(
        `sfia.composer.imported-refs:v1:${scope}`,
        JSON.stringify([{ sourceId, filename: "note-sas.txt", contentSha256: sha }]),
      );
      window.dispatchEvent(new Event("sfia-reference-imported-source"));
    },
    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
  );
  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas.txt");
  await expect(composer.getByTestId("prep-send")).toBeEnabled();
  const postPromise = page.waitForResponse(
    (response) =>
      response.request().method() === "POST" &&
      response.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await composer.getByTestId("prep-send").click();
  const posted = await postPromise;
  expect(posted.ok()).toBe(true);
  const body = (await posted.json()) as {
    admission?: { status?: string; userMessageId?: string | null };
    userMessageId?: string | null;
  };
  expect(body.admission?.status ?? (body.userMessageId ? "ADMITTED" : "")).toBe("ADMITTED");
  expect(
    (body as { admission?: { turnCommandId?: string | null }; operationId?: string | null }).admission
      ?.turnCommandId,
  ).toBeTruthy();
  expect(
    (body as { admission?: { turnCommandId?: string | null }; operationId?: string | null }).admission
      ?.turnCommandId,
  ).not.toBe((body as { operationId?: string | null }).operationId);
  await expect(composer.getByTestId("composer-referenced-sources")).toHaveCount(0);
});

async function seedTravailReference(page: import("@playwright/test").Page, filename: string) {
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet rec ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Reprise synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Reprise synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") throw new Error("project not created");
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: filename,
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique de reprise.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.id).toBeTruthy();
  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${source!.id}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText(filename);
  return { preparation, source: source!, projectId: created.projectId };
}

test("F10 replays the real Travail recovery path with the original documentary payload", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const seeded = await seedTravailReference(page, "note-reprise.txt");
  await page.getByTestId("thread-draft").fill("Relis cette note");
  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
  const replayPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${seeded.preparation.id}/messages`),
  );
  await page.getByTestId("thread-reconcile-pending").click();
  const replay = await replayPromise;
  const payload = replay.postDataJSON() as {
    content?: string;
    clientTurnKey?: string;
    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
  };
  expect(payload.content).toBe("Relis cette note");
  expect(payload.clientTurnKey).toBeTruthy();
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: seeded.source.id, expectedSha256: seeded.source.contentSha256 },
  ]);
  await expect
    .poll(async () => {
      const links = await db
        .select()
        .from(importedSourceMessageLinks)
        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
      return links.length;
    })
    .toBeGreaterThan(1);
});

test("F10 reconciles a lost ACK after admission without dropping the source link", async ({ page }) => {
  test.setTimeout(120_000);
  const seeded = await seedTravailReference(page, "note-ack-perdu.txt");
  await page.getByTestId("thread-draft").fill("Relis après acquittement perdu");
  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.fetch();
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
  await page.getByTestId("thread-reconcile-pending").click();
  await expect
    .poll(async () => {
      const links = await db
        .select()
        .from(importedSourceMessageLinks)
        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
      return links.length;
    })
    .toBeGreaterThan(1);
  const remaining = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.preparationId, seeded.preparation.id));
  expect(remaining).toHaveLength(1);
});

test("F10 retries a preparation send with the original documentary payload", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-sas-reprise.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique SAS reprise.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.id).toBeTruthy();
  await page.goto(`/preparations/${preparation.id}`);
  const composer = page.getByRole("main").getByTestId("prep-composer");
  await expect(composer).toBeVisible({ timeout: 20_000 });
  await page.evaluate(
    ({ scope, sourceId, sha }) => {
      sessionStorage.setItem(
        `sfia.composer.imported-refs:v1:${scope}`,
        JSON.stringify([{ sourceId, filename: "note-sas-reprise.txt", contentSha256: sha }]),
      );
      window.dispatchEvent(new Event("sfia-reference-imported-source"));
    },
    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
  );
  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas-reprise.txt");
  await composer.getByTestId("prep-draft").fill("Relis la note du sas");
  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  await composer.getByTestId("prep-send").click();
  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas-reprise.txt");
  await page.unroute(`**/api/preparations/${preparation.id}/messages`);
  const retryPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await composer.getByTestId("prep-send").click();
  const retry = await retryPromise;
  const payload = retry.postDataJSON() as {
    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
  };
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
  ]);
});

```

## Diff complet 6ca65e348..HEAD

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index 660ac20f1..84943ee9a 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,6 +3,13 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.

+## Consolidation technique finale E1 (28/12/2026)
+
+- Le pending de reprise conserve le payload soumis : texte, `clientTurnKey`, uploads, références et empreintes SHA-256, ainsi que les autres paramètres applicatifs du tour. Un pending ancien sans payload capturé n'est jamais rejoué en texte seul.
+- La réconciliation Travail et le renvoi préparation réutilisent ce payload. L'API renvoie le `turnCommandId` canonique. Seules les pièces acquittées sont retirées.
+- Un refus individuel avant admission conserve les autres pièces valides et le texte. Une pièce attendue disparue, déjà consommée par un autre message, ou un échec après la première association fait échouer toute la transaction. Un rejeu compatible après suppression ne ressuscite pas la source.
+- Si la continuation de restitution n'aboutit pas alors qu'un effet n'est pas confirmé, le tour n'est pas présenté comme COMPLETE et `restitutionPending` reste vrai. L'analyse de Nora est conservée.
+
 ## Consolidation résiduelle finale E1 (28/12/2026)

 - Le compositeur ne retire texte, pièces staged et références qu'après une admission `ADMITTED` confirmée par le serveur. Un rejet ou un résultat indéterminé conserve le brouillon, la clé de tour et le payload.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 25f2e3c2d..a7f4ea860 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — consolidation résiduelle finale E1
+## ÉTAT COURANT — 28/12/2026 — consolidation technique finale E1
+
+MACRO-LOT E1 NOT ACCEPTED. Correctifs E-ANO-014.b / 014.c / 013.a : payload documentaire conservé à la reprise, admission fail-closed des pièces attendues, restitution non COMPLETE si un effet n'est pas confirmé et que la continuation échoue. Candidat `b6d6576bb843bbd9bf7555f359aba90a2efc9854`, DEV `pNzCvR6PMWPqVTaS5KDrP`, digest `f4b1bfdd3a49725eccdea6eb1cac597f1d95ebcb9dc513a8b7081721a7c4de4d`. Schéma 035 inchangé. CI 62/62, navigateur 8/8. LIVE OpenAI NOT RUN, reporté en RECETTE. F05 PARTIAL. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation résiduelle finale E1

 MACRO-LOT E1 NOT ACCEPTED. Admission confirmée côté compositeur, admission atomique tour/message/sources, restitution des effets refusés ou échoués. Schéma 035 inchangé. CI 56/56, navigateur 5/5. LIVE DEV F05 : lecture de la note sur le tour de précision, synthèse du sujet non enrichie, décision préservée. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
index 2b92197eb..78c81bd8b 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
@@ -117,7 +117,7 @@ export async function POST(req: Request, ctx: { params: Promise<{ preparationId:
         ? {
             status: "ADMITTED",
             userMessageId: result.userMessageId,
-            turnCommandId: result.operationId ?? null,
+            turnCommandId: result.turnCommandId ?? null,
           }
         : { status: "UNKNOWN", userMessageId: null, turnCommandId: null },
       requestId,
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index 8115a0261..182f80b06 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -6,14 +6,15 @@ import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { PreparationConversation } from "@/components/figma/PreparationConversation";
 import {
   peekPendingImportedUploadIds,
-  clearPendingImportedUploadIds,
-  clearReferencedImportedSources,
+  clearAcknowledgedImportedUploads,
+  clearAcknowledgedReferencedSources,
   composerTurnIdentity,
   peekReferencedImportedSources,
-  referencedImportedSourcesPayload,
   admissionFromHttpResponse,
+  prepPendingStorageKey,
   type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
+import { type ThreadPendingTurn } from "@/domains/pilotage/thread-recovery";
 import { activityPageQuery, followTurnActivity } from "@/domains/conversation/activity-client";
 import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
 import { PreparationProposal } from "@/components/figma/PreparationProposal";
@@ -478,10 +479,32 @@ export default function PreparationPage() {
   }, [preparationId, surface]);

   async function sendMessage(): Promise<ComposerAdmissionResult> {
+    let pendingUploads = peekPendingImportedUploadIds(preparationId);
+    let pendingRefs = peekReferencedImportedSources(preparationId);
+    try {
+      const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
+      if (rawPending) {
+        const stored = JSON.parse(rawPending) as ThreadPendingTurn;
+        if (stored.payloadCaptured === true) {
+          if (pendingUploads.length === 0 && (stored.importedUploadIds?.length ?? 0) > 0) {
+            pendingUploads = stored.importedUploadIds ?? [];
+          }
+          if (pendingRefs.length === 0 && (stored.referencedImportedSources?.length ?? 0) > 0) {
+            pendingRefs = (stored.referencedImportedSources ?? []).map((row) => ({
+              sourceId: row.sourceId,
+              filename: row.sourceId,
+              contentSha256: row.expectedSha256,
+            }));
+          }
+        }
+      }
+    } catch {
+      /* pending restore is best-effort; send still uses the live composer payload */
+    }
     if (
       !draft.trim() &&
-      peekPendingImportedUploadIds(preparationId).length === 0 &&
-      peekReferencedImportedSources(preparationId).length === 0
+      pendingUploads.length === 0 &&
+      pendingRefs.length === 0
     ) {
       return { status: "REJECTED", reason: "empty" };
     }
@@ -490,8 +513,6 @@ export default function PreparationPage() {
     setLiveActivityEvents([]);
     setLiveActivityHeadline("Nora prépare une réponse…");
     const text = draft.trim();
-    const pendingUploads = peekPendingImportedUploadIds(preparationId);
-    const pendingRefs = peekReferencedImportedSources(preparationId);
     const turnIdentity = composerTurnIdentity({
       text,
       uploadIds: pendingUploads,
@@ -507,6 +528,21 @@ export default function PreparationPage() {
       };
     }
     const clientTurnKey = messageTurnKeyRef.current.key;
+    const submittedUploads = [...pendingUploads];
+    const submittedRefs = pendingRefs
+      .filter((row) => row.sourceId && row.contentSha256)
+      .map((row) => ({ sourceId: row.sourceId, expectedSha256: row.contentSha256 }));
+    const rememberPrepPending = () => {
+      const pending: ThreadPendingTurn = {
+        content: text,
+        clientTurnKey,
+        clientCommandKey: clientTurnKey,
+        payloadCaptured: true,
+        importedUploadIds: submittedUploads,
+        referencedImportedSources: submittedRefs,
+      };
+      sessionStorage.setItem(prepPendingStorageKey(preparationId), JSON.stringify(pending));
+    };
     // UAT-02 — message joins the sas thread immediately; composer stays until ACK.
     const optimisticId = `local:${clientTurnKey}`;
     setMessages((prev) => {
@@ -550,6 +586,7 @@ export default function PreparationPage() {
       },
     });
     let admission: ComposerAdmissionResult = { status: "UNKNOWN" };
+    rememberPrepPending();
     try {
       const res = await fetch(`/api/preparations/${preparationId}/messages`, {
         method: "POST",
@@ -558,8 +595,8 @@ export default function PreparationPage() {
           content: text,
           clientTurnKey,
           correlationKey: clientTurnKey,
-          importedUploadIds: pendingUploads,
-          referencedImportedSources: referencedImportedSourcesPayload(preparationId),
+          importedUploadIds: submittedUploads,
+          referencedImportedSources: submittedRefs,
         }),
       });
       let j: Record<string, unknown> = {};
@@ -573,7 +610,7 @@ export default function PreparationPage() {
         userMessageId?: string | null;
         error?: string;
         errorCategory?: string;
-      });
+      }, res.status);
       if (admission.status === "ADMITTED") {
         messageTurnKeyRef.current = null;
         setDraft("");
@@ -581,8 +618,12 @@ export default function PreparationPage() {
           clearPrepComposerDraft({ pilotId, preparationId });
           draftVersionRef.current = 0;
         }
-        clearPendingImportedUploadIds(preparationId);
-        clearReferencedImportedSources(preparationId);
+        clearAcknowledgedImportedUploads(preparationId, submittedUploads);
+        clearAcknowledgedReferencedSources(
+          preparationId,
+          submittedRefs.map((row) => row.sourceId),
+        );
+        sessionStorage.removeItem(prepPendingStorageKey(preparationId));
         setMessages((j.messages as typeof messages) ?? []);
         setNoraActivity("idle");
         setLiveActivityHeadline("");
@@ -625,6 +666,7 @@ export default function PreparationPage() {
         await reload();
       } else {
         setNoraActivity("error");
+        rememberPrepPending();
         // Keep turn key on network/conflict so retry reuses the same intention.
         const cat = String(j.errorCategory ?? j.error ?? "échec message");
         setStatus(
@@ -635,6 +677,7 @@ export default function PreparationPage() {
       }
     } catch {
       setNoraActivity("error");
+      rememberPrepPending();
       // Keep clientTurnKey — network failure must not mint a new intention.
       setStatus("échec réseau — intention de tour conservée");
     } finally {
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 2c38b9a3e..9a4a59f4f 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -7,8 +7,8 @@ import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpe
 import { NoraConversation } from "@/components/figma/NoraConversation";
 import {
   peekPendingImportedUploadIds,
-  clearPendingImportedUploadIds,
-  clearReferencedImportedSources,
+  clearAcknowledgedImportedUploads,
+  clearAcknowledgedReferencedSources,
   composerTurnIdentity,
   peekReferencedImportedSources,
   referencedImportedSourcesPayload,
@@ -91,6 +91,7 @@ import {
   classifyTurnLookup,
   recoverOrphanPendingFromMessages,
   SESSION_RECONNECT_STATUS,
+  pendingReplayBody,
   shouldClearThreadPending,
   shouldRememberPendingOnSendHttpError,
   type ThreadPendingTurn,
@@ -2217,6 +2218,13 @@ export default function ProjectPage() {
     setStatus(`Nora ${String(input.noraMode ?? "durable")} · ${status}`);
     setPilotageStatus(formatPilotageEffect(input.effect, false));
     const pendingCleared = applyClearFromResponse(status, input.effect);
+    if (pendingCleared && preparationId) {
+      clearAcknowledgedImportedUploads(preparationId, input.pending.importedUploadIds ?? []);
+      clearAcknowledgedReferencedSources(
+        preparationId,
+        (input.pending.referencedImportedSources ?? []).map((row) => row.sourceId),
+      );
+    }
     if (!pendingCleared) {
       // Métier UNKNOWN or non-terminal — keep pending; honest copy.
       if (input.effect?.attempted === true) {
@@ -2444,16 +2452,22 @@ export default function ProjectPage() {

       // 3) Turn not found or lookup failed — idempotent POST replay (same clientTurnKey).
       // Terminal replay never invokes OpenAI; used for ACK/hydration gaps only.
+      const replayBody = pendingReplayBody(pending);
+      if (!replayBody) {
+        setChoiceFrozen(true);
+        setNoraActivity("error");
+        setStatus(
+          "Le payload documentaire de cette tentative n'est plus récupérable. Aucun rejeu texte seul n'a été fait. Conservez ou renvoyez explicitement les pièces.",
+        );
+        return;
+      }
       setPilotageStatus(
         `Tour introuvable ou non terminal — reprise idempotente de la même clé (${pending.clientTurnKey.slice(0, 18)}…)`,
       );
       const retry = await fetch(`/api/preparations/${preparationId}/messages`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
-        body: JSON.stringify({
-          content: pending.content,
-          clientTurnKey: pending.clientTurnKey,
-        }),
+        body: JSON.stringify(replayBody),
       });
       const j = (await retry.json().catch(() => ({}))) as Record<string, unknown>;
       if (retry.ok) {
@@ -3385,11 +3399,29 @@ export default function ProjectPage() {
     }
     const clientTurnKey = messageTurnKeyRef.current.key;
     const clientCommandKey = conversationalClientCommandKey(clientTurnKey);
+    const submittedUploads = [...pendingUploads];
+    const submittedRefs = referencedImportedSourcesPayload(preparationId);
+    const submittedFocus = documentFocusRef.current;
+    const submittedAttachment = dossierAttachment?.attemptId
+      ? {
+          attemptId: dossierAttachment.attemptId,
+          observedSnapshotRef: dossierAttachment.snapshotRef ?? null,
+          observedQualificationId: dossierAttachment.qualificationId ?? null,
+        }
+      : null;
     const buildPending = (): ThreadPendingTurn => ({
       content: text,
       clientTurnKey,
       clientCommandKey,
       ...pendingMeta,
+      payloadCaptured: true,
+      importedUploadIds: submittedUploads,
+      referencedImportedSources: submittedRefs,
+      unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey ?? null,
+      forceNewCognitiveWork: opts?.forceNewCognitiveWork === true,
+      cognitiveWorkId: opts?.cognitiveWorkId ?? null,
+      realizationAttachment: submittedAttachment,
+      documentFocus: submittedFocus,
     });
     // One follower owns the read. A terminal request is queued, never dropped.
     let knownTurnCommandId: string | null = null;
@@ -3465,23 +3497,13 @@ export default function ProjectPage() {
         body: JSON.stringify({
           content: text,
           clientTurnKey,
-          importedUploadIds: pendingUploads,
-          referencedImportedSources: referencedImportedSourcesPayload(preparationId),
+          importedUploadIds: submittedUploads,
+          referencedImportedSources: submittedRefs,
           unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey,
           ...(opts?.forceNewCognitiveWork === true ? { forceNewCognitiveWork: true } : {}),
           ...(opts?.cognitiveWorkId ? { cognitiveWorkId: opts.cognitiveWorkId } : {}),
-          ...(dossierAttachment?.attemptId
-            ? {
-                realizationAttachment: {
-                  attemptId: dossierAttachment.attemptId,
-                  observedSnapshotRef: dossierAttachment.snapshotRef ?? null,
-                  observedQualificationId: dossierAttachment.qualificationId ?? null,
-                },
-              }
-            : {}),
-          ...(documentFocusRef.current
-            ? { documentFocus: documentFocusRef.current }
-            : {}),
+          ...(submittedAttachment ? { realizationAttachment: submittedAttachment } : {}),
+          ...(submittedFocus ? { documentFocus: submittedFocus } : {}),
         }),
       });
       let j: Record<string, unknown> = {};
@@ -3495,10 +3517,13 @@ export default function ProjectPage() {
         userMessageId?: string | null;
         error?: string;
         errorCategory?: string;
-      });
+      }, res.status);
       if (admission.status === "ADMITTED") {
-        clearPendingImportedUploadIds(preparationId);
-        clearReferencedImportedSources(preparationId);
+        clearAcknowledgedImportedUploads(preparationId, submittedUploads);
+        clearAcknowledgedReferencedSources(
+          preparationId,
+          submittedRefs.map((row) => row.sourceId),
+        );
       }
       if (res.ok && turnGen < lastAppliedTurnGenRef.current) {
         // An older response arrived after a newer turn was painted.
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index 2f80ef507..839ae0680 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -10,22 +10,62 @@ export type ComposerImportedUpload = {

 const pendingByScope = new Map<string, string[]>();

-export function setPendingImportedUploadIds(scope: string, ids: string[]) {
+function pendingUploadStorageKey(scope: string) {
+  return `sfia.composer.imported-uploads:v1:${scope}`;
+}
+
+function persistPendingUploadIds(scope: string, ids: string[]) {
   pendingByScope.set(scope, ids);
+  if (typeof sessionStorage === "undefined") return;
+  if (ids.length === 0) sessionStorage.removeItem(pendingUploadStorageKey(scope));
+  else sessionStorage.setItem(pendingUploadStorageKey(scope), JSON.stringify(ids));
+}
+
+export function setPendingImportedUploadIds(scope: string, ids: string[]) {
+  persistPendingUploadIds(scope, ids);
 }

 export function takePendingImportedUploadIds(scope: string): string[] {
-  const ids = pendingByScope.get(scope) ?? [];
-  pendingByScope.delete(scope);
+  const ids = peekPendingImportedUploadIds(scope);
+  persistPendingUploadIds(scope, []);
   return ids;
 }

 export function clearPendingImportedUploadIds(scope: string) {
-  pendingByScope.delete(scope);
+  persistPendingUploadIds(scope, []);
 }

 export function peekPendingImportedUploadIds(scope: string): string[] {
-  return pendingByScope.get(scope) ?? [];
+  const memory = pendingByScope.get(scope);
+  if (memory) return memory;
+  if (typeof sessionStorage === "undefined") return [];
+  try {
+    const raw = sessionStorage.getItem(pendingUploadStorageKey(scope));
+    if (!raw) return [];
+    const parsed = JSON.parse(raw) as unknown;
+    if (!Array.isArray(parsed)) return [];
+    const kept = parsed.filter((id): id is string => typeof id === "string" && Boolean(id.trim()));
+    pendingByScope.set(scope, kept);
+    return kept;
+  } catch {
+    return [];
+  }
+}
+
+export function clearAcknowledgedImportedUploads(scope: string, acknowledgedIds: string[]) {
+  const acked = new Set(acknowledgedIds);
+  persistPendingUploadIds(
+    scope,
+    peekPendingImportedUploadIds(scope).filter((id) => !acked.has(id)),
+  );
+}
+
+export function clearAcknowledgedReferencedSources(scope: string, acknowledgedSourceIds: string[]) {
+  const acked = new Set(acknowledgedSourceIds);
+  writeReferencedImportedSources(
+    scope,
+    readReferencedImportedSources(scope).filter((row) => !acked.has(row.sourceId)),
+  );
 }

 export function composerScopeKey(preparationId?: string, projectId?: string) {
@@ -50,8 +90,15 @@ export function admissionFromHttpResponse(
     error?: string;
     errorCategory?: string;
   } | null,
+  httpStatus?: number,
 ): ComposerAdmissionResult {
   if (!ok) {
+    if (typeof httpStatus === "number" && httpStatus >= 500) {
+      return {
+        status: "UNKNOWN",
+        reason: body?.errorCategory ?? body?.error ?? "admission incertaine",
+      };
+    }
     return {
       status: "REJECTED",
       reason: body?.errorCategory ?? body?.error ?? "admission refusée",
@@ -65,6 +112,10 @@ export function admissionFromHttpResponse(
   return { status: "UNKNOWN", reason: "admission non confirmée" };
 }

+export function prepPendingStorageKey(preparationId: string) {
+  return `sfia.prep.pending:${preparationId}`;
+}
+
 export type ComposerReferencedImportedSource = {
   sourceId: string;
   filename: string;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 18e7c40c6..a615fd9d5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1822,6 +1822,7 @@ export async function postUserMessageAndNora(
   let resolvedReferences: Awaited<
     ReturnType<typeof import("@/domains/imported-sources/turn-binding").resolveReferencedImportedSources>
   > = [];
+  const existingTurn = await lookupTurnIdentityByClientKey(pilotId, preparationId, clientTurnKey);
   if (importedUploadIds.length > 0) {
     if (!opts?.sessionId) throw new StudioError("INVALID_REQUEST", "Session requise pour les pièces jointes.");
     const imported = await import("@/domains/imported-sources/service");
@@ -1840,19 +1841,28 @@ export async function postUserMessageAndNora(
       throw new StudioError("INVALID_REQUEST", "Aucun fichier admissible.");
     }
   }
+  let submittedReferenceBinding = "";
   if (referencedImportedSources.length > 0) {
     const binding = await import("@/domains/imported-sources/turn-binding");
-    resolvedReferences = await binding.resolveReferencedImportedSources({
-      pilotId,
-      preparationId,
-      projectId: ctx.project?.id ?? null,
-      refs: referencedImportedSources,
-    });
+    submittedReferenceBinding = binding.referencedSourcesBindingFromDto(referencedImportedSources);
+    try {
+      resolvedReferences = await binding.resolveReferencedImportedSources({
+        pilotId,
+        preparationId,
+        projectId: ctx.project?.id ?? null,
+        refs: referencedImportedSources,
+      });
+    } catch (error) {
+      if (!existingTurn.found) throw error;
+      // Compatible replay after a later deletion must not resurrect the source
+      // and must not require the live row to recompute the original fingerprint.
+      resolvedReferences = [];
+    }
   }
   const importBinding = resolvedUploads?.binding ?? "";
   const referenceBinding = resolvedReferences.length
     ? (await import("@/domains/imported-sources/turn-binding")).referencedSourcesBinding(resolvedReferences)
-    : "";
+    : submittedReferenceBinding;
   const turnBinding = [selectionBinding, importBinding, referenceBinding].filter(Boolean).join("|") || undefined;

   const reserved = await reserveTurnCommand({
@@ -1862,17 +1872,29 @@ export async function postUserMessageAndNora(
     content,
     binding: turnBinding,
     admitInTx: async (tx, current) => {
-      if (!current.userMessageId) return;
+      if (!current.userMessageId) {
+        throw new StudioError("CONFLICT", "L'admission du message n'a pas pu être confirmée.");
+      }
+      if (current.kind === "replay") {
+        // Reservation and source admission committed together. Replay must not
+        // re-admit, re-import, or resurrect a source deleted after the original turn.
+        return;
+      }
       if (resolvedUploads) {
         const imported = await import("@/domains/imported-sources/service");
-        await imported.admitImportedSourcesInTurn({
-          pilotId,
-          preparationId,
-          projectId: ctx.project?.id ?? null,
-          messageId: current.userMessageId,
-          uploads: [...resolvedUploads.admitted, ...resolvedUploads.replayable],
-          executor: tx,
-        });
+        const expectedUploads = [...resolvedUploads.admitted, ...resolvedUploads.replayable];
+        if (expectedUploads.length > 0) {
+          await imported.admitImportedSourcesInTurn({
+            pilotId,
+            preparationId,
+            projectId: ctx.project?.id ?? null,
+            messageId: current.userMessageId,
+            uploads: expectedUploads,
+            executor: tx,
+            failClosed: true,
+            afterEachAssociation: turnRaceHooks.afterFirstImportedSourceAssociation,
+          });
+        }
       }
       if (resolvedReferences.length > 0) {
         const binding = await import("@/domains/imported-sources/turn-binding");
@@ -1883,6 +1905,7 @@ export async function postUserMessageAndNora(
           messageId: current.userMessageId,
           sources: resolvedReferences,
           executor: tx,
+          afterEachLink: turnRaceHooks.afterFirstImportedSourceAssociation,
         });
       }
     },
@@ -1921,6 +1944,7 @@ export async function postUserMessageAndNora(
         return presentReplay({
           ...parsed,
           operationId: reserved.operationId,
+          turnCommandId: parsed.turnCommandId ?? reserved.commandId,
           requestId,
           idempotentReplay: true,
           // Preserve factual decision flag from the stored terminal payload.
@@ -1994,6 +2018,7 @@ export async function postUserMessageAndNora(
         : null;
       return presentReplay({
         operationId: reserved.operationId,
+        turnCommandId: reserved.commandId,
         requestId,
         status: reserved.status,
         preparedContract: recoveredContract
@@ -2043,6 +2068,7 @@ export async function postUserMessageAndNora(
     return presentReplay(
       {
         operationId: reserved.operationId,
+        turnCommandId: reserved.commandId,
         requestId,
         status: reserved.status,
         idempotentReplay: true,
@@ -6454,6 +6480,11 @@ export async function postUserMessageAndNora(
         } else {
           continueFailedAfterEffect = true;
           restitutionPending = true;
+          if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
+            // Keep Nora's analysis, but do not let an unconfirmed primary claim
+            // stand as the completed restitution of a refused, failed, or incomplete effect.
+            assistantBody = (qualification.replyDraft || reply.content || assistantBody).trim();
+          }
         }
         if (workId && continued.streamingNotes?.includes("COGNITIVE_USAGE_UNKNOWN")) {
           const persisted = await markCognitiveUsageReconciliation({
@@ -6532,6 +6563,15 @@ export async function postUserMessageAndNora(
     turnStatus = "UNKNOWN";
   }

+  if (
+    !ownershipLostBeforeD4 &&
+    restitutionPending &&
+    restitutionStance.continuationStillRequired &&
+    !restitutionStance.keepPrimaryWithoutContinuation
+  ) {
+    turnStatus = "UNKNOWN";
+  }
+
   // When ownership already lost, prefer DB reconstitution over in-memory lists
   // (local vars may omit effects committed earlier in the turn).
   let unknownCapReconstituted: Awaited<ReturnType<typeof reconstituteConfirmedD4Effects>> | null =
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index cd0d73cb1..6d8ec8e6e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -149,6 +149,8 @@ export const turnRaceHooks: {
   afterGenerateBeforeEffects?: () => Promise<void>;
   /** Test-only: runs inside the reservation TX after the user message exists, before source admission. */
   afterReserveBeforeAdmit?: () => Promise<void>;
+  /** Test-only: runs inside the reservation TX after the first expected source association. */
+  afterFirstImportedSourceAssociation?: () => Promise<void>;
   beforeD4Effect?: () => Promise<void>;
   beforeTerminalCommit?: () => Promise<void>;
   /**
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
index ffd8805f2..ff9aa5132 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
@@ -235,9 +235,11 @@ export async function admitImportedSourcesInTurn(input: {
   messageId: string;
   uploads: ResolvedUpload[];
   executor?: AdmissionTx;
+  afterEachAssociation?: () => Promise<void>;
+  failClosed?: boolean;
 }) {
   const created: string[] = [];
-  const uploadIds = input.uploads.map((upload) => upload.id);
+  const failClosed = input.failClosed ?? Boolean(input.executor);
   const admit = async (tx: AdmissionTx) => {
     for (const [index, requested] of input.uploads.entries()) {
       const locked = await tx
@@ -253,23 +255,53 @@ export async function admitImportedSourcesInTurn(input: {
         .for("update")
         .limit(1);
       const upload = locked[0];
-      if (!upload) continue;
+      if (!upload) {
+        if (failClosed) throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
+        continue;
+      }
       const deletedUpload = await tx
         .select({ sourceId: importedSourceDeletions.sourceId })
         .from(importedSourceDeletions)
         .where(eq(importedSourceDeletions.originUploadId, upload.id))
         .limit(1);
-      if (deletedUpload[0]) continue;
+      if (deletedUpload[0]) {
+        if (failClosed) throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
+        continue;
+      }
       const existing = await tx
-        .select({ id: importedSources.id })
+        .select({ id: importedSources.id, originMessageId: importedSources.originMessageId })
         .from(importedSources)
         .where(eq(importedSources.originUploadId, upload.id))
         .limit(1);
       if (existing[0]) {
+        if (existing[0].originMessageId && existing[0].originMessageId !== input.messageId) {
+          throw new StudioError("CONFLICT", "Cette pièce a déjà été admise dans un autre message.");
+        }
+        const alreadyLinked = await tx
+          .select({ sourceId: importedSourceMessageLinks.sourceId })
+          .from(importedSourceMessageLinks)
+          .where(
+            and(
+              eq(importedSourceMessageLinks.messageId, input.messageId),
+              eq(importedSourceMessageLinks.sourceId, existing[0].id),
+            ),
+          )
+          .limit(1);
+        if (!alreadyLinked[0]) {
+          await tx.insert(importedSourceMessageLinks).values({
+            messageId: input.messageId,
+            sourceId: existing[0].id,
+            ordinal: index + 1,
+          });
+        }
         created.push(existing[0].id);
+        if (created.length === 1 && input.afterEachAssociation) await input.afterEachAssociation();
         continue;
       }
       if (upload.status === "CONSUMED") {
+        if (failClosed) {
+          throw new StudioError("CONFLICT", "Cette pièce a déjà été consommée sans source récupérable.");
+        }
         continue;
       }
       if (upload.status !== "STAGED" || !upload.stagingBytes || upload.expiresAt.getTime() < Date.now()) {
@@ -318,6 +350,10 @@ export async function admitImportedSourcesInTurn(input: {
         .set({ status: "CONSUMED", stagingBytes: null })
         .where(and(eq(importedSourceUploads.id, upload.id), eq(importedSourceUploads.status, "STAGED")));
       created.push(sourceId);
+      if (created.length === 1 && input.afterEachAssociation) await input.afterEachAssociation();
+    }
+    if (failClosed && created.length !== input.uploads.length) {
+      throw new StudioError("CONFLICT", "L'admission des pièces n'a pas pu être confirmée.");
     }
   };
   if (input.executor) {
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
index e37bfca3b..6d678b214 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
@@ -86,7 +86,13 @@ function uniqueRefs(refs: TurnImportedSourceRef[]): TurnImportedSourceRef[] {

 export function referencedSourcesBinding(sources: ReferencedImportedSource[]): string {
   if (sources.length === 0) return "";
-  return `refs:${sources.map((source) => `${source.sourceId}:${source.contentSha256}`).join(",")}`;
+  return `refs:${sources.map((source) => `${source.sourceId}:${source.contentSha256.toLowerCase()}`).join(",")}`;
+}
+
+export function referencedSourcesBindingFromDto(refs: TurnImportedSourceRef[]): string {
+  const unique = uniqueRefs(refs);
+  if (unique.length === 0) return "";
+  return `refs:${unique.map((ref) => `${ref.sourceId}:${ref.expectedSha256}`).join(",")}`;
 }

 export function formatImportedSourceReceiptLine(source: {
@@ -209,6 +215,7 @@ export async function linkExistingImportedSourcesToMessage(input: {
   messageId: string;
   sources: ReferencedImportedSource[];
   executor?: QueryExecutor;
+  afterEachLink?: () => Promise<void>;
 }): Promise<void> {
   if (input.sources.length === 0) return;
   const link = async (tx: QueryExecutor) => {
@@ -235,8 +242,12 @@ export async function linkExistingImportedSourcesToMessage(input: {
       .where(eq(importedSourceMessageLinks.messageId, input.messageId));
     const linked = new Set(existing.map((row) => row.sourceId));
     let ordinal = existing.reduce((max, row) => Math.max(max, row.ordinal), -1) + 1;
+    let associated = 0;
     for (const source of fresh) {
-      if (linked.has(source.sourceId)) continue;
+      if (linked.has(source.sourceId)) {
+        associated += 1;
+        continue;
+      }
       await tx.insert(importedSourceMessageLinks).values({
         messageId: input.messageId,
         sourceId: source.sourceId,
@@ -244,6 +255,11 @@ export async function linkExistingImportedSourcesToMessage(input: {
       });
       linked.add(source.sourceId);
       ordinal += 1;
+      associated += 1;
+      if (associated === 1 && input.afterEachLink) await input.afterEachLink();
+    }
+    if (associated !== fresh.length) {
+      throw new StudioError("CONFLICT", "Le rattachement des pièces n'a pas pu être confirmé.");
     }
   };
   if (input.executor) {
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
index a34c49a57..27515614a 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
@@ -13,6 +13,11 @@
  */
 export type ThreadPendingOrigin = "choice" | "composer";

+export type ThreadPendingReferencedSource = {
+  sourceId: string;
+  expectedSha256: string;
+};
+
 export type ThreadPendingTurn = {
   content: string;
   clientTurnKey: string;
@@ -29,8 +34,48 @@ export type ThreadPendingTurn = {
   sentDraftVersion?: number | null;
   projectId?: string;
   pilotId?: string | null;
+  /**
+   * True when the submitted payload was captured with this pending.
+   * Legacy pendings without this flag must never be replayed as text-only
+   * if a documentary payload cannot be recovered.
+   */
+  payloadCaptured?: boolean;
+  importedUploadIds?: string[];
+  referencedImportedSources?: ThreadPendingReferencedSource[];
+  unresolvedPendingClientTurnKey?: string | null;
+  forceNewCognitiveWork?: boolean;
+  cognitiveWorkId?: string | null;
+  realizationAttachment?: {
+    attemptId?: string | null;
+    observedSnapshotRef?: string | null;
+    observedQualificationId?: string | null;
+  } | null;
+  documentFocus?: unknown;
 };

+export function pendingReplayBody(pending: ThreadPendingTurn): Record<string, unknown> | null {
+  if (pending.payloadCaptured !== true) {
+    // Without a captured payload we cannot prove the original send was text-only.
+    // Never replay a documentary attempt as bare content + clientTurnKey.
+    return null;
+  }
+  return {
+    content: pending.content,
+    clientTurnKey: pending.clientTurnKey,
+    importedUploadIds: pending.importedUploadIds ?? [],
+    referencedImportedSources: pending.referencedImportedSources ?? [],
+    ...(pending.unresolvedPendingClientTurnKey
+      ? { unresolvedPendingClientTurnKey: pending.unresolvedPendingClientTurnKey }
+      : {}),
+    ...(pending.forceNewCognitiveWork === true ? { forceNewCognitiveWork: true } : {}),
+    ...(pending.cognitiveWorkId ? { cognitiveWorkId: pending.cognitiveWorkId } : {}),
+    ...(pending.realizationAttachment?.attemptId
+      ? { realizationAttachment: pending.realizationAttachment }
+      : {}),
+    ...(pending.documentFocus ? { documentFocus: pending.documentFocus } : {}),
+  };
+}
+
 /**
  * Whether reconcile/send ACK may clear the free composer draft.
  * Choice origin and legacy (unknown) origin: never.
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
index 13b19e216..f8054a035 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
@@ -551,14 +551,23 @@ describe("E1 functional and cognitive correction", () => {
     expect(linkedMessages.size).toBe(links.length);

     await deleteImportedSource(owner, prep.id, a!.id);
+    const replayAfterDelete = await postUserMessageAndNora(owner, prep.id, "Référence seule", {
+      clientTurnKey: replayKey,
+      referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
+      generateReply: async () => {
+        throw new Error("replay must not call the provider");
+      },
+    });
+    expect(replayAfterDelete.idempotentReplay).toBe(true);
+    expect(await listImportedSources(owner, prep.id)).toHaveLength(1);
     await expect(
-      postUserMessageAndNora(owner, prep.id, "Référence seule", {
-        clientTurnKey: replayKey,
+      postUserMessageAndNora(owner, prep.id, "Nouvelle référence", {
+        clientTurnKey: newId("turn"),
         referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
         generateReply: async (input) =>
           replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
       }),
-    ).rejects.toThrow(/plus disponible|introuvable|conflit|payload/i);
+    ).rejects.toThrow(/plus disponible|introuvable/i);
     expect(projectId).toBeTruthy();
   });

@@ -701,4 +710,258 @@ describe("E1 functional and cognitive correction", () => {
     )[0];
     expect(upload?.status).toBe("CONSUMED");
   });
+
+  it("F12 keeps valid files and text when one upload was refused before admission", async () => {
+    const owner = await pilot("Pilote F12e");
+    const preparation = await openOrCreatePreparation(owner);
+    const sessionId = newId("sess");
+    const valid = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: preparation.id,
+      sessionId,
+      filename: "valide-synthetique.txt",
+      bytes: Buffer.from("Fichier valide.", "utf8"),
+    });
+    const refused = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: preparation.id,
+      sessionId,
+      filename: "refuse-synthetique.exe",
+      bytes: Buffer.from("MZ unsupported", "utf8"),
+    });
+    expect(refused.status).toBe("REFUSED");
+    const turn = await postUserMessageAndNora(owner, preparation.id, "Voici les pièces.", {
+      clientTurnKey: newId("turn"),
+      sessionId,
+      importedUploadIds: [valid.uploadId, refused.uploadId],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce valide reçue." })),
+    });
+    expect(turn.status).toBe("COMPLETE");
+    expect(turn.userMessageId).toBeTruthy();
+    const inventory = await listImportedSources(owner, preparation.id);
+    expect(inventory.map((row) => row.originalFilename)).toEqual(["valide-synthetique.txt"]);
+    const links = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.messageId, turn.userMessageId!));
+    expect(links).toHaveLength(1);
+  });
+
+  it("F12 rolls back when an expected source disappears after prevalidation", async () => {
+    const owner = await pilot("Pilote F12f");
+    const { prep } = await seedProject(owner, "Projet F12f");
+    const sessionId = newId("sess");
+    const staged = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: prep.id,
+      sessionId,
+      filename: "disparue-synthetique.txt",
+      bytes: Buffer.from("Source a disparaitre.", "utf8"),
+    });
+    await postUserMessageAndNora(owner, prep.id, "", {
+      clientTurnKey: newId("turn"),
+      sessionId,
+      importedUploadIds: [staged.uploadId],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
+    });
+    await drainImportedSourceJobs();
+    const source = (await listImportedSources(owner, prep.id))[0]!;
+    const failKey = newId("turn");
+    let providerCalled = false;
+    turnRaceHooks.afterReserveBeforeAdmit = async () => {
+      await deleteImportedSource(owner, prep.id, source.id);
+    };
+    try {
+      await expect(
+        postUserMessageAndNora(owner, prep.id, "Référence disparue", {
+          clientTurnKey: failKey,
+          referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
+          generateReply: async (input) => {
+            providerCalled = true;
+            return replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" }));
+          },
+        }),
+      ).rejects.toThrow(/plus disponible|introuvable|rattachement/i);
+    } finally {
+      delete turnRaceHooks.afterReserveBeforeAdmit;
+    }
+    expect(providerCalled).toBe(false);
+    expect(
+      await db
+        .select()
+        .from(conversationTurnCommands)
+        .where(eq(conversationTurnCommands.clientTurnKey, failKey)),
+    ).toHaveLength(0);
+    expect(await db.select().from(messages).where(eq(messages.content, "Référence disparue"))).toHaveLength(0);
+  });
+
+  it("F12 rolls back a multi-source admission after the first association", async () => {
+    const owner = await pilot("Pilote F12g");
+    const { prep } = await seedProject(owner, "Projet F12g");
+    const sessionId = newId("sess");
+    for (const name of ["piece-a.txt", "piece-b.txt"]) {
+      const staged = await stageImportedUpload({
+        pilotId: owner,
+        preparationId: prep.id,
+        sessionId,
+        filename: name,
+        bytes: Buffer.from(`${name} synthetique.`, "utf8"),
+      });
+      await postUserMessageAndNora(owner, prep.id, "", {
+        clientTurnKey: newId("turn"),
+        sessionId,
+        importedUploadIds: [staged.uploadId],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
+      });
+    }
+    await drainImportedSourceJobs();
+    const sources = await listImportedSources(owner, prep.id);
+    expect(sources).toHaveLength(2);
+    const failKey = newId("turn");
+    let providerCalled = false;
+    turnRaceHooks.afterFirstImportedSourceAssociation = async () => {
+      throw new Error("INJECTED_AFTER_FIRST_LINK");
+    };
+    try {
+      await expect(
+        postUserMessageAndNora(owner, prep.id, "Deux références", {
+          clientTurnKey: failKey,
+          referencedImportedSources: sources.map((source) => ({
+            sourceId: source.id,
+            expectedSha256: source.contentSha256,
+          })),
+          generateReply: async (input) => {
+            providerCalled = true;
+            return replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" }));
+          },
+        }),
+      ).rejects.toThrow(/INJECTED_AFTER_FIRST_LINK/);
+    } finally {
+      delete turnRaceHooks.afterFirstImportedSourceAssociation;
+    }
+    expect(providerCalled).toBe(false);
+    expect(
+      await db
+        .select()
+        .from(conversationTurnCommands)
+        .where(eq(conversationTurnCommands.clientTurnKey, failKey)),
+    ).toHaveLength(0);
+    expect(await db.select().from(messages).where(eq(messages.content, "Deux références"))).toHaveLength(0);
+    const links = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.sourceId, sources[0]!.id));
+    expect(links.every((row) => row.messageId !== failKey)).toBe(true);
+  });
+
+  it("F12 refuses a consumed upload on a later distinct message", async () => {
+    const owner = await pilot("Pilote F12h");
+    const preparation = await openOrCreatePreparation(owner);
+    const sessionId = newId("sess");
+    const staged = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: preparation.id,
+      sessionId,
+      filename: "consommee-synthetique.txt",
+      bytes: Buffer.from("Deja consommee.", "utf8"),
+    });
+    const first = await postUserMessageAndNora(owner, preparation.id, "", {
+      clientTurnKey: newId("turn"),
+      sessionId,
+      importedUploadIds: [staged.uploadId],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
+    });
+    expect(first.userMessageId).toBeTruthy();
+    await expect(
+      postUserMessageAndNora(owner, preparation.id, "Autre message", {
+        clientTurnKey: newId("turn"),
+        sessionId,
+        importedUploadIds: [staged.uploadId],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/autre message|consommée|admissible/i);
+    const links = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.messageId, first.userMessageId!));
+    expect(links).toHaveLength(1);
+  });
+
+  const anticipatedKnowledgeIntent = {
+    id: "acq-inject",
+    capabilityId: "d4.record_knowledge" as const,
+    mode: "REQUEST_EFFECT" as const,
+    summary: "Consigne synthetique",
+    parameters: {
+      knowledgeKind: "ACQUIS" as const,
+      knowledgeStatement: "Les ateliers du projet se tiennent le mardi matin.",
+      epistemic: "limited" as const,
+      supersedesAcquisId: "acq_missing_target",
+    },
+    constraints: [],
+    dependsOn: [],
+    sourceEvidence: [],
+  };
+
+  it("E-ANO-013.a does not present a refused knowledge effect as achieved", async () => {
+    const owner = await pilot("Pilote 013");
+    const { prep, projectId } = await seedProject(owner, "Projet 013");
+    const turn = await postUserMessageAndNora(owner, prep.id, "Consigne cette orientation.", {
+      clientTurnKey: newId("turn"),
+      generateReply: async (input) =>
+        replyFor(
+          input,
+          qualification({
+            goal: "Capitaliser",
+            replyDraft: "L'acquis est enregistré dans le Journal.",
+            intents: [anticipatedKnowledgeIntent],
+          }),
+        ),
+    });
+    const journal = await getJournalProjection(owner, projectId);
+    expect(journal.knowledge.acquis).toHaveLength(0);
+    const effect = (turn.knowledgeEffects ?? [])[0];
+    expect(effect).toBeTruthy();
+    expect(["AVAILABLE", "APPLIED", "CREATED", "UPDATED", "OK", "SUCCESS", "COMPLETED"]).not.toContain(
+      String(effect?.status ?? "").toUpperCase(),
+    );
+    if (turn.status === "COMPLETE") {
+      expect(turn.turnProjection?.restitutionPending).not.toBe(true);
+    } else {
+      expect(turn.turnProjection?.restitutionPending).toBe(true);
+    }
+    expect(turn.turnCommandId).toBeTruthy();
+    expect(turn.turnCommandId).not.toBe(turn.operationId);
+  });
+
+  it("E-ANO-013.a keeps restitution pending when continuation fails after a refused effect", async () => {
+    process.env.STUDIO_NORA_FACTS_CONTINUE = "fail";
+    try {
+      const owner = await pilot("Pilote 013b");
+      const { prep, projectId } = await seedProject(owner, "Projet 013b");
+      const turn = await postUserMessageAndNora(owner, prep.id, "Consigne cette orientation.", {
+        clientTurnKey: newId("turn"),
+        generateReply: async (input) =>
+          replyFor(
+            input,
+            qualification({
+              goal: "Capitaliser",
+              replyDraft: "L'acquis est enregistré dans le Journal.",
+              intents: [anticipatedKnowledgeIntent],
+            }),
+          ),
+      });
+      const journal = await getJournalProjection(owner, projectId);
+      expect(journal.knowledge.acquis).toHaveLength(0);
+      expect(turn.turnProjection?.restitutionPending).toBe(true);
+      expect(turn.status).not.toBe("COMPLETE");
+    } finally {
+      delete process.env.STUDIO_NORA_FACTS_CONTINUE;
+    }
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
index 2f801c297..99b7ce548 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
@@ -1,7 +1,7 @@
 import { expect, test } from "@playwright/test";
 import { eq } from "drizzle-orm";
 import { db } from "../../src/db/client";
-import { importedSources, preparations } from "../../src/db/schema";
+import { importedSourceMessageLinks, importedSources, preparations } from "../../src/db/schema";
 import { createProjectCommand } from "../../src/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
 import { newId } from "../../src/lib/ids";
@@ -286,5 +286,235 @@ test("F10 sends a SAS reference alone and confirms admission", async ({ page })
     userMessageId?: string | null;
   };
   expect(body.admission?.status ?? (body.userMessageId ? "ADMITTED" : "")).toBe("ADMITTED");
+  expect(
+    (body as { admission?: { turnCommandId?: string | null }; operationId?: string | null }).admission
+      ?.turnCommandId,
+  ).toBeTruthy();
+  expect(
+    (body as { admission?: { turnCommandId?: string | null }; operationId?: string | null }).admission
+      ?.turnCommandId,
+  ).not.toBe((body as { operationId?: string | null }).operationId);
   await expect(composer.getByTestId("composer-referenced-sources")).toHaveCount(0);
 });
+
+async function seedTravailReference(page: import("@playwright/test").Page, filename: string) {
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  const marker = `Projet rec ${newId("mark").slice(-8)}`;
+  await updatePreview(session.pilotId, preparation.id, marker, "Reprise synthétique");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
+  const created = await createProjectCommand({
+    pilotId: session.pilotId,
+    preparationId: preparation.id,
+    expectedCreationRevision: refreshed?.creationRevision ?? 0,
+    projectName: marker,
+    previewSummary: "Reprise synthétique",
+    idempotencyKey: newId("idem"),
+  });
+  expect(created.status).toBe("CREATED");
+  if (created.status !== "CREATED") throw new Error("project not created");
+  await page.context().addCookies([
+    {
+      name: session.cookieName,
+      value: session.cookieValue,
+      url: "http://127.0.0.1:3310",
+      httpOnly: true,
+      sameSite: "Lax",
+    },
+  ]);
+  const upload = await page.request.post(
+    `/api/preparations/${preparation.id}/imported-sources/uploads`,
+    {
+      multipart: {
+        file: {
+          name: filename,
+          mimeType: "text/plain",
+          buffer: Buffer.from("Note synthetique de reprise.", "utf8"),
+        },
+      },
+    },
+  );
+  const staged = (await upload.json()) as { uploadId?: string };
+  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
+  });
+  let source: { id: string; contentSha256: string } | undefined;
+  for (let i = 0; i < 20; i += 1) {
+    const rows = await db
+      .select()
+      .from(importedSources)
+      .where(eq(importedSources.preparationId, preparation.id));
+    if (rows[0]?.contentSha256) {
+      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
+      break;
+    }
+    await page.waitForTimeout(250);
+  }
+  expect(source?.id).toBeTruthy();
+  await page.goto(`/projects/${created.projectId}`);
+  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await page.getByTestId(`imported-source-card-${source!.id}`).click();
+  await page.getByTestId("imported-source-exchange-nora").click();
+  await expect(page.getByTestId("composer-referenced-sources")).toContainText(filename);
+  return { preparation, source: source!, projectId: created.projectId };
+}
+
+test("F10 replays the real Travail recovery path with the original documentary payload", async ({
+  page,
+}) => {
+  test.setTimeout(120_000);
+  const seeded = await seedTravailReference(page, "note-reprise.txt");
+  await page.getByTestId("thread-draft").fill("Relis cette note");
+  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
+    if (route.request().method() === "POST") {
+      await route.abort("failed");
+      return;
+    }
+    await route.continue();
+  });
+  await page.getByTestId("thread-send").click();
+  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
+  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
+  const replayPromise = page.waitForRequest(
+    (request) =>
+      request.method() === "POST" &&
+      request.url().includes(`/api/preparations/${seeded.preparation.id}/messages`),
+  );
+  await page.getByTestId("thread-reconcile-pending").click();
+  const replay = await replayPromise;
+  const payload = replay.postDataJSON() as {
+    content?: string;
+    clientTurnKey?: string;
+    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
+  };
+  expect(payload.content).toBe("Relis cette note");
+  expect(payload.clientTurnKey).toBeTruthy();
+  expect(payload.referencedImportedSources).toEqual([
+    { sourceId: seeded.source.id, expectedSha256: seeded.source.contentSha256 },
+  ]);
+  await expect
+    .poll(async () => {
+      const links = await db
+        .select()
+        .from(importedSourceMessageLinks)
+        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
+      return links.length;
+    })
+    .toBeGreaterThan(1);
+});
+
+test("F10 reconciles a lost ACK after admission without dropping the source link", async ({ page }) => {
+  test.setTimeout(120_000);
+  const seeded = await seedTravailReference(page, "note-ack-perdu.txt");
+  await page.getByTestId("thread-draft").fill("Relis après acquittement perdu");
+  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
+    if (route.request().method() === "POST") {
+      await route.fetch();
+      await route.abort("failed");
+      return;
+    }
+    await route.continue();
+  });
+  await page.getByTestId("thread-send").click();
+  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
+  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
+  await page.getByTestId("thread-reconcile-pending").click();
+  await expect
+    .poll(async () => {
+      const links = await db
+        .select()
+        .from(importedSourceMessageLinks)
+        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
+      return links.length;
+    })
+    .toBeGreaterThan(1);
+  const remaining = await db
+    .select()
+    .from(importedSources)
+    .where(eq(importedSources.preparationId, seeded.preparation.id));
+  expect(remaining).toHaveLength(1);
+});
+
+test("F10 retries a preparation send with the original documentary payload", async ({ page }) => {
+  test.setTimeout(120_000);
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  await page.context().addCookies([
+    {
+      name: session.cookieName,
+      value: session.cookieValue,
+      url: "http://127.0.0.1:3310",
+      httpOnly: true,
+      sameSite: "Lax",
+    },
+  ]);
+  const upload = await page.request.post(
+    `/api/preparations/${preparation.id}/imported-sources/uploads`,
+    {
+      multipart: {
+        file: {
+          name: "note-sas-reprise.txt",
+          mimeType: "text/plain",
+          buffer: Buffer.from("Note synthetique SAS reprise.", "utf8"),
+        },
+      },
+    },
+  );
+  const staged = (await upload.json()) as { uploadId?: string };
+  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
+  });
+  let source: { id: string; contentSha256: string } | undefined;
+  for (let i = 0; i < 20; i += 1) {
+    const rows = await db
+      .select()
+      .from(importedSources)
+      .where(eq(importedSources.preparationId, preparation.id));
+    if (rows[0]?.contentSha256) {
+      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
+      break;
+    }
+    await page.waitForTimeout(250);
+  }
+  expect(source?.id).toBeTruthy();
+  await page.goto(`/preparations/${preparation.id}`);
+  const composer = page.getByRole("main").getByTestId("prep-composer");
+  await expect(composer).toBeVisible({ timeout: 20_000 });
+  await page.evaluate(
+    ({ scope, sourceId, sha }) => {
+      sessionStorage.setItem(
+        `sfia.composer.imported-refs:v1:${scope}`,
+        JSON.stringify([{ sourceId, filename: "note-sas-reprise.txt", contentSha256: sha }]),
+      );
+      window.dispatchEvent(new Event("sfia-reference-imported-source"));
+    },
+    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
+  );
+  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas-reprise.txt");
+  await composer.getByTestId("prep-draft").fill("Relis la note du sas");
+  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
+    if (route.request().method() === "POST") {
+      await route.abort("failed");
+      return;
+    }
+    await route.continue();
+  });
+  await composer.getByTestId("prep-send").click();
+  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas-reprise.txt");
+  await page.unroute(`**/api/preparations/${preparation.id}/messages`);
+  const retryPromise = page.waitForRequest(
+    (request) =>
+      request.method() === "POST" &&
+      request.url().includes(`/api/preparations/${preparation.id}/messages`),
+  );
+  await composer.getByTestId("prep-send").click();
+  const retry = await retryPromise;
+  const payload = retry.postDataJSON() as {
+    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
+  };
+  expect(payload.referencedImportedSources).toEqual([
+    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
+  ]);
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
index cb6b965ec..f56dd186b 100644
--- a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
@@ -5,6 +5,7 @@ import {
 } from "@/domains/conversation/mission-continuity";
 import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
 import { admissionFromHttpResponse } from "@/components/figma/imported-source-client";
+import { pendingReplayBody } from "@/domains/pilotage/thread-recovery";
 import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
 import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
 import {
@@ -145,10 +146,38 @@ describe("E1 functional and cognitive correction (DET)", () => {
     expect(admissionFromHttpResponse(true, { admission: { status: "ADMITTED", userMessageId: "msg_1" } }).status).toBe(
       "ADMITTED",
     );
-    expect(admissionFromHttpResponse(false, { errorCategory: "CONFLICT" }).status).toBe("REJECTED");
+    expect(admissionFromHttpResponse(false, { errorCategory: "CONFLICT" }, 409).status).toBe("REJECTED");
+    expect(admissionFromHttpResponse(false, { errorCategory: "DEPENDENCY_UNAVAILABLE" }, 500).status).toBe(
+      "UNKNOWN",
+    );
     expect(admissionFromHttpResponse(true, { status: "COMPLETE" } as never).status).toBe("UNKNOWN");
   });

+  it("never replays a pending documentary send as text-only when the payload was not captured", () => {
+    expect(
+      pendingReplayBody({
+        content: "Lis la note",
+        clientTurnKey: "turn-legacy",
+        clientCommandKey: "conv-auth:turn-legacy",
+      }),
+    ).toBeNull();
+    expect(
+      pendingReplayBody({
+        content: "Lis la note",
+        clientTurnKey: "turn-1",
+        clientCommandKey: "conv-auth:turn-1",
+        payloadCaptured: true,
+        importedUploadIds: ["upl_1"],
+        referencedImportedSources: [{ sourceId: "src_1", expectedSha256: "a".repeat(64) }],
+      }),
+    ).toEqual({
+      content: "Lis la note",
+      clientTurnKey: "turn-1",
+      importedUploadIds: ["upl_1"],
+      referencedImportedSources: [{ sourceId: "src_1", expectedSha256: "a".repeat(64) }],
+    });
+  });
+
   it("labels an attested imported-source reading by filename", () => {
     const summary = formatSourceActivitySummary({
       kind: "OTHER",

```

## Validations

- DET unitaires ciblés : PASS
- PG CI : 62/62 PASS
- BROWSER CI : 8/8 PASS
  - transport expectedSha256
  - conservation brouillon/référence Travail après rejet
  - référence seule SAS avec turnCommandId canonique
  - reprise Travail réelle après interruption, payload documentaire conservé
  - ACK perdu après admission, réconciliation, rattachement conservé
  - renvoi préparation avec payload documentaire
- LIVE OpenAI : NOT RUN
- REAL GitHub / Cursor : NOT RUN
- git diff --check : PASS

## Matrices

| Ecart | Défaut initial | Correction | Preuve | Résultat | Limite restante | Qualification reportée |
| --- | --- | --- | --- | --- | --- | --- |
| E-ANO-014.b | reprise texte + clé seulement | payload capturé, rejeu UI réel | BROWSER/DET | PASS | pending legacy non rejoué | parcours métier RECETTE |
| E-ANO-014.c | skip silencieux d'association | fail-closed TX | PG | PASS | pas de LIVE | RECETTE |
| E-ANO-013.a | primaire COMPLETE malgré continuation échouée | UNKNOWN + restitutionPending | PG injecté | PASS | pas de campagne LIVE refus | RECETTE |
| F05 | synthèse non enrichie | aucune modification cognitive | LIVE précédent | PARTIAL | report Morris | RECETTE intégrée |

F01 PASS PG
F02 PASS LIVE précédent, non rejoué
F03 PASS LIVE précédent, non rejoué
F04 PARTIAL LIVE précédent
F05 PARTIAL
F06 NOT OBSERVED sur F05 précédent
F07 PASS décision préservée précédemment
F08 PASS
F09 PASS DET
F10 PASS BROWSER
F11 PASS PG
F12 PASS PG
F13 PASS CI 62/62 + browser 8/8
F14 PASS RECETTE inchangée

## Réserves transférées en RECETTE

- F05 PARTIAL
- capitalisation naturelle après analyse documentaire
- enrichissement progressif des sujets
- réemploi vs relecture
- rattachement cognitif d'un envoi pièce seule
- continuité entre surfaces
- provenance faits / analyses / décisions
- consultation, réemploi et suppression des sources
- UX/UI hors de ce mandat

## Fake / Real

DET / PG / BROWSER automatisés : exécutés
LIVE OpenAI : NOT RUN
REAL : hors mandat
Les preuves déterministes ne valent pas recette métier.

## Décisions Morris

Réception globale différée à la qualification intégrée RECETTE.
Mandat UX/UI distinct après revue indépendante.
