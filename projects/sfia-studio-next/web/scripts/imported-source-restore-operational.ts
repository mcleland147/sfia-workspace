/**
 * Isolated operational restore: import, dump, delete via product path, restore, reapply ledger.
 */
import { execFileSync } from "node:child_process";
import { db } from "@/db/client";
import { pilots } from "@/db/schema";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import {
  admitImportedSourcesInTurn,
  deleteImportedSource,
  drainImportedSourceJobs,
  listImportedSources,
  reapplyImportedSourceDeletions,
  resolveUploadsForTurn,
  stageImportedUpload,
} from "@/domains/imported-sources/service";
import { getPreparationContext } from "@/domains/preparation/service";
import { reserveTurnCommand } from "@/domains/conversation/turn-command";
import { newId } from "@/lib/ids";

async function main() {
  const dumpPath = process.argv[2];
  if (!dumpPath) throw new Error("dump path required");
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: "Restore operational" });
  const preparation = await openOrCreatePreparation(pilotId);
  const sessionId = newId("sess");
  const staged = await stageImportedUpload({
    pilotId,
    preparationId: preparation.id,
    sessionId,
    filename: "restore-note.txt",
    bytes: Buffer.from("contenu synthetique de restauration", "utf8"),
  });
  const resolved = await resolveUploadsForTurn({
    pilotId,
    preparationId: preparation.id,
    sessionId,
    uploadIds: [staged.uploadId],
  });
  const ctx = await getPreparationContext(pilotId, preparation.id);
  const reserved = await reserveTurnCommand({
    conversationId: ctx.conversation!.id,
    ownerPilotId: pilotId,
    clientTurnKey: newId("turn"),
    content: "",
    binding: resolved.binding,
  });
  if (reserved.kind !== "fresh") throw new Error("expected fresh turn");
  const ids = await admitImportedSourcesInTurn({
    pilotId,
    preparationId: preparation.id,
    projectId: null,
    messageId: reserved.userMessageId,
    uploads: resolved.admitted,
  });
  const dump = process.env.SFIA_RESTORE_DUMP_CMD;
  const restore = process.env.SFIA_RESTORE_RESTORE_CMD;
  if (!dump || !restore) throw new Error("restore commands required");
  const { drainImportedSourceJobs } = await import("@/domains/imported-sources/service");
  await drainImportedSourceJobs();
  const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
  const indexed = await indexImportedSource(ids[0]!, {
    embedder: {
      embed: async () => [1, 0, 0],
    },
  });
  if (!indexed.ok || indexed.chunks < 1) {
    throw new Error("restore proof requires indexed projections before dump");
  }
  execFileSync("bash", ["-lc", dump], { stdio: "inherit" });
  await deleteImportedSource(pilotId, preparation.id, ids[0]!);
  execFileSync("bash", ["-lc", restore], { stdio: "inherit" });
  await reapplyImportedSourceDeletions();
  const remaining = await listImportedSources(pilotId, preparation.id);
  if (remaining.length !== 0) {
    throw new Error("source reappeared after operational restore");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
