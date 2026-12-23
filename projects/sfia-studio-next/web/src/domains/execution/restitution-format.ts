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
    return "Format de restitution : non enregistré sur cette version.";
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

export type FormatConformance = "native" | "normalized";

export type FormatValidation<T> =
  | { ok: true; value: T; conformance: FormatConformance; normalizedFields: string[] }
  | { ok: false; kind: FormatIssueKind; errors: string[]; partial: T | null };

const SHA40 = /^[0-9a-f]{40}$/i;

export type MinimalGitPiece = {
  repository: string;
  commit: string;
  path: string;
  /** Absent or any other value stays a project production. The path is not interpreted. */
  role: "review-handoff" | "production";
};

/** Exact fence. No reading of surrounding prose or of the path. Attested pieces only. */
export function parseMinimalGitPieces(text: string): MinimalGitPiece[] {
  return parseDeclaredGitPieces(text)
    .filter((piece): piece is DeclaredGitPiece & { commit: string } => Boolean(piece.commit) && !piece.path.includes(".."))
    .map((piece) => ({
      repository: piece.repository,
      commit: piece.commit,
      path: piece.path,
      role: piece.role,
    }));
}

export type DeclaredGitPiece = {
  repository: string;
  commit: string | null;
  declaredCommit: string;
  path: string;
  role: "review-handoff" | "production";
};

/** Why a declared commit cannot attest a Git piece. A valid SHA returns null. */
export function declaredCommitGap(declaredCommit: string): "COMMIT_SHA_INCOMPLETE" | "COMMIT_SHA_INVALID" | null {
  const value = declaredCommit.trim();
  if (SHA40.test(value)) return null;
  if (/^[0-9a-f]+$/i.test(value)) return "COMMIT_SHA_INCOMPLETE";
  return "COMMIT_SHA_INVALID";
}

/**
 * Single reader of sfia-git-piece fences.
 * A declared piece stays visible when its commit cannot be attested.
 * The commit is never repaired from a sibling piece.
 */
