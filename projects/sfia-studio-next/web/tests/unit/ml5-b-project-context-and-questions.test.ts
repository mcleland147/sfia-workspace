/**
 * Macro-lot B finalization — owned project identity reaches Nora,
 * and the eight-question projection keeps determinant blockers visible.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ownedCognitiveIdentitySnippets } from "@/domains/preparation/cognitive-identity-context";
import { formatDocumentContextSnippet } from "@/domains/document/service";
import {
  collectOpenCognitiveQuestions,
  selectProjectedCognitiveQuestions,
} from "@/domains/preparation/cognitive-question-projection";

function work(partial: {
  id: string;
  status?: string;
  questions: Array<{
    id: string;
    text: string;
    status?: string;
    importance: string;
  }>;
}) {
  return {
    id: partial.id,
    status: partial.status ?? "OPEN",
    interruptCause: null,
    state: {
      questions: partial.questions.map((question) => ({
        id: question.id,
        text: question.text,
        status: question.status ?? "OPEN",
        importance: question.importance,
      })),
    },
  };
}

describe("ML5 B owned project identity context", () => {
  it("transmits the created project's owned name and available durable facts", () => {
    const lines = ownedCognitiveIdentitySnippets({
      preparationId: "prep_a",
      preparationTitle: "Cadrage stock",
      previewName: "Nom de travail",
      project: { id: "proj_a", name: "Adaptive S1 Simple" },
      intention: "Suivre le stock d'une équipe logistique",
      desiredOutcome: "Conception fonctionnelle relue",
      initialScope: "Articles et mouvements",
    });
    const text = lines.join("\n");
    expect(text).toContain("Nom du projet : Adaptive S1 Simple.");
    expect(text).toContain("Projet créé : id proj_a.");
    expect(text).toContain("Intention durable : Suivre le stock d'une équipe logistique.");
    expect(text).not.toContain("Nom de travail de la préparation");
    expect(text).not.toContain("Autre Projet");
  });

  it("distinguishes a preparation without a created project", () => {
    const lines = ownedCognitiveIdentitySnippets({
      preparationId: "prep_sas",
      previewName: "Sas Horizon",
      project: null,
    });
    const text = lines.join("\n");
    expect(text).toContain("Aucun projet créé n'est lié à cette préparation.");
    expect(text).toContain("Nom de travail de la préparation : Sas Horizon.");
    expect(text).not.toContain("Nom du projet :");
  });

  it("declares a missing name instead of inventing one", () => {
    const text = ownedCognitiveIdentitySnippets({
      preparationId: "prep_a",
      project: { id: "proj_a", name: "   " },
    }).join("\n");
    expect(text).toContain("Nom du projet : absent des données propriétaires.");
  });

  it("never copies another project's identity into the current snippet", () => {
    const current = ownedCognitiveIdentitySnippets({
      preparationId: "prep_a",
      project: { id: "proj_a", name: "Projet Alpha" },
    }).join("\n");
    const other = ownedCognitiveIdentitySnippets({
      preparationId: "prep_b",
      project: { id: "proj_b", name: "Projet Beta" },
    }).join("\n");
    expect(current).toContain("Projet Alpha");
    expect(current).not.toContain("Projet Beta");
    expect(other).toContain("Projet Beta");
    expect(other).not.toContain("Projet Alpha");
  });
});

describe("ML5 B cognitive question projection", () => {
  it("keeps a determinant question that would otherwise fall after eight useful ones", () => {
    const useful = Array.from({ length: 8 }, (_, index) => ({
      id: `useful-${index + 1}`,
      text: `Précision facultative ${index + 1}`,
      importance: "USEFUL",
    }));
    const projected = selectProjectedCognitiveQuestions([
      work({
        id: "cgw_open",
        questions: [
          ...useful,
          {
            id: "det-1",
            text: "Quel dépôt Git est autorisé ?",
            importance: "DETERMINANT",
          },
        ],
      }),
    ]);
    expect(projected).toHaveLength(8);
    expect(projected[0]?.id).toBe("det-1");
    expect(projected.some((question) => question.id === "det-1")).toBe(true);
    expect(projected.some((question) => question.id === "useful-8")).toBe(false);
  });

  it("does not project answered questions or completed historical works", () => {
    const collected = collectOpenCognitiveQuestions([
      work({
        id: "cgw_done",
        status: "COMPLETE",
        questions: [
          {
            id: "hist-1",
            text: "Question historique",
            importance: "DETERMINANT",
          },
        ],
      }),
      work({
        id: "cgw_open",
        questions: [
          {
            id: "answered-1",
            text: "Déjà répondu",
            status: "ANSWERED",
            importance: "DETERMINANT",
          },
          {
            id: "open-useful",
            text: "Précision encore utile",
            importance: "USEFUL",
          },
        ],
      }),
    ]);
    expect(collected.map((question) => question.id)).toEqual(["open-useful"]);
  });

  it("keeps blocked determinant questions from a suspended work ahead of optional ones", () => {
    const projected = selectProjectedCognitiveQuestions([
      work({
        id: "cgw_suspended",
        status: "SUSPENDED",
        questions: [
          {
            id: "opt-1",
            text: "Couleur du bandeau",
            importance: "OPTIONAL",
          },
          {
            id: "block-1",
            text: "Mandat de publication encore ouvert",
            status: "BLOCKED",
            importance: "DETERMINANT",
          },
        ],
      }),
    ]);
    expect(projected.map((question) => question.id)).toEqual(["block-1", "opt-1"]);
  });
});

describe("ML5 B conserved document revision identities", () => {
  it("transmits older AVAILABLE revision identities with the current document index", () => {
    const snippet = formatDocumentContextSnippet({
      documentId: "doc_stock",
      title: "StockTrack — Conception fonctionnelle",
      latestRevisionNumber: 2,
      latestStatus: "AVAILABLE",
      revisions: [
        { id: "drev_v1", revisionNumber: 1, status: "AVAILABLE" },
        { id: "drev_v2", revisionNumber: 2, status: "AVAILABLE" },
      ],
    });
    expect(snippet).toContain("v1 drev_v1 AVAILABLE");
    expect(snippet).toContain("v2 drev_v2 AVAILABLE");
    expect(snippet).toContain("read_project_document_revision");
  });
});

describe("ML5 B documentary restitution instructions", () => {
  const adapter = readFileSync(
    resolve(__dirname, "../../src/domains/conversation/nora-adapter.ts"),
    "utf8",
  );

  it("distinguishes complete read, partial read, and comparison counts", () => {
    expect(adapter).toContain("complete=true atteste que le texte de cette révision t'a été rendu");
    expect(adapter).toContain("Ne dis pas que le texte intégral est indisponible");
    expect(adapter).toContain("déclare la lecture partielle");
    expect(adapter).toContain(
      "Ne prétends pas avoir consulté le texte intégral sur la seule base de ces comptages",
    );
    expect(adapter).toContain("Pour comparer deux révisions déjà conservées, lis chaque révision");
    expect(adapter).toContain(
      "Les identités des révisions AVAILABLE figurent dans le contexte documentaire et dans search_project_resources",
    );
  });

  it("keeps documentProposal for a requested production and omits it on consultation", () => {
    expect(adapter).toContain(
      "Une consultation, une relecture ou une comparaison sans demande de création, révision, conservation ou publication omet documentProposal.",
    );
    expect(adapter).toContain(
      "Si le Pilote autorise explicitement un CREATE/REVISE D4, fournis une qualification QUALIFIED avec intent REQUEST_EFFECT et documentProposal",
    );
  });
});
