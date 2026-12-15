import { describe, expect, it } from "vitest";
import {
  buildActivityGroups,
  projectNoraActivityBadge,
  buildActivitySteps,
  compactActivitySummary,
  formatSourceActivitySummary,
  projectActivityLabel,
  activityReadStillApplies,
  interpretActivityHistoryPayload,
  latestExpressedPurpose,
  projectActivityPresentation,
  publicQualificationGoal,
  projectMissionHeadline,
  resolveActivityDisplayHeadline,
} from "@/domains/conversation/activity-labels";

describe("activity-labels functional completion", () => {
  it("contextualizes WEB discovery without claiming consultation", () => {
    expect(
      projectActivityLabel({
        phase: "nora.source.web",
        nature: "OBSERVED",
        status: "RUNNING",
        summary: "Source web découverte — Power Query",
        detail: { kind: "WEB", coverage: "DISCOVERED", title: "Power Query" },
      }),
    ).toMatch(/découverte/i);
    expect(
      projectActivityLabel({
        phase: "nora.source.web",
        nature: "OBSERVED",
        status: "RUNNING",
        summary: "Source web découverte — Power Query",
        detail: { kind: "WEB", coverage: "DISCOVERED", title: "Power Query" },
      }),
    ).not.toMatch(/consultée/i);
  });

  it("keeps distinct source identities instead of deduping by label", () => {
    const steps = buildActivitySteps([
      {
        sequence: 1,
        nature: "OBSERVED",
        status: "COMPLETED",
        phase: "nora.source.d4",
        summary: "Document — Cadrage",
        sourceRef: "doc_a",
        detail: { kind: "D4", coverage: "CONSULTED", title: "Cadrage" },
      },
      {
        sequence: 2,
        nature: "OBSERVED",
        status: "COMPLETED",
        phase: "nora.source.d4",
        summary: "Document — Conception",
        sourceRef: "doc_b",
        detail: { kind: "D4", coverage: "CONSULTED", title: "Conception" },
      },
    ]);
    expect(steps).toHaveLength(2);
    expect(steps.map((s) => s.sourceRef).sort()).toEqual(["doc_a", "doc_b"]);
  });

  it("does not rewrite earlier current steps to done when a new current appears", () => {
    const steps = buildActivitySteps([
      {
        sequence: 1,
        nature: "ANNOUNCED",
        status: "RUNNING",
        phase: "nora.objective",
        summary: "Comparer cadrage et conception",
        detail: { objective: "Comparer cadrage et conception" },
      },
      {
        sequence: 2,
        nature: "OBSERVED",
        status: "RUNNING",
        phase: "nora.source.git",
        summary: "Consultation Git — README",
        sourceRef: "README.md",
        detail: { kind: "GIT", coverage: "DISCOVERED", title: "README" },
      },
    ]);
    expect(steps.some((s) => s.state === "current")).toBe(true);
    // DISCOVERED must not be treated as done success, nor left running after observation.
    const git = steps.find((s) => s.sourceRef === "README.md");
    expect(git?.state).toBe("limited");
  });

  it("does not leave a discovered web source in progress", () => {
    const groups = buildActivityGroups([
      {
        sequence: 2,
        nature: "OBSERVED",
        status: "LIMITED",
        phase: "nora.source.web",
        summary: "Source web découverte — www.postgresql.org",
        sourceRef: "https://www.postgresql.org/support/versioning/",
        detail: { kind: "WEB", coverage: "DISCOVERED", title: "www.postgresql.org" },
      },
      {
        sequence: 9,
        nature: "UNCERTAIN",
        status: "UNKNOWN",
        phase: "nora.objective",
        summary: "Résultat du tour inconnu",
        detail: {},
      },
    ]);
    const sources = groups.find((group) => group.key === "sources");
    expect(sources?.state).toBe("limited");
  });

  it("keeps a delivered consultation limited when one source is denied", () => {
    const groups = buildActivityGroups([
      {
        sequence: 2,
        nature: "OBSERVED",
        status: "LIMITED",
        phase: "nora.source.web",
        summary: "Page DOE",
        sourceRef: "https://www.energy.gov/guide",
        detail: { kind: "WEB", coverage: "PARTIAL", title: "DOE" },
      },
      {
        sequence: 3,
        nature: "OBSERVED",
        status: "FAILED",
        phase: "nora.source.web",
        summary: "PDF refusé",
        sourceRef: "https://www.energy.gov/guide.pdf",
        detail: { kind: "WEB", coverage: "DENIED", title: "PDF" },
      },
    ]);
    const sources = groups.find((group) => group.key === "sources");
    expect(sources?.state).toBe("limited");
    expect(sources?.resultSummary).toMatch(/inaccessible/);
    expect(sources?.details.some((item) => item.coverage === "DENIED")).toBe(true);
  });

  it("never projects DENIED as done success", () => {
    const steps = buildActivitySteps([
      {
        sequence: 1,
        nature: "OBSERVED",
        status: "FAILED",
        phase: "nora.source.web",
        summary: "Consultation web limitée",
        sourceRef: "https://example.com",
        detail: { kind: "WEB", coverage: "DENIED", title: "example" },
      },
    ]);
    expect(steps[0]!.state).toBe("failed");
  });

  it("compact headline stays métier", () => {
    const { headline } = compactActivitySummary([
      {
        nature: "ANNOUNCED",
        summary: "COMPLETE: doc_abc",
        status: "RUNNING",
        phase: "nora.generate",
      },
    ]);
    expect(headline).not.toMatch(/ANNOUNCED:/);
    expect(headline).not.toMatch(/^COMPLETE:/);
  });

  it("IT-01 — orientation group does not echo ANNOUNCED/COMPLETED blurbs", () => {
    const events = [
      {
        sequence: 1,
        nature: "ANNOUNCED",
        status: "RUNNING",
        phase: "nora.objective",
        summary: "Orientation du travail à partir de la demande du Pilote",
        detail: { objective: "Orientation du travail à partir de la demande du Pilote" },
      },
      {
        sequence: 2,
        nature: "OBSERVED",
        status: "COMPLETED",
        phase: "nora.source.d4",
        summary: "Document consulté — StockTrack",
        sourceRef: "document:doc_x",
        detail: { kind: "D4", coverage: "CONSULTED", title: "StockTrack" },
      },
      {
        sequence: 3,
        nature: "COMPLETED",
        status: "COMPLETED",
        phase: "nora.objective",
        summary: "Orientation du travail terminée",
      },
    ];
    const groups = buildActivityGroups(events);
    const understand = groups.find((g) => g.key === "understand");
    expect(understand).toBeUndefined();
    const sources = groups.find((g) => g.key === "sources");
    expect(sources?.resultSummary).toMatch(/consultée/i);
    expect(projectMissionHeadline(events)).toBe("Orientation du travail");
    expect(
      resolveActivityDisplayHeadline({
        active: true,
        propsHeadline: "Document consulté — StockTrack",
        events,
        groupTitles: groups.map((g) => g.title),
      }),
    ).toBe("Nora prépare sa réponse");
  });

  it("projects compare_document_proposal with +/− line counters", () => {
    expect(
      formatSourceActivitySummary({
        kind: "D4",
        coverage: "COMPLETE",
        title: "StockTrack — Conception fonctionnelle V1",
        notes: "compare_document_proposal — added:2 removed:2 unchanged:46",
      }),
    ).toMatch(/Comparaison documentaire — \+2 lignes \/ −2 lignes/);
    expect(
      formatSourceActivitySummary({
        kind: "D4",
        coverage: "COMPLETE",
        title: "StockTrack — Conception fonctionnelle V1",
        notes: "compare_document_proposal — added:2 removed:2 unchanged:46",
      }),
    ).not.toMatch(/4 modifications/);
  });

  it("IT-01 — unique source vs multiple consultations counters", () => {
    const events = [
      {
        sequence: 1,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "nora.source.d4",
        summary: "Document consulté — StockTrack",
        sourceRef: "document:doc_x/revision:drev_1",
        detail: { kind: "D4", coverage: "CONSULTED", title: "StockTrack" },
      },
      {
        sequence: 2,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "nora.source.d4",
        summary: "Document consulté — StockTrack",
        sourceRef: "document:doc_x/revision:drev_1",
        detail: { kind: "D4", coverage: "CONSULTED", title: "StockTrack" },
      },
      {
        sequence: 3,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "nora.source.d4",
        summary: "Comparaison documentaire — +2 lignes / −2 lignes — StockTrack",
        sourceRef: "document:doc_x/revision:drev_1#compare",
        detail: {
          kind: "D4",
          coverage: "COMPLETE",
          title: "StockTrack",
          notes: "compare_document_proposal — added:2 removed:2 unchanged:46",
        },
      },
    ];
    const groups = buildActivityGroups(events);
    const sources = groups.find((g) => g.key === "sources");
    expect(sources?.title).toBe("Consultation des sources");
    expect(sources?.resultSummary).toMatch(/Comparaison documentaire/);
    expect(sources?.resultSummary).toMatch(/\+2 lignes \/ −2 lignes/);
    expect(sources?.resultSummary).toMatch(/1 source/);
    expect(sources?.resultSummary).toMatch(/consultation/i);
  });

  it("IT-01 — idle headline drops redundant orientation", () => {
    const events = [
      {
        sequence: 1,
        nature: "COMPLETED" as const,
        status: "COMPLETED",
        phase: "nora.objective",
        summary: "Orientation du travail terminée",
      },
    ];
    const groups = buildActivityGroups(events);
    expect(
      resolveActivityDisplayHeadline({
        active: false,
        propsHeadline: "Orientation du travail terminée",
        events,
        groupTitles: groups.map((g) => g.title),
      }),
    ).toBeNull();
  });

  it("shows an expressed purpose instead of the generic orientation", () => {
    const events = [
      {
        sequence: 1,
        nature: "ANNOUNCED" as const,
        status: "RUNNING",
        phase: "nora.objective",
        summary: "Orientation du travail à partir de la demande du Pilote",
        detail: { objective: "Orientation du travail à partir de la demande du Pilote", provisional: true },
      },
      {
        sequence: 2,
        nature: "ANNOUNCED" as const,
        status: "RUNNING",
        phase: "nora.operation.engaged",
        summary: "Vérifier si un contrat enregistré est disponible",
        detail: { activityPurpose: "Vérifier si un contrat enregistré est disponible" },
      },
      {
        sequence: 3,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "allocation.admission",
        summary: "Allocation admise gpt-6-luna",
        detail: { admittedModel: "gpt-6-luna" },
      },
    ];
    expect(latestExpressedPurpose(events)).toBe("Vérifier si un contrat enregistré est disponible");
    expect(
      resolveActivityDisplayHeadline({ active: true, events, groupTitles: [] }),
    ).toBe("Vérifier si un contrat enregistré est disponible");
    const groups = buildActivityGroups(events);
    expect(groups.some((group) => group.key === "mission" || group.key.startsWith("mission:"))).toBe(
      false,
    );
    expect(groups.some((group) => group.key === "allocation")).toBe(true);
  });

  it("shows each expressed purpose once across title, description and chronology", () => {
    const events = [
      {
        sequence: 2,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "allocation.admission",
        summary: "Allocation admise gpt-6-luna",
        detail: { admittedModel: "gpt-6-luna", admittedEffort: "medium" },
      },
      {
        sequence: 3,
        nature: "ANNOUNCED" as const,
        status: "RUNNING",
        phase: "nora.operation.engaged",
        summary: "Identifier le contrat Cursor existant",
        detail: {
          activityPurpose: "Identifier le contrat Cursor existant",
          operation: "list_project_contracts",
          operationId: "list_project_contracts:1",
        },
      },
      {
        sequence: 4,
        nature: "ANNOUNCED" as const,
        status: "RUNNING",
        phase: "nora.operation.engaged",
        summary: "Relire le contrat courant",
        detail: {
          activityPurpose: "Relire le contrat courant",
          operation: "read_project_contract",
          operationId: "read_project_contract:1",
        },
      },
      {
        sequence: 5,
        nature: "COMPLETED" as const,
        status: "COMPLETED",
        phase: "nora.objective",
        summary: "Intégrer le choix du blocage",
        detail: { objective: "Intégrer le choix du blocage", provisional: false },
      },
      {
        sequence: 7,
        nature: "COMPLETED" as const,
        status: "COMPLETED",
        phase: "nora.contract.prepare",
        summary: "Contrat DRAFT rctr_tcmd_4290ad5b-b54a-4fd2-acd5-64f1afd34a76 v3 préparé",
        detail: { operation: "contract-prepare:tcmd" },
      },
    ];
    const view = projectActivityPresentation({ active: false, events });
    expect(view.title).toBe("Intégrer le choix du blocage");
    expect(view.description).toBe("Relire le contrat courant");
    expect(view.steps.map((step) => step.title)).toEqual([
      "Identification des contrats",
      "Consultation du contrat",
      "Contrat préparé — Brouillon",
    ]);
    expect(view.steps.some((step) => step.title === view.title && step.description === view.description)).toBe(
      false,
    );
    expect(view.steps.some((step) => step.title.includes("rctr_"))).toBe(false);
    expect(view.steps[1]?.description).toBe("Relire le contrat courant");
    expect(view.resources?.admittedModel).toBe("gpt-6-luna");
    expect(view.resources?.requestedModel).toBeNull();
    expect(view.resources?.appliedModel).toBeNull();
    expect(view.resources?.effortLabel).toBe("moyen");
    expect(view.steps.some((step) => /mission/i.test(step.title))).toBe(false);
  });

  it("uses a short Nora title and closes a consultation that returned a source", () => {
    const events = [
      {
        sequence: 1,
        nature: "ANNOUNCED" as const,
        status: "RUNNING",
        phase: "nora.operation.engaged",
        summary: "Identifier le contrat",
        detail: {
          activityTitle: "Contrat révisé",
          activityPurpose: "Identifier le contrat Cursor révisé",
          operation: "list_project_contracts",
          operationId: "list_project_contracts:1",
        },
      },
      {
        sequence: 2,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "nora.source.contract",
        summary: "Contrat courant",
        detail: { operationId: "list_project_contracts:1", coverage: "CONSULTED" },
      },
      {
        sequence: 3,
        nature: "ANNOUNCED" as const,
        status: "RUNNING",
        phase: "nora.operation.engaged",
        summary: "Lire la version actuelle",
        detail: {
          activityTitle: "Évaluation du contrat",
          activityPurpose: "Lire la version actuelle du contrat",
          operation: "read_project_contract",
          operationId: "read_project_contract:2",
        },
      },
    ];
    const view = projectActivityPresentation({ active: true, events });
    expect(view.title).toBe("Évaluation du contrat");
    expect(view.description).toBe("Lire la version actuelle du contrat");
    expect(view.steps.map((step) => step.title)).toEqual([
      "Identification des contrats",
      "Consultation du contrat",
    ]);
    expect(view.steps[0]?.state).toBe("current");
    expect(view.steps[1]?.state).toBe("current");
    const history = projectActivityPresentation({ active: false, events });
    expect(history.steps[0]?.state).toBe("done");
    expect(history.steps[0]?.description).toBe("Identifier le contrat Cursor révisé");
    expect(history.steps[1]?.description).toBe("Lire la version actuelle du contrat");
  });

  it("keeps a Nora qualification goal and drops an echo of the request", () => {
    expect(
      publicQualificationGoal(
        "Identifier les arbitrages avant la révision du contrat",
        "que proposes-tu pour la suite",
      ),
    ).toBe("Identifier les arbitrages avant la révision du contrat");
    expect(
      publicQualificationGoal("que proposes-tu pour la suite ?", "que proposes-tu pour la suite ?"),
    ).toBeNull();
    expect(publicQualificationGoal("Orientation du travail", "suite")).toBeNull();
  });

  it("keeps a structured objective when the poller headline is an operation", () => {
    const events = [
      {
        sequence: 1,
        nature: "COMPLETED" as const,
        status: "COMPLETED",
        phase: "nora.objective",
        summary: "Orientation du travail terminée",
        detail: { objective: "Analyse des règles d'habilitation" },
      },
      {
        sequence: 2,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "nora.source.git",
        summary: "Consultation Git — rules.ts",
        sourceRef: "git:rules",
        detail: { kind: "GIT", coverage: "CONSULTED", title: "rules.ts" },
      },
    ];
    expect(
      resolveActivityDisplayHeadline({
        active: false,
        propsHeadline: "Consultation Git — rules.ts",
        events,
        groupTitles: ["Analyse des règles d'habilitation"],
      }),
    ).toBe("Analyse des règles d'habilitation");
  });

  it("does not treat an invalid history payload as an empty history", () => {
    expect(interpretActivityHistoryPayload(null).kind).toBe("invalid");
    expect(interpretActivityHistoryPayload({ turnStatus: "COMPLETE" }).kind).toBe("invalid");
    expect(interpretActivityHistoryPayload({ events: [], turnStatus: "COMPLETE" }).kind).toBe(
      "empty",
    );
    expect(interpretActivityHistoryPayload({ events: [{ sequence: 1 }] }).kind).toBe("ready");
  });

  it("drops a late activity read when the turn or scope changed", () => {
    expect(
      activityReadStillApplies({
        epochAtStart: 2,
        epochNow: 2,
        scopeAtStart: "proj_a",
        scopeNow: "proj_a",
        turnExpected: "turn_a",
        turnReceived: "turn_a",
      }),
    ).toBe(true);
    expect(
      activityReadStillApplies({
        epochAtStart: 2,
        epochNow: 3,
        scopeAtStart: "proj_a",
        scopeNow: "proj_a",
        turnExpected: "turn_a",
        turnReceived: "turn_a",
      }),
    ).toBe(false);
    expect(
      activityReadStillApplies({
        epochAtStart: 2,
        epochNow: 2,
        scopeAtStart: "proj_a",
        scopeNow: "proj_b",
        turnExpected: "turn_a",
        turnReceived: "turn_a",
      }),
    ).toBe(false);
  });
});

