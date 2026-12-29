/**
 * Isolated extraction worker. No database access, no Studio secrets.
 * Studio posts file bytes; the worker returns structured fragments.
 */
import { unlinkSync } from "node:fs";
import { createServer } from "node:http";
import { extractImportedBytes } from "../src/domains/imported-sources/extract-pipeline";

console.log = (...args: unknown[]) => {
  console.error(...args);
};
const port = Number(process.env.SFIA_EXTRACTION_WORKER_PORT ?? 3410);
const socketPath = (process.env.SFIA_EXTRACTION_SOCKET ?? "").trim();

function readBody(req: import("node:http").IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      size += buf.length;
      if (size > 45 * 1024 * 1024) {
        reject(new Error("LIMIT"));
        req.destroy();
        return;
      }
      chunks.push(buf);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function parseMultipart(body: Buffer, contentType: string): { filename: string; bytes: Buffer } {
  const match = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);
  if (!match) throw new Error("INVALID");
  const boundary = `--${match[1] || match[2]}`;
  const parts = body.toString("binary").split(boundary);
  for (const part of parts) {
    if (!part.includes("filename=")) continue;
    const headerEnd = part.indexOf("\r\n\r\n");
    if (headerEnd < 0) continue;
    const headers = part.slice(0, headerEnd);
    const filenameMatch = /filename="([^"]*)"/.exec(headers);
    const filename = filenameMatch?.[1] || "fichier";
    let content = part.slice(headerEnd + 4);
    if (content.endsWith("\r\n")) content = content.slice(0, -2);
    return { filename, bytes: Buffer.from(content, "binary") };
  }
  throw new Error("INVALID");
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, role: "extraction-worker" }));
    return;
  }
  if (req.method === "POST" && req.url === "/v1/extract") {
    try {
      const body = await readBody(req);
      const parsed = parseMultipart(body, String(req.headers["content-type"] ?? ""));
      const result = await extractImportedBytes(parsed.bytes, parsed.filename);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(result));
    } catch {
      res.writeHead(400, { "content-type": "application/json" });
      res.end(JSON.stringify({ status: "FAILED", errorMessage: "Fichier illisible." }));
    }
    return;
  }
  res.writeHead(404);
  res.end();
});

if (socketPath) {
  try {
    unlinkSync(socketPath);
  } catch {
    /* first start */
  }
  server.listen(socketPath, () => {
    process.stdout.write(`extraction-worker listening on ${socketPath}\n`);
  });
} else {
  server.listen(port, "0.0.0.0", () => {
    process.stdout.write(`extraction-worker listening on ${port}\n`);
  });
}
