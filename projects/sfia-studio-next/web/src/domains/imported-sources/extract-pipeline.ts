import { spawn, type ChildProcessByStdio } from "node:child_process";
import type { Readable } from "node:stream";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { extractPdfText } from "@/domains/documents/pdf-extract-server";
import { detectImportedFormat, sha256Hex, type DetectedFamily } from "./detect-format";
import { IMPORTED_SOURCE_LIMITS } from "./limits";

export type ExtractedFragment = {
  locatorKind: string;
  locator: Record<string, unknown>;
  text: string;
};

export type ExtractionResult = {
  status: "AVAILABLE" | "PARTIAL" | "FAILED";
  coverage: "NONE" | "PARTIAL" | "COMPLETE";
  family: DetectedFamily;
  mediaType: string;
  fragments: ExtractedFragment[];
  errorCode?: string;
  errorMessage?: string;
  reader: string;
};

function runCommand(
  command: string,
  args: string[],
  timeoutMs: number,
  cwd?: string,
): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child: ChildProcessByStdio<null, Readable, Readable> = spawn(command, args, {
      cwd,
      env: {
        ...process.env,
        HOME: cwd ?? tmpdir(),
        LANG: "C.UTF-8",
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      reject(new Error("LIMIT"));
    }, timeoutMs);
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
      if (stdout.length > IMPORTED_SOURCE_LIMITS.maxExtractedChars) {
        child.kill("SIGKILL");
      }
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code: code ?? 1, stdout, stderr });
    });
  });
}

function clip(text: string): { text: string; clipped: boolean } {
  if (text.length <= IMPORTED_SOURCE_LIMITS.maxExtractedChars) return { text, clipped: false };
  return { text: text.slice(0, IMPORTED_SOURCE_LIMITS.maxExtractedChars), clipped: true };
}

function coverageFromText(text: string, clipped: boolean): Pick<ExtractionResult, "status" | "coverage" | "errorMessage"> {
  if (!text.trim()) {
    return { status: "PARTIAL", coverage: "PARTIAL", errorMessage: "Extraction partielle." };
  }
  if (clipped) {
    return { status: "PARTIAL", coverage: "PARTIAL", errorMessage: "Extraction partielle." };
  }
  return { status: "AVAILABLE", coverage: "COMPLETE" };
}

function textFragments(text: string): ExtractedFragment[] {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const fragments: ExtractedFragment[] = [];
  let offset = 0;
  lines.forEach((line, index) => {
    fragments.push({
      locatorKind: "line",
      locator: { line: index + 1, offset },
      text: line,
    });
    offset += line.length + 1;
  });
  return fragments.length > 0 ? fragments : [{ locatorKind: "line", locator: { line: 1, offset: 0 }, text: "" }];
}

