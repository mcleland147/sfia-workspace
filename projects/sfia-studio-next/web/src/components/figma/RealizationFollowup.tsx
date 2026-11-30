"use client";

import { SafeMarkdown } from "@/components/SafeMarkdown";
import {
  formatFollowupTime,
  projectFollowupEvents,
  projectRealizationFollowup,
  realizationDuration,
  type FollowupAction,
  type FollowupObservation,
  type FollowupSource,
} from "./realization-followup";

export type FollowupRestitution = {
  key: "report" | "handoff" | "productions";
  label: string;
  description: string;
  availability: string;
  detail: string | null;
  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
  consultable: boolean;
};

type Props = {
  projectName: string;
  interventionTitle: string | null;
  contractTitle: string;
  contractKey: string;
  contractVersion: number;
  modeLabel: string;
  repository: string | null;
  authorizedRepository: string | null;
  branch: string | null;
  baseSha: string | null;
  workSha: string | null;
  handoffSha: string | null;
  source: FollowupSource;
  observations: FollowupObservation[];
  restitutions: FollowupRestitution[];
  reportText: string | null;
  reportReceivedAt: string | null;
  reportFingerprint: string | null;
  handoffText: string | null;
  productionLines: string[];
  interpretation: string | null;
  technical: {
    attemptId: string;
    agentId: string | null;
    runId: string | null;
    decisionId: string | null;
    contractFingerprint: string | null;
    transmissionFingerprint: string | null;
    fingerprint: string | null;
  };
  busy: boolean;
  panel: "activity" | "report" | "handoff" | "productions";
  onPanel: (panel: "activity" | "report" | "handoff" | "productions") => void;
  onAction: (action: FollowupAction) => void;
  onContract: () => void;
  onWork: () => void;
  onRegistry: () => void;
  onResults: () => void;
};

function accessLabel(item: FollowupRestitution): string {
  if (item.currentAccess === "inaccessible") return "Accès retiré";
  if (item.currentAccess === "unidentified") return "Non identifié";
  return item.availability;
}

