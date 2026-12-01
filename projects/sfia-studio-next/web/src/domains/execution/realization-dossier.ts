type DossierLive = {
  terminalStatus?: string | null;
  restitutionPipelineStatus?: string | null;
  restitutionHandoffId?: string | null;
  sdkOriginalReport?: { contentFingerprint?: string | null } | null;
  tripleRestitution?: {
    sdk?: { availability?: string | null; contentFingerprint?: string | null } | null;
    handoff?: { availability?: string | null; commitSha?: string | null } | null;
    productions?: { availability?: string | null; bounded?: boolean | null } | null;
    productionRefs?: Array<{ availability?: string | null }> | null;
  } | null;
  providerInvokedAt?: string | null;
};

/** Consultable realization dossier. Distinct from a D8 qualification and from Nora's avis. */
export type RealizationDossierAvailability = "none" | "forming" | "partial" | "available";

export type FactState = "listed" | "empty" | "unknown" | "not_applicable";

export type FactList<T> = {
  state: FactState;
  items: T[];
};

export type RealizationDossier = {
  attemptId: string;
  availability: RealizationDossierAvailability;
  contractId: string | null;
  contractVersion: number | null;
  contractFingerprint: string | null;
  interventionId: string | null;
  terminalStatus: string | null;
  pipelineStatus: string | null;
  qualification: "present" | "pending";
  noraAnalysis: "present" | "not_produced";
  restitutions: {
    sdk: { availability: string; fingerprint: string | null };
    handoff: { availability: string; commitSha: string | null };
    productions: { availability: string; bounded: boolean };
  };
  filesCreated: FactList<string>;
  filesModified: FactList<string>;
  filesDeleted: FactList<string>;
  filesMoved: FactList<string>;
  testsDeclared: FactList<string>;
  testsCaptured: FactList<string>;
  gaps: FactList<string>;
  limits: string[];
};

const HELD = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
const ESTABLISHED_TERMINAL = new Set(["finished", "error", "cancelled"]);

function factList<T>(value: T[] | null | undefined, known: boolean): FactList<T> {
  if (!known || value == null) return { state: "unknown", items: [] };
  if (value.length === 0) return { state: "empty", items: [] };
  return { state: "listed", items: value };
}

function held(availability: string | null | undefined): boolean {
  return HELD.has(availability ?? "");
}

export function assessRealizationDossier(input: {
  attemptId: string;
  status: string;
  contractId?: string | null;
  contractVersion?: number | null;
  contractFingerprint?: string | null;
  interventionId?: string | null;
  qualificationPresent?: boolean;
  noraAnalysisPresent?: boolean;
  manifest?: {
    filesCreated?: string[];
    filesModified?: string[];
    filesDeleted?: string[];
    filesMoved?: Array<string | { from: string; to: string }>;
    testsDeclared?: string[];
    testsCaptured?: string[];
    gaps?: string[];
  } | null;
  live: DossierLive;
}): RealizationDossier {
  const triple = input.live.tripleRestitution ?? null;
  const terminal = input.live.terminalStatus ?? null;
  const established =
    ESTABLISHED_TERMINAL.has(terminal ?? "") ||
    input.status === "COMPLETED" ||
    input.status === "FAILED";
  const sdkHeld =
    held(triple?.sdk?.availability) || Boolean(input.live.sdkOriginalReport?.contentFingerprint);
  const handoffHeld = held(triple?.handoff?.availability) || Boolean(input.live.restitutionHandoffId);
  const productionsHeld =
    held(triple?.productions?.availability) ||
    (triple?.productionRefs ?? []).some((item) => held(item.availability));
  const heldCount = [sdkHeld, handoffHeld, productionsHeld].filter(Boolean).length;
  const forming =
    !established &&
    (input.live.restitutionPipelineStatus === "COLLECTING" ||
      input.live.restitutionPipelineStatus === "QUALIFYING");
  let availability: RealizationDossierAvailability = "none";
  if (forming) availability = "forming";
  else if (established && heldCount === 3) availability = "available";
  else if (established) availability = "partial";
  const knownManifest = input.manifest != null;
  return {
    attemptId: input.attemptId,
    availability,
    contractId: input.contractId ?? null,
    contractVersion: input.contractVersion ?? null,
    contractFingerprint: input.contractFingerprint ?? null,
    interventionId: input.interventionId ?? null,
    terminalStatus: terminal,
    pipelineStatus: input.live.restitutionPipelineStatus ?? null,
    qualification: input.qualificationPresent ? "present" : "pending",
    noraAnalysis: input.noraAnalysisPresent ? "present" : "not_produced",
    restitutions: {
      sdk: {
        availability: triple?.sdk?.availability ?? (sdkHeld ? "received" : "not_received"),
        fingerprint: input.live.sdkOriginalReport?.contentFingerprint ?? triple?.sdk?.contentFingerprint ?? null,
      },
      handoff: {
        availability: triple?.handoff?.availability ?? (handoffHeld ? "received" : "not_received"),
        commitSha: triple?.handoff?.commitSha ?? null,
      },
      productions: {
        availability: triple?.productions?.availability ?? (productionsHeld ? "accessible" : "not_observed"),
        bounded: triple?.productions?.bounded === true,
      },
    },
    filesCreated: factList(input.manifest?.filesCreated, knownManifest),
    filesModified: factList(input.manifest?.filesModified, knownManifest),
    filesDeleted: factList(input.manifest?.filesDeleted, knownManifest),
    filesMoved: factList(
      input.manifest?.filesMoved?.map((item) =>
        typeof item === "string" ? item : `${item.from} → ${item.to}`,
      ),
      knownManifest,
    ),
    testsDeclared: factList(input.manifest?.testsDeclared, knownManifest),
    testsCaptured: factList(input.manifest?.testsCaptured, knownManifest),
    gaps: factList(input.manifest?.gaps, knownManifest),
    limits: [
      "QUALIFICATION_D8_NOT_THIS_CYCLE",
      "NORA_ANALYSIS_NOT_THIS_CYCLE",
      ...(triple?.productions?.bounded ? ["GIT_COMPARISON_BOUNDED"] : []),
    ],
  };
}

export function dossierIsListed(availability: RealizationDossierAvailability): boolean {
  return availability !== "none";
}
