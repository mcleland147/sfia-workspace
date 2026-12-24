import { describe, expect, it } from "vitest";
import { projectActivityPresentation } from "@/domains/conversation/activity-labels";

function engaged(operation: string, activityTitle: string) {
  return {
    sequence: 1,
    phase: "nora.operation.engaged",
    status: "RUNNING",
    summary: activityTitle,
    detail: {
      operation,
      operationId: `op-${operation}`,
      activityTitle,
      activityPurpose: "Consulter le résultat enregistré",
    },
  };
}

describe("realization activity fallback", () => {
  it("does not present Nora's generic title as an attested owner title", () => {
    const bilan = projectActivityPresentation({
      active: true,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [engaged("read_realization_bilan", "Bilan Atlas")],
    });
    const sdk = projectActivityPresentation({
      active: true,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [engaged("read_recorded_realization", "Rapport SDK Atlas")],
    });
    const listed = projectActivityPresentation({
      active: true,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [engaged("list_project_realizations", "Réalisation Atlas")],
    });
    expect(bilan.steps[0]?.title).toBe("Consultation du bilan");
    expect(sdk.steps[0]?.title).toBe("Consultation d'une réalisation");
    expect(listed.steps[0]?.title).toBe("Identification des réalisations");
    expect(bilan.steps[0]?.title).not.toBe("Bilan Atlas");
  });

  it("shows the attested preparation phase without inventing a consultation", () => {
    const view = projectActivityPresentation({
      active: true,
      startedAt: "2026-12-24T14:30:00.000Z",
      events: [
        {
          sequence: 1,
          phase: "nora.context.prepare",
          status: "RUNNING",
          summary: "Préparation du contexte du projet",
          detail: {
            kind: "TECHNICAL_PHASE",
            activityTitle: "Préparation du contexte du projet",
          },
        },
      ],
    });
    expect(view.title).toBe("Préparation du contexte du projet");
    expect(view.steps.some((step) => /Consultation Git/i.test(step.title))).toBe(false);
  });

  it("enriches the detailed step when an attested source title arrives", () => {
    const view = projectActivityPresentation({
      active: false,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [
        engaged("read_realization_bilan", "Bilan Atlas"),
        {
          sequence: 2,
          phase: "nora.source.report",
          status: "COMPLETED",
          sourceRef: "bilan:efx_1:synthesis",
          detail: {
            operation: "read_realization_bilan",
            operationId: "op-read_realization_bilan",
            kind: "REPORT",
            coverage: "CONSULTED",
            title: "Investigation de la chaîne d'autorité",
            ref: "bilan:efx_1:synthesis",
          },
        },
      ],
    });
    expect(view.steps[0]?.title).toBe("Consultation du bilan — Investigation de la chaîne d'autorité");
    expect(view.steps[0]?.details[0]?.title).toContain("synthèse");
  });
});
