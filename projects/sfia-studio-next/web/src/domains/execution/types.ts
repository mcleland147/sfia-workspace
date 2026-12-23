export type EffectKind = "GIT_PUBLICATION" | "GIT_MERGE" | "CURSOR_EXECUTION";

export type EffectAttemptStatus =
  | "PREPARED"
  | "AUTHORIZED"
  | "DISPATCHED"
  | "COMPLETED"
  | "AMBIGUOUS"
  | "CONFLICT"
  | "REQUIRES_REQUALIFICATION"
  | "FAILED"
  | "SUPERSEDED";

/** Four engagements immediately readable by the Pilote (D01/D04). */
export type ContractEngagements = {
  willDo: string;
  willNotDo: string;
  expectedResult: string;
  pilotControl: string;
};

/** Six R2 D7 volets (D05). */
export type ContractVolets = {
  mission: string;
  perimeter: string;
  capabilitiesAuthority: string;
  stopConditions: string;
  proofsSources: string;
  integrity: string;
  /** Present only when Nora named realization references. Historical volets omit it. */
  realizationSources?: string[];
};

export type TechnicalContractBody = {
  title: string;
  engagements: ContractEngagements;
  volets: ContractVolets;
  /** Full technical instruction — never truncated for storage. */
  instructionText: string;
  risks: string[];
  exclusions: string[];
  acceptance: {
    criteria: string[];
    expectedProofs: string[];
    /**
     * Studio-owned restitution obligations. Absent on historical contracts.
     * Present values are part of the contract fingerprint. Never defaulted
     * into a historical fingerprint.
     */
    commonObligations?: {
      formatVersion?: string;
      sdkReport: string;
      reviewHandoff: string;
      gitProductions: string;
      /** Frozen v1 format text, when that version recorded one. Absence is not a revision order. */
      restitutionFormatText?: string;
    };
  };
  executor: {
    kind: "CURSOR_SDK_LOCAL";
    capabilities: string[];
    permissionsNeeded: string[];
  };
  stopConditions: string[];
  reversibilityLimits: string[];
  gitScope?: {
    required: boolean;
    /** Explicit unknown need. Null scope means the need was not stated. */
    determinantUnknown?: boolean;
    repositoryFullName?: string | null;
    baseRef?: string | null;
    workBranch?: string | null;
    baseSha?: string | null;
    /** Optional path restriction stated for the mission. Not a universal folder. */
    restitutionFolderRule?: string | null;
    publicationOps?: Array<"create_branch" | "commit" | "push">;
    /** Operations Nora explicitly excluded. Absent means the exclusion was not structured. */
    excludedPublicationOps?: Array<"create_branch" | "commit" | "push">;
    /** Imposed name, delegated choice, or an unqualified statement. Absent on historical contracts. */
    branchChoice?: "imposed" | "delegated" | "unspecified";
    /** True only when Nora stated that the mission modifies the business repository. */
    businessMutation?: boolean;
    /** Structured effect stated by Nora. Absent means the effect is not established. */
    gitEffect?: "read" | "mutate" | "none";
    /** Repository row verified by Studio. Absent on historical and fixture contracts. */
    repositoryId?: string | null;
    /** Nora proposed a repository that does not match the attached one. */
    contradictory?: boolean;
    /** Set only when the current attachment or integration no longer authorizes the destination. */
    authorityGap?: "disconnected" | "detached" | "revoked" | "unreadable" | null;
  } | null;
};

export type CursorExecutionPlan = {
  kind: "CURSOR_EXECUTION";
  contractId: string;
  contractKey: string;
  contractVersion: number;
  contractFingerprint: string;
  instructionFingerprint: string;
  /** Server-resolved realpath under SFIA_CURSOR_WORKSPACE_ROOT — never client-chosen. */
  workspaceCwd: string;
  /** Short key used to resolve workspaceCwd; browser may only send this. */
  workspaceKey?: string;
  effectProviderMode: "SCRIPTED" | "LIVE";
  /** Optional SDK model id — resolved at prepare from SFIA_CURSOR_MODEL_ID when omitted. */
  modelId?: string;
  gitScope?: TechnicalContractBody["gitScope"];
  mcpRequired: string[];
  /** Qualification inspected at prepare. Authorize must still match this reference. */
  qualificationRef?: string;
  /**
   * Frozen only when prepare passed the C5 qualification gate.
   * Absent on every historical or SCRIPTED plan. A later mode change cannot invent it.
   */
  qualificationGate?: {
    repository: string;
    projectId: string;
    contractId: string;
    contractFingerprint: string;
    workspaceCwd: string;
    cursorIdentity: string;
    /** The only attempt this qualification GO may engage. */
    attemptId: string;
  };
};

/**
 * LIVE projection fields stored in effect_attempts.resultJson (not a second engine).
 * Invariants: sendRequested ≠ runObserved; ack ≠ done; timeout ≠ no effect;
 * stopRequested ≠ stopped; cancel ≠ rollback; finished ≠ conforming.
 */
