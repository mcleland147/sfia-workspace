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
  onAskNora?: () => void;
  bilanPresence?: "absent" | "recorded" | "restricted" | "unknown";
};

export function bilanPresenceFromApiBody(body: {
  reading?: { found?: boolean; restricted?: boolean };
} | null): "absent" | "recorded" | "restricted" | "unknown" {
  const reading = body?.reading;
  if (!reading || typeof reading.found !== "boolean") return "unknown";
  if (reading.found && reading.restricted) return "restricted";
  if (reading.found) return "recorded";
  return "absent";
}

function accessLabel(item: FollowupRestitution): string {
  if (item.availability === "Non prévu" || item.availability === "Attente non établie") {
    return item.availability;
  }
  if (item.currentAccess === "inaccessible") return "Accès retiré";
  if (item.currentAccess === "unidentified") return "Non identifié";
  if (item.currentAccess === "not_collected") return "Non collecté";
  return item.availability;
}

function statusTone(item: FollowupRestitution): "ready" | "partial" | "missing" {
  if (item.availability === "Non prévu") return "ready";
  if (item.availability === "Attente non établie") return "partial";
  if (item.currentAccess === "inaccessible" || item.currentAccess === "unidentified") return "missing";
  if (item.currentAccess === "not_collected") return "missing";
  if (["non reçu", "inaccessible", "rejeté", "non observé"].includes(item.availability)) return "missing";
  if (["format incomplet", "publication déclarée", "collecte en cours", "attendu", "incohérent", "reçu"].includes(item.availability)) return "partial";
  return "ready";
}

