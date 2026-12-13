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
    workSha?: string | null;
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

export function openedPieceStillCurrent(input: {
  pieceAttemptId: string;
  selectedAttemptId: string | null;
  requestSeq: number;
  currentSeq: number;
}): boolean {
  return input.requestSeq === input.currentSeq && input.selectedAttemptId === input.pieceAttemptId;
}

export function bilanReadMatchesSelection(input: {
  requestAttemptId: string;
  selectedAttemptId: string | null;
  requestSeq: number;
  currentSeq: number;
}): boolean {
  return input.requestSeq === input.currentSeq && input.selectedAttemptId === input.requestAttemptId;
}

export function CanonicalBilanReading(props: {
  reading: CanonicalBilanReadingData;
  onDiscuss?: () => void;
  onOpenContract?: () => void;
  onOpenPiece?: (piece: "sdk" | "handoff") => void;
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
              <div className="fig-canonical-summary" data-testid="canonical-synthesis">
                <p className="fig-cv-kicker">Synthèse du bilan</p>
                <SafeMarkdown content={analysis.synthesis} />
              </div>
              <section className="fig-canonical-section" data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
              <section className="fig-canonical-section" data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
              <section className="fig-canonical-section" data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
              <section className="fig-canonical-section" data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
              {analysis.complements.length > 0 ? (
                <section className="fig-canonical-section" data-testid="canonical-complements">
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
          <h3>Inventaire des livrables</h3>
          <p data-testid="canonical-files-created">Créés : {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé établi")}</p>
          <p>Modifiés : {listCaption(reading.deliverables.filesModified, "Aucun fichier modifié établi")}</p>
          <table className="fig-canonical-table">
            <thead><tr><th>Référence</th><th>Observation</th><th>Origine</th><th>Limite</th></tr></thead>
            <tbody>
              {reading.deliverables.facts.filter((fact) => fact.source === "manifest" || fact.source === "git").map((fact) => (
                <tr key={`${fact.reference}-${fact.observation}`}><td>{fact.reference}</td><td>{fact.observation}</td><td>{fact.proofLevel}</td><td>{fact.limit ?? ""}</td></tr>
              ))}
            </tbody>
          </table>
          <h3>Tests et vérifications</h3>
          <p data-testid="canonical-tests-declared">Déclarés : {listCaption(reading.deliverables.testsDeclared, "Aucun test déclaré")}</p>
          <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Aucun test capturé")}</p>
          <p>Un test déclaré n est pas un test exécuté.</p>
          <h3>Publication Git</h3>
          <p>{reading.identity.workSha ? `Commit ${reading.identity.workSha}` : "Commit non établi"}</p>
        </div>
      ) : null}
      {tab === "sources" ? (
        <div data-testid="canonical-sources">
          {reading.found ? (
            <>
              <h3>Restitutions et pièces</h3>
              <div className="fig-canonical-source"><strong>Contrat</strong><span>{reading.identity.contractKey ? `${reading.identity.contractKey} · version ${reading.identity.contractVersion ?? "?"}` : "Non établi"}</span>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
              <div className="fig-canonical-source"><strong>Rapport SDK</strong><span>{reading.sources.sdkAvailable ? "Disponible" : "Non établi"}</span>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
              <div className="fig-canonical-source" data-testid="canonical-handoff"><strong>Review Handoff</strong><span>{reading.sources.handoffDetained ? "Détenu" : "Non détenu"} · {reading.sources.handoffConsulted ? "consulté" : "non consulté"}</span>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
              <h3>Sources complémentaires</h3>
              {reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? <p>La provenance consultée de ce bilan n est pas établie.</p> : null}
              {(reading.sources.declaredByNora ?? []).map((item) => (
                <p key={item.label}>Déclaration · {item.label} · {item.origin}</p>
              ))}
              {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : (reading.sources.consulted ?? []).map((item) => (
                <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>{item.ref} · {item.coverage}{item.versionOrSha ? ` · ${item.versionOrSha}` : ""}</p>
              ))}
            </>
          ) : <p>Aucune provenance de bilan : aucun bilan n est enregistré.</p>}
        </div>
      ) : null}
    </div>
  );
}
