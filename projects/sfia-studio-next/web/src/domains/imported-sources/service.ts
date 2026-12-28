import { and, asc, eq, inArray, lt, sql as dsql } from "drizzle-orm";
import { db, sql } from "@/db/client";
import {
  importedSourceDeletions,
  importedSourceFragments,
  importedSourceJobs,
  importedSourceMessageLinks,
  importedSourceOriginals,
  importedSourceUploads,
  importedSources,
  preparations,
} from "@/db/schema";
import { getPreparationContext } from "@/domains/preparation/service";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { detectImportedFormat, sanitizeFilename, sha256Hex, userFacingStatus } from "./detect-format";
import { extractImportedBytes, type ExtractionResult } from "./extract-pipeline";
import { appendDeletionLedger, readDeletionLedger } from "./deletion-ledger";
import { importedSourceLimits } from "./limits";

export type ImportedSourceInventoryItem = {
  id: string;
  originalFilename: string;
  detectedMediaType: string;
  detectedFamily: string;
  byteSize: number;
  contentSha256: string;
  status: string;
  coverage: string;
  userStatusLabel: string;
  errorMessage: string | null;
  createdAt: string;
  originMessageId: string | null;
};

export type ResolvedUpload = typeof importedSourceUploads.$inferSelect;

async function assertPreparationOwner(pilotId: string, preparationId: string) {
  const rows = await db
    .select({ id: preparations.id, ownerPilotId: preparations.ownerPilotId })
    .from(preparations)
    .where(and(eq(preparations.id, preparationId), eq(preparations.ownerPilotId, pilotId)))
    .limit(1);
  if (!rows[0]) throw new StudioError("NOT_FOUND", "Préparation introuvable");
}

export async function purgeExpiredImportedUploads() {
  const now = new Date();
  await db
    .update(importedSourceUploads)
    .set({ status: "ABANDONED", stagingBytes: null })
    .where(and(eq(importedSourceUploads.status, "STAGED"), lt(importedSourceUploads.expiresAt, now)));
  await db
    .delete(importedSourceUploads)
    .where(
      and(
        inArray(importedSourceUploads.status, ["ABANDONED", "REFUSED"]),
        lt(importedSourceUploads.expiresAt, now),
      ),
    );
}

export async function stageImportedUpload(input: {
  pilotId: string;
  preparationId: string;
  sessionId: string;
  filename: string;
  bytes: Buffer;
}): Promise<{
  uploadId: string;
  status: "STAGED" | "REFUSED";
  filename: string;
  byteSize: number;
  detectedFamily?: string;
  refusalCode?: string;
  refusalMessage?: string;
}> {
  await assertPreparationOwner(input.pilotId, input.preparationId);
  await purgeExpiredImportedUploads();
  const limits = importedSourceLimits();
  const filename = sanitizeFilename(input.filename);
  const expiresAt = new Date(Date.now() + limits.stagingTtlMs);
  if (input.bytes.byteLength > limits.maxUploadBytes) {
    const id = newId("upl");
    await db.insert(importedSourceUploads).values({
      id,
      ownerPilotId: input.pilotId,
      preparationId: input.preparationId,
      sessionId: input.sessionId,
      originalFilename: filename,
      detectedMediaType: null,
      byteSize: input.bytes.byteLength,
      contentSha256: sha256Hex(input.bytes),
      status: "REFUSED",
      refusalCode: "LIMIT",
      refusalMessage: "Limite de traitement atteinte.",
      stagingBytes: null,
      expiresAt,
    });
    return {
      uploadId: id,
      status: "REFUSED",
      filename,
      byteSize: input.bytes.byteLength,
      refusalCode: "LIMIT",
      refusalMessage: "Limite de traitement atteinte.",
    };
  }
  const detected = detectImportedFormat(input.bytes, filename);
  const id = newId("upl");
  const refused = !detected.supported;
  await db.insert(importedSourceUploads).values({
    id,
    ownerPilotId: input.pilotId,
    preparationId: input.preparationId,
    sessionId: input.sessionId,
    originalFilename: filename,
    detectedMediaType: detected.mediaType,
    byteSize: input.bytes.byteLength,
    contentSha256: sha256Hex(input.bytes),
    status: refused ? "REFUSED" : "STAGED",
    refusalCode: refused ? detected.refusalCode ?? "UNSUPPORTED" : null,
    refusalMessage: refused ? detected.reason ?? "Ce format n'est pas pris en charge." : null,
    stagingBytes: refused ? null : input.bytes,
    expiresAt,
  });
  return {
    uploadId: id,
    status: refused ? "REFUSED" : "STAGED",
    filename,
    byteSize: input.bytes.byteLength,
    detectedFamily: detected.family,
    refusalCode: refused ? detected.refusalCode : undefined,
    refusalMessage: refused ? detected.reason : undefined,
  };
}

