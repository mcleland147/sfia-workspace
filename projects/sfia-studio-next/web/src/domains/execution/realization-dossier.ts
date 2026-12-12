import { validateSdkReportText } from "./restitution-format";

type Access = string | null;

type DossierLive = {
  terminalStatus?: string | null;
  restitutionPipelineStatus?: string | null;
  restitutionDossierVersion?: number | null;
  restitutionHandoffId?: string | null;
  sdkOriginalReport?: { contentFingerprint?: string | null; originalText?: string | null } | null;
  tripleRestitution?: {
    sdk?: { availability?: string | null; contentFingerprint?: string | null; currentAccess?: Access } | null;
    handoff?: { availability?: string | null; commitSha?: string | null; currentAccess?: Access } | null;
    productions?: {
      availability?: string | null;
      commitSha?: string | null;
      bounded?: boolean | null;
      currentAccess?: Access;
    } | null;
    productionRefs?: Array<{
      availability?: string | null;
      commitSha?: string | null;
      path?: string | null;
    }> | null;
  } | null;
};

/** Consultable realization dossier. Distinct from a D8 qualification and from Nora's avis. */
export type RealizationDossierAvailability = "none" | "forming" | "partial" | "available";

export type FactState = "listed" | "empty" | "unknown" | "not_applicable";

export type FactList<T> = {
  state: FactState;
  items: T[];
};

export type DossierFact = {
  reference: string;
  operation: "created" | "modified" | "deleted" | "moved" | "referenced";
  source: "manifest" | "sdk" | "git";
  observation: "declared" | "observed" | "unknown";
  proofLevel: "declared" | "held" | "verified";
  limit: string | null;
};

export type RestitutionReading = {
  availability: string;
  detained: boolean;
  usable: boolean;
  integrity: "verified" | "unverified" | "absent";
  currentAccess: Access;
};

export type RealizationDossier = {
  attemptId: string;
  availability: RealizationDossierAvailability;
  contractId: string | null;
  contractVersion: number | null;
  contractFingerprint: string | null;
  interventionId: string | null;
  dossierVersion: number | null;
  terminalStatus: string | null;
  pipelineStatus: string | null;
  qualification: "present" | "pending";
  noraAnalysis: "present" | "not_produced";
  workSha: string | null;
  handoffSha: string | null;
  restitutions: {
    sdk: RestitutionReading & { fingerprint: string | null };
    handoff: RestitutionReading & { commitSha: string | null };
    productions: RestitutionReading & { bounded: boolean; commitSha: string | null };
  };
  filesCreated: FactList<string>;
  filesModified: FactList<string>;
  filesDeleted: FactList<string>;
  filesMoved: FactList<string>;
  filesDeclared: FactList<string>;
  filesObserved: FactList<string>;
  testsDeclared: FactList<string>;
  testsCaptured: FactList<string>;
  gaps: FactList<string>;
  contradictions: string[];
  limits: string[];
  facts: DossierFact[];
};

const DETAINED = new Set(["received", "accessible", "publication_observed", "publication_declared", "format_incomplete"]);
const USABLE = new Set(["received", "accessible", "publication_observed"]);
const SDK_ORIGINAL_USABLE = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
const SDK_REJECTED = new Set(["rejected", "incoherent"]);
const ESTABLISHED_TERMINAL = new Set(["finished", "error", "cancelled"]);
const BLOCKED_ACCESS = new Set(["inaccessible", "unidentified", "not_collected"]);

export type RestitutionExpectation = "expected" | "not_planned" | "unknown";

