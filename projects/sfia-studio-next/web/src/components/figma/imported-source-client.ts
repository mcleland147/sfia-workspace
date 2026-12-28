export type ComposerImportedUpload = {
  localId: string;
  uploadId?: string;
  filename: string;
  byteSize: number;
  family?: string;
  status: "uploading" | "staged" | "refused" | "error";
  message?: string;
};

const pendingByScope = new Map<string, string[]>();

function pendingUploadStorageKey(scope: string) {
  return `sfia.composer.imported-uploads:v1:${scope}`;
}

function persistPendingUploadIds(scope: string, ids: string[]) {
  pendingByScope.set(scope, ids);
  if (typeof sessionStorage === "undefined") return;
  if (ids.length === 0) sessionStorage.removeItem(pendingUploadStorageKey(scope));
  else sessionStorage.setItem(pendingUploadStorageKey(scope), JSON.stringify(ids));
}

export function setPendingImportedUploadIds(scope: string, ids: string[]) {
  persistPendingUploadIds(scope, ids);
}

export function takePendingImportedUploadIds(scope: string): string[] {
  const ids = peekPendingImportedUploadIds(scope);
  persistPendingUploadIds(scope, []);
  return ids;
}

export function clearPendingImportedUploadIds(scope: string) {
  persistPendingUploadIds(scope, []);
}

export function peekPendingImportedUploadIds(scope: string): string[] {
  const memory = pendingByScope.get(scope);
  if (memory) return memory;
  if (typeof sessionStorage === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(pendingUploadStorageKey(scope));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const kept = parsed.filter((id): id is string => typeof id === "string" && Boolean(id.trim()));
    pendingByScope.set(scope, kept);
    return kept;
  } catch {
    return [];
  }
}

export function clearAcknowledgedImportedUploads(scope: string, acknowledgedIds: string[]) {
  const acked = new Set(acknowledgedIds);
  persistPendingUploadIds(
    scope,
    peekPendingImportedUploadIds(scope).filter((id) => !acked.has(id)),
  );
  persistComposerUploads(
    scope,
    readComposerUploads(scope).filter((item) => !item.uploadId || !acked.has(item.uploadId)),
  );
}

export function clearAcknowledgedReferencedSources(scope: string, acknowledgedSourceIds: string[]) {
  const acked = new Set(acknowledgedSourceIds);
  writeReferencedImportedSources(
    scope,
    readReferencedImportedSources(scope).filter((row) => !acked.has(row.sourceId)),
  );
}

export function composerScopeKey(preparationId?: string, projectId?: string) {
  return preparationId || projectId || "composer";
}

function composerUploadStorageKey(scope: string) {
  return `sfia.composer.imported-upload-items:v1:${scope}`;
}

export function persistComposerUploads(scope: string, uploads: ComposerImportedUpload[]) {
  if (typeof sessionStorage === "undefined") return;
  const kept = uploads.filter((item) => item.status === "staged" || item.status === "refused" || item.status === "error");
  sessionStorage.setItem(composerUploadStorageKey(scope), JSON.stringify(kept));
}

export function composerUploadsStatePresent(scope: string) {
  if (typeof sessionStorage === "undefined") return false;
  return sessionStorage.getItem(composerUploadStorageKey(scope)) != null;
}

export function composerRefsStatePresent(scope: string) {
  if (typeof sessionStorage === "undefined") return false;
  return sessionStorage.getItem(referencedStorageKey(scope)) != null;
}

