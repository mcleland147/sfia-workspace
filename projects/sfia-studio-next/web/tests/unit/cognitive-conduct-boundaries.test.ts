/**
 * Lot A — cognitive conduct: technical boundaries, sufficiency, remaining work,
 * progress, and termination. Scenario ids A01–A33 are comments, not files.
 */
import { describe, expect, it } from "vitest";
import { cognitiveProgressFingerprint } from "@/domains/conversation/cognitive-conductor";
import { resolveCognitiveWorkTerminalStatus } from "@/domains/conversation/cognitive-conductor-terminal";
import {
  createEmptyInvestigation,
  evaluateContractReadiness,
  resumeInvestigation,
  SYNTHETIC_TECHNICAL_QUESTION_ID,
  type InvestigationState,
} from "@/domains/conversation/investigation-state";
import type { NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import {
  continueAfterTechnicalBoundary,
  mergeInvestigationFromReply,
  mergeQuestions,
  mergeRemainingWork,
  semanticContinueWork,
} from "@/domains/conversation/run-nora-cognitive-turn";
import {
  unavailableQualification,
  type NoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";

function reply(
  q: Partial<NoraTurnQualification>,
  extras?: Partial<NoraGenerateResult>,
): NoraGenerateResult {
  return {
    content: "ok",
    status: "COMPLETE",
    generationId: "g1",
    mode: "deterministic-fixture",
    policy: {} as NoraGenerateResult["policy"],
    modelRequested: "gpt-6.2-sol",
    modelApplied: null,
    effortRequested: "medium",
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    observedToolSources: extras?.observedToolSources ?? [],
    qualification: {
      schemaVersion: "1",
      status: "QUALIFIED",
      goal: "comprendre le régime",
      desiredOutcome: "réponse étayée",
      intents: [],
      determiningQuestions: [],
      ...q,
    } as NoraTurnQualification,
    ...extras,
  } as NoraGenerateResult;
}

function withWork(
  base: InvestigationState,
  patch: Partial<InvestigationState>,
): InvestigationState {
  return { ...base, ...patch };
}

describe("technical boundary does not manufacture cognitive work", () => {
  it("A01–A03 unavailable qualification carries no synthetic question or disposition", () => {
    const q = unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY");
    expect(q.status).toBe("UNAVAILABLE");
    expect(q.workDisposition).toBeUndefined();
    expect(q.determiningQuestions ?? []).toEqual([]);
    expect(q.goal).toBe("");
    expect(JSON.stringify(q)).not.toContain(SYNTHETIC_TECHNICAL_QUESTION_ID);
  });

  it("A04 keeps the previous real qualification and continues useful work", () => {
    const prior = withWork(createEmptyInvestigation("audit ciblé"), {
      desiredOutcome: "réponse étayée",
      sufficiency: "INSUFFICIENT",
      questions: [
        {
          id: "q-regime",
          text: "Quel régime s'applique ?",
          status: "OPEN",
          importance: "DETERMINANT",
        },
      ],
      sources: [{ kind: "WEB", ref: "https://example.test/a", coverage: "PARTIAL" }],
    });
    const boundary = reply(
      {},
      {
        status: "INTERRUPTED",
        streamingNotes: "TECHNICAL_SEGMENT_BOUNDARY",
        qualification: unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"),
        observedToolSources: [
          { kind: "WEB", ref: "https://example.test/a", coverage: "CONSULTED" },
        ],
      },
    );
    const merged = mergeInvestigationFromReply(prior, boundary, "audit ciblé");
    expect(merged.questions.map((q) => q.id)).toEqual(["q-regime"]);
    expect(merged.questions[0]?.status).toBe("OPEN");
    expect(merged.sources[0]?.coverage).toBe("CONSULTED");
    expect(merged.sufficiency).toBe("INSUFFICIENT");
    expect(continueAfterTechnicalBoundary(merged)).toBe(true);
  });

  it("A05 suspends continuation when no valid qualification and no real work remain", () => {
    const prior = createEmptyInvestigation("question ouverte");
    const boundary = reply(
      {},
      {
        status: "INTERRUPTED",
        qualification: unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"),
      },
    );
    const merged = mergeInvestigationFromReply(prior, boundary, "question ouverte");
    expect(merged.questions).toEqual([]);
    expect(merged.remainingWork).toEqual([]);
    expect(merged.sufficiency).toBe("UNKNOWN");
    expect(continueAfterTechnicalBoundary(merged)).toBe(false);
  });

  it("A07 does not continue a sufficient objective across a technical boundary", () => {
    const state = withWork(createEmptyInvestigation("réponse"), {
      sufficiency: "SUFFICIENT",
      remainingWork: ["précision secondaire"],
    });
    expect(continueAfterTechnicalBoundary(state)).toBe(false);
  });

  it("A08 keeps a human wait instead of continuing", () => {
    const state = withWork(createEmptyInvestigation("arbitrage"), {
      sufficiency: "INSUFFICIENT",
      remainingWork: [],
      questions: [
        {
          id: "q-choix",
          text: "Quelle option retenir ?",
          status: "OPEN",
          importance: "DETERMINANT",
        },
      ],
    });
    expect(
      semanticContinueWork(
        {
          schemaVersion: "1",
          status: "NEEDS_CLARIFICATION",
          goal: "arbitrage",
          desiredOutcome: "décision",
          intents: [],
          workDisposition: "AWAIT_PILOT",
        } as unknown as NoraTurnQualification,
        state,
        reply({ workDisposition: "AWAIT_PILOT", status: "NEEDS_CLARIFICATION" }),
      ),
    ).toBe(false);
  });
});

describe("sufficiency stays independent from contract readiness", () => {
  it("A09 a sufficient answer survives a secondary open question", () => {
    const prior = withWork(createEmptyInvestigation("régime TVA"), {
      desiredOutcome: "réponse ciblée",
      sufficiency: "UNKNOWN",
      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
      questions: [
        {
          id: "q-secondaire",
          text: "Faut-il aussi traiter un cas voisin ?",
          status: "OPEN",
          importance: "USEFUL",
        },
      ],
    });
    const merged = mergeInvestigationFromReply(
      prior,
      reply({
        investigationSufficiency: "SUFFICIENT",
        workDisposition: "COMPLETE",
        determiningQuestions: [
          {
            id: "q-secondaire",
            text: "Faut-il aussi traiter un cas voisin ?",
            status: "OPEN",
            importance: "USEFUL",
          },
        ],
      }),
      "régime TVA",
    );
    expect(merged.sufficiency).toBe("SUFFICIENT");
    expect(merged.questions[0]?.status).toBe("OPEN");
    expect(
      semanticContinueWork(reply({
        investigationSufficiency: "SUFFICIENT",
        workDisposition: "COMPLETE",
      }).qualification, merged, reply({ workDisposition: "COMPLETE", investigationSufficiency: "SUFFICIENT" })),
    ).toBe(false);
  });

  it("A10 sufficiency does not make a Cursor contract ready", () => {
    const next = evaluateContractReadiness(
      withWork(createEmptyInvestigation("préparer un contrat"), {
        desiredOutcome: "contrat inspectable",
        sufficiency: "SUFFICIENT",
        sources: [],
        questions: [],
      }),
    );
    expect(next.sufficiency).toBe("SUFFICIENT");
    expect(next.contractReady).toBe(false);
  });

  it("A11 a ready-looking declaration does not open an effect without consulted sources", () => {
    const next = evaluateContractReadiness(
      withWork(createEmptyInvestigation("contrat"), {
        desiredOutcome: "contrat",
        sufficiency: "SUFFICIENT",
        productionInstruction: "Créer le document",
        acceptanceCriteria: ["présent", "relu", "borné"],
        sources: [],
      }),
    );
    expect(next.contractReady).toBe(false);
    expect(next.sufficiency).toBe("SUFFICIENT");
  });

  it("A12 an incomplete exhaustive audit is not declared complete", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: reply({ workDisposition: "COMPLETE" }).qualification,
      investigation: {
        investigationMode: "EXHAUSTIVE",
        sufficiency: "INSUFFICIENT",
        inventoryTotal: 4,
        inventoryExamined: 1,
        inventoryDenied: 0,
        questions: [],
        remainingWork: [],
      },
    });
    expect(terminal.status).toBe("OPEN");
  });
});

