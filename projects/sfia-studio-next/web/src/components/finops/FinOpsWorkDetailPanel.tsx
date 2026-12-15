"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { FinOpsWorkDetailDto } from "@/domains/finops/usage-read-service";
import type { FinOpsTimelineEvent, MeasuredValue } from "@/domains/finops/usage-projection";
import {
  finOpsOperationLabel,
  finOpsResourceLabel,
  formatIntegerFr,
  formatMeasuredUsd,
  groupFinOpsTimeline,
  summarizeFinOpsTimelineGroup,
} from "@/domains/finops/usage-projection";
import {
  estimationCoverageLine,
  presentResourceEffort,
} from "./finops-detail-presentation";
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

            <div className="finops-1306-kpis finops-detail-kpis" data-testid="finops-detail-kpis">
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Estimation Studio</p>
                <p className="finops-1306-kpi-value">
                  {formatMeasuredUsd(detail.kpis.estimatedCostUsd)}
                </p>
                <p className="finops-1306-kpi-sub">{detail.measures.coverageLabel}</p>
              </article>
              <article className="finops-1306-kpi finops-detail-kpi-tokens">
                <p className="finops-1306-kpi-label">Consommation de tokens</p>
                <TokenMeasures
                  input={detail.measures.inputTokens}
                  output={detail.measures.outputTokens}
                  total={detail.kpis.totalTokens}
                  cache={detail.measures.cachedInputTokens}
                />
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

            <section className="finops-1306-panel finops-detail-timeline-panel" data-testid="finops-timeline">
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

function inspectionTokens(metric: MeasuredValue<number>): string {
  if (metric.kind === "known" || metric.kind === "partial") return formatIntegerFr(metric.value);
  return "—";
}

function cacheCaption(metric: MeasuredValue<number>): string {
  if (metric.kind !== "known" && metric.kind !== "partial") return "Cache non mesuré.";
  const word = metric.value === 1 ? "token inclus" : "tokens inclus";
  return `Cache : ${formatIntegerFr(metric.value)} ${word} dans l'entrée.`;
}

function TokenMeasures(props: {
  input: MeasuredValue<number>;
  output: MeasuredValue<number>;
  total: MeasuredValue<number>;
  cache: MeasuredValue<number>;
  showBar?: boolean;
}) {
  const inputValue = props.input.kind === "known" || props.input.kind === "partial" ? props.input.value : null;
  const outputValue = props.output.kind === "known" || props.output.kind === "partial" ? props.output.value : null;
  const sum = inputValue != null && outputValue != null ? inputValue + outputValue : 0;
  const inputShare = sum > 0 && inputValue != null ? (inputValue / sum) * 100 : 0;
  return (
    <>
      <div className="finops-detail-token-metrics">
        <p><span>Entrée</span><strong>{inspectionTokens(props.input)}</strong></p>
        <p><span>Sortie</span><strong>{inspectionTokens(props.output)}</strong></p>
        <p><span>Total</span><strong>{inspectionTokens(props.total)}</strong></p>
      </div>
      {props.showBar && sum > 0 ? (
        <div className="finops-detail-token-bar" aria-hidden="true">
          <span style={{ width: `${inputShare}%` }} />
          <span style={{ width: `${100 - inputShare}%` }} />
        </div>
      ) : null}
      <p className="finops-1306-kpi-sub">{cacheCaption(props.cache)}</p>
    </>
  );
}

function FinOpsTimeline(props: {
  events: FinOpsTimelineEvent[];
  formatAt: (iso: string) => string;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const groups = groupFinOpsTimeline(props.events);
  return (
    <div className="finops-detail-timeline">
      <div className="finops-detail-timeline-head" aria-hidden="true">
        <span />
        <span>Date</span>
        <span>Activité</span>
        <span>Ressource</span>
        <span>Tokens</span>
        <span>Estimation</span>
      </div>
      {groups.map((group) => {
        const first = group.events[0]!;
        const operations = new Set(group.events.map((event) => event.operation ?? ""));
        const operation = operations.size === 1
          ? finOpsOperationLabel(first.operation)
          : "Plusieurs opérations";
        const summary = summarizeFinOpsTimelineGroup(group.events);
        const resourceEffort = presentResourceEffort(
          summary.resources.map((resource) => finOpsResourceLabel(resource)),
          group.events.map((event) => event.effort),
        );
        const expanded = open[group.key] === true;
        const requests =
          summary.requests.kind === "known" || summary.requests.kind === "partial"
            ? formatIntegerFr(summary.requests.value)
            : "—";
        const segments = [...new Set(group.events.map((event) => event.segmentIndex))].filter(
          (index): index is number => index != null && index >= 0,
        );
        const segment = segments.length === 1
          ? `Segment ${String(segments[0]! + 1).padStart(2, "0")}`
          : segments.length > 1
            ? "Plusieurs segments"
            : null;
        return (
          <div key={group.key} className="finops-detail-timeline-group" data-testid={`finops-timeline-${group.key}`}>
            <button
              type="button"
              className="finops-detail-timeline-row"
              aria-expanded={expanded}
              onClick={() => setOpen((current) => ({ ...current, [group.key]: !current[group.key] }))}
            >
              <span className="finops-detail-chevron" aria-hidden="true" />
              <span className="finops-detail-timeline-at">{props.formatAt(first.at)}</span>
              <span className="finops-detail-timeline-op">{operation}</span>
              <span className="finops-detail-timeline-resource">{resourceEffort}</span>
              <span className="finops-detail-timeline-num">{inspectionTokens(summary.totalTokens)}</span>
              <span className="finops-detail-timeline-num">{formatMeasuredUsd(summary.cost)}</span>
            </button>
            {expanded ? (
              <div className="finops-detail-inspect">
                <div className="finops-detail-inspect-top">
                  <article className="finops-detail-mini">
                    <p className="finops-1306-kpi-label">Estimation Studio</p>
                    <p className="finops-detail-mini-value">{formatMeasuredUsd(summary.cost)}</p>
                    <p className="finops-1306-kpi-sub">{estimationCoverageLine(summary.cost.kind)}</p>
                  </article>
                  <article className="finops-detail-mini">
                    <p className="finops-1306-kpi-label">Requêtes fournisseur</p>
                    <p className="finops-detail-mini-value">{requests}</p>
                  </article>
                </div>
                <article className="finops-detail-mini">
                  <p className="finops-1306-kpi-label">Consommation de tokens</p>
                  <TokenMeasures
                    input={summary.inputTokens}
                    output={summary.outputTokens}
                    total={summary.totalTokens}
                    cache={summary.cachedInputTokens}
                    showBar
                  />
                </article>
                {segment ? <p className="finops-detail-segment">{segment}</p> : null}
                <section className="finops-detail-observations">
                  <h3>Observations individuelles</h3>
                  <table className="finops-detail-obs">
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
                            {operations.size > 1 ? ` · ${finOpsOperationLabel(event.operation)}` : ""}
                          </td>
                          <td>{event.inputTokens == null ? "—" : formatIntegerFr(event.inputTokens)}</td>
                          <td>{event.outputTokens == null ? "—" : formatIntegerFr(event.outputTokens)}</td>
                          <td>
                            {event.accountingRole === "DETAIL" || event.estimatedCostUsd == null
                              ? "—"
                              : formatMeasuredUsd({ kind: "known", value: event.estimatedCostUsd })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
                {!group.correlated ? <p className="finops-detail-limit">Corrélation de génération non attestée.</p> : null}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}