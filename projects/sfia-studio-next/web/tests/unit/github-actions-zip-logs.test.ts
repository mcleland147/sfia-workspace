import { describe, expect, it } from "vitest";
import { deflateRawSync } from "node:zlib";
import { extractZipLogExcerpt } from "@/domains/integrations/github-actions-zip-logs";

function miniZip(files: Array<{ name: string; text: string }>): Buffer {
  const chunks: Buffer[] = [];
  for (const file of files) {
    const name = Buffer.from(file.name, "utf8");
    const data = deflateRawSync(Buffer.from(file.text, "utf8"));
    const header = Buffer.alloc(30 + name.length);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(8, 8);
    header.writeUInt32LE(data.length, 18);
    header.writeUInt32LE(file.text.length, 22);
    header.writeUInt16LE(name.length, 26);
    header.writeUInt16LE(0, 28);
    name.copy(header, 30);
    chunks.push(header, data);
  }
  return Buffer.concat(chunks);
}

describe("extractZipLogExcerpt", () => {
  it("extracts a bounded job log from a zip archive", () => {
    const zip = miniZip([
      { name: "build/1_Set up job.txt", text: "Hello workflow\n".repeat(50) },
      { name: "build/2_Run tests.txt", text: "tests ok\n" },
    ]);
    const out = extractZipLogExcerpt(zip, { preferJobName: "tests", limit: 20, offset: 0 });
    expect(out.archiveExtracted).toBe(true);
    expect(out.selectedEntry).toContain("tests");
    expect(out.logExcerpt).toContain("tests ok");
  });

  it("refuses zip entries whose declared uncompressed size exceeds the bound", () => {
    const name = Buffer.from("bomb.txt", "utf8");
    const tiny = deflateRawSync(Buffer.from("x", "utf8"));
    const header = Buffer.alloc(30 + name.length);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(8, 8);
    header.writeUInt32LE(tiny.length, 18);
    header.writeUInt32LE(9 * 1024 * 1024, 22);
    header.writeUInt16LE(name.length, 26);
    header.writeUInt16LE(0, 28);
    name.copy(header, 30);
  const zip = Buffer.concat([header, tiny]);
    const out = extractZipLogExcerpt(zip);
    expect(out.archiveExtracted).toBe(true);
    expect(out.logExcerpt).toBeNull();
  });

  it("does not treat a malformed or oversized archive as a truncated log", () => {
    const malformed = extractZipLogExcerpt(Buffer.from("not-a-zip"));
    expect(malformed.archiveExtracted).toBe(false);
    expect(malformed.logExcerpt).toBeNull();
    expect(malformed.truncated).toBe(false);
    const huge = Buffer.alloc(13 * 1024 * 1024, 0);
    huge[0] = 0x50;
    huge[1] = 0x4b;
    const refused = extractZipLogExcerpt(huge);
    expect(refused.extractionNote).toContain("trop volumineuse");
    expect(refused.logExcerpt).toBeNull();
  });
});