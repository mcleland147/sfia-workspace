"use client";

import { SafeMarkdown } from "@/components/SafeMarkdown";
import {
  observedDuration,
  projectRealizationFollowup,
  type FollowupAction,
  type FollowupObservation,
  type FollowupSource,
} from "./realization-followup";

export type FollowupRestitution = {
  label: string;
  availability: string;
  detail: string | null;
};

type Props = {
  projectName: string;
  interventionTitle: string | null;
  contractTitle: string;
  contractKey: string;
  contractVersion: number;
  modeLabel: string;
  repository: string | null;
  branch: string | null;
  workSha: string | null;
  handoffSha: string | null;
  source: FollowupSource;
  observations: FollowupObservation[];
  restitutions: FollowupRestitution[];
  reportText: string | null;
  reportReceivedAt: string | null;
  reportFingerprint: string | null;
  interpretation: string | null;
  startedAt: string | null;
  endedAt: string | null;
  technical: {
    attemptId: string;
    agentId: string | null;
    runId: string | null;
    fingerprint: string | null;
  };
  busy: boolean;
  showReport: boolean;
  onShowReport: (open: boolean) => void;
  onAction: (action: FollowupAction) => void;
  onContract: () => void;
  onWork: () => void;
  onRegistry: () => void;
  onResults: () => void;
};

const ACTION_LABEL: Record<FollowupAction, string> = {
  stop: "Demander STOP",
  reconcile: "Réconcilier",
  refresh: "Actualiser la collecte",
  report: "Consulter le rapport",
  resume: "Reprendre la réalisation",
};

export function RealizationFollowup(props: Props) {
  const view = projectRealizationFollowup(props.source);
  const duration = observedDuration(props.startedAt, props.endedAt);
  const last = props.observations.at(-1) ?? null;
  return (
    <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
      <header className="fig-followup-head">
        <p className="fig-cv-kicker">Espace projet / Suivi de la réalisation</p>
        <h2>Suivi de la réalisation</h2>
        <p>Suivre la tentative autorisée, ses observations et ses restitutions.</p>
      </header>
      <div className="fig-followup">
        <article className="fig-exec-live-panel">
          <p className="fig-cv-kicker">
            {[props.interventionTitle, props.contractKey, `version ${props.contractVersion}`]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h3>{props.contractTitle}</h3>
          <p className="fig-followup-badge" data-testid="followup-badge">{view.badge}</p>
          <p>{props.modeLabel}</p>
          {duration ? <p>Durée observée : {duration}</p> : null}
          <div className="fig-exec-detail-card">
            <p className="fig-exec-detail-card-label">Situation actuelle</p>
            <p className="fig-exec-detail-card-value" data-testid="followup-headline">{view.headline}</p>
            <p data-testid="followup-situation">{view.situation}</p>
            {last ? (
              <p>
                Dernière observation
                {last.source ? ` · ${last.source}` : ""}
                {last.observedAt ? ` · ${last.observedAt}` : ""}
                {last.summary ? ` · ${last.summary}` : ""}
              </p>
            ) : null}
          </div>
          <p className="fig-exec-detail-card-label">Mandat et corrélation</p>
          <div className="fig-exec-detail-card">
            <p>{props.projectName}</p>
            <p>
              {props.contractKey} · version {props.contractVersion}
            </p>
            {props.repository ? (
              <p>
                {props.repository}
                {props.branch ? ` · ${props.branch}` : ""}
                {props.workSha ? ` · ${props.workSha.slice(0, 12)}` : ""}
              </p>
            ) : (
              <p>Aucune référence Git observée pour cette tentative.</p>
            )}
          </div>
          <div className="fig-exec-detail-card">
            <p className="fig-exec-detail-card-label">À retenir</p>
            <p data-testid="followup-reminder">{view.reminder}</p>
            {view.reserves.length > 0 ? <p>Réserves : {view.reserves.join(" · ")}</p> : null}
          </div>
          <div className="fig-followup-actions">
            <button type="button" className="btn" onClick={props.onContract}>Voir le contrat</button>
            <button type="button" className="btn" onClick={props.onWork}>Retour au travail</button>
            <button type="button" className="btn" data-testid="followup-back-registry" onClick={props.onRegistry}>
              Retour au registre
            </button>
          </div>
        </article>
        <article className="fig-exec-live-panel">
          {props.showReport ? (
            <div data-testid="followup-report">
              <p className="fig-cv-kicker">Rapport SDK</p>
              <h3>Rapport original</h3>
              <p>
                {props.reportReceivedAt ? `Reçu le ${props.reportReceivedAt}` : "Date de réception non établie"}
                {" · provenance SDK · lecture seule"}
              </p>
              {props.interpretation ? <p>Interprétation : {props.interpretation}. Le texte original ci-dessous reste inchangé.</p> : null}
              {props.reportFingerprint ? <p>Empreinte {props.reportFingerprint}</p> : null}
              {props.reportText ? (
                <div className="fig-followup-report">
                  <SafeMarkdown content={props.reportText} />
                </div>
              ) : (
                <p>Le rapport original est indisponible.</p>
              )}
              <button type="button" className="btn" data-testid="followup-report-back" onClick={() => props.onShowReport(false)}>
                Retour à la tentative
              </button>
            </div>
          ) : (
            <div>
              <p className="fig-cv-kicker">Observations</p>
              <h3>Activité de la réalisation</h3>
              <p>Événements enregistrés, avec leur provenance.</p>
              <ul className="fig-exec-live-events" data-testid="followup-events">
                {props.observations.length === 0 ? <li>Aucune observation enregistrée.</li> : null}
                {props.observations.slice(-6).map((item, index) => (
                  <li key={`${item.observedAt ?? "t"}-${index}`}>
                    {item.observedAt ? `${item.observedAt} · ` : ""}
                    {item.source ? `${item.source} · ` : ""}
                    {item.summary}
                    {item.mode ? ` · ${item.mode}` : ""}
                  </li>
                ))}
              </ul>
              <p className="fig-cv-kicker">Restitution de la tentative</p>
              <p>{view.availableCount}/3 disponibles. La disponibilité ne vaut pas conformité.</p>
              <ul className="fig-exec-live-events" data-testid="followup-restitutions">
                {props.restitutions.map((item) => (
                  <li key={item.label}>
                    {item.label} · {item.availability}
                    {item.detail ? ` · ${item.detail}` : ""}
                  </li>
                ))}
              </ul>
              <details>
                <summary>Traçabilité technique</summary>
                <p>Tentative {props.technical.attemptId}</p>
                <p>Agent {props.technical.agentId ?? "non observé"}</p>
                <p>Run {props.technical.runId ?? "non observé"}</p>
                <p>Empreinte {props.technical.fingerprint ?? "non établie"}</p>
                {props.handoffSha ? <p>Handoff {props.handoffSha}</p> : null}
              </details>
              <div className="fig-followup-actions">
                {view.action ? (
                  <button
                    type="button"
                    className="btn"
                    data-testid={`followup-action-${view.action}`}
                    disabled={props.busy}
                    onClick={() => {
                      if (view.action === "report") props.onShowReport(true);
                      else if (view.action) props.onAction(view.action);
                    }}
                  >
                    {ACTION_LABEL[view.action]}
                  </button>
                ) : null}
                <button type="button" className="btn" data-testid="followup-results" onClick={props.onResults}>
                  Voir les résultats
                </button>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
