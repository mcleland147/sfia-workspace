import { inflateRawSync } from "node:zlib";

export const MAX_ARCHIVE_BYTES = 12 * 1024 * 1024;
const MAX_ENTRY_COUNT = 200;
const MAX_UNCOMPRESSED_PER_ENTRY = 512 * 1024;
const MAX_TOTAL_UNCOMPRESSED = 2 * 1024 * 1024;

export type ZipLogExtraction = {
  archiveReceived: true;
  archiveExtracted: boolean;
  selectedEntry: string | null;
  logExcerpt: string | null;
  truncated: boolean;
  byteLength: number;
  extractionNote: string;
};

function safeEntryPath(raw: string): string | null {
  const norm = raw.replace(/\\/g, "/");
  if (norm.includes("..") || norm.startsWith("/")) return null;
  return norm;
}

/**
 * Bounded plaintext extraction from a GitHub Actions log ZIP.
 * Treats content as untrusted external data.
 */
export function extractZipLogExcerpt(
  bytes: Buffer,
  input?: {
    preferJobName?: string | null;
    preferPathSubstring?: string | null;
    offset?: number;
    limit?: number;
  },
): ZipLogExtraction {
  const byteLength = bytes.length;
  if (byteLength === 0 || byteLength > MAX_ARCHIVE_BYTES) {
    return {
      archiveReceived: true,
      archiveExtracted: false,
      selectedEntry: null,
      logExcerpt: null,
      truncated: false,
      byteLength,
      extractionNote:
        byteLength === 0
          ? "Archive vide — aucun extrait."
          : "Archive trop volumineuse — extraction refusée.",
    };
  }

  const offset = Math.max(0, input?.offset ?? 0);
  const limit = Math.min(Math.max(1, input?.limit ?? 4_000), 16_000);
  const preferJob = input?.preferJobName?.trim().toLowerCase() || "";
  const preferSub = input?.preferPathSubstring?.trim().toLowerCase() || "";

  type Candidate = { path: string; text: string; score: number };
  const candidates: Candidate[] = [];
  let pos = 0;
  let entryCount = 0;
  let sawEntry = false;
  let totalUncompressed = 0;

  while (pos + 30 <= bytes.length) {
    if (bytes[pos] !== 0x50 || bytes[pos + 1] !== 0x4b || bytes[pos + 2] !== 0x03 || bytes[pos + 3] !== 0x04) {
      break;
    }
    sawEntry = true;
    entryCount += 1;
    if (entryCount > MAX_ENTRY_COUNT) {
      return {
        archiveReceived: true,
        archiveExtracted: false,
        selectedEntry: null,
        logExcerpt: null,
        truncated: false,
        byteLength,
        extractionNote: "Trop d'entrées dans l'archive — extraction bornée refusée.",
      };
    }

    const compression = bytes.readUInt16LE(pos + 8);
    const compressedSize = bytes.readUInt32LE(pos + 18);
    const uncompressedSize = bytes.readUInt32LE(pos + 22);
    const nameLen = bytes.readUInt16LE(pos + 26);
    const extraLen = bytes.readUInt16LE(pos + 28);
    const headerEnd = pos + 30 + nameLen + extraLen;
    if (headerEnd > bytes.length) break;

    const nameRaw = bytes.subarray(pos + 30, pos + 30 + nameLen).toString("utf8");
    const path = safeEntryPath(nameRaw);
    const dataStart = headerEnd;
    const dataEnd = dataStart + compressedSize;
    if (dataEnd > bytes.length) break;

    if (
      path &&
      uncompressedSize <= MAX_UNCOMPRESSED_PER_ENTRY &&
      totalUncompressed + uncompressedSize <= MAX_TOTAL_UNCOMPRESSED
    ) {
      const compressed = bytes.subarray(dataStart, dataEnd);
      let text: string | null = null;
      try {
        if (compression === 0) {
          text = compressed.toString("utf8");
        } else if (compression === 8) {
          if (uncompressedSize > MAX_UNCOMPRESSED_PER_ENTRY) {
            text = null;
          } else {
            try {
              text = inflateRawSync(compressed, { maxOutputLength: MAX_UNCOMPRESSED_PER_ENTRY }).toString(
                "utf8",
              );
            } catch {
              text = null;
            }
          }
        }
      } catch {
        text = null;
      }
      if (text != null && text.length > 0) {
        totalUncompressed += text.length;
        const lower = path.toLowerCase();
        let score = lower.endsWith(".txt") ? 10 : lower.endsWith(".log") ? 8 : 0;
        if (preferJob && lower.includes(preferJob)) score += 20;
        if (preferSub && lower.includes(preferSub)) score += 12;
        if (lower.includes("job")) score += 2;
        candidates.push({ path, text, score });
      }
    }

    pos = dataEnd;
  }

  if (!sawEntry) {
    return {
      archiveReceived: true,
      archiveExtracted: false,
      selectedEntry: null,
      logExcerpt: null,
      truncated: false,
      byteLength,
      extractionNote: "Archive non reconnue — aucun en-tête ZIP.",
    };
  }

  if (candidates.length === 0) {
    return {
      archiveReceived: true,
      archiveExtracted: true,
      selectedEntry: null,
      logExcerpt: null,
      truncated: false,
      byteLength,
      extractionNote: "Archive reçue — aucun fichier texte exploitable extrait.",
    };
  }

  candidates.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));
  const chosen = candidates[0]!;
  const slice = chosen.text.slice(offset, offset + limit);
  const truncated = offset + limit < chosen.text.length;

  return {
    archiveReceived: true,
    archiveExtracted: true,
    selectedEntry: chosen.path,
    logExcerpt: slice,
    truncated,
    byteLength,
    extractionNote: truncated
      ? "Extrait partiel — poursuivre avec offset si nécessaire."
      : "Extrait borné — contenu externe non fiable.",
  };
}