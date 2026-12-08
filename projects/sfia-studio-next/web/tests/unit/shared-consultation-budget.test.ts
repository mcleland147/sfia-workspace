import { describe, expect, it } from "vitest";
import { publishWithinSharedChars } from "@/domains/conversation/d4-read-tools";

describe("shared consultation budget", () => {
  it("does not let two concurrent pages spend the same remainder", async () => {
    const budget = { remainingChars: 400 };
    let release = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const read = async (mark: string) => {
      await gate;
      return publishWithinSharedChars(budget, {
        status: "AVAILABLE",
        contentExcerpt: `${mark}${"x".repeat(300)}`,
        note: "provenance",
      });
    };
    const left = read("A");
    const right = read("B");
    release();
    const pages = await Promise.all([left, right]);
    const charged = pages.reduce((sum, page) => sum + Number(page.charsCharged ?? 0), 0);
    expect(charged).toBeLessThanOrEqual(400);
    expect(budget.remainingChars).toBe(400 - charged);
    for (const page of pages) {
      if (page.status === "AVAILABLE") {
        expect(JSON.stringify(page).length).toBe(page.charsCharged);
      }
    }
  });

  it("refuses a page that cannot progress inside the budget", () => {
    const budget = { remainingChars: 40 };
    const page = publishWithinSharedChars(budget, {
      status: "AVAILABLE",
      contentExcerpt: `"`.repeat(200),
      note: "métadonnées de provenance plus longues que le budget",
    });
    expect(page.status === "DENIED" || Number(page.charsCharged) <= 40).toBe(true);
    if (page.status === "AVAILABLE") {
      expect(JSON.stringify(page).length).toBeLessThanOrEqual(40);
    }
  });
});
