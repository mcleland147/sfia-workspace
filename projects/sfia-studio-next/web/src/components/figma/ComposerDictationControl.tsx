"use client";

/**
 * ML3 — dictation control; composer morphs in-place (Figma itgvCulInEnFY6DvgIegvP).
 * Idle: mic only in row. Active: full shell replaces row content (parent hides siblings).
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  finalizeEditedDictation,
  reconcileProviderUpdate,
} from "@/domains/conversation/composer-dictation-reconcile";

export const COMPOSER_FIELD_MIN_PX = 24;
export const DICTATION_FIELD_MIN_PX = 44;
const COMPOSER_FIELD_MAX_VH = 0.36;
const COMPOSER_FIELD_MAX_PX = 280;
export const WAVE_FLOOR = 0.12;
/** Historical presentation length; live rendering now follows available width. */
export const WAVE_BARS = 36;
export const WAVE_BAR_WIDTH_PX = 3;
export const WAVE_BAR_GAP_PX = 3;
export const WAVE_BARS_MIN = 12;

export function composerFieldBox(input: {
  scrollHeight: number;
  viewportHeight: number;
  minPx?: number;
}): { height: number; overflowY: "auto" | "hidden" } {
  const min = input.minPx ?? COMPOSER_FIELD_MIN_PX;
  const max = Math.min(input.viewportHeight * COMPOSER_FIELD_MAX_VH, COMPOSER_FIELD_MAX_PX);
  const height = Math.min(Math.max(input.scrollHeight, min), max);
  return { height, overflowY: input.scrollHeight > max ? "auto" : "hidden" };
}

/** Grow and shrink a textarea. Selection is restored outside an IME composition. */
export function applyComposerFieldBox(
  el: HTMLTextAreaElement | null,
  minPx: number = COMPOSER_FIELD_MIN_PX,
  preserveSelection = true,
): void {
  if (!el || typeof window === "undefined") return;
  // A hidden field reports a zero scroll height. Measuring it would lock the
  // classic composer at one line after dictation returns the final text.
  if (el.hidden) return;
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const scroll = el.scrollTop;
  const atEnd = start === el.value.length && end === el.value.length;
  el.style.height = "auto";
  const box = composerFieldBox({
    scrollHeight: el.scrollHeight,
    viewportHeight: window.innerHeight,
    minPx,
  });
  el.style.height = `${box.height}px`;
  el.style.overflowY = box.overflowY;
  if (!preserveSelection || start == null || end == null) return;
  el.setSelectionRange(start, end);
  if (!atEnd) el.scrollTop = scroll;
}

export function timeDomainRms(samples: ArrayLike<number>): number {
  const count = samples.length;
  if (!count) return 0;
  let sum = 0;
  for (let i = 0; i < count; i += 1) {
    const centered = ((samples[i] ?? 128) - 128) / 128;
    sum += centered * centered;
  }
  return Math.sqrt(sum / count);
}

export function waveLevelFromRms(rms: number): number {
  if (!Number.isFinite(rms) || rms <= 0) return WAVE_FLOOR;
  return Math.max(WAVE_FLOOR, Math.min(1, rms * 4));
}

export function pushWaveSample(history: readonly number[], level: number): number[] {
  const next = history.slice(1);
  next.push(level);
  return next;
}

export function holdWaveLevel(length: number, level: number): number[] {
  return Array.from({ length }, () => level);
}

export function waveBarCountForWidth(widthPx: number): number {
  if (!Number.isFinite(widthPx) || widthPx <= 0) return WAVE_BARS;
  const stride = WAVE_BAR_WIDTH_PX + WAVE_BAR_GAP_PX;
  return Math.max(WAVE_BARS_MIN, Math.floor((widthPx + WAVE_BAR_GAP_PX) / stride));
}

export function resizeWaveHistory(
  history: readonly number[],
  length: number,
  floor: number = WAVE_FLOOR,
): number[] {
  if (length <= 0) return [];
  if (history.length === length) return [...history];
  if (history.length > length) return history.slice(history.length - length);
  return [...holdWaveLevel(length - history.length, floor), ...history];
}

/** Visible transcription uses a downward chevron; hidden uses an upward chevron. */
export function dictationToggleIcon(transcriptionHidden: boolean): "collapse" | "expand" {
  return transcriptionHidden ? "collapse" : "expand";
}

export function canAutoSendFinalizedDictation(input: {
  ok: boolean;
  partial: boolean;
  draft: string;
  hasAdmissibleAttachments: boolean;
}): boolean {
  if (!input.ok || input.partial) return false;
  return Boolean(input.draft.trim()) || input.hasAdmissibleAttachments;
}

/** Drain is complete only when every expected audio segment was acknowledged. */
export function dictationDrainAdmitsFinalize(input: {
  uploadFailed: boolean;
  expectedSeq: number;
  lastAckedSeq: number;
}): boolean {
  if (input.uploadFailed) return false;
  if (input.expectedSeq <= 0) return input.lastAckedSeq < 0;
  return input.lastAckedSeq === input.expectedSeq - 1;
}

