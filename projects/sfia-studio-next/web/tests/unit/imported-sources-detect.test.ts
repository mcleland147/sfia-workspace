import { describe, expect, it } from "vitest";
import { detectImportedFormat, sanitizeFilename } from "@/domains/imported-sources/detect-format";
import { extractImportedBytes } from "@/domains/imported-sources/extract-pipeline";

describe("imported source format detection", () => {
  it("detects text without trusting a fake extension alone", async () => {
    const bytes = Buffer.from("exigence X dans un fichier sans extension", "utf8");
    const detected = detectImportedFormat(bytes, "NOTE");
    expect(detected.family).toBe("TEXT");
    expect(detected.supported).toBe(true);
    const extracted = await extractImportedBytes(bytes, "NOTE");
    expect(extracted.status).toBe("AVAILABLE");
    expect(extracted.fragments.some((f) => f.text.includes("exigence X"))).toBe(true);
  });

  it("refuses a binary disguised by a text extension", () => {
    const bytes = Buffer.from([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00]);
    const detected = detectImportedFormat(bytes, "notes.txt");
    expect(detected.supported).toBe(false);
    expect(detected.refusalCode).toBe("UNSUPPORTED");
  });

  it("neutralizes path traversal in filenames", () => {
    expect(sanitizeFilename("../../etc/passwd")).toBe("passwd");
  });

  it("reads CSV rows with locators", async () => {
    const extracted = await extractImportedBytes(Buffer.from("nom,valeur\nAtlas,12\n", "utf8"), "table.csv");
    expect(extracted.family).toBe("SPREADSHEET");
    expect(extracted.reader).toBe("csv-text");
    expect(extracted.fragments.some((f) => f.text.includes("Atlas"))).toBe(true);
  });
});