export function parseDeclaredGitPieces(text: string): DeclaredGitPiece[] {
  const pieces: DeclaredGitPiece[] = [];
  const fence = /```sfia-git-piece\r?\n([\s\S]*?)```/g;
  for (const match of text.matchAll(fence)) {
    const body = match[1] ?? "";
    const repository = body.match(/^repository:\s*(\S+)\s*$/m)?.[1] ?? "";
    const declaredCommit = body.match(/^commit:\s*(\S+)\s*$/im)?.[1] ?? "";
    const path = body.match(/^path:\s*(\S+)\s*$/m)?.[1] ?? "";
    const role = body.match(/^role:\s*(\S+)\s*$/m)?.[1] === "review-handoff" ? "review-handoff" : "production";
    if (!repository || !declaredCommit || !path) continue;
    const commit = SHA40.test(declaredCommit) ? declaredCommit.toLowerCase() : null;
    pieces.push({ repository, commit, declaredCommit, path, role });
  }
  return pieces;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function presentNullable(record: Record<string, unknown>, key: string): string | null | undefined {
  if (!Object.prototype.hasOwnProperty.call(record, key)) return undefined;
  if (record[key] === null) return null;
  return typeof record[key] === "string" ? record[key] : undefined;
}

const STRUCTURED_LIST_FIELDS: Record<string, string[]> = {
  testsRun: ["name", "result", "detail"],
  testsNotRun: ["name", "reason"],
  blockers: ["issue", "resolution"],
  absences: ["item", "reason"],
};

function scalarText(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return null;
}

function structuredItem(value: unknown, fields: string[]): string | undefined {
  if (typeof value === "string") return value;
  const record = asRecord(value);
  if (!record) return undefined;
  const parts: string[] = [];
  for (const field of fields) {
    if (!Object.prototype.hasOwnProperty.call(record, field)) continue;
    const text = scalarText(record[field]);
    if (text === null) return undefined;
    parts.push(`${field}=${text}`);
  }
  const extras = Object.keys(record).filter((key) => !fields.includes(key));
  if (extras.length > 0 || parts.length === 0) return undefined;
  return parts.join("; ");
}

function stringList(value: unknown, key: string): { values: string[]; normalized: boolean } | undefined {
  if (!Array.isArray(value)) return undefined;
  const fields = STRUCTURED_LIST_FIELDS[key];
  const values: string[] = [];
  let normalized = false;
  for (const item of value) {
    if (typeof item === "string") {
      values.push(item);
      continue;
    }
    if (!fields) return undefined;
    const text = structuredItem(item, fields);
    if (!text) return undefined;
    normalized = true;
    values.push(text);
  }
  return { values, normalized };
}

const GITHUB_REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

/** Recognized GitHub identities only. Another host or an extra path is refused. */
export function canonicalGitHubRepository(value: string | null | undefined): {
  canonical: string | null;
  normalized: boolean;
  refused: boolean;
} {
  if (value == null || value.trim() === "") return { canonical: null, normalized: false, refused: false };
  const trimmed = value.trim().replace(/^`+|`+$/g, "");
  if (GITHUB_REPO.test(trimmed)) return { canonical: trimmed, normalized: false, refused: false };
  const https = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/.exec(trimmed);
  if (https) return { canonical: `${https[1]}/${https[2]}`, normalized: true, refused: false };
  const ssh = /^git@github\.com:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?$/.exec(trimmed);
  if (ssh) return { canonical: `${ssh[1]}/${ssh[2]}`, normalized: true, refused: false };
  return { canonical: null, normalized: false, refused: true };
}

function reportDiscriminant(record: Record<string, unknown>, accepted: string): {
  ok: boolean;
  native: boolean;
  errors: string[];
} {
  const format = record.format;
  const schema = record.schema;
  const formatOk = format === undefined || format === accepted;
  const schemaOk = schema === undefined || schema === accepted;
  if (typeof format === "string" && typeof schema === "string" && format !== schema) {
    return { ok: false, native: false, errors: ["CONTRADICTORY_DISCRIMINANT"] };
  }
  if (!formatOk || !schemaOk || (format === undefined && schema === undefined)) {
    return { ok: false, native: false, errors: ["SDK_REPORT_FORMAT_REJECTED"] };
  }
  const version = record.version;
  if (version !== "v1" && version !== 1 && version !== "1") {
    return { ok: false, native: false, errors: ["SDK_REPORT_VERSION_REJECTED"] };
  }
  return { ok: true, native: format === accepted && schema === undefined && version === "v1", errors: [] };
}

function fencedJsonObjects(text: string): { objects: unknown[]; malformed: number } {
  const objects: unknown[] = [];
  let malformed = 0;
  const pattern = /```(?:json)?\s*\n([\s\S]*?)```/g;
  for (const match of text.matchAll(pattern)) {
    try {
      objects.push(JSON.parse(match[1] ?? ""));
    } catch {
      malformed += 1;
    }
  }
  return { objects, malformed };
}

function isReportRecord(value: unknown): value is Record<string, unknown> {
  const record = asRecord(value);
  if (!record) return false;
  return record.format === "sfia.cursor.sdk-report" || record.schema === "sfia.cursor.sdk-report";
}

const CRITICAL_JSON_KEYS = new Set([
  "attemptId",
  "sdkRunId",
  "projectId",
  "contractId",
  "contractFingerprint",
  "repository",
  "interventionId",
  "format",
  "schema",
  "version",
]);

function rootDuplicateKeys(json: string): string[] {
  const source = json.trim();
  if (!source.startsWith("{")) return [];
  const duplicates: string[] = [];
  let index = 0;
  const skipSpace = () => {
    while (index < source.length && /\s/.test(source[index] ?? "")) index += 1;
  };
  const readString = () => {
    index += 1;
    let value = "";
    while (index < source.length) {
      const char = source[index] ?? "";
      if (char === "\\") {
        const next = source[index + 1] ?? "";
        if (next === "u") {
          const hex = source.slice(index + 2, index + 6);
          value += Number.isNaN(Number.parseInt(hex, 16)) ? next : String.fromCharCode(Number.parseInt(hex, 16));
          index += 6;
          continue;
        }
        const decoded: Record<string, string> = { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", "\"": "\"", "\\": "\\", "/": "/" };
        value += decoded[next] ?? next;
        index += 2;
        continue;
      }
      if (char === "\"") {
        index += 1;
        return value;
      }
      value += char;
      index += 1;
    }
    return value;
  };
  const scanObject = (criticalOnly: boolean) => {
    const seen = new Set<string>();
    index += 1;
    while (index < source.length) {
      skipSpace();
      if (source[index] === "}") {
        index += 1;
        return;
      }
      if (source[index] !== "\"") return;
      const key = readString();
      skipSpace();
      if (source[index] !== ":") return;
      index += 1;
      if (seen.has(key) && (!criticalOnly || CRITICAL_JSON_KEYS.has(key))) duplicates.push(key);
      seen.add(key);
      skipSpace();
      if (source[index] === "{") scanObject(true);
      else if (source[index] === "[") scanArray();
      else if (source[index] === "\"") readString();
      else while (index < source.length && source[index] !== "," && source[index] !== "}" && source[index] !== "]") index += 1;
      skipSpace();
      if (source[index] === ",") {
        index += 1;
        continue;
      }
      if (source[index] === "}") {
        index += 1;
        return;
      }
      return;
    }
  };
  const scanArray = () => {
    index += 1;
    while (index < source.length) {
      skipSpace();
      if (source[index] === "]") {
        index += 1;
        return;
      }
      if (source[index] === "{") scanObject(true);
      else if (source[index] === "[") scanArray();
      else if (source[index] === "\"") readString();
      else while (index < source.length && source[index] !== "," && source[index] !== "]") index += 1;
      skipSpace();
      if (source[index] === ",") {
        index += 1;
        continue;
      }
      if (source[index] === "]") {
        index += 1;
        return;
      }
      return;
    }
  };
  if (source[index] === "{") scanObject(false);
  return duplicates;
}

function extractReportRecord(text: string): {
  record: Record<string, unknown> | null;
  kind: FormatIssueKind;
  errors: string[];
  enveloped: boolean;
} {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    if (rootDuplicateKeys(trimmed).length > 0) {
      return { record: null, kind: "rejected", errors: ["DUPLICATE_JSON_KEY"], enveloped: false };
    }
    try {
      const parsed = JSON.parse(trimmed);
      const record = asRecord(parsed);
      if (!record) return { record: null, kind: "not_object", errors: ["SDK_REPORT_NOT_OBJECT"], enveloped: false };
      return { record, kind: "incomplete", errors: [], enveloped: false };
    } catch {
      return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"], enveloped: false };
    }
  }
  const fenced = fencedJsonObjects(text);
  const pattern = /```(?:json)?\s*\n([\s\S]*?)```/g;
  for (const match of text.matchAll(pattern)) {
    if (rootDuplicateKeys(match[1] ?? "").length > 0) {
      return { record: null, kind: "rejected", errors: ["DUPLICATE_JSON_KEY"], enveloped: true };
    }
  }
  const reports = fenced.objects.filter(isReportRecord);
  if (reports.length > 1) {
    const serialized = reports.map((item) => JSON.stringify(item));
    if (new Set(serialized).size > 1) {
      return { record: null, kind: "rejected", errors: ["AMBIGUOUS_SDK_REPORT"], enveloped: true };
    }
  }
  if (reports.length >= 1) return { record: reports[0] ?? null, kind: "incomplete", errors: [], enveloped: true };
  if (fenced.malformed > 0) return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"], enveloped: true };
  return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"], enveloped: false };
}

