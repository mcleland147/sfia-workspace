"use client";

import { SafeMarkdown } from "@/components/SafeMarkdown";
import { gitMandatePresentation, gitMandateReading } from "@/domains/execution/git-mandate";
import { cockpitSynthesis } from "@/domains/execution/realization-activity";
import {
  durationCaption,
  formatFollowupTime,
  mandateRestrictionLine,
  operationalDiagnosticsOf,
  projectFollowupEvents,
  projectRealizationFollowup,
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
  mission?: string | null;
  contractTitle: string;
  gitScope?: Parameters<typeof gitMandateReading>[0];
  observedBranch?: string | null;
  requestedModelId?: string | null;
  appliedModelId?: string | null;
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

function ActivityGlyph({ name }: { name: string }) {
  const common = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true as const };
  if (name === "file-search" || name === "search") {
    return (
      <svg {...common}><circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" /><path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
    );
  }
  if (name === "file-plus" || name === "file-code") {
    return (
      <svg {...common}><path d="M4 2.5h5l3 3V13.5H4v-11Z" stroke="currentColor" strokeWidth="1.4" /><path d="M9 2.5V6h3.2" stroke="currentColor" strokeWidth="1.4" /></svg>
    );
  }
  if (name === "flask") {
    return (
      <svg {...common}><path d="M6.5 2.5h3M7.2 2.5v3.2L4.2 12a1.6 1.6 0 0 0 1.4 2.3h4.8A1.6 1.6 0 0 0 11.8 12L8.8 5.7V2.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "git-branch") {
    return (
      <svg {...common}><circle cx="4.5" cy="3.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><circle cx="4.5" cy="12.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><circle cx="11.5" cy="6.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><path d="M4.5 4.9v6.2M4.5 8.2c0-1 .8-1.7 1.8-1.7H10" stroke="currentColor" strokeWidth="1.3" /></svg>
    );
  }
  if (name === "alert") {
    return (
      <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.2v3.4M8 11h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M5.4 8.2 7.1 9.9 10.7 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "repository") {
    return (
      <svg {...common}><path d="M8 2.2 13.2 5.1v5.8L8 13.8 2.8 10.9V5.1L8 2.2Z" stroke="currentColor" strokeWidth="1.3" /><circle cx="8" cy="8" r="1.5" fill="currentColor" /></svg>
    );
  }
  if (name === "base") {
    return (
      <svg {...common}><path d="M3 5.2 8 3l5 2.2L8 7.4 3 5.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="M3 8 8 10.2 13 8M3 10.8 8 13l5-2.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "commit") {
    return (
      <svg {...common}><circle cx="8" cy="8" r="2.1" stroke="currentColor" strokeWidth="1.3" /><path d="M8 3.2v2.4M8 10.4v2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
    );
  }
  if (name === "refresh") {
    return (
      <svg {...common}><path d="M13 8a5 5 0 1 1-1.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M13 2.8V5.2H10.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "terminal") {
    return (
      <svg {...common}><rect x="2.5" y="3.5" width="11" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><path d="M5 6.5 7 8l-2 1.5M8.2 9.5H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    );
  }
  return (
    <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.5v2.8l1.8 1.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
  );
}

function phaseLabel(phase: string): string {
  if (phase === "started") return "Commencée";
  if (phase === "completed") return "Terminée";
  if (phase === "failed") return "Échouée";
  return "Phase non établie";
}

function shortRef(value: string | null, empty: string): string {
  if (!value) return empty;
  return value.length > 12 ? value.slice(0, 12) : value;
}

export function RealizationFollowup(props: Props) {
  const view = projectRealizationFollowup(props.source);
  const duration = durationCaption({ ...props.source, providerDurationMs: props.source.providerDurationMs });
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
  const limitLine = mandateRestrictionLine(props.source.mandateRestrictions);
  const diagnostics = operationalDiagnosticsOf(props.source);
  const reportItem = props.restitutions.find((item) => item.key === "report");
  const handoffItem = props.restitutions.find((item) => item.key === "handoff");
  const productionItem = props.restitutions.find((item) => item.key === "productions");
  const sameRepository = props.authorizedRepository && props.repository && props.authorizedRepository === props.repository;
  const repositoryLine = sameRepository
    ? props.repository
    : `Autorisé ${props.authorizedRepository ?? "non établi"} · observé ${props.repository ?? "non observé"}`;
  const gitReading = gitMandatePresentation(props.gitScope, props.observedBranch);
  const synthesis = cockpitSynthesis({
    terminalStatus: props.source.terminalStatus,
    stopRequestedAt: props.source.stopRequestedAt,
    stopObservedAt: props.source.stopObservedAt,
    observationState: props.source.observationState,
    observations: props.source.observations,
    sdkAvailability: props.restitutions.find((item) => item.key === "report")?.availability,
    handoffAvailability: props.restitutions.find((item) => item.key === "handoff")?.availability,
    productionsAvailability: props.restitutions.find((item) => item.key === "productions")?.availability,
  });
  const refreshKind = view.action === "reconcile" || view.kind === "running" || view.kind === "blocked" || view.kind === "stop_requested"
    ? "reconcile"
    : "refresh";
  const gitFiles = props.productions.filter((item) => item.reason !== "SDK_NATIVE_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
  const nativeRefs = props.productions.filter((item) => item.reason === "SDK_NATIVE_REFERENCE");
  const manifestRefs = props.productions.filter((item) => item.reason === "MANIFEST_SELF_REFERENCE" || item.reason === "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
  return (
    <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
      <div className="fig-followup">
        <article className="fig-followup-panel" data-testid="followup-identity">
          <div className="fig-followup-identity-body">
          <p className="fig-followup-kicker">{view.title}</p>
          <h3 className="fig-followup-mission">{props.contractTitle}</h3>
          <p className="fig-followup-badge-row">
            <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
          </p>
          <p className="fig-followup-meta">{props.interventionTitle ?? props.projectName}</p>
          {duration ? <p className="fig-followup-meta">{duration}</p> : <p className="fig-followup-meta">Durée non établie</p>}
          <div className="fig-followup-rule" />
          <section className="fig-followup-card" data-testid="followup-situation">
            <p>{props.mission?.trim() || view.situation}</p>
            <p className="fig-followup-meta">Cursor · contrat V{props.contractVersion} · {view.badge}</p>
            {observedLine ? <p className="fig-followup-observed">{observedLine}</p> : null}
          </section>
          <section className="fig-followup-card" data-testid="followup-git">
            <h4>Périmètre Git</h4>
            {gitReading.rows.map((row) => (
              <p className="fig-followup-git-row" key={`${row.icon}-${row.title}`}>
                <span className="fig-followup-glyph" data-icon={row.icon === "operations" ? "commit" : row.icon}>
                  <ActivityGlyph name={row.icon === "operations" ? "commit" : row.icon} />
                </span>
                <span>
                  <strong>{row.title}</strong>
                  {row.detail ? <span>{row.detail}</span> : null}
                </span>
              </p>
            ))}
            {repositoryLine !== props.repository ? <p className="fig-followup-meta">{repositoryLine}</p> : null}
            {gitReading.alert ? <p className="fig-followup-alert" data-testid="followup-git-alert">{gitReading.alert}</p> : null}
            <details className="fig-followup-limits" data-testid="followup-limits">
              <summary>Consulter les limites</summary>
              <p>{limitLine}</p>
            </details>
          </section>
          <section className="fig-followup-card" data-testid="followup-reminder">
            <h4 className="fig-followup-note-title">Synthèse opérationnelle</h4>
            {synthesis.map((line) => <p key={line}>{line}</p>)}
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
              <div className="fig-followup-activity-head">
                <h3 className="fig-followup-mission">Activité de la réalisation</h3>
                <button
                  type="button"
                  className="fig-followup-refresh"
                  data-testid="followup-refresh"
                  aria-label="Actualiser l'activité"
                  title="Actualiser l'activité"
                  disabled={props.busy}
                  onClick={() => props.onAction(refreshKind)}
                >
                  <ActivityGlyph name="refresh" />
                </button>
              </div>
              <div className="fig-followup-activity" data-testid="followup-events" aria-live="polite">
                {events.length === 0 ? <p>Aucune observation enregistrée.</p> : events.map((event, index) => (
                  <p className="fig-followup-event" data-significant={significantFollowupEvent(event) ? "true" : undefined} key={`${event.summary}-${event.at ?? "none"}-${index}`}>
                    <span className="fig-followup-glyph" data-icon={event.icon ?? "activity"}><ActivityGlyph name={event.icon ?? "activity"} /></span>
                    <span>{formatFollowupTime(event.at)}</span>
                    <span>
                      {event.summary}
                      {event.phase ? <em className="fig-followup-event-detail">{phaseLabel(event.phase)}</em> : null}
                      {event.detail ? <em className="fig-followup-event-detail">{event.detail}</em> : null}
                    </span>
                  </p>
                ))}
              </div>
              <p className="fig-followup-kicker">Restitution de la tentative</p>
              <p className="fig-followup-meta">Trois éléments distincts · disponibilité, pas conformité</p>
              <ul className="fig-followup-restitutions" data-testid="followup-restitutions">
                {props.restitutions.map((item) => {
                  const panel = item.key === "report" ? "report" : item.key;
                  const icon = item.key === "report" ? "file-code" : item.key === "handoff" ? "file-search" : "git-branch";
                  if (!item.consultable) {
                    return (
                      <li key={item.key}>
                        <div className="fig-followup-restitution-row" aria-disabled="true">
                          <ActivityGlyph name={icon} />
                          <span className="fig-followup-restitution-copy">
                            <strong>{item.label}</strong>
                            <span>{item.description}</span>
                          </span>
                          <span data-testid={`followup-restitution-${item.key}`} data-tone={statusTone(item)}>{accessLabel(item)}</span>
                          <span className="fig-followup-chevron" aria-hidden="true" />
                        </div>
                      </li>
                    );
                  }
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        className="fig-followup-restitution-row"
                        disabled={props.busy}
                        aria-label={`${item.label}. ${item.description}. ${accessLabel(item)}`}
                        onClick={() => props.onPanel(panel)}
                      >
                        <ActivityGlyph name={icon} />
                        <span className="fig-followup-restitution-copy">
                          <strong>{item.label}</strong>
                          <span>{item.description}</span>
                        </span>
                        <span data-testid={`followup-restitution-${item.key}`} data-tone={statusTone(item)}>{accessLabel(item)}</span>
                        <span className="fig-followup-chevron" aria-hidden="true">›</span>
                      </button>
                    </li>
                  );
                })}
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
                    <div><dt>Modèle demandé</dt><dd>{props.requestedModelId ?? "non établi"}</dd></div>
                    <div><dt>Modèle observé</dt><dd>{props.appliedModelId ?? "non établi"}</dd></div>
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
                {view.action === "resume" ? (
                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
                ) : null}
              </div>
              <div className="fig-followup-actions fig-followup-actions-secondary">
                <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
              </div>
              {view.reminder && view.kind !== "finished_available" ? <p className="fig-followup-observed">{view.reminder}</p> : null}
              </div>
            </div>
          ) : null}
        </article>
      </div>
    </section>
  );
}
