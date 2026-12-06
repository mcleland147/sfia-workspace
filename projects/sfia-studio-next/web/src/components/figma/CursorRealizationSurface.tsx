"use client";

/**
 * ML5 — parcours Exécution (12.04–12.07 / 12.14) et Résultats (12.08 / 12.11–12.13).
 * Mounted on existing project page — no parallel shell.
 * Reading never authorizes; Non confirmation = no dispatch.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
import { RealizationFollowup } from "./RealizationFollowup";
import { mandateRestrictionsFromContract, projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
import type { FollowupProduction } from "./RealizationFollowup";
import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
import {
  attemptActivityLabel,
  attemptSituation,
  attemptStatusLabel,
  registerActivityLabel,
  attemptTone,
  authorizationOutcome,
  consultationDismissReleases,
  contractLaunchBlocked,
  contractStatusLabel,
  contractTransmissionNote,
  currentVersionsByKey,
  interventionStatusLabel,
  logicalContractHead,
  pilotRealizationMessage,
  preEffectResumeOpen,
  resumablePreparedAttempt,
} from "./realization-presentation";
import {
  RealizationBilan,
  type RealizationAnalysisView,
  type BilanDossierStructured,
  type BilanTab,
  type HeldPieceFile,
  type HeldPieces,
  type HeldProductionReading,
} from "./RealizationBilan";
import type { D8Rubric } from "@/domains/proofs/cursor-qualify";

function displayedSnapshot(limits: string[] | undefined): string | null {
  const found = (limits ?? []).find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
  return found ? found.slice("STUDIO_SNAPSHOT:".length) : null;
}

function qualificationHistory(
  history: Array<{
    at?: unknown;
    verdict?: unknown;
    requalifyReason?: unknown;
    snapshotRef?: unknown;
    rubrics?: unknown;
  }> | undefined,
) {
  return (history ?? []).map((entry) => ({
    at: typeof entry.at === "string" ? entry.at : null,
    verdict: typeof entry.verdict === "string" ? entry.verdict : null,
    requalifyReason: typeof entry.requalifyReason === "string" ? entry.requalifyReason : null,
    snapshotRef: typeof entry.snapshotRef === "string" ? entry.snapshotRef : null,
    rubrics: Array.isArray(entry.rubrics) ? (entry.rubrics as D8Rubric[]) : null,
  }));
}
import { assessRealizationDossier, dossierIsListed } from "@/domains/execution/realization-dossier";

type AttemptRow = {
  attemptId: string;
  status: string;
  fingerprint: string;
  correlationKey: string;
  decisionId: string | null;
  live: {
    terminalStatus?: string | null;
    reportStatus?: string | null;
    lastActivitySummary?: string | null;
    agentId?: string | null;
    runId?: string | null;
    limits?: string[];
    restitutionHandoffId?: string | null;
    restitutionPipelineStatus?: string | null;
    stopRequestedAt?: string | null;
    stopObservedAt?: string | null;
    sendRequestedAt?: string | null;
    ackReceivedAt?: string | null;
    runObservedAt?: string | null;
    transmissionFingerprint?: string | null;
    preEffectRefusal?: {
      phase?: string;
      code?: string;
      effectEstablished?: boolean;
      resumeOpen?: boolean;
    } | null;
    observationState?: string | null;
    observationFreshAt?: string | null;
    observations?: Array<{
      key: string;
      kind?: string;
      summary: string;
      source: string;
      observedAt?: string;
      mode?: string;
    }>;
    sdkOriginalReport?: {
      originalText?: string | null;
      contentFingerprint?: string;
      receivedAt?: string;
      parseStatus?: string;
      parseErrors?: string[];
      secretRestricted?: boolean;
      mode?: string;
    } | null;
    tripleRestitution?: {
      collectedAt?: string | null;
      sdk: {
        availability: string;
        reason?: string | null;
        provenance?: string;
        receivedAt?: string | null;
        currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
      };
      handoff: {
        availability: string;
        reason?: string | null;
        commitSha?: string | null;
        path?: string | null;
        repository?: string | null;
        provenance?: string;
        observedAt?: string | null;
        currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
      };
      productions: {
        availability: string;
        reason?: string | null;
        commitSha?: string | null;
        repository?: string | null;
        bounded?: boolean;
        currentAccess?: string | null;
        provenance?: string;
      };
      handoffMarkdown?: string | null;
      interpretation?: { conformance?: string | null } | null;
      productionRefs?: Array<{
        path: string;
        commitSha: string | null;
        availability: string;
        reason?: string | null;
        currentAccess?: string | null;
        content?: string | null;
      }>;
    } | null;
  };
  plan: {
    contractId: string;
    contractKey: string;
    contractVersion: number;
    workspaceKey?: string;
    effectProviderMode?: string;
  };
  createdAt: string;
  updatedAt: string;
};

type ContractRow = {
  id: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  status: string;
  interventionId?: string | null;
  qualificationRef?: string;
  body: {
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
  };
  readiness?: { blockedReasons?: string[] } | null;
  currentApplicability?: { applicable: boolean; reason: string | null } | null;
  supersedesContractId?: string | null;
  createdAt?: string;
};

function restitutionAccessLabel(value: string | null | undefined): string {
  if (value === "inaccessible") return "accès retiré";
  if (value === "unidentified") return "dépôt non identifié";
  if (value === "not_collected") return "collecte non effectuée";
  return "";
}

function restitutionAvailabilityLabel(value: string | undefined): string {
  const labels: Record<string, string> = {
    expected: "attendu",
    not_received: "non reçu",
    received: "reçu",
    format_incomplete: "format incomplet",
    not_observed: "non observé",
    accessible: "accessible",
    inaccessible: "inaccessible",
    publication_declared: "publication déclarée",
    publication_observed: "publication distante observée",
    incoherent: "incohérent",
    rejected: "rejeté",
    collecting: "collecte en cours",
  };
  return labels[value ?? ""] ?? "non reçu";
}

export type ResultsReferencePreview = {
  tab: BilanTab;
  variant?: "bilan" | "criteres";
  attempts: AttemptRow[];
  contracts: ContractRow[];
  interventions: Array<{ id: string; title: string; status: string }>;
  selectedAttemptId: string;
  bilan: {
    verdict: string;
    rubrics: D8Rubric[];
    limits: string[];
    noraAnalysisMarkdown?: string | null;
    noraAnalysisKind?: string | null;
    analysis?: RealizationAnalysisView | null;
    dossier?: BilanDossierStructured | null;
    qualificationId?: string | null;
    snapshotRef?: string | null;
    history?: Array<{
      at?: string | null;
      verdict?: string | null;
      requalifyReason?: string | null;
      snapshotRef?: string | null;
      rubrics?: D8Rubric[] | null;
    }>;
    heldHandoff?: string | null;
  };
};

function heldPiecesForAttempt(attempt: AttemptRow, heldHandoff: string | null): HeldPieces {
  const triple = attempt.live.tripleRestitution;
  const reportText = attempt.live.sdkOriginalReport?.originalText?.trim() || null;
  const reportAccess = triple?.sdk.currentAccess ?? null;
  const reportBlocked =
    reportAccess === "inaccessible" || reportAccess === "unidentified" || reportAccess === "not_collected";
  const reportConsultable = Boolean(reportText) && !reportBlocked;
  const handoffText = (triple?.handoffMarkdown ?? heldHandoff)?.trim() || null;
  const handoffAccess = triple?.handoff.currentAccess ?? null;
  const handoffConsultable = Boolean(handoffText) && handoffAccess === "authorized";
  const commitSha = triple?.productions.commitSha ?? null;
  const productionAccess = triple?.productions.currentAccess ?? null;
  const productionConsultable = Boolean(commitSha) && productionAccess === "authorized";
  const files = (triple?.productionRefs ?? []).filter(
    (item) =>
      item.reason !== "SDK_NATIVE_REFERENCE" &&
      item.reason !== "MANIFEST_SELF_REFERENCE" &&
      item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA",
  );
  return {
    report: {
      key: "report",
      label: "Rapport SDK original",
      identity: attempt.live.sdkOriginalReport?.contentFingerprint
        ? `Empreinte ${attempt.live.sdkOriginalReport.contentFingerprint}`
        : "Empreinte non établie",
      availability: restitutionAvailabilityLabel(triple?.sdk.availability),
      consultable: reportConsultable,
      reason: reportConsultable
        ? ""
        : reportAccess === "inaccessible"
          ? "Accès retiré. La pièce n'est pas restituée."
          : "Rapport non détenu. Aucun lien n'est proposé.",
      text: reportConsultable ? reportText : null,
    },
    handoff: {
      key: "handoff",
      label: "Review Handoff métier",
      identity: triple?.handoff.commitSha ? `Commit ${triple.handoff.commitSha}` : "Commit non établi",
      availability: restitutionAvailabilityLabel(triple?.handoff.availability),
      consultable: handoffConsultable,
      reason: handoffConsultable
        ? ""
        : handoffAccess === "inaccessible"
          ? "Accès retiré. La pièce n'est pas restituée."
          : "Handoff non détenu. Aucun lien n'est proposé.",
      text: handoffConsultable ? handoffText : null,
      commitSha: triple?.handoff.commitSha ?? null,
    },
    productions: {
      key: "productions",
      label: "Productions Git",
      identity: commitSha ? `Commit ${commitSha}` : "Commit de réalisation non établi",
      availability: restitutionAvailabilityLabel(triple?.productions.availability),
      consultable: productionConsultable,
      reason: productionConsultable
        ? ""
        : productionAccess === "inaccessible"
          ? "Accès retiré. La pièce n'est pas restituée."
          : "Production non détenue au commit de réalisation. La branche courante n'est pas lue à sa place.",
      text: null,
      commitSha,
      files: files.map((item) => ({
        path: item.path,
        commitSha: item.commitSha,
        availability: restitutionAvailabilityLabel(item.availability),
        currentAccess:
          item.currentAccess === "authorized" ||
          item.currentAccess === "inaccessible" ||
          item.currentAccess === "unidentified" ||
          item.currentAccess === "not_collected"
            ? item.currentAccess
            : null,
      })),
    },
  };
}

function dossierGroups(attempts: AttemptRow[], contracts: ContractRow[]) {
  const groups = new Map<string, AttemptRow[]>();
  for (const attempt of attempts) {
    const contract = contracts.find((item) => item.id === attempt.plan.contractId);
    const key = contract?.interventionId || "unattached";
    groups.set(key, [...(groups.get(key) ?? []), attempt]);
  }
  return groups;
}

function dossierAvailability(attempt: AttemptRow) {
  return assessRealizationDossier({
    attemptId: attempt.attemptId,
    status: attempt.status,
    contractId: attempt.plan.contractId,
    contractVersion: attempt.plan.contractVersion,
    live: attempt.live,
  }).availability;
}

export function CursorRealizationSurface(props: {
  projectId: string;
  projectName?: string | null;
  /** Figma: execution vs résultats — same shell, distinct responsibility. */
  mode?: "execution" | "results";
  /** Exact contract opened from Travail. Absent means no silent latest-contract selection. */
  focusContractId?: string | null;
  /** Figma 12.09 — structured retirable dossier ref (not free-text draft alone). */
  onDiscussWithNora?: (attachment: {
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
  }) => void;
  /** MP-08 — after a successful pilot consultation of attempt/bilan (no mutation). */
  onInspectionChange?: (inspecting: boolean) => void;
  onInstructionChange?: (reading: boolean) => void;
  followupAttemptId?: string | null;
  onFollowupNavigation?: (attemptId: string, open: boolean) => void;
  onSurfaceHero?: (hero: { kicker: string; title: string; sub: string } | null) => void;
  onPilotConsulted?: (item: {
    kind: "execution" | "result" | "bilan" | "proof";
    attemptId: string;
    title: string;
    refLabel?: string | null;
    resourceKey?: string | null;
    resultId?: string | null;
  }) => void;
  /** Isolated visual harness only. The product page never supplies it. */
  referencePreview?: ResultsReferencePreview;
}) {
  const mode = props.mode ?? "execution";
  const followupAttemptId = props.followupAttemptId;
  const onSurfaceHero = props.onSurfaceHero;
  const onFollowupNavigation = props.onFollowupNavigation;
  const [contracts, setContracts] = useState<ContractRow[]>(props.referencePreview?.contracts ?? []);
  const [interventions, setInterventions] = useState<
    Array<{ id: string; title: string; objective?: string | null; status: string }>
  >(props.referencePreview?.interventions ?? []);
  const [attempts, setAttempts] = useState<AttemptRow[]>(props.referencePreview?.attempts ?? []);
  const [selectedContract, setSelectedContract] = useState<ContractRow | null>(null);
  const [inspecting, setInspecting] = useState(false);
  const [instructionExpanded, setInstructionExpanded] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAttemptId, setPendingAttemptId] = useState<string | null>(null);
  const [pendingOrigin, setPendingOrigin] = useState<"fresh" | "resume" | null>(null);
  const [pendingMode, setPendingMode] = useState<string | null>(null);
  const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(
    props.referencePreview?.attempts.find(
      (attempt) => attempt.attemptId === props.referencePreview?.selectedAttemptId,
    ) ?? null,
  );
  const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
  const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
  const [productionReading, setProductionReading] = useState<HeldProductionReading | null>(null);
  const dismissedFollowupRef = useRef<string | null>(null);
  const productionReadToken = useRef(0);
  const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
  const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
  const [resultsOpen, setResultsOpen] = useState<Record<string, boolean>>({});
  const openedResultsIntervention = useRef<string | null>(null);
  const [versionOpen, setVersionOpen] = useState<Record<string, boolean>>({});
  const notifyInspection = props.onInspectionChange;
  const notifyInstruction = props.onInstructionChange;
  const setInstruction = (next: boolean) => {
    setInstructionExpanded(next);
    notifyInstruction?.(next);
  };
  const setInspection = (next: boolean) => {
    setInspecting(next);
    notifyInspection?.(next);
    if (!next) setInstruction(false);
  };
  const [bilan, setBilan] = useState<{
    verdict: string;
    rubrics: D8Rubric[];
    limits: string[];
    noraAnalysisMarkdown?: string | null;
    noraAnalysisKind?: string | null;
    analysis?: RealizationAnalysisView | null;
    dossier?: BilanDossierStructured | null;
    qualificationId?: string | null;
    snapshotRef?: string | null;
    history?: Array<{
      at?: string | null;
      verdict?: string | null;
      requalifyReason?: string | null;
      snapshotRef?: string | null;
      rubrics?: D8Rubric[] | null;
    }>;
    heldHandoff?: string | null;
  } | null>(props.referencePreview?.bilan ?? null);
  const [bilanTab, setBilanTab] = useState<BilanTab>(props.referencePreview?.tab ?? "synthese");
  const [status, setStatus] = useState("");
  const [statusExact, setStatusExact] = useState("");
  function showPilot(raw: string | null | undefined, fallback?: string) {
    const shown = fallback ?? pilotRealizationMessage(raw);
    setStatus(shown);
    const exact = (raw ?? "").trim();
    setStatusExact(exact && exact !== shown ? exact : "");
  }
  const [busy, setBusy] = useState(false);
  const [readyFeedback, setReadyFeedback] = useState<{
    contractId: string;
    tone: "pending" | "success" | "refused" | "error" | "resumed";
    message: string;
    resumeAvailable?: boolean;
  } | null>(null);
  const [pendingRequalify, setPendingRequalify] = useState<{
    attemptId: string;
    handoffId: string;
    expectedUpdatedAt: string | null;
  } | null>(null);
  const reload = useCallback(async () => {
    const [cRes, aRes, iRes] = await Promise.all([
      fetch(`/api/projects/${props.projectId}/realization/contracts`),
      fetch(`/api/projects/${props.projectId}/realization/attempts`).catch(() => null),
      fetch(`/api/projects/${props.projectId}/realization/interventions`).catch(() => null),
    ]);
    if (cRes.ok) {
      const j = (await cRes.json()) as { contracts?: ContractRow[] };
      setContracts(j.contracts ?? []);
    }
    if (iRes && iRes.ok) {
      const j = (await iRes.json()) as {
        interventions?: Array<{ id: string; title: string; status: string }>;
      };
      setInterventions(j.interventions ?? []);
    }
    if (aRes && aRes.ok) {
      const j = (await aRes.json()) as { attempts?: AttemptRow[] };
      setAttempts(j.attempts ?? []);
    }
  }, [props.projectId]);

  useEffect(() => {
    if (props.referencePreview) return;
    void reload();
  }, [reload, props.referencePreview]);

  useEffect(() => {
    if (!props.focusContractId) return;
    const hit = contracts.find((c) => c.id === props.focusContractId);
    if (!hit) return;
    setSelectedContract(hit);
    setSelectedAttempt(null);
    setInspection(true);
  }, [props.focusContractId, contracts]);

  useEffect(() => {
    setSelectedContract((current) => {
      if (!current) return current;
      return contracts.find((contract) => contract.id === current.id) ?? current;
    });
  }, [contracts]);

  useEffect(() => {
    if (selectedContract || props.focusContractId || contracts.length === 0) return;
    const byKey = new Map<string, ContractRow[]>();
    for (const contract of contracts) {
      byKey.set(contract.contractKey, [...(byKey.get(contract.contractKey) ?? []), contract]);
    }
    const currents = [...byKey.values()].map((versions) =>
      versions.reduce((best, item) => (item.version >= best.version ? item : best)),
    );
    const ready = currents.find((item) => item.status === "READY") ?? currents[0];
    if (ready) setSelectedContract(ready);
  }, [contracts, selectedContract, props.focusContractId]);

  // Deep-link ?attempt= — results opens bilan; execution selects the attempt row.
  const deepLinkedAttemptRef = useRef<string | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get("attempt");
    if (!id || attempts.length === 0) return;
    if (deepLinkedAttemptRef.current === id) return;
    const hit = attempts.find((a) => a.attemptId === id);
    if (!hit) return;
    deepLinkedAttemptRef.current = id;
    const focus = params.get("focus");
    if (focus === "result") setBilanTab("livrables");
    else if (focus === "proof") setBilanTab("git");
    else if (focus === "bilan") setBilanTab("synthese");
    if (mode === "results") {
      void openBilan(hit);
    } else {
      setSelectedAttempt(hit);
      setSelectedContract(null);
      if (params.get("suivi") === "1" && dismissedFollowupRef.current !== id) setFollowedAttemptId(id);
    }
  }, [mode, attempts]);

  useEffect(() => {
    if (mode !== "results" || !selectedAttempt) return;
    const contract = contracts.find((item) => item.id === selectedAttempt.plan.contractId);
    const key = contract?.interventionId || "unattached";
    const mark = `${selectedAttempt.attemptId}:${key}`;
    if (openedResultsIntervention.current === mark) return;
    openedResultsIntervention.current = mark;
    setResultsOpen((prev) => ({ ...prev, [key]: true }));
  }, [mode, selectedAttempt, contracts]);

  const readHeldProduction = useCallback((
    attemptId: string,
    repository: string | null,
    item: HeldPieceFile,
  ) => {
    void (async () => {
      const token = productionReadToken.current + 1;
      productionReadToken.current = token;
      const identity = {
        projectId: props.projectId,
        attemptId,
        repository,
        path: item.path,
        commitSha: item.commitSha ?? "",
      };
      const publish = (status: HeldProductionReading["status"], content: string) => {
        if (productionReadToken.current !== token || !identity.commitSha) return;
        setProductionReading({ ...identity, commitSha: identity.commitSha, status, content });
      };
      if (!item.commitSha || item.currentAccess !== "authorized") {
        setProductionReading(null);
        return;
      }
      publish("reading", "Lecture du fichier au commit immuable.");
      try {
        const linksResponse = await fetch(`/api/projects/${props.projectId}/git/links`);
        const linksBody = await linksResponse.json().catch(() => ({})) as {
          links?: Array<{ repositoryId?: string; fullName?: string }>;
        };
        if (productionReadToken.current !== token) return;
        const link = (linksBody.links ?? []).find((candidate) => candidate.fullName === repository);
        if (!linksResponse.ok || !link?.repositoryId) {
          publish("absent", `Référence conservée : ${item.path} @ ${item.commitSha}. Aucun dépôt lié ne permet la lecture.`);
          return;
        }
        const query = new URLSearchParams({
          repositoryId: link.repositoryId,
          path: item.path,
          ref: item.commitSha,
        });
        const fileResponse = await fetch(`/api/projects/${props.projectId}/git/file?${query.toString()}`);
        const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string };
        if (productionReadToken.current !== token) return;
        if (fileResponse.ok && fileBody.content) publish("content", fileBody.content);
        else if (fileResponse.status === 403 || fileResponse.status === 404) {
          publish("refused", `Lecture refusée pour ${item.path} @ ${item.commitSha}.`);
        } else publish("error", `Lecture indisponible pour ${item.path} @ ${item.commitSha}.`);
      } catch {
        publish("error", `Lecture indisponible pour ${item.path} @ ${item.commitSha}.`);
      }
    })();
  }, [props.projectId]);

  useEffect(() => {
    productionReadToken.current += 1;
    setProductionReading(null);
  }, [props.projectId, selectedAttempt?.attemptId, followedAttemptId]);

  /** Consultation only. The server supervisor owns observation. */
  useEffect(() => {
    const open = attempts.some(
      (attempt) =>
        attempt.status === "DISPATCHED" ||
        attempt.status === "AUTHORIZED" ||
        attempt.status === "AMBIGUOUS",
    );
    if (!open) return;
    const id = window.setInterval(() => {
      void reload();
    }, 3000);
    return () => window.clearInterval(id);
  }, [attempts, reload]);

  async function resumeRealization(attemptId: string) {
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${attemptId}/dispatch`,
        { method: "POST" },
      );
      const j = (await res.json().catch(() => ({}))) as { error?: string; message?: string; status?: string };
      setStatus(
        res.ok
          ? "La reprise a été demandée. La prise en charge n'est pas encore observée."
          : j.message ?? j.error ?? "Reprise refusée",
      );
      await reload();
    } finally {
      setBusy(false);
    }
  }

  async function reconcileAttempt(attemptId: string) {
    setBusy(true);
    try {
      const res = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${attemptId}/reconcile`,
        { method: "POST" },
      );
      const j = (await res.json().catch(() => ({}))) as { error?: string; message?: string; status?: string };
      setStatus(
        res.ok
          ? `Réconciliation: ${j.status ?? "ok"} — pas de second dispatch`
          : j.message ?? j.error ?? "Réconciliation refusée",
      );
      await reload();
    } finally {
      setBusy(false);
    }
  }

  function readyNotice(contractId: string) {
    if (!readyFeedback || readyFeedback.contractId !== contractId) return null;
    return (
      <p
        role="status"
        data-testid="contract-ready-feedback"
        data-tone={readyFeedback.tone}
        className="fig-cv-meta"
      >
        {readyFeedback.message}
      </p>
    );
  }

  /** CF-02 — READY is a server-owned qualification act (not client sufficiency). */
  async function qualifyReady(contract: ContractRow) {
    setBusy(true);
    setStatus("");
    setStatusExact("");
    setReadyFeedback({
      contractId: contract.id,
      tone: "pending",
      message: "Vérification en cours pour cette version.",
    });
    try {
      const res = await fetch(
        `/api/projects/${props.projectId}/realization/contracts/${contract.id}/ready`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        },
      );
      const j = (await res.json().catch(() => ({}))) as {
        status?: string;
        error?: string;
        message?: string;
        resumeAvailable?: boolean;
      };
      if (!res.ok) {
        const exact = (j.message ?? j.error ?? "").trim();
        const technical = res.status >= 500 || !exact;
        setReadyFeedback({
          contractId: contract.id,
          tone: technical ? "error" : "refused",
          message: technical
            ? "La vérification n'a pas abouti. Vous pouvez la relancer."
            : exact,
          resumeAvailable: j.resumeAvailable === true,
        });
        return;
      }
      setReadyFeedback({
        contractId: contract.id,
        tone: "success",
        message:
          "Le contrat est prêt à être réalisé. L'autorisation reste un geste distinct.",
      });
      await reload();
    } catch {
      setReadyFeedback({
        contractId: contract.id,
        tone: "error",
        message: "La vérification n'a pas abouti. Vous pouvez la relancer.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function resumeLostWait(contract: ContractRow) {
    setBusy(true);
    setReadyFeedback({
      contractId: contract.id,
      tone: "pending",
      message: "Reprise de la qualification pour cette version.",
    });
    try {
      const res = await fetch(
        `/api/projects/${props.projectId}/realization/contracts/${contract.id}/resume-wait`,
        { method: "POST" },
      );
      const j = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
      if (!res.ok) {
        setReadyFeedback({
          contractId: contract.id,
          tone: "refused",
          message: (j.message ?? j.error ?? "Reprise refusée").trim(),
        });
        return;
      }
      setReadyFeedback({
        contractId: contract.id,
        tone: "resumed",
        message:
          "L'attente du Pilote est rétablie sur cette version. Vous pouvez vérifier si le contrat est prêt. Cela n'autorise pas la réalisation.",
      });
      await reload();
    } catch {
      setReadyFeedback({
        contractId: contract.id,
        tone: "error",
        message: "La reprise n'a pas abouti. Vous pouvez la relancer.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function prepareFromContract(contract: ContractRow) {
    setBusy(true);
    setStatus("");
    setStatusExact("");
    try {
      const correlationKey = `ml5-${contract.id}-${Date.now()}`;
      const res = await fetch(`/api/projects/${props.projectId}/realization/attempts/prepare`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
          contractId: contract.id,
          correlationKey,
          workspaceKey: "default",
          inspectedQualificationRef: contract.qualificationRef,
        }),
      });
      const j = (await res.json().catch(() => ({}))) as {
        attemptId?: string;
        error?: string;
        message?: string;
        plan?: { effectProviderMode?: string | null };
      };
      if (!res.ok || !j.attemptId) {
        showPilot(j.message ?? j.error);
        return;
      }
      setPendingAttemptId(j.attemptId);
      setPendingOrigin("fresh");
      setPendingMode(j.plan?.effectProviderMode ?? null);
      setSelectedContract(contract);
      setConfirmOpen(true);
      await reload();
    } finally {
      setBusy(false);
    }
  }

  function resumePreparedDecision(contract: ContractRow, attemptId: string, mode: string | null) {
    setPendingAttemptId(attemptId);
    setPendingOrigin("resume");
    setPendingMode(mode);
    setSelectedContract(contract);
    setConfirmOpen(true);
  }

  async function confirmYes() {
    if (!pendingAttemptId || !selectedContract) return;
    setBusy(true);
    try {
      // Single authorize call: server auto-dispatches after D6 Oui (C24).
      // Keeps AUTHORIZED→DISPATCHED atomic vs browser navigation aborting a second fetch.
      const auth = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${pendingAttemptId}/authorize`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            statement: "Je mandate l'exécution Cursor du contrat inspecté",
            inspectedFingerprint: selectedContract.fingerprint,
            inspectedQualificationRef: selectedContract.qualificationRef,
            confirmed: true,
          }),
          keepalive: true,
        },
      );
      const aj = (await auth.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        status?: string;
        dispatch?: { status?: string; error?: string; message?: string };
      };
      if (!auth.ok) {
        showPilot(aj.message ?? aj.error);
        setConfirmOpen(false);
        setPendingAttemptId(null);
        setPendingOrigin(null);
        setPendingMode(null);
        await reload();
        return;
      }
      setStatusExact("");
      setStatus(
        authorizationOutcome({
          dispatchStatus: aj.dispatch?.status ?? null,
          attemptStatus: aj.status ?? null,
          mode: pendingMode,
        }),
      );
      setConfirmOpen(false);
      setPendingOrigin(null);
      setPendingMode(null);
      dismissedFollowupRef.current = null;
      setFollowedAttemptId(pendingAttemptId);
      setFollowPanel("activity");
      onFollowupNavigation?.(pendingAttemptId, true);
      await reload();
    } finally {
      setBusy(false);
    }
  }

  async function cancelConsultation() {
    if (!pendingAttemptId || !consultationDismissReleases(pendingOrigin)) {
      setConfirmOpen(false);
      setPendingAttemptId(null);
      setPendingOrigin(null);
      setPendingMode(null);
      setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${pendingAttemptId}/release`,
        { method: "POST" },
      );
      const j = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
      showPilot(
        res.ok ? null : j.message ?? j.error,
        res.ok ? "La consultation est fermée. Aucune décision n'a été enregistrée." : undefined,
      );
      if (res.ok) {
        setConfirmOpen(false);
        setPendingAttemptId(null);
        setPendingOrigin(null);
        setPendingMode(null);
      }
      await reload();
    } finally {
      setBusy(false);
    }
  }

  async function confirmNo() {
    if (!pendingAttemptId || !selectedContract) {
      setConfirmOpen(false);
      setPendingAttemptId(null);
      setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
      return;
    }
    setBusy(true);
    try {
      const auth = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${pendingAttemptId}/authorize`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            statement: "Refus explicite D6 — pas d'exécution Cursor du contrat inspecté",
            inspectedFingerprint: selectedContract.fingerprint,
            inspectedQualificationRef: selectedContract.qualificationRef,
            confirmed: false,
          }),
        },
      );
      const aj = (await auth.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        status?: string;
        decisionId?: string;
        refused?: boolean;
      };
      if (!auth.ok) {
        showPilot(aj.message ?? aj.error);
      } else {
        setStatusExact("");
        setStatus(authorizationOutcome({ refused: true }));
      }
      setConfirmOpen(false);
      setPendingAttemptId(null);
      setPendingOrigin(null);
      setPendingMode(null);
      await reload();
    } finally {
      setBusy(false);
    }
  }

  function resumeMissing(rubrics: D8Rubric[] | undefined): boolean {
    const resume = (rubrics ?? []).find((r) => r.key === "resume");
    return (
      !resume ||
      resume.coverage === "MISSING" ||
      /^rapport manquant$/i.test((resume.content ?? "").trim())
    );
  }

  async function openBilan(attempt: AttemptRow) {
    if (props.referencePreview) {
      setSelectedAttempt(attempt);
      setBilan(
        attempt.attemptId === props.referencePreview.selectedAttemptId
          ? props.referencePreview.bilan
          : {
              verdict: "PARTIAL",
              rubrics: [],
              limits: [],
              history: [],
              heldHandoff: null,
            },
      );
      return;
    }
    setSelectedAttempt(attempt);
    setBusy(true);
    try {
      const handoffRes = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${attempt.attemptId}/handoff`,
      );
      const handoffJ = (await handoffRes.json().catch(() => ({}))) as {
        handoff?: { id?: string; status?: string; reportMarkdown?: string | null };
        status?: string;
      };
      const handoff = handoffJ.handoff ?? null;
      const handoffReceived =
        handoffRes.ok &&
        handoff?.status === "RECEIVED" &&
        Boolean(handoff.reportMarkdown && String(handoff.reportMarkdown).trim());

      const res = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${attempt.attemptId}/qualification`,
      );
      const j = (await res.json().catch(() => ({}))) as {
        status?: string;
        dossier?: BilanDossierStructured | null;
        qualification?: {
          id?: string;
          verdict: string;
          rubrics: D8Rubric[];
          limits: string[];
          noraAnalysisMarkdown?: string | null;
          noraAnalysisKind?: string | null;
          analysis?: RealizationAnalysisView | null;
          history?: Array<{ at?: unknown; verdict?: unknown; requalifyReason?: unknown }>;
          updatedAt?: string | null;
          dossier?: BilanDossierStructured | null;
        };
      };

      // C11/C24 — lecture ≠ qualification silencieuse à l'ouverture.
      // Le pipeline autonome produit le dossier; l'UI observe l'état en cours
      // ou disponible. Requalification = acte explicite uniquement.
      const needsFirstCreate = j.status === "MISSING" || !j.qualification;
      const needsExplicitRequalify =
        Boolean(j.qualification) &&
        handoffReceived &&
        resumeMissing(j.qualification?.rubrics);

      const readableDossier = j.dossier ?? j.qualification?.dossier ?? null;
      if (
        needsFirstCreate &&
        readableDossier &&
        (readableDossier.availability === "partial" ||
          readableDossier.availability === "available" ||
          readableDossier.availability === "forming")
      ) {
        setBilan({
          verdict: "Qualification en attente",
          rubrics: [],
          limits: ["QUALIFICATION_NOT_RUN"],
          noraAnalysisMarkdown: null,
          noraAnalysisKind: null,
          dossier: readableDossier,
        });
        setPendingRequalify(null);
        setStatus("Dossier consultable. La qualification D8 et l'analyse Nora ne sont pas produites dans cette lecture.");
        return;
      }
      if (needsFirstCreate) {
        // If handoff is already RECEIVED, allow explicit qualify CTA; otherwise
        // keep selected attempt visible and surface honest in-progress status.
        setBilan(null);
        setPendingRequalify(
          handoffReceived
            ? {
                attemptId: attempt.attemptId,
                handoffId: handoff?.id ?? "",
                expectedUpdatedAt: null,
              }
            : null,
        );
        setStatus(
          handoffReceived
            ? "Dossier D8 absent — qualification explicite requise (pas de POST à l'ouverture)"
            : "Dossier D8 en cours ou absent — ouverture en lecture seule",
        );
        // Trigger observational reload so a concurrent autonomous restitution can appear.
        await reload();
        return;
      }

      if (needsExplicitRequalify && j.qualification) {
        setBilan({
          verdict: j.qualification.verdict,
          rubrics: j.qualification.rubrics,
          limits: j.qualification.limits,
          noraAnalysisMarkdown: j.qualification.noraAnalysisMarkdown,
          noraAnalysisKind: j.qualification.noraAnalysisKind,
          analysis: j.qualification.analysis ?? null,
          dossier: j.qualification.dossier ?? null,
          qualificationId: j.qualification.id ?? null,
          snapshotRef: displayedSnapshot(j.qualification.limits),
          history: qualificationHistory(j.qualification.history),
          heldHandoff: handoff?.reportMarkdown ?? null,
        });
        setPendingRequalify({
          attemptId: attempt.attemptId,
          handoffId: handoff?.id ?? "",
          expectedUpdatedAt: j.qualification.updatedAt ?? null,
        });
        setStatus(
          "Handoff RECEIVED après qualification initiale — requalification explicite requise (pas de POST silencieux à l'ouverture)",
        );
        return;
      }
      setBilan({
        verdict: j.qualification!.verdict,
        rubrics: j.qualification!.rubrics,
        limits: j.qualification!.limits,
        noraAnalysisMarkdown: j.qualification!.noraAnalysisMarkdown,
        noraAnalysisKind: j.qualification!.noraAnalysisKind,
        analysis: j.qualification!.analysis ?? null,
        dossier: j.qualification!.dossier ?? null,
        qualificationId: j.qualification!.id ?? null,
        snapshotRef: displayedSnapshot(j.qualification!.limits),
        history: qualificationHistory(j.qualification!.history),
        heldHandoff: handoff?.reportMarkdown ?? null,
      });
      props.onPilotConsulted?.({
        kind: mode === "results" ? "bilan" : "result",
        attemptId: attempt.attemptId,
        title: `Tentative ${attempt.attemptId.slice(0, 12)}`,
        refLabel: j.qualification!.verdict?.slice(0, 40) ?? attempt.status,
        resourceKey: mode === "results" ? "bilan" : "result",
        resultId: j.qualification!.verdict?.slice(0, 64) ?? null,
      });
    } finally {
      setBusy(false);
    }
  }

  async function requestStop(attemptId: string) {
    setBusy(true);
    try {
      await fetch(`/api/projects/${props.projectId}/realization/attempts/${attemptId}/stop`, {
        method: "POST",
      });
      await reload();
    } finally {
      setBusy(false);
    }
  }

  async function refreshCollection(attemptId: string) {
    setBusy(true);
    try {
      await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${attemptId}/restitution`,
        { method: "POST" },
      );
      await reload();
    } finally {
      setBusy(false);
    }
  }

  /** C11 — requalify is an explicit Pilot act, never silent on openBilan. */
  async function confirmRequalify() {
    if (!pendingRequalify?.handoffId) {
      setStatus("Impossible de requalifier — handoffId manquant");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(
        `/api/projects/${props.projectId}/realization/attempts/${pendingRequalify.attemptId}/qualification`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            attachNoraCognitive: true,
            requalify: true,
            reason:
              "C11 — requalification explicite après handoff RECEIVED (correction de jugement)",
            requalifyMode: "judgment_correction",
            newProofRef: pendingRequalify.handoffId,
            expectedUpdatedAt: pendingRequalify.expectedUpdatedAt ?? undefined,
          }),
        },
      );
      const created = (await res.json().catch(() => ({}))) as {
        verdict?: string;
        rubrics?: D8Rubric[];
        limits?: string[];
        noraAnalysisMarkdown?: string | null;
        noraAnalysisKind?: string | null;
        message?: string;
        error?: string;
      };
      if (res.ok && created.rubrics) {
        setBilan({
          verdict: created.verdict ?? "INDETERMINATE",
          rubrics: created.rubrics,
          limits: created.limits ?? [],
          noraAnalysisMarkdown: created.noraAnalysisMarkdown,
          noraAnalysisKind: created.noraAnalysisKind,
        });
        setPendingRequalify(null);
        setStatus("Bilan D8 requalifié explicitement après handoff RECEIVED");
      } else {
        setStatus(created.message ?? created.error ?? "Requalification refusée");
      }
    } finally {
      setBusy(false);
    }
  }

  const currentVersionByKey = currentVersionsByKey(contracts);
  const selectedIsHistorical = selectedContract
    ? selectedContract.version < (currentVersionByKey.get(selectedContract.contractKey) ?? selectedContract.version)
    : false;
  const viewerModel: ContractViewerModel | null = selectedContract
    ? {
        contractId: selectedContract.id,
        contractKey: selectedContract.contractKey,
        version: selectedContract.version,
        fingerprint: selectedContract.fingerprint,
        title: selectedContract.body.title,
        engagements: selectedContract.body.engagements,
        volets: selectedContract.body.volets,
        instructionText: selectedContract.body.instructionText,
        risks: selectedContract.body.risks,
        exclusions: selectedContract.body.exclusions,
        acceptance: selectedContract.body.acceptance,
        executor: selectedContract.body.executor,
        stopConditions: selectedContract.body.stopConditions,
        reversibilityLimits: selectedContract.body.reversibilityLimits,
        gitScope: selectedContract.body.gitScope,
        blockedReasons: selectedContract.readiness?.blockedReasons,
        supersedesContractId: selectedContract.supersedesContractId,
        status: selectedContract.status,
        historical: selectedIsHistorical,
      }
    : null;
  const launchBlock = selectedContract ? contractLaunchBlocked(selectedContract.body) : null;
  const selectedResume = selectedContract
    ? resumablePreparedAttempt(attempts, {
        id: selectedContract.id,
        version: selectedContract.version,
        fingerprint: selectedContract.fingerprint,
      })
    : null;
  const selectedExecutable =
    !!selectedContract &&
    !selectedResume &&
    selectedContract.status === "READY" &&
    !selectedIsHistorical &&
    !launchBlock &&
    selectedContract.currentApplicability?.applicable !== false &&
    !attempts.some(
      (attempt) =>
        attempt.plan.contractId === selectedContract.id &&
        ["COMPLETED", "AUTHORIZED", "DISPATCHED", "PREPARED", "AMBIGUOUS"].includes(attempt.status),
    );
  const resumeDecision =
    selectedResume &&
    selectedContract &&
    selectedContract.status === "READY" &&
    !selectedIsHistorical &&
    !launchBlock &&
    selectedContract.currentApplicability?.applicable !== false
      ? () =>
          resumePreparedDecision(
            selectedContract,
            selectedResume.attemptId,
            selectedResume.plan.effectProviderMode ?? null,
          )
      : undefined;
  const interventionCount = new Set(
    contracts.map((contract) => contract.interventionId).filter((id): id is string => !!id),
  ).size;
  const logicalContractCount = new Set(contracts.map((contract) => contract.contractKey)).size;
  const listedDossiers = attempts.filter((attempt) => dossierIsListed(dossierAvailability(attempt)));
  const dossierCount = listedDossiers.length;
  const interventionTitle = new Map(interventions.map((item) => [item.id, item.title]));
  const contractGroups = new Map<string, ContractRow[]>();
  for (const contract of contracts) {
    const key = contract.interventionId || "unattached";
    contractGroups.set(key, [...(contractGroups.get(key) ?? []), contract]);
  }

  const showExecutionChrome = mode === "execution";
  const showResultsChrome = mode === "results";
  const [dateFilter, setDateFilter] = useState<"all" | "recent" | "older">("all");
  const [contractStatusFilter, setContractStatusFilter] = useState<"all" | "draft" | "ready">("all");

  const filteredAttempts = attempts;

  const focusAttempt = selectedAttempt
    ? attempts.find((attempt) => attempt.attemptId === selectedAttempt.attemptId) ?? selectedAttempt
    : null;
  const followedAttempt = followedAttemptId
    ? attempts.find((attempt) => attempt.attemptId === followedAttemptId) ?? null
    : null;
  const focusContract = focusAttempt
    ? contracts.find((item) => item.id === focusAttempt.plan.contractId) ?? null
    : null;
  const focusIntervention = focusContract?.interventionId
    ? interventionTitle.get(focusContract.interventionId) ?? null
    : null;

  useEffect(() => {
    productionReadToken.current += 1;
    setProductionReading(null);
  }, [followedAttemptId, props.projectId]);

  useEffect(() => {
    const id = followupAttemptId;
    if (!id || dismissedFollowupRef.current === id) return;
    if (attempts.some((item) => item.attemptId === id)) setFollowedAttemptId(id);
  }, [followupAttemptId, attempts]);

  useEffect(() => {
    if (mode !== "execution" || !followedAttempt) {
      onSurfaceHero?.(null);
      return;
    }
    const heroTriple = followedAttempt.live.tripleRestitution;
    const heroObservations = followedAttempt.live.observations ?? [];
    const projected = projectRealizationFollowup({
      status: followedAttempt.status,
      terminalStatus: followedAttempt.live.terminalStatus,
      stopRequestedAt: followedAttempt.live.stopRequestedAt,
      stopObservedAt: followedAttempt.live.stopObservedAt,
      runId: followedAttempt.live.runId,
      sendRequestedAt: followedAttempt.live.sendRequestedAt,
      observationState: followedAttempt.live.observationState,
      preEffectResume: preEffectResumeOpen(followedAttempt),
      sdkAvailability: heroTriple?.sdk.availability,
      handoffAvailability: heroTriple?.handoff.availability,
      productionsAvailability: heroTriple?.productions.availability,
      currentAccessAuthorized: heroTriple?.sdk.currentAccess === "authorized" && heroTriple.handoff.currentAccess === "authorized" && heroTriple.productions.currentAccess === "authorized",
      observations: heroObservations,
      terminalObservedAt: terminalBound({
        observations: heroObservations,
        terminalStatus: followedAttempt.live.terminalStatus,
        status: followedAttempt.status,
      }),
    });
    onSurfaceHero?.({
      kicker: "ESPACE PROJET / SUIVI DE LA RÉALISATION",
      title: followPanel === "report" ? "Rapport de réalisation Cursor" : projected.title,
      sub: followPanel === "report"
        ? "Synthèse originale reçue, rattachée à la tentative. Les preuves détaillées restent consultables."
        : projected.description,
    });
  }, [mode, followedAttempt, followPanel, onSurfaceHero]);

  if (mode === "execution" && followedAttempt) {
    const contract = contracts.find((item) => item.id === followedAttempt.plan.contractId) ?? null;
    const triple = followedAttempt.live.tripleRestitution;
    const observations = followedAttempt.live.observations ?? [];
    const repository =
      triple?.productions.repository ??
      triple?.handoff.repository ??
      contract?.body.gitScope?.repositoryFullName ??
      null;
    return (
      <div className="fig-cursor-realization" data-testid="cursor-realization-surface" data-mode={mode}>
        <RealizationFollowup
          projectName={props.projectName ?? "Projet"}
          interventionTitle={contract?.interventionId ? interventionTitle.get(contract.interventionId) ?? null : null}
          contractTitle={contract?.body.title ?? followedAttempt.plan.contractKey}
          contractKey={followedAttempt.plan.contractKey}
          contractVersion={followedAttempt.plan.contractVersion}
          modeLabel={
            followedAttempt.plan.effectProviderMode === "SCRIPTED"
              ? "Mode de qualification"
              : followedAttempt.plan.effectProviderMode === "LIVE"
                ? "Cursor SDK · LIVE"
                : "Mode non établi"
          }
          repository={repository}
          authorizedRepository={contract?.body.gitScope?.repositoryFullName ?? null}
          branch={contract?.body.gitScope?.workBranch ?? null}
          baseSha={contract?.body.gitScope?.baseSha ?? null}
          workSha={triple?.productions.commitSha ?? null}
          handoffSha={triple?.handoff.commitSha ?? null}
          source={{
            status: followedAttempt.status,
            mode: followedAttempt.plan.effectProviderMode ?? null,
            runId: followedAttempt.live.runId,
            agentId: followedAttempt.live.agentId,
            sendRequestedAt: followedAttempt.live.sendRequestedAt,
            ackReceivedAt: followedAttempt.live.ackReceivedAt,
            runObservedAt: followedAttempt.live.runObservedAt,
            terminalObservedAt: terminalBound({ observations, terminalStatus: followedAttempt.live.terminalStatus, status: followedAttempt.status }),
            stopRequestedAt: followedAttempt.live.stopRequestedAt,
            stopObservedAt: followedAttempt.live.stopObservedAt,
            terminalStatus: followedAttempt.live.terminalStatus,
            observationState: followedAttempt.live.observationState,
            operationalDiagnostics: followedAttempt.live.limits,
            mandateRestrictions: mandateRestrictionsFromContract(contract?.body),
            limits: followedAttempt.live.limits,
            observations,
            preEffectResume: preEffectResumeOpen(followedAttempt),
            sdkAvailability: triple?.sdk.availability,
            handoffAvailability: triple?.handoff.availability,
            productionsAvailability: triple?.productions.availability,
            currentAccessAuthorized: triple?.sdk.currentAccess === "authorized" && triple.handoff.currentAccess === "authorized" && triple.productions.currentAccess === "authorized",
            sdkReason: triple?.sdk.reason,
            handoffReason: triple?.handoff.reason,
            productionsReason: triple?.productions.reason,
            interpretation: triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null,
            reportReceivedAt: followedAttempt.live.sdkOriginalReport?.receivedAt ?? null,
            handoffCollectedAt: triple?.handoff.observedAt ?? null,
            productionsObservedAt: null,
          }}
          observations={observations}
          restitutions={[
            {
              key: "report",
              label: "Rapport SDK",
              description: "Synthèse originale reçue",
              availability: restitutionAvailabilityLabel(triple?.sdk.availability),
              detail: triple?.sdk.reason ?? null,
              currentAccess: triple?.sdk.currentAccess,
              consultable: Boolean(followedAttempt.live.sdkOriginalReport?.originalText) && triple?.sdk.currentAccess !== "inaccessible" && triple?.sdk.currentAccess !== "unidentified" && triple?.sdk.currentAccess !== "not_collected",
            },
            {
              key: "handoff",
              label: "Review Handoff Git",
              description: triple?.handoff.commitSha ? `Commit ${triple.handoff.commitSha.slice(0, 12)}` : "Référence non établie",
              availability: restitutionAvailabilityLabel(triple?.handoff.availability),
              detail: triple?.handoff.path ?? null,
              currentAccess: triple?.handoff.currentAccess,
              consultable: Boolean(triple?.handoffMarkdown) && triple?.handoff.currentAccess === "authorized",
            },
            {
              key: "productions",
              label: "Productions Git",
              description: triple?.productions.commitSha ? `Travail ${triple.productions.commitSha.slice(0, 12)}` : "Référence non observée",
              availability: restitutionAvailabilityLabel(triple?.productions.availability),
              detail: triple?.productions.commitSha ? triple.productions.commitSha.slice(0, 12) : null,
              currentAccess: triple?.productions.currentAccess === "authorized" || triple?.productions.currentAccess === "inaccessible" || triple?.productions.currentAccess === "unidentified" || triple?.productions.currentAccess === "not_collected" ? triple.productions.currentAccess : null,
              consultable: Boolean(triple?.productions.commitSha) && triple?.productions.currentAccess === "authorized",
            },
          ]}
          reportText={followedAttempt.live.sdkOriginalReport?.originalText ?? null}
          reportReceivedAt={followedAttempt.live.sdkOriginalReport?.receivedAt ?? null}
          reportFingerprint={followedAttempt.live.sdkOriginalReport?.contentFingerprint ?? null}
          handoffText={triple?.handoffMarkdown ?? null}
          productions={(triple?.productionRefs ?? []).map((item) => ({
            path: item.path,
            commitSha: item.commitSha,
            availability: restitutionAvailabilityLabel(item.availability),
            reason: item.reason ?? null,
            currentAccess: item.currentAccess === "authorized" || item.currentAccess === "inaccessible" || item.currentAccess === "unidentified" || item.currentAccess === "not_collected" ? item.currentAccess : null,
          }))}
          interpretation={triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null}
          technical={{
            attemptId: followedAttempt.attemptId,
            agentId: followedAttempt.live.agentId ?? null,
            runId: followedAttempt.live.runId ?? null,
            decisionId: followedAttempt.decisionId,
            contractFingerprint: contract?.fingerprint ?? null,
            transmissionFingerprint: followedAttempt.live.transmissionFingerprint ?? null,
            fingerprint: followedAttempt.live.sdkOriginalReport?.contentFingerprint ?? null,
          }}
          busy={busy}
          panel={followPanel}
          productionReading={
            productionReading &&
            productionReading.projectId === props.projectId &&
            productionReading.attemptId === followedAttempt.attemptId
              ? productionReading.content
              : null
          }
          onPanel={setFollowPanel}
          onReadProduction={(item: FollowupProduction) => {
            readHeldProduction(followedAttempt.attemptId, repository, item);
          }}
          onAction={(action: FollowupAction) => {
            if (action === "stop") void requestStop(followedAttempt.attemptId);
            if (action === "reconcile") void reconcileAttempt(followedAttempt.attemptId);
            if (action === "refresh") void refreshCollection(followedAttempt.attemptId);
            if (action === "resume") void resumeRealization(followedAttempt.attemptId);
          }}
          onContract={() => {
            dismissedFollowupRef.current = followedAttempt.attemptId;
            setFollowedAttemptId(null);
            setFollowPanel("activity");
            onFollowupNavigation?.(followedAttempt.attemptId, false);
            if (contract) setSelectedContract(contract);
            setSelectedAttempt(followedAttempt);
            setInspection(true);
          }}
          onWork={() => {
            window.location.assign(`/projects/${props.projectId}?surface=travail&attempt=${followedAttempt.attemptId}`);
          }}
          onRegistry={() => {
            dismissedFollowupRef.current = followedAttempt.attemptId;
            setFollowedAttemptId(null);
            setFollowPanel("activity");
            setSelectedAttempt(followedAttempt);
            onFollowupNavigation?.(followedAttempt.attemptId, false);
          }}
          onResults={() => {
            window.location.assign(
              `/projects/${props.projectId}?surface=publication&attempt=${followedAttempt.attemptId}`,
            );
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="fig-cursor-realization"
      data-testid="cursor-realization-surface"
      data-mode={mode}
    >
      {status || pendingRequalify ? (
        <div className="fig-realization-status-bar" data-testid="realization-status-bar">
          {status ? (
            <>
              <p role="status" data-testid="realization-status" className="fig-cv-meta">
                {status}
              </p>
              {statusExact ? (
                <details data-testid="realization-status-exact">
                  <summary>Motif exact</summary>
                  <p>{statusExact}</p>
                </details>
              ) : null}
            </>
          ) : null}
          {pendingRequalify ? (
            <p>
              <button
                type="button"
                className="btn"
                data-testid="d8-explicit-requalify"
                disabled={busy}
                onClick={() => void confirmRequalify()}
              >
                Requalifier le bilan (acte explicite)
              </button>
            </p>
          ) : null}
        </div>
      ) : null}

      {confirmOpen && selectedContract ? (
        <D6ConfirmLaunch
          busy={busy}
          onYes={() => void confirmYes()}
          onNo={() => void confirmNo()}
          onCancel={() => void cancelConsultation()}
        />
      ) : null}

      {showExecutionChrome ? (
        <div
          className={inspecting ? "fig-exec-split is-inspection" : "fig-exec-split"}
          data-testid="execution-split"
        >
          <section
            className="fig-exec-list-panel"
            data-testid={inspecting && selectedContract ? "execution-mandate" : "realization-attempts"}
          >
            {inspecting && selectedContract ? (
              <>
                <div className="fig-exec-detail-head">
                  <p className="fig-cv-kicker">
                    Contrat
                    {selectedContract.interventionId
                      ? ` · ${interventionTitle.get(selectedContract.interventionId) || "intervention rattachée"}`
                      : ""}
                  </p>
                  <span className="fig-tag">
                    Version {selectedContract.version}
                    {selectedIsHistorical ? " · historique" : " · actuelle"}
                  </span>
                </div>
                <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
                <p className="fig-cv-meta">{contractStatusLabel(selectedContract.status)}</p>
                <section className="fig-mandate-card" data-testid="execution-mandate-scope">
                  <h4>Mandat et portée</h4>
                  <p>
                    {props.projectName?.trim() || "Projet"} · version {selectedContract.version}.
                    L&apos;autorisation porte sur cette version exacte.
                  </p>
                  <p>
                    {(selectedContract.body.exclusions ?? []).length > 0 ||
                    (selectedContract.body.stopConditions ?? []).length > 0
                      ? "Des limites sont inscrites dans le contrat. Leur texte complet reste dans la visionneuse."
                      : "Aucune limite supplémentaire n'est inscrite sur cette version."}
                  </p>
                </section>
                <section className="fig-mandate-card" data-testid="execution-mandate-controls">
                  <h4>Contrôles préalables</h4>
                  <p className="fig-preflight-line"><strong>Version</strong><span>Identifiée</span></p>
                  <p className="fig-preflight-line">
                    <strong>Limites</strong>
                    <span>
                      {(selectedContract.body.stopConditions ?? []).length > 0 ||
                      (selectedContract.body.exclusions ?? []).length > 0
                        ? "Présentes, à relire"
                        : "Non renseignées"}
                    </span>
                  </p>
                  <p className="fig-preflight-line"><strong>Droits</strong><span>Non accordés — revus au déclenchement</span></p>
                  <p className="fig-preflight-line"><strong>Transmission</strong><span>Non établie</span></p>
                </section>
                <section className="fig-mandate-card" data-testid="execution-mandate-attempts">
                  <h4>Tentatives</h4>
                  {attempts.filter((attempt) => attempt.plan.contractId === selectedContract.id).length === 0 ? (
                    <p>Aucune tentative. Aucun effet n&apos;a été déclaré.</p>
                  ) : (
                    <ul>
                      {attempts
                        .filter((attempt) => attempt.plan.contractId === selectedContract.id)
                        .map((attempt) => (
                          <li key={attempt.attemptId}>
                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
                            {" · "}
                            {attemptStatusLabel(attempt.status)}
                          </li>
                        ))}
                    </ul>
                  )}
                  <p>Une nouvelle réalisation reste un acte explicite. Un état terminal ne prouve pas la conformité.</p>
                </section>
                <div className="fig-exec-mandate-actions">
                  <button type="button" className="btn secondary" data-testid="execution-back-to-interventions" onClick={() => setInspection(false)}>
                    Retour aux interventions
                  </button>
                  {!selectedIsHistorical &&
                  (selectedContract.status === "DRAFT" || selectedContract.status === "NEEDS_REVISION") ? (
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid={`contract-ready-${selectedContract.id}`}
                      disabled={busy}
                      onClick={() => void qualifyReady(selectedContract)}
                    >
                      Vérifier si le contrat est prêt
                    </button>
                  ) : null}
                  {readyNotice(selectedContract.id)}
                  {readyFeedback?.contractId === selectedContract.id &&
                  readyFeedback.resumeAvailable === true &&
                  !selectedIsHistorical ? (
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid="contract-resume-wait"
                      disabled={busy}
                      onClick={() => void resumeLostWait(selectedContract)}
                    >
                      Reprendre la qualification
                    </button>
                  ) : null}
                  {launchBlock && selectedContract?.status === "READY" && !selectedIsHistorical ? (
                    <p data-testid="execution-not-applicable">{launchBlock}</p>
                  ) : null}
                  {selectedExecutable ? (
                    <button
                      type="button"
                      className="btn"
                      data-testid="execution-request-execute"
                      disabled={busy}
                      onClick={() => void prepareFromContract(selectedContract)}
                    >
                      Exécuter
                    </button>
                  ) : null}
                  {resumeDecision ? (
                    <button
                      type="button"
                      className="btn"
                      data-testid="execution-resume-decision"
                      disabled={busy}
                      onClick={resumeDecision}
                    >
                      Reprendre la décision
                    </button>
                  ) : null}
                </div>
              </>
            ) : (
              <>
            <div className="fig-exec-list-head">
              <h3>Interventions du projet</h3>
              <span className="fig-exec-count">
                {interventionCount} intervention{interventionCount === 1 ? "" : "s"} · {logicalContractCount} contrat{logicalContractCount === 1 ? "" : "s"} · {contracts.length} version{contracts.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="fig-exec-filters" role="group" aria-label="Filtres">
              <label className="fig-exec-filter-field">
                <span className="sr-only">Date</span>
                <select
                  className="fig-exec-filter-select"
                  data-testid="execution-date-filter"
                  value={dateFilter}
                  onChange={(event) =>
                    setDateFilter(event.target.value as "all" | "recent" | "older")
                  }
                >
                  <option value="all">Date : Toutes</option>
                  <option value="recent">Date : 30 derniers jours</option>
                  <option value="older">Date : Antérieures</option>
                </select>
              </label>
              <label className="fig-exec-filter-field">
                <span className="sr-only">Statut</span>
                <select
                  className="fig-exec-filter-select"
                  data-testid="execution-status-filter"
                  value={contractStatusFilter}
                  onChange={(event) =>
                    setContractStatusFilter(event.target.value as "all" | "draft" | "ready")
                  }
                >
                  <option value="all">Statut : Tous</option>
                  <option value="draft">Statut : En préparation</option>
                  <option value="ready">Statut : Prêt à réaliser</option>
                </select>
              </label>
            </div>
            {filteredAttempts.length === 0 && contracts.length === 0 ? (
              <p className="muted">Aucune intervention Cursor pour ce projet.</p>
            ) : (
              <ul className="fig-exec-cards">
                {[...contractGroups.entries()].map(([interventionId, rows]) => {
                  const visibleRows = rows.filter((contract) => {
                    if (contractStatusFilter === "draft" && contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
                      return false;
                    }
                    if (contractStatusFilter === "ready" && contract.status !== "READY") return false;
                    if (dateFilter !== "all" && contract.createdAt) {
                      const age = Date.now() - Date.parse(contract.createdAt);
                      const recent = age <= 30 * 24 * 60 * 60 * 1000;
                      if (dateFilter === "recent" && !recent) return false;
                      if (dateFilter === "older" && recent) return false;
                    }
                    return true;
                  });
                  if (visibleRows.length === 0) return null;
                  const contractCount = new Set(rows.map((contract) => contract.contractKey)).size;
                  const visibleContractCount = new Set(visibleRows.map((contract) => contract.contractKey)).size;
                  const intervention = interventions.find((item) => item.id === interventionId);
                  const branchSelected = rows.some((contract) => contract.id === selectedContract?.id);
                  const bilanCount = attempts.filter(
                    (attempt) =>
                      visibleRows.some((contract) => contract.id === attempt.plan.contractId) &&
                      dossierIsListed(dossierAvailability(attempt)),
                  ).length;
                  return (
                  <li key={`iv-${interventionId}`} className="fig-tree-item">
                    <details
                      open={interventionOpen[interventionId] === true}
                      className="fig-exec-intervention"
                      data-testid={`intervention-${interventionId}`}
                      onToggle={(event) => {
                        const next = event.currentTarget.open;
                        setInterventionOpen((prev) =>
                          prev[interventionId] === next ? prev : { ...prev, [interventionId]: next },
                        );
                      }}
                    >
                      <summary className={branchSelected ? "fig-tree-row fig-tree-row-intervention is-context" : "fig-tree-row fig-tree-row-intervention"}>
                        <span className="fig-tree-chevron" aria-hidden="true" />
                        <span className="fig-tree-body">
                          <span className="fig-tree-title" title={intervention?.title || undefined}>
                            {interventionId === "unattached"
                              ? "Contrats sans intervention identifiée"
                              : intervention?.title || "Intervention"}
                          </span>
                          <span className="fig-tree-meta-line">
                            <span className="fig-tree-meta">
                              {intervention ? interventionStatusLabel(intervention.status) : "Rattachement non identifié"}
                              {bilanCount > 0
                                ? ` · ${bilanCount} bilan${bilanCount === 1 ? "" : "s"}`
                                : ""}
                            </span>
                            <span className="fig-tree-count">
                              {visibleContractCount === contractCount
                                ? `${contractCount} CONTRAT${contractCount === 1 ? "" : "S"}`
                                : `${visibleContractCount} affiché${visibleContractCount === 1 ? "" : "s"} · ${contractCount}`}
                            </span>
                          </span>
                        </span>
                      </summary>
                    <ul className="fig-tree-branch">
                      {Object.entries(
                        visibleRows.reduce<Record<string, ContractRow[]>>((groups, contract) => {
                          groups[contract.contractKey] = [
                            ...(groups[contract.contractKey] ?? []),
                            contract,
                          ];
                          return groups;
                        }, {}),
                      ).map(([contractKey, versions]) => {
                        const ordered = [...versions].sort((a, b) => b.version - a.version);
                        const head = logicalContractHead(
                          rows.filter((contract) => contract.contractKey === contractKey),
                          versions,
                        );
                        const current = head.current ?? ordered[0];
                        const opened = versions.some((c) => c.id === selectedContract?.id);
                        const detailsOpen = contractOpen[contractKey] === true;
                        return (
                          <li key={contractKey} className="fig-tree-item">
                            <details
                              open={detailsOpen}
                              className={opened ? "fig-exec-contract is-current" : "fig-exec-contract"}
                              data-testid={`contract-key-${contractKey}`}
                              onToggle={(event) => {
                                const next = event.currentTarget.open;
                                setContractOpen((prev) =>
                                  prev[contractKey] === next ? prev : { ...prev, [contractKey]: next },
                                );
                              }}
                            >
                              <summary className="fig-tree-row fig-tree-row-contract">
                              <span className="fig-tree-chevron" aria-hidden="true" />
                              <span className="fig-tree-body">
                              <span className="fig-tree-title" title={current?.body.title || "Contrat"}>
                                {current?.body.title || "Contrat"}
                              </span>
                              <span className="fig-tree-meta-line">
                              <span className="fig-tree-meta">
                                {head.visibleCount === head.totalCount
                                  ? `${head.totalCount} version${head.totalCount === 1 ? "" : "s"}`
                                  : `${head.visibleCount} affichée${head.visibleCount === 1 ? "" : "s"} · ${head.totalCount}`}
                                {head.currentVisible ? "" : " · version courante masquée"}
                              </span>
                              <span className="fig-tree-status">{contractStatusLabel(current?.status)}</span>
                              </span>
                              </span>
                              </summary>
                              <ul className="fig-tree-branch">
                                {ordered.map((c) => {
                                  const currentVersion = currentVersionByKey.get(c.contractKey) ?? c.version;
                                  const historical = c.version < currentVersion;
                                  const selected = selectedContract?.id === c.id && !selectedAttempt;
                                  const linked = filteredAttempts.filter(
                                    (attempt) => attempt.plan.contractId === c.id,
                                  );
                                  const attemptsOpen = versionOpen[c.id] !== false;
                                  const tone = (status: string) => `is-${attemptTone(status)}`;
                                  return (
                                    <li key={`c-${c.id}`} className="fig-tree-item">
                                      <div
                                        className={
                                          selected
                                            ? "fig-tree-row fig-tree-row-version is-selected"
                                            : "fig-tree-row fig-tree-row-version"
                                        }
                                      >
                                        <button
                                          type="button"
                                          className="fig-tree-chevron-btn"
                                          aria-expanded={linked.length > 0 ? attemptsOpen : undefined}
                                          aria-label={attemptsOpen ? "Replier les tentatives" : "Déplier les tentatives"}
                                          data-testid={`version-toggle-${c.id}`}
                                          disabled={linked.length === 0}
                                          onClick={() =>
                                            setVersionOpen((prev) => ({
                                              ...prev,
                                              [c.id]: prev[c.id] === false,
                                            }))
                                          }
                                        >
                                          <span
                                            className={
                                              linked.length === 0
                                                ? "fig-tree-chevron is-empty"
                                                : attemptsOpen
                                                  ? "fig-tree-chevron is-open"
                                                  : "fig-tree-chevron"
                                            }
                                            aria-hidden="true"
                                          />
                                        </button>
                                        <button
                                          type="button"
                                          className="fig-tree-select"
                                          data-testid={`contract-select-${c.id}`}
                                          data-historical={historical ? "1" : "0"}
                                          disabled={busy}
                                          title={c.body.title}
                                          onClick={() => {
                                            setSelectedContract(c);
                                            setSelectedAttempt(null);
                                            setInspection(false);
                                            setBilan(null);
                                            setInstructionExpanded(false);
                                          }}
                                        >
                                          <span className="fig-tree-title">
                                            Version {c.version}
                                            {historical ? " · historique" : " · actuelle"}
                                          </span>
                                        </button>
                                        <span className="fig-tree-status" title="Statut de la version du contrat, distinct des tentatives">{contractStatusLabel(c.status)}</span>
                                      </div>
                                      {linked.length > 0 && attemptsOpen ? (
                                        <ul className="fig-tree-branch">
                                          {linked.map((attempt) => (
                                            <li key={attempt.attemptId} className="fig-tree-item">
                                              <div
                                                className={
                                                  selectedAttempt?.attemptId === attempt.attemptId
                                                    ? "fig-tree-row fig-tree-row-attempt is-selected"
                                                    : "fig-tree-row fig-tree-row-attempt"
                                                }
                                                data-attempt-tone={attemptTone(attempt.status)}
                                              >
                                                <span className={`fig-tree-bullet ${tone(attempt.status)}`} aria-hidden="true">•</span>
                                                <button
                                                  type="button"
                                                  className="fig-tree-select"
                                                  data-testid={`attempt-row-${attempt.attemptId}`}
                                                  onClick={() => {
                                                    setSelectedAttempt(attempt);
                                                    setSelectedContract(c);
                                                    setInspection(false);
                                                  }}
                                                >
                                                  <span className="fig-tree-title">
                                                    {attempt.plan.effectProviderMode === "SCRIPTED"
                                                      ? "Qualification"
                                                      : "Réalisation"}
                                                  </span>
                                                </button>
                                                <span className="fig-tree-attempt-aside">
                                                  <span className={`fig-tree-status ${tone(attempt.status)}`} title="Statut de la tentative">
                                                    {attemptStatusLabel(attempt.status)}
                                                  </span>
                                                  <button
                                                    type="button"
                                                    className="fig-followup-quiet"
                                                    data-testid={`attempt-follow-${attempt.attemptId}`}
                                                    onClick={() => {
                                                      dismissedFollowupRef.current = null;
                                                      setSelectedAttempt(attempt);
                                                      setSelectedContract(c);
                                                      setInspection(false);
                                                      setFollowedAttemptId(attempt.attemptId);
                                                      setFollowPanel("activity");
                                                      onFollowupNavigation?.(attempt.attemptId, true);
                                                    }}
                                                  >
                                                    Suivi
                                                  </button>
                                                </span>
                                              </div>
                                            </li>
                                          ))}
                                        </ul>
                                      ) : null}
                                    </li>
                                  );
                                })}
                              </ul>
                            </details>
                          </li>
                        );
                      })}
                    </ul>
                    </details>
                  </li>
                  );
                })}
              </ul>
            )}
              </>
            )}
          </section>

          <section className="fig-exec-detail-panel" data-testid="execution-detail">
            {viewerModel && selectedContract && inspecting ? (
              <>
                <ContractViewer
                  contract={viewerModel}
                  instructionExpanded={instructionExpanded}
                  onToggleInstruction={() => setInstruction(!instructionExpanded)}
                  onClose={() => setInspection(false)}
                  onRequestExecute={
                    resumeDecision
                      ? resumeDecision
                      : selectedExecutable
                        ? () => void prepareFromContract(selectedContract)
                        : undefined
                  }
                  requestLabel={resumeDecision ? "Reprendre la décision" : "Exécuter"}
                  executeDisabled={busy || (!selectedExecutable && !resumeDecision)}
                  transmissionNote={contractTransmissionNote(Boolean(resumeDecision))}
                />
              </>
            ) : selectedContract && !selectedAttempt ? (
              <>
                <div className="fig-exec-detail-head">
                  <p className="fig-cv-kicker">
                    Version {selectedContract.version}
                    {selectedIsHistorical ? " · historique" : " · actuelle"}
                  </p>
                  <span className="fig-tag">{contractStatusLabel(selectedContract.status)}</span>
                </div>
                <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
                <div className="fig-exec-detail-grid fig-exec-detail-grid--3">
                  <div className="fig-exec-detail-card">
                    <p className="fig-exec-detail-card-label">PROJET</p>
                    <p className="fig-exec-detail-card-value">
                      {props.projectName?.trim() || props.projectId}
                    </p>
                  </div>
                  <div className="fig-exec-detail-card">
                    <p className="fig-exec-detail-card-label">VERSION</p>
                    <p className="fig-exec-detail-card-value">
                      Version {selectedContract.version}
                    </p>
                  </div>
                  <div className="fig-exec-detail-card">
                    <p className="fig-exec-detail-card-label">INTERVENTION</p>
                    <p className="fig-exec-detail-card-value">
                      {selectedContract.interventionId
                        ? interventionTitle.get(selectedContract.interventionId) || "Intervention rattachée"
                        : "Rattachement non identifié"}
                    </p>
                  </div>
                </div>
                <section className="fig-exec-situation" data-testid="execution-situation" data-situation="contract">
                  <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
                  <p className="fig-cv-meta">
                    {(() => {
                      const linked = attempts.filter(
                        (attempt) => attempt.plan.contractId === selectedContract.id,
                      );
                      const refused = linked.some((attempt) => attempt.status === "CANCELLED");
                      const realized = linked.some((attempt) =>
                        ["COMPLETED", "AUTHORIZED", "DISPATCHED"].includes(attempt.status),
                      );
                      const waiting = linked.some((attempt) => attempt.status === "PREPARED");
                      const resumable = linked.find((attempt) => preEffectResumeOpen(attempt));
                      if (selectedIsHistorical) {
                        return "Cette version est conservée. Elle ne peut plus être réalisée.";
                      }
                      if (resumable) {
                        return attemptSituation({
                          status: resumable.status,
                          preEffectRefusal: resumable.live.preEffectRefusal,
                        });
                      }
                      if (waiting) return "Une décision est en attente sur cette version.";
                      if (refused && realized) {
                        return "Un refus a été enregistré, puis une réalisation a été engagée. Le refus reste distinct.";
                      }
                      if (realized) {
                        return "Une réalisation a déjà été engagée sur cette version. Cet état ne prouve pas que le résultat est conforme.";
                      }
                      if (refused) {
                        return "Un refus a été enregistré. Cette version peut être proposée de nouveau.";
                      }
                      if (selectedContract.status === "READY") {
                        return "Le contrat est prêt. L'autorisation n'est pas encore donnée.";
                      }
                      return "Le contrat n'est pas encore prêt à être réalisé.";
                    })()}
                  </p>
                  <div className="fig-exec-filters">
                    <button
                      type="button"
                      className="btn"
                      data-testid="contract-consult"
                      onClick={() => {
                        setInspection(true);
                        setInstructionExpanded(false);
                      }}
                    >
                      Consulter le contrat
                    </button>
                    {resumeDecision ? (
                      <button
                        type="button"
                        className="btn"
                        data-testid="execution-resume-decision"
                        disabled={busy}
                        onClick={resumeDecision}
                      >
                        Reprendre la décision
                      </button>
                    ) : null}
                    {(() => {
                      const resumable = attempts.find(
                        (attempt) =>
                          attempt.plan.contractId === selectedContract.id && preEffectResumeOpen(attempt),
                      );
                      if (!resumable) return null;
                      return (
                        <button
                          type="button"
                          className="btn"
                          data-testid="execution-resume-realization"
                          disabled={busy}
                          onClick={() => void resumeRealization(resumable.attemptId)}
                        >
                          Reprendre la réalisation
                        </button>
                      );
                    })()}
                    {!selectedIsHistorical &&
                    (selectedContract.status === "DRAFT" ||
                      selectedContract.status === "NEEDS_REVISION") ? (
                      <button
                        type="button"
                        className="btn secondary"
                        data-testid={`contract-ready-${selectedContract.id}`}
                        disabled={busy}
                        onClick={() => void qualifyReady(selectedContract)}
                      >
                        Vérifier si le contrat est prêt
                      </button>
                    ) : null}
                    {readyNotice(selectedContract.id)}
                    {readyFeedback?.contractId === selectedContract.id &&
                    readyFeedback.resumeAvailable === true &&
                    !selectedIsHistorical ? (
                      <button
                        type="button"
                        className="btn secondary"
                        data-testid="contract-resume-wait"
                        disabled={busy}
                        onClick={() => void resumeLostWait(selectedContract)}
                      >
                        Reprendre la qualification
                      </button>
                    ) : null}
                  </div>
                </section>
                <section className="fig-exec-situation" data-testid="execution-attempts">
                  <p className="fig-cv-kicker">TENTATIVES TECHNIQUES</p>
                  {attempts.filter((attempt) => attempt.plan.contractId === selectedContract.id).length === 0 ? (
                    <>
                      <p className="fig-cv-meta">Aucune tentative</p>
                      <p className="fig-cv-meta">Le suivi apparaîtra après une décision explicite.</p>
                    </>
                  ) : (
                    <ul>
                      {attempts
                        .filter((attempt) => attempt.plan.contractId === selectedContract.id)
                        .map((attempt) => (
                          <li key={attempt.attemptId}>
                            <button
                              type="button"
                              className="fig-tree-select"
                              data-testid={`attempt-detail-follow-${attempt.attemptId}`}
                              onClick={() => {
                                dismissedFollowupRef.current = null;
                                setSelectedAttempt(attempt);
                                setSelectedContract(selectedContract);
                                setInspection(false);
                                setFollowedAttemptId(attempt.attemptId);
                                setFollowPanel("activity");
                                onFollowupNavigation?.(attempt.attemptId, true);
                              }}
                            >
                              {attempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
                              {" · "}
                              {attemptStatusLabel(attempt.status)}
                              {" · Suivi"}
                            </button>
                          </li>
                        ))}
                    </ul>
                  )}
                </section>
                <p className="fig-cv-meta">Le lancement reste soumis aux contrôles d&apos;autorité.</p>
              </>
            ) : focusAttempt ? (
              <>
                <p className="fig-followup-kicker">{focusIntervention ?? "Intervention"} / {focusAttempt.plan.contractKey.slice(0, 12)} / Version {focusAttempt.plan.contractVersion} / {focusAttempt.attemptId.slice(0, 12)}</p>
                <h3 className="fig-followup-mission">
                  {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.title ?? focusAttempt.plan.contractKey}
                </h3>
                <p className="fig-followup-observed">
                  {attemptStatusLabel(focusAttempt.status)}
                  {focusAttempt.plan.effectProviderMode ? ` · ${focusAttempt.plan.effectProviderMode}` : ""}
                </p>
                <section className="fig-exec-situation" data-testid="execution-situation" data-situation="attempt">
                  <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
                  <p className="fig-cv-meta">
                    {attemptStatusLabel(focusAttempt.status)}.{" "}
                    {focusAttempt.status === "COMPLETED"
                      ? "Cet achèvement ne prouve pas que le résultat est conforme."
                      : focusAttempt.status === "CANCELLED"
                        ? "Aucune réalisation n'a été lancée."
                        : focusAttempt.status === "AMBIGUOUS"
                          ? "Vérifiez l'avancement avant de décider de la suite."
                          : "Aucune conformité n'est établie par cet état."}
                  </p>
                  <div className="fig-exec-filters">
                    <button
                      type="button"
                      className="btn"
                      data-testid="open-realization-followup"
                      onClick={() => {
                        dismissedFollowupRef.current = null;
                        setFollowedAttemptId(focusAttempt.attemptId);
                        setFollowPanel("activity");
                        onFollowupNavigation?.(focusAttempt.attemptId, true);
                      }}
                    >
                      Ouvrir le suivi de la tentative
                    </button>
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid={`attempt-open-contract-${focusAttempt.attemptId}`}
                      onClick={() => {
                        const c = contracts.find(
                          (x) => x.id === focusAttempt.plan.contractId,
                        );
                        if (c) {
                          setSelectedContract(c);
                          setSelectedAttempt(null);
                        }
                      }}
                    >
                      Consulter le contrat
                    </button>
                    {props.onDiscussWithNora ? (
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid={`attempt-reprise-nora-${focusAttempt.attemptId}`}
                      onClick={() => {
                        props.onDiscussWithNora?.({
                          attemptId: focusAttempt.attemptId,
                          contractId: focusAttempt.plan.contractId,
                          handoffId: null,
                          dossierVersion: null,
                          verdictD8: focusAttempt.live.terminalStatus ?? focusAttempt.status,
                          noraKind: null,
                          fingerprint: focusAttempt.fingerprint,
                          pieces: null,
                        });
                      }}
                    >
                      Reprendre avec Nora
                    </button>
                    ) : null}
                  </div>
                </section>
                {focusAttempt.status === "DISPATCHED" ||
                focusAttempt.status === "AMBIGUOUS" ||
                focusAttempt.live.lastActivitySummary ? (
                  <div className="fig-exec-live-panel" data-testid="ml5-live-panel">
                    <p className="fig-followup-kicker">Restitution de la tentative</p>
                    <p className="fig-cv-meta" data-testid="attempt-situation">
                      {attemptSituation({
                        status: focusAttempt.status,
                        mode: focusAttempt.plan.effectProviderMode,
                        stopRequestedAt: focusAttempt.live.stopRequestedAt,
                        stopObservedAt: focusAttempt.live.stopObservedAt,
                        terminalStatus: focusAttempt.live.terminalStatus,
                        runId: focusAttempt.live.runId,
                        sendRequestedAt: focusAttempt.live.sendRequestedAt,
                        observationState: focusAttempt.live.observationState,
                        preEffectRefusal: focusAttempt.live.preEffectRefusal,
                      })}
                    </p>
                    {preEffectResumeOpen(focusAttempt) ? (
                      <button
                        type="button"
                        className="btn"
                        data-testid="execution-resume-realization"
                        disabled={busy}
                        onClick={() => void resumeRealization(focusAttempt.attemptId)}
                      >
                        Reprendre la réalisation
                      </button>
                    ) : null}
                    <ul className="fig-followup-restitutions">
                      <li data-testid="restitution-sdk">
                        <span className="fig-followup-restitution-copy"><strong>Rapport SDK</strong><span>Synthèse originale</span></span>
                        <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.sdk.availability === "received" ? "ready" : "partial"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}</span></span>
                      </li>
                      <li data-testid="restitution-handoff">
                        <span className="fig-followup-restitution-copy"><strong>Review Handoff Git</strong><span>{focusAttempt.live.tripleRestitution?.handoff.commitSha?.slice(0, 12) ?? "Référence non établie"}</span></span>
                        <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.handoff.currentAccess === "authorized" ? "ready" : "missing"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.handoff.availability)}</span></span>
                      </li>
                      <li data-testid="restitution-productions">
                        <span className="fig-followup-restitution-copy"><strong>Productions Git</strong><span>{focusAttempt.live.tripleRestitution?.productions.commitSha?.slice(0, 12) ?? "Référence non observée"}</span></span>
                        <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.productions.currentAccess === "authorized" ? "ready" : "missing"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}</span></span>
                      </li>
                    </ul>
                    <section className="fig-followup-card" data-testid="authorized-publication">
                      <h4>Publication autorisée</h4>
                      <p>Mandat · {focusContract?.body.gitScope?.repositoryFullName ?? "dépôt non établi"} · {focusContract?.body.gitScope?.workBranch ?? "branche non établie"} · base {focusContract?.body.gitScope?.baseSha?.slice(0, 12) ?? "non établie"}</p>
                      <p className="fig-followup-meta">Publication observée · {focusAttempt.live.tripleRestitution?.productions.commitSha?.slice(0, 12) ?? "non observée"}</p>
                    </section>
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid={`attempt-refresh-collection-${focusAttempt.attemptId}`}
                      onClick={() => void refreshCollection(focusAttempt.attemptId)}
                    >
                      Actualiser la collecte
                    </button>
                  </div>
                ) : (
                  <section className="fig-exec-situation" data-testid="execution-tentatives">
                    <p className="fig-cv-kicker">TENTATIVES TECHNIQUES</p>
                    <p className="fig-cv-meta">
                      {focusAttempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
                      {" · "}
                      {attemptStatusLabel(focusAttempt.status)}
                    </p>
                  </section>
                )}
                <div className="fig-exec-filters" style={{ marginTop: 12 }}>
                  {focusAttempt.status === "COMPLETED" || focusAttempt.status === "FAILED" ? (
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid={`attempt-bilan-${focusAttempt.attemptId}`}
                      onClick={() => {
                        const url = new URL(window.location.href);
                        url.searchParams.set("surface", "publication");
                        url.searchParams.set("attempt", focusAttempt.attemptId);
                        window.location.assign(url.toString());
                      }}
                    >
                      Consulter le bilan
                    </button>
                  ) : null}
                  {focusAttempt.status === "DISPATCHED" ||
                  focusAttempt.status === "AMBIGUOUS" ? (
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid="cursor-reconcile"
                      data-attempt-id={focusAttempt.attemptId}
                      disabled={busy}
                      onClick={() => void reconcileAttempt(focusAttempt.attemptId)}
                    >
                      Réconcilier
                    </button>
                  ) : null}
                  {focusAttempt.status === "DISPATCHED" ? (
                    <button
                      type="button"
                      className="btn secondary"
                      data-testid={`attempt-stop-${focusAttempt.attemptId}`}
                      onClick={() => void requestStop(focusAttempt.attemptId)}
                    >
                      Demander STOP
                    </button>
                  ) : null}
                </div>
              </>
            ) : (
              <p className="muted">
                Sélectionnez un contrat ou une intervention à gauche.
              </p>
            )}
          </section>
        </div>
      ) : null}

      {showResultsChrome ? (
        <div className="fig-results-split" data-testid="results-split">
          <section
            className="fig-results-bilans-list"
            data-testid="realization-attempts"
          >
            <div className="fig-results-bilans-head">
              <h3>Bilans disponibles</h3>
              <span className="fig-results-bilans-count" data-testid="bilans-count">
                {dossierCount} bilan{dossierCount === 1 ? "" : "s"}
              </span>
            </div>
            <p className="fig-results-list-sub">
              Dossiers disponibles, regroupés par intervention
            </p>
            <hr className="fig-results-list-rule" />
            {listedDossiers.length === 0 ? (
              <p className="muted">Aucun bilan pour ce projet.</p>
            ) : (
              [...dossierGroups(listedDossiers, contracts).entries()].map(([interventionId, rows]) => (
                <details
                  key={interventionId}
                  className="fig-exec-intervention fig-results-intervention"
                  data-testid={`results-intervention-${interventionId}`}
                  open={resultsOpen[interventionId] === true}
                  onToggle={(event) => {
                    const next = event.currentTarget.open;
                    setResultsOpen((prev) =>
                      prev[interventionId] === next ? prev : { ...prev, [interventionId]: next },
                    );
                  }}
                >
                  <summary className="fig-tree-row fig-tree-row-intervention">
                    <span className="fig-tree-chevron" aria-hidden="true" />
                    <span className="fig-tree-body">
                      <span className="fig-tree-meta-line">
                        <span className="fig-tree-title">
                          {interventionId === "unattached"
                            ? "Sans intervention identifiée"
                            : interventionTitle.get(interventionId) || "Intervention"}
                        </span>
                        <span className="fig-tree-count">
                          {rows.length} bilan{rows.length === 1 ? "" : "s"}
                        </span>
                      </span>
                    </span>
                  </summary>
                  <ul className="fig-results-bilans-ul">
                    {rows.map((a) => {
                      const selected = selectedAttempt?.attemptId === a.attemptId;
                      const contract = contracts.find((item) => item.id === a.plan.contractId);
                      return (
                        <li
                          key={a.attemptId}
                          data-testid={`attempt-row-${a.attemptId}`}
                          data-selected={selected ? "1" : "0"}
                        >
                          <button
                            type="button"
                            className={
                              selected
                                ? "fig-results-bilan-card is-selected"
                                : "fig-results-bilan-card"
                            }
                            data-testid={`attempt-bilan-${a.attemptId}`}
                            onClick={() => void openBilan(a)}
                          >
                            <span className="fig-results-bilan-kicker">
                              {contract?.contractKey ?? "Contrat non identifié"}
                              {contract?.version != null ? ` · V${contract.version}` : ""}
                            </span>
                            <span className="fig-results-bilan-title">
                              {contract?.body.title ||
                                attemptActivityLabel(
                                  a.live.lastActivitySummary,
                                  a.plan.contractVersion,
                                )}
                            </span>
                            <span className="fig-results-bilan-meta">
                              {registerActivityLabel(a.live.lastActivitySummary, a.status)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              ))
            )}
            <p className="fig-travail-viewer-meta">
              Lecture seule · aucun arbitrage requis dans cette vue
            </p>
          </section>
          <div className="fig-results-dossier" data-testid="results-dossier">
            {bilan && selectedAttempt ? (
              <RealizationBilan
                attemptId={selectedAttempt.attemptId}
                verdict={bilan.verdict}
                rubrics={bilan.rubrics}
                limits={bilan.limits}
                noraAnalysisMarkdown={bilan.noraAnalysisMarkdown}
                noraAnalysisKind={bilan.noraAnalysisKind}
                analysis={bilan.analysis}
                dossier={bilan.dossier}
                activeTab={bilanTab}
                onTabChange={setBilanTab}
                onDiscussWithNora={() => {
                  const d = bilan.dossier;
                  props.onDiscussWithNora?.({
                    attemptId: selectedAttempt.attemptId,
                    contractId: d?.contractId ?? selectedAttempt.plan.contractId,
                    handoffId: d?.handoffId ?? null,
                    dossierVersion: d?.dossierVersion ?? null,
                    verdictD8: bilan.verdict,
                    noraKind: bilan.noraAnalysisKind ?? null,
                    fingerprint: selectedAttempt.fingerprint,
                    pieces: d?.filesConsulted?.length
                      ? d.filesConsulted.map((f) => f.path)
                      : null,
                    snapshotRef: bilan.snapshotRef ?? null,
                    qualificationId: bilan.qualificationId ?? null,
                  });
                }}
                history={bilan.history}
                heldHandoff={bilan.heldHandoff}
                pieces={heldPiecesForAttempt(selectedAttempt, bilan.heldHandoff ?? null)}
                productionReading={productionReading}
                onReadProduction={(file) => {
                  const repository =
                    selectedAttempt.live.tripleRestitution?.productions.repository ??
                    selectedAttempt.live.tripleRestitution?.handoff.repository ??
                    focusContract?.body.gitScope?.repositoryFullName ??
                    null;
                  readHeldProduction(selectedAttempt.attemptId, repository, file);
                }}
                initialSynthesisVariant={props.referencePreview?.variant}
                identity={{
                  interventionLabel: focusIntervention,
                  contractKey: focusContract?.contractKey ?? selectedAttempt.plan.contractKey,
                  contractVersion: focusContract?.version ?? selectedAttempt.plan.contractVersion,
                  contractTitle: focusContract?.body.title ?? null,
                  attemptOrdinal: "1",
                }}
                onOpenContract={
                  focusContract
                    ? () => {
                        const url = new URL(window.location.href);
                        url.searchParams.set("surface", "execution");
                        url.searchParams.set("contract", focusContract.id);
                        window.location.assign(url.toString());
                      }
                    : undefined
                }
                onOpenFollowup={() => {
                  const url = new URL(window.location.href);
                  url.searchParams.set("surface", "execution");
                  url.searchParams.set("attempt", selectedAttempt.attemptId);
                  url.searchParams.set("suivi", "1");
                  window.location.assign(url.toString());
                }}
              />
            ) : selectedAttempt ? (
              <div
                className="fig-results-dossier-pending"
                data-testid="results-dossier-pending"
              >
                <p className="fig-cv-kicker">
                  BILAN&nbsp;&nbsp;{selectedAttempt.attemptId.slice(0, 12).toUpperCase()}
                </p>
                <h3 className="fig-cv-title">Dossier en cours ou absent</h3>
                <p className="fig-cv-meta">
                  Aucun bilan consultable pour cette intervention pour le moment.
                  Une information absente n&apos;est pas une absence d&apos;écart. Lecture seule — aucun
                  arbitrage requis ici.
                </p>
                <div className="fig-bilan-appreciations">
                  <article className="fig-bilan-appreciation">
                    <p className="fig-bilan-appreciation-label">EXÉCUTION</p>
                    <p className="fig-bilan-appreciation-value">
                      {attemptStatusLabel(selectedAttempt.status)}
                    </p>
                  </article>
                  <article className="fig-bilan-appreciation">
                    <p className="fig-bilan-appreciation-label">CONFORMITÉ</p>
                    <p className="fig-bilan-appreciation-value">Non disponible</p>
                  </article>
                  <article className="fig-bilan-appreciation">
                    <p className="fig-bilan-appreciation-label">ANALYSE NORA</p>
                    <p className="fig-bilan-appreciation-value">Non disponible</p>
                  </article>
                </div>
                <div className="fig-exec-filters" style={{ marginTop: 14 }}>
                  <button
                    type="button"
                    className="btn secondary"
                    data-testid="results-reprise-nora-pending"
                    onClick={() => {
                      props.onDiscussWithNora?.({
                        attemptId: selectedAttempt.attemptId,
                        contractId: selectedAttempt.plan.contractId,
                        handoffId: null,
                        dossierVersion: null,
                        verdictD8: selectedAttempt.status,
                        noraKind: null,
                        fingerprint: selectedAttempt.fingerprint,
                        pieces: null,
                      });
                    }}
                  >
                    Reprendre avec Nora
                  </button>
                </div>
              </div>
            ) : (
              <p className="muted" data-testid="results-dossier-empty">
                Sélectionnez un bilan à gauche pour ouvrir le dossier.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
