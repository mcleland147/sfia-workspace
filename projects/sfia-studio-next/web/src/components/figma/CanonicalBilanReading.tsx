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
    contractId?: string | null;
    contractKey?: string | null;
    contractVersion?: number | null;
    status?: string | null;
    workSha?: string | null;
    repository?: string | null;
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
    handoffStatus?: string | null;
    handoffDetained: boolean;
    handoffConsulted: boolean;
    consulted: Array<{ ref: string; coverage: string; versionOrSha?: string | null }> | null;
    declaredByNora: Array<{ label: string; origin: string }> | null;
    provenanceLimit: string | null;
  };
};

function handoffCaption(status: string | null | undefined, detained: boolean): string {
  if (!detained) return "Absent";
  if (status === "INCOMPLETE") return "Reçu, incomplet";
  if (status === "RECEIVED") return "Reçu";
  return "Détenu";
}

function consultedLabel(ref: string): string {
  if (ref.includes("read_authorized_contract")) return "Contrat autorisé";
  if (ref.includes("read_sdk_original_report")) return "Rapport original";
  if (ref.includes("read_realization_handoff_report")) return "Review Handoff";
  if (ref.startsWith("d8:read_held_production:")) return `Production ${ref.slice("d8:read_held_production:".length)}`;
  if (ref.startsWith("git-file:")) return "Fichier Git";
  if (ref.startsWith("document:")) return "Document";
  return "Source consultée";
}

function readableAttemptStatus(status: string | null | undefined): string | null {
  if (status === "COMPLETED") return "Terminée";
  if (status === "FAILED") return "Échouée";
  if (status === "CANCELLED") return "Annulée";
  if (status === "PREPARED") return "Préparée";
  if (status === "DISPATCHED") return "En cours";
  return null;
}

function originLabel(origin: string): string {
  if (origin === "cursor_declaration") return "Déclaré par Cursor";
  if (origin === "studio_observation") return "Observé par Studio";
  if (origin === "nora_consultation") return "Consulté par Nora";
  if (origin === "executed_check") return "Vérification exécutée";
  if (origin === "held_proof") return "Preuve détenue";
  if (origin === "not_applicable") return "Non applicable";
  if (origin === "not_established") return "Non établi";
  return origin;
}

function proofLabel(value: string): string {
  if (value === "observed") return "Observé";
  if (value === "held") return "Détenu";
  if (value === "declared") return "Déclaré";
  if (value === "verified") return "Vérifié";
  if (value === "GIT_COMPARISON_BOUNDED") return "Comparaison Git bornée";
  return value;
}

function listCaption(list: FactList | undefined, emptyLabel: string): string {
  if (!list || list.state === "unknown") return "Non établi";
  if (list.state === "not_applicable") return "Non applicable";
  if (list.state === "empty" || list.items.length === 0) return emptyLabel;
  return list.items.join(", ");
}

