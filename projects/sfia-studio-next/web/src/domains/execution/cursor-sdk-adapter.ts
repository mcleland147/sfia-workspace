/**
 * D7 Cursor SDK adapter — SCRIPTED (tests) or LIVE (@cursor/sdk local).
 * Studio does not administer Cursor Desktop / MCP / OAuth here.
 *
 * Invariants:
 * - send() requested ≠ run observed
 * - ACK received ≠ work finished
 * - timeout ≠ absence of effect
 * - silence ≠ failure
 * - STOP requested ≠ stop observed
 * - cancel ≠ rollback
 * - run finished ≠ conforming result
 * - missing report ≠ no work done
 */

import { createHash } from "crypto";
import { existsSync, readFileSync } from "fs";
import {
  dedupeActivities,
  mapConversationTurns,
  mapInteractionUpdate,
  type MappedActivity,
} from "./realization-activity";
import { homedir } from "os";
import { join } from "path";
import { StudioError } from "@/lib/http-errors";
import { CursorPhaseError, phaseErrorForDispatchFailure } from "./cursor-pre-effect";
import { scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
import { RESTITUTION_HANDOFF_HEADINGS } from "./restitution-format";
import type { CursorLiveProjection } from "./types";

export type CursorAdapterMode = "SCRIPTED" | "LIVE";

export type CursorDispatchInput = {
  attemptId: string;
  /** Exact authorized instruction bytes. Kept for correlation. The sent payload is transmissionText. */
  instructionText: string;
  /** Exact contract bytes handed to the provider boundary. Instruction text is not a substitute. */
  transmissionText?: string;
  transmissionFingerprint?: string;
  /** Persisted STOP already requested when the run identity appears. */
  stopAlreadyRequested?: boolean;
  /** Called once the scripted run identity exists and before its terminal status is chosen. */
  onRunIdentified?: (identity: { agentId: string; runId: string }) => Promise<"continue" | "stop">;
  scriptedRestitution?: {
    pilotId: string;
    projectId: string;
    repositoryFullName: string | null;
    contractId: string;
    contractVersion: number;
    contractFingerprint: string;
    interventionId: string | null;
  } | null;
  instructionFingerprint: string;
  workspaceCwd: string;
  /** SDK idempotency — must equal attemptId to prevent blind retry. */
  idempotencyKey: string;
  modelId?: string;
  /**
   * When false (LIVE default for HTTP), return after ACK / first observation.
   * SCRIPTED still completes immediately. Full wait remains available for workers.
   */
  waitForTerminal?: boolean;
  /** Set only by the service after the qualification gate and the Pilot's Oui both pass. */
  realEffectAuthorized?: boolean;
};

export type LiveSdkBoundary = {
  send: (input: {
    payload: string;
    idempotencyKey: string;
    workspaceCwd: string;
    modelId: string;
  }) => Promise<{
    agentId: string;
    runId: string;
    terminalStatus: "finished" | "error" | "cancelled" | null;
    resultText: string | null;
  }>;
  cancel?: (input: { runId: string }) => Promise<{ status: string }>;
  observe?: (input: { runId: string }) => Promise<{ status: string; resultText: string | null }>;
};

let liveSdkBoundary: LiveSdkBoundary | null = null;
let cursorIdentityReader: (() => string | null) | null = null;

let cursorAuthProbe: (() => Promise<{ ok: boolean }>) | null = null;

/** Test seam. Production calls Cursor.me and never returns the key. */
export function __setCursorAuthProbeForTests(probe: (() => Promise<{ ok: boolean }>) | null): void {
  cursorAuthProbe = probe;
}

/** Identity check without creating or sending an agent. */
export async function assertLiveCursorIdentityReady(): Promise<void> {
  if (cursorAuthProbe) {
    const result = await cursorAuthProbe();
    if (!result.ok) {
      throw new Error("CURSOR_AUTH_NOT_READY — authentification refusée, aucun envoi");
    }
    return;
  }
  const { Cursor } = await import("@cursor/sdk");
  const status = await Cursor.auth.status();
  if (status.status !== "logged-in") {
    throw new Error("CURSOR_AUTH_NOT_READY — authentification absente, aucun envoi");
  }
  await Cursor.me();
}

export type LocalSdkStoreObservation = {
  exists: boolean;
  agents: number;
  runs: number;
  events: number;
};

let localSdkStoreReader: ((workspaceCwd: string) => Promise<LocalSdkStoreObservation | null>) | null = null;

export function __setLocalSdkStoreReaderForTests(
  reader: ((workspaceCwd: string) => Promise<LocalSdkStoreObservation | null>) | null,
): void {
  localSdkStoreReader = reader;
}

/** Read-only counts. A missing or unreadable store is not treated as an empty store. */
export async function readLocalSdkStoreObservation(
  workspaceCwd: string,
): Promise<LocalSdkStoreObservation | null> {
  if (localSdkStoreReader) return localSdkStoreReader(workspaceCwd);
  try {
    const { getDefaultSdkStateRoot } = await import("@cursor/sdk");
    const dbPath = join(getDefaultSdkStateRoot(workspaceCwd), "index.db");
    if (!existsSync(dbPath)) return null;
    // Built-in Node reader. The installed @types/node does not declare this module.
    // @ts-expect-error node:sqlite is provided by the Node runtime, not by the type package.
    const { DatabaseSync } = (await import("node:sqlite")) as {
      DatabaseSync: new (path: string, options: { readOnly: boolean }) => {
        prepare: (sql: string) => { get: () => { n?: number } | undefined };
        close: () => void;
      };
    };
    const store = new DatabaseSync(dbPath, { readOnly: true });
    try {
      const count = (table: string) => {
        const row = store.prepare(`select count(*) as n from ${table}`).get() as { n: number } | undefined;
        return Number(row?.n ?? 0);
      };
      return { exists: true, agents: count("agents"), runs: count("runs"), events: count("run_events") };
    } finally {
      store.close();
    }
  } catch {
    return null;
  }
}

/** Test seam. Production reads the local SDK store email and never the key. */
export function __setCursorIdentityReaderForTests(reader: (() => string | null) | null): void {
  cursorIdentityReader = reader;
}

export function readObservedCursorIdentity(): string | null {
  if (cursorIdentityReader) return cursorIdentityReader();
  try {
    const parsed = JSON.parse(
      readFileSync(join(homedir(), ".cursor", "sdk", "auth.json"), "utf8"),
    ) as { email?: unknown };
    const email = typeof parsed.email === "string" ? parsed.email.trim() : "";
    return email || null;
  } catch {
    return null;
  }
}

/** Test substitution at the provider boundary. It never proves a real SDK call. */
export function __setLiveSdkBoundaryForTests(boundary: LiveSdkBoundary | null): void {
  liveSdkBoundary = boundary;
}

export type CursorDispatchResult = {
  mode: CursorAdapterMode;
  provenance: "SCRIPTED" | "SUBSTITUTE" | "SDK";
  sendRequestedAt: string;
  ackReceivedAt: string | null;
  runObservedAt: string | null;
  agentId: string | null;
  runId: string | null;
  terminalStatus: CursorLiveProjection["terminalStatus"];
  lastActivitySummary: string | null;
  resultText: string | null;
  limits: string[];
  activities?: MappedActivity[];
  appliedModelId?: string | null;
  providerDurationMs?: number | null;
};

export type CursorStopResult = {
  stopRequestedAt: string;
  stopObservedAt: string | null;
  terminalStatus: CursorLiveProjection["terminalStatus"];
  limits: string[];
};

export function resolveCursorAdapterMode(
  env: NodeJS.ProcessEnv = process.env,
): CursorAdapterMode {
  const raw = (env.SFIA_CURSOR_EFFECT_MODE || "").trim().toUpperCase();
  if (raw === "LIVE") return "LIVE";
  if (raw === "SCRIPTED" || raw === "SIMULATED") return "SCRIPTED";
  throw new StudioError(
    "NOT_CONFIGURED",
    raw
      ? "Mode Cursor inconnu — aucun mode de qualification implicite"
      : "Mode Cursor absent — aucun mode de qualification implicite",
    { httpStatus: 503 },
  );
}

/**
 * Resolve Cursor SDK API key: env first, then FileCredentialStore (~/.cursor/sdk/auth.json).
 * Never logs or returns the secret to callers beyond Agent.create.
 */
let apiKeyResolverForTests: ((
  env: NodeJS.ProcessEnv,
) => Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }>) | null = null;