/** Original Markdown is usable when it is held, correlated and not rejected. v1 parsing is separate. */
export function sdkOriginalReportUsable(live: DossierLive): boolean {
  const text = live.sdkOriginalReport?.originalText?.trim() ?? "";
  const storedFp = live.sdkOriginalReport?.contentFingerprint?.trim() ?? "";
  const triple = live.tripleRestitution?.sdk;
  const tripleFp = triple?.contentFingerprint?.trim() ?? "";
  const availability = triple?.availability ?? "";
  if (!text || !storedFp) return false;
  if (tripleFp && tripleFp !== storedFp) return false;
  if (SDK_REJECTED.has(availability)) return false;
  if (availability && !SDK_ORIGINAL_USABLE.has(availability)) return false;
  if (BLOCKED_ACCESS.has(triple?.currentAccess ?? "")) return false;
  return true;
}

function expectationAxis(
  expectation: RestitutionExpectation | undefined,
  usable: boolean,
): "satisfied" | "missing" | "unknown" | "legacy" {
  if (expectation == null) return "legacy";
  if (expectation === "not_planned") return "satisfied";
  if (expectation === "unknown") return "unknown";
  return usable ? "satisfied" : "missing";
}

function factList<T>(value: T[] | null | undefined, known: boolean): FactList<T> {
  if (!known || value == null) return { state: "unknown", items: [] };
  if (value.length === 0) return { state: "empty", items: [] };
  return { state: "listed", items: value };
}