export type CursorLiveProjection = {
  sendRequestedAt?: string | null;
  ackReceivedAt?: string | null;
  runObservedAt?: string | null;
  agentId?: string | null;
  runId?: string | null;
  lastActivitySummary?: string | null;
  stopRequestedAt?: string | null;
  stopObservedAt?: string | null;
  terminalStatus?: "finished" | "error" | "cancelled" | "unknown" | null;
  reportStatus?:
    | "EXPECTED"
    | "RECEIVED"
    | "INCOMPLETE"
    | "MISSING"
    | "REJECTED"
    | "UNVERIFIED"
    | null;
  /** C21 — autonomous restitution pipeline (handoff→D8→Nora), not SFIA v2.6 handoff. */
  restitutionPipelineStatus?:
    | "IDLE"
    | "COLLECTING"
    | "QUALIFYING"
    | "NORA"
    | "COMPLETE"
    | "PARTIAL"
    | "FAILED"
    | null;
  restitutionHandoffId?: string | null;
  restitutionQualificationId?: string | null;
  restitutionStartedAt?: string | null;
  restitutionCompletedAt?: string | null;
  /** Runtime-collected report text when present on the attempt. */
  reportMarkdown?: string | null;
  /** Exact payload handed to the adapter, and its UTF-8 fingerprint. */
  transmissionText?: string | null;
  transmissionFingerprint?: string | null;
  /** Set under the row lock immediately before the provider call. Absent means the call has not been committed. */
  providerInvokedAt?: string | null;
  /**
   * Server qualification that the provider rejected the start before any agent or send.
   * Absent means the refusal is not established. A message alone never creates this object.
   */
  preEffectRefusal?: {
    phase: "before_agent";
    code: "AUTHENTICATION_REJECTED" | "CONFIGURATION_INVALID";
    source: "SDK_PHASE" | "HISTORICAL_STORE_CORRELATION";
    effectEstablished: false;
    resumeOpen: boolean;
    qualifiedAt: string;
    evidence: string[];
    resumeConsumedAt?: string | null;
  } | null;
  observations?: Array<{
    key: string;
    kind: string;
    source: "STUDIO" | "SDK" | "CURSOR_DECLARATION";
    observedAt: string;
    occurredAt?: string | null;
    summary: string;
    detail?: string | null;
    category?: string | null;
    icon?: string | null;
    phase?: "started" | "completed" | "failed" | null;
    toolType?: string | null;
    mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE" | "STUDIO";
  }>;
  /**
   * Minimal supervision timings. Reception, publication and provider-read
   * duration stay distinct. No provider timestamp is invented.
   */
  supervisionTrace?: {
    lastDeltaReceivedAt?: string | null;
    lastActivityPublishedAt?: string | null;
    lastGetRunDurationMs?: number | null;
    lastConversationDurationMs?: number | null;
  } | null;
  /** Model id reported by the provider. Absent means it was not established. */
  appliedModelId?: string | null;
  /** Provider duration when the SDK reports one. It is not the Studio observation span. */
  providerDurationMs?: number | null;
  observationState?: "current" | "unavailable" | "suspended" | null;
  observationFreshAt?: string | null;
  observationSuspensionReason?: string | null;
  limits?: string[];
  claim?: unknown;
  /** Adapter return, frozen at receipt. Never replaced by a workspace file or a Git handoff. */
  sdkOriginalReport?: SdkOriginalReport | null;
  /** C4 collection. Distinct from D8 qualification and from Nora's avis. */
  restitutionCollectionMode?: "C4" | "C5" | "C5_SUBSTITUTE" | null;
  tripleRestitution?: TripleRestitution | null;
  /**
   * Observations used by Studio qualification. A later requalification reads this
   * snapshot instead of scanning a workspace that may have changed.
   */
  studioQualificationObservations?: {
    retained: boolean;
    criterionEvidence?: Record<string, { refs: string[]; verified: boolean; contradicted?: boolean }>;
    gitFacts?: Array<{ path: string; sha?: string | null }>;
    gitFactsVerified?: boolean | null;
    gitRequired?: boolean;
    sourceContradiction?: boolean;
    manifest?: {
      filesCreated?: string[];
      filesModified?: string[];
      filesDeleted?: string[];
      filesMoved?: Array<{ from: string; to: string }>;
      filesObserved?: string[];
      filesConsulted?: Array<{ path: string; sha256?: string }>;
      testsDeclared?: string[];
      testsExecuted?: string[];
      testsCaptured?: string[];
      sourcesConsulted?: string[];
      gaps?: string[];
      git?: { branch?: string | null; baseSha?: string | null; tipSha?: string | null };
    } | null;
  } | null;
};

/** One availability vocabulary for the three restitution objects. */
export type RestitutionAvailability =
  | "expected"
  | "not_received"
  | "received"
  | "format_incomplete"
  | "not_observed"
  | "accessible"
  | "inaccessible"
  | "publication_declared"
  | "publication_observed"
  | "incoherent"
  | "rejected"
  | "collecting";

