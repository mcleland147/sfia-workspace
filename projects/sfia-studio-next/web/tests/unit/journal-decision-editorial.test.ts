import { describe, expect, it } from "vitest";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import {
  HISTORICAL_DECISION_TITLE,
  composeDecisionChoiceText,
  composeDecisionDisplaySummary,
  composeDecisionDisplayTitle,
  composeDecisionEditorialDocument,
  EDITORIAL_NOT_ESTABLISHED,
  editorialPersistenceNote,
  editorialSituationNote,
  decisionExplanationBody,
  decisionKindDisplayLabel,
  decisionPresentation,
  executionDecisionDisplayTitle,
  linkExecutionContract,
  decisionListMetaLabel,
  decisionScopeDisplayLabel,
  parseDecisionEditorial,
  qualifyDecisionEditorial,
} from "@/domains/knowledge/journal-editorial";

const CAMPUSNOVA_STATEMENT =
  "Pour le fonctionnement cible des trois centres pilotes, une réservation ne sera considérée comme confirmée que lorsque les ressources indispensables auront été vérifiées, que l’engagement sera enregistré dans le planning de référence et que son statut aura été communiqué clairement au demandeur. Un accord oral, un e-mail ou un accord de principe ne suffira pas, à lui seul, à constituer une réservation confirmée.";

