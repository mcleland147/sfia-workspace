/**
 * Optional read-only specialist under Nora, via Agents SDK asTool.
 * Each mission gets a fresh agent. Studio admits the resource.
 * The specialist is not an interlocutor and has no mutative or web authority.
 */
import { Agent, tool } from "@openai/agents";
import { z } from "zod";
import { admitModelEffort, type CognitiveEffort, type CognitiveModelId } from "./cognitive-resources";
import {
  assertSdkInvocationAdmission,
  runWithCognitiveBranchAsync,
  runWithProviderEmissionStoreAsync,
} from "./provider-emission-frontier";

export const READ_ONLY_SPECIALIST_TOOL = "consulter_specialiste_lecture";

const DOCUMENT_READS = new Set([
  "read_project_document_revision",
  "read_subject_knowledge",
]);
const GIT_READS = new Set([
  "read_git_file",
  "read_git_pdf",
  "read_git_commit",
  "read_git_pull_request",
  "list_git_pull_request_files",
  "compare_git_refs",
  "read_git_commit_status",
  "list_git_directory",
  "list_git_refs",
  "list_git_pull_requests",
]);

export const specialistMissionSchema = z.object({
  objective: z.string().min(1).max(500),
  expectedResult: z.string().min(1).max(300),
  scope: z.enum(["documents", "git_read", "analysis"]),
  allowedRefs: z.array(z.string().max(160)).max(8),
  proposedModelId: z.string().max(40),
  proposedEffort: z.string().max(20),
});

export type SpecialistMission = z.infer<typeof specialistMissionSchema>;

export class SpecialistResourceRefusedError extends Error {
  readonly code = "SPECIALIST_RESOURCE_REFUSED";
  constructor(reason: string) {
    super(reason);
    this.name = "SpecialistResourceRefusedError";
  }
}

type SdkTool = {
  name?: string;
  invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
  execute?: (input: unknown, ...rest: unknown[]) => Promise<unknown>;
};

function admissionMode(): "operational" | "calibration" {
  return (process.env.SFIA_COGNITIVE_ADMISSION_MODE ?? "operational").trim().toLowerCase() ===
    "calibration"
    ? "calibration"
    : "operational";
}

/** Studio admission. Catalog membership alone is not enough. No silent downgrade. */
export function admitSpecialistResource(
  proposal: { modelId: string; effort: string },
  fallback: { modelId: string; effort: string },
):
  | { ok: true; modelId: CognitiveModelId; effort: CognitiveEffort }
  | { ok: false; reason: string } {
  const modelId = (proposal.modelId.trim() || fallback.modelId) as CognitiveModelId;
  const effort = (proposal.effort.trim() || fallback.effort) as CognitiveEffort;
  const admission = admitModelEffort(modelId, effort, admissionMode());
  if (!admission.admitted) {
    return { ok: false, reason: admission.reasonCode };
  }
  return { ok: true, modelId: admission.modelId, effort: admission.effort };
}

/**
 * Empty refs do not mean unlimited access.
 * documents/git without refs: discovery tools only, still scoped by the owner services.
 * analysis: the supplied mission text only.
 */
export function specialistToolNames(
  scope: SpecialistMission["scope"],
  allowedRefs: string[],
): string[] {
  if (scope === "analysis") return [];
  if (scope === "documents") {
    return allowedRefs.length > 0
      ? ["search_project_resources", "read_subject_knowledge", "read_project_document_revision"]
      : ["search_project_resources"];
  }
  return allowedRefs.length > 0
    ? ["list_project_git_sources", ...GIT_READS]
    : ["list_project_git_sources"];
}

function refDenied(name: string, raw: string, allowedRefs: string[]): boolean {
  if (allowedRefs.length === 0) return DOCUMENT_READS.has(name) || GIT_READS.has(name);
  let parsed: Record<string, unknown> = {};
  try {
    parsed = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return true;
  }
  if (name === "read_project_document_revision") {
    const documentId = String(parsed.documentId ?? "");
    const revisionId = parsed.revisionId == null ? "" : String(parsed.revisionId);
    const matching = allowedRefs.filter(
      (item) => item === documentId || item.startsWith(`${documentId}@`),
    );
    if (matching.length === 0) return true;
    const revisionScoped = matching.some((item) => item.includes("@"));
    if (!revisionScoped) return false;
    if (!revisionId) return true;
    return !matching.includes(`${documentId}@${revisionId}`);
  }
  if (name === "read_subject_knowledge") {
    const id = String(parsed.subjectId ?? parsed.knowledgeId ?? parsed.id ?? "");
    return !allowedRefs.includes(id);
  }
  if (name === "compare_git_refs") {
    const repo = String(parsed.repositoryId ?? "");
    const base = String(parsed.base ?? "");
    const head = String(parsed.head ?? "");
    if (!repo || !base || !head) return true;
    return !(
      gitCallAllowed(allowedRefs, repo, "", base) &&
      gitCallAllowed(allowedRefs, repo, "", head)
    );
  }
  if (GIT_READS.has(name)) {
    return !gitCallAllowed(
      allowedRefs,
      String(parsed.repositoryId ?? ""),
      String(parsed.path ?? ""),
      String(parsed.ref ?? ""),
    );
  }
  return false;
}

