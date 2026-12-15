"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FinOpsSummaryDto, FinOpsWorkListItem } from "@/domains/finops/usage-read-service";
import {
  FINOPS_PERIOD_OPTIONS,
  finOpsDailyChartScaleMax,
  finOpsDailyChartYTicks,
  finOpsDailyXAxisLabels,
  finOpsResourceLabel,
  formatIntegerFr,
  formatMeasuredTokens,
  formatMeasuredUsd,
  formatModelBreakdownCost,
  formatTokenCountFr,
  formatUsdAxisFr,
} from "@/domains/finops/usage-projection";
import "./finops-consumption.css";

type FilterOptions = {
  projects: Array<{ id: string; name: string }>;
  models: string[];
};

type SummaryResponse = {
  summary: FinOpsSummaryDto;
  filterOptions: FilterOptions;
};

function kpiSubCost(metric: FinOpsSummaryDto["kpis"]["estimatedCostUsd"]): string {
  if (metric.kind === "unknown") return "Estimation indisponible";
  if (metric.kind === "partial") return "Estimation partielle des consommations observées";
  if (metric.kind === "known" && metric.value === 0) return "Coût estimé nul";
  return "Estimation des consommations observées";
}

function kpiSubTokens(metric: FinOpsSummaryDto["kpis"]["totalTokens"]): string {
  if (metric.kind === "partial" || metric.kind === "unknown") {
    return "Total recensé. Certaines mesures restent indisponibles.";
  }
  return "Entrée et sortie. Le cache est inclus dans l'entrée.";
}

function kpiSubCompleted(
  completed: FinOpsSummaryDto["kpis"]["completedWorks"],
  costPer: FinOpsSummaryDto["kpis"]["costPerCompletedWorkUsd"],
): string {
  if (completed.kind === "partial") return completed.note ?? "Décompte partiel";
  if (completed.kind === "unknown") return completed.reason ?? "Travaux non établis";
  if (costPer.kind === "partial") {
    return `Coût global / travail abouti : ${formatMeasuredUsd(costPer)} · estimation partielle`;
  }
  if (costPer.kind === "known") {
    return `Coût global / travail abouti : ${formatMeasuredUsd(costPer)}`;
  }
  if (costPer.kind === "unknown") return costPer.reason ?? "Ratio indisponible";
  return "Travaux aboutis observés";
}

function completenessHeadline(kpis: FinOpsSummaryDto["kpis"]): string {
  const est = kpis.estimationCompletenessPercent;
  if (kpis.totalRequests <= 0) return "Inconnue";
  if (est.kind === "known" && est.value === 100) return "Complète";
  if (est.kind === "unknown" || est.kind === "empty") return "Inconnue";
  return "Partielle";
}

function kpiSubCoverage(kpis: FinOpsSummaryDto["kpis"]): string {
  if (kpis.totalRequests <= 0) return "Requêtes non recensées";
  const known = kpis.estimationCompletenessPercent.kind === "known" || kpis.estimationCompletenessPercent.kind === "partial"
    ? Math.round((kpis.estimationCompletenessPercent.value / 100) * kpis.totalRequests)
    : 0;
  return `${formatIntegerFr(kpis.measuredRequests)} / ${formatIntegerFr(kpis.totalRequests)} requêtes avec estimation connue ou partielle. ${formatIntegerFr(known)} / ${formatIntegerFr(kpis.totalRequests)} entièrement connues. Recensement non exhaustif.`;
}

function cellTokens(metric: FinOpsWorkListItem["tokens"]): string {
  if (metric.kind === "known" || metric.kind === "partial") {
    return formatIntegerFr(metric.value);
  }
  return "—";
}

