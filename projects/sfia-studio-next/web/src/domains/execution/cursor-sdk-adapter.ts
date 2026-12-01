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
import { homedir } from "os";
import { join } from "path";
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
  return "SCRIPTED";
}

/**
 * Resolve Cursor SDK API key: env first, then FileCredentialStore (~/.cursor/sdk/auth.json).
 * Never logs or returns the secret to callers beyond Agent.create.
 */
export async function resolveCursorApiKey(
  env: NodeJS.ProcessEnv = process.env,
): Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }> {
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
};

/**
 * Observational LIVE reconcile — never sends a second instruction.
 * Uses Agent.getRun + wait when a runId is known.
 */
export async function observeLiveCursorRun(input: {
  runId: string;
  agentId: string | null;
  workspaceCwd: string;
  waitMs?: number;
  realEffectAuthorized?: boolean;
}): Promise<CursorObserveResult> {
  const resolved = resolveCursorAdapterMode();
  if (resolved !== "SCRIPTED" && input.realEffectAuthorized !== true) {
    return {
      terminalStatus: null,
      lastActivitySummary: null,
      resultText: null,
      limits: ["CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
    };
  }
  if (resolved === "LIVE" && input.realEffectAuthorized === true) {
    if (liveSdkBoundary?.observe) {
      const observed = await liveSdkBoundary.observe({ runId: input.runId });
      const status = observed.status.toLowerCase();
      const terminal = status === "finished" || status === "error" || status === "cancelled" ? status : null;
      return {
        terminalStatus: terminal,
        lastActivitySummary: "LIVE_PATH_SUBSTITUTED",
        resultText: observed.resultText,
        limits: ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "OBSERVE_NO_RESEND"],
      };
    }
    if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
      return {
        terminalStatus: null,
        lastActivitySummary: null,
        resultText: null,
        limits: ["LIVE_SDK_NOT_ARMED", "OBSERVE_NO_RESEND"],
      };
    }
  }
  const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND"];
  try {
    const keyResolved = await resolveCursorApiKey();
    if (!keyResolved.apiKey) {
      return {
        terminalStatus: null,
        lastActivitySummary: "SDK_OBSERVE_NO_API_KEY",
        resultText: null,
        limits: [...limits, "OBSERVE_NO_API_KEY — rester DISPATCHED"],
      };
    }
    const { Agent } = await import("@cursor/sdk");
    const run = await Agent.getRun(input.runId, {
      runtime: "local",
      cwd: input.workspaceCwd,
      // SDK typings lag behind runtime auth options used in LIVE observe.
      ...({ apiKey: keyResolved.apiKey } as Record<string, unknown>),
    } as { runtime?: "local"; cwd?: string });
    if (!run) {
      return {
        terminalStatus: null,
        lastActivitySummary: "SDK_GET_RUN_EMPTY",
        resultText: null,
        limits: [...limits, "GET_RUN_EMPTY — pas de terminal inventé"],
      };
    }
    const statusRaw = run.status;
    const statusNow =
      typeof statusRaw === "string"
        ? statusRaw
        : statusRaw && typeof statusRaw === "object" && "type" in (statusRaw as object)
          ? String((statusRaw as { type?: string }).type ?? "")
          : statusRaw != null
            ? String(statusRaw)
            : null;
    const normalized = (statusNow || "").toLowerCase();
    if (
      normalized === "finished" ||
      normalized === "error" ||
      normalized === "cancelled"
    ) {
      return {
        terminalStatus: normalized as "finished" | "error" | "cancelled",
        lastActivitySummary: `SDK_OBSERVED_${normalized.toUpperCase()}`,
        resultText: typeof run.result === "string" ? run.result : null,
        limits: [...limits, `API_KEY_SOURCE_${keyResolved.source}`],
      };
    }
    // Detached runs may refuse wait() — never invent terminal from that failure.
    if (typeof run.wait === "function") {
      try {
        const waited = await run.wait();
        const wStatus = String(waited.status ?? "").toLowerCase();
        const terminal =
          wStatus === "finished" ||
          wStatus === "error" ||
          wStatus === "cancelled"
            ? (wStatus as "finished" | "error" | "cancelled")
            : null;
        return {
          terminalStatus: terminal,
          lastActivitySummary: `SDK_WAIT_${wStatus.toUpperCase() || "EMPTY"}`,
          resultText: typeof waited.result === "string" ? waited.result : null,
          limits: [
            ...limits,
            `API_KEY_SOURCE_${keyResolved.source}`,
            "WAIT_COMPLETED_IN_OBSERVE",
          ],
        };
      } catch (waitErr) {
        return {
          terminalStatus: null,
          lastActivitySummary: "SDK_WAIT_DETACHED_OR_FAILED",
          resultText: null,
          limits: [
            ...limits,
            `WAIT_FAILED:${String((waitErr as Error)?.message ?? waitErr).slice(0, 80)}`,
            statusNow ? `LAST_STATUS_${statusNow}` : "LAST_STATUS_NONE",
          ],
        };
      }
    }
    return {
      terminalStatus: null,
      lastActivitySummary: statusNow
        ? `SDK_STATUS_${statusNow.toUpperCase()}`
        : "SDK_STATUS_UNKNOWN_NON_TERMINAL",
      resultText: null,
      limits: [...limits, "NON_TERMINAL_NO_WAIT"],
    };
  } catch (e) {
    // Fail closed: do NOT stamp terminalStatus=unknown (would look like resolution).
    return {
      terminalStatus: null,
      lastActivitySummary: "SDK_OBSERVE_FAILED",
      resultText: null,
      limits: [
        ...limits,
        `OBSERVE_FAILED:${String((e as Error)?.message ?? e).slice(0, 80)}`,
      ],
    };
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
  if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
    throw phaseErrorForDispatchFailure({
      error: new Error("LIVE_SDK_NOT_ARMED — aucun appel fournisseur"),
      agentId: null,
      runId: null,
    });
  }

  // Armed SDK path. Reached only after the qualification gate. Tests substitute the boundary above.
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
  const run = await agent.send(payload, {
    idempotencyKey: input.idempotencyKey,
    onDelta: () => {
      if (!runObservedAt) runObservedAt = new Date().toISOString();
      lastActivitySummary = "SDK_DELTA";
    },
  });
  createdRunId = run.id ?? null;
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
      if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
        return {
          stopRequestedAt,
          stopObservedAt: null,
          terminalStatus: "unknown",
          limits: ["LIVE_SDK_NOT_ARMED", "STOP_REQUEST_PERSISTED", "CANCEL_IS_NOT_ROLLBACK"],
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
