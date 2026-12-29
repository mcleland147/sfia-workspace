/**
 * In-memory dictation sessions — Studio-controlled Realtime transcription.
 * No durable audio storage. No D3 work creation.
 */
import { randomUUID } from "node:crypto";
import {
  COMPOSER_DICTATION_MODEL,
  COMPOSER_DICTATION_PCM_RATE,
  COMPOSER_DICTATION_SCHEMA,
  BOUNDED_DICTATION_PROOF_LIMITS,
  DEFAULT_DICTATION_LIMITS,
  DICTATION_TRANSCRIPTION_DELAY,
  DICTATION_TRANSCRIPTION_KEYWORDS,
  DICTATION_TRANSCRIPTION_PROMPT,
  type DictationClientEvent,
  type DictationDraftSnapshot,
  type DictationLimits,
  type DictationSessionStatus,
} from "./composer-dictation-types";
import {
  applyTranscriptCompleted,
  applyTranscriptDelta,
  assembleDictationTranscript,
  createDictationDraftSnapshot,
  mergeDictationIntoDraft,
} from "./composer-dictation-reducer";

// Next replaces the optional native module `bufferutil` with an empty chunk.
// `ws` then calls `bufferutil.mask` for frames of 48 bytes or more and throws
// `mask is not a function` before any audio leaves Studio. The pure-JS mask
// is the fallback already implemented by `ws`. This does not change the protocol.
if (!process.env.WS_NO_BUFFER_UTIL) process.env.WS_NO_BUFFER_UTIL = "1";

export type DictationTransportLifecycle = {
  code: string;
  message: string;
  httpStatus?: number | null;
};

export type RealtimeTransport = {
  /** `false` means the frame was not handed to an open socket. `void` is not an attestation of send. */
  send: (payload: Record<string, unknown>) => void | boolean;
  close: () => void;
  /** Register handler for provider JSON events. */
  onEvent: (handler: (event: Record<string, unknown>) => void) => void;
  /** Socket close or error after the local handshake, including a close that raced the handler. */
  onLifecycle?: (handler: (event: DictationTransportLifecycle) => void) => void;
};

