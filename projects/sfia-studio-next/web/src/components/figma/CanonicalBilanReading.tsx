"use client";

import { useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";

export const CANONICAL_BILAN_TABS = {
  analyse: "Analyse Nora",
  livrables: "Livrables & vérifications",
  sources: "Sources & preuves",
} as const;

export type CanonicalBilanTab = keyof typeof CANONICAL_BILAN_TABS;

type FactList = { state: "listed" | "empty" | "unknown" | "not_applicable"; items: string[] };

export type CanonicalBilanReadingData = {
  found: boolean;
  restricted: boolean;
  reason?: string | null;
  identity: {
    attemptId: string;
    interventionTitle?: string | null;
    contractTitle?: string | null;
    contractKey?: string | null;
    contractVersion?: number | null;
    status?: string | null;
  };
  analysis?: {
    synthesis: string;
    analysis: string;
    gaps: string;
    impact: string;
    recommendation: string;
    complements: Array<{ id: string; at: string; title: string; content: string }>;
    rectificationCount: number;
  } | null;
  deliverables: {
    filesCreated: FactList;
    filesModified: FactList;
    filesDeleted: FactList;
    filesMoved: FactList;
    testsDeclared: FactList;
    testsCaptured: FactList;
    facts: Array<{ reference: string; source: string; observation: string; proofLevel: string; limit: string | null }>;
  };
  sources: {
    sdkAvailable: boolean;
    handoffDetained: boolean;
    handoffConsulted: boolean;
    consulted: Array<{ ref: string; coverage: string; versionOrSha?: string | null }> | null;
    declaredByNora: Array<{ label: string; origin: string }> | null;
    provenanceLimit: string | null;
  };
};

function listCaption(list: FactList | undefined, emptyLabel: string): string {
  if (!list || list.state === "unknown") return "Non établi";
  if (list.state === "not_applicable") return "Non applicable";
  if (list.state === "empty" || list.items.length === 0) return emptyLabel;
  return list.items.join(", ");
}

export function CanonicalBilanReading(props: {
  reading: CanonicalBilanReadingData;
  onDiscuss?: () => void;
  onOpenContract?: () => void;
}) {
  const [tab, setTab] = useState<CanonicalBilanTab>("analyse");
  const reading = props.reading;
  const analysis = reading.restricted ? null : reading.analysis;
  return (
    <div className="fig-realization-bilan" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
      <header className="fig-bilan-head">
        <p className="fig-cv-kicker">
          {[reading.identity.interventionTitle, reading.identity.contractKey && reading.identity.contractVersion != null ? `${reading.identity.contractKey} · version ${reading.identity.contractVersion}` : reading.identity.contractKey, reading.identity.status].filter(Boolean).join("  /  ")}
        </p>
        <h2 className="fig-bilan-title">{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
        <div className="fig-bilan-nora-actions">
          {props.onOpenContract ? (
            <button type="button" className="fig-cv-link" data-testid="canonical-open-contract" onClick={props.onOpenContract}>Voir le contrat</button>
          ) : null}
          {props.onDiscuss ? (
            <button type="button" className="fig-cv-link" data-testid="canonical-discuss" onClick={props.onDiscuss}>En discuter avec Nora</button>
          ) : null}
        </div>
      </header>
      <nav className="fig-bilan-tabs" data-testid="canonical-bilan-tabs">
        {(Object.keys(CANONICAL_BILAN_TABS) as CanonicalBilanTab[]).map((key) => (
          <button key={key} type="button" className={tab === key ? "fig-bilan-tab is-active" : "fig-bilan-tab"} data-testid={`canonical-tab-${key}`} onClick={() => setTab(key)}>
            {CANONICAL_BILAN_TABS[key]}
          </button>
        ))}
      </nav>
      {tab === "analyse" ? (
        <div data-testid="canonical-analyse">
          {!reading.found ? <p data-testid="canonical-absent">Aucun bilan enregistré pour cette réalisation.</p> : null}
          {reading.found && reading.restricted ? <p data-testid="canonical-restricted">Le bilan est enregistré. Son texte reste inaccessible.</p> : null}
          {analysis ? (
            <>
              <p className="fig-bilan-nora-body" data-testid="canonical-synthesis">{analysis.synthesis}</p>
              <hr />
              <section data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
              <hr />
              <section data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
              <hr />
              <section data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
              <hr />
              <section data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
              {analysis.complements.length > 0 ? (
                <section data-testid="canonical-complements">
                  <h3>Compléments au bilan</h3>
                  {analysis.complements.map((item) => (
                    <article key={item.id}>
                      <p>{item.at}</p>
                      <h4>{item.title}</h4>
                      <SafeMarkdown content={item.content} />
                    </article>
                  ))}
                </section>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}
      {tab === "livrables" ? (
        <div data-testid="canonical-livrables">
          <p>Créés : {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé établi")}</p>
          <p>Modifiés : {listCaption(reading.deliverables.filesModified, "Aucun fichier modifié établi")}</p>
          <p>Supprimés : {listCaption(reading.deliverables.filesDeleted, "Aucun fichier supprimé établi")}</p>
          <p>Déplacés : {listCaption(reading.deliverables.filesMoved, "Aucun déplacement établi")}</p>
          <p>Tests déclarés : {listCaption(reading.deliverables.testsDeclared, "Aucun test déclaré")}</p>
          <p>Tests capturés : {listCaption(reading.deliverables.testsCaptured, "Aucun test capturé")}</p>
          <ul>
            {reading.deliverables.facts.map((fact) => (
              <li key={`${fact.reference}-${fact.observation}`}>{fact.reference} · {fact.observation} · {fact.proofLevel}{fact.limit ? ` · ${fact.limit}` : ""}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {tab === "sources" ? (
        <div data-testid="canonical-sources">
          <p>Rapport SDK : {reading.sources.sdkAvailable ? "disponible" : "non établi"}</p>
          <p>Review Handoff : {reading.sources.handoffDetained ? "détenu" : "non détenu"}{reading.sources.handoffConsulted ? " · consulté" : " · non consulté"}</p>
          <p>{reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? "La provenance consultée de ce bilan n'est pas établie." : "Provenance enregistrée."}</p>
          {(reading.sources.declaredByNora ?? []).map((item) => (
            <p key={item.label}>Déclaration : {item.label} · {item.origin}</p>
          ))}
          {reading.restricted ? null : (reading.sources.consulted ?? []).map((item) => (
            <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>Consulté · {item.coverage}{item.versionOrSha ? ` · ${item.versionOrSha}` : ""}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