describe("projectNoraActivityBadge", () => {
  const readDone = {
    phase: "nora.source.d4",
    nature: "COMPLETED",
    status: "COMPLETED",
  };
  const announced = {
    phase: "nora.contract.prepare",
    nature: "ANNOUNCED",
    status: "RUNNING",
  };
  const objective = (status: string, nature = status === "COMPLETED" ? "COMPLETED" : "UNCERTAIN") => ({
    phase: "nora.objective",
    nature,
    status,
  });

  it("does not close the turn because the last step is completed", () => {
    expect(
      projectNoraActivityBadge({
        active: false,
        events: [announced, readDone],
        groups: [{ state: "current" }, { state: "done" }],
      }),
    ).toBe("Suspendu");
  });

  it("closes the turn only from the durable objective event", () => {
    expect(
      projectNoraActivityBadge({
        active: false,
        events: [announced, readDone, objective("COMPLETED")],
        groups: [{ state: "current" }, { state: "done" }],
      }),
    ).toBe("Terminé");
  });

  it("keeps an active turn in progress after a completed read", () => {
    expect(
      projectNoraActivityBadge({
        active: true,
        events: [readDone],
        groups: [{ state: "done" }],
      }),
    ).toBe("En cours");
  });

  it("shows an interrupted or unknown turn without calling it finished", () => {
    expect(
      projectNoraActivityBadge({
        active: false,
        events: [readDone, objective("LIMITED")],
        groups: [{ state: "done" }],
      }),
    ).toBe("Partiel");
    expect(
      projectNoraActivityBadge({
        active: false,
        events: [readDone, objective("UNKNOWN")],
        groups: [{ state: "done" }],
      }),
    ).toBe("Limite");
    expect(
      projectNoraActivityBadge({
        active: false,
        events: [readDone, objective("FAILED")],
        groups: [{ state: "done" }],
      }),
    ).toBe("Échec");
  });

  it("keeps a limited step local when the objective itself is complete", () => {
    expect(
      projectNoraActivityBadge({
        active: false,
        events: [objective("COMPLETED")],
        groups: [{ state: "limited" }],
      }),
    ).toBe("Terminé");
  });

  it("reconciles a contract announcement with its recorded result", () => {
    const operation = "contract-prepare:tcmd_1";
    const groups = buildActivityGroups([
      {
        sequence: 1,
        phase: "nora.contract.prepare",
        nature: "ANNOUNCED",
        status: "RUNNING",
        summary: "Nora prépare un contrat technique DRAFT",
        detail: { operation },
      },
      {
        sequence: 2,
        phase: "nora.contract.prepare",
        nature: "COMPLETED",
        status: "COMPLETED",
        summary: "Contrat DRAFT préparé",
        sourceRef: "tctr_1",
        detail: { operation },
      },
    ]);
    const produce = groups.find((group) => group.key === "produce");
    expect(produce?.state).toBe("done");
    expect(produce?.details).toHaveLength(1);
    expect(produce?.details[0]?.coverage).toBe("DONE");
  });

  it("does not present an unidentified contract as a completed production", () => {
    const groups = buildActivityGroups([
      {
        sequence: 1,
        phase: "nora.contract.prepare",
        nature: "UNCERTAIN",
        status: "LIMITED",
        summary: "Contrat non identifié — aucune version écrite",
        detail: { operation: "contract-prepare:tcmd_2" },
      },
    ]);
    const produce = groups.find((group) => group.key === "produce");
    expect(produce?.state).toBe("limited");
    expect(
      projectNoraActivityBadge({
        active: false,
        events: [{ phase: "nora.objective", nature: "COMPLETED", status: "COMPLETED" }],
        groups,
      }),
    ).toBe("Terminé");
  });
});

