import { mkdir, readFile, appendFile, open } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { StudioError } from "@/lib/http-errors";

export type DeletionLedgerEntry = {
  sourceId: string;
  ownerPilotId: string;
  preparationId: string;
  contentSha256: string;
  originUploadId?: string | null;
  deletedAt: string;
};

export function deletionLedgerPath() {
  const lane = (process.env.STUDIO_LANE ?? "DEV").trim() || "DEV";
  return (
    process.env.SFIA_IMPORT_DELETION_LEDGER ??
    path.join(os.homedir(), ".local/share/sfia-studio-next/imported-source-deletions", `${lane}.jsonl`)
  );
}

export async function appendDeletionLedger(entry: DeletionLedgerEntry) {
  const file = deletionLedgerPath();
  await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
  const handle = await open(file, "a", 0o600);
  try {
    await handle.appendFile(`${JSON.stringify(entry)}\n`, "utf8");
    await handle.sync();
  } finally {
    await handle.close();
  }
}

export async function readDeletionLedger(): Promise<DeletionLedgerEntry[]> {
  const file = deletionLedgerPath();
  let raw: string;
  try {
    raw = await readFile(file, "utf8");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") return [];
    throw new StudioError("CONFLICT", "Registre de suppression inaccessible.");
  }
  const entries: DeletionLedgerEntry[] = [];
  for (const [index, line] of raw.split("\n").entries()) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const parsed = JSON.parse(trimmed) as DeletionLedgerEntry;
      if (!parsed.sourceId || !parsed.contentSha256) {
        throw new Error("incomplete");
      }
      entries.push(parsed);
    } catch {
      throw new StudioError("CONFLICT", `Registre de suppression corrompu à la ligne ${index + 1}.`);
    }
  }
  return entries;
}