export function FinOpsConsumptionPanel() {
  const [period, setPeriod] = useState("30");
  const [projectId, setProjectId] = useState("");
  const [model, setModel] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [worksError, setWorksError] = useState<string | null>(null);
  const [summary, setSummary] = useState<FinOpsSummaryDto | null>(null);
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
  const [works, setWorks] = useState<FinOpsWorkListItem[]>([]);
  const [chartMetric, setChartMetric] = useState<"cost" | "tokens" | "works">("cost");
  const requestSeq = useRef(0);

  const query = useMemo(() => {
    const p = new URLSearchParams();
    p.set("period", period);
    if (projectId) p.set("projectId", projectId);
    if (model) p.set("model", model);
    return p.toString();
  }, [period, projectId, model]);

  const refresh = useCallback(async () => {
    const seq = ++requestSeq.current;
    setLoading(true);
    setError(null);
    setWorksError(null);
    try {
      const [sumRes, worksRes] = await Promise.all([
        fetch(`/api/finops/summary?${query}`),
        fetch(`/api/finops/works?${query}`),
      ]);
      if (seq !== requestSeq.current) return;
      if (!sumRes.ok) {
        const j = await sumRes.json().catch(() => ({}));
        throw new Error(j.message ?? "Chargement impossible");
      }
      const sumBody = (await sumRes.json()) as SummaryResponse;
      if (seq !== requestSeq.current) return;
      setSummary(sumBody.summary);
      setFilterOptions(sumBody.filterOptions);

      if (worksRes.ok) {
        const w = (await worksRes.json()) as { items: FinOpsWorkListItem[] };
        if (seq !== requestSeq.current) return;
        setWorks(w.items ?? []);
        setWorksError(null);
      } else {
        setWorks([]);
        setWorksError("La liste des travaux n’a pas pu être chargée.");
      }
    } catch (e) {
      if (seq !== requestSeq.current) return;
      setError(e instanceof Error ? e.message : "Erreur de chargement");
      setSummary(null);
      setWorks([]);
      setWorksError(null);
    } finally {
      if (seq === requestSeq.current) setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const chartValues = summary
    ? chartMetric === "tokens"
      ? summary.dailyTokens.map((day) => day.tokens)
      : chartMetric === "works"
        ? summary.dailyWorks.map((day) => (day.hasData ? day.works : null))
        : summary.dailyCosts.map((day) => day.costUsd)
    : [];
  const dailyScaleMax = finOpsDailyChartScaleMax(chartValues);
  const dailyYTicks = finOpsDailyChartYTicks(dailyScaleMax);
  const dailyChartTop = dailyYTicks[0] ?? dailyScaleMax;
  const dailyXLabels = finOpsDailyXAxisLabels(summary?.periodDays ?? Number(period));
  const maxModel =
    summary?.modelBreakdown.reduce((max, row) => Math.max(max, row.costUsd ?? 0), 0) ?? 0;

  const completedMetric = summary?.kpis.completedWorks;
  const completedDisplay =
    completedMetric &&
    (completedMetric.kind === "known" || completedMetric.kind === "partial")
      ? formatIntegerFr(completedMetric.value)
      : "—";

  return (
    <div className="finops-1306-page" data-testid="finops-consumption-page">
      <div className="finops-1306">
        <header className="finops-1306-header">
          <p className="finops-1306-eyebrow">PARAMÈTRES / OBSERVABILITÉ</p>
          <h1 className="finops-1306-title">Consommation et coûts</h1>
          <p className="finops-1306-lead">
            Comprenez les ressources mobilisées par Nora et l&apos;origine des dépenses.
          </p>
        </header>

        <p className="finops-1306-banner" data-testid="finops-disclaimer">
          Données observées Studio — estimations tarifaires locales, non rapprochées d&apos;une
          facture fournisseur.
        </p>

        <div className="finops-1306-filters" data-testid="finops-filters">
          <select
            className="finops-1306-select"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            aria-label="Période"
            data-testid="finops-filter-period"
          >
            {FINOPS_PERIOD_OPTIONS.map((d) => (
              <option key={d} value={String(d)}>
                {d === 7 ? "7 derniers jours" : d === 90 ? "90 derniers jours" : "30 derniers jours"}
              </option>
            ))}
          </select>
          <select
            className="finops-1306-select"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            aria-label="Projet"
            data-testid="finops-filter-project"
          >
            <option value="">Tous les projets</option>
            {(filterOptions?.projects ?? []).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <select
            className="finops-1306-select"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            aria-label="Modèle"
            data-testid="finops-filter-model"
          >
            <option value="">Tous les modèles</option>
            {(filterOptions?.models ?? []).map((m) => (
              <option key={m} value={m}>
                {finOpsResourceLabel(m)}
              </option>
            ))}
          </select>
          <span className="finops-1306-filter-label">Tous les usages Studio</span>
        </div>

        {loading ? (
          <p className="finops-1306-state" data-testid="finops-loading">
            Chargement…
          </p>
        ) : null}

        {error ? (
          <p className="finops-1306-state" role="alert" data-testid="finops-error">
            {error}{" "}
            <button type="button" className="finops-1306-link" onClick={() => void refresh()}>
              Réessayer
            </button>
          </p>
        ) : null}

        {!loading && !error && worksError ? (
          <p className="finops-1306-state" role="alert" data-testid="finops-works-error">
            {worksError}{" "}
            <button type="button" className="finops-1306-link" onClick={() => void refresh()}>
              Réessayer
            </button>
          </p>
        ) : null}

        {!loading && !error && summary && !summary.hasObservations ? (
          <div className="finops-1306-empty" data-testid="finops-empty">
            <h2>Aucune consommation disponible</h2>
            <p>Aucune mesure n&apos;est disponible pour la période et les filtres sélectionnés.</p>
            <p className="finops-1306-empty-note">
              Un usage non observé n&apos;est pas une consommation nulle. Les données apparaîtront
              lorsque les requêtes seront mesurées.
            </p>
          </div>
        ) : null}

        {!loading && !error && summary?.hasObservations ? (
          <>
            <div className="finops-1306-kpis" data-testid="finops-kpis">
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Estimation Studio</p>
                <p className="finops-1306-kpi-value">
                  {formatMeasuredUsd(summary.kpis.estimatedCostUsd)}
                </p>
                <p className="finops-1306-kpi-sub">{kpiSubCost(summary.kpis.estimatedCostUsd)}</p>
              </article>
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Tokens consommés</p>
                <p className="finops-1306-kpi-value">
                  {formatMeasuredTokens(summary.kpis.totalTokens)}
                </p>
                <p className="finops-1306-kpi-sub">{kpiSubTokens(summary.kpis.totalTokens)}</p>
              </article>
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Travaux aboutis</p>
                <p className="finops-1306-kpi-value">{completedDisplay}</p>
                <p className="finops-1306-kpi-sub">
                  {kpiSubCompleted(
                    summary.kpis.completedWorks,
                    summary.kpis.costPerCompletedWorkUsd,
                  )}
                </p>
              </article>
              <article className="finops-1306-kpi">
                <p className="finops-1306-kpi-label">Complétude des estimations</p>
                <p className="finops-1306-kpi-value">{completenessHeadline(summary.kpis)}</p>
                <p className="finops-1306-kpi-sub">{kpiSubCoverage(summary.kpis)}</p>
              </article>
            </div>

            <div className="finops-1306-charts">
              <section className="finops-1306-panel finops-1306-daily-panel">
                <div className="finops-1306-panel-head">
                  <h2>Évolution de l&apos;activité</h2>
                  <span className="finops-1306-chart-meta">{summary.periodDays} jours</span>
                </div>
                <div className="finops-1306-metric-switch" role="tablist" aria-label="Métrique du graphique">
                  {(
                    [
                      ["cost", "Dépenses estimées"],
                      ["tokens", "Tokens consommés"],
                      ["works", "Travaux cognitifs"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={chartMetric === id}
                      className={chartMetric === id ? "is-selected" : ""}
                      onClick={() => setChartMetric(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="finops-1306-daily-chart" data-testid="finops-daily-chart" data-metric={chartMetric}>
                  <ul className="finops-1306-chart-y" aria-hidden>
                    {dailyYTicks.map((tick) => (
                      <li key={tick}>
                        {chartMetric === "cost"
                          ? formatUsdAxisFr(tick)
                          : chartMetric === "tokens"
                            ? formatTokenCountFr(Math.round(tick))
                            : formatIntegerFr(Math.round(tick))}
                      </li>
                    ))}
                  </ul>
                  <div className="finops-1306-bars">
                    {(chartMetric === "tokens"
                      ? summary.dailyTokens
                      : chartMetric === "works"
                        ? summary.dailyWorks
                        : summary.dailyCosts
                    ).map((day) => {
                      const value =
                        "costUsd" in day ? day.costUsd : "tokens" in day ? day.tokens : day.works;
                      const unknown = chartMetric === "cost" && day.hasData && value == null;
                      const h =
                        value != null && dailyChartTop > 0
                          ? Math.max(value > 0 ? 4 : 2, Math.round((value / dailyChartTop) * 130))
                          : unknown
                            ? 4
                            : 2;
                      const exact =
                        value == null
                          ? unknown
                            ? "coût inconnu"
                            : "aucune mesure"
                          : chartMetric === "cost"
                            ? formatMeasuredUsd({ kind: "known", value })
                            : chartMetric === "tokens"
                              ? formatTokenCountFr(value)
                              : `${formatIntegerFr(value)} travaux`;
                      return (
                        <div
                          key={day.day}
                          className={`finops-1306-bar ${unknown ? "is-unknown" : ""} ${!day.hasData ? "is-empty" : ""}`}
                          style={{ height: `${h}px` }}
                          title={`${day.day} · ${exact}`}
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="finops-1306-daily-x" aria-hidden>
                  <span>{dailyXLabels.start}</span>
                  <span>{dailyXLabels.end}</span>
                </div>
              </section>
              <section className="finops-1306-panel">
                <h2>Répartition par ressource</h2>
                <p className="finops-1306-kpi-sub">USD estimés. Une barre absente n&apos;est pas un coût nul.</p>
                {summary.modelBreakdown.length === 0 ? (
                  <p className="muted text-sm m-0">Aucune ventilation par ressource.</p>
                ) : (
                  summary.modelBreakdown.map((row) => {
                    const label = finOpsResourceLabel(row.model);
                    const width =
                      row.costUsd != null && maxModel > 0
                        ? `${Math.round((row.costUsd / maxModel) * 100)}%`
                        : undefined;
                    return (
                      <div key={row.model} className="finops-1306-model-row">
                        <span>{label}</span>
                        <div className="finops-1306-model-bar">
                          {width ? <span style={{ width }} /> : null}
                        </div>
                        <span>{formatModelBreakdownCost(row)}</span>
                      </div>
                    );
                  })
                )}
              </section>
            </div>

            {worksError ? null : <WorksTable works={works} query={query} />}
          </>
        ) : null}
      </div>
    </div>
  );
}

function WorksTable({ works, query }: { works: FinOpsWorkListItem[]; query: string }) {
  return (
    <div className="finops-1306-table-wrap" data-testid="finops-works-table">
      <h2 className="finops-1306-table-title">Activité récente</h2>
      {works.length === 0 ? (
        <p className="finops-1306-state" data-testid="finops-works-empty">
          Aucun travail cognitif lié sur la période.
        </p>
      ) : (
        <table className="finops-1306-table">
          <thead>
            <tr>
              <th>Travail</th>
              <th>Projet</th>
              <th>Modèles</th>
              <th>Tokens</th>
              <th>Estimation Studio</th>
              <th>Statut</th>
              <th>Détail</th>
            </tr>
          </thead>
          <tbody>
            {works.map((w) => (
              <tr key={w.cognitiveWorkId} data-testid={`finops-work-row-${w.cognitiveWorkId}`}>
                <td title={w.title}><span className="finops-1306-title-clip">{w.title}</span></td>
                <td>{w.projectName ?? "—"}</td>
                <td>{w.modelsLabel}</td>
                <td>{cellTokens(w.tokens)}</td>
                <td>{formatMeasuredUsd(w.estimatedCostUsd)}</td>
                <td>{w.statusLabel}</td>
                <td>
                  <Link
                    className="finops-1306-link"
                    href={`/settings/consumption/travaux/${w.cognitiveWorkId}?${query}`}
                  >
                    Voir le détail
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}