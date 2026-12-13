"use client";

import { useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";
import { ConsultationWindow } from "@/components/figma/ConsultationWindow";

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

export function observationLabel(value: string | null | undefined): string {
  if (value === "observed") return "Observé";
  if (value === "declared") return "Déclaré";
  if (value === "unknown" || !value?.trim()) return "Non établi";
  return value;
}

export function proofLimitLabel(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value === "GIT_COMPARISON_BOUNDED") return "Comparaison Git bornée";
  if (value === "DECLARED_NOT_OBSERVED") return "Déclaré, non observé";
  if (value === "DECLARED_NOT_VERIFIED") return "Déclaré, non vérifié";
  if (value === "unknown") return "Non établi";
  return null;
}

export function fileFactsForInventory<T extends { source: string }>(facts: T[]): T[] {
  return facts.filter((fact) => fact.source === "git" || fact.source === "manifest");
}

export function observedFileCount(facts: Array<{ source: string; observation: string }>): number | null {
  const files = fileFactsForInventory(facts);
  if (files.length === 0) return null;
  return files.filter((fact) => fact.observation === "observed").length;
}

export function shortSha(value: string | null | undefined): string | null {
  const sha = value?.trim();
  if (!sha) return null;
  return sha.length > 12 ? sha.slice(0, 12) : sha;
}