async function extractPdf(bytes: Uint8Array): Promise<ExtractionResult> {
  const result = await extractPdfText({
    bytes,
    identity: {
      provenance: "FIXTURE",
      sourceRef: "imported-source",
      versionToken: sha256Hex(bytes),
      mimeClaimed: "application/pdf",
    },
    limitsOverride: {
      maxBytes: IMPORTED_SOURCE_LIMITS.maxUploadBytes,
      maxPages: IMPORTED_SOURCE_LIMITS.maxPdfPages,
      maxTextChars: IMPORTED_SOURCE_LIMITS.maxExtractedChars,
      timeoutMs: IMPORTED_SOURCE_LIMITS.extractionTimeoutMs,
      maxDecompressBytes: IMPORTED_SOURCE_LIMITS.maxDecompressedBytes,
    },
  });
  if (!result.ok) {
    if (result.reasonCode === "SCANNED_NO_TEXT" || result.reasonCode === "NO_EXTRACTABLE_TEXT") {
      const ocr = await ocrPdf(bytes);
      if (ocr) return ocr;
    }
    const encrypted = result.reasonCode === "ENCRYPTED";
    return {
      status: "FAILED",
      coverage: "NONE",
      family: "PDF",
      mediaType: "application/pdf",
      fragments: [],
      errorCode: encrypted ? "PROTECTED" : result.reasonCode ?? "UNREADABLE",
      errorMessage: encrypted ? "Fichier protégé." : "Fichier illisible.",
      reader: "pdfjs",
    };
  }
  const pages = result.pages ?? [];
  const fragments = pages.map((page) => ({
    locatorKind: "page",
    locator: { page: page.pageNumber },
    text: page.text,
  }));
  const emptyPages = fragments.filter((fragment) => !fragment.text.trim());
  if (emptyPages.length > 0) {
    const ocr = await ocrPdf(bytes);
    if (ocr) {
      const byPage = new Map(ocr.fragments.map((fragment) => [Number(fragment.locator.page), fragment]));
      const merged = fragments.map((fragment) => {
        if (fragment.text.trim()) return fragment;
        return byPage.get(Number(fragment.locator.page)) ?? fragment;
      });
      const covered = merged.filter((fragment) => fragment.text.trim()).length;
      const complete = covered === merged.length && result.pageCount === merged.length;
      return {
        status: complete ? "AVAILABLE" : "PARTIAL",
        coverage: complete ? "COMPLETE" : "PARTIAL",
        family: "PDF",
        mediaType: "application/pdf",
        fragments: merged,
        reader: "pdfjs+ocr",
        errorMessage: complete ? undefined : "Extraction partielle.",
      };
    }
  }
  const textChars = fragments.reduce((n, f) => n + f.text.trim().length, 0);
  if (textChars === 0) {
    return {
      status: "PARTIAL",
      coverage: "PARTIAL",
      family: "PDF",
      mediaType: "application/pdf",
      fragments: fragments.length ? fragments : [{ locatorKind: "page", locator: { page: 1 }, text: "" }],
      errorCode: "PARTIAL",
      errorMessage: "Extraction partielle.",
      reader: "pdfjs",
    };
  }
  const partial =
    result.coverage === "PARTIAL" || result.pageCount > pages.length || emptyPages.length > 0;
  return {
    status: partial ? "PARTIAL" : "AVAILABLE",
    coverage: partial ? "PARTIAL" : "COMPLETE",
    family: "PDF",
    mediaType: "application/pdf",
    fragments,
    reader: "pdfjs",
    errorMessage: partial ? "Extraction partielle." : undefined,
  };
}

async function ocrPdf(bytes: Uint8Array): Promise<ExtractionResult | null> {
  const dir = await mkdtemp(path.join(tmpdir(), "sfia-pdf-ocr-"));
  try {
    const pdfPath = path.join(dir, "source.pdf");
    await writeFile(pdfPath, bytes);
    const rendered = await runCommand(
      "pdftoppm",
      ["-png", "-r", "150", pdfPath, path.join(dir, "page")],
      IMPORTED_SOURCE_LIMITS.extractionTimeoutMs,
      dir,
    );
    if (rendered.code !== 0) return null;
    const { readdir } = await import("node:fs/promises");
    const pages = (await readdir(dir)).filter((name) => name.endsWith(".png")).sort();
    const fragments: ExtractedFragment[] = [];
    for (const [index, name] of pages.entries()) {
      const ocr = await runCommand(
        "tesseract",
        [path.join(dir, name), "stdout", "-l", "fra+eng"],
        30_000,
        dir,
      );
      fragments.push({
        locatorKind: "page",
        locator: { page: index + 1, ocr: true },
        text: ocr.stdout.trim(),
      });
    }
    const chars = fragments.reduce((n, f) => n + f.text.length, 0);
    return {
      status: chars > 0 ? "AVAILABLE" : "PARTIAL",
      coverage: chars > 0 ? "COMPLETE" : "PARTIAL",
      family: "PDF",
      mediaType: "application/pdf",
      fragments,
      reader: "pdftoppm+tesseract",
      errorMessage: chars > 0 ? undefined : "Extraction partielle.",
    };
  } catch {
    return null;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

async function extractSpreadsheet(bytes: Uint8Array, mediaType: string): Promise<ExtractionResult> {
  const XLSX = await import("xlsx");
  const workbook = XLSX.read(bytes, { type: "buffer", cellFormula: true, cellNF: true, raw: false });
  const fragments: ExtractedFragment[] = [];
  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) continue;
    const addresses = Object.keys(sheet).filter((key) => !key.startsWith("!"));
    const ref = sheet["!ref"] ?? (addresses[0] ? `${addresses[0]}:${addresses[addresses.length - 1]}` : "A1");
    fragments.push({
      locatorKind: "sheet",
      locator: { sheet: sheetName, range: ref },
      text: `Feuille ${sheetName} (${ref})`,
    });
    const rows = new Map<number, string[]>();
    for (const addr of addresses) {
      const cell = sheet[addr];
      if (!cell) continue;
      const decoded = XLSX.utils.decode_cell(addr);
      const formula = typeof cell.f === "string" ? cell.f : "";
      const value = cell.w ?? (cell.v == null ? "" : String(cell.v));
      const rendered = formula ? `${addr}=${value} [formule:${formula}]` : `${addr}=${value}`;
      const list = rows.get(decoded.r) ?? [];
      list.push(rendered);
      rows.set(decoded.r, list);
    }
    for (const rowIndex of [...rows.keys()].sort((a, b) => a - b)) {
      fragments.push({
        locatorKind: "row",
        locator: { sheet: sheetName, row: rowIndex + 1 },
        text: (rows.get(rowIndex) ?? []).join(" | "),
      });
    }
  }
  return {
    status: fragments.length ? "AVAILABLE" : "PARTIAL",
    coverage: fragments.length ? "COMPLETE" : "PARTIAL",
    family: "SPREADSHEET",
    mediaType,
    fragments,
    reader: "sheetjs-ce-0.20.3",
  };
}

