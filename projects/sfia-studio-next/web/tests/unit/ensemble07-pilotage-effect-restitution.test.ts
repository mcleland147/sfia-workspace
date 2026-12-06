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

const NOTE_A = "Explication non conservée pour le premier arbitrage.";
const NOTE_B = "Explication non conservée pour le second arbitrage.";

function recorded(statement: string, decisionId: string, editorialNote?: string) {
  return {
    attempted: true,
    operation: "RECORD_DECISION" as const,
    status: "APPLIED" as const,
    decisionId,
    officialStatement: statement,
    ...(editorialNote ? { editorialNote } : {}),
  };
}

describe("grouped editorial restitution", () => {
  it("keeps one successful decision without inventing an editorial failure", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [recorded("Le transfert possède une référence unique.", "dec_1")],
    });
    expect(out).toContain("Le transfert possède une référence unique.");
    expect(out).not.toContain(NOTE_A);
    expect(out.match(/enregistré/gi)).toHaveLength(1);
  });

  it("keeps the note on one successful decision", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A)],
    });
    expect(out).toContain("Le transfert possède une référence unique.");
    expect(out.match(new RegExp(NOTE_A, "g"))).toHaveLength(1);
  });

  it("groups two successful decisions without an editorial note", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        recorded("Le transfert possède une référence unique.", "dec_1"),
        recorded("Le site destinataire confirme la réception.", "dec_2"),
      ],
    });
    expect(out).toContain("J'ai enregistré 2 arbitrages");
    expect(out).toContain("- Le transfert possède une référence unique.");
    expect(out).toContain("- Le site destinataire confirme la réception.");
    expect(out).not.toContain("non conservée");
  });

  it("attaches one editorial note to the decision that carries it", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        recorded("Le transfert possède une référence unique.", "dec_1"),
        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
      ],
    });
    expect(out).toContain(
      "- Le transfert possède une référence unique.\n- Le site destinataire confirme la réception.\n  " +
        NOTE_B,
    );
    expect(out.match(new RegExp(NOTE_B, "g"))).toHaveLength(1);
    expect(out).not.toContain(NOTE_A);
  });

  it("keeps each editorial note on its own decision", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
      ],
    });
    expect(out).toContain(
      "- Le transfert possède une référence unique.\n  " +
        NOTE_A +
        "\n- Le site destinataire confirme la réception.\n  " +
        NOTE_B,
    );
    expect(out.match(new RegExp(NOTE_A, "g"))).toHaveLength(1);
    expect(out.match(new RegExp(NOTE_B, "g"))).toHaveLength(1);
  });

  it("keeps the notes inside a group that precedes a typed operation", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
        recorded("Le site destinataire confirme la réception.", "dec_2"),
        { attempted: true, operation: "OPEN_CYCLE", status: "APPLIED" },
      ],
    });
    const groupAt = out.indexOf("J'ai enregistré 2 arbitrages");
    const openAt = out.indexOf("cycle demandé est maintenant ouvert");
    expect(groupAt).toBeGreaterThanOrEqual(0);
    expect(openAt).toBeGreaterThan(groupAt);
    expect(out.slice(groupAt, openAt)).toContain(NOTE_A);
    expect(out.slice(openAt)).not.toContain(NOTE_A);
  });

  it("keeps the notes inside a group that follows a typed operation", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        { attempted: true, operation: "RETAIN_TRAJECTORY", status: "APPLIED" },
        recorded("Le transfert possède une référence unique.", "dec_1"),
        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
      ],
    });
    const retainAt = out.indexOf("orientation de trajectoire est retenue");
    const groupAt = out.indexOf("J'ai enregistré 2 arbitrages");
    expect(retainAt).toBeGreaterThanOrEqual(0);
    expect(groupAt).toBeGreaterThan(retainAt);
    expect(out.slice(0, groupAt)).not.toContain(NOTE_B);
    expect(out.slice(groupAt)).toContain(NOTE_B);
  });

  it("keeps mixed owner results and does not move a note onto a refusal", () => {
    const out = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
        {
          attempted: true,
          operation: "LIFT_RESTRICTION",
          status: "REJECTED",
          reason: "Confirmation explicite requise.",
        },
      ],
    });
    expect(out).toContain("J'ai enregistré 2 arbitrages");
    expect(out).toContain(NOTE_A);
    expect(out).toContain(NOTE_B);
    expect(out).toContain("Je n'ai pas pu appliquer");
    const refusalAt = out.indexOf("Je n'ai pas pu appliquer");
    expect(out.slice(refusalAt)).not.toContain(NOTE_A);
    expect(out.slice(refusalAt)).not.toContain(NOTE_B);
  });
});

describe("editorial activity status", () => {
  it("marks the decision completed and the missing explanation limited", () => {
    const facts = pilotageEffectActivityFacts([
      recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
    ]);
    const decision = facts.filter((fact) => fact.summary !== NOTE_A);
    const notes = facts.filter((fact) => fact.summary === NOTE_A);
    expect(decision.length).toBeGreaterThan(0);
    expect(decision.every((fact) => fact.status === "COMPLETED" && fact.ownerRef === "dec_1")).toBe(
      true,
    );
    expect(notes).toEqual([{ summary: NOTE_A, status: "LIMITED", ownerRef: "dec_1" }]);
  });

  it("does not add an insufficiency activity when no note exists", () => {
    const facts = pilotageEffectActivityFacts([
      recorded("Le transfert possède une référence unique.", "dec_1"),
    ]);
    expect(facts.every((fact) => fact.status === "COMPLETED")).toBe(true);
    expect(facts.some((fact) => fact.status === "LIMITED")).toBe(false);
  });

  it("keeps each decision reference on its own insufficiency", () => {
    const facts = pilotageEffectActivityFacts([
      recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
      recorded("Le site destinataire confirme la réception.", "dec_2"),
      recorded("Le stock de départ est figé.", "dec_3", NOTE_B),
    ]);
    expect(facts.filter((fact) => fact.summary === NOTE_A)).toEqual([
      { summary: NOTE_A, status: "LIMITED", ownerRef: "dec_1" },
    ]);
    expect(facts.filter((fact) => fact.ownerRef === "dec_2").every((fact) => fact.status === "COMPLETED")).toBe(
      true,
    );
    expect(facts.filter((fact) => fact.summary === NOTE_B)).toEqual([
      { summary: NOTE_B, status: "LIMITED", ownerRef: "dec_3" },
    ]);
  });

  it("preserves a rejected effect and does not invent an editorial activity", () => {
    const facts = pilotageEffectActivityFacts([
      {
        attempted: true,
        operation: "LIFT_RESTRICTION",
        status: "REJECTED",
        reason: "Confirmation explicite requise.",
        decisionId: "dec_x",
      },
    ]);
    expect(facts.every((fact) => fact.status === "FAILED" && fact.ownerRef === "dec_x")).toBe(true);
    expect(facts.some((fact) => fact.status === "LIMITED")).toBe(false);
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
