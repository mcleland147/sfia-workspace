import { describe, expect, it } from "vitest";
import {
  composePilotageEffectRestitution,
  isTechnicalMissionAssistantContent,
  pilotageEffectActivityFacts,
  projectMetierMissionMessage,
} from "@/domains/conversation/pilotage-effect-restitution";

describe("E07 post-effect métier restitution", () => {
  it("APPLIED OPEN_CYCLE replaces pending-Studio hedge with confirmation", () => {
    const prior =
      "Je note votre accord. L'ouverture effective reste à confirmer par Studio.";
    const out = composePilotageEffectRestitution({
      priorContent: prior,
      effect: {
        attempted: true,
        operation: "OPEN_CYCLE",
        status: "APPLIED",
      },
    });
    expect(out).not.toMatch(/reste à confirmer par Studio/i);
    expect(out).not.toMatch(/Résultat Studio/i);
    expect(out).toMatch(/cycle demandé est maintenant ouvert/i);
  });

  it("REJECTED INVALID surfaces motif without false success", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "Je vais demander l'ouverture du cycle de cadrage.",
      effect: {
        attempted: true,
        operation: "OPEN_CYCLE",
        status: "REJECTED",
        reasonCode: "INVALID",
        reason: "Type de cycle requis",
      },
    });
    expect(out).not.toMatch(/Résultat Studio/i);
    expect(out).toMatch(/pas pu appliquer/i);
    expect(out).toMatch(/Type de cycle requis/);
    expect(out).not.toMatch(/maintenant ouvert/i);
  });

  it("ALREADY_APPLIED / CONFLICT / UNKNOWN each have distinct métier wording", () => {
    expect(
      composePilotageEffectRestitution({
        priorContent: "ok",
        effect: { attempted: true, operation: "RETAIN_TRAJECTORY", status: "ALREADY_APPLIED" },
      }),
    ).toMatch(/déjà en place/i);

    expect(
      composePilotageEffectRestitution({
        priorContent: "ok",
        effect: { attempted: true, operation: "OPEN_CYCLE", status: "CONFLICT", reason: "revision" },
      }),
    ).toMatch(/conflit/i);

    expect(
      composePilotageEffectRestitution({
        priorContent: "ok",
        effect: { attempted: true, operation: "OPEN_CYCLE", status: "UNKNOWN" },
      }),
    ).toMatch(/en vérification/i);
  });

  it("no effect attempted leaves cognitive reply unchanged", () => {
    const prior = "Voici une analyse sans commande.";
    expect(
      composePilotageEffectRestitution({
        priorContent: prior,
        effect: { attempted: false },
      }),
    ).toBe(prior);
  });

  it("keeps the decision result and moves the Journal line to activity", () => {
    const effect = {
      attempted: true,
      operation: "RECORD_DECISION",
      status: "APPLIED",
      decisionId: "dec_1",
    };
    const out = composePilotageEffectRestitution({
      priorContent: "Je retiens cette décision.",
      effect,
    });
    expect(out).toMatch(/décision a bien été enregistrée/i);
    expect(out).not.toMatch(/Journal/);
    const activity = pilotageEffectActivityFacts([effect]);
    expect(activity.map((f) => f.summary).join(" ")).toMatch(/Journal \(Décisions\)/);
    expect(out).not.toMatch(/état du projet a été mis à jour/i);
  });

  it("does not ask to open a cycle that the same turn already opened", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "Je retiens la trajectoire et j'ouvre le cycle.",
      effects: [
        { attempted: true, operation: "RETAIN_TRAJECTORY", status: "APPLIED" },
        { attempted: true, operation: "OPEN_CYCLE", status: "APPLIED" },
      ],
    });
    expect(out).toMatch(/orientation de trajectoire est retenue/i);
    expect(out).toMatch(/cycle demandé est maintenant ouvert/i);
    expect(out).not.toMatch(/lorsque tu seras prêt/i);
  });

  it("keeps the next-step sentence when only the trajectory was retained", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "Je retiens la trajectoire.",
      effects: [{ attempted: true, operation: "RETAIN_TRAJECTORY", status: "APPLIED" }],
    });
    expect(out).toMatch(/lorsque tu seras prêt/i);
  });

  it("backward-compatible single effect via effect prop", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "ok",
      effect: { attempted: true, operation: "OPEN_CYCLE", status: "APPLIED" },
    });
    expect(out).toMatch(/cycle demandé est maintenant ouvert/i);
  });

  it("states an editorial write failure without undoing the recorded decision", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effect: {
        attempted: true,
        operation: "OPEN_CYCLE",
        status: "APPLIED",
        editorialNote: "La décision est enregistrée. Son explication n'a pas été conservée.",
      },
    });
    expect(out).toMatch(/maintenant ouvert/i);
    expect(out).toMatch(/Son explication n'a pas été conservée/);
  });

  it("does not announce an editorial failure when no note was produced", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effect: {
        attempted: true,
        operation: "RECORD_DECISION",
        status: "APPLIED",
      },
    });
    expect(out).not.toMatch(/explication n'a pas été conservée/i);
  });
});

describe("E07 technical mission message projection", () => {
  const dump =
    "### Suite de mission\nProjet créé (projectId=proj_abc). Aucune étape.\n\n" +
    "### Suite de mission (projection D3 — refs owners)\nstatus=COMPLETED\nclientIntentKey=k1";

  it("detects raw dumps; preserves métier D4 ACK even with mission-continue id", () => {
    expect(isTechnicalMissionAssistantContent(dump, "mission-continue-d2:k1:proj")).toBe(true);
    expect(isTechnicalMissionAssistantContent("Bonjour", "gen-nora-1")).toBe(false);
    expect(
      isTechnicalMissionAssistantContent(
        "Résultat d'enregistrement : document disponible.",
        "mission-continue-d2:k1:proj",
      ),
    ).toBe(false);
  });

  it("projects métier text without projectId leak", () => {
    const projected = projectMetierMissionMessage(dump);
    expect(projected).toMatch(/projet a bien été créé/i);
    expect(projected).not.toMatch(/projectId=/);
    expect(projected).not.toMatch(/clientIntentKey=/);
  });
});