export class DictationTransportError extends Error {
  code: string;
  httpStatus: number | null;
  constructor(code: string, message: string, httpStatus: number | null = null) {
    super(message);
    this.name = "DictationTransportError";
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export type RealtimeTransportFactory = (input: {
  sessionId: string;
  model: string;
  apiKey: string;
}) => Promise<RealtimeTransport>;

export type DictationSessionRecord = {
  sessionId: string;
  schema: typeof COMPOSER_DICTATION_SCHEMA;
  pilotId: string;
  projectId: string | null;
  preparationId: string | null;
  conversationKey: string;
  status: DictationSessionStatus;
  modelRequested: string;
  modelApplied: string | null;
  /** True only after an admissible session.updated. A socket open is not configuration acceptance. */
  providerConfigured: boolean;
  /**
   * Provider contact is independent of configuration acceptance.
   * NONE: no real emission, including a substituted transport.
   * UNCERTAIN: a real attempt without an attested provider response.
   * CONFIRMED: an attested provider response or event, including an explicit refusal.
   * UNKNOWN: the attempt cannot be qualified.
   */
  providerContact: "NONE" | "CONFIRMED" | "UNCERTAIN" | "UNKNOWN";
  /** PCM bytes whose socket send returned true. Accepted bytes alone are not this count. */
  pcmBytesSent: number;
  createdAtMs: number;
  lastActivityAtMs: number;
  pcmBytes: number;
  draft: DictationDraftSnapshot;
  emissionAttemptId: string;
  finopsRecorded: boolean;
  listeners: Set<(ev: DictationClientEvent) => void>;
  transport: RealtimeTransport | null;
  pendingItemId: string | null;
  limits: DictationLimits;
  errorCode: string | null;
  /** Next expected client audio chunk sequence (0-based). */
  nextAudioSeq: number;
  onProviderSessionReady: (() => void) | null;
  /** Reject open-wait when provider errors before ready (E5 handshake). */
  onProviderSessionReadyReject: ((err: Error) => void) | null;
  /** Committed item_ids not yet completed — finalize waits until empty. */
  awaitingFinalItemIds: Set<string>;
  /** Commits sent to provider, not yet acknowledged via input_audio_buffer.committed. */
  commitsAwaitingAck: number;
  /** Bytes buffered since last provider commit while listening. */
  pcmBytesSinceLastCommit: number;
  /** True when a Studio-accepted chunk was not attested as handed to the transport. */
  audioTransmitFailed: boolean;
  /** Partial outcome of the last completed finalization. A second read must keep this value. */
  lastFinalizePartial: boolean;
  finopsPersistFailed: boolean;
  emissionMode: "live" | "substituted";
  effectClass: "provider_live" | "substituted";
  admissionLane: string;
  keyFingerprint: string | null;
};

export { resolveDictationTransportFactory } from "./composer-dictation-transport-fixture";

const sessions = new Map<string, DictationSessionRecord>();
const TERMINAL_GC_MS = 2 * 60 * 1000;
const SESSION_GC_INTERVAL_MS = 5_000;
const SESSION_OPEN_TIMEOUT_MS = 10_000;
/**
 * Live dictation commits at finalize only. Periodic 2 s commits cut words and
 * degraded fidelity in the 2026-12-29 LIVE comparison. An env override remains
 * available for bounded experiments. Fixture auto-transcript still commits early.
 */
const DEFAULT_AUTO_COMMIT_PCM_BYTES = Number.MAX_SAFE_INTEGER;

function autoCommitPcmBytes(env: NodeJS.ProcessEnv = process.env): number {
  const raw = (env.SFIA_DICTATION_AUTO_COMMIT_PCM_BYTES || "").trim();
  if (raw) {
    const n = Number(raw);
    if (Number.isFinite(n) && n >= 320) return Math.floor(n);
  }
  // Fixture auto-transcript: shorter threshold so headless capture still commits.
  if ((env.SFIA_DICTATION_FIXTURE_AUTO_TRANSCRIPT || "").trim() === "1") {
    return 8_000;
  }
  return DEFAULT_AUTO_COMMIT_PCM_BYTES;
}

function isTerminalStatus(status: DictationSessionStatus): boolean {
  return (
    status === "cancelled" ||
    status === "completed" ||
    status === "failed" ||
    status === "expired"
  );
}

function runDictationSessionGc(now = Date.now()): void {
  for (const [sessionId, session] of sessions) {
    expireIfNeeded(session, now);
    if (isTerminalStatus(session.status) && now - session.lastActivityAtMs > TERMINAL_GC_MS) {
      sessions.delete(sessionId);
    }
  }
}

if (typeof setInterval !== "undefined") {
  const timer = setInterval(() => runDictationSessionGc(), SESSION_GC_INTERVAL_MS);
  if (typeof timer === "object" && timer && "unref" in timer) {
    timer.unref();
  }
}

/** Live provider openings already consumed by the bounded proof envelope. Process-wide. */
let proofProviderOpens = 0;
const proofDeadlines = new Map<string, ReturnType<typeof setTimeout>>();

function claimProofProviderOpen():
  | { ok: true }
  | { ok: false; code: string; message: string } {
  if (proofProviderOpens >= 1) {
    return {
      ok: false,
      code: "PROOF_PROVIDER_OPEN_EXHAUSTED",
      message: "Bounded proof allows one provider opening for this process.",
    };
  }
  proofProviderOpens += 1;
  return { ok: true };
}

/** Test seam. The product path claims the same slot before opening the provider socket. */
export function _claimBoundedProofProviderOpenForTests():
  | { ok: true }
  | { ok: false; code: string; message: string } {
  return claimProofProviderOpen();
}

function forceStopProofSession(sessionId: string): void {
  const session = sessions.get(sessionId);
  if (!session || isTerminalStatus(session.status)) return;
  session.status = "expired";
  session.errorCode = "PROOF_DEADLINE";
  try {
    session.transport?.close();
  } catch {
    /* */
  }
  session.transport = null;
  const reject = session.onProviderSessionReadyReject;
  session.onProviderSessionReady = null;
  session.onProviderSessionReadyReject = null;
  reject?.(new DictationTransportError("PROOF_DEADLINE", "PROOF_DEADLINE"));
  emit(session, { type: "session.expired", sessionId });
}

function armProofDeadline(session: DictationSessionRecord): void {
  const existing = proofDeadlines.get(session.sessionId);
  if (existing) clearTimeout(existing);
  const timer = setTimeout(() => {
    proofDeadlines.delete(session.sessionId);
    forceStopProofSession(session.sessionId);
  }, BOUNDED_DICTATION_PROOF_LIMITS.maxDurationMs);
  if (typeof timer === "object" && timer && "unref" in timer) timer.unref();
  proofDeadlines.set(session.sessionId, timer);
}

function clearProofDeadline(sessionId: string): void {
  const existing = proofDeadlines.get(sessionId);
  if (!existing) return;
  clearTimeout(existing);
  proofDeadlines.delete(sessionId);
}

export function _getDictationSessionForTests(
  sessionId: string,
): DictationSessionRecord | null {
  return sessions.get(sessionId) ?? null;
}

export function _resetDictationSessionsForTests(): void {
  for (const timer of proofDeadlines.values()) clearTimeout(timer);
  proofDeadlines.clear();
  proofProviderOpens = 0;
  for (const s of sessions.values()) {
    try {
      s.transport?.close();
    } catch {
      /* ignore */
    }
  }
  sessions.clear();
  void import("./composer-dictation-transport-fixture").then((m) =>
    m._resetDictationFixtureRegistry(),
  );
}

export function getDictationSession(sessionId: string): DictationSessionRecord | null {
  return sessions.get(sessionId) ?? null;
}

export function dictationSessionMatchesScope(
  session: DictationSessionRecord,
  input: { pilotId: string; projectId?: string; preparationId?: string },
): boolean {
  if (session.pilotId !== input.pilotId) return false;
  if (session.preparationId) {
    return input.preparationId === session.preparationId;
  }
  if (session.projectId) {
    return input.projectId === session.projectId;
  }
  return false;
}

function resolveDictationScope(input: {
  projectId?: string;
  preparationId?: string;
}):
  | { ok: true; projectId: string | null; preparationId: string | null }
  | { ok: false; code: string; message: string } {
  const projectId = (input.projectId || "").trim() || null;
  const preparationId = (input.preparationId || "").trim() || null;
  if (Boolean(projectId) === Boolean(preparationId)) {
    return {
      ok: false,
      code: "INVALID_SCOPE",
      message: "Exactly one of projectId or preparationId is required.",
    };
  }
  return { ok: true, projectId, preparationId };
}

function emit(session: DictationSessionRecord, ev: DictationClientEvent): void {
  for (const l of session.listeners) {
    try {
      l(ev);
    } catch {
      /* listener isolation */
    }
  }
}

function touch(session: DictationSessionRecord): void {
  session.lastActivityAtMs = Date.now();
}

function expireIfNeeded(session: DictationSessionRecord, now = Date.now()): boolean {
  if (
    session.status === "cancelled" ||
    session.status === "completed" ||
    session.status === "failed" ||
    session.status === "expired"
  ) {
    return false;
  }
  const age = now - session.createdAtMs;
  const idle = now - session.lastActivityAtMs;
  if (age > session.limits.maxDurationMs || idle > session.limits.maxInactivityMs) {
    session.status = "expired";
    try {
      session.transport?.close();
    } catch {
      /* */
    }
    session.transport = null;
    emit(session, { type: "session.expired", sessionId: session.sessionId });
    void recordDictationFinops(session, "expired");
    return true;
  }
  return false;
}

export async function createDictationSession(input: {
  pilotId: string;
  projectId?: string;
  preparationId?: string;
  conversationKey: string;
  baselineDraft: string;
  insertOffset?: number | null;
  transportFactory?: RealtimeTransportFactory;
  limits?: Partial<DictationLimits>;
  env?: NodeJS.ProcessEnv;
}): Promise<
  | { ok: true; session: DictationSessionRecord }
  | { ok: false; code: string; message: string }
> {
  const scope = resolveDictationScope(input);
  if (!scope.ok) {
    return { ok: false, code: scope.code, message: scope.message };
  }
  const env = input.env ?? process.env;
  const { admitDictationProviderEmission } = await import(
    "./composer-dictation-admission"
  );
  const admission = admitDictationProviderEmission({
    env,
    projectId: scope.projectId ?? "",
    pilotId: input.pilotId,
  });
  if (!admission.ok) {
    return { ok: false, code: admission.code, message: admission.message };
  }
  const apiKey = (env.OPENAI_API_KEY || "").trim();
  const { resolveDictationTransportFactory } = await import(
    "./composer-dictation-transport-fixture"
  );
  let factory = input.transportFactory;
  if (admission.mode === "substituted") {
    factory = factory ?? resolveDictationTransportFactory(env);
    if (!factory) {
      return {
        ok: false,
        code: "SUBSTITUTED_TRANSPORT_MISSING",
        message: "Substituted dictation admission without transport factory.",
      };
    }
  }

  const proofEnvelope = (env.SFIA_DICTATION_PROOF_ENVELOPE ?? "").trim() === "bounded";
  const limits = {
    ...DEFAULT_DICTATION_LIMITS,
    ...input.limits,
    ...(proofEnvelope ? BOUNDED_DICTATION_PROOF_LIMITS : {}),
  };
  if (proofEnvelope && admission.mode === "live") {
    const claim = claimProofProviderOpen();
    if (!claim.ok) return claim;
  }
  let openCount = 0;
  for (const s of sessions.values()) {
    if (
      s.pilotId === input.pilotId &&
      (s.status === "pending" || s.status === "open" || s.status === "finalizing")
    ) {
      openCount += 1;
    }
  }
  if (openCount >= limits.maxConcurrentSessionsPerPilot) {
    return {
      ok: false,
      code: "CONCURRENCY_LIMIT",
      message: "A dictation session is already active.",
    };
  }

  const sessionId = randomUUID();
  const emissionAttemptId = randomUUID();
  const now = Date.now();
  const record: DictationSessionRecord = {
    sessionId,
    schema: COMPOSER_DICTATION_SCHEMA,
    pilotId: input.pilotId,
    projectId: scope.projectId,
    preparationId: scope.preparationId,
    conversationKey: input.conversationKey,
    status: "pending",
    modelRequested: COMPOSER_DICTATION_MODEL,
    modelApplied: null,
    providerConfigured: false,
    providerContact: admission.mode === "substituted" ? "NONE" : "UNCERTAIN",
    pcmBytesSent: 0,
    createdAtMs: now,
    lastActivityAtMs: now,
    pcmBytes: 0,
    draft: createDictationDraftSnapshot({
      baselineDraft: input.baselineDraft,
      insertOffset: input.insertOffset,
    }),
    emissionAttemptId,
    finopsRecorded: false,
    listeners: new Set(),
    transport: null,
    pendingItemId: null,
    limits,
    errorCode: null,
    nextAudioSeq: 0,
    onProviderSessionReady: null,
    onProviderSessionReadyReject: null,
    awaitingFinalItemIds: new Set(),
    commitsAwaitingAck: 0,
    pcmBytesSinceLastCommit: 0,
    audioTransmitFailed: false,
    lastFinalizePartial: false,
    finopsPersistFailed: false,
    emissionMode: admission.mode,
    effectClass: admission.effectClass,
    admissionLane: admission.lane,
    keyFingerprint: admission.keyFingerprint,
  };
  sessions.set(sessionId, record);
  if (proofEnvelope) armProofDeadline(record);
  emit(record, {
    type: "session.created",
    sessionId,
    model: COMPOSER_DICTATION_MODEL,
  });

  try {
    const openProvider = (proofEnvelope && admission.mode === "live") || !factory;
    const transport = openProvider
      ? await openOpenAiTranscriptionTransport({
          sessionId,
          model: COMPOSER_DICTATION_MODEL,
          apiKey,
        })
      : await factory!({
          sessionId,
          model: COMPOSER_DICTATION_MODEL,
          apiKey: apiKey || "test-key",
        });
    if (record.status === "cancelled") {
      try {
        transport.close();
      } catch {
        /* */
      }
      record.status = "failed";
      record.errorCode = "CANCELLED_DURING_OPEN";
      return {
        ok: false,
        code: "CANCELLED_DURING_OPEN",
        message: "Dictation session cancelled during transport open.",
      };
    }
    record.transport = transport;
    if (openProvider) attestProviderContact(record);
    let providerReady = false;
    const sessionReady = new Promise<void>((resolve, reject) => {
      const t = setTimeout(() => {
        record.onProviderSessionReady = null;
        record.onProviderSessionReadyReject = null;
        reject(new Error("SESSION_OPEN_TIMEOUT"));
      }, SESSION_OPEN_TIMEOUT_MS);
      record.onProviderSessionReady = () => {
        if (providerReady) return;
        providerReady = true;
        clearTimeout(t);
        record.onProviderSessionReady = null;
        record.onProviderSessionReadyReject = null;
        resolve();
      };
      record.onProviderSessionReadyReject = (err) => {
        if (providerReady) return;
        providerReady = true;
        clearTimeout(t);
        record.onProviderSessionReady = null;
        record.onProviderSessionReadyReject = null;
        reject(err);
      };
    });
    transport.onLifecycle?.((info) => {
      failDictationTransport(record, {
        step: record.status === "pending" ? "open" : record.status,
        code: info.code,
        message: info.message,
        httpStatus: info.httpStatus ?? null,
      });
    });
    transport.onEvent((event) => handleProviderEvent(record, event));
    if (!isTerminalStatus(record.status)) {
      const sent = transport.send(buildTranscriptionSessionUpdate());
      if (sent === false && !isTerminalStatus(record.status)) {
        failDictationTransport(record, {
          step: "session.update",
          code: "TRANSPORT_NOT_OPEN",
          message: "socket not open",
        });
      }
    }
    await sessionReady;
    // Terminal wins: cancel/fail during wait must not reopen as open.
    if (isTerminalStatus(record.status)) {
      return {
        ok: false,
        code: record.errorCode ?? "TRANSPORT_OPEN_FAILED",
        message: "Dictation session terminated before open acknowledgement.",
      };
    }
    record.status = "open";
    // modelApplied set from session.updated payload when present; else UNVERIFIED.
    if (!record.modelApplied) {
      record.modelApplied = "UNVERIFIED";
    }
    emit(record, { type: "session.open", sessionId });
    return { ok: true, session: record };
  } catch (e) {
    const fromTransport = e instanceof DictationTransportError ? e : null;
    const rawMessage = (
      fromTransport?.message ??
      (e instanceof Error ? e.message : "TRANSPORT_OPEN_FAILED")
    ).slice(0, 240);
    const timedOut =
      rawMessage === "SESSION_OPEN_TIMEOUT" || fromTransport?.code === "SESSION_OPEN_TIMEOUT";
    if (fromTransport?.httpStatus != null) attestProviderContact(record);
    const alreadyTerminal = isTerminalStatus(record.status);
    const code =
      alreadyTerminal && record.errorCode
        ? record.errorCode
        : fromTransport?.code
          ? fromTransport.code
          : timedOut
            ? "SESSION_OPEN_TIMEOUT"
            : rawMessage === "PROVIDER_ERROR" || rawMessage.startsWith("PROVIDER_ERROR")
              ? "PROVIDER_ERROR"
              : "TRANSPORT_OPEN_FAILED";
    if (!alreadyTerminal) {
      record.status = "failed";
      record.errorCode = code;
      emit(record, {
        type: "session.error",
        sessionId,
        code,
        message: code,
      });
      traceDictationFailure(record, { step: "open", code });
      void recordDictationFinops(record, "failed");
    }
    try {
      record.transport?.close();
    } catch {
      /* */
    }
    record.transport = null;
    record.onProviderSessionReady = null;
    record.onProviderSessionReadyReject = null;
    return { ok: false, code, message: rawMessage };
  }
}

function attestProviderContact(session: DictationSessionRecord): void {
  if (session.emissionMode === "substituted") return;
  if (session.finopsRecorded) return;
  session.providerContact = "CONFIRMED";
}

function acknowledgedTranscriptionConfig(
  event: Record<string, unknown>,
): { ok: true; model: string } | { ok: false } {
  const sessObj =
    event.session && typeof event.session === "object"
      ? (event.session as Record<string, unknown>)
      : null;
  if (!sessObj) return { ok: true, model: "UNVERIFIED" };
  if (sessObj.type != null && sessObj.type !== "transcription") return { ok: false };
  const nested =
    sessObj.audio && typeof sessObj.audio === "object"
      ? (sessObj.audio as Record<string, unknown>)
      : null;
  const input =
    nested?.input && typeof nested.input === "object"
      ? (nested.input as Record<string, unknown>)
      : null;
  const format =
    input?.format && typeof input.format === "object"
      ? (input.format as Record<string, unknown>)
      : null;
  const transcription =
    input?.transcription && typeof input.transcription === "object"
      ? (input.transcription as Record<string, unknown>)
      : null;
  if (format?.type != null && format.type !== "audio/pcm") return { ok: false };
  if (format?.rate != null && Number(format.rate) !== COMPOSER_DICTATION_PCM_RATE) {
    return { ok: false };
  }
  if (
    transcription &&
    Array.isArray(transcription.languages) &&
    !transcription.languages.includes("fr")
  ) {
    return { ok: false };
  }
  if (
    transcription &&
    transcription.delay != null &&
    String(transcription.delay) !== DICTATION_TRANSCRIPTION_DELAY
  ) {
    return { ok: false };
  }
  if (
    input &&
    Object.prototype.hasOwnProperty.call(input, "turn_detection") &&
    input.turn_detection != null
  ) {
    return { ok: false };
  }
  const reported = String(sessObj.model ?? transcription?.model ?? "").trim();
  if (reported && reported !== COMPOSER_DICTATION_MODEL) return { ok: false };
  return { ok: true, model: reported || "UNVERIFIED" };
}

function handleProviderEvent(
  session: DictationSessionRecord,
  event: Record<string, unknown>,
): void {
  if (isTerminalStatus(session.status)) return;
  attestProviderContact(session);
  if (expireIfNeeded(session)) return;
  const type = String(event.type || "");
  touch(session);

  // E5 — only an admissible session.updated acknowledges applied transcription config.
  // session.created alone must not open the session as ready.
  if (type === "session.updated") {
    const ack = acknowledgedTranscriptionConfig(event);
    if (!ack.ok) {
      failDictationTransport(session, {
        step: "session.update",
        code: "SESSION_CONFIGURATION_MISMATCH",
        message: "SESSION_CONFIGURATION_MISMATCH",
      });
      return;
    }
    session.modelApplied = ack.model;
    session.providerConfigured = true;
    session.onProviderSessionReady?.();
    return;
  }
  if (type === "session.created") {
    return;
  }

  if (type === "input_audio_buffer.committed") {
    session.commitsAwaitingAck = Math.max(0, session.commitsAwaitingAck - 1);
    const itemId = String(event.item_id || "");
    if (itemId) {
      session.pendingItemId = itemId;
      // Completed may race ahead of committed (fixture delay / provider reorder).
      // Never re-arm awaiting for an item already finalized in the draft.
      if (!Object.prototype.hasOwnProperty.call(session.draft.finalByItem, itemId)) {
        session.awaitingFinalItemIds.add(itemId);
      }
    }
    if (session.status === "finalizing") {
      maybeCompleteFinalization(session);
    }
    return;
  }
  if (type === "conversation.item.input_audio_transcription.delta") {
    const itemId = String(event.item_id || session.pendingItemId || "");
    const delta = String(event.delta || "");
    if (!itemId || !delta) return;
    if (
      session.status === "cancelled" ||
      session.status === "completed" ||
      session.status === "failed" ||
      session.status === "expired"
    ) {
      return;
    }
    session.draft = applyTranscriptDelta(session.draft, itemId, delta);
    emit(session, {
      type: "transcript.delta",
      sessionId: session.sessionId,
      itemId,
      delta,
    });
    return;
  }
  if (type === "conversation.item.input_audio_transcription.completed") {
    const itemId = String(event.item_id || "");
    const transcript = String(event.transcript || "");
    if (!itemId) return;
    if (
      session.status === "cancelled" ||
      session.status === "completed" ||
      session.status === "failed" ||
      session.status === "expired"
    ) {
      return;
    }
    session.draft = applyTranscriptCompleted(session.draft, itemId, transcript);
    session.awaitingFinalItemIds.delete(itemId);
    emit(session, {
      type: "transcript.completed",
      sessionId: session.sessionId,
      itemId,
      transcript,
    });
    if (session.status === "finalizing") {
      maybeCompleteFinalization(session);
    }
    return;
  }
  if (type === "error" || type === "conversation.item.input_audio_transcription.failed") {
    const described = describeDictationProviderFailure(event);
    failDictationTransport(session, {
      step: session.status === "pending" ? "session.update" : "transcription",
      ...described,
    });
  }
}

function maybeCompleteFinalization(session: DictationSessionRecord): void {
  if (isTerminalStatus(session.status) || session.status !== "finalizing") {
    return;
  }
  if (session.commitsAwaitingAck > 0) {
    return;
  }
  if (session.awaitingFinalItemIds.size > 0) {
    return;
  }
  if (Object.keys(session.draft.provisionalByItem).length > 0) {
    return;
  }
  if (session.pcmBytesSinceLastCommit > 0) {
    return;
  }
  if (session.audioTransmitFailed || session.pcmBytesSent < session.pcmBytes) {
    completeFinalization(session, { partial: true });
    return;
  }
  completeFinalization(session, { partial: false });
}

function shouldSendAudioCommit(
  session: DictationSessionRecord,
  opts: { finalize?: boolean },
): boolean {
  if (session.pcmBytesSinceLastCommit > 0) return true;
  if (!opts.finalize) return false;
  const hasTranscriptItems =
    Object.keys(session.draft.finalByItem).length > 0 ||
    Object.keys(session.draft.provisionalByItem).length > 0 ||
    session.awaitingFinalItemIds.size > 0 ||
    session.commitsAwaitingAck > 0;
  return session.pcmBytes > 0 && !hasTranscriptItems;
}

function sendAudioCommit(
  session: DictationSessionRecord,
  opts: { finalize?: boolean } = {},
): boolean {
  if (!session.transport) return false;
  if (!shouldSendAudioCommit(session, opts)) {
    return false;
  }
  try {
    const sent = session.transport.send({ type: "input_audio_buffer.commit" });
    if (sent !== true) return false;
    session.commitsAwaitingAck += 1;
    session.pcmBytesSinceLastCommit = 0;
    return true;
  } catch {
    return false;
  }
}

function completeFinalization(
  session: DictationSessionRecord,
  input: { partial: boolean; force?: boolean },
): void {
  if (isTerminalStatus(session.status)) {
    return;
  }
  const transcript = assembleDictationTranscript(session.draft);
  const hasFinal = Object.keys(session.draft.finalByItem).length > 0;
  const partial =
    input.partial ||
    !hasFinal ||
    session.commitsAwaitingAck > 0 ||
    session.pcmBytesSinceLastCommit > 0 ||
    session.audioTransmitFailed ||
    session.pcmBytesSent < session.pcmBytes;
  const mergeMode = partial ? "partial" : "finalize";
  session.status = "completed";
  session.lastFinalizePartial = partial;
  const merged = mergeDictationIntoDraft(session.draft, mergeMode);
  emit(session, {
    type: "session.finalized",
    sessionId: session.sessionId,
    transcript: merged.transcript || transcript,
    partial,
  });
  try {
    session.transport?.close();
  } catch {
    /* */
  }
  session.transport = null;
  void recordDictationFinops(session, partial ? "partial" : "succeeded");
}

export function appendDictationAudio(input: {
  sessionId: string;
  pilotId: string;
  projectId?: string;
  preparationId?: string;
  pcmBase64: string;
  seq?: number;
}): { ok: true } | { ok: false; code: string } {
  const session = sessions.get(input.sessionId);
  if (!session) return { ok: false, code: "NOT_FOUND" };
  if (!dictationSessionMatchesScope(session, input)) {
    return { ok: false, code: "FORBIDDEN" };
  }
  if (expireIfNeeded(session)) return { ok: false, code: "EXPIRED" };
  if (session.status !== "open") return { ok: false, code: "NOT_OPEN" };
  if (input.seq !== undefined) {
    if (!Number.isInteger(input.seq) || input.seq < 0) {
      return { ok: false, code: "INVALID_SEQ" };
    }
    if (input.seq !== session.nextAudioSeq) {
      return { ok: false, code: "SEQ_OUT_OF_ORDER" };
    }
  }
  const raw = Buffer.from(input.pcmBase64, "base64");
  if (raw.length === 0 || raw.length % 2 !== 0) {
    return { ok: false, code: "INVALID_PCM" };
  }
  if (session.pcmBytes + raw.length > session.limits.maxPcmBytes) {
    return { ok: false, code: "BUFFER_LIMIT" };
  }
  session.pcmBytes += raw.length;
  if (input.seq !== undefined) {
    session.nextAudioSeq += 1;
  }
  touch(session);
  const sent = session.transport?.send({
    type: "input_audio_buffer.append",
    audio: input.pcmBase64,
  });
  if (sent !== true) {
    session.audioTransmitFailed = true;
    return {
      ok: false,
      code: sent === false ? "TRANSPORT_SEND_FAILED" : "TRANSPORT_SEND_UNCERTAIN",
    };
  }
  session.pcmBytesSent += raw.length;
  session.pcmBytesSinceLastCommit += raw.length;
  if (session.pcmBytesSinceLastCommit >= autoCommitPcmBytes()) {
    sendAudioCommit(session);
  }
  return { ok: true };
}

export function setDictationHidden(input: {
  sessionId: string;
  pilotId: string;
  hidden: boolean;
}): { ok: true; textHidden: boolean } | { ok: false; code: string } {
  const session = sessions.get(input.sessionId);
  if (!session) return { ok: false, code: "NOT_FOUND" };
  if (session.pilotId !== input.pilotId) return { ok: false, code: "FORBIDDEN" };
  session.draft = { ...session.draft, textHidden: input.hidden };
  return { ok: true, textHidden: session.draft.textHidden };
}

export async function finalizeDictationSession(input: {
  sessionId: string;
  pilotId: string;
  projectId?: string;
  preparationId?: string;
}): Promise<
  | { ok: true; draft: string; transcript: string; partial: boolean }
  | { ok: false; code: string; draft?: string }
> {
  const session = sessions.get(input.sessionId);
  if (!session) return { ok: false, code: "NOT_FOUND" };
  if (!dictationSessionMatchesScope(session, input)) {
    return { ok: false, code: "FORBIDDEN" };
  }
  if (isTerminalStatus(session.status)) {
    const partial =
      session.status !== "completed" ||
      session.lastFinalizePartial ||
      session.audioTransmitFailed ||
      session.pcmBytesSent < session.pcmBytes;
    const mergeMode =
      session.status === "cancelled" ? "cancel" : partial ? "partial" : "finalize";
    const merged = mergeDictationIntoDraft(session.draft, mergeMode);
    return {
      ok: session.status === "completed",
      code: session.status.toUpperCase(),
      draft: merged.draft,
      transcript: merged.transcript,
      partial,
    } as
      | { ok: true; draft: string; transcript: string; partial: boolean }
      | { ok: false; code: string; draft: string };
  }
  session.status = "finalizing";
  touch(session);
  sendAudioCommit(session, { finalize: true });

  const result = await waitForFinalization(session);
  // Re-read after async wait (listeners may mutate status). Escape CFA narrowing.
  const statusAfterWait = session.status as unknown as DictationSessionStatus;
  if (
    statusAfterWait === "cancelled" ||
    statusAfterWait === "expired" ||
    statusAfterWait === "failed"
  ) {
    const merged = mergeDictationIntoDraft(
      session.draft,
      statusAfterWait === "cancelled" ? "cancel" : "partial",
    );
    return {
      ok: false,
      code: statusAfterWait.toUpperCase(),
      draft: merged.draft,
    };
  }
  if (statusAfterWait !== "completed") {
    completeFinalization(session, { partial: result.partial, force: true });
  }
  const merged = mergeDictationIntoDraft(
    session.draft,
    result.partial ? "partial" : "finalize",
  );
  return {
    ok: true,
    draft: merged.draft,
    transcript: merged.transcript,
    partial: result.partial,
  };
}

function waitForFinalization(
  session: DictationSessionRecord,
): Promise<{ partial: boolean }> {
  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      cleanup();
      if (session.status === "finalizing") {
        completeFinalization(session, { partial: true, force: true });
      }
      resolve({ partial: true });
    }, session.limits.finalizeTimeoutMs);