/** Test seam. Production resolves the env or the local credential store. */
export function __setCursorApiKeyResolverForTests(
  resolver: typeof apiKeyResolverForTests,
): void {
  apiKeyResolverForTests = resolver;
}

export async function resolveCursorApiKey(
  env: NodeJS.ProcessEnv = process.env,
): Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }> {
  if (apiKeyResolverForTests) return apiKeyResolverForTests(env);
  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
  if (visualReferenceAllowed(env)) return { apiKey: null, source: "NONE" };
  const fromEnv = (env.CURSOR_API_KEY || "").trim();
  if (fromEnv) return { apiKey: fromEnv, source: "ENV" };
  try {
    const { FileCredentialStore } = await import("@cursor/sdk");
    const store = new FileCredentialStore();
    const creds = await store.load();
    const key = typeof creds?.apiKey === "string" ? creds.apiKey.trim() : "";
    if (key) return { apiKey: key, source: "FILE_CREDENTIAL_STORE" };
  } catch {
    /* store unavailable */
  }
  return { apiKey: null, source: "NONE" };
}

/** Default model when plan omits modelId — SDK rejects create without a model. */
export function resolveCursorModelId(
  modelId: string | undefined,
  env: NodeJS.ProcessEnv = process.env,
): string {
  const fromInput = (modelId || "").trim();
  if (fromInput) return fromInput;
  const fromEnv = (env.SFIA_CURSOR_MODEL_ID || "").trim();
  if (fromEnv) return fromEnv;
  return "composer-2.5";
}

export type CursorObserveResult = {
  terminalStatus: CursorLiveProjection["terminalStatus"];
  lastActivitySummary: string | null;
  resultText: string | null;
  limits: string[];
  activities: MappedActivity[];
  appliedModelId: string | null;
  providerDurationMs: number | null;
  observationRead: boolean;
  getRunDurationMs?: number | null;
  conversationDurationMs?: number | null;
};

const LIVE_ACTIVITY_CAP = 80;

type HeldActivity = { activity: MappedActivity; receivedAt: string };
type ActivityBuffer = { items: HeldActivity[]; saturated: boolean };

const liveActivityBuffers = new Map<string, ActivityBuffer>();

function bufferFor(bufferKey: string): ActivityBuffer {
  let current = liveActivityBuffers.get(bufferKey);
  if (!current) {
    current = { items: [], saturated: false };
    liveActivityBuffers.set(bufferKey, current);
  }
  return current;
}

function rememberLiveActivity(bufferKey: string, item: MappedActivity, receivedAt?: string): void {
  const current = bufferFor(bufferKey);
  if (current.items.some((existing) => existing.activity.key === item.key)) return;
  current.items.push({ activity: item, receivedAt: receivedAt ?? new Date().toISOString() });
  if (current.items.length > LIVE_ACTIVITY_CAP) {
    current.items.splice(0, current.items.length - LIVE_ACTIVITY_CAP);
    current.saturated = true;
  }
}

/** Test and dispatch ingress. The buffer keeps the event until a durable ack. */
export function holdLiveActivity(bufferKey: string, item: MappedActivity, receivedAt?: string): void {
  rememberLiveActivity(bufferKey, item, receivedAt);
}