function accessBlocks(access: Access | undefined): boolean {
  return access === "inaccessible" || access === "unidentified" || access === "not_collected";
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
  handoffIntegrityHash?: string | null;
  handoffExpectation?: RestitutionExpectation;
  productionsExpectation?: RestitutionExpectation;
  contentAuthorized?: boolean;
  manifest?: {
    filesCreated?: string[];
    filesModified?: string[];
    filesDeleted?: string[];
    filesDeclared?: string[];
    filesObserved?: string[];
    filesMoved?: Array<string | { from: string; to: string }>;
    testsDeclared?: string[];
    testsCaptured?: string[];
    gaps?: string[];
    git?: { tipSha?: string | null; baseSha?: string | null };
  } | null;
  live: DossierLive;
}): RealizationDossier {
  const triple = input.live.tripleRestitution ?? null;
  const terminal = input.live.terminalStatus ?? null;
  const established =
    ESTABLISHED_TERMINAL.has(terminal ?? "") ||
    input.status === "COMPLETED" ||
    input.status === "FAILED";
  const fingerprint =
    input.live.sdkOriginalReport?.contentFingerprint ?? triple?.sdk?.contentFingerprint ?? null;
  const sdkAccess = triple?.sdk?.currentAccess ?? null;
  const handoffAccess = triple?.handoff?.currentAccess ?? null;
  const productionAccess = triple?.productions?.currentAccess ?? null;
  const sdkDetained = DETAINED.has(triple?.sdk?.availability ?? "") || Boolean(fingerprint);
  const handoffDetained =
    DETAINED.has(triple?.handoff?.availability ?? "") || Boolean(input.live.restitutionHandoffId);
  const productionDetained =
    DETAINED.has(triple?.productions?.availability ?? "") ||
    (triple?.productionRefs ?? []).some((item) => DETAINED.has(item.availability ?? ""));
  const sdkUsable = sdkOriginalReportUsable(input.live);
  const handoffUsable =
    USABLE.has(triple?.handoff?.availability ?? "") &&
    Boolean(input.handoffIntegrityHash) &&
    !accessBlocks(handoffAccess);
  const workSha =
    triple?.productions?.commitSha ??
    input.manifest?.git?.tipSha ??
    (triple?.productionRefs ?? []).find((item) => item.commitSha)?.commitSha ??
    null;
  const productionRefsForGap = triple?.productionRefs ?? [];
  const productionGap = productionRefsForGap.some(
    (item) =>
      item.availability === "inaccessible" ||
      item.availability === "rejected" ||
      item.availability === "incoherent" ||
      item.availability === "not_observed" ||
      item.availability === "received",
  );
  const productionUsable =
    (triple?.productions?.availability === "publication_observed" ||
      (triple?.productions?.availability === "accessible" && Boolean(workSha))) &&
    !accessBlocks(productionAccess) &&
    !productionGap;
  const forming =
    !established &&
    (input.live.restitutionPipelineStatus === "COLLECTING" ||
      input.live.restitutionPipelineStatus === "QUALIFYING");
  const handoffAxis = expectationAxis(input.handoffExpectation, handoffUsable);
  const productionsAxis = expectationAxis(input.productionsExpectation, productionUsable);
  const bothLegacy = handoffAxis === "legacy" && productionsAxis === "legacy";
  const missing = handoffAxis === "missing" || productionsAxis === "missing";
  const unknown = handoffAxis === "unknown" || productionsAxis === "unknown";
  const axisSatisfied = (axis: ReturnType<typeof expectationAxis>, usable: boolean) =>
    axis === "satisfied" || (axis === "legacy" && usable);
  const restitutionsComplete = bothLegacy
    ? handoffUsable && productionUsable
    : !missing && !unknown && axisSatisfied(handoffAxis, handoffUsable) && axisSatisfied(productionsAxis, productionUsable);
  let availability: RealizationDossierAvailability = "none";
  if (forming) availability = "forming";
  else if (established && sdkUsable && restitutionsComplete) {
    availability = "available";
  } else if (established) availability = "partial";
  const knownManifest = input.manifest != null;
  const declared = factList(input.manifest?.filesDeclared, knownManifest);
  const observed = factList(input.manifest?.filesObserved, knownManifest);
  const contentAuthorized = input.contentAuthorized !== false;
  const contradictions: string[] = [];
  const extraLimits: string[] = [];
  const facts: DossierFact[] = [];
  const observedPaths = new Set(observed.state === "listed" ? observed.items : []);
  const addManifest = (
    paths: string[] | undefined,
    operation: DossierFact["operation"],
  ) => {
    for (const reference of paths ?? []) {
      const seen = observedPaths.has(reference);
      facts.push({
        reference,
        operation,
        source: "manifest",
        observation: seen ? "observed" : "declared",
        proofLevel: seen ? "held" : "declared",
        limit: seen ? null : "DECLARED_NOT_OBSERVED",
      });
    }
  };
  if (knownManifest) {
    addManifest(input.manifest?.filesCreated, "created");
    addManifest(input.manifest?.filesModified, "modified");
    addManifest(input.manifest?.filesDeleted, "deleted");
    for (const item of input.manifest?.filesMoved ?? []) {
      const reference = typeof item === "string" ? item : `${item.from} → ${item.to}`;
      facts.push({
        reference,
        operation: "moved",
        source: "manifest",
        observation: "declared",
        proofLevel: "declared",
        limit: "DECLARED_NOT_OBSERVED",
      });
    }
  }
  if (contentAuthorized && input.live.sdkOriginalReport?.originalText) {
    const parsed = validateSdkReportText(input.live.sdkOriginalReport.originalText);
    const value = parsed.ok ? parsed.value : "partial" in parsed ? parsed.partial : null;
    if (!value) extraLimits.push("SDK_STRUCTURE_NOT_ESTABLISHED");
    else {
      if (!parsed.ok) extraLimits.push("SDK_STRUCTURE_INCOMPLETE");
      for (const reference of value.testsRun) {
        facts.push({
          reference,
          operation: "referenced",
          source: "sdk",
          observation: "declared",
          proofLevel: "declared",
          limit: "DECLARED_NOT_VERIFIED",
        });
      }
      if (value.workSha && workSha && value.workSha !== workSha) {
        contradictions.push("Le SHA annoncé par le rapport SDK diffère de la production Git détenue.");
      }
    }
  }
  const productionRefs = contentAuthorized ? input.live.tripleRestitution?.productionRefs ?? null : null;
  if (productionRefs && productionRefs.length > 0) {
    for (const ref of productionRefs) {
      if (!ref.path) continue;
      const seen = ref.availability === "publication_observed" || ref.availability === "accessible";
      facts.push({
        reference: ref.path,
        operation: "referenced",
        source: "git",
        observation: seen ? "observed" : "unknown",
        proofLevel: "held",
        limit: triple?.productions?.bounded ? "GIT_COMPARISON_BOUNDED" : null,
      });
    }
  } else if (contentAuthorized && productionDetained) {
    extraLimits.push("GIT_FILE_INVENTORY_NOT_HELD");
  }
  if (declared.state === "listed" && observed.state === "listed") {
    const declaredSet = new Set(declared.items);
    const observedSet = new Set(observed.items);
    const onlyDeclared = declared.items.filter((item) => !observedSet.has(item));
    const onlyObserved = observed.items.filter((item) => !declaredSet.has(item));
    if (onlyDeclared.length || onlyObserved.length) {
      contradictions.push(
        `Déclaré ${declared.items.length}, observé ${observed.items.length}.`,
      );
    }
  }
  const reading = (
    availabilityValue: string,
    detained: boolean,
    usable: boolean,
    integrity: RestitutionReading["integrity"],
    currentAccess: Access,
  ): RestitutionReading => ({
    availability: availabilityValue,
    detained,
    usable,
    integrity,
    currentAccess,
  });
  return {
    attemptId: input.attemptId,
    availability,
    contractId: input.contractId ?? null,
    contractVersion: input.contractVersion ?? null,
    contractFingerprint: input.contractFingerprint ?? null,
    interventionId: input.interventionId ?? null,
    dossierVersion: input.live.restitutionDossierVersion ?? null,
    terminalStatus: terminal,
    pipelineStatus: input.live.restitutionPipelineStatus ?? null,
    qualification: input.qualificationPresent ? "present" : "pending",
    noraAnalysis: input.noraAnalysisPresent ? "present" : "not_produced",
    workSha,
    handoffSha: triple?.handoff?.commitSha ?? null,
    restitutions: {
      sdk: {
        ...reading(
          triple?.sdk?.availability ?? (sdkDetained ? "received" : "not_received"),
          sdkDetained,
          sdkUsable,
          fingerprint ? "unverified" : "absent",
          sdkAccess,
        ),
        fingerprint,
      },
      handoff: {
        ...reading(
          triple?.handoff?.availability ?? (handoffDetained ? "received" : "not_received"),
          handoffDetained,
          handoffUsable,
          input.handoffIntegrityHash ? "verified" : "absent",
          handoffAccess,
        ),
        commitSha: triple?.handoff?.commitSha ?? null,
      },
      productions: {
        ...reading(
          triple?.productions?.availability ?? (productionDetained ? "received" : "not_observed"),
          productionDetained,
          productionUsable,
          productionUsable ? "unverified" : "absent",
          productionAccess,
        ),
        bounded: triple?.productions?.bounded === true,
        commitSha: workSha,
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
    filesDeclared: declared,
    filesObserved: observed,
    testsDeclared: factList(input.manifest?.testsDeclared, knownManifest),
    testsCaptured: factList(input.manifest?.testsCaptured, knownManifest),
    gaps: factList(input.manifest?.gaps, knownManifest),
    contradictions,
    limits: [
      ...(triple?.productions?.bounded ? ["GIT_COMPARISON_BOUNDED"] : []),
      ...(triple?.sdk?.availability === "format_incomplete" ? ["SDK_FORMAT_INCOMPLETE"] : []),
      ...(unknown ? ["EXPECTATION_NOT_ESTABLISHED"] : []),
      ...(missing ? ["EXPECTED_RESTITUTION_ABSENT"] : []),
      ...(productionGap ? ["PRODUCTION_REFERENCE_GAP"] : []),
      ...contradictions.map(() => "DECLARED_OBSERVED_DIVERGENCE"),
      ...extraLimits,
    ],
    facts,
  };
}

export function dossierIsListed(availability: RealizationDossierAvailability): boolean {
  return availability !== "none";
}
