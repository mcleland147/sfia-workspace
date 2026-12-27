import { describe, expect, it } from "vitest";
import { cognitiveProgressFingerprint } from "@/domains/conversation/cognitive-conductor";
import { aggregateEstimatedCost } from "@/domains/finops/usage-projection";
import { projectActivityLabel, sourceActivityRecord } from "@/domains/conversation/activity-labels";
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
import { getWebPageSession } from "@/domains/conversation/public-web-page-session";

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
    expect(recorded?.ranges?.[0]).toMatch(/^c:0-\d+$|^[0-9]+-[0-9]+$/);
    expect(recorded?.coverage === "CONSULTED" || recorded?.coverage === "PARTIAL").toBe(true);
    const second = await (
      open as unknown as { invoke: (ctx: unknown, raw: string) => Promise<{ limits?: string[] }> }
    ).invoke(undefined, JSON.stringify({ url: URL }));
    expect(second.limits).toContain("ALREADY_OBSERVED");
    expect(journal.operations.webOpen).toBe(1);
    expect(journal.operations.webReuse).toBe(1);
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
    expect(journal.entries[0]?.executedOperation).toBe("read_git_file");
    expect(journal.entries[0]?.ref).toBe(longRef);
    expect(journal.entries[0]?.ranges).toEqual(["10-20"]);
    expect(journal.entries).toHaveLength(2);
    const prior = createEmptyInvestigation("lire app");
    const merged = mergeInvestigationFromReply(
      prior,
      { content: "", status: "COMPLETE", qualification: null, observedToolSources: journal.entries } as never,
      "lire app",
    );
    expect(coverageForListedKey("src/app.ts", merged.sources)).toBeUndefined();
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

  it("B-R01 reopens a page after the session expires and refuses a restricted URL", async () => {
    const previous = process.env.SFIA_WEB_SEARCH_ENABLED;
    process.env.SFIA_WEB_SEARCH_ENABLED = "1";
    delete process.env.SFIA_WEB_SEARCH_LIVE;
    const journal = createToolSourceJournal();
    const finops = { cognitiveWorkId: "cgw_reopen", projectId: "proj", ownerPilotId: "pilot" };
    const tools = await buildPublicWebFrontierTools({
      budget: { remainingCalls: 4, remainingChars: 8000 },
      sourceJournal: journal,
      attestedDiscoveredUrls: [URL],
      finops,
    });
    const open = tools.find((tool) => tool.name === "public_web_open_page") as unknown as {
      invoke: (ctx: unknown, raw: string) => Promise<{ status: string; limits?: string[] }>;
    };
    await open.invoke(undefined, JSON.stringify({ url: URL }));
    const session = getWebPageSession(
      { lane: "DEV", projectId: "proj", cognitiveWorkId: "cgw_reopen", ownerPilotId: "pilot" },
      URL,
    );
    expect(session).toBeTruthy();
    session!.expiresAt = new Date(Date.now() - 1000).toISOString();
    const reopened = await open.invoke(undefined, JSON.stringify({ url: URL }));
    expect(reopened.limits ?? []).not.toContain("ALREADY_OBSERVED");
    expect(reopened.status).toBe("AVAILABLE");
    journal.entries = mergeSourceObservations(journal.entries, {
      kind: "WEB",
      ref: URL,
      coverage: "DENIED",
      notes: "SOURCE_RESTRICTION",
    });
    const refused = await open.invoke(undefined, JSON.stringify({ url: URL }));
    expect(refused.status).toBe("DENIED");
    expect(refused.limits).toContain("SOURCE_RESTRICTION_CURRENT");
    if (previous === undefined) delete process.env.SFIA_WEB_SEARCH_ENABLED;
    else process.env.SFIA_WEB_SEARCH_ENABLED = previous;
  });

  it("B-R03 a document denial blocks reuse of a previously read revision", () => {
    const read = mergeSourceObservations([], {
      kind: "D4",
      ref: "document:123/revision:456",
      coverage: "CONSULTED",
      versionOrSha: "v1",
      historicalCoverage: "CONSULTED",
    });
    const denied = mergeSourceObservations(read, {
      kind: "D4",
      ref: "document:123",
      coverage: "DENIED",
      notes: "ACCESS_DENIED_OR_NOT_FOUND",
    });
    const revision = denied.find((entry) => entry.ref.endsWith("revision:456"));
    expect(revision?.coverage).toBe("DENIED");
    expect(revision?.historicalCoverage).toBe("CONSULTED");
    const state = createEmptyInvestigation("reprise");
    state.sources = denied;
    const text = formatInvestigationContinuationContext(state);
    expect(text).not.toMatch(/Lectures effectuées:[\s\S]*revision:456/);
    expect(text).toContain("accès maintenant refusé");
  });

  it("does not present an earlier REF_UNRESOLVED as the last successful Git reading", () => {
    const failed = mergeSourceObservations([], {
      kind: "GIT",
      ref: "git-file:mcleland147/sfia-workspace:atlas/architecture/dossier-architecture-fonctionnelle/03-recommandations-trajectoire.md@928d4eedac33b9bfcb309b48",
      title: "03-recommandations-trajectoire.md",
      coverage: "DENIED",
      versionOrSha: null,
      notes: "read_git_file — REF_UNRESOLVED: ref Git inaccessible ou inexistante",
      executedOperation: "read_git_file",
    });
    const recovered = mergeSourceObservations(failed, {
      kind: "GIT",
      ref: "git-file:mcleland147/sfia-workspace:atlas/architecture/dossier-architecture-fonctionnelle/03-recommandations-trajectoire.md@928d4eedac33b9bfcb309b48834de6e43af7479a",
      title: "03-recommandations-trajectoire.md",
      coverage: "CONSULTED",
      versionOrSha: "928d4eedac33b9bfcb309b48834de6e43af7479a",
      notes: "commit 928d4eedac33b9bfcb309b48834de6e43af7479a ; blob adb6b180be44114605624585eeb0af56285841ff",
      executedOperation: "read_git_file",
    });
    const state = createEmptyInvestigation("reprise atlas");
    state.sources = recovered;
    const text = formatInvestigationContinuationContext(state);
    expect(text).toContain("Lectures effectuées:");
    expect(text).toContain("928d4eedac33b9bfcb309b48834de6e43af7479a");
    expect(text).toContain("tentative antérieure échouée");
    expect(text).not.toMatch(/Restrictions et contradictions de source:[\s\S]*03-recommandations-trajectoire/);
    expect(recovered).toHaveLength(2);
  });

  it("keeps a later ACCESS_DENIED visible after a successful Git reading", () => {
    const failed = mergeSourceObservations([], {
      kind: "GIT",
      ref: "git-file:mcleland147/sfia-workspace:docs/note.md@abc",
      title: "note.md",
      coverage: "DENIED",
      versionOrSha: null,
      notes: "read_git_file — REF_UNRESOLVED: ref Git inaccessible ou inexistante",
      executedOperation: "read_git_file",
    });
    const recovered = mergeSourceObservations(failed, {
      kind: "GIT",
      ref: "git-file:mcleland147/sfia-workspace:docs/note.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      title: "note.md",
      coverage: "CONSULTED",
      versionOrSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      notes: "commit exact",
      executedOperation: "read_git_file",
    });
    const denied = mergeSourceObservations(recovered, {
      kind: "GIT",
      ref: "git-file:mcleland147/sfia-workspace:docs/note.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      title: "note.md",
      coverage: "DENIED",
      versionOrSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      notes: "ACCESS_DENIED",
      executedOperation: "read_git_file",
    });
    const state = createEmptyInvestigation("revocation after read");
    state.sources = denied;
    const text = formatInvestigationContinuationContext(state);
    expect(text).toMatch(/accès maintenant refusé|Restrictions et contradictions de source/);
    expect(text).not.toMatch(/Lectures effectuées:[\s\S]*note\.md/);
    expect(denied.find((item) => item.versionOrSha)?.lastAttempt).toBe("DENIED");
    expect(denied.find((item) => item.versionOrSha)?.historicalCoverage).toBe("CONSULTED");
  });

  it("uses last attempt rather than array position after success, failure, then success", () => {
    const first = mergeSourceObservations([], {
      kind: "GIT",
      ref: "git-file:org/alpha:src/app.ts@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      title: "app.ts",
      coverage: "CONSULTED",
      versionOrSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      notes: "first read",
      executedOperation: "read_git_file",
    });
    const failed = mergeSourceObservations(first, {
      kind: "GIT",
      ref: "git-file:org/alpha:src/app.ts@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      title: "app.ts",
      coverage: "DENIED",
      versionOrSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      notes: "ACCESS_DENIED",
      executedOperation: "read_git_file",
    });
    const again = mergeSourceObservations(failed, {
      kind: "GIT",
      ref: "git-file:org/alpha:src/app.ts@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      title: "app.ts",
      coverage: "CONSULTED",
      versionOrSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      notes: "second read",
      executedOperation: "read_git_file",
    });
    expect(again).toHaveLength(1);
    expect(again[0]?.coverage).toBe("CONSULTED");
    expect(again[0]?.lastAttempt).toBe("CONSULTED");
    const state = createEmptyInvestigation("reread");
    state.sources = again;
    const text = formatInvestigationContinuationContext(state);
    expect(text).toContain("Lectures effectuées:");
    expect(text).not.toMatch(/Restrictions et contradictions de source:[\s\S]*app\.ts/);
  });

  it("does not confuse two Git repositories or paths in continuation", () => {
    let sources = mergeSourceObservations([], {
      kind: "GIT",
      ref: "git-file:org/alpha:docs/a.md@cccccccccccccccccccccccccccccccccccccccc",
      title: "a.md",
      coverage: "CONSULTED",
      versionOrSha: "cccccccccccccccccccccccccccccccccccccccc",
      executedOperation: "read_git_file",
    });
    sources = mergeSourceObservations(sources, {
      kind: "GIT",
      ref: "git-file:org/beta:docs/a.md@dddddddddddddddddddddddddddddddddddddddd",
      title: "a.md",
      coverage: "DENIED",
      versionOrSha: null,
      notes: "REF_UNRESOLVED",
      executedOperation: "read_git_file",
    });
    const state = createEmptyInvestigation("two repos");
    state.sources = sources;
    const text = formatInvestigationContinuationContext(state);
    expect(text).toContain("cccccccccccccccccccccccccccccccccccccccc");
    expect(text).toMatch(/REF_UNRESOLVED|échec de résolution|inaccessible/);
    expect(sources).toHaveLength(2);
  });

  it("keeps partial ranges and a later complete reading distinct", () => {
    const partial = mergeSourceObservations([], {
      kind: "GIT",
      ref: "git-file:org/alpha:docs/long.md@eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      title: "long.md",
      coverage: "PARTIAL",
      versionOrSha: "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      ranges: ["1-20"],
      executedOperation: "read_git_file",
    });
    const complete = mergeSourceObservations(partial, {
      kind: "GIT",
      ref: "git-file:org/alpha:docs/long.md@eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      title: "long.md",
      coverage: "CONSULTED",
      versionOrSha: "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      ranges: ["1-80"],
      executedOperation: "read_git_file",
    });
    expect(complete[0]?.coverage).toBe("CONSULTED");
    expect(complete[0]?.ranges).toEqual(["1-80"]);
    const state = createEmptyInvestigation("ranges");
    state.sources = complete;
    const text = formatInvestigationContinuationContext(state);
    expect(text).toContain("Lectures effectuées:");
    expect(text).toContain("1-80");
  });

  it("does not treat concatenated REF_UNRESOLVED notes as the current ACCESS_DENIED cause", () => {
    const failed = mergeSourceObservations([], {
      kind: "GIT",
      ref: "git-file:org/alpha:docs/note.md@abc",
      title: "note.md",
      coverage: "DENIED",
      versionOrSha: null,
      notes: "read_git_file — REF_UNRESOLVED: ref Git inaccessible ou inexistante",
      executedOperation: "read_git_file",
    });
    const denied = mergeSourceObservations(failed, {
      kind: "GIT",
      ref: "git-file:org/alpha:docs/note.md@abc",
      title: "note.md",
      coverage: "DENIED",
      versionOrSha: null,
      notes: "ACCESS_DENIED",
      executedOperation: "read_git_file",
    });
    expect(denied[0]?.lastNotes).toBe("ACCESS_DENIED");
    const state = createEmptyInvestigation("later denial");
    state.sources = denied;
    const text = formatInvestigationContinuationContext(state);
    expect(text).toContain("Restrictions et contradictions de source:");
    expect(text).toContain("inaccessible maintenant");
    expect(text).not.toContain("pas une révocation du dépôt");
  });

  it("B-R04 replaying a consolidated observation does not grow its notes", () => {
    const once = mergeSourceObservations([], {
      kind: "GIT",
      ref: "git-file:org/alpha:src/app.ts@main",
      coverage: "CONSULTED",
      versionOrSha: "commit-a",
      notes: "fichier lu",
      ranges: ["10-20"],
    });
    const twice = mergeSourceObservations(once, once[0]!);
    const thrice = mergeSourceObservations(twice, twice[0]!);
    expect(thrice[0]?.notes).toBe("fichier lu");
    const partial = aggregateEstimatedCost([
      { costCoverage: "KNOWN", estimatedCostUsd: "0.10", granularity: "REQUEST", operation: "nora.generate_reply" },
      { costCoverage: "PARTIAL", estimatedCostUsd: "0.05", granularity: "REQUEST", operation: "public_web.isolated_search" },
      { costCoverage: "UNKNOWN", estimatedCostUsd: null, granularity: "REQUEST", operation: "public_web.isolated_search" },
    ] as never);
    expect(partial.kind).toBe("partial");
    if (partial.kind === "partial" || partial.kind === "known") expect(partial.value).toBeCloseTo(0.15);
    expect(cognitiveProgressFingerprint({ ...createEmptyInvestigation("x"), sources: thrice })).toBe(
      cognitiveProgressFingerprint({ ...createEmptyInvestigation("x"), sources: once }),
    );
  });

  it("covers two files of one repository and refuses another repository, version or case", () => {
    const userText = ["docs/alpha/readme.md", "docs/beta/readme.md"].join("\n");
    const prior = createEmptyInvestigation(userText);
    prior.investigationMode = "EXHAUSTIVE";
    const covered = mergeInvestigationFromReply(
      prior,
      {
        content: "Les deux fichiers sont lus.",
        status: "COMPLETE",
        qualification: {
          status: "READY",
          investigationMode: "EXHAUSTIVE",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          goal: "Lire les deux fichiers",
          desiredOutcome: "Les deux fichiers sont couverts",
          remainingWorkItems: [],
        },
        observedToolSources: [
          { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
          { kind: "GIT", ref: "git-file:org/repo:docs/beta/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
        ],
      } as never,
      userText,
    );
    expect(covered.inventoryExamined).toBe(2);
    expect(covered.remainingWork.some((item) => /couverture périmètre/i.test(item))).toBe(false);
    expect(coverageForListedKey("docs/alpha/readme.md", [
      { kind: "GIT", ref: "git-file:org/other:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
      { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
    ])).toBeUndefined();
    expect(coverageForListedKey("GIT\norg/repo\ndocs/alpha/readme.md\nnew", [
      { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@old", coverage: "CONSULTED", versionOrSha: "old" },
    ])).toBeUndefined();
    expect(coverageForListedKey("docs/Alpha/readme.md", [
      { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
    ])).toBeUndefined();
    expect(coverageForListedKey("docs/ambiguous.md", [
      { kind: "GIT", ref: "git-file:org/a:docs/ambiguous.md@1", coverage: "CONSULTED", versionOrSha: "1" },
      { kind: "GIT", ref: "git-file:org/b:docs/ambiguous.md@1", coverage: "CONSULTED", versionOrSha: "1" },
    ])).toBeUndefined();
  });

  it("does not return a stored page after a later restriction", async () => {
    const previous = process.env.SFIA_WEB_SEARCH_ENABLED;
    process.env.SFIA_WEB_SEARCH_ENABLED = "1";
    delete process.env.SFIA_WEB_SEARCH_LIVE;
    const journal = createToolSourceJournal();
    const tools = await buildPublicWebFrontierTools({
      budget: { remainingCalls: 4, remainingChars: 8000 },
      sourceJournal: journal,
      attestedDiscoveredUrls: [URL],
      finops: { cognitiveWorkId: "cgw_restrict", projectId: "proj", ownerPilotId: "pilot" },
    });
    const open = tools.find((tool) => tool.name === "public_web_open_page") as unknown as {
      invoke: (ctx: unknown, raw: string) => Promise<{ status: string }>;
    };
    const read = tools.find((tool) => tool.name === "public_web_read_more") as unknown as {
      invoke: (ctx: unknown, raw: string) => Promise<{ status: string; excerpt?: string; limits?: string[] }>;
    };
    await open.invoke(undefined, JSON.stringify({ url: URL }));
    journal.entries = mergeSourceObservations(journal.entries, {
      kind: "WEB",
      ref: URL,
      coverage: "DENIED",
      notes: "SOURCE_RESTRICTION",
    });
    const readsBefore = journal.operations.webRead;
    const refused = await read.invoke(undefined, JSON.stringify({ url: URL, from: 0, maxChars: 400 }));
    expect(refused.status).toBe("DENIED");
    expect(refused.limits).toContain("SOURCE_RESTRICTION_CURRENT");
    expect(refused.excerpt ?? "").toBe("");
    expect(journal.operations.webRead).toBe(readsBefore);
    if (previous === undefined) delete process.env.SFIA_WEB_SEARCH_ENABLED;
    else process.env.SFIA_WEB_SEARCH_ENABLED = previous;
  });

  it("projects a Git read from the executed operation, not from a note", () => {
    const journal = createToolSourceJournal();
    noteGitToolSource({ sourceJournal: journal }, {
      operation: "read_git_file",
      ref: "git-file:arepo_1:docs/cycle.md@abc",
      coverage: "CONSULTED",
      path: "docs/cycle.md",
      sha: "abc",
      notes: "content consulted at exact commit",
    });
    const entry = journal.observedThisTurn[0]!;
    expect(entry.executedOperation).toBe("read_git_file");
    const recorded = sourceActivityRecord(entry);
    expect(recorded.operation).toBe("read_git_file");
    expect(recorded.summary).toContain("cycle.md");
    expect(recorded.status).toBe("COMPLETED");
    const denied = sourceActivityRecord({
      ...entry,
      coverage: "DENIED",
      title: "read_held_production",
      notes: "read_git_commit — note libre",
      executedOperation: null,
    });
    expect(denied.operation).toBeNull();
    expect(denied.status).toBe("FAILED");
    expect(denied.summary).toBe("Opération non établie");
    const durable = {
      phase: "nora.source.git",
      nature: "OBSERVED",
      status: recorded.status,
      summary: recorded.summary,
      sourceRef: entry.ref,
      detail: {
        kind: entry.kind,
        coverage: entry.coverage,
        title: recorded.title,
        ref: entry.ref,
        operation: recorded.operation,
      },
    };
    expect(projectActivityLabel(durable)).toContain("cycle.md");
    const reloaded = JSON.parse(JSON.stringify(durable));
    expect(projectActivityLabel(reloaded)).toBe(projectActivityLabel(durable));
    const historical = projectActivityLabel({
      phase: "nora.source.report",
      nature: "OBSERVED",
      status: "COMPLETED",
      summary: "read_held_production",
      sourceRef: "d8:read_held_production:procura/APPROVAL.md",
      detail: { title: "read_held_production", ref: "d8:read_held_production:procura/APPROVAL.md", operation: null },
    });
    expect(historical).toBe("read_held_production");
  });
});