export function peekLiveActivities(bufferKey: string): HeldActivity[] {
  return [...(liveActivityBuffers.get(bufferKey)?.items ?? [])];
}

export function liveActivityBufferSaturated(bufferKey: string): boolean {
  return liveActivityBuffers.get(bufferKey)?.saturated === true;
}

export function acknowledgeLiveActivities(bufferKey: string, keys: string[]): void {
  const current = liveActivityBuffers.get(bufferKey);
  if (!current || keys.length === 0) return;
  const drop = new Set(keys);
  current.items = current.items.filter((item) => !drop.has(item.activity.key));
  if (current.items.length === 0 && !current.saturated) liveActivityBuffers.delete(bufferKey);
}

export function relocateLiveActivities(fromKey: string, toKey: string): void {
  if (!fromKey || fromKey === toKey) return;
  const source = liveActivityBuffers.get(fromKey);
  if (!source) return;
  const target = bufferFor(toKey);
  for (const item of source.items) {
    if (target.items.some((existing) => existing.activity.key === item.activity.key)) continue;
    target.items.push(item);
  }
  if (target.items.length > LIVE_ACTIVITY_CAP) {
    target.items.splice(0, target.items.length - LIVE_ACTIVITY_CAP);
    target.saturated = true;
  }
  if (source.saturated) target.saturated = true;
  liveActivityBuffers.delete(fromKey);
}

export function copyLiveActivities(bufferKey: string): MappedActivity[] {
  return peekLiveActivities(bufferKey).map((item) => ({
    ...item.activity,
    receivedAt: item.receivedAt,
  }));
}

export function drainLiveActivities(bufferKey: string): MappedActivity[] {
  const copied = copyLiveActivities(bufferKey);
  liveActivityBuffers.delete(bufferKey);
  return copied;
}

export function __resetLiveActivityBuffersForTests(): void {
  liveActivityBuffers.clear();
}

function readReportedModelId(model: unknown): string | null {
  if (typeof model === "string" && model.trim()) return model.trim();
  if (model && typeof model === "object" && "id" in model && typeof (model as { id?: unknown }).id === "string") {
    const id = (model as { id: string }).id.trim();
    return id || null;
  }
  return null;
}

function observeBase(partial: Partial<CursorObserveResult> & Pick<CursorObserveResult, "limits">): CursorObserveResult {
  return {
    terminalStatus: partial.terminalStatus ?? null,
    lastActivitySummary: partial.lastActivitySummary ?? null,
    resultText: partial.resultText ?? null,
    limits: partial.limits,
    activities: partial.activities ?? [],
    appliedModelId: partial.appliedModelId ?? null,
    providerDurationMs: partial.providerDurationMs ?? null,
    observationRead: partial.observationRead ?? false,
    getRunDurationMs: partial.getRunDurationMs ?? null,
    conversationDurationMs: partial.conversationDurationMs ?? null,
  };
}

type ReadableRun = {
  status?: unknown;
  result?: unknown;
  durationMs?: number;
  model?: unknown;
  supports?: (operation: string) => boolean;
  conversation?: () => Promise<unknown>;
};

async function replayFromHandle(
  run: ReadableRun,
): Promise<{ activities: MappedActivity[]; conversationLimit: string | null; durationMs: number }> {
  const started = Date.now();
  if (typeof run.conversation !== "function" || run.supports?.("conversation") === false) {
    return { activities: [], conversationLimit: "CONVERSATION_UNSUPPORTED", durationMs: 0 };
  }
  try {
    const turns = await run.conversation();
    const replayed = mapConversationTurns(Array.isArray(turns) ? turns as never : []);
    return { activities: dedupeActivities(replayed), conversationLimit: null, durationMs: Date.now() - started };
  } catch {
    return { activities: [], conversationLimit: "CONVERSATION_UNAVAILABLE", durationMs: Date.now() - started };
  }
}

export type CursorProviderReadProbe = (input: { runId: string }) => Promise<{
  status: string;
  resultText?: string | null;
  durationMs?: number | null;
  model?: string | null;
  conversation?: () => Promise<unknown>;
}>;

let providerReadProbe: CursorProviderReadProbe | null = null;

/** Replaces only the provider read. Buffer, persistence and the supervisor stay real. */
export function __setCursorProviderReadProbeForTests(next: CursorProviderReadProbe | null): void {
  providerReadProbe = next;
}

/**
 * Observational LIVE read — never sends a second instruction.
 * Status comes from getRun. conversation() runs only for a catch-up or a terminal state.
 * The memory buffer is not drained here: persistence acknowledges it.
 */
