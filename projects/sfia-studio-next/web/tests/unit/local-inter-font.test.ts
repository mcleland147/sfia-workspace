import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

const root = new URL("../../src/fonts/inter/", import.meta.url);

function sha(name: string): string {
  return createHash("sha256").update(readFileSync(new URL(name, root))).digest("hex");
}

describe("local Inter", () => {
  it("matches the official Inter 4.1 variable files and the SIL license", () => {
    expect(sha("InterVariable.woff2")).toBe(
      "693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3",
    );
    expect(sha("InterVariable-Italic.woff2")).toBe(
      "e564f652916db6c139570fefb9524a77c4d48f30c92928de9db19b6b5c7a262a",
    );
    const license = readFileSync(new URL("OFL.txt", root), "utf8");
    expect(license).toContain("SIL OPEN FONT LICENSE Version 1.1");
    expect(license).toContain("Copyright (c) 2016 The Inter Project Authors");
  });
});
