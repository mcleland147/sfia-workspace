import { describe, expect, it } from "vitest";
import {
  NOMINAL_SDK_MAX_TURNS,
  estimateContextTokens,
  maxTurnsForPolicy,
  selectRecentMessagesForContext,
  type CognitivePolicy,
} from "@/domains/conversation/cognitive-policy";
import {
  acceptConversationalOutput,
  effectIntents,
} from "@/domains/conversation/semantic-qualification";
import { interruptionActivityNotice } from "@/domains/conversation/turn-projection";

function policy(profileType: CognitivePolicy["profileType"], calls: number): CognitivePolicy {
  return {
    policyVersion: "test",
    profileType,
    profile: "analyse",
    modelRequested: "gpt-6-luna",
    modelApplied: null,
    effortRequested: "medium",
    effortApplied: null,
    reasonCodes: [],
    budgets: {
      maxProviderCalls: calls,
      maxD4ToolCalls: 2,
      maxGitToolCalls: 2,
      wallClockMs: 1000,
      maxD4CharsReturned: 1000,
    },
    toolAllowlist: [],
  } as CognitivePolicy;
}

describe("nominal SDK turns", () => {
  it("gives 32 turns to every operational profile", () => {
    for (const calls of [2, 8, 8]) {
      expect(maxTurnsForPolicy(policy("OPERATIONAL_PROVISIONAL", calls))).toBe(
        NOMINAL_SDK_MAX_TURNS,
      );
    }
  });

  it("keeps the test boundary on the historical call budget", () => {
    expect(maxTurnsForPolicy(policy("TEST_BOUNDARY", 4))).toBe(4);
    expect(maxTurnsForPolicy(policy("TEST_BOUNDARY", 12))).toBe(12);
  });

  it("keeps a bounded specialist off the nominal ceiling", () => {
    expect(
      maxTurnsForPolicy(policy("OPERATIONAL_PROVISIONAL", 8), {
        boundedSpecialist: true,
        specialistMaxTurns: 2,
      }),
    ).toBe(2);
  });
});

describe("recent conversational context", () => {
  it("keeps complete messages in chronological order inside the envelope", () => {
    const messages = [
      { id: "m1", role: "user", content: "premier", ordinal: 1, status: "COMPLETE" },
      { id: "m2", role: "assistant", content: "deuxième", ordinal: 2, status: "COMPLETE" },
      { id: "m3", role: "user", content: "courant", ordinal: 3, status: "COMPLETE" },
    ];
    const selected = selectRecentMessagesForContext(messages, "m3", 12_000);
    expect(selected.included.map((m) => m.id)).toEqual(["m1", "m2"]);
    expect(selected.omitted).toEqual([]);
    expect(selected.included[0]?.content).toBe("premier");
  });

  it("does not pretend a message was read when it does not fit", () => {
    const huge = "x".repeat(estimateContextTokens("x") * 3 * 50);
    const messages = [
      { id: "old", role: "user", content: "court", ordinal: 1, status: "COMPLETE" },
      { id: "huge", role: "assistant", content: huge, ordinal: 2, status: "COMPLETE" },
      { id: "now", role: "user", content: "courant", ordinal: 3, status: "COMPLETE" },
    ];
    const selected = selectRecentMessagesForContext(messages, "now", 30);
    expect(selected.included.map((m) => m.id)).toEqual(["old"]);
    expect(selected.omitted.map((m) => m.id)).toEqual(["huge"]);
  });
});

describe("proportionate conversational output", () => {
  it("accepts a reply without a global qualification", () => {
    const accepted = acceptConversationalOutput({ replyDraft: "Voici ce que j'ai compris." });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(accepted.value.replyDraft).toContain("compris");
    expect(accepted.value.intents).toEqual([]);
    expect(accepted.droppedEffects).toBe(false);
  });

  it("keeps the reply and drops an invalid operation", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "Je réponds quand même.",
      intents: [{ id: "bad" }],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(accepted.value.replyDraft).toContain("réponds");
    expect(accepted.value.intents).toEqual([]);
    expect(accepted.droppedEffects).toBe(true);
  });

  it("does not invent a reply", () => {
    expect(acceptConversationalOutput({ intents: [] }).ok).toBe(false);
  });

  it("does not qualify an explicit empty string as conversational output", () => {
    const empty = acceptConversationalOutput({ replyDraft: "", intents: [] });
    expect(empty.ok).toBe(false);
    if (empty.ok) return;
    expect(empty.reason).toBe("REPLY_EMPTY");
  });
});

function intent(id: string, dependsOn: string[] = []) {
  return {
    id,
    capabilityId: "d4.create_document" as const,
    mode: "REQUEST_EFFECT" as const,
    parameters: {},
    dependsOn,
  };
}

describe("applicative validation stays in front of effects", () => {
  it("admits one valid operation and keeps the reply", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "Le document peut être préparé.",
      intents: [intent("only")],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(effectIntents(accepted.value).map((item) => item.id)).toEqual(["only"]);
  });

  it("does not execute a cyclic graph", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "Je réponds, sans exécuter ce graphe.",
      intents: [intent("a", ["b"]), intent("b", ["a"])],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(effectIntents(accepted.value)).toEqual([]);
    expect(accepted.value.intentAdmissionRefusals?.length).toBeGreaterThan(0);
  });

  it("does not execute duplicate identifiers", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "Texte conservé.",
      intents: [intent("same"), intent("same")],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(effectIntents(accepted.value)).toEqual([]);
  });

  it("does not execute a refused intent that no longer fits in the diagnostic list", () => {
    const cycle = Array.from({ length: 13 }, (_, index) =>
      intent(`c${index}`, [`c${(index + 1) % 13}`]),
    );
    const accepted = acceptConversationalOutput({
      replyDraft: "Le texte reste, le graphe non.",
      intents: cycle,
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(accepted.value.replyDraft).toContain("texte");
    const diagnosed = new Set(
      (accepted.value.intentAdmissionRefusals ?? []).map((row) => row.intentId),
    );
    for (const item of accepted.value.intents) {
      expect(diagnosed.has(item.id)).toBe(true);
    }
    expect(effectIntents(accepted.value)).toEqual([]);
  });

  it("keeps an independent operation when another intent does not parse", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "Une opération reste valide.",
      intents: [intent("good"), { id: "bad" }],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(effectIntents(accepted.value).map((item) => item.id)).toEqual(["good"]);
    expect(accepted.droppedEffects).toBe(true);
  });
});

describe("interruptions are not phrases", () => {
  it("names a schema failure without speaking as Nora", () => {
    const notice = interruptionActivityNotice("PROVIDER_SCHEMA_OR_OUTPUT", false);
    expect(notice).toMatch(/n'a pas pu être validée/i);
    expect(notice).not.toMatch(/qualification structurée/i);
    expect(notice).not.toMatch(/^J'ai /);
  });
});
