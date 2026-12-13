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
        summary: "Productions publiées",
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
      label: "Rapport Cursor",
      description: "Compte rendu original",
      availability: "Reçu",
      detail: null,
      currentAccess: "authorized",
      consultable: true,
    },
    {
      key: "handoff",
      label: "Review Handoff",
      description: "Dossier technique pour Nora",
      availability: "Accessible",
      detail: null,
      currentAccess: "authorized",
      consultable: true,
    },
    {
      key: "productions",
      label: "Productions Git",
      description: "Fichiers et livrables publiés",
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
    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [{ observedAt: "2026-12-01T08:44:00.000Z", source: "SDK", kind: "blockage", summary: "Blocage constaté par la qualification." }], currentAccessAuthorized: false };
  }
  if (state === "stop_requested" || state === "12.06d") {
    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", stopRequestedAt: "2026-12-01T08:45:00.000Z", stopObservedAt: null, terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
  }
  if (state === "confirm" || state === "12.07c") {
    return { ...finished, status: "AMBIGUOUS", terminalStatus: "unknown", observationState: "unavailable", runId: "run-horizon", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
  }
  if (state === "finished_partial" || state === "12.18") {
    return { ...finished, handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: END, source: "SDK", kind: "natural_end", summary: "Fin observée · rapport reçu" }] };
  }
  if (state === "stopped" || state === "12.19") {
    return { ...finished, status: "CANCELLED", terminalStatus: "cancelled", terminalObservedAt: "2026-12-01T08:51:00.000Z", stopRequestedAt: "2026-12-01T08:50:00.000Z", stopObservedAt: "2026-12-01T08:51:00.000Z", handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: "2026-12-01T08:51:00.000Z", source: "SDK", kind: "stop_confirmed", summary: "Arrêt observé · rapport déjà reçu" }] };
  }
  if (state === "failed" || state === "12.20") {
    return { ...finished, status: "FAILED", terminalStatus: "error", terminalObservedAt: "2026-12-01T08:48:00.000Z", sdkAvailability: "received", handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: "2026-12-01T08:48:00.000Z", source: "SDK", kind: "failure", summary: "Erreur terminale observée · rapport reçu" }] };
  }
  return finished;
}

const pendingRestitution = (
  key: FollowupRestitution["key"],
  label: string,
  description: string,
): FollowupRestitution => ({
  key,
  label,
  description,
  availability: "Non reçue",
  detail: null,
  currentAccess: "not_collected",
  consultable: false,
});

/** Restitution rows follow the same state as the follow-up source. */
export function referenceRestitutions(state: string | null | undefined): FollowupRestitution[] {
  const finished = finishedReferenceRestitutions();
  if (!state || state === "finished_available" || state === "12.17") return finished;
  if (state === "finished_partial" || state === "12.18" || state === "stopped" || state === "12.19" || state === "failed" || state === "12.20") {
    return [
      { ...finished[0]!, consultable: true, currentAccess: "authorized" },
      pendingRestitution("handoff", "Review Handoff", "Dossier technique pour Nora"),
      pendingRestitution("productions", "Productions Git", "Fichiers et livrables publiés"),
    ];
  }
  return [
    pendingRestitution("report", "Rapport Cursor", "Compte rendu original"),
    pendingRestitution("handoff", "Review Handoff", "Dossier technique pour Nora"),
    pendingRestitution("productions", "Productions Git", "Fichiers et livrables publiés"),
  ];
}

import type { ResultsReferencePreview } from "./CursorRealizationSurface";
import type { BilanTab } from "./RealizationBilan";

const EXAMPLE = "Exemple fictif";

function exampleContract(
  id: string,
  key: string,
  version: number,
  interventionId: string,
  title: string,
): ResultsReferencePreview["contracts"][number] {
  return {
    id,
    contractKey: key,
    version,
    fingerprint: `fp-${key}`,
    status: "READY",
    interventionId,
    body: {
      title,
      engagements: [],
      volets: {},
      instructionText: EXAMPLE,
      risks: [],
      exclusions: [],
    } as unknown as ResultsReferencePreview["contracts"][number]["body"],
    createdAt: START,
  };
}

