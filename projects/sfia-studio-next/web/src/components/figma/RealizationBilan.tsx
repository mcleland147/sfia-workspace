"use client";

import { useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";

/**
 * ML5 — Bilan (frames 12.08 / 12.08b / 12.11 / 12.12 / 12.13).
 * Quatre onglets. Les critères et l'historique sont une variante de la synthèse.
 * Verdict Studio ≠ avis Nora ≠ décision du Pilote.
 */

import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
import type { DossierFact } from "@/domains/execution/realization-dossier";

/** Figma page 12 tabs — exact labels. */
export const BILAN_TAB_LABELS = {
  synthese: "SYNTHÈSE",
  livrables: "LIVRABLES ET TESTS",
  git: "GIT & PIÈCES",
  ecarts: "ÉCARTS",
} as const;

export type BilanTab = keyof typeof BILAN_TAB_LABELS;

export type HeldPieceKey = "report" | "handoff" | "productions";

export type HeldPieceFile = {
  path: string;
  commitSha: string | null;
  availability: string;
  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
};

export type HeldPiece = {
  key: HeldPieceKey;
  label: string;
  identity: string;
  availability: string;
  consultable: boolean;
  reason: string;
  text: string | null;
  commitSha?: string | null;
  files?: HeldPieceFile[];
};

export type HeldPieces = Record<HeldPieceKey, HeldPiece>;

export type HeldProductionReading = {
  projectId: string;
  attemptId: string;
  repository: string | null;
  path: string;
  commitSha: string;
  status: "reading" | "content" | "absent" | "refused" | "error";
  content: string;
};

/** The memorized body is shown only for the file still authorized on this attempt. */
export function heldProductionVisible(
  attemptId: string,
  piece: {
    consultable: boolean;
    files?: Array<{ path: string; commitSha: string | null; currentAccess?: string | null }>;
  },
  reading: Pick<HeldProductionReading, "attemptId" | "path" | "commitSha"> | null,
): boolean {
  if (!piece.consultable || !reading || reading.attemptId !== attemptId) return false;
  return (piece.files ?? []).some(
    (file) =>
      file.path === reading.path &&
      file.commitSha === reading.commitSha &&
      file.currentAccess === "authorized",
  );
}

export type BilanDossierStructured = {
  attemptId: string;
  contractId?: string | null;
  handoffId?: string | null;
  handoffStatus?: string | null;
  dossierVersion?: number | null;
  integrityHash?: string | null;
  filesCreated?: string[];
  filesModified?: string[];
  filesObserved?: string[];
  filesConsulted?: Array<{ path: string; sha256?: string }>;
  testsDeclared?: string[];
  testsCaptured?: string[];
  gaps?: string[];
  sourcesConsulted?: string[];
  git?: {
    tipSha?: string | null;
    branch?: string | null;
    baseRef?: string | null;
    remoteSha?: string | null;
  } | null;
  restitutions?: {
    sdk?: { availability?: string; fingerprint?: string | null };
    handoff?: { availability?: string; commitSha?: string | null };
    productions?: { availability?: string; bounded?: boolean };
  };
  facts?: DossierFact[];
  terminalStatus?: string | null;
  pipelineStatus?: string | null;
  workSha?: string | null;
  handoffSha?: string | null;
  contradictions?: string[];
  contractVersion?: number | null;
  contractFingerprint?: string | null;
  availability?: "none" | "forming" | "partial" | "available";
  qualificationState?: "present" | "pending";
  noraAnalysis?: "present" | "not_produced";
  filesCreatedState?: "listed" | "empty" | "unknown" | "not_applicable";
  filesModifiedState?: "listed" | "empty" | "unknown" | "not_applicable";
  testsDeclaredState?: "listed" | "empty" | "unknown" | "not_applicable";
  testsCapturedState?: "listed" | "empty" | "unknown" | "not_applicable";
};

function listOrMissing(
  items: string[] | undefined,
  emptyLabel = "non établi",
  state?: "listed" | "empty" | "unknown" | "not_applicable",
): string {
  if (state === "empty") return "aucun élément constaté";
  if (state === "not_applicable") return "non applicable";
  if (state === "unknown" || !items) return "non établi";
  if (items.length === 0) return emptyLabel;
  return items.join(", ");
}

function ProofCard(props: {
  rubrique: string;
  facts: string[];
  testId?: string;
}) {
  return (
    <article className="fig-proof-card" data-testid={props.testId}>
      <p className="fig-proof-card-rubrique">{props.rubrique}</p>
      {props.facts.map((f, i) => (
        <p
          key={`${props.rubrique}-${i}`}
          className={i === 0 ? "fig-proof-card-fact-strong" : "fig-proof-card-fact"}
        >
          {f}
        </p>
      ))}
    </article>
  );
}

const EVALUATION_LABEL: Record<string, string> = {
  satisfied: "Satisfait",
  not_satisfied: "Non satisfait",
  accessible: "Accessible, non vérifié",
  declared: "Déclaré",
  observed: "Observé",
  verified: "Vérifié",
  evaluated: "Évalué",
  partial: "Partiel",
  unknown: "Non établi",
};

type HeldHistory = {
  at?: string | null;
  verdict?: string | null;
  requalifyReason?: string | null;
  snapshotRef?: string | null;
  rubrics?: D8Rubric[] | null;
};

function businessVerdict(raw: string, fallback: string): string {
  const text = raw.trim();
  if (!text || text === "UNKNOWN") return fallback;
  if (text === "PARTIAL") return "Qualification partielle. La conformité n'est pas établie.";
  if (text === "PASS") return "Qualification établie sur les preuves détenues.";
  if (text === "FAIL" || text === "FAILED") return "La qualification constate un écart.";
  return text;
}

function CriteriaAndHistory(props: {
  evaluations: NonNullable<D8Rubric["evaluations"]>;
  history: HeldHistory[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div data-testid="bilan-criteria-history">
      <h3 className="fig-proof-card-rubrique">CRITÈRES DU CONTRAT</h3>
      <div className="fig-bilan-table">
        <div className="fig-bilan-table-head">
          <span>Critère</span>
          <span>Évaluation</span>
          <span>Pièce</span>
          <span>Justification</span>
        </div>
        {props.evaluations.length ? (
          props.evaluations.map((item) => (
            <div key={item.criterion} className="fig-bilan-table-row">
              <span title={item.criterion}>{item.criterion}</span>
              <span>{EVALUATION_LABEL[item.status] ?? item.status}</span>
              <span title={item.evidenceRefs.join(", ") || "aucune"}>
                {item.evidenceRefs.join(", ") || "aucune pièce vérifiée"}
              </span>
              <span>{item.note || "non établie"}</span>
            </div>
          ))
        ) : (
          <div className="fig-bilan-table-row is-empty">
            <span>Aucun critère structuré</span>
            <span>non établi</span>
            <span>—</span>
            <span>La ligne de présentation n&apos;est pas une preuve.</span>
          </div>
        )}
      </div>
      <h3 className="fig-proof-card-rubrique" style={{ marginTop: 16 }}>
        HISTORIQUE DU RÉSULTAT
      </h3>
      <div className="fig-bilan-table">
        {props.history.length ? (
          props.history.map((entry, index) => (
            <div key={`${entry.at ?? "historique"}-${index}`} className="fig-bilan-table-row">
              <span>{entry.at ?? "date non établie"}</span>
              <span>{businessVerdict(entry.verdict ?? "", "verdict non établi")}</span>
              <span>{entry.snapshotRef ? `Snapshot ${entry.snapshotRef}` : "snapshot non conservé"}</span>
              <span>
                {entry.rubrics?.length ? (
                  <button
                    type="button"
                    className="fig-cv-link"
                    data-testid={`bilan-history-${index}`}
                    onClick={() => setOpen(open === index ? null : index)}
                  >
                    {open === index ? "Fermer la version" : "Consulter cette version"}
                  </button>
                ) : (
                  "Version non conservée"
                )}
              </span>
            </div>
          ))
        ) : (
          <div className="fig-bilan-table-row is-empty">
            <span>Aucun historique de requalification</span>
            <span>—</span>
            <span>—</span>
            <span>le résultat courant reste le seul enregistré</span>
          </div>
        )}
      </div>
      {open != null && props.history[open]?.rubrics?.length ? (
        <article className="fig-proof-card" data-testid="bilan-history-reading">
          <p className="fig-proof-card-rubrique">VERSION HISTORIQUE</p>
          <p className="fig-proof-card-fact">
            Snapshot {props.history[open]?.snapshotRef ?? "non conservé"}. Cette lecture ne relance aucune qualification.
          </p>
          {props.history[open]?.rubrics?.map((rubric) => (
            <p key={rubric.key} className="fig-proof-card-fact">
              {rubric.title} — {rubric.content}
            </p>
          ))}
        </article>
      ) : null}
    </div>
  );
}

function PieceConsultations(props: {
  attemptId: string;
  pieces: HeldPieces;
  productionReading?: HeldProductionReading | null;
  onReadProduction?: (file: HeldPieceFile) => void;
}) {
  const [open, setOpen] = useState<HeldPieceKey | null>(null);
  const piece = open ? props.pieces[open] : null;
  if (piece) {
    const files = (piece.files ?? []).filter((file) => file.currentAccess === "authorized" && file.commitSha);
    return (
      <article className="fig-proof-card fig-results-piece-reading" data-testid={`bilan-piece-${piece.key}`}>
        <p className="fig-proof-card-rubrique">{piece.label}</p>
        <p className="fig-cv-meta">{piece.identity} · {piece.availability}</p>
        {piece.consultable && piece.text ? (
          <div className="fig-followup-reader">
            <SafeMarkdown content={piece.text} />
          </div>
        ) : null}
        {piece.key === "productions" ? (
          <ul className="fig-followup-files">
            {files.length === 0 ? <li>Aucun fichier Git produit identifié à ce commit.</li> : files.map((file) => (
              <li key={`${file.path}-${file.commitSha}`}>
                <span>{file.path}</span>
                <span>{file.commitSha}</span>
                <button type="button" className="fig-followup-quiet" data-testid={`bilan-read-production-${file.path}`} onClick={() => props.onReadProduction?.(file)}>
                  Consulter
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {piece.key === "productions" && heldProductionVisible(props.attemptId, piece, props.productionReading ?? null) && props.productionReading ? (
          <pre
            className="fig-followup-raw"
            data-testid="bilan-production-reading"
            data-reading-status={props.productionReading.status}
            data-reading-attempt={props.productionReading.attemptId}
            data-reading-path={props.productionReading.path}
            data-reading-commit={props.productionReading.commitSha}
          >
            {props.productionReading.content}
          </pre>
        ) : null}
        {!piece.consultable ? <p className="fig-cv-meta">{piece.reason}</p> : null}
        <button type="button" className="fig-cv-link" data-testid="bilan-piece-back" onClick={() => setOpen(null)}>
          Retour au bilan
        </button>
      </article>
    );
  }
  return (
    <ul className="fig-results-piece-list" data-testid="bilan-pieces">
      {(Object.keys(props.pieces) as HeldPieceKey[]).map((key) => {
        const item = props.pieces[key];
        return (
          <li key={key} className="fig-results-piece" data-testid={`bilan-piece-row-${key}`}>
            <strong>{item.label}</strong>
            <span>{item.identity}</span>
            <span>{item.availability}</span>
            {item.consultable ? (
              <button type="button" className="fig-cv-link" data-testid={`bilan-consult-${key}`} onClick={() => setOpen(key)}>
                Consulter
              </button>
            ) : (
              <span data-testid={`bilan-piece-absent-${key}`}>{item.reason}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function rubricText(
  byKey: Map<string, D8Rubric>,
  key: D8Rubric["key"],
  fallback: string,
): string {
  const r = byKey.get(key);
  const t = r?.content?.trim();
  if (!t || r?.coverage === "MISSING" || /^rapport manquant$/i.test(t)) {
    return fallback;
  }
  return t;
}

export type RealizationAnalysisView = {
  opinion: "favorable" | "reserved" | "unfavorable" | "indeterminate";
  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE" | "STUDIO_SYNTHESIS" | "UNAVAILABLE" | "INCOMPLETE";
  objective: string;
  summary: string;
  works: string[];
  appreciation: string;
  gaps: Array<{
    title: string;
    nature: string;
    criterion: string | null;
    finding: string;
    refs: string[];
    impact: string;
    severity: string | null;
    recommendation: string;
    status: string;
  }>;
  impacts: string[];
  recommendations: string[];
  consultedRefs: string[];
  accessLimits: string[];
};

const OPINION_LABEL = {
  favorable: "Favorable",
  reserved: "Réservé",
  unfavorable: "Défavorable",
  indeterminate: "Indéterminé",
} as const;

export function RealizationBilan(props: {
  attemptId: string;
  verdict: string;
  rubrics: D8Rubric[];
  limits: string[];
  noraAnalysisMarkdown?: string | null;
  noraAnalysisKind?: string | null;
  analysis?: RealizationAnalysisView | null;
  dossier?: BilanDossierStructured | null;
  activeTab: BilanTab;
  onTabChange: (tab: BilanTab) => void;
  onDiscussWithNora?: () => void;
  history?: HeldHistory[];
  heldHandoff?: string | null;
  pieces?: HeldPieces | null;
  productionReading?: HeldProductionReading | null;
  onReadProduction?: (file: HeldPieceFile) => void;
  initialSynthesisVariant?: "bilan" | "criteres";
  identity?: {
    interventionLabel?: string | null;
    contractKey?: string | null;
    contractVersion?: number | null;
    contractTitle?: string | null;
    attemptOrdinal?: string | null;
  };
  onOpenContract?: () => void;
  onOpenFollowup?: () => void;
}) {
  const [synthesisVariant, setSynthesisVariant] = useState<"bilan" | "criteres">(
    props.initialSynthesisVariant ?? "bilan",
  );
  const byKey = new Map(props.rubrics.map((r) => [r.key, r]));
  const d = props.dossier;
  const verdictTone =
    /PASS|COMPLETE|favorable/i.test(props.verdict)
      ? "ok"
      : /PARTIAL|RÉSERV|INCOMPLET|UNKNOWN/i.test(props.verdict)
        ? "warn"
        : "warn";

  const cursorLabel =
    d?.terminalStatus === "finished" || d?.terminalStatus === "completed"
      ? "Terminée · retour Cursor"
      : d?.terminalStatus
        ? d.terminalStatus
        : byKey.get("realise")?.coverage === "COMPLETE"
          ? "Terminée · retour Cursor"
          : "Résultat non établi";
  const d8Label =
    props.verdict === "PASS"
      ? "Qualification établie"
      : props.verdict === "PARTIAL"
        ? "Qualification partielle"
        : props.verdict === "Qualification en attente"
          ? "Qualification en attente"
          : props.verdict || "Non établie";
  const analysis = props.analysis;
  const noraLabel = analysis
    ? analysis.provenance === "STUDIO_SYNTHESIS"
      ? "Synthèse Studio"
      : analysis.provenance === "INCOMPLETE"
        ? "Analyse incomplète"
        : analysis.provenance === "UNAVAILABLE" || !analysis.summary?.trim()
          ? "Non produite"
          : analysis.opinion === "reserved"
        ? "Analyse disponible, avec réserves"
        : analysis.opinion === "favorable"
          ? "Avis favorable"
          : `${OPINION_LABEL[analysis.opinion]}${analysis.provenance === "NORA_SUBSTITUTE" ? " · substitution" : ""}`
    : props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
      ? "Synthèse Studio"
      : props.noraAnalysisKind === "NORA_SUBSTITUTE"
        ? "Substitution"
        : d?.noraAnalysis === "not_produced"
          ? "Non produite"
          : "Analyse absente";

  const noraBody =
    analysis?.summary?.trim() ||
    (props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
      ? "Synthèse Studio — ce n'est pas un avis Nora."
      : "Analyse consultative Nora absente — ne constitue pas une preuve.");

  return (
    <div
      className="fig-realization-bilan fig-realization-bilan--page12"
      data-testid="realization-bilan"
      data-attempt-id={props.attemptId}
      data-verdict={props.verdict}
      data-active-tab={props.activeTab}
      data-dossier-version={d?.dossierVersion ?? ""}
    >
      <header className="fig-bilan-head">
        <p className="fig-cv-kicker">
          {[
            props.identity?.interventionLabel,
            props.identity?.contractKey
              ? `${props.identity.contractKey}${props.identity.contractVersion != null ? ` V${props.identity.contractVersion}` : ""}`
              : null,
            `TENTATIVE ${props.identity?.attemptOrdinal ?? "1"}`,
            d?.dossierVersion != null ? `BILAN V${d.dossierVersion}` : null,
          ]
            .filter(Boolean)
            .join("  /  ")}
        </p>
        <h2 className="fig-bilan-title">
          {props.identity?.contractTitle || "Bilan de la réalisation"}
        </h2>
        <p className="sr-only" data-testid="bilan-attempt-id">
          Tentative {props.attemptId}
        </p>
      </header>

      <div className="fig-bilan-appreciations" data-testid="bilan-appreciations">
        <article
          className="fig-bilan-appreciation"
          data-testid="bilan-appreciation-cursor"
        >
          <p className="fig-bilan-appreciation-label">EXÉCUTION</p>
          <p className={`fig-bilan-appreciation-status is-ok`}>{cursorLabel}</p>
        </article>
        <article
          className="fig-bilan-appreciation"
          data-testid="bilan-appreciation-d8"
        >
          <p className="fig-bilan-appreciation-label">CONFORMITÉ</p>
          <p className={`fig-bilan-appreciation-status is-${verdictTone}`}>
            {d8Label}
          </p>
        </article>
        <article
          className="fig-bilan-appreciation"
          data-testid="bilan-appreciation-nora"
        >
          <p className="fig-bilan-appreciation-label">ANALYSE NORA</p>
          <p className={`fig-bilan-appreciation-status is-warn`}>{noraLabel}</p>
        </article>
      </div>

      <nav data-testid="bilan-tabs" className="fig-bilan-tabs fig-bilan-tabs--spread">
        {(Object.keys(BILAN_TAB_LABELS) as BilanTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            className={
              props.activeTab === tab
                ? "fig-bilan-tab is-active"
                : "fig-bilan-tab"
            }
            data-testid={`bilan-tab-${tab}`}
            onClick={() => props.onTabChange(tab)}
          >
            {BILAN_TAB_LABELS[tab]}
          </button>
        ))}
      </nav>

      {props.activeTab === "synthese" ? (
        <div data-testid="bilan-structured" data-tab="synthese" data-variant={synthesisVariant}>
          {synthesisVariant === "criteres" ? (
            <CriteriaAndHistory
              evaluations={byKey.get("evaluation")?.evaluations ?? []}
              history={props.history ?? []}
            />
          ) : null}
          {synthesisVariant === "bilan" ? (
          <div className="fig-proof-grid" data-testid="bilan-structured-synthese">
            <ProofCard
              testId="bilan-rubric-prevu"
              rubrique="OBJECTIF ET TRAVAUX RÉALISÉS"
              facts={[
                analysis?.objective || rubricText(byKey, "prevu", "Attendu : non renseigné"),
                analysis?.works.length
                  ? analysis.works.join(" · ")
                  : rubricText(byKey, "realise", "Réalisé déclaré : information non établie"),
                `Créés ${listOrMissing(d?.filesCreated, "non établi", d?.filesCreatedState)} · Modifiés ${listOrMissing(d?.filesModified, "non établi", d?.filesModifiedState)}`,
                `Portée : ${d?.contractId ?? "contrat UNKNOWN"}`,
              ]}
            />
            <ProofCard
              testId="bilan-rubric-evaluation"
              rubrique="TESTS ET VALIDATIONS"
              facts={[
                `Déclarés : ${listOrMissing(d?.testsDeclared, "non établi", d?.testsDeclaredState)}`,
                `Capturés : ${listOrMissing(d?.testsCaptured, "non établi", d?.testsCapturedState)}`,
                rubricText(
                  byKey,
                  "evaluation",
                  "Évaluation : couverture non démontrée",
                ),
                "Une déclaration de test n'est pas une preuve capturée.",
              ]}
            />
            <ProofCard
              testId="bilan-rubric-sources"
              rubrique="CRITÈRES ET ÉCARTS"
              facts={[
                analysis?.gaps.length
                  ? `${analysis.gaps.length} écart${analysis.gaps.length > 1 ? "s" : ""} structuré${analysis.gaps.length > 1 ? "s" : ""}`
                  : "Aucun écart structuré",
                analysis?.gaps[0]?.finding || rubricText(byKey, "ecarts", "Constat : non établi"),
                analysis?.gaps[0]?.impact || "Impact : non établi",
                "Le détail est dans l'onglet Écarts.",
              ]}
            />
            <ProofCard
              testId="bilan-rubric-resume"
              rubrique="RESTITUTIONS DISPONIBLES"
              facts={[
                `Rapport Cursor : ${d?.restitutions?.sdk?.availability ?? "non établi"}`,
                `Review Handoff : ${d?.restitutions?.handoff?.availability ?? d?.handoffStatus ?? "non établi"}`,
                `Productions Git : ${d?.restitutions?.productions?.availability ?? "non établie"}`,
                d?.restitutions?.sdk?.fingerprint
                  ? `Empreinte : ${d.restitutions.sdk.fingerprint}`
                  : "Empreinte : non établie",
              ]}
            />
          </div>
          ) : null}
          <section className="fig-bilan-nora-band" data-testid="bilan-nora-analysis">
            <p className="fig-bilan-nora-kicker">
              ANALYSE ET RECOMMANDATION NORA
            </p>
            <p className="fig-bilan-nora-body">{noraBody}</p>
            <div className="fig-bilan-nora-actions">
            {props.onDiscussWithNora ? (
              <button
                type="button"
                className="fig-cv-link"
                data-testid="bilan-discuss-nora"
                onClick={props.onDiscussWithNora}
              >
                En discuter avec Nora →
              </button>
            ) : null}
            <button
              type="button"
              className="fig-cv-link"
              data-testid="bilan-variant-criteres"
              onClick={() =>
                setSynthesisVariant((current) => (current === "criteres" ? "bilan" : "criteres"))
              }
            >
              {synthesisVariant === "criteres" ? "Retour au bilan" : "Critères et historique"}
            </button>
            {props.onOpenContract ? (
              <button type="button" className="fig-cv-link" data-testid="bilan-open-contract" onClick={props.onOpenContract}>
                Voir le contrat
              </button>
            ) : null}
            {props.onOpenFollowup ? (
              <button type="button" className="fig-cv-link" data-testid="bilan-open-followup" onClick={props.onOpenFollowup}>
                Suivre la réalisation
              </button>
            ) : null}
            </div>
          </section>
          {synthesisVariant === "bilan" ? (
          <div className="fig-proof-grid">
            <ProofCard
              testId="bilan-rubric-impact"
              rubrique="IMPACT SUR LE PROJET"
              facts={[
                ...(analysis?.impacts.length
                  ? analysis.impacts
                  : [rubricText(byKey, "impact", "Impact : non établi")]),
              ]}
            />
            <ProofCard
              testId="bilan-rubric-verdict"
              rubrique="CONCLUSION ET SUITE"
              facts={[
                businessVerdict(rubricText(byKey, "verdict", d8Label), d8Label),
                ...(analysis?.recommendations.length
                  ? analysis.recommendations
                  : [
                      rubricText(
                        byKey,
                        "recommandations",
                        "Suite : non établie",
                      ),
                    ]),
              ]}
            />
          </div>
          ) : null}
        </div>
      ) : null}

      {props.activeTab === "livrables" ? (
        <div data-testid="bilan-structured" data-tab="livrables">
          <section className="fig-bilan-table-block" data-testid="bilan-structured-livrables">
            <h3 className="fig-proof-card-rubrique">INVENTAIRE DES FICHIERS</h3>
            <div className="fig-bilan-table">
              <div className="fig-bilan-table-head">
                <span>Chemin</span>
                <span>Opération</span>
                <span>Accès</span>
                <span>Qualification</span>
              </div>
              {(d?.facts ?? []).map((fact) => (
                <div key={`fact-${fact.reference}-${fact.operation}`} className="fig-bilan-table-row">
                  <span title={fact.reference}>{fact.reference}</span>
                  <span>
                    {fact.operation === "created"
                      ? "créé"
                      : fact.operation === "modified"
                        ? "modifié"
                        : fact.operation === "deleted"
                          ? "supprimé"
                          : fact.operation === "moved"
                            ? "déplacé"
                            : "référencé"}
                  </span>
                  <span>{fact.observation === "unknown" ? "non établi" : fact.observation === "declared" ? "déclaré" : "observé"}</span>
                  <span>
                    {fact.proofLevel === "verified"
                      ? "vérifié"
                      : fact.proofLevel === "held"
                        ? "détenu"
                        : "déclaré"}
                    {fact.limit ? ` · ${fact.limit}` : ""}
                  </span>
                </div>
              ))}
              {!d?.facts?.length ? (
                <>
                  {(d?.filesCreated ?? []).map((p) => (
                    <div key={`c-${p}`} className="fig-bilan-table-row">
                      <span title={p}>{p}</span>
                      <span>créé</span>
                      <span>local</span>
                      <span>déclaré</span>
                    </div>
                  ))}
                  {(d?.filesModified ?? []).map((p) => (
                    <div key={`m-${p}`} className="fig-bilan-table-row">
                      <span title={p}>{p}</span>
                      <span>modifié</span>
                      <span>local</span>
                      <span>déclaré</span>
                    </div>
                  ))}
                  {(d?.filesConsulted ?? []).map((f) => (
                    <div key={`k-${f.path}`} className="fig-bilan-table-row">
                      <span title={f.path}>{f.path}</span>
                      <span>consulté</span>
                      <span>lecture</span>
                      <span>{f.sha256 ? "hashé" : "observé"}</span>
                    </div>
                  ))}
                </>
              ) : null}
              {!d?.facts?.length &&
              !d?.filesCreated?.length &&
              !d?.filesModified?.length &&
              !d?.filesConsulted?.length ? (
                <div className="fig-bilan-table-row is-empty">
                  <span>Aucun fichier inventorié</span>
                  <span>—</span>
                  <span>—</span>
                  <span>information non établie</span>
                </div>
              ) : null}
            </div>
            <h3 className="fig-proof-card-rubrique" style={{ marginTop: 16 }}>
              TESTS ET CONTRÔLES
            </h3>
            <div className="fig-bilan-table">
              <div className="fig-bilan-table-head">
                <span>Test / contrôle</span>
                <span>Déclaré</span>
                <span>Observé</span>
                <span>Limite</span>
              </div>
              {(d?.testsDeclared ?? []).map((t) => {
                const observed = (d?.testsCaptured ?? []).includes(t);
                return (
                  <div key={`td-${t}`} className="fig-bilan-table-row">
                    <span title={t}>{t}</span>
                    <span>oui</span>
                    <span>{observed ? "capturé" : "non observé"}</span>
                    <span>{observed ? "partiel" : "preuve absente"}</span>
                  </div>
                );
              })}
              {!d?.testsDeclared?.length ? (
                <div className="fig-bilan-table-row is-empty">
                  <span>
                    {d?.testsDeclaredState === "empty"
                      ? "Aucun test déclaré"
                      : "Inventaire des tests non établi"}
                  </span>
                  <span>—</span>
                  <span>—</span>
                  <span>{d?.testsDeclaredState === "empty" ? "constaté" : "non établi"}</span>
                </div>
              ) : null}
            </div>
            <p className="fig-cv-meta" data-testid="bilan-rubric-evaluation">
              {rubricText(byKey, "evaluation", "Évaluation : non étayée.")}
            </p>
            <p className="fig-cv-meta">
              Une trace n&apos;est consultable que si elle est détenue. Un test seulement déclaré ne reçoit pas de lien.
            </p>
            {props.pieces ? (
              <PieceConsultations
                key={`${props.attemptId}-${props.activeTab}`}
                attemptId={props.attemptId}
                pieces={props.pieces}
                productionReading={props.productionReading}
                onReadProduction={props.onReadProduction}
              />
            ) : null}
          </section>
        </div>
      ) : null}

      {props.activeTab === "git" ? (
        <div data-testid="bilan-structured" data-tab="git">
          <div className="fig-proof-grid" data-testid="bilan-structured-git">
            <ProofCard
              rubrique="RAPPORT SDK ORIGINAL"
              facts={[
                `Disponibilité : ${d?.restitutions?.sdk?.availability ?? "information non établie"}`,
                `Empreinte : ${d?.restitutions?.sdk?.fingerprint ?? "non établie"}`,
                `SHA de travail : ${d?.workSha ?? d?.git?.tipSha ?? "non établi"}`,
              ]}
            />
            <ProofCard
              rubrique="REVIEW HANDOFF MÉTIER"
              facts={[
                `Référence : ${d?.handoffId ?? "pièce indisponible"}`,
                `Statut : ${d?.handoffStatus ?? "information non établie"}`,
                `SHA : ${d?.handoffSha ?? d?.restitutions?.handoff?.commitSha ?? "non établi"}`,
                `Intégrité : ${d?.integrityHash ?? "non établie"}`,
              ]}
            />
            {props.pieces ? (
              <PieceConsultations
                key={`${props.attemptId}-${props.activeTab}`}
                attemptId={props.attemptId}
                pieces={props.pieces}
                productionReading={props.productionReading}
                onReadProduction={props.onReadProduction}
              />
            ) : props.heldHandoff ? (
              <article className="fig-proof-card" data-testid="bilan-held-handoff">
                <p className="fig-proof-card-rubrique">HANDOFF DÉTENU</p>
                <pre className="fig-followup-raw">{props.heldHandoff}</pre>
              </article>
            ) : (
              <p className="fig-cv-meta">Le handoff n&apos;est pas détenu dans cette consultation. Aucun lien n&apos;est proposé.</p>
            )}
            <ProofCard
              rubrique="PRODUCTIONS GIT"
              facts={[
                `Disponibilité : ${d?.restitutions?.productions?.availability ?? "information non établie"}`,
                `Comparaison : ${d?.restitutions?.productions?.bounded ? "bornée" : "non établie"}`,
                `Branche / base : ${d?.git?.branch ?? "non établie"} / ${d?.git?.baseRef ?? "non établie"}`,
                `SHA distant : ${d?.git?.remoteSha ?? "non constaté"}`,
              ]}
            />
            <ProofCard
              rubrique="TESTS ET LOGS"
              facts={[
                `Déclarés : ${listOrMissing(d?.testsDeclared, "non établi", d?.testsDeclaredState)}`,
                `Capturés : ${listOrMissing(d?.testsCaptured, "non établi", d?.testsCapturedState)}`,
                rubricText(byKey, "sources", "Sources : non établies"),
                "Logs : accessibles selon droits",
              ]}
            />
            <ProofCard
              rubrique="CAPTURES ET SOURCES"
              facts={[
                `Consultées : ${listOrMissing(d?.sourcesConsulted, "MISSING")}`,
                `Fichiers observés : ${listOrMissing(d?.filesObserved)}`,
                rubricText(byKey, "impact", "Impact : UNKNOWN"),
                "SHA local ≠ publication distante vérifiée",
              ]}
            />
          </div>
        </div>
      ) : null}

      {props.activeTab === "ecarts" ? (
        <div data-testid="bilan-structured" data-tab="ecarts">
          <div className="fig-proof-grid" data-testid="bilan-structured-ecarts">
            {(analysis?.gaps ?? []).map((gap, i) => (
              <ProofCard
                key={`analysis-gap-${i}`}
                testId={i === 0 ? "bilan-rubric-ecarts" : undefined}
                rubrique={gap.title}
                facts={[
                  `Nature : ${gap.nature}`,
                  gap.criterion ? `Attendu : ${gap.criterion}` : "Attendu : non rattaché à un critère",
                  `Constat : ${gap.finding}`,
                  `Impact : ${gap.impact || "non établi"}`,
                  gap.severity ? `Gravité : ${gap.severity}` : "Gravité : non établie",
                  `Preuve : ${gap.refs.join(", ") || "non établie"}`,
                  `Suite : ${gap.recommendation || "aucune recommandation établie"}`,
                  `Statut : ${gap.status}`,
                ]}
              />
            ))}
            {!analysis?.gaps.length
              ? (d?.contradictions ?? []).map((item, i) => (
                  <ProofCard
                    key={`contradiction-${i}`}
                    rubrique="CONTRADICTION"
                    facts={[
                      "Attendu : déclaration et observation concordantes",
                      `Constaté : ${item}`,
                      "Impact : conformité non conclue",
                      "Suite : confronter les deux sources, sans choisir l'une en silence",
                    ]}
                  />
                ))
              : null}
            {!analysis?.gaps.length ? (d?.gaps && d.gaps.length > 0
              ? d.gaps
              : d?.contradictions?.length
                ? []
              : [
                  "Aucun écart inventorié — information non établie, pas une absence démontrée",
                ]
            ).map((g, i) => (
              <ProofCard
                key={`gap-${i}`}
                testId={i === 0 ? "bilan-rubric-ecarts" : undefined}
                rubrique={`ÉCART ${i + 1}`}
                facts={[
                  `Attendu : conformité au contrat`,
                  `Constaté : ${g}`,
                  `Impact : ${rubricText(byKey, "impact", "non établi")}`,
                  `Suite : ${rubricText(byKey, "recommandations", "compléter les preuves manquantes de cet écart")}`,
                ]}
              />
            )) : null}
          </div>
          <section className="fig-bilan-nora-band">
            <p className="fig-bilan-nora-kicker">
              IMPACT PROJET / QUALIFICATION D8
            </p>
            <p className="fig-bilan-nora-body">
              {businessVerdict(rubricText(byKey, "verdict", d8Label), d8Label)}
            </p>
            {props.onDiscussWithNora ? (
              <button
                type="button"
                className="fig-cv-link"
                data-testid="bilan-discuss-nora"
                onClick={props.onDiscussWithNora}
              >
                En discuter avec Nora →
              </button>
            ) : null}
          </section>
        </div>
      ) : null}

      {/* Keep rubric testids for non-regression when not rendered above */}
      <div className="sr-only" aria-hidden data-testid="bilan-rubrics">
        {props.rubrics.map((r) => (
          <span key={r.key} data-testid={`bilan-rubric-${r.key}`} data-coverage={r.coverage}>
            {r.title}
          </span>
        ))}
      </div>
    </div>
  );
}