    const onEv = (ev: DictationClientEvent) => {
      if (ev.type === "session.finalized") {
        cleanup();
        resolve({ partial: ev.partial });
      }
      if (
        ev.type === "session.error" ||
        ev.type === "session.expired" ||
        ev.type === "session.cancelled"
      ) {
        cleanup();
        resolve({ partial: true });
      }
    };
    const cleanup = () => {
      clearTimeout(timeout);
      session.listeners.delete(onEv);
    };
    session.listeners.add(onEv);
    maybeCompleteFinalization(session);
  });
}

export function cancelDictationSession(input: {
  sessionId: string;
  pilotId: string;
  projectId?: string;
  preparationId?: string;
}): { ok: true; draft: string } | { ok: false; code: string } {
  const session = sessions.get(input.sessionId);
  if (!session) return { ok: false, code: "NOT_FOUND" };
  if (!dictationSessionMatchesScope(session, input)) {
    return { ok: false, code: "FORBIDDEN" };
  }
  if (session.status === "completed") {
    const merged = mergeDictationIntoDraft(session.draft, "finalize");
    return { ok: true, draft: merged.draft };
  }
  session.status = "cancelled";
  try {
    session.transport?.close();
  } catch {
    /* */
  }
  session.transport = null;
  const merged = mergeDictationIntoDraft(session.draft, "cancel");
  emit(session, { type: "session.cancelled", sessionId: session.sessionId });
  void recordDictationFinops(session, "cancelled");
  return { ok: true, draft: merged.draft };
}