export function readableName(reference: string): string {
  const trimmed = reference.trim();
  const slash = trimmed.lastIndexOf("/");
  return slash >= 0 ? trimmed.slice(slash + 1) : trimmed;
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

export function uniqueConsultedSources<T extends { ref: string; coverage: string; versionOrSha?: string | null }>(items: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of items) {
    const key = `${item.ref}|${item.versionOrSha ?? ""}|${item.coverage}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

export function gitTargetForReference(
  reference: string,
  consulted: Array<{ ref: string }> | null | undefined,
): { repositoryId: string; path: string; ref: string } | null {
  const direct = gitFileConsultation(reference);
  if (direct) return direct;
  const exact = [];
  for (const item of consulted ?? []) {
    const git = gitFileConsultation(item.ref);
    if (git && git.path === reference) exact.push(git);
  }
  const identities = new Set(exact.map((item) => `${item.repositoryId}|${item.path}|${item.ref}`));
  if (identities.size !== 1) return null;
  return exact[0] ?? null;
}

export function productionReadDecision(input: {
  requestedRef: string;
  httpOk: boolean;
  content: string | null;
  commitSha: string | null | undefined;
}): { accepted: boolean; text: string } {
  if (!input.httpOk || input.content == null) {
    return { accepted: false, text: "Production non accessible à cette référence." };
  }
  const commit = input.commitSha?.trim() ?? "";
  if (!commit) {
    return { accepted: false, text: "Le commit lu n'est pas établi. Le contenu n'est pas présenté comme cette référence." };
  }
  const matches = commit === input.requestedRef || commit.startsWith(input.requestedRef) || input.requestedRef.startsWith(commit);
  if (!matches) {
    return { accepted: false, text: "La référence lue ne correspond pas au commit demandé." };
  }
  return { accepted: true, text: input.content };
}

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  const scroller = target?.closest(".fig-canonical-scroll");
  if (!target || !(scroller instanceof HTMLElement)) return;
  const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  scroller.scrollTop += top;
}

export function CanonicalBilanReading(props: {
  reading: CanonicalBilanReadingData;
  onDiscuss?: () => void;
  onAsk?: () => void;
  onOpenContract?: () => void;
  onOpenPiece?: (piece: "sdk" | "handoff") => void;
  onOpenGitFile?: (target: { repositoryId: string; path: string; ref: string }) => void;
  initialTab?: CanonicalBilanTab;
  openedOriginal?: string | null;
  onCloseOriginal?: () => void;
}) {
  const [tab, setTab] = useState<CanonicalBilanTab>(props.initialTab ?? "analyse");
  const reading = props.reading;
  const analysis = reading.restricted ? null : reading.analysis;
  const fileFacts = fileFactsForInventory(reading.deliverables.facts);
  const observedFiles = observedFileCount(reading.deliverables.facts);
  const consulted = uniqueConsultedSources(reading.sources.consulted ?? []);
  const declaredCount = reading.deliverables.testsDeclared.state === "listed" ? reading.deliverables.testsDeclared.items.length : null;
  const capturedCount = reading.deliverables.testsCaptured.state === "listed" ? reading.deliverables.testsCaptured.items.length : null;
  const sha = reading.identity.workSha?.trim() || null;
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
        <nav className="fig-bilan-tabs fig-canonical-tabs" data-testid="canonical-bilan-tabs" role="tablist" aria-label="Bilan de réalisation">
          {(Object.keys(CANONICAL_BILAN_TABS) as CanonicalBilanTab[]).map((key) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} className={tab === key ? "fig-bilan-tab is-active" : "fig-bilan-tab"} data-testid={`canonical-tab-${key}`} onClick={() => setTab(key)}>
              {CANONICAL_BILAN_TABS[key]}
            </button>
          ))}
        </nav>
      </div>
      <div className="fig-canonical-scroll">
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
              <nav className="fig-canonical-jump" aria-label="Sections du bilan">
                <button type="button" onClick={() => scrollToSection("canonical-detail")}>Analyse détaillée</button>
                <button type="button" onClick={() => scrollToSection("canonical-limits")}>Écarts et limites</button>
                <button type="button" onClick={() => scrollToSection("canonical-impact")}>Impact</button>
                <button type="button" onClick={() => scrollToSection("canonical-recommend")}>Recommandation</button>
              </nav>
              <section className="fig-canonical-section" id="canonical-detail" data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
              <section className="fig-canonical-section" id="canonical-limits" data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
              <section className="fig-canonical-section" id="canonical-impact" data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
              <section className="fig-canonical-section fig-canonical-recommend" id="canonical-recommend" data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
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
          <h3>Résultats de la réalisation</h3>
          <div className="fig-canonical-stats">
            <div className="fig-canonical-stat"><small>Fichiers observés</small><strong data-testid="canonical-observed-files">{observedFiles != null && observedFiles > 0 ? String(observedFiles) : "Non établi"}</strong></div>
            <div className="fig-canonical-stat"><small>Tests et contrôles</small><strong>{declaredCount != null || capturedCount != null ? [declaredCount != null ? `${declaredCount} déclaré${declaredCount > 1 ? "s" : ""}` : null, capturedCount != null ? `${capturedCount} capturé${capturedCount > 1 ? "s" : ""}` : null].filter(Boolean).join(" · ") : "Non établi"}</strong></div>
          </div>
          <section className="fig-canonical-section">
            <h3>Inventaire des livrables</h3>
            {fileFacts.length > 0 ? (
              <table className="fig-canonical-table">
                <thead><tr><th>Fichier</th><th>Observation</th><th>Origine</th><th></th></tr></thead>
                <tbody>
                  {fileFacts.map((fact) => {
                    const git = gitTargetForReference(fact.reference, consulted);
                    const limit = proofLimitLabel(fact.limit);
                    return (
                      <tr key={`${fact.source}-${fact.reference}-${fact.observation}`}>
                        <td><span className="fig-canonical-name">{readableName(fact.reference)}</span><small>{fact.reference}</small></td>
                        <td>{observationLabel(fact.observation)}{limit ? <small>{limit}</small> : null}</td>
                        <td>{proofLabel(fact.proofLevel)}</td>
                        <td>{git && props.onOpenGitFile ? <button type="button" data-testid="canonical-open-deliverable" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : git ? null : <small>Identité exacte non établie</small>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <p data-testid="canonical-files-created">Inventaire détaillé non établi. {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé n'est établi.")}</p>
            )}
            <p className="fig-cv-meta">La nature métier de ces fichiers n&apos;est pas établie par cette lecture. Les restitutions originales restent dans Sources et preuves.</p>
          </section>
          <section className="fig-canonical-section">
            <h3>Tests et vérifications</h3>
            <table className="fig-canonical-table">
              <thead><tr><th>Contrôle</th><th>Résultat</th><th>Origine</th></tr></thead>
              <tbody>
                <tr><td>Tests déclarés</td><td data-testid="canonical-tests-declared">{listCaption(reading.deliverables.testsDeclared, "Aucun")}</td><td>Fait propriétaire</td></tr>
                <tr><td>Tests capturés</td><td data-testid="canonical-tests-captured">{listCaption(reading.deliverables.testsCaptured, "Aucun")}</td><td>Fait propriétaire</td></tr>
              </tbody>
            </table>
            <p className="fig-cv-meta">Une déclaration n&apos;est pas une vérification de Studio. Un fait propriétaire non établi reste non établi.</p>
          </section>
          <section className="fig-canonical-section">
            <h3>Publication Git</h3>
            <div className="fig-canonical-git">
              <small>Dépôt</small>
              <p>{reading.identity.repository || "Non établi dans cette lecture."}</p>
              <small>Commit de référence</small>
              <p>{sha ? <code title={sha}>{shortSha(sha)}</code> : "Non établi."}</p>
              <p className="fig-cv-meta">Un commit affiché n&apos;établit pas à lui seul qu&apos;une publication a été vérifiée.</p>
            </div>
          </section>
        </div>
      ) : null}
      {tab === "sources" ? (
        <div data-testid="canonical-sources">
          <section className="fig-canonical-section">
            <h3>Restitutions et pièces</h3>
            <p className="fig-cv-meta">Retrouver les originaux. Une pièce détenue n&apos;est pas une preuve de conformité.</p>
            <div className="fig-canonical-source"><div><strong>Contrat autorisé</strong><small>{reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie"}</small></div>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
            <div className="fig-canonical-source"><div><strong>Rapport SDK original</strong><small>{reading.sources.sdkAvailable ? "Disponible" : "Non établi"}</small></div>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
            <div className="fig-canonical-source" data-testid="canonical-handoff"><div><strong>Review Handoff</strong><small>{handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained)}{reading.sources.handoffConsulted ? " · consulté" : ""}</small></div>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
          </section>
          <section className="fig-canonical-section">
            <h3>Sources complémentaires</h3>
            {!reading.found ? <p>Aucune investigation Nora n&apos;est enregistrée pour cette réalisation.</p> : null}
            {reading.found && reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? <p>La provenance consultée de ce bilan n&apos;est pas établie.</p> : null}
            {(reading.sources.declaredByNora ?? []).map((item) => (
              <div className="fig-canonical-source" key={`${item.origin}-${item.label}`}><div><strong>{item.label}</strong><small>{originLabel(item.origin)}</small></div></div>
            ))}
            {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : consulted.map((item) => {
              const git = gitFileConsultation(item.ref);
              const title = git ? readableName(git.path) : consultedLabel(item.ref);
              const detail = [git ? git.path : item.ref, item.coverage === "PARTIAL" ? "consultation partielle" : "consultée", git ? shortSha(git.ref) : item.versionOrSha ? shortSha(item.versionOrSha) : null].filter(Boolean).join(" · ");
              return (
                <div className="fig-canonical-source" key={`${item.ref}-${item.versionOrSha ?? ""}-${item.coverage}`}>
                  <div><strong>{title}</strong><small>{detail}</small></div>
                  {git && props.onOpenGitFile ? <button type="button" data-testid="canonical-open-git" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : null}
                </div>
              );
            })}
          </section>
          <section className="fig-canonical-section">
            <h3>Traçabilité</h3>
            <div className="fig-canonical-git">
              <small>Dépôt</small>
              <p>{reading.identity.repository || "Non établi"}</p>
              <small>Commit</small>
              <p>{sha || "Non établi"}</p>
            </div>
          </section>
        </div>
      ) : null}
      </div>
      {props.openedOriginal ? (
        <ConsultationWindow title="Pièce consultée" subtitle="Lecture de la pièce demandée" onClose={() => props.onCloseOriginal?.()} testId="canonical-original">
          <SafeMarkdown content={props.openedOriginal} />
        </ConsultationWindow>
      ) : null}
    </div>
  );
}
