"use client";

import { useEffect, useState } from "react";
import {
  buildActivityGroups,
  buildActivitySources,
  countSourceConsultations,
  projectNoraActivityBadge,
  resolveActivityDisplayHeadline,
  type ActivityLabelInput,
} from "@/domains/conversation/activity-labels";

export type NoraLiveActivityEvent = ActivityLabelInput & {
  sequence: number;
  nature: string;
  status: string;
  summary: string;
  phase: string;
  createdAt?: string;
};

function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

const DETAILS_PAGE = 40;

function activityOperationLabel(title: string): string {
  if (title.includes("read_authorized_contract")) return "Consultation du contrat autorisé";
  if (title.includes("read_realization_handoff_report")) return "Lecture du Review Handoff";
  if (title.includes("read_sdk_original_report")) return "Lecture du rapport original";
  if (title.includes("list_realization_evidence")) return "Inventaire des éléments de preuve";
  if (title.includes("read_studio_qualification")) return "Consultation de l'avis Studio historique";
  if (title.includes("read_held_production")) return "Lecture d'une production Git";
  return title;
}

/**
 * Figma 12.01 / 12.10 — hierarchical LIVE activity (AT-01).
 * Level 1: mission headline · Level 2: adaptive groups · Level 3: foldable details.
 * Functional projection only — no SDK dumps, no invented percentages.
 */
