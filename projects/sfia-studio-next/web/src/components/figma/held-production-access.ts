/**
 * One gate for a memorized Git production body.
 * Both the execution follow-up and the results bilan call it.
 * A late response is shown only when the latest projection still matches.
 */

export type HeldProductionScope = {
  projectId: string;
  attemptId: string;
  repository: string | null;
};

export type HeldProductionFileRef = {
  path: string;
  commitSha: string | null;
  currentAccess?: string | null;
};

export type HeldProductionReadingIdentity = {
  projectId: string;
  attemptId: string;
  repository: string | null;
  path: string;
  commitSha: string;
  content?: string;
};

export function heldProductionVisible(
  scope: HeldProductionScope,
  piece: { consultable: boolean; files?: HeldProductionFileRef[] } | null,
  reading: HeldProductionReadingIdentity | null,
): boolean {
  if (!piece?.consultable || !reading) return false;
  if (!scope.projectId || !scope.attemptId || !reading.commitSha || !reading.path) return false;
  if (reading.projectId !== scope.projectId) return false;
  if (reading.attemptId !== scope.attemptId) return false;
  if ((reading.repository ?? "") !== (scope.repository ?? "")) return false;
  return (piece.files ?? []).some(
    (file) =>
      file.path === reading.path &&
      file.commitSha === reading.commitSha &&
      file.currentAccess === "authorized",
  );
}

export function visibleProductionContent(
  scope: HeldProductionScope,
  piece: { consultable: boolean; files?: HeldProductionFileRef[] } | null,
  reading: HeldProductionReadingIdentity | null,
): string | null {
  if (!heldProductionVisible(scope, piece, reading)) return null;
  const content = reading?.content ?? "";
  return content.length > 0 ? content : null;
}
