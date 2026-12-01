import { describe, expect, it } from "vitest";
import {
  attemptIdsIntroducedByStoredTurn,
  directAttemptIdFromStoredTurn,
  mergeMobilizedAttemptIds,
} from "@/domains/knowledge/derived-consultation";
import { heldProductionVisible as visibleReading } from "@/components/figma/RealizationBilan";

describe("mobilized realization dependencies", () => {
  it("carries the direct binding and the dependencies already mobilized by that reply", () => {
    const stored = JSON.stringify({
      realizationSelection: "dossier:efx_direct:snap:qual",
      mobilizedAttemptIds: ["efx_direct", "efx_older"],
    });
    expect(directAttemptIdFromStoredTurn(stored)).toBe("efx_direct");
    expect(attemptIdsIntroducedByStoredTurn(stored)).toEqual(["efx_direct", "efx_older"]);
    expect(
      mergeMobilizedAttemptIds({
        directSelection: null,
        priorAttemptIds: attemptIdsIntroducedByStoredTurn(stored),
        knowledgeAttemptIds: ["efx_acquis"],
      }),
    ).toEqual(["efx_direct", "efx_older", "efx_acquis"]);
  });

  it("does not invent a lineage for a historical turn without stored dependencies", () => {
    const historical = JSON.stringify({ realizationSelection: "dossier:efx_direct:snap:qual" });
    expect(attemptIdsIntroducedByStoredTurn(historical)).toEqual(["efx_direct"]);
    expect(attemptIdsIntroducedByStoredTurn(JSON.stringify({}))).toEqual([]);
    expect(
      mergeMobilizedAttemptIds({
        directSelection: "",
        priorAttemptIds: [],
        knowledgeAttemptIds: [],
      }),
    ).toEqual([]);
  });
});

describe("held production identity", () => {
  const reading = { attemptId: "efx_a", path: "horizon/app/validation.ts", commitSha: "9a7c2d1e4b80" };
  const piece = {
    consultable: true,
    files: [{ path: reading.path, commitSha: reading.commitSha, currentAccess: "authorized" as const }],
  };

  it("shows a body only for the authorized file of the same attempt", () => {
    expect(visibleReading("efx_a", piece, reading)).toBe(true);
    expect(visibleReading("efx_b", piece, reading)).toBe(false);
    expect(visibleReading("efx_a", piece, { ...reading, path: "horizon/app/legacy.ts" })).toBe(false);
    expect(visibleReading("efx_a", { ...piece, consultable: false }, reading)).toBe(false);
    expect(visibleReading("efx_a", {
      consultable: true,
      files: [{ ...piece.files[0]!, currentAccess: "inaccessible" }],
    }, reading)).toBe(false);
    expect(visibleReading("efx_a", piece, null)).toBe(false);
  });
});
