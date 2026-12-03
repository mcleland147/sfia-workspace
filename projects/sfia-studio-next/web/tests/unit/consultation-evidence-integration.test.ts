import { describe, expect, it } from "vitest";
import { cognitiveProgressFingerprint } from "@/domains/conversation/cognitive-conductor";
import { noteGitToolSource } from "@/domains/conversation/git-activity-note";
import { formatInvestigationContinuationContext } from "@/domains/conversation/investigation-continuation";
import {
  coverageForListedKey,
  createEmptyInvestigation,
  mergeSourceObservations,
  unionObservedRanges,
} from "@/domains/conversation/investigation-state";
import { mergeInvestigationFromReply } from "@/domains/conversation/run-nora-cognitive-turn";
import {
  createToolSourceJournal,
  seedToolSourceJournal,
} from "@/domains/conversation/tool-source-journal";
import { buildPublicWebFrontierTools } from "@/domains/conversation/public-web-search-frontier";

const URL = "https://example.invalid/scripted-doc";

describe("consultation evidence reaches the producers", () => {
  it("P01 records the web fingerprint and refuses a second open of the same page", async () => {
    const previous = process.env.SFIA_WEB_SEARCH_ENABLED;
    process.env.SFIA_WEB_SEARCH_ENABLED = "1";
    delete process.env.SFIA_WEB_SEARCH_LIVE;
    const journal = createToolSourceJournal();
    const tools = await buildPublicWebFrontierTools({
      budget: { remainingCalls: 3, remainingChars: 8000 },
      sourceJournal: journal,
      attestedDiscoveredUrls: [URL],
      finops: { cognitiveWorkId: "cgw_web", projectId: "proj", ownerPilotId: "pilot" },
    });
    const open = tools.find((tool) => tool.name === "public_web_open_page");
    const first = await (
      open as unknown as { invoke: (ctx: unknown, raw: string) => Promise<Record<string, unknown>> }
    ).invoke(undefined, JSON.stringify({ url: URL }));
    expect(first.status).toBe("AVAILABLE");
    const recorded = journal.entries.find((entry) => entry.ref === URL);
    expect(recorded?.versionOrSha).toBeTruthy();
    expect(recorded?.coverage === "CONSULTED" || recorded?.coverage === "PARTIAL").toBe(true);
    const second = await (
      open as unknown as { invoke: (ctx: unknown, raw: string) => Promise<{ limits?: string[] }> }
    ).invoke(undefined, JSON.stringify({ url: URL }));
    expect(second.limits).toContain("ALREADY_OBSERVED");
    expect(journal.entries.filter((entry) => entry.ref === URL)).toHaveLength(1);
    if (previous === undefined) delete process.env.SFIA_WEB_SEARCH_ENABLED;
    else process.env.SFIA_WEB_SEARCH_ENABLED = previous;
  });

  it("P02 keeps repository, long ref and ranges distinct", () => {
    const journal = createToolSourceJournal();
    const longRef = `git-file:org/alpha:${"src/".repeat(40)}App.ts@main`;
    noteGitToolSource({ sourceJournal: journal }, {
      operation: "read_git_file",
      ref: longRef,
      coverage: "PARTIAL",
      sha: "commit-a",
      ranges: ["10-20"],
    });
    noteGitToolSource({ sourceJournal: journal }, {
      operation: "read_git_file",
      ref: longRef,
      coverage: "PARTIAL",
      sha: "commit-a",
      ranges: ["12-18"],
    });
    noteGitToolSource({ sourceJournal: journal }, {
      operation: "read_git_file",
      ref: "git-file:org/beta:src/App.ts@main",
      coverage: "PARTIAL",
      sha: "commit-b",
      ranges: ["10-20"],
    });
    expect(journal.entries[0]?.ref).toBe(longRef);
    expect(journal.entries[0]?.ranges).toEqual(["10-20"]);
    expect(journal.entries).toHaveLength(2);
    const prior = createEmptyInvestigation("lire app");
    const merged = mergeInvestigationFromReply(
      prior,
      { content: "", status: "COMPLETE", qualification: null, observedToolSources: journal.entries } as never,
      "lire app",
    );
    expect(coverageForListedKey("src/app.ts", merged.sources)).toBe("PARTIAL");
    const collided = mergeSourceObservations(merged.sources, {
      kind: "GIT",
      ref: "git-file:org/other:src/App.ts@main",
      coverage: "CONSULTED",
      versionOrSha: "commit-c",
    });
    expect(coverageForListedKey("src/app.ts", collided)).toBeUndefined();
  });

  it("P04 keeps a consolidated observation through a second merge and a checkpoint copy", () => {
    const journal = createToolSourceJournal();
    noteGitToolSource({ sourceJournal: journal }, {
      operation: "read_git_file",
      ref: "git-file:org/alpha:src/app.ts@main",
      coverage: "CONSULTED",
      sha: "commit-a",
      ranges: ["10-40"],
    });
    noteGitToolSource({ sourceJournal: journal }, {
      operation: "read_git_file",
      ref: "git-file:org/alpha:src/app.ts@main",
      coverage: "PARTIAL",
      sha: "commit-a",
      ranges: ["10-20"],
    });
    const first = journal.entries[0]!;
    const again = mergeSourceObservations([first], first);
    const stored = JSON.parse(JSON.stringify(again)) as typeof again;
    expect(stored[0]?.coverage).toBe("CONSULTED");
    expect(stored[0]?.historicalCoverage).toBe("CONSULTED");
    expect(stored[0]?.lastAttempt).toBe("PARTIAL");
    expect(stored[0]?.versionOrSha).toBe("commit-a");
    expect(stored[0]?.ranges).toEqual(["10-40"]);
  });

  it("P05 an included range does not count as new progress", () => {
    expect(unionObservedRanges(["10-20"], ["12-18"])).toEqual(["10-20"]);
    const base = createEmptyInvestigation("plages");
    const first = {
      ...base,
      sources: mergeSourceObservations([], {
        kind: "GIT",
        ref: "git-file:org/alpha:src/app.ts@main",
        coverage: "PARTIAL",
        versionOrSha: "commit-a",
        ranges: ["10-20"],
      }),
    };
    const included = {
      ...base,
      sources: mergeSourceObservations(first.sources, {
        kind: "GIT",
        ref: "git-file:org/alpha:src/app.ts@main",
        coverage: "PARTIAL",
        versionOrSha: "commit-a",
        ranges: ["12-18"],
      }),
    };
    expect(cognitiveProgressFingerprint(included)).toBe(cognitiveProgressFingerprint(first));
  });

  it("P09 keeps a determinant acquis when the source window no longer fits", () => {
    const state = createEmptyInvestigation("objectif ancien");
    state.conclusions = ["Acquis déterminant ancien: le taux réduit est établi."];
    state.remainingWork = ["vérifier la restriction du document privé"];
    state.questions = [
      {
        id: "q-det",
        text: "Le taux réduit est-il établi ?",
        status: "OPEN",
        importance: "DETERMINANT",
      },
    ];
    state.sources = [
      {
        kind: "D4",
        ref: "document:secret",
        coverage: "DENIED",
        title: "Document privé",
      },
      ...Array.from({ length: 30 }, (_, index) => ({
        kind: "WEB" as const,
        ref: `https://example.invalid/late-${index}`,
        coverage: "DISCOVERED" as const,
        title: `Découverte tardive ${"x".repeat(180)} ${index}`,
      })),
    ];
    const text = formatInvestigationContinuationContext(state, { maxChars: 700 });
    expect(text).toContain("taux réduit est établi");
    expect(text).toContain("vérifier la restriction");
    expect(text).toContain("taux réduit est-il établi");
    expect(text).toContain("Document privé");
  });

  it("seeds a prior reading so the next segment does not treat it as new", () => {
    const journal = createToolSourceJournal();
    seedToolSourceJournal(journal, [
      {
        kind: "WEB",
        ref: URL,
        coverage: "PARTIAL",
        versionOrSha: "fp-1",
        historicalCoverage: "PARTIAL",
        lastAttempt: "PARTIAL",
        ranges: ["c:0-400"],
      },
    ]);
    expect(journal.entries[0]?.versionOrSha).toBe("fp-1");
    expect(journal.entries[0]?.lastAttempt).toBe("PARTIAL");
  });
});
