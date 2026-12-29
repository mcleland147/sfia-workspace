"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import {
  COMPOSER_FIELD_MIN_PX,
  ComposerDictationControl,
  applyComposerFieldBox,
} from "@/components/figma/ComposerDictationControl";
import {
  composerScopeKey,
  persistComposerUploads,
  readComposerUploads,
  readReferencedImportedSources,
  setPendingImportedUploadIds,
  writeReferencedImportedSources,
  type ComposerAdmissionResult,
  type ComposerImportedUpload,
  type ComposerReferencedImportedSource,
} from "@/components/figma/imported-source-client";
import { ImportedSourceChip } from "@/components/imported-sources/ImportedSourceChip";

export type NoraSharedComposerProps = {
  draft: string;
  onDraft: (value: string) => void;
  busy: boolean;
  onSend: (overrideText?: string) => void | Promise<void | ComposerAdmissionResult>;
  variant: "prep" | "travail";
  projectId?: string;
  preparationId?: string;
  dictationEnabled?: boolean;
  composerLocked?: boolean;
  composerLockReason?: string;
  dossierAttachment?: {
    attemptId: string;
    contractId?: string | null;
    contractVersion?: number | string | null;
    dossierVersion?: number | string | null;
    verdictD8?: string | null;
    displayTitle?: string | null;
    discussionIntent?: "ask-bilan" | "discuss-bilan" | "return" | null;
  } | null;
  onRemoveDossierAttachment?: () => void;
  status?: string;
  placeholder?: string;
};

/**
 * One composer for Travail and the preparation screen.
 * Context differs only by ids, placeholder, lock and an authorised attachment.
 * Desktop Enter sends; Shift+Enter keeps a newline. That is the Travail contract.
 */
