import { describe, expect, it } from "vitest";
import { bilanReadMatchesSelection } from "@/components/figma/CanonicalBilanReading";

describe("canonical bilan selection", () => {
  it("rejects a late reading once another attempt is current", () => {
    expect(bilanReadMatchesSelection({
      requestAttemptId: "attempt-a",
      selectedAttemptId: "attempt-a",
      requestSeq: 1,
      currentSeq: 2,
    })).toBe(false);
    expect(bilanReadMatchesSelection({
      requestAttemptId: "attempt-a",
      selectedAttemptId: "attempt-b",
      requestSeq: 2,
      currentSeq: 2,
    })).toBe(false);
    expect(bilanReadMatchesSelection({
      requestAttemptId: "attempt-b",
      selectedAttemptId: "attempt-b",
      requestSeq: 2,
      currentSeq: 2,
    })).toBe(true);
  });
});
