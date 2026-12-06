/**
 * Lot A — cognitive conduct: technical boundaries, sufficiency, remaining work,
 * progress, and termination. Scenario ids A01–A33 are comments, not files.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cognitiveProgressFingerprint } from "@/domains/conversation/cognitive-conductor";
import {
  resolveCognitiveWorkTerminalStatus,
  restoreWorkAfterTechnicalFailure,
} from "@/domains/conversation/cognitive-conductor-terminal";
import { composeInvestigationPartialRestitution } from "@/domains/conversation/investigation-continuation";
import {
  createEmptyInvestigation,
  evaluateContractReadiness,
  investigationAdmitsContractPreparation,
  openCognitiveWorkAdmitsPreparation,
  resumeInvestigation,
  SYNTHETIC_TECHNICAL_QUESTION_ID,
  type InvestigationState,
} from "@/domains/conversation/investigation-state";
import {
  categorizeProviderError,
  composeTechnicalBoundaryReply,
  isTechnicalSegmentBoundaryCategory,
  type NoraGenerateResult,
} from "@/domains/conversation/nora-adapter";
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
    expect(continueAfterTechnicalBoundary(merged)).toBe("reevaluate");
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
    expect(continueAfterTechnicalBoundary(merged)).toBe("stop");
  });

  it("A07 does not continue a sufficient objective across a technical boundary", () => {
    const state = withWork(createEmptyInvestigation("réponse"), {
      sufficiency: "SUFFICIENT",
      remainingWork: ["précision secondaire"],
    });
    expect(continueAfterTechnicalBoundary(state)).toBe("stop");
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

  it("a sufficient answer that still needs the pilot is not a continuation", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: reply({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }).qualification,
      investigation: {
        sufficiency: "SUFFICIENT",
        questions: [
          { id: "rule", importance: "DETERMINANT", status: "OPEN" },
        ],
        remainingWork: [],
      },
    });
    expect(terminal.status).toBe("OPEN");
    expect(terminal.awaitPilot).toBe(true);
    expect(terminal.interruptCause).toBe("AWAIT_PILOT");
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
    expect(continueAfterTechnicalBoundary(resumed)).toBe("reevaluate");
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
    expect(continueAfterTechnicalBoundary(marked)).toBe("stop");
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
    expect(continueAfterTechnicalBoundary(state)).toBe("continue");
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

const priorQualified = (
  partial: Partial<NoraTurnQualification>,
): NoraTurnQualification =>
  ({
    schemaVersion: "ml4c-sem-qual-v1",
    status: "QUALIFIED",
    goal: "dossier",
    desiredOutcome: "réponse",
    intents: [],
    ...partial,
  }) as NoraTurnQualification;

describe("finalization of continuation, termination and admission", () => {
  it("F01 classifies a real max-turns error and checkpoints acquis without a synthetic qualification", () => {
    const err = new Error("Agent stopped: maximum turns exceeded");
    err.name = "MaxTurnsExceededError";
    const cat = categorizeProviderError(err);
    expect(cat.category).toBe("max_turns");
    expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(true);
    const built = composeTechnicalBoundaryReply([
      "Lectures effectuées :",
      "• Web · CONSULTED — article 278-0 bis",
    ]);
    expect(built.qualification.status).toBe("UNAVAILABLE");
    expect(built.qualification.workDisposition).toBeUndefined();
    expect(built.qualification.determiningQuestions ?? []).toEqual([]);
    expect(built.content).toContain("article 278-0 bis");
    expect(built.content).not.toMatch(/seg-boundary-remaining/);
  });

  it("F01b classifies a held restitution reserve as a boundary, not a new investigation", () => {
    const err = new Error("CAMPAIGN_ENVELOPE_EXHAUSTED: RESTITUTION_RESERVE_HELD");
    err.name = "ProviderEmissionRefusedError";
    const cat = categorizeProviderError(err);
    expect(cat.category).toBe("restitution_reserve");
    expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(true);
    const built = composeTechnicalBoundaryReply(["• Web · PARTIAL — page déjà lue"]);
    expect(built.qualification.status).toBe("UNAVAILABLE");
    expect(built.content).toContain("page déjà lue");
    expect(built.content).not.toMatch(/seg-boundary-remaining/);
  });

  it("F02 classifies invalid structured output as a boundary, not a business qualification", () => {
    const cat = categorizeProviderError(new Error("Invalid output type: schema validation failed"));
    expect(cat.category).toBe("PROVIDER_SCHEMA_OR_OUTPUT");
    expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(true);
    const built = composeTechnicalBoundaryReply([]);
    expect(built.qualification.status).toBe("UNAVAILABLE");
    expect(built.qualification.goal ?? "").toBe("");
    const withExcerpt = composeTechnicalBoundaryReply(
      ["Lectures effectuées :", "• Document · CONSULTED — Règles"],
      ["Règles : une urgence est prise en charge le jour même."],
    );
    expect(withExcerpt.content).toContain("une urgence est prise en charge le jour même");
    expect(withExcerpt.qualification.status).toBe("UNAVAILABLE");
  });

  it("F03 an abort is not a boundary qualification and does not replay a completed effect", () => {
    const cat = categorizeProviderError(new Error("The operation was aborted"));
    expect(cat.category).toBe("PROVIDER_INTERRUPTED");
    expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(false);
    expect(
      restoreWorkAfterTechnicalFailure({
        status: "OPEN",
        interruptCause: "CONTINUE",
        createdThisTurn: false,
      }).status,
    ).toBe("OPEN");
    expect(
      restoreWorkAfterTechnicalFailure({
        status: null,
        interruptCause: null,
        createdThisTurn: true,
      }).status,
    ).toBe("SUSPENDED");
    expect(
      restoreWorkAfterTechnicalFailure({
        status: "OPEN",
        interruptCause: null,
        createdThisTurn: false,
      }).interruptCause,
    ).toBe("PROCESS_OR_LEASE_INTERRUPT");
    expect(
      restoreWorkAfterTechnicalFailure({
        status: "OPEN",
        interruptCause: "AWAIT_PILOT",
        createdThisTurn: false,
      }).interruptCause,
    ).toBe("AWAIT_PILOT");
  });

  it("F04 a first boundary with acquis and no qualification asks for one reevaluation", () => {
    const state = withWork(createEmptyInvestigation("régime applicable"), {
      sufficiency: "UNKNOWN",
      sources: [{ kind: "WEB", ref: "https://example.test/loi", coverage: "CONSULTED" }],
    });
    expect(continueAfterTechnicalBoundary(state, null)).toBe("reevaluate");
    expect(continueAfterTechnicalBoundary(state, unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"))).toBe(
      "reevaluate",
    );
  });

  it("F05 a still applicable CONTINUE qualification keeps autonomous work", () => {
    const state = withWork(createEmptyInvestigation("dossier"), {
      sufficiency: "INSUFFICIENT",
      remainingWork: ["ouvrir la seconde source"],
    });
    expect(
      continueAfterTechnicalBoundary(
        state,
        priorQualified({
          goal: "dossier",
          workDisposition: "CONTINUE",
          investigationSufficiency: "INSUFFICIENT",
        }),
        { boundToThisWork: true, workId: "cgw_dossier" },
      ),
    ).toBe("continue");
  });

  it("F06 an applicable AWAIT_PILOT qualification does not continue", () => {
    const state = withWork(createEmptyInvestigation("arbitrage"), {
      sufficiency: "INSUFFICIENT",
      remainingWork: ["attendre le choix"],
      questions: [
        { id: "q1", text: "Quelle option ?", status: "OPEN", importance: "DETERMINANT" },
      ],
    });
    expect(
      continueAfterTechnicalBoundary(
        state,
        priorQualified({
          goal: "arbitrage",
          status: "NEEDS_CLARIFICATION",
          workDisposition: "AWAIT_PILOT",
        }),
        { boundToThisWork: true, workId: "cgw_arbitrage" },
      ),
    ).toBe("hold");
  });

  it("F07 an applicable SUSPEND qualification stays a suspension", () => {
    const state = withWork(createEmptyInvestigation("dossier"), {
      sufficiency: "UNKNOWN",
      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
    });
    expect(
      continueAfterTechnicalBoundary(
        state,
        priorQualified({
          goal: "dossier",
          workDisposition: "SUSPEND",
        }),
        { boundToThisWork: true, workId: "cgw_dossier" },
      ),
    ).toBe("hold");
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: priorQualified({ workDisposition: "SUSPEND" }),
    });
    expect(terminal.status).toBe("SUSPENDED");
    expect(terminal.awaitPilot).toBe(false);
    expect(terminal.interruptCause).toBe("SUSPEND");
  });

  it("F08 a qualification from another objective is not reused", () => {
    const state = withWork(createEmptyInvestigation("régime TVA"), {
      sufficiency: "INSUFFICIENT",
      remainingWork: ["poursuivre"],
      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
    });
    expect(
      continueAfterTechnicalBoundary(state, priorQualified({
        goal: "autre chantier complètement différent",
        workDisposition: "CONTINUE",
        investigationSufficiency: "INSUFFICIENT",
      })),
    ).toBe("reevaluate");
  });

  it("F09 a sufficient result is restituted instead of a bare technical notice", () => {
    const text = composeInvestigationPartialRestitution({
      state: withWork(createEmptyInvestigation("régime"), {
        sufficiency: "SUFFICIENT",
        desiredOutcome: "réponse",
        conclusions: ["Le taux réduit s'applique aux travaux de rénovation énergétique."],
        sources: [{ kind: "WEB", ref: "https://example.test/loi", coverage: "CONSULTED" }],
      }),
      suspendReason: "TECHNICAL_SEGMENT_BOUNDARY",
    });
    expect(text).toContain("Résultat établi");
    expect(text).toContain("taux réduit");
    expect(text.startsWith("Limite technique de génération atteinte")).toBe(false);
  });

  it("F10 COMPLETE plus INSUFFICIENT does not finish the work", () => {
    for (const mode of ["TARGETED", "OPEN"] as const) {
      const terminal = resolveCognitiveWorkTerminalStatus({
        suspended: false,
        production: { status: "IDLE" },
        qualification: priorQualified({
          workDisposition: "COMPLETE",
          investigationSufficiency: "INSUFFICIENT",
        }),
        investigation: {
          sufficiency: "INSUFFICIENT",
          questions: [],
          remainingWork: [],
          investigationMode: mode,
          inventoryTotal: null,
          inventoryExamined: 0,
          inventoryDenied: 0,
        },
      });
      expect(terminal.status).toBe("OPEN");
      expect(terminal.awaitPilot).toBe(false);
    }
  });

  it("R01 a sufficient COMPLETE result finishes despite leftover remaining work", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: priorQualified({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }),
      investigation: {
        sufficiency: "SUFFICIENT",
        remainingWork: ["vérifier encore un passage déjà couvert par la synthèse"],
        questions: [],
        investigationMode: "TARGETED",
        inventoryTotal: null,
        inventoryExamined: 0,
        inventoryDenied: 0,
      },
    });
    expect(terminal.status).toBe("COMPLETE");
    expect(terminal.awaitPilot).toBe(false);
  });

  it("R01 a structured necessary item stays open without a relaunch", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: priorQualified({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
        remainingWorkItems: [
          { id: "w-nec", text: "contrôler la source encore nécessaire", status: "OPEN" },
        ],
      }),
      investigation: {
        sufficiency: "SUFFICIENT",
        remainingWork: ["contrôler la source encore nécessaire"],
        questions: [],
        investigationMode: "TARGETED",
        inventoryTotal: null,
        inventoryExamined: 0,
        inventoryDenied: 0,
      },
    });
    expect(terminal.status).toBe("OPEN");
    expect(terminal.awaitPilot).toBe(false);
  });

  it("R01 facultative remaining work does not block a satisfied objective", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: priorQualified({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
        determiningQuestions: [
          { id: "q-opt", text: "Piste voisine", status: "OPEN", importance: "OPTIONAL" },
        ],
        remainingWorkItems: [{ id: "q-opt", text: "Piste voisine", status: "OPEN" }],
      }),
      investigation: {
        sufficiency: "SUFFICIENT",
        remainingWork: ["Piste voisine"],
        questions: [
          { id: "q-opt", text: "Piste voisine", status: "OPEN", importance: "OPTIONAL" },
        ],
        investigationMode: "TARGETED",
        inventoryTotal: null,
        inventoryExamined: 0,
        inventoryDenied: 0,
      },
    });
    expect(terminal.status).toBe("COMPLETE");
  });

  it("R01 resolved remaining work can finish", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: priorQualified({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
        remainingWorkItems: [
          { id: "w-done", text: "source déjà traitée", status: "RESOLVED" },
        ],
      }),
      investigation: {
        sufficiency: "SUFFICIENT",
        remainingWork: [],
        questions: [],
        investigationMode: "TARGETED",
        inventoryTotal: null,
        inventoryExamined: 0,
        inventoryDenied: 0,
      },
    });
    expect(terminal.status).toBe("COMPLETE");
  });

  it("F12 a secondary open question does not block a sufficient targeted result", () => {
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "IDLE" },
      qualification: priorQualified({
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }),
      investigation: {
        sufficiency: "SUFFICIENT",
        remainingWork: [],
        questions: [
          { id: "q2", text: "Point voisin", status: "OPEN", importance: "USEFUL" },
        ],
        investigationMode: "TARGETED",
        inventoryTotal: null,
        inventoryExamined: 0,
        inventoryDenied: 0,
      },
    });
    expect(terminal.status).toBe("COMPLETE");
  });

  it("F13 an incomplete exhaustive perimeter is not presented as exhaustive", () => {
    const base = {
      questions: [],
      remainingWork: [],
      investigationMode: "EXHAUSTIVE" as const,
      inventoryTotal: 4,
      inventoryExamined: 1,
      inventoryDenied: 0,
    };
    expect(
      resolveCognitiveWorkTerminalStatus({
        suspended: false,
        production: { status: "IDLE" },
        qualification: priorQualified({ workDisposition: "COMPLETE", investigationSufficiency: "INSUFFICIENT" }),
        investigation: { ...base, sufficiency: "INSUFFICIENT" },
      }).status,
    ).toBe("OPEN");
    expect(
      resolveCognitiveWorkTerminalStatus({
        suspended: false,
        production: { status: "IDLE" },
        qualification: priorQualified({ workDisposition: "COMPLETE", investigationSufficiency: "SUFFICIENT" }),
        investigation: { ...base, sufficiency: "SUFFICIENT" },
      }).status,
    ).toBe("OPEN");
  });

  it("F14 delivering text does not finish an incomplete production", () => {
    for (const status of ["IN_PROGRESS", "PARTIAL", "FAILED"] as const) {
      const terminal = resolveCognitiveWorkTerminalStatus({
        suspended: false,
        production: { status },
        qualification: priorQualified({
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
        }),
      });
      expect(terminal.status).not.toBe("COMPLETE");
    }
  });

  it("F16 repeated denials and a rewritten todo do not reset the progress fingerprint", () => {
    const base = withWork(createEmptyInvestigation("veille"), {
      sources: [{ kind: "WEB", ref: "https://example.test/a", coverage: "DENIED" }],
      remainingWork: ["ouvrir une source"],
    });
    const again = withWork(base, {
      sources: [
        ...base.sources,
        { kind: "WEB", ref: "https://example.test/b", coverage: "DENIED" },
      ],
      remainingWork: ["ouvrir une autre source, formulation différente"],
    });
    expect(cognitiveProgressFingerprint(again)).toBe(cognitiveProgressFingerprint(base));
  });

  it("F17 a contained restatement collapses inside one state; a different sentence does not", () => {
    const base = "Le taux réduit s'applique aux travaux de rénovation énergétique des logements.";
    const longer = `${base} Cette précision reprend la même conclusion.`;
    const pair = withWork(createEmptyInvestigation("lecture"), {
      conclusions: [base, longer],
    });
    const only = withWork(createEmptyInvestigation("lecture"), { conclusions: [longer] });
    const other = withWork(createEmptyInvestigation("lecture"), {
      conclusions: ["Le taux normal demeure applicable aux travaux de construction neuve des logements."],
    });
    expect(cognitiveProgressFingerprint(pair)).toBe(cognitiveProgressFingerprint(only));
    expect(cognitiveProgressFingerprint(other)).not.toBe(cognitiveProgressFingerprint(only));
  });

  it("F18 a resolved question and a new contradiction are useful progress", () => {
    const open = withWork(createEmptyInvestigation("lecture"), {
      questions: [
        { id: "q1", text: "Quel taux ?", status: "OPEN", importance: "DETERMINANT" },
      ],
    });
    const resolved = withWork(open, {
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
    const contradicted = withWork(resolved, {
      contradictions: [{ a: "notice", b: "article", detail: "dates différentes" }],
    });
    expect(cognitiveProgressFingerprint(resolved)).not.toBe(cognitiveProgressFingerprint(open));
    expect(cognitiveProgressFingerprint(contradicted)).not.toBe(
      cognitiveProgressFingerprint(resolved),
    );
  });

  it("F19 readiness and sufficiency stay separate at the shared admission gate", () => {
    const ready = {
      contractReady: true,
      contractReadyBlockedReason: null,
    };
    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "SUFFICIENT" }).ok).toBe(true);
    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "UNKNOWN" }).ok).toBe(true);
    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "INSUFFICIENT" }).ok).toBe(false);
    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "BUDGET_EXHAUSTED" }).ok).toBe(false);
    expect(
      investigationAdmitsContractPreparation({ ...ready, sufficiency: "BLOCKED_BY_UNKNOWN_RESTRICTION" }).ok,
    ).toBe(false);
    expect(
      investigationAdmitsContractPreparation({
        sufficiency: "SUFFICIENT",
        contractReady: false,
        contractReadyBlockedReason: "question ouverte",
      }).ok,
    ).toBe(false);
    expect(
      investigationAdmitsContractPreparation({
        sufficiency: "UNKNOWN",
        contractReady: false,
        contractReadyBlockedReason: null,
      }).ok,
    ).toBe(false);
  });

  it("F20 a normalized sufficiency cannot hide an exhausted budget flag", () => {
    const evaluated = evaluateContractReadiness(
      withWork(createEmptyInvestigation("mission"), {
        desiredOutcome: "draft",
        sufficiency: "BUDGET_EXHAUSTED",
        sources: [{ kind: "D4", ref: "brief", coverage: "CONSULTED" }],
      }),
    );
    expect(evaluated.sufficiency).toBe("BUDGET_EXHAUSTED");
    expect(investigationAdmitsContractPreparation(evaluated).ok).toBe(false);
  });

  it("F21 an OPEN work still running is not an admission", () => {
    expect(openCognitiveWorkAdmitsPreparation("COMPLETE", null).ok).toBe(true);
    expect(openCognitiveWorkAdmitsPreparation("OPEN", "AWAIT_PILOT").ok).toBe(true);
    expect(openCognitiveWorkAdmitsPreparation("OPEN", null).ok).toBe(false);
    expect(openCognitiveWorkAdmitsPreparation("OPEN", "CAUSE_INCONNUE").ok).toBe(false);
    expect(openCognitiveWorkAdmitsPreparation("OPEN", "CONTINUE").ok).toBe(false);
    expect(openCognitiveWorkAdmitsPreparation("OPEN", "TECHNICAL_SEGMENT_BOUNDARY").ok).toBe(false);
    expect(openCognitiveWorkAdmitsPreparation("OPEN", "SUSPEND").ok).toBe(false);
    expect(openCognitiveWorkAdmitsPreparation("SUSPENDED", "SUSPEND").ok).toBe(false);
    expect(openCognitiveWorkAdmitsPreparation("RUNNING", null).ok).toBe(false);
  });

  it("R03 a negated objective is not the same qualification by text inclusion", () => {
    const state = withWork(createEmptyInvestigation("Ne pas préparer le mandat"), {
      sufficiency: "INSUFFICIENT",
      remainingWork: ["poursuivre"],
      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
    });
    expect(
      continueAfterTechnicalBoundary(state, priorQualified({
        goal: "Préparer le mandat",
        workDisposition: "CONTINUE",
        investigationSufficiency: "INSUFFICIENT",
      })),
    ).toBe("reevaluate");
  });

  it("R03 the same work keeps its qualification across a reformulation", () => {
    const state = withWork(createEmptyInvestigation("Préparer le mandat de réalisation du projet"), {
      cognitiveWorkId: "cgw_mandat",
      cognitiveRevision: 3,
      sufficiency: "INSUFFICIENT",
      remainingWork: ["relire le périmètre"],
    });
    expect(
      continueAfterTechnicalBoundary(
        state,
        priorQualified({
          goal: "Préparer le mandat",
          workDisposition: "CONTINUE",
          investigationSufficiency: "INSUFFICIENT",
          cognitiveWorkRelation: "CONTINUE",
          proposedCognitiveWorkId: "cgw_mandat",
        }),
        { workId: "cgw_mandat", sourceRevision: 3 },
      ),
    ).toBe("continue");
  });

  it("R03 another work or an incompatible revision is not reused", () => {
    const state = withWork(createEmptyInvestigation("régime TVA"), {
      cognitiveWorkId: "cgw_tva",
      cognitiveRevision: 4,
      sufficiency: "INSUFFICIENT",
      remainingWork: ["poursuivre"],
      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
    });
    expect(
      continueAfterTechnicalBoundary(state, priorQualified({
        goal: "régime TVA",
        workDisposition: "CONTINUE",
        proposedCognitiveWorkId: "cgw_autre",
        cognitiveWorkRelation: "CONTINUE",
      })),
    ).toBe("reevaluate");
    expect(
      continueAfterTechnicalBoundary(
        state,
        priorQualified({
          goal: "",
          workDisposition: "CONTINUE",
          cognitiveWorkRelation: "MATERIAL_CHANGE",
        }),
        { boundToThisWork: true, workId: "cgw_tva" },
      ),
    ).toBe("reevaluate");
    expect(
      continueAfterTechnicalBoundary(
        state,
        priorQualified({
          workDisposition: "CONTINUE",
          cognitiveWorkRelation: "CONTINUE",
          proposedCognitiveWorkId: "cgw_tva",
        }),
        { workId: "cgw_tva", sourceRevision: 1 },
      ),
    ).toBe("reevaluate");
  });

  it("R03 a persisted human wait survives the next local invocation", () => {
    const state = withWork(createEmptyInvestigation("arbitrage"), {
      cognitiveWorkId: "cgw_attente",
      sufficiency: "INSUFFICIENT",
      remainingWork: ["attendre le choix"],
      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
    });
    expect(
      continueAfterTechnicalBoundary(state, null, {
        workId: "cgw_attente",
        persistedInterrupt: "AWAIT_PILOT",
      }),
    ).toBe("hold");
    expect(
      continueAfterTechnicalBoundary(state, null, {
        workId: "cgw_attente",
        persistedInterrupt: "AWAIT_PILOT",
        interruptLiftedByPilot: true,
      }),
    ).toBe("continue");
  });

  it("F19 execution admission does not reuse the cognitive wait, and the historical READY writer still does", () => {
    const root = new URL("../../src/domains/execution/", import.meta.url);
    const mandate = readFileSync(new URL("mandate-applicability.ts", root), "utf8");
    expect(mandate).not.toContain("openCognitiveWorkAdmitsPreparation");
    expect(mandate).not.toContain("evaluateGlobalResourceEnvelope");
    const ready = readFileSync(new URL("technical-contract-server-ready.ts", root), "utf8");
    expect(ready).toContain("openCognitiveWorkAdmitsPreparation");
    expect(ready).toContain("evaluateGlobalResourceEnvelope");
  });
});