export function subscribeDictationSession(
  sessionId: string,
  pilotId: string,
  listener: (ev: DictationClientEvent) => void,
): (() => void) | null {
  const session = sessions.get(sessionId);
  if (!session || session.pilotId !== pilotId) return null;
  session.listeners.add(listener);
  return () => session.listeners.delete(listener);
}

async function recordDictationFinops(
  session: DictationSessionRecord,
  status: "succeeded" | "cancelled" | "partial" | "failed" | "expired",
): Promise<void> {
  if (session.finopsRecorded) return;
  const durationMs = Math.max(0, Date.now() - session.createdAtMs);
  const substituted = session.emissionMode === "substituted";
  const configured = session.providerConfigured;
  const contact = session.providerContact;
  const pcmBytes = session.pcmBytes;
  const pcmBytesSent = session.pcmBytesSent;
  const errorCode = session.errorCode;
  const modelApplied = session.modelApplied;
  try {
    const { recordProviderUsageObservation, buildIdempotencyKey } = await import(
      "@/domains/conversation/usage-accounting"
    );
    const pcmMinutes = pcmBytesSent / (COMPOSER_DICTATION_PCM_RATE * 2) / 60;
    // Cadrage tariff 0.017 USD/min applies only to PCM whose send was attested.
    // Accepted bytes and a missing invoice are not a cost of zero.
    const estimatedUsd =
      substituted || pcmBytesSent === 0
        ? null
        : Math.round(pcmMinutes * 0.017 * 1_000_000) / 1_000_000;
    const observationStatus =
      status === "succeeded" || status === "partial" ? "succeeded" : "failed";
    const costCoverage: "KNOWN" | "PARTIAL" | "UNKNOWN" = substituted
      ? "UNKNOWN"
      : status === "partial"
        ? "PARTIAL"
        : estimatedUsd == null
          ? "UNKNOWN"
          : "PARTIAL";
    const limits = [
      "NO_DURABLE_AUDIO",
      "NO_D3_BEFORE_SEND",
      "TRANSCRIPTION_ONLY",
      `DURATION_MS_${durationMs}`,
      `PCM_BYTES_${pcmBytes}`,
      `PCM_ACCEPTED_${pcmBytes}`,
      pcmBytesSent > 0 ? `PCM_SENT_${pcmBytesSent}` : "PCM_SENT_UNATTESTED",
      "PROVIDER_USAGE_UNREPORTED",
      configured ? "CONFIG_ACCEPTED" : "CONFIG_NOT_ACCEPTED",
      estimatedUsd == null ? "COST_NOT_ATTESTED" : "COST_ESTIMATE_NOT_INVOICE",
      `STATUS_${status}`,
      ...(errorCode ? [`OPEN_${errorCode}`] : []),
      ...(substituted
        ? ["EFFECT_SUBSTITUTED", `LANE_${session.admissionLane}`]
        : ["TARIFF_GPT_LIVE_TRANSCRIBE_ESTIMATED"]),
    ];
    const { buildAccountingIdempotencyKey } = await import("./usage-accounting");
    const { parseObservationContext } = await import("./observation-context");
    const lane = process.env.STUDIO_LANE || "DEV";
    const accountingScopeId = `dict:${session.sessionId}`;
    const audioDurationMs = Math.round(
      (pcmBytes / (COMPOSER_DICTATION_PCM_RATE * 2)) * 1000,
    );
    const legacyKey = buildIdempotencyKey({
      granularity: "REQUEST",
      lane,
      operation: "audio.composer_dictation",
      projectId: session.projectId ?? null,
      preparationId: session.preparationId ?? null,
      attemptId: session.emissionAttemptId,
      callOrdinal: 0,
    });
    await recordProviderUsageObservation({
      operation: "audio.composer_dictation",
      modelRequested: session.modelRequested,
      modelApplied: configured ? modelApplied : null,
      errorCategory: errorCode,
      inputTokens: null,
      outputTokens: null,
      status: observationStatus,
      granularity: "SERVICE_SESSION",
      costCoverage,
      projectId: session.projectId ?? null,
      preparationId: session.preparationId ?? null,
      ownerPilotId: session.pilotId,
      estimatedCostUsd: estimatedUsd,
      attemptId: session.emissionAttemptId,
      durationMs,
      accountingScopeId,
      accountingRole:
        substituted || !configured || pcmBytesSent === 0 ? "DETAIL" : "CONTRIBUTION",
      observedAt: new Date(),
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId,
        slot: "contribution:session",
      }),
      legacyIdempotencyKeys: [legacyKey],
      observationContext: parseObservationContext({
        version: 1,
        mode: substituted ? "SUBSTITUTED" : "LIVE",
        actor: "STUDIO",
        contact,
        attribution: session.projectId || session.preparationId ? "EXACT" : "PARTIAL",
        basis: "SERVICE_SESSION",
        coverage: "PARTIAL",
        sessionId: session.sessionId,
        detailReason: substituted
          ? "SUBSTITUTED"
          : contact === "NONE" || contact === "UNCERTAIN"
            ? "NO_CONTACT"
            : undefined,
        serviceMeasures: {
          audioBytes: pcmBytes,
          audioDurationMs,
          audioBasis: pcmBytesSent > 0 ? "PCM_SENT" : "PCM_ACCEPTED",
          sessionOutcome:
            status === "succeeded"
              ? "SUCCEEDED"
              : status === "partial"
                ? "PARTIAL"
                : status === "cancelled"
                  ? "CANCELLED"
                  : status === "expired"
                    ? "EXPIRED"
                    : status === "failed"
                      ? "FAILED"
                      : "UNKNOWN",
        },
      }),
      limits: substituted ? [...limits, "HTTP_ATTEMPT_CORRELATION_ONLY"] : limits,
    });
    session.finopsRecorded = true;
  } catch (err) {
    session.finopsPersistFailed = true;
    console.error(
      "[composer-dictation] FinOps persistence failed",
      session.sessionId,
      err,
    );
  }
}