export type SdkOriginalReport = {
  originalText: string | null;
  contentFingerprint: string;
  receivedAt: string;
  provenance: "SDK";
  mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE";
  attemptId: string;
  agentId?: string | null;
  runId?: string | null;
  formatExpected: "sfia.cursor.sdk-report/v1";
  parseStatus: "valid" | "not_json" | "incomplete" | "rejected" | "too_large";
  parseErrors: string[];
  secretRestricted?: boolean;
};

export type RestitutionObjectState = {
  availability: RestitutionAvailability;
  provenance: string;
  reason?: string | null;
  contentFingerprint?: string | null;
  receivedAt?: string | null;
  commitSha?: string | null;
  blobSha?: string | null;
  path?: string | null;
  repository?: string | null;
  observedAt?: string | null;
  mode?: "SCRIPTED" | "LIVE" | "SUBSTITUTE" | "REAL" | null;
  bounded?: boolean;
  /** First availability recorded. A later access check does not erase it. */
  historicalAvailability?: RestitutionAvailability | null;
  /** Computed at consultation. Absent on the persisted object. */
  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
};

export type TripleRestitution = {
  collectedAt?: string | null;
  sdk: RestitutionObjectState;
  handoff: RestitutionObjectState;
  productions: RestitutionObjectState;
  manifestAvailability?: RestitutionAvailability | null;
  manifestReason?: string | null;
  /** First Git markdown actually read. Not replaced on a later refresh. */
  handoffMarkdown?: string | null;
  manifestText?: string | null;
  interpretation?: {
    sourceFingerprint: string;
    previousParseStatus: string;
    conformance: "native" | "normalized";
    normalizedFields: string[];
    interpretedAt: string;
  } | null;
  productionRefs?: Array<{
    path: string;
    commitSha: string | null;
    repository?: string | null;
    availability: RestitutionAvailability;
    reason?: string | null;
    historicalAvailability?: RestitutionAvailability | null;
    currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
    content?: string | null;
  }>;
};

export type PublicationStep = "CREATE_BRANCH" | "PUBLISH_FILE" | "OPEN_PR";

export type DiffKind =
  | "CREATE"
  | "MODIFY"
  | "UNCHANGED"
  | "MISSING_BASE"
  | "INACCESSIBLE"
  | "FORBIDDEN"
  | "TIMEOUT"
  | "AMBIGUOUS_READ"
  | "REF_STALE";

export type InspectionDiff = {
  kind: DiffKind;
  basePath: string;
  baseSha: string | null;
  baseContent: string | null;
  proposedContent: string;
  unifiedDiff: string;
  inspectionFingerprint: string;
  /** Remote-read classification detail — never invent CREATE on FORBIDDEN/TIMEOUT. */
  remoteReadCode?: string | null;
};

export type PublicationPlan = {
  documentId: string;
  revisionId: string;
  preparationId: string;
  repositoryId: string;
  repositoryFullName: string;
  authorizationId: string;
  installationId: string;
  actorLogin: string | null;
  permissions: Record<string, string>;
  targetPath: string;
  targetBranch: string;
  publicationBranch: string;
  baseRef: string;
  baseSha: string | null;
  revisionFingerprint: string;
  contentMarkdown: string;
  inspection: InspectionDiff;
  steps: PublicationStep[];
  /**
   * Effect provider mode frozen at prepare (REAL|SCRIPTED).
   * Orthogonal to OAuth CONNECTED. Historical plans may omit → UNKNOWN provenance.
   */
  effectProviderMode?: "REAL" | "SCRIPTED";
};

/** Current remote PR state — distinct from historical creation fact. */
export type PrCurrentState = "OPEN" | "CLOSED" | "MERGED" | "UNKNOWN" | "ABSENT";

export type PublicationProgress = {
  branchCreated?: boolean;
  branchSha?: string;
  filePublished?: boolean;
  /** Git commit SHA at publication branch tip (not Contents blob SHA). */
  commitSha?: string | null;
  /** GitHub Contents API blob SHA when file bytes matched plan — diagnostic only. */
  contentBlobSha?: string | null;
  /** Historical: a PR number was observed as created for this attempt. */
  prCreated?: boolean;
  /**
   * Legacy alias — means "PR was observed created", NOT "currently OPEN".
   * Prefer prCreated + prCurrentState for new logic.
   */
  prOpened?: boolean;
  prNumber?: number | null;
  /** Live remote qualification — never invent OPEN from stale progress alone. */
  prCurrentState?: PrCurrentState;
  lastStep?: PublicationStep | "NONE";
};

export type MergePlan = {
  repositoryId: string;
  repositoryFullName: string;
  authorizationId: string;
  installationId: string;
  actorLogin: string | null;
  publicationAttemptId: string;
  publicationRefId: string;
  documentId: string;
  revisionId: string;
  targetPath: string;
  prNumber: number;
  expectedHeadSha: string;
  expectedBaseSha: string | null;
  expectedHeadRef: string;
  expectedBaseRef: string;
  publicationBranch: string;
  /**
   * Effect provider mode frozen at prepare (REAL|SCRIPTED).
   * Historical plans may omit → UNKNOWN provenance on reconcile (ML4-REC-01 parity).
   */
  effectProviderMode?: "REAL" | "SCRIPTED";
};
