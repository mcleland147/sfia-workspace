import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { formatApplicableDecisionSnippets } from "@/domains/decisions/divergence-assist";

describe("decision facts without linguistic confrontation", () => {
  it("lists applicable decisions without reading a message", () => {
    const lines = formatApplicableDecisionSnippets([
      {
        id: "dec_1",
        kind: "RECORD_DECISION",
        objectRef: "github",
        scope: "PROJECT",
        statement: "GitHub est obligatoire.",
        state: "APPLICABLE",
        sourceKind: "USER_MESSAGE",
      },
    ]);
    expect(lines.join("\n")).toContain("dec_1");
    expect(lines.join("\n")).toContain("GitHub est obligatoire.");
  });

  it("no longer exposes a message confrontation", () => {
    const src = readFileSync(
      join(__dirname, "../../src/domains/decisions/divergence-assist.ts"),
      "utf8",
    );
    expect(src).not.toMatch(/findMessageDecisionConfrontations/);
    expect(src).not.toMatch(/buildLevelAClarification/);
    expect(src).not.toMatch(/OPPOSITION_PAIRS/);
  });
});