describe("remaining work fusion", () => {
  it("A13 an explicit empty list clears remaining work", () => {
    const prior = withWork(createEmptyInvestigation("suite"), {
      remainingWork: ["examiner la source B"],
    });
    expect(
      mergeRemainingWork(prior, reply({ remainingWorkItems: [] }).qualification),
    ).toEqual([]);
  });

  it("A14 an absent list keeps the prior work", () => {
    const prior = withWork(createEmptyInvestigation("suite"), {
      remainingWork: ["examiner la source B"],
    });
    expect(mergeRemainingWork(prior, reply({}).qualification)).toEqual([
      "examiner la source B",
    ]);
  });

  it("A15 an invalid list keeps the prior work", () => {
    const prior = withWork(createEmptyInvestigation("suite"), {
      remainingWork: ["examiner la source B"],
    });
    const qualification = reply({}).qualification!;
    qualification.remainingWorkItems = [
      { id: "x", text: "", status: "OPEN" },
    ] as NoraTurnQualification["remainingWorkItems"];
    expect(mergeRemainingWork(prior, qualification)).toEqual(["examiner la source B"]);
  });

  it("A16 a resolved determinant question does not stay open", () => {
    const prior = withWork(createEmptyInvestigation("question"), {
      questions: [
        {
          id: "q1",
          text: "Quel taux ?",
          status: "OPEN",
          importance: "DETERMINANT",
        },
      ],
    });
    const merged = mergeQuestions(
      prior.questions,
      reply({
        determiningQuestions: [
          {
            id: "q1",
            text: "Quel taux ?",
            status: "ANSWERED",
            importance: "DETERMINANT",
            answerSummary: "taux réduit",
          },
        ],
      }).qualification,
    );
    expect(merged[0]?.status).toBe("ANSWERED");
    expect(merged[0]?.answerSummary).toBe("taux réduit");
  });

  it("A17 resume keeps contradictions and drops the historical marker", () => {
    const resumed = resumeInvestigation(
      {
        intentSummary: "reprise",
        desiredOutcome: "réponse",
        contradictions: [{ a: "A", b: "B", detail: "écart de date" }],
        sources: [{ kind: "D4", ref: "doc:1", coverage: "CONSULTED" }],
        questions: [
          {
            id: SYNTHETIC_TECHNICAL_QUESTION_ID,
            text: "Travail restant après frontière de segment technique",
            status: "OPEN",
            importance: "DETERMINANT",
          },
          {
            id: "q-reel",
            text: "Quelle version ?",
            status: "OPEN",
            importance: "DETERMINANT",
          },
        ],
      } as Partial<InvestigationState>,
      "reprise",
    );
    expect(resumed.contradictions).toHaveLength(1);
    expect(resumed.sources[0]?.ref).toBe("doc:1");
    const marker = resumed.questions.find((q) => q.id === SYNTHETIC_TECHNICAL_QUESTION_ID);
    expect(marker?.importance).toBe("OPTIONAL");
    expect(marker?.status).toBe("DEFERRED");
    expect(continueAfterTechnicalBoundary(resumed)).toBe(true);
  });
});

