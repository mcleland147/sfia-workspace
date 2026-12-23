import { describe, expect, it } from "vitest";
import { tool } from "@openai/agents";
import { z } from "zod";
import { gitNativeParameterSchema } from "@/domains/conversation/git-native-tool";

describe("git_native strict schema", () => {
  it("rejects a free-form payload and accepts the explicit parameter object", () => {
    const loose = z.object({
      repositoryId: z.string(),
      operation: z.string(),
      payload: z.record(z.string(), z.unknown()),
    });
    expect(() =>
      tool({
        name: "git_native",
        description: "test",
        strict: true,
        parameters: loose,
        execute: async () => "ok",
      }),
    ).toThrow(/additionalProperties: false/);
    expect(() =>
      tool({
        name: "git_native",
        description: "test",
        strict: true,
        parameters: gitNativeParameterSchema,
        execute: async () => "ok",
      }),
    ).not.toThrow();
  });
});
