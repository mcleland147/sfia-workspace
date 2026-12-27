import { and, asc, eq, inArray, sql as dsql } from "drizzle-orm";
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

async function assertPreparationOwner(pilotId: string, preparationId: string) {
  const rows = await db
    .select({ id: preparations.id, ownerPilotId: preparations.ownerPilotId })
    .from(preparations)
    .where(and(eq(preparations.id, preparationId), eq(preparations.ownerPilotId, pilotId)))
    .limit(1);
  if (!rows[0]) throw new StudioError("NOT_FOUND", "Préparation introuvable");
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
  const limits = importedSourceLimits();
  const filename = sanitizeFilename(input.filename);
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
      expiresAt: new Date(Date.now() + limits.maxUploadBytes),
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
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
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
  const limits = importedSourceLimits();
  const ids = [...new Set(input.uploadIds.map((id) => id.trim()).filter(Boolean))];
  if (ids.length > limits.maxFilesPerTurn) {
    throw new StudioError("INVALID_REQUEST", "Limite de traitement atteinte.");
  }
  if (ids.length === 0) return { admitted: [] as typeof importedSourceUploads.$inferSelect[], refused: [] as Array<{ uploadId: string; message: string }> };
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
  const admitted = [];
  const refused = [];
  for (const id of ids) {
    const row = byId.get(id);
    if (!row) {
      refused.push({ uploadId: id, message: "Fichier introuvable." });
      continue;
    }
    if (row.status === "REFUSED") {
      refused.push({ uploadId: id, message: row.refusalMessage ?? "Ce format n'est pas pris en charge." });
      continue;
    }
    if (row.status !== "STAGED" || !row.stagingBytes) {
      refused.push({ uploadId: id, message: "Fichier illisible." });
      continue;
    }
    admitted.push(row);
  }
  return { admitted, refused };
}

export function uploadBinding(uploadIds: string[], hashes: string[]): string {
  return `imports:${uploadIds.join(",")}:${hashes.join(",")}`;
}