describe("progress is not mere activity", () => {
  it("A18 a new discovered URL does not change the fingerprint", () => {
    const base = withWork(createEmptyInvestigation("veille"), {
      sources: [{ kind: "WEB", ref: "https://example.test/a", coverage: "DISCOVERED" }],
    });
    const more = withWork(base, {
      sources: [
        ...base.sources,
        { kind: "WEB", ref: "https://example.test/b", coverage: "DISCOVERED" },
      ],
      inventoryTotal: 2,
    });
    expect(cognitiveProgressFingerprint(more)).toBe(cognitiveProgressFingerprint(base));
  });

  it("A19 a reformulated conclusion does not count as progress", () => {
    const a = withWork(createEmptyInvestigation("lecture"), {
      conclusions: ["Le taux réduit s'applique aux travaux de rénovation énergétique."],
    });
    const b = withWork(a, {
      conclusions: ["Le taux réduit s'applique aux travaux de rénovation énergétique !"],
    });
    expect(cognitiveProgressFingerprint(b)).toBe(cognitiveProgressFingerprint(a));
  });

  it("A20 resolving a real question is progress", () => {
    const open = withWork(createEmptyInvestigation("lecture"), {
      questions: [
        { id: "q1", text: "Quel taux ?", status: "OPEN", importance: "DETERMINANT" },
      ],
    });
    const answered = withWork(open, {
      questions: [
        {
          id: "q1",
          text: "Quel taux ?",
          status: "ANSWERED",
          importance: "DETERMINANT",
          answerSummary: "taux réduit",
        },
      ],
    });
    expect(cognitiveProgressFingerprint(answered)).not.toBe(cognitiveProgressFingerprint(open));
  });

  it("A21 a consulted source is progress", () => {
    const discovered = withWork(createEmptyInvestigation("lecture"), {
      sources: [{ kind: "WEB", ref: "https://example.test/loi", coverage: "DISCOVERED" }],
    });
    const read = withWork(discovered, {
      sources: [{ kind: "WEB", ref: "https://example.test/loi", coverage: "CONSULTED" }],
    });
    expect(cognitiveProgressFingerprint(read)).not.toBe(
      cognitiveProgressFingerprint(discovered),
    );
  });

  it("A33 the historical marker is not an active question and is not progress", () => {
    const clean = createEmptyInvestigation("reprise");
    const marked = withWork(clean, {
      questions: [
        {
          id: SYNTHETIC_TECHNICAL_QUESTION_ID,
          text: "Travail restant après frontière de segment technique",
          status: "OPEN",
          importance: "DETERMINANT",
        },
      ],
      remainingWork: ["Travail restant après frontière de segment technique"],
    });
    expect(cognitiveProgressFingerprint(marked)).toBe(cognitiveProgressFingerprint(clean));
    expect(continueAfterTechnicalBoundary(marked)).toBe(false);
    expect(
      mergeQuestions(marked.questions, reply({}).qualification).find(
        (q) => q.id === SYNTHETIC_TECHNICAL_QUESTION_ID,
      )?.status,
    ).toBe("DEFERRED");
  });
});