async function extractWithLibreOffice(
  bytes: Uint8Array,
  filename: string,
  family: DetectedFamily,
  mediaType: string,
): Promise<ExtractionResult> {
  const dir = await mkdtemp(path.join(tmpdir(), "sfia-office-"));
  const profile = path.join(dir, "profile");
  try {
    const input = path.join(dir, filename || "source.bin");
    await writeFile(input, bytes);
    const converted = await runCommand(
      "soffice",
      [
        "--headless",
        "--nologo",
        "--nolockcheck",
        "--norestore",
        `-env:UserInstallation=file://${profile}`,
        "--convert-to",
        "txt:Text",
        "--outdir",
        dir,
        input,
      ],
      IMPORTED_SOURCE_LIMITS.extractionTimeoutMs,
      dir,
    );
    if (converted.code !== 0) {
      return {
        status: "FAILED",
        coverage: "NONE",
        family,
        mediaType,
        fragments: [],
        errorCode: "UNREADABLE",
        errorMessage: "Fichier illisible.",
        reader: "libreoffice",
      };
    }
    if (family === "PRESENTATION") {
      const pdfConv = await runCommand(
        "soffice",
        [
          "--headless",
          "--nologo",
          "--nolockcheck",
          "--norestore",
          `-env:UserInstallation=file://${profile}`,
          "--convert-to",
          "pdf",
          "--outdir",
          dir,
          input,
        ],
        IMPORTED_SOURCE_LIMITS.extractionTimeoutMs,
        dir,
      );
      if (pdfConv.code === 0) {
        const pdfBytes = await readFile(path.join(dir, `${path.parse(input).name}.pdf`)).catch(() => null);
        if (pdfBytes) {
          const pdf = await extractPdf(pdfBytes);
          return {
            ...pdf,
            family: "PRESENTATION",
            mediaType,
            fragments: pdf.fragments.map((fragment, index) => ({
              locatorKind: "slide",
              locator: { slide: Number(fragment.locator.page ?? index + 1) },
              text: fragment.text,
            })),
            reader: "libreoffice+pdfjs",
          };
        }
      }
    }
    const txtName = `${path.parse(input).name}.txt`;
    const clipped = clip(await readFile(path.join(dir, txtName), "utf8").catch(() => ""));
    const chunks = clipped.text.split(/\n{2,}/).map((chunk, index) => ({
      locatorKind: "paragraph",
      locator: { paragraph: index + 1 },
      text: chunk.trim(),
    }));
    const honest = coverageFromText(clipped.text, clipped.clipped);
    return {
      status: family === "PRESENTATION" ? "PARTIAL" : honest.status,
      coverage: family === "PRESENTATION" ? "PARTIAL" : honest.coverage,
      family,
      mediaType,
      fragments: chunks.length ? chunks : [{ locatorKind: "paragraph", locator: { paragraph: 1 }, text: "" }],
      reader: "libreoffice",
      errorMessage:
        family === "PRESENTATION"
          ? "Diapositives non identifiées ; extraction textuelle partielle."
          : honest.errorMessage,
    };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

async function extractImage(bytes: Uint8Array, mediaType: string): Promise<ExtractionResult> {
  const dir = await mkdtemp(path.join(tmpdir(), "sfia-image-"));
  try {
    const input = path.join(dir, "image.bin");
    await writeFile(input, bytes);
    const ocr = await runCommand(
      "tesseract",
      [input, "stdout", "-l", "fra+eng"],
      IMPORTED_SOURCE_LIMITS.extractionTimeoutMs,
      dir,
    );
    const text = ocr.stdout.trim();
    return {
      status: text ? "AVAILABLE" : "PARTIAL",
      coverage: text ? "COMPLETE" : "PARTIAL",
      family: "IMAGE",
      mediaType,
      fragments: [
        {
          locatorKind: "image",
          locator: { ocr: true },
          text: text || "",
        },
      ],
      reader: "tesseract",
      errorMessage: text ? undefined : "Extraction partielle.",
    };
  } catch {
    return {
      status: "PARTIAL",
      coverage: "PARTIAL",
      family: "IMAGE",
      mediaType,
      fragments: [{ locatorKind: "image", locator: { ocr: false }, text: "" }],
      reader: "image-decoder",
      errorMessage: "Extraction partielle.",
    };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function extractImportedBytes(
  bytes: Uint8Array,
  filename: string,
): Promise<ExtractionResult> {
  const detected = detectImportedFormat(bytes, filename);
  if (!detected.supported) {
    return {
      status: "FAILED",
      coverage: "NONE",
      family: detected.family,
      mediaType: detected.mediaType,
      fragments: [],
      errorCode: detected.refusalCode ?? "UNSUPPORTED",
      errorMessage: detected.reason ?? "Ce format n'est pas pris en charge.",
      reader: "detect-format",
    };
  }
  if (detected.family === "TEXT") {
    const clipped = clip(Buffer.from(bytes).toString("utf8"));
    const honest = coverageFromText(clipped.text, clipped.clipped);
    return {
      ...honest,
      family: "TEXT",
      mediaType: detected.mediaType,
      fragments: textFragments(clipped.text),
      reader: "text-generic",
    };
  }
  if (detected.family === "PDF") return extractPdf(bytes);
  if (detected.family === "SPREADSHEET") {
    if (detected.mediaType.includes("csv") || detected.mediaType.includes("tab-separated") || filename.endsWith(".csv") || filename.endsWith(".tsv")) {
      const clipped = clip(Buffer.from(bytes).toString("utf8"));
      const delimiter = filename.endsWith(".tsv") || detected.mediaType.includes("tab") ? "\t" : ",";
      const fragments = clipped.text.split(/\r?\n/).map((line, index) => ({
        locatorKind: "row",
        locator: { row: index + 1 },
        text: line.split(delimiter).join(" | "),
      }));
      const honest = coverageFromText(clipped.text, clipped.clipped);
      return {
        ...honest,
        family: "SPREADSHEET",
        mediaType: detected.mediaType,
        fragments,
        reader: "csv-text",
      };
    }
    return extractSpreadsheet(bytes, detected.mediaType);
  }
  if (detected.family === "IMAGE") return extractImage(bytes, detected.mediaType);
  if (detected.family === "WORD" || detected.family === "PRESENTATION") {
    return extractWithLibreOffice(bytes, filename, detected.family, detected.mediaType);
  }
  return {
    status: "FAILED",
    coverage: "NONE",
    family: detected.family,
    mediaType: detected.mediaType,
    fragments: [],
    errorCode: "UNSUPPORTED",
    errorMessage: "Ce format n'est pas pris en charge.",
    reader: "detect-format",
  };
}