/** GA transcription session.update. The live opener sends this object unchanged. */
export function buildTranscriptionSessionUpdate(): Record<string, unknown> {
  return {
    type: "session.update",
    session: {
      type: "transcription",
      audio: {
        input: {
          format: { type: "audio/pcm", rate: COMPOSER_DICTATION_PCM_RATE },
          transcription: {
            model: COMPOSER_DICTATION_MODEL,
            languages: ["fr"],
            prompt: DICTATION_TRANSCRIPTION_PROMPT,
            keywords: [...DICTATION_TRANSCRIPTION_KEYWORDS],
            delay: DICTATION_TRANSCRIPTION_DELAY,
          },
          turn_detection: null,
        },
      },
    },
  };
}

/** GA WebSocket headers. Authorization only — no retired realtime beta header. */
export function transcriptionSocketHeaders(apiKey: string): Record<string, string> {
  return { Authorization: `Bearer ${apiKey}` };
}

function traceField(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, 80) : null;
}

function sanitizeTrace(value: string): string {
  return value
    .replace(/sk-[A-Za-z0-9_-]{6,}/g, "[redacted]")
    .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
    .slice(0, 160);
}

export function describeDictationProviderFailure(event: Record<string, unknown>): {
  code: string;
  message: string;
  providerCode: string | null;
  errorType: string | null;
  parameter: string | null;
  httpStatus: number | null;
} {
  const err = event.error;
  const obj = err && typeof err === "object" ? (err as Record<string, unknown>) : null;
  const providerCode = traceField(obj?.code ?? event.code);
  const errorType = traceField(obj?.type);
  const parameter = traceField(obj?.param ?? obj?.parameter);
  const rawMessage =
    traceField(obj?.message) ??
    (typeof err === "string" ? traceField(err) : null) ??
    traceField(event.message) ??
    "";
  const httpStatus = typeof obj?.status === "number" ? obj.status : null;
  const blob = `${providerCode ?? ""} ${errorType ?? ""} ${parameter ?? ""} ${rawMessage}`.toLowerCase();
  let code = "PROVIDER_ERROR";
  if (event.type === "conversation.item.input_audio_transcription.failed") {
    code = "TRANSCRIPTION_FAILED";
  } else if (
    httpStatus === 401 ||
    blob.includes("invalid_api_key") ||
    blob.includes("authentication")
  ) {
    code = "AUTHENTICATION";
  } else if (httpStatus === 403 || blob.includes("permission") || blob.includes("insufficient_quota")) {
    code = "PROVIDER_PERMISSION";
  } else if (
    providerCode === "model_not_found" ||
    (blob.includes("model") &&
      (blob.includes("not found") || blob.includes("unavailable") || blob.includes("does not exist")))
  ) {
    code = "MODEL_UNAVAILABLE";
  } else if (
    parameter ||
    blob.includes("invalid_request") ||
    blob.includes("invalid_value") ||
    blob.includes("unknown_parameter")
  ) {
    code = "SESSION_PARAMETER_INVALID";
  }
  return {
    code,
    message: sanitizeTrace(rawMessage) || code,
    providerCode,
    errorType,
    parameter,
    httpStatus,
  };
}

