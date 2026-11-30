import { describe, expect, it } from "vitest";
import {
  attemptStatusLabel,
  contractStatusLabel,
  attemptTone,
  currentVersionsByKey,
  interventionStatusLabel,
  logicalContractHead,
  pilotRealizationMessage,
  presentPilotProse,
} from "@/components/figma/realization-presentation";

describe("realization presentation", () => {
  it("names contract and attempt states in the Pilot's language", () => {
    expect(contractStatusLabel("DRAFT")).toBe("En préparation");
    expect(contractStatusLabel("READY")).toBe("Prêt à réaliser");
    expect(attemptStatusLabel("PREPARED")).toBe("En attente de votre décision");
    expect(attemptStatusLabel("REQUIRES_REQUALIFICATION")).toBe("Contrat à réexaminer");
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
