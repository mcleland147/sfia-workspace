import { createHash } from "node:crypto";

export type DetectedFamily =
  | "PDF"
  | "WORD"
  | "SPREADSHEET"
  | "PRESENTATION"
  | "IMAGE"
  | "TEXT"
  | "UNSUPPORTED";

export type FormatDetection = {
  family: DetectedFamily;
  mediaType: string;
  supported: boolean;
  reason?: string;
  refusalCode?: "UNSUPPORTED" | "PROTECTED" | "UNREADABLE" | "LIMIT";
};

const TEXT_EXT = new Set([
  "txt", "md", "markdown", "json", "jsonl", "xml", "yaml", "yml", "ini", "toml",
  "log", "html", "htm", "css", "ts", "tsx", "js", "jsx", "mjs", "cjs", "py",
  "java", "c", "cpp", "h", "hpp", "cs", "go", "rs", "php", "rb", "sh", "ps1",
  "sql", "tf", "hcl", "properties", "gitignore", "csv", "tsv",
]);

export function sha256Hex(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

export function sanitizeFilename(name: string): string {
  const base = name.replace(/\\/g, "/").split("/").pop() ?? "fichier";
  const cleaned = base.replace(/[\u0000-\u001f<>:"|?*]/g, "_").trim();
  return cleaned.slice(0, 180) || "fichier";
}

function startsWith(bytes: Uint8Array, sig: number[]): boolean {
  if (bytes.length < sig.length) return false;
  return sig.every((b, i) => bytes[i] === b);
}

function extensionOf(filename: string): string {
  const base = filename.split("/").pop() ?? filename;
  const idx = base.lastIndexOf(".");
  if (idx <= 0 || idx === base.length - 1) return "";
  return base.slice(idx + 1).toLowerCase();
}

function looksLikeText(bytes: Uint8Array): boolean {
  if (bytes.length === 0) return true;
  const sample = bytes.subarray(0, Math.min(bytes.length, 8192));
  let suspicious = 0;
  for (const b of sample) {
    if (b === 0) return false;
    if (b < 7 || (b > 14 && b < 32 && b !== 9 && b !== 10 && b !== 13)) suspicious += 1;
  }
  return suspicious / sample.length < 0.05;
}

function decodePreview(bytes: Uint8Array): string {
  return Buffer.from(bytes.subarray(0, Math.min(bytes.length, 4096))).toString("utf8");
}

function zipExceedsLimits(bytes: Uint8Array): boolean {
  const buf = Buffer.from(bytes);
  let offset = 0;
  let entries = 0;
  let uncompressed = 0;
  while (offset + 30 <= buf.length) {
    if (buf.readUInt32LE(offset) !== 0x04034b50) break;
    entries += 1;
    uncompressed += buf.readUInt32LE(offset + 22);
    const nameLen = buf.readUInt16LE(offset + 26);
    const extraLen = buf.readUInt16LE(offset + 28);
    const compressed = buf.readUInt32LE(offset + 18);
    offset += 30 + nameLen + extraLen + compressed;
    if (entries > 4_000 || uncompressed > 80 * 1024 * 1024) return true;
  }
  return false;
}

function zipFamily(bytes: Uint8Array, filename: string): FormatDetection | null {
  if (!startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]) && !startsWith(bytes, [0x50, 0x4b, 0x05, 0x06])) {
    return null;
  }
  if (zipExceedsLimits(bytes)) {
    return {
      family: "UNSUPPORTED",
      mediaType: "application/zip",
      supported: false,
      refusalCode: "LIMIT",
      reason: "Limite de traitement atteinte.",
    };
  }
  const preview = Buffer.from(bytes.subarray(0, Math.min(bytes.length, 64_000))).toString("latin1");
  if (preview.includes("word/") || preview.includes("wordprocessingml")) {
    return { family: "WORD", mediaType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", supported: true };
  }
  if (preview.includes("xl/") || preview.includes("spreadsheetml")) {
    return { family: "SPREADSHEET", mediaType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", supported: true };
  }
  if (preview.includes("ppt/") || preview.includes("presentationml")) {
    return { family: "PRESENTATION", mediaType: "application/vnd.openxmlformats-officedocument.presentationml.presentation", supported: true };
  }
  if (preview.includes("mimetypeapplication/vnd.oasis.opendocument.text") || preview.includes("opendocument.text")) {
    return { family: "WORD", mediaType: "application/vnd.oasis.opendocument.text", supported: true };
  }
  if (preview.includes("mimetypeapplication/vnd.oasis.opendocument.spreadsheet") || preview.includes("opendocument.spreadsheet")) {
    return { family: "SPREADSHEET", mediaType: "application/vnd.oasis.opendocument.spreadsheet", supported: true };
  }
  if (preview.includes("mimetypeapplication/vnd.oasis.opendocument.presentation") || preview.includes("opendocument.presentation")) {
    return { family: "PRESENTATION", mediaType: "application/vnd.oasis.opendocument.presentation", supported: true };
  }
  return {
    family: "UNSUPPORTED",
    mediaType: "application/zip",
    supported: false,
    refusalCode: "UNSUPPORTED",
    reason: "Ce format d'archive n'est pas pris en charge.",
  };
}

export function detectImportedFormat(bytes: Uint8Array, filename: string): FormatDetection {
  if (startsWith(bytes, [0x4d, 0x5a]) || startsWith(bytes, [0x7f, 0x45, 0x4c, 0x46])) {
    return {
      family: "UNSUPPORTED",
      mediaType: "application/octet-stream",
      supported: false,
      refusalCode: "UNSUPPORTED",
      reason: "Ce format n'est pas pris en charge.",
    };
  }
  if (startsWith(bytes, [0x25, 0x50, 0x44, 0x46])) {
    const sample = Buffer.from(bytes.subarray(0, Math.min(bytes.length, 200_000))).toString("latin1");
    if (/\/Encrypt\b/.test(sample)) {
      return {
        family: "PDF",
        mediaType: "application/pdf",
        supported: false,
        refusalCode: "PROTECTED",
        reason: "Fichier protégé.",
      };
    }
    return { family: "PDF", mediaType: "application/pdf", supported: true };
  }
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47])) {
    return { family: "IMAGE", mediaType: "image/png", supported: true };
  }
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) {
    return { family: "IMAGE", mediaType: "image/jpeg", supported: true };
  }
  if (
    bytes.length >= 12 &&
    Buffer.from(bytes.subarray(0, 4)).toString("ascii") === "RIFF" &&
    Buffer.from(bytes.subarray(8, 12)).toString("ascii") === "WEBP"
  ) {
    return { family: "IMAGE", mediaType: "image/webp", supported: true };
  }
  if (startsWith(bytes, [0x49, 0x49, 0x2a, 0x00]) || startsWith(bytes, [0x4d, 0x4d, 0x00, 0x2a])) {
    return { family: "IMAGE", mediaType: "image/tiff", supported: true };
  }
  if (startsWith(bytes, [0x42, 0x4d])) {
    return { family: "IMAGE", mediaType: "image/bmp", supported: true };
  }
  if (startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0])) {
    const ext = extensionOf(filename);
    if (ext === "doc" || ext === "dot") {
      return { family: "WORD", mediaType: "application/msword", supported: true };
    }
    if (ext === "xls" || ext === "xlt") {
      return { family: "SPREADSHEET", mediaType: "application/vnd.ms-excel", supported: true };
    }
    if (ext === "ppt" || ext === "pot") {
      return { family: "PRESENTATION", mediaType: "application/vnd.ms-powerpoint", supported: true };
    }
    return { family: "WORD", mediaType: "application/x-ole-storage", supported: true };
  }
  const zip = zipFamily(bytes, filename);
  if (zip) return zip;
  const preview = decodePreview(bytes);
  if (preview.startsWith("{\\rtf")) {
    return { family: "WORD", mediaType: "application/rtf", supported: true };
  }
  const ext = extensionOf(filename);
  if (looksLikeText(bytes)) {
    const text = decodePreview(bytes);
    const lines = text.split(/\r?\n/).filter((line) => line.length > 0).slice(0, 8);
    const csvLike = lines.length >= 2 && lines.every((line) => line.includes(",") || line.includes("\t"));
    if (csvLike || ext === "csv" || ext === "tsv") {
      const tsv = ext === "tsv" || (lines[0]?.includes("\t") && !lines[0]?.includes(","));
      return {
        family: "SPREADSHEET",
        mediaType: tsv ? "text/tab-separated-values" : "text/csv",
        supported: true,
      };
    }
    return { family: "TEXT", mediaType: "text/plain", supported: true };
  }
  if (TEXT_EXT.has(ext) || filename === "Dockerfile" || filename === "Makefile") {
    return {
      family: "UNSUPPORTED",
      mediaType: "application/octet-stream",
      supported: false,
      refusalCode: "UNREADABLE",
      reason: "Fichier illisible.",
    };
  }
  return {
    family: "UNSUPPORTED",
    mediaType: "application/octet-stream",
    supported: false,
    refusalCode: "UNSUPPORTED",
    reason: "Ce format n'est pas pris en charge.",
  };
}

export function userFacingStatus(status: string, coverage: string): string {
  if (status === "ADMITTED" || status === "EXTRACTING") return "Extraction en cours";
  if (status === "AVAILABLE" && coverage === "COMPLETE") return "Exploitable";
  if (status === "PARTIAL" || coverage === "PARTIAL") return "Extraction partielle";
  if (status === "FAILED") return "Extraction échouée";
  return "Source admise";
}