/** A server finalize success cannot hide a lost, refused or interrupted last segment. */
export function dictationFinalizeAdmission(input: {
  drainOk: boolean;
  finalizeOk: boolean;
  partial: boolean;
  aborted: boolean;
}): { ok: boolean; partial: boolean } {
  if (input.aborted || !input.drainOk || !input.finalizeOk || input.partial) {
    return { ok: false, partial: true };
  }
  return { ok: true, partial: false };
}

export type ComposerDictationControlProps = {
  projectId?: string;
  preparationId?: string;
  draft: string;
  onDraft: (next: string) => void;
  disabled?: boolean;
  enabled?: boolean;
  onActiveChange?: (active: boolean) => void;
  errorSlot?: HTMLElement | null;
  sendLocked?: boolean;
  hasAdmissibleAttachments?: boolean;
  onSendFinalized?: (finalDraft: string) => void | Promise<void>;
};

/** Project dictation wins over preparation when both ids are present (shared composer). */
export function dictationApiBase(input: {
  projectId?: string;
  preparationId?: string;
}): string | null {
  if (input.projectId) {
    return `/api/projects/${encodeURIComponent(input.projectId)}/dictation`;
  }
  if (input.preparationId) {
    return `/api/preparations/${encodeURIComponent(input.preparationId)}/dictation`;
  }
  return null;
}

function dictationConversationKey(props: ComposerDictationControlProps): string {
  return (props.projectId || props.preparationId || "dictation").slice(0, 120);
}

type UiPhase = "idle" | "requesting" | "listening" | "finalizing" | "sending" | "error";

const AUDIO_QUEUE_MAX = 8;
const FIGMA_DICTATION = "/figma-dictation";

function formatElapsed(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function floatTo16BitPCM(input: Float32Array): ArrayBuffer {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]!));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return buffer;
}

function downsampleTo24k(
  input: Float32Array,
  inputSampleRate: number,
): Float32Array {
  if (inputSampleRate === 24000) return input;
  const ratio = inputSampleRate / 24000;
  const outLen = Math.floor(input.length / ratio);
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    out[i] = input[Math.floor(i * ratio)] ?? 0;
  }
  return out;
}

function bufToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]!);
  return btoa(binary);
}

function assembleClientTranscript(input: {
  itemOrder: string[];
  finalByItem: Record<string, string>;
  provisionalByItem: Record<string, string>;
}): string {
  const parts: string[] = [];
  for (const id of input.itemOrder) {
    const t = (
      input.finalByItem[id] ||
      input.provisionalByItem[id] ||
      ""
    ).trim();
    if (t) parts.push(t);
  }
  return parts.join(" ");
}

function figmaState(
  phase: UiPhase,
  provisionalHidden: boolean,
): string | undefined {
  if (phase === "requesting") return "connexion";
  if (phase === "listening") {
    return provisionalHidden ? "masquée" : "écoute-visible";
  }
  if (phase === "finalizing" || phase === "sending") return "finalisation";
  if (phase === "error") return "interruption";
  return undefined;
}

/** Map server/admission codes to explicit pilot-facing French errors (MP-06 DET). */
export function dictationClientErrorMessage(input: {
  code?: string | null;
  message?: string | null;
  fallback?: string;
}): string {
  const code = (input.code || "").trim();
  const raw = (input.message || "").trim();
  const fromCode =
    code === "SESSION_OPEN_TIMEOUT" ||
    raw === "SESSION_OPEN_TIMEOUT" ||
    code === "REALTIME_OPEN_TIMEOUT"
      ? "Connexion dictée expirée — réessayez ou utilisez le clavier"
      : code === "TRANSPORT_OPEN_FAILED"
        ? "Transport dictée indisponible — réessayez ou utilisez le clavier"
        : code === "TRANSPORT_CLOSED" || code === "TRANSPORT_ERROR"
          ? "La connexion de dictée s'est interrompue — réessayez ou utilisez le clavier"
        : code === "SESSION_PARAMETER_INVALID"
          ? "La configuration de la dictée a été refusée — réessayez ou utilisez le clavier"
          : code === "MODEL_UNAVAILABLE"
            ? "Le modèle de dictée n'est pas disponible"
            : code === "AUTHENTICATION" || code === "PROVIDER_PERMISSION"
              ? "Dictée indisponible (accès fournisseur refusé)"
              : code === "TRANSCRIPTION_FAILED"
                ? "La transcription n'a pas abouti — le brouillon est conservé"
                : code === "PROVIDER_ERROR"
                  ? "La dictée n'a pas pu démarrer — réessayez ou utilisez le clavier"
        : code === "FLAG_OFF"
          ? "Dictée non activée sur cet environnement"
          : code === "CONCURRENCY_LIMIT"
            ? "Une dictée est déjà en cours"
            : code === "FIXTURE_NOT_ADMITTED" || code === "SUBSTITUTED_TRANSPORT_MISSING"
              ? "Dictée de test non admise sur cet environnement"
              : code === "TRANSPORT_UNKNOWN"
                ? "Configuration dictée incohérente"
                : code === "NO_PROVIDER_KEY" || code === "LANE_GUARD"
                  ? "Dictée indisponible (clé ou voie non admise)"
                  : code === "INVALID_SCOPE" || code === "FORBIDDEN"
                    ? "Dictée refusée pour ce contexte"
                    : code === "PROOF_PROVIDER_OPEN_EXHAUSTED" ||
                        raw === "Bounded proof allows one provider opening for this process."
                      ? "Une dictée d'essai a déjà été ouverte sur ce processus. Le clavier reste disponible."
                      : "";
  if (fromCode) return fromCode;
  if (raw && raw !== code) return raw.slice(0, 160);
  if (code) return code.slice(0, 160);
  return input.fallback || "Impossible de démarrer la dictée";
}

