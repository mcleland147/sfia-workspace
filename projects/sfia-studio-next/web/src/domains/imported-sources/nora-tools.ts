import { defineObservedReadTool } from "@/domains/conversation/activity-purpose";
import type { D4ToolScope } from "@/domains/conversation/d4-read-tools";
import { recordToolSource } from "@/domains/conversation/tool-source-journal";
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
        for (const source of sources) {
          recordToolSource(scope.sourceJournal, {
            kind: "OTHER",
            ref: `imported_source:${source.id}`,
            title: source.originalFilename,
            versionOrSha: source.contentSha256,
            coverage: "DISCOVERED",
            notes: "list_imported_sources — inventory, not a reading",
            executedOperation: "list_imported_sources",
          });
        }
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
        scope.budget.remainingCalls = Math.max(0, scope.budget.remainingCalls - 1);
        const charged = JSON.stringify(result).length;
        scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - charged);
        const readable = "readable" in result && result.readable === true;
        const page = "page" in result ? result.page : null;
        const pageOk = Boolean(page && page.ok);
        const complete = Boolean(
          pageOk && page && page.ok && page.coverage === "COMPLETE" && (args.charOffset ?? 0) === 0,
        );
        const partial = Boolean(
          pageOk && page && page.ok && (page.coverage === "PARTIAL" || (args.charOffset ?? 0) > 0),
        );
        recordToolSource(scope.sourceJournal, {
          kind: "OTHER",
          ref: `imported_source:${args.sourceId}`,
          title: "filename" in result && typeof result.filename === "string" ? result.filename : undefined,
          versionOrSha: "contentSha256" in result && typeof result.contentSha256 === "string"
            ? result.contentSha256
            : args.expectedSha256 ?? null,
          coverage: !readable ? "DENIED" : complete ? "CONSULTED" : partial ? "PARTIAL" : "DENIED",
          notes: readable
            ? `read_imported_source coverage=${"coverage" in result ? result.coverage : "UNKNOWN"}`
            : "message" in result && typeof result.message === "string"
              ? result.message
              : "read_imported_source unavailable",
          executedOperation: "read_imported_source",
        });
        return result;
      },
    }),
  ];
}
