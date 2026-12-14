import { describe, expect, it } from "vitest";
import {
  admitConsultationExtension,
  consultationCharsConsumed,
  noteConsultationBoundary,
  refundConsultationChars,
  reserveConsultationChars,
  settleTextConsultation,
} from "@/domains/conversation/consultation-budget";
import { specialistToolNames } from "@/domains/conversation/cognitive-delegation";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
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

  it("refuses an extension while the balance can still pay for a read", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 100,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    noteConsultationBoundary(budget, {
      sourceRef: "decision:hdec_1",
      fingerprint: "a".repeat(64),
      nextOffset: 10,
    });
    expect(admitConsultationExtension(budget, {
      chars: 100,
      sourceRef: "decision:hdec_1",
      offset: 10,
      fingerprint: "a".repeat(64),
    })).toMatchObject({ admitted: false, reason: "BUDGET_STILL_AVAILABLE" });
  });

  it("admits only the page a real read could not finish, then keeps the consumption", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 100,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    budget.remainingChars = 500;
    const text = "décision ".repeat(2_000);
    let page: Record<string, unknown> = {};
    for (let step = 0; step < 4 && budget.remainingChars > 0; step += 1) {
      page = settleTextConsultation({
        budget,
        content: text,
        offset: typeof page.nextCharOffset === "number" ? page.nextCharOffset : 0,
        sourceRef: "decision:hdec_1",
        fingerprint: "b".repeat(64),
        compose: (view) => ({ found: true, sourceRef: "decision:hdec_1", fingerprint: "b".repeat(64), ...view }),
      });
    }
    expect(budget.remainingChars).toBeGreaterThan(0);
    expect(budget.remainingChars).toBeLessThan(1_000);
    expect(typeof page.nextCharOffset).toBe("number");
    expect(admitConsultationExtension(budget, {
      chars: 1_000,
      sourceRef: "invented",
      offset: 0,
    })).toMatchObject({ admitted: false, reason: "SOURCE_NOT_ESTABLISHED" });
    expect(admitConsultationExtension(budget, {
      chars: 1_000,
      sourceRef: "decision:hdec_1",
      offset: 0,
      fingerprint: "b".repeat(64),
    })).toMatchObject({ admitted: false, reason: "OFFSET_NOT_ESTABLISHED" });
    expect(admitConsultationExtension(budget, {
      chars: 1_000,
      sourceRef: "decision:hdec_1",
      offset: page.nextCharOffset as number,
    })).toMatchObject({ admitted: false, reason: "IDENTITY_MISMATCH" });
    expect(admitConsultationExtension(budget, {
      chars: 64_001,
      sourceRef: "decision:hdec_1",
      offset: page.nextCharOffset as number,
    })).toMatchObject({ admitted: false, reason: "EXTENSION_SIZE_REFUSED" });
    const admitted = admitConsultationExtension(budget, {
      chars: 1_000,
      sourceRef: "decision:hdec_1",
      offset: page.nextCharOffset as number,
      fingerprint: "c".repeat(64),
    });
    expect(admitted).toMatchObject({ admitted: false, reason: "IDENTITY_MISMATCH" });
    const granted = admitConsultationExtension(budget, {
      chars: 1_000,
      sourceRef: "decision:hdec_1",
      offset: page.nextCharOffset as number,
      fingerprint: "b".repeat(64),
    });
    expect(granted).toMatchObject({ admitted: true, granted: 1_000 });
    const consumedAtGrant = consultationCharsConsumed(budget, 300_000);
    budget.remainingChars -= 1_000;
    expect(consultationCharsConsumed(budget, 300_000)).toBe(consumedAtGrant + 1_000);
    expect(admitConsultationExtension(budget, {
      chars: 100,
      sourceRef: "decision:hdec_1",
      offset: page.nextCharOffset as number,
      fingerprint: "b".repeat(64),
    })).toMatchObject({ admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" });
    expect(admitConsultationExtension(budget, {
      chars: 100,
      sourceRef: "decision:hdec_1",
      offset: page.nextCharOffset as number,
    }, { aborted: true })).toMatchObject({ admitted: false, reason: "TURN_AUTHORITY_CLOSED" });
  });

  it("keeps a shared balance exact when two reads overlap on the await", async () => {
    const shared = { remainingChars: 1_000, grantedChars: 0, grantKeys: [] as string[] };
    let ready = 0;
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const read = async () => {
      const held = reserveConsultationChars(shared, 600);
      ready += 1;
      if (ready === 2) release();
      await gate;
      refundConsultationChars(shared, 100);
      return held;
    };
    const [first, second] = await Promise.all([read(), read()]);
    expect(first + second).toBe(1_000);
    expect(shared.remainingChars).toBe(200);
    expect(consultationCharsConsumed(shared, 1_000)).toBe(800);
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

  it("returns a short text with its metadata instead of refusing the page", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 100,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    const text = `ligne "citée" \\ fin`;
    const page = settleTextConsultation({
      budget,
      content: text,
      maxChars: 8,
      sourceRef: "decision:hdec_short",
      fingerprint: "e".repeat(64),
      compose: (view) => ({
        found: true,
        decisionId: "hdec_short",
        state: "SUPERSEDED",
        applicable: false,
        fingerprint: "e".repeat(64),
        sourceRef: "decision:hdec_short",
        ...view,
      }),
    });
    expect(page.coverage).not.toBe("DENIED");
    expect(page.applicable).toBe(false);
    expect(page.state).toBe("SUPERSEDED");
    expect(String(page.excerpt).length).toBeGreaterThan(0);
    expect(String(page.excerpt).length).toBeLessThanOrEqual(8);
    expect(budget.remainingChars).toBeLessThan(300_000);
  });

  it("reconstructs a text from successive pages without a gap", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 100,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    const text = "abcdefghij".repeat(20);
    let offset = 0;
    let gathered = "";
    for (let step = 0; step < 30 && offset < text.length; step += 1) {
      const page = settleTextConsultation({
        budget,
        content: text,
        offset,
        maxChars: 25,
        sourceRef: "decision:hdec_pages",
        fingerprint: "f".repeat(64),
        compose: (view) => ({ sourceRef: "decision:hdec_pages", fingerprint: "f".repeat(64), ...view }),
      });
      expect(page.coverage).not.toBe("DENIED");
      gathered += String(page.excerpt);
      if (page.nextCharOffset == null) break;
      expect(page.nextCharOffset).toBe(offset + String(page.excerpt).length);
      offset = page.nextCharOffset as number;
    }
    expect(gathered).toBe(text);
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
    expect(specialistToolNames("documents", [])).not.toContain("request_consultation_extension");
    expect(specialistToolNames("documents", ["doc"])).not.toContain("read_project_decision");
    expect(specialistToolNames("git_read", [])).not.toContain("list_project_realizations");
    const journal = createToolSourceJournal();
    const recorded = settleTextConsultation({
      content: "orientation retenue",
      sourceRef: "trajectory:trj_1@1",
      fingerprint: "d".repeat(64),
      compose: (view) => ({ status: "RETAINED", sourceRef: "trajectory:trj_1@1", ...view }),
      budget: undefined,
    });
    expect(recorded.coverage).toBe("COMPLETE");
    expect(recorded.status).toBe("RETAINED");
    expect(journal.entries).toHaveLength(0);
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
