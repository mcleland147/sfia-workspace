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
    expect(String(fitted.payload.excerpt).length).toBeGreaterThan(0);
    expect(String(fitted.payload.excerpt).length).toBeLessThan(500);
    expect((fitted.payload as { charsReturned: number }).charsReturned).toBeGreaterThan(0);
  });

  it("returns a useful prefix for 4 000 quotes inside a 1 200 char envelope", () => {
    const quoted = `"`.repeat(4_000);
    const fitted = fitGitTextReturn({
      remainingChars: 1_200,
      excerpt: quoted,
      compose: (excerpt) => ({
        status: "AVAILABLE",
        contentKind: "text",
        excerpt,
        charOffset: 0,
        charsReturned: excerpt.length,
        totalChars: quoted.length,
        nextCharOffset: excerpt.length < quoted.length ? excerpt.length : null,
        provenance: {
          blobSha: "a".repeat(40),
          commitSha: "b".repeat(40),
          commitShaVerified: true,
        },
        coverage: excerpt.length >= quoted.length ? "COMPLETE" : "PARTIAL",
      }),
    });
    expect(fitted.ok).toBe(true);
    if (!fitted.ok) return;
    const payload = fitted.payload as {
      excerpt: string;
      charsReturned: number;
      nextCharOffset: number | null;
      charsCharged: number;
    };
    expect(payload.charsReturned).toBeGreaterThan(0);
    expect(payload.excerpt.length).toBe(payload.charsReturned);
    expect(payload.nextCharOffset).toBeGreaterThan(0);
    expect(payload.charsCharged).toBe(JSON.stringify(fitted.payload).length);
    expect(payload.charsCharged).toBeLessThanOrEqual(1_200);
  });

  it("refuses an offset past the file and a budget that cannot return a page", () => {
    expect(pageGitTextRead({ content: "abc", charOffset: 4, remainingChars: 100 }).ok).toBe(false);
    expect(pageGitTextRead({ content: "abc", remainingChars: 0 }).ok).toBe(false);
  });

  it("returns a full emoji prefix under a tight JSON budget without splitting the pair", () => {
    const content = "😀x";
    const compose = (excerpt: string) => ({
      status: "AVAILABLE",
      contentKind: "text",
      excerpt,
      charOffset: 0,
      charsReturned: excerpt.length,
      totalChars: content.length,
      nextCharOffset: excerpt.length < content.length ? excerpt.length : null,
      provenance: { blobSha: "a".repeat(40), commitSha: "b".repeat(40), commitShaVerified: true },
      coverage: "PARTIAL",
    });
    const emojiProbe = fitGitTextReturn({
      remainingChars: 10_000,
      excerpt: "😀",
      compose,
    });
    expect(emojiProbe.ok).toBe(true);
    if (!emojiProbe.ok) return;
    const tightBudget = emojiProbe.charsCharged;
    const tight = fitGitTextReturn({
      remainingChars: tightBudget,
      excerpt: content,
      compose,
    });
    expect(tight.ok).toBe(true);
    if (!tight.ok) return;
    expect((tight.payload as { excerpt: string }).excerpt).toBe("😀");
    expect((tight.payload as { nextCharOffset: number }).nextCharOffset).toBe(2);
    expect(tight.charsCharged).toBe(tightBudget);
    const tail = pageGitTextRead({ content, charOffset: 2, remainingChars: 300_000 });
    expect(tail.ok && tail.excerpt).toBe("x");
    expect(tail.ok && tail.nextCharOffset).toBeNull();
  });
});