describe("Journal decision editorial (D6 display-only)", () => {
  it("does not announce success when the owner did not store the explanation", () => {
    expect(editorialPersistenceNote("AVAILABLE")).toBeNull();
    expect(editorialPersistenceNote("SKIPPED")).toMatch(/n'a pas été conservée/);
    expect(editorialPersistenceNote("FAILED")).toMatch(/n'a pas été conservée/);
    expect(editorialPersistenceNote("CONFLICT")).toMatch(/n'a pas été conservée/);
  });

  it("distinguishes a missing presentation from a failed write", () => {
    expect(
      editorialSituationNote({ hasUsablePresentation: false, outcome: "ABSENT" }),
    ).toBe(EDITORIAL_NOT_ESTABLISHED);
    expect(
      editorialSituationNote({ hasUsablePresentation: false, outcome: "UNUSABLE" }),
    ).toBe(EDITORIAL_NOT_ESTABLISHED);
    expect(
      editorialSituationNote({ hasUsablePresentation: true, outcome: "PARTIAL" }),
    ).toBeNull();
    expect(
      editorialSituationNote({
        hasUsablePresentation: true,
        outcome: "USABLE",
        writeStatus: "FAILED",
      }),
    ).toMatch(/n'a pas été conservée/);
  });

  it("records an absent presentation on a typed decision without rejecting it", () => {
    const validated = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Retenir",
      replyDraft: "Je retiens.",
      intents: [
        {
          id: "retain",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary: "Retenir la trajectoire.",
          parameters: { pilotageOperation: "RETAIN_TRAJECTORY", objectRef: "trj_1" },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    expect(validated.value.editorialProduction).toEqual([
      { intentId: "retain", outcome: "ABSENT", droppedFields: [] },
    ]);
    expect(validated.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
  });

  it("marks a wholly unusable presentation and keeps a partial one", () => {
    const unusable = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Retenir",
      replyDraft: "Je retiens.",
      intents: [
        {
          id: "retain",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary: "Retenir la trajectoire.",
          parameters: {
            pilotageOperation: "RETAIN_TRAJECTORY",
            objectRef: "trj_1",
            decisionPresentation: { title: "", expressedMotivation: "   " },
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(unusable.ok).toBe(true);
    if (!unusable.ok) return;
    expect(unusable.value.editorialProduction?.[0]?.outcome).toBe("UNUSABLE");
    expect(unusable.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();

    const partial = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Décider",
      replyDraft: "C'est décidé.",
      intents: [
        {
          id: "record",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          summary: "Enregistrer.",
          parameters: {
            pilotageOperation: "RECORD_DECISION",
            statement: "Le suppléant peut valider.",
            decisionPresentation: {
              title: "x".repeat(90),
              expressedMotivation: "Éviter le blocage pendant les absences.",
            },
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(partial.ok).toBe(true);
    if (!partial.ok) return;
    expect(partial.value.editorialProduction?.[0]?.outcome).toBe("PARTIAL");
    expect(partial.value.editorialProduction?.[0]?.droppedFields).toEqual(["title"]);
    expect(partial.value.intents[0]?.parameters.decisionPresentation?.expressedMotivation).toMatch(
      /absences/,
    );
  });

  it("keeps a motivation when the presentation has no title", () => {
    const validated = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Retenir",
      replyDraft: "Je retiens.",
      intents: [
        {
          id: "retain",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary: "Retenir la trajectoire.",
          parameters: {
            pilotageOperation: "RETAIN_TRAJECTORY",
            objectRef: "trj_1",
            decisionPresentation: {
              expressedMotivation: "Le Pilote veut une visibilité jusqu'au bilan.",
              title: "x".repeat(90),
            },
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    const presentation = validated.value.intents[0]?.parameters.decisionPresentation;
    expect(presentation?.title).toBeUndefined();
    expect(presentation?.expressedMotivation).toBe(
      "Le Pilote veut une visibilité jusqu'au bilan.",
    );
  });

  it("does not cut the official statement into a title", () => {
    expect(composeDecisionDisplayTitle({ statement: CAMPUSNOVA_STATEMENT })).toBe(
      HISTORICAL_DECISION_TITLE,
    );
    expect(composeDecisionDisplayTitle({ statement: CAMPUSNOVA_STATEMENT })).not.toContain(
      "réservation ne sera",
    );
  });

  it("uses a Nora title and keeps a short legacy label only when no editorial title exists", () => {
    expect(
      composeDecisionDisplayTitle({
        statement: CAMPUSNOVA_STATEMENT,
        objectRef: "Organisation du Journal",
        editorialTitle: "Périmètre MVP — Transferts intersites",
      }),
    ).toBe("Périmètre MVP — Transferts intersites");
    expect(
      composeDecisionDisplayTitle({
        statement: CAMPUSNOVA_STATEMENT,
        objectRef: "Organisation du Journal",
      }),
    ).toBe("Organisation du Journal");
    expect(
      composeDecisionDisplayTitle({
        statement: CAMPUSNOVA_STATEMENT,
        objectRef: "trj_123",
      }),
    ).toBe(HISTORICAL_DECISION_TITLE);
    expect(
      composeDecisionDisplayTitle({
        statement: "Ouvrir maintenant le cycle de conception fonctionnelle.",
        objectRef: "CONCEPTION_FONCTIONNELLE",
      }),
    ).toBe(HISTORICAL_DECISION_TITLE);
    expect(
      composeDecisionDisplayTitle({
        statement: "Je mandate l'exécution Cursor du contrat inspecté",
        objectRef: "efx_f0794e2e-6c6b-45eb-b894-858eef5239da",
      }),
    ).toBe(HISTORICAL_DECISION_TITLE);
    expect(executionDecisionDisplayTitle({
      kind: "CURSOR_EXECUTION_MANDATE",
      contractTitle: "Traitement des refus d'approbation",
    })).toBe("Autorisation de réalisation — Traitement des refus d'approbation");
    expect(executionDecisionDisplayTitle({
      kind: "CURSOR_EXECUTION_REFUSAL",
      contractTitle: "Traitement des refus d'approbation",
    })).toBe("Refus de réalisation — Traitement des refus d'approbation");
    expect(decisionKindDisplayLabel("CURSOR_EXECUTION_MANDATE")).toBe("Autorisation de réalisation");
    const consumed = decisionPresentation({
      kind: "CURSOR_EXECUTION_MANDATE",
      state: "APPLICABLE",
      scope: "PROJECT",
      applicable: true,
      superseded: false,
      attemptStatus: "COMPLETED",
    });
    expect(consumed.badge).toBe("MANDAT CONSOMMÉ");
    expect(consumed.scopeDetail).toBe("Projet · mandat consommé");
    const refusal = decisionPresentation({
      kind: "CURSOR_EXECUTION_REFUSAL",
      state: "APPLICABLE",
      scope: "PROJECT",
      applicable: true,
      superseded: false,
      attemptStatus: "COMPLETED",
    });
    expect(refusal.badge).toBe("REFUS ENREGISTRÉ");
    expect(refusal.scopeDetail).not.toContain("consommé");
    const ordinary = decisionPresentation({
      kind: "RECORD_DECISION",
      state: "APPLICABLE",
      scope: "PROJECT",
      applicable: true,
      superseded: false,
    });
    expect(ordinary.badge).toBe("EN VIGUEUR");
    const v1 = { id: "tctr_v1", title: "Refus d'approbation", version: 1 };
    const v2 = { id: "tctr_v2", title: "Refus d'approbation", version: 2 };
    expect(linkExecutionContract({ contract: v1, planVersion: 1 }).contractId).toBe("tctr_v1");
    expect(linkExecutionContract({ contract: v2, planVersion: 1 }).contractId).toBeNull();
    expect(linkExecutionContract({ contract: v2, planVersion: null }).contractVersion).toBe(2);
    expect(linkExecutionContract({ contract: null, planVersion: 2 }).contractTitle).toBeNull();
  });

  it("keeps the official choice intact and the summary separate", () => {
    const choice = composeDecisionChoiceText(CAMPUSNOVA_STATEMENT);
    expect(composeDecisionDisplaySummary({ statement: CAMPUSNOVA_STATEMENT })).toBe("");
    expect(
      composeDecisionDisplaySummary({
        statement: CAMPUSNOVA_STATEMENT,
        editorialSummary: "Trois centres, ressources vérifiées avant confirmation.",
      }),
    ).toMatch(/Trois centres/);
    expect(choice).toContain("ressources indispensables");
    expect(choice).toContain("accord oral");
  });

  it("keeps Nora's three editorial categories distinct", () => {
    const expressed = qualifyDecisionEditorial({
      title: "Périmètre MVP — Transferts intersites",
      summary: "Les transferts font partie du premier incrément.",
      expressedMotivation:
        "Les transferts doivent être inclus car ils font partie des besoins opérationnels prioritaires.",
      contextualAnalysis: "Un pilote permet d'éprouver les transferts avant la généralisation.",
    });
    expect(expressed.humanAttributed).toBe(true);
    const doc = composeDecisionEditorialDocument(expressed);
    expect(decisionExplanationBody(doc)).toMatch(/Motivation exprimée par le Pilote/);
    expect(decisionExplanationBody(doc)).toMatch(/Lecture de Nora/);
    const reading = qualifyDecisionEditorial({
      title: "Périmètre MVP — Transferts intersites",
      summary: "Les transferts font partie du premier incrément.",
      contextualAnalysis: "Nora propose une lecture, pas une motivation du Pilote.",
    });
    expect(reading.humanAttributed).toBe(false);
    expect(decisionExplanationBody(composeDecisionEditorialDocument(reading))).not.toMatch(
      /Motivation exprimée par le Pilote/,
    );
    const unknown = qualifyDecisionEditorial({
      title: "Politique de renouvellement",
      summary: "Durée de vie de quatre ans.",
    });
    expect(decisionExplanationBody(composeDecisionEditorialDocument(unknown))).toMatch(
      /n'est pas établie/,
    );
  });

  it("drops an unusable editorial proposal without rejecting the qualification", () => {
    const validated = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Trajectoire jusqu'au MVP",
      replyDraft: "La décision tient.",
      cognitiveWorkRelation: "MATERIAL_CHANGE",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [
        {
          id: "dec",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          summary: "Enregistrer le périmètre",
          parameters: {
            pilotageOperation: "RECORD_DECISION",
            statement: "Les transferts intersites sont inclus dès le premier MVP.",
            decisionPresentation: { title: "", summary: "   " },
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    expect(validated.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
    expect(validated.value.intents[0]?.parameters.statement).toMatch(/transferts intersites/);
    const explicitNull = validateNoraTurnQualification({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Trajectoire jusqu'au MVP",
      replyDraft: "La décision tient.",
      cognitiveWorkRelation: "MATERIAL_CHANGE",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [
        {
          id: "dec",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          summary: "Enregistrer le périmètre",
          parameters: {
            pilotageOperation: "RECORD_DECISION",
            statement: "Les transferts intersites sont inclus dès le premier MVP.",
            decisionPresentation: null,
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    expect(explicitNull.ok).toBe(true);
    if (explicitNull.ok) {
      expect(explicitNull.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
    }
  });

  it("maps technical D6 codes to métier labels", () => {
    expect(decisionScopeDisplayLabel("PROJECT")).toBe("Projet");
    expect(decisionKindDisplayLabel("RECORD_DECISION")).toBe("Arbitrage structurant");
    expect(
      decisionListMetaLabel({ kind: "RECORD_DECISION", scope: "PROJECT" }),
    ).toBe("Arbitrage structurant · Projet");
    expect(
      decisionListMetaLabel({
        kind: "RECORD_DECISION",
        scope: "PROJECT",
        supersededByDecisionId: "dec_x",
      }),
    ).toMatch(/historique/i);
  });

  it("preserves official statement verbatim as choice text", () => {
    expect(composeDecisionChoiceText(CAMPUSNOVA_STATEMENT)).toBe(
      CAMPUSNOVA_STATEMENT.replace(/\s+/g, " ").trim(),
    );
  });
});
