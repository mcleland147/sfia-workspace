import { describe, expect, it } from "vitest";
import { admissibleRecordDecisionStatement } from "@/domains/pilotage/conversation-authority";
import { planIntegratedEffectWave } from "@/domains/conversation/qualified-effect-conduction";
import { semanticWantsCursorContractPrepare } from "@/domains/conversation/nora-contract-bridge";
import {
  documentaryMaterializeIntents,
  effectIntents,
  extractPilotageBinding,
  listPilotageEffectBindings,
  projectStudioEffects,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import { applicativeFactsForNora, pilotFacingApplicativeFacts } from "@/domains/conversation/mission-continuity";
import {
  createToolSourceJournal,
  partitionTurnSources,
  recordToolSource,
} from "@/domains/conversation/tool-source-journal";

function envelope(intents: unknown[]) {
  return {
    schemaVersion: "ml4c-sem-qual-v1",
    status: "QUALIFIED",
    goal: "arbitrage",
    intents,
    clarifications: [],
    replyDraft: "Je retiens ces choix.",
  };
}

const intent = (partial: Record<string, unknown>) => ({
  summary: "acte",
  constraints: [],
  dependsOn: [],
  sourceEvidence: [],
  parameters: {},
  ...partial,
});

describe("human decision formalization", () => {
  it("keeps an independent knowledge intent when one governance intent has no operation", () => {
    const parsed = validateNoraTurnQualification(
      envelope([
        intent({
          id: "decision-validation-dsi",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
        }),
        intent({
          id: "acquis-delais",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          parameters: {
            knowledgeKind: "ACQUIS",
            knowledgeStatement: "Les délais de validation des achats courants restent à simplifier.",
            epistemic: "hypothesized",
          },
        }),
      ]),
    );
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.value.intentAdmissionRefusals?.map((row) => row.intentId)).toEqual([
      "decision-validation-dsi",
    ]);
    expect(effectIntents(parsed.value).map((row) => row.id)).toEqual(["acquis-delais"]);
    expect(listPilotageEffectBindings(parsed.value)).toHaveLength(0);
  });

  it("blocks a knowledge intent that depends on the refused governance intent", () => {
    const plan = planIntegratedEffectWave({
      pendingIds: ["acquis-delais"],
      orderedIds: ["acquis-delais"],
      dependsOn: new Map([["acquis-delais", ["decision-validation-dsi"]]]),
      outcomes: new Map([["decision-validation-dsi", "REFUSED"]]),
      integratedIds: new Set(["acquis-delais"]),
    });
    expect(plan.ready).toEqual([]);
    expect(plan.blocked[0]?.id).toBe("acquis-delais");
    expect(plan.blocked[0]?.reason).toMatch(/REFUSED/);
  });

  it("still rejects a structurally invalid envelope", () => {
    const duplicate = validateNoraTurnQualification(
      envelope([
        intent({ id: "same", capabilityId: "d4.record_knowledge", mode: "EXPLAIN" }),
        intent({ id: "same", capabilityId: "d4.record_knowledge", mode: "EXPLAIN" }),
      ]),
    );
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) expect(duplicate.reason).toBe("DUPLICATE_INTENT_ID");

    const cycle = validateNoraTurnQualification(
      envelope([
        intent({
          id: "a",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          dependsOn: ["b"],
        }),
        intent({
          id: "b",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          dependsOn: ["a"],
        }),
      ]),
    );
    expect(cycle.ok).toBe(false);
    if (!cycle.ok) expect(cycle.reason).toBe("DEPENDENCY_CYCLE");

    const mismatch = validateNoraTurnQualification(
      envelope([
        intent({
          id: "memory",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          parameters: { pilotageOperation: "RECORD_DECISION" },
        }),
      ]),
    );
    expect(mismatch.ok).toBe(false);
    if (!mismatch.ok) expect(mismatch.reason).toMatch(/CAPABILITY_MISMATCH/);
  });

  it("admits several RECORD_DECISION intents and a transition without inventing an operation", () => {
    const parsed = validateNoraTurnQualification(
      envelope([
        intent({
          id: "dsi",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          parameters: {
            pilotageOperation: "RECORD_DECISION",
            statement: "Tout achat informatique requiert une validation DSI, quel que soit le montant.",
          },
        }),
        intent({
          id: "auto",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          parameters: {
            pilotageOperation: "RECORD_DECISION",
            statement: "Un demandeur ne peut pas approuver sa propre demande.",
          },
        }),
        intent({
          id: "transition",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          parameters: {
            pilotageOperation: "TRANSITION_CYCLE",
            cycleType: "CADRAGE",
            toCycleType: "CONCEPTION_FONCTIONNELLE",
          },
        }),
      ]),
    );
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.value.intentAdmissionRefusals ?? []).toHaveLength(0);
    const bindings = listPilotageEffectBindings(parsed.value);
    expect(bindings).toHaveLength(3);
    expect(bindings.every((row) => !("ambiguous" in row))).toBe(true);
    const transition = extractPilotageBinding(parsed.value, { operation: "TRANSITION_CYCLE" });
    expect(transition && !("ambiguous" in transition) && transition.operation).toBe(
      "TRANSITION_CYCLE",
    );
  });

  it("requires a bounded decision statement and ignores the raw message", () => {
    expect(admissibleRecordDecisionStatement(undefined).ok).toBe(false);
    expect(admissibleRecordDecisionStatement("trop court").ok).toBe(false);
    const accepted = admissibleRecordDecisionStatement(
      "  Tout achat informatique requiert une validation DSI.  ",
    );
    expect(accepted.ok).toBe(true);
    if (accepted.ok) {
      expect(accepted.statement).toBe(
        "Tout achat informatique requiert une validation DSI.",
      );
    }
  });

  it("does not present inherited sources as readings of the current turn", () => {
    const journal = createToolSourceJournal({
      initialSources: [
        {
          kind: "WEB",
          ref: "https://your.yale.edu/policies-procedures/3201-pr01-purchase-order-process",
          title: "Yale",
          coverage: "PARTIAL",
        },
      ],
    });
    recordToolSource(journal, {
      kind: "D4",
      ref: "doc-regles",
      title: "Règles de validation",
      coverage: "CONSULTED",
    });
    const parts = partitionTurnSources(journal);
    expect(parts.consulted.map((source) => source.ref)).toEqual(["doc-regles"]);
    expect(parts.inheritedUnread.map((source) => source.kind)).toEqual(["WEB"]);
    expect(parts.discovered).toHaveLength(0);
    const versioned = createToolSourceJournal({
      initialSources: [
        { kind: "GIT", ref: "git-file:repo:a.txt@main", versionOrSha: "commit-a", coverage: "PARTIAL" },
      ],
    });
    recordToolSource(versioned, {
      kind: "GIT",
      ref: "git-file:repo:a.txt@main",
      versionOrSha: "commit-b",
      coverage: "PARTIAL",
    });
    const split = partitionTurnSources(versioned);
    expect(split.consulted.map((source) => source.versionOrSha)).toEqual(["commit-b"]);
    expect(split.inheritedUnread.map((source) => source.versionOrSha)).toEqual(["commit-a"]);
  });

  it("blocks a dependent document and a transitive publication, and keeps an independent acquis", () => {
    const parsed = validateNoraTurnQualification(
      envelope([
        intent({
          id: "decision-incomplete",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
        }),
        intent({
          id: "acquis-libre",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          parameters: {
            knowledgeKind: "ACQUIS",
            knowledgeStatement: "Les achats courants restent à simplifier dans une version ultérieure.",
          },
        }),
        intent({
          id: "note-dependante",
          capabilityId: "d4.create_document",
          mode: "PREPARE",
          dependsOn: ["decision-incomplete"],
          parameters: { documentHint: "Note des règles retenues" },
        }),
        intent({
          id: "publication-dependante",
          capabilityId: "d7.prepare_publication",
          mode: "REQUEST_EFFECT",
          dependsOn: ["note-dependante"],
          parameters: { publicationPath: "docs/regles.md" },
        }),
        intent({
          id: "contrat-dependant",
          capabilityId: "d7.prepare_cursor_contract",
          mode: "PREPARE",
          dependsOn: ["decision-incomplete"],
        }),
        intent({
          id: "publication-libre",
          capabilityId: "d7.prepare_publication",
          mode: "REQUEST_EFFECT",
          parameters: { publicationPath: "docs/independant.md" },
        }),
      ]),
    );
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const refused = new Set((parsed.value.intentAdmissionRefusals ?? []).map((row) => row.intentId));
    expect(refused.has("decision-incomplete")).toBe(true);
    expect(refused.has("note-dependante")).toBe(true);
    expect(refused.has("publication-dependante")).toBe(true);
    expect(refused.has("contrat-dependant")).toBe(true);
    expect(refused.has("acquis-libre")).toBe(false);
    expect(refused.has("publication-libre")).toBe(false);
    expect(effectIntents(parsed.value).map((row) => row.id).sort()).toEqual([
      "acquis-libre",
      "publication-libre",
    ]);
    expect(documentaryMaterializeIntents(parsed.value)).toHaveLength(0);
    const projected = projectStudioEffects(parsed.value);
    expect(projected.documentAct.kind).toBe("NONE");
    expect(projected.publication.wantsPublish).toBe(true);
    expect(projected.publication.path).toBe("docs/independant.md");
    expect(semanticWantsCursorContractPrepare(parsed.value)).toBe(false);
  });

  it("admits a precise Pilot decision longer than the former 500-character bound", () => {
    const statement =
      "Pour le pilote, avant chaque intervention, la configuration des commutateurs existants sera sauvegardée et les anciens équipements resteront disponibles. En cas d’échec des tests de connectivité ou d’anomalie critique, le responsable infrastructure décidera du retour arrière, qui consistera à réinstaller les équipements précédents, restaurer leur configuration et vérifier le rétablissement du service. À Lyon, le déclenchement devra être anticipé afin de respecter la limite maximale de 20 minutes d’interruption.";
    expect(statement.length).toBeGreaterThan(500);
    const admitted = admissibleRecordDecisionStatement(statement);
    expect(admitted.ok).toBe(true);
    if (admitted.ok) expect(admitted.statement.length).toBe(statement.length);
  });

  it("refuses a decision statement that would be silently truncated", () => {
    const tooLong = admissibleRecordDecisionStatement(`${"condition ".repeat(220)}finale`);
    expect(tooLong.ok).toBe(false);
    if (!tooLong.ok) expect(tooLong.reason).toBe("RECORD_DECISION_STATEMENT_UNBOUNDED");
  });

  it("returns a refused governance intent beside a recorded decision", () => {
    const text = applicativeFactsForNora({
      pilotage: [
        {
          attempted: false,
          operation: "RECORD_DECISION",
          status: "NOT_EXECUTED",
          reasonCode: "PILOTAGE_OPERATION_REQUIRED",
          reason: "PILOTAGE_OPERATION_REQUIRED:decision-validation-dsi",
        },
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          decisionId: "dec_ok",
        },
      ],
    });
    expect(text).toContain("status=NOT_EXECUTED");
    expect(text).toContain("decisionId=dec_ok");
    expect(text).toContain("reasonCode=PILOTAGE_OPERATION_REQUIRED");
    const presented = pilotFacingApplicativeFacts({
      pilotage: [
        {
          attempted: false,
          operation: "RECORD_DECISION",
          status: "NOT_EXECUTED",
          reasonCode: "PILOTAGE_OPERATION_REQUIRED",
          reason: "PILOTAGE_OPERATION_REQUIRED:decision-validation-dsi",
        },
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          decisionId: "dec_ok",
        },
      ],
    });
    expect(presented).toContain("décision : non exécuté");
    expect(presented).toContain("décision : enregistré");
    expect(presented).not.toContain("PILOTAGE_OPERATION_REQUIRED");
    expect(presented).not.toContain("dec_ok");
    expect(text).not.toMatch(/bien été enregistrée|Je prépare/);
  });
});