function classifySocketError(err: unknown): DictationTransportError {
  const raw = err instanceof Error ? err.message : "";
  const http = /(?:Unexpected server response:|status code)\s*(\d{3})/i.exec(raw);
  const status = http ? Number(http[1]) : null;
  if (status === 401) return new DictationTransportError("AUTHENTICATION", "HTTP 401", 401);
  if (status === 403) return new DictationTransportError("PROVIDER_PERMISSION", "HTTP 403", 403);
  if (status != null && status >= 400) {
    return new DictationTransportError("TRANSPORT_OPEN_FAILED", `HTTP ${status}`, status);
  }
  return new DictationTransportError("TRANSPORT_OPEN_FAILED", "REALTIME_SOCKET_ERROR");
}

function traceDictationFailure(
  session: DictationSessionRecord,
  detail: {
    step: string;
    code: string;
    providerCode?: string | null;
    errorType?: string | null;
    parameter?: string | null;
    httpStatus?: number | null;
  },
): void {
  console.error(
    "[composer-dictation]",
    JSON.stringify({
      step: detail.step,
      sessionId: session.sessionId,
      code: detail.code,
      providerCode: detail.providerCode ?? null,
      errorType: detail.errorType ?? null,
      parameter: detail.parameter ?? null,
      httpStatus: detail.httpStatus ?? null,
      status: session.status,
      elapsedMs: Math.max(0, Date.now() - session.createdAtMs),
      eventType: detail.step,
    }),
  );
}

