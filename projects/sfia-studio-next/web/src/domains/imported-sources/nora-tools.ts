import { defineObservedReadTool } from "@/domains/conversation/activity-purpose";
import type { D4ToolScope } from "@/domains/conversation/d4-read-tools";
import { listImportedSources, readImportedSourceText } from "./service";

export async function buildNoraImportedSourceTools(scope: D4ToolScope) {
  const { z } = await import("zod");
  return [
    defineObservedReadTool({
      name: "list_imported_sources",
      description:
        "Inventory of imported sources currently available in this preparation or project. This is not a reading of their content. Deleted sources are absent.",
      parameters: z.object({}),
      execute: async () => {
        const sources = await listImportedSources(scope.pilotId, scope.preparationId);
        return {
          sources: sources.map((source) => ({
            sourceId: source.id,
            filename: source.originalFilename,
            family: source.detectedFamily,
            status: source.status,
            coverage: source.coverage,
            userStatusLabel: source.userStatusLabel,
            contentSha256: source.contentSha256,
          })),
        };
      },
    }),
    defineObservedReadTool({
      name: "read_imported_source",
      description:
        "Read a bounded excerpt of one imported source by stable identity. Maximum 64000 characters. Continue with charOffset and expectedSha256. A source still extracting is not fully readable. This read does not write and does not grant authority.",
      parameters: z.object({
        sourceId: z.string(),
        charOffset: z.number().int().min(0).nullable().optional(),
        maxChars: z.number().int().min(1).max(64_000).nullable().optional(),
        expectedSha256: z.string().nullable().optional(),
      }),
      execute: async (args) => {
        const result = await readImportedSourceText({
          pilotId: scope.pilotId,
          preparationId: scope.preparationId,
          sourceId: args.sourceId,
          charOffset: args.charOffset ?? undefined,
          maxChars: args.maxChars ?? undefined,
          expectedSha256: args.expectedSha256 ?? undefined,
          remainingChars: scope.budget.remainingChars,
        });
        if (result.page && "ok" in result.page && result.page.ok) {
          scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - result.page.charsReturned);
          scope.budget.remainingCalls = Math.max(0, scope.budget.remainingCalls - 1);
        }
        return result;
      },
    }),
  ];
}