export function gitFileConsultation(ref: string): { repositoryId: string; path: string; ref: string } | null {
  const match = /^git-file:([^:]+):(.+)@([0-9a-f]{7,64})$/i.exec(ref.trim());
  if (!match?.[1] || !match[2] || !match[3]) return null;
  return { repositoryId: match[1], path: match[2], ref: match[3] };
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
  onAsk?: () => void;
  onOpenContract?: () => void;
  onOpenPiece?: (piece: "sdk" | "handoff") => void;
  onOpenGitFile?: (target: { repositoryId: string; path: string; ref: string }) => void;
  openedOriginal?: string | null;
  onCloseOriginal?: () => void;
}) {
  const [tab, setTab] = useState<CanonicalBilanTab>("analyse");
  const reading = props.reading;
  const analysis = reading.restricted ? null : reading.analysis;
  return (
    <div className="fig-realization-bilan fig-canonical-reading" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
      <div className="fig-canonical-sticky">
      <header className="fig-bilan-head">
        <p className="fig-cv-kicker">{reading.identity.interventionTitle || "Réalisation"}</p>
        <h2 className="fig-bilan-title">{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
        <p className="fig-cv-meta">
          {[
            reading.identity.contractVersion != null ? `Contrat V${reading.identity.contractVersion}` : null,
            readableAttemptStatus(reading.identity.status),
          ].filter(Boolean).join(" · ")}
        </p>
        <div className="fig-bilan-nora-actions">
          {props.onOpenContract ? (
            <button type="button" className="fig-cv-link" data-testid="canonical-open-contract" onClick={props.onOpenContract}>Voir le contrat</button>
          ) : null}
          {reading.found && !reading.restricted && props.onDiscuss ? (
            <button type="button" className="fig-cv-link" data-testid="canonical-discuss" onClick={props.onDiscuss}>En discuter avec Nora</button>
          ) : null}
        </div>
      </header>
      <nav className="fig-bilan-tabs fig-canonical-tabs" data-testid="canonical-bilan-tabs">
        {(Object.keys(CANONICAL_BILAN_TABS) as CanonicalBilanTab[]).map((key) => (
          <button key={key} type="button" className={tab === key ? "fig-bilan-tab is-active" : "fig-bilan-tab"} data-testid={`canonical-tab-${key}`} onClick={() => setTab(key)}>
            {CANONICAL_BILAN_TABS[key]}
          </button>
        ))}
      </nav>
      </div>
      {tab === "analyse" ? (
        <div data-testid="canonical-analyse">
          {!reading.found ? (
            <div className="fig-canonical-empty" data-testid="canonical-absent">
              <h3>Aucun bilan produit</h3>
              <p>Les restitutions de cette réalisation restent consultables dans Sources et preuves.</p>
              {props.onAsk || props.onDiscuss ? (
                <button type="button" className="fig-canonical-primary" data-testid="canonical-ask" onClick={props.onAsk ?? props.onDiscuss}>Demander le bilan à Nora</button>
              ) : null}
            </div>
          ) : null}
          {reading.found && reading.restricted ? (
            <div className="fig-canonical-empty" data-testid="canonical-restricted">
              <h3>Bilan enregistré, non restituable</h3>
              <p>Le texte dépend d&apos;une source dont l&apos;accès courant ne permet plus la lecture. Ce n&apos;est pas une absence de bilan.</p>
            </div>
          ) : null}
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
          {reading.deliverables.facts.some((fact) => fact.source === "manifest" || fact.source === "git") ? (
            <table className="fig-canonical-table">
              <thead><tr><th>Référence</th><th>Observation</th><th>Origine</th><th>Limite</th></tr></thead>
              <tbody>
                {reading.deliverables.facts.filter((fact) => fact.source === "manifest" || fact.source === "git").map((fact) => (
                  <tr key={`${fact.reference}-${fact.observation}`}><td>{fact.reference}</td><td>{fact.observation}</td><td>{proofLabel(fact.proofLevel)}</td><td>{fact.limit ?? ""}</td></tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p data-testid="canonical-files-created">Inventaire détaillé non établi. {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé n'est établi.")}</p>
          )}
          <h3>Tests et vérifications</h3>
          <p data-testid="canonical-tests-declared">Déclarés : {listCaption(reading.deliverables.testsDeclared, "Non établi")}</p>
          <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Non établi")}</p>
          <p>Un test déclaré reste distinct d&apos;un test exécuté.</p>
          {(reading.sources.declaredByNora ?? []).length > 0 ? (
            <>
              <h3>Références portées par Nora</h3>
              {(reading.sources.declaredByNora ?? []).map((item) => (
                <p key={`${item.origin}-${item.label}`} data-testid="canonical-nora-reference">{originLabel(item.origin)} · {item.label}</p>
              ))}
              <p>Ces références conservent leur origine. Elles ne sont pas des vérifications de Studio.</p>
            </>
          ) : null}
          <h3>Publication Git</h3>
          <div className="fig-canonical-git">
            <p>{reading.identity.repository ? `Dépôt ${reading.identity.repository}` : "Dépôt non établi dans cette lecture."}</p>
            <p>{reading.identity.workSha ? `Commit ${reading.identity.workSha}` : "Commit non établi."}</p>
          </div>
        </div>
      ) : null}
      {tab === "sources" ? (
        <div data-testid="canonical-sources">
          <h3>Restitutions et pièces</h3>
          <div className="fig-canonical-source"><strong>Contrat autorisé</strong><span>{reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie"}</span>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
          <div className="fig-canonical-source"><strong>Rapport SDK original</strong><span>{reading.sources.sdkAvailable ? "Disponible" : "Non établi"}</span>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
          <div className="fig-canonical-source" data-testid="canonical-handoff"><strong>Review Handoff</strong><span>{handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained)}{reading.sources.handoffConsulted ? " · consulté" : ""}</span>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
          {props.openedOriginal ? (
            <div className="fig-canonical-section" data-testid="canonical-original">
              <button type="button" className="fig-cv-link" onClick={props.onCloseOriginal}>Fermer la pièce</button>
              <SafeMarkdown content={props.openedOriginal} />
            </div>
          ) : null}
          <h3>Sources complémentaires</h3>
          {!reading.found ? <p>Aucune investigation Nora n&apos;est enregistrée pour cette réalisation.</p> : null}
          {reading.found && reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? <p>La provenance consultée de ce bilan n&apos;est pas établie.</p> : null}
          {(reading.sources.declaredByNora ?? []).map((item) => (
            <p key={`${item.origin}-${item.label}`}>{originLabel(item.origin)} · {item.label}</p>
          ))}
          {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : (reading.sources.consulted ?? []).map((item) => {
            const git = gitFileConsultation(item.ref);
            return (
              <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>
                {git ? `${git.path} · ${git.ref.slice(0, 12)}` : consultedLabel(item.ref)} · {item.coverage === "PARTIAL" ? "partielle" : "consultée"}
                {git && props.onOpenGitFile ? (
                  <button type="button" data-testid="canonical-open-git" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button>
                ) : null}
              </p>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
