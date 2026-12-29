/**
 * Technical limits for imported sources.
 * These are resource bounds, not a document-count or page-count product quota.
 * The historical Git/WEB PDF reader limits are not reused here.
 */
export const IMPORTED_SOURCE_LIMITS = {
  maxUploadBytes: 40 * 1024 * 1024,
  maxFilesPerTurn: 20,
  stagingTtlMs: 24 * 60 * 60 * 1000,
  extractionTimeoutMs: 120_000,
  maxDecompressedBytes: 80 * 1024 * 1024,
  maxZipEntries: 4_000,
  maxPdfPages: 200,
  maxExtractedChars: 2_000_000,
  workerUrl: process.env.SFIA_EXTRACTION_WORKER_URL ?? "http://127.0.0.1:3410",
} as const;

export function importedSourceLimits() {
  return {
    maxUploadBytes: Number(process.env.SFIA_IMPORT_MAX_BYTES ?? IMPORTED_SOURCE_LIMITS.maxUploadBytes),
    maxFilesPerTurn: Number(process.env.SFIA_IMPORT_MAX_FILES_PER_TURN ?? IMPORTED_SOURCE_LIMITS.maxFilesPerTurn),
    extractionTimeoutMs: Number(
      process.env.SFIA_IMPORT_EXTRACT_TIMEOUT_MS ?? IMPORTED_SOURCE_LIMITS.extractionTimeoutMs,
    ),
    workerUrl: process.env.SFIA_EXTRACTION_WORKER_URL ?? IMPORTED_SOURCE_LIMITS.workerUrl,
    stagingTtlMs: Number(process.env.SFIA_IMPORT_STAGING_TTL_MS ?? IMPORTED_SOURCE_LIMITS.stagingTtlMs),
  };
}
