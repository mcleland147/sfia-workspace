import { describe, expect, it } from "vitest";
import { mergeSourceObservations } from "@/domains/conversation/investigation-state";
import { createToolSourceJournal, recordToolSource } from "@/domains/conversation/tool-source-journal";

describe("source title merge", () => {
  it("keeps a newly attested title when the prior observation is otherwise identical", () => {
    const prior = {
      kind: "REPORT" as const,
      ref: "bilan:efx_1",
      coverage: "DISCOVERED" as const,
      notes: "INDEX",
      executedOperation: "read_realization_bilan",
      versionOrSha: null,
    };
    const merged = mergeSourceObservations([prior], {
      ...prior,
      title: "Investigation de la chaîne d'autorité",
    });
    expect(merged[0]?.title).toBe("Investigation de la chaîne d'autorité");
  });

  it("records the attested title on a journal seeded with the same untitled source", () => {
    const journal = createToolSourceJournal({
      initialSources: [
        {
          kind: "REPORT",
          ref: "bilan:efx_1",
          coverage: "DISCOVERED",
          notes: "INDEX",
          executedOperation: "read_realization_bilan",
        },
      ],
    });
    const seen: Array<string | null | undefined> = [];
    journal.onRecord = (entry) => seen.push(entry.title);
    recordToolSource(journal, {
      kind: "REPORT",
      ref: "bilan:efx_1",
      coverage: "DISCOVERED",
      title: "Investigation de la chaîne d'autorité",
      notes: "INDEX",
      executedOperation: "read_realization_bilan",
    });
    expect(journal.entries[0]?.title).toBe("Investigation de la chaîne d'autorité");
    expect(seen).toEqual(["Investigation de la chaîne d'autorité"]);
  });
});
