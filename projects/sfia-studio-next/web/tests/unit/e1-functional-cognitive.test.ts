import { describe, expect, it } from "vitest";
import {
  applicativeFactsForNora,
  pilotFacingApplicativeFacts,
} from "@/domains/conversation/mission-continuity";
import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
import {
  admissionFromHttpResponse,
  persistComposerUploads,
  readComposerUploads,
  restorePendingComposerPayload,
  writeReferencedImportedSources,
  readReferencedImportedSources,
} from "@/components/figma/imported-source-client";
import { pendingReplayBody } from "@/domains/pilotage/thread-recovery";
import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
import {
  cognitiveMessageWithImportedSources,
  currentTurnImportedSourcesBlock,
} from "@/domains/imported-sources/turn-binding";
import { formatSourceActivitySummary } from "@/domains/conversation/activity-labels";

describe("E1 functional and cognitive correction (DET)", () => {
  it("acknowledges received files without treating receipt as a reading", () => {
    const block = currentTurnImportedSourcesBlock({
      sources: [
        { filename: "brief-synthetique.pdf", family: "PDF", userStatusLabel: "Disponible" },
        { filename: "notes-synthetiques.docx", family: "WORD", userStatusLabel: "Disponible" },
      ],
      textualInstruction: false,
      referencedExisting: false,
    });
    expect(block).toContain("brief-synthetique.pdf");
    expect(block).toContain("Réception n'est pas une lecture");
    expect(block).toContain("aucune instruction textuelle");
    expect(block).not.toMatch(/j'ai lu|lecture effectuée/i);
  });

  it("keeps historical file-only messages visible to cognitive context", () => {
    const text = cognitiveMessageWithImportedSources("", [
      { filename: "piece-a.txt", family: "TEXT", userStatusLabel: "Disponible" },
    ]);
    expect(text).toContain("aucune instruction textuelle");
    expect(text).toContain("piece-a.txt");
    expect(text).toContain("pas une lecture");
  });

  it("extracts imported-source provenance ids from qualified proposals", () => {
    const q = asNoraQualification({
      status: "QUALIFIED",
      goal: "Capitaliser l'analyse",
      replyDraft: "La note apporte un canal commercial distinct.",
      intents: [
        {
          id: "k1",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Canal commercial",
          parameters: {
            knowledgeKind: "ACQUIS",
            knowledgeStatement: "La note stratégique propose un canal commercial distinct.",
            epistemic: "limited",
            sourceImportedSourceIds: ["src_note_synthetique"],
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    const proposals = extractKnowledgeProposals(q);
    expect(proposals).toHaveLength(1);
    expect(proposals[0]?.sourceImportedSourceIds).toEqual(["src_note_synthetique"]);
  });

  it("accepts an imported-source id cited in sourceEvidence when the parameter is absent", () => {
    const q = asNoraQualification({
      status: "QUALIFIED",
      goal: "Capitaliser l'écart",
      replyDraft: "L'annexe propose un autre canal.",
      intents: [
        {
          id: "k2",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Écart de canal",
          parameters: {
            knowledgeKind: "OPEN_POINT",
            knowledgeStatement: "L'annexe propose un canal distinct de l'orientation en vigueur.",
            epistemic: "limited",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: ["src_annexe_synthetique"],
        },
      ],
    });
    expect(extractKnowledgeProposals(q)[0]?.sourceImportedSourceIds).toEqual(["src_annexe_synthetique"]);
  });

  it("keeps machine facts for Nora and métier presentation for the Pilot", () => {
    const input = {
      knowledge: [
        {
          attempted: true,
          status: "AVAILABLE",
          proposalKind: "ACQUIS",
          ownerRef: "acq_secret",
          reason: null,
        },
      ],
      pilotage: [
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          decisionId: "dec_secret",
          reasonCode: "OK",
        },
      ],
    };
    const facts = applicativeFactsForNora(input);
    expect(facts).toContain("ownerRef=acq_secret");
    expect(facts).toContain("decisionId=dec_secret");
    expect(facts).toContain("operation=RECORD_DECISION");
    const presented = pilotFacingApplicativeFacts(input);
    expect(presented).toContain("connaissance : enregistré");
    expect(presented).toContain("décision : enregistré");
    expect(presented).not.toMatch(/acq_secret|dec_secret|ownerRef|decisionId|RECORD_DECISION/);
  });

  it("requires a canonical fingerprint and accepts the previous client alias", () => {
    expect(
      normalizeReferencedImportedSourceDto({
        sourceId: "src_1",
        expectedSha256: "a".repeat(64),
      }),
    ).toEqual({ sourceId: "src_1", expectedSha256: "a".repeat(64) });
    expect(
      normalizeReferencedImportedSourceDto({
        sourceId: "src_1",
        contentSha256: "b".repeat(64),
      }),
    ).toEqual({ sourceId: "src_1", expectedSha256: "b".repeat(64) });
    expect(() => normalizeReferencedImportedSourceDto({ sourceId: "src_1" })).toThrow(/empreinte/i);
    expect(() =>
      normalizeReferencedImportedSourceDto({ sourceId: "src_1", expectedSha256: "not-a-hash" }),
    ).toThrow(/empreinte/i);
  });

  it("distinguishes confirmed admission, rejection, and an indeterminate result", () => {
    expect(admissionFromHttpResponse(true, { admission: { status: "ADMITTED", userMessageId: "msg_1" } }).status).toBe(
      "ADMITTED",
    );
    expect(admissionFromHttpResponse(false, { errorCategory: "CONFLICT" }, 409).status).toBe("REJECTED");
    expect(admissionFromHttpResponse(false, { errorCategory: "DEPENDENCY_UNAVAILABLE" }, 500).status).toBe(
      "UNKNOWN",
    );
    expect(admissionFromHttpResponse(true, { status: "COMPLETE" } as never).status).toBe("UNKNOWN");
  });

  it("never replays a pending documentary send as text-only when the payload was not captured", () => {
    expect(
      pendingReplayBody({
        content: "Lis la note",
        clientTurnKey: "turn-legacy",
        clientCommandKey: "conv-auth:turn-legacy",
      }),
    ).toBeNull();
    expect(
      pendingReplayBody({
        content: "Lis la note",
        clientTurnKey: "turn-1",
        clientCommandKey: "conv-auth:turn-1",
        payloadCaptured: true,
        importedUploadIds: ["upl_1"],
        referencedImportedSources: [{ sourceId: "src_1", expectedSha256: "a".repeat(64) }],
      }),
    ).toEqual({
      content: "Lis la note",
      clientTurnKey: "turn-1",
      importedUploadIds: ["upl_1"],
      referencedImportedSources: [{ sourceId: "src_1", expectedSha256: "a".repeat(64) }],
    });
  });

  it("does not overwrite current composer pieces when restoring a captured pending payload", () => {
    if (typeof sessionStorage === "undefined") {
      const store = new Map<string, string>();
      Object.defineProperty(globalThis, "sessionStorage", {
        value: {
          getItem: (key: string) => store.get(key) ?? null,
          setItem: (key: string, value: string) => {
            store.set(key, value);
          },
          removeItem: (key: string) => {
            store.delete(key);
          },
        },
      });
    }
    const scope = "prep-restore-merge";
    persistComposerUploads(scope, [
      {
        localId: "keep",
        uploadId: "upl_keep",
        filename: "apres-soumission.txt",
        byteSize: 12,
        family: "TEXT",
        status: "staged",
      },
    ]);
    writeReferencedImportedSources(scope, [
      { sourceId: "src_keep", filename: "note.pdf", contentSha256: "b".repeat(64), family: "PDF" },
    ]);
    restorePendingComposerPayload(scope, {
      importedUploadIds: ["upl_old"],
      importedUploads: [{ uploadId: "upl_old", filename: "soumis.txt", family: "TEXT" }],
      referencedImportedSources: [
        { sourceId: "src_old", expectedSha256: "c".repeat(64), filename: "ancien.pdf", family: "PDF" },
      ],
    });
    expect(readComposerUploads(scope).map((row) => row.uploadId)).toEqual(["upl_keep"]);
    expect(readReferencedImportedSources(scope).map((row) => row.sourceId)).toEqual(["src_keep"]);
    persistComposerUploads(scope, []);
    writeReferencedImportedSources(scope, []);
    restorePendingComposerPayload(scope, {
      importedUploadIds: ["upl_old"],
      importedUploads: [{ uploadId: "upl_old", filename: "soumis.txt", family: "TEXT" }],
      referencedImportedSources: [
        { sourceId: "src_old", expectedSha256: "c".repeat(64), filename: "ancien.pdf", family: "PDF" },
      ],
    });
    expect(readComposerUploads(scope)).toEqual([]);
    expect(readReferencedImportedSources(scope)).toEqual([]);
  });

  it("labels an attested imported-source reading by filename", () => {
    const summary = formatSourceActivitySummary({
      kind: "OTHER",
      ref: "imported_source:src_1",
      title: "bilan-synthetique.txt",
      coverage: "CONSULTED",
      executedOperation: "read_imported_source",
    });
    expect(summary).toContain("bilan-synthetique.txt");
    expect(summary).toMatch(/lue/i);
  });
});
