"use client";

import { useEffect, useRef } from "react";

/**
 * Confirmation partagée Travail / Exécution.
 * La pop-up ne porte que la question et les deux réponses.
 * Échap ou le fond ferment la consultation sans décision humaine.
 * Les identités du contrat restent dans la requête d'autorisation, pas ici.
 */
export function D6ConfirmLaunch(props: {
  busy?: boolean;
  onYes: () => void;
  onNo: () => void;
  onCancel?: () => void;
}) {
  const onCancelRef = useRef(props.onCancel);
  onCancelRef.current = props.onCancel;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.querySelector<HTMLButtonElement>("[data-testid=d6-confirm-no]")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape" || props.busy) return;
      event.preventDefault();
      onCancelRef.current?.();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [props.busy]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="d6-confirm-title"
      data-testid="d6-confirm-launch"
      className="fig-d6-confirm"
      onClick={() => {
        if (!props.busy) onCancelRef.current?.();
      }}
    >
      <div
        className="fig-d6-confirm-card"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="d6-confirm-title">Lancer cette réalisation ?</h3>
        <div className="fig-d6-confirm-actions">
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
