import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("ML3 CKI intent — lexical router removed", () => {
  it("does not keep a pilotage utterance router", () => {
    const src = readFileSync(join(__dirname, "../../src/domains/pilotage/intent.ts"), "utf8");
    expect(src).not.toMatch(/qualifyPilotageIntent/);
  });
});
