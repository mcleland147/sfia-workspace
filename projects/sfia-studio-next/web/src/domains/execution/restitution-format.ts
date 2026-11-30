/**
 * Technical shape requested with the v1 restitution obligations.
 * The SDK is not shown to guarantee a native JSON response.
 * Parsing and collection belong to a later cycle.
 */

export const RESTITUTION_SDK_REPORT_SHAPE = {
  format: "sfia.cursor.sdk-report",
  version: "v1",
  required: [
    "projectId",
    "interventionId",
    "contractId",
    "contractVersion",
    "contractFingerprint",
    "attemptId",
    "summary",
    "done",
    "notDone",
    "declaredVerdict",
    "expectedResult",
    "testsRun",
    "testsFailed",
    "testsNotRun",
    "blockers",
    "reserves",
    "limits",
    "repository",
    "branchUsed",
    "workSha",
    "handoffCommitSha",
    "handoffPath",
    "manifestPath",
    "absences",
  ],
  optional: ["sdkRunId", "baseRef", "baseSha"],
} as const;

export const RESTITUTION_MANIFEST_SHAPE = {
  format: "sfia.cursor.collection-manifest",
  version: "v1",
  entry: [
    "kind",
    "role",
    "attemptId",
    "repository",
    "branch",
    "commit",
    "path",
    "nativeRef",
    "availability",
    "contentFingerprint",
    "absenceReason",
  ],
} as const;

export const RESTITUTION_HANDOFF_HEADINGS = [
  "Identification",
  "Objectif et périmètre autorisé",
  "Sources consultées",
  "Travaux réalisés",
  "Travaux non réalisés",
  "Inventaire des fichiers",
  "Contenus ou références immuables",
  "Diffs et sections modifiées",
  "Commandes et vérifications",
  "Tests",
  "Preuves",
  "Productions externes",
  "Écarts",
  "Blocages, réserves et risques",
  "Dette et condition de sortie",
  "Informations Git",
  "Verdict déclaré et limites",
  "Référence du manifeste",
] as const;

export function restitutionFormatMarkdown(): string {
  return [
    "Format technique v1 demandé à Cursor. Le SDK ne garantit pas une sortie JSON native. Conserver le retour original.",
    `Rapport SDK : ${JSON.stringify(RESTITUTION_SDK_REPORT_SHAPE)}`,
    `Manifeste : ${JSON.stringify(RESTITUTION_MANIFEST_SHAPE)}`,
    `Review Handoff : ${RESTITUTION_HANDOFF_HEADINGS.join(" ; ")}.`,
    "workSha et handoffCommitSha restent distincts. Le manifeste ne cite pas le SHA du commit qui le contient.",
  ].join("\n");
}
