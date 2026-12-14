import { AsyncLocalStorage } from "node:async_hooks";
import { z } from "zod";

const PURPOSE_MAX = 240;
const purposeStore = new AsyncLocalStorage<string | null>();

/** Purpose expressed on the tool call that is currently executing. */
export function currentActivityPurpose(): string | null {
  return purposeStore.getStore() ?? null;
}

/** Descriptive, bounded, non-authoritative. Empty or secret-like text becomes absent. */
export function normalizeActivityPurpose(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const compact = value.replace(/\s+/g, " ").trim();
  if (!compact) return null;
  const redacted = compact
    .replace(/\bsk-[A-Za-z0-9]{8,}\b/g, "[REDACTED]")
    .replace(/\bBearer\s+[A-Za-z0-9._\-]{8,}/gi, "[REDACTED]");
  return [...redacted].slice(0, PURPOSE_MAX).join("");
}

type PurposeFact = {
  tool: string;
  purpose: string;
  status: "COMPLETED" | "FAILED";
};

type ToolWithSchema = {
  name?: string;
  parameters?: {
    extend?: (shape: Record<string, z.ZodTypeAny>) => unknown;
    shape?: Record<string, unknown>;
  };
  invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
};

/**
 * Adds an optional activityPurpose to significant tool schemas and removes it
 * before the proprietary execute receives the arguments.
 * A missing or unusable purpose never blocks the tool.
 */
export function attachActivityPurpose<T extends ToolWithSchema>(
  tools: T[],
  record?: (fact: PurposeFact) => Promise<void>,
): T[] {
  return tools.map((item) => {
    const parameters = item.parameters;
    const shape = parameters?.shape;
    if (
      !parameters ||
      typeof parameters.extend !== "function" ||
      !shape ||
      "activityPurpose" in shape ||
      "objective" in shape
    ) {
      return item;
    }
    const nextParameters = parameters.extend({
      activityPurpose: z.string().nullable().optional(),
    });
    if (typeof item.invoke !== "function") {
      return { ...item, parameters: nextParameters } as T;
    }
    const invoke = item.invoke.bind(item);
    return {
      ...item,
      parameters: nextParameters,
      invoke: async (runContext: unknown, input: string, details?: unknown) => {
        let nextInput = input;
        let purpose: string | null = null;
        if (typeof input === "string") {
          try {
            const parsed = JSON.parse(input) as Record<string, unknown>;
            if (parsed && typeof parsed === "object" && "activityPurpose" in parsed) {
              purpose = normalizeActivityPurpose(parsed.activityPurpose);
              delete parsed.activityPurpose;
              nextInput = JSON.stringify(parsed);
            }
          } catch {
            purpose = null;
          }
        }
        try {
          const result = await purposeStore.run(purpose, () => invoke(runContext, nextInput, details));
          if (purpose && record) {
            await record({ tool: item.name ?? "outil", purpose, status: "COMPLETED" }).catch(() => undefined);
          }
          return result;
        } catch (error) {
          if (purpose && record) {
            await record({ tool: item.name ?? "outil", purpose, status: "FAILED" }).catch(() => undefined);
          }
          throw error;
        }
      },
    } as T;
  });
}