function failDictationTransport(
  session: DictationSessionRecord,
  detail: {
    step: string;
    code: string;
    message: string;
    providerCode?: string | null;
    errorType?: string | null;
    parameter?: string | null;
    httpStatus?: number | null;
  },
): void {
  if (isTerminalStatus(session.status)) return;
  const stillOpening = session.status === "pending";
  session.status = "failed";
  session.errorCode = detail.code;
  emit(session, {
    type: "session.error",
    sessionId: session.sessionId,
    code: detail.code,
    message: detail.code,
  });
  traceDictationFailure(session, detail);
  if (stillOpening && session.onProviderSessionReadyReject) {
    session.onProviderSessionReadyReject(
      new DictationTransportError(detail.code, detail.code, detail.httpStatus ?? null),
    );
  }
  try {
    session.transport?.close();
  } catch {
    /* */
  }
  session.transport = null;
  void recordDictationFinops(session, "failed");
}

type TranscriptionSocket = {
  readyState: number;
  send: (data: string) => void;
  close: () => void;
  once: (event: string, cb: (...args: unknown[]) => void) => void;
  on: (event: string, cb: (...args: unknown[]) => void) => void;
};

const SOCKET_OPEN_STATE = 1;
const MAX_EARLY_PROVIDER_EVENTS = 8;

