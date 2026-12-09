import { describe, expect, it } from "vitest";
import {
  GIT_FILE_READ_MAX_CHARS,
  fitGitTextReturn,
  gitReadVersionContinuity,
  pageGitTextRead,
} from "@/domains/conversation/git-read-tools";

describe("git text page", () => {
  it("returns a short file in one page", () => {
    const page = pageGitTextRead({ content: "abcd", remainingChars: 300_000 });
    expect(page.ok && page.coverage).toBe("COMPLETE");
    expect(page.ok && page.excerpt).toBe("abcd");
    expect(page.ok && page.nextCharOffset).toBeNull();
  });

  it("pages a file larger than 64 000 and continues at the exact offset", () => {
    const content = "x".repeat(100_000);
    const first = pageGitTextRead({ content, remainingChars: 300_000 });
    expect(first.ok && first.charsReturned).toBe(GIT_FILE_READ_MAX_CHARS);
    expect(first.ok && first.nextCharOffset).toBe(64_000);
    const last = pageGitTextRead({
      content,
      charOffset: 64_000,
      remainingChars: 300_000,
    });
    expect(last.ok && last.charsReturned).toBe(36_000);
    expect(last.ok && last.coverage).toBe("PARTIAL");
    expect(last.ok && last.nextCharOffset).toBeNull();
  });

  it("returns a 20 000 character file in one page when the budget allows", () => {
    const page = pageGitTextRead({ content: "z".repeat(20_000), remainingChars: 300_000 });
    expect(page.ok && page.coverage).toBe("COMPLETE");
    expect(page.ok && page.charsReturned).toBe(20_000);
  });

  it("honors a smaller explicit size", () => {
    const page = pageGitTextRead({
      content: "y".repeat(20_000),
      maxChars: 10_000,
      remainingChars: 300_000,
    });
    expect(page.ok && page.charsReturned).toBe(10_000);
    expect(page.ok && page.nextCharOffset).toBe(10_000);
  });

  it("keeps a continuation on the same commit and refuses a moved branch or another blob", () => {
    expect(
      gitReadVersionContinuity({
        commitSha: "abc",
        blobSha: "blob1",
        continuationCommitSha: "abc",
        expectedBlobSha: "blob1",
      }),
    ).toBe("OK");
    expect(gitReadVersionContinuity({ commitSha: "def", continuationCommitSha: "abc" })).toBe(
      "VERSION_MOVED",
    );
    expect(gitReadVersionContinuity({ continuationCommitSha: "abc" })).toBe("VERSION_UNRESOLVED");
    expect(gitReadVersionContinuity({ commitSha: "abc", blobSha: "blob2", expectedBlobSha: "blob1" })).toBe(
      "BLOB_MISMATCH",
    );
  });

  it("fits the serialized payload, including escaped quotes, inside the budget", () => {
    const fitted = fitGitTextReturn({
      remainingChars: 180,
      excerpt: `"`.repeat(500),
      compose: (excerpt) => ({
        status: "AVAILABLE",
        excerpt,
        charsReturned: excerpt.length,
        note: "provenance et métadonnées",
      }),
    });
    expect(fitted.ok).toBe(true);
    if (!fitted.ok) return;
    expect(JSON.stringify(fitted.payload).length).toBe(fitted.charsCharged);
    expect(fitted.charsCharged).toBeLessThanOrEqual(180);
    expect(String(fitted.payload.excerpt).length).toBeLessThan(500);
  });

  it("refuses an offset past the file and a budget that cannot return a page", () => {
    expect(pageGitTextRead({ content: "abc", charOffset: 4, remainingChars: 100 }).ok).toBe(false);
    expect(pageGitTextRead({ content: "abc", remainingChars: 0 }).ok).toBe(false);
  });
});
