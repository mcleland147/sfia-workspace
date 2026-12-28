import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { importedSourceOriginals, pilots } from "@/db/schema";
import { eq } from "drizzle-orm";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import {
  admitImportedSourcesInTurn,
  deleteImportedSource,
  drainImportedSourceJobs,
  listImportedSources,
  readImportedSourceText,
  resolveUploadsForTurn,
  retryImportedSourceExtraction,
  stageImportedUpload,
} from "@/domains/imported-sources/service";
import { importedSourceFragments } from "@/db/schema";
import { detectImportedFormat } from "@/domains/imported-sources/detect-format";
import { extractImportedBytes } from "@/domains/imported-sources/extract-pipeline";
import { newId } from "@/lib/ids";
import { reserveTurnCommand } from "@/domains/conversation/turn-command";
import { getPreparationContext } from "@/domains/preparation/service";

async function pilot(name: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: name });
  return id;
}

async function admitFiles(owner: string, preparationId: string, files: Array<{ name: string; body: string }>) {
  const sessionId = newId("sess");
  const uploadIds: string[] = [];
  for (const file of files) {
    const staged = await stageImportedUpload({
      pilotId: owner,
      preparationId,
      sessionId,
      filename: file.name,
      bytes: Buffer.from(file.body, "utf8"),
    });
    uploadIds.push(staged.uploadId);
  }
  const resolved = await resolveUploadsForTurn({
    pilotId: owner,
    preparationId,
    sessionId,
    uploadIds,
  });
  const ctx = await getPreparationContext(owner, preparationId);
  const reserved = await reserveTurnCommand({
    conversationId: ctx.conversation!.id,
    ownerPilotId: owner,
    clientTurnKey: newId("turn"),
    content: "",
    binding: resolved.binding,
  });
  if (reserved.kind !== "fresh") throw new Error("expected fresh turn");
  const ids = await admitImportedSourcesInTurn({
    pilotId: owner,
    preparationId,
    projectId: null,
    messageId: reserved.userMessageId,
    uploads: resolved.admitted,
  });
  return { sessionId, uploadIds, resolved, reserved, ids };
}

