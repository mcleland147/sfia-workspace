"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { FinOpsWorkDetailDto } from "@/domains/finops/usage-read-service";
import type { FinOpsTimelineEvent } from "@/domains/finops/usage-projection";
import {
  finOpsOperationLabel,
  finOpsResourceLabel,
  formatIntegerFr,
  formatMeasuredTokens,
  formatMeasuredUsd,
  groupFinOpsTimeline,
  mapCostCoverageLabel,
  summarizeFinOpsTimelineGroup,
} from "@/domains/finops/usage-projection";
import "./finops-consumption.css";

export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
  const search = useSearchParams();
  const selection = search.toString();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [detail, setDetail] = useState<FinOpsWorkDetailDto | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/finops/works/${workId}${selection ? `?${selection}` : ""}`,
      );
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.message ?? "Travail introuvable");
      }
      setDetail((await res.json()) as FinOpsWorkDetailDto);
    } catch (e) {
      setDetail(null);
      setError(e instanceof Error ? e.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, [workId, selection]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const requestsDisplay =
    detail?.kpis.providerRequests.kind === "known"
      ? formatIntegerFr(detail.kpis.providerRequests.value)
      : "—";
  const segmentsDisplay =
    detail?.kpis.segmentCount.kind === "known"
      ? formatIntegerFr(detail.kpis.segmentCount.value)
      : "—";

  const timelineChrono = detail
    ? [...detail.timeline].sort(
        (a, b) => new Date(a.at).getTime() - new Date(b.at).getTime(),
      )
    : [];

  function formatTimelineAt(iso: string): string {
    return new Date(iso).toLocaleString("fr-FR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="finops-1306-page" data-testid="finops-work-detail-page">
      <div className="finops-1306">
        <header className="finops-1306-header">
          <p className="finops-1306-eyebrow">PARAMÈTRES / OBSERVABILITÉ</p>
          <h1 className="finops-1306-title">Consommation et coûts</h1>
          <p className="finops-1306-lead">
            Inspection d&apos;un travail cognitif
            {detail?.projectName ? ` · ${detail.projectName}` : ""}
          </p>
        </header>

        <p className="finops-1306-banner" data-testid="finops-detail-disclaimer">
          Les consommations non observées restent inconnues — jamais présentées comme nulles.
        </p>

        <Link
          href={`/settings/consumption${selection ? `?${selection}` : ""}`}
          className="finops-1306-back"
          data-testid="finops-back"
        >
          ← Retour aux travaux
        </Link>

        {loading ? (
          <p className="finops-1306-state" data-testid="finops-detail-loading">
            Chargement…
          </p>
        ) : null}
        {error ? (
          <p className="finops-1306-state" role="alert">
            {error}
          </p>
        ) : null}

        {detail ? (
          <>
            <h2 className="text-lg font-semibold m-0" data-testid="finops-work-title">
              {detail.title} · {detail.statusLabel}
            </h2>
            {detail.selectionLimits && detail.selectionLimits.length > 0 ? (
              <p className="finops-1306-kpi-sub" data-testid="finops-detail-selection">
                {detail.selectionLimits.join(" · ")}
              </p>
            ) : null}

            <div className="finops-1306-kpis" data-testid="finops-detail-kpis">
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Estimation Studio</p>
                <p className="finops-1306-kpi-value">
                  {formatMeasuredUsd(detail.kpis.estimatedCostUsd)}
                </p>
                <p className="finops-1306-kpi-sub">{detail.measures.coverageLabel}</p>
              </article>
              <article className="finops-1306-kpi finops-1306-kpi-tokens">
                <p className="finops-1306-kpi-label">Consommation de tokens</p>
                <div className="finops-1306-token-split">
                  <p>
                    <span>Entrée</span>
                    <strong>{formatMeasuredTokens(detail.measures.inputTokens)}</strong>
                  </p>
                  <p>
                    <span>Sortie</span>
                    <strong>{formatMeasuredTokens(detail.measures.outputTokens)}</strong>
                  </p>
                </div>
                <p className="finops-1306-kpi-sub">
                  Total {formatMeasuredTokens(detail.kpis.totalTokens)}. Cache{" "}
                  {formatMeasuredTokens(detail.measures.cachedInputTokens)}, inclus dans l&apos;entrée.
                </p>
              </article>
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Requêtes</p>
                <p className="finops-1306-kpi-value">{requestsDisplay}</p>
                <p className="finops-1306-kpi-sub">Requêtes fournisseur observées</p>
              </article>
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Segments</p>
                <p className="finops-1306-kpi-value">{segmentsDisplay}</p>
                <p className="finops-1306-kpi-sub">
                  Durée des générations{" "}
                  {detail.measures.generationDurationMs.kind === "known"
                    ? `${formatIntegerFr(Math.round(detail.measures.generationDurationMs.value / 1000))} s`
                    : "non observée"}
                  {detail.measures.unattributedObservations > 0
                    ? ` · Observations non attribuées : ${formatIntegerFr(detail.measures.unattributedObservations)}`
                    : ""}
                </p>
              </article>
            </div>

            <section className="finops-1306-panel" data-testid="finops-timeline">
              <h2>Chronologie des observations</h2>
              {timelineChrono.length === 0 ? (
                <p className="finops-1306-state">Aucune observation datée pour ce travail.</p>
              ) : (
                <FinOpsTimeline events={timelineChrono} formatAt={formatTimelineAt} />
              )}
            </section>
          </>
        ) : null}
      </div>
    </div>
  );
}

function FinOpsTimeline(props: {
  events: FinOpsTimelineEvent[];
  formatAt: (iso: string) => string;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const groups = groupFinOpsTimeline(props.events);
  return (
    <div className="finops-1306-timeline">
      {groups.map((group) => {
        const first = group.events[0]!;
        const operation = new Set(group.events.map((event) => event.operation ?? "")).size === 1
          ? finOpsOperationLabel(first.operation)
          : "Plusieurs opérations";
        const summary = summarizeFinOpsTimelineGroup(group.events);
        const resources = summary.resources.length > 1
          ? "Ressources multiples"
          : finOpsResourceLabel(summary.resources[0]);
        const efforts = [...new Set(group.events.map((event) => event.effort).filter((value): value is string => Boolean(value)))];
        const effort = efforts.length > 1 ? "Efforts multiples" : efforts[0] ?? null;
        const resourceEffort = [resources, effort].filter(Boolean).join(" · ");
        const expanded = open[group.key] === true;
        const requests =
          summary.requests.kind === "known" || summary.requests.kind === "partial"
            ? formatIntegerFr(summary.requests.value)
            : summary.requests.kind === "unknown"
              ? "Inconnu"
              : "—";
        const segment = first.segmentIndex != null && first.segmentIndex >= 0
          ? `Segment ${String(first.segmentIndex + 1).padStart(2, "0")}`
          : null;
        return (
          <div key={group.key} className="finops-1306-timeline-group" data-testid={`finops-timeline-${group.key}`}>
            <button
              type="button"
              className="finops-1306-timeline-row"
              aria-expanded={expanded}
              onClick={() => setOpen((current) => ({ ...current, [group.key]: !current[group.key] }))}
            >
              <span aria-hidden>{expanded ? "▾" : "▸"}</span>
              <span className="finops-1306-timeline-at">{props.formatAt(first.at)}</span>
              <span className="finops-1306-timeline-op">{operation}</span>
              <span>{resourceEffort}</span>
              <span>{formatMeasuredTokens(summary.totalTokens)}</span>
              <span>{formatMeasuredUsd(summary.cost)}</span>
            </button>
            {expanded ? (
              <div className="finops-1306-timeline-detail">
                <div className="finops-1306-token-split">
                  <p><span>Estimation</span><strong>{formatMeasuredUsd(summary.cost)}</strong></p>
                  <p><span>Couverture</span><strong>{mapCostCoverageLabel(summary.cost.kind === "partial" ? "PARTIAL" : summary.cost.kind === "known" ? "KNOWN" : "UNKNOWN")}</strong></p>
                  <p><span>Requêtes</span><strong>{requests}</strong></p>
                  <p><span>Entrée</span><strong>{formatMeasuredTokens(summary.inputTokens)}</strong></p>
                  <p><span>Sortie</span><strong>{formatMeasuredTokens(summary.outputTokens)}</strong></p>
                  <p><span>Total</span><strong>{formatMeasuredTokens(summary.totalTokens)}</strong></p>
                  <p><span>Cache inclus</span><strong>{formatMeasuredTokens(summary.cachedInputTokens)}</strong></p>
                  {segment ? <p><span>Segment</span><strong>{segment}</strong></p> : null}
                </div>
                <table className="finops-1306-obs-table">
                  <thead>
                    <tr>
                      <th>Observation</th>
                      <th>Entrée</th>
                      <th>Sortie</th>
                      <th>Estimation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.events.map((event, index) => (
                      <tr key={event.id}>
                        <td>
                          {String(index + 1).padStart(2, "0")}
                          {event.accountingRole === "DETAIL" ? " · non additif" : ""}
                          {new Set(group.events.map((item) => item.operation)).size > 1
                            ? ` · ${finOpsOperationLabel(event.operation)}`
                            : ""}
                        </td>
                        <td>{event.inputTokens ?? "—"}</td>
                        <td>{event.outputTokens ?? "—"}</td>
                        <td>
                          {event.accountingRole === "DETAIL" || event.estimatedCostUsd == null
                            ? "—"
                            : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!group.correlated ? <p>Corrélation de génération non attestée.</p> : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}