/**
 * getUserMedia failures stay distinct. A permission refusal is not the same
 * as a missing device, a busy device, or an insecure context.
 */
export function microphoneStartFailureMessage(error: unknown): string {
  const name =
    error instanceof DOMException || error instanceof Error ? error.name : "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return "Microphone refusé par le navigateur pour cette adresse. Autorisez-le, puis réessayez. Le clavier reste disponible.";
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return "Aucun microphone détecté. Vérifiez le périphérique, puis réessayez. Le clavier reste disponible.";
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return "Le microphone est occupé ou illisible. Fermez l'autre application qui l'utilise, puis réessayez.";
  }
  if (name === "SecurityError") {
    return "Le navigateur bloque le microphone hors contexte sécurisé. Ouvrez Studio sur http://127.0.0.1:3100.";
  }
  if (name === "AbortError") {
    return "La demande de microphone a été interrompue. Réessayez. Le clavier reste disponible.";
  }
  if (name === "OverconstrainedError") {
    return "Le microphone ne correspond pas aux contraintes demandées. Réessayez. Le clavier reste disponible.";
  }
  const detail = error instanceof Error ? error.message.trim() : "";
  if (detail) {
    return `La dictée n'a pas démarré (${name || "erreur"}) : ${detail}`.slice(0, 180);
  }
  return "Impossible de démarrer la dictée. Réessayez. Le clavier reste disponible.";
}

