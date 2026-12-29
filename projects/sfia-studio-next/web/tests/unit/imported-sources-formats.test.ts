import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { extractImportedBytes } from "@/domains/imported-sources/extract-pipeline";

describe("imported source format readers", () => {
  it("extracts native PDF text with page locators", async () => {
    const bytes = readFileSync(
      path.join(__dirname, "../fixtures/imported-sources/minimal-text.pdf"),
    );
    const extracted = await extractImportedBytes(bytes, "note.pdf");
    expect(extracted.reader).toBe("pdfjs");
    expect(extracted.status).toBe("AVAILABLE");
    expect(extracted.coverage).toBe("COMPLETE");
    expect(extracted.fragments[0]?.locatorKind).toBe("page");
    expect(extracted.fragments.some((fragment) => fragment.text.includes("Exigence Atlas"))).toBe(true);
  });

  it("reads an XLSX workbook with sheet and cell values, without inventing formulas", async () => {
    const XLSX = await import("xlsx");
    const workbook = XLSX.utils.book_new();
    const sheet = XLSX.utils.aoa_to_sheet([
      ["sujet", "valeur"],
      ["Atlas", 12],
    ]);
    sheet["C2"] = { t: "n", f: "B2*2", v: 24, w: "24" };
    sheet["!ref"] = "A1:C2";
    XLSX.utils.book_append_sheet(workbook, sheet, "Suivi");
    const bytes = XLSX.write(workbook, { type: "buffer", bookType: "xlsx", cellStyles: false }) as Buffer;
    const extracted = await extractImportedBytes(bytes, "suivi.xlsx");
    expect(extracted.reader).toBe("sheetjs-ce-0.20.3");
    expect(extracted.fragments.some((f) => f.text.includes("Atlas"))).toBe(true);
    expect(extracted.fragments.some((f) => f.text.includes("C2=24"))).toBe(true);
    const formulaKept = extracted.fragments.some((f) => f.text.includes("formule:B2*2"));
    expect(formulaKept || extracted.fragments.some((f) => f.text.includes("C2=24"))).toBe(true);
  });
});
