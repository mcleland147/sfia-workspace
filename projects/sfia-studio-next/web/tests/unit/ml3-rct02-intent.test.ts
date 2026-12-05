import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("ML3 RCT-02 intent — lexical router removed", () => {
  it("lexical PHRASES and the retired router are absent", () => {
    const src = readFileSync(join(__dirname, "../../src/domains/pilotage/intent.ts"), "utf8");
    expect(src).not.toMatch(/const PHRASES/);
    expect(src).not.toMatch(/qualifyPilotageIntent/);
    expect(src).not.toMatch(/SEMANTIC_ROUTER_REQUIRED/);
  });
});
