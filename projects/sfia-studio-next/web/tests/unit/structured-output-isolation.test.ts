/**
 * Isolation of an invalid documentary production.
 * Synthetic envelopes only — not the N04-01 provider payload.
 * The guard under test is bindLiveStructuredOutputGuard.
 */
import { describe, expect, it } from "vitest";
import { Agent, run, setTracingDisabled } from "@openai/agents";
import {
  bindLiveStructuredOutputGuard,
  composeTechnicalBoundaryReply,
  SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
} from "@/domains/conversation/nora-adapter";
import { documentProductionFromReply } from "@/domains/conversation/run-nora-cognitive-turn";
import {
  admittedIntentByCapability,
  applyDocumentProposalIsolation,
  documentaryMaterializeIntents,
  documentProposalIsolationReason,
  effectIntents,
  NoraTurnQualificationAgentSchema,
  NoraTurnQualificationLiveOutputSchema,
  projectStudioEffects,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
  type NoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";

setTracingDisabled(true);

const REPLY = "La trajectoire tient en trois étapes : cadrer, construire, vérifier.";

function envelope(extra: Record<string, unknown> = {}) {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    goal: "Trajectoire jusqu'au MVP",
    replyDraft: REPLY,
    cognitiveWorkRelation: "MATERIAL_CHANGE",
    workDisposition: "COMPLETE",
    investigationSufficiency: "SUFFICIENT",
    ...extra,
  };
}

function intent(
  id: string,
  capabilityId: string,
  extra: Record<string, unknown> = {},
) {
  return {
    id,
    capabilityId,
    mode: "REQUEST_EFFECT",
    summary: id,
    parameters: {},
    constraints: [],
    dependsOn: [],
    sourceEvidence: [],
    ...extra,
  };
}

function modelReturning(text: string) {
  return {
    async getResponse() {
      return {
        usage: {
          requests: 1,
          inputTokens: 20,
          outputTokens: 20,
          totalTokens: 40,
          inputTokensDetails: [],
          outputTokensDetails: [],
        },
        output: [
          {
            type: "message",
            role: "assistant",
            status: "completed",
            content: [{ type: "output_text", text }],
          },
        ],
      };
    },
    async *getStreamedResponse() {
      yield* [];
    },
  };
}

async function runSdk(raw: unknown) {
  const text = typeof raw === "string" ? raw : JSON.stringify(raw);
  const agent = new Agent({
    name: "Nora",
    instructions: "Réponds par l'objet de qualification.",
    model: modelReturning(text) as never,
    outputType: NoraTurnQualificationLiveOutputSchema,
    tools: [],
  });
  const capture = bindLiveStructuredOutputGuard(agent);
  try {
    const result = await run(agent, "message pilote", { maxTurns: 2 });
    return { ok: true as const, result, capture, error: null };
  } catch (error) {
    return { ok: false as const, result: null, capture, error };
  }
}

function recoverFromRejection(raw: unknown) {
  const text = JSON.stringify(raw);
  const agent = {
    processFinalOutput(_output: string): unknown {
      throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
    },
  };
  const capture = bindLiveStructuredOutputGuard(agent);
  try {
    const value = agent.processFinalOutput(text) as NoraTurnQualification;
    return { ok: true as const, value, capture, error: null };
  } catch (error) {
    return { ok: false as const, value: null, capture, error };
  }
}

function isolate(raw: unknown) {
  const recovered = recoverFromRejection(raw);
  expect(recovered.ok, recovered.error instanceof Error ? recovered.error.message : "guard").toBe(
    true,
  );
  if (!recovered.ok || !recovered.value) throw new Error("expected recovery");
  return recovered;
}

