/**
 * Technical shape requested with the v1 restitution obligations.
 * The SDK does not guarantee a native JSON response.
 * Validation here is syntactic. Correlation and Git observation stay separate.
 */

export const SDK_REPORT_MAX_BYTES = 256_000;
export const MANIFEST_MAX_BYTES = 256_000;
export const HANDOFF_MAX_BYTES = 512_000;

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

export type FormatIssueKind =
  | "not_json"
  | "not_object"
  | "too_large"
  | "incomplete"
  | "rejected";

export type SdkReportV1 = {
  format: "sfia.cursor.sdk-report";
  version: "v1";
  projectId: string;
  interventionId: string | null;
  contractId: string;
  contractVersion: number;
  contractFingerprint: string;
  attemptId: string;
  summary: string;
  done: string[];
  notDone: string[];
  declaredVerdict: string;
  expectedResult: string;
  testsRun: string[];
  testsFailed: string[];
  testsNotRun: string[];
  blockers: string[];
  reserves: string[];
  limits: string[];
  repository: string | null;
  branchUsed: string | null;
  workSha: string | null;
  handoffCommitSha: string | null;
  handoffPath: string | null;
  manifestPath: string | null;
  absences: string[];
  sdkRunId?: string | null;
  baseRef?: string | null;
  baseSha?: string | null;
};

export type ManifestEntryV1 = {
  kind: string;
  role: string;
  attemptId: string;
  repository: string | null;
  branch: string | null;
  commit: string | null;
  path: string | null;
  nativeRef: string | null;
  availability: string;
  contentFingerprint: string | null;
  absenceReason: string | null;
};

export type ManifestV1 = {
  format: "sfia.cursor.collection-manifest";
  version: "v1";
  entries: ManifestEntryV1[];
};

export type FormatValidation<T> =
  | { ok: true; value: T }
  | { ok: false; kind: FormatIssueKind; errors: string[] };

const SHA40 = /^[0-9a-f]{40}$/i;

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function stringOrNull(value: unknown): string | null | undefined {
  if (value == null) return null;
  return typeof value === "string" ? value : undefined;
}

function stringList(value: unknown): string[] | undefined {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) return undefined;
  return value;
}

