import { describe, expect, it } from "vitest";
import { z } from "zod";
import { attachActivityPurpose, normalizeActivityPurpose } from "@/domains/conversation/activity-purpose";
import { parseActivityReadQuery, projectPublicActivityDetail } from "@/domains/conversation/activity-projection";
import { StudioError } from "@/lib/http-errors";

describe("activity purpose", () => {
  it("bounds and redacts a purpose without inventing one", () => {
    expect(normalizeActivityPurpose("  Vérifier la séparation.  ")).toBe("Vérifier la séparation.");
    expect(normalizeActivityPurpose("")).toBeNull();
    expect(normalizeActivityPurpose(12)).toBeNull();
    expect(normalizeActivityPurpose("clé sk-abcdefghijklmnopqrstuvwxyz")).toContain("[REDACTED]");
    expect([...normalizeActivityPurpose("é".repeat(300))!]).toHaveLength(240);
  });

  it("removes the purpose before the tool body and keeps the call when it is absent", async () => {
    const seen: unknown[] = [];
    const tool = {
      name: "read_git_file",
      parameters: z.object({ path: z.string() }),
      invoke: async (_ctx: unknown, input: string) => {
        seen.push(JSON.parse(input));
        return "ok";
      },
    };
    const [wrapped] = attachActivityPurpose([tool]);
    await wrapped!.invoke({}, JSON.stringify({ path: "a.ts" }));
    await wrapped!.invoke({}, JSON.stringify({ path: "b.ts", activityPurpose: "Vérifier la persistance" }));
    expect(seen[0]).toEqual({ path: "a.ts" });
    expect(seen[1]).toEqual({ path: "b.ts" });
  });
});

describe("activity read contract", () => {
  it("rejects a limit that would bypass the page cap", () => {
    expect(parseActivityReadQuery(new URL("http://local/activity")).limit).toBe(100);
    expect(parseActivityReadQuery(new URL("http://local/activity?limit=240")).limit).toBe(200);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?limit=0"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?limit=-1"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?limit=1.5"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?afterSequence=-3"))).toThrow(StudioError);
  });

  it("drops secrets and keeps the business fields", () => {
    const detail = projectPublicActivityDetail({
      coverage: "CONSULTED",
      activityPurpose: "Lire le journal",
      ownerToken: "secret-token",
      prompt: "hidden",
      ref: "doc_1",
    });
    expect(detail.coverage).toBe("CONSULTED");
    expect(detail.activityPurpose).toBe("Lire le journal");
    expect(detail.ownerToken).toBeUndefined();
    expect(detail.prompt).toBeUndefined();
  });
});
