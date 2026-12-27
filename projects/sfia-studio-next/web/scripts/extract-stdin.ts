/**
 * One-shot isolated extraction. Bytes arrive on stdin; JSON leaves on stdout.
 * Used when the worker container has no network namespace reachable from the host.
 */
import { extractImportedBytes } from "../src/domains/imported-sources/extract-pipeline";

async function readStdin(): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

async function main() {
  console.log = (...args: unknown[]) => {
    console.error(...args);
  };
  const encoded = process.env.SFIA_EXTRACT_FILENAME_B64 || "";
  const filename = encoded ? Buffer.from(encoded, "base64").toString("utf8") : "fichier";
  const bytes = await readStdin();
  const result = await extractImportedBytes(bytes, filename);
  process.stdout.write(JSON.stringify(result));
}

main().catch(() => {
  process.stdout.write(
    JSON.stringify({
      status: "FAILED",
      coverage: "NONE",
      family: "UNSUPPORTED",
      mediaType: "application/octet-stream",
      fragments: [],
      errorCode: "UNREADABLE",
      errorMessage: "Fichier illisible.",
      reader: "worker",
    }),
  );
  process.exitCode = 1;
});
