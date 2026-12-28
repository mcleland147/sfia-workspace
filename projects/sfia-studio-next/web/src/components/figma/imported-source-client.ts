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

export function setPendingImportedUploadIds(scope: string, ids: string[]) {
  pendingByScope.set(scope, ids);
}

export function takePendingImportedUploadIds(scope: string): string[] {
  const ids = pendingByScope.get(scope) ?? [];
  pendingByScope.delete(scope);
  return ids;
}

export function peekPendingImportedUploadIds(scope: string): string[] {
  return pendingByScope.get(scope) ?? [];
}

export function composerScopeKey(preparationId?: string, projectId?: string) {
  return preparationId || projectId || "composer";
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

export function takeReferencedImportedSources(scope: string): ComposerReferencedImportedSource[] {
  const sources = readReferencedImportedSources(scope);
  writeReferencedImportedSources(scope, []);
  return sources;
}
