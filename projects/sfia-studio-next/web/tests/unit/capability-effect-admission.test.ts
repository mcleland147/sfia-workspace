import { describe, expect, it } from "vitest";
import { admittedTravailFocus } from "@/domains/conversation/admitted-travail-focus";
import { contractPreparationAdmitted } from "@/domains/conversation/nora-contract-bridge";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";

describe("capability effect admission", () => {
  it("does not admit a contract from documentary fields alone", () => {
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Rédiger le dossier",
      productionInstruction: "Créer le dossier interne à partir de la proposition.",
      acceptanceCriteria: ["le dossier distingue les faits et les hypothèses"],
      intents: [
        {
          id: "d4",
          capabilityId: "d4.create_document",
          mode: "REQUEST_EFFECT",
          summary: "Créer le dossier",
        },
      ],
    });
    expect(contractPreparationAdmitted(qualification)).toBe(false);
  });

  it("admits a contract only from an applicable D7 intent", () => {
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Préparer le contrat",
      intents: [
        {
          id: "d7",
          capabilityId: "d7.prepare_cursor_contract",
          mode: "PREPARE",
          summary: "Préparer le contrat",
        },
      ],
    });
    expect(contractPreparationAdmitted(qualification)).toBe(true);
  });

  it("keeps an admitted document in front of an admitted contract", () => {
    expect(
      admittedTravailFocus({
        contractAdmitted: true,
        documentAdmitted: true,
        pilotClosedViewer: false,
      }),
    ).toBe("document");
    expect(
      admittedTravailFocus({
        contractAdmitted: true,
        documentAdmitted: false,
        pilotClosedViewer: false,
      }),
    ).toBe("contract");
    expect(
      admittedTravailFocus({
        contractAdmitted: true,
        documentAdmitted: false,
        pilotClosedViewer: true,
      }),
    ).toBe("unchanged");
    expect(
      admittedTravailFocus({
        contractAdmitted: false,
        documentAdmitted: false,
        pilotClosedViewer: false,
      }),
    ).toBe("unchanged");
  });
});
