import { describe, expect, it } from "vitest";
import { applicativeFactsForNora } from "@/domains/conversation/mission-continuity";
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

  it("keeps applicative facts free of internal identifiers", () => {
    const facts = applicativeFactsForNora({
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
    });
    expect(facts).toContain("connaissance : enregistré");
    expect(facts).toContain("décision : enregistré");
    expect(facts).not.toMatch(/acq_secret|dec_secret|ownerRef|decisionId|RECORD_DECISION/);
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