describe("structured output documentary isolation", () => {
  it("A01 keeps a valid proposal unchanged through the SDK guard", async () => {
    const proposal = {
      title: "Trajectoire MVP",
      contentMarkdown: "Étapes, dépendances et résultats attendus.",
      mergeMode: "SUPERSEDE" as const,
    };
    const outcome = await runSdk(envelope({ documentProposal: proposal }));
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.documentProposalDetachReason).toBeNull();
    expect(outcome.capture.recoveredLocallyValid).toBe(false);
    const output = outcome.result?.finalOutput as {
      documentProposal?: typeof proposal;
      replyDraft?: string;
    };
    expect(output.documentProposal).toEqual(proposal);
    expect(output.replyDraft).toBe(REPLY);
  });

  it("A02 keeps the cognitive reply when an accessory title has the wrong type", async () => {
    const outcome = await runSdk(
      envelope({ documentProposal: { title: 12, contentMarkdown: "Corps non retenu." } }),
    );
    expect(outcome.ok).toBe(true);
    expect(outcome.capture.documentProposalDetachReason).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:title:/,
    );
    expect(outcome.capture.path).toBe("title");
    const output = outcome.result?.finalOutput as NoraTurnQualification;
    expect(output.replyDraft).toBe(REPLY);
    expect(output.documentProposal).toBeUndefined();
    const isolated = applyDocumentProposalIsolation(
      output,
      outcome.capture.documentProposalDetachReason,
    );
    expect(isolated.intentAdmissionRefusals ?? []).toEqual([]);
    expect(documentProposalIsolationReason(isolated)).toMatch(/^DOCUMENT_PROPOSAL_INVALID:title:/);
    expect(JSON.stringify(isolated)).not.toContain("Corps non retenu");
  });

  it("A03 detaches every invalid title shape and does not invent a title", () => {
    for (const title of [12, { text: "x" }, ["x"], true, null]) {
      const recovered = isolate(
        envelope({ documentProposal: { title, contentMarkdown: "Corps." } }),
      );
      expect(recovered.capture.documentProposalDetachReason).toMatch(
        /^DOCUMENT_PROPOSAL_INVALID:title:/,
      );
      expect(recovered.value?.documentProposal).toBeUndefined();
      expect(recovered.value?.replyDraft).toBe(REPLY);
    }
  });

  it("A04 refuses an invalid documentary body without rebuilding it", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: "Titre", contentMarkdown: { body: "secret" } },
        intents: [intent("create", "d4.create_document")],
      }),
    );
    expect(recovered.capture.documentProposalDetachReason).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:contentMarkdown:/,
    );
    expect(recovered.value?.documentProposal).toBeUndefined();
    expect(JSON.stringify(recovered.value)).not.toContain("secret");
    expect(documentaryMaterializeIntents(recovered.value!)).toEqual([]);
  });

  it("A05 does not coerce an invalid merge mode", () => {
    const recovered = isolate(
      envelope({
        documentProposal: {
          title: "Titre",
          contentMarkdown: "Corps admissible.",
          mergeMode: "append",
        },
      }),
    );
    expect(recovered.capture.documentProposalDetachReason).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:mergeMode:/,
    );
    expect(recovered.value?.documentProposal).toBeUndefined();
  });

  it("A06 detaches a proposal that is not an object", () => {
    for (const documentProposal of ["pas un objet", 4, ["titre"]]) {
      const recovered = isolate(envelope({ documentProposal }));
      expect(recovered.capture.documentProposalDetachReason).toMatch(
        /^DOCUMENT_PROPOSAL_INVALID:shape:/,
      );
      expect(recovered.value?.documentProposal).toBeUndefined();
      expect(recovered.value?.replyDraft).toBe(REPLY);
    }
  });

  it("A07 treats null and omission as ordinary absence", () => {
    const absent = isolate(envelope());
    expect(absent.capture.documentProposalDetachReason).toBeNull();
    expect(absent.value?.intentAdmissionRefusals ?? []).toEqual([]);
    const nulled = isolate(envelope({ documentProposal: null }));
    expect(nulled.capture.documentProposalDetachReason).toBeNull();
    expect(nulled.value?.documentProposal).toBeUndefined();
    expect(nulled.value?.replyDraft).toBe(REPLY);
    expect(documentaryMaterializeIntents(nulled.value!)).toEqual([]);
  });

  it("B01 B02 B03 refuse create, revise and prepare without a usable proposal", () => {
    const cases = [
      ["create", "d4.create_document", "REQUEST_EFFECT"],
      ["revise", "d4.revise_document", "REQUEST_EFFECT"],
      ["prepare", "d4.create_document", "PREPARE"],
    ] as const;
    for (const [id, capabilityId, mode] of cases) {
      const recovered = isolate(
        envelope({
          documentProposal: { title: false, contentMarkdown: "Corps." },
          intents: [intent(id, capabilityId, { mode })],
        }),
      );
      expect(recovered.value?.intentAdmissionRefusals?.map((row) => row.intentId)).toContain(id);
      expect(documentaryMaterializeIntents(recovered.value!)).toEqual([]);
      expect(projectStudioEffects(recovered.value!).documentAct.kind).toBe("NONE");
    }
  });

  it("B04 B05 block a direct dependent and a transitive dependent", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document"),
          intent("publish", "d7.prepare_publication", { dependsOn: ["create"] }),
          intent("git", "d9.git_integration", { dependsOn: ["publish"] }),
        ],
      }),
    );
    const reasons = new Map(
      (recovered.value?.intentAdmissionRefusals ?? []).map((row) => [row.intentId, row.reason]),
    );
    expect(reasons.get("create")).toMatch(/^DOCUMENT_PROPOSAL_INVALID:/);
    expect(reasons.get("publish")).toMatch(/^ADMISSION_DEPENDENCY_BLOCKED:publish:depends_on:create/);
    expect(reasons.get("git")).toMatch(/^ADMISSION_DEPENDENCY_BLOCKED:git:depends_on:publish/);
    expect(effectIntents(recovered.value!).map((item) => item.id)).toEqual([]);
  });

  it("B06 B07 keep an independent knowledge record and an independent decision", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document"),
          intent("know", "d4.record_knowledge", {
            parameters: {
              knowledgeKind: "SUBJECT",
              knowledgeStatement: "Le périmètre du MVP reste à confirmer avec le pilote.",
              subjectTitle: "Périmètre",
              epistemic: "hypothesized",
            },
          }),
          intent("decide", "d6.human_decision", {
            parameters: {
              pilotageOperation: "RECORD_DECISION",
              statement: "Le pilote confirme le périmètre du premier incrément.",
            },
          }),
        ],
      }),
    );
    expect(effectIntents(recovered.value!).map((item) => item.id).sort()).toEqual([
      "decide",
      "know",
    ]);
  });

  it("B08 does not read the parameters of a blocked contract intent", () => {
    const recovered = isolate(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document"),
          intent("blocked", "d7.prepare_cursor_contract", {
            mode: "PREPARE",
            dependsOn: ["create"],
            parameters: { productionInstruction: "Instruction de l'intention bloquée." },
          }),
          intent("admitted", "d7.prepare_cursor_contract", {
            mode: "PREPARE",
            parameters: { productionInstruction: "Instruction de l'intention admise." },
          }),
        ],
      }),
    );
    const selected = admittedIntentByCapability(recovered.value!, "d7.prepare_cursor_contract");
    expect(selected?.id).toBe("admitted");
    expect(selected?.parameters.productionInstruction).toBe("Instruction de l'intention admise.");
  });

  it("B09 does not resurrect a refused proposal from the reply fence", () => {
    const recovered = isolate(
      envelope({
        replyDraft: `${REPLY}\n\n\`\`\`sfia-document\n# Titre reconstruit interdit\n\nCorps.\n\`\`\``,
        documentProposal: { title: { bad: true }, contentMarkdown: "Corps." },
        intents: [intent("create", "d4.create_document")],
      }),
    );
    expect(recovered.value?.documentProposal).toBeUndefined();
    expect(projectStudioEffects(recovered.value!).documentAct.kind).toBe("NONE");
    expect(documentProposalIsolationReason(recovered.value!)).toMatch(
      /^DOCUMENT_PROPOSAL_INVALID:/,
    );
  });

  it("C01 C02 C04 keep structural failures as whole-envelope rejections", () => {
    const agent = {
      processFinalOutput(_output: string): unknown {
        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
      },
    };
    const capture = bindLiveStructuredOutputGuard(agent);
    expect(() => agent.processFinalOutput("{")).toThrow(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
    expect(capture.jsonValid).toBe(false);

    const duplicate = recoverFromRejection(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [intent("same", "d4.create_document"), intent("same", "d4.record_knowledge")],
      }),
    );
    expect(duplicate.ok).toBe(false);
    expect(duplicate.capture.recoveredLocallyValid).toBe(false);

    const authority = recoverFromRejection(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps." },
        intents: [
          intent("create", "d4.create_document", {
            parameters: { pilotageOperation: "RECORD_DECISION" },
          }),
        ],
      }),
    );
    expect(authority.ok).toBe(false);
    expect(authority.capture.recoveredLocallyValid).toBe(false);
  });

  it("C03 does not hide a document source and proposal conflict", () => {
    const raw = envelope({
      documentSource: { kind: "PRIOR_ASSISTANT_MESSAGE", assistantMessageId: "msg_prior" },
      documentProposal: { title: 1, contentMarkdown: "Corps concurrent." },
    });
    const recovered = recoverFromRejection(raw);
    expect(recovered.ok).toBe(false);
    expect(recovered.capture.documentProposalDetachReason).toBeNull();
    expect(recovered.capture.locallyValid).toBe(false);
    const direct = validateNoraTurnQualification({
      ...envelope(),
      documentSource: { kind: "PRIOR_ASSISTANT_MESSAGE", assistantMessageId: "msg_prior" },
      documentProposal: {
        title: "Titre concurrent",
        contentMarkdown: "Corps concurrent.",
      },
    });
    expect(direct.ok).toBe(false);
    if (!direct.ok) expect(direct.reason).toBe("DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT");
  });

  it("C05 names an unrecoverable structured output without calling it a generation ceiling", () => {
    const boundary = composeTechnicalBoundaryReply([], [], "schema");
    expect(boundary.content).toContain("sortie structurée");
    expect(boundary.content).not.toMatch(/Limite technique de génération atteinte/i);
    expect(boundary.qualification.status).toBe("UNAVAILABLE");
  });

  it("Q04 Q05 Q06 keeps the studio reason through direct validation and a second parse", () => {
    const first = validateNoraTurnQualification(
      envelope({
        documentProposal: { title: 4, contentMarkdown: "Corps non retenu." },
        intents: [intent("create", "d4.create_document")],
      }),
    );
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.value.documentProposal).toBeUndefined();
    expect(first.value.documentProposalIsolation).toMatch(/^DOCUMENT_PROPOSAL_INVALID:title:/);
    expect(first.value.intentAdmissionRefusals?.map((row) => row.intentId)).toContain("create");
    const reread = validateNoraTurnQualification(JSON.parse(JSON.stringify(first.value)));
    expect(reread.ok).toBe(true);
    if (!reread.ok) return;
    expect(reread.value.documentProposalIsolation).toBe(first.value.documentProposalIsolation);
    expect(reread.value.intentAdmissionRefusals?.map((row) => row.intentId)).toContain("create");
    expect(documentaryMaterializeIntents(reread.value)).toEqual([]);
  });

  it("Q07 keeps an accessory reason without inventing an intent refusal", () => {
    const validated = validateNoraTurnQualification(
      envelope({ documentProposal: { title: false, contentMarkdown: "Corps." } }),
    );
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    expect(validated.value.documentProposalIsolation).toMatch(/^DOCUMENT_PROPOSAL_INVALID:title:/);
    expect(validated.value.intentAdmissionRefusals ?? []).toEqual([]);
    const reread = validateNoraTurnQualification(JSON.parse(JSON.stringify(validated.value)));
    expect(reread.ok).toBe(true);
    if (!reread.ok) return;
    expect(reread.value.documentProposalIsolation).toBe(validated.value.documentProposalIsolation);
  });

  it("Q09 does not turn a previous document into the refused turn production", () => {
    const validated = validateNoraTurnQualification(
      envelope({
        documentProposal: { title: 1, contentMarkdown: "Corps refusé." },
        intents: [intent("create", "d4.create_document")],
      }),
    );
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    const produced = documentProductionFromReply(
      {
        revision: 3,
        production: {
          kind: "DOCUMENT",
          status: "COMPLETE",
          objectRef: "ancien",
          parts: [],
          contentMarkdown: "Ancien dossier historique.",
          limits: [],
        },
      } as never,
      {
        qualification: validated.value,
        content: `${REPLY}\n\n\`\`\`sfia-document\n# Titre reconstruit interdit\n\nCorps.\n\`\`\``,
        generationId: "gen_test",
      } as never,
      0,
      false,
    );
    expect(produced).toBeUndefined();
  });

  it("drops a forged isolation reason on SDK recovery when no proposal was detached", () => {
    const forged = "DOCUMENT_PROPOSAL_INVALID:title:invalid_type";
    const recovered = recoverFromRejection(
      envelope({
        documentProposalIsolation: forged,
        intentAdmissionRefusals: [{ intentId: "know", reason: forged }],
        intents: [intent("know", "d4.record_knowledge")],
      }),
    );
    expect(recovered.ok).toBe(true);
    if (!recovered.ok || !recovered.value) return;
    expect(recovered.value.documentProposalIsolation).toBeUndefined();
    expect(recovered.value.intentAdmissionRefusals ?? []).toEqual([]);
    expect(effectIntents(recovered.value).map((item) => item.id)).toEqual(["know"]);
  });

  it("Q14 does not let a model-supplied reason become the studio reason", () => {
    const forged = "DOCUMENT_PROPOSAL_INVALID:mergeMode:invalid_value";
    const live = NoraTurnQualificationLiveOutputSchema.safeParse(
      envelope({ documentProposalIsolation: forged }),
    );
    expect(live.success).toBe(true);
    if (live.success) {
      expect("documentProposalIsolation" in live.data).toBe(false);
    }
    const agent = NoraTurnQualificationAgentSchema.safeParse(
      envelope({ documentProposalIsolation: forged }),
    );
    expect(agent.success).toBe(true);
    if (agent.success) {
      expect("documentProposalIsolation" in agent.data).toBe(false);
    }
    const besideValid = validateNoraTurnQualification(
      envelope({
        documentProposal: { title: "Titre conservé", contentMarkdown: "Corps conservé." },
        documentProposalIsolation: forged,
      }),
    );
    expect(besideValid.ok).toBe(true);
    if (besideValid.ok) {
      expect(besideValid.value.documentProposal?.title).toBe("Titre conservé");
      expect(besideValid.value.documentProposalIsolation).toBeUndefined();
    }
    const overwritten = validateNoraTurnQualification(
      envelope({
        documentProposal: { title: 4, contentMarkdown: "Corps." },
        documentProposalIsolation: forged,
      }),
    );
    expect(overwritten.ok).toBe(true);
    if (overwritten.ok) {
      expect(overwritten.value.documentProposalIsolation).toMatch(
        /^DOCUMENT_PROPOSAL_INVALID:title:/,
      );
      expect(overwritten.value.documentProposalIsolation).not.toBe(forged);
    }
  });

  it("does not call the provider again when the SDK rejects a locally valid output", () => {
    let calls = 0;
    const agent = {
      processFinalOutput(_output: string): unknown {
        calls += 1;
        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
      },
    };
    bindLiveStructuredOutputGuard(agent);
    const value = agent.processFinalOutput(
      JSON.stringify(
        envelope({ documentProposal: { title: 9, contentMarkdown: "Corps." } }),
      ),
    ) as NoraTurnQualification;
    expect(calls).toBe(1);
    expect(value.replyDraft).toBe(REPLY);
    expect(value.documentProposal).toBeUndefined();
  });
});

