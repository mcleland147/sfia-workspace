"use client";

import { useEffect, useState } from "react";
import {
  projectActivityPresentation,
  projectNoraActivityBadge,
  type ActivityPresentationStep,
} from "@/domains/conversation/activity-labels";
import type { ActivityLabelInput } from "@/domains/conversation/activity-labels";

export type NoraLiveActivityEvent = ActivityLabelInput & {
  sequence: number;
  nature: string;
  status: string;
  summary: string;
  phase: string;
  createdAt?: string;
};

function coverageLabel(coverage: string, kind?: string): string {
  const value = coverage.toUpperCase();
  if (kind === "EFFECT") {
    if (value === "CONFIRMED" || value === "COMPLETED" || value === "COMPLETE") return "Enregistré";
    if (value === "REFUSED" || value === "FAILED") return "Refusé";
    if (value === "LIMITED" || value === "PARTIAL") return "Partiel";
    if (value === "NOT_EXECUTED" || value === "SKIPPED") return "Non exécuté";
    if (value === "UNKNOWN") return "Inconnu";
    return "Observé";
  }
  if (value === "DISCOVERED") return "Identifiée";
  if (value === "PARTIAL" || value === "LIMITED" || value === "STALE") return "Partielle";
  if (value === "DENIED" || value === "FAILED") return "Inaccessible";
  if (value === "VERIFIED") return "Vérifiée";
  if (value === "CONSULTED" || value === "COMPLETE" || value === "COMPLETED") return "Consultée";
  return "Observée";
}

