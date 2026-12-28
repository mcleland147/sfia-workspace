"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { SafeMarkdown } from "@/components/SafeMarkdown";
import { PreparationConversation } from "@/components/figma/PreparationConversation";
import {
  peekPendingImportedUploadIds,
  clearAcknowledgedImportedUploads,
  clearAcknowledgedReferencedSources,
  composerTurnIdentity,
  peekReferencedImportedSources,
  admissionFromHttpResponse,
  prepPendingStorageKey,
  restorePendingComposerPayload,
  readComposerUploads,
  type ComposerAdmissionResult,
} from "@/components/figma/imported-source-client";
import { ImportedSourcesLibrary } from "@/components/imported-sources/ImportedSourcesLibrary";
import { type ThreadPendingTurn } from "@/domains/pilotage/thread-recovery";
import { activityPageQuery, followTurnActivity } from "@/domains/conversation/activity-client";
import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
import { PreparationProposal } from "@/components/figma/PreparationProposal";
import { SasCreateProgressPopup } from "@/components/figma/SasCreateProgressPopup";
import { contextPreloadVerdict } from "@/lib/project-projection-sync";
import type { InitialQualificationProjection } from "@/domains/pilotage/initial-qualification-types";
import { ProjectJournal } from "@/components/figma/ProjectJournal";
import {
  DocumentHistory,
  DocumentInspector,
  DocumentLibrary,
  type RevisionRow,
} from "@/components/figma/DocumentSurfaces";
import {
  inspectedCreatePayload,
  type PreparationProjection,
} from "@/domains/preparation/projection";
import {
  resolveSasPresentationStage,
  sasPresentationCopy,
} from "@/components/figma/sas-presentation";
import { activityReadStillApplies } from "@/domains/conversation/activity-labels";
import {
  clearPrepComposerDraft,
  readPrepComposerDraft,
  studioClientLane,
  writePrepComposerDraft,
} from "@/domains/conversation/composer-draft";

type Msg = {
  id: string;
  role: string;
  content: string;
  status: string;
  turnCommandId?: string | null;
  activityStartedAt?: string | null;
  activityClosedAt?: string | null;
  turnStatus?: string | null;
};
type Doc = {
  document: { id: string; title: string; projectId: string | null };
  latestRevision: {
    id: string;
    revisionNumber: number;
    status: string;
    contentMarkdown: string;
  } | null;
};
type Knowledge = {
  subjects: Array<{
    id: string;
    title: string;
    status: string;
    parentSubjectId?: string | null;
    originatedFromSubjectId: string | null;
  }>;
  acquis: Array<{ id: string; kind: string; statement: string; status: string; subjectId: string | null; provenanceJson: string }>;
  openPoints: Array<{ id: string; statement: string; status: string; subjectId: string | null }>;
};

type Surface = "travail" | "journal" | "document";

