import { describe, expect, it } from "vitest";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  projectStudioEffects,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";

function envelope(parameters: Record<string, unknown>) {
  return validateNoraTurnQualification({
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    goal: "Merge documentaire",
    replyDraft: "Je qualifie le merge.",
    cognitiveWorkRelation: "MATERIAL_CHANGE",
    workDisposition: "COMPLETE",
    investigationSufficiency: "SUFFICIENT",
    intents: [
      {
        id: "merge",
        capabilityId: "d7.merge_publication",
        mode: "REQUEST_EFFECT",
        summary: "Merger la PR documentaire",
        parameters,
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
    ],
  });
}

describe("structured merge qualification", () => {
  it("uses the qualified PR and does not treat an open condition as immediate", () => {
    const validated = envelope({
      prNumber: 42,
      repositoryFullName: "org/repo",
      effectCondition: "après la revue",
      effectConditionStatus: "OPEN",
    });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    const merge = projectStudioEffects(validated.value).merge;
    expect(merge.prNumber).toBe(42);
    expect(merge.repositoryHint).toBe("org/repo");
    expect(merge.wantsMerge).toBe(false);
    expect(merge.conditionStatus).toBe("OPEN");
  });

  it("does not treat a declared satisfaction as a proven condition", () => {
    const validated = envelope({
      prNumber: 43,
      effectConditionStatus: "SATISFIED",
      effectCondition: "tests verts",
    });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    const merge = projectStudioEffects(validated.value).merge;
    expect(merge.wantsMerge).toBe(false);
    expect(merge.conditionStatus).toBe("SATISFIED");
  });

  it("does not treat a missing status as an explicit absence of condition", () => {
    const validated = envelope({ prNumber: 45 });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    const merge = projectStudioEffects(validated.value).merge;
    expect(merge.conditionStatus).toBe("UNQUALIFIED");
    expect(merge.wantsMerge).toBe(false);
  });

  it("admits an immediate merge only when no condition is declared", () => {
    const validated = envelope({ prNumber: 44, effectConditionStatus: "NONE" });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;
    expect(projectStudioEffects(validated.value).merge.wantsMerge).toBe(true);
  });
});
