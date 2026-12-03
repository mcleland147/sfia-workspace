import { describe, expect, it } from "vitest";
import { cognitiveProgressFingerprint } from "@/domains/conversation/cognitive-conductor";
import {
  composeInvestigationPartialRestitution,
  formatInvestigationContinuationContext,
} from "@/domains/conversation/investigation-continuation";
import {
  createEmptyInvestigation,
  mergeSourceObservations,
  type InvestigationSourceRef,
} from "@/domains/conversation/investigation-state";
import { mergeInvestigationFromReply } from "@/domains/conversation/run-nora-cognitive-turn";
import {
  createToolSourceJournal,
  recordToolSource,
} from "@/domains/conversation/tool-source-journal";

function source(partial: InvestigationSourceRef): InvestigationSourceRef {
  return partial;
}

describe("consultation coverage and provenance", () => {
  it("keeps a real reading when a later attempt on the same version is partial", () => {
    const journal = createToolSourceJournal();
    recordToolSource(journal, {
      kind: "WEB",
      ref: "https://example.test/iso-14224",
      coverage: "CONSULTED",
      versionOrSha: "rev-a",
      ranges: ["p1-p2"],
    });
    recordToolSource(journal, {
      kind: "WEB",
      ref: "https://example.test/iso-14224",
      coverage: "PARTIAL",
      versionOrSha: "rev-a",
      ranges: ["p1-p2"],
    });
    const kept = journal.entries[0]!;
    expect(kept.coverage).toBe("CONSULTED");
    expect(kept.historicalCoverage).toBe("CONSULTED");
    expect(kept.lastAttempt).toBe("PARTIAL");
    expect(kept.ranges).toEqual(["p1-p2"]);
  });

  it("enriches a discovery and does not give that coverage to another version", () => {
    const discovered = mergeSourceObservations([], source({
      kind: "GIT",
      ref: "git-file:org/repo:src/app.ts@aaa",
      coverage: "DISCOVERED",
      versionOrSha: "aaa",
    }));
    const read = mergeSourceObservations(discovered, source({
      kind: "GIT",
      ref: "git-file:org/repo:src/app.ts@aaa",
      coverage: "CONSULTED",
      versionOrSha: "aaa",
      ranges: ["10-20"],
    }));
    expect(read).toHaveLength(1);
    expect(read[0]?.coverage).toBe("CONSULTED");
    const nextVersion = mergeSourceObservations(read, source({
      kind: "GIT",
      ref: "git-file:org/repo:src/app.ts@bbb",
      coverage: "DISCOVERED",
      versionOrSha: "bbb",
    }));
    expect(nextVersion).toHaveLength(2);
    expect(nextVersion.find((item) => item.versionOrSha === "aaa")?.coverage).toBe("CONSULTED");
    expect(nextVersion.find((item) => item.versionOrSha === "bbb")?.coverage).toBe("DISCOVERED");
  });

  it("keeps the historical reading when access becomes denied", () => {
    const merged = mergeSourceObservations(
      [source({ kind: "D4", ref: "note-1", coverage: "CONSULTED", versionOrSha: "3" })],
      source({ kind: "D4", ref: "note-1", coverage: "DENIED", versionOrSha: "3" }),
    );
    expect(merged[0]?.coverage).toBe("DENIED");
    expect(merged[0]?.historicalCoverage).toBe("CONSULTED");
  });

  it("unions complementary ranges and does not count the same range twice", () => {
    const once = mergeSourceObservations([], source({
      kind: "GIT",
      ref: "git-file:org/repo:src/app.ts@aaa",
      coverage: "PARTIAL",
      versionOrSha: "aaa",
      ranges: ["10-20"],
    }));
    const again = mergeSourceObservations(once, source({
      kind: "GIT",
      ref: "git-file:org/repo:src/app.ts@aaa",
      coverage: "PARTIAL",
      versionOrSha: "aaa",
      ranges: ["10-20", "30-40"],
    }));
    expect(again[0]?.ranges).toEqual(["10-20", "30-40"]);
    const base = createEmptyInvestigation("lire le fichier");
    const first = { ...base, sources: once };
    const repeated = {
      ...base,
      sources: mergeSourceObservations(once, source({
        kind: "GIT",
        ref: "git-file:org/repo:src/app.ts@aaa",
        coverage: "PARTIAL",
        versionOrSha: "aaa",
        ranges: ["10-20"],
      })),
    };
    const extended = { ...base, sources: again };
    expect(cognitiveProgressFingerprint(repeated)).toBe(cognitiveProgressFingerprint(first));
    expect(cognitiveProgressFingerprint(extended)).not.toBe(cognitiveProgressFingerprint(first));
  });

  it("does not merge proofs from another repository or an unknown version", () => {
    const left = mergeSourceObservations([], source({
      kind: "GIT",
      ref: "git-file:org/alpha:src/app.ts@aaa",
      coverage: "CONSULTED",
      versionOrSha: "aaa",
    }));
    const both = mergeSourceObservations(left, source({
      kind: "GIT",
      ref: "git-file:org/beta:src/app.ts@aaa",
      coverage: "PARTIAL",
      versionOrSha: "aaa",
    }));
    expect(both).toHaveLength(2);
    const unversioned = mergeSourceObservations(left, source({
      kind: "GIT",
      ref: "git-file:org/alpha:src/app.ts@aaa",
      coverage: "CONSULTED",
      versionOrSha: null,
    }));
    expect(unversioned).toHaveLength(2);
    expect(unversioned.find((item) => item.versionOrSha === "aaa")?.coverage).toBe("CONSULTED");
    expect(unversioned.find((item) => !item.versionOrSha)?.versionOrSha ?? null).toBeNull();
  });

  it("keeps an older useful conclusion available beside a newer discovery", () => {
    const state = createEmptyInvestigation("taux réduit");
    state.conclusions = [
      "Le taux réduit s'applique aux travaux de rénovation énergétique.",
      ...Array.from({ length: 8 }, (_, index) => `Note récente ${index}`),
    ];
    state.sources = [
      source({ kind: "D4", ref: "journal-ancien", coverage: "CONSULTED", title: "Note ancienne" }),
      ...Array.from({ length: 6 }, (_, index) =>
        source({
          kind: "WEB",
          ref: `https://example.test/${index}`,
          coverage: "DISCOVERED",
          title: `Nouveau ${index}`,
        }),
      ),
    ];
    state.questions = [
      {
        id: "q1",
        text: "Le taux s'applique-t-il ?",
        status: "ANSWERED",
        importance: "DETERMINANT",
        answerSummary: "Oui, pour la rénovation.",
        sourceRefs: ["journal-ancien"],
      },
    ];
    const context = formatInvestigationContinuationContext(state);
    expect(context).toContain("Note ancienne");
    expect(context).toContain("taux réduit");
    expect(context).toContain("non ouvertes");
    expect(context).not.toMatch(/Sources consultées:\n• Web · découverte/i);
  });

  it("does not present a discovered ISO page as a reading", () => {
    const state = createEmptyInvestigation("normes de maintenance");
    state.sources = [
      source({
        kind: "WEB",
        ref: "https://example.test/iso-14224",
        title: "ISO 14224",
        coverage: "DISCOVERED",
      }),
    ];
    const text = composeInvestigationPartialRestitution({ state });
    expect(text).toContain("ISO 14224");
    expect(text).toContain("non ouverte");
    expect(text).not.toMatch(/Lectures effectuées:[\s\S]*ISO 14224/);
  });

  it("merges a later partial through the investigation reply without erasing the reading", () => {
    const prior = createEmptyInvestigation("mission");
    prior.sources = [
      source({ kind: "WEB", ref: "https://example.test/a", coverage: "CONSULTED", versionOrSha: "v1" }),
    ];
    const merged = mergeInvestigationFromReply(
      prior,
      {
        content: "",
        status: "COMPLETE",
        qualification: null,
        observedToolSources: [
          source({ kind: "WEB", ref: "https://example.test/a", coverage: "PARTIAL", versionOrSha: "v1" }),
        ],
      } as never,
      "mission",
    );
    expect(merged.sources[0]?.coverage).toBe("CONSULTED");
    expect(merged.sources[0]?.lastAttempt).toBe("PARTIAL");
  });
});
