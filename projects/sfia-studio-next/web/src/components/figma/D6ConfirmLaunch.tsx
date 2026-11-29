"use client";

/**
 * ML5 C10 — HumanDecision D6 confirmation overlay (Oui / Non).
 * Shared by Travail 50/50 and Exécution. Reading ≠ authorizing.
 */

export function D6ConfirmLaunch(props: {
  contractKey: string;
  version: number;
  fingerprint: string;
  qualificationRef?: string;
  title?: string;
  expectedResult?: string;
  simulated?: boolean;
  busy?: boolean;
  onYes: () => void;
  onNo: () => void;
  onCancel?: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="d6-confirm-title"
      data-testid="d6-confirm-launch"
      className="fig-d6-confirm"
    >
      <div className="fig-d6-confirm-card">
        <h3 id="d6-confirm-title">Lancer cette réalisation ?</h3>
        <p data-testid="d6-confirm-scope">
          Vous autorisez Cursor à réaliser les travaux définis dans la version{" "}
          {props.version}
          {props.title ? ` du contrat « ${props.title} »` : " de ce contrat"}.
        </p>
        {props.expectedResult ? (
          <p data-testid="d6-confirm-result">Résultat attendu : {props.expectedResult}</p>
        ) : null}
        {props.simulated ? (
          <p data-testid="d6-confirm-simulated">
            Cette qualification utilise une simulation. Ce n&apos;est pas une réalisation réelle.
          </p>
        ) : null}
        <p>Oui autorise cette réalisation précise.</p>
        <p>Non enregistre votre refus. Aucune réalisation n&apos;est lancée.</p>
        {props.onCancel ? <p>Annuler ferme cette consultation, sans décision.</p> : null}
        <details data-testid="d6-confirm-trace">
          <summary>Détails de traçabilité</summary>
          <p data-testid="d6-confirm-fingerprint">Empreinte {props.fingerprint}</p>
          {props.qualificationRef ? (
            <p data-testid="d6-confirm-qualification">
              Référence de qualification {props.qualificationRef}
            </p>
          ) : null}
          <p>{props.contractKey}</p>
        </details>
        <div className="fig-d6-confirm-actions">
          {props.onCancel ? (
            <button
              type="button"
              className="btn secondary"
              data-testid="d6-confirm-cancel"
              disabled={props.busy}
              onClick={props.onCancel}
            >
              Annuler
            </button>
          ) : null}
          <button
            type="button"
            className="btn secondary"
            data-testid="d6-confirm-no"
            disabled={props.busy}
            onClick={props.onNo}
          >
            Non
          </button>
          <button
            type="button"
            className="btn"
            data-testid="d6-confirm-yes"
            disabled={props.busy}
            onClick={props.onYes}
          >
            Oui
          </button>
        </div>
      </div>
    </div>
  );
}
