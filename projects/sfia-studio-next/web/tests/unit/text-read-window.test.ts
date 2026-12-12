import { describe, expect, it } from "vitest";
import { fitTextPayload, pageTextRead, utf8Bytes } from "@/domains/conversation/text-read-window";
import { documentRevisionReadWindow } from "@/domains/conversation/d4-read-tools";
import { GIT_FILE_READ_MAX_CHARS, pageGitTextRead } from "@/domains/conversation/git-read-tools";

describe("common text window", () => {
  it("keeps a smaller request smaller and caps at 64 000", () => {
    const content = "é".repeat(70_000);
    const small = pageTextRead({ content, maxChars: 20, remainingChars: 300_000 });
    expect(small.ok && small.charsReturned).toBe(20);
    expect(small.ok && small.excerpt).toBe("é".repeat(20));
    expect(small.ok && utf8Bytes(small.excerpt)).toBe(40);
    const nominal = pageTextRead({ content, remainingChars: 300_000 });
    expect(nominal.ok && nominal.charsReturned).toBe(64_000);
    expect(nominal.ok && nominal.coverage).toBe("PARTIAL");
    expect(nominal.ok && nominal.nextCharOffset).toBe(64_000);
    const asked = pageTextRead({ content, maxChars: 250_000, remainingChars: 300_000 });
    expect(asked.ok).toBe(false);
  });

  it("reads a long text to the end without loss or duplication", () => {
    const content = `BEGIN\n${"x".repeat(130_000)}\nEND`;
    let offset = 0;
    let gathered = "";
    const pages: string[] = [];
    for (let step = 0; step < 8; step += 1) {
      const page = pageTextRead({ content, charOffset: offset, remainingChars: 300_000 });
      expect(page.ok).toBe(true);
      if (!page.ok) return;
      pages.push(page.excerpt);
      gathered += page.excerpt;
      if (page.nextCharOffset == null) {
        expect(page.coverage).toBe("PARTIAL");
        break;
      }
      offset = page.nextCharOffset;
    }
    expect(gathered).toBe(content);
    expect(pages[0]?.startsWith("BEGIN")).toBe(true);
    expect(gathered.endsWith("END")).toBe(true);
    expect(pageTextRead({ content, charOffset: content.length + 1, remainingChars: 100 }).ok).toBe(false);
    expect(pageTextRead({ content, remainingChars: 0 }).ok).toBe(false);
  });

  it("fits the serialized payload before charging the budget", () => {
    const fitted = fitTextPayload({
      remainingChars: 80,
      excerpt: "x".repeat(64_000),
      compose: (excerpt) => ({ content: excerpt, marker: "meta" }),
    });
    expect(fitted.ok).toBe(true);
    if (!fitted.ok) return;
    expect(fitted.charsCharged).toBeLessThanOrEqual(80);
    expect(JSON.stringify(fitted.payload).length).toBe(fitted.charsCharged);
  });

  it("does not raise the nominal D4 or Git window", () => {
    expect(documentRevisionReadWindow(undefined, 300_000)).toBe(64_000);
    expect(documentRevisionReadWindow(1_000, 300_000)).toBe(1_000);
    expect(GIT_FILE_READ_MAX_CHARS).toBe(64_000);
    const git = pageGitTextRead({ content: "y".repeat(10), maxChars: 4, remainingChars: 300_000 });
    expect(git.ok && git.charsReturned).toBe(4);
  });
});
