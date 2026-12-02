import { describe, expect, it } from "vitest";
import {
  finalizeEditedDictation,
  reconcileProviderUpdate,
} from "@/domains/conversation/composer-dictation-reconcile";

describe("dictation interactive reconciliation", () => {
  it("EDIT-01 keeps an untouched transcript equal to the provider text", () => {
    const first = reconcileProviderUpdate({
      previousProvider: "",
      nextProvider: "bonjour",
      edited: "",
    });
    const second = reconcileProviderUpdate({
      previousProvider: "bonjour",
      nextProvider: "bonjour studio",
      edited: first.text,
    });
    expect(second).toEqual({ text: "bonjour studio", unrecovered: [] });
  });

  it("EDIT-03 keeps a corrected word after the next delta", () => {
    const result = reconcileProviderUpdate({
      previousProvider: "ouvrir un cycle",
      nextProvider: "ouvrir un cycle cadrage",
      edited: "ouvrir un parcours",
    });
    expect(result.text).toBe("ouvrir un parcours cadrage");
    expect(result.unrecovered).toEqual([]);
  });

  it("EDIT-04 does not restore a word deleted by the pilot", () => {
    const completed = reconcileProviderUpdate({
      previousProvider: "hello world",
      nextProvider: "hello world",
      edited: "hello",
    });
    expect(completed.text).toBe("hello");
    const later = reconcileProviderUpdate({
      previousProvider: "hello world",
      nextProvider: "hello world again",
      edited: "hello",
    });
    expect(later.text).toBe("hello again");
    expect(later.text).not.toContain("world");
  });

  it("EDIT-05 keeps a manual insertion when dictation continues", () => {
    const result = reconcileProviderUpdate({
      previousProvider: "hello world",
      nextProvider: "hello world again",
      edited: "hello EXTRA world",
    });
    expect(result.text).toContain("EXTRA");
    expect(result.text).toContain("again");
    expect(result.text.indexOf("EXTRA")).toBeLessThan(result.text.indexOf("again"));
  });

  it("EDIT-06 appends a new fragment once, in order", () => {
    const result = reconcileProviderUpdate({
      previousProvider: "alpha",
      nextProvider: "alpha beta",
      edited: "alpha",
    });
    expect(result.text).toBe("alpha beta");
    expect(result.text.match(/beta/g)).toHaveLength(1);
  });

  it("EDIT-07 keeps the pilot correction when the same item is revised", () => {
    const result = reconcileProviderUpdate({
      previousProvider: "hello world",
      nextProvider: "hello monde",
      edited: "hello planète",
    });
    expect(result.text).toBe("hello planète");
    expect(result.unrecovered).toEqual(["monde"]);
  });

  it("EDIT-08 finalisation keeps the baseline, the correction and the new fragment", () => {
    const finalized = finalizeEditedDictation({
      baseline: "brouillon initial",
      insertOffset: "brouillon initial".length,
      previousProvider: "ouvrir un cycle",
      serverTranscript: "ouvrir un cycle cadrage",
      edited: "ouvrir un parcours",
      serverPartial: false,
    });
    expect(finalized.draft).toBe("brouillon initial ouvrir un parcours cadrage");
    expect(finalized.partial).toBe(false);
    expect(finalized.draft.startsWith("brouillon initial")).toBe(true);
  });

  it("EDIT-08 partial stays partial and does not drop an unrecovered complement", () => {
    const finalized = finalizeEditedDictation({
      baseline: "base",
      insertOffset: 4,
      previousProvider: "hello world",
      serverTranscript: "hello monde",
      edited: "hello planète",
      serverPartial: false,
    });
    expect(finalized.draft).toBe("base hello planète");
    expect(finalized.partial).toBe(true);
    expect(finalized.unrecovered).toEqual(["monde"]);
  });

  it("EDIT-09 cancel is not finalisation: an empty edited transcript restores the baseline", () => {
    const cancelled = finalizeEditedDictation({
      baseline: "brouillon initial",
      insertOffset: "brouillon initial".length,
      previousProvider: "texte session",
      serverTranscript: null,
      edited: "",
      serverPartial: false,
    });
    expect(cancelled.draft).toBe("brouillon initial");
  });
});