/**
 * Mission tokens are not rights. A bare repository allows its paths and refs.
 * `repo:path` limits the path. `repo@ref` or `repo:path@ref` also limits the ref.
 * A ref constraint is not waived by also listing the bare repository.
 */
function gitCallAllowed(allowedRefs: string[], repo: string, path: string, ref: string): boolean {
  if (!repo) return false;
  const relevant = allowedRefs.filter(
    (item) => item === repo || item.startsWith(`${repo}@`) || item.startsWith(`${repo}:`),
  );
  if (relevant.length === 0) return false;
  const refScoped = relevant.some((item) => item.includes("@"));
  if (ref && refScoped) {
    const refOk = relevant.some((item) => item.endsWith(`@${ref}`));
    if (!refOk) return false;
  } else if (refScoped && path) {
    return false;
  }
  if (!path) {
    // A file-only or unverified ref cannot authorize a pathless repository operation.
    if (refScoped && !ref) return false;
    return relevant.some((item) => item === repo || item.startsWith(`${repo}@`));
  }
  return relevant.some((item) => {
    if (item === repo && !refScoped) return true;
    if (ref && item === `${repo}@${ref}`) return true;
    if (item === `${repo}:${path}` && !refScoped) return true;
    if (ref && item === `${repo}:${path}@${ref}`) return true;
    return false;
  });
}

export function fenceSpecialistTool(candidate: SdkTool, allowedRefs: string[]): SdkTool {
  const name = candidate.name ?? "";
  if (typeof candidate.invoke === "function") {
    const invoke = candidate.invoke.bind(candidate);
    return {
      ...candidate,
      invoke: async (runContext, input, details) => {
        if (refDenied(name, input, allowedRefs)) {
          return JSON.stringify({ status: "DENIED", reason: "SPECIALIST_REF_OUT_OF_SCOPE" });
        }
        return invoke(runContext, input, details);
      },
    };
  }
  return candidate;
}

export function prepareSpecialistInvocation(input: {
  mission: SpecialistMission;
  parentModelId: string;
  parentEffort: string;
  readTools: SdkTool[];
}):
  | { ok: false; reason: string }
  | {
      ok: true;
      modelId: CognitiveModelId;
      effort: CognitiveEffort;
      tools: SdkTool[];
      prompt: string;
    } {
  const admitted = admitSpecialistResource(
    { modelId: input.mission.proposedModelId, effort: input.mission.proposedEffort },
    { modelId: input.parentModelId, effort: input.parentEffort },
  );
  if (!admitted.ok) return admitted;
  const names = new Set(specialistToolNames(input.mission.scope, input.mission.allowedRefs));
  const tools = input.readTools
    .filter((item) => typeof item.name === "string" && names.has(item.name))
    .filter((item) => !item.name!.includes("web") && item.name !== READ_ONLY_SPECIALIST_TOOL)
    .map((item) => fenceSpecialistTool(item, input.mission.allowedRefs));
  return {
    ok: true,
    modelId: admitted.modelId,
    effort: admitted.effort,
    tools,
    prompt: [
      `Objectif: ${input.mission.objective}`,
      `Résultat attendu: ${input.mission.expectedResult}`,
      `Périmètre: ${input.mission.scope}`,
      `Références autorisées: ${input.mission.allowedRefs.join(", ") || "découverte bornée au service propriétaire, sans lecture de référence"}`,
      `Ressource admise: ${admitted.modelId} / ${admitted.effort}`,
      "Retourne des constats sourcés, la couverture et les limites. Ne décide pas pour le Pilote.",
    ].join("\n"),
  };
}