export async function abandonImportedUpload(input: {
  pilotId: string;
  preparationId: string;
  sessionId: string;
  uploadId: string;
}) {
  await assertPreparationOwner(input.pilotId, input.preparationId);
  await db
    .update(importedSourceUploads)
    .set({ status: "ABANDONED", stagingBytes: null })
    .where(
      and(
        eq(importedSourceUploads.id, input.uploadId),
        eq(importedSourceUploads.ownerPilotId, input.pilotId),
        eq(importedSourceUploads.preparationId, input.preparationId),
        eq(importedSourceUploads.sessionId, input.sessionId),
        eq(importedSourceUploads.status, "STAGED"),
      ),
    );
}

export async function resolveUploadsForTurn(input: {
  pilotId: string;
  preparationId: string;
  sessionId: string;
  uploadIds: string[];
}) {
  await assertPreparationOwner(input.pilotId, input.preparationId);
  await purgeExpiredImportedUploads();
  const limits = importedSourceLimits();
  const ids = [...new Set(input.uploadIds.map((id) => id.trim()).filter(Boolean))];
  if (ids.length > limits.maxFilesPerTurn) {
    throw new StudioError("INVALID_REQUEST", "Limite de traitement atteinte.");
  }
  if (ids.length === 0) {
    return {
      admitted: [] as ResolvedUpload[],
      replayable: [] as ResolvedUpload[],
      refused: [] as Array<{ uploadId: string; message: string }>,
      binding: "",
    };
  }
  const rows = await db
    .select()
    .from(importedSourceUploads)
    .where(
      and(
        eq(importedSourceUploads.ownerPilotId, input.pilotId),
        eq(importedSourceUploads.preparationId, input.preparationId),
        eq(importedSourceUploads.sessionId, input.sessionId),
        inArray(importedSourceUploads.id, ids),
      ),
    );
  const byId = new Map(rows.map((row) => [row.id, row]));
  const admitted: ResolvedUpload[] = [];
  const replayable: ResolvedUpload[] = [];
  const refused: Array<{ uploadId: string; message: string }> = [];
  const bindingParts: string[] = [];
  for (const id of ids) {
    const row = byId.get(id);
    if (!row) {
      refused.push({ uploadId: id, message: "Fichier introuvable." });
      continue;
    }
    bindingParts.push(`${row.id}:${row.contentSha256}`);
    if (row.status === "REFUSED") {
      refused.push({ uploadId: id, message: row.refusalMessage ?? "Ce format n'est pas pris en charge." });
      continue;
    }
    if (row.status === "CONSUMED") {
      replayable.push(row);
      continue;
    }
    if (row.status !== "STAGED" || !row.stagingBytes || row.expiresAt.getTime() < Date.now()) {
      refused.push({ uploadId: id, message: "Fichier illisible." });
      continue;
    }
    admitted.push(row);
  }
  return {
    admitted,
    replayable,
    refused,
    binding: bindingParts.length ? `imports:${bindingParts.join(",")}` : "",
  };
}

export function uploadBinding(uploadIds: string[], hashes: string[]): string {
  return `imports:${uploadIds.join(",")}:${hashes.join(",")}`;
}

type AdmissionTx = Parameters<Parameters<typeof db.transaction>[0]>[0];

