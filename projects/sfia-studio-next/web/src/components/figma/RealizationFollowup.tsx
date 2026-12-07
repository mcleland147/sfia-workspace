"use client";

import { SafeMarkdown } from "@/components/SafeMarkdown";
import {
  followupCollects,
  formatFollowupTime,
  mandateRestrictionLine,
  operationalDiagnosticsOf,
  projectFollowupEvents,
  projectRealizationFollowup,
  realizationDuration,
  significantFollowupEvent,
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

export type FollowupProduction = {
  path: string;
  commitSha: string | null;
  availability: string;
  reason?: string | null;
  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
};

type Props = {
  projectName: string;
  interventionCode?: string | null;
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
  productions: FollowupProduction[];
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
  productionReading: string | null;
  onPanel: (panel: "activity" | "report" | "handoff" | "productions") => void;
  onReadProduction: (item: FollowupProduction) => void;
  onAction: (action: FollowupAction) => void;
  onContract: () => void;
  onWork: () => void;
  onRegistry: () => void;
  onResults: () => void;
};

function accessLabel(item: FollowupRestitution): string {
  if (item.currentAccess === "inaccessible") return "Accès retiré";
  if (item.currentAccess === "unidentified") return "Non identifié";
  if (item.currentAccess === "not_collected") return "Non collecté";
  return item.availability;
}

function statusTone(item: FollowupRestitution): "ready" | "partial" | "missing" {
  if (item.currentAccess === "inaccessible" || item.currentAccess === "unidentified" || item.currentAccess === "not_collected") return "missing";
  if (["non reçu", "inaccessible", "rejeté", "non observé"].includes(item.availability)) return "missing";
  if (["format incomplet", "publication déclarée", "collecte en cours", "attendu", "incohérent"].includes(item.availability)) return "partial";
  return "ready";
}

function shortRef(value: string | null, empty: string): string {
  if (!value) return empty;
  return value.length > 12 ? value.slice(0, 12) : value;
}

export function RealizationFollowup(props: Props) {
  const view = projectRealizationFollowup(props.source);
  const duration = realizationDuration(props.source);
  const events = projectFollowupEvents(props.source);
  const terminalObservation = [...(props.source.observations ?? [])].reverse().find((item) => item.kind === "natural_end") ?? null;
  const finishedView = view.kind === "finished_available" || view.kind === "finished_partial";
  const observedLine = finishedView
    ? terminalObservation
      ? `Fin observée ${terminalObservation.source ?? "SDK"} · ${formatFollowupTime(terminalObservation.observedAt ?? null)}`
      : props.source.terminalObservedAt
        ? `Fin observée · ${formatFollowupTime(props.source.terminalObservedAt)}`
        : "Fin observée. Son instant exact n'est pas établi."
    : null;
  const attemptRef = shortRef(props.technical.attemptId, "1");
  const contractRef = shortRef(props.contractKey, "contrat");
  const limitLine = mandateRestrictionLine(props.source.mandateRestrictions);
  const diagnostics = operationalDiagnosticsOf(props.source);
  const reportItem = props.restitutions.find((item) => item.key === "report");
  const handoffItem = props.restitutions.find((item) => item.key === "handoff");
  const productionItem = props.restitutions.find((item) => item.key === "productions");
  const sameRepository = props.authorizedRepository && props.repository && props.authorizedRepository === props.repository;
  const repositoryLine = sameRepository
    ? props.repository
    : `Autorisé ${props.authorizedRepository ?? "non établi"} · observé ${props.repository ?? "non observé"}`;
  const gitFiles = props.productions.filter((item) => item.reason !== "SDK_NATIVE_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
  const nativeRefs = props.productions.filter((item) => item.reason === "SDK_NATIVE_REFERENCE");
  const manifestRefs = props.productions.filter((item) => item.reason === "MANIFEST_SELF_REFERENCE" || item.reason === "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
  return (
    <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
      <div className="fig-followup">
        <article className="fig-followup-panel" data-testid="followup-identity">
          <div className="fig-followup-identity-body">
          <p className="fig-followup-kicker">{props.interventionCode ?? props.interventionTitle ?? "Intervention"} / {contractRef} / V{props.contractVersion} · Tentative {attemptRef}</p>
          <h3 className="fig-followup-mission">{props.contractTitle}</h3>
          <p className="fig-followup-badge-row">
            <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
          </p>
          <p className="fig-followup-meta">
            {props.modeLabel}
            {duration ? `   /   Durée : ${duration}` : "   /   Durée non établie"}
          </p>
          <div className="fig-followup-rule" />
          <section className="fig-followup-card" data-testid="followup-situation">
            <h4>{view.headline}</h4>
            <p>{view.situation}</p>
            {observedLine ? <p className="fig-followup-observed">{observedLine}</p> : null}
          </section>
          <p className="fig-followup-kicker">Mandat et corrélation</p>
          <section className="fig-followup-card fig-followup-mandate">
            <p className="fig-followup-mandate-title">{props.projectName}{props.interventionTitle ? ` / ${props.interventionTitle}` : ""}</p>
            <p className="fig-followup-mandate-contract">Contrat {contractRef} · V{props.contractVersion} · Tentative #{attemptRef}</p>
            <p className="fig-followup-meta">{repositoryLine} · {props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
            <p className="fig-followup-limit">{limitLine}</p>
          </section>
          <section className="fig-followup-card" data-testid="followup-reminder">
            <h4 className="fig-followup-note-title">À retenir</h4>
            <p>{view.reminder}</p>
          </section>
          </div>
          <div className="fig-followup-identity-foot">
            <div className="fig-followup-actions">
              <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
              <button type="button" className="fig-followup-button" onClick={props.onWork}>Retour au travail</button>
              {view.kind === "finished_available" || view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed" ? (
                <button type="button" className="fig-followup-button" data-testid="followup-bilan" onClick={props.onResults}>Consulter le bilan</button>
              ) : null}
            </div>
            <button type="button" className="fig-followup-quiet" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
          </div>
        </article>
        <article className="fig-followup-panel is-split">
          {props.panel === "report" ? (
            <div className="fig-followup-stack" data-testid="followup-report">
              <p className="fig-followup-kicker">Rapport SDK / {shortRef(props.contractKey, "contrat")} / Version {props.contractVersion}</p>
              <h3 className="fig-followup-mission">Rapport original</h3>
              <p className="fig-followup-observed">
                {props.reportReceivedAt ? `Reçu à ${formatFollowupTime(props.reportReceivedAt)}` : "Date de réception non établie"}
                {" · provenance SDK · lecture seule"}
              </p>
              {props.interpretation ? <p className="fig-followup-limit">Réserve de format : {props.interpretation}. Le texte ci-dessous reste le texte reçu.</p> : null}
              {props.reportFingerprint ? <p className="fig-followup-meta">Empreinte {props.reportFingerprint}</p> : null}
              <div className="fig-followup-reader">
                {reportItem?.consultable && props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original reste non consultable.</p>}
              </div>
              <details>
                <summary>Texte original brut</summary>
                <pre className="fig-followup-raw">{reportItem?.consultable ? props.reportText ?? "" : ""}</pre>
              </details>
              <button type="button" className="fig-followup-quiet" disabled={!handoffItem?.consultable} onClick={() => props.onPanel("handoff")}>Ouvrir le Review Handoff Git</button>
              <button type="button" className="fig-followup-quiet" disabled={!productionItem?.consultable} onClick={() => props.onPanel("productions")}>Consulter les productions</button>
              <button type="button" className="fig-followup-button" data-testid="followup-report-back" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
            </div>
          ) : null}
          {props.panel === "handoff" ? (
            <div className="fig-followup-stack" data-testid="followup-handoff">
              <p className="fig-followup-kicker">Review Handoff · commit immuable</p>
              <h3 className="fig-followup-mission">Review Handoff</h3>
              <p className="fig-followup-meta">Commit {props.handoffSha ?? "non établi"}</p>
              <div className="fig-followup-reader">
                {handoffItem?.consultable && props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff reste non consultable.</p>}
              </div>
              <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
            </div>
          ) : null}
          {props.panel === "productions" ? (
            <div className="fig-followup-stack" data-testid="followup-productions">
              <p className="fig-followup-kicker">Productions · commit immuable</p>
              <h3 className="fig-followup-mission">Productions Git</h3>
              <p className="fig-followup-meta">Référence de travail {props.workSha ?? "non observée"}</p>
              <h4>Fichiers Git produits</h4>
              <ul className="fig-followup-files">
                {gitFiles.length === 0 ? <li>Aucun fichier Git produit identifié.</li> : gitFiles.map((item) => (
                  <li key={`${item.path}-${item.commitSha ?? "none"}`}>
                    <span>{item.path}</span>
                    <span>{shortRef(item.commitSha, "sans commit")} · {item.currentAccess === "inaccessible" ? "Accès retiré" : item.availability}</span>
                    {item.commitSha && item.currentAccess === "authorized" ? (
                      <button type="button" className="fig-followup-quiet" onClick={() => props.onReadProduction(item)}>Consulter</button>
                    ) : null}
                  </li>
                ))}
              </ul>
              <h4>Manifeste de collecte</h4>
              <ul className="fig-followup-files">
                {manifestRefs.length === 0 ? <li>Manifeste non distingué dans les références collectées.</li> : manifestRefs.map((item) => (
                  <li key={item.path}><span>{item.path}</span><span>{item.reason}</span></li>
                ))}
              </ul>
              <h4>Référence native au rapport SDK</h4>
              <ul className="fig-followup-files">
                {nativeRefs.length === 0 ? <li>Aucune référence native distincte des fichiers Git.</li> : nativeRefs.map((item) => (
                  <li key={item.path}><span>{item.path}</span><span>Référence native, pas un fichier Git produit</span></li>
                ))}
              </ul>
              {props.productionReading ? <pre className="fig-followup-raw">{props.productionReading}</pre> : null}
              <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
            </div>
          ) : null}
          {props.panel === "activity" ? (
            <div className="fig-followup-stack">
              <p className="fig-followup-kicker">Tentative {attemptRef} / observations Cursor</p>
              <h3 className="fig-followup-mission">Activité de la réalisation</h3>
              <p className="fig-followup-meta">Derniers événements significatifs · provenance explicite</p>
              <div className="fig-followup-activity" data-testid="followup-events">
                {events.length === 0 ? <p>Aucune observation enregistrée.</p> : events.map((event, index) => (
                  <p className="fig-followup-event" data-significant={significantFollowupEvent(event) ? "true" : undefined} key={`${event.at ?? "none"}-${index}`}>
                    <span>{formatFollowupTime(event.at)}</span>
                    <span>{event.source}</span>
                    <span>{event.summary}</span>
                  </p>
                ))}
              </div>
              <p className="fig-followup-kicker">Restitution de la tentative</p>
              <p className="fig-followup-meta">Trois éléments distincts · disponibilité, pas conformité</p>
              <ul className="fig-followup-restitutions" data-testid="followup-restitutions">
                {props.restitutions.map((item) => (
                  <li key={item.key}>
                    <span className="fig-followup-restitution-copy">
                      <strong>{item.label}</strong>
                      <span>{item.description}</span>
                    </span>
                    <span className="fig-followup-restitution-access">
                      <span data-testid={`followup-restitution-${item.key}`} data-tone={statusTone(item)}>{accessLabel(item)}</span>
                      <button
                        type="button"
                        className="fig-followup-quiet"
                        disabled={!item.consultable || props.busy}
                        onClick={() => props.onPanel(item.key === "report" ? "report" : item.key)}
                      >
                        {item.key === "report" ? "Consulter le rapport" : item.key === "handoff" ? "Ouvrir le handoff" : "Consulter les productions"}
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="fig-followup-dock">
              <div className="fig-followup-trace-row">
                <details data-testid="followup-trace">
                  <summary>Traçabilité technique</summary>
                  <dl>
                    <div><dt>Tentative</dt><dd><code>{props.technical.attemptId}</code></dd></div>
                    <div><dt>Décision</dt><dd><code>{props.technical.decisionId ?? "non établie"}</code></dd></div>
                    <div><dt>Agent</dt><dd><code>{props.technical.agentId ?? "non observé"}</code></dd></div>
                    <div><dt>Run</dt><dd><code>{props.technical.runId ?? "non observé"}</code></dd></div>
                    <div><dt>Empreinte du contrat</dt><dd><code>{props.technical.contractFingerprint ?? "non établie"}</code></dd></div>
                    <div><dt>Empreinte de transmission</dt><dd><code>{props.technical.transmissionFingerprint ?? "non établie"}</code></dd></div>
                    <div><dt>Empreinte du rapport</dt><dd><code>{props.technical.fingerprint ?? "non établie"}</code></dd></div>
                    <div><dt>Commit du handoff</dt><dd><code>{props.handoffSha ?? "non établi"}</code></dd></div>
                    <div><dt>Référence du contrat</dt><dd><code>{props.contractKey}</code></dd></div>
                    <div><dt>Restrictions de mandat</dt><dd>{limitLine}</dd></div>
                    <div><dt>Diagnostics opérationnels</dt><dd>{diagnostics.join(" · ") || "aucun"}</dd></div>
                    <div><dt>Réserves</dt><dd>{view.reserves.join(" · ") || "aucune réserve enregistrée"}</dd></div>
                  </dl>
                </details>
                <p className="fig-followup-meta">Agent, run, empreintes et événements bruts utiles</p>
              </div>
              <div className="fig-followup-actions fig-followup-actions-primary">
                {view.action === "stop" ? (
                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-stop" disabled={props.busy} onClick={() => props.onAction("stop")}>Demander STOP</button>
                ) : null}
                {view.action === "reconcile" || view.action === "refresh" ? (
                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid={view.action === "refresh" ? "followup-action-refresh" : "followup-action-reconcile"} disabled={props.busy} onClick={() => props.onAction(view.action === "refresh" ? "refresh" : "reconcile")}>Actualiser</button>
                ) : null}
                {view.action === "resume" ? (
                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
                ) : null}
                {view.action === "report" ? (
                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-report" disabled={props.busy || !reportItem?.consultable} onClick={() => { if (reportItem?.consultable) props.onPanel("report"); }}>Consulter le rapport</button>
                ) : null}
              </div>
              <div className="fig-followup-actions fig-followup-actions-secondary">
                {followupCollects(view.kind) && view.action !== "refresh" && view.action !== "reconcile" ? (
                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser</button>
                ) : null}
                <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
              </div>
              <p className="fig-followup-observed">{view.reminder}</p>
              </div>
            </div>
          ) : null}
        </article>
      </div>
    </section>
  );
}
