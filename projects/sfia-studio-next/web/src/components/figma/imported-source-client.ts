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
    );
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