export async function observeLiveCursorRun(input: {
  runId: string;
  agentId: string | null;
  workspaceCwd: string;
  waitMs?: number;
  realEffectAuthorized?: boolean;
  catchUp?: boolean;
}): Promise<CursorObserveResult> {
  const resolved = resolveCursorAdapterMode();
  if (resolved !== "SCRIPTED" && input.realEffectAuthorized !== true) {
    return observeBase({
      limits: ["CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
    });
  }
  if (resolved === "LIVE" && input.realEffectAuthorized === true) {
    if (liveSdkBoundary?.observe) {
      const observed = await liveSdkBoundary.observe({ runId: input.runId });
      const status = observed.status.toLowerCase();
      const terminal = status === "finished" || status === "error" || status === "cancelled" ? status : null;
      return observeBase({
        terminalStatus: terminal,
        lastActivitySummary: "LIVE_PATH_SUBSTITUTED",
        resultText: observed.resultText,
        limits: ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "OBSERVE_NO_RESEND"],
        observationRead: true,
      });
    }
  }
  const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND", "OBSERVE_STATUS_WITHOUT_WAIT"];
  const readStarted = Date.now();
  try {
    let readable: ReadableRun;
    let keySource = "PROBE";
    if (providerReadProbe) {
      const probed = await providerReadProbe({ runId: input.runId });
      readable = {
        status: probed.status,
        result: probed.resultText,
        durationMs: probed.durationMs ?? undefined,
        model: probed.model,
        conversation: probed.conversation,
      };
    } else {
      const keyResolved = await resolveCursorApiKey();
      if (!keyResolved.apiKey) {
        return observeBase({
          lastActivitySummary: "SDK_OBSERVE_NO_API_KEY",
          limits: [...limits, "OBSERVE_NO_API_KEY — rester DISPATCHED"],
          getRunDurationMs: Date.now() - readStarted,
        });
      }
      keySource = keyResolved.source;
      const { Agent } = await import("@cursor/sdk");
      const run = await Agent.getRun(input.runId, {
        runtime: "local",
        cwd: input.workspaceCwd,
        // SDK typings lag behind runtime auth options used in LIVE observe.
        ...({ apiKey: keyResolved.apiKey } as Record<string, unknown>),
      } as { runtime?: "local"; cwd?: string });
      if (!run) {
        return observeBase({
          lastActivitySummary: "SDK_GET_RUN_EMPTY",
          limits: [...limits, "GET_RUN_EMPTY — pas de terminal inventé"],
          getRunDurationMs: Date.now() - readStarted,
        });
      }
      readable = run as ReadableRun;
    }
    const getRunDurationMs = Date.now() - readStarted;
    if (readable.supports?.("wait") === false) limits.push("WAIT_UNSUPPORTED_ON_DETACHED_RUN");
    const statusRaw = readable.status;
    const statusNow =
      typeof statusRaw === "string"
        ? statusRaw
        : statusRaw && typeof statusRaw === "object" && "type" in (statusRaw as object)
          ? String((statusRaw as { type?: string }).type ?? "")
          : statusRaw != null
            ? String(statusRaw)
            : null;
    const normalized = (statusNow || "").toLowerCase();
    const terminal =
      normalized === "finished" || normalized === "error" || normalized === "cancelled"
        ? (normalized as "finished" | "error" | "cancelled")
        : null;
    let activities: MappedActivity[] = [];
    let conversationDurationMs: number | null = null;
    if (terminal || input.catchUp) {
      const collected = await replayFromHandle(readable);
      activities = collected.activities;
      conversationDurationMs = collected.durationMs;
      if (collected.conversationLimit) limits.push(collected.conversationLimit);
    } else {
      limits.push("CONVERSATION_DEFERRED_WHILE_RUNNING");
    }
    const providerDurationMs =
      typeof readable.durationMs === "number" && Number.isFinite(readable.durationMs)
        ? readable.durationMs
        : null;
    return observeBase({
      terminalStatus: terminal,
      lastActivitySummary: terminal
        ? `SDK_OBSERVED_${terminal.toUpperCase()}`
        : statusNow
          ? `SDK_STATUS_${statusNow.toUpperCase()}`
          : "SDK_STATUS_UNKNOWN_NON_TERMINAL",
      resultText: typeof readable.result === "string" ? readable.result : null,
      limits: [...limits, `API_KEY_SOURCE_${keySource}`],
      activities,
      appliedModelId: readReportedModelId(readable.model),
      providerDurationMs,
      observationRead: true,
      getRunDurationMs,
      conversationDurationMs,
    });
  } catch (e) {
    // Fail closed: do NOT stamp terminalStatus=unknown (would look like resolution).
    // The buffer stays until a durable acknowledgement.
    return observeBase({
      lastActivitySummary: "SDK_OBSERVE_FAILED",
      limits: [
        ...limits,
        `OBSERVE_FAILED:${String((e as Error)?.message ?? e).slice(0, 80)}`,
      ],
      getRunDurationMs: Date.now() - readStarted,
    });
  }
}

/** In-memory scripted runs for DETERMINISTIC tests — not a parallel business path. */
const scriptedRuns = new Map<
  string,
  {
    agentId: string;
    runId: string;
    status: "running" | "finished" | "error" | "cancelled";
    instructionFingerprint: string;
    resultText: string;
    observationsLeft: number;
  }
>();
let scriptedObserveFaultsLeft: number | null = null;

const scriptedTransmissions = new Map<string, string>();
let scriptedAdapterInvocations = 0;
let scriptedDispatchCount = 0;
let scriptedIdempotentReplays = 0;

export function readScriptedTransmission(attemptId: string): string | null {
  return scriptedTransmissions.get(attemptId) ?? null;
}

/** Every entry into the provider adapter, including a refusal inside the adapter. */
export function readScriptedAdapterInvocations(): number {
  return scriptedAdapterInvocations;
}

/** New scripted runs. An idempotent replay does not increment it. */
export function readScriptedDispatchCount(): number {
  return scriptedDispatchCount;
}

/** Adapter entries that found an existing scripted run and did not create one. */
export function readScriptedIdempotentReplayCount(): number {
  return scriptedIdempotentReplays;
}

export function __resetScriptedCursorRunsForTests(): void {
  scriptedRuns.clear();
  scriptedTransmissions.clear();
  scriptedAdapterInvocations = 0;
  scriptedDispatchCount = 0;
  scriptedIdempotentReplays = 0;
  scriptedObserveFaultsLeft = null;
  scriptedResultFactory = null;
  liveSdkBoundary = null;
  cursorIdentityReader = null;
  liveActivityBuffers.clear();
}

function scriptedHoldCount(): number {
  const raw = Number(process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS || "0");
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
}

function consumeScriptedObserveFault(): boolean {
  if (scriptedObserveFaultsLeft === null) {
    const raw = Number(process.env.SFIA_CURSOR_SCRIPTED_OBSERVE_FAULTS || "0");
    scriptedObserveFaultsLeft = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
  }
  if (scriptedObserveFaultsLeft <= 0) return false;
  scriptedObserveFaultsLeft -= 1;
  return true;
}