function traceTransportFrame(code: string): void {
  console.error(
    "[composer-dictation]",
    JSON.stringify({
      step: "frame",
      code,
      eventType: null,
      httpStatus: null,
      providerCode: null,
    }),
  );
}

/** Live socket handshake. A timeout, close, or upgrade error closes the socket before it is returned. */
export async function connectTranscriptionSocket(
  ws: TranscriptionSocket,
  openTimeoutMs = 15_000,
): Promise<RealtimeTransport> {
  let handler: ((event: Record<string, unknown>) => void) | null = null;
  const earlyEvents: Record<string, unknown>[] = [];
  let earlyOverflow = false;
  let lifecycle: ((event: DictationTransportLifecycle) => void) | null = null;
  let pendingLifecycle: DictationTransportLifecycle | null = null;
  const emitLife = (event: DictationTransportLifecycle) => {
    if (lifecycle) lifecycle(event);
    else pendingLifecycle = event;
  };
  ws.on("message", (data: unknown) => {
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(String(data)) as Record<string, unknown>;
    } catch {
      traceTransportFrame("MALFORMED_FRAME");
      return;
    }
    if (handler) {
      handler(parsed);
      return;
    }
    if (earlyEvents.length < MAX_EARLY_PROVIDER_EVENTS) {
      earlyEvents.push(parsed);
      return;
    }
    if (!earlyOverflow) {
      earlyOverflow = true;
      traceTransportFrame("EARLY_EVENT_DROPPED");
    }
  });
  ws.on("close", () => {
    emitLife({ code: "TRANSPORT_CLOSED", message: "socket closed" });
  });
  ws.on("error", (err: unknown) => {
    const classified = classifySocketError(err);
    emitLife({
      code: classified.code,
      message: classified.message,
      httpStatus: classified.httpStatus,
    });
  });

  await new Promise<void>((resolve, reject) => {
    let settled = false;
    const finish = (err: DictationTransportError | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) reject(err);
      else resolve();
    };
    const timer = setTimeout(() => {
      finish(new DictationTransportError("REALTIME_OPEN_TIMEOUT", "REALTIME_OPEN_TIMEOUT"));
      try {
        ws.close();
      } catch {
        /* */
      }
    }, openTimeoutMs);
    ws.once("open", () => finish(null));
    ws.once("close", () => {
      finish(new DictationTransportError("TRANSPORT_CLOSED", "socket closed"));
    });
    ws.once("error", (err: unknown) => {
      const classified = classifySocketError(err);
      finish(classified);
      try {
        ws.close();
      } catch {
        /* */
      }
    });
  });

  return {
    send: (payload) => {
      if (ws.readyState !== SOCKET_OPEN_STATE) {
        emitLife({ code: "TRANSPORT_NOT_OPEN", message: "socket not open" });
        return false;
      }
      ws.send(JSON.stringify(payload));
      return true;
    },
    close: () => {
      try {
        ws.close();
      } catch {
        /* */
      }
    },
    onEvent: (h) => {
      handler = h;
      const queued = earlyEvents.splice(0);
      for (const event of queued) h(event);
    },
    onLifecycle: (h) => {
      lifecycle = h;
      if (pendingLifecycle) {
        const pending = pendingLifecycle;
        pendingLifecycle = null;
        h(pending);
      }
    },
  };
}

async function openOpenAiTranscriptionTransport(input: {
  sessionId: string;
  model: string;
  apiKey: string;
}): Promise<RealtimeTransport> {
  const { default: WebSocket } = await import("ws");
  const url = "wss://api.openai.com/v1/realtime?intent=transcription";
  const ws = new WebSocket(url, {
    headers: transcriptionSocketHeaders(input.apiKey),
  });
  return connectTranscriptionSocket(ws);
}
