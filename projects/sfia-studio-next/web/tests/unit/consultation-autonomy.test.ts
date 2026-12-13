import { describe, expect, it } from "vitest";
import {
  admitConsultationExtension,
  consultationCharsConsumed,
  refundConsultationChars,
  reserveConsultationChars,
} from "@/domains/conversation/consultation-budget";
import { createSharedToolBudget, buildCognitivePolicy, OPERATIONAL_CONSULTATION_CAPACITY } from "@/domains/conversation/cognitive-policy";
import { buildConsultationExtensionTool } from "@/domains/conversation/consultation-extension-tool";
import { pageDecisionIndex } from "@/domains/conversation/decision-read-tools";
import { buildRealizationDiscoveryTools } from "@/domains/conversation/realization-discovery-tools";

describe("consultation accounting", () => {
  it("keeps the initial envelope and does not grant it automatically", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
      maxGitToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxGitToolCalls,
      wallClockMs: 600_000,
      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
    });
    expect(budget.remainingChars).toBe(300_000);
    expect(budget.grantedChars).toBe(0);
    expect(consultationCharsConsumed(budget, 300_000)).toBe(0);
  });

  it("measures consumption after an admitted extension without erasing what was already read", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 100,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    budget.remainingChars = 0;
    expect(consultationCharsConsumed(budget, 300_000)).toBe(300_000);
    const admitted = admitConsultationExtension(budget, {
      chars: 1_000,
      sourceRef: "efx_1:sdk",
      offset: 64_000,
    });
    expect(admitted).toMatchObject({ admitted: true, granted: 1_000 });
    expect(consultationCharsConsumed(budget, 300_000)).toBe(300_000);
    budget.remainingChars -= 1_000;
    expect(consultationCharsConsumed(budget, 300_000)).toBe(301_000);
  });

  it("refuses a repeated page and a request larger than one text window", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 100,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    expect(admitConsultationExtension(budget, {
      chars: 64_001,
      sourceRef: "efx_1:sdk",
      offset: 0,
    })).toMatchObject({ admitted: false, reason: "EXTENSION_SIZE_REFUSED" });
    expect(admitConsultationExtension(budget, {
      chars: 100,
      sourceRef: "efx_1:sdk",
      offset: 0,
    }).admitted).toBe(true);
    expect(admitConsultationExtension(budget, {
      chars: 100,
      sourceRef: "efx_1:sdk",
      offset: 0,
    })).toMatchObject({ admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" });
  });

  it("reserves shared characters before a concurrent read can snapshot them", () => {
    const shared = { remainingChars: 1_000, grantedChars: 0, grantKeys: [] as string[] };
    const first = reserveConsultationChars(shared, 400);
    const second = reserveConsultationChars(shared, 400);
    expect(first).toBe(400);
    expect(second).toBe(400);
    expect(shared.remainingChars).toBe(200);
    refundConsultationChars(shared, 50);
    expect(shared.remainingChars).toBe(250);
    expect(consultationCharsConsumed(shared, 1_000)).toBe(750);
  });
});

describe("ordinary consultation exposure", () => {
  it("offers realization, decision, trajectory and extension tools on the operational allowlist", () => {
    process.env.STUDIO_LANE = "DEV";
    const policy = buildCognitivePolicy("Que disent les réalisations et les décisions de ce projet ?");
    for (const name of [
      "list_project_realizations",
      "read_recorded_realization",
      "list_project_decisions",
      "read_project_decision",
      "read_project_trajectory",
      "request_consultation_extension",
    ]) {
      expect(policy.toolAllowlist).toContain(name);
    }
    const [listTool] = buildRealizationDiscoveryTools({ pilotId: "plt", projectId: "prj" });
    expect(listTool.description).not.toContain("pilot named");
    expect(listTool.description).toContain("complementary sources");
    const extension = buildConsultationExtensionTool({
      remainingChars: 300_000,
      grantedChars: 0,
      grantKeys: [],
    });
    expect(extension.name).toBe("request_consultation_extension");
  });

  it("keeps a historical decision distinct from an applicable one", () => {
    const page = pageDecisionIndex([
      {
        id: "hdec_old",
        kind: "record",
        state: "SUPERSEDED",
        scope: "project",
        statement: "ancienne décision longue",
        objectRef: "obj",
        sourceKind: "pilot",
        sourceRef: null,
        supersedesDecisionId: null,
        revokesDecisionId: null,
        liftsRestrictionId: null,
        effectiveAt: new Date("2026-01-01T00:00:00.000Z"),
        createdAt: new Date("2026-01-01T00:00:00.000Z"),
      },
    ], 0);
    expect(page.items[0]?.applicable).toBe(false);
    expect(page.items[0]?.statementChars).toBe("ancienne décision longue".length);
    expect(JSON.stringify(page.items[0])).not.toContain("ancienne décision longue");
    expect(page.note).toMatch(/historiques/);
  });
});