export function RealizationFollowup(props: Props) {
  const view = projectRealizationFollowup(props.source);
  const duration = realizationDuration(props.source);
  const events = projectFollowupEvents(props.source);
  const identity = [props.interventionTitle, props.contractKey, `version ${props.contractVersion}`]
    .filter(Boolean)
    .join(" / ");
  return (
    <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
      <div className="fig-followup">
        <article className="fig-followup-panel" data-testid="followup-identity">
          <p className="fig-cv-kicker">{identity}</p>
          <h3>{props.contractTitle}</h3>
          <p>
            <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
          </p>
          <p className="fig-cv-meta">
            {props.modeLabel}
            {duration ? ` · Durée observée : ${duration}` : " · Durée non établie"}
          </p>
          <section className="fig-followup-card" data-testid="followup-situation">
            <h4>{view.headline}</h4>
            <p>{view.situation}</p>
          </section>
          <section className="fig-followup-card">
            <p className="fig-cv-kicker">Mandat et corrélation</p>
            <p>{props.projectName}</p>
            <p>{props.contractTitle} · version {props.contractVersion}</p>
            <p>Dépôt autorisé : {props.authorizedRepository ?? "non établi"}</p>
            <p>Dépôt observé : {props.repository ?? "aucune référence observée"}</p>
            <p>Branche autorisée : {props.branch ?? "non établie"}</p>
            <p>Base autorisée : {props.baseSha ? props.baseSha.slice(0, 12) : "non établie"}</p>
            <p>Référence de travail : {props.workSha ? props.workSha.slice(0, 12) : "non observée"}</p>
          </section>
          <section className="fig-followup-card" data-testid="followup-reminder">
            <p className="fig-cv-kicker">À retenir</p>
            <p>{view.reminder}</p>
            <p>{view.availableCount}/3 disponibles. La disponibilité ne vaut pas conformité.</p>
          </section>
          <div className="fig-followup-actions">
            <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
            <button type="button" className="fig-followup-button" onClick={props.onWork}>Retour au travail</button>
            <button type="button" className="fig-followup-button" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
          </div>
        </article>
        <article className="fig-followup-panel">
          {props.panel === "report" ? (
            <div data-testid="followup-report">
              <h3>Rapport original</h3>
              <p className="fig-cv-meta">
                {props.reportReceivedAt ? `Reçu le ${formatFollowupTime(props.reportReceivedAt)}` : "Date de réception non établie"}
                {" · provenance SDK · lecture seule"}
              </p>
              {props.interpretation ? <p>Réserve de format : {props.interpretation}. Le texte ci-dessous reste le texte reçu.</p> : null}
              {props.reportFingerprint ? <p className="fig-cv-meta">Empreinte {props.reportFingerprint}</p> : null}
              <div className="fig-followup-report">
                {props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original est indisponible.</p>}
              </div>
              <details>
                <summary>Texte original brut</summary>
                <pre className="fig-followup-raw">{props.reportText ?? ""}</pre>
              </details>
              <button type="button" className="fig-followup-button" data-testid="followup-report-back" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
            </div>
          ) : null}
          {props.panel === "handoff" ? (
            <div data-testid="followup-handoff">
              <h3>Review Handoff</h3>
              <p className="fig-cv-meta">Commit {props.handoffSha ?? "non établi"}</p>
              <div className="fig-followup-report">
                {props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff collecté est indisponible.</p>}
              </div>
              <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
            </div>
          ) : null}
          {props.panel === "productions" ? (
            <div data-testid="followup-productions">
              <h3>Productions Git</h3>
              <p className="fig-cv-meta">Référence de travail {props.workSha ?? "non observée"}</p>
              <ul>
                {props.productionLines.length === 0 ? <li>Aucune production identifiée.</li> : props.productionLines.map((line) => <li key={line}>{line}</li>)}
              </ul>
              <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
            </div>
          ) : null}
          {props.panel === "activity" ? (
            <div>
              <p className="fig-cv-kicker">Observations</p>
              <h3>Activité de la réalisation</h3>
              <p className="fig-cv-meta">Derniers événements significatifs. Provenance explicite.</p>
              <div data-testid="followup-events">
                {events.length === 0 ? <p>Aucune observation enregistrée.</p> : events.map((event, index) => (
                  <p className="fig-followup-event" key={`${event.at ?? "none"}-${index}`}>
                    <span>{formatFollowupTime(event.at)}</span>
                    <span>{event.source}</span>
                    <span>{event.summary}</span>
                  </p>
                ))}
              </div>
              <p className="fig-cv-kicker">Restitution de la tentative</p>
              <ul className="fig-followup-restitutions" data-testid="followup-restitutions">
                {props.restitutions.map((item) => (
                  <li key={item.key}>
                    <strong>{item.label}</strong>
                    <span>{item.description}</span>
                    <span data-testid={`followup-restitution-${item.key}`}>{accessLabel(item)}</span>
                    <button
                      type="button"
                      className="fig-followup-link"
                      disabled={!item.consultable || props.busy}
                      onClick={() => props.onPanel(item.key === "report" ? "report" : item.key)}
                    >
                      {item.key === "report" ? "Consulter le rapport" : item.key === "handoff" ? "Ouvrir le handoff" : "Consulter les productions"}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="fig-followup-toolbar">
                <details data-testid="followup-trace">
                  <summary>Traçabilité technique</summary>
                  <dl>
                    <div><dt>Tentative</dt><dd>{props.technical.attemptId}</dd></div>
                    <div><dt>Décision</dt><dd>{props.technical.decisionId ?? "non établie"}</dd></div>
                    <div><dt>Agent</dt><dd>{props.technical.agentId ?? "non observé"}</dd></div>
                    <div><dt>Run</dt><dd>{props.technical.runId ?? "non observé"}</dd></div>
                    <div><dt>Empreinte du contrat</dt><dd>{props.technical.contractFingerprint ?? "non établie"}</dd></div>
                    <div><dt>Empreinte de transmission</dt><dd>{props.technical.transmissionFingerprint ?? "non établie"}</dd></div>
                    <div><dt>Empreinte du rapport</dt><dd>{props.technical.fingerprint ?? "non établie"}</dd></div>
                    <div><dt>Commit du handoff</dt><dd>{props.handoffSha ?? "non établi"}</dd></div>
                    <div><dt>Réserves</dt><dd>{view.reserves.join(" · ") || "aucune réserve enregistrée"}</dd></div>
                  </dl>
                </details>
                <div className="fig-followup-actions">
                  {view.action === "stop" ? (
                    <button type="button" className="fig-followup-button" data-testid="followup-action-stop" disabled={props.busy} onClick={() => props.onAction("stop")}>Demander STOP</button>
                  ) : null}
                  {view.action === "reconcile" ? (
                    <button type="button" className="fig-followup-button" data-testid="followup-action-reconcile" disabled={props.busy} onClick={() => props.onAction("reconcile")}>Réconcilier</button>
                  ) : null}
                  {view.action === "resume" ? (
                    <button type="button" className="fig-followup-button" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
                  ) : null}
                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
                  <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
                </div>
              </div>
            </div>
          ) : null}
        </article>
      </div>
    </section>
  );
}