export type ScriptedObservation = {
  agentId: string;
  runId: string;
  status: "running" | "finished" | "error" | "cancelled";
  resultText: string | null;
  lastActivitySummary: string;
  declaredBlockage: string | null;
};

/** Observe one scripted run. A hold keeps it running. The first observation does not finish it when a hold is set. */
export function observeScriptedRun(attemptId: string): ScriptedObservation | null {
  const existing = scriptedRuns.get(attemptId);
  if (!existing) return null;
  if (consumeScriptedObserveFault()) {
    throw new Error("SCRIPTED_OBSERVE_UNAVAILABLE");
  }
  if (existing.status !== "running") {
    return {
      agentId: existing.agentId,
      runId: existing.runId,
      status: existing.status,
      resultText: existing.resultText,
      lastActivitySummary:
        existing.status === "finished" ? "SCRIPTED_ALREADY_FINISHED" : `SCRIPTED_${existing.status.toUpperCase()}`,
      declaredBlockage: null,
    };
  }
  if (existing.observationsLeft > 0) {
    existing.observationsLeft -= 1;
    const declared = (process.env.SFIA_CURSOR_SCRIPTED_BLOCKAGE || "").trim();
    return {
      agentId: existing.agentId,
      runId: existing.runId,
      status: "running",
      resultText: null,
      lastActivitySummary: "SCRIPTED_OBSERVATION_RUNNING",
      declaredBlockage: declared || null,
    };
  }
  existing.status = "finished";
  return {
    agentId: existing.agentId,
    runId: existing.runId,
    status: "finished",
    resultText: existing.resultText,
    lastActivitySummary: "SCRIPTED_OBSERVATION_FINISHED",
    declaredBlockage: null,
  };
}

/** When true, SCRIPTED returns DISPATCHED/RUNNING first; reconcile advances to finished. */
export function isScriptedPhasedMode(env: NodeJS.ProcessEnv = process.env): boolean {
  return (env.SFIA_CURSOR_SCRIPTED_PHASED || "").trim() === "1";
}

export function __setScriptedObservationsLeftForTests(attemptId: string, left: number): void {
  const existing = scriptedRuns.get(attemptId);
  if (existing) existing.observationsLeft = left;
}

export function getScriptedRun(attemptId: string) {
  return scriptedRuns.get(attemptId) ?? null;
}

/** Advance a phased SCRIPTED run to finished — used by reconcile, never a second send. */
export function advanceScriptedRunToFinished(attemptId: string): {
  agentId: string;
  runId: string;
  resultText: string;
  lastActivitySummary: string;
} | null {
  const existing = scriptedRuns.get(attemptId);
  if (!existing) return null;
  if (existing.status === "finished") {
    return {
      agentId: existing.agentId,
      runId: existing.runId,
      resultText: existing.resultText,
      lastActivitySummary: "SCRIPTED_ALREADY_FINISHED",
    };
  }
  if (existing.status !== "running") return null;
  existing.status = "finished";
  return {
    agentId: existing.agentId,
    runId: existing.runId,
    resultText: existing.resultText,
    lastActivitySummary: "SCRIPTED_OBSERVATION_FINISHED",
  };
}

type ScriptedResultFactory = (input: {
  attemptId: string;
  instructionFingerprint: string;
  runId: string;
  agentId: string;
}) => string;

let scriptedResultFactory: ScriptedResultFactory | null = null;

/** Test fixture. The product path keeps buildScriptedReport when this is unset. */
export function __setScriptedResultFactoryForTests(next: ScriptedResultFactory | null): void {
  scriptedResultFactory = next;
}

function buildScriptedReport(input: CursorDispatchInput, runId: string): string {
  const context = input.scriptedRestitution;
  if (!context?.repositoryFullName) {
    return JSON.stringify({
      format: "sfia.cursor.sdk-report",
      version: "v1",
      attemptId: input.attemptId,
      summary: "Retour SCRIPTED sans dépôt de restitution.",
      limits: ["SCRIPTED_REPOSITORY_ABSENT", "NOT_A_LIVE_SDK_RESULT"],
    });
  }
  const branch = "scripted/restitution";
  const workSha = scriptedPutTree(context.pilotId, context.repositoryFullName, branch, {
    "docs/note.md": "note scripted de qualification",
  });
  const identity = [
    `projectId: ${context.projectId}`,
    `interventionId: ${context.interventionId ?? ""}`,
    `contractId: ${context.contractId}`,
    `contractVersion: ${context.contractVersion}`,
    `contractFingerprint: ${context.contractFingerprint}`,
    `attemptId: ${input.attemptId}`,
    `sdkRunId: ${runId}`,
    `repository: ${context.repositoryFullName}`,
  ].join("\n");
  const handoff = RESTITUTION_HANDOFF_HEADINGS.map((heading) =>
    heading === "Identification"
      ? `## Identification\n\n${identity}`
      : `## ${heading}\n\nFait scripted.`,
  ).join("\n");
  const handoffSha = scriptedPutTree(context.pilotId, context.repositoryFullName, branch, {
    "docs/handoff.md": handoff,
    "docs/manifest.json": JSON.stringify({
      format: "sfia.cursor.collection-manifest",
      version: "v1",
      entries: [
        {
          kind: "production",
          role: "note",
          attemptId: input.attemptId,
          repository: context.repositoryFullName,
          branch,
          commit: workSha,
          path: "docs/note.md",
          nativeRef: null,
          availability: "declared",
          contentFingerprint: null,
          absenceReason: null,
        },
      ],
    }),
  });
  return JSON.stringify({
    format: "sfia.cursor.sdk-report",
    version: "v1",
    projectId: context.projectId,
    interventionId: context.interventionId,
    contractId: context.contractId,
    contractVersion: context.contractVersion,
    contractFingerprint: context.contractFingerprint,
    attemptId: input.attemptId,
    summary: "Restitution SCRIPTED du parcours gouverné.",
    done: ["docs/note.md"],
    notDone: [],
    declaredVerdict: "terminé",
    expectedResult: "note",
    testsRun: [],
    testsFailed: [],
    testsNotRun: ["LIVE"],
    blockers: [],
    reserves: ["SCRIPTED"],
    limits: ["NOT_A_LIVE_SDK_RESULT", "SCRIPTED_PUBLICATION"],
    repository: context.repositoryFullName,
    branchUsed: branch,
    workSha,
    handoffCommitSha: handoffSha,
    handoffPath: "docs/handoff.md",
    manifestPath: "docs/manifest.json",
    absences: [],
    sdkRunId: runId,
  });
}

