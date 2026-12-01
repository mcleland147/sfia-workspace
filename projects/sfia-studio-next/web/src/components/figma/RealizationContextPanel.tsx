"use client";

import type { DossierComposerAttachment } from "@/domains/conversation/dossier-composer-attachment";

function availabilityLabel(value: string | null | undefined): string {
  if (value === "authorized") return "disponible";
  if (value === "requalified") return "version sélectionnée obsolète";
  if (value === "restricted") return "inaccessible";
  if (value === "unavailable") return "contenu non disponible";
  return value ?? "";
}

/** Shared 12.09 context. The product page and the visual harness use this panel. */
export function RealizationContextPanel(props: {
  projectName?: string | null;
  attachment: DossierComposerAttachment;
}) {
  const attachment = props.attachment;
  const availability = availabilityLabel(attachment.availability);
  return (
    <div
      className="fig-inspector fig-dossier-context-panel"
      data-testid="dossier-context-panel"
      data-figma-frame="12.09"
    >
      <p className="fig-kicker">CONTEXTE JOINT</p>
      <h2 className="fig-inspector-title">Bilan sélectionné</h2>
      <p className="fig-travail-viewer-meta">
        Bilan, manifeste et références vérifiables accessibles selon les droits.
      </p>
      <div className="fig-inspector-rule" aria-hidden />
      <div className="fig-dossier-context-stack">
        <div className="fig-inspector-card">
          <p className="fig-inspector-card-title">PROJET</p>
          <p className="fig-inspector-card-body">{props.projectName ?? "Projet"}</p>
        </div>
        <div className="fig-inspector-card">
          <p className="fig-inspector-card-title">BILAN</p>
          <p className="fig-inspector-card-body">
            {attachment.attemptId}
            {attachment.verdictD8 ? ` · ${attachment.verdictD8}` : ""}
          </p>
        </div>
        <div className="fig-inspector-card">
          <p className="fig-inspector-card-title">INTERVENTION</p>
          <p className="fig-inspector-card-body">
            {attachment.interventionId ?? "Non établie pour ce contrat"}
          </p>
        </div>
        <div className="fig-inspector-card">
          <p className="fig-inspector-card-title">CONTRAT</p>
          <p className="fig-inspector-card-body">
            {attachment.contractId ?? "—"}
            {attachment.contractVersion != null ? ` · version ${attachment.contractVersion}` : ""}
          </p>
        </div>
        <div className="fig-inspector-card">
          <p className="fig-inspector-card-title">DOSSIER</p>
          <p className="fig-inspector-card-body">
            {attachment.dossierVersion != null
              ? `version ${attachment.dossierVersion}`
              : "version non établie"}
            {availability ? ` · ${availability}` : ""}
          </p>
        </div>
      </div>
      <div className="fig-inspector-card" style={{ marginTop: 12 }}>
        <p className="fig-inspector-card-title">Toujours sous contrôle du Pilote</p>
        <p className="fig-inspector-card-body">
          Ce retour n&apos;autorise ni nouveau run ni publication Git ; toute suite requiert un mandat.
        </p>
      </div>
      <p className="fig-travail-viewer-meta" style={{ marginTop: 12 }}>
        Source liée : Résultats &amp; preuves / lecture seule
      </p>
    </div>
  );
}
