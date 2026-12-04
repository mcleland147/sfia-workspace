/**
 * Optional read-only specialist under Nora, via Agents SDK asTool.
 * The specialist is not an interlocutor and has no mutative or web authority.
 */
import { Agent } from "@openai/agents";
import { z } from "zod";
import {
  isCognitiveModelId,
  isDocumentedEffortForModel,
  type CognitiveEffort,
  type CognitiveModelId,
} from "./cognitive-resources/resource-catalog";

export const READ_ONLY_SPECIALIST_TOOL = "consulter_specialiste_lecture";

const READ_ONLY_NAMES = new Set([
  "search_project_resources",
  "read_subject_knowledge",
  "read_project_document_revision",
  "list_project_git_sources",
  "read_git_file",
  "read_git_pdf",
  "list_git_refs",
  "list_git_directory",
  "read_git_pull_request",
  "list_git_pull_requests",
  "list_git_pull_request_files",
  "read_git_commit",
  "compare_git_refs",
  "read_git_commit_status",
]);

const SCOPE_NAMES: Record<"documents" | "git_read" | "analysis", string[]> = {
  documents: [
    "search_project_resources",
    "read_subject_knowledge",
    "read_project_document_revision",
  ],
  git_read: [
    "list_project_git_sources",
    "read_git_file",
    "list_git_refs",
    "list_git_directory",
    "read_git_commit",
    "compare_git_refs",
  ],
  analysis: [],
};

export const specialistMissionSchema = z.object({
  objective: z.string().min(1).max(500),
  expectedResult: z.string().min(1).max(300),
  scope: z.enum(["documents", "git_read", "analysis"]),
  allowedRefs: z.array(z.string().max(120)).max(8),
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

export function admitSpecialistResource(
  proposal: { modelId: string; effort: string },
  fallback: { modelId: string; effort: string },
):
  | { ok: true; modelId: CognitiveModelId; effort: CognitiveEffort }
  | { ok: false; reason: string } {
  const modelId = proposal.modelId.trim() || fallback.modelId;
  const effort = proposal.effort.trim() || fallback.effort;
  if (!isCognitiveModelId(modelId)) {
    return { ok: false, reason: "RESOURCE_NOT_ADMITTED" };
  }
  if (!isDocumentedEffortForModel(modelId, effort as CognitiveEffort)) {
    return { ok: false, reason: "EFFORT_NOT_ADMITTED" };
  }
  return { ok: true, modelId, effort: effort as CognitiveEffort };
}

type NamedTool = {
  name?: string;
  execute?: (input: unknown, ...rest: unknown[]) => Promise<unknown>;
};

export function fenceSpecialistTools(
  tools: NamedTool[],
  scope: SpecialistMission["scope"],
  allowedRefs: string[],
): NamedTool[] {
  const names = new Set(SCOPE_NAMES[scope]);
  return tools
    .filter((tool) => typeof tool.name === "string" && names.has(tool.name) && READ_ONLY_NAMES.has(tool.name))
    .map((tool) => {
      if (tool.name !== "read_project_document_revision" || typeof tool.execute !== "function") {
        return tool;
      }
      const execute = tool.execute.bind(tool);
      return {
        ...tool,
        execute: async (input: unknown, ...rest: unknown[]) => {
          const documentId =
            input && typeof input === "object" && "documentId" in input
              ? String((input as { documentId?: unknown }).documentId ?? "")
              : "";
          if (allowedRefs.length > 0 && documentId && !allowedRefs.includes(documentId)) {
            return { status: "DENIED", reason: "SPECIALIST_REF_OUT_OF_SCOPE", documentId };
          }
          return execute(input, ...rest);
        },
      };
    });
}

function missionPrompt(mission: SpecialistMission, admitted: { modelId: string; effort: string }): string {
  return [
    `Objectif: ${mission.objective}`,
    `Résultat attendu: ${mission.expectedResult}`,
    `Périmètre: ${mission.scope}`,
    `Références autorisées: ${mission.allowedRefs.join(", ") || "aucune liste restrictive"}`,
    `Ressource admise: ${admitted.modelId} / ${admitted.effort}`,
    "Retourne uniquement des constats sourcés, la couverture et les limites. Ne décide pas pour le Pilote.",
  ].join("\n");
}

export function buildReadOnlySpecialistTool(input: {
  parentModelId: string;
  parentEffort: string;
  readTools: NamedTool[];
}) {
  const specialist = new Agent({
    name: "SpecialisteLecture",
    instructions: [
      "Tu es un spécialiste en lecture, appelé par Nora.",
      "Tu ne parles pas au Pilote. Tu ne décides pas. Tu ne modifies rien.",
      "Tu n'as pas la recherche web et tu ne te délègues pas toi-même.",
      "Tu lis seulement le périmètre reçu et tu rends des constats avec leurs références et leurs limites.",
    ].join("\n"),
    model: input.parentModelId,
    modelSettings: { reasoning: { effort: input.parentEffort as CognitiveEffort } },
    tools: [],
    handoffs: [],
  });
  let activeTools: NamedTool[] = [];
  return specialist.asTool({
    toolName: READ_ONLY_SPECIALIST_TOOL,
    toolDescription:
      "Délégation facultative de lecture. À utiliser seulement si une lecture bornée de documents ou de Git apporte plus qu'une réponse directe. Pas pour une question simple. Pas pour le web. Pas pour écrire, décider ou lancer un effet.",
    parameters: specialistMissionSchema,
    runOptions: { maxTurns: 4 },
    inputBuilder: ({ params }) => {
      const mission = params as SpecialistMission;
      const admitted = admitSpecialistResource(
        { modelId: mission.proposedModelId, effort: mission.proposedEffort },
        { modelId: input.parentModelId, effort: input.parentEffort },
      );
      if (!admitted.ok) {
        throw new SpecialistResourceRefusedError(admitted.reason);
      }
      specialist.model = admitted.modelId;
      specialist.modelSettings = { reasoning: { effort: admitted.effort } };
      activeTools = fenceSpecialistTools(input.readTools, mission.scope, mission.allowedRefs);
      specialist.tools = activeTools as never;
      return missionPrompt(mission, admitted);
    },
  });
}
