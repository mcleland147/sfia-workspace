import { describe, expect, it } from "vitest";
import {
  attemptStatusLabel,
  registerActivityLabel,
  authorizationOutcome,
  contractStatusLabel,
  attemptTone,
  consultationDismissReleases,
  contractTransmissionNote,
  currentVersionsByKey,
  existingAttemptBlocksNewPreparation,
  interventionStatusLabel,
  logicalContractHead,
  pilotRealizationMessage,
  presentPilotProse,
  resumablePreparedAttempt,
  type DecisionAttempt,
} from "@/components/figma/realization-presentation";

describe("realization presentation", () => {
  it("names contract and attempt states in the Pilot's language", () => {
    expect(contractStatusLabel("DRAFT")).toBe("En préparation");
    expect(contractStatusLabel("READY")).toBe("Prêt à réaliser");
    expect(attemptStatusLabel("PREPARED")).toBe("En attente de votre décision");
    expect(attemptStatusLabel("REQUIRES_REQUALIFICATION")).toBe("Contrat à réexaminer");
    expect(registerActivityLabel("SDK_OBSERVED_FINISHED", "COMPLETED")).toBe(
      "Exécution observée comme terminée",
    );
    expect(registerActivityLabel("SDK_OBSERVED_FINISHED", "COMPLETED")).not.toMatch(/conforme|réservé/i);
    expect(contractStatusLabel("DRAFT")).not.toBe("DRAFT");
  });

  it("explains an obsolete qualification without internal codes", () => {
    const message = pilotRealizationMessage(
      "La qualification a changé depuis la préparation — nouvel examen requis",
    );
    expect(message).toContain("réexaminé");
    expect(message).not.toMatch(/D6|SDK|dispatch|fingerprint/);
  });

  it("does not return an unknown technical message as the main sentence", () => {
    const message = pilotRealizationMessage("cursor_agent_timeout_efx_unknown");
    expect(message).not.toContain("efx_unknown");
    expect(message).toContain("détails de diagnostic");
  });

  it("translates known limitation fragments without dropping the sentence", () => {
    const shown = presentPilotProse("STOP demandé. claim fence invalid. Pas de rollback automatique des effets Cursor.");
    expect(shown).not.toMatch(/claim fence invalid/i);
    expect(shown).toContain("réalisation autorisée");
    expect(shown).toContain("ne seront pas automatiquement annulées");
    expect(presentPilotProse("D4:document:doc_1/revision:drev_2")).toBe(
      "Document de référence — titre indisponible",
    );
    expect(presentPilotProse("Une interruption avec effet possible reste AMBIGUOUS.")).toBe(
      "Une interruption avec effet possible reste non confirmé.",
    );
  });

  it("keeps the current version when a filter hides it", () => {
    const versions = currentVersionsByKey([
      { contractKey: "same", version: 1 },
      { contractKey: "same", version: 2 },
    ]);
    expect(versions.get("same")).toBe(2);
    expect(1 < (versions.get("same") ?? 0)).toBe(true);
    expect(interventionStatusLabel("OPEN")).toBe("Ouverte");
    expect(interventionStatusLabel("CLOSED")).toBe("Close");
    expect(interventionStatusLabel("INTERNAL")).toBe("État à confirmer");
  });

  it("does not present a filtered historical version as the current contract", () => {
    const head = logicalContractHead(
      [
        { version: 2, status: "READY", body: { title: "Version courante" } },
        { version: 1, status: "DRAFT", body: { title: "Version conservée" } },
      ],
      [{ version: 1, status: "DRAFT", body: { title: "Version conservée" } }],
    );
    expect(head.current?.status).toBe("READY");
    expect(head.current?.body.title).toBe("Version courante");
    expect(head.currentVisible).toBe(false);
    expect(head.totalCount).toBe(2);
    expect(head.visibleCount).toBe(1);
    expect(attemptTone("CANCELLED")).toBe("refused");
    expect(attemptTone("COMPLETED")).toBe("done");
    expect(attemptTone("CANCELLED")).not.toBe("done");
  });
});

function attempt(partial: Partial<DecisionAttempt> & Pick<DecisionAttempt, "attemptId" | "status">): DecisionAttempt {
  return {
    fingerprint: "fp-current",
    decisionId: null,
    live: {},
    plan: { contractId: "contract-1", contractVersion: 1, effectProviderMode: "LIVE" },
    ...partial,
  };
}

const contract = { id: "contract-1", version: 1, fingerprint: "fp-current" };

describe("authorization continuity", () => {
  it("keeps a fresh preparation when no attempt exists", () => {
    expect(resumablePreparedAttempt([], contract)).toBeNull();
    expect(existingAttemptBlocksNewPreparation([], contract.id)).toBe(false);
  });

  it("resumes the same prepared attempt after the list is loaded again", () => {
    const prepared = attempt({ attemptId: "attempt-1", status: "PREPARED" });
    expect(resumablePreparedAttempt([prepared], contract)?.attemptId).toBe("attempt-1");
    expect(resumablePreparedAttempt([prepared], contract)?.attemptId).toBe(
      resumablePreparedAttempt([prepared], contract)?.attemptId,
    );
  });

  it("does not resume another contract, a divergent fingerprint, or an engaged attempt", () => {
    const prepared = attempt({ attemptId: "attempt-1", status: "PREPARED" });
    expect(resumablePreparedAttempt([prepared], { ...contract, id: "other" })).toBeNull();
    expect(resumablePreparedAttempt([prepared], { ...contract, fingerprint: "other" })).toBeNull();
    expect(resumablePreparedAttempt([prepared], { ...contract, version: 2 })).toBeNull();
    expect(
      resumablePreparedAttempt(
        [attempt({ attemptId: "attempt-1", status: "PREPARED", decisionId: "decision-1" })],
        contract,
      ),
    ).toBeNull();
    expect(
      resumablePreparedAttempt(
        [attempt({ attemptId: "attempt-1", status: "PREPARED", live: { runId: "run-1" } })],
        contract,
      ),
    ).toBeNull();
    expect(
      resumablePreparedAttempt(
        [attempt({ attemptId: "attempt-1", status: "DISPATCHED" })],
        contract,
      ),
    ).toBeNull();
    expect(existingAttemptBlocksNewPreparation([prepared], contract.id)).toBe(true);
  });

  it("does not choose when two prepared attempts match", () => {
    const attempts = [
      attempt({ attemptId: "attempt-1", status: "PREPARED" }),
      attempt({ attemptId: "attempt-2", status: "PREPARED" }),
    ];
    expect(resumablePreparedAttempt(attempts, contract)).toBeNull();
  });

  it("releases only a preparation opened in the current consultation", () => {
    expect(consultationDismissReleases("fresh")).toBe(true);
    expect(consultationDismissReleases("resume")).toBe(false);
    expect(consultationDismissReleases(null)).toBe(false);
  });

  it("does not describe a live transmission as a scripted qualification", () => {
    expect(
      authorizationOutcome({ dispatchStatus: "DISPATCHED", attemptStatus: "DISPATCHED", mode: "LIVE" }),
    ).toBe("La transmission a été demandée. La prise en charge n'est pas encore observée.");
    expect(
      authorizationOutcome({ dispatchStatus: "COMPLETED", attemptStatus: "COMPLETED", mode: "SCRIPTED" }),
    ).toContain("qualification");
    expect(authorizationOutcome({ refused: true })).toContain("Aucune action");
    expect(contractTransmissionNote(true)).toContain("décision n'est pas encore donnée");
    expect(contractTransmissionNote(false)).not.toContain("intégrale");
  });
});