export default function PreparationPage() {
  const params = useParams<{ preparationId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const preparationId = params.preparationId;
  const isResumedPrep =
    searchParams.get("resume") === "1" || searchParams.get("from") === "portfolio";
  const [revRows, setRevRows] = useState<RevisionRow[]>([]);
  const [docViewMode, setDocViewMode] = useState<"read" | "edit">("read");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [docs, setDocs] = useState<Doc[]>([]);
  const [knowledge, setKnowledge] = useState<Knowledge | null>(null);
  const [draft, setDraft] = useState("");
  const [pilotId, setPilotId] = useState<string | null>(null);
  const draftVersionRef = useRef(0);
  const [docText, setDocText] = useState("# Notes du sas\n");
  const [docId, setDocId] = useState<string | undefined>();
  const [baseRevisionId, setBaseRevisionId] = useState<string | undefined>();
  const [previewName, setPreviewName] = useState("");
  const [previewSummary, setPreviewSummary] = useState("");
  const [creationRevision, setCreationRevision] = useState(1);
  const [projection, setProjection] = useState<PreparationProjection | null>(null);
  const [projectionFreshness, setProjectionFreshness] = useState<
    "current" | "stale" | "unavailable" | "legacy"
  >("legacy");
  const [projectId, setProjectId] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [noraActivity, setNoraActivity] = useState<"idle" | "preparing" | "error">("idle");
  const [busy, setBusy] = useState(false);
  /** Optimistic true so sas mic is usable; capability may demote to false. */
  const [dictationEnabled, setDictationEnabled] = useState(true);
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
  const [surface, setSurface] = useState<Surface>(
    searchParams.get("importedSource") ? "document" : "travail",
  );
  const [inspectDocId, setInspectDocId] = useState<string | null>(null);
  const [diffText, setDiffText] = useState("");
  const [splitSubjectId, setSplitSubjectId] = useState<string | null>(null);
  const [splitTitle, setSplitTitle] = useState("");
  const [splitAcquis, setSplitAcquis] = useState<string[]>([]);
  /** Stable creation intent — key survives retry/timeout until AVAILABLE or explicit new intent. */
  type CreateIntent = { key: string; contentSnapshot: string; title: string };
  type ReviseIntent = {
    key: string;
    documentId: string;
    baseRevisionId: string;
    contentSnapshot: string;
  };
  const [createDocIntent, setCreateDocIntent] = useState<CreateIntent | null>(null);
  const [reviseIntent, setReviseIntent] = useState<ReviseIntent | null>(null);
  /** Refs avoid double-click minting two keys before React state commits. */
  const createDocIntentRef = useRef<CreateIntent | null>(null);
  const reviseIntentRef = useRef<ReviseIntent | null>(null);
  /** Stable client turn key for the current draft — reused across network retries. */
  const messageTurnKeyRef = useRef<{ content: string; key: string } | null>(null);
  const activityPollEpochRef = useRef(0);
  const idempotencyKey = useMemo(() => `create-${preparationId}`, [preparationId]);
  /** Structured awaiting mission key from server — never parsed from Nora prose. */
  const [awaitingClientIntentKey, setAwaitingClientIntentKey] = useState<string | null>(null);
  const [createProgressVisible, setCreateProgressVisible] = useState(false);
  const [createProgressStep, setCreateProgressStep] = useState<1 | 2 | 3>(1);
  const [createProgressComplete, setCreateProgressComplete] = useState(false);
  const [createProgressQualification, setCreateProgressQualification] =
    useState<InitialQualificationProjection | null>(null);
  const [pendingNavigateProjectId, setPendingNavigateProjectId] = useState<string | null>(null);
  const [createContextLoad, setCreateContextLoad] = useState<
    "loading" | "ready" | "partial" | "failed"
  >("loading");
  /** RB-06 — UX min presentation for steps 2 and 3 (backend not delayed). Documented: 1200 ms. */
  const SAS_STEP_MIN_MS = 1200;
  const createProgressEnteredAtRef = useRef<number>(0);
  const createProgressDisplayStepRef = useRef<1 | 2 | 3>(1);
  const createProgressServerTerminalRef = useRef(false);
  const createProgressPreferReducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function stepFromQualification(iq: InitialQualificationProjection | null): 1 | 2 | 3 {
    if (!iq) return 1;
    if (
      iq.status === "PROPOSED" ||
      iq.status === "CLARIFICATION" ||
      iq.status === "FAILED"
    ) {
      return 3;
    }
    if (
      iq.status === "RUNNING" ||
      iq.phase === "ANALYZING" ||
      iq.phase === "PUBLISHING" ||
      iq.status === "PENDING" ||
      iq.status === "UNKNOWN"
    ) {
      return 2;
    }
    return 2;
  }

  function isTerminalQualification(iq: InitialQualificationProjection | null): boolean {
    return (
      iq?.status === "PROPOSED" ||
      iq?.status === "CLARIFICATION" ||
      iq?.status === "FAILED"
    );
  }

  useEffect(() => {
    if (!createProgressVisible || !pendingNavigateProjectId) return;
    let cancelled = false;
    setCreateContextLoad("loading");
    void fetch(`/api/projects/${pendingNavigateProjectId}`)
      .then(async (res) => {
        if (cancelled) return;
        let body: {
          project?: { id?: string | null } | null;
          knowledge?: unknown;
          activity?: unknown;
        } | null = null;
        try {
          body = (await res.json()) as typeof body;
        } catch {
          body = null;
        }
        if (cancelled) return;
        setCreateContextLoad(
          contextPreloadVerdict({
            expectedProjectId: pendingNavigateProjectId,
            httpOk: res.ok,
            body,
          }),
        );
      })
      .catch(() => {
        if (!cancelled) setCreateContextLoad("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [createProgressVisible, pendingNavigateProjectId]);

  // RB-05/06/07 — drive popup from server qualification + UX min presentation for steps 2/3.
  // Backend is never artificially slowed; only the displayed step advances after min dwell.
  useEffect(() => {
    if (!createProgressVisible || !pendingNavigateProjectId) return;
    let cancelled = false;
    let intervalId = 0;
    let dwellTimer = 0;
    createProgressEnteredAtRef.current = Date.now();
    createProgressDisplayStepRef.current = 2;
    createProgressServerTerminalRef.current = false;
    setCreateProgressStep(2);
    setCreateProgressComplete(false);

    const minMs = createProgressPreferReducedMotion ? 0 : SAS_STEP_MIN_MS;

    const applyDisplay = (serverStep: 1 | 2 | 3, terminal: boolean) => {
      const now = Date.now();
      const elapsed = now - createProgressEnteredAtRef.current;
      const current = createProgressDisplayStepRef.current;

      if (terminal) {
        createProgressServerTerminalRef.current = true;
        // Ensure step 2 was presented for minMs, then step 3 for minMs, then complete.
        if (current < 2) {
          createProgressDisplayStepRef.current = 2;
          createProgressEnteredAtRef.current = now;
          setCreateProgressStep(2);
          setCreateProgressComplete(false);
          return;
        }
        if (current === 2) {
          if (elapsed < minMs) {
            if (dwellTimer) window.clearTimeout(dwellTimer);
            dwellTimer = window.setTimeout(() => {
              if (cancelled) return;
              createProgressDisplayStepRef.current = 3;
              createProgressEnteredAtRef.current = Date.now();
              setCreateProgressStep(3);
              setCreateProgressComplete(false);
              if (dwellTimer) window.clearTimeout(dwellTimer);
              dwellTimer = window.setTimeout(() => {
                if (cancelled) return;
                setCreateProgressComplete(true);
              }, minMs);
            }, minMs - elapsed);
            return;
          }
          createProgressDisplayStepRef.current = 3;
          createProgressEnteredAtRef.current = now;
          setCreateProgressStep(3);
          setCreateProgressComplete(false);
          if (dwellTimer) window.clearTimeout(dwellTimer);
          dwellTimer = window.setTimeout(() => {
            if (cancelled) return;
            setCreateProgressComplete(true);
          }, minMs);
          return;
        }
        // current === 3
        if (elapsed < minMs) {
          if (dwellTimer) window.clearTimeout(dwellTimer);
          dwellTimer = window.setTimeout(() => {
            if (cancelled) return;
            setCreateProgressComplete(true);
          }, minMs - elapsed);
          return;
        }
        setCreateProgressComplete(true);
        return;
      }

      // Non-terminal: show server step but never skip ahead of min dwell on step 2.
      if (serverStep >= 2 && current === 1) {
        createProgressDisplayStepRef.current = 2;
        createProgressEnteredAtRef.current = now;
        setCreateProgressStep(2);
        return;
      }
      if (serverStep !== current) {
        setCreateProgressStep((prev) => (prev === serverStep ? prev : serverStep));
        createProgressDisplayStepRef.current = serverStep;
        createProgressEnteredAtRef.current = now;
      }
    };

    const tick = async () => {
      const recon = await fetch(
        `/api/projects/${pendingNavigateProjectId}/initial-qualification/reconcile`,
        { method: "POST" },
      );
      if (cancelled) return;
      if (recon.ok) {
        const body = (await recon.json()) as {
          initialQualification?: InitialQualificationProjection | null;
        };
        const iq = body.initialQualification;
        if (iq) {
          const nextStep = stepFromQualification(iq);
          const terminal = isTerminalQualification(iq);
          setCreateProgressQualification((prev) =>
            prev?.status === iq.status &&
            prev?.phase === iq.phase &&
            prev?.composerLockReason === iq.composerLockReason
              ? prev
              : iq,
          );
          applyDisplay(nextStep, terminal);
          if (terminal && intervalId) {
            window.clearInterval(intervalId);
            intervalId = 0;
          }
        }
      }
    };
    intervalId = window.setInterval(() => void tick(), 1500);
    void tick();
    return () => {
      cancelled = true;
      if (intervalId) window.clearInterval(intervalId);
      if (dwellTimer) window.clearTimeout(dwellTimer);
    };
  }, [createProgressVisible, pendingNavigateProjectId, createProgressPreferReducedMotion]);

  function rememberCreateIntent(next: CreateIntent | null) {
    createDocIntentRef.current = next;
    setCreateDocIntent(next);
  }
  function rememberReviseIntent(next: ReviseIntent | null) {
    reviseIntentRef.current = next;
    setReviseIntent(next);
  }

  const reloadKnowledge = useCallback(async () => {
    const res = await fetch(`/api/preparations/${preparationId}/knowledge`);
    if (res.ok) {
      const j = await res.json();
      setKnowledge(j.knowledge ?? null);
    }
  }, [preparationId]);

  function persistPrepDraft(text: string) {
    try {
      sessionStorage.setItem(`sfia.prep.draft-fallback:${preparationId}`, text);
    } catch {
      /* local draft aid only */
    }
    if (!pilotId) return;
    draftVersionRef.current += 1;
    const prior = readPrepComposerDraft({ pilotId, preparationId });
    writePrepComposerDraft({
      schemaVersion: "e05-prep-composer-draft-v1",
      pilotId,
      preparationId,
      lane: studioClientLane(),
      text,
      version: draftVersionRef.current,
      sentVersion: prior?.sentVersion ?? null,
      updatedAt: new Date().toISOString(),
    });
  }

  const reload = useCallback(async () => {
    const res = await fetch(`/api/preparations/${preparationId}`);
    if (res.status === 401) {
      router.push("/login");
      return;
    }
    const j = await res.json();
    const sessionPilotId =
      typeof j.session?.pilotId === "string" && j.session.pilotId.trim()
        ? String(j.session.pilotId)
        : null;
    setPilotId(sessionPilotId);
    if (sessionPilotId) {
      const record = readPrepComposerDraft({
        pilotId: sessionPilotId,
        preparationId,
      });
      let restoredPending: ThreadPendingTurn | null = null;
      try {
        const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
        restoredPending = rawPending ? (JSON.parse(rawPending) as ThreadPendingTurn) : null;
      } catch {
        restoredPending = null;
      }
      if (restoredPending?.payloadCaptured === true && restoredPending.content != null) {
        const fallback = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
        const recorded = record?.pilotId === sessionPilotId ? record.text : null;
        const newerDraft = [fallback, recorded].find((value) => Boolean(value && value.trim()));
        const restoredDraft = newerDraft ?? restoredPending.content;
        setDraft((current) => (current.trim() ? current : restoredDraft));
        restorePendingComposerPayload(preparationId, restoredPending);
        messageTurnKeyRef.current = {
          content:
            restoredPending.turnIdentity ||
            composerTurnIdentity({
              text: restoredPending.content,
              uploadIds: restoredPending.importedUploadIds ?? [],
              references: (restoredPending.referencedImportedSources ?? []).map((row) => ({
                sourceId: row.sourceId,
                contentSha256: row.expectedSha256,
              })),
            }),
          key: restoredPending.clientTurnKey,
        };
        window.dispatchEvent(new Event("sfia-restore-composer-payload"));
        window.dispatchEvent(new Event("sfia-reference-imported-source"));
      } else if (record && record.pilotId === sessionPilotId) {
        setDraft(record.text ?? "");
        draftVersionRef.current = record.version;
      } else if (!sessionStorage.getItem(prepPendingStorageKey(preparationId))) {
        setDraft((current) => current);
      }
    } else {
      try {
        const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
        const restoredPending = rawPending ? (JSON.parse(rawPending) as ThreadPendingTurn) : null;
        if (restoredPending?.payloadCaptured === true) {
          const fallback = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
          const restoredDraft = fallback?.trim() ? fallback : restoredPending.content;
          setDraft((current) => (current.trim() ? current : restoredDraft));
        } else if (!restoredPending) {
          setDraft("");
          draftVersionRef.current = 0;
        }
      } catch {
        setDraft("");
        draftVersionRef.current = 0;
      }
    }
    setMessages(j.messages ?? []);
    setDocs(j.documents ?? []);
    setPreviewName(j.preparation?.previewName ?? "");
    setPreviewSummary(j.preparation?.previewSummary ?? "");
    setCreationRevision(j.preparation?.creationRevision ?? 1);
    const nextProjection = (j.projection as PreparationProjection | null | undefined) ?? null;
    setProjection(nextProjection);
    setProjectionFreshness(
      nextProjection
        ? "current"
        : j.preparation?.previewName || j.preparation?.previewSummary
          ? "legacy"
          : "legacy",
    );
    setProjectId(j.project?.id ?? null);
    const awaiting = j.awaitingMission as
      | { clientIntentKey?: string; status?: string }
      | null
      | undefined;
    setAwaitingClientIntentKey(
      awaiting?.status === "AWAITING_PILOT_ACT" && awaiting.clientIntentKey
        ? awaiting.clientIntentKey
        : null,
    );
    const first = j.documents?.[0];
    // While a create intent is open (e.g. ACK lost after server commit), do NOT adopt
    // docId from a background reload. Adopting would hide the intent key and divert the
    // next save into the revise path (new revsave key) instead of replaying the same
    // creation correlation key. Docs list still updates above so the user can see truth.
    if (first && !createDocIntentRef.current) {
      setDocId(first.document.id);
      setDocText(first.latestRevision?.contentMarkdown ?? docText);
      setBaseRevisionId(first.latestRevision?.id);
    }
    await reloadKnowledge();
  }, [preparationId, router, docText, reloadKnowledge]);

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preparationId]);

  useLayoutEffect(() => {
    try {
      const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
      if (!rawPending) return;
      const restoredPending = JSON.parse(rawPending) as ThreadPendingTurn;
      if (restoredPending.payloadCaptured !== true) return;
      const currentDraft = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
      const restoredDraft = currentDraft?.trim() ? currentDraft : restoredPending.content;
      setDraft((current) => (current.trim() ? current : restoredDraft));
      restorePendingComposerPayload(preparationId, restoredPending);
      messageTurnKeyRef.current = {
        content:
          restoredPending.turnIdentity ||
          composerTurnIdentity({
            text: restoredPending.content,
            uploadIds: restoredPending.importedUploadIds ?? [],
            references: (restoredPending.referencedImportedSources ?? []).map((row) => ({
              sourceId: row.sourceId,
              contentSha256: row.expectedSha256,
            })),
          }),
        key: restoredPending.clientTurnKey,
      };
      window.dispatchEvent(new Event("sfia-restore-composer-payload"));
      window.dispatchEvent(new Event("sfia-reference-imported-source"));
    } catch {
      /* pending restore is local; durable truth stays on the server */
    }
  }, [preparationId]);

  useEffect(() => {
    try {
      const pendingRaw = sessionStorage.getItem(prepPendingStorageKey(preparationId));
      if (pendingRaw) return;
      const fallback = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
      if (fallback != null) setDraft(fallback);
    } catch {
      /* local draft aid only */
    }
  }, [preparationId]);

  useEffect(() => {
    if (surface !== "travail") return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch(
          `/api/preparations/${preparationId}/dictation/capability`,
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
  }, [preparationId, surface]);

  async function sendMessage(): Promise<ComposerAdmissionResult> {
    let pendingUploads = peekPendingImportedUploadIds(preparationId);
    let pendingRefs = peekReferencedImportedSources(preparationId);
    try {
      const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
      if (rawPending) {
        const stored = JSON.parse(rawPending) as ThreadPendingTurn;
        if (stored.payloadCaptured === true) {
          if (pendingUploads.length === 0 && (stored.importedUploadIds?.length ?? 0) > 0) {
            pendingUploads = stored.importedUploadIds ?? [];
          }
          if (pendingRefs.length === 0 && (stored.referencedImportedSources?.length ?? 0) > 0) {
            pendingRefs = (stored.referencedImportedSources ?? []).map((row) => ({
              sourceId: row.sourceId,
              filename: row.filename || row.sourceId,
              contentSha256: row.expectedSha256,
            }));
          }
        }
      }
    } catch {
      /* pending restore is best-effort; send still uses the live composer payload */
    }
    let capturedPending: ThreadPendingTurn | null = null;
    try {
      const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
      capturedPending = rawPending ? (JSON.parse(rawPending) as ThreadPendingTurn) : null;
    } catch {
      capturedPending = null;
    }
    const pendingReplay =
      capturedPending?.payloadCaptured === true &&
      (!draft.trim() || draft.trim() === capturedPending.content.trim());
    if (
      !draft.trim() &&
      !pendingReplay &&
      pendingUploads.length === 0 &&
      pendingRefs.length === 0
    ) {
      return { status: "REJECTED", reason: "empty" };
    }
    setBusy(true);
    setNoraActivity("preparing");
    setLiveActivityEvents([]);
    setLiveActivityHeadline("Nora prépare une réponse…");
    let text = (pendingReplay ? capturedPending?.content ?? draft : draft).trim();
    let turnIdentity = composerTurnIdentity({
      text,
      uploadIds: pendingUploads,
      references: pendingRefs,
    });
    try {
      const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
      if (rawPending) {
        const stored = JSON.parse(rawPending) as ThreadPendingTurn;
        if (stored.payloadCaptured === true) {
          const storedIdentity =
            stored.turnIdentity ||
            composerTurnIdentity({
              text: stored.content,
              uploadIds: stored.importedUploadIds ?? [],
              references: (stored.referencedImportedSources ?? []).map((row) => ({
                sourceId: row.sourceId,
                contentSha256: row.expectedSha256,
              })),
            });
          if (storedIdentity === turnIdentity) {
            text = stored.content;
            pendingUploads = stored.importedUploadIds ?? pendingUploads;
            pendingRefs = (stored.referencedImportedSources ?? []).map((row) => ({
              sourceId: row.sourceId,
              filename: row.filename || row.sourceId,
              contentSha256: row.expectedSha256,
            }));
            turnIdentity = storedIdentity;
            messageTurnKeyRef.current = { content: storedIdentity, key: stored.clientTurnKey };
          }
        }
      }
    } catch {
      /* replay uses the live composer payload only when no captured pending exists */
    }
    if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== turnIdentity) {
      messageTurnKeyRef.current = {
        content: turnIdentity,
        key:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? `turn-${crypto.randomUUID()}`
            : `turn-${preparationId}-${Date.now()}`,
      };
    }
    const clientTurnKey = messageTurnKeyRef.current.key;
    const submittedUploads = [...pendingUploads];
    const submittedRefs = pendingRefs
      .filter((row) => row.sourceId && row.contentSha256)
      .map((row) => ({
        sourceId: row.sourceId,
        expectedSha256: row.contentSha256,
        filename: row.filename,
        family: row.family,
      }));
    const submittedUploadSnapshot = readComposerUploads(preparationId)
      .filter((item) => item.uploadId && submittedUploads.includes(item.uploadId))
      .map((item) => ({
        uploadId: item.uploadId!,
        filename: item.filename,
        family: item.family,
        byteSize: item.byteSize,
      }));
    const rememberPrepPending = () => {
      const pending: ThreadPendingTurn = {
        content: text,
        clientTurnKey,
        clientCommandKey: clientTurnKey,
        payloadCaptured: true,
        turnIdentity,
        importedUploadIds: submittedUploads,
        importedUploads: submittedUploadSnapshot,
        referencedImportedSources: submittedRefs,
      };
      sessionStorage.setItem(prepPendingStorageKey(preparationId), JSON.stringify(pending));
    };
    // Message and attachments leave the composer on a valid send; payload stays until ACK.
    const optimisticId = `local:${clientTurnKey}`;
    const optimisticUploads = submittedUploadSnapshot.map((item) => ({
      filename: item.filename,
      family: item.family || "fichier",
      userStatusLabel: "envoi en cours",
    }));
    const optimisticRefs = submittedRefs.map(
      (item) => `${item.filename} (${item.family || "fichier"}, référence conservée)`,
    );
    const optimisticAttachments = [
      ...optimisticUploads.map(
        (source) => `${source.filename} (${source.family}, ${source.userStatusLabel})`,
      ),
      ...optimisticRefs,
    ];
    const optimisticContent =
      optimisticAttachments.length > 0
        ? `${text.trim() || "(aucune instruction textuelle)"}\n[Pièces rattachées à ce message — réception, pas une lecture: ${optimisticAttachments.join(" ; ")}]`
        : text;
    setMessages((prev) => {
      if (prev.some((m) => m.id === optimisticId)) return prev;
      return [
        ...prev,
        { id: optimisticId, role: "user", content: optimisticContent, status: "PENDING_LOCAL" },
      ];
    });
    setDraft((current) => (current.trim() === text ? "" : current));
    persistPrepDraft("");
    let knownTurnCommandId: string | null = null;
    const pollEpoch = ++activityPollEpochRef.current;
    const follower = followTurnActivity({
      hidden: () => document.hidden,
      resolveTurn: async (signal) => {
        if (knownTurnCommandId) return knownTurnCommandId;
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
        `/api/preparations/${preparationId}/turns/${turnId}/activity${activityPageQuery(after)}`,
      acceptTurn: (turnReceived) =>
        activityReadStillApplies({
          epochAtStart: pollEpoch,
          epochNow: activityPollEpochRef.current,
          scopeAtStart: preparationId,
          scopeNow: preparationId,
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
    let admission: ComposerAdmissionResult = { status: "UNKNOWN" };
    rememberPrepPending();
    try {
      const res = await fetch(`/api/preparations/${preparationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: text,
          clientTurnKey,
          correlationKey: clientTurnKey,
          importedUploadIds: submittedUploads,
          referencedImportedSources: submittedRefs.map((row) => ({
            sourceId: row.sourceId,
            expectedSha256: row.expectedSha256,
          })),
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
        messageTurnKeyRef.current = null;
        setDraft((current) => (current.trim() === text || current.trim() === "" ? "" : current));
        const fallback = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
        if (fallback == null || fallback.trim() === text) {
          sessionStorage.removeItem(`sfia.prep.draft-fallback:${preparationId}`);
          if (pilotId) {
            clearPrepComposerDraft({ pilotId, preparationId });
            draftVersionRef.current = 0;
          }
        }
        clearAcknowledgedImportedUploads(preparationId, submittedUploads);
        clearAcknowledgedReferencedSources(
          preparationId,
          submittedRefs.map((row) => row.sourceId),
        );
        sessionStorage.removeItem(prepPendingStorageKey(preparationId));
        setMessages((j.messages as typeof messages) ?? []);
        setNoraActivity("idle");
        setLiveActivityHeadline("");
        const mp = j.missionProjection as
          | { clientIntentKey?: string; status?: string }
          | null
          | undefined;
        setAwaitingClientIntentKey(
          mp?.status === "AWAITING_PILOT_ACT" && mp.clientIntentKey
            ? mp.clientIntentKey
            : null,
        );
        const documentSave = j.documentSave as
          | { status?: string; documentId?: string; revisionNumber?: number; reason?: string }
          | undefined;
        const prepProj = j.preparationProjection as
          | { status?: string; assessment?: string; revision?: number }
          | null
          | undefined;
        if (prepProj?.status === "UNAVAILABLE") {
          setProjectionFreshness("unavailable");
        }
        // RB-04 — pilot-facing status stays métier; never dump SDK / policy / mode codes.
        const turnStatus = String(j.status ?? "").trim();
        const docPart =
          documentSave?.status === "AVAILABLE"
            ? `Document disponible (v${documentSave.revisionNumber ?? "?"})`
            : documentSave?.status === "CONFLICT"
              ? "Conflit documentaire"
              : "";
        // IT-01 — the assistant message itself marks completion; no redundant
        // « Réponse disponible » when nothing else is useful to say.
        setStatus(docPart);
        await reload();
      } else {
        setNoraActivity("idle");
        rememberPrepPending();
        setDraft((current) => (current.trim() ? current : text));
        if (!sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`)?.trim()) {
          persistPrepDraft(text);
        }
        // Keep turn key on network/conflict so retry reuses the same intention.
        const cat = String(j.errorCategory ?? j.error ?? "échec message");
        setStatus(
          res.status === 409
            ? `${cat} — intention de tour conservée`
            : cat,
        );
      }
    } catch {
      setNoraActivity("idle");
      rememberPrepPending();
      setDraft((current) => (current.trim() ? current : text));
      if (!sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`)?.trim()) {
        persistPrepDraft(text);
      }
      // Keep clientTurnKey — network failure must not mint a new intention.
      setStatus("échec réseau — intention de tour conservée");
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

  async function saveDoc() {
    const title = "Document du sas";
    // Existing document saves use a distinct revise-via-save key bound to doc+base intent
    if (docId) {
      let intent = reviseIntentRef.current;
      if (
        intent &&
        (intent.documentId !== docId ||
          intent.baseRevisionId !== (baseRevisionId ?? "") ||
          intent.contentSnapshot !== docText)
      ) {
        if (intent.contentSnapshot !== docText && intent.documentId === docId) {
          setStatus(
            "CONFLICT: contenu modifié pour la même intention de sauvegarde — annuler l'intention ou restaurer le payload",
          );
          return;
        }
        intent = null;
      }
      if (!intent) {
        intent = {
          key:
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? `revsave-${crypto.randomUUID()}`
              : `revsave-${docId}-${Math.random().toString(36).slice(2)}`,
          documentId: docId,
          baseRevisionId: baseRevisionId ?? "",
          contentSnapshot: docText,
        };
        rememberReviseIntent(intent);
      }
      setBusy(true);
      try {
        const res = await fetch(`/api/preparations/${preparationId}/documents`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            contentMarkdown: intent.contentSnapshot,
            documentId: docId,
            correlationKey: intent.key,
          }),
        });
        const j = await res.json();
        if (j.status === "AVAILABLE") {
          setDocId(j.documentId);
          setBaseRevisionId(j.revisionId);
          rememberReviseIntent(null);
          rememberCreateIntent(null);
          setStatus(
            j.idempotentReplay
              ? `Document AVAILABLE (rejeu idempotent) rev ${j.revisionNumber}`
              : `Document AVAILABLE rev ${j.revisionNumber}`,
          );
          await reload();
        } else if (j.status === "CONFLICT") {
          setStatus(`CONFLICT document: ${j.reason ?? "version ou corrélation"} — clé conservée`);
        } else if (j.status === "UNKNOWN") {
          setStatus(`Document UNKNOWN: ${j.reason ?? "réconciliation"} — retry avec la même clé`);
        } else setStatus(`Document ${j.status}: ${j.reason ?? ""}`);
      } catch {
        setStatus("Échec réseau / ACK perdu — intention et clé conservées pour retry");
      } finally {
        setBusy(false);
      }
      return;
    }

    // Creation intent: one key until AVAILABLE; payload change refused without new intent
    let intent = createDocIntentRef.current;
    if (intent && intent.contentSnapshot !== docText) {
      setStatus(
        "CONFLICT: payload modifié pour la même intention de création — conserver le texte ou démarrer une nouvelle intention",
      );
      return;
    }
    if (!intent) {
      intent = {
        key:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? `create-doc-${crypto.randomUUID()}`
            : `create-doc-${preparationId}-${Math.random().toString(36).slice(2)}`,
        contentSnapshot: docText,
        title,
      };
      rememberCreateIntent(intent);
    }

    setBusy(true);
    try {
      const res = await fetch(`/api/preparations/${preparationId}/documents`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: intent.title,
          contentMarkdown: intent.contentSnapshot,
          correlationKey: intent.key,
        }),
      });
      const j = await res.json();
      if (j.status === "AVAILABLE") {
        setDocId(j.documentId);
        setBaseRevisionId(j.revisionId);
        rememberCreateIntent(null);
        setStatus(
          j.idempotentReplay
            ? `Document AVAILABLE (rejeu idempotent) rev ${j.revisionNumber}`
            : `Document AVAILABLE rev ${j.revisionNumber}`,
        );
        await reload();
      } else if (j.status === "CONFLICT") {
        setStatus(`CONFLICT document: ${j.reason ?? "corrélation"} — clé d'intention conservée`);
      } else if (j.status === "UNKNOWN") {
        setStatus(`Document UNKNOWN: ${j.reason ?? "en vol"} — réessayer avec la même clé`);
      } else setStatus(`Document ${j.status}: ${j.reason ?? ""}`);
    } catch {
      setStatus("Échec réseau / ACK perdu — intention et clé conservées pour retry");
    } finally {
      setBusy(false);
    }
  }

  async function reviseDoc() {
    if (!docId || !baseRevisionId) {
      setStatus("Révision impossible: version de base inconnue");
      return;
    }
    let intent = reviseIntentRef.current;
    if (
      intent &&
      (intent.documentId !== docId ||
        intent.baseRevisionId !== baseRevisionId ||
        intent.contentSnapshot !== docText)
    ) {
      if (intent.contentSnapshot !== docText && intent.documentId === docId) {
        setStatus(
          "CONFLICT: contenu modifié pour la même intention de révision — clé non renouvelée automatiquement",
        );
        return;
      }
      intent = null;
    }
    if (!intent) {
      intent = {
        key:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? `rev-${crypto.randomUUID()}`
            : `rev-${Math.random().toString(36).slice(2)}`,
        documentId: docId,
        baseRevisionId,
        contentSnapshot: docText,
      };
      rememberReviseIntent(intent);
    }
    setBusy(true);
    try {
      const res = await fetch(`/api/preparations/${preparationId}/documents/${docId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "revise",
          baseRevisionId: intent.baseRevisionId,
          contentMarkdown: intent.contentSnapshot,
          correlationKey: intent.key,
          scope: "section",
        }),
      });
      const j = await res.json();
      if (j.status === "AVAILABLE") {
        setBaseRevisionId(j.revisionId);
        rememberReviseIntent(null);
        setStatus(`Révision AVAILABLE v${j.revisionNumber}`);
        await reload();
      } else if (j.status === "CONFLICT") {
        setStatus(
          `CONFLICT base périmée — attendu ${j.expectedBaseRevisionId}, actuel ${j.actualLatestRevisionId}`,
        );
      } else setStatus(`Révision ${j.status}: ${j.reason ?? ""}`);
    } catch {
      setStatus("Échec réseau / ACK perdu — intention de révision conservée");
    } finally {
      setBusy(false);
    }
  }

  function startNewCreateIntent() {
    rememberCreateIntent(null);
    setStatus("Nouvelle intention de création — prochaine sauvegarde générera une nouvelle clé");
  }

  async function compareLatestTwo() {
    if (!docId) return;
    const listRes = await fetch(`/api/preparations/${preparationId}/documents/${docId}`);
    const list = await listRes.json();
    const revs = (list.revisions ?? []).filter((r: { status: string }) => r.status === "AVAILABLE");
    if (revs.length < 2) {
      setStatus("Comparaison: moins de deux versions AVAILABLE");
      return;
    }
    const left = revs[revs.length - 2];
    const right = revs[revs.length - 1];
    const cmpRes = await fetch(
      `/api/preparations/${preparationId}/documents/${docId}?left=${left.id}&right=${right.id}`,
    );
    const cmp = await cmpRes.json();
    if (cmp.status === "AVAILABLE" && !cmp.diff?.degraded) {
      setDiffText(
        `v${cmp.left.revisionNumber} → v${cmp.right.revisionNumber}\n` +
          `+ ${cmp.diff.added.length} lignes\n- ${cmp.diff.removed.length} lignes\n` +
          `Ajouts:\n${cmp.diff.added.slice(0, 12).join("\n")}\n` +
          `Suppressions:\n${cmp.diff.removed.slice(0, 12).join("\n")}`,
      );
      setSurface("document");
      setStatus(`Diff v${cmp.left.revisionNumber}/v${cmp.right.revisionNumber}`);
    } else if (cmp.status === "DEGRADED" || cmp.diff?.degraded) {
      setDiffText("");
      setStatus(
        `Diff DEGRADED: ${cmp.reason ?? cmp.diff?.reason ?? "DIFF_BUDGET_EXCEEDED"} — comparaison détaillée impossible (pas un diff exhaustif)`,
      );
    } else setStatus(`Diff ${cmp.status}`);
  }

  /**
   * ML4C S02 — after lost ACK, reconcile with the same idempotency key before any new create.
   * Read-only GET; never mints a second mutation automatically.
   */
  async function reconcileCreateAfterAckLoss(key: string): Promise<string | null> {
    try {
      const res = await fetch(
        `/api/preparations/${preparationId}/reconcile?idempotencyKey=${encodeURIComponent(key)}`,
      );
      let j: {
        status?: string;
        projectId?: string;
        reason?: string;
      } = {};
      try {
        j = (await res.json()) as typeof j;
      } catch {
        j = {};
      }
      if (j.status === "ALREADY_CREATED" && j.projectId) {
        setProjectId(j.projectId);
        setAwaitingClientIntentKey(null);
        setStatus("ALREADY_CREATED (réconcilié après ACK perdu)");
        router.push(`/projects/${j.projectId}`);
        return j.projectId;
      }
      setStatus(
        `Réconciliation ${j.status ?? (res.ok ? "UNKNOWN" : `HTTP_${res.status}`)} — clé d'intention conservée`,
      );
      return null;
    } catch {
      setStatus("Réconciliation impossible (réseau) — clé d'intention conservée");
      return null;
    }
  }

  async function createProject() {
    const createPayload = inspectedCreatePayload(projection, previewName, previewSummary);
    if (!createPayload.ok) {
      setStatus("Précisez un nom de projet inspecté avant de créer — aucun titre inventé.");
      return;
    }
    setBusy(true);
    // Structured binding only — server verifies clientIntentKey against durable mission.
    const clientIntentKey = awaitingClientIntentKey ?? undefined;
    const key = clientIntentKey ? `d2:mission:${clientIntentKey}` : idempotencyKey;
    try {
      const res = await fetch(`/api/preparations/${preparationId}/create-project`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expectedCreationRevision: creationRevision,
          projectName: createPayload.projectName,
          previewSummary: createPayload.previewSummary,
          idempotencyKey: key,
          clientIntentKey,
        }),
      });
      let j: {
        status?: string;
        projectId?: string;
        reason?: string;
        missionBindingError?: string;
        initialQualification?: InitialQualificationProjection;
        missionContinue?: {
          continued?: boolean;
          documentSave?: { documentId?: string };
          reason?: string;
        };
      } = {};
      try {
        j = (await res.json()) as typeof j;
      } catch {
        j = {};
      }

      const bindErr = j.missionBindingError ? ` · bind ${j.missionBindingError}` : "";
      const cont =
        j.missionContinue?.continued && j.missionContinue?.documentSave?.documentId
          ? ` · doc ${j.missionContinue.documentSave.documentId}`
          : j.missionContinue?.reason
            ? ` · continue ${j.missionContinue.reason}`
            : "";
      if (j.status === "CONFLICT" && !j.projectId) {
        const reason =
          (j as { reason?: string }).reason ??
          "conflit de création — aucun projet supplémentaire créé";
        setStatus(
          reason.includes("name already used")
            ? "Ce nom est déjà utilisé pour un de vos projets. Choisissez un autre nom — Nora peut en proposer un."
            : `CONFLICT: ${reason}${bindErr}`,
        );
        await reload();
        return;
      }
      if (j.status || j.projectId) {
        setStatus(`${j.status ?? "OK"}${cont}${bindErr}`);
      }
      if (j.projectId && !j.missionBindingError) {
        setProjectId(j.projectId);
        setAwaitingClientIntentKey(null);
        // RB-05/06/07 — popup opens on step 2 (step 1 already done); UX dwell in effect.
        const iq = j.initialQualification ?? null;
        setCreateProgressQualification(iq);
        setCreateProgressComplete(false);
        setCreateProgressVisible(true);
        setPendingNavigateProjectId(j.projectId);
        setCreateProgressStep(2);
        return;
      }

      // No usable projectId in response (parse failure, opaque error, ACK truncated):
      // reconcile with the SAME key before any new create mutation.
      const recovered = await reconcileCreateAfterAckLoss(key);
      if (recovered) return;
      await reload();
    } catch {
      // Network throw after possible server commit — same key, reconcile only.
      const recovered = await reconcileCreateAfterAckLoss(key);
      if (!recovered) {
        setStatus("Échec réseau / ACK perdu — intention et clé conservées pour retry");
      }
    } finally {
      setBusy(false);
    }
  }

  async function renameSubject(subjectId: string, title: string) {
    const res = await fetch(`/api/preparations/${preparationId}/knowledge`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "rename", subjectId, newTitle: title }),
    });
    const j = await res.json();
    setStatus(`Sujet ${j.status}${j.title ? `: ${j.title}` : ""}`);
    await reloadKnowledge();
  }

  async function confirmSplit() {
    if (!splitSubjectId || !splitTitle.trim()) return;
    if (splitAcquis.length === 0) {
      setStatus("Séparation annulable: sélectionner au moins un acquis du Sujet source");
      return;
    }
    const res = await fetch(`/api/preparations/${preparationId}/knowledge`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "split",
        subjectId: splitSubjectId,
        newTitle: splitTitle,
        acquisIds: splitAcquis,
        openPointIds: [],
      }),
    });
    const j = await res.json();
    if (j.status === "AVAILABLE" && j.createdNewIdentity) {
      setStatus(`Séparation OK → ${j.newSubjectId} (nouvelle identité, filiation ${j.sourceSubjectId})`);
      setSplitSubjectId(null);
      setSplitTitle("");
      setSplitAcquis([]);
      await reloadKnowledge();
    } else {
      // Keep panel open on failure — no hidden mutation
      setStatus(`Séparation ${j.status}: ${j.reason ?? "échec"} — aucune mutation partielle`);
    }
  }

  async function loadRevisionHistory(documentId: string) {
    const res = await fetch(`/api/preparations/${preparationId}/documents/${documentId}`);
    if (!res.ok) {
      setRevRows([]);
      return;
    }
    const j = await res.json();
    const rows = (j.revisions ?? j.items ?? []) as Array<{
      id: string;
      revisionNumber: number;
      status: string;
      createdAt?: string;
    }>;
    setRevRows(
      rows.map((r) => ({
        id: r.id,
        revisionNumber: r.revisionNumber,
        status: r.status,
        createdAt: r.createdAt,
      })),
    );
  }

  const inspected = docs.find((d) => d.document.id === inspectDocId) ?? docs[0];
  const presentationStage = resolveSasPresentationStage({
    isResumed: isResumedPrep,
    assessment: projection?.suggestion?.assessment,
    messageCount: messages.length,
  });
  const presentation = sasPresentationCopy(presentationStage);
  const sasFrame =
    presentationStage === "resume"
      ? "607:277"
      : presentationStage === "base_sufficient"
        ? "607:203"
        : presentationStage === "proposal"
          ? "607:131"
          : presentationStage === "clarification"
            ? "607:62"
            : "607:3";

  return (
    <div
      className="sas-page"
      data-figma-frame={sasFrame}
      data-sas-stage={presentationStage}
      data-sas-resume={isResumedPrep ? "1" : "0"}
      data-testid="sas-page"
    >
      <PersonalSpaceOpenSignal spaceType="preparation" spaceId={preparationId} admitted />
      <header className="sas-stage">
        <p className="sas-stage-kicker" data-testid="sas-stage-kicker">
          {presentation.kicker}
        </p>
        <h1 className="sas-stage-title" data-testid="sas-stage-title">
          {presentation.title}
        </h1>
        <p className="sas-stage-sub" data-testid="sas-stage-sub">
          {presentation.subtitle}
        </p>
        {/* Secondary tools stay contextual — never permanent Travail/Pilotage/Journal tabs. */}
        {surface !== "travail" ? (
          <nav className="flex flex-wrap gap-2 pt-2" aria-label="Retour conversation sas">
            <button
              type="button"
              className="btn secondary"
              onClick={() => setSurface("travail")}
              data-testid="sas-back-to-conversation"
            >
              Retour à la conversation
            </button>
          </nav>
        ) : (
          <details className="sas-secondary-tools text-xs muted" data-testid="sas-secondary-tools">
            <summary className="cursor-pointer">Outils secondaires du sas</summary>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                className="btn secondary"
                onClick={() => setSurface("journal")}
              >
                Journal
              </button>
              <button
                type="button"
                className="btn secondary"
                onClick={() => setSurface("document")}
              >
                Documents
              </button>
            </div>
          </details>
        )}
        <span className="sr-only" data-testid="sas-preparation-id">
          {preparationId}
        </span>
      </header>

      {surface === "travail" ? (
        <div className="sas-workspace" data-testid="sas-workspace">
          <PreparationConversation
            messages={messages}
            draft={draft}
            busy={busy}
            noraActivity={noraActivity}
            onDraftChange={(v) => {
              setDraft(v);
              persistPrepDraft(v);
            }}
            onSend={() => sendMessage()}
            showResumeBanner={isResumedPrep}
            liveActivityEvents={liveActivityEvents}
            liveActivityHeadline={liveActivityHeadline}
            liveActivityStartedAt={liveActivityStartedAt}
            liveActivityClosedAt={liveActivityClosedAt}
            liveActivityIncomplete={liveActivityIncomplete}
            activityHistoryBase={`/api/preparations/${preparationId}/turns`}
            preparationId={preparationId}
            projectId={projectId}
            dictationEnabled={dictationEnabled}
          />
          <PreparationProposal
            projectId={projectId}
            previewName={previewName}
            previewSummary={previewSummary}
            creationRevision={creationRevision}
            messageCount={messages.length}
            projection={projection}
            projectionFreshness={projectionFreshness}
            presentation={presentation}
            busy={busy}
            onCreateProject={() => void createProject()}
            status={status}
          />
        </div>
      ) : null}

      {surface === "document" && searchParams.get("importedSource") ? (
        <ImportedSourcesLibrary
          preparationId={preparationId}
          initialSourceId={searchParams.get("importedSource")}
        />
      ) : null}

      {surface === "document" && !searchParams.get("importedSource") ? (
        <div className="fig-workspace-3" data-figma-frame="94:370">
          <div className="space-y-2">
            <DocumentLibrary
              documents={docs}
              selectedId={inspectDocId}
              emptyHint="Aucun document dans ce sas. Créez explicitement un document pour l'inspecter ensuite en lecture seule."
              onSelect={(d) => {
                setInspectDocId(d.document.id);
                setDocId(d.document.id);
                setDocText(d.latestRevision?.contentMarkdown ?? "");
                setBaseRevisionId(d.latestRevision?.id);
                setDocViewMode("read");
                void loadRevisionHistory(d.document.id);
              }}
            />
            {docs.length === 0 && docViewMode !== "edit" ? (
              <button
                type="button"
                className="btn secondary"
                data-testid="doc-start-create"
                onClick={() => {
                  setDocId(undefined);
                  setBaseRevisionId(undefined);
                  setDocText("# Notes du sas\n");
                  setDocViewMode("edit");
                  rememberCreateIntent(null);
                }}
              >
                Créer un document
              </button>
            ) : null}
          </div>
          <div className="space-y-3">
            <DocumentInspector
              title={docViewMode === "edit" ? (docId ? "Révision" : "Création") : "Inspection"}
              uiState={docViewMode === "edit" ? "EDITING" : "READING"}
              markdown={
                docViewMode === "edit"
                  ? null
                  : inspected?.latestRevision?.contentMarkdown ?? (docs.length ? docText : null)
              }
              editing={docViewMode === "edit"}
              draft={docText}
              onDraft={setDocText}
              busy={busy}
              onStartRevise={
                inspected?.latestRevision
                  ? () => {
                      setDocViewMode("edit");
                      setDocText(inspected.latestRevision?.contentMarkdown ?? "");
                    }
                  : undefined
              }
              onSaveRevise={docId ? () => void reviseDoc() : undefined}
              onCancel={() => {
                setDocViewMode("read");
                setDocText(inspected?.latestRevision?.contentMarkdown ?? "");
              }}
            >
              {docViewMode === "edit" ? (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn"
                    disabled={busy}
                    onClick={() => void saveDoc()}
                    data-testid="doc-save"
                  >
                    Sauvegarder
                  </button>
                  {createDocIntent && !docId ? (
                    <button
                      type="button"
                      className="btn secondary"
                      disabled={busy}
                      onClick={startNewCreateIntent}
                      data-testid="doc-new-intent"
                    >
                      Nouvelle intention de création
                    </button>
                  ) : null}
                </div>
              ) : null}
              {createDocIntent ? (
                <p className="text-xs muted" data-testid="create-intent-key">
                  {createDocIntent.key}
                </p>
              ) : null}
              {status ? (
                <p className="text-sm muted" data-testid="surface-status">
                  {status}
                </p>
              ) : null}
            </DocumentInspector>
            <DocumentHistory
              revisions={revRows}
              activeRevisionId={baseRevisionId}
              onCompareLatest={() => void compareLatestTwo()}
              diffText={diffText}
            />
          </div>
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
          }))}
          acquis={knowledge?.acquis ?? []}
          openPoints={knowledge?.openPoints ?? []}
          onBackToThread={() => setSurface("travail")}
          onRenameSubject={(id: string, title: string) => void renameSubject(id, title)}
          splitSlot={
            splitSubjectId ? (
              <div className="fig-panel space-y-2" style={{ borderColor: "var(--accent)" }}>
                <h3 className="text-sm font-medium">Séparer un Sujet</h3>
                <input
                  className="input"
                  value={splitTitle}
                  onChange={(e) => setSplitTitle(e.target.value)}
                  aria-label="Titre du nouveau sujet"
                />
                <p className="text-xs muted">{splitAcquis.length} acquis à déplacer</p>
                <div className="flex gap-2">
                  <button type="button" className="btn" onClick={() => void confirmSplit()}>
                    Confirmer
                  </button>
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => {
                      setSplitSubjectId(null);
                      setSplitAcquis([]);
                    }}
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : null
          }
        />
      ) : null}
      <SasCreateProgressPopup
        visible={createProgressVisible}
        projectName={previewName || "Projet"}
        step={createProgressStep}
        contextLoad={createContextLoad}
        complete={createProgressComplete}
        qualification={createProgressQualification}
        onDismiss={() => {
          setCreateProgressVisible(false);
          setCreateProgressComplete(false);
          if (pendingNavigateProjectId) {
            router.push(`/projects/${pendingNavigateProjectId}`);
            setPendingNavigateProjectId(null);
          }
        }}
      />
    </div>
  );
}