export function buildReadOnlySpecialistTool(input: {
  parentModelId: string;
  parentEffort: string;
  readTools: SdkTool[];
  onDelegated?: () => void;
  accounting?: import("./cognitive-mission").SpecialistAccountingContext;
}) {
  return tool({
    name: READ_ONLY_SPECIALIST_TOOL,
    description:
      "Délégation facultative de lecture. À utiliser seulement si une lecture bornée de documents ou de Git apporte plus qu'une réponse directe. Pas pour une question simple. Pas pour le web. Pas pour écrire, décider ou lancer un effet.",
    parameters: specialistMissionSchema,
    strict: true,
    execute: async (params, context, details) => {
      const signal = (details as { signal?: AbortSignal } | undefined)?.signal;
      if (signal?.aborted) {
        throw signal.reason instanceof Error
          ? signal.reason
          : new DOMException("The operation was aborted.", "AbortError");
      }
      const prepared = prepareSpecialistInvocation({
        mission: params as SpecialistMission,
        parentModelId: input.parentModelId,
        parentEffort: input.parentEffort,
        readTools: input.readTools,
      });
      if (!prepared.ok) {
        throw new SpecialistResourceRefusedError(prepared.reason);
      }
      const specialist = new Agent({
        name: "SpecialisteLecture",
        instructions: [
          "Tu es un spécialiste en lecture, appelé par Nora.",
          "Tu ne parles pas au Pilote. Tu ne décides pas. Tu ne modifies rien.",
          "Tu n'as pas la recherche web et tu ne te délègues pas toi-même.",
          "Tu lis seulement le périmètre reçu et tu rends des constats avec leurs références et leurs limites.",
        ].join("\n"),
        model: prepared.modelId,
        modelSettings: { reasoning: { effort: prepared.effort } },
        tools: prepared.tools as never,
        handoffs: [],
      });
      const nested = specialist.asTool({
        toolName: READ_ONLY_SPECIALIST_TOOL,
        parameters: specialistMissionSchema,
        inputBuilder: () => prepared.prompt,
      });
      const raw = JSON.stringify(params);
      return runWithProviderEmissionStoreAsync(() =>
        runWithCognitiveBranchAsync(async () => {
          const admission = assertSdkInvocationAdmission({
            kind: "nora.generate_reply",
            modelId: prepared.modelId,
            effort: prepared.effort,
          });
          if (!admission.ok) {
            throw new SpecialistResourceRefusedError(admission.reason);
          }
          if (signal?.aborted) {
            throw signal.reason instanceof Error
              ? signal.reason
              : new DOMException("The operation was aborted.", "AbortError");
          }
          const mission = params as SpecialistMission;
          const missionId = `spt_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
          const { bindAccountingScope } = await import("./provider-emission-frontier");
          bindAccountingScope(`msn:${missionId}`);
          const { noteComplementaryAllocation } = await import("./cognitive-mission");
          await noteComplementaryAllocation({
            accounting: input.accounting,
            missionId,
            admittedModel: prepared.modelId,
            admittedEffort: prepared.effort,
            proposedModel: mission.proposedModelId,
            proposedEffort: mission.proposedEffort,
          });
          input.onDelegated?.();
          let result: unknown = null;
          const record = async (status: "succeeded" | "failed" | "interrupted") => {
            if (!input.accounting) return;
            try {
              const { recordSpecialistRunUsage } = await import("./usage-accounting");
              await recordSpecialistRunUsage({
                runResult: result,
                missionId,
                status,
                modelRequested: prepared.modelId,
                effortRequested: prepared.effort,
                ownerPilotId: input.accounting.ownerPilotId ?? null,
                projectId: input.accounting.projectId ?? null,
                preparationId: input.accounting.preparationId ?? null,
                conversationId: input.accounting.conversationId ?? null,
                turnId: input.accounting.turnId ?? null,
                cognitiveWorkId: input.accounting.cognitiveWorkId ?? null,
                segmentIndex: input.accounting.segmentIndex ?? null,
                parentInvocationId: input.accounting.parentInvocationId ?? null,
                parentGenerationId: input.accounting.parentGenerationId ?? null,
                operationId: input.accounting.operationId ?? null,
              });
            } catch {
              try {
                const { emitObs } = await import("@/lib/observability");
                emitObs({
                  event_name: "finops.observation_lost",
                  component: "cognitive_delegation",
                  outcome: "DIAGNOSTIC_INCOMPLETE",
                  mission_id: missionId,
                  accounting_scope_id: `msn:${missionId}`,
                });
              } catch {
                /* diagnostic loss stays non-blocking */
              }
            }
          };
          const invoke = async () => {
            const nestedInvoke = nested as {
              invoke: (ctx: unknown, input: string, details?: unknown) => Promise<unknown>;
            };
            result = await nestedInvoke.invoke(context, raw, details);
            await record(signal?.aborted ? "interrupted" : "succeeded");
            return result;
          };
          const accounting = input.accounting;
          if (accounting?.conversationId && accounting.turnId && accounting.ownerPilotId) {
            const { runWithActivityObservation } = await import("./activity-purpose");
            try {
              return await runWithActivityObservation(
                {
                  conversationId: accounting.conversationId,
                  turnCommandId: accounting.turnId,
                  ownerPilotId: accounting.ownerPilotId,
                  ownerToken: accounting.ownerToken ?? null,
                  generationId: accounting.parentGenerationId ?? null,
                  actor: "SPECIALIST",
                  missionId,
                  parentInvocationId: accounting.parentInvocationId ?? null,
                  workId: accounting.cognitiveWorkId ?? null,
                },
                invoke,
              );
            } catch (error) {
              await record(signal?.aborted ? "interrupted" : "failed");
              throw error;
            }
          }
          try {
            return await invoke();
          } catch (error) {
            await record(signal?.aborted ? "interrupted" : "failed");
            throw error;
          }
        }),
      );
    },
  });
}
