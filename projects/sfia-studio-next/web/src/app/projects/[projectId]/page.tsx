"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ProjectChrome } from "@/components/figma/ProjectChrome";
import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
import { NoraConversation } from "@/components/figma/NoraConversation";
import {
  peekPendingImportedUploadIds,
  clearAcknowledgedImportedUploads,
  clearAcknowledgedReferencedSources,
  composerTurnIdentity,
  peekReferencedImportedSources,
  referencedImportedSourcesPayload,
  offerReferencedImportedSource,
  admissionFromHttpResponse,
  restorePendingComposerPayload,
  readComposerUploads,
  pendingThreadImportedSources,
  type ComposerAdmissionResult,
} from "@/components/figma/imported-source-client";
import { LibraryTabs } from "@/components/imported-sources/LibraryTabs";
import { activityPageQuery, followTurnActivity } from "@/domains/conversation/activity-client";
import { CursorRealizationSurface } from "@/components/figma/CursorRealizationSurface";
import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
import type { CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
import { TravailViewer, type TravailViewerResource } from "@/components/figma/TravailViewer";
import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
import { ConsultationWindow } from "@/components/figma/ConsultationWindow";
import { D6ConfirmLaunch } from "@/components/figma/D6ConfirmLaunch";
import {
  authorizationOutcome,
  consultationDismissReleases,
  contractTransmissionNote,
  existingAttemptBlocksNewPreparation,
  pilotRealizationMessage,
  resumablePreparedAttempt,
  type DecisionAttempt,
} from "@/components/figma/realization-presentation";
import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
import {
  type DossierComposerAttachment,
} from "@/domains/conversation/dossier-composer-attachment";
import { admittedTravailFocus } from "@/domains/conversation/admitted-travail-focus";
import {
  ProjectJournal,
  type JournalContradiction,
  type JournalDecision,
  type JournalNavState,
  type JournalRestriction,
  type JournalSourceLink,
} from "@/components/figma/ProjectJournal";
import { ProjectOverview } from "@/components/figma/ProjectOverview";
import { TrajectoryBoard } from "@/components/figma/TrajectoryBoard";
import { PilotagePanel } from "@/components/PilotagePanel";
import type { InitialQualificationProjection } from "@/domains/pilotage/initial-qualification-types";
import type { PilotageProjection } from "@/domains/pilotage/types";
import {
  ProjectUnavailable,
  type ProjectUnavailableKind,
} from "@/components/figma/ProjectUnavailable";
import {
  DocumentBibliothequeSurface,
  DocumentCompareSurface,
  DocumentHistorySurface,
  DocumentReadSurface,
  documentSelectionResolveIsCurrent,
  documentTurnMayApply,
  focusAfterAvailableConservation,
  formatPilotFacingProvenance,
  pendingCandidateRestoreIsCurrent,
  pendingCandidateRestoreOwnsContext,
  resolveTravailDocumentPresentation,
  type DocumentComparePayload,
  type RevisionRow,
  revisionCurrencyLabel,
} from "@/components/figma/DocumentSurfaces";
import {
  openProjectionRead,
  projectionReadApplies,
} from "@/lib/durable-refresh-guard";
import {
  activityAfterProjectRead,
  journalMayReplaceProjectKnowledge,
  turnProjectionRefreshOutcome,
  type ActivityFreshness,
  type ActivitySnapshot,
} from "@/lib/project-projection-sync";
import { activityReadStillApplies } from "@/domains/conversation/activity-labels";
import {
  conversationalClientCommandKey,
  mayClearComposerDraftOnReconcile,
  pendingStorageKey,
  classifyTurnLookup,
  recoverOrphanPendingFromMessages,
  SESSION_RECONNECT_STATUS,
  pendingReplayBody,
  shouldClearThreadPending,
  shouldRememberPendingOnSendHttpError,
  type ThreadPendingTurn,
  type ThreadTurnKind,
} from "@/domains/pilotage/thread-recovery";
import {
  clearDraftAfterAck,
  clearComposerDraft,
  purgeAllComposerDraftsInTab,
  purgeComposerDraftsForPilot,
  readComposerDraft,
  writeComposerDraft,
  studioClientLane,
} from "@/domains/conversation/composer-draft";
import {
  resolveActionableProjections,
  type TurnChoice,
  type TurnProjection,
  type TurnReference,
  parseTurnProjection,
} from "@/domains/conversation/turn-projection";
import { GitRepositoriesSurface } from "@/components/integrations/GitRepositoriesSurface";
import { useProjectSpace } from "@/components/shell/ProjectSpaceContext";
import {
  clearProjectSurfaceNavIntent,
  noteProjectSurfaceNavIntent,
  peekProjectSurfaceNavIntent,
  resolveProjectLoadSurface,
  type StudioSurface,
} from "@/components/shell/studio-rail";
import {
  filterProjectRecentItemsForExposure,
  readProjectRecentItems,
  recordProjectRecentItem,
  type ProjectRecentItem,
} from "@/lib/project-recent-items";
import {
  recentItemFromAttemptConsultation,
  recentItemFromDocumentConsultation,
  recentItemFromImportedSourceConsultation,
  recentItemFromTurnReference,
  recentItemMetaLabel,
} from "@/lib/project-recent-consultation";
import { RecentItemIcon } from "@/components/figma/RecentItemIcon";
import {
  openPointShortTitle,
  travailAsideOpenPoints,
} from "@/domains/preparation/project-activity-projection";
import {
  CYCLE_TYPE_LABELS,
  isCycleTypeLabelKey,
} from "@/domains/pilotage/cycle-type-labels";

type Msg = {
  id: string;
  role: string;
  content: string;
  status: string;
  /** ISO timestamp — used to keep chronological order when hydrating a deep-linked message (E06-04). */
  createdAt?: string;
  systemNotice?: string | null;
  importedSources?: Array<{
    sourceId: string;
    filename: string;
    family: string;
    status: string;
    userStatusLabel: string;
  }>;
};
type Doc = {
  document: { id: string; title: string };
  latestRevision?: {
    id: string;
    revisionNumber: number;
    status: string;
    contentMarkdown: string;
    provenanceJson?: string;
  } | null;
};
type Knowledge = {
  preparationIds?: string[];
  subjects: Array<{
    id: string;
    title: string;
    status: string;
    parentSubjectId: string | null;
    originatedFromSubjectId: string | null;
    summary?: { revisionNumber: number; summaryMarkdown: string } | null;
  }>;
  acquis: Array<{ id: string; kind: string; statement: string; status: string; subjectId: string | null }>;
  openPoints: Array<{ id: string; statement: string; status: string; subjectId: string | null }>;
};

type Surface = StudioSurface;
type DocUiState = "READING" | "EDITING" | "SAVING" | "CONFLICT" | "FAILED" | "UNKNOWN";
type DocView = "library" | "read" | "history" | "compare";
type HistoricalSourceConfirmation = {
  documentId: string;
  sourceRevisionId: string;
  observedHeadRevisionId: string;
  choice: "USE_SOURCE" | "USE_HEAD" | "REFUSED";
};

type DocumentFocus = {
  documentId: string;
  sourceRevisionId: string;
  sourceRevisionNumber?: number;
  /** Display/cache only — server never trusts this as drafting authority (R1). */
  sourceContentMarkdown?: string;
  observedHeadRevisionId: string;
  observedHeadRevisionNumber?: number;
  confirmedHistoricalSource?: boolean;
  historicalConfirmation?: HistoricalSourceConfirmation;
  /** F2 — server-issued authorization id (not a client-fabricated claim). */
  historicalAuthorizationId?: string;
  /** F1 — set only when Pilot explicitly asks to conserve a sealed candidate. */
  conserveProposal?: boolean;
  pendingCandidateId?: string;
  pendingCandidateContentSha256?: string;
};

const DOCUMENT_FOCUS_STORAGE_PREFIX = "sfia.docFocus.v1:";

function documentFocusStorageKey(projectId: string, preparationId: string): string {
  return `${DOCUMENT_FOCUS_STORAGE_PREFIX}${projectId}:${preparationId}`;
}

function persistDocumentFocus(
  projectId: string,
  preparationId: string | null,
  focus: DocumentFocus | null,
): void {
  if (typeof window === "undefined" || !preparationId) return;
  const key = documentFocusStorageKey(projectId, preparationId);
  try {
    if (!focus) {
      sessionStorage.removeItem(key);
      return;
    }
    // Durable minimal focus — never persist canonical document body as authority.
    const durable: DocumentFocus = {
      documentId: focus.documentId,
      sourceRevisionId: focus.sourceRevisionId,
      sourceRevisionNumber: focus.sourceRevisionNumber,
      observedHeadRevisionId: focus.observedHeadRevisionId,
      observedHeadRevisionNumber: focus.observedHeadRevisionNumber,
      confirmedHistoricalSource: focus.confirmedHistoricalSource === true,
      historicalConfirmation: focus.historicalConfirmation,
      historicalAuthorizationId: focus.historicalAuthorizationId,
      pendingCandidateId: focus.pendingCandidateId,
      pendingCandidateContentSha256: focus.pendingCandidateContentSha256,
      conserveProposal: false,
    };
    sessionStorage.setItem(key, JSON.stringify(durable));
  } catch {
    /* sessionStorage may be unavailable */
  }
}

function readPersistedDocumentFocus(
  projectId: string,
  preparationId: string,
): DocumentFocus | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(documentFocusStorageKey(projectId, preparationId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DocumentFocus;
    if (
      !parsed?.documentId ||
      !parsed?.sourceRevisionId ||
      !parsed?.observedHeadRevisionId
    ) {
      return null;
    }
    return {
      documentId: parsed.documentId,
      sourceRevisionId: parsed.sourceRevisionId,
      sourceRevisionNumber: parsed.sourceRevisionNumber,
      observedHeadRevisionId: parsed.observedHeadRevisionId,
      observedHeadRevisionNumber: parsed.observedHeadRevisionNumber,
      confirmedHistoricalSource: parsed.confirmedHistoricalSource === true,
      historicalConfirmation: parsed.historicalConfirmation,
      historicalAuthorizationId: parsed.historicalAuthorizationId,
      pendingCandidateId: parsed.pendingCandidateId,
      pendingCandidateContentSha256: parsed.pendingCandidateContentSha256,
      conserveProposal: false, // never replay conserve across reload
    };
  } catch {
    return null;
  }
}

const SURFACES: Surface[] = [
  "travail",
  "projet",
  "pilotage",
  "journal",
  "document",
  "git",
  "execution",
  "publication",
];

function parseSurface(raw: string | null): Surface | null {
  if (!raw) return null;
  return SURFACES.includes(raw as Surface) ? (raw as Surface) : null;
}

type PilotageEffectView = {
  attempted?: boolean;
  intentClarity?: string;
  intentReason?: string;
  status?: string | null;
  reasonCode?: string | null;
  reason?: string | null;
  operation?: string;
  decisionId?: string | null;
  clarification?: string;
  clientCommandKey?: string;
};

function formatPilotageEffect(
  effect: PilotageEffectView | null | undefined,
  humanDecisionCreated?: boolean,
): string {
  if (!effect) return "";
  if (effect.attempted) {
    return [
      effect.operation ?? "commande",
      effect.status ?? "?",
      effect.reasonCode ? `(${effect.reasonCode})` : null,
      humanDecisionCreated && effect.decisionId ? `décision ${effect.decisionId}` : null,
    ]
      .filter(Boolean)
      .join(" · ");
  }
  if (effect.clarification) return `Clarification · ${effect.clarification}`;
  if (effect.intentClarity === "AMBIGUOUS") {
    return `Intention ambiguë · ${effect.intentReason ?? effect.reason ?? ""}`;
  }
  return "";
}

export default function ProjectPage() {
  const params = useParams<{ projectId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setInfo: setProjectSpaceInfo } = useProjectSpace();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [documents, setDocuments] = useState<Doc[]>([]);
  const [knowledge, setKnowledge] = useState<Knowledge | null>(null);
  const [journalDecisions, setJournalDecisions] = useState<JournalDecision[]>([]);
  const [journalRestrictions, setJournalRestrictions] = useState<JournalRestriction[]>([]);
  const [journalSources, setJournalSources] = useState<JournalSourceLink[]>([]);
  const [journalContradictions, setJournalContradictions] = useState<JournalContradiction[]>([]);
  const [journalNav, setJournalNav] = useState<JournalNavState | null>(null);
  const [focusMessageId, setFocusMessageId] = useState<string | null>(null);
  const [focusStatus, setFocusStatus] = useState<string | null>(null);
  const [preparationId, setPreparationId] = useState<string | null>(null);
  const [projectName, setProjectName] = useState<string | null>(null);
  const [statusHint, setStatusHint] = useState("Chargement…");
  const [unavailableKind, setUnavailableKind] = useState<ProjectUnavailableKind | null>(null);
  const [loadEpoch, setLoadEpoch] = useState(0);
  /** Observable end of project load + surface URL sync (e2e / anti-race proof). */
  const [projectLoadState, setProjectLoadState] = useState<"loading" | "ready">("loading");
  /** Fail-closed allowlists for recent-item exposure (not localStorage authority). */
  const [recentAccessLists, setRecentAccessLists] = useState<{
    ready: boolean;
    repositoryIds: string[];
    attemptIds: string[];
    importedSourceIds: string[];
  }>({ ready: false, repositoryIds: [], attemptIds: [], importedSourceIds: [] });
  const [surface, setSurface] = useState<Surface>(() => parseSurface(searchParams.get("surface")) ?? "travail");
  const [executionInspecting, setExecutionInspecting] = useState(false);
  const [executionInstruction, setExecutionInstruction] = useState(false);
  const [executionFollowHero, setExecutionFollowHero] = useState<{ kicker: string; title: string; sub: string } | null>(null);
  const [draft, setDraft] = useState("");
  /** Figma 12.09 — durable retirable D8 dossier ref (survives draft edits). */
  const [dossierAttachment, setDossierAttachment] =
    useState<DossierComposerAttachment | null>(null);
  useEffect(() => {
    const attemptId = dossierAttachment?.attemptId;
    if (!attemptId) return;
    const snapshot = dossierAttachment?.snapshotRef ?? "";
    let cancelled = false;
    const query = snapshot ? `?snapshot=${encodeURIComponent(snapshot)}` : "";
    void fetch(
      `/api/projects/${params.projectId}/realization/attempts/${encodeURIComponent(attemptId)}/continuity${query}`,
    )
      .then((response) => (response.ok ? response.json() : null))
      .then((body: {
        status?: string;
        interventionId?: string | null;
        contractId?: string | null;
        contractVersion?: number | null;
        qualificationId?: string | null;
        dossierVersion?: number | null;
        snapshotRef?: string | null;
      } | null) => {
        if (cancelled || !body || body.status === "denied") return;
        setDossierAttachment((current) => {
          if (!current || current.attemptId !== attemptId) return current;
          return {
            ...current,
            interventionId: body.interventionId ?? null,
            contractId: body.contractId ?? current.contractId ?? null,
            contractVersion: body.contractVersion ?? null,
            qualificationId: current.qualificationId ?? body.qualificationId ?? null,
            dossierVersion: body.dossierVersion ?? current.dossierVersion ?? null,
            snapshotRef: current.snapshotRef || body.snapshotRef || null,
            availability: body.status ?? null,
          };
        });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [dossierAttachment?.attemptId, dossierAttachment?.snapshotRef, params.projectId]);
  const [busy, setBusy] = useState(false);
  const [pilotId, setPilotId] = useState<string | null>(null);
  const [turnProjections, setTurnProjections] = useState<TurnProjection[]>([]);
  const [choiceFrozen, setChoiceFrozen] = useState(false);
  const [forceStickToken, setForceStickToken] = useState(0);
  const [viewer, setViewer] = useState<TravailViewerResource | null>(null);
  const [viewerEnlarged, setViewerEnlarged] = useState(false);
  /** D09/H02 — technical contract in Travail 50/50; D6 Oui/Non depuis Travail lorsque READY. */
  const [contractViewer, setContractViewer] = useState<ContractViewerModel | null>(null);
  const [contractAsWindow, setContractAsWindow] = useState(false);
  const [executionContractId, setExecutionContractId] = useState<string | null>(null);
  useEffect(() => {
    if (searchParams.get("surface") !== "execution") return;
    const contractId = searchParams.get("contract");
    if (contractId) setExecutionContractId(contractId);
  }, [searchParams]);
  useEffect(() => {
    setExecutionContractId(null);
  }, [params.projectId]);
  const [contractInstructionExpanded, setContractInstructionExpanded] = useState(false);
  const [readyContracts, setReadyContracts] = useState<
    Array<{ id: string; contractKey: string; version: number; title: string; status: string }>
  >([]);
  const [travailD6AttemptId, setTravailD6AttemptId] = useState<string | null>(null);
  const [travailD6Origin, setTravailD6Origin] = useState<"fresh" | "resume" | null>(null);
  const [travailD6Mode, setTravailD6Mode] = useState<string | null>(null);
  const [travailD6Busy, setTravailD6Busy] = useState(false);
  const [contractActionNotice, setContractActionNotice] = useState("");
  const [contractAttempts, setContractAttempts] = useState<DecisionAttempt[]>([]);
  useEffect(() => {
    if (!contractViewer) {
      setContractAttempts([]);
      return;
    }
    let cancelled = false;
    void (async () => {
      const res = await fetch(`/api/projects/${params.projectId}/realization/attempts`);
      if (!res.ok || cancelled) return;
      const body = (await res.json()) as { attempts?: DecisionAttempt[] };
      if (!cancelled) setContractAttempts(body.attempts ?? []);
    })();
    return () => {
      cancelled = true;
    };
  }, [contractViewer, params.projectId]);
  const [liveActivityEvents, setLiveActivityEvents] = useState<
    Array<{
      sequence: number;
      nature: string;
      status: string;
      summary: string;
      phase: string;
      sourceRef?: string | null;
      detail?: Record<string, unknown> | null;
    }>
  >([]);
  const [liveActivityHeadline, setLiveActivityHeadline] = useState("");
  const [liveActivityStartedAt, setLiveActivityStartedAt] = useState<string | null>(null);
  const [liveActivityClosedAt, setLiveActivityClosedAt] = useState<string | null>(null);
  const [liveActivityIncomplete, setLiveActivityIncomplete] = useState(false);
  /** Optimistic true so mic is usable; capability may demote to false. */
  const [dictationEnabled, setDictationEnabled] = useState(true);
  const [recentItems, setRecentItems] = useState<ProjectRecentItem[]>([]);
  const [noraActivity, setNoraActivity] = useState<"idle" | "preparing" | "error">("idle");
  const [status, setStatus] = useState("");
  const [pilotageStatus, setPilotageStatus] = useState("");
  const [pilotageProjection, setPilotageProjection] = useState<PilotageProjection | null>(null);
  const [initialQualification, setInitialQualification] =
    useState<InitialQualificationProjection | null>(null);
  const [projectActivity, setProjectActivity] = useState<{
    openSubjects: { count: number; examples: Array<{ id: string; title: string }> };
    applicableDecisions: { count: number; examples: Array<{ id: string; statement: string }> };
    documentsInProgress: { count: number; examples: Array<{ id: string; title: string }> };
    openPointsCount: number;
  } | null>(null);
  const [activityFreshness, setActivityFreshness] = useState<ActivityFreshness>("loading");
  const projectActivityRef = useRef<ActivitySnapshot>(null);
  const [journalContinuity, setJournalContinuity] = useState<"loading" | "ready" | "unavailable">(
    "loading",
  );
  const [orientationExpanded, setOrientationExpanded] = useState(false);
  const journalReqRef = useRef(0);
  const [inspect, setInspect] = useState<Doc | null>(null);
  const [docUi, setDocUi] = useState<DocUiState>("READING");
  const [reviseDraft, setReviseDraft] = useState("");
  const [reviseMessage, setReviseMessage] = useState("");
  const [docMissing, setDocMissing] = useState("");
  const [docHistory, setDocHistory] = useState<RevisionRow[]>([]);
  const [docHistoryLoading, setDocHistoryLoading] = useState(false);
  const [docView, setDocView] = useState<DocView>("library");
  const [selectedLibraryId, setSelectedLibraryId] = useState<string | null>(null);
  const [readingRevisionId, setReadingRevisionId] = useState<string | null>(null);
  const [readingRevisionNumber, setReadingRevisionNumber] = useState<number | null>(null);
  const [readingMarkdown, setReadingMarkdown] = useState<string | null>(null);
  const [readLoading, setReadLoading] = useState(false);
  const [historySelectedRevisionId, setHistorySelectedRevisionId] = useState<string | null>(null);
  const [comparatorExpanded, setComparatorExpanded] = useState(false);
  const [compareLeftId, setCompareLeftId] = useState<string | null>(null);
  const [compareRightId, setCompareRightId] = useState<string | null>(null);
  const [comparePayload, setComparePayload] = useState<DocumentComparePayload | null>(null);
  const [compareLeftMarkdown, setCompareLeftMarkdown] = useState<string | null>(null);
  const [compareRightMarkdown, setCompareRightMarkdown] = useState<string | null>(null);
  const [compareError, setCompareError] = useState<string | null>(null);
  const [originOpen, setOriginOpen] = useState(false);
  const [documentFocus, setDocumentFocus] = useState<DocumentFocus | null>(null);
  /**
   * Single coherent pending-candidate view (identity + markdown + revision hint).
   * Never activate a Candidate badge without this object's contentMarkdown.
   */
  const [pendingProposal, setPendingProposal] = useState<{
    candidateId: string;
    contentSha256: string;
    documentId: string;
    title: string;
    contentMarkdown: string;
    sourceRevisionId?: string | null;
    revisionNumberHint?: number | null;
  } | null>(null);
  const [readingProvenanceJson, setReadingProvenanceJson] = useState<string | null>(null);
  const [unresolvedPending, setUnresolvedPending] = useState<ThreadPendingTurn | null>(null);
  const draftVersionRef = useRef(0);
  const offeredDraftRef = useRef<string | null>(null);
  const pilotIdRef = useRef<string | null>(null);
  const preparationIdRef = useRef<string | null>(null);
  const projectIdRef = useRef(params.projectId);
  projectIdRef.current = params.projectId;
  const projectionReadGenRef = useRef(0);
  const messageTurnKeyRef = useRef<{ content: string; key: string } | null>(null);
  /** L1.5 — invalidate in-flight activity polls when a new send starts or ends. */
  const activityPollEpochRef = useRef(0);
  const reviseCorrelationRef = useRef<string | null>(null);
  const reviseBaseIdRef = useRef<string | null>(null);
  const documentsRef = useRef<Doc[]>([]);
  const docUiRef = useRef<DocUiState>("READING");
  const reviseDraftRef = useRef("");
  /** Surface chosen by chrome/rail while project load() is still in flight — must not be clobbered. */
  const pendingSurfaceRef = useRef<Surface | null>(null);
  /**
   * Document open in flight — load()/URL normalize must not replace away `documentId`
   * before router.push from openDocumentReadView is visible on window.location.
   */
  const pendingDocumentOpenIdRef = useRef<string | null>(null);
  /** C1 — ignore stale async viewer responses after A→B / close / project change. */
  const viewerRequestSeqRef = useRef(0);
  /** Increments at each send. A late response must not restore an older document focus. */
  const documentTurnGenRef = useRef(0);
  const lastAppliedTurnGenRef = useRef(0);
  const viewerRef = useRef<TravailViewerResource | null>(null);
  const viewerOpenRef = useRef(false);
  function commitViewer(next: TravailViewerResource | null) {
    viewerRef.current = next;
    setViewer(next);
  }
  /** Invalidates in-flight Journal→Travail deep-links when the user navigates away. */
  const surfaceNavGenRef = useRef(0);
  const docViewRef = useRef<DocView>("library");
  const documentFocusRef = useRef<DocumentFocus | null>(null);
  const readingLoadSeqRef = useRef(0);

  useEffect(() => {
    // Clear previous project identity immediately — no cross-project leak in the rail.
    setProjectSpaceInfo({
      projectId: params.projectId,
      projectName: null,
      subtitle: null,
      available: false,
      blockNavigation: false,
    });
    return () => {
      setProjectSpaceInfo(null);
    };
  }, [params.projectId, setProjectSpaceInfo]);

  useEffect(() => {
    docUiRef.current = docUi;
  }, [docUi]);
  useEffect(() => {
    reviseDraftRef.current = reviseDraft;
  }, [reviseDraft]);
  useEffect(() => {
    docViewRef.current = docView;
  }, [docView]);
  useEffect(() => {
    documentFocusRef.current = documentFocus;
  }, [documentFocus]);
  useEffect(() => {
    documentsRef.current = documents;
  }, [documents]);
  useEffect(() => {
    pilotIdRef.current = pilotId;
  }, [pilotId]);

  useEffect(() => {
    if (!pilotId) {
      setRecentItems([]);
      return;
    }
    const stored = readProjectRecentItems(pilotId, params.projectId);
    const docIds = new Set(documents.map((d) => d.document.id));
    setRecentItems(
      filterProjectRecentItemsForExposure(stored, {
        loadReady: projectLoadState === "ready",
        documentIds: docIds,
        repositoryIds: new Set(recentAccessLists.repositoryIds),
        attemptIds: new Set(recentAccessLists.attemptIds),
        importedSourceIds: new Set(recentAccessLists.importedSourceIds),
        accessListsReady: recentAccessLists.ready,
      }),
    );
  }, [
    pilotId,
    params.projectId,
    documents,
    projectLoadState,
    recentAccessLists,
  ]);

  useEffect(() => {
    if (projectLoadState !== "ready" || !params.projectId) {
      setRecentAccessLists({ ready: false, repositoryIds: [], attemptIds: [], importedSourceIds: [] });
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const [linksRes, attemptsRes, sourcesRes] = await Promise.all([
          fetch(`/api/projects/${params.projectId}/git/links`),
          fetch(`/api/projects/${params.projectId}/realization/attempts`),
          preparationId
            ? fetch(`/api/preparations/${preparationId}/imported-sources`)
            : Promise.resolve(null),
        ]);
        const repoIds: string[] = [];
        const attemptIds: string[] = [];
        const importedSourceIds: string[] = [];
        if (linksRes.ok) {
          const lj = (await linksRes.json()) as {
            links?: Array<{ repositoryId?: string }>;
          };
          for (const link of lj.links ?? []) {
            const id = link.repositoryId?.trim();
            if (id) repoIds.push(id);
          }
        }
        if (attemptsRes.ok) {
          const aj = (await attemptsRes.json()) as {
            attempts?: Array<{ attemptId?: string }>;
          };
          for (const a of aj.attempts ?? []) {
            const id = a.attemptId?.trim();
            if (id) attemptIds.push(id);
          }
        }
        if (sourcesRes && sourcesRes.ok) {
          const sj = (await sourcesRes.json()) as { sources?: Array<{ id?: string }> };
          for (const source of sj.sources ?? []) {
            const id = source.id?.trim();
            if (id) importedSourceIds.push(id);
          }
        }
        if (!cancelled) {
          // Lists ready even if empty — empty means no authorized exposure, not "allow all".
          setRecentAccessLists({
            ready: true,
            repositoryIds: repoIds,
            attemptIds,
            importedSourceIds,
          });
        }
      } catch {
        if (!cancelled) {
          setRecentAccessLists({ ready: false, repositoryIds: [], attemptIds: [], importedSourceIds: [] });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [projectLoadState, params.projectId, preparationId]);

  useEffect(() => {
    if (surface !== "travail") return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch(
          `/api/projects/${params.projectId}/dictation/capability`,
        );
        if (!res.ok) return;
        const data = (await res.json()) as { ok?: boolean; enabled?: boolean };
        if (!cancelled && data.ok) {
          setDictationEnabled(data.enabled === true);
        }
      } catch {
        /* capability probe is best-effort */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [params.projectId, surface]);

  useEffect(() => {
    preparationIdRef.current = preparationId;
  }, [preparationId]);

  useEffect(() => {
    if (surface !== "travail") return;
    void refreshReadyContracts();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refresh on surface entry
  }, [surface, params.projectId]);

  async function refreshJournalContinuity(projectId: string) {
    const gen = ++journalReqRef.current;
    try {
    const res = await fetch(`/api/projects/${projectId}/journal`);
    if (gen !== journalReqRef.current || projectIdRef.current !== projectId) return;
    if (!res.ok) {
      setJournalContinuity("unavailable");
      return;
    }
    const body = (await res.json()) as {
        knowledge?: Knowledge;
        decisions?: Array<{
          id: string;
          kind: string;
          state: string;
          scope: string;
          statement: string;
          objectRef: string;
          effectiveAt: string;
          createdAt: string;
          applicable?: boolean;
          supersededByDecisionId?: string | null;
          supersedesDecisionId?: string | null;
          sourceKind?: string;
          sourceRef?: string;
          contractId?: string | null;
          contractTitle?: string | null;
          publicationDocumentTitle?: string | null;
          contractVersion?: number | null;
          attemptStatus?: string | null;
          explanation?: JournalDecision["explanation"];
          originSources?: JournalSourceLink[];
          sourcedMotivationExcerpt?: string | null;
        }>;
        restrictions?: JournalRestriction[];
        sourceLinks?: JournalSourceLink[];
        contradictions?: JournalContradiction[];
      };
    if (gen !== journalReqRef.current || projectIdRef.current !== projectId) return;
    if (journalMayReplaceProjectKnowledge() && body.knowledge) {
      setKnowledge(body.knowledge);
    }
    setJournalDecisions(
        (body.decisions ?? []).map((d) => ({
          id: d.id,
          kind: d.kind,
          state: d.state,
          scope: d.scope,
          statement: d.statement,
          objectRef: d.objectRef,
          effectiveAt:
            typeof d.effectiveAt === "string"
              ? d.effectiveAt
              : new Date(d.effectiveAt as unknown as string).toISOString(),
          createdAt:
            typeof d.createdAt === "string"
              ? d.createdAt
              : new Date(d.createdAt as unknown as string).toISOString(),
          applicable: d.applicable,
          supersededByDecisionId: d.supersededByDecisionId ?? null,
          supersedesDecisionId: d.supersedesDecisionId ?? null,
          sourceKind: d.sourceKind,
          sourceRef: d.sourceRef,
          contractId: d.contractId ?? null,
          contractTitle: d.contractTitle ?? null,
          publicationDocumentTitle: d.publicationDocumentTitle ?? null,
          contractVersion: d.contractVersion ?? null,
          attemptStatus: d.attemptStatus ?? null,
          explanation: d.explanation ?? null,
          originSources: d.originSources ?? [],
          sourcedMotivationExcerpt: d.sourcedMotivationExcerpt ?? null,
        })),
      );
    setJournalRestrictions(body.restrictions ?? []);
    setJournalSources(body.sourceLinks ?? []);
    setJournalContradictions(body.contradictions ?? []);
    setJournalContinuity("ready");
    } catch {
      if (gen !== journalReqRef.current || projectIdRef.current !== projectId) return;
      setJournalContinuity("unavailable");
    }
  }

  async function revalidateOwnedProjections(projectId?: string) {
    const id = projectId ?? projectIdRef.current;
    await refreshDurablePilotage({ projectId: id });
    await refreshJournalContinuity(id);
  }

  useEffect(() => {
    setJournalDecisions([]);
    setJournalRestrictions([]);
    setJournalSources([]);
    setJournalContradictions([]);
    setJournalContinuity("loading");
    void refreshJournalContinuity(params.projectId);
  }, [params.projectId]);

  useEffect(() => {
    projectIdRef.current = params.projectId;
    // Invalidate in-flight viewer fetches when project changes.
    viewerRequestSeqRef.current += 1;
    viewerOpenRef.current = false;
    commitViewer(null);
    setViewerEnlarged(false);
  }, [params.projectId]);

  function openTravailWithRealization(att: {
    intent?: "ask-bilan" | "discuss-bilan" | "return";
    displayTitle?: string | null;
    contractVersion?: number | null;
    statusLabel?: string | null;
    attemptId: string;
    contractId?: string | null;
    handoffId?: string | null;
    dossierVersion?: number | string | null;
    verdictD8?: string | null;
    noraKind?: string | null;
    fingerprint?: string | null;
    pieces?: string[] | null;
    snapshotRef?: string | null;
    qualificationId?: string | null;
  }) {
    setDossierAttachment({
      attemptId: att.attemptId,
      contractId: att.contractId ?? null,
      contractVersion: att.contractVersion ?? null,
      displayTitle: att.displayTitle ?? null,
      discussionIntent: att.intent ?? null,
      handoffId: att.handoffId ?? null,
      dossierVersion: att.dossierVersion ?? null,
      verdictD8: att.verdictD8 ?? null,
      noraKind: att.noraKind ?? null,
      fingerprint: att.fingerprint ?? null,
      pieces: att.pieces ?? null,
      snapshotRef: att.snapshotRef ?? null,
      qualificationId: att.qualificationId ?? null,
    });
    if (att.intent === "ask-bilan" || att.intent === "discuss-bilan") {
      const next = realizationBilanDraft({
        intent: att.intent,
        title: att.displayTitle || "cette réalisation",
        contractVersion: att.contractVersion ?? null,
        statusLabel: att.statusLabel ?? null,
      });
      const offered = offerComposerDraft(draft, offeredDraftRef.current, next);
      if (offered !== draft) {
        offeredDraftRef.current = next;
        setDraft(offered);
        persistDraft(offered);
      }
    }
    selectSurface("travail");
  }

  function persistDraft(text: string) {
    if (!pilotId) return;
    draftVersionRef.current += 1;
    const prior = readComposerDraft({ pilotId, projectId: params.projectId });
    writeComposerDraft({
      schemaVersion: "e05-composer-draft-v1",
      pilotId,
      projectId: params.projectId,
      lane: studioClientLane(),
      text,
      version: draftVersionRef.current,
      sentVersion: prior?.sentVersion ?? null,
      updatedAt: new Date().toISOString(),
    });
  }

  function closeViewer() {
    viewerRequestSeqRef.current += 1;
    viewerOpenRef.current = false;
    commitViewer(null);
    setViewerEnlarged(false);
    setContractViewer(null);
    setContractAsWindow(false);
    setContractInstructionExpanded(false);
  }

  function applyViewerIfCurrent(
    seq: number,
    next: TravailViewerResource,
    projectIdAtStart: string,
  ) {
    if (seq !== viewerRequestSeqRef.current) return;
    if (!viewerOpenRef.current) return;
    if (projectIdRef.current !== projectIdAtStart) return;
    commitViewer(next);
    setViewerEnlarged(false);
  }

  type D4RevisionPayload = {
    status?: string;
    document?: { id?: string; title?: string };
    revision?: {
      id?: string;
      revisionNumber?: number;
      status?: string;
      contentMarkdown?: string;
      provenanceJson?: string;
    };
    revisions?: Array<{
      id?: string;
      revisionNumber?: number;
      status?: string;
      contentMarkdown?: string;
    }>;
    reason?: string;
    error?: string;
  };

  /**
   * Final A — every Travail open revalidates rights via D4 at click time.
   * Never treat React-cached latestRevision as a freshly authorized read.
   */
  async function fetchDocumentViewerViaD4(input: {
    documentId: string;
    titleHint: string;
    revisionId?: string | null;
    versionSource: "exact" | "current";
    seq: number;
    projectIdAtStart: string;
    revisionNumber?: number | null;
    knownHeadRevisionId?: string | null;
  }) {
    // Consultation is recorded only after a successful D4 read (available content).
    const prepId = preparationIdRef.current;
    if (!prepId) {
      applyViewerIfCurrent(
        input.seq,
        {
          kind: "document",
          documentId: input.documentId,
          title: input.titleHint,
          revisionId: input.revisionId ?? null,
          revisionNumber: null,
          versionSource: input.versionSource,
          markdown: null,
          available: false,
          unavailableReason: "Préparation indisponible — lecture D4 impossible.",
        },
        input.projectIdAtStart,
      );
      return;
    }

    try {
      let targetRevisionId = input.revisionId?.trim() || "";
      let title = input.titleHint;

      if (!targetRevisionId) {
        // Resolve current revision under live ownership check (list endpoint).
        const listRes = await fetch(
          `/api/preparations/${prepId}/documents/${input.documentId}`,
        );
        const listBody = (await listRes.json().catch(() => ({}))) as D4RevisionPayload;
        if (listRes.status === 401) {
          purgeAllComposerDraftsInTab();
          applyViewerIfCurrent(
            input.seq,
            {
              kind: "document",
              documentId: input.documentId,
              title,
              revisionId: null,
              revisionNumber: null,
              versionSource: "current",
              markdown: null,
              available: false,
              unavailableReason: "Session expirée — contenu non affiché.",
            },
            input.projectIdAtStart,
          );
          return;
        }
        if (!listRes.ok || listBody.status === "FORBIDDEN") {
          applyViewerIfCurrent(
            input.seq,
            {
              kind: "document",
              documentId: input.documentId,
              title,
              revisionId: null,
              revisionNumber: null,
              versionSource: "current",
              markdown: null,
              available: false,
              unavailableReason: String(
                listBody.reason ??
                  listBody.error ??
                  listBody.status ??
                  "Document introuvable ou non autorisé",
              ),
            },
            input.projectIdAtStart,
          );
          return;
        }
        title = listBody.document?.title ?? title;
        const revisions = Array.isArray(listBody.revisions) ? listBody.revisions : [];
        const availableRevs = revisions
          .filter((r) => r && r.id && String(r.status ?? "").toUpperCase() === "AVAILABLE")
          .sort(
            (a, b) => Number(b.revisionNumber ?? 0) - Number(a.revisionNumber ?? 0),
          );
        const current = availableRevs[0] ?? null;
        if (!current?.id) {
          applyViewerIfCurrent(
            input.seq,
            {
              kind: "document",
              documentId: input.documentId,
              title,
              revisionId: null,
              revisionNumber: null,
              versionSource: "current",
              markdown: null,
              available: false,
              unavailableReason: "Aucune révision disponible pour ce document.",
            },
            input.projectIdAtStart,
          );
          return;
        }
        targetRevisionId = current.id;
      }

      const res = await fetch(
        `/api/preparations/${prepId}/documents/${input.documentId}?revisionId=${encodeURIComponent(targetRevisionId)}`,
      );
      const j = (await res.json().catch(() => ({}))) as D4RevisionPayload;
      if (res.status === 401) {
        purgeAllComposerDraftsInTab();
        applyViewerIfCurrent(
          input.seq,
          {
            kind: "document",
            documentId: input.documentId,
            title,
            revisionId: targetRevisionId,
            revisionNumber: null,
            versionSource: input.versionSource,
            markdown: null,
            available: false,
            unavailableReason: "Session expirée — contenu non affiché.",
          },
          input.projectIdAtStart,
        );
        return;
      }
      if (!res.ok || j.status === "FORBIDDEN" || j.status === "NOT_FOUND") {
        applyViewerIfCurrent(
          input.seq,
          {
            kind: "document",
            documentId: input.documentId,
            title,
            revisionId: targetRevisionId,
            revisionNumber: null,
            versionSource: input.versionSource,
            markdown: null,
            available: false,
            unavailableReason: String(
              j.reason ?? j.error ?? j.status ?? "Révision inaccessible ou non autorisée",
            ),
          },
          input.projectIdAtStart,
        );
        return;
      }
      const rev = j.revision;
      const markdown =
        j.status === "AVAILABLE" && typeof rev?.contentMarkdown === "string"
          ? rev.contentMarkdown
          : null;
      const resolvedRevisionId = rev?.id ?? targetRevisionId;
      const resolvedRevisionNumber = rev?.revisionNumber ?? null;
      applyViewerIfCurrent(
        input.seq,
        {
          kind: "document",
          documentId: input.documentId,
          title: j.document?.title ?? title,
          revisionId: resolvedRevisionId,
          revisionNumber: resolvedRevisionNumber,
          versionSource: input.versionSource,
          knownHeadRevisionId:
            input.knownHeadRevisionId ??
            (input.versionSource === "current" ? resolvedRevisionId : null),
          markdown,
          available: Boolean(markdown),
          unavailableReason: markdown
            ? undefined
            : `Révision non disponible (${String(j.status ?? rev?.status ?? "UNKNOWN")})`,
        },
        input.projectIdAtStart,
      );
      if (markdown) {
        notePilotConsultation(
          recentItemFromDocumentConsultation(
            input.documentId,
            j.document?.title ?? title,
            resolvedRevisionNumber != null
              ? `v${resolvedRevisionNumber}`
              : resolvedRevisionId
                ? `rev:${resolvedRevisionId.slice(0, 8)}`
                : null,
            resolvedRevisionId,
          ),
        );
      }
    } catch {
      applyViewerIfCurrent(
        input.seq,
        {
          kind: "document",
          documentId: input.documentId,
          title: input.titleHint,
          revisionId: input.revisionId ?? null,
          revisionNumber: null,
          versionSource: input.versionSource,
          markdown: null,
          available: false,
          unavailableReason: "Échec de lecture D4 — aucun contenu inventé.",
        },
        input.projectIdAtStart,
      );
    }
  }

  /** En bref / library open — always live D4 current version. */
  function openTravailDocument(doc: Doc) {
    const projectIdAtStart = params.projectId;
    const seq = ++viewerRequestSeqRef.current;
    viewerOpenRef.current = true;
    // Placeholder while rights + current revision are revalidated.
    commitViewer({
      kind: "document",
      documentId: doc.document.id,
      title: doc.document.title,
      revisionId: null,
      revisionNumber: null,
      versionSource: "current",
      markdown: null,
      available: false,
      unavailableReason: "Vérification des droits et de la version courante…",
    });
    setViewerEnlarged(false);
    void fetchDocumentViewerViaD4({
      documentId: doc.document.id,
      titleHint: doc.document.title,
      revisionId: null,
      versionSource: "current",
      seq,
      projectIdAtStart,
    });
  }

  function cycleTypeDisplay(raw: string | null | undefined): string {
    if (!raw) return "";
    if (isCycleTypeLabelKey(raw)) return CYCLE_TYPE_LABELS[raw];
    return raw.replace(/_/g, " ").toLowerCase();
  }

  function cycleStatusDisplay(raw: string | null | undefined): string {
    const status = (raw ?? "").trim().toUpperCase();
    if (status === "ACTIVE") return "Actif";
    if (status === "CLOSED" || status === "COMPLETED") return "Clos";
    if (status === "PAUSED") return "En pause";
    if (status === "DRAFT") return "Brouillon";
    return raw?.trim() || "État non précisé";
  }

  /** MP-08 — Pilote consultation only (not Nora self-read). */
  function notePilotConsultation(
    item: Omit<ProjectRecentItem, "consultedAtMs"> & { consultedAtMs?: number },
  ) {
    if (!pilotId) return;
    setRecentItems(
      recordProjectRecentItem({
        pilotId,
        projectId: params.projectId,
        item,
      }),
    );
  }

  async function refreshReadyContracts() {
    try {
      const res = await fetch(`/api/projects/${params.projectId}/realization/contracts`);
      const j = (await res.json().catch(() => ({}))) as {
        contracts?: Array<{
          id: string;
          contractKey: string;
          version: number;
          status: string;
          body?: { title?: string };
        }>;
      };
      setReadyContracts(
        (j.contracts ?? [])
          .filter((c) => contractStatusAdmitsExecution(c.status))
          .map((c) => ({
            id: c.id,
            contractKey: c.contractKey,
            version: c.version,
            title: c.body?.title ?? c.contractKey,
            status: c.status,
          })),
      );
    } catch {
      /* non-blocking */
    }
  }

  async function openContractViewer(contractId: string, options?: { keepViewer?: boolean; presentation?: "window" | "aside" }) {
    try {
      const res = await fetch(`/api/projects/${params.projectId}/realization/contracts`);
      const j = (await res.json().catch(() => ({}))) as {
        contracts?: Array<{
          id: string;
          contractKey: string;
          version: number;
          fingerprint: string;
          status: string;
          qualificationRef?: string;
          body: ContractViewerModel["engagements"] extends infer _E
            ? {
                title: string;
                engagements: ContractViewerModel["engagements"];
                volets: ContractViewerModel["volets"];
                instructionText: string;
                risks: string[];
                exclusions: string[];
                acceptance?: ContractViewerModel["acceptance"];
                executor?: ContractViewerModel["executor"];
                stopConditions?: string[];
                reversibilityLimits?: string[];
                gitScope?: ContractViewerModel["gitScope"];
              }
            : never;
          readiness?: { blockedReasons?: string[] } | null;
          supersedesContractId?: string | null;
        }>;
      };
      const siblings = j.contracts ?? [];
      const row = siblings.find((c) => c.id === contractId);
      if (!row) {
        setStatus("Contrat introuvable pour la visionneuse Travail");
        return;
      }
      const asWindow = options?.presentation === "window";
      if (!options?.keepViewer && !asWindow) commitViewer(null);
      if (!asWindow) setViewerEnlarged(false);
      setContractAsWindow(asWindow);
      setContractInstructionExpanded(false);
      setReadyContracts(
        (j.contracts ?? [])
          .filter((c) => contractStatusAdmitsExecution(c.status))
          .map((c) => ({
            id: c.id,
            contractKey: c.contractKey,
            version: c.version,
            title: c.body?.title ?? c.contractKey,
            status: c.status,
          })),
      );
      setContractViewer({
        contractId: row.id,
        contractKey: row.contractKey,
        version: row.version,
        fingerprint: row.fingerprint,
        status: row.status,
        historical:
          row.version <
          Math.max(
            ...siblings
              .filter((item) => item.contractKey === row.contractKey)
              .map((item) => item.version),
          ),
        qualificationRef: row.qualificationRef,
        title: row.body.title,
        engagements: row.body.engagements,
        volets: row.body.volets,
        instructionText: row.body.instructionText,
        risks: row.body.risks ?? [],
        exclusions: row.body.exclusions ?? [],
        acceptance: row.body.acceptance,
        executor: row.body.executor,
        stopConditions: row.body.stopConditions,
        reversibilityLimits: row.body.reversibilityLimits,
        gitScope: row.body.gitScope,
        blockedReasons: row.readiness?.blockedReasons,
        supersedesContractId: row.supersedesContractId,
      });
    } catch {
      setStatus("Impossible d'ouvrir le contrat dans Travail");
    }
  }

  async function prepareTravailD6() {
    if (!contractViewer || !contractStatusAdmitsExecution(contractViewer.status ?? "") || contractViewer.historical) return;
    setTravailD6Busy(true);
    setContractActionNotice("");
    try {
      const correlationKey = `ml5-travail-${contractViewer.contractId}-${Date.now()}`;
      const res = await fetch(
        `/api/projects/${params.projectId}/realization/attempts/prepare`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contractId: contractViewer.contractId,
            correlationKey,
            workspaceKey: "default",
            inspectedQualificationRef: contractViewer.qualificationRef,
          }),
        },
      );
      const j = (await res.json().catch(() => ({}))) as {
        attemptId?: string;
        error?: string;
        message?: string;
        plan?: { effectProviderMode?: string | null };
      };
      if (!res.ok || !j.attemptId) {
        setContractActionNotice(pilotRealizationMessage(j.message ?? j.error));
        return;
      }
      setContractActionNotice("");
      setTravailD6AttemptId(j.attemptId);
      setTravailD6Origin("fresh");
      setTravailD6Mode(j.plan?.effectProviderMode ?? null);
    } catch {
      setContractActionNotice(pilotRealizationMessage(""));
    } finally {
      setTravailD6Busy(false);
    }
  }

  async function confirmTravailD6Yes() {
    if (!travailD6AttemptId || !contractViewer) return;
    setTravailD6Busy(true);
    try {
      const auth = await fetch(
        `/api/projects/${params.projectId}/realization/attempts/${travailD6AttemptId}/authorize`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            statement: "Je mandate l'exécution Cursor du contrat inspecté (Travail)",
            inspectedFingerprint: contractViewer.fingerprint,
            inspectedQualificationRef: contractViewer.qualificationRef,
            confirmed: true,
          }),
        },
      );
      const aj = (await auth.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        decisionId?: string;
        status?: string;
        dispatch?: { status?: string; message?: string; error?: string };
      };
      if (!auth.ok) {
        setStatus(pilotRealizationMessage(aj.message ?? aj.error));
        setTravailD6AttemptId(null);
        setTravailD6Origin(null);
        setTravailD6Mode(null);
        return;
      }
      setStatus(
        authorizationOutcome({
          dispatchStatus: aj.dispatch?.status ?? null,
          attemptStatus: aj.status,
          mode: travailD6Mode,
        }),
      );
      const openedAttemptId = travailD6AttemptId;
      setTravailD6AttemptId(null);
      setTravailD6Origin(null);
      setTravailD6Mode(null);
      openRealizationFollowup(openedAttemptId);
    } finally {
      setTravailD6Busy(false);
    }
  }

  async function confirmTravailD6No() {
    if (!travailD6AttemptId || !contractViewer) {
      setTravailD6AttemptId(null);
      return;
    }
    setTravailD6Busy(true);
    try {
      const auth = await fetch(
        `/api/projects/${params.projectId}/realization/attempts/${travailD6AttemptId}/authorize`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            statement: "Refus explicite D6 depuis Travail — pas d'exécution Cursor",
            inspectedFingerprint: contractViewer.fingerprint,
            inspectedQualificationRef: contractViewer.qualificationRef,
            confirmed: false,
          }),
        },
      );
      const aj = (await auth.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        decisionId?: string;
        status?: string;
      };
      setContractActionNotice(
        auth.ok
          ? authorizationOutcome({ refused: true })
          : pilotRealizationMessage(aj.message ?? aj.error),
      );
      setTravailD6AttemptId(null);
      setTravailD6Origin(null);
      setTravailD6Mode(null);
    } finally {
      setTravailD6Busy(false);
    }
  }

  /** C1/Final A — exact revision or live current via D4; D9 Git via existing APIs. */
  async function openTravailReference(ref: TurnReference) {
    const projectIdAtStart = params.projectId;
    const seq = ++viewerRequestSeqRef.current;
    viewerOpenRef.current = true;

    if (ref.kind === "contract" && ref.resourceId) {
      viewerOpenRef.current = false;
      await openContractViewer(ref.resourceId);
      return;
    }

    if (ref.kind === "bilan" && ref.resourceId) {
      try {
        const res = await fetch(`/api/projects/${params.projectId}/realization/attempts/${ref.resourceId}/bilan`);
        const body = (await res.json().catch(() => ({}))) as {
          reading?: CanonicalBilanReadingData;
        };
        if (seq !== viewerRequestSeqRef.current || projectIdAtStart !== params.projectId) return;
        const reading = body.reading ?? null;
        applyViewerIfCurrent(
          seq,
          {
            kind: "bilan",
            title: reading?.identity.contractTitle || ref.label,
            attemptId: ref.resourceId,
            markdown: null,
            reading,
            available: Boolean(res.ok && reading),
            unavailableReason: !res.ok
              ? "La lecture du bilan a échoué."
              : "La lecture du bilan n'a pas abouti.",
          },
          projectIdAtStart,
        );
      } catch {
        if (seq !== viewerRequestSeqRef.current) return;
        applyViewerIfCurrent(
          seq,
          {
            kind: "bilan",
            title: ref.label,
            attemptId: ref.resourceId,
            markdown: null,
            available: false,
            unavailableReason: "La lecture du bilan a échoué.",
          },
          projectIdAtStart,
        );
      }
      return;
    }

    if (ref.kind === "document" && ref.resourceId) {
      const match = documents.find((d) => d.document.id === ref.resourceId);
      const title = match?.document.title ?? ref.label;
      await fetchDocumentViewerViaD4({
        documentId: ref.resourceId,
        titleHint: title,
        revisionId: ref.revisionId ?? null,
        versionSource: ref.revisionId ? "exact" : "current",
        seq,
        projectIdAtStart,
      });
      return;
    }
    if (ref.kind === "git") {
      if (!ref.repositoryId || !ref.path || !ref.ref) {
        applyViewerIfCurrent(
          seq,
          {
            kind: "git",
            title: ref.label,
            path: ref.path ?? null,
            ref: ref.ref ?? null,
            commit: ref.commit ?? null,
            content: null,
            available: false,
            unavailableReason:
              "Référence Git incomplète (dépôt, chemin ou ref manquant) — aucun aperçu inventé.",
            href: ref.href ?? null,
          },
          projectIdAtStart,
        );
        return;
      }
      try {
        const q = new URLSearchParams({
          repositoryId: ref.repositoryId,
          path: ref.path,
          ref: ref.ref,
        });
        const res = await fetch(`/api/projects/${params.projectId}/git/file?${q.toString()}`);
        const j = (await res.json().catch(() => ({}))) as {
          content?: string;
          contentKind?: string;
          provenance?: { commitSha?: string | null; permalink?: string | null };
          preview?: {
            available?: boolean;
            message?: string;
            title?: string;
            renderer?: string;
          };
          openUrl?: { href?: string | null };
          error?: string;
          errorCategory?: string;
          message?: string;
        };
        const prov = j.provenance;
        const openHref = j.openUrl?.href ?? prov?.permalink ?? ref.href ?? null;
        if (!res.ok) {
          applyViewerIfCurrent(
            seq,
            {
              kind: "git",
              title: ref.label,
              path: ref.path,
              ref: ref.ref,
              commit: prov?.commitSha ?? ref.commit ?? null,
              content: null,
              available: false,
              unavailableReason: String(
                j.message ?? j.error ?? j.errorCategory ?? "Source Git indisponible ou droits insuffisants",
              ),
              href: openHref,
            },
            projectIdAtStart,
          );
        } else if (j.preview && j.preview.available === false) {
          applyViewerIfCurrent(
            seq,
            {
              kind: "git",
              title: ref.label,
              path: ref.path,
              ref: ref.ref,
              commit: prov?.commitSha ?? ref.commit ?? null,
              content: null,
              available: false,
              unavailableReason: String(
                j.preview.message ?? j.preview.title ?? "Aperçu indisponible",
              ),
              href: openHref,
            },
            projectIdAtStart,
          );
        } else {
          const content = typeof j.content === "string" ? j.content : null;
          const isPdf =
            j.contentKind === "pdf" ||
            j.preview?.renderer === "pdf" ||
            /\.pdf$/i.test(ref.path);
          const commitSha = prov?.commitSha ?? ref.commit ?? null;
          applyViewerIfCurrent(
            seq,
            {
              kind: "git",
              title: ref.label,
              path: ref.path,
              ref: ref.ref,
              commit: commitSha,
              content,
              contentKind: isPdf ? "pdf" : j.contentKind === "markdown" ? "markdown" : "text",
              initialPage:
                typeof ref.page === "number" && ref.page > 0 ? ref.page : null,
              available: Boolean(content),
              unavailableReason: content
                ? undefined
                : "Aperçu Git vide — aucun contenu inventé.",
              href: openHref,
            },
            projectIdAtStart,
          );
          if (content) {
            const recentGit = recentItemFromTurnReference({
              ...ref,
              commit: commitSha ?? undefined,
            });
            if (recentGit) notePilotConsultation(recentGit);
          }
        }
      } catch {
        applyViewerIfCurrent(
          seq,
          {
            kind: "git",
            title: ref.label,
            path: ref.path,
            ref: ref.ref,
            commit: ref.commit ?? null,
            content: null,
            available: false,
            unavailableReason: "Échec de lecture Git — réessayez ou ouvrez la source externe.",
            href: ref.href ?? null,
          },
          projectIdAtStart,
        );
      }
      return;
    }
    // UAT-18 — external / web references are not Git sources.
    const looksWeb =
      ref.kind === "external" ||
      (typeof ref.href === "string" && /^https?:\/\//i.test(ref.href));
    applyViewerIfCurrent(
      seq,
      looksWeb
        ? {
            kind: "web",
            title: ref.label || "Source web",
            href: ref.href ?? null,
            content: null,
            available: false,
            consulted: false,
            unavailableReason:
              "Source web — page non ouverte dans Studio. Utilisez le lien pour consulter la référence publique.",
          }
        : {
            kind: "git",
            title: ref.label,
            content: null,
            available: false,
            unavailableReason: "Référence externe — ouvrir le lien si disponible.",
            href: ref.href ?? null,
          },
      projectIdAtStart,
    );
  }

  function buildSurfaceUrl(
    next: Surface,
    documentId?: string | null,
    attemptId?: string | null,
    messageId?: string | null,
  ) {
    const q = new URLSearchParams();
    q.set("surface", next);
    if (next === "travail" && messageId) q.set("message", messageId);
    if (next === "document" && documentId) q.set("documentId", documentId);
    if (
      (next === "execution" || next === "publication") &&
      attemptId
    ) {
      q.set("attempt", attemptId);
    }
    return `/projects/${params.projectId}?${q.toString()}`;
  }

  /** push = entrée d'historique ; replace = normalisation sans nouvelle entrée. */
  function syncSurfaceUrl(
    next: Surface,
    documentId?: string | null,
    mode: "push" | "replace" = "push",
    attemptId?: string | null,
    messageId?: string | null,
  ) {
    const href = buildSurfaceUrl(next, documentId, attemptId, messageId);
    if (mode === "replace") router.replace(href, { scroll: false });
    else router.push(href, { scroll: false });
  }

  function openRealizationFocus(
    next: "execution" | "publication",
    attemptId?: string | null,
    focus?: "result" | "bilan" | "proof" | null,
  ) {
    surfaceNavGenRef.current += 1;
    pendingSurfaceRef.current = next;
    noteProjectSurfaceNavIntent(params.projectId, next as StudioSurface);
    setSurface(next);
    const href = buildSurfaceUrl(next, null, attemptId ?? null);
    const url = new URL(href, "http://127.0.0.1");
    if (focus && attemptId) url.searchParams.set("focus", focus);
    const nextHref = `${url.pathname}${url.search}`;
    router.push(nextHref, { scroll: false });
  }

  function resetDocumentBibliothequeState() {
    setDocView("library");
    setSelectedLibraryId(null);
    setReadingRevisionId(null);
    setReadingRevisionNumber(null);
    setReadingMarkdown(null);
    setReadLoading(false);
    setHistorySelectedRevisionId(null);
    setComparatorExpanded(false);
    setCompareLeftId(null);
    setCompareRightId(null);
    setComparePayload(null);
    setCompareLeftMarkdown(null);
    setCompareRightMarkdown(null);
    setCompareError(null);
    setOriginOpen(false);
    setDocHistory([]);
    setDocHistoryLoading(false);
  }

  function openRealizationFollowup(attemptId: string) {
    surfaceNavGenRef.current += 1;
    pendingSurfaceRef.current = "execution";
    noteProjectSurfaceNavIntent(params.projectId, "execution");
    setSurface("execution");
    const href = buildSurfaceUrl("execution", null, attemptId);
    const url = new URL(href, "http://127.0.0.1");
    url.searchParams.set("suivi", "1");
    router.push(`${url.pathname}${url.search}`, { scroll: false });
  }

  function selectSurface(next: Surface, messageId?: string | null) {
    surfaceNavGenRef.current += 1;
    const projectIdAtNav = params.projectId;
    pendingSurfaceRef.current = next;
    noteProjectSurfaceNavIntent(params.projectId, next as StudioSurface);
    if (messageId) {
      setFocusStatus(null);
      setFocusMessageId(messageId);
    } else {
      setFocusMessageId(null);
      setFocusStatus(null);
    }
    setSurface(next);
    setDocMissing("");
    if (next !== "document") {
      pendingDocumentOpenIdRef.current = null;
      setInspect(null);
      setDocUi("READING");
      setReviseDraft("");
      setReviseMessage("");
      reviseCorrelationRef.current = null;
      reviseBaseIdRef.current = null;
      resetDocumentBibliothequeState();
      syncSurfaceUrl(next, null, "push", null, messageId);
    } else {
      pendingDocumentOpenIdRef.current = null;
      resetDocumentBibliothequeState();
      syncSurfaceUrl(next, null, "push", null, messageId);
    }
    // E07 — revalidate durable pilotage on surface change (GET only, no métier mutation).
    // Stale-response guard lives inside refreshDurablePilotage (before setState).
    void refreshDurablePilotage({ projectId: projectIdAtNav }).catch(() => {
      /* best-effort — navigation must stay non-blocking */
    });
    if (next === "journal") {
      void refreshJournalContinuity(projectIdAtNav);
    }
  }

  function headRevisionFromRows(rows: RevisionRow[]): RevisionRow | null {
    const available = rows.filter((r) => r.status === "AVAILABLE");
    if (available.length === 0) return null;
    return available.reduce((best, r) =>
      r.revisionNumber > best.revisionNumber ? r : best,
    );
  }

  function headRevisionNumberFromRows(rows: RevisionRow[]): number | null {
    const head = headRevisionFromRows(rows);
    return head?.revisionNumber ?? null;
  }

  async function loadDocHistory(preparationIdValue: string, documentId: string) {
    setDocHistoryLoading(true);
    try {
      const res = await fetch(
        `/api/preparations/${preparationIdValue}/documents/${documentId}`,
      );
      if (!res.ok) {
        setDocHistory([]);
        return [];
      }
      const j = await res.json();
      const rows = (j.revisions ?? []) as Array<{
        id: string;
        revisionNumber: number;
        status: string;
        createdAt?: string;
        contentMarkdown?: string;
      }>;
      const mapped = rows.map((r) => ({
        id: r.id,
        revisionNumber: r.revisionNumber,
        status: r.status,
        createdAt: r.createdAt,
        excerpt:
          typeof r.contentMarkdown === "string"
            ? r.contentMarkdown.trim().slice(0, 140)
            : undefined,
      }));
      setDocHistory(mapped);
      return mapped;
    } catch {
      setDocHistory([]);
      return [];
    } finally {
      setDocHistoryLoading(false);
    }
  }

  async function fetchRevisionMarkdown(
    preparationIdValue: string,
    documentId: string,
    revisionId: string,
  ): Promise<{
    id: string;
    revisionNumber: number;
    contentMarkdown: string | null;
    status: string;
    provenanceJson: string | null;
  } | null> {
    try {
      const res = await fetch(
        `/api/preparations/${preparationIdValue}/documents/${documentId}?revisionId=${encodeURIComponent(revisionId)}`,
      );
      if (!res.ok) return null;
      const j = (await res.json()) as D4RevisionPayload;
      const rev = j.revision;
      if (!rev?.id) return null;
      const markdown =
        j.status === "AVAILABLE" && typeof rev.contentMarkdown === "string"
          ? rev.contentMarkdown
          : null;
      const provenanceJson =
        typeof rev.provenanceJson === "string" ? rev.provenanceJson : null;
      return {
        id: rev.id,
        revisionNumber: rev.revisionNumber ?? 0,
        contentMarkdown: markdown,
        status: String(rev.status ?? j.status ?? ""),
        provenanceJson,
      };
    } catch {
      return null;
    }
  }

  async function loadReadingRevision(
    doc: Doc,
    revisionId?: string | null,
  ) {
    const prepId = preparationIdRef.current;
    const targetId = revisionId?.trim() || doc.latestRevision?.id || null;
    if (!prepId || !targetId) {
      setReadingMarkdown(null);
      setReadingProvenanceJson(null);
      setReadingRevisionId(targetId);
      setReadingRevisionNumber(doc.latestRevision?.revisionNumber ?? null);
      setReadLoading(false);
      return;
    }
    const seq = ++readingLoadSeqRef.current;
    setReadLoading(true);
    setReadingRevisionId(targetId);
    const fetched = await fetchRevisionMarkdown(prepId, doc.document.id, targetId);
    if (seq !== readingLoadSeqRef.current) return;
    if (fetched) {
      setReadingRevisionId(fetched.id);
      setReadingRevisionNumber(fetched.revisionNumber);
      setReadingMarkdown(fetched.contentMarkdown);
      setReadingProvenanceJson(fetched.provenanceJson);
    } else {
      setReadingMarkdown(null);
      setReadingProvenanceJson(null);
      setReadingRevisionNumber(doc.latestRevision?.revisionNumber ?? null);
    }
    setReadLoading(false);
  }

  function openDocumentReadView(
    doc: Doc,
    revisionId?: string | null,
    mode: "push" | "replace" = "push",
  ) {
    pendingDocumentOpenIdRef.current = doc.document.id;
    setInspect(doc);
    setDocMissing("");
    setSelectedLibraryId(doc.document.id);
    setDocView("read");
    setOriginOpen(false);
    setComparatorExpanded(false);
    setComparePayload(null);
    setCompareError(null);
    setSurface("document");
    syncSurfaceUrl("document", doc.document.id, mode);
    void loadReadingRevision(doc, revisionId);
    if (preparationId) void loadDocHistory(preparationId, doc.document.id);
  }

  function openDocumentReadOnly(doc: Doc, mode: "push" | "replace" = "push") {
    openDocumentReadView(doc, doc.latestRevision?.id ?? null, mode);
  }

  function applyDocumentFocus(focus: DocumentFocus | null) {
    setDocumentFocus(focus);
    documentFocusRef.current = focus;
    persistDocumentFocus(params.projectId, preparationIdRef.current, focus);
  }

  async function resolveObservedHead(
    preparationIdValue: string,
    documentId: string,
  ): Promise<RevisionRow | null> {
    const rows = await loadDocHistory(preparationIdValue, documentId);
    return headRevisionFromRows(rows);
  }

  async function resumeNoraWithDocumentRevision(input: {
    doc: Doc;
    sourceRevisionId: string;
    sourceRevisionNumber?: number | null;
    sourceContentMarkdown?: string | null;
    confirmedHistoricalSource?: boolean;
  }) {
    const prepId = preparationIdRef.current;
    if (!prepId) return;
    const projectIdAtStart = params.projectId;
    const selectionSeq = ++viewerRequestSeqRef.current;
    const viewerOpenAtStart = viewerOpenRef.current;
    const head = await resolveObservedHead(prepId, input.doc.document.id);
    const selectionStillCurrent = documentSelectionResolveIsCurrent({
      projectIdAtStart,
      projectIdNow: projectIdRef.current,
      requestSeqAtStart: selectionSeq,
      requestSeqNow: viewerRequestSeqRef.current,
      viewerClosedDuringResolve: viewerOpenAtStart && !viewerOpenRef.current,
    });
    if (!selectionStillCurrent) return;
    if (!head) {
      setStatusHint("Aucune révision courante AVAILABLE — reprise Nora impossible.");
      return;
    }
    const historical = input.sourceRevisionId !== head.id;
    setPendingProposal(null);
    applyDocumentFocus({
      documentId: input.doc.document.id,
      sourceRevisionId: input.sourceRevisionId,
      sourceRevisionNumber: input.sourceRevisionNumber ?? undefined,
      sourceContentMarkdown: undefined,
      observedHeadRevisionId: head.id,
      observedHeadRevisionNumber: head.revisionNumber,
      // F2 — never treat client bool as server authorization.
      confirmedHistoricalSource: false,
      historicalConfirmation: undefined,
      historicalAuthorizationId: undefined,
      conserveProposal: false,
      pendingCandidateId: undefined,
      pendingCandidateContentSha256: undefined,
    });
    const seq = selectionSeq;
    viewerOpenRef.current = true;
    selectSurface("travail");
    commitViewer({
      kind: "document",
      documentId: input.doc.document.id,
      title: input.doc.document.title,
      revisionId: input.sourceRevisionId,
      revisionNumber: input.sourceRevisionNumber ?? null,
      versionSource: historical ? "exact" : "current",
      markdown: null,
      available: false,
      unavailableReason: "Chargement de la version source…",
    });
    setViewerEnlarged(false);
    setStatusHint(
      historical
        ? "Réviser une version historique avec Nora"
        : "Réviser un document avec Nora",
    );
    void fetchDocumentViewerViaD4({
      documentId: input.doc.document.id,
      titleHint: input.doc.document.title,
      revisionId: historical ? input.sourceRevisionId : null,
      versionSource: historical ? "exact" : "current",
      knownHeadRevisionId: head.id,
      seq,
      projectIdAtStart,
    });
    // F4 — ask Nora in the durable thread (choices appear as continueChoices, not under composer).
    if (historical) {
      void sendMessage(
        "Je veux repartir de la version historique sélectionnée — confirme la base.",
      );
    }
  }

  async function loadDocumentComparison() {
    if (!preparationId || !inspect || !compareLeftId || !compareRightId) return;
    setCompareError(null);
    setComparePayload(null);
    setCompareLeftMarkdown(null);
    setCompareRightMarkdown(null);
    try {
      const cmpRes = await fetch(
        `/api/preparations/${preparationId}/documents/${inspect.document.id}?left=${encodeURIComponent(compareLeftId)}&right=${encodeURIComponent(compareRightId)}`,
      );
      const cmp = (await cmpRes.json()) as DocumentComparePayload & {
        reason?: string;
        status?: string;
      };
      if (!cmpRes.ok || cmp.status !== "AVAILABLE") {
        setCompareError(
          cmp.reason ?? `Comparaison indisponible (${String(cmp.status ?? cmpRes.status)})`,
        );
        return;
      }
      setComparePayload(cmp);
      const [leftMd, rightMd] = await Promise.all([
        fetchRevisionMarkdown(preparationId, inspect.document.id, compareLeftId),
        fetchRevisionMarkdown(preparationId, inspect.document.id, compareRightId),
      ]);
      setCompareLeftMarkdown(leftMd?.contentMarkdown ?? null);
      setCompareRightMarkdown(rightMd?.contentMarkdown ?? null);
      setDocView("compare");
    } catch {
      setCompareError("Échec de chargement de la comparaison.");
    }
  }

  function applyUrlDocumentState(docs: Doc[], qSurface: Surface | null, qDocId: string | null) {
    if (qSurface) setSurface(qSurface);
    else setSurface("travail");

    if (qSurface === "document") {
      if (!qDocId) {
        // In-flight Ouvrir: do not clobber read state / pending deep-link before URL catches up.
        if (pendingDocumentOpenIdRef.current) return;
        setInspect(null);
        setDocMissing("");
        setDocView("library");
        setSelectedLibraryId(null);
        return;
      }
      if (pendingDocumentOpenIdRef.current === qDocId) {
        pendingDocumentOpenIdRef.current = null;
      }
      const match = docs.find((d) => d.document.id === qDocId);
      if (match) {
        setInspect(match);
        setDocMissing("");
        setSelectedLibraryId(match.document.id);
        const view = docViewRef.current;
        if (view === "library") {
          setDocView("read");
          void loadReadingRevision(match, match.latestRevision?.id ?? null);
          if (preparationId) void loadDocHistory(preparationId, match.document.id);
        }
      } else {
        setInspect(null);
        setDocMissing("Document introuvable ou non autorisé pour ce Pilote.");
        // Stay on read surface so the controlled missing state is visible (DOC-UAT / G4 B2).
        setDocView("read");
        setSelectedLibraryId(null);
        setReadingMarkdown(null);
        setReadingRevisionId(null);
        setReadingRevisionNumber(null);
      }
      return;
    }
    pendingDocumentOpenIdRef.current = null;
    setInspect(null);
    setDocMissing("");
  }

  function rememberPending(pending: ThreadPendingTurn | null) {
    if (typeof sessionStorage === "undefined") return;
    const key = pendingStorageKey(params.projectId);
    if (!pending) {
      sessionStorage.removeItem(key);
      setUnresolvedPending(null);
      return;
    }
    sessionStorage.setItem(key, JSON.stringify(pending));
    setUnresolvedPending(pending);
  }

  function readPending(): ThreadPendingTurn | null {
    if (typeof sessionStorage === "undefined") return null;
    try {
      const raw = sessionStorage.getItem(pendingStorageKey(params.projectId));
      if (!raw) return null;
      return JSON.parse(raw) as ThreadPendingTurn;
    } catch {
      return null;
    }
  }

  async function refreshDurablePilotage(opts?: { projectId?: string }) {
    const projectId = opts?.projectId ?? projectIdRef.current;
    const opened = openProjectionRead({
      currentGeneration: projectionReadGenRef.current,
      projectId,
    });
    projectionReadGenRef.current = opened.generation;
    const stillApplicable = () =>
      projectionReadApplies({
        request: opened.request,
        latestGeneration: projectionReadGenRef.current,
        currentProjectId: projectIdRef.current,
      });
    const markUnread = () => {
      if (!stillApplicable()) return;
      setActivityFreshness(
        activityAfterProjectRead({
          previous: projectActivityRef.current,
          incoming: undefined,
          httpOk: false,
          snapshotPresent: false,
        }).freshness,
      );
    };

    try {
      const projRes = await fetch(`/api/projects/${projectId}`);
      if (!stillApplicable()) return;
      if (projRes.ok) {
        const pj = (await projRes.json()) as {
          pilotage?: PilotageProjection | null;
          messages?: Msg[];
          documents?: Doc[];
          knowledge?: Knowledge | null;
          activity?: ActivitySnapshot | null;
        };
        if (!stillApplicable()) return;
        if (pj.pilotage) setPilotageProjection(pj.pilotage);
        if (Array.isArray(pj.messages)) setMessages(pj.messages);
        if (Array.isArray(pj.documents)) setDocuments(pj.documents);
        if (pj.knowledge !== undefined) setKnowledge(pj.knowledge ?? null);
        const hasActivity =
          Object.prototype.hasOwnProperty.call(pj, "activity") && pj.activity != null;
        const applied = activityAfterProjectRead({
          previous: projectActivityRef.current,
          incoming: hasActivity ? pj.activity : undefined,
          httpOk: true,
          snapshotPresent: hasActivity,
        });
        if (hasActivity) {
          projectActivityRef.current = applied.activity;
          setProjectActivity(applied.activity);
        }
        setActivityFreshness(applied.freshness);
        const cycle = pj.pilotage?.cycle;
        if (cycle?.status === "ACTIVE") {
          setPilotageStatus((prev) =>
            prev.includes("OPEN_CYCLE") || prev.includes("ACTIVE")
              ? prev
              : `cycle ${cycle.cycleType} ACTIVE (relecture durable)`,
          );
        }
        return;
      }
      markUnread();
      const only = await fetch(`/api/projects/${projectId}/pilotage`);
      if (!stillApplicable()) return;
      if (!only.ok) return;
      const pj = await only.json();
      if (!stillApplicable()) return;
      const pilotage = (pj.pilotage ?? pj) as PilotageProjection;
      setPilotageProjection(pilotage);
    } catch {
      markUnread();
    }
  }

  function applyClearFromResponse(
    noraStatus: string | undefined,
    effect: PilotageEffectView | undefined,
    opts?: { preserveUnresolvedMetierPending?: boolean },
  ) {
    if (
      shouldClearThreadPending({
        noraStatus,
        effectAttempted: effect?.attempted,
        effectStatus: effect?.status,
        preserveUnresolvedMetierPending: opts?.preserveUnresolvedMetierPending,
      })
    ) {
      rememberPending(null);
      messageTurnKeyRef.current = null;
      return true;
    }
    // Independent cognitive COMPLETE over pending A: drop only this turn key,
    // never the unresolved métier pending.
    if (opts?.preserveUnresolvedMetierPending) {
      messageTurnKeyRef.current = null;
      return true;
    }
    return false;
  }

  function applyCognitiveRecoveryFromDurable(input: {
    status: string;
    effect: PilotageEffectView | undefined;
    pending: ThreadPendingTurn;
    noraMode?: string;
    activityNotice?: string | null;
  }): boolean {
    const status = input.status.trim().toUpperCase();
    setStatus(`Nora ${String(input.noraMode ?? "durable")} · ${status}`);
    setPilotageStatus(formatPilotageEffect(input.effect, false));
    const pendingCleared = applyClearFromResponse(status, input.effect);
    if (pendingCleared && preparationId) {
      clearAcknowledgedImportedUploads(preparationId, input.pending.importedUploadIds ?? []);
      clearAcknowledgedReferencedSources(
        preparationId,
        (input.pending.referencedImportedSources ?? []).map((row) => row.sourceId),
      );
    }
    if (!pendingCleared) {
      // Métier UNKNOWN or non-terminal — keep pending; honest copy.
      if (input.effect?.attempted === true) {
        setStatus("Effet métier encore incertain — conserver la réconciliation.");
        setChoiceFrozen(true);
      } else if (status === "RUNNING" || status === "ACCEPTED") {
        setStatus("Tentative encore en cours côté serveur — réessayer plus tard.");
        setChoiceFrozen(true);
      }
      return false;
    }
    // Cognitive terminal without D7 — exit loop; never claim success; keep draft.
    if (status === "UNKNOWN" || status === "INTERRUPTED" || status === "FAILED") {
      setStatus(
        typeof input.activityNotice === "string" && input.activityNotice.trim()
          ? input.activityNotice
          : "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange.",
      );
      setNoraActivity("error");
      setChoiceFrozen(false);
      return true;
    }
    const decision = mayClearComposerDraftOnReconcile({
      pending: input.pending,
      currentDraftVersion: draftVersionRef.current,
    });
    if (
      decision.clear &&
      pilotId &&
      clearDraftAfterAck({
        pilotId,
        projectId: params.projectId,
        sentVersion: decision.sentVersion,
        currentVersion: draftVersionRef.current,
      })
    ) {
      setDraft("");
    }
    setChoiceFrozen(false);
    setNoraActivity("idle");
    return true;
  }

  async function refreshProjectThreadSnapshot(): Promise<Msg[]> {
    const projectId = projectIdRef.current;
    const opened = openProjectionRead({
      currentGeneration: projectionReadGenRef.current,
      projectId,
    });
    projectionReadGenRef.current = opened.generation;
    const still = () =>
      projectionReadApplies({
        request: opened.request,
        latestGeneration: projectionReadGenRef.current,
        currentProjectId: projectIdRef.current,
      });
    try {
      const proj = await fetch(`/api/projects/${projectId}`);
      if (!still() || !proj.ok) return [];
      const pj = await proj.json();
      if (!still()) return [];
      setDocuments(pj.documents ?? []);
      setKnowledge(pj.knowledge ?? null);
      if (pj.activity) {
        projectActivityRef.current = pj.activity;
        setProjectActivity(pj.activity);
        setActivityFreshness("ready");
      }
      const msgs = Array.isArray(pj.messages) ? (pj.messages as Msg[]) : [];
      if (msgs.length) setMessages(msgs);
      return msgs;
    } catch {
      return [];
    }
  }

  async function tryClearOrphanPendingFromThread(
    pending: ThreadPendingTurn,
    msgs: Msg[],
  ): Promise<boolean> {
    const recovered = recoverOrphanPendingFromMessages({
      pendingContent: pending.content,
      clientTurnKey: pending.clientTurnKey,
      messages: msgs,
    });
    if (!recovered.clear) return false;
    applyCognitiveRecoveryFromDurable({
      status: recovered.noraStatus,
      effect: undefined,
      pending,
      noraMode: "thread-orphan-recovery",
    });
    await revalidateOwnedProjections();
    return true;
  }

  async function reconcilePending(pending: ThreadPendingTurn) {
    setBusy(true);
    setChoiceFrozen(true);
    setNoraActivity("preparing");
    setStatus("Vérification de l'état serveur…");
    try {
      // 1) Durable D7 by business command key — métier authority when present.
      const res = await fetch(
        `/api/projects/${params.projectId}/pilotage/commands/by-key/${encodeURIComponent(pending.clientCommandKey)}`,
      );
      if (!res.ok && res.status !== 404) {
        const denied = await res.json().catch(() => ({})) as { errorCategory?: string };
        const gate = classifyTurnLookup({
          httpStatus: res.status,
          errorCategory: denied.errorCategory,
        });
        if (gate.kind === "reconnect") {
          setStatus(SESSION_RECONNECT_STATUS);
        } else if (gate.kind === "denied") {
          setStatus("Accès refusé. La tentative n'est ni relue ni renvoyée.");
        } else {
          setStatus(
            "Vérification impossible pour le moment. Aucun nouvel envoi. Vous pouvez réessayer « Vérifier et reprendre ».",
          );
        }
        setChoiceFrozen(true);
        setNoraActivity("idle");
        return;
      }
      if (res.ok) {
        const cmd = await res.json();
        setPilotageStatus(
          formatPilotageEffect(
            {
              attempted: true,
              status: cmd.status,
              reasonCode: cmd.reasonCode,
              reason: cmd.reason,
              operation: cmd.effects?.[0]?.effectKind ?? "commande",
              decisionId: cmd.decisionId,
              clientCommandKey: pending.clientCommandKey,
            },
            Boolean(cmd.decisionId) &&
              (cmd.status === "APPLIED" || cmd.status === "ALREADY_APPLIED"),
          ),
        );
        // CR-02: UNKNOWN métier stays pending; Nora status is irrelevant here.
        if (cmd.status && String(cmd.status).toUpperCase() !== "UNKNOWN") {
          rememberPending(null);
          messageTurnKeyRef.current = null;
          setChoiceFrozen(false);
          setNoraActivity("idle");
        } else {
          setStatus("Effet métier encore incertain — réconciliation métier conservée.");
          setChoiceFrozen(true);
          setNoraActivity("error");
        }
        await revalidateOwnedProjections();
        return;
      }

      if (!preparationId) {
        setStatus("Préparation indisponible — recharger la page puis réessayer.");
        setNoraActivity("error");
        return;
      }

      // 2) R05 — READ durable D3 turn by clientTurnKey (no Nora, no POST).
      // A bare D7 404 is not proof of cognitive terminality by itself.
      const lookup = await fetch(
        `/api/preparations/${preparationId}/turns/by-key/${encodeURIComponent(pending.clientTurnKey)}`,
      );
      if (!lookup.ok) {
        const denied = await lookup.json().catch(() => ({})) as { errorCategory?: string };
        const gate = classifyTurnLookup({
          httpStatus: lookup.status,
          errorCategory: denied.errorCategory,
        });
        if (gate.kind !== "absent") {
          if (gate.kind === "reconnect") setStatus(SESSION_RECONNECT_STATUS);
          else if (gate.kind === "denied") {
            setStatus("Accès refusé. La tentative n'est ni relue ni renvoyée.");
          } else {
            setStatus(
              "Le tour n'a pas pu être relu. Ce n'est pas une absence confirmée. Aucun nouvel envoi.",
            );
          }
          setChoiceFrozen(true);
          setNoraActivity("idle");
          return;
        }
      }
      if (lookup.ok) {
        const body = (await lookup.json()) as {
          status?: string;
          pilotageEffect?: PilotageEffectView | null;
          noraMode?: string;
        };
        const status = String(body.status ?? "");
        const effect = (body.pilotageEffect ?? undefined) as PilotageEffectView | undefined;
        const cleared = applyCognitiveRecoveryFromDurable({
          status,
          effect,
          pending,
          noraMode: body.noraMode,
        });
        await refreshProjectThreadSnapshot();
        await revalidateOwnedProjections();
        if (!status) {
          setStatus("La lecture du tour est incomplète. Aucun nouvel envoi.");
          setChoiceFrozen(true);
          setNoraActivity("idle");
          return;
        }
        if (cleared || status.toUpperCase() === "RUNNING" || status.toUpperCase() === "ACCEPTED") {
          if (status.toUpperCase() === "RUNNING" || status.toUpperCase() === "ACCEPTED") {
            setNoraActivity("preparing");
          }
          return;
        }
        return;
      }

      // 2b) Orphan pending key: recover from durable thread before POST replay.
      const snapshot = await refreshProjectThreadSnapshot();
      if (await tryClearOrphanPendingFromThread(pending, snapshot)) {
        return;
      }

      // 3) Turn not found or lookup failed — idempotent POST replay (same clientTurnKey).
      // Terminal replay never invokes OpenAI; used for ACK/hydration gaps only.
      const replayBody = pendingReplayBody(pending);
      if (!replayBody) {
        setChoiceFrozen(true);
        setNoraActivity("error");
        setStatus(
          "Le payload documentaire de cette tentative n'est plus récupérable. Aucun rejeu texte seul n'a été fait. Conservez ou renvoyez explicitement les pièces.",
        );
        return;
      }
      setPilotageStatus(
        `Tour introuvable ou non terminal — reprise idempotente de la même clé (${pending.clientTurnKey.slice(0, 18)}…)`,
      );
      const retry = await fetch(`/api/preparations/${preparationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(replayBody),
      });
      const j = (await retry.json().catch(() => ({}))) as Record<string, unknown>;
      if (retry.ok) {
        setMessages((j.messages as Msg[]) ?? []);
        const effect = j.pilotageEffect as PilotageEffectView | undefined;
        const tp = withBilanEffect(withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation), j.realizationBilan);
        if (tp) upsertTurnProjection(tp);
        applyCognitiveRecoveryFromDurable({
          status: String(j.status ?? ""),
          effect,
          pending,
          noraMode: String(j.noraMode ?? ""),
        });
        await refreshProjectThreadSnapshot();
        await revalidateOwnedProjections();
      } else {
        const cat = String(j.errorCategory ?? "");
        if (retry.status === 409 && cat.toUpperCase() === "TURN_IN_PROGRESS") {
          const again = await refreshProjectThreadSnapshot();
          if (await tryClearOrphanPendingFromThread(pending, again)) {
            return;
          }
          setChoiceFrozen(true);
          setNoraActivity("preparing");
          setStatus(
            "Un tour est déjà en cours côté serveur pour cette conversation — attendre la fin puis réessayer « Vérifier et reprendre ». Aucune nouvelle clé locale n'a été créée.",
          );
          return;
        }
        setChoiceFrozen(true);
        setNoraActivity("error");
        setStatus(String(j.error ?? j.errorCategory ?? "réconciliation impossible"));
      }
    } catch {
      setChoiceFrozen(true);
      setNoraActivity("idle");
      setStatus(
        "Vérification interrompue par le réseau. Le tour n'est pas déclaré absent. Aucun nouvel envoi.",
      );
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    setProjectLoadState("loading");
    projectActivityRef.current = null;
    setProjectActivity(null);
    setActivityFreshness("loading");
    setUnavailableKind(null);
    setProjectName(null);
    setStatusHint("Chargement…");
    pendingSurfaceRef.current = null;
    setProjectSpaceInfo({
      projectId: params.projectId,
      projectName: null,
      subtitle: null,
      available: false,
      blockNavigation: false,
    });

    async function load() {
      try {
      const res = await fetch(`/api/projects/${params.projectId}`);
      if (cancelled) return;
      if (res.status === 401) {
        // C3 — session invalid: purge tab drafts; do not restore under wrong identity.
        purgeAllComposerDraftsInTab();
        setPilotId(null);
        setUnavailableKind("unauthorized");
        setDraft("");
        setChoiceFrozen(false);
        setStatusHint("");
        setProjectSpaceInfo({
          projectId: params.projectId,
          projectName: null,
          subtitle: null,
          available: false,
          blockNavigation: true,
        });
        setProjectLoadState("ready");
        return;
      }
      if (res.status === 404) {
        setUnavailableKind("not_found");
        setActivityFreshness("unavailable");
        setStatusHint("");
        setProjectSpaceInfo({
          projectId: params.projectId,
          projectName: null,
          subtitle: null,
          available: false,
          blockNavigation: true,
        });
        setProjectLoadState("ready");
        return;
      }
      if (!res.ok) {
        setUnavailableKind("temporary");
        setActivityFreshness("unavailable");
        setStatusHint("");
        setProjectSpaceInfo({
          projectId: params.projectId,
          projectName: null,
          subtitle: null,
          available: false,
          blockNavigation: true,
        });
        setProjectLoadState("ready");
        return;
      }
      const j = await res.json();
      if (cancelled) return;
      const docs = (j.documents ?? []) as Doc[];
      const name = String(j.project?.name ?? "").trim() || null;
      // C3 — draft ownership follows authenticated session pilot, not project owner alone.
      const sessionPilotId =
        typeof j.session?.pilotId === "string" && j.session.pilotId.trim()
          ? String(j.session.pilotId)
          : null;
      setPilotId(sessionPilotId);
      setTurnProjections(
        ((j.turnProjections ?? []) as unknown[])
          .map((raw) => parseTurnProjection(raw))
          .filter((p): p is TurnProjection => p !== null),
      );
      setMessages(j.messages ?? []);
      setDocuments(docs);
      let restoredCurrentDraft = false;
      if (sessionPilotId) {
        const record = readComposerDraft({
          pilotId: sessionPilotId,
          projectId: params.projectId,
        });
        if (record && record.pilotId === sessionPilotId) {
          setDraft(record.text ?? "");
          draftVersionRef.current = record.version;
          restoredCurrentDraft = Boolean(record.text?.trim());
        } else {
          setDraft("");
          draftVersionRef.current = 0;
        }
      } else {
        setDraft("");
        draftVersionRef.current = 0;
      }
      // P1-B: unresolved pending ⇒ keep choice groups frozen until reconcile.
      const pendingOnLoad = readPending();
      if (pendingOnLoad) {
        setUnresolvedPending(pendingOnLoad);
        setChoiceFrozen(true);
      }
      setKnowledge(j.knowledge ?? null);
      setPilotageProjection((j.pilotage as PilotageProjection) ?? null);
      setInitialQualification((j.initialQualification as InitialQualificationProjection) ?? null);
      const loadedActivity = j.activity ?? null;
      projectActivityRef.current = loadedActivity;
      setProjectActivity(loadedActivity);
      setActivityFreshness(loadedActivity ? "ready" : "unavailable");
      const nextPrepId = j.preparation?.id ?? null;
      setPreparationId(nextPrepId);
      preparationIdRef.current = nextPrepId;
      setProjectName(name);
      setStatusHint(name ? `Projet · ${name}` : "Projet");
      // Restore Documents→Travail focus after reload (identities only; revalidate via D4 on use).
      // P0-C — if a pending candidate pointer exists, reload exact markdown from server (no auto-conserve).
      if (nextPrepId) {
        const restored = readPersistedDocumentFocus(params.projectId, nextPrepId);
        if (restored) {
          const stillOwned = (docs as Doc[]).some(
            (d) => d.document.id === restored.documentId,
          );
          if (stillOwned) {
            setDocumentFocus(restored);
            documentFocusRef.current = restored;
            if (restored.pendingCandidateId) {
              const restoreSeq = ++viewerRequestSeqRef.current;
              const projectIdAtRestore = params.projectId;
              void (async () => {
                try {
                  const q = restored.pendingCandidateContentSha256
                    ? `?expectedSha=${encodeURIComponent(restored.pendingCandidateContentSha256)}`
                    : "";
                  const cres = await fetch(
                    `/api/preparations/${nextPrepId}/document-candidates/${encodeURIComponent(restored.pendingCandidateId!)}${q}`,
                  );
                  const cj = (await cres.json()) as {
                    status?: string;
                    reason?: string;
                    candidate?: {
                      contentMarkdown?: string;
                      contentSha256?: string;
                      title?: string;
                      documentId?: string;
                      sourceRevisionId?: string;
                      observedHeadRevisionId?: string;
                    };
                  };
                  if (!cres.ok || cj.status !== "PENDING" || !cj.candidate?.contentMarkdown) {
                    // An older error must not clear a newer proposal or its status.
                    if (
                      !pendingCandidateRestoreOwnsContext({
                        projectIdAtStart: projectIdAtRestore,
                        projectIdNow: projectIdRef.current,
                        documentId: restored.documentId,
                        candidateId: restored.pendingCandidateId!,
                        focusDocumentId: documentFocusRef.current?.documentId ?? null,
                        focusCandidateId: documentFocusRef.current?.pendingCandidateId,
                        requestSeqAtStart: restoreSeq,
                        requestSeqNow: viewerRequestSeqRef.current,
                      })
                    ) {
                      return;
                    }
                    setPendingProposal((prev) =>
                      !prev || prev.candidateId === restored.pendingCandidateId ? null : prev,
                    );
                    const curFocus = documentFocusRef.current;
                    if (
                      curFocus &&
                      curFocus.pendingCandidateId === restored.pendingCandidateId
                    ) {
                      applyDocumentFocus({
                        documentId: curFocus.documentId,
                        sourceRevisionId: curFocus.sourceRevisionId,
                        sourceRevisionNumber: curFocus.sourceRevisionNumber,
                        observedHeadRevisionId: curFocus.observedHeadRevisionId,
                        observedHeadRevisionNumber: curFocus.observedHeadRevisionNumber,
                        confirmedHistoricalSource: curFocus.confirmedHistoricalSource,
                        historicalConfirmation: curFocus.historicalConfirmation,
                        historicalAuthorizationId: curFocus.historicalAuthorizationId,
                        pendingCandidateId: undefined,
                        pendingCandidateContentSha256: undefined,
                        conserveProposal: false,
                      });
                    }
                    if (cj.reason === "CANDIDATE_HEAD_MOVED" || cj.reason?.includes("HEAD")) {
                      setStatusHint("La version courante a changé — requalification nécessaire.");
                    }
                    return;
                  }
                  const headNum = restored.observedHeadRevisionNumber ?? null;
                  const md = cj.candidate.contentMarkdown ?? null;
                  const stillCurrent = pendingCandidateRestoreIsCurrent({
                    projectIdAtStart: projectIdAtRestore,
                    projectIdNow: projectIdRef.current,
                    documentId: restored.documentId,
                    candidateId: restored.pendingCandidateId!,
                    focusDocumentId: documentFocusRef.current?.documentId ?? null,
                    focusCandidateId: documentFocusRef.current?.pendingCandidateId,
                    requestSeqAtStart: restoreSeq,
                    requestSeqNow: viewerRequestSeqRef.current,
                    candidateDocumentId: cj.candidate.documentId ?? null,
                    candidateMarkdown: md,
                  });
                  if (!stillCurrent) return;
                  setPendingProposal({
                    candidateId: restored.pendingCandidateId!,
                    contentSha256: cj.candidate.contentSha256 ?? restored.pendingCandidateContentSha256 ?? "",
                    documentId: restored.documentId,
                    title: cj.candidate.title ?? "Document",
                    contentMarkdown: md,
                    sourceRevisionId: restored.sourceRevisionId,
                    revisionNumberHint: headNum != null ? headNum + 1 : null,
                  });
                  setStatusHint("Examiner une proposition de Nora");
                  viewerOpenRef.current = true;
                  commitViewer({
                    kind: "document",
                    documentId: restored.documentId,
                    title: cj.candidate.title ?? "Document",
                    revisionId: null,
                    revisionNumber: null,
                    proposalCandidateId: restored.pendingCandidateId,
                    knownHeadRevisionId: restored.observedHeadRevisionId,
                    baseRevisionNumber: restored.sourceRevisionNumber ?? null,
                    markdown: typeof md === "string" && md.length > 0 ? md : null,
                    available: typeof md === "string" && md.length > 0,
                    unavailableReason:
                      typeof md === "string" && md.length > 0
                        ? undefined
                        : "Proposition indisponible — l'ancienne version n'est pas affichée à sa place.",
                  });
                  // Re-bind focus with server hash; never set conserveProposal.
                  applyDocumentFocus({
                    ...restored,
                    pendingCandidateContentSha256: cj.candidate.contentSha256,
                    conserveProposal: false,
                  });
                } catch {
                  if (
                    !pendingCandidateRestoreOwnsContext({
                      projectIdAtStart: projectIdAtRestore,
                      projectIdNow: projectIdRef.current,
                      documentId: restored.documentId,
                      candidateId: restored.pendingCandidateId!,
                      focusDocumentId: documentFocusRef.current?.documentId ?? null,
                      focusCandidateId: documentFocusRef.current?.pendingCandidateId,
                      requestSeqAtStart: restoreSeq,
                      requestSeqNow: viewerRequestSeqRef.current,
                    })
                  ) {
                    return;
                  }
                  setPendingProposal((prev) =>
                    !prev || prev.candidateId === restored.pendingCandidateId ? null : prev,
                  );
                }
              })();
            }
          } else {
            applyDocumentFocus(null);
          }
        }
      } else {
        applyDocumentFocus(null);
      }
      setUnavailableKind(null);
      setProjectSpaceInfo({
        projectId: params.projectId,
        projectName: name,
        subtitle: null,
        available: Boolean(name),
        blockNavigation: false,
      });

      // Read *current* URL — never stale searchParams from effect closure (race with rail nav).
      // Rail Links and chrome selectSurface share one project-scoped intent so load() cannot
      // replace a more recent user surface (e.g. pilotage) with default travail.
      const live =
        typeof window !== "undefined"
          ? new URL(window.location.href).searchParams
          : searchParams;
      const rawSurface = live.get("surface");
      const qSurface = parseSurface(rawSurface);
      const qDocId = live.get("documentId");
      const pendingSurface =
        pendingSurfaceRef.current ?? peekProjectSurfaceNavIntent(params.projectId);
      const decision = resolveProjectLoadSurface({
        rawSurface,
        pendingIntent: pendingSurface,
      });
      applyUrlDocumentState(docs, decision.effectiveSurface as Surface, qDocId);
      if (decision.shouldNormalizeUrl) {
        const target = decision.effectiveSurface as Surface;
        // Prefer live window URL + pending open so concurrent load() cannot strip documentId.
        const liveDocId =
          typeof window !== "undefined"
            ? new URL(window.location.href).searchParams.get("documentId")
            : qDocId;
        const docIdForUrl =
          target === "document"
            ? liveDocId ?? qDocId ?? pendingDocumentOpenIdRef.current
            : null;
        syncSurfaceUrl(target, docIdForUrl, "replace");
      }
      if (qSurface && pendingSurface && qSurface === pendingSurface) {
        pendingSurfaceRef.current = null;
        clearProjectSurfaceNavIntent(params.projectId, qSurface);
      }

      await refreshDurablePilotage();
      if (cancelled) return;
      const pending = readPending();
      if (pending) {
        setUnresolvedPending(pending);
        const pendingPrepId = (j.preparation?.id as string | undefined) ?? null;
        if (pending.payloadCaptured === true && pendingPrepId) {
          restorePendingComposerPayload(pendingPrepId, pending);
          if (!restoredCurrentDraft) setDraft(pending.content);
          window.dispatchEvent(new Event("sfia-restore-composer-payload"));
          window.dispatchEvent(new Event("sfia-reference-imported-source"));
        }
        messageTurnKeyRef.current = {
          content:
            pending.turnIdentity ||
            composerTurnIdentity({
              text: pending.content,
              uploadIds: pending.importedUploadIds ?? [],
              references: (pending.referencedImportedSources ?? []).map((row) => ({
                sourceId: row.sourceId,
                contentSha256: row.expectedSha256,
              })),
            }),
          key: pending.clientTurnKey,
        };
        setPilotageStatus("Reprise en attente · tentative conservée");
        // R05 — silent READ hydrate: clear stale cognitive pending from durable D3 truth.
        const prepId = (j.preparation?.id as string | undefined) ?? null;
        if (prepId) {
          try {
            const look = await fetch(
              `/api/preparations/${prepId}/turns/by-key/${encodeURIComponent(pending.clientTurnKey)}`,
            );
            if (look.ok) {
              const body = (await look.json()) as {
                status?: string;
                pilotageEffect?: PilotageEffectView | null;
              };
              if (
                shouldClearThreadPending({
                  noraStatus: body.status,
                  effectAttempted: body.pilotageEffect?.attempted,
                  effectStatus: body.pilotageEffect?.status,
                })
              ) {
                rememberPending(null);
                messageTurnKeyRef.current = null;
                setChoiceFrozen(false);
                setStatus(
                  "Réponse Nora non aboutie (état durable) — vous pouvez formuler une nouvelle demande.",
                );
                setPilotageStatus("");
              }
            }
          } catch {
            /* keep pending — network hydrate is best-effort */
          }
        }
      }

      // G2 — silent COMMAND recovery (not GET): resume interrupted mission continuation
      // without requiring the Pilot to reformulate the original intention.
      try {
        const resumeRes = await fetch(
          `/api/projects/${params.projectId}/mission-continuation/resume`,
          { method: "POST" },
        );
        if (resumeRes.ok) {
          const resume = (await resumeRes.json()) as {
            recovered?: boolean;
            documentSave?: { documentId?: string; status?: string } | null;
          };
          if (resume.recovered) {
            const readGen = projectionReadGenRef.current;
            const refreshed = await fetch(`/api/projects/${params.projectId}`);
            if (refreshed.ok) {
              const rj = await refreshed.json();
              if (cancelled || projectIdRef.current !== params.projectId) return;
              if (projectionReadGenRef.current === readGen) {
                setMessages(rj.messages ?? []);
                setDocuments(rj.documents ?? []);
                setKnowledge(rj.knowledge ?? null);
                if (rj.activity) {
                  projectActivityRef.current = rj.activity;
                  setProjectActivity(rj.activity);
                  setActivityFreshness("ready");
                }
              }
              if (resume.documentSave?.documentId) {
                setStatusHint("Fil durable · reprise de mission documentée");
              }
            }
            await refreshJournalContinuity(params.projectId);
          }
        }
      } catch {
        /* non-blocking */
      }

      // Mark ready only after surface sync from this load has been applied.
      if (!cancelled) setProjectLoadState("ready");
      } catch {
        if (cancelled || projectIdRef.current !== params.projectId) return;
        setActivityFreshness("unavailable");
        setJournalContinuity("unavailable");
        setUnavailableKind("temporary");
        setProjectLoadState("ready");
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.projectId, router, loadEpoch]);

  const missingQualificationAttemptsRef = useRef(0);
  const initialQualificationRef = useRef(initialQualification);
  initialQualificationRef.current = initialQualification;
  useEffect(() => {
    missingQualificationAttemptsRef.current = 0;
  }, [params.projectId]);

  useEffect(() => {
    // E07-COR-01/02/05 — reconcile via POST; also when op missing after create (bounded).
    const status = initialQualification?.status;
    const needsReconcile =
      !initialQualification ||
      status === "PENDING" ||
      status === "RUNNING" ||
      status === "UNKNOWN";
    if (!needsReconcile) return;
    let cancelled = false;
    let intervalId = 0;
    const tick = async () => {
      const current = initialQualificationRef.current;
      if (
        !current &&
        missingQualificationAttemptsRef.current >= 8
      ) {
        window.clearInterval(intervalId);
        return;
      }
      if (!current) {
        missingQualificationAttemptsRef.current += 1;
      }
      const recon = await fetch(
        `/api/projects/${params.projectId}/initial-qualification/reconcile`,
        { method: "POST" },
      );
      if (cancelled) return;
      if (recon.ok) {
        const body = (await recon.json()) as {
          initialQualification?: InitialQualificationProjection | null;
        };
        if (body.initialQualification) {
          missingQualificationAttemptsRef.current = 0;
          setInitialQualification(body.initialQualification);
        }
      }
      const readGen = projectionReadGenRef.current;
      const res = await fetch(`/api/projects/${params.projectId}`);
      if (!res.ok || cancelled || projectIdRef.current !== params.projectId) return;
      const j = await res.json();
      if (projectionReadGenRef.current !== readGen) return;
      setPilotageProjection((j.pilotage as PilotageProjection) ?? null);
      if (j.initialQualification) {
        missingQualificationAttemptsRef.current = 0;
        setInitialQualification(j.initialQualification as InitialQualificationProjection);
      }
      setMessages((j.messages ?? []) as Msg[]);
      if (j.activity) {
        projectActivityRef.current = j.activity;
        setProjectActivity(j.activity);
        setActivityFreshness("ready");
      }
      const qStatus = String(
        (j.initialQualification as InitialQualificationProjection | null)?.status ?? "",
      );
      if (qStatus === "PROPOSED" || qStatus === "CLARIFICATION" || qStatus === "FAILED") {
        await refreshJournalContinuity(params.projectId);
      }
    };
    intervalId = window.setInterval(() => void tick(), 2000);
    void tick();
    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [params.projectId, initialQualification?.status, initialQualification?.operationId]);

  // B2 — keep surface/document in sync with URL on Back/Forward without one-shot lock.
  // Rail <Link> navigation converges here (not selectSurface). Own durable GET revalidation
  // + generation bump so concurrent/stale project GETs cannot clobber a newer surface.
  useEffect(() => {
    surfaceNavGenRef.current += 1;
    const projectIdAtNav = params.projectId;
    const qSurface = parseSurface(searchParams.get("surface"));
    const qDocId = searchParams.get("documentId");
    const qMessage = searchParams.get("message");
    if (qSurface === "travail" && qMessage) {
      setFocusMessageId(qMessage);
    } else if (qSurface && qSurface !== "travail") {
      setFocusMessageId(null);
    } else if (qSurface === "travail" && !qMessage) {
      setFocusMessageId(null);
    }
    applyUrlDocumentState(documentsRef.current, qSurface, qDocId);
    if (qSurface && pendingSurfaceRef.current === qSurface) {
      pendingSurfaceRef.current = null;
    }
    if (qSurface && peekProjectSurfaceNavIntent(params.projectId) === qSurface) {
      clearProjectSurfaceNavIntent(params.projectId, qSurface);
    }
    void refreshDurablePilotage({ projectId: projectIdAtNav }).catch(() => {
      /* best-effort — URL surface sync must stay non-blocking */
    });
    if (qSurface === "journal") {
      void refreshJournalContinuity(projectIdAtNav);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  async function reconcileRevisionByCorrelation(
    preparationIdValue: string,
    documentId: string,
    correlationKey: string,
  ): Promise<{ found: boolean; status?: string; revisionId?: string }> {
    try {
      const res = await fetch(
        `/api/preparations/${preparationIdValue}/documents/${documentId}`,
      );
      if (!res.ok) return { found: false };
      const j = (await res.json()) as {
        revisions?: Array<{ id: string; status: string; correlationKey?: string | null }>;
      };
      const hit = (j.revisions ?? []).find((r) => r.correlationKey === correlationKey);
      if (!hit) return { found: false };
      return { found: true, status: hit.status, revisionId: hit.id };
    } catch {
      return { found: false };
    }
  }

  async function saveRevision() {
    if (!preparationId || !inspect) return;
    const baseId =
      reviseBaseIdRef.current ?? inspect.latestRevision?.id ?? null;
    if (!baseId) {
      setDocUi("FAILED");
      setReviseMessage("Base de révision absente.");
      return;
    }
    if (!reviseCorrelationRef.current) {
      reviseCorrelationRef.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? `rev-${crypto.randomUUID()}`
          : `rev-${Date.now()}`;
    }
    reviseBaseIdRef.current = baseId;
    const correlationKey = reviseCorrelationRef.current;
    const draftSnapshot = reviseDraftRef.current || reviseDraft;
    setDocUi("SAVING");
    setReviseMessage("");
    try {
      const res = await fetch(
        `/api/preparations/${preparationId}/documents/${inspect.document.id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "revise",
            baseRevisionId: baseId,
            contentMarkdown: draftSnapshot,
            correlationKey,
          }),
        },
      );
      const j = (await res.json().catch(() => ({}))) as {
        status?: string;
        reason?: string;
        error?: string;
        errorCategory?: string;
        revisionId?: string;
      };

      // Prefer authoritative result.status over HTTP alone.
      const resultStatus = String(j.status ?? "").toUpperCase();

      if (res.status === 409 || resultStatus === "CONFLICT") {
        setDocUi("CONFLICT");
        setReviseMessage(
          `${j.reason ?? "BASE_STALE"} — nouvelle base présentée ; brouillon conservé. Rebasage explicite requis.`,
        );
        // Refresh inspect (new base) but DO NOT overwrite reviseDraft.
        const docReadGen = projectionReadGenRef.current;
        const proj = await fetch(`/api/projects/${params.projectId}`);
        if (proj.ok) {
          const pj = await proj.json();
          const docs = (pj.documents ?? []) as Doc[];
          setDocuments(docs);
          if (
            pj.activity &&
            docReadGen === projectionReadGenRef.current &&
            projectIdRef.current === params.projectId
          ) {
            projectActivityRef.current = pj.activity;
            setProjectActivity(pj.activity);
            setActivityFreshness("ready");
          }
          const fresh = docs.find((d) => d.document.id === inspect.document.id);
          if (fresh) {
            setInspect(fresh);
            // Keep draft; update base pointer only when pilot accepts rebase.
          }
        }
        return;
      }

      if (resultStatus === "AVAILABLE") {
        const docReadGen = projectionReadGenRef.current;
        const proj = await fetch(`/api/projects/${params.projectId}`);
        if (proj.ok) {
          const pj = await proj.json();
          const docs = (pj.documents ?? []) as Doc[];
          setDocuments(docs);
          if (
            pj.activity &&
            docReadGen === projectionReadGenRef.current &&
            projectIdRef.current === params.projectId
          ) {
            projectActivityRef.current = pj.activity;
            setProjectActivity(pj.activity);
            setActivityFreshness("ready");
          }
          const fresh = docs.find((d) => d.document.id === inspect.document.id);
          if (fresh) {
            setInspect(fresh);
            setReviseDraft(fresh.latestRevision?.contentMarkdown ?? draftSnapshot);
            reviseBaseIdRef.current = fresh.latestRevision?.id ?? null;
          }
        }
        reviseCorrelationRef.current = null;
        setDocUi("READING");
        setReviseMessage("Révision enregistrée (AVAILABLE).");
        return;
      }

      if (resultStatus === "UNKNOWN" || resultStatus === "SAVING" || !res.ok) {
        // ACK / intermediate — reconcile by correlationKey before any new intention.
        const recon = await reconcileRevisionByCorrelation(
          preparationId,
          inspect.document.id,
          correlationKey,
        );
        if (recon.found && recon.status === "AVAILABLE") {
          const docReadGen = projectionReadGenRef.current;
          const proj = await fetch(`/api/projects/${params.projectId}`);
          if (proj.ok) {
            const pj = await proj.json();
            const docs = (pj.documents ?? []) as Doc[];
            setDocuments(docs);
            if (
              pj.activity &&
              docReadGen === projectionReadGenRef.current &&
              projectIdRef.current === params.projectId
            ) {
              projectActivityRef.current = pj.activity;
              setProjectActivity(pj.activity);
              setActivityFreshness("ready");
            }
            const fresh = docs.find((d) => d.document.id === inspect.document.id);
            if (fresh) {
              setInspect(fresh);
              setReviseDraft(fresh.latestRevision?.contentMarkdown ?? draftSnapshot);
              reviseBaseIdRef.current = fresh.latestRevision?.id ?? null;
            }
          }
          reviseCorrelationRef.current = null;
          setDocUi("READING");
          setReviseMessage("Révision confirmée après relecture (AVAILABLE).");
          return;
        }
        setDocUi(res.status === 401 ? "FAILED" : "UNKNOWN");
        setReviseMessage(
          recon.found
            ? `État serveur ${recon.status} — brouillon et correlationKey conservés.`
            : `ACK perdu / ${j.error ?? j.errorCategory ?? (resultStatus || `HTTP ${res.status}`)} — relecture sans match ; même clé pour retry.`,
        );
        return;
      }

      if (resultStatus === "FAILED") {
        setDocUi("FAILED");
        setReviseMessage(String(j.reason ?? j.error ?? "FAILED"));
        return;
      }

      setDocUi("UNKNOWN");
      setReviseMessage("Réponse non classée — aucune réussite affichée sans AVAILABLE.");
    } catch {
      const recon = preparationId
        ? await reconcileRevisionByCorrelation(
            preparationId,
            inspect.document.id,
            correlationKey,
          )
        : { found: false as const };
      if (recon.found && recon.status === "AVAILABLE") {
        reviseCorrelationRef.current = null;
        setDocUi("READING");
        setReviseMessage("Révision confirmée après relecture réseau (AVAILABLE).");
        return;
      }
      setDocUi("UNKNOWN");
      setReviseMessage(
        "ACK perdu (réseau) — brouillon, base et correlationKey conservés ; pas de double mutation automatique.",
      );
    }
  }

  function acceptConflictRebase() {
    if (!inspect?.latestRevision) return;
    reviseBaseIdRef.current = inspect.latestRevision.id;
    reviseCorrelationRef.current = null; // new intention after explicit rebase
    setDocUi("EDITING");
    setReviseMessage("Base mise à jour — nouvelle intention (nouvelle correlationKey au prochain enregistrement).");
  }

  function sendChoice(choice: TurnChoice, _messageId: string) {
    // D — bind conserve flag on focus so server can skip cognitive regen.
    if (
      choice.transmitText ===
        "Conserver comme nouvelle version la proposition documentaire préparée." &&
      documentFocusRef.current?.pendingCandidateId
    ) {
      applyDocumentFocus({
        ...documentFocusRef.current,
        conserveProposal: true,
      });
    }
    void sendMessage(choice.transmitText, {
      fromChoice: true,
      forceNewCognitiveWork: choice.forceNewCognitiveWork === true,
      cognitiveWorkId: choice.cognitiveWorkId ?? null,
    });
  }

  function withBilanEffect(tp: TurnProjection | null, raw: unknown): TurnProjection | null {
    if (!tp || !raw || typeof raw !== "object") return tp;
    const value = raw as { notice?: unknown; label?: unknown; attemptId?: unknown; result?: unknown };
    if (value.notice !== "projection" || typeof value.label !== "string" || !value.label.trim()) return tp;
    if (typeof value.attemptId !== "string" || !value.attemptId.trim()) return tp;
    return {
      ...tp,
      bilanEffect: {
        label: value.label.trim(),
        attemptId: value.attemptId,
        result: typeof value.result === "string" ? value.result : "",
      },
    };
  }

  function withContractPreparation(tp: TurnProjection | null, raw: unknown): TurnProjection | null {
    if (!tp || !raw || typeof raw !== "object") return tp;
    const value = raw as {
      recorded?: unknown;
      contractId?: unknown;
      version?: unknown;
      status?: unknown;
      reason?: unknown;
    };
    if (typeof value.recorded !== "boolean") return tp;
    return {
      ...tp,
      contractPreparation: {
        recorded: value.recorded,
        contractId: typeof value.contractId === "string" ? value.contractId : null,
        version: typeof value.version === "number" ? value.version : null,
        status: typeof value.status === "string" ? value.status : null,
        reason: typeof value.reason === "string" ? value.reason : null,
      },
    };
  }

  function upsertTurnProjection(tp: TurnProjection) {
    const focus = documentFocusRef.current;
    const relabeled: TurnProjection = {
      ...tp,
      choices: (tp.choices ?? []).map((c) => {
        if (c.transmitText === "DOC_CONFIRM_HISTORICAL_SOURCE" && focus?.sourceRevisionNumber != null) {
          return { ...c, label: `Repartir de la v${focus.sourceRevisionNumber}` };
        }
        if (
          c.transmitText === "DOC_USE_CURRENT_HEAD" &&
          focus?.observedHeadRevisionNumber != null
        ) {
          return {
            ...c,
            label: `Partir de la v${focus.observedHeadRevisionNumber} courante`,
          };
        }
        return c;
      }),
    };
    setTurnProjections((prev) => {
      const id = relabeled.messageId;
      if (!id) return [...prev, relabeled];
      const idx = prev.findIndex((p) => p.messageId === id);
      if (idx < 0) return [...prev, relabeled];
      const next = [...prev];
      next[idx] = relabeled;
      return next;
    });
  }

  async function sendMessage(
    overrideText?: string,
    opts?: {
      fromChoice?: boolean;
      forceNewCognitiveWork?: boolean;
      cognitiveWorkId?: string | null;
    },
  ): Promise<ComposerAdmissionResult> {
    // C24 / 12.09 — dossier chip travels with the turn even if draft was replaced.
    const pendingAtSend = unresolvedPending ?? readPending();
    const pendingReplay =
      !overrideText &&
      pendingAtSend?.payloadCaptured === true &&
      (!draft.trim() || draft.trim() === (pendingAtSend.content ?? "").trim());
    const raw = (overrideText ?? (pendingReplay ? pendingAtSend?.content ?? draft : draft)).trim();
    const text = raw;
    if (
      (!text &&
        peekPendingImportedUploadIds(preparationId ?? "").length === 0 &&
        peekReferencedImportedSources(preparationId ?? "").length === 0) ||
      !preparationId
    ) {
      return { status: "REJECTED", reason: "empty" };
    }
    const turnGen = ++documentTurnGenRef.current;
    const focusDocumentAtSend = documentFocusRef.current?.documentId ?? null;
    const viewerOpenAtSend = viewerOpenRef.current;
    const fromChoice = opts?.fromChoice === true;
    const sentVersion = fromChoice ? null : draftVersionRef.current;
    const pendingMeta: Pick<
      ThreadPendingTurn,
      "origin" | "sentDraftVersion" | "projectId" | "pilotId"
    > = {
      origin: fromChoice ? "choice" : "composer",
      sentDraftVersion: sentVersion,
      projectId: params.projectId,
      pilotId: pilotIdRef.current,
    };
    setChoiceFrozen(true);
    setFocusMessageId(null);
    setFocusStatus(null);
    setForceStickToken((t) => t + 1);
    // SEM-02 / S05: no client lexical gate. Server returns nextTurnKind from Nora
    // qualification. Same-content retry reuses the turn key; distinct content may
    // proceed — coexistence is decided from the server kind after the response.
    const pendingBefore = unresolvedPending ?? readPending();
    setBusy(true);
    setNoraActivity("preparing");
    setLiveActivityEvents([]);
    setLiveActivityStartedAt(null);
    setLiveActivityClosedAt(null);
    setLiveActivityIncomplete(false);
    setLiveActivityHeadline("Nora prépare sa réponse");
    // Same content reuses the same turn key until a terminal result clears it.
    const attachmentIdentity = dossierAttachment?.attemptId
      ? `|dossier:${dossierAttachment.attemptId}:${dossierAttachment.snapshotRef ?? "current"}`
      : "";
    const pendingUploads = peekPendingImportedUploadIds(preparationId);
    const pendingRefs = peekReferencedImportedSources(preparationId);
    const turnIdentity = composerTurnIdentity({
      text,
      uploadIds: pendingUploads,
      references: pendingRefs,
      extra: attachmentIdentity,
    });
    if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== turnIdentity) {
      messageTurnKeyRef.current = {
        content: turnIdentity,
        key:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? `turn-${crypto.randomUUID()}`
            : `turn-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      };
    }
    const clientTurnKey = messageTurnKeyRef.current.key;
    const clientCommandKey = conversationalClientCommandKey(clientTurnKey);
    const submittedUploads = [...pendingUploads];
    const submittedRefs = referencedImportedSourcesPayload(preparationId);
    const submittedUploadSnapshot = readComposerUploads(preparationId)
      .filter((item) => item.uploadId && submittedUploads.includes(item.uploadId))
      .map((item) => ({
        uploadId: item.uploadId!,
        filename: item.filename,
        family: item.family,
        byteSize: item.byteSize,
      }));
    const submittedFocus = documentFocusRef.current;
    const submittedAttachment = dossierAttachment?.attemptId
      ? {
          attemptId: dossierAttachment.attemptId,
          observedSnapshotRef: dossierAttachment.snapshotRef ?? null,
          observedQualificationId: dossierAttachment.qualificationId ?? null,
        }
      : null;
    const buildPending = (): ThreadPendingTurn => ({
      content: text,
      clientTurnKey,
      clientCommandKey,
      ...pendingMeta,
      payloadCaptured: true,
      turnIdentity,
      importedUploadIds: submittedUploads,
      importedUploads: submittedUploadSnapshot,
      referencedImportedSources: peekReferencedImportedSources(preparationId).map((row) => ({
        sourceId: row.sourceId,
        expectedSha256: row.contentSha256,
        filename: row.filename,
        family: row.family,
      })),
      unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey ?? null,
      forceNewCognitiveWork: opts?.forceNewCognitiveWork === true,
      cognitiveWorkId: opts?.cognitiveWorkId ?? null,
      realizationAttachment: submittedAttachment,
      documentFocus: submittedFocus,
    });
    // One follower owns the read. A terminal request is queued, never dropped.
    let knownTurnCommandId: string | null = null;
    const pollEpoch = ++activityPollEpochRef.current;
    const scopeId = params.projectId;
    const follower = followTurnActivity({
      hidden: () => document.hidden,
      resolveTurn: async (signal) => {
        if (knownTurnCommandId) return knownTurnCommandId;
        if (
          !activityReadStillApplies({
            epochAtStart: pollEpoch,
            epochNow: activityPollEpochRef.current,
            scopeAtStart: scopeId,
            scopeNow: params.projectId,
            turnExpected: null,
            turnReceived: null,
          })
        ) {
          return null;
        }
        const look = await fetch(
          `/api/preparations/${preparationId}/turns/by-key/${encodeURIComponent(clientTurnKey)}?view=identity`,
          { signal },
        );
        if (!look.ok) return null;
        const body = (await look.json()) as { turnCommandId?: string | null };
        if (body.turnCommandId) knownTurnCommandId = body.turnCommandId;
        return knownTurnCommandId;
      },
      pageUrl: (turnId, after) =>
        `/api/projects/${params.projectId}/turns/${turnId}/activity${activityPageQuery(after)}`,
      acceptTurn: (turnReceived) =>
        activityReadStillApplies({
          epochAtStart: pollEpoch,
          epochNow: activityPollEpochRef.current,
          scopeAtStart: scopeId,
          scopeNow: params.projectId,
          turnExpected: knownTurnCommandId,
          turnReceived,
        }),
      onUpdate: (update) => {
        setLiveActivityEvents(update.events);
        setLiveActivityStartedAt(update.startedAt);
        setLiveActivityClosedAt(update.closedAt);
        setLiveActivityIncomplete(!update.complete || update.freshness === "incomplete");
      },
    });
    // UAT-02 — pilot message joins the thread immediately (optimistic; server remains authority).
    // L6.1 — identity is the turn key, never message text equality (duplicate texts OK).
    const optimisticId = `local:${clientTurnKey}`;
    const optimisticSources = pendingThreadImportedSources({
      uploads: submittedUploadSnapshot,
      references: peekReferencedImportedSources(preparationId),
    });
    const optimisticContent =
      text.trim() || (optimisticSources.length > 0 ? "(aucune instruction textuelle)" : text);
    setMessages((prev) => {
      if (prev.some((m) => m.id === optimisticId)) {
        return prev;
      }
      return [
        ...prev,
        {
          id: optimisticId,
          role: "user",
          content: optimisticContent,
          status: "PENDING_LOCAL",
          createdAt: new Date().toISOString(),
          importedSources: optimisticSources,
        },
      ];
    });
    setDraft((current) => (current.trim() === text ? "" : current));
    if (!fromChoice && draft.trim() === text) persistDraft("");
    let metierConfirmed = false;
    let admission: ComposerAdmissionResult = { status: "UNKNOWN" };
    try {
      const res = await fetch(`/api/preparations/${preparationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: text,
          clientTurnKey,
          importedUploadIds: submittedUploads,
          referencedImportedSources: submittedRefs,
          unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey,
          ...(opts?.forceNewCognitiveWork === true ? { forceNewCognitiveWork: true } : {}),
          ...(opts?.cognitiveWorkId ? { cognitiveWorkId: opts.cognitiveWorkId } : {}),
          ...(submittedAttachment ? { realizationAttachment: submittedAttachment } : {}),
          ...(submittedFocus ? { documentFocus: submittedFocus } : {}),
        }),
      });
      let j: Record<string, unknown> = {};
      try {
        j = (await res.json()) as Record<string, unknown>;
      } catch {
        j = { errorCategory: "RESPONSE_PARSE_FAILED" };
      }
      admission = admissionFromHttpResponse(res.ok, j as {
        admission?: { status?: string; userMessageId?: string | null; turnCommandId?: string | null } | null;
        userMessageId?: string | null;
        error?: string;
        errorCategory?: string;
      }, res.status);
      if (admission.status === "ADMITTED") {
        clearAcknowledgedImportedUploads(preparationId, submittedUploads);
        clearAcknowledgedReferencedSources(
          preparationId,
          submittedRefs.map((row) => row.sourceId),
        );
      }
      if (res.ok && turnGen < lastAppliedTurnGenRef.current) {
        // An older response arrived after a newer turn was painted.
        // Leave the thread, owner results and document state as they are.
      } else if (res.ok) {
        lastAppliedTurnGenRef.current = turnGen;
        const documentEffect = (effectDocumentId: string | null) =>
          documentTurnMayApply({
            turnGen,
            latestTurnGen: documentTurnGenRef.current,
            focusDocumentAtSend,
            focusDocumentNow: documentFocusRef.current?.documentId ?? null,
            viewerClosedByPilot: viewerOpenAtSend && !viewerOpenRef.current,
            viewerDocumentId:
              viewerRef.current?.kind === "document" ? viewerRef.current.documentId : null,
            effectDocumentId,
          });
        const prepared = j.preparedContract as
          | {
              contractId: string;
              contractKey: string;
              version: number;
              fingerprint: string;
              status: string;
            }
          | null
          | undefined;
        const saveForFocus = j.documentSave as
          | { status?: string; documentId?: string; reason?: string }
          | null
          | undefined;
        const candidateForFocus = j.pendingDocumentCandidate as
          | { candidateId?: string }
          | null
          | undefined;
        const documentAdmitted = Boolean(
          (saveForFocus?.status === "AVAILABLE" && saveForFocus.documentId) ||
            (saveForFocus?.reason === "PROPOSAL_PENDING_CONSERVATION" &&
              candidateForFocus?.candidateId),
        );
        const travailFocus = admittedTravailFocus({
          contractAdmitted: Boolean(prepared?.contractId),
          documentAdmitted,
          pilotClosedViewer: viewerOpenAtSend && !viewerOpenRef.current,
        });
        if (travailFocus === "contract" && prepared?.contractId) {
          void openContractViewer(prepared.contractId);
        }
        const preparation = j.contractPreparation as
          | { recorded?: boolean; reason?: string | null; version?: number | null }
          | null
          | undefined;
        if (preparation && preparation.recorded === false) {
          setStatusHint(preparation.reason || "Le contrat technique n'a pas été enregistré.");
        } else if (preparation?.recorded && preparation.version) {
          setStatusHint(`Contrat enregistré, version ${preparation.version}.`);
        }
        const serverKind = (j.nextTurnKind as ThreadTurnKind | undefined) ?? "INCERTAIN";
        const independent = serverKind === "DIALOGUE_INDEPENDANT";
        const effectBlocked = Boolean(j.pendingEffectBlocked);
        const distinctFromUnresolved =
          Boolean(pendingBefore) && pendingBefore!.clientTurnKey !== clientTurnKey;
        // Remember effect turns for ACK recovery — never let B overwrite unresolved A.
        if (serverKind === "INTENTION_EFFET" && !effectBlocked && !distinctFromUnresolved) {
          rememberPending(buildPending());
        } else if (distinctFromUnresolved && pendingBefore) {
          rememberPending(pendingBefore);
        }
        const preserveMetierPending =
          (independent || effectBlocked || distinctFromUnresolved) && Boolean(pendingBefore);
        setMessages((j.messages as Msg[]) ?? []);
        setLiveActivityHeadline("");
        {
          const mode = String(j.noraMode ?? "").trim();
          const st = String(j.status ?? "").trim();
          setStatus(mode && st ? `${mode} · ${st}` : st || mode);
        }
        // RB-29 — clear revise/proposal status hint when this turn did not keep a doc focus mode.
        {
          const savePeek = j.documentSave as
            | { status?: string; documentId?: string }
            | null
            | undefined;
          const candPeek = j.pendingDocumentCandidate as { candidateId?: string } | null | undefined;
          const keptDocMode = Boolean(candPeek?.candidateId || savePeek?.documentId);
          if (!keptDocMode) {
            setStatusHint((prev) =>
              /réviser|proposition|examiner une proposition/i.test(prev)
                ? projectName
                  ? `Projet · ${projectName}`
                  : "Projet"
                : prev,
            );
          }
        }
        const save = j.documentSave as
          | {
              status?: string;
              reason?: string;
              documentId?: string;
              revisionId?: string;
              revisionNumber?: number;
            }
          | null
          | undefined;
        const pendingCand = j.pendingDocumentCandidate as
          | {
              candidateId?: string;
              contentSha256?: string;
              contentMarkdown?: string;
              title?: string;
              documentId?: string;
              sourceRevisionId?: string;
              observedHeadRevisionId?: string;
            }
          | null
          | undefined;
        const histAuth = j.historicalAuthorization as
          | {
              authorizationId?: string;
              choice?: "USE_SOURCE" | "USE_HEAD";
              documentId?: string;
              sourceRevisionId?: string;
              observedHeadRevisionId?: string;
            }
          | null
          | undefined;
        if (
          histAuth?.authorizationId &&
          documentFocusRef.current &&
          documentEffect(histAuth.documentId ?? documentFocusRef.current.documentId).focus
        ) {
          if (histAuth.choice === "USE_SOURCE") {
            applyDocumentFocus({
              ...documentFocusRef.current,
              confirmedHistoricalSource: true,
              historicalAuthorizationId: histAuth.authorizationId,
              historicalConfirmation: {
                documentId: histAuth.documentId ?? documentFocusRef.current.documentId,
                sourceRevisionId:
                  histAuth.sourceRevisionId ?? documentFocusRef.current.sourceRevisionId,
                observedHeadRevisionId:
                  histAuth.observedHeadRevisionId ??
                  documentFocusRef.current.observedHeadRevisionId,
                choice: "USE_SOURCE",
              },
              conserveProposal: false,
            });
          } else if (histAuth.choice === "USE_HEAD") {
            const match = documentsRef.current.find(
              (d) => d.document.id === documentFocusRef.current?.documentId,
            );
            if (match?.latestRevision) {
              void resumeNoraWithDocumentRevision({
                doc: match,
                sourceRevisionId: match.latestRevision.id,
                sourceRevisionNumber: match.latestRevision.revisionNumber,
                confirmedHistoricalSource: false,
              });
            }
          }
        }
        if (
          save?.reason === "PROPOSAL_PENDING_CONSERVATION" &&
          pendingCand?.candidateId &&
          typeof pendingCand.contentMarkdown === "string" &&
          pendingCand.contentMarkdown.length > 0
        ) {
          const docId = pendingCand.documentId || save.documentId || "";
          const apply = documentEffect(docId);
          if (!apply.focus && !apply.viewer) {
            // The pilot moved to another document or a newer turn owns the selection.
          } else {
          const match = documentsRef.current.find((d) => d.document.id === docId);
          const headNum = match?.latestRevision?.revisionNumber ?? null;
          const title = pendingCand.title || match?.document.title || "Document";
          const revisionHint = headNum != null ? headNum + 1 : null;
          const focusForDoc =
            documentFocusRef.current?.documentId === docId ? documentFocusRef.current : null;
          const baseRevisionNumber = focusForDoc?.sourceRevisionNumber ?? headNum;
          const knownHeadId =
            pendingCand.observedHeadRevisionId ?? match?.latestRevision?.id ?? null;
          if (apply.focus) {
            setPendingProposal({
              candidateId: pendingCand.candidateId,
              contentSha256: pendingCand.contentSha256 || "",
              documentId: docId,
              title,
              contentMarkdown: pendingCand.contentMarkdown,
              sourceRevisionId: pendingCand.sourceRevisionId ?? focusForDoc?.sourceRevisionId ?? null,
              revisionNumberHint: revisionHint,
            });
            if (focusForDoc) {
              applyDocumentFocus({
                ...focusForDoc,
                conserveProposal: false,
                pendingCandidateId: pendingCand.candidateId,
                pendingCandidateContentSha256: pendingCand.contentSha256,
              });
            } else if (docId) {
              const head = match?.latestRevision;
              applyDocumentFocus({
                documentId: docId,
                sourceRevisionId: pendingCand.sourceRevisionId ?? head?.id ?? docId,
                sourceRevisionNumber: head?.revisionNumber,
                observedHeadRevisionId: pendingCand.observedHeadRevisionId ?? head?.id ?? docId,
                observedHeadRevisionNumber: head?.revisionNumber,
                conserveProposal: false,
                pendingCandidateId: pendingCand.candidateId,
                pendingCandidateContentSha256: pendingCand.contentSha256,
              });
            }
            setStatusHint("Examiner une proposition de Nora");
          }
          if (apply.viewer && docId) {
            viewerRequestSeqRef.current += 1;
            viewerOpenRef.current = true;
            commitViewer({
              kind: "document",
              documentId: docId,
              title,
              revisionId: null,
              revisionNumber: null,
              proposalCandidateId: pendingCand.candidateId,
              knownHeadRevisionId: knownHeadId,
              baseRevisionNumber: baseRevisionNumber ?? null,
              markdown: pendingCand.contentMarkdown,
              available: true,
            });
          }
          }
        } else if (
          save?.reason === "PROPOSAL_PENDING_CONSERVATION" &&
          pendingCand?.candidateId
        ) {
          const docId = pendingCand.documentId || save.documentId || "";
          const apply = documentEffect(docId);
          if (apply.viewer && docId) {
            viewerRequestSeqRef.current += 1;
            viewerOpenRef.current = true;
            commitViewer({
              kind: "document",
              documentId: docId,
              title: pendingCand.title || "Document",
              revisionId: null,
              revisionNumber: null,
              proposalCandidateId: pendingCand.candidateId,
              markdown: null,
              available: false,
              unavailableReason:
                "Proposition indisponible — l'ancienne version n'est pas affichée à sa place.",
            });
            setStatusHint("Proposition indisponible");
          }
        } else if (save?.status === "AVAILABLE" && save.documentId) {
          const apply = documentEffect(save.documentId);
          if (!save.revisionId) {
            if (apply.focus) {
              setStatusHint("Conservation non confirmée — aucune révision identifiée.");
            }
          } else if (apply.focus) {
            const conserved = focusAfterAvailableConservation(documentFocusRef.current, {
              status: save.status,
              documentId: save.documentId,
              revisionId: save.revisionId,
              revisionNumber: save.revisionNumber,
            });
            if (conserved.rebased && conserved.focus) {
              applyDocumentFocus(conserved.focus);
            }
            setPendingProposal((prev) =>
              !prev || prev.documentId === save.documentId ? null : prev,
            );
            if (typeof save.revisionNumber === "number") {
              setStatusHint(
                prepared?.contractId
                  ? `Version v${save.revisionNumber} conservée. Le contrat technique préparé reste dans Exécution.`
                  : `Version v${save.revisionNumber} conservée.`,
              );
            }
          }
          if (apply.viewer && save.revisionId) {
            const newRevId = save.revisionId;
            const newRevNum =
              typeof save.revisionNumber === "number" ? save.revisionNumber : null;
            const seq = ++viewerRequestSeqRef.current;
            const projectIdAtStart = params.projectId;
            const currentViewer = viewerRef.current;
            const titleHint =
              currentViewer?.kind === "document" ? currentViewer.title : "Document";
            if (currentViewer?.kind === "document" && currentViewer.documentId === save.documentId) {
              commitViewer({
                ...currentViewer,
                revisionId: newRevId,
                revisionNumber: newRevNum,
                versionSource: "current",
                proposalCandidateId: null,
                knownHeadRevisionId: newRevId,
                baseRevisionNumber: null,
                available: false,
                unavailableReason: "Chargement de la version enregistrée…",
              });
            }
            void fetchDocumentViewerViaD4({
              documentId: save.documentId,
              titleHint,
              revisionId: newRevId,
              versionSource: "current",
              knownHeadRevisionId: newRevId,
              seq,
              projectIdAtStart,
            });
          }
        }
        const effect = j.pilotageEffect as PilotageEffectView | undefined;
        setPilotageStatus(formatPilotageEffect(effect, Boolean(j.humanDecisionCreated)));
        const tp = withBilanEffect(withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation), j.realizationBilan);
        if (tp) upsertTurnProjection(tp);
        const shouldClearDraft =
          !effectBlocked &&
          !distinctFromUnresolved &&
          applyClearFromResponse(String(j.status ?? ""), effect, {
            preserveUnresolvedMetierPending: preserveMetierPending,
          });
        if (!fromChoice && shouldClearDraft && typeof sentVersion === "number") {
          if (
            pilotId &&
            clearDraftAfterAck({
              pilotId,
              projectId: params.projectId,
              sentVersion,
              currentVersion: draftVersionRef.current,
            })
          ) {
            setDraft("");
          } else if (!pilotId) {
            setDraft("");
          }
        }
        if (effectBlocked || (distinctFromUnresolved && serverKind === "INTENTION_EFFET")) {
          setStatus(
            effectBlocked
              ? `Effet retenu — pending non résolu (${String(j.unresolvedPendingClientTurnKey ?? pendingBefore?.clientTurnKey ?? "A")})`
              : "Intention précédente non résolue — réconcilier avant un nouveau tour.",
          );
        } else if (j.status === "UNKNOWN" || j.status === "FAILED" || j.status === "INTERRUPTED") {
          setNoraActivity("idle");
          if (shouldClearDraft) {
            setStatus("");
          }
        }
        setNoraActivity("idle");
        // R05: cognitive UNKNOWN/INTERRUPTED without métier clears pending → unfreeze.
        // Métier UNKNOWN keeps freeze via shouldClearDraft === false.
        if (
          !shouldClearDraft &&
          (String(j.status ?? "") === "UNKNOWN" || String(j.status ?? "") === "INTERRUPTED")
        ) {
          setChoiceFrozen(true);
        } else {
          setChoiceFrozen(false);
        }
        metierConfirmed = true;
        try {
          await revalidateOwnedProjections();
        } catch {
          if (
            turnProjectionRefreshOutcome({ metierConfirmed: true, projectionFailed: true }) ===
            "preserve-metier"
          ) {
            setActivityFreshness((prev) => (prev === "ready" ? "stale" : prev));
            setJournalContinuity((prev) => (prev === "loading" ? "unavailable" : prev));
            setStatus(
              "Effet enregistré. La relecture du projet n’a pas abouti — vous pouvez relire sans relancer Nora.",
            );
          }
        }
      } else {
        // ACK lost / HTTP error — KEEP choices frozen (server may have applied).
        // TURN_IN_PROGRESS: this clientTurnKey was NOT reserved — never orphan-remember it.
        setChoiceFrozen(true);
        const errCat = String(j.errorCategory ?? "");
        const remember = shouldRememberPendingOnSendHttpError({
          httpStatus: res.status,
          errorCategory: errCat,
        });
        if (remember) {
          rememberPending(buildPending());
        } else if (pendingBefore) {
          rememberPending(pendingBefore);
        }
        setDraft((current) => (current.trim() ? current : text));
        if (res.status === 401 || errCat.toUpperCase() === "SESSION_INVALID") {
          setNoraActivity("idle");
          setStatus(SESSION_RECONNECT_STATUS);
          return admission;
        }
        if (res.status === 403 || errCat.toUpperCase() === "ACCESS_DENIED") {
          setNoraActivity("idle");
          setStatus("Accès refusé. La tentative est conservée et n'est pas renvoyée.");
          return admission;
        }
        setNoraActivity("error");
        if (res.status === 409 && errCat.toUpperCase() === "TURN_IN_PROGRESS") {
          setStatus(
            "TURN_IN_PROGRESS — un tour est déjà en cours sur le serveur. Attendre ou utiliser « Vérifier et reprendre » sur la tentative précédente. Aucune clé orpheline n'a été enregistrée.",
          );
          await refreshProjectThreadSnapshot();
        } else {
          setStatus(
            res.status === 409
              ? `${errCat || String(j.error ?? "conflit")} — intention de tour conservée`
              : String(j.error ?? j.errorCategory ?? "échec — tentative conservée"),
          );
        }
      }
    } catch {
      if (
        metierConfirmed &&
        turnProjectionRefreshOutcome({ metierConfirmed: true, projectionFailed: true }) ===
          "preserve-metier"
      ) {
        setActivityFreshness((prev) => (prev === "ready" ? "stale" : prev));
        setJournalContinuity((prev) => (prev === "loading" ? "unavailable" : prev));
        setStatus(
          "Effet enregistré. La relecture du projet n’a pas abouti — vous pouvez relire sans relancer Nora.",
        );
      } else {
        // Network loss before a confirmed turn: fail closed.
        setChoiceFrozen(true);
        rememberPending(buildPending());
        setDraft((current) => (current.trim() ? current : text));
        setNoraActivity("error");
        setStatus("échec réseau — intention de tour conservée");
      }
    } finally {
      await follower.requestTerminal();
      follower.stop();
      if (activityPollEpochRef.current === pollEpoch) {
        activityPollEpochRef.current += 1;
      }
      setBusy(false);
    }
    return admission;
  }

  if (unavailableKind) {
    return (
      <ProjectUnavailable
        kind={unavailableKind}
        onRetry={
          unavailableKind === "temporary"
            ? () => {
                setUnavailableKind(null);
                setLoadEpoch((n) => n + 1);
              }
            : undefined
        }
        onLogin={
          unavailableKind === "unauthorized" ? () => router.push("/login") : undefined
        }
      />
    );
  }

  if (projectLoadState === "loading" && !projectName) {
    return (
      <div
        data-testid="project-load-state"
        data-project-load-state="loading"
        data-project-id={params.projectId}
      >
        <ProjectUnavailable kind="loading" />
      </div>
    );
  }

  const contractReplacesViewer = Boolean(contractViewer) && !contractAsWindow;
  const travailLayout =
    contractReplacesViewer || viewer
      ? viewerEnlarged && !contractReplacesViewer
        ? "enlarged"
        : "split"
      : "normal";

  const docListItems = documents.map((d) => ({
    document: { ...d.document, projectId: params.projectId },
    latestRevision: d.latestRevision ?? null,
    originLabel: formatPilotFacingProvenance(d.latestRevision?.provenanceJson, {
      projectName,
    }),
  }));

  const headRevisionNumber =
    headRevisionNumberFromRows(docHistory) ?? inspect?.latestRevision?.revisionNumber ?? null;

  const readCurrency =
    readingRevisionNumber != null
      ? revisionCurrencyLabel(readingRevisionNumber, headRevisionNumber)
      : "Non vérifiée";

  const documentHero =
    surface !== "document"
      ? null
      : docView === "library"
        ? null
        : docView === "read"
          ? {
              kicker: "DOCUMENTS / INSPECTION",
              title: "Lecture du document",
              sub: "Le document complet occupe la zone centrale ; ses actions restent accessibles sur la droite.",
            }
          : docView === "history"
            ? {
                kicker: "DOCUMENTS / HISTORIQUE",
                title: "Historique des versions",
                sub: "Sélectionnez une version dans la liste, puis consultez les actions disponibles sur la droite.",
              }
            : {
                kicker: "DOCUMENTS / HISTORIQUE / COMPARAISON",
                title: "Comparer deux versions",
                sub: "Deux documents côte à côte, avec un résumé des différences en lecture seule.",
              };

  const viewerHead =
    viewer?.kind === "document"
      ? documents.find((d) => d.document.id === viewer.documentId)?.latestRevision ?? null
      : null;
  const travailPresentation =
    viewer?.kind === "document"
      ? resolveTravailDocumentPresentation({
          proposalActive: Boolean(
            pendingProposal && pendingProposal.documentId === viewer.documentId,
          ),
          proposalCandidateId: pendingProposal?.candidateId ?? null,
          viewerProposalCandidateId: viewer.proposalCandidateId ?? null,
          proposalDocumentId: pendingProposal?.documentId ?? null,
          viewerDocumentId: viewer.documentId,
          proposalMarkdown: pendingProposal?.contentMarkdown ?? null,
          viewerMarkdown: viewer.markdown,
          revisionId: viewer.revisionId ?? null,
          revisionNumber: viewer.revisionNumber ?? null,
          headRevisionId: viewerHead?.id ?? null,
          headRevisionNumber: viewerHead?.revisionNumber ?? null,
          knownHeadRevisionId: viewer.knownHeadRevisionId ?? null,
        })
      : null;
  const travailDocumentFocusBanner = travailPresentation?.banner ?? null;

  const qualificationLockActive =
    initialQualification?.status === "PENDING" ||
    initialQualification?.status === "RUNNING" ||
    initialQualification?.status === "UNKNOWN";

  const travailHero =
    surface !== "travail"
      ? null
      : qualificationLockActive
          ? {
              kicker: "ESPACE PROJET  /  TRAVAIL AVEC NORA",
              title: "Nora prépare votre trajectoire",
              sub: "Le compositeur est temporairement indisponible pendant la qualification initiale.",
            }
          : pendingProposal
            ? {
                kicker: "ESPACE PROJET  /  TRAVAIL AVEC NORA",
                title: "Examiner une proposition de Nora",
                sub: "Le Pilote peut préciser sa demande ou demander la conservation d’une nouvelle version documentaire.",
              }
            : documentFocus &&
                documentFocus.sourceRevisionId !== documentFocus.observedHeadRevisionId
              ? {
                  kicker: "ESPACE PROJET  /  TRAVAIL AVEC NORA",
                  title: "Réviser une version historique avec Nora",
                  sub: "Nora vérifie la version courante avant de proposer une révision fondée sur une ancienne version.",
                }
              : {
                  kicker: "ESPACE PROJET  /  TRAVAIL AVEC NORA",
                  title: "Conversation du projet",
                  sub: "Poursuivez le fil avec Nora — les décisions d’ouverture et de clôture restent les vôtres.",
                };

  return (
    <ProjectChrome
      projectId={params.projectId}
      projectName={projectName}
      surface={surface}
      statusHint={statusHint}
      loadState={projectLoadState}
      travailLayout={travailLayout}
      documentHero={documentHero}
      travailHero={travailHero}
      executionHero={
        surface === "execution" && executionInstruction
          ? {
              kicker: "ESPACE PROJET  /  INSTRUCTION INTÉGRALE",
              title: "Instruction intégrale du contrat",
              sub: "Lecture de l'instruction exacte avant autorisation.",
            }
          : executionFollowHero
            ? executionFollowHero
            : surface === "execution" && executionInspecting
            ? {
                kicker: "ESPACE PROJET  /  CONTRAT D'EXÉCUTION",
                title: "Contrat d'exécution",
                sub: "Une version inspectable et son instruction. La transmission vers Cursor n'est pas encore établie.",
              }
            : null
      }
    >
      {contractViewer && contractAsWindow ? (
        <ConsultationWindow
          title={contractViewer.title || "Contrat autorisé"}
          subtitle={`Version historique autorisée ${contractViewer.version}. L'état du contrat n'est pas l'état de la réalisation.`}
          testId="travail-contract-window"
          onClose={() => {
            setContractViewer(null);
            setContractAsWindow(false);
            setContractInstructionExpanded(false);
          }}
        >
          <ContractViewer
            contract={contractViewer}
            instructionExpanded={contractInstructionExpanded}
            onToggleInstruction={() => setContractInstructionExpanded((v) => !v)}
            onClose={() => {
              setContractViewer(null);
              setContractAsWindow(false);
              setContractInstructionExpanded(false);
            }}
          />
        </ConsultationWindow>
      ) : null}
      <PersonalSpaceOpenSignal
        spaceType="project"
        spaceId={params.projectId}
        admitted={projectLoadState === "ready"}
      />
      {surface === "projet" ? (
        <ProjectOverview
          projectId={params.projectId}
          projectName={projectName ?? "Projet"}
          preparationId={preparationId}
          knowledge={knowledge}
          pilotage={pilotageProjection}
          initialQualification={initialQualification}
          activity={projectActivity}
          activityFreshness={activityFreshness}
          journalDecisions={journalDecisions}
          journalReady={journalContinuity === "ready"}
          onOpenTravail={() => selectSurface("travail")}
          onOpenTrajectoire={() => selectSurface("pilotage")}
        />
      ) : null}

      {surface === "travail" ? (
        <>
        <NoraConversation
          embeddedInStage
          messages={messages}
          draft={draft}
          busy={busy || !preparationId}
          preparationId={preparationId ?? undefined}
          composerLocked={Boolean(initialQualification?.composerLocked)}
          composerLockReason={initialQualification?.composerLockReason}
          qualificationBanner={qualificationLockActive}
          onOpenTrajectoire={() => selectSurface("pilotage")}
          unresolvedPending={Boolean(unresolvedPending)}
          activity={noraActivity}
          liveActivityEvents={liveActivityEvents}
          liveActivityHeadline={liveActivityHeadline}
          liveActivityStartedAt={liveActivityStartedAt}
          liveActivityClosedAt={liveActivityClosedAt}
          liveActivityIncomplete={liveActivityIncomplete}
          status={[status, pilotageStatus].filter(Boolean).join(" · ") || undefined}
          projections={resolveActionableProjections({
            messages,
            projections: turnProjections,
            suspendActions:
              choiceFrozen ||
              noraActivity === "preparing" ||
              Boolean(unresolvedPending),
          })}
          onChoice={sendChoice}
          onReference={(ref) => void openTravailReference(ref)}
          choiceFrozen={choiceFrozen}
          forceStickToken={forceStickToken}
          layoutMode={travailLayout}
          focusMessageId={focusMessageId}
          focusStatus={focusStatus}
          onFocusMessageHandled={() => {
            setFocusMessageId(null);
          }}
          onDraft={(v) => {
            setDraft(v);
            persistDraft(v);
          }}
          projectId={params.projectId}
          activityHistoryBase={`/api/projects/${params.projectId}/turns`}
          dictationEnabled={dictationEnabled}
          dossierAttachment={dossierAttachment}
          onRemoveDossierAttachment={() => setDossierAttachment(null)}
          onSend={() => sendMessage()}
          onReconcile={
            unresolvedPending
              ? () => void reconcilePending(unresolvedPending)
              : undefined
          }
          aside={
            contractViewer && !contractAsWindow ? (
              <ContractViewer
                contract={contractViewer}
                instructionExpanded={contractInstructionExpanded}
                onToggleInstruction={() =>
                  setContractInstructionExpanded((v) => !v)
                }
                onClose={() => {
                  setContractViewer(null);
                  setContractAsWindow(false);
                  setContractInstructionExpanded(false);
                  setContractActionNotice("");
                  setTravailD6AttemptId(null);
                  setTravailD6Origin(null);
                  setTravailD6Mode(null);
                }}
                onOpenInExecution={() => {
                  setExecutionContractId(contractViewer.contractId);
                  selectSurface("execution");
                }}
                onRequestExecute={
                  contractStatusAdmitsExecution(contractViewer.status ?? "") &&
                  !contractViewer.historical &&
                  (Boolean(
                    resumablePreparedAttempt(contractAttempts, {
                      id: contractViewer.contractId,
                      version: contractViewer.version,
                      fingerprint: contractViewer.fingerprint,
                    }),
                  ) ||
                    !existingAttemptBlocksNewPreparation(
                      contractAttempts,
                      contractViewer.contractId,
                    ))
                    ? () => {
                        const resume = resumablePreparedAttempt(contractAttempts, {
                          id: contractViewer.contractId,
                          version: contractViewer.version,
                          fingerprint: contractViewer.fingerprint,
                        });
                        if (resume) {
                          setTravailD6AttemptId(resume.attemptId);
                          setTravailD6Origin("resume");
                          setTravailD6Mode(resume.plan.effectProviderMode ?? null);
                          return;
                        }
                        void prepareTravailD6();
                      }
                    : undefined
                }
                requestLabel={
                  resumablePreparedAttempt(contractAttempts, {
                    id: contractViewer.contractId,
                    version: contractViewer.version,
                    fingerprint: contractViewer.fingerprint,
                  })
                    ? "Reprendre la décision"
                    : "Exécuter"
                }
                transmissionNote={contractTransmissionNote(
                  Boolean(
                    resumablePreparedAttempt(contractAttempts, {
                      id: contractViewer.contractId,
                      version: contractViewer.version,
                      fingerprint: contractViewer.fingerprint,
                    }),
                  ),
                )}
                executeDisabled={
                  travailD6Busy || !contractStatusAdmitsExecution(contractViewer.status ?? "")
                }
                actionNotice={contractActionNotice}
              />
            ) : viewer ? (
              <TravailViewer
                resource={viewer}
                enlarged={viewerEnlarged}
                documentFocusBanner={travailDocumentFocusBanner}
                documentCurrency={travailPresentation?.currency ?? null}
                onRestoreProposal={
                  pendingProposal
                    ? () => {
                        viewerRequestSeqRef.current += 1;
                        viewerOpenRef.current = true;
                        commitViewer({
                          kind: "document",
                          documentId: pendingProposal.documentId,
                          title: pendingProposal.title,
                          revisionId: null,
                          revisionNumber: null,
                          proposalCandidateId: pendingProposal.candidateId,
                          knownHeadRevisionId:
                            documentFocus?.observedHeadRevisionId ?? null,
                          baseRevisionNumber: documentFocus?.sourceRevisionNumber ?? null,
                          markdown: pendingProposal.contentMarkdown,
                          available: true,
                        });
                      }
                    : undefined
                }
                onEnlarge={() => setViewerEnlarged(true)}
                onReduce={() => setViewerEnlarged(false)}
                onClose={closeViewer}
                onOpenInDocuments={
                  viewer.kind === "document"
                    ? () => {
                        const match = documents.find(
                          (d) => d.document.id === viewer.documentId,
                        );
                        if (match) openDocumentReadOnly(match);
                      }
                    : undefined
                }
                projectId={params.projectId}
                onOpenBilanContract={(contractId) => {
                  void openContractViewer(contractId, { keepViewer: true, presentation: "window" });
                }}
              />
            ) : (
            <div className="fig-inspector" data-testid="travail-aside-inspector">
              <p className="fig-kicker">Contexte projet</p>
              <h2 className="fig-inspector-title">En bref</h2>
              <div className="fig-inspector-rule" aria-hidden />
              <p className="fig-inspector-name" data-testid="travail-aside-bref">
                {projectName ?? "Projet"}
              </p>
              <span className="fig-tag fig-tag-ok mt-2 inline-flex">
                {statusHint && /reprise|conservé|durable/i.test(statusHint)
                  ? "Contexte conservé"
                  : "Projet actif"}
              </span>
              {/* MP-08 / continuity §9 — identity, cycle, trajectory only. */}
              <div
                className="fig-inspector-card mt-3"
                data-testid="travail-aside-cycle"
              >
                {pilotageProjection?.cycle ? (
                  <>
                    <p className="fig-inspector-kicker">Cycle en cours</p>
                    <p className="fig-inspector-card-title">
                      {cycleTypeDisplay(String(pilotageProjection.cycle.cycleType))}
                    </p>
                    <span className="fig-tag fig-tag-ok mt-2 inline-flex" data-testid="travail-aside-cycle-badge">
                      {cycleStatusDisplay(pilotageProjection.cycle.status)}
                    </span>
                    <div className="fig-inspector-rule mt-3" aria-hidden />
                    {(() => {
                      const retained = pilotageProjection.trajectory?.retained?.orientation?.trim() || "";
                      const proposed = pilotageProjection.trajectory?.proposed?.orientation?.trim() || "";
                      const orientation = retained || proposed;
                      const kind = retained ? "Trajectoire retenue" : proposed ? "Trajectoire envisagée" : null;
                      const previewLimit = 180;
                      const long = orientation.length > previewLimit;
                      const shown =
                        !orientation
                          ? null
                          : orientationExpanded || !long
                            ? orientation
                            : `${orientation.slice(0, previewLimit).trim()}…`;
                      const forecast =
                        pilotageProjection.trajectory?.retained?.forecastSteps ??
                        pilotageProjection.trajectory?.proposed?.forecastSteps ??
                        null;
                      const nextStep = forecast?.find(
                        (step) => step.cycleType !== pilotageProjection.cycle?.cycleType,
                      );
                      return (
                        <>
                          {kind && shown ? (
                            <p className="fig-inspector-card-body fig-inspector-orientation">
                              {kind} : {shown}
                            </p>
                          ) : (
                            <p className="fig-inspector-card-body">
                              Aucune orientation de trajectoire n’est encore retenue.
                            </p>
                          )}
                          {retained && proposed && proposed !== retained ? (
                            <p className="fig-inspector-card-body mt-1 fig-inspector-orientation">
                              Trajectoire envisagée :{" "}
                              {orientationExpanded || proposed.length <= previewLimit
                                ? proposed
                                : `${proposed.slice(0, previewLimit).trim()}…`}
                            </p>
                          ) : null}
                          {long || (proposed.length > previewLimit && proposed !== retained) ? (
                            <button
                              type="button"
                              className="fig-inspector-link mt-1"
                              data-testid="travail-aside-orientation-toggle"
                              onClick={() => setOrientationExpanded((v) => !v)}
                            >
                              {orientationExpanded ? "Réduire l’orientation" : "Lire l’orientation complète"}
                            </button>
                          ) : null}
                          {nextStep ? (
                            <p className="fig-inspector-card-body mt-1">
                              Suite envisagée : {cycleTypeDisplay(String(nextStep.cycleType))}
                            </p>
                          ) : null}
                        </>
                      );
                    })()}
                    <button
                      type="button"
                      className="fig-inspector-link mt-2"
                      data-testid="travail-aside-open-trajectory"
                      onClick={() => selectSurface("pilotage")}
                    >
                      Voir la trajectoire
                    </button>
                  </>
                ) : (
                  <>
                    <p className="fig-inspector-kicker">Cycle en cours</p>
                    <p className="fig-inspector-card-title">Aucun cycle ouvert</p>
                    <p className="fig-inspector-card-body mt-1">
                      Aucun cycle n’est ouvert pour le moment.
                    </p>
                  </>
                )}
              </div>
              <div className="fig-inspector-rule" aria-hidden />
              <p className="fig-inspector-section">Repères</p>
              <div className="fig-inspector-card" data-testid="travail-aside-recents">
                <p className="fig-inspector-card-title">Vos consultations récentes</p>
                {recentItems.length === 0 ? (
                  <p className="fig-inspector-card-body" data-testid="travail-aside-recents-empty">
                    Aucun élément ouvert par vous pour le moment.
                  </p>
                ) : (
                  <ul className="mt-1 space-y-1" data-testid="travail-aside-recents-list">
                    {recentItems.map((item) => {
                      const kindLabel =
                        item.kind === "document_nora"
                          ? "Document Nora"
                          : item.kind === "imported_source"
                            ? "Source importée"
                          : item.kind === "file_git"
                            ? "Fichier Git"
                            : item.kind === "document_git"
                              ? "Document Git"
                              : item.kind === "execution"
                                ? "Exécution"
                                : item.kind === "result"
                                  ? "Résultat"
                                  : item.kind === "bilan"
                                    ? "Bilan"
                                    : item.kind === "proof"
                                      ? "Preuve"
                                      : item.kind;
                      const meta = recentItemMetaLabel(item);
                      return (
                      <li key={item.id}>
                        <button
                          type="button"
                          className="fig-inspector-link fig-recent-item"
                          data-testid={`travail-recent-${item.id}`}
                          data-recent-kind={item.kind}
                          onClick={() => {
                            if (item.kind === "document_nora") {
                              const documentId =
                                item.documentId ??
                                item.id.replace(/^doc:/, "").replace(/:rev:.*$/, "");
                              if (!documentId) return;
                              const projectIdAtStart = params.projectId;
                              const seq = ++viewerRequestSeqRef.current;
                              viewerOpenRef.current = true;
                              commitViewer({
                                kind: "document",
                                documentId,
                                title: item.title,
                                revisionId: item.revisionId ?? null,
                                revisionNumber: null,
                                versionSource: item.revisionId ? "exact" : "current",
                                markdown: null,
                                available: false,
                                unavailableReason: "Rechargement de la version consultée…",
                              });
                              setViewerEnlarged(false);
                              selectSurface("travail");
                              void fetchDocumentViewerViaD4({
                                documentId,
                                titleHint: item.title,
                                revisionId: item.revisionId ?? null,
                                versionSource: item.revisionId ? "exact" : "current",
                                seq,
                                projectIdAtStart,
                              });
                              return;
                            }
                            if (item.kind === "imported_source") {
                              const sourceId = item.sourceId ?? item.id.replace(/^src:/, "").replace(/:sha:.*$/, "");
                              if (!sourceId) return;
                              selectSurface("document");
                              router.replace(
                                `/projects/${params.projectId}?surface=document&importedSource=${encodeURIComponent(sourceId)}`,
                                { scroll: false },
                              );
                              return;
                            }
                            if (item.kind === "file_git" || item.kind === "document_git") {
                              if (
                                item.repositoryId &&
                                item.path &&
                                (item.commit || item.gitRef)
                              ) {
                                // Prefer immutable commit when recorded; mutable ref is not a version claim.
                                const immutableRef = item.commit?.trim() || item.gitRef!;
                                void openTravailReference({
                                  kind: "git",
                                  label: item.title,
                                  repositoryId: item.repositoryId,
                                  path: item.path,
                                  ref: immutableRef,
                                  commit: item.commit ?? undefined,
                                });
                              }
                              return;
                            }
                            if (item.kind === "execution") {
                              openRealizationFocus("execution", item.attemptId ?? null);
                              return;
                            }
                            if (
                              item.kind === "result" ||
                              item.kind === "bilan" ||
                              item.kind === "proof"
                            ) {
                              if (!item.attemptId) return;
                              openRealizationFocus("publication", item.attemptId, item.kind);
                            }
                          }}
                        >
                          <span className="fig-recent-item-glyph" aria-hidden data-recent-glyph={item.kind}>
                            <RecentItemIcon kind={item.kind} />
                          </span>
                          <span className="fig-recent-item-text">
                            <span className="fig-recent-item-title" title={item.title}>{item.title}</span>
                            <span className="fig-recent-item-meta">
                              {kindLabel}
                              {meta ? ` · ${meta}` : ""}
                            </span>
                          </span>
                        </button>
                      </li>
                      );
                    })}
                  </ul>
                )}
              </div>
              <div className="fig-inspector-rule" aria-hidden />
              <p className="fig-inspector-section">Points à clarifier</p>
              <ul className="list-disc pl-4" data-testid="travail-aside-clarifier">
                {travailAsideOpenPoints(knowledge?.openPoints ?? [], 5).map((o) => {
                    const short =
                      "shortTitle" in o && typeof o.shortTitle === "string"
                        ? o.shortTitle
                        : openPointShortTitle(o.statement);
                    const subjectId =
                      "subjectId" in o && typeof o.subjectId === "string" ? o.subjectId : null;
                    return (
                      <li key={o.id}>
                      <button
                        type="button"
                        className="fig-inspector-link mb-2 block text-left"
                        data-testid={`travail-open-point-${o.id}`}
                        onClick={() => {
                          setJournalNav({
                            tab: "subjects",
                            search: "",
                            openPointsOnly: true,
                            selectedSubjectId: subjectId,
                            selectedOpenPointId: o.id,
                            selectedDecisionId: null,
                            layout: "full",
                          });
                          selectSurface("journal");
                        }}
                        title={o.statement}
                      >
                        {short}
                      </button>
                      </li>
                    );
                  })}
              </ul>
                {knowledge == null ? (
                  <p className="fig-inspector-card-body">
                    Points ouverts indisponibles.
                  </p>
                ) : knowledge.openPoints.filter((o) => o.status === "OPEN").length === 0 ? (
                  <p className="fig-inspector-card-body">
                    Aucun point ouvert pour le moment.
                  </p>
                ) : (
                  <button
                    type="button"
                    className="fig-inspector-link mt-1"
                    data-testid="travail-aside-all-open-points"
                    onClick={() => {
                      setJournalNav({
                        tab: "subjects",
                        search: "",
                        openPointsOnly: true,
                        selectedSubjectId: null,
                        selectedOpenPointId: null,
                        selectedDecisionId: null,
                        layout: "full",
                      });
                      selectSurface("journal");
                    }}
                  >
                    Voir tous les points ouverts
                  </button>
                )}
            </div>
            )
          }
        />
        {travailD6AttemptId && contractViewer ? (
          <D6ConfirmLaunch
            busy={travailD6Busy}
            onYes={() => void confirmTravailD6Yes()}
            onNo={() => void confirmTravailD6No()}
            onCancel={() => {
              const attemptId = travailD6AttemptId;
              if (!attemptId || !consultationDismissReleases(travailD6Origin)) {
                setTravailD6AttemptId(null);
                setTravailD6Origin(null);
                setTravailD6Mode(null);
                setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
                return;
              }
              void (async () => {
                const response = await fetch(
                  `/api/projects/${params.projectId}/realization/attempts/${attemptId}/release`,
                  { method: "POST" },
                );
                if (!response.ok) {
                  const body = (await response.json().catch(() => ({}))) as {
                    message?: string;
                    error?: string;
                  };
                  setStatus(pilotRealizationMessage(body.message ?? body.error));
                  return;
                }
                setTravailD6AttemptId(null);
                setTravailD6Origin(null);
                setTravailD6Mode(null);
                setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
              })();
            }}
          />
        ) : null}
        </>
      ) : null}

      {surface === "pilotage" ? (
        <div className="space-y-4" data-figma-frame="125:33" data-testid="project-trajectory">
          <TrajectoryBoard
            projectId={params.projectId}
            pilotage={pilotageProjection}
            initialQualification={initialQualification}
            knowledge={
              knowledge
                ? { acquis: knowledge.acquis, openPoints: knowledge.openPoints }
                : null
            }
            onOpenTravail={() => selectSurface("travail")}
          />
          {/*
            E07 Figma Trajectoire = TrajectoryBoard only for operators/RECETTE.
            NEXT_PUBLIC_STUDIO_E2E=1 (Playwright FAKE lane) re-mounts PilotagePanel
            so ML3 diagnostic contracts (OPEN/CLOSE, B13, journal décisions) stay
            exercisable without changing UAT/Figma geometry.
          */}
          {process.env.NEXT_PUBLIC_STUDIO_E2E === "1" ? (
            <PilotagePanel projectId={params.projectId} />
          ) : null}
        </div>
      ) : null}

      {surface === "document" && docView === "library" ? (
        <LibraryTabs
          preparationId={preparationId}
          onPilotConsulted={(source) => {
            notePilotConsultation(
              recentItemFromImportedSourceConsultation({
                sourceId: source.sourceId,
                title: source.filename,
                contentSha256: source.contentSha256 ?? null,
              }),
            );
          }}
          onExchangeWithNora={(source) => {
            if (!preparationId) return;
            offerReferencedImportedSource(preparationId, source);
            window.dispatchEvent(new Event("sfia-reference-imported-source"));
            selectSurface("travail");
          }}
          documents={
        <DocumentBibliothequeSurface
          documents={docListItems}
          selectedId={selectedLibraryId}
          projectName={projectName}
          onSelect={(d) => setSelectedLibraryId(d.document.id)}
          onOpen={(d) => {
            const match =
              documents.find((x) => x.document.id === d.document.id) ??
              documentsRef.current.find((x) => x.document.id === d.document.id);
            if (match) openDocumentReadView(match, match.latestRevision?.id ?? null);
          }}
          onResumeNora={(d) => {
            const match = documents.find((x) => x.document.id === d.document.id);
            if (!match?.latestRevision?.id) return;
            void resumeNoraWithDocumentRevision({
              doc: match,
              sourceRevisionId: match.latestRevision.id,
              sourceRevisionNumber: match.latestRevision.revisionNumber,
              confirmedHistoricalSource: false,
            });
          }}
          onVersions={(d) => {
            const match = documents.find((x) => x.document.id === d.document.id);
            if (!match || !preparationId) return;
            setInspect(match);
            setSelectedLibraryId(match.document.id);
            setDocView("history");
            setComparatorExpanded(false);
            setOriginOpen(false);
            syncSurfaceUrl("document", match.document.id, "push");
            void (async () => {
              const rows = await loadDocHistory(preparationId, match.document.id);
              const head = headRevisionFromRows(rows);
              setHistorySelectedRevisionId(head?.id ?? rows[0]?.id ?? null);
            })();
          }}
        />
          }
        />
      ) : null}

      {surface === "document" && docView === "read" && docMissing && !inspect ? (
        <p className="text-sm" data-testid="document-missing" role="status">
          {docMissing}
        </p>
      ) : null}

      {surface === "document" && docView === "read" && inspect ? (
        <DocumentReadSurface
          title={inspect.document.title}
          markdown={readingMarkdown}
          missing={null}
          revisionLabel={
            readingRevisionNumber != null ? `v${readingRevisionNumber}` : "Version"
          }
          currency={readCurrency}
          loading={readLoading}
          originOpen={originOpen}
          originText={formatPilotFacingProvenance(readingProvenanceJson, {
            projectName,
          })}
          onRequestRevision={() => {
            const revId = readingRevisionId ?? inspect.latestRevision?.id;
            if (!revId) return;
            void resumeNoraWithDocumentRevision({
              doc: inspect,
              sourceRevisionId: revId,
              sourceRevisionNumber: readingRevisionNumber ?? inspect.latestRevision?.revisionNumber,
            });
          }}
          onHistory={() => {
            if (!preparationId) return;
            setDocView("history");
            setComparatorExpanded(false);
            void (async () => {
              const rows = await loadDocHistory(preparationId, inspect.document.id);
              const head = headRevisionFromRows(rows);
              setHistorySelectedRevisionId(
                readingRevisionId ?? head?.id ?? rows[0]?.id ?? null,
              );
            })();
          }}
          onOrigin={() => setOriginOpen((v) => !v)}
        />
      ) : null}

      {surface === "document" && docView === "history" && inspect ? (
        <DocumentHistorySurface
          documentTitle={inspect.document.title}
          revisions={docHistory}
          headRevisionNumber={headRevisionNumber}
          selectedRevisionId={historySelectedRevisionId}
          loading={docHistoryLoading}
          comparatorExpanded={comparatorExpanded}
          compareLeftId={compareLeftId}
          compareRightId={compareRightId}
          onSelectRevision={setHistorySelectedRevisionId}
          onToggleComparator={() => setComparatorExpanded((v) => !v)}
          onCompareLeft={setCompareLeftId}
          onCompareRight={setCompareRightId}
          onShowComparison={() => void loadDocumentComparison()}
          onRead={() => {
            const revId = historySelectedRevisionId;
            if (!revId) return;
            openDocumentReadView(inspect, revId);
          }}
          onResumeNora={() => {
            const row = docHistory.find((r) => r.id === historySelectedRevisionId);
            if (!row) return;
            void resumeNoraWithDocumentRevision({
              doc: inspect,
              sourceRevisionId: row.id,
              sourceRevisionNumber: row.revisionNumber,
            });
          }}
        />
      ) : null}

      {surface === "document" && docView === "compare" && inspect ? (
        <DocumentCompareSurface
          documentTitle={inspect.document.title}
          headRevisionNumber={headRevisionNumber}
          comparison={comparePayload}
          leftMarkdown={compareLeftMarkdown}
          rightMarkdown={compareRightMarkdown}
          error={compareError}
          onBack={() => {
            setDocView("history");
            setComparePayload(null);
            setCompareError(null);
          }}
        />
      ) : null}

      {surface === "git" ? (
        <GitRepositoriesSurface
          projectId={params.projectId}
          projectName={projectName}
        />
      ) : null}

      {surface === "execution" ? (
        <div data-testid="execution-surface-ml5">
          <CursorRealizationSurface
            projectId={params.projectId}
            projectName={projectName}
            onOpenSurface={(next, attemptId) => {
              if (next === "publication") openRealizationFocus("publication", attemptId, "bilan");
              else if (next === "execution") openRealizationFollowup(attemptId);
              else openTravailWithRealization({ attemptId, intent: "return" });
            }}
            mode="execution"
            focusContractId={executionContractId}
            onInspectionChange={setExecutionInspecting}
            onInstructionChange={setExecutionInstruction}
            followupAttemptId={searchParams.get("surface") === "execution" && searchParams.get("suivi") === "1" ? searchParams.get("attempt") : null}
            onFollowupNavigation={(attemptId, open) => {
              const href = buildSurfaceUrl("execution", null, attemptId);
              const url = new URL(href, "http://127.0.0.1");
              if (open) url.searchParams.set("suivi", "1");
              router.replace(`${url.pathname}${url.search}`, { scroll: false });
            }}
            onSurfaceHero={setExecutionFollowHero}
            onDiscussWithNora={(att) => {
              openTravailWithRealization(att);
            }}
            onPilotConsulted={(item) => {
              const kind =
                item.kind === "execution" ||
                item.kind === "result" ||
                item.kind === "bilan" ||
                item.kind === "proof"
                  ? item.kind
                  : "execution";
              notePilotConsultation(
                recentItemFromAttemptConsultation({
                  kind,
                  attemptId: item.attemptId,
                  title: item.title,
                  refLabel: item.refLabel ?? null,
                  resourceKey: item.resourceKey ?? null,
                  resultId: item.resultId ?? null,
                }),
              );
            }}
          />
        </div>
      ) : null}

      {surface === "publication" ? (
        <div data-testid="publication-surface-ml5">
          <CursorRealizationSurface
            projectId={params.projectId}
            projectName={projectName}
            onOpenSurface={(next, attemptId) => {
              if (next === "publication") openRealizationFocus("publication", attemptId, "bilan");
              else if (next === "execution") openRealizationFollowup(attemptId);
              else openTravailWithRealization({ attemptId, intent: "return" });
            }}
            mode="results"
            onDiscussWithNora={(att) => {
              openTravailWithRealization(att);
            }}
            onPilotConsulted={(item) => {
              const kind =
                item.kind === "execution" ||
                item.kind === "result" ||
                item.kind === "bilan" ||
                item.kind === "proof"
                  ? item.kind
                  : "result";
              notePilotConsultation(
                recentItemFromAttemptConsultation({
                  kind,
                  attemptId: item.attemptId,
                  title: item.title,
                  refLabel: item.refLabel ?? null,
                  resourceKey: item.resourceKey ?? null,
                  resultId: item.resultId ?? null,
                }),
              );
            }}
          />
        </div>
      ) : null}

      {surface === "journal" ? (
        <ProjectJournal
          subjects={(knowledge?.subjects ?? []).map((s) => ({
            id: s.id,
            title: s.title,
            status: s.status,
            parentSubjectId: s.parentSubjectId ?? null,
            originatedFromSubjectId: s.originatedFromSubjectId,
            summary: s.summary ?? null,
          }))}
          acquis={knowledge?.acquis ?? []}
          openPoints={knowledge?.openPoints ?? []}
          continuityLoading={journalContinuity === "loading" || activityFreshness === "loading"}
          continuityUnavailable={journalContinuity === "unavailable"}
          onRetryContinuity={() => {
            void refreshJournalContinuity(projectIdRef.current);
          }}
          decisions={journalDecisions}
          restrictions={journalRestrictions}
          sourceLinks={journalSources}
          contradictions={journalContradictions}
          initialNav={journalNav}
          onNavChange={setJournalNav}
          onOpenContract={(contractId) => {
            setExecutionContractId(contractId);
            selectSurface("execution");
          }}
          onOpenMessage={(messageId) => {
            // The message id is in the URL and in state before Travail paints, so end-scroll cannot win.
            selectSurface("travail", messageId);
            const navGen = surfaceNavGenRef.current;
            void (async () => {
              const local = messages.find((m) => m.id === messageId);
              if (!local) {
                const res = await fetch(
                  `/api/projects/${params.projectId}/messages/${encodeURIComponent(messageId)}`,
                );
                const body = (await res.json().catch(() => ({}))) as {
                  status?: string;
                  reason?: string;
                  message?: {
                    messageId: string;
                    role: string;
                    content: string;
                    status: string;
                    createdAt?: string;
                    ordinal?: number;
                  };
                };
                if (!res.ok || !body.message) {
                  if (navGen !== surfaceNavGenRef.current) return;
                  setFocusStatus(
                    body.reason ?? "Message introuvable ou accès refusé — retour Journal possible.",
                  );
                  return;
                }
                // E06-04 — prefer canonical reload; otherwise insert by createdAt (never append blindly).
                const prepId = preparationIdRef.current;
                let reloaded = false;
                if (prepId) {
                  const listRes = await fetch(`/api/preparations/${prepId}/messages`);
                  if (listRes.ok) {
                    const listBody = (await listRes.json().catch(() => ({}))) as {
                      messages?: Msg[];
                    };
                    const rows = Array.isArray(listBody)
                      ? (listBody as unknown as Msg[])
                      : Array.isArray(listBody.messages)
                        ? listBody.messages
                        : null;
                    if (rows && rows.some((m) => m.id === messageId)) {
                      setMessages(
                        rows.map((m) => ({
                          id: m.id,
                          role: m.role,
                          content: m.content,
                          status: m.status,
                          systemNotice: m.systemNotice,
                          createdAt:
                            typeof m.createdAt === "string"
                              ? m.createdAt
                              : m.createdAt
                                ? new Date(m.createdAt as unknown as string).toISOString()
                                : undefined,
                        })),
                      );
                      reloaded = true;
                    }
                  }
                }
                if (!reloaded) {
                  const fetched: Msg = {
                    id: body.message.messageId,
                    role: body.message.role,
                    content: body.message.content,
                    status: body.message.status,
                    createdAt: body.message.createdAt,
                  };
                  const targetT = fetched.createdAt ? Date.parse(fetched.createdAt) : Number.NaN;
                  if (!Number.isFinite(targetT)) {
                    setFocusStatus(
                      "Message exact chargé — horodatage absent ; chronologie non inventée.",
                    );
                  }
                  setMessages((prev) => {
                    if (prev.some((m) => m.id === fetched.id)) return prev;
                    if (!Number.isFinite(targetT)) return [...prev, fetched];
                    const insertAt = prev.findIndex((m) => {
                      const t = m.createdAt ? Date.parse(m.createdAt) : Number.NaN;
                      return Number.isFinite(t) && t > targetT;
                    });
                    if (insertAt < 0) return [...prev, fetched];
                    const copy = prev.slice();
                    copy.splice(insertAt, 0, fetched);
                    return copy;
                  });
                }
              }
              // Preserve draft + journalNav; never auto-send. Surface already switched above.
              if (navGen !== surfaceNavGenRef.current) return;
              setFocusMessageId(messageId);
            })();
          }}
          onOpenDocument={(documentId, revisionId) => {
            // J-C14 — open exact D4 revision in Travail viewer (same continuity pattern as message).
            // Navigate immediately so URL+surface stay aligned; a stale ?surface=journal with
            // React surface=travail makes the Journal rail a same-URL no-op (CI retour-nav).
            // Preserve journalNav; do not invent content if D4 refuses.
            selectSurface("travail");
            const titleHint =
              documents.find((d) => d.document.id === documentId)?.document.title ?? "Document";
            const seq = ++viewerRequestSeqRef.current;
            viewerOpenRef.current = true;
            commitViewer({
              kind: "document",
              documentId,
              title: titleHint,
              revisionId: revisionId ?? null,
              revisionNumber: null,
              versionSource: revisionId ? "exact" : "current",
              markdown: null,
              available: false,
              unavailableReason: "Vérification D4 de la révision citée…",
            });
            void fetchDocumentViewerViaD4({
              documentId,
              titleHint,
              revisionId: revisionId ?? null,
              versionSource: revisionId ? "exact" : "current",
              seq,
              projectIdAtStart: params.projectId,
            });
            const match = documents.find((d) => d.document.id === documentId);
            if (match) setInspect(match);
          }}
          onBackToThread={() => selectSurface("travail")}
        />
      ) : null}
    </ProjectChrome>
  );
}