function decisionIntent(
  id: string,
  operation: string,
  presentation?: Record<string, unknown> | null,
) {
  return intent(id, operation === "RECORD_DECISION" ? "d6.human_decision" : "d5.pilotage_command", {
    summary: `Demande ${id}`,
    parameters: {
      pilotageOperation: operation,
      statement: operation === "RECORD_DECISION" ? "Énoncé officiel distinct." : undefined,
      objectRef: operation === "RETAIN_TRAJECTORY" ? "trj_designated" : undefined,
      ...(presentation === undefined ? {} : { decisionPresentation: presentation }),
    },
  });
}

describe("editorial observation through the SDK guard", () => {
  it("keeps ABSENT when the model omits the presentation and forges USABLE", async () => {
    const outcome = await runSdk(
      envelope({
        editorialProduction: [{ intentId: "retain", outcome: "USABLE", droppedFields: [] }],
        intents: [decisionIntent("retain", "RETAIN_TRAJECTORY")],
      }),
    );
    expect(outcome.ok).toBe(true);
    const output = outcome.result?.finalOutput as NoraTurnQualification;
    expect(output.editorialProduction).toEqual([
      { intentId: "retain", outcome: "ABSENT", droppedFields: [] },
    ]);
    expect(outcome.capture.editorialProduction).toEqual(output.editorialProduction);
  });

  it("keeps UNUSABLE after the SDK strips an empty presentation", () => {
    const recovered = isolate(
      envelope({
        intents: [decisionIntent("retain", "RETAIN_TRAJECTORY", { title: "", expressedMotivation: "  " })],
      }),
    );
    expect(recovered.value?.editorialProduction).toEqual([
      { intentId: "retain", outcome: "UNUSABLE", droppedFields: ["title", "expressedMotivation"] },
    ]);
    const reread = validateNoraTurnQualification(recovered.value, {
      preserveServerEditorialNotes: true,
    });
    expect(reread.ok).toBe(true);
    if (!reread.ok) return;
    expect(reread.value.editorialProduction).toEqual(recovered.value?.editorialProduction);
    expect(reread.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
  });

  it("keeps PARTIAL and the dropped title through the SDK and a durable reread", async () => {
    const raw = envelope({
      intents: [
        decisionIntent("record", "RECORD_DECISION", {
          title: "x".repeat(90),
          expressedMotivation: "Éviter le blocage pendant les absences.",
        }),
      ],
    });
    const outcome = await runSdk(raw);
    expect(outcome.ok).toBe(true);
    const output = outcome.result?.finalOutput as NoraTurnQualification;
    expect(output.editorialProduction?.[0]).toEqual({
      intentId: "record",
      outcome: "PARTIAL",
      droppedFields: ["title"],
    });
    expect(output.intents[0]?.parameters.decisionPresentation?.expressedMotivation).toMatch(/absences/);
    expect(output.intents[0]?.parameters.decisionPresentation?.title).toBeUndefined();
    const stored = validateNoraTurnQualification(output, { preserveServerEditorialNotes: true });
    expect(stored.ok).toBe(true);
    if (!stored.ok) return;
    expect(stored.value.editorialProduction).toEqual(output.editorialProduction);
    expect(stored.value.intents[0]?.parameters.decisionPresentation?.title).toBeUndefined();
  });

  it("does not carry the notes of an abandoned attempt onto the retained output", () => {
    const agent = {
      processFinalOutput(_output: string): unknown {
        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
      },
    };
    const capture = bindLiveStructuredOutputGuard(agent);
    agent.processFinalOutput(
      JSON.stringify(
        envelope({
          intents: [decisionIntent("old", "RETAIN_TRAJECTORY", { title: "" })],
        }),
      ),
    );
    const kept = agent.processFinalOutput(
      JSON.stringify(
        envelope({
          intents: [
            decisionIntent("kept", "RECORD_DECISION", {
              title: "Suppléance",
              summary: "Portée du suppléant.",
              expressedMotivation: "Le Pilote veut éviter le blocage.",
            }),
          ],
        }),
      ),
    ) as NoraTurnQualification;
    expect(kept.editorialProduction?.map((row) => row.intentId)).toEqual(["kept"]);
    expect(capture.editorialProduction.map((row) => row.intentId)).toEqual(["kept"]);
    expect(kept.editorialProduction?.[0]?.outcome).toBe("USABLE");
  });

  it("keeps each intent's observation separate", () => {
    const recovered = isolate(
      envelope({
        intents: [
          decisionIntent("retain", "RETAIN_TRAJECTORY"),
          decisionIntent("record", "RECORD_DECISION", {
            title: "y".repeat(90),
            summary: "Portée.",
          }),
        ],
      }),
    );
    expect(recovered.value?.editorialProduction).toEqual([
      { intentId: "retain", outcome: "ABSENT", droppedFields: [] },
      { intentId: "record", outcome: "PARTIAL", droppedFields: ["title"] },
    ]);
  });
});
