import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { importedSourceOriginals, importedSources, pilots } from "@/db/schema";
import { eq } from "drizzle-orm";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import {
  admitImportedSourcesInTurn,
  deleteImportedSource,
  listImportedSources,
  processImportedSourceJobs,
  readImportedSourceText,
  resolveUploadsForTurn,
  stageImportedUpload,
} from "@/domains/imported-sources/service";
import { detectImportedFormat } from "@/domains/imported-sources/detect-format";
import { newId } from "@/lib/ids";
import { reserveTurnCommand } from "@/domains/conversation/turn-command";
import { getPreparationContext } from "@/domains/preparation/service";

async function pilot(name: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: name });
  return id;
}

describe("imported sources", () => {
  it("stages, admits, extracts, isolates and hard-deletes a text source", async () => {
    process.env.SFIA_EXTRACTION_INLINE = "1";
    const owner = await pilot("Pilote import");
    const other = await pilot("Pilote autre");
    const preparation = await openOrCreatePreparation(owner);
    const sessionId = newId("sess");
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      filename: "note-atlas.txt",
      bytes: Buffer.from("Exigence Atlas: conserver la source.", "utf8"),
    });
    expect(staged.status).toBe("STAGED");

    await expect(
      stageImportedUpload({
        pilotId: other,
        preparationId: preparation.id,
        sessionId,
        filename: "vol.txt",
        bytes: Buffer.from("interdit", "utf8"),
      }),
    ).rejects.toThrow();

    const resolved = await resolveUploadsForTurn({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      uploadIds: [staged.uploadId],
    });
    expect(resolved.admitted).toHaveLength(1);

    const ctx = await getPreparationContext(owner, preparation.id);
    const reserved = await reserveTurnCommand({
      conversationId: ctx.conversation!.id,
      ownerPilotId: owner,
      clientTurnKey: newId("turn"),
      content: "",
      binding: `imports:${staged.uploadId}`,
    });
    expect(reserved.kind).toBe("fresh");
    if (reserved.kind !== "fresh") return;

    const ids = await admitImportedSourcesInTurn({
      pilotId: owner,
      preparationId: preparation.id,
      projectId: null,
      messageId: reserved.userMessageId,
      uploads: resolved.admitted,
    });
    expect(ids).toHaveLength(1);
    await processImportedSourceJobs();

    const inventory = await listImportedSources(owner, preparation.id);
    expect(inventory).toHaveLength(1);
    expect(inventory[0]?.originalFilename).toBe("note-atlas.txt");
    expect(JSON.stringify(inventory[0])).not.toMatch(/Exigence Atlas/);

    const read = await readImportedSourceText({
      pilotId: owner,
      preparationId: preparation.id,
      sourceId: ids[0]!,
    });
    expect(JSON.stringify(read)).toMatch(/Exigence Atlas/);

    await expect(listImportedSources(other, preparation.id)).rejects.toThrow();

    await deleteImportedSource(owner, ids[0]!);
    const after = await listImportedSources(owner, preparation.id);
    expect(after).toHaveLength(0);
    const originals = await db
      .select()
      .from(importedSourceOriginals)
      .where(eq(importedSourceOriginals.sourceId, ids[0]!));
    expect(originals).toHaveLength(0);
    const remaining = await db.select().from(importedSources).where(eq(importedSources.id, ids[0]!));
    expect(remaining).toHaveLength(0);
  });

  it("refuses a renamed executable before admission", () => {
    const detected = detectImportedFormat(Buffer.from([0x4d, 0x5a, 0x00, 0x00]), "notes.txt");
    expect(detected.supported).toBe(false);
  });
});