export function NoraSharedComposer(props: NoraSharedComposerProps) {
  const composerLocked = Boolean(props.composerLocked);
  const hasDossier = Boolean(props.dossierAttachment?.attemptId);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [imeComposing, setImeComposing] = useState(false);
  const [dictationActive, setDictationActive] = useState(false);
  const [dictationErrorSlot, setDictationErrorSlot] = useState<HTMLDivElement | null>(null);
  const [uploads, setUploads] = useState<ComposerImportedUpload[]>(() =>
    readComposerUploads(composerScopeKey(props.preparationId, props.projectId)),
  );
  const [referencedSources, setReferencedSources] = useState<ComposerReferencedImportedSource[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const scopeKey = composerScopeKey(props.preparationId, props.projectId);

  const dictationProjectId = props.projectId;
  const dictationPreparationId = props.projectId ? undefined : props.preparationId;
  const dictationMount = Boolean(dictationProjectId || dictationPreparationId);

  const stagedUploads = uploads.filter((item) => item.status === "staged" && item.uploadId);
  const sendDisabled =
    props.busy ||
    dictationActive ||
    (!props.draft.trim() && !hasDossier && stagedUploads.length === 0 && referencedSources.length === 0) ||
    composerLocked ||
    uploads.some((item) => item.status === "uploading");

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(max-width: 700px)").matches;

  useEffect(() => {
    if (dictationActive) return;
    const apply = () => {
      applyComposerFieldBox(textareaRef.current, COMPOSER_FIELD_MIN_PX, true);
    };
    apply();
    const frame = window.requestAnimationFrame(apply);
    window.addEventListener("resize", apply);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", apply);
    };
  }, [props.draft, dictationActive]);

  useEffect(() => {
    const sync = () => {
      setReferencedSources(readReferencedImportedSources(scopeKey));
      setUploads(readComposerUploads(scopeKey));
    };
    sync();
    window.addEventListener("sfia-reference-imported-source", sync);
    window.addEventListener("sfia-restore-composer-payload", sync);
    return () => {
      window.removeEventListener("sfia-reference-imported-source", sync);
      window.removeEventListener("sfia-restore-composer-payload", sync);
    };
  }, [scopeKey]);

  useEffect(() => {
    if (uploads.length === 0 && readComposerUploads(scopeKey).length > 0) return;
    persistComposerUploads(scopeKey, uploads);
  }, [scopeKey, uploads]);

  const placeholder =
    props.placeholder ??
    (props.variant === "prep"
      ? "Décrivez votre idée, une question ou une hésitation…"
      : "Écrire à Nora dans ce projet…");

  function canAdmitSend(overrideText?: string): boolean {
    if (props.busy || composerLocked) return false;
    if (dictationActive && overrideText == null) return false;
    if (uploads.some((item) => item.status === "uploading")) return false;
    const text = (overrideText ?? props.draft).trim();
    return Boolean(
      text || hasDossier || stagedUploads.length > 0 || referencedSources.length > 0,
    );
  }

  async function uploadFiles(fileList: FileList | null) {
    if (!fileList || !props.preparationId || composerLocked || props.busy) return;
    const files = Array.from(fileList);
    for (const file of files) {
      const localId = `${file.name}-${file.size}-${Date.now()}-${Math.random()}`;
      setUploads((prev) => [
        ...prev,
        { localId, filename: file.name, byteSize: file.size, status: "uploading" },
      ]);
      try {
        const form = new FormData();
        form.set("file", file);
        const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/uploads`, {
          method: "POST",
          body: form,
        });
        const body = (await res.json()) as {
          uploadId?: string;
          status?: string;
          detectedFamily?: string;
          refusalMessage?: string;
        };
        setUploads((prev) => {
          const next = prev.map((item) =>
            item.localId === localId
              ? {
                  ...item,
                  uploadId: body.uploadId,
                  family: body.detectedFamily,
                  status: body.status === "STAGED" ? ("staged" as const) : ("refused" as const),
                  message: body.refusalMessage,
                }
              : item,
          );
          persistComposerUploads(scopeKey, next);
          return next;
        });
      } catch {
        setUploads((prev) =>
          prev.map((item) =>
            item.localId === localId ? { ...item, status: "error", message: "Envoi impossible." } : item,
          ),
        );
      }
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function removeUpload(item: ComposerImportedUpload) {
    if (item.uploadId && props.preparationId) {
      await fetch(
        `/api/preparations/${props.preparationId}/imported-sources/uploads/${item.uploadId}`,
        { method: "DELETE" },
      ).catch(() => undefined);
    }
    setUploads((prev) => {
      const next = prev.filter((row) => row.localId !== item.localId);
      persistComposerUploads(scopeKey, next);
      return next;
    });
  }

  async function emitSend(overrideText?: string) {
    if (!canAdmitSend(overrideText)) return;
    const submittedIds = stagedUploads.map((item) => item.uploadId!).filter(Boolean);
    const submittedUploads = uploads;
    const submittedRefs = referencedSources;
    setPendingImportedUploadIds(scopeKey, submittedIds);
    persistComposerUploads(scopeKey, uploads);
    // Visual composer clears on a valid send. The pending snapshot stays until ACK.
    setUploads([]);
    setReferencedSources([]);
    try {
      const admission = await props.onSend(overrideText);
      if (!admission || admission.status !== "ADMITTED") {
        const currentUploads = readComposerUploads(scopeKey);
        if (currentUploads.length === 0) {
          persistComposerUploads(scopeKey, submittedUploads);
          setUploads(submittedUploads);
        } else {
          setUploads(currentUploads);
        }
        const currentRefs = readReferencedImportedSources(scopeKey);
        setReferencedSources(currentRefs.length > 0 ? currentRefs : submittedRefs);
        return;
      }
      setUploads((prev) => {
        const submitted = new Set(submittedIds);
        const next = prev.filter((item) => !item.uploadId || !submitted.has(item.uploadId));
        persistComposerUploads(scopeKey, next);
        return next;
      });
      setReferencedSources(readReferencedImportedSources(scopeKey));
    } catch {
      const currentUploads = readComposerUploads(scopeKey);
      if (currentUploads.length === 0) {
        persistComposerUploads(scopeKey, submittedUploads);
        setUploads(submittedUploads);
      }
    }
  }

  function onTextareaKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (composerLocked || dictationActive) {
      e.preventDefault();
      return;
    }
    if (imeComposing || e.nativeEvent.isComposing) return;
    if (isMobile) return;
    if (e.key === "Enter" && !e.shiftKey && canAdmitSend()) {
      e.preventDefault();
      emitSend();
    }
  }

  const dictationControl = dictationMount ? (
    <ComposerDictationControl
      projectId={dictationProjectId}
      preparationId={dictationPreparationId}
      draft={props.draft}
      onDraft={props.onDraft}
      disabled={composerLocked || props.busy}
      enabled={props.dictationEnabled === true}
      onActiveChange={setDictationActive}
      errorSlot={dictationErrorSlot}
      sendLocked={composerLocked || props.busy || uploads.some((item) => item.status === "uploading")}
      hasAdmissibleAttachments={
        hasDossier || stagedUploads.length > 0 || referencedSources.length > 0
      }
      onSendFinalized={(finalDraft) => {
        props.onDraft(finalDraft);
        // Hand the canonical send path the final text immediately. Dictation UI
        // must not wait for Nora's cognitive turn; admission recovery stays in emitSend.
        void emitSend(finalDraft);
      }}
    />
  ) : null;

  const sharedTextareaProps = {
    ref: textareaRef,
    value: props.draft,
    onChange: (e: ChangeEvent<HTMLTextAreaElement>) => {
      if (composerLocked || dictationActive) return;
      props.onDraft(e.target.value);
    },
    placeholder,
    "aria-label": "Message à Nora" as const,
    rows: 1 as const,
    readOnly: composerLocked || dictationActive,
    "data-dictation-hide": dictationActive ? ("1" as const) : undefined,
    hidden: dictationActive,
    tabIndex: dictationActive ? -1 : 0,
    onCompositionStart: () => setImeComposing(true),
    onCompositionEnd: () => setImeComposing(false),
    onKeyDown: onTextareaKeyDown,
  };

  const prep = props.variant === "prep";

  return (
    <div
      className="fig-composer fig-travail-composer relative"
      data-testid={prep ? "prep-composer" : "nora-composer"}
      data-composer-surface={props.variant}
      data-composer-locked={composerLocked ? "1" : "0"}
      data-composer-expanded={props.draft.includes("\n") || props.draft.length > 80 ? "1" : "0"}
      data-dictation-active={dictationActive ? "1" : "0"}
    >
      {composerLocked ? (
        <div
          className="fig-travail-composer-lock absolute inset-0 z-10 flex items-center gap-3 rounded-xl px-4"
          style={{ background: "rgba(12, 16, 28, 0.72)" }}
          data-testid="composer-lock-overlay"
        >
          <svg
            className="shrink-0 text-[#7477ed]"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <div className="min-w-0 flex-1 text-xs text-[#a3b0c7]">
            <p className="font-semibold text-[#f3f5ff]" data-testid="composer-lock-title">
              Compositeur temporairement indisponible
            </p>
            <p data-testid="composer-lock-reason">
              {props.composerLockReason ||
                "Nora prépare la trajectoire — saisie et envoi désactivés jusqu'au résultat terminal."}
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 rounded border border-[#7477ed55] px-1.5 py-0.5 text-[#7477ed]"
            title={
              props.composerLockReason ||
              "Compositeur temporairement indisponible pendant la qualification de trajectoire."
            }
            aria-label={
              props.composerLockReason ||
              "Compositeur temporairement indisponible pendant la qualification de trajectoire."
            }
            data-testid="composer-lock-info"
          >
            i
          </button>
        </div>
      ) : null}
      {props.dossierAttachment?.attemptId ? (
        <div className="fig-dossier-attachment" data-testid="dossier-composer-attachment">
          <div className="fig-dossier-attachment-body">
            <p className="fig-dossier-attachment-label">
              {props.dossierAttachment.discussionIntent === "discuss-bilan" ? "Bilan joint" : "Réalisation jointe"}
            </p>
            <p className="fig-dossier-attachment-meta">
              {props.dossierAttachment.displayTitle || "Réalisation"}
              {props.dossierAttachment.contractVersion != null
                ? ` · Contrat V${props.dossierAttachment.contractVersion}`
                : ""}
            </p>
          </div>
          <button
            type="button"
            className="fig-dossier-attachment-remove"
            data-testid="dossier-composer-attachment-remove"
            disabled={composerLocked || props.busy}
            onClick={() => props.onRemoveDossierAttachment?.()}
            aria-label="Retirer la référence du bilan"
          >
            Retirer
          </button>
        </div>
      ) : null}
      {referencedSources.length > 0 ? (
        <ul className="fig-imported-uploads" data-testid="composer-referenced-sources">
          {referencedSources.map((item) => (
            <li key={item.sourceId} data-status="referenced">
              <ImportedSourceChip
                filename={item.filename}
                family={item.family}
                onRemove={() => {
                  const next = referencedSources.filter((row) => row.sourceId !== item.sourceId);
                  writeReferencedImportedSources(scopeKey, next);
                  setReferencedSources(next);
                }}
              />
            </li>
          ))}
        </ul>
      ) : null}
      {uploads.length > 0 ? (
        <ul className="fig-imported-uploads" data-testid="composer-imported-uploads">
          {uploads.map((item) => (
            <li key={item.localId} data-status={item.status}>
              <ImportedSourceChip
                filename={item.filename}
                family={item.family}
                statusLabel={
                  item.status === "uploading"
                    ? "Envoi…"
                    : item.status === "refused"
                      ? item.message || "Refusé"
                      : item.status === "error"
                        ? item.message || "Échec"
                        : null
                }
                onRemove={() => void removeUpload(item)}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <div className="fig-travail-composer-row">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          hidden
          data-testid="composer-file-input"
          onChange={(e) => void uploadFiles(e.target.files)}
        />
        <button
          type="button"
          className="fig-travail-composer-plus"
          data-testid="composer-add-files"
          aria-label="Ajouter des fichiers"
          disabled={composerLocked || props.busy || dictationActive || !props.preparationId}
          data-dictation-hide={dictationActive ? "1" : undefined}
          onClick={() => fileInputRef.current?.click()}
        >
          +
        </button>
        <textarea
          {...sharedTextareaProps}
          className="fig-travail-composer-input"
          data-testid={prep ? "prep-draft" : "thread-draft"}
          disabled={composerLocked}
          aria-disabled={composerLocked || dictationActive}
        />
        {dictationControl}
        <button
          type="button"
          className="fig-travail-composer-send"
          disabled={sendDisabled}
          onClick={() => {
            if (canAdmitSend()) emitSend();
          }}
          data-testid={prep ? "prep-send" : "thread-send"}
          aria-label="Envoyer"
          data-dictation-hide={dictationActive ? "1" : undefined}
          hidden={dictationActive}
          tabIndex={dictationActive ? -1 : 0}
        >
          <img
            src="/figma-dictation/send.svg"
            alt=""
            width={20}
            height={20}
            aria-hidden
            className="fig-travail-composer-send-icon"
          />
        </button>
      </div>
      <div ref={setDictationErrorSlot} className="fig-dictation-error-slot" />
      {props.status ? (
        /échec|erreur|indisponible|délai|conservée|réconcil/i.test(props.status) ? (
          <p className="fig-nora-activity" data-testid="thread-system-notice" role="status">
            {props.status}
          </p>
        ) : (
          <p className="sr-only" data-testid="thread-nora-status" role="status">
            {props.status}
          </p>
        )
      ) : null}
    </div>
  );
}
