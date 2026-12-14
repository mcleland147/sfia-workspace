"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

/**
 * Reading window for a long document.
 * It covers the application without replacing the page underneath.
 */
export function ConsultationWindow(props: {
  title: string;
  subtitle?: string | null;
  onClose: () => void;
  children: ReactNode;
  testId?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      restoreRef.current?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="fig-consultation-window"
      aria-labelledby={titleId}
      data-testid={props.testId ?? "consultation-window"}
      onCancel={(event) => {
        event.preventDefault();
        props.onClose();
      }}
    >
      <header className="fig-consultation-window-head">
        <div>
          {props.subtitle ? <p className="fig-cv-kicker">{props.subtitle}</p> : null}
          <h2 id={titleId}>{props.title}</h2>
        </div>
        <button type="button" className="fig-consultation-close" data-testid="consultation-window-close" autoFocus onClick={props.onClose}>
          Fermer
        </button>
      </header>
      <div className="fig-consultation-window-body">{props.children}</div>
    </dialog>
  );
}