/** C1 guard. True when a provider call would be LIVE or the modes disagree. */
function sdkResultText(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

export function cursorLiveDispatchBlocked(planMode: string, resolvedMode: string): boolean {
  return planMode === "LIVE" || resolvedMode === "LIVE" || planMode !== resolvedMode;
}

export async function dispatchCursorRun(
  input: CursorDispatchInput,
  mode = resolveCursorAdapterMode(),
): Promise<CursorDispatchResult> {
  scriptedAdapterInvocations += 1;
  const sendRequestedAt = new Date().toISOString();
  const resolved = resolveCursorAdapterMode();
  const scripted = mode === "SCRIPTED" && resolved === "SCRIPTED";
  const authorizedLive = input.realEffectAuthorized === true && mode === "LIVE" && resolved === "LIVE";
  if (!scripted && !authorizedLive) {
    throw new Error(
      "CURSOR_LIVE_DISPATCH_FORBIDDEN — effet LIVE non autorisé, aucun appel fournisseur",
    );
  }
  const payload = input.transmissionText?.trim() ? input.transmissionText : "";
  if (!payload) {
    throw new Error("INTEGRAL_TRANSMISSION_REQUIRED — l'instruction seule n'est pas le contrat");
  }
  if (!input.transmissionFingerprint) {
    throw new Error("TRANSMISSION_FINGERPRINT_REQUIRED — l'empreinte de transmission est obligatoire");
  }
  const actualFingerprint = createHash("sha256").update(payload, "utf8").digest("hex");
  if (actualFingerprint !== input.transmissionFingerprint) {
    throw new Error("TRANSMISSION_FINGERPRINT_DIVERGED");
  }
  if (mode === "SCRIPTED") {
    scriptedTransmissions.set(input.attemptId, payload);
    const existing = scriptedRuns.get(input.idempotencyKey);
    if (existing) {
      scriptedIdempotentReplays += 1;
      return {
        mode,
        sendRequestedAt,
        ackReceivedAt: sendRequestedAt,
        runObservedAt: sendRequestedAt,
        agentId: existing.agentId,
        runId: existing.runId,
        terminalStatus: existing.status === "running" ? null : existing.status,
        provenance: "SCRIPTED",
        lastActivitySummary: "SCRIPTED_IDEMPOTENT_REPLAY",
        resultText: existing.status === "finished" ? existing.resultText : null,
        limits: ["SCRIPTED_MODE", "IDEMPOTENT_REPLAY"],
      };
    }
    scriptedDispatchCount += 1;
    const agentId = `scripted-agent-${input.attemptId}`;
    const runId = `scripted-run-${input.attemptId}`;
    const resultText = scriptedResultFactory
      ? scriptedResultFactory({
          attemptId: input.attemptId,
          instructionFingerprint: input.instructionFingerprint,
          runId,
          agentId,
        })
      : buildScriptedReport(input, runId);
    const handling = input.onRunIdentified ? await input.onRunIdentified({ agentId, runId }) : "continue";
    const terminalOverride = (process.env.SFIA_CURSOR_SCRIPTED_TERMINAL || "").trim();
    const providerFailure = terminalOverride === "error";
    const scriptedTerminal =
      input.stopAlreadyRequested || (handling === "stop" && !providerFailure)
        ? "cancelled"
        : terminalOverride === "error" || terminalOverride === "cancelled"
          ? terminalOverride
          : "finished";
    const phased =
      !input.stopAlreadyRequested &&
      handling !== "stop" &&
      !providerFailure &&
      (isScriptedPhasedMode() || input.waitForTerminal === false);
    scriptedRuns.set(input.idempotencyKey, {
      agentId,
      runId,
      status: phased ? "running" : scriptedTerminal,
      instructionFingerprint: input.instructionFingerprint,
      resultText,
      observationsLeft: phased ? scriptedHoldCount() : 0,
    });
    // C12 T-04 — same DROP_ACK fault as LIVE (deterministic SCRIPTED path).
    if ((process.env.SFIA_CURSOR_FAULT_AFTER_SEND || "").trim().toUpperCase() === "DROP_ACK") {
      throw new Error(
        "SFIA_CURSOR_FAULT_AFTER_SEND=DROP_ACK — ACK perdu après effet SDK possible",
      );
    }
    if (phased) {
      return {
        mode,
        sendRequestedAt,
        ackReceivedAt: sendRequestedAt,
        runObservedAt: sendRequestedAt,
        agentId,
        runId,
        terminalStatus: null,
        provenance: "SCRIPTED",
        lastActivitySummary: "SCRIPTED_OBSERVATION_RUNNING",
        resultText: null,
        limits: [
          "SCRIPTED_MODE",
          "SCRIPTED_PHASED",
          "NO_REAL_SIDE_EFFECT",
          "REQUIRES_RECONCILE_TO_FINISH",
        ],
      };
    }
    return {
      mode,
      sendRequestedAt,
      ackReceivedAt: sendRequestedAt,
      runObservedAt: sendRequestedAt,
      agentId,
      runId,
        terminalStatus: scriptedTerminal,
        provenance: "SCRIPTED",
        lastActivitySummary: scriptedTerminal === "finished" ? "SCRIPTED_FINISHED" : "SCRIPTED_TERMINAL",
      resultText,
      limits: ["SCRIPTED_MODE", "NO_REAL_SIDE_EFFECT"],
    };
  }

  if (input.stopAlreadyRequested) {
    throw new Error("STOP_OPPOSED — aucun appel fournisseur");
  }
  if (liveSdkBoundary) {
    const sent = await liveSdkBoundary.send({
      payload,
      idempotencyKey: input.idempotencyKey,
      workspaceCwd: input.workspaceCwd,
      modelId: resolveCursorModelId(input.modelId),
    });
    let terminalStatus = sent.terminalStatus;
    const limits = ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "NO_REAL_SIDE_EFFECT"];
    const naturalEnd = terminalStatus === "finished" || terminalStatus === "error";
    if (!naturalEnd && sent.runId && input.onRunIdentified) {
      const handling = await input.onRunIdentified({ agentId: sent.agentId, runId: sent.runId });
      if (handling === "stop") {
        limits.push("DEFERRED_STOP_APPLIED", "CANCEL_IS_NOT_CONFIRMATION", "CANCEL_IS_NOT_ROLLBACK");
        if (liveSdkBoundary.cancel) {
          const cancelled = await liveSdkBoundary.cancel({ runId: sent.runId });
          if (cancelled.status.toLowerCase() === "cancelled") terminalStatus = "cancelled";
          else limits.push("CANCEL_REQUESTED_NOT_CONFIRMED");
        } else {
          limits.push("CANCEL_REQUESTED_NOT_CONFIRMED");
        }
      }
    }
    return {
      mode: "LIVE",
      provenance: "SUBSTITUTE",
      sendRequestedAt,
      ackReceivedAt: sendRequestedAt,
      runObservedAt: sendRequestedAt,
      agentId: sent.agentId,
      runId: sent.runId,
      terminalStatus,
      lastActivitySummary: "LIVE_PATH_SUBSTITUTED",
      resultText: sent.resultText,
      limits,
    };
  }
  // Owner-authorized LIVE path. Tests substitute the boundary above. A missing key stays a technical refusal.
  const keyResolved = await resolveCursorApiKey();
  if (!keyResolved.apiKey) {
    throw phaseErrorForDispatchFailure({
      error: new Error("CURSOR_SDK_UNAVAILABLE — ni CURSOR_API_KEY ni FileCredentialStore"),
      agentId: null,
      runId: null,
    });
  }
  const modelId = resolveCursorModelId(input.modelId);
  const { Agent } = await import("@cursor/sdk");
  const apiKey = keyResolved.apiKey ?? undefined;
  if (!apiKey) {
    throw phaseErrorForDispatchFailure({
      error: new Error("CURSOR_SDK_UNAVAILABLE — clé absente après résolution"),
      agentId: null,
      runId: null,
    });
  }
  let createdAgentId: string | null = null;
  let createdRunId: string | null = null;
  try {
  const agent = await Agent.create({
    apiKey,
    model: { id: modelId },
    local: { cwd: input.workspaceCwd },
  });
  createdAgentId = agent.agentId;
  let ackReceivedAt: string | null = null;
  let runObservedAt: string | null = null;
  let lastActivitySummary: string | null = null;
  let activityKey = input.attemptId;
  const run = await agent.send(payload, {
    idempotencyKey: input.idempotencyKey,
    onDelta: ({ update }) => {
      if (!runObservedAt) runObservedAt = new Date().toISOString();
      const mapped = mapInteractionUpdate(update);
      if (!mapped) return;
      holdLiveActivity(activityKey, mapped);
      lastActivitySummary = mapped.summary;
    },
  });
  createdRunId = run.id ?? null;
  if (createdRunId && createdRunId !== activityKey) {
    relocateLiveActivities(activityKey, createdRunId);
    activityKey = createdRunId;
  }
  /**
   * C12 / T-04 — deterministic fault injection AFTER SDK send accepted.
   * DROP_ACK: throw before Studio persists agentId/runId → AMBIGUOUS + priorSend.
   * Never use outside DEV fault tests.
   */
  const fault = (process.env.SFIA_CURSOR_FAULT_AFTER_SEND || "").trim().toUpperCase();
  if (fault === "DROP_ACK") {
    throw new Error(
      "SFIA_CURSOR_FAULT_AFTER_SEND=DROP_ACK — ACK perdu après effet SDK possible",
    );
  }
  ackReceivedAt = new Date().toISOString();
  if (!runObservedAt) runObservedAt = ackReceivedAt;
  const identifiedRunId = run.id ?? null;
  if (identifiedRunId && input.onRunIdentified) {
    const handling = await input.onRunIdentified({ agentId: agent.agentId, runId: identifiedRunId });
    if (handling === "stop") {
      if (typeof run.cancel === "function") await run.cancel();
      return {
        mode,
        sendRequestedAt,
        ackReceivedAt,
        runObservedAt,
        agentId: agent.agentId,
        runId: identifiedRunId,
        terminalStatus: null,
        provenance: "SDK",
        lastActivitySummary: lastActivitySummary ?? "SDK_CANCEL_REQUESTED_NOT_CONFIRMED",
        resultText: null,
        activities: copyLiveActivities(activityKey),
        limits: [
          "LIVE_SDK",
          `API_KEY_SOURCE_${keyResolved.source}`,
          `MODEL_${modelId}`,
          "DEFERRED_STOP_APPLIED",
          "CANCEL_REQUESTED_NOT_CONFIRMED",
          "CANCEL_IS_NOT_ROLLBACK",
        ],
      };
    }
  }

  const waitForTerminal = input.waitForTerminal === true;
  if (!waitForTerminal) {
    return {
      mode,
      sendRequestedAt,
      ackReceivedAt,
      runObservedAt,
      agentId: agent.agentId,
      runId: run.id ?? null,
      terminalStatus: null,
      provenance: "SDK",
      lastActivitySummary: lastActivitySummary ?? "SDK_ACK_ACCEPTED_NOT_TERMINAL",
      resultText: null,
      activities: copyLiveActivities(activityKey),
      limits: [
        "LIVE_SDK",
        "DISPATCH_ACCEPTED_WITHOUT_WAIT",
        `API_KEY_SOURCE_${keyResolved.source}`,
        `MODEL_${modelId}`,
        "REPORT_MUST_BE_INGESTED_SEPARATELY",
        "SUPERVISION_VIA_D7_LIVE_SUPERVISOR_OR_RECONCILE",
      ],
    };
  }

  const waited = await run.wait();
  const terminal =
    waited.status === "finished" ||
    waited.status === "error" ||
    waited.status === "cancelled"
      ? waited.status
      : "unknown";
  const waitedResult = sdkResultText(waited.result);
  return {
    mode,
    sendRequestedAt,
    ackReceivedAt,
    runObservedAt,
    agentId: agent.agentId,
    runId: run.id ?? null,
    terminalStatus: terminal,
    provenance: "SDK",
    lastActivitySummary: lastActivitySummary ?? `SDK_${String(waited.status).toUpperCase()}`,
    resultText: waitedResult,
    activities: copyLiveActivities(activityKey),
    appliedModelId: readReportedModelId(waited.model),
    providerDurationMs: typeof waited.durationMs === "number" ? waited.durationMs : null,
    limits: [
      "LIVE_SDK",
      `API_KEY_SOURCE_${keyResolved.source}`,
      `MODEL_${modelId}`,
      "REPORT_MUST_BE_INGESTED_SEPARATELY",
      "WAIT_COMPLETED_IN_ADAPTER",
    ],
  };
  } catch (error) {
    if (error instanceof CursorPhaseError) throw error;
    throw phaseErrorForDispatchFailure({
      error,
      agentId: createdAgentId,
      runId: createdRunId,
    });
  }
}

