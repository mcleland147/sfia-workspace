/**
 * Technical shape requested with the v1 restitution obligations.
 * The SDK does not guarantee a native JSON response.
 * Validation here is syntactic. Correlation and Git observation stay separate.
 */

export const SDK_REPORT_MAX_BYTES = 256_000;
export const MANIFEST_MAX_BYTES = 256_000;
export const HANDOFF_MAX_BYTES = 512_000;
export const PRODUCTION_MAX_BYTES = 256_000;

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

/** The format the Pilot inspects. A missing snapshot is the real historical state, not the current format. */
export function inspectedRestitutionFormat(text: string | null | undefined): string {
  const frozen = text?.trim();
  if (!frozen) {
    return "Format de restitution : non figé sur cette version. Une révision est requise avant un nouvel effet.";
  }
  return frozen;
}

export function restitutionFormatMarkdown(): string {
  const nullable = [
    "repository",
    "branchUsed",
    "workSha",
    "handoffCommitSha",
    "handoffPath",
    "manifestPath",
  ];
  return [
    "Format technique v1 demandé à Cursor. Le SDK ne garantit pas une sortie JSON native. Conserver le retour original.",
    "Un champ obligatoire absent n'est pas une valeur nulle. Une valeur nulle n'est acceptée que pour les références Git explicitement vides.",
    `Rapport SDK JSON ${RESTITUTION_SDK_REPORT_SHAPE.format} ${RESTITUTION_SDK_REPORT_SHAPE.version}.`,
    `Champs obligatoires : ${RESTITUTION_SDK_REPORT_SHAPE.required.join(", ")}.`,
    `Champs optionnels : ${RESTITUTION_SDK_REPORT_SHAPE.optional.join(", ")}.`,
    `Références Git présentes et nullables : ${nullable.join(", ")}.`,
    "Listes : done, notDone, testsRun, testsFailed, testsNotRun, blockers, reserves, limits, absences. Cardinalité zéro ou plus.",
    "Identités du rapport : projectId, interventionId, contractId, contractVersion, contractFingerprint, attemptId, sdkRunId, repository.",
    `Manifeste JSON ${RESTITUTION_MANIFEST_SHAPE.format} ${RESTITUTION_MANIFEST_SHAPE.version}. Chaque entrée porte : ${RESTITUTION_MANIFEST_SHAPE.entry.join(", ")}.`,
    "La disponibilité déclarée d'une entrée n'est pas une observation Studio.",
    `Review Handoff Markdown. Rubriques : ${RESTITUTION_HANDOFF_HEADINGS.join(" ; ")}.`,
    "La rubrique Identification porte des lignes exactes projectId, interventionId, contractId, contractVersion, contractFingerprint, attemptId, sdkRunId et repository.",
    "workSha et handoffCommitSha restent distincts. Le manifeste ne cite pas le SHA du commit qui le contient.",
    `Limites : rapport ${SDK_REPORT_MAX_BYTES} octets, manifeste ${MANIFEST_MAX_BYTES} octets, handoff ${HANDOFF_MAX_BYTES} octets. Un dépassement refuse le texte, il ne le tronque pas.`,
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

function presentNullable(record: Record<string, unknown>, key: string): string | null | undefined {
  if (!Object.prototype.hasOwnProperty.call(record, key)) return undefined;
  if (record[key] === null) return null;
  return typeof record[key] === "string" ? record[key] : undefined;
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
    if (presentNullable(record, key) === undefined) errors.push(`INVALID_${key}`);
  }
  for (const key of ["sdkRunId", "baseRef", "baseSha"] as const) {
    if (record[key] !== undefined && presentNullable(record, key) === undefined) errors.push(`INVALID_${key}`);
  }
  for (const key of ["workSha", "handoffCommitSha", "baseSha"] as const) {
    const value = presentNullable(record, key);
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
      if (presentNullable(entry, key) === undefined) errors.push(`INVALID_${key}_${index}`);
    }
    const commit = presentNullable(entry, "commit");
    const path = presentNullable(entry, "path");
    const nativeRef = presentNullable(entry, "nativeRef");
    if (!(commit && path) && !nativeRef && !presentNullable(entry, "absenceReason")) {
      errors.push(`UNADDRESSABLE_entry_${index}`);
    }
    if (commit && !SHA40.test(commit)) errors.push(`INVALID_commit_${index}`);
    entries.push({
      kind,
      role,
      attemptId,
      repository: presentNullable(entry, "repository") ?? null,
      branch: presentNullable(entry, "branch") ?? null,
      commit: commit ?? null,
      path: path ?? null,
      nativeRef: nativeRef ?? null,
      availability,
      contentFingerprint: presentNullable(entry, "contentFingerprint") ?? null,
      absenceReason: presentNullable(entry, "absenceReason") ?? null,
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

const HANDOFF_IDENTITY_KEYS = [
  "projectId",
  "interventionId",
  "contractId",
  "contractVersion",
  "contractFingerprint",
  "attemptId",
  "sdkRunId",
  "repository",
] as const;

export type HandoffIdentity = Partial<Record<(typeof HANDOFF_IDENTITY_KEYS)[number], string>>;

export type HandoffIdentityRead = {
  identity: HandoffIdentity;
  duplicateKeys: string[];
};

/** Exact `key: value` lines inside Identification. A repeated key with another value is a duplicate. */
export function readHandoffIdentity(markdown: string): HandoffIdentityRead | null {
  const section = markdown.split(/^## /m).find((part) => part.startsWith("Identification"));
  if (!section) return null;
  const found: HandoffIdentity = {};
  const duplicateKeys: string[] = [];
  for (const line of section.split("\n")) {
    const match = new RegExp(`^(${HANDOFF_IDENTITY_KEYS.join("|")}): (\\S.*)$`).exec(line.trim());
    if (!match) continue;
    const key = match[1] as keyof HandoffIdentity;
    const value = match[2].trim();
    if (found[key] !== undefined && found[key] !== value) duplicateKeys.push(key);
    else if (found[key] === undefined) found[key] = value;
  }
  if (Object.keys(found).length === 0) return null;
  return { identity: found, duplicateKeys };
}

export function parseHandoffIdentity(markdown: string): HandoffIdentity | null {
  return readHandoffIdentity(markdown)?.identity ?? null;
}