export async function admitImportedSourcesInTurn(input: {
  pilotId: string;
  preparationId: string;
  projectId: string | null;
  messageId: string;
  uploads: ResolvedUpload[];
  executor?: AdmissionTx;
  afterEachAssociation?: () => Promise<void>;
  failClosed?: boolean;
}) {
  const created: string[] = [];
  const failClosed = input.failClosed ?? Boolean(input.executor);
  const admit = async (tx: AdmissionTx) => {
    for (const [index, requested] of input.uploads.entries()) {
      const locked = await tx
        .select()
        .from(importedSourceUploads)
        .where(
          and(
            eq(importedSourceUploads.id, requested.id),
            eq(importedSourceUploads.ownerPilotId, input.pilotId),
            eq(importedSourceUploads.preparationId, input.preparationId),
          ),
        )
        .for("update")
        .limit(1);
      const upload = locked[0];
      if (!upload) {
        if (failClosed) throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
        continue;
      }
      const deletedUpload = await tx
        .select({ sourceId: importedSourceDeletions.sourceId })
        .from(importedSourceDeletions)
        .where(eq(importedSourceDeletions.originUploadId, upload.id))
        .limit(1);
      if (deletedUpload[0]) {
        if (failClosed) throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
        continue;
      }
      const existing = await tx
        .select({ id: importedSources.id, originMessageId: importedSources.originMessageId })
        .from(importedSources)
        .where(eq(importedSources.originUploadId, upload.id))
        .limit(1);
      if (existing[0]) {
        if (existing[0].originMessageId && existing[0].originMessageId !== input.messageId) {
          throw new StudioError("CONFLICT", "Cette pièce a déjà été admise dans un autre message.");
        }
        const alreadyLinked = await tx
          .select({ sourceId: importedSourceMessageLinks.sourceId })
          .from(importedSourceMessageLinks)
          .where(
            and(
              eq(importedSourceMessageLinks.messageId, input.messageId),
              eq(importedSourceMessageLinks.sourceId, existing[0].id),
            ),
          )
          .limit(1);
        if (!alreadyLinked[0]) {
          await tx.insert(importedSourceMessageLinks).values({
            messageId: input.messageId,
            sourceId: existing[0].id,
            ordinal: index + 1,
          });
        }
        created.push(existing[0].id);
        if (created.length === 1 && input.afterEachAssociation) await input.afterEachAssociation();
        continue;
      }
      if (upload.status === "CONSUMED") {
        if (failClosed) {
          throw new StudioError("CONFLICT", "Cette pièce a déjà été consommée sans source récupérable.");
        }
        continue;
      }
      if (upload.status !== "STAGED" || !upload.stagingBytes || upload.expiresAt.getTime() < Date.now()) {
        throw new StudioError("INVALID_REQUEST", "Fichier illisible.");
      }
      const sourceId = newId("src");
      const detected = detectImportedFormat(upload.stagingBytes as Buffer, upload.originalFilename);
      await tx.insert(importedSources).values({
        id: sourceId,
        ownerPilotId: input.pilotId,
        preparationId: input.preparationId,
        projectId: input.projectId,
        originMessageId: input.messageId,
        originUploadId: upload.id,
        originalFilename: upload.originalFilename,
        detectedMediaType: detected.mediaType,
        detectedFamily: detected.family,
        byteSize: upload.byteSize,
        contentSha256: upload.contentSha256,
        status: "ADMITTED",
        coverage: "NONE",
        userStatusLabel: userFacingStatus("ADMITTED", "NONE"),
        provenanceJson: {
          origin: "pilot-upload",
          uploadId: upload.id,
          admittedAt: new Date().toISOString(),
        },
      });
      await tx.insert(importedSourceOriginals).values({
        sourceId,
        contentSha256: upload.contentSha256,
        bytes: upload.stagingBytes as Buffer,
      });
      await tx.insert(importedSourceJobs).values({
        id: newId("job"),
        sourceId,
        status: "QUEUED",
      });
      await tx.insert(importedSourceMessageLinks).values({
        messageId: input.messageId,
        sourceId,
        ordinal: index + 1,
      });
      await tx
        .update(importedSourceUploads)
        .set({ status: "CONSUMED", stagingBytes: null })
        .where(and(eq(importedSourceUploads.id, upload.id), eq(importedSourceUploads.status, "STAGED")));
      created.push(sourceId);
      if (created.length === 1 && input.afterEachAssociation) await input.afterEachAssociation();
    }
    if (failClosed && created.length !== input.uploads.length) {
      throw new StudioError("CONFLICT", "L'admission des pièces n'a pas pu être confirmée.");
    }
  };
  if (input.executor) {
    await admit(input.executor);
  } else {
    await db.transaction(async (tx) => {
      await admit(tx);
    });
    void drainImportedSourceJobs().catch(() => undefined);
  }
  return created;
}

export async function listImportedSources(pilotId: string, preparationId: string): Promise<ImportedSourceInventoryItem[]> {
  await reapplyImportedSourceDeletions();
  await assertPreparationOwner(pilotId, preparationId);
  const rows = await db
    .select({
      id: importedSources.id,
      originalFilename: importedSources.originalFilename,
      detectedMediaType: importedSources.detectedMediaType,
      detectedFamily: importedSources.detectedFamily,
      byteSize: importedSources.byteSize,
      contentSha256: importedSources.contentSha256,
      status: importedSources.status,
      coverage: importedSources.coverage,
      userStatusLabel: importedSources.userStatusLabel,
      errorMessage: importedSources.errorMessage,
      createdAt: importedSources.createdAt,
      originMessageId: importedSources.originMessageId,
    })
    .from(importedSources)
    .where(and(eq(importedSources.ownerPilotId, pilotId), eq(importedSources.preparationId, preparationId)))
    .orderBy(asc(importedSources.createdAt));
  return rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
  }));
}

