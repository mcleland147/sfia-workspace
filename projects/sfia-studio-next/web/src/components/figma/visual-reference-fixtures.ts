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
    limits: ["Publication bornée · aucune PR ni merge"],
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