export function readComposerUploads(scope: string): ComposerImportedUpload[] {
  if (typeof sessionStorage === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(composerUploadStorageKey(scope));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ComposerImportedUpload[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((row) => row && typeof row.localId === "string" && typeof row.filename === "string");
  } catch {
    return [];
  }
}

export function restorePendingComposerPayload(
  scope: string,
  pending: {
    importedUploadIds?: string[];
    importedUploads?: Array<{ uploadId: string; filename: string; family?: string; byteSize?: number }>;
    referencedImportedSources?: Array<{
      sourceId: string;
      expectedSha256: string;
      filename?: string;
      family?: string;
    }>;
  },
) {
  const uploadIds = pending.importedUploadIds ?? [];
  if (uploadIds.length > 0) setPendingImportedUploadIds(scope, uploadIds);
  const currentUploads = readComposerUploads(scope);
  if (!composerUploadsStatePresent(scope) && currentUploads.length === 0) {
    const items =
      pending.importedUploads && pending.importedUploads.length > 0
        ? pending.importedUploads.map((row) => ({
            localId: row.uploadId,
            uploadId: row.uploadId,
            filename: row.filename,
            byteSize: row.byteSize ?? 0,
            family: row.family,
            status: "staged" as const,
          }))
        : uploadIds.map((uploadId) => ({
            localId: uploadId,
            uploadId,
            filename: "Pièce jointe",
            byteSize: 0,
            status: "staged" as const,
          }));
    if (items.length > 0) persistComposerUploads(scope, items);
  } else {
    persistComposerUploads(
      scope,
      currentUploads.map((item) => {
        const captured = pending.importedUploads?.find((row) => row.uploadId === item.uploadId);
        return {
          ...item,
          filename:
            item.filename && item.filename !== item.uploadId
              ? item.filename
              : captured?.filename || item.filename,
          family: item.family || captured?.family,
        };
      }),
    );
  }
  const currentRefs = readReferencedImportedSources(scope);
  if (!composerRefsStatePresent(scope) && currentRefs.length === 0 && (pending.referencedImportedSources?.length ?? 0) > 0) {
    writeReferencedImportedSources(
      scope,
      (pending.referencedImportedSources ?? []).map((row) => ({
        sourceId: row.sourceId,
        filename: row.filename || row.sourceId,
        contentSha256: row.expectedSha256,
        family: row.family,
      })),
    );
  }
}

export type ComposerAdmissionStatus = "ADMITTED" | "REJECTED" | "UNKNOWN";

export type ComposerAdmissionResult = {
  status: ComposerAdmissionStatus;
  userMessageId?: string | null;
  turnCommandId?: string | null;
  reason?: string | null;
};

export function admissionFromHttpResponse(
  ok: boolean,
  body: {
    admission?: { status?: string; userMessageId?: string | null; turnCommandId?: string | null } | null;
    userMessageId?: string | null;
    turnCommandId?: string | null;
    error?: string;
    errorCategory?: string;
  } | null,
  httpStatus?: number,
): ComposerAdmissionResult {
  if (!ok) {
    if (typeof httpStatus === "number" && httpStatus >= 500) {
      return {
        status: "UNKNOWN",
        reason: body?.errorCategory ?? body?.error ?? "admission incertaine",
      };
    }
    return {
      status: "REJECTED",
      reason: body?.errorCategory ?? body?.error ?? "admission refusée",
    };
  }
  const userMessageId = body?.admission?.userMessageId ?? body?.userMessageId ?? null;
  const turnCommandId = body?.admission?.turnCommandId ?? body?.turnCommandId ?? null;
  if (body?.admission?.status === "ADMITTED" || userMessageId) {
    return { status: "ADMITTED", userMessageId, turnCommandId };
  }
  return { status: "UNKNOWN", reason: "admission non confirmée" };
}

export function prepPendingStorageKey(preparationId: string) {
  return `sfia.prep.pending:${preparationId}`;
}

export type ComposerReferencedImportedSource = {
  sourceId: string;
  filename: string;
  contentSha256: string;
  family?: string;
};

const referencedByScope = new Map<string, ComposerReferencedImportedSource[]>();

function referencedStorageKey(scope: string) {
  return `sfia.composer.imported-refs:v1:${scope}`;
}

export function readReferencedImportedSources(scope: string): ComposerReferencedImportedSource[] {
  const memory = referencedByScope.get(scope);
  if (memory) return memory;
  if (typeof sessionStorage === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(referencedStorageKey(scope));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ComposerReferencedImportedSource[];
    if (!Array.isArray(parsed)) return [];
    const kept = parsed.filter(
      (row) => row && typeof row.sourceId === "string" && typeof row.filename === "string",
    ).map((row) => ({
      sourceId: row.sourceId,
      filename: row.filename,
      contentSha256: row.contentSha256,
      family: row.family,
    }));
    referencedByScope.set(scope, kept);
    return kept;
  } catch {
    return [];
  }
}

export function writeReferencedImportedSources(
  scope: string,
  sources: ComposerReferencedImportedSource[],
) {
  referencedByScope.set(scope, sources);
  if (typeof sessionStorage === "undefined") return;
  sessionStorage.setItem(referencedStorageKey(scope), JSON.stringify(sources));
}

export function offerReferencedImportedSource(
  scope: string,
  source: ComposerReferencedImportedSource,
) {
  const current = readReferencedImportedSources(scope).filter((row) => row.sourceId !== source.sourceId);
  writeReferencedImportedSources(scope, [...current, source]);
}

export function peekReferencedImportedSources(scope: string): ComposerReferencedImportedSource[] {
  return readReferencedImportedSources(scope);
}

export function referencedImportedSourcesPayload(scope: string): Array<{
  sourceId: string;
  expectedSha256: string;
}> {
  return readReferencedImportedSources(scope)
    .filter((row) => row.sourceId && row.contentSha256)
    .map((row) => ({
      sourceId: row.sourceId,
      expectedSha256: row.contentSha256,
    }));
}

export type ThreadImportedSourceChip = {
  sourceId: string;
  filename: string;
  family: string;
  status: string;
  userStatusLabel: string;
};

/** Compact thread chips for a message that has left the composer and is not yet acknowledged. */
export function pendingThreadImportedSources(input: {
  uploads: Array<{ uploadId?: string; filename: string; family?: string }>;
  references: Array<{ sourceId: string; filename: string; family?: string }>;
}): ThreadImportedSourceChip[] {
  return [
    ...input.uploads.map((item, index) => ({
      sourceId: item.uploadId ? `pending:${item.uploadId}` : `pending:upload:${index}`,
      filename: item.filename,
      family: item.family || "fichier",
      status: "PENDING",
      userStatusLabel: "envoi en cours",
    })),
    ...input.references.map((item) => ({
      sourceId: item.sourceId,
      filename: item.filename,
      family: item.family || "fichier",
      status: "REFERENCED",
      userStatusLabel: "référence conservée",
    })),
  ];
}

export function importedSourceThreadHref(
  sourceId: string,
  surface: "sas" | "travail",
): string | undefined {
  if (!sourceId.startsWith("src_")) return undefined;
  const encoded = encodeURIComponent(sourceId);
  return surface === "travail"
    ? `?surface=document&importedSource=${encoded}`
    : `?importedSource=${encoded}`;
}

export function composerTurnIdentity(input: {
  text: string;
  uploadIds: string[];
  references: Array<{ sourceId: string; contentSha256: string }>;
  extra?: string;
}): string {
  const uploads = [...input.uploadIds].filter(Boolean).sort().join(",");
  const refs = input.references
    .map((row) => `${row.sourceId}:${row.contentSha256}`)
    .sort()
    .join(",");
  return `${input.text}|uploads:${uploads}|refs:${refs}${input.extra ?? ""}`;
}

export function clearReferencedImportedSources(scope: string) {
  writeReferencedImportedSources(scope, []);
}

export function takeReferencedImportedSources(scope: string): ComposerReferencedImportedSource[] {
  const sources = readReferencedImportedSources(scope);
  writeReferencedImportedSources(scope, []);
  return sources;
}