export async function stopCursorRun(input: {
  attemptId: string;
  agentId: string | null;
  runId: string | null;
  workspaceCwd: string;
  mode?: CursorAdapterMode;
  realEffectAuthorized?: boolean;
}): Promise<CursorStopResult> {
  const mode = input.mode ?? resolveCursorAdapterMode();
  const stopRequestedAt = new Date().toISOString();
  if (mode !== "SCRIPTED" || resolveCursorAdapterMode() !== "SCRIPTED") {
    if (input.realEffectAuthorized === true && mode === "LIVE" && resolveCursorAdapterMode() === "LIVE" && input.runId) {
      if (liveSdkBoundary?.cancel) {
        const cancelled = await liveSdkBoundary.cancel({ runId: input.runId });
        const confirmed = cancelled.status.toLowerCase() === "cancelled";
        return {
          stopRequestedAt,
          stopObservedAt: confirmed ? new Date().toISOString() : null,
          terminalStatus: confirmed ? "cancelled" : "unknown",
          limits: ["LIVE_PATH_SUBSTITUTED", "CANCEL_IS_NOT_CONFIRMATION", "CANCEL_IS_NOT_ROLLBACK"],
        };
      }
      const keyResolved = await resolveCursorApiKey();
      if (!keyResolved.apiKey) {
        return {
          stopRequestedAt,
          stopObservedAt: null,
          terminalStatus: "unknown",
          limits: ["CURSOR_SDK_UNAVAILABLE", "STOP_REQUEST_PERSISTED", "CANCEL_IS_NOT_ROLLBACK"],
        };
      }
      const { Agent } = await import("@cursor/sdk");
      const run = await Agent.getRun(input.runId, {
        runtime: "local",
        cwd: input.workspaceCwd,
        ...({ apiKey: keyResolved.apiKey } as Record<string, unknown>),
      } as { runtime?: "local"; cwd?: string });
      if (typeof run?.cancel === "function") await run.cancel();
      return {
        stopRequestedAt,
        stopObservedAt: null,
        terminalStatus: "unknown",
        limits: ["LIVE_SDK", "CANCEL_REQUESTED_NOT_CONFIRMED", "CANCEL_IS_NOT_ROLLBACK"],
      };
    }
    return {
      stopRequestedAt,
      stopObservedAt: null,
      terminalStatus: "unknown",
      limits: ["CURSOR_LIVE_STOP_FORBIDDEN", "CANCEL_IS_NOT_ROLLBACK"],
    };
  }
  const existing = scriptedRuns.get(input.attemptId);
  if (existing?.status === "running") {
    existing.status = "cancelled";
    return {
      stopRequestedAt,
      stopObservedAt: new Date().toISOString(),
      terminalStatus: "cancelled",
      limits: ["SCRIPTED_MODE", "CANCEL_IS_NOT_ROLLBACK", "STOP_CONFIRMED_SCRIPTED"],
    };
  }
  if (existing?.status === "finished") {
    return {
      stopRequestedAt,
      stopObservedAt: null,
      terminalStatus: "finished",
      limits: ["SCRIPTED_MODE", "NATURAL_END_ALREADY_OBSERVED", "CANCEL_IS_NOT_ROLLBACK"],
    };
  }
  return {
    stopRequestedAt,
    stopObservedAt: null,
    terminalStatus: "unknown",
    limits: ["SCRIPTED_MODE", "STOP_NOT_CONFIRMED_NO_RUN", "CANCEL_IS_NOT_ROLLBACK"],
  };
}