export function NoraLiveActivity(props: {
  events: NoraLiveActivityEvent[];
  headline?: string;
  /** When false, card is historical / idle — no « En cours » badge or pulse (RB-01/02). */
  active?: boolean;
  /** History keeps the same projection without the live pulse. */
  mode?: "live" | "history";
  startedAt?: string | null;
  closedAt?: string | null;
  incomplete?: boolean;
  /** Figma frame id for evidence. */
  figmaFrame?: "12.01" | "12.10" | "12.01-12.10";
  className?: string;
}) {
  const events = props.events ?? [];
  const active = props.active !== false;
  const groups = buildActivityGroups(events);
  const [detailOpen, setDetailOpen] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [visible, setVisible] = useState<Record<string, number>>({});
  const [now, setNow] = useState(() => Date.now());

  // Preserve expand / pagination state across event refreshes (AT-01).
  useEffect(() => {
    setOpen((prev) => {
      const next = { ...prev };
      for (const g of groups) {
        if (!(g.key in next)) next[g.key] = false;
      }
      return next;
    });
    setVisible((prev) => {
      const next = { ...prev };
      for (const g of groups) {
        if (!(g.key in next)) next[g.key] = DETAILS_PAGE;
      }
      return next;
    });
  }, [groups.map((g) => g.key).join("|")]);

  useEffect(() => {
    if (!active || !props.startedAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [active, props.startedAt]);

  if (!active && props.mode !== "history") {
    const richHistory =
      groups.filter((g) => g.state === "done" || g.state === "failed" || g.state === "limited")
        .length >= 1;
    if (!richHistory && groups.length < 2) return null;
  }

  const sources = buildActivitySources(events);
  const consultations = countSourceConsultations(events);
  const consultedSources = sources.filter((source) =>
    ["CONSULTED", "VERIFIED", "COMPLETE", "PARTIAL"].includes(source.coverage),
  ).length;
  const identifiedSources = sources.filter((source) => source.coverage === "DISCOVERED").length;
  const factBits: string[] = [];
  if (sources.length > 0) {
    factBits.push(`${sources.length} source${sources.length > 1 ? "s" : ""}`);
    factBits.push(`${consultedSources} consultée${consultedSources > 1 ? "s" : ""}`);
  }
  if (identifiedSources > 0) factBits.push(`${identifiedSources} identifiée${identifiedSources > 1 ? "s" : ""}`);
  if (consultations > 0) factBits.push(`${consultations} consultation${consultations > 1 ? "s" : ""}`);
  if (props.incomplete) factBits.push("lecture incomplète");
  const factSummary = factBits.length > 0 ? factBits.join(" · ") : null;
  const runningPurpose = [...events]
    .reverse()
    .find((event) => event.status === "RUNNING" && typeof event.detail?.activityPurpose === "string");
  const settledPurpose = !active
    ? [...events]
        .reverse()
        .find((event) => typeof event.detail?.activityPurpose === "string")
    : undefined;
  const purposeSource = runningPurpose ?? settledPurpose;
  const purpose =
    typeof purposeSource?.detail?.activityPurpose === "string"
      ? purposeSource.detail.activityPurpose.trim()
      : "";
  const started = props.startedAt ? Date.parse(props.startedAt) : Number.NaN;
  const closed = props.closedAt ? Date.parse(props.closedAt) : Number.NaN;
  const elapsed =
    Number.isFinite(started) && active
      ? formatElapsed(now - started)
      : Number.isFinite(started) && Number.isFinite(closed) && closed >= started
        ? formatElapsed(closed - started)
        : null;

  const retrospective = props.mode === "history";
  const headline = resolveActivityDisplayHeadline({
    active,
    propsHeadline: props.headline,
    events,
    groupTitles: groups.map((g) => g.title),
  });
  const badge = projectNoraActivityBadge({ active, events, groups });

  // IT-01 — never echo a group description that only repeats the title / orientation blurbs.
  const leadCandidate =
    groups.find((g) => g.state === "current")?.description ||
    groups[0]?.description ||
    null;
  const lead =
    leadCandidate &&
    leadCandidate.trim() &&
    (!headline || leadCandidate.trim() !== headline.trim())
      ? leadCandidate
      : null;

  return (
    <div
      className={`fig-nora-live-activity ${!active ? "fig-nora-live-activity-idle" : ""} ${props.className ?? ""}`.trim()}
      role="status"
      aria-live="off"
      data-testid="nora-live-activity"
      data-active={active ? "1" : "0"}
      data-figma-frame={props.figmaFrame ?? "12.01-12.10"}
    >
      {retrospective ? null : (
      <div className="fig-nora-live-activity-head">
        <p className="fig-nora-live-activity-kicker">
          {active ? "ACTIVITÉ NORA" : "HISTORIQUE D’ACTIVITÉ"}
        </p>
        <span
          className="fig-nora-live-activity-badge"
          data-testid="nora-live-activity-badge"
          data-badge={badge}
        >
          {active ? <span className="fig-nora-live-activity-pulse" aria-hidden /> : null}
          {badge}
        </span>
        {elapsed ? (
          <span className="fig-nora-live-activity-elapsed" data-testid="nora-live-activity-elapsed" aria-hidden="true">
            {elapsed}
          </span>
        ) : null}
      </div>
      )}
      {headline && !retrospective ? (
        <p className="fig-nora-live-activity-headline" data-testid="nora-live-activity-headline" aria-live={active ? "polite" : "off"}>
          {headline}
        </p>
      ) : null}
      {!retrospective && purpose ? <p className="fig-nora-live-activity-lead">{purpose}</p> : null}
      {!retrospective && lead && lead !== purpose ? <p className="fig-nora-live-activity-lead">{lead}</p> : null}
      {factSummary ? (
        <p className="fig-nora-live-activity-facts" data-testid="nora-live-activity-facts">
          {factSummary}
        </p>
      ) : null}
      {!retrospective && groups.length > 0 ? (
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
      {(retrospective || detailOpen) && groups.length > 0 ? (
        <ul className="fig-nora-live-activity-groups" data-testid="nora-live-activity-groups">
          {groups.map((g) => {
            const expanded = open[g.key] === true;
            // Idle must not invent success: only ✓ when the group itself is done.
            const mark =
              g.state === "failed"
                ? "✕"
                : g.state === "limited"
                  ? "!"
                  : g.state === "done"
                    ? "✓"
                    : g.state === "current"
                      ? "◌"
                      : "○";
            const shown = visible[g.key] ?? DETAILS_PAGE;
            const page = g.details.slice(0, shown);
            const remaining = Math.max(0, g.details.length - shown);
            return (
              <li
                key={g.key}
                className={`fig-nora-live-activity-group fig-nora-live-activity-group-${g.state}`}
                data-state={g.state}
                data-testid={`nora-live-activity-group-${g.key}`}
              >
                {g.details.length > 0 ? (
                  <button
                    type="button"
                    className="fig-nora-live-activity-group-toggle"
                    aria-expanded={expanded}
                    data-testid={`nora-live-activity-toggle-${g.key}`}
                    onClick={() => setOpen((prev) => ({ ...prev, [g.key]: !expanded }))}
                  >
                    <span className="fig-nora-live-activity-mark" aria-hidden>
                      {mark}
                    </span>
                    <span className="fig-nora-live-activity-group-main">
                      <span className="fig-nora-live-activity-group-title">{g.title}</span>
                      {g.resultSummary ? (
                        <span className="fig-nora-live-activity-group-result">
                          {g.resultSummary}
                        </span>
                      ) : g.description ? (
                        <span className="fig-nora-live-activity-group-result">
                          {g.description}
                        </span>
                      ) : null}
                    </span>
                    <span className="fig-nora-live-activity-chevron" aria-hidden>
                      {expanded ? "▾" : "▸"}
                    </span>
                  </button>
                ) : (
                  <div
                    className="fig-nora-live-activity-group-toggle"
                    data-testid={`nora-live-activity-toggle-${g.key}`}
                    data-static="1"
                  >
                    <span className="fig-nora-live-activity-mark" aria-hidden>
                      {mark}
                    </span>
                    <span className="fig-nora-live-activity-group-main">
                      <span className="fig-nora-live-activity-group-title">{g.title}</span>
                      {g.resultSummary ? (
                        <span className="fig-nora-live-activity-group-result">
                          {g.resultSummary}
                        </span>
                      ) : null}
                    </span>
                  </div>
                )}
                {expanded && g.details.length > 0 ? (
                  <ul
                    className="fig-nora-live-activity-details"
                    data-testid={`nora-live-activity-details-${g.key}`}
                  >
                    {page.map((d) => (
                      <li key={d.key} data-coverage={d.coverage} data-kind={d.kind}>
                        <span className="fig-nora-live-activity-source-cov">
                          {d.kind === "STEP"
                            ? d.coverage === "CURRENT"
                              ? "En cours"
                              : d.coverage === "FAILED"
                                ? "Non aboutie"
                                : "Terminée"
                            : d.coverage === "DISCOVERED"
                            ? "Identifiée"
                            : d.coverage === "COMPARE"
                              ? "Comparaison"
                            : d.coverage === "CONSULTED" ||
                                d.coverage === "VERIFIED" ||
                                d.coverage === "COMPLETE" ||
                                d.coverage === "DONE"
                              ? "Consultée"
                              : d.coverage === "PARTIAL" || d.coverage === "LIMITED"
                                ? "Partielle"
                                : d.coverage === "DENIED" || d.coverage === "FAILED"
                                  ? "Inaccessible"
                                  : d.coverage === "CURRENT"
                                    ? "En cours"
                                    : d.coverage}
                        </span>
                        <span>{activityOperationLabel(d.title)}</span>
                      </li>
                    ))}
                    {remaining > 0 ? (
                      <li data-testid="nora-live-activity-details-more">
                        <button
                          type="button"
                          className="fig-nora-live-activity-more"
                          data-testid={`nora-live-activity-more-${g.key}`}
                          onClick={() =>
                            setVisible((prev) => ({
                              ...prev,
                              [g.key]: (prev[g.key] ?? DETAILS_PAGE) + DETAILS_PAGE,
                            }))
                          }
                        >
                          Afficher la suite ({remaining} restantes)
                        </button>
                      </li>
                    ) : null}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