describe("termination stays coherent", () => {
  it("A23 a delivered turn can leave the work open", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: reply({ workDisposition: "CONTINUE" }).qualification,
    });
    expect(terminal.status).toBe("OPEN");
  });

  it("A24 a completed objective ignores a secondary open question", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: reply({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
        determiningQuestions: [
          {
            id: "q-secondaire",
            text: "Point voisin",
            status: "OPEN",
            importance: "USEFUL",
          },
        ],
      }).qualification,
      investigation: {
        sufficiency: "SUFFICIENT",
        questions: [
          {
            id: "q-secondaire",
            text: "Point voisin",
            status: "OPEN",
            importance: "USEFUL",
          },
        ],
        remainingWork: [],
        investigationMode: "TARGETED",
        inventoryTotal: null,
        inventoryExamined: 0,
        inventoryDenied: 0,
      },
    });
    expect(terminal.status).toBe("COMPLETE");
  });

  it("A25 incomplete production is not declared complete", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IN_PROGRESS" },
      qualification: reply({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }).qualification,
    });
    expect(terminal.status).toBe("OPEN");
  });

  it("A27 a technical suspension is not a success", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: true,
      production: { status: "IDLE" },
      qualification: unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"),
    });
    expect(terminal.status).toBe("SUSPENDED");
  });

  it("A28 a prepared contract still requires its own readiness", () => {
    const next = evaluateContractReadiness(
      withWork(createEmptyInvestigation("contrat Cursor"), {
        desiredOutcome: "draft inspectable",
        sufficiency: "SUFFICIENT",
        sources: [{ kind: "D4", ref: "brief", coverage: "CONSULTED" }],
        questions: [
          {
            id: "q-branche",
            text: "Quelle branche ?",
            status: "OPEN",
            importance: "DETERMINANT",
          },
        ],
      }),
    );
    expect(next.sufficiency).toBe("SUFFICIENT");
    expect(next.contractReady).toBe(false);
    expect(next.contractReadyBlockedReason).toMatch(/q-branche/);
  });

  it("A06 real remaining work continues without a new synthetic question", () => {
    const state = withWork(createEmptyInvestigation("dossier"), {
      sufficiency: "INSUFFICIENT",
      remainingWork: ["lire la seconde référence"],
    });
    expect(continueAfterTechnicalBoundary(state)).toBe(true);
    expect(
      semanticContinueWork(
        reply({ workDisposition: "CONTINUE", remainingWorkItems: [
          { id: "w1", text: "lire la seconde référence", status: "OPEN" },
        ] }).qualification,
        state,
        reply({ workDisposition: "CONTINUE" }),
      ),
    ).toBe(true);
  });
});