function utf8Size(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function validateSdkReportText(text: string): FormatValidation<SdkReportV1> {
  if (utf8Size(text) > SDK_REPORT_MAX_BYTES) {
    return { ok: false, kind: "too_large", errors: ["SDK_REPORT_TOO_LARGE"] };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
  }
  const record = asRecord(parsed);
  if (!record) return { ok: false, kind: "not_object", errors: ["SDK_REPORT_NOT_OBJECT"] };
  if (record.format !== "sfia.cursor.sdk-report" || record.version !== "v1") {
    return { ok: false, kind: "rejected", errors: ["SDK_REPORT_FORMAT_REJECTED"] };
  }
  const errors: string[] = [];
  const requiredStrings = [
    "projectId",
    "contractId",
    "contractFingerprint",
    "attemptId",
    "summary",
    "declaredVerdict",
    "expectedResult",
  ] as const;
  for (const key of requiredStrings) {
    if (typeof record[key] !== "string" || !String(record[key]).trim()) errors.push(`MISSING_${key}`);
  }
  if (typeof record.contractVersion !== "number" || !Number.isInteger(record.contractVersion)) {
    errors.push("MISSING_contractVersion");
  }
  if (record.interventionId != null && typeof record.interventionId !== "string") {
    errors.push("INVALID_interventionId");
  }
  for (const key of [
    "done",
    "notDone",
    "testsRun",
    "testsFailed",
    "testsNotRun",
    "blockers",
    "reserves",
    "limits",
    "absences",
  ] as const) {
    if (!stringList(record[key])) errors.push(`INVALID_${key}`);
  }
  for (const key of [
    "repository",
    "branchUsed",
    "workSha",
    "handoffCommitSha",
    "handoffPath",
    "manifestPath",
  ] as const) {
    if (stringOrNull(record[key]) === undefined) errors.push(`INVALID_${key}`);
  }
  for (const key of ["sdkRunId", "baseRef", "baseSha"] as const) {
    if (record[key] !== undefined && stringOrNull(record[key]) === undefined) errors.push(`INVALID_${key}`);
  }
  for (const key of ["workSha", "handoffCommitSha", "baseSha"] as const) {
    const value = stringOrNull(record[key]);
    if (value && !SHA40.test(value)) errors.push(`INVALID_${key}`);
  }
  if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
  return { ok: true, value: record as unknown as SdkReportV1 };
}

export function validateManifestText(text: string): FormatValidation<ManifestV1> {
  if (utf8Size(text) > MANIFEST_MAX_BYTES) {
    return { ok: false, kind: "too_large", errors: ["MANIFEST_TOO_LARGE"] };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, kind: "not_json", errors: ["MANIFEST_NOT_JSON"] };
  }
  const record = asRecord(parsed);
  if (!record) return { ok: false, kind: "not_object", errors: ["MANIFEST_NOT_OBJECT"] };
  if (record.format !== "sfia.cursor.collection-manifest" || record.version !== "v1") {
    return { ok: false, kind: "rejected", errors: ["MANIFEST_FORMAT_REJECTED"] };
  }
  if (!Array.isArray(record.entries)) {
    return { ok: false, kind: "incomplete", errors: ["MISSING_entries"] };
  }
  const entries: ManifestEntryV1[] = [];
  const errors: string[] = [];
  record.entries.forEach((item, index) => {
    const entry = asRecord(item);
    if (!entry) {
      errors.push(`INVALID_entry_${index}`);
      return;
    }
    const kind = entry.kind;
    const role = entry.role;
    const attemptId = entry.attemptId;
    const availability = entry.availability;
    if (typeof kind !== "string" || typeof role !== "string" || typeof attemptId !== "string") {
      errors.push(`INCOMPLETE_entry_${index}`);
      return;
    }
    if (typeof availability !== "string") {
      errors.push(`INVALID_availability_${index}`);
      return;
    }
    const nullable = ["repository", "branch", "commit", "path", "nativeRef", "contentFingerprint", "absenceReason"] as const;
    for (const key of nullable) {
      if (stringOrNull(entry[key]) === undefined) errors.push(`INVALID_${key}_${index}`);
    }
    const commit = stringOrNull(entry.commit);
    const path = stringOrNull(entry.path);
    const nativeRef = stringOrNull(entry.nativeRef);
    if (!(commit && path) && !nativeRef && !stringOrNull(entry.absenceReason)) {
      errors.push(`UNADDRESSABLE_entry_${index}`);
    }
    if (commit && !SHA40.test(commit)) errors.push(`INVALID_commit_${index}`);
    entries.push({
      kind,
      role,
      attemptId,
      repository: stringOrNull(entry.repository) ?? null,
      branch: stringOrNull(entry.branch) ?? null,
      commit: commit ?? null,
      path: path ?? null,
      nativeRef: nativeRef ?? null,
      availability,
      contentFingerprint: stringOrNull(entry.contentFingerprint) ?? null,
      absenceReason: stringOrNull(entry.absenceReason) ?? null,
    });
  });
  if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
  return {
    ok: true,
    value: { format: "sfia.cursor.collection-manifest", version: "v1", entries },
  };
}

export function handoffHeadingGaps(markdown: string): string[] {
  return RESTITUTION_HANDOFF_HEADINGS.filter(
    (heading) => !new RegExp(`^##\\s+${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(markdown),
  );
}

export const VALID_SDK_REPORT_EXAMPLE: SdkReportV1 = {
  format: "sfia.cursor.sdk-report",
  version: "v1",
  projectId: "prj_example",
  interventionId: null,
  contractId: "ctr_example",
  contractVersion: 1,
  contractFingerprint: "a".repeat(64),
  attemptId: "att_example",
  summary: "Retour scripted.",
  done: ["lecture"],
  notDone: [],
  declaredVerdict: "déclaré terminé",
  expectedResult: "trois objets",
  testsRun: [],
  testsFailed: [],
  testsNotRun: ["LIVE"],
  blockers: [],
  reserves: ["SCRIPTED"],
  limits: ["pas une conformité"],
  repository: "local-bare/scripted-restitution",
  branchUsed: "qualif/restitution",
  workSha: "b".repeat(40),
  handoffCommitSha: "c".repeat(40),
  handoffPath: "restitution/handoff.md",
  manifestPath: "restitution/manifest.json",
  absences: [],
  sdkRunId: "scripted-run-att_example",
};

export const INVALID_SDK_REPORT_EXAMPLES = {
  prose: "Rapport libre sans JSON.",
  wrongFormat: JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, format: "other" }),
  missingAttempt: JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, attemptId: "" }),
};