describe("imported sources", () => {
  it("stages, admits, extracts, isolates and hard-deletes a text source", async () => {
    const owner = await pilot("Pilote import");
    const other = await pilot("Pilote autre");
    const preparation = await openOrCreatePreparation(owner);
    await expect(
      stageImportedUpload({
        pilotId: other,
        preparationId: preparation.id,
        sessionId: newId("sess"),
        filename: "vol.txt",
        bytes: Buffer.from("interdit", "utf8"),
      }),
    ).rejects.toThrow();

    const admitted = await admitFiles(owner, preparation.id, [
      { name: "note-atlas.txt", body: "Exigence Atlas: conserver la source." },
    ]);
    await drainImportedSourceJobs();

    const inventory = await listImportedSources(owner, preparation.id);
    expect(inventory).toHaveLength(1);
    expect(inventory[0]?.status).toBe("AVAILABLE");
    expect(JSON.stringify(inventory[0])).not.toMatch(/Exigence Atlas/);

    const read = await readImportedSourceText({
      pilotId: owner,
      preparationId: preparation.id,
      sourceId: admitted.ids[0]!,
    });
    expect(JSON.stringify(read)).toMatch(/Exigence Atlas/);

    const otherPrep = await openOrCreatePreparation(owner);
    await expect(
      readImportedSourceText({
        pilotId: owner,
        preparationId: otherPrep.id,
        sourceId: admitted.ids[0]!,
      }),
    ).rejects.toThrow();

    await deleteImportedSource(owner, preparation.id, admitted.ids[0]!);
    expect(await listImportedSources(owner, preparation.id)).toHaveLength(0);
    const originals = await db
      .select()
      .from(importedSourceOriginals)
      .where(eq(importedSourceOriginals.sourceId, admitted.ids[0]!));
    expect(originals).toHaveLength(0);
  });

  it("re-resolves consumed uploads for the same turn binding", async () => {
    const owner = await pilot("Pilote rejeu");
    const preparation = await openOrCreatePreparation(owner);
    const first = await admitFiles(owner, preparation.id, [{ name: "rejeu.txt", body: "contenu de rejeu" }]);
    const replay = await resolveUploadsForTurn({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId: first.sessionId,
      uploadIds: first.uploadIds,
    });
    expect(replay.binding).toBe(first.resolved.binding);
    expect(replay.replayable).toHaveLength(1);
    const again = await admitImportedSourcesInTurn({
      pilotId: owner,
      preparationId: preparation.id,
      projectId: null,
      messageId: first.reserved.userMessageId,
      uploads: [...replay.admitted, ...replay.replayable],
    });
    expect(again).toEqual(first.ids);
    expect(await listImportedSources(owner, preparation.id)).toHaveLength(1);
  });

  it("drains a ten-document batch", async () => {
    const owner = await pilot("Pilote lot");
    const preparation = await openOrCreatePreparation(owner);
    const files = Array.from({ length: 10 }, (_, i) => ({ name: `lot-${i}.txt`, body: `document ${i}` }));
    await admitFiles(owner, preparation.id, files);
    await drainImportedSourceJobs();
    const inventory = await listImportedSources(owner, preparation.id);
    expect(inventory).toHaveLength(10);
    expect(inventory.every((item) => item.status === "AVAILABLE")).toBe(true);
  });

  it("refuses a renamed executable before admission", () => {
    const detected = detectImportedFormat(Buffer.from([0x4d, 0x5a, 0x00, 0x00]), "notes.txt");
    expect(detected.supported).toBe(false);
  });

  it("extracts plain text as complete only when fully covered", async () => {
    const extracted = await extractImportedBytes(Buffer.from("abc", "utf8"), "note.txt");
    expect(extracted.status).toBe("AVAILABLE");
    expect(extracted.coverage).toBe("COMPLETE");
  });

  it("finds an imported source by content beyond the filename", async () => {
    const owner = await pilot("Pilote recherche");
    const preparation = await openOrCreatePreparation(owner);
    const admitted = await admitFiles(owner, preparation.id, [
      { name: "pj-042.txt", body: "Le jalon Helios reste ouvert jusqu'a la recette." },
    ]);
    await drainImportedSourceJobs();
    const { searchImportedSources } = await import("@/domains/imported-sources/cognitive-index");
    const hits = await searchImportedSources({
      pilotId: owner,
      preparationId: preparation.id,
      query: "Helios",
    });
    expect(hits.some((hit) => hit.id === admitted.ids[0] && hit.matchKind === "content")).toBe(true);
  });

  it("indexes content beyond 8000 characters and finds a semantic neighbour", async () => {
    process.env.SFIA_DERIVED_EMBEDDING_SEARCH = "1";
    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
    const owner = await pilot("Pilote semantique");
    const preparation = await openOrCreatePreparation(owner);
    const tail = "ZEPHYRTOKEN information tardive du dossier.";
    const body = `${"a".repeat(8_200)}\n${tail}`;
    const admitted = await admitFiles(owner, preparation.id, [{ name: "pj-sem.txt", body }]);
    await drainImportedSourceJobs();
    const { indexImportedSource, searchImportedSources } = await import(
      "@/domains/imported-sources/cognitive-index"
    );
    const embedder = {
      embed: async (text: string) => (text.includes("ZEPHYRTOKEN") || text.includes("late dossier marker") ? [1, 0, 0] : [0, 1, 0]),
    };
    const indexed = await indexImportedSource(admitted.ids[0]!, { embedder });
    expect(indexed.ok).toBe(true);
    expect(indexed.chunks).toBeGreaterThan(1);
    const lexical = await searchImportedSources({
      pilotId: owner,
      preparationId: preparation.id,
      query: "ZEPHYRTOKEN",
    });
    expect(lexical.some((hit) => hit.id === admitted.ids[0])).toBe(true);
    const semantic = await searchImportedSources({
      pilotId: owner,
      preparationId: preparation.id,
      query: "late dossier marker",
      embedder,
    });
    expect(semantic.some((hit) => hit.id === admitted.ids[0] && (hit.matchKind === "semantic" || (hit.score ?? 0) > 0.9))).toBe(
      true,
    );
  });

  it("splits a single oversized fragment and keeps the tail indexable", async () => {
    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
    const owner = await pilot("Pilote borne");
    const preparation = await openOrCreatePreparation(owner);
    const body = `${"b".repeat(2_400)}TAILTOKEN`;
    const admitted = await admitFiles(owner, preparation.id, [{ name: "long-line.txt", body }]);
    await drainImportedSourceJobs();
    const { indexImportedSource, searchImportedSources } = await import(
      "@/domains/imported-sources/cognitive-index"
    );
    const seen: number[] = [];
    const indexed = await indexImportedSource(admitted.ids[0]!, {
      embedder: {
        embed: async (text: string) => {
          seen.push(text.length);
          return text.includes("TAILTOKEN") ? [1, 0, 0] : [0, 1, 0];
        },
      },
    });
    expect(indexed.ok).toBe(true);
    expect(seen.length).toBeGreaterThan(1);
    expect(seen.every((size) => size <= 2_000)).toBe(true);
    const hits = await searchImportedSources({
      pilotId: owner,
      preparationId: preparation.id,
      query: "TAILTOKEN",
    });
    expect(hits.some((hit) => hit.id === admitted.ids[0])).toBe(true);
  });

  it("persists the current project attachment after a transfer during indexing", async () => {
    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
    const owner = await pilot("Pilote transfert");
    const preparation = await openOrCreatePreparation(owner);
    const admitted = await admitFiles(owner, preparation.id, [{ name: "xfer.txt", body: "contenu transfert" }]);
    await drainImportedSourceJobs();
    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    let entered = false;
    const indexing = indexImportedSource(admitted.ids[0]!, {
      embedder: {
        embed: async () => {
          entered = true;
          await gate;
          return [1, 0, 0];
        },
      },
    });
    while (!entered) await new Promise((resolve) => setTimeout(resolve, 10));
    const projectName = `E1 transfert ${owner.slice(-6)}`;
    const { updatePreview } = await import("@/domains/preparation/service");
    await updatePreview(owner, preparation.id, projectName, "transfert sas");
    const { createProjectCommand } = await import("@/domains/preparation/create-project");
    const { preparations } = await import("@/db/schema");
    const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
    const created = await createProjectCommand({
      pilotId: owner,
      preparationId: preparation.id,
      expectedCreationRevision: refreshed?.creationRevision ?? 1,
      projectName,
      previewSummary: "transfert sas",
      idempotencyKey: newId("cmd"),
    });
    expect(created.status === "CREATED" || created.status === "ALREADY_CREATED").toBe(true);
    release();
    const indexed = await indexing;
    expect(indexed.ok).toBe(true);
    const { sql } = await import("@/db/client");
    const rows = await sql`
      SELECT project_id FROM derived_embedding_chunks
      WHERE source_id = ${admitted.ids[0]!} AND source_kind = 'imported_source'
    `;
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((row) => row.project_id && row.project_id === (created as { projectId: string }).projectId)).toBe(
      true,
    );
  });

  it("does not persist a projection after concurrent delete during embedding", async () => {
    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
    const owner = await pilot("Pilote concurrence");
    const preparation = await openOrCreatePreparation(owner);
    const admitted = await admitFiles(owner, preparation.id, [{ name: "race.txt", body: "contenu concurrent" }]);
    await drainImportedSourceJobs();
    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    let entered = false;
    const indexing = indexImportedSource(admitted.ids[0]!, {
      embedder: {
        embed: async () => {
          entered = true;
          await gate;
          return [0, 1, 0];
        },
      },
    });
    while (!entered) await new Promise((resolve) => setTimeout(resolve, 10));
    await deleteImportedSource(owner, preparation.id, admitted.ids[0]!);
    release();
    const indexed = await indexing;
    expect(indexed.ok).toBe(false);
    const { sql } = await import("@/db/client");
    const rows = await sql`
      SELECT count(*)::int AS n FROM derived_embedding_chunks
      WHERE source_id = ${admitted.ids[0]!} AND source_kind = 'imported_source'
    `;
    expect(Number(rows[0]?.n ?? 0)).toBe(0);
  });

  it("refuses to persist a projection from an obsolete extraction version", async () => {
    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
    const owner = await pilot("Pilote version");
    const preparation = await openOrCreatePreparation(owner);
    const admitted = await admitFiles(owner, preparation.id, [{ name: "ver.txt", body: "contenu version" }]);
    await drainImportedSourceJobs();
    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    let entered = false;
    const indexing = indexImportedSource(admitted.ids[0]!, {
      embedder: {
        embed: async () => {
          entered = true;
          await gate;
          return [1, 1, 0];
        },
      },
    });
    while (!entered) await new Promise((resolve) => setTimeout(resolve, 10));
    const { retryImportedSourceExtraction } = await import("@/domains/imported-sources/service");
    await retryImportedSourceExtraction(owner, preparation.id, admitted.ids[0]!);
    release();
    const indexed = await indexing;
    expect(indexed.ok).toBe(false);
    expect(indexed.reason).toBe("FENCED");
  });

  it("does not recreate a projection after delete even if indexing finishes late", async () => {
    process.env.SFIA_DERIVED_EMBEDDING_BACKEND = "pg";
    const owner = await pilot("Pilote fence");
    const preparation = await openOrCreatePreparation(owner);
    const admitted = await admitFiles(owner, preparation.id, [{ name: "late.txt", body: "contenu tardif" }]);
    await drainImportedSourceJobs();
    await deleteImportedSource(owner, preparation.id, admitted.ids[0]!);
    const { indexImportedSource } = await import("@/domains/imported-sources/cognitive-index");
    const late = await indexImportedSource(admitted.ids[0]!, {
      embedder: { embed: async () => [0, 1, 0] },
    });
    expect(late.ok).toBe(false);
    const { sql } = await import("@/db/client");
    const rows = await sql`
      SELECT count(*)::int AS n FROM derived_embedding_chunks
      WHERE source_id = ${admitted.ids[0]!} AND source_kind = 'imported_source'
    `;
    expect(Number(rows[0]?.n ?? 0)).toBe(0);
  });

  it("does not recreate a deleted source on replay of the same upload", async () => {
    const owner = await pilot("Pilote suppression rejeu");
    const preparation = await openOrCreatePreparation(owner);
    const first = await admitFiles(owner, preparation.id, [{ name: "gone.txt", body: "a supprimer" }]);
    await deleteImportedSource(owner, preparation.id, first.ids[0]!);
    const replay = await resolveUploadsForTurn({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId: first.sessionId,
      uploadIds: first.uploadIds,
    });
    const again = await admitImportedSourcesInTurn({
      pilotId: owner,
      preparationId: preparation.id,
      projectId: null,
      messageId: first.reserved.userMessageId,
      uploads: [...replay.admitted, ...replay.replayable],
    });
    expect(again).toHaveLength(0);
    expect(await listImportedSources(owner, preparation.id)).toHaveLength(0);
  });

  it("EX01 EX02 EX03 extract TXT Markdown and textual PDF through the isolated worker", async () => {
    const owner = await pilot("Pilote EX");
    const preparation = await openOrCreatePreparation(owner);
    const pdf = Buffer.from(
      "%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 144]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n4 0 obj<</Length 68>>stream\nBT /F1 12 Tf 20 100 Td (Guide synthetique Orion) Tj ET\nendstream\nendobj\n5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\ntrailer<</Size 6/Root 1 0 R>>\nstartxref\n0\n%%EOF\n",
      "utf8",
    );
    const sessionId = newId("sess");
    const uploads = [];
    for (const file of [
      { name: "note-01.txt", bytes: Buffer.from("Alpha distinctif TXT.", "utf8"), mime: "text/plain" },
      { name: "note-01.md", bytes: Buffer.from("# Titre MD\n\nBeta distinctif Markdown.", "utf8"), mime: "text/markdown" },
      { name: "guide.pdf", bytes: pdf, mime: "application/pdf" },
    ]) {
      const staged = await stageImportedUpload({
        pilotId: owner,
        preparationId: preparation.id,
        sessionId,
        filename: file.name,
        bytes: file.bytes,
      });
      uploads.push(staged.uploadId);
    }
    const resolved = await resolveUploadsForTurn({
      pilotId: owner,
      preparationId: preparation.id,
      sessionId,
      uploadIds: uploads,
    });
    const ctx = await getPreparationContext(owner, preparation.id);
    const reserved = await reserveTurnCommand({
      conversationId: ctx.conversation!.id,
      ownerPilotId: owner,
      clientTurnKey: newId("turn"),
      content: "",
      binding: resolved.binding,
    });
    if (reserved.kind !== "fresh") throw new Error("expected fresh turn");
    await admitImportedSourcesInTurn({
      pilotId: owner,
      preparationId: preparation.id,
      projectId: null,
      messageId: reserved.userMessageId,
      uploads: resolved.admitted,
    });
    await drainImportedSourceJobs();
    const inventory = await listImportedSources(owner, preparation.id);
    expect(inventory.every((row) => row.status === "AVAILABLE" || row.status === "PARTIAL")).toBe(true);
    expect(inventory.find((row) => row.originalFilename === "note-01.txt")?.detectedFamily).toBe("TEXT");
    expect(inventory.find((row) => row.originalFilename === "note-01.md")?.detectedFamily).toBe("TEXT");
    expect(inventory.find((row) => row.originalFilename === "guide.pdf")?.detectedFamily).toBe("PDF");
    const txt = inventory.find((row) => row.originalFilename === "note-01.txt")!;
    const md = inventory.find((row) => row.originalFilename === "note-01.md")!;
    const pdfRow = inventory.find((row) => row.originalFilename === "guide.pdf")!;
    expect(JSON.stringify(await readImportedSourceText({ pilotId: owner, preparationId: preparation.id, sourceId: txt.id }))).toMatch(/Alpha distinctif TXT/);
    expect(JSON.stringify(await readImportedSourceText({ pilotId: owner, preparationId: preparation.id, sourceId: md.id }))).toMatch(/Beta distinctif Markdown/);
    expect(JSON.stringify(await readImportedSourceText({ pilotId: owner, preparationId: preparation.id, sourceId: pdfRow.id }))).toMatch(/Guide synthetique Orion/);
    const fragments = await db.select().from(importedSourceFragments).where(eq(importedSourceFragments.sourceId, txt.id));
    expect(fragments.length).toBeGreaterThan(0);
  });

  it("EX05 EX06 keep classification when the worker is unavailable, then retry the same source", async () => {
    const owner = await pilot("Pilote EX worker");
    const preparation = await openOrCreatePreparation(owner);
    const previous = process.env.SFIA_EXTRACTION_CONTAINER;
    process.env.SFIA_EXTRACTION_CONTAINER = "sfia-next-extraction-missing";
    try {
      const admitted = await admitFiles(owner, preparation.id, [
        { name: "note-worker.txt", body: "Gamma distinctif reprise." },
      ]);
      await drainImportedSourceJobs();
      const failed = (await listImportedSources(owner, preparation.id))[0]!;
      expect(failed.status).toBe("FAILED");
      expect(failed.detectedFamily).toBe("TEXT");
      expect(failed.detectedMediaType).toMatch(/text\/plain/);
      process.env.SFIA_EXTRACTION_CONTAINER = previous || "sfia-next-extraction-ci";
      await retryImportedSourceExtraction(owner, preparation.id, admitted.ids[0]!);
      await drainImportedSourceJobs();
      const restored = (await listImportedSources(owner, preparation.id))[0]!;
      expect(restored.status).toBe("AVAILABLE");
      expect(restored.detectedFamily).toBe("TEXT");
      expect(JSON.stringify(await readImportedSourceText({
        pilotId: owner,
        preparationId: preparation.id,
        sourceId: admitted.ids[0]!,
      }))).toMatch(/Gamma distinctif reprise/);
      const fragments = await db
        .select()
        .from(importedSourceFragments)
        .where(eq(importedSourceFragments.sourceId, admitted.ids[0]!));
      expect(fragments.length).toBeGreaterThan(0);
    } finally {
      if (previous) process.env.SFIA_EXTRACTION_CONTAINER = previous;
      else delete process.env.SFIA_EXTRACTION_CONTAINER;
    }
  });
});
