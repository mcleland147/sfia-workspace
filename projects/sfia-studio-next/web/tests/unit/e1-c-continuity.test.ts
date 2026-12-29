import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  importedSourceThreadHref,
  pendingThreadImportedSources,
} from "@/components/figma/imported-source-client";

const root = process.cwd();

function readSrc(rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

describe("E1-C current message and pending attachments", () => {
  it("exposes the canonical current Pilot message id in the cognitive context", () => {
    const src = readSrc("src/domains/conversation/service.ts");
    expect(src).toMatch(/Message courant du Pilote/);
    expect(src).toMatch(/reserved\.userMessageId/);
    expect(src).toMatch(/Une recherche historique n'est pas nécessaire pour le retrouver/);
  });

  it("does not append attachment prose to the optimistic Pilot message", () => {
    const sas = readSrc("src/app/preparations/[preparationId]/page.tsx");
    const travail = readSrc("src/app/projects/[projectId]/page.tsx");
    expect(sas).not.toMatch(/Pièces rattachées à ce message/);
    expect(travail).not.toMatch(/Pièces rattachées à ce message/);
    expect(sas).toMatch(/pendingThreadImportedSources/);
    expect(travail).toMatch(/pendingThreadImportedSources/);
  });

  it("builds compact pending chips and opens a document only when the source id exists", () => {
    const chips = pendingThreadImportedSources({
      uploads: [{ uploadId: "upl_1", filename: "perimetre.txt", family: "TEXT" }],
      references: [{ sourceId: "src_abc", filename: "contraintes.txt", family: "TEXT" }],
    });
    expect(chips).toEqual([
      {
        sourceId: "pending:upl_1",
        filename: "perimetre.txt",
        family: "TEXT",
        status: "PENDING",
        userStatusLabel: "envoi en cours",
      },
      {
        sourceId: "src_abc",
        filename: "contraintes.txt",
        family: "TEXT",
        status: "REFERENCED",
        userStatusLabel: "référence conservée",
      },
    ]);
    expect(importedSourceThreadHref("pending:upl_1", "sas")).toBeUndefined();
    expect(importedSourceThreadHref("src_abc", "travail")).toBe(
      "?surface=document&importedSource=src_abc",
    );
  });
});