export async function admitImportedSourcesInTurn(input: {
  pilotId: string;
  preparationId: string;
  projectId: string | null;
  messageId: string;
  uploads: Array<typeof importedSourceUploads.$inferSelect>;
}) {
  const created: string[] = [];
  for (const [index, upload] of input.uploads.entries()) {
    const existing = await db
      .select({ id: importedSources.id })
      .from(importedSources)
      .where(eq(importedSources.originUploadId, upload.id))
      .limit(1);
    if (existing[0]) {
      created.push(existing[0].id);
      continue;
    }
    const deleted = await db
      .select({ sourceId: importedSourceDeletions.sourceId })
      .from(importedSourceDeletions)
      .where(eq(importedSourceDeletions.contentSha256, upload.contentSha256))
      .limit(1);
    void deleted;
    const sourceId = newId("src");
    const detected = detectImportedFormat(upload.stagingBytes as Buffer, upload.originalFilename);
    await db.insert(importedSources).values({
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
    await db.insert(importedSourceOriginals).values({
      sourceId,
      contentSha256: upload.contentSha256,
      bytes: upload.stagingBytes as Buffer,
    });
    await db.insert(importedSourceJobs).values({
      id: newId("job"),
      sourceId,
      status: "QUEUED",
    });
    await db.insert(importedSourceMessageLinks).values({
      messageId: input.messageId,
      sourceId,
      ordinal: index + 1,
    });
    await db
      .update(importedSourceUploads)
      .set({ status: "CONSUMED", stagingBytes: null })
      .where(eq(importedSourceUploads.id, upload.id));
    created.push(sourceId);
  }
  void processImportedSourceJobs().catch(() => undefined);
  return created;
}

export async function listImportedSources(pilotId: string, preparationId: string): Promise<ImportedSourceInventoryItem[]> {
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

export async function getImportedSourceForPilot(pilotId: string, sourceId: string) {
  const rows = await db
    .select()
    .from(importedSources)
    .where(and(eq(importedSources.id, sourceId), eq(importedSources.ownerPilotId, pilotId)))
    .limit(1);
  if (!rows[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
  return rows[0];
}

export async function readImportedSourceOriginal(pilotId: string, sourceId: string) {
  const source = await getImportedSourceForPilot(pilotId, sourceId);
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
}) {
  const ctx = await getPreparationContext(input.pilotId, input.preparationId);
  if (!ctx.conversation) throw new StudioError("NOT_FOUND", "Préparation introuvable");
  const source = await getImportedSourceForPilot(input.pilotId, input.sourceId);
  if (source.preparationId !== input.preparationId) throw new StudioError("NOT_FOUND", "Source introuvable");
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
      const label = fragment.locatorKind === "page"
        ? `Page ${loc.page}`
        : fragment.locatorKind === "sheet"
          ? `Feuille ${loc.sheet}`
          : fragment.locatorKind === "slide"
            ? `Diapositive ${loc.slide}`
            : fragment.locatorKind === "line"
              ? `Ligne ${loc.line}`
              : fragment.locatorKind;
      return `[${label}]\n${fragment.contentText}`;
    })
    .join("\n\n");
  const { pageTextRead } = await import("@/domains/conversation/text-read-window");
  const page = pageTextRead({
    content,
    charOffset: input.charOffset ?? 0,
    maxChars: input.maxChars ?? 64_000,
    remainingChars: input.maxChars ?? 64_000,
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

async function persistExtraction(sourceId: string, extractionVersion: number, result: ExtractionResult) {
  const current = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.id, sourceId))
    .limit(1);
  if (!current[0] || current[0].extractionVersion !== extractionVersion) return false;
  const deleted = await db
    .select({ sourceId: importedSourceDeletions.sourceId })
    .from(importedSourceDeletions)
    .where(eq(importedSourceDeletions.sourceId, sourceId))
    .limit(1);
  if (deleted[0]) return false;
  await db.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, sourceId));
  for (const [index, fragment] of result.fragments.entries()) {
    await db.insert(importedSourceFragments).values({
      id: newId("frg"),
      sourceId,
      ordinal: index + 1,
      locatorKind: fragment.locatorKind,
      locatorJson: fragment.locator,
      contentText: fragment.text,
      contentSha256: sha256Hex(Buffer.from(fragment.text, "utf8")),
    });
  }
  await db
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
}

async function runExtraction(bytes: Buffer, filename: string): Promise<ExtractionResult> {
  const limits = importedSourceLimits();
  if (process.env.SFIA_EXTRACTION_INLINE === "1") {
    return extractImportedBytes(bytes, filename);
  }
  const form = new FormData();
  form.set("filename", filename);
  form.set("file", new Blob([new Uint8Array(bytes)]), filename);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), limits.extractionTimeoutMs);
  try {
    const res = await fetch(`${limits.workerUrl}/v1/extract`, {
      method: "POST",
      body: form,
      signal: controller.signal,
    });
    if (!res.ok) {
      return {
        status: "FAILED",
        coverage: "NONE",
        family: "UNSUPPORTED",
        mediaType: "application/octet-stream",
        fragments: [],
        errorCode: "RETRY",
        errorMessage: "Traitement à reprendre.",
        reader: "worker",
      };
    }
    return (await res.json()) as ExtractionResult;
  } catch {
    return {
      status: "FAILED",
      coverage: "NONE",
      family: "UNSUPPORTED",
      mediaType: "application/octet-stream",
      fragments: [],
      errorCode: "RETRY",
      errorMessage: "Traitement à reprendre.",
      reader: "worker",
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function processImportedSourceJobs(limit = 4) {
  const owner = newId("lease");
  const claimed = await sql`
    UPDATE imported_source_jobs
    SET status = 'RUNNING',
        lease_owner = ${owner},
        lease_expires_at = now() + interval '3 minutes',
        attempt_count = attempt_count + 1,
        updated_at = now()
    WHERE id IN (
      SELECT id FROM imported_source_jobs
      WHERE status = 'QUEUED'
         OR (status = 'RUNNING' AND lease_expires_at < now())
      ORDER BY created_at
      LIMIT ${limit}
      FOR UPDATE SKIP LOCKED
    )
    RETURNING id, source_id
  `;
  for (const job of claimed as unknown as Array<{ id: string; source_id: string }>) {
    const sources = await db.select().from(importedSources).where(eq(importedSources.id, job.source_id)).limit(1);
    const source = sources[0];
    if (!source) {
      await db.update(importedSourceJobs).set({ status: "CANCELLED", updatedAt: new Date() }).where(eq(importedSourceJobs.id, job.id));
      continue;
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
      await db.update(importedSourceJobs).set({ status: "CANCELLED", updatedAt: new Date() }).where(eq(importedSourceJobs.id, job.id));
      continue;
    }
    const result = await runExtraction(originals[0].bytes as Buffer, source.originalFilename);
    const persisted = await persistExtraction(source.id, source.extractionVersion, result);
    await db
      .update(importedSourceJobs)
      .set({
        status: persisted && result.status !== "FAILED" ? "SUCCEEDED" : persisted ? "FAILED" : "CANCELLED",
        lastError: result.errorMessage ?? null,
        updatedAt: new Date(),
      })
      .where(and(eq(importedSourceJobs.id, job.id), eq(importedSourceJobs.leaseOwner, owner)));
  }
}

export async function retryImportedSourceExtraction(pilotId: string, sourceId: string) {
  const source = await getImportedSourceForPilot(pilotId, sourceId);
  await db
    .update(importedSources)
    .set({
      status: "ADMITTED",
      extractionVersion: source.extractionVersion + 1,
      userStatusLabel: userFacingStatus("ADMITTED", "NONE"),
      updatedAt: new Date(),
    })
    .where(eq(importedSources.id, source.id));
  await db.insert(importedSourceJobs).values({
    id: newId("job"),
    sourceId: source.id,
    status: "QUEUED",
  });
  void processImportedSourceJobs().catch(() => undefined);
}

export async function deleteImportedSource(pilotId: string, sourceId: string) {
  const source = await getImportedSourceForPilot(pilotId, sourceId);
  await db.insert(importedSourceDeletions).values({
    sourceId: source.id,
    ownerPilotId: source.ownerPilotId,
    preparationId: source.preparationId,
    contentSha256: source.contentSha256,
  }).onConflictDoNothing();
  await db.delete(importedSourceMessageLinks).where(eq(importedSourceMessageLinks.sourceId, source.id));
  await db.delete(importedSourceJobs).where(eq(importedSourceJobs.sourceId, source.id));
  await db.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, source.id));
  await db.delete(importedSourceOriginals).where(eq(importedSourceOriginals.sourceId, source.id));
  await db.delete(importedSources).where(eq(importedSources.id, source.id));
}