function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function ActivityRing(props: { spinning: boolean }) {
  return (
    <span
      className={`fig-nora-activity-ring${props.spinning ? " is-live" : ""}`}
      data-spinning={props.spinning ? "1" : "0"}
      aria-hidden
    >
      <svg viewBox="0 0 16 16" width="16" height="16">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.28" />
        <path
          d="M8 1.75 a6.25 6.25 0 0 1 6.25 6.25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function stepMark(step: ActivityPresentationStep, live: boolean) {
  if (step.state === "failed") return <span aria-hidden>✕</span>;
  if (step.state === "limited") return <span aria-hidden>!</span>;
  if (step.state === "done") return <span aria-hidden>✓</span>;
  if (step.state === "current" && live) return <ActivityRing spinning />;
  return <span aria-hidden>○</span>;
}

export function ActivityChronology(props: {
  events: NoraLiveActivityEvent[];
  startedAt?: string | null;
  live?: boolean;
}) {
  const [shown, setShown] = useState<Record<string, number>>({});
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({});
  const view = projectActivityPresentation({
    active: Boolean(props.live),
    startedAt: props.startedAt,
    events: props.events,
  });
  if (view.steps.length === 0 && !view.resources) return null;
  return (
    <div className="fig-nora-activity-chronology" data-testid="nora-activity-chronology">
      {view.steps.length > 0 ? (
        <ol className="fig-nora-activity-steps">
          {view.steps.map((step) => {
            const expandable = Boolean(step.description) || step.details.length > 0;
            const open = openSteps[step.key] === true;
            return (
              <li key={step.key} data-state={step.state} data-open={open ? "1" : "0"}>
                <span className="fig-nora-activity-step-time">
                  {step.offsetMs != null ? formatElapsed(step.offsetMs) : ""}
                </span>
                <span className="fig-nora-activity-step-mark">{stepMark(step, Boolean(props.live))}</span>
                <span className="fig-nora-activity-step-copy">
                  {expandable ? (
                    <button
                      type="button"
                      className="fig-nora-activity-step-toggle"
                      aria-expanded={open}
                      data-testid={`nora-activity-step-${step.key}`}
                      onClick={() =>
                        setOpenSteps((current) => ({ ...current, [step.key]: !current[step.key] }))
                      }
                    >
                      <span className="fig-nora-activity-step-title">{step.title}</span>
                      <span aria-hidden>{open ? "▴" : "▾"}</span>
                    </button>
                  ) : (
                    <span className="fig-nora-activity-step-title">{step.title}</span>
                  )}
                  {open && step.description ? (
                    <span className="fig-nora-activity-step-detail">{step.description}</span>
                  ) : null}
                  {open && step.details.length > 0 ? (
                    <ul className="fig-nora-activity-step-sources">
                      {step.details.slice(0, shown[step.key] ?? 8).map((detail) => (
                        <li key={detail.key}>
                          <span className="fig-nora-activity-coverage">{coverageLabel(detail.coverage, detail.kind)}</span>
                          <span className="fig-nora-activity-source-title">{detail.title}</span>
                        </li>
                      ))}
                      {step.details.length > (shown[step.key] ?? 8) ? (
                        <li>
                          <button
                            type="button"
                            className="fig-nora-live-activity-more"
                            onClick={() =>
                              setShown((current) => ({
                                ...current,
                                [step.key]: (current[step.key] ?? 8) + 8,
                              }))
                            }
                          >
                            Afficher la suite ({step.details.length - (shown[step.key] ?? 8)})
                          </button>
                        </li>
                      ) : null}
                    </ul>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
      ) : null}
      {view.resources ? (
        <div className="fig-nora-activity-resources" data-testid="nora-activity-resources">
          <p><span>Allocation</span><span>{view.resources.allocationFact}</span></p>
          {view.resources.proposedModel ? (
            <p><span>Ressource proposée</span><span>{view.resources.proposedModel}</span></p>
          ) : null}
          {view.resources.proposedEffortLabel ? (
            <p><span>Effort proposé</span><span>{view.resources.proposedEffortLabel}</span></p>
          ) : null}
          {view.resources.admittedModel ? (
            <p><span>Ressource admise</span><span>{view.resources.admittedModel}</span></p>
          ) : null}
          {view.resources.effortLabel ? (
            <p><span>Effort admis</span><span>{view.resources.effortLabel}</span></p>
          ) : null}
          {view.resources.requestedModel ? (
            <p><span>Ressource demandée</span><span>{view.resources.requestedModel}</span></p>
          ) : null}
          <p>
            <span>Modèle appliqué</span>
            <span>{view.resources.appliedModel || "non attesté"}</span>
          </p>
          {view.resources.complementary?.map((row, index) => (
            <p key={`complementary-${index}`}>
              <span>Ressource complémentaire admise</span>
              <span>
                {row.admittedModel}
                {row.effortLabel ? ` · effort ${row.effortLabel}` : ""}
              </span>
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Compact live banner: ring, one title, an optional distinct description,
 * a factual line and a single detail control.
 */
export function NoraLiveActivity(props: {
  events: NoraLiveActivityEvent[];
  headline?: string;
  active?: boolean;
  mode?: "live" | "history";
  startedAt?: string | null;
  closedAt?: string | null;
  incomplete?: boolean;
  figmaFrame?: "12.01" | "12.10" | "12.01-12.10";
  className?: string;
}) {
  const events = props.events ?? [];
  const active = props.active !== false && props.mode !== "history";
  const [detailOpen, setDetailOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const view = projectActivityPresentation({
    active,
    startedAt: props.startedAt,
    events,
  });

  useEffect(() => {
    if (!active || !props.startedAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [active, props.startedAt]);

  if (props.mode === "history") {
    return (
      <ActivityChronology events={events} startedAt={props.startedAt} live={false} />
    );
  }

  const started = props.startedAt ? Date.parse(props.startedAt) : Number.NaN;
  const elapsed = Number.isFinite(started) ? formatElapsed(now - started) : null;
  const title = view.title || props.headline || "Nora prépare sa réponse";
  const description = view.description && view.description !== title ? view.description : null;
  const canOpen = view.steps.length > 0 || Boolean(view.resources);
  const facts = [view.factSummary, props.incomplete ? "lecture incomplète" : null].filter(Boolean).join(" · ");

  return (
    <section
      className={`fig-nora-live-activity ${props.className ?? ""}`.trim()}
      aria-live="off"
      data-testid="nora-live-activity"
      data-active="1"
      data-figma-frame={props.figmaFrame ?? "12.01-12.10"}
    >
      <div className="fig-nora-activity-line">
        <ActivityRing spinning />
        <p className="fig-nora-live-activity-headline" data-testid="nora-live-activity-headline" aria-live="polite">
          {title}
        </p>
        {elapsed ? (
          <span className="fig-nora-live-activity-elapsed" data-testid="nora-live-activity-elapsed" aria-hidden="true">
            {elapsed}
          </span>
        ) : null}
      </div>
      {description ? <p className="fig-nora-live-activity-lead">{description}</p> : null}
      {canOpen || facts ? (
        <div className="fig-nora-activity-meta">
          <p className="fig-nora-live-activity-facts" data-testid="nora-live-activity-facts">
            {facts}
          </p>
          {canOpen ? (
            <button
              type="button"
              className="fig-nora-live-activity-detail-toggle"
              aria-expanded={detailOpen}
              data-testid="nora-live-activity-detail-toggle"
              onClick={() => setDetailOpen((value) => !value)}
            >
              Activité détaillée {detailOpen ? "▴" : "▾"}
            </button>
          ) : null}
        </div>
      ) : null}
      {detailOpen ? <ActivityChronology events={events} startedAt={props.startedAt} live /> : null}
    </section>
  );
}

export function closedHistoryLabel(input: {
  startedAt?: string | null;
  closedAt?: string | null;
  turnStatus?: string | null;
}): string {
  const started = input.startedAt ? Date.parse(input.startedAt) : Number.NaN;
  const closed = input.closedAt ? Date.parse(input.closedAt) : Number.NaN;
  const elapsed =
    Number.isFinite(started) && Number.isFinite(closed) && closed >= started
      ? formatElapsed(closed - started)
      : null;
  const status = (input.turnStatus || "").toUpperCase();
  const state =
    status === "COMPLETE" || status === "COMPLETED"
      ? "Terminée"
      : status === "FAILED"
        ? "Échec"
        : status === "INTERRUPTED"
          ? "Interrompue"
          : status === "UNKNOWN"
            ? "Limite"
            : null;
  return ["Activité de cette réponse", elapsed, state].filter(Boolean).join(" · ");
}

export function historyActivityLabel(input: {
  events: NoraLiveActivityEvent[];
  startedAt?: string | null;
  closedAt?: string | null;
}): string {
  const badge = projectNoraActivityBadge({ active: false, events: input.events, groups: [] });
  const started = input.startedAt ? Date.parse(input.startedAt) : Number.NaN;
  const closed = input.closedAt ? Date.parse(input.closedAt) : Number.NaN;
  const elapsed =
    Number.isFinite(started) && Number.isFinite(closed) && closed >= started
      ? formatElapsed(closed - started)
      : null;
  const state = badge === "Terminé" ? "Terminée" : badge === "En cours" ? null : badge;
  return ["Activité de cette réponse", elapsed, state].filter(Boolean).join(" · ");
}
