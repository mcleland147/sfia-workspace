import type { FollowupSource } from "./realization-followup";
import type { FollowupRestitution } from "./RealizationFollowup";

/**
 * Synthetic 12.17 reference. Identifiers, clock and event order are fixed.
 * The strings are the ones the product projection and labels already render.
 * No persisted Chantiers360 fact is copied here.
 */
export const VISUAL_REFERENCE_FRAME = "12.17";

const START = "2026-12-01T08:42:02.000Z";
const END = "2026-12-01T08:54:44.000Z";

export function finishedReferenceSource(): FollowupSource {
  return {
    status: "COMPLETED",
    mode: "LIVE",
    authorized: true,
    runObservedAt: START,
    terminalObservedAt: END,
    terminalStatus: "finished",
    sdkAvailability: "received",
    handoffAvailability: "accessible",
    productionsAvailability: "publication_observed",
    mandateRestrictions: ["Publication bornée · aucune PR ni merge"],
    operationalDiagnostics: ["LIVE_SDK"],
    currentAccessAuthorized: true,
    observations: [
      {
        observedAt: "2026-12-01T08:52:30.000Z",
        source: "Git",
        kind: "activity",
        summary: "Productions publiées · workSha vérifié",
      },
      {
        observedAt: "2026-12-01T08:53:55.000Z",
        source: "Git",
        kind: "activity",
        summary: "Review Handoff accessible",
      },
      {
        observedAt: END,
        source: "SDK",
        kind: "natural_end",
        summary: "Fin observée · rapport reçu",
      },
    ],
  };
}

export function finishedReferenceRestitutions(): FollowupRestitution[] {
  return [
    {
      key: "report",
      label: "Rapport SDK",
      description: "Synthèse originale · verdict déclaré",
      availability: "Reçu",
      detail: null,
      currentAccess: "authorized",
      consultable: true,
    },
    {
      key: "handoff",
      label: "Review Handoff Git",
      description: "Dossier de tentative · commit immuable (exemple)",
      availability: "Accessible",
      detail: null,
      currentAccess: "authorized",
      consultable: true,
    },
    {
      key: "productions",
      label: "Productions Git",
      description: "horizon/app · workSha observé (exemple)",
      availability: "Publié",
      detail: null,
      currentAccess: "authorized",
      consultable: true,
    },
  ];
}

/** Same component, one source per supervision state. Texts stay illustrative. */
export function referenceSource(state: string | null | undefined): FollowupSource {
  const finished = finishedReferenceSource();
  if (!state || state === "finished_available" || state === "12.17") return finished;
  if (state === "launch" || state === "12.06a") {
    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: null, runObservedAt: null, terminalObservedAt: null, sendRequestedAt: "2026-12-01T08:42:02.000Z", sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
  }
  if (state === "running" || state === "12.06b") {
    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", runObservedAt: "2026-12-01T08:42:02.000Z", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [{ observedAt: "2026-12-01T08:43:10.000Z", source: "SDK", kind: "activity", summary: "Prise en charge observée." }], currentAccessAuthorized: false };
  }
  if (state === "blocked" || state === "12.06c") {
    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", terminalObservedAt: null, observations: [{ observedAt: "2026-12-01T08:44:00.000Z", source: "SDK", kind: "blockage", summary: "Blocage constaté par la qualification." }], currentAccessAuthorized: false };
  }
  if (state === "stop_requested" || state === "12.06d") {
    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", stopRequestedAt: "2026-12-01T08:45:00.000Z", stopObservedAt: null, terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
  }
  if (state === "confirm" || state === "12.07c") {
    return { ...finished, status: "AMBIGUOUS", terminalStatus: "unknown", observationState: "unavailable", runId: "run-horizon", terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
  }
  if (state === "finished_partial" || state === "12.18") {
    return { ...finished, handoffAvailability: "not_received", currentAccessAuthorized: false };
  }
  if (state === "stopped" || state === "12.19") {
    return { ...finished, status: "CANCELLED", terminalStatus: "cancelled", stopRequestedAt: "2026-12-01T08:50:00.000Z", stopObservedAt: "2026-12-01T08:51:00.000Z" };
  }
  if (state === "failed" || state === "12.20") {
    return { ...finished, status: "FAILED", terminalStatus: "error", sdkAvailability: "received" };
  }
  return finished;
}

export const finishedReferenceIdentity = {
  projectName: "Projet Horizon",
  interventionCode: "INT-01",
  interventionTitle: "Construction",
  contractTitle: "Corriger les anomalies du dernier delivery",
  contractKey: "EX-008",
  contractVersion: 2,
  modeLabel: "Cursor SDK local · LIVE (exemple)",
  repository: "horizon/app",
  authorizedRepository: "horizon/app",
  branch: "qual/ex-008-v2",
  baseSha: "9a7c2d1",
  attemptId: "1",
};