describe("cognitive allocation facts and tool-less work", () => {
  it("states that a default admission is not a qualified hold", () => {
    const view = projectActivityPresentation({
      active: false,
      events: [
        {
          sequence: 1,
          phase: "allocation.admission",
          nature: "OBSERVED",
          status: "COMPLETED",
          detail: {
            admittedModel: "gpt-6-luna",
            admittedEffort: "medium",
            reasonCodes: ["RESOURCE_CONTINUITY_DEFAULT"],
          },
        },
      ],
    });
    expect(view.resources?.allocationFact).toBe(
      "Ressource initiale, aucune proposition de changement",
    );
  });

  it("states a hold of the already admitted resource", () => {
    const view = projectActivityPresentation({
      active: false,
      events: [
        {
          sequence: 1,
          phase: "allocation.admission",
          nature: "OBSERVED",
          status: "COMPLETED",
          detail: { admittedModel: "gpt-6-luna", reasonCodes: ["RESOURCE_CONTINUITY_HOLD"] },
        },
      ],
    });
    expect(view.resources?.allocationFact).toMatch(/sans nouvelle proposition/);
  });

  it("shows one attested cognitive step when no tool was consulted", () => {
    const view = projectActivityPresentation({
      active: false,
      events: [
        {
          sequence: 1,
          phase: "nora.objective",
          nature: "OBSERVED",
          status: "COMPLETED",
          detail: { objective: "Challenger l'architecture de synchronisation" },
        },
      ],
    });
    expect(view.steps).toHaveLength(1);
    expect(view.steps[0]?.description).toBe("Travail cognitif sans consultation d'outil");
    expect(view.steps[0]?.title).toMatch(/architecture/);
  });
});
