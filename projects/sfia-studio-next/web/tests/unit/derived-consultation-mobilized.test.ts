import { describe, expect, it } from "vitest";
import {
  directAttemptIdFromStoredTurn,
  mergeMobilizedAttemptIds,
} from "@/domains/knowledge/derived-consultation";

describe("mobilized realization dependencies", () => {
  it("keeps a direct binding and does not inherit a previous turn's mobilized list", () => {
    const stored = JSON.stringify({
      realizationSelection: "dossier:efx_direct:snap:qual",
      mobilizedAttemptIds: ["efx_direct", "efx_older"],
    });
    expect(directAttemptIdFromStoredTurn(stored)).toBe("efx_direct");
    expect(
      mergeMobilizedAttemptIds({
        directSelection: null,
        priorDirectAttemptIds: [directAttemptIdFromStoredTurn(stored) ?? ""],
        knowledgeAttemptIds: ["efx_acquis"],
      }),
    ).toEqual(["efx_direct", "efx_acquis"]);
  });

  it("leaves a turn independent when nothing from a realization was introduced", () => {
    expect(directAttemptIdFromStoredTurn(JSON.stringify({ realizationSelection: null }))).toBeNull();
    expect(
      mergeMobilizedAttemptIds({
        directSelection: "",
        priorDirectAttemptIds: [],
        knowledgeAttemptIds: [],
      }),
    ).toEqual([]);
  });
});