function exampleAttempt(
  attemptId: string,
  contractId: string,
  contractKey: string,
  contractVersion: number,
  summary: string,
): ResultsReferencePreview["attempts"][number] {
  return {
    attemptId,
    status: "COMPLETED",
    fingerprint: `fp-${attemptId}`,
    correlationKey: attemptId,
    decisionId: null,
    createdAt: START,
    updatedAt: END,
    plan: { contractId, contractKey, contractVersion },
    live: {
      terminalStatus: "finished",
      lastActivitySummary: summary,
      restitutionHandoffId: "handoff-exemple",
      tripleRestitution: {
        collectedAt: END,
        sdk: { availability: "received", currentAccess: "authorized" },
        handoff: { availability: "accessible", commitSha: "9a7c2d1e4b80", currentAccess: "authorized" },
        productions: { availability: "publication_observed", commitSha: "9a7c2d1e4b80", bounded: true, currentAccess: "authorized" },
      },
    },
  };
}

/** Horizon example for the isolated harness. Never a business fact. */
export function resultsReferencePreview(frame: string, incomplete: boolean): ResultsReferencePreview {
  const tab: BilanTab =
    frame === "12.11" ? "livrables" : frame === "12.12" ? "git" : frame === "12.13" ? "ecarts" : "synthese";
  const attempts = [
    exampleAttempt("res-007", "ex-007", "EX-007", 2, "Exécution terminée · analyse disponible"),
    exampleAttempt("res-006", "ex-006", "EX-006", 1, "Exécution terminée · analyse disponible"),
    exampleAttempt("res-005", "ex-005", "EX-005", 1, "Exécution terminée · qualification partielle"),
    exampleAttempt("res-003", "ex-003", "EX-003", 1, "Exécution terminée · analyse disponible"),
    exampleAttempt("res-hist", "ex-hist", "EX-HIST", 1, "Exécution terminée · rattachement non identifié"),
    {
      ...exampleAttempt("res-absent", "ex-absent", "EX-ABS", 1, "Préparation"),
      status: "PREPARED",
      live: { lastActivitySummary: "Préparation" },
    },
  ];
  const heldAttempts = incomplete
    ? attempts
    : attempts.map((attempt) => ({
        ...attempt,
        live: {
          ...attempt.live,
          sdkOriginalReport: {
            originalText: "Rapport SDK d'exemple. Cette synthèse ne vaut pas conformité.",
            contentFingerprint: "fp-sdk-exemple",
            receivedAt: END,
          },
          tripleRestitution: attempt.live.tripleRestitution
            ? {
                ...attempt.live.tripleRestitution,
                productions: {
                  ...attempt.live.tripleRestitution.productions,
                  repository: "horizon/exemple",
                  commitSha: attempt.attemptId === "res-006" ? "ab12cd34ef56" : "9a7c2d1e4b80",
                },
                handoffMarkdown: "Review Handoff d'exemple, détenu pour la consultation.",
                productionRefs: [
                  {
                    path: attempt.attemptId === "res-006" ? "horizon/app/legacy.ts" : "horizon/app/validation.ts",
                    commitSha: attempt.attemptId === "res-006" ? "ab12cd34ef56" : "9a7c2d1e4b80",
                    availability: "publication_observed",
                    currentAccess: "authorized",
                  },
                  ...(attempt.attemptId === "res-007"
                    ? [{
                        path: "horizon/app/second.ts",
                        commitSha: "9a7c2d1e4b80",
                        availability: "publication_observed",
                        currentAccess: "authorized" as const,
                      }]
                    : []),
                ],
              }
            : attempt.live.tripleRestitution,
        },
      }));
  const contracts = [
    exampleContract("ex-007", "EX-007", 2, "int-01", "Contrôler les erreurs de validation"),
    exampleContract("ex-006", "EX-006", 1, "int-01", "Compléter les tests de régression"),
    exampleContract("ex-005", "EX-005", 1, "int-02", "Examiner la migration de données"),
    exampleContract("ex-003", "EX-003", 1, "int-03", "Actualiser les contrats API"),
    exampleContract("ex-hist", "EX-HIST", 1, "", "Historique sans intervention"),
    exampleContract("ex-absent", "EX-ABS", 1, "int-01", "Dossier non disponible"),
  ];
  return {
    tab,
    variant: frame === "12.08b" ? "criteres" : "bilan",
    attempts: heldAttempts,
    contracts,
    interventions: [
      { id: "int-01", title: "INT-01 · Fiabiliser les validations", status: "active" },
      { id: "int-02", title: "INT-02 · Sécuriser la migration", status: "active" },
      { id: "int-03", title: "INT-03 · API et permissions", status: "active" },
    ],
    selectedAttemptId: "res-007",
    bilan: incomplete
      ? {
          verdict: "PARTIAL",
          rubrics: [],
          limits: ["STUDIO_SNAPSHOT:exemple-incomplet"],
          noraAnalysisKind: null,
          analysis: null,
          dossier: {
            attemptId: "res-007",
            contractId: "ex-007",
            dossierVersion: 1,
            availability: "partial",
            qualificationState: "pending",
            noraAnalysis: "not_produced",
            terminalStatus: "finished",
            filesCreatedState: "unknown",
            filesModifiedState: "unknown",
            testsDeclaredState: "unknown",
            testsCapturedState: "unknown",
          },
          history: [],
          heldHandoff: null,
        }
      : {
          verdict: "PARTIAL",
          rubrics: [
            {
              key: "evaluation",
              title: "Évaluation",
              content: "Deux contrôles déclarés, traces insuffisantes.",
              coverage: "PARTIAL",
              evaluations: [
                {
                  criterion: "Les erreurs de validation sont corrigées",
                  status: "partial",
                  evidenceRefs: ["proof:rapport"],
                  note: "Déclaré par Cursor, non recoupé.",
                },
              ],
            },
          ],
          limits: ["STUDIO_SNAPSHOT:exemple"],
          heldHandoff: "Review Handoff d'exemple. Les tests déclarés ne sont pas une preuve capturée.",
          history: [
            {
              at: "2026-11-30T09:00:00.000Z",
              verdict: "PARTIAL",
              requalifyReason: "preuves complémentaires",
              snapshotRef: "exemple-v1",
              rubrics: [
                {
                  key: "evaluation",
                  title: "Évaluation précédente",
                  content: "Version V1 conservée : les traces de tests étaient absentes.",
                  coverage: "PARTIAL",
                },
              ],
            },
          ],
          noraAnalysisKind: "NORA_COGNITIVE",
          analysis: {
            opinion: "reserved",
            provenance: "NORA_SUBSTITUTE",
            objective: "Objectif : corriger les règles de validation",
            summary: "Les travaux décrits répondent à l'objectif. Les preuves de tests et de publication restent à compléter.",
            works: ["Cursor déclare les corrections et les tests associés."],
            appreciation: "Réservé",
            gaps: [
              {
                title: "É-01 · Preuves de test",
                nature: "preuve absente",
                criterion: "Les contrôles déclarés sont capturés",
                finding: "Traces insuffisantes pour confirmer les résultats",
                refs: [],
                impact: "La conformité complète n'est pas démontrée.",
                severity: "réserve",
                recommendation: "Compléter les preuves avant de poursuivre.",
                status: "ouvert",
              },
            ],
            impacts: ["Les règles de validation restent à confirmer.", "Aucun jalon franchi automatiquement."],
            recommendations: ["Compléter les preuves avant de poursuivre.", "Réception : décision du Pilote."],
            consultedRefs: ["proof:rapport"],
            accessLimits: [],
          },
          dossier: {
            attemptId: "res-007",
            contractId: "ex-007",
            handoffId: "handoff-exemple",
            handoffStatus: "accessible",
            dossierVersion: 1,
            integrityHash: "empreinte-exemple",
            terminalStatus: "finished",
            workSha: "9a7c2d1e4b80",
            handoffSha: "9a7c2d1e4b80",
            availability: "partial",
            qualificationState: "present",
            noraAnalysis: "present",
            filesCreated: ["src/validation/rules.ts"],
            filesModified: ["src/validation/form.ts", "src/validation/messages.ts"],
            filesCreatedState: "listed",
            filesModifiedState: "listed",
            testsDeclared: ["validation.unit", "validation.browser"],
            testsCaptured: ["validation.unit"],
            testsDeclaredState: "listed",
            testsCapturedState: "listed",
            git: { branch: "qual/ex-007-v2", baseRef: "main", tipSha: "9a7c2d1e4b80", remoteSha: null },
            restitutions: {
              sdk: { availability: "reçu", fingerprint: "empreinte-exemple" },
              handoff: { availability: "accessible", commitSha: "9a7c2d1e4b80" },
              productions: { availability: "publication à confirmer", bounded: true },
            },
            facts: [
              { reference: "src/validation/form.ts", operation: "modified", source: "sdk", observation: "declared", proofLevel: "declared", limit: null },
              { reference: "src/validation/rules.ts", operation: "created", source: "git", observation: "observed", proofLevel: "held", limit: null },
            ],
          },
        },
  };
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
