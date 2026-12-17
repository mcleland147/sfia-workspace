import { describe, expect, it, afterEach } from "vitest";
import {
  buildCognitivePolicy,
  TEST_BOUNDARY_BUDGETS,
  OPERATIONAL_BUDGETS_PROVISIONAL,
  createSharedToolBudget,
  maxTurnsForPolicy,
  resolveProfileType,
} from "@/domains/conversation/cognitive-policy";
import { StudioError } from "@/lib/http-errors";

describe("cognitive policy — TEST vs OPERATIONAL separation", () => {
  const prev = process.env.SFIA_COG_PROFILE_TYPE;
  const prevLane = process.env.STUDIO_LANE;
  afterEach(() => {
    if (prev === undefined) delete process.env.SFIA_COG_PROFILE_TYPE;
    else process.env.SFIA_COG_PROFILE_TYPE = prev;
    if (prevLane === undefined) delete process.env.STUDIO_LANE;
    else process.env.STUDIO_LANE = prevLane;
  });

  it("C14/C23: length must NOT route profile; tools stay available (Lot D5)", () => {
    const prevPolicy = process.env.SFIA_COG_PROVISIONAL_POLICY;
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    try {
      const s = buildCognitivePolicy("C'est quoi un sas ?", "TEST_BOUNDARY");
      expect(s.profile).toBe("analyse");
      expect(s.effortRequested).toBe("medium");
      expect(s.modelRequested).toBe("gpt-6-luna");
      expect(s.reasonCodes).toContain("COG_INITIAL_LUNA_FIRST_DEV");
      expect(s.toolAllowlist.length).toBeGreaterThan(0);
      expect(s.budgets.maxD4ToolCalls).toBeGreaterThan(0);

      const mid =
        "Voici un énoncé volontairement plus long afin d'exercer le budget analyse sans aucun verbe métier déclencheur, uniquement par longueur de texte utilisateur. ";
      const a = buildCognitivePolicy(mid, "TEST_BOUNDARY");
      expect(a.profile).toBe("analyse");
      expect(a.effortRequested).toBe("medium");
      expect(a.toolAllowlist.length).toBeGreaterThan(0);

      // C14 Morris: message length ≠ investigation/high. Semantic hints do.
      const long = "x".repeat(601);
      const i = buildCognitivePolicy(long, "TEST_BOUNDARY");
      expect(i.profile).toBe("analyse");
      expect(i.effortRequested).toBe("medium");

      const hinted = buildCognitivePolicy(long, "TEST_BOUNDARY", {
        profileHint: "investigation",
      });
      expect(hinted.profile).toBe("investigation");
      // DEV v0.2 starts on Luna. Luna high is candidate-only → same-model downgrade.
      expect(hinted.modelRequested).toBe("gpt-6-luna");
      expect(hinted.effortRequested).toBe("medium");
      expect(hinted.reasonCodes).toContain("RESOURCE_FALLBACK_EFFORT_DOWNGRADE");
    } finally {
      if (prevPolicy === undefined) delete process.env.SFIA_COG_PROVISIONAL_POLICY;
      else process.env.SFIA_COG_PROVISIONAL_POLICY = prevPolicy;
    }
  });

  it("TEST_BOUNDARY budgets stay artificial and distinct from OPERATIONAL_PROVISIONAL", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROFILE_TYPE = "TEST_BOUNDARY";
    const mid =
      "Voici un énoncé volontairement plus long afin d'exercer le budget analyse sans aucun verbe métier déclencheur, uniquement par longueur de texte utilisateur. ";
    const t = buildCognitivePolicy(mid);
    expect(t.profileType).toBe("TEST_BOUNDARY");
    expect(t.budgets.wallClockMs).toBe(TEST_BOUNDARY_BUDGETS.analyse.wallClockMs);
    expect(t.budgets.maxD4CharsReturned).toBe(32_000);

    const o = buildCognitivePolicy(mid, "OPERATIONAL_PROVISIONAL");
    expect(o.profileType).toBe("OPERATIONAL_PROVISIONAL");
    expect(o.budgets.wallClockMs).toBe(OPERATIONAL_BUDGETS_PROVISIONAL.analyse.wallClockMs);
    expect(o.budgets.wallClockMs).toBeGreaterThan(TEST_BOUNDARY_BUDGETS.analyse.wallClockMs);
    expect(o.budgets.maxD4CharsReturned).toBeGreaterThan(32_000);
  });

  it("operational consultation capacity is shared and does not replace the stress ceilings", () => {
    for (const profile of ["simple", "analyse", "investigation"] as const) {
      const budgets = OPERATIONAL_BUDGETS_PROVISIONAL[profile];
      expect(budgets.maxGitToolCalls).toBe(100);
      expect(budgets.maxD4ToolCalls).toBe(50);
      expect(budgets.maxD4CharsReturned).toBe(300_000);
      const shared = createSharedToolBudget(budgets);
      expect(shared.remainingGitCalls).toBe(100);
      expect(shared.remainingCalls).toBe(50);
      expect(shared.remainingChars).toBe(300_000);
      for (let call = 0; call < 13; call += 1) shared.remainingGitCalls -= 1;
      expect(shared.remainingGitCalls).toBe(87);
    }
    expect(TEST_BOUNDARY_BUDGETS.simple.maxGitToolCalls).toBe(6);
    expect(TEST_BOUNDARY_BUDGETS.analyse.maxGitToolCalls).toBe(12);
    expect(TEST_BOUNDARY_BUDGETS.analyse.maxD4ToolCalls).toBe(4);
    expect(TEST_BOUNDARY_BUDGETS.investigation.maxGitToolCalls).toBe(16);
    expect(TEST_BOUNDARY_BUDGETS.investigation.maxD4CharsReturned).toBe(64_000);
    expect(OPERATIONAL_BUDGETS_PROVISIONAL.simple.maxProviderCalls).toBe(2);
    expect(OPERATIONAL_BUDGETS_PROVISIONAL.analyse.wallClockMs).toBe(600_000);
    expect(OPERATIONAL_BUDGETS_PROVISIONAL.investigation.wallClockMs).toBe(1_800_000);
  });

  it("FIX-BUD-01: absent type defaults TEST_BOUNDARY in DEV; fails closed without env on RECETTE", () => {
    process.env.STUDIO_LANE = "DEV";
    delete process.env.SFIA_COG_PROFILE_TYPE;
    expect(resolveProfileType()).toBe("TEST_BOUNDARY");

    process.env.STUDIO_LANE = "RECETTE";
    expect(() => resolveProfileType()).toThrow(StudioError);

    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROFILE_TYPE = "OPERATIONAL_PROVISIONAL";
    expect(resolveProfileType()).toBe("OPERATIONAL_PROVISIONAL");

    // Morris GO 2026-11-24: explicit OPERATIONAL_PROVISIONAL allowed on RECETTE
    process.env.STUDIO_LANE = "RECETTE";
    process.env.SFIA_COG_PROFILE_TYPE = "OPERATIONAL_PROVISIONAL";
    expect(resolveProfileType()).toBe("OPERATIONAL_PROVISIONAL");

    process.env.STUDIO_LANE = "STABLE";
    expect(() => resolveProfileType()).toThrow(/interdit hors STUDIO_LANE=DEV\|RECETTE/);

    process.env.STUDIO_LANE = "PROD";
    expect(() => resolveProfileType()).toThrow(/interdit hors STUDIO_LANE=DEV\|RECETTE/);

    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROFILE_TYPE = "OPERATIONAL_VALIDATED";
    expect(() => resolveProfileType()).toThrow(StudioError);
  });

  it("override OPERATIONAL_PROVISIONAL allowed on RECETTE, refused on STABLE", () => {
    process.env.STUDIO_LANE = "RECETTE";
    expect(resolveProfileType("OPERATIONAL_PROVISIONAL")).toBe("OPERATIONAL_PROVISIONAL");
    process.env.STUDIO_LANE = "STABLE";
    expect(() => resolveProfileType("OPERATIONAL_PROVISIONAL")).toThrow(
      /interdit hors DEV\/RECETTE/,
    );
  });

  it("toolAllowlist includes conversation history read tools", () => {
    const p = buildCognitivePolicy("Cherche un message passé sur le budget.", "TEST_BOUNDARY");
    expect(p.toolAllowlist).toContain("search_conversation_history");
    expect(p.toolAllowlist).toContain("read_conversation_messages");
  });

  it("toolAllowlist includes live PR read tool", () => {
    const p = buildCognitivePolicy("Consulte le statut de la PR #19", "TEST_BOUNDARY");
    expect(p.toolAllowlist).toContain("read_git_pull_request");
  });

  it("exposes native git reads on a realization bilan turn and not read_held_production", () => {
    const p = buildCognitivePolicy("Peux-tu établir le bilan de la réalisation ?", "TEST_BOUNDARY");
    expect(p.toolAllowlist).toContain("read_git_file");
    expect(p.toolAllowlist).toContain("submit_realization_bilan");
    expect(p.toolAllowlist).toContain("read_authorized_contract");
    expect(p.toolAllowlist).not.toContain("read_held_production");
  });

  it("maxTurns follows policy budget without silent hard cap of 12", () => {
    const prevLane = process.env.STUDIO_LANE;
    const prevPolicy = process.env.SFIA_COG_PROVISIONAL_POLICY;
    try {
      process.env.STUDIO_LANE = "DEV";
      process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
      // TEST_BOUNDARY investigation budget is 12 — maxTurns must match, not silently lower.
      // DEV v0.2 starts on Luna. High effort is candidate-only → Luna medium.
      const p = buildCognitivePolicy("x".repeat(601), "TEST_BOUNDARY", {
        profileHint: "investigation",
        effortHint: "high",
      });
      expect(p.profile).toBe("investigation");
      expect(p.modelRequested).toBe("gpt-6-luna");
      expect(p.effortRequested).toBe("medium");
      expect(p.reasonCodes).toContain("RESOURCE_FALLBACK_EFFORT_DOWNGRADE");
      expect(maxTurnsForPolicy(p)).toBe(p.budgets.maxProviderCalls);
      expect(maxTurnsForPolicy(p)).toBe(12);
      // Lot D5: short messages keep analyse tools — never tool-less maxTurns=1.
      const s = buildCognitivePolicy("Merci", "TEST_BOUNDARY");
      expect(s.profile).toBe("analyse");
      expect(s.toolAllowlist.length).toBeGreaterThan(0);
      expect(maxTurnsForPolicy(s)).toBeGreaterThanOrEqual(2);
    } finally {
      if (prevLane === undefined) delete process.env.STUDIO_LANE;
      else process.env.STUDIO_LANE = prevLane;
      if (prevPolicy === undefined) delete process.env.SFIA_COG_PROVISIONAL_POLICY;
      else process.env.SFIA_COG_PROVISIONAL_POLICY = prevPolicy;
    }
  });
});