function utf8Size(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function validateSdkReportText(text: string): FormatValidation<SdkReportV1> {
  if (utf8Size(text) > SDK_REPORT_MAX_BYTES) {
    return { ok: false, kind: "too_large", errors: ["SDK_REPORT_TOO_LARGE"], partial: null };
  }
  const extracted = extractReportRecord(text);
  if (!extracted.record) return { ok: false, kind: extracted.kind, errors: extracted.errors, partial: null };
  const record = extracted.record;
  const discriminant = reportDiscriminant(record, "sfia.cursor.sdk-report");
  if (!discriminant.ok) {
    return { ok: false, kind: "rejected", errors: discriminant.errors, partial: null };
  }
  const normalizedFields: string[] = [];
  if (!discriminant.native) normalizedFields.push("format");
  if (extracted.enveloped) normalizedFields.push("envelope");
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
  const lists: Record<string, string[]> = {};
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
    const list = stringList(record[key], key);
    if (!list) errors.push(`INVALID_${key}`);
    else {
      lists[key] = list.values;
      if (list.normalized) normalizedFields.push(key);
    }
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
  const repository = canonicalGitHubRepository(presentNullable(record, "repository"));
  if (repository.refused) errors.push("INVALID_repository");
  if (repository.normalized) normalizedFields.push("repository");
  const value: SdkReportV1 = {
    format: "sfia.cursor.sdk-report",
    version: "v1",
    projectId: String(record.projectId ?? ""),
    interventionId: typeof record.interventionId === "string" ? record.interventionId : null,
    contractId: String(record.contractId ?? ""),
    contractVersion: typeof record.contractVersion === "number" ? record.contractVersion : 0,
    contractFingerprint: String(record.contractFingerprint ?? ""),
    attemptId: String(record.attemptId ?? ""),
    summary: String(record.summary ?? ""),
    done: lists.done ?? [],
    notDone: lists.notDone ?? [],
    declaredVerdict: String(record.declaredVerdict ?? ""),
    expectedResult: String(record.expectedResult ?? ""),
    testsRun: lists.testsRun ?? [],
    testsFailed: lists.testsFailed ?? [],
    testsNotRun: lists.testsNotRun ?? [],
    blockers: lists.blockers ?? [],
    reserves: lists.reserves ?? [],
    limits: lists.limits ?? [],
    repository: repository.canonical,
    branchUsed: presentNullable(record, "branchUsed") ?? null,
    workSha: presentNullable(record, "workSha") ?? null,
    handoffCommitSha: presentNullable(record, "handoffCommitSha") ?? null,
    handoffPath: presentNullable(record, "handoffPath") ?? null,
    manifestPath: presentNullable(record, "manifestPath") ?? null,
    absences: lists.absences ?? [],
    sdkRunId: presentNullable(record, "sdkRunId") ?? null,
    baseRef: presentNullable(record, "baseRef") ?? null,
    baseSha: presentNullable(record, "baseSha") ?? null,
  };
  if (errors.length > 0) return { ok: false, kind: "incomplete", errors, partial: value };
  return {
    ok: true,
    value,
    conformance: normalizedFields.length > 0 ? "normalized" : "native",
    normalizedFields,
  };
}

export function validateManifestText(text: string): FormatValidation<ManifestV1> {
  if (utf8Size(text) > MANIFEST_MAX_BYTES) {
    return { ok: false, kind: "too_large", errors: ["MANIFEST_TOO_LARGE"], partial: null };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, kind: "not_json", errors: ["MANIFEST_NOT_JSON"], partial: null };
  }
  const record = asRecord(parsed);
  if (!record) return { ok: false, kind: "not_object", errors: ["MANIFEST_NOT_OBJECT"], partial: null };
  const discriminant = reportDiscriminant(record, "sfia.cursor.collection-manifest");
  if (!discriminant.ok) {
    return { ok: false, kind: "rejected", errors: ["MANIFEST_FORMAT_REJECTED"], partial: null };
  }
  if (!Array.isArray(record.entries)) {
    return { ok: false, kind: "incomplete", errors: ["MISSING_entries"], partial: null };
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
    const repository = canonicalGitHubRepository(presentNullable(entry, "repository"));
    if (repository.refused) errors.push(`INVALID_repository_${index}`);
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
      repository: repository.canonical,
      branch: presentNullable(entry, "branch") ?? null,
      commit: commit ?? null,
      path: path ?? null,
      nativeRef: nativeRef ?? null,
      availability,
      contentFingerprint: presentNullable(entry, "contentFingerprint") ?? null,
      absenceReason: presentNullable(entry, "absenceReason") ?? null,
    });
  });
  if (errors.length > 0) return { ok: false, kind: "incomplete", errors, partial: null };
  return {
    ok: true,
    value: { format: "sfia.cursor.collection-manifest", version: "v1", entries },
    conformance: discriminant.native ? "native" : "normalized",
    normalizedFields: discriminant.native ? [] : ["format"],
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

export type SdkRunDisposition = "present" | "absent_declared" | "omitted";

export type HandoffIdentityRead = {
  identity: HandoffIdentity;
  duplicateKeys: string[];
  sdkRunDisposition: SdkRunDisposition;
};

function declaredSdkAbsence(value: string): boolean {
  const text = value.replace(/[`*_]/g, "").trim().toLowerCase();
  if (!text || text === "absent" || text === "non fourni" || text === "non transmis") return true;
  return /^\(?\s*non fourni\b/.test(text) || /^\(?\s*non transmis\b/.test(text);
}

function rememberIdentity(
  found: HandoffIdentity,
  duplicateKeys: string[],
  key: keyof HandoffIdentity,
  raw: string,
  disposition: { sdkRun: SdkRunDisposition },
): void {
  const value = raw.trim().replace(/^`+|`+$/g, "");
  if (key === "sdkRunId" && declaredSdkAbsence(value)) {
    if (found.sdkRunId) duplicateKeys.push("sdkRunId");
    else if (disposition.sdkRun === "omitted") disposition.sdkRun = "absent_declared";
    return;
  }
  if (found[key] !== undefined && found[key] !== value) duplicateKeys.push(key);
  else if (found[key] === undefined) found[key] = value;
  if (key === "sdkRunId" && found.sdkRunId) disposition.sdkRun = "present";
}

function plainIdentityToken(value: string): string {
  return value.replace(/[`*_]/g, "").trim();
}

/**
 * Accepts a plain `key: value` line, a bold or list line, or an Identification table.
 * A repeated key with another value is a duplicate. Markdown emphasis is not part of the value.
 */
export function readHandoffIdentity(markdown: string): HandoffIdentityRead | null {
  const section = markdown.split(/^## /m).find((part) => part.startsWith("Identification"));
  if (!section) return null;
  const found: HandoffIdentity = {};
  const duplicateKeys: string[] = [];
  const disposition = { sdkRun: "omitted" as SdkRunDisposition };
  const keys = HANDOFF_IDENTITY_KEYS.join("|");
  const linePattern = new RegExp(
    `^(?:[-*+]\\s+)?(?:\\*\\*|__)?(${keys})(?:\\*\\*|__)?\\s*:\\s+(\\S.*)$`,
  );
  for (const line of section.split("\n")) {
    const trimmed = line.trim();
    const match = linePattern.exec(trimmed);
    if (match) {
      rememberIdentity(found, duplicateKeys, match[1] as keyof HandoffIdentity, match[2] ?? "", disposition);
      continue;
    }
    if (!trimmed.startsWith("|")) continue;
    const cells = trimmed.split("|").map((cell) => cell.trim()).filter((cell) => cell.length > 0);
    if (cells.length < 2 || /^[-: ]+$/.test(cells[0] ?? "")) continue;
    const key = plainIdentityToken(cells[0] ?? "");
    if (!new RegExp(`^(${keys})$`).test(key)) continue;
    rememberIdentity(found, duplicateKeys, key as keyof HandoffIdentity, cells[1] ?? "", disposition);
  }
  if (Object.keys(found).length === 0 && disposition.sdkRun === "omitted") return null;
  return { identity: found, duplicateKeys, sdkRunDisposition: disposition.sdkRun };
}

export function parseHandoffIdentity(markdown: string): HandoffIdentity | null {
  return readHandoffIdentity(markdown)?.identity ?? null;
}
