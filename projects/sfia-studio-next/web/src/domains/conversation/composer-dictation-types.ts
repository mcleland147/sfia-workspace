/**
 * ML3 — Composer interactive dictation (transcription before USER send).
 * Transport: Studio-controlled OpenAI Realtime transcription WebSocket.
 * Model target: gpt-live-transcribe. No D3 work until explicit send.
 */

export const COMPOSER_DICTATION_SCHEMA = "ml3-composer-dictation-v1";
export const COMPOSER_DICTATION_MODEL = "gpt-live-transcribe";
export const COMPOSER_DICTATION_PCM_RATE = 24000;

/** Product default OFF — admission required; not a production quota. */
export function composerDictationEnabled(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  return (env.SFIA_COMPOSER_DICTATION || "").trim() === "1";
}

/** Live-only legacy gate — see `admitDictationProviderEmission`. */
export { assertDictationEmissionAllowed } from "./composer-dictation-admission";

export type DictationUiState =
  | "idle"
  | "initializing"
  | "listening"
  | "finalizing"
  | "error"
  | "cancelled";

export type DictationSessionStatus =
  | "pending"
  | "open"
  | "finalizing"
  | "completed"
  | "cancelled"
  | "failed"
  | "expired";

export type DictationClientEvent =
  | { type: "session.created"; sessionId: string; model: string }
  | { type: "session.open"; sessionId: string }
  | { type: "transcript.delta"; sessionId: string; itemId: string; delta: string }
  | {
      type: "transcript.completed";
      sessionId: string;
      itemId: string;
      transcript: string;
    }
  | { type: "session.finalized"; sessionId: string; transcript: string; partial: boolean }
  | { type: "session.cancelled"; sessionId: string }
  | { type: "session.error"; sessionId: string; code: string; message: string }
  | { type: "session.expired"; sessionId: string };

export type DictationDraftSnapshot = {
  /** Draft text before this dictation session started. */
  baselineDraft: string;
  /** Cursor / selection when dictation started (best-effort). */
  insertOffset: number | null;
  /** Provisional transcript assembled from deltas (by item). */
  provisionalByItem: Record<string, string>;
  /** Final transcripts by item_id. */
  finalByItem: Record<string, string>;
  /** Hide provisional text in UI without stopping capture. */
  textHidden: boolean;
  /** First-seen order of item_id values — drives transcript assembly. */
  itemOrder: string[];
};

export type DictationLimits = {
  maxDurationMs: number;
  maxInactivityMs: number;
  finalizeTimeoutMs: number;
  maxConcurrentSessionsPerPilot: number;
  maxPcmBytes: number;
};

export const DEFAULT_DICTATION_LIMITS: DictationLimits = {
  maxDurationMs: 10 * 60 * 1000,
  maxInactivityMs: 90 * 1000,
  finalizeTimeoutMs: 15_000,
  maxConcurrentSessionsPerPilot: 1,
  maxPcmBytes: 24_000 * 2 * 60 * 12, // ~12 min mono pcm16 @24kHz
};

/** One proof session: 60 s wall, 30 s of PCM16 mono at 24 kHz. Not the product default. */
export const BOUNDED_DICTATION_PROOF_LIMITS = {
  maxDurationMs: 60_000,
  maxPcmBytes: 1_440_000,
} as const;

/**
 * Setting of the recording. Not a rewrite instruction and not a private project context.
 * Official field: audio.input.transcription.prompt.
 */
export const DICTATION_TRANSCRIPTION_PROMPT =
  "Dictée professionnelle en français dans SFIA Studio. Le locuteur prépare un message à Nora.";

/**
 * Literal terms that may be spoken. Hints, not required output.
 * No angle brackets or line breaks: the Realtime API rejects those keywords.
 */
export const DICTATION_TRANSCRIPTION_KEYWORDS = [
  "SFIA",
  "Studio Next",
  "Nora",
  "Cursor",
  "PostgreSQL",
  "API",
  "Git",
  "macro-lot",
  "FinOps",
  "Realtime",
  "Pilote",
] as const;

/** Balanced latency. Not raised to high without a measured comparison. */
export const DICTATION_TRANSCRIPTION_DELAY = "medium";

export const COMPOSER_FIELD_MIN_PX = 24;
export const DICTATION_FIELD_MIN_PX = 44;
export const COMPOSER_FIELD_MAX_VH = 0.36;
export const COMPOSER_FIELD_MAX_PX = 280;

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

/**
 * Grow and shrink a textarea to its content, up to the nominal composer cap.
 * Selection is restored only when the caller is not inside an IME composition.
 */
export function applyComposerFieldBox(
  el: HTMLTextAreaElement | null,
  minPx: number = COMPOSER_FIELD_MIN_PX,
  preserveSelection = true,
): void {
  if (!el || typeof window === "undefined") return;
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

export const WAVE_FLOOR = 0.12;
export const WAVE_BARS = 36;

/** RMS of analyser time-domain bytes, centered on silence (128). */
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

/** Newest sample on the right. Oldest sample leaves on the left. */
export function pushWaveSample(history: readonly number[], level: number): number[] {
  const next = history.slice(1);
  next.push(level);
  return next;
}

/** Same amplitude on every bar. Used when motion is reduced. */
export function holdWaveLevel(length: number, level: number): number[] {
  return Array.from({ length }, () => level);
}