function ActivityGlyph({ name, size = 16 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true as const };
  if (name === "github") {
    return (
      <svg {...common} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.73.5.7 5.53.7 11.8c0 4.99 3.24 9.22 7.73 10.71.57.1.77-.25.77-.55 0-.27-.01-.98-.02-1.93-3.15.68-3.81-1.52-3.81-1.52-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.29-5.16-1.26-5.16-5.59 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.99 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.56.23 2.71.11 2.99.72.79 1.16 1.8 1.16 3.03 0 4.34-2.65 5.3-5.18 5.58.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .3.2.65.78.54A11.32 11.32 0 0 0 23.3 11.8C23.3 5.53 18.27.5 12 .5Z" />
      </svg>
    );
  }
  if (name === "git-fork") {
    return (
      <svg {...common}><circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" /><circle cx="18" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" /><path d="M6 8.2v1.3A2.5 2.5 0 0 0 8.5 12h7A2.5 2.5 0 0 0 18 9.5V8.2M12 12v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
    );
  }
  if (name === "git-commit") {
    return (
      <svg {...common}><circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 12h6.1M14.4 12h6.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
    );
  }
  if (name === "file-text") {
    return (
      <svg {...common}><path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7.5L14 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 3v4.5h4.5M9 12h6M9 16h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
    );
  }
  if (name === "clipboard-list") {
    return (
      <svg {...common}><rect x="8" y="2.5" width="8" height="3.5" rx="1" stroke="currentColor" strokeWidth="1.6" /><path d="M9 4.2H7.2A1.5 1.5 0 0 0 5.7 5.7v13.1A1.5 1.5 0 0 0 7.2 20.3h9.6a1.5 1.5 0 0 0 1.5-1.5V5.7a1.5 1.5 0 0 0-1.5-1.5H15" stroke="currentColor" strokeWidth="1.6" /><path d="M9 11h.01M12 11h4M9 15.5h.01M12 15.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
    );
  }
  if (name === "chevron") {
    return (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.2 2.4 7.8 6 4.2 9.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "file-search" || name === "search") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" /><path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
    );
  }
  if (name === "file-plus" || name === "file-code") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 2.5h5l3 3V13.5H4v-11Z" stroke="currentColor" strokeWidth="1.4" /><path d="M9 2.5V6h3.2" stroke="currentColor" strokeWidth="1.4" /></svg>
    );
  }
  if (name === "flask") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.5 2.5h3M7.2 2.5v3.2L4.2 12a1.6 1.6 0 0 0 1.4 2.3h4.8A1.6 1.6 0 0 0 11.8 12L8.8 5.7V2.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "git-branch") {
    return (
      <svg {...common}><circle cx="6" cy="5" r="2.1" stroke="currentColor" strokeWidth="1.6" /><circle cx="6" cy="19" r="2.1" stroke="currentColor" strokeWidth="1.6" /><circle cx="18" cy="9" r="2.1" stroke="currentColor" strokeWidth="1.6" /><path d="M6 7.1v9.8M6 12.2c0-1.6 1.3-2.8 2.9-2.8H15.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
    );
  }
  const legacy = { width: size, height: size, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true as const };
  if (name === "alert") {
    return (
      <svg {...legacy}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.2v3.4M8 11h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...legacy}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M5.4 8.2 7.1 9.9 10.7 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "refresh") {
    return (
      <svg {...legacy}><path d="M13 8a5 5 0 1 1-1.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M13 2.8V5.2H10.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    );
  }
  if (name === "terminal") {
    return (
      <svg {...legacy}><rect x="2.5" y="3.5" width="11" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><path d="M5 6.5 7 8l-2 1.5M8.2 9.5H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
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

function gitGroups(rows: ReturnType<typeof gitMandatePresentation>["rows"]) {
  const repository = rows.filter((row) => row.icon === "repository");
  const references = rows.filter((row) => row.icon !== "repository");
  return [
    repository.length > 0 ? { key: "repository", rows: repository } : null,
    references.length > 0 ? { key: "references", rows: references } : null,
  ].filter((group): group is { key: string; rows: typeof rows } => group !== null);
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
    sdkAvailability: props.source.sdkAvailability,
    handoffAvailability: props.source.handoffAvailability,
    productionsAvailability: props.source.productionsAvailability,
    handoffExpectation: props.source.handoffExpectation,
    productionsExpectation: props.source.productionsExpectation,
  });
  const refreshKind = "consult";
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
            {gitGroups(gitReading.rows).map((group, index, groups) => (
              <div key={group.key}>
                {index > 0 ? <div className="fig-followup-rule fig-followup-git-rule" role="separator" /> : null}
                {group.rows.map((row) => {
                  const glyph = row.icon === "repository" ? "github" : row.icon === "branch" ? "git-branch" : row.icon === "base" ? "git-fork" : "git-commit";
                  const size = row.icon === "repository" ? 20 : 18;
                  return (
                    <p className="fig-followup-git-row" data-icon={row.icon} key={`${row.icon}-${row.title}`}>
                      <span className="fig-followup-glyph" data-icon={glyph}>
                        <ActivityGlyph name={glyph} size={size} />
                      </span>
                      <span>
                        <strong>{row.title}</strong>
                        {row.detail ? <span>{row.detail}</span> : null}
                      </span>
                    </p>
                  );
                })}
                {index === groups.length - 1 ? <div className="fig-followup-rule fig-followup-git-rule" role="separator" /> : null}
              </div>
            ))}
            {repositoryLine !== props.repository ? <p className="fig-followup-meta">{repositoryLine}</p> : null}
            {gitReading.alert ? <p className="fig-followup-alert" data-testid="followup-git-alert">{gitReading.alert}</p> : null}
            <details className="fig-followup-limits" data-testid="followup-limits">
              <summary>
                <span className="fig-followup-limit-line">
                  <span className="fig-followup-limit-chevron" aria-hidden="true"><ActivityGlyph name="chevron" /></span>
                  Consulter les limites
                </span>
              </summary>
              {props.source.mandateLimitGroups && props.source.mandateLimitGroups.length > 0 ? (
                props.source.mandateLimitGroups.map((group) => (
                  <div key={group.title}>
                    <p className="fig-followup-limit-title">{group.title}</p>
                    <ul className="fig-followup-limit-list">
                      {group.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))
              ) : (props.source.mandateRestrictions ?? []).filter(Boolean).length > 0 ? (
                <ul className="fig-followup-limit-list">
                  {(props.source.mandateRestrictions ?? []).map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : (
                <p>{limitLine}</p>
              )}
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
              {manifestRefs.length > 0 ? (
                <>
                  <h4>Manifeste enregistré</h4>
                  <ul className="fig-followup-files">
                    {manifestRefs.map((item) => (
                      <li key={item.path}><span>{item.path}</span><span>{item.reason}</span></li>
                    ))}
                  </ul>
                </>
              ) : null}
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
                  const icon = item.key === "report" ? "file-text" : item.key === "handoff" ? "clipboard-list" : "git-branch";
                  if (!item.consultable) {
                    return (
                      <li key={item.key}>
                        <div className="fig-followup-restitution-row" aria-disabled="true">
                          <span className="fig-followup-restitution-glyph"><ActivityGlyph name={icon} size={18} /></span>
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
                        <span className="fig-followup-restitution-glyph"><ActivityGlyph name={icon} size={18} /></span>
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
                {props.bilanPresence === "absent" && props.onAskNora ? (
                  <button type="button" className="fig-followup-button" data-testid="followup-ask-bilan" onClick={props.onAskNora}>Demander le bilan à Nora</button>
                ) : null}
                {props.bilanPresence === "recorded" || props.bilanPresence === "restricted" ? (
                  <button type="button" className="fig-followup-button" data-testid="followup-bilan" onClick={props.onResults}>Consulter le bilan</button>
                ) : null}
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
