import { describe, expect, it } from "vitest";
import { createFileContents, readWorkflowRunLogs } from "@/domains/integrations/github-app-auth";

function response(status: number, body: string | Uint8Array, headers: Record<string, string> = {}) {
  return new Response(body, { status, headers });
}

describe("GitHub file update and Actions logs", () => {
  it("updates an existing file by sending its blob sha", async () => {
    const calls: string[] = [];
    const fetchImpl = (async (url: string, init?: RequestInit) => {
      calls.push(`${init?.method ?? "GET"} ${url}`);
      if (String(url).includes("/contents/atlas/v2.md?") && init?.method === "GET") {
        return response(200, JSON.stringify({ sha: "abc123" }));
      }
      const body = JSON.parse(String(init?.body));
      expect(body.sha).toBe("abc123");
      return response(200, JSON.stringify({ commit: { sha: "b".repeat(40) }, content: { sha: "c".repeat(40) } }));
    }) as typeof fetch;

    const result = await createFileContents({
      token: "t",
      fullName: "octo/demo",
      path: "atlas/v2.md",
      branch: "main",
      message: "update",
      contentUtf8: "nouveau",
      fetchImpl,
    });
    expect(result.commitSha).toBe("b".repeat(40));
    expect(calls.some((line) => line.startsWith("PUT"))).toBe(true);
  });

  it("follows the Actions log redirect and accepts a zip body", async () => {
    const fetchImpl = (async (url: string, init?: RequestInit) => {
      if (String(url).includes("/logs") && init?.redirect === "manual") {
        return response(302, "", { location: "https://objects.example/logs.zip" });
      }
      return response(200, new Uint8Array([0x50, 0x4b, 0x03, 0x04, 1, 2]), {
        "content-type": "application/zip",
      });
    }) as typeof fetch;

    const logs = await readWorkflowRunLogs({
      token: "t",
      fullName: "octo/demo",
      runId: 9,
      fetchImpl,
    });
    expect(logs.format).toBe("zip");
    expect(logs.byteLength).toBe(6);
    expect(logs.logExcerpt).toBeNull();
  });
});
