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
