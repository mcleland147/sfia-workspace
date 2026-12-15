"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { FinOpsWorkDetailDto } from "@/domains/finops/usage-read-service";
import {
  finOpsOperationLabel,
  finOpsShortModelLabel,
  formatIntegerFr,
  formatMeasuredTokens,
  formatMeasuredUsd,
  mapCostCoverageLabel,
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
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Tokens cumulés</p>
                <p className="finops-1306-kpi-value">
                  {formatMeasuredTokens(detail.kpis.totalTokens)}
                </p>
                <p className="finops-1306-kpi-sub">
                  Entrée {formatMeasuredTokens(detail.measures.inputTokens)} · sortie{" "}
                  {formatMeasuredTokens(detail.measures.outputTokens)} · entrée maximale observée{" "}
                  {formatMeasuredTokens(detail.measures.maxRequestInputTokens)}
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

            <section className="finops-1306-panel" data-testid="finops-segments">
              <h2>Allocation des ressources par segment</h2>
              {detail.segments.length === 0 ? (
                <p className="finops-1306-state">Aucun segment observé pour ce travail.</p>
              ) : (
                <div className="finops-1306-segments">
                  {detail.segments.map((s) => (
                    <div
                      key={s.segmentIndex}
                      className="finops-1306-segment-row"
                      data-testid={`finops-segment-${s.segmentIndex}`}
                    >
                      <span>
                        {s.segmentIndex < 0
                          ? "—"
                          : String(s.segmentIndex + 1).padStart(2, "0")}
                      </span>
                      <span>{s.label}</span>
                      <span>
                        {finOpsShortModelLabel(s.model) ?? "—"}
                        {s.effort ? ` · ${s.effort}` : ""}
                      </span>
                      <span>{formatMeasuredTokens(s.tokens)}</span>
                      <span>{formatMeasuredUsd(s.estimatedCostUsd)}</span>
                    </div>
                  ))}
                </div>
              )}
              {detail.tariffVersion ? (
                <p className="finops-1306-kpi-sub mt-3">
                  Tarif de référence : {detail.tariffVersion}
                </p>
              ) : null}
            </section>

            <section className="finops-1306-panel" data-testid="finops-timeline">
              <h2>Chronologie des observations</h2>
              {timelineChrono.length === 0 ? (
                <p className="finops-1306-state">Aucune observation datée pour ce travail.</p>
              ) : (
                <div className="finops-1306-timeline">
                  {timelineChrono.map((ev) => (
                    <div
                      key={ev.id}
                      className="finops-1306-timeline-row"
                      data-testid={`finops-timeline-${ev.id}`}
                    >
                      <span className="finops-1306-timeline-at">{formatTimelineAt(ev.at)}</span>
                      <span className="finops-1306-timeline-op">
                        {finOpsOperationLabel(ev.operation)}
                      </span>
                      <span>{finOpsShortModelLabel(ev.model) ?? "—"}</span>
                      <span className="finops-1306-timeline-coverage">
                        {mapCostCoverageLabel(ev.costCoverage)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        ) : null}
      </div>
    </div>
  );
}