export async function attachImportedSourcesToProject(preparationId: string, projectId: string) {
  await db
    .update(importedSources)
    .set({ projectId, updatedAt: new Date() })
    .where(eq(importedSources.preparationId, preparationId));
}

export async function reapplyImportedSourceDeletions() {
  const rows = await db.select().from(importedSourceDeletions);
  for (const row of rows) {
    await db.delete(importedSourceMessageLinks).where(eq(importedSourceMessageLinks.sourceId, row.sourceId));
    await db.delete(importedSourceJobs).where(eq(importedSourceJobs.sourceId, row.sourceId));
    await db.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, row.sourceId));
    await db.delete(importedSourceOriginals).where(eq(importedSourceOriginals.sourceId, row.sourceId));
    await db.delete(importedSources).where(eq(importedSources.id, row.sourceId));
  }
  return rows.length;
}

export async function listSourcesForMessage(messageId: string) {
  return db
    .select({
      sourceId: importedSourceMessageLinks.sourceId,
      ordinal: importedSourceMessageLinks.ordinal,
      filename: importedSources.originalFilename,
      status: importedSources.status,
      userStatusLabel: importedSources.userStatusLabel,
    })
    .from(importedSourceMessageLinks)
    .innerJoin(importedSources, eq(importedSources.id, importedSourceMessageLinks.sourceId))
    .where(eq(importedSourceMessageLinks.messageId, messageId))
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