export async function getImportedSourceForScope(pilotId: string, preparationId: string, sourceId: string) {
  await assertPreparationOwner(pilotId, preparationId);
  const rows = await db
    .select()
    .from(importedSources)
    .where(
      and(
        eq(importedSources.id, sourceId),
        eq(importedSources.ownerPilotId, pilotId),
        eq(importedSources.preparationId, preparationId),
      ),
    )
    .limit(1);
  if (!rows[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
  return rows[0];
}

export async function getImportedSourceForPilot(pilotId: string, sourceId: string) {
  const rows = await db
    .select()
    .from(importedSources)
    .where(and(eq(importedSources.id, sourceId), eq(importedSources.ownerPilotId, pilotId)))
    .limit(1);
  if (!rows[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
  return rows[0];
}

const CONSULTATION_TEXT_LIMIT = 200_000;

export async function readImportedSourceConsultation(
  pilotId: string,
  preparationId: string,
  sourceId: string,
) {
  const { source, bytes } = await readImportedSourceOriginal(pilotId, preparationId, sourceId);
  const textLike =
    source.detectedFamily === "TEXT" ||
    source.detectedMediaType.startsWith("text/") ||
    source.detectedMediaType.includes("markdown") ||
    source.originalFilename.toLowerCase().endsWith(".md");
  if (!textLike) {
    return {
      sourceId: source.id,
      filename: source.originalFilename,
      family: source.detectedFamily,
      mediaType: source.detectedMediaType,
      contentSha256: source.contentSha256,
      kind: source.detectedMediaType === "application/pdf" || source.detectedMediaType.startsWith("image/")
        ? "original"
        : "unavailable",
      text: null as string | null,
      truncated: false,
    };
  }
  const decoded = bytes.toString("utf8");
  const truncated = decoded.length > CONSULTATION_TEXT_LIMIT;
  return {
    sourceId: source.id,
    filename: source.originalFilename,
    family: source.detectedFamily,
    mediaType: source.detectedMediaType,
    contentSha256: source.contentSha256,
    kind: "text" as const,
    text: truncated ? decoded.slice(0, CONSULTATION_TEXT_LIMIT) : decoded,
    truncated,
  };
}

export async function readImportedSourceOriginal(pilotId: string, preparationId: string, sourceId: string) {
  const source = await getImportedSourceForScope(pilotId, preparationId, sourceId);
  const originals = await db
    .select()
    .from(importedSourceOriginals)
    .where(eq(importedSourceOriginals.sourceId, source.id))
    .limit(1);
  if (!originals[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
  return { source, bytes: originals[0].bytes as Buffer };
}

export async function readImportedSourceText(input: {
  pilotId: string;
  preparationId: string;
  sourceId: string;
  charOffset?: number;
  maxChars?: number;
  expectedSha256?: string;
  remainingChars?: number;
}) {
  const ctx = await getPreparationContext(input.pilotId, input.preparationId);
  if (!ctx.conversation) throw new StudioError("NOT_FOUND", "Préparation introuvable");
  const source = await getImportedSourceForScope(input.pilotId, input.preparationId, input.sourceId);
  const offset = input.charOffset ?? 0;
  if (offset > 0 && !input.expectedSha256) {
    throw new StudioError("INVALID_REQUEST", "La continuation exige l'empreinte de la source.");
  }
  if (input.expectedSha256 && input.expectedSha256 !== source.contentSha256) {
    throw new StudioError("CONFLICT", "La source a changé.");
  }
  if (source.status === "ADMITTED" || source.status === "EXTRACTING") {
    return {
      sourceId: source.id,
      status: source.status,
      coverage: source.coverage,
      readable: false,
      message: "Extraction en cours.",
    };
  }
  const fragments = await db
    .select()
    .from(importedSourceFragments)
    .where(eq(importedSourceFragments.sourceId, source.id))
    .orderBy(asc(importedSourceFragments.ordinal));
  const content = fragments
    .map((fragment) => {
      const loc = fragment.locatorJson as Record<string, unknown>;
      const label =
        fragment.locatorKind === "page"
          ? `Page ${loc.page}`
          : fragment.locatorKind === "sheet"
            ? `Feuille ${loc.sheet}`
            : fragment.locatorKind === "slide"
              ? `Diapositive ${loc.slide}`
              : fragment.locatorKind === "line"
                ? `Ligne ${loc.line}`
                : fragment.locatorKind === "row"
                  ? `Ligne ${loc.row}`
                  : fragment.locatorKind;
      return `[${label}]\n${fragment.contentText}`;
    })
    .join("\n\n");
  const { pageTextRead } = await import("@/domains/conversation/text-read-window");
  const remaining = input.remainingChars ?? 300_000;
  const page = pageTextRead({
    content,
    charOffset: offset,
    maxChars: input.maxChars ?? 64_000,
    remainingChars: remaining,
  });
  return {
    sourceId: source.id,
    filename: source.originalFilename,
    status: source.status,
    coverage: source.coverage,
    contentSha256: source.contentSha256,
    readable: source.status === "AVAILABLE" || source.status === "PARTIAL",
    page,
  };
}

async function persistExtraction(
  sourceId: string,
  extractionVersion: number,
  jobId: string,
  leaseOwner: string,
  result: ExtractionResult,
) {
  return db.transaction(async (tx) => {
    const jobs = await tx
      .select()
      .from(importedSourceJobs)
      .where(and(eq(importedSourceJobs.id, jobId), eq(importedSourceJobs.leaseOwner, leaseOwner)))
      .for("update")
      .limit(1);
    if (!jobs[0] || jobs[0].status !== "RUNNING") return false;
    if (jobs[0].leaseExpiresAt && jobs[0].leaseExpiresAt.getTime() < Date.now()) return false;
    const current = await tx
      .select()
      .from(importedSources)
      .where(eq(importedSources.id, sourceId))
      .for("update")
      .limit(1);
    if (!current[0] || current[0].extractionVersion !== extractionVersion) return false;
    const deleted = await tx
      .select({ sourceId: importedSourceDeletions.sourceId })
      .from(importedSourceDeletions)
      .where(eq(importedSourceDeletions.sourceId, sourceId))
      .limit(1);
    if (deleted[0]) return false;
    await tx.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, sourceId));
    for (const [index, fragment] of result.fragments.entries()) {
      await tx.insert(importedSourceFragments).values({
        id: newId("frg"),
        sourceId,
        ordinal: index + 1,
        locatorKind: fragment.locatorKind,
        locatorJson: fragment.locator,
        contentText: fragment.text,
        contentSha256: sha256Hex(Buffer.from(fragment.text, "utf8")),
      });
    }
    await tx
      .update(importedSources)
      .set({
        status: result.status,
        coverage: result.coverage,
        userStatusLabel: userFacingStatus(result.status, result.coverage),
        errorCode: result.errorCode ?? null,
        errorMessage: result.errorMessage ?? null,
        detectedFamily: result.family,
        detectedMediaType: result.mediaType,
        updatedAt: new Date(),
      })
      .where(and(eq(importedSources.id, sourceId), eq(importedSources.extractionVersion, extractionVersion)));
    return true;
  });
}

function inlineExtractionAllowed() {
  if (process.env.SFIA_EXTRACTION_INLINE !== "1") return false;
  if (process.env.VITEST === "true") return true;
  return (process.env.STUDIO_LANE ?? "") === "RESTORE";
}

export function extractionContainerName() {
  const explicit = (process.env.SFIA_EXTRACTION_CONTAINER ?? "").trim();
  if (explicit) return explicit;
  const lane = (process.env.STUDIO_LANE ?? "").trim();
  if (lane === "RECETTE") return "sfia-next-extraction-recette";
  if (lane === "CI") return "sfia-next-extraction-ci";
  if (lane === "DEV") return "sfia-next-extraction";
  return "";
}

function workerUnavailableResult(bytes: Buffer, filename: string): ExtractionResult {
  const detected = detectImportedFormat(bytes, filename);
  return {
    status: "FAILED",
    coverage: "NONE",
    family: detected.family,
    mediaType: detected.mediaType,
    fragments: [],
    errorCode: "WORKER_UNAVAILABLE",
    errorMessage: "Le traitement des pièces est temporairement indisponible. Vous pouvez reprendre l'extraction.",
    reader: "worker",
  };
}

function multipartBody(filename: string, bytes: Buffer) {
  const boundary = `----sfia${Date.now()}`;
  const safe = filename.replace(/"/g, "");
  const head = Buffer.from(
    `--${boundary}\r\nContent-Disposition: form-data; name="filename"\r\n\r\n${safe}\r\n` +
      `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${safe}"\r\n` +
      `Content-Type: application/octet-stream\r\n\r\n`,
  );
  const tail = Buffer.from(`\r\n--${boundary}--\r\n`);
  return {
    body: Buffer.concat([head, bytes, tail]),
    contentType: `multipart/form-data; boundary=${boundary}`,
  };
}

async function postWorkerExtract(bytes: Buffer, filename: string, timeoutMs: number): Promise<ExtractionResult> {
  const container = extractionContainerName();
  if (container) {
    const { spawn } = await import("node:child_process");
    const stdout = await new Promise<string>((resolve, reject) => {
      const child = spawn(
        "docker",
        [
          "exec",
          "-i",
          "-e",
          `SFIA_EXTRACT_FILENAME_B64=${Buffer.from(filename, "utf8").toString("base64")}`,
          container,
          "npx",
          "tsx",
          "scripts/extract-stdin.ts",
        ],
        { stdio: ["pipe", "pipe", "pipe"] },
      );
      const chunks: Buffer[] = [];
      const timer = setTimeout(() => {
        child.kill("SIGKILL");
        reject(new Error("TIMEOUT"));
      }, timeoutMs);
      child.stdout.on("data", (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
      child.on("error", (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.on("close", (code) => {
        clearTimeout(timer);
        const stdout = Buffer.concat(chunks).toString("utf8").trim();
        if (!stdout) {
          reject(new Error(code === 0 ? "WORKER_EMPTY" : "WORKER_EXIT"));
          return;
        }
        resolve(stdout);
      });
      child.stdin.end(bytes);
    });
    return JSON.parse(stdout) as ExtractionResult;
  }
  const packed = multipartBody(filename, bytes);
  const limits = importedSourceLimits();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${limits.workerUrl}/v1/extract`, {
      method: "POST",
      headers: { "content-type": packed.contentType },
      body: packed.body,
      signal: controller.signal,
    });
    if (!res.ok) throw new Error("WORKER");
    return (await res.json()) as ExtractionResult;
  } finally {
    clearTimeout(timer);
  }
}

async function runExtraction(bytes: Buffer, filename: string): Promise<ExtractionResult> {
  const limits = importedSourceLimits();
  if (inlineExtractionAllowed()) {
    return extractImportedBytes(bytes, filename);
  }
  try {
    return await postWorkerExtract(bytes, filename, limits.extractionTimeoutMs);
  } catch {
    return workerUnavailableResult(bytes, filename);
  }
}

async function claimNextJob(leaseOwner: string) {
  const claimed = await sql`
    UPDATE imported_source_jobs
    SET status = 'RUNNING',
        lease_owner = ${leaseOwner},
        lease_expires_at = now() + interval '4 minutes',
        attempt_count = attempt_count + 1,
        updated_at = now()
    WHERE id = (
      SELECT id FROM imported_source_jobs
      WHERE status = 'QUEUED'
         OR (status = 'RUNNING' AND lease_expires_at < now())
      ORDER BY created_at
      LIMIT 1
      FOR UPDATE SKIP LOCKED
    )
    RETURNING id, source_id
  `;
  return (claimed as unknown as Array<{ id: string; source_id: string }>)[0] ?? null;
}

async function processOneJob(job: { id: string; source_id: string }, leaseOwner: string) {
  const sources = await db.select().from(importedSources).where(eq(importedSources.id, job.source_id)).limit(1);
  const source = sources[0];
  if (!source) {
    await db
      .update(importedSourceJobs)
      .set({ status: "CANCELLED", updatedAt: new Date() })
      .where(and(eq(importedSourceJobs.id, job.id), eq(importedSourceJobs.leaseOwner, leaseOwner)));
    return;
  }
  await db
    .update(importedSources)
    .set({ status: "EXTRACTING", userStatusLabel: userFacingStatus("EXTRACTING", source.coverage), updatedAt: new Date() })
    .where(eq(importedSources.id, source.id));
  const originals = await db
    .select()
    .from(importedSourceOriginals)
    .where(eq(importedSourceOriginals.sourceId, source.id))
    .limit(1);
  if (!originals[0]) {
    await db
      .update(importedSourceJobs)
      .set({ status: "CANCELLED", updatedAt: new Date() })
      .where(and(eq(importedSourceJobs.id, job.id), eq(importedSourceJobs.leaseOwner, leaseOwner)));
    return;
  }
  const heartbeat = setInterval(() => {
    void sql`
      UPDATE imported_source_jobs
      SET lease_expires_at = now() + interval '4 minutes', updated_at = now()
      WHERE id = ${job.id} AND lease_owner = ${leaseOwner} AND status = 'RUNNING'
    `;
  }, 30_000);
  let result: ExtractionResult;
  try {
    result = await runExtraction(originals[0].bytes as Buffer, source.originalFilename);
  } finally {
    clearInterval(heartbeat);
  }
  const persisted = await persistExtraction(source.id, source.extractionVersion, job.id, leaseOwner, result);
  if (persisted && result.status !== "FAILED") {
    const { indexImportedSource } = await import("./cognitive-index");
    await indexImportedSource(source.id).catch(() => undefined);
  }
  await db
    .update(importedSourceJobs)
    .set({
      status: persisted && result.status !== "FAILED" ? "SUCCEEDED" : persisted ? "FAILED" : "CANCELLED",
      lastError: result.errorMessage ?? null,
      updatedAt: new Date(),
    })
    .where(and(eq(importedSourceJobs.id, job.id), eq(importedSourceJobs.leaseOwner, leaseOwner)));
}

export async function processImportedSourceJobs(limit = 1) {
  const leaseOwner = newId("lease");
  let processed = 0;
  while (processed < limit) {
    const job = await claimNextJob(leaseOwner);
    if (!job) break;
    await processOneJob(job, leaseOwner);
    processed += 1;
  }
  return processed;
}

export async function drainImportedSourceJobs(maxJobs = 32) {
  let total = 0;
  const deadline = Date.now() + 120_000;
  while (total < maxJobs && Date.now() < deadline) {
    const n = await processImportedSourceJobs(1);
    if (n > 0) {
      total += n;
      continue;
    }
    const pending = await sql`
      SELECT count(*)::int AS n
      FROM imported_source_jobs
      WHERE status IN ('QUEUED', 'RUNNING')
    `;
    if (Number((pending as unknown as Array<{ n: number }>)[0]?.n ?? 0) === 0) break;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return total;
}

export async function retryImportedSourceExtraction(pilotId: string, preparationId: string, sourceId: string) {
  const source = await getImportedSourceForScope(pilotId, preparationId, sourceId);
  await db.transaction(async (tx) => {
    const locked = await tx
      .select()
      .from(importedSources)
      .where(eq(importedSources.id, source.id))
      .for("update")
      .limit(1);
    if (!locked[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
    const originals = await tx
      .select()
      .from(importedSourceOriginals)
      .where(eq(importedSourceOriginals.sourceId, source.id))
      .limit(1);
    const detected = originals[0]
      ? detectImportedFormat(originals[0].bytes as Buffer, locked[0].originalFilename)
      : null;
    await tx.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, source.id));
    await tx
      .update(importedSourceJobs)
      .set({ status: "CANCELLED", updatedAt: new Date() })
      .where(and(eq(importedSourceJobs.sourceId, source.id), inArray(importedSourceJobs.status, ["QUEUED", "RUNNING"])));
    await tx
      .update(importedSources)
      .set({
        status: "ADMITTED",
        coverage: "NONE",
        extractionVersion: locked[0].extractionVersion + 1,
        userStatusLabel: userFacingStatus("ADMITTED", "NONE"),
        detectedFamily: detected?.family ?? locked[0].detectedFamily,
        detectedMediaType: detected?.mediaType ?? locked[0].detectedMediaType,
        errorCode: null,
        errorMessage: null,
        updatedAt: new Date(),
      })
      .where(eq(importedSources.id, source.id));
    await tx.insert(importedSourceJobs).values({
      id: newId("job"),
      sourceId: source.id,
      status: "QUEUED",
    });
    await tx.execute(dsql`
      DELETE FROM derived_embedding_chunks
      WHERE source_id = ${source.id} AND source_kind = 'imported_source'
    `);
  });
  void drainImportedSourceJobs().catch(() => undefined);
}

async function purgeSourceRows(sourceId: string) {
  await db.delete(importedSourceMessageLinks).where(eq(importedSourceMessageLinks.sourceId, sourceId));
  await db.delete(importedSourceJobs).where(eq(importedSourceJobs.sourceId, sourceId));
  await db.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, sourceId));
  await db.delete(importedSourceOriginals).where(eq(importedSourceOriginals.sourceId, sourceId));
  await sql`
    DELETE FROM derived_embedding_chunks
    WHERE source_id = ${sourceId} AND source_kind = 'imported_source'
  `;
  await db.delete(importedSources).where(eq(importedSources.id, sourceId));
}

export async function deleteImportedSource(pilotId: string, preparationId: string, sourceId: string) {
  const source = await getImportedSourceForScope(pilotId, preparationId, sourceId);
  const deletedAt = new Date();
  await appendDeletionLedger({
    sourceId: source.id,
    ownerPilotId: source.ownerPilotId,
    preparationId: source.preparationId,
    contentSha256: source.contentSha256,
    originUploadId: source.originUploadId,
    deletedAt: deletedAt.toISOString(),
  });
  await db.transaction(async (tx) => {
    const locked = await tx
      .select({ id: importedSources.id })
      .from(importedSources)
      .where(eq(importedSources.id, source.id))
      .for("update")
      .limit(1);
    if (!locked[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
    await tx
      .insert(importedSourceDeletions)
      .values({
        sourceId: source.id,
        ownerPilotId: source.ownerPilotId,
        preparationId: source.preparationId,
        contentSha256: source.contentSha256,
        originUploadId: source.originUploadId,
        deletedAt,
      })
      .onConflictDoNothing();
    await tx.delete(importedSourceMessageLinks).where(eq(importedSourceMessageLinks.sourceId, source.id));
    await tx.delete(importedSourceJobs).where(eq(importedSourceJobs.sourceId, source.id));
    await tx.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, source.id));
    await tx.delete(importedSourceOriginals).where(eq(importedSourceOriginals.sourceId, source.id));
    await tx.execute(dsql`
      DELETE FROM derived_embedding_chunks
      WHERE source_id = ${source.id} AND source_kind = 'imported_source'
    `);
    await tx.delete(importedSources).where(eq(importedSources.id, source.id));
  });
}

export async function attachImportedSourcesToProject(preparationId: string, projectId: string) {
  await db
    .update(importedSources)
    .set({ projectId, updatedAt: new Date() })
    .where(eq(importedSources.preparationId, preparationId));
}

export async function purgeImportedSourcesForScope(preparationIds: string[], projectId: string | null) {
  const ids = new Set<string>();
  if (preparationIds.length) {
    const rows = await db
      .select({ id: importedSources.id })
      .from(importedSources)
      .where(inArray(importedSources.preparationId, preparationIds));
    for (const row of rows) ids.add(row.id);
    await db.delete(importedSourceUploads).where(inArray(importedSourceUploads.preparationId, preparationIds));
  }
  if (projectId) {
    const rows = await db
      .select({ id: importedSources.id })
      .from(importedSources)
      .where(eq(importedSources.projectId, projectId));
    for (const row of rows) ids.add(row.id);
  }
  for (const sourceId of ids) {
    await purgeSourceRows(sourceId);
  }
}

export async function reapplyImportedSourceDeletions() {
  const dbRows = await db.select().from(importedSourceDeletions);
  const ledgerRows = await readDeletionLedger();
  const ids = new Set([...dbRows.map((row) => row.sourceId), ...ledgerRows.map((row) => row.sourceId)]);
  for (const sourceId of ids) {
    await purgeSourceRows(sourceId);
  }
  return ids.size;
}

export async function listSourcesForMessage(messageId: string) {
  return db
    .select({
      sourceId: importedSourceMessageLinks.sourceId,
      ordinal: importedSourceMessageLinks.ordinal,
      filename: importedSources.originalFilename,
      family: importedSources.detectedFamily,
      status: importedSources.status,
      userStatusLabel: importedSources.userStatusLabel,
    })
    .from(importedSourceMessageLinks)
    .innerJoin(importedSources, eq(importedSources.id, importedSourceMessageLinks.sourceId))
    .where(eq(importedSourceMessageLinks.messageId, messageId))
    .orderBy(asc(importedSourceMessageLinks.ordinal));
}

export async function listSourcesForMessages(messageIds: string[]) {
  if (messageIds.length === 0) return [];
  return db
    .select({
      messageId: importedSourceMessageLinks.messageId,
      sourceId: importedSourceMessageLinks.sourceId,
      ordinal: importedSourceMessageLinks.ordinal,
      filename: importedSources.originalFilename,
      family: importedSources.detectedFamily,
      status: importedSources.status,
      userStatusLabel: importedSources.userStatusLabel,
    })
    .from(importedSourceMessageLinks)
    .innerJoin(importedSources, eq(importedSources.id, importedSourceMessageLinks.sourceId))
    .where(inArray(importedSourceMessageLinks.messageId, messageIds))
    .orderBy(asc(importedSourceMessageLinks.ordinal));
}

export async function compactImportedSourceInventory(pilotId: string, preparationId: string) {
  const items = await listImportedSources(pilotId, preparationId);
  if (items.length === 0) return "Sources importées: aucune.";
  return [
    "Sources importées disponibles (inventaire, pas une lecture):",
    ...items.map(
      (item) =>
        `- ${item.id} · ${item.originalFilename} · ${item.detectedFamily} · ${item.userStatusLabel} · ${item.coverage}`,
    ),
  ].join("\n");
}

void dsql;
