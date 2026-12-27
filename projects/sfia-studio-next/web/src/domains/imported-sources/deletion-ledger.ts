import { mkdir, readFile, appendFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export type DeletionLedgerEntry = {
  sourceId: string;
  ownerPilotId: string;
  preparationId: string;
  contentSha256: string;
  deletedAt: string;
};

function ledgerPath() {
  const lane = (process.env.STUDIO_LANE ?? "DEV").trim() || "DEV";
  return (
    process.env.SFIA_IMPORT_DELETION_LEDGER ??
    path.join(os.homedir(), ".local/share/sfia-studio-next/imported-source-deletions", `${lane}.jsonl`)
  );
}

export async function appendDeletionLedger(entry: DeletionLedgerEntry) {
  const file = ledgerPath();
  await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
  await appendFile(file, `${JSON.stringify(entry)}\n`, { encoding: "utf8", mode: 0o600 });
}

export async function readDeletionLedger(): Promise<DeletionLedgerEntry[]> {
  try {
    const raw = await readFile(ledgerPath(), "utf8");
    return raw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line) as DeletionLedgerEntry);
  } catch {
    return [];
  }
}
