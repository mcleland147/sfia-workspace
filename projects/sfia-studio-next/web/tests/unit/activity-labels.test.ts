import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ActivityChronology } from "@/components/figma/NoraLiveActivity";
import { projectPublicActivityDetail } from "@/domains/conversation/activity-projection";
import { NoraConversation } from "@/components/figma/NoraConversation";
import {
  buildActivityGroups,
  projectNoraActivityBadge,
  buildActivitySteps,
  compactActivitySummary,
  formatSourceActivitySummary,
  sourceActivityHeadline,
  projectActivityLabel,
  activityReadStillApplies,
  interpretActivityHistoryPayload,
  latestExpressedPurpose,
  projectActivityPresentation,
  publicQualificationGoal,
  projectMissionHeadline,
  resolveActivityDisplayHeadline,
  ALLOCATION_FACT,
} from "@/domains/conversation/activity-labels";
import { projectPublicActivityDetail } from "@/domains/conversation/activity-projection";

describe("activity-labels functional completion", () => {
  it("keeps a historical read_held_production call", () => {
    const entry = {
      kind: "REPORT",
      coverage: "CONSULTED",
      title: "read_held_production",
      ref: "d8:read_held_production:procura/APPROVAL.md",
      notes: "read_held_production",
    };
    expect(sourceActivityHeadline(entry)).toBeNull();
    expect(formatSourceActivitySummary(entry)).toBe("read_held_production");
  });

  it("uses a structured executed operation when the title is a removed tool", () => {
    const entry = {
      kind: "GIT",
      coverage: "CONSULTED",
      title: "read_held_production",
      ref: "git-file:arepo_1:atlas/doc.md@abc123",
      notes: "content consulted at exact commit",
      executedOperation: "read_git_file",
    };
    expect(sourceActivityHeadline(entry)).toBe("read_git_file");
  });

  it("does not treat a free note or a git-file prefix as the executed tool", () => {
    const entry = {
      kind: "REPORT",
      coverage: "CONSULTED",
      title: "read_held_production",
      ref: "git-file:arepo_1:atlas/doc.md@abc123",
      notes: "read_git_file — content consulted at exact commit",
    };
    expect(sourceActivityHeadline(entry)).toBe("Opération non établie");
  });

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

  it("surfaces complementary allocation admissions without replacing the primary row", () => {
    const events = [
      {
        sequence: 1,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "allocation.admission",
        summary: "Allocation admise gpt-6-luna",
        detail: projectPublicActivityDetail({
          allocationRole: "PRIMARY",
          admittedModel: "gpt-6-luna",
          admittedEffort: "medium",
          allocationFact: ALLOCATION_FACT.admitted,
        }),
      },
      {
        sequence: 2,
        nature: "OBSERVED" as const,
        status: "COMPLETED",
        phase: "allocation.admission",
        summary: "Ressource complémentaire admise gpt-6.1-terra",
        detail: projectPublicActivityDetail({
          allocationRole: "COMPLEMENTARY",
          admittedModel: "gpt-6.1-terra",
          admittedEffort: "medium",
          allocationFact: ALLOCATION_FACT.admitted,
        }),
      },
    ];
    const view = projectActivityPresentation({ active: false, events });
    expect(view.resources?.admittedModel).toBe("gpt-6-luna");
    expect(view.resources?.complementary).toEqual([
      { admittedModel: "gpt-6.1-terra", effortLabel: "moyen", allocationFact: ALLOCATION_FACT.admitted },
    ]);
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

function presentPublic(
  events: Array<{
    sequence: number;
    phase: string;
    nature?: string;
    status?: string;
    summary?: string;
    sourceRef?: string;
    detail?: Record<string, unknown>;
  }>,
) {
  return projectActivityPresentation({
    active: false,
    events: events.map((event) => ({
      ...event,
      detail: projectPublicActivityDetail(event.detail ?? {}),
    })),
  });
}

describe("cognitive allocation facts and tool-less work", () => {
  it("states that a default admission is not a qualified hold", () => {
    const view = presentPublic([
      {
        sequence: 1,
        phase: "allocation.admission",
        nature: "OBSERVED",
        status: "COMPLETED",
        detail: {
          admittedModel: "gpt-6-luna",
          admittedEffort: "medium",
          reasonCodes: ["RESOURCE_CONTINUITY_DEFAULT", "COG_POLICY_VERSION_v0.2"],
        },
      },
    ]);
    expect(view.resources?.allocationFact).toBe(ALLOCATION_FACT.initial);
  });

  it("states a hold of the already admitted resource", () => {
    const view = presentPublic([
      {
        sequence: 1,
        phase: "allocation.admission",
        nature: "OBSERVED",
        status: "COMPLETED",
        detail: { admittedModel: "gpt-6-luna", reasonCodes: ["RESOURCE_CONTINUITY_HOLD"] },
      },
    ]);
    expect(view.resources?.allocationFact).toBe(ALLOCATION_FACT.hold);
  });

  it("states an admitted effort-only proposal and a refused proposal", () => {
    const effort = presentPublic([
      {
        sequence: 1,
        phase: "allocation.admission",
        detail: {
          proposedEffort: "high",
          admittedModel: "gpt-6-luna",
          admittedEffort: "high",
          reasonCodes: ["RESOURCE_CONTINUITY_ADMITTED", "RESOURCE_CONTINUITY_EFFORT_CHANGE"],
        },
      },
    ]);
    expect(effort.resources?.allocationFact).toBe(ALLOCATION_FACT.effort);
    expect(effort.resources?.proposedEffortLabel).toBe("élevé");
    const refused = presentPublic([
      {
        sequence: 1,
        phase: "allocation.admission",
        detail: { reasonCodes: ["RESOURCE_CONTINUITY_HOLD_AFTER_REFUSAL"] },
      },
    ]);
    expect(refused.resources?.allocationFact).toBe(ALLOCATION_FACT.refusedHeld);
  });

  it("does not attach another proposal to the admission being shown", () => {
    const laterProposal = presentPublic([
      {
        sequence: 1,
        phase: "allocation.admission",
        detail: {
          proposedEffort: "low",
          admittedModel: "gpt-6-luna",
          admittedEffort: "low",
          reasonCodes: ["RESOURCE_CONTINUITY_ADMITTED", "RESOURCE_CONTINUITY_EFFORT_CHANGE"],
          workId: "cgw_a",
        },
      },
      {
        sequence: 2,
        phase: "allocation.proposal",
        detail: { proposedEffort: "high", workId: "cgw_a" },
      },
    ]);
    expect(laterProposal.resources?.proposedEffortLabel).toBe("faible");
    expect(laterProposal.resources?.allocationFact).toBe(ALLOCATION_FACT.effort);

    const freshAdmission = presentPublic([
      {
        sequence: 1,
        phase: "allocation.admission",
        detail: {
          proposedEffort: "high",
          admittedEffort: "high",
          reasonCodes: ["RESOURCE_CONTINUITY_ADMITTED", "RESOURCE_CONTINUITY_EFFORT_CHANGE"],
        },
      },
      {
        sequence: 2,
        phase: "allocation.proposal",
        detail: { proposedEffort: "high" },
      },
      {
        sequence: 3,
        phase: "allocation.admission",
        detail: {
          admittedModel: "gpt-6-luna",
          admittedEffort: "medium",
          reasonCodes: ["RESOURCE_CONTINUITY_DEFAULT"],
        },
      },
    ]);
    expect(freshAdmission.resources?.proposedEffortLabel).toBeNull();
    expect(freshAdmission.resources?.allocationFact).toBe(ALLOCATION_FACT.initial);
    expect(freshAdmission.resources?.effortLabel).toBe("moyen");

    const refused = presentPublic([
      {
        sequence: 1,
        phase: "allocation.admission",
        detail: {
          proposedEffort: "low",
          admittedEffort: "low",
          reasonCodes: ["RESOURCE_CONTINUITY_HOLD"],
        },
      },
      {
        sequence: 2,
        phase: "allocation.refusal",
        detail: {
          proposedEffort: "max",
          reasonCodes: ["RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION"],
        },
      },
    ]);
    expect(refused.resources?.allocationFact).toBe(ALLOCATION_FACT.refused);
    expect(refused.resources?.proposedEffortLabel).toBe("maximal");
    expect(refused.resources?.effortLabel).toBeNull();
  });

  it("does not publish raw reason codes or an unauthorized allocation sentence", () => {
    const forged = projectPublicActivityDetail({
      allocationFact: "Nora a validé la suffisance cognitive",
      reasonCodes: "RESOURCE_CONTINUITY_DEFAULT",
      ownerToken: "secret-token",
    });
    expect(forged.allocationFact).toBeUndefined();
    expect(forged.reasonCodes).toBeUndefined();
    expect(forged.ownerToken).toBeUndefined();
    const view = projectActivityPresentation({
      active: false,
      events: [
        {
          sequence: 1,
          phase: "allocation.admission",
          detail: forged,
        },
      ],
    });
    expect(view.resources?.allocationFact).toBe(ALLOCATION_FACT.undocumented);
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

  it("keeps a long cognitive objective intact behind a neutral title", () => {
    const objective =
      "Challenger l'architecture existante de synchronisation, comparer les approches possibles et recommander une trajectoire tenable pour la suite du projet.";
    const view = presentPublic([
      {
        sequence: 1,
        phase: "nora.objective",
        status: "COMPLETED",
        detail: { objective, provisional: false },
      },
    ]);
    expect(objective.length).toBeGreaterThan(80);
    expect(view.steps[0]?.title).toBe("Travail cognitif");
    expect(view.steps[0]?.description).toContain(objective);
    expect(view.steps[0]?.description).toContain("Travail cognitif sans consultation d'outil");
    expect(view.steps[0]?.title).not.toBe(objective.slice(0, 160));
  });

  it("uses an attested short title when the objective is long", () => {
    const view = presentPublic([
      {
        sequence: 1,
        phase: "nora.objective",
        status: "COMPLETED",
        detail: {
          objective: "x".repeat(120),
          activityTitle: "Recommandation architecturale",
          provisional: false,
        },
      },
    ]);
    expect(view.steps[0]?.title).toBe("Recommandation architecturale");
    expect(view.steps[0]?.description).toContain("x".repeat(120));
  });
});

describe("contextual operation titles", () => {
  const read = (sequence: number, operationId: string, title: string, path: string, coverage = "CONSULTED") => ({
    sequence,
    phase: "nora.source.git",
    status: coverage === "DENIED" ? "FAILED" : "COMPLETED",
    sourceRef: `git-file:arepo_x:${path}@main`,
    summary: `Consultation Git — ${title}`,
    detail: {
      operation: "read_git_file",
      operationId,
      title,
      ref: `git-file:arepo_x:${path}@main`,
      coverage,
      kind: "GIT",
      activityPurpose: "Comprendre le fichier",
    },
  });

  it("names a git read from the structured file, including when the source arrives after engagement", () => {
    const view = presentPublic([
      {
        sequence: 1,
        phase: "nora.operation.engaged",
        status: "RUNNING",
        detail: {
          operation: "read_git_file",
          operationId: "op-readme",
          activityPurpose: "Comprendre les usages déclarés",
        },
      },
      read(2, "op-readme", "README.md", "README.md"),
    ]);
    expect(view.steps).toHaveLength(1);
    expect(view.steps[0]?.key).toBe("op-readme");
    expect(view.steps[0]?.title).toBe("Lecture — README.md");
    expect(view.steps[0]?.description).toMatch(/usages/);
    expect(view.steps[0]?.details[0]?.title).toBe("Git — README.md");
  });

  it("summarizes several sources and keeps an unknown read generic", () => {
    const many = presentPublic([
      read(1, "op", "README.md", "README.md"),
      read(2, "op", "package.json", "package.json"),
      read(3, "op", "cli.js", "src/cli.js"),
    ]);
    expect(many.steps[0]?.title).toBe("Lecture — README.md et 2 autres");
    expect(many.steps[0]?.details).toHaveLength(3);
    const unknown = presentPublic([
      {
        sequence: 1,
        phase: "nora.operation.engaged",
        status: "RUNNING",
        detail: { operation: "read_git_file", operationId: "op-unknown" },
      },
    ]);
    expect(unknown.steps[0]?.title).toBe("Lecture d'un fichier");
  });

  it("does not present an inaccessible source as consulted and disambiguates homonyms", () => {
    const denied = presentPublic([read(1, "op-denied", "package-lock.json", "package-lock.json", "DENIED")]);
    expect(denied.steps[0]?.title).toBe("Lecture inaccessible — package-lock.json");
    expect(denied.steps[0]?.title).not.toMatch(/consult/);
    const twins = presentPublic([
      read(1, "op-a", "index.ts", "src/a/index.ts"),
      read(2, "op-b", "index.ts", "src/b/index.ts"),
    ]);
    expect(twins.steps.map((step) => step.title)).toEqual([
      "Lecture — src/a/index.ts",
      "Lecture — src/b/index.ts",
    ]);
  });

  it("names a document, a web search, and truncates a long object without losing it", () => {
    const long = `${"Analyse ".repeat(20)}v2`;
    const view = presentPublic([
      {
        sequence: 1,
        phase: "nora.source.d4",
        status: "COMPLETED",
        detail: {
          operation: "read_project_document_revision",
          operationId: "op-doc",
          title: "Analyse d'impact v2",
          ref: "document:doc_1/revision:drev_1",
          coverage: "CONSULTED",
          kind: "D4",
        },
      },
      {
        sequence: 2,
        phase: "nora.source.web",
        status: "COMPLETED",
        detail: {
          operation: "public_web_search",
          operationId: "op-web",
          title: "Tarif public",
          coverage: "DISCOVERED",
          kind: "WEB",
        },
      },
      {
        sequence: 3,
        phase: "nora.source.d4",
        status: "COMPLETED",
        detail: {
          operation: "read_project_document_revision",
          operationId: "op-long",
          title: long,
          coverage: "CONSULTED",
          kind: "D4",
        },
      },
    ]);
    expect(view.steps[0]?.title).toBe("Consultation — Analyse d'impact v2");
    expect(view.steps[1]?.title).toBe("Recherche — Tarif public");
    expect(view.steps[2]?.title.endsWith("…")).toBe(true);
    expect(view.steps[2]?.title.length).toBeLessThan(long.length);
    expect(view.steps[2]?.details[0]?.title).toContain(long);
  });

  it("renders the collapsed contextual title through the chronology component", () => {
    const view = presentPublic([read(2, "op-readme", "README.md", "README.md")]);
    const html = renderToStaticMarkup(
      createElement(ActivityChronology, {
        events: [
          {
            sequence: 2,
            phase: "nora.source.git",
            nature: "OBSERVED",
            status: "COMPLETED",
            summary: "Consultation Git — README.md",
            detail: projectPublicActivityDetail(read(2, "op-readme", "README.md", "README.md").detail),
          },
        ],
      }),
    );
    expect(view.steps[0]?.title).toBe("Lecture — README.md");
    expect(html).toContain("Lecture — README.md");
    expect(html).toContain("aria-expanded=\"false\"");
    expect(html).not.toContain("Git — README.md");
  });

  it("aggregates knowledge titles without order sensitivity", () => {
    const mk = (sequence: number, ownerRef: string, subjectTitle?: string) => ({
      sequence,
      phase: "nora.effect.knowledge",
      status: "COMPLETED",
      summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
      detail: {
        kind: "KNOWLEDGE_EFFECT",
        ownerRef,
        ...(subjectTitle ? { subjectTitle } : {}),
      },
    });
    const cases: Array<{ events: ReturnType<typeof mk>[]; title: string }> = [
      { events: [mk(1, "acq_a", "Alpha")], title: "Capitalisation — Alpha" },
      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Alpha")], title: "Capitalisation — Alpha" },
      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Beta")], title: "Capitalisation" },
      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Beta"), mk(3, "acq_c", "Gamma")], title: "Capitalisation" },
      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Beta"), mk(3, "acq_d", "Alpha")], title: "Capitalisation" },
      { events: [mk(2, "acq_b", "Beta"), mk(1, "acq_a", "Alpha")], title: "Capitalisation" },
      { events: [mk(1, "acq_a")], title: "Capitalisation" },
    ];
    for (const sample of cases) {
      const view = projectActivityPresentation({ active: false, events: sample.events });
      const step = view.steps.find((item) => item.key === "owner-effect:knowledge");
      expect(step?.title).toBe(sample.title);
    }
  });

  it("surfaces capitalisation in the activity chronology without duplicating internal writes", () => {
    const view = projectActivityPresentation({
      active: false,
      events: [
        {
          sequence: 1,
          phase: "d4.capitalisation",
          status: "COMPLETED",
          summary: "Capitalisation D4 exécutée",
          detail: {},
        },
        {
          sequence: 2,
          phase: "nora.effect.knowledge",
          status: "COMPLETED",
          summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
          detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_1" },
        },
        {
          sequence: 3,
          phase: "nora.effect.knowledge",
          status: "LIMITED",
          summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
          detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_2" },
        },
      ],
    });
    const step = view.steps.find((item) => item.title === "Capitalisation");
    expect(step).toBeTruthy();
    expect(step?.description).toContain("Journal");
    expect(step?.details.map((detail) => detail.coverage)).toEqual(["CONFIRMED", "LIMITED"]);
    expect(step?.details).toHaveLength(2);
  });

  it("keeps distinct owner effects after the public projection allowlist", () => {
    const raw = [
      {
        sequence: 1,
        phase: "nora.effect.knowledge",
        status: "COMPLETED",
        summary: "Nouvel acquis enregistré.",
        detail: {
          kind: "KNOWLEDGE_EFFECT",
          ownerRef: "acq_acc9e86f-136d-4dad-998c",
          subjectTitle: "Objectif et périmètre d’Atlas",
          ownerToken: "secret-token",
        },
      },
      {
        sequence: 2,
        phase: "nora.effect.knowledge",
        status: "COMPLETED",
        summary: "Nouvel acquis enregistré.",
        detail: {
          kind: "KNOWLEDGE_EFFECT",
          ownerRef: "acq_93922a58-2143-4910-a66f",
          subjectTitle: "Objectif et périmètre d’Atlas",
        },
      },
      {
        sequence: 3,
        phase: "nora.effect.knowledge",
        status: "COMPLETED",
        summary: "Nouvel acquis enregistré.",
        detail: {
          kind: "KNOWLEDGE_EFFECT",
          ownerRef: "acq_acc9e86f-136d-4dad-998c",
          subjectTitle: "Objectif et périmètre d’Atlas",
        },
      },
      {
        sequence: 4,
        phase: "nora.effect.knowledge",
        status: "UNKNOWN",
        summary: "L'issue de la connaissance capitalisée reste à confirmer.",
        detail: {
          kind: "KNOWLEDGE_EFFECT",
          ownerRef: "acq_acc9e86f-136d-4dad-998c",
        },
      },
    ];
    const events = raw.map((event) => ({
      ...event,
      detail: projectPublicActivityDetail(event.detail),
    }));
    expect(events[0]?.detail.ownerToken).toBeUndefined();
    expect(events[0]?.detail.ownerRef).toBe("acq_acc9e86f-136d-4dad-998c");
    expect(events[0]?.detail.subjectTitle).toBe("Objectif et périmètre d’Atlas");
    const view = projectActivityPresentation({ active: false, events });
    const step = view.steps.find((item) =>
      item.title.startsWith("Capitalisation —"),
    );
    expect(step?.title).toBe("Capitalisation — Objectif et périmètre d’Atlas");
    expect(step?.description).toBe("Nouvel acquis enregistré.");
    expect(step?.details).toHaveLength(2);
    expect(step?.details.find((detail) => detail.key.endsWith("acq_acc9e86f-136d-4dad-998c"))?.coverage).toBe(
      "UNKNOWN",
    );
    const html = renderToStaticMarkup(
      createElement(ActivityChronology, {
        events: events.map((event) => ({
          ...event,
          nature: "OBSERVED",
          phase: event.phase,
          summary: event.summary,
          createdAt: "2026-12-16T12:00:00Z",
        })),
      }),
    );
    expect(html).toContain("Capitalisation — Objectif et périmètre d’Atlas");
  });

  it("keeps the activity history link when the assistant bubble is empty", () => {
    const html = renderToStaticMarkup(
      createElement(NoraConversation, {
        messages: [
          { id: "msg_user", role: "user", content: "Bonjour", status: "COMPLETE" },
          { id: "msg_nora", role: "assistant", content: "", status: "INTERRUPTED" },
        ],
        draft: "",
        onDraft: () => undefined,
        onSend: () => undefined,
        activityHistoryBase: "/api/projects/proj_test/turns",
        projections: [
          {
            messageId: "msg_nora",
            turnCommandId: "tcmd_empty",
            status: "UNKNOWN",
            finalized: true,
            actionable: false,
            choices: [],
            references: [],
          },
        ],
      }),
    );
    expect(html).toContain("data-testid=\"nora-activity-history\"");
    expect(html).toContain("Activité de cette réponse");
    expect(html).not.toContain("nora-msg-assistant");
  });

  it("names a bilan consultation from the attested contract title and keeps the section", () => {
    const title = "Investigation de la chaîne d'autorité";
    expect(
      formatSourceActivitySummary({
        kind: "REPORT",
        coverage: "CONSULTED",
        title,
        ref: "bilan:efx_1:synthesis",
        executedOperation: "read_realization_bilan",
      }),
    ).toBe(`Consultation du bilan — ${title}`);
    expect(
      formatSourceActivitySummary({
        kind: "REPORT",
        coverage: "CONSULTED",
        title: null,
        executedOperation: "read_realization_bilan",
      }),
    ).toBe("Consultation du bilan");
    const view = projectActivityPresentation({
      active: false,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [
        {
          sequence: 1,
          phase: "nora.operation.engaged",
          status: "RUNNING",
          summary: "Relire la synthèse",
          detail: {
            operation: "read_realization_bilan",
            operationId: "op-bilan",
            activityTitle: "Bilan projet",
            activityPurpose: "Relire la synthèse",
          },
        },
        {
          sequence: 2,
          phase: "nora.source.report",
          status: "COMPLETED",
          sourceRef: "bilan:efx_1:synthesis",
          detail: {
            operation: "read_realization_bilan",
            operationId: "op-bilan",
            kind: "REPORT",
            coverage: "CONSULTED",
            title,
            ref: "bilan:efx_1:synthesis",
          },
        },
      ],
    });
    expect(view.steps[0]?.title).toBe(`Consultation du bilan — ${title}`);
    expect(view.steps[0]?.details[0]?.title).toBe(`${title} — synthèse`);
  });

  it("keeps SDK and Review Handoff consultations distinct", () => {
    expect(
      formatSourceActivitySummary({
        kind: "REPORT",
        coverage: "CONSULTED",
        title: "rapport SDK — Contrat A",
        executedOperation: "read_recorded_realization",
      }),
    ).toBe("Consultation — rapport SDK — Contrat A");
    expect(
      formatSourceActivitySummary({
        kind: "REPORT",
        coverage: "CONSULTED",
        title: "Review Handoff — Contrat B",
        executedOperation: "read_recorded_realization",
      }),
    ).toBe("Consultation — Review Handoff — Contrat B");
    expect(
      formatSourceActivitySummary({
        kind: "REPORT",
        coverage: "DENIED",
        title: null,
        executedOperation: "read_realization_bilan",
      }),
    ).toBe("Consultation refusée");
  });
});
