"use client";

/**
 * ML5 — Contrat technique inspectable (frames 12.02 / 12.03 / 12.14).
 * Composition Figma: engagements 2×2 + six volets accordéon + instruction.
 * Reading / expanding instruction never authorizes execution.
 */

import { useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";
import { inspectedRestitutionFormat } from "@/domains/execution/restitution-format";
import {
  blockedReasonLabel,
  contractStatusLabel,
  currentExecutionDiagnostics,
  gitScopeLabel,
  presentInstructionReading,
  presentPilotProse,
  restitutionFormatReading,
  restitutionReading,
} from "./realization-presentation";

export type ContractViewerModel = {
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  title: string;
  /** DRAFT | READY | … — authorization only when READY */
  status?: string;
  historical?: boolean;
  /** Server reference of the qualification shown with this version. */
  qualificationRef?: string;
  engagements: {
    willDo: string;
    willNotDo: string;
    expectedResult: string;
    pilotControl: string;
  };
  volets: {
    mission: string;
    perimeter: string;
    capabilitiesAuthority: string;
    stopConditions: string;
    proofsSources: string;
    integrity: string;
    realizationSources?: string[];
  };
  instructionText: string;
  risks: string[];
  exclusions: string[];
  acceptance?: {
    criteria: string[];
    expectedProofs: string[];
    commonObligations?: {
      sdkReport: string;
      reviewHandoff: string;
      gitProductions: string;
      restitutionFormatText?: string | null;
    };
  };
  executor?: { capabilities: string[]; permissionsNeeded: string[] };
  stopConditions?: string[];
  reversibilityLimits?: string[];
  gitScope?: {
    required: boolean;
    determinantUnknown?: boolean;
    repositoryFullName?: string | null;
    baseRef?: string | null;
    workBranch?: string | null;
    baseSha?: string | null;
    restitutionFolderRule?: string | null;
    publicationOps?: string[];
    excludedPublicationOps?: string[];
    businessMutation?: boolean;
    gitEffect?: "read" | "mutate" | "none" | null;
    authorityGap?: string | null;
  } | null;
  blockedReasons?: string[];
  supersedesContractId?: string | null;
};

const VOLET_META: Array<{
  key: Exclude<keyof ContractViewerModel["volets"], "realizationSources">;
  label: string;
}> = [
  { key: "mission", label: "1 · Mission et résultats" },
  { key: "perimeter", label: "2 · Périmètre et effets" },
  { key: "capabilitiesAuthority", label: "3 · Exécuteur, capacités et autorité" },
  { key: "stopConditions", label: "4 · Limites, arrêt et réversibilité" },
  { key: "proofsSources", label: "5 · Vérifications, preuves et sources" },
  { key: "integrity", label: "6 · Identité, version et intégrité" },
];

function Lines(props: { title: string; items: string[] | undefined; empty: string; testId: string }) {
  const items = (props.items ?? []).map((item) => item.trim()).filter(Boolean);
  return (
    <div data-testid={props.testId}>
      <p className="fig-cv-engagement-label">{props.title}</p>
      {items.length === 0 ? (
        <p>{props.empty}</p>
      ) : (
        <ul>
          {items.map((item) => {
            const shown = presentPilotProse(item);
            return (
              <li key={item} title={shown === item ? undefined : item}>
                {shown}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function ContractViewer(props: {
  contract: ContractViewerModel;
  instructionExpanded: boolean;
  onToggleInstruction: () => void;
  onClose: () => void;
  onOpenInExecution?: () => void;
  onRequestExecute?: () => void;
  requestLabel?: string;
  executeDisabled?: boolean;
  /** Shown beside Exécuter. A failed preparation must not stay silent. */
  actionNotice?: string | null;
  transmissionNote?: string;
}) {
  const c = props.contract;
  const instructionReading = presentInstructionReading(c.instructionText);
  const [openVolet, setOpenVolet] = useState<string | null>(null);

  return (
    <div
      className={
        props.instructionExpanded
          ? "fig-contract-viewer fig-contract-viewer--page12 is-instruction-open"
          : "fig-contract-viewer fig-contract-viewer--page12"
      }
      data-testid="contract-viewer"
      data-contract-id={c.contractId}
      data-fingerprint={c.fingerprint}
      data-figma-frame="12.02"
    >
      <header className="fig-cv-head">
        <div className="fig-cv-head-row">
          <p className="fig-cv-kicker">
            VISIONNEUSE&nbsp;&nbsp;/&nbsp;&nbsp;CONTRAT V{c.version}
          </p>
          {props.onOpenInExecution ? (
            <button
              type="button"
              className="fig-cv-link"
              data-testid="contract-open-execution"
              onClick={props.onOpenInExecution}
            >
              Ouvrir dans Exécution ↗
            </button>
          ) : null}
        </div>
        <h2 className="fig-cv-title" data-testid="contract-viewer-title">
          {c.title}
        </h2>
        <p className="fig-cv-meta" data-testid="contract-viewer-identity">
          Version {c.version}
          {c.historical ? " · version conservée" : " · version actuelle"}
          {c.status ? ` · ${contractStatusLabel(c.status)}` : ""}
        </p>
        {currentExecutionDiagnostics(c.blockedReasons).length > 0 ? (
          <div data-testid="contract-diagnostics">
            <p>Des conditions techniques restent à établir avant exécution.</p>
            <ul>
              {currentExecutionDiagnostics(c.blockedReasons).map((reason) => (
                <li key={reason}>{blockedReasonLabel(reason)}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {c.blockedReasons?.includes("SOURCES_INSUFFICIENT") ? (
          <p className="fig-cv-meta" data-testid="contract-preparation-reserve">
            La préparation ne cite aucune source consultée. Le contrat reste consultable.
          </p>
        ) : null}
      </header>

      {props.transmissionNote ? (
        <p className="fig-cv-meta fig-cv-transmission" data-testid="contract-transmission-note">
          {props.transmissionNote}
        </p>
      ) : null}

      <section
        data-testid="contract-engagements"
        className="fig-cv-engagements"
        aria-label="Engagements"
      >
        <article className="fig-cv-engagement-card">
          <p className="fig-cv-engagement-label">Ce qui sera fait</p>
          <p className="fig-cv-engagement-body">{c.engagements.willDo}</p>
        </article>
        <article className="fig-cv-engagement-card">
          <p className="fig-cv-engagement-label">Ce qui ne sera pas fait</p>
          <p className="fig-cv-engagement-body">{c.engagements.willNotDo}</p>
        </article>
        <article className="fig-cv-engagement-card">
          <p className="fig-cv-engagement-label">Résultat attendu</p>
          <p className="fig-cv-engagement-body">{c.engagements.expectedResult}</p>
        </article>
        <article className="fig-cv-engagement-card">
          <p className="fig-cv-engagement-label">Contrôle du Pilote</p>
          <p className="fig-cv-engagement-body">{c.engagements.pilotControl}</p>
        </article>
      </section>

      <p className="fig-cv-section-label">INSPECTION DU CONTRAT</p>
      <section
        data-testid="contract-volets"
        className="fig-cv-volets"
        aria-label="Volets d'inspection"
      >
        {VOLET_META.map((v) => {
          const open = openVolet === v.key;
          const body = c.volets[v.key];
          return (
            <div
              key={v.key}
              className="fig-cv-volet"
              data-testid={`contract-volet-${v.key}`}
              data-open={open ? "1" : "0"}
            >
              <button
                type="button"
                className="fig-cv-volet-toggle"
                aria-expanded={open}
                onClick={() => setOpenVolet(open ? null : v.key)}
              >
                <span className="fig-cv-volet-title">
                  <span aria-hidden>{open ? "▾" : "▸"}</span>
                  &nbsp;&nbsp;{v.label}
                </span>
                <span className="fig-cv-volet-plus" aria-hidden>
                  {open ? "−" : "+"}
                </span>
              </button>
              {open ? (
                <div className="fig-cv-volet-body">
                  {v.key === "stopConditions" || v.key === "capabilitiesAuthority" || v.key === "proofsSources" ? (
                    <details data-testid={`contract-volet-exact-${v.key}`}>
                      <summary>Texte canonique de la rubrique</summary>
                      <SafeMarkdown content={body || "Cette rubrique n'est pas encore établie."} />
                    </details>
                  ) : (
                    <>
                      <SafeMarkdown content={presentPilotProse(body) || "Cette rubrique n'est pas encore établie."} />
                      {body && presentPilotProse(body) !== body ? (
                        <details data-testid={`contract-volet-exact-${v.key}`}>
                          <summary>Texte exact de la rubrique</summary>
                          <p>{body}</p>
                        </details>
                      ) : null}
                    </>
                  )}
                  {v.key === "perimeter" ? (
                    <Lines
                      title="Exclusions"
                      items={c.exclusions}
                      empty="Aucune exclusion n'est indiquée."
                      testId="contract-exclusions"
                    />
                  ) : null}
                  {v.key === "capabilitiesAuthority" ? (
                    <>
                      <Lines
                        title="Capacités nécessaires"
                        items={c.executor?.capabilities}
                        empty="Aucune capacité nécessaire n'est indiquée."
                        testId="contract-capabilities"
                      />
                      <Lines
                        title="Permissions nécessaires"
                        items={c.executor?.permissionsNeeded}
                        empty="Aucune permission nécessaire n'est indiquée."
                        testId="contract-permissions"
                      />
                      <p data-testid="contract-permissions-granted">
                        Permissions accordées : non indiquées dans ce contrat.
                      </p>
                    </>
                  ) : null}
                  {v.key === "stopConditions" ? (
                    <>
                      <Lines
                        title="Conditions d'arrêt"
                        items={c.stopConditions}
                        empty="Aucune condition d'arrêt n'est indiquée."
                        testId="contract-stop"
                      />
                      <Lines
                        title="Risques"
                        items={c.risks}
                        empty="Aucun risque n'est indiqué."
                        testId="contract-risks"
                      />
                      <Lines
                        title="Limites de réversibilité"
                        items={c.reversibilityLimits}
                        empty="Aucune limite de réversibilité n'est indiquée."
                        testId="contract-reversibility"
                      />
                    </>
                  ) : null}
                  {v.key === "proofsSources" ? (
                    <>
                      <Lines
                        title="Critères d'acceptation"
                        items={c.acceptance?.criteria}
                        empty="Aucun critère d'acceptation n'est indiqué."
                        testId="contract-criteria"
                      />
                      <Lines
                        title="Preuves attendues"
                        items={c.acceptance?.expectedProofs}
                        empty="Aucune preuve attendue n'est indiquée."
                        testId="contract-proofs"
                      />
                      <Lines
                        title="Sources nécessaires à Cursor"
                        items={c.volets.realizationSources}
                        empty="Aucune source de réalisation n'est enregistrée sur cette version."
                        testId="contract-realization-sources"
                      />
                      <p className="fig-cv-engagement-label">Restitutions</p>
                      <p className="fig-cv-engagement-body" data-testid="contract-restitution-roles">
                        {"Trois restitutions restent distinctes : le rapport de réalisation, la revue détaillée, et les productions Git. Elles n'élargissent pas le mandat."}
                      </p>
                      <details data-testid="contract-technical-details">
                        <summary>Détails techniques</summary>
                        <p data-testid="contract-source-limit">
                          {"Une source consultée par Nora n'est pas une obligation de lecture pour Cursor. Une source nécessaire n'est pas une restriction opposable."}
                        </p>
                        {(["sdk", "handoff", "git"] as const).map((kind) => {
                          const reading = restitutionReading(kind);
                          const exact =
                            kind === "sdk"
                              ? c.acceptance?.commonObligations?.sdkReport
                              : kind === "handoff"
                                ? c.acceptance?.commonObligations?.reviewHandoff
                                : c.acceptance?.commonObligations?.gitProductions;
                          const testId =
                            kind === "sdk"
                              ? "contract-restitution-sdk"
                              : kind === "handoff"
                                ? "contract-restitution-handoff"
                                : "contract-restitution";
                          return (
                            <div key={kind} data-testid={testId}>
                              <p className="fig-cv-engagement-label">{reading.title}</p>
                              {exact ? (
                                <ul>
                                  {reading.points.map((point) => (
                                    <li key={point}>{point}</li>
                                  ))}
                                </ul>
                              ) : (
                                <p>Cette restitution n&apos;est pas au contrat.</p>
                              )}
                              {exact ? (
                                <details>
                                  <summary>Texte enregistré</summary>
                                  <p>{exact}</p>
                                </details>
                              ) : null}
                            </div>
                          );
                        })}
                        <div data-testid="contract-restitution-format">
                          <p className="fig-cv-engagement-label">Format de restitution</p>
                          {(() => {
                            const stored = c.acceptance?.commonObligations?.restitutionFormatText ?? "";
                            const reading = restitutionFormatReading(stored);
                            if (!stored.trim()) {
                              return <p>{inspectedRestitutionFormat(stored)}</p>;
                            }
                            return (
                              <>
                                {reading ? (
                                  reading.sections.map((section) => (
                                    <div key={section.title}>
                                      <p className="fig-cv-engagement-label">{section.title}</p>
                                      <ul>
                                        {section.points.map((point) => (
                                          <li key={point}>{point}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))
                                ) : (
                                  <p>{stored}</p>
                                )}
                                <details>
                                  <summary>Texte enregistré</summary>
                                  <p>{stored}</p>
                                </details>
                              </>
                            );
                          })()}
                        </div>
                      </details>
                      <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                      <p data-testid="contract-git-ops">
                        {c.gitScope?.publicationOps === undefined
                          ? "Opérations prévues non établies."
                          : c.gitScope.publicationOps.length
                            ? `Opérations indiquées : ${c.gitScope.publicationOps.join(", ")}.`
                            : "Aucune opération de publication prévue."}
                      </p>
                      <p data-testid="contract-git-exclusions">
                        {c.gitScope?.excludedPublicationOps?.length
                          ? `Opérations exclues : ${c.gitScope.excludedPublicationOps.join(", ")}.`
                          : "Opérations exclues non établies."}
                      </p>
                    </>
                  ) : null}
                  {v.key === "integrity" ? (
                    <p data-testid="contract-filiation">
                      {c.supersedesContractId
                        ? "Cette version succède à une version précédente du même contrat."
                        : "Cette version n'indique pas de version précédente."}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </section>

      <section
        data-testid="contract-instruction"
        className="fig-cv-instruction"
      >
        <button
          type="button"
          className="fig-cv-instruction-link"
          data-testid="contract-instruction-toggle"
          onClick={props.onToggleInstruction}
        >
          {props.instructionExpanded
            ? "Retour au contrat"
            : `Lire l'instruction technique exacte de la version ${c.version}`}
        </button>
        <p data-testid="contract-instruction-scope">
          {"Cette lecture est le champ d'instruction. Le contrat intégral et les métadonnées de lancement sont transmis avec elle."}
        </p>
        <div
          className={
            props.instructionExpanded
              ? "fig-cv-instruction-read"
              : "fig-cv-instruction-read is-collapsed"
          }
          data-testid={
            props.instructionExpanded
              ? "contract-instruction-full"
              : "contract-instruction-preview"
          }
        >
          <SafeMarkdown content={presentPilotProse(instructionReading.mission) || "Instruction non établie."} />
        </div>
        {instructionReading.references.length > 0 ? (
          <details className="fig-cv-instruction-references" data-testid="contract-instruction-references">
            <summary>Sources et références techniques</summary>
            <p className="fig-cv-instruction-reading-note">
              Lecture simplifiée. Ces références restent dans le texte canonique et dans la transmission.
            </p>
            {instructionReading.references.some((item) => item.group === "required") ? (
              <div data-testid="contract-instruction-references-required">
                <p className="fig-cv-engagement-label">Sources nécessaires à la réalisation</p>
                <ul>
                  {instructionReading.references.filter((item) => item.group === "required").map((item) => (
                    <li key={`${item.label}:${item.text}`}>{item.text}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {instructionReading.references.some((item) => item.group === "context") ? (
              <div data-testid="contract-instruction-references-context">
                <p className="fig-cv-engagement-label">Sources de contexte</p>
                <ul>
                  {instructionReading.references.filter((item) => item.group === "context").map((item) => (
                    <li key={`${item.label}:${item.text}`}><span>{item.label}</span> {item.text}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </details>
        ) : null}
        {props.instructionExpanded ? (
          <details data-testid="contract-instruction-canonical">
            <summary>Texte canonique exact</summary>
            <p className="fig-cv-instruction-reading-note">
              Texte original de cette version, distinct de la lecture simplifiée.
            </p>
            <button
              type="button"
              className="fig-cv-instruction-link"
              data-testid="contract-instruction-copy"
              onClick={() => {
                void navigator.clipboard?.writeText(c.instructionText).catch(() => undefined);
              }}
            >
              Copier le texte canonique
            </button>
            <pre className="fig-contract-instruction-full">{c.instructionText}</pre>
          </details>
        ) : null}
      </section>

      <footer className="fig-cv-footer">
        <details data-testid="contract-trace">
          <summary>Détails de traçabilité</summary>
          <p>Version {c.version}</p>
          <p>Empreinte {c.fingerprint}</p>
          {c.qualificationRef ? <p>Référence de qualification {c.qualificationRef}</p> : null}
          <p>Identité {c.contractKey}</p>
        </details>
        {props.actionNotice ? (
          <p role="status" data-testid="contract-action-notice" className="fig-cv-footer-note">
            {props.actionNotice}
          </p>
        ) : null}
        <div className="fig-cv-footer-actions">
          <button
            type="button"
            className="btn secondary"
            data-testid="contract-viewer-close"
            onClick={props.onClose}
          >
            Fermer
          </button>
          {props.onRequestExecute ? (
            <button
              type="button"
              className="btn"
              data-testid={
                props.requestLabel === "Reprendre la décision"
                  ? "contract-resume-decision"
                  : "contract-request-execute"
              }
              disabled={props.executeDisabled}
              onClick={props.onRequestExecute}
            >
              {props.requestLabel ?? "Exécuter"}
            </button>
          ) : (
            <p className="fig-cv-footer-note" data-testid="contract-execution-availability">
              {c.historical || c.status === "READY" ? "Lecture seule" : "Non exécutable"}
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