export function ComposerDictationControl(props: ComposerDictationControlProps) {
  const apiBase = useMemo(
    () => dictationApiBase({ projectId: props.projectId, preparationId: props.preparationId }),
    [props.projectId, props.preparationId],
  );
  const [phase, setPhase] = useState<UiPhase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [provisionalHidden, setProvisionalHidden] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [unrecoveredNote, setUnrecoveredNote] = useState<string[]>([]);
  const [barHeights, setBarHeights] = useState<number[]>(() =>
    holdWaveLevel(WAVE_BARS, WAVE_FLOOR),
  );
  const [waveBarCount, setWaveBarCount] = useState(WAVE_BARS);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [baselineSnapshot, setBaselineSnapshot] = useState("");

  const sessionIdRef = useRef<string | null>(null);
  const baselineRef = useRef("");
  const mediaRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const esRef = useRef<EventSource | null>(null);
  const provisionalByItemRef = useRef<Record<string, string>>({});
  const finalByItemRef = useRef<Record<string, string>>({});
  const itemOrderRef = useRef<string[]>([]);
  const providerTextRef = useRef("");
  const editedTextRef = useRef("");
  const unrecoveredRef = useRef<string[]>([]);
  const pendingProviderRef = useRef<string | null>(null);
  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const composingRef = useRef(false);
  const insertOffsetRef = useRef(0);
  const sessionStartRef = useRef<number | null>(null);
  const captureStoppedRef = useRef(false);

  const seqRef = useRef(0);
  const lastAckedSeqRef = useRef(-1);
  const uploadFailedRef = useRef(false);
  const uploadChainRef = useRef(Promise.resolve());
  const pendingUploadsRef = useRef(0);
  /** Bumps on cancel/unmount so late async starts cannot re-enter listening. */
  const generationRef = useRef(0);
  const intentLockRef = useRef(false);
  const waveBarCountRef = useRef(WAVE_BARS);
  const waveRef = useRef<HTMLDivElement | null>(null);
  const historyRef = useRef<number[]>(holdWaveLevel(WAVE_BARS, WAVE_FLOOR));

  const shellActive =
    phase === "requesting" ||
    phase === "listening" ||
    phase === "finalizing" ||
    phase === "sending";

  useEffect(() => {
    props.onActiveChange?.(shellActive);
  }, [shellActive, props.onActiveChange]);

  useEffect(() => {
    const el = editorRef.current;
    if (!el || composingRef.current) return;
    if (el.value !== editedTextRef.current) el.value = editedTextRef.current;
  }, [sessionKey, phase]);

  const failCapture = useCallback(
    (message: string) => {
      captureStoppedRef.current = true;
      setError(message);
      setPhase("error");
    },
    [],
  );

  const resetEditing = useCallback(() => {
    providerTextRef.current = "";
    editedTextRef.current = "";
    unrecoveredRef.current = [];
    pendingProviderRef.current = null;
    composingRef.current = false;
    setUnrecoveredNote([]);
  }, []);

  const writeEditor = useCallback((next: string) => {
    editedTextRef.current = next;
    const el = editorRef.current;
    if (!el || composingRef.current || el.value === next) return;
    const start = el.selectionStart ?? next.length;
    const end = el.selectionEnd ?? next.length;
    const atEnd = start === el.value.length && end === el.value.length;
    const scroll = el.scrollTop;
    const parent = el.parentElement;
    const parentScroll = parent?.scrollTop ?? 0;
    el.value = next;
    if (atEnd) {
      el.setSelectionRange(next.length, next.length);
    } else {
      el.setSelectionRange(Math.min(start, next.length), Math.min(end, next.length));
      el.scrollTop = scroll;
      if (parent) parent.scrollTop = parentScroll;
    }
    applyComposerFieldBox(el, DICTATION_FIELD_MIN_PX, true);
  }, []);

  const applyProviderText = useCallback(
    (next: string) => {
      if (composingRef.current) {
        pendingProviderRef.current = next;
        return;
      }
      const result = reconcileProviderUpdate({
        previousProvider: providerTextRef.current,
        nextProvider: next,
        edited: editedTextRef.current,
      });
      providerTextRef.current = next;
      if (result.unrecovered.length > 0) {
        const seen = new Set(unrecoveredRef.current);
        for (const item of result.unrecovered) {
          if (!seen.has(item)) {
            seen.add(item);
            unrecoveredRef.current.push(item);
          }
        }
        setUnrecoveredNote([...unrecoveredRef.current]);
      }
      writeEditor(result.text);
    },
    [writeEditor],
  );

  const stopMedia = useCallback(() => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    try {
      processorRef.current?.disconnect();
    } catch {
      /* */
    }
    processorRef.current = null;
    captureStoppedRef.current = true;
    try {
      analyserRef.current?.disconnect();
    } catch {
      /* */
    }
    analyserRef.current = null;
    mediaRef.current?.getTracks().forEach((t) => t.stop());
    mediaRef.current = null;
    void audioCtxRef.current?.close().catch(() => undefined);
    audioCtxRef.current = null;
    esRef.current?.close();
    esRef.current = null;
    const floor = holdWaveLevel(waveBarCountRef.current, WAVE_FLOOR);
    historyRef.current = floor;
    setBarHeights(floor);
  }, []);

  useEffect(() => {
    const el = waveRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const apply = () => {
      const next = waveBarCountForWidth(el.clientWidth);
      if (next === waveBarCountRef.current) return;
      waveBarCountRef.current = next;
      setWaveBarCount(next);
      const resized = resizeWaveHistory(historyRef.current, next);
      historyRef.current = resized;
      setBarHeights(resized);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, [phase]);

  // C.5 — unmount isolates session: bump generation, cancel remote, free mic/AudioContext/SSE.
  useEffect(() => {
    return () => {
      generationRef.current += 1;
      const sid = sessionIdRef.current;
      sessionIdRef.current = null;
      stopMedia();
      if (sid && apiBase) {
        void fetch(`${apiBase}/sessions/${encodeURIComponent(sid)}/cancel`, {
          method: "POST",
          keepalive: true,
        }).catch(() => undefined);
      }
    };
  }, [apiBase, stopMedia]);

  const drainUploads = useCallback(async () => {
    await uploadChainRef.current;
    return dictationDrainAdmitsFinalize({
      uploadFailed: uploadFailedRef.current,
      expectedSeq: seqRef.current,
      lastAckedSeq: lastAckedSeqRef.current,
    });
  }, []);

  const enqueueAudio = useCallback(
    (pcmBase64: string) => {
      const sid = sessionIdRef.current;
      if (!sid || captureStoppedRef.current || !apiBase) return;

      if (pendingUploadsRef.current >= AUDIO_QUEUE_MAX) {
        pendingUploadsRef.current = 0;
        uploadFailedRef.current = true;
        uploadChainRef.current = Promise.resolve();
        failCapture("File audio saturé — dictée interrompue");
        stopMedia();
        const overflowSid = sessionIdRef.current;
        if (overflowSid) {
          void fetch(
            `${apiBase}/sessions/${encodeURIComponent(overflowSid)}/cancel`,
            { method: "POST" },
          ).catch(() => undefined);
          sessionIdRef.current = null;
        }
        return;
      }

      const seq = seqRef.current;
      seqRef.current += 1;
      pendingUploadsRef.current += 1;

      uploadChainRef.current = uploadChainRef.current
        .then(async () => {
          if (!sessionIdRef.current) return;
          try {
            const res = await fetch(
              `${apiBase}/sessions/${encodeURIComponent(sid)}/audio`,
              {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ pcmBase64, seq }),
                keepalive: true,
              },
            );
            if (!res.ok) {
              uploadFailedRef.current = true;
              if (!captureStoppedRef.current) {
                failCapture("Envoi audio refusé");
                stopMedia();
                const badSid = sessionIdRef.current;
                if (badSid) {
                  await fetch(`${apiBase}/sessions/${encodeURIComponent(badSid)}/cancel`, {
                    method: "POST",
                  }).catch(() => undefined);
                  sessionIdRef.current = null;
                }
              }
            } else {
              lastAckedSeqRef.current = Math.max(lastAckedSeqRef.current, seq);
            }
          } catch {
            uploadFailedRef.current = true;
            if (!captureStoppedRef.current) {
              failCapture("Envoi audio interrompu");
              stopMedia();
            }
          } finally {
            pendingUploadsRef.current = Math.max(0, pendingUploadsRef.current - 1);
          }
        })
        .catch(() => undefined);
    },
    [apiBase, failCapture, stopMedia],
  );

  const cancelSessionRemote = useCallback(
    async (sid: string | null) => {
      if (!sid || !apiBase) return;
      await fetch(`${apiBase}/sessions/${encodeURIComponent(sid)}/cancel`, {
        method: "POST",
      }).catch(() => undefined);
    },
    [apiBase],
  );

  const startListening = useCallback(async () => {
    if (props.disabled || props.enabled === false || !apiBase) return;
    const gen = ++generationRef.current;
    intentLockRef.current = false;
    setError(null);
    setPhase("requesting");
    resetEditing();
    setSessionKey((current) => current + 1);
    provisionalByItemRef.current = {};
    finalByItemRef.current = {};
    itemOrderRef.current = [];
    setProvisionalHidden(false);
    baselineRef.current = props.draft;
    insertOffsetRef.current = props.draft.length;
    setBaselineSnapshot(props.draft);
    captureStoppedRef.current = false;
    seqRef.current = 0;
    lastAckedSeqRef.current = -1;
    uploadFailedRef.current = false;
    uploadChainRef.current = Promise.resolve();
    pendingUploadsRef.current = 0;
    sessionStartRef.current = null;

    const aborted = () => generationRef.current !== gen;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      if (aborted()) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      mediaRef.current = stream;

      const createRes = await fetch(`${apiBase}/sessions`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          baselineDraft: props.draft,
          insertOffset: props.draft.length,
          conversationKey: dictationConversationKey(props),
        }),
      });
      if (aborted()) {
        stopMedia();
        const early = (await createRes.json().catch(() => null)) as {
          sessionId?: string;
        } | null;
        if (early?.sessionId) {
          void cancelSessionRemote(early.sessionId);
        }
        setPhase("idle");
        return;
      }
      const created = (await createRes.json()) as {
        ok?: boolean;
        sessionId?: string;
        code?: string;
        message?: string;
      };
      if (!createRes.ok || !created.ok || !created.sessionId) {
        stopMedia();
        setPhase("error");
        setError(
          dictationClientErrorMessage({
            code: created.code,
            message: created.message,
            fallback: "Session refusée",
          }),
        );
        return;
      }
      if (aborted()) {
        stopMedia();
        void cancelSessionRemote(created.sessionId);
        setPhase("idle");
        return;
      }
      sessionIdRef.current = created.sessionId;
      sessionStartRef.current = Date.now();

      const es = new EventSource(
        `${apiBase}/sessions/${encodeURIComponent(created.sessionId)}/events`,
      );
      esRef.current = es;
      es.onerror = () => {
        if (aborted() || captureStoppedRef.current) return;
        // EventSource also errors during reconnect — only fail when permanently closed.
        if (es.readyState !== EventSource.CLOSED) return;
        failCapture("Flux dictée interrompu — réessayez ou utilisez le clavier");
        stopMedia();
        void cancelSessionRemote(sessionIdRef.current);
        sessionIdRef.current = null;
      };
      es.onmessage = (msg) => {
        if (aborted()) return;
        try {
          const ev = JSON.parse(msg.data) as {
            type?: string;
            itemId?: string;
            delta?: string;
            transcript?: string;
            message?: string;
            code?: string;
          };
          if (ev.type === "transcript.delta" && ev.delta && ev.itemId) {
            if (!itemOrderRef.current.includes(ev.itemId)) {
              itemOrderRef.current.push(ev.itemId);
            }
            provisionalByItemRef.current[ev.itemId] =
              (provisionalByItemRef.current[ev.itemId] || "") + ev.delta;
            applyProviderText(
              assembleClientTranscript({
                itemOrder: itemOrderRef.current,
                finalByItem: finalByItemRef.current,
                provisionalByItem: provisionalByItemRef.current,
              }),
            );
          }
          if (ev.type === "transcript.completed" && ev.transcript && ev.itemId) {
            if (!itemOrderRef.current.includes(ev.itemId)) {
              itemOrderRef.current.push(ev.itemId);
            }
            delete provisionalByItemRef.current[ev.itemId];
            finalByItemRef.current[ev.itemId] = ev.transcript;
            applyProviderText(
              assembleClientTranscript({
                itemOrder: itemOrderRef.current,
                finalByItem: finalByItemRef.current,
                provisionalByItem: provisionalByItemRef.current,
              }),
            );
          }
          if (ev.type === "session.error") {
            setError(
              dictationClientErrorMessage({
                code: ev.code,
                message: ev.message,
                fallback: "Erreur de dictée",
              }),
            );
            setPhase("error");
            stopMedia();
            void cancelSessionRemote(sessionIdRef.current);
            sessionIdRef.current = null;
          }
          if (ev.type === "session.expired") {
            setError("Session expirée — la dictée a été interrompue");
            setPhase("error");
            stopMedia();
            sessionIdRef.current = null;
          }
        } catch {
          /* */
        }
      };

      const audioCtx = new AudioContext();
      if (aborted()) {
        void audioCtx.close().catch(() => undefined);
        stopMedia();
        void cancelSessionRemote(created.sessionId);
        sessionIdRef.current = null;
        setPhase("idle");
        return;
      }
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      source.connect(analyser);

      const processor = audioCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;
      const mute = audioCtx.createGain();
      mute.gain.value = 0;
      source.connect(processor);
      processor.connect(mute);
      mute.connect(audioCtx.destination);
      processor.onaudioprocess = (e) => {
        if (captureStoppedRef.current || aborted()) return;
        const input = e.inputBuffer.getChannelData(0);
        const down = downsampleTo24k(input, audioCtx.sampleRate);
        const pcm = floatTo16BitPCM(down);
        enqueueAudio(bufToBase64(pcm));
      };

      if (aborted()) {
        stopMedia();
        void cancelSessionRemote(created.sessionId);
        sessionIdRef.current = null;
        setPhase("idle");
        return;
      }
      // C.4 — analyser wave only after listening is established (not during connexion).
      setPhase("listening");
      const timeData = new Uint8Array(analyser.fftSize);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let history = holdWaveLevel(waveBarCountRef.current, WAVE_FLOOR);
      historyRef.current = history;
      let lastSample = 0;
      const tick = (now: number) => {
        if (aborted() || captureStoppedRef.current) return;
        if (now - lastSample >= 50) {
          lastSample = now;
          if (sessionStartRef.current != null) {
            setElapsedMs(Date.now() - sessionStartRef.current);
          }
          analyser.getByteTimeDomainData(timeData);
          const level = waveLevelFromRms(timeDomainRms(timeData));
          const count = waveBarCountRef.current;
          history = resizeWaveHistory(history, count);
          history = reduceMotion ? holdWaveLevel(count, level) : pushWaveSample(history, level);
          historyRef.current = history;
          setBarHeights(history);
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch (e) {
      if (aborted()) {
        setPhase("idle");
        return;
      }
      stopMedia();
      setPhase("error");
      const name = e instanceof Error ? e.name : "unknown";
      console.info("[composer-dictation] start failed", { name });
      setError(microphoneStartFailureMessage(e));
    }
  }, [
    cancelSessionRemote,
    enqueueAudio,
    failCapture,
    props.disabled,
    props.enabled,
    props.draft,
    apiBase,
    applyProviderText,
    resetEditing,
    stopMedia,
  ]);

  const cancel = useCallback(async () => {
    generationRef.current += 1;
    intentLockRef.current = false;
    const sid = sessionIdRef.current;
    stopMedia();
    await cancelSessionRemote(sid);
    props.onDraft(baselineRef.current);
    sessionIdRef.current = null;
    resetEditing();
    provisionalByItemRef.current = {};
    finalByItemRef.current = {};
    itemOrderRef.current = [];
    setPhase("idle");
    setError(null);
    sessionStartRef.current = null;
    setElapsedMs(0);
  }, [cancelSessionRemote, props, resetEditing, stopMedia]);

  const finalizeCapture = useCallback(async (): Promise<{
    draft: string;
    partial: boolean;
    ok: boolean;
    aborted: boolean;
  } | null> => {
    const sid = sessionIdRef.current;
    if (!sid || !apiBase) return null;
    const gen = generationRef.current;
    stopMedia();
    try {
      const drainOk = await drainUploads();
      if (generationRef.current !== gen) {
        return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
      }
      const res = await fetch(`${apiBase}/sessions/${encodeURIComponent(sid)}/finalize`, {
        method: "POST",
      });
      if (generationRef.current !== gen) {
        return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
      }
      const body = (await res.json()) as {
        ok?: boolean;
        draft?: string;
        transcript?: string;
        partial?: boolean;
        code?: string;
        message?: string;
      };
      const outcome = finalizeEditedDictation({
        baseline: baselineRef.current,
        insertOffset: insertOffsetRef.current,
        previousProvider: providerTextRef.current,
        serverTranscript: typeof body.transcript === "string" ? body.transcript : null,
        edited: editorRef.current?.value ?? editedTextRef.current,
        serverPartial: Boolean(body.partial) || !body.ok || !drainOk,
        unrecovered: unrecoveredRef.current,
      });
      props.onDraft(outcome.draft);
      const admitted = dictationFinalizeAdmission({
        drainOk,
        finalizeOk: Boolean(res.ok && body.ok),
        partial: outcome.partial,
        aborted: false,
      });
      if (!drainOk) {
        setError("Dernier segment audio non transmis — le texte récupérable est conservé, sans envoi automatique");
      } else if (!res.ok || !body.ok) {
        setError(
          dictationClientErrorMessage({
            code: body.code,
            message: body.message,
            fallback: "Finalisation refusée — le texte corrigé est conservé",
          }),
        );
      } else if (outcome.partial) {
        const complement = outcome.unrecovered.join(" · ");
        setError(
          complement
            ? `Transcription partielle — vos corrections sont conservées. Complément non fusionné : ${complement}`.slice(
                0,
                400,
              )
            : "Transcription partielle — vérifiez le texte",
        );
      } else {
        setError(null);
      }
      return {
        draft: outcome.draft,
        partial: admitted.partial,
        ok: admitted.ok,
        aborted: false,
      };
    } catch {
      if (generationRef.current !== gen) {
        return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
      }
      const outcome = finalizeEditedDictation({
        baseline: baselineRef.current,
        insertOffset: insertOffsetRef.current,
        previousProvider: providerTextRef.current,
        serverTranscript: null,
        edited: editorRef.current?.value ?? editedTextRef.current,
        serverPartial: true,
        unrecovered: unrecoveredRef.current,
      });
      props.onDraft(outcome.draft);
      setError("Finalisation interrompue — le texte corrigé est conservé");
      return { draft: outcome.draft, partial: true, ok: false, aborted: false };
    }
  }, [apiBase, drainUploads, props, stopMedia]);

  const releaseSessionUi = useCallback(() => {
    sessionIdRef.current = null;
    resetEditing();
    provisionalByItemRef.current = {};
    finalByItemRef.current = {};
    itemOrderRef.current = [];
    setPhase("idle");
    sessionStartRef.current = null;
    setElapsedMs(0);
    intentLockRef.current = false;
  }, [resetEditing]);

  const finalize = useCallback(async () => {
    if (intentLockRef.current || phase === "finalizing" || phase === "sending") return;
    intentLockRef.current = true;
    setPhase("finalizing");
    const outcome = await finalizeCapture();
    if (!outcome || outcome.aborted) {
      intentLockRef.current = false;
      return;
    }
    releaseSessionUi();
  }, [finalizeCapture, phase, releaseSessionUi]);

  const sendFromDictation = useCallback(async () => {
    if (intentLockRef.current || phase !== "listening" || props.sendLocked) return;
    if (!props.onSendFinalized) return;
    intentLockRef.current = true;
    setPhase("sending");
    const gen = generationRef.current;
    const outcome = await finalizeCapture();
    if (!outcome || outcome.aborted || generationRef.current !== gen) {
      intentLockRef.current = false;
      return;
    }
    if (
      !canAutoSendFinalizedDictation({
        ok: outcome.ok,
        partial: outcome.partial,
        draft: outcome.draft,
        hasAdmissibleAttachments: Boolean(props.hasAdmissibleAttachments),
      })
    ) {
      releaseSessionUi();
      return;
    }
    try {
      // Release the dictation shell as soon as the canonical send path has been
      // handed the final draft. Nora's cognitive turn continues under busy lock.
      const handoff = Promise.resolve(props.onSendFinalized(outcome.draft));
      if (generationRef.current === gen) releaseSessionUi();
      await handoff;
    } catch {
      if (generationRef.current === gen) releaseSessionUi();
      else intentLockRef.current = false;
    }
  }, [
    finalizeCapture,
    phase,
    props.hasAdmissibleAttachments,
    props.onSendFinalized,
    props.sendLocked,
    releaseSessionUi,
  ]);

  const hasBaseline = shellActive && baselineSnapshot.trim().length > 0;
  const showConnexion = phase === "requesting";
  const showWave = phase === "listening";

  const dataFigmaState = useMemo(
    () => figmaState(phase, provisionalHidden),
    [phase, provisionalHidden],
  );

  if (shellActive) {
    return (
      <div
        className="fig-dictation-shell"
        data-testid="composer-dictation"
        data-phase={phase}
        data-figma-state={dataFigmaState}
        role="status"
        aria-live="polite"
      >
        <div className="fig-dictation-shell-content">
          {showConnexion ? (
            <div className="fig-dictation-connexion" data-testid="dictation-connexion">
              <img
                src={`${FIGMA_DICTATION}/loading.svg`}
                alt=""
                width={16}
                height={16}
                aria-hidden
                className="fig-dictation-connexion-icon"
              />
              <span>Connexion du microphone…</span>
            </div>
          ) : null}

          {hasBaseline ? (
            <>
              <p className="fig-dictation-label">Brouillon existant · conservé</p>
              <p className="fig-dictation-baseline" data-testid="dictation-baseline">
                {baselineSnapshot}
              </p>
            </>
          ) : null}

          <div className="fig-dictation-transcript-head">
            <p className="fig-dictation-label">Transcription — vous pouvez corriger</p>
            <button
              type="button"
              className="fig-dictation-cmd-toggle"
              data-testid="dictation-toggle-text"
              aria-label={
                provisionalHidden
                  ? "Afficher la transcription"
                  : "Masquer la transcription"
              }
              aria-expanded={!provisionalHidden}
              aria-pressed={provisionalHidden}
              onClick={() => setProvisionalHidden((v) => !v)}
              disabled={phase === "requesting" || phase === "finalizing" || phase === "sending"}
            >
              <img
                src={`${FIGMA_DICTATION}/${dictationToggleIcon(provisionalHidden)}.svg`}
                alt=""
                width={20}
                height={20}
                aria-hidden
              />
            </button>
          </div>

          <div hidden={provisionalHidden || showConnexion}>
            <textarea
              key={sessionKey}
              ref={editorRef}
              className="fig-dictation-editor"
              data-testid="dictation-editor"
              aria-label="Transcription en cours"
              rows={2}
              defaultValue=""
              readOnly={phase === "finalizing" || phase === "sending" || Boolean(props.disabled)}
              onCompositionStart={() => {
                composingRef.current = true;
              }}
              onCompositionEnd={(event) => {
                composingRef.current = false;
                editedTextRef.current = event.currentTarget.value;
                const pending = pendingProviderRef.current;
                pendingProviderRef.current = null;
                if (pending != null) applyProviderText(pending);
                else applyComposerFieldBox(event.currentTarget, DICTATION_FIELD_MIN_PX, true);
              }}
              onChange={(event) => {
                editedTextRef.current = event.target.value;
                applyComposerFieldBox(
                  event.currentTarget,
                  DICTATION_FIELD_MIN_PX,
                  !composingRef.current,
                );
              }}
            />
            {unrecoveredNote.length > 0 ? (
              <p className="fig-dictation-unrecovered" data-testid="dictation-unrecovered">
                Complément non fusionné : {unrecoveredNote.join(" · ")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="fig-dictation-cmd" data-testid="dictation-command-bar">
          <button
            type="button"
            className="fig-dictation-cmd-cancel"
            data-testid="dictation-cancel"
            aria-label="Annuler la dictée"
            onClick={() => void cancel()}
            disabled={phase === "finalizing" || phase === "sending"}
          >
            <img src={`${FIGMA_DICTATION}/cancel.svg`} alt="" width={20} height={20} aria-hidden />
          </button>

          <div className="fig-dictation-cmd-signal" aria-hidden>
            <img
              src={`${FIGMA_DICTATION}/signal.svg`}
              alt=""
              width={8}
              height={8}
              className="fig-dictation-signal-dot"
            />
            <span className="fig-dictation-elapsed" data-testid="dictation-elapsed">
              {formatElapsed(elapsedMs)}
            </span>
            {showWave ? (
              <div
                ref={waveRef}
                className="fig-dictation-wave"
                data-testid="dictation-wave"
                data-wave-bars={waveBarCount}
              >
                {barHeights.map((h, i) => (
                  <span
                    key={i}
                    className="fig-dictation-bar"
                    style={{ transform: `scaleY(${h})` }}
                  />
                ))}
              </div>
            ) : (
              <div ref={waveRef} className="fig-dictation-wave" data-testid="dictation-wave" />
            )}
          </div>

          <button
            type="button"
            className="fig-dictation-cmd-stop"
            data-testid="dictation-stop"
            aria-label="Arrêter et finaliser la dictée"
            aria-busy={phase === "finalizing" || phase === "sending"}
            disabled={phase === "requesting" || phase === "finalizing" || phase === "sending"}
            onClick={() => void finalize()}
          >
            <img src={`${FIGMA_DICTATION}/stop.svg`} alt="" width={18} height={18} aria-hidden />
          </button>

          <button
            type="button"
            className="fig-dictation-cmd-send"
            data-testid="dictation-send"
            aria-label="Envoyer le message dicté"
            disabled={
              phase !== "listening" ||
              Boolean(props.sendLocked) ||
              Boolean(props.disabled) ||
              !props.onSendFinalized
            }
            onClick={() => void sendFromDictation()}
          >
            <img src={`${FIGMA_DICTATION}/send.svg`} alt="" width={18} height={18} aria-hidden />
          </button>
        </div>
      </div>
    );
  }

  const errorNotice: ReactNode = error ? (
    <p className="fig-dictation-error" data-testid="dictation-error" role="alert">
      <img
        src={`${FIGMA_DICTATION}/alert.svg`}
        alt=""
        width={14}
        height={14}
        aria-hidden
        className="fig-dictation-error-icon"
      />
      {error}
    </p>
  ) : null;

  return (
    <>
      <button
        type="button"
        className="fig-travail-composer-mic"
        data-testid="composer-mic"
        aria-label="Dicter un message"
        disabled={Boolean(props.disabled) || props.enabled === false}
        onClick={() => void startListening()}
        title={
          props.enabled === false
            ? "Dictée non activée sur cet environnement"
            : "Dicter"
        }
      >
        <img
          src={`${FIGMA_DICTATION}/mic.svg`}
          alt=""
          width={24}
          height={24}
          aria-hidden
          className="fig-travail-composer-mic-icon"
        />
      </button>
      {errorNotice
        ? props.errorSlot
          ? createPortal(errorNotice, props.errorSlot)
          : errorNotice
        : null}
    </>
  );
}