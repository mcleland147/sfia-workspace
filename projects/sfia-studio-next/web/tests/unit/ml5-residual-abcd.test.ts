import { describe, expect, it } from "vitest";
import { extractPilotProvidedPublicUrls } from "@/domains/conversation/public-web-registry";
import {
  admitOrdinaryPublicQuery,
  assertPublicHttpsUrl,
} from "@/domains/conversation/public-web-search-frontier";
import {
  composeInvestigationPartialRestitution,
  formatInvestigationContinuationContext,
  restitutionAfterEmptyInterrupt,
  scaleSegmentCharBudget,
} from "@/domains/conversation/investigation-continuation";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import {
  buildConserveOnlyQualification,
  isConserveProposalTransmit,
  DOC_CONSERVE_PROPOSAL,
} from "@/domains/conversation/document-candidate";
import { projectStudioEffects } from "@/domains/conversation/semantic-qualification";
describe("A — investigation continuation / restitution", () => {
  it("includes consulted sources and answered questions in continuation context", () => {
    const state = createEmptyInvestigation("Analyse convergence");
    state.sources = [
      {
        kind: "D4",
        ref: "doc_1",
        title: "Cadrage Pilotage 360",
        coverage: "CONSULTED",
        notes: "Fonctionnalités prévues listées",
      },
      {
        kind: "WEB",
        ref: "https://example.com/x",
        title: "Example",
        coverage: "DISCOVERED",
      },
    ];
    state.questions = [
      {
        id: "q1",
        text: "Écarts de conception ?",
        status: "ANSWERED",
        importance: "DETERMINANT",
        answerSummary: "Trois écarts consolidés sur le parcours sas",
      },
    ];
    const block = formatInvestigationContinuationContext(state);
    expect(block).toMatch(/Cadrage Pilotage 360/);
    expect(block).toMatch(/Trois écarts/);
    expect(block).toMatch(/DISCOVERED/);
  });

  it("honest partial distinguishes no conclusions vs acquis", () => {
    const empty = createEmptyInvestigation("x");
    const t1 = composeInvestigationPartialRestitution({
      state: empty,
      suspendReason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED",
    });
    // Product copy (as-built): honest empty acquis — no invented conclusions.
    expect(t1).toMatch(/Aucun acquis métier consolidé/);
    // Suspend reason may be humanized; raw code or "limite de ressources".
    expect(t1).toMatch(/GLOBAL_TOKEN_BUDGET_EXHAUSTED|limite de ressources/i);

    const rich = createEmptyInvestigation("y");
    rich.questions = [
      {
        id: "q1",
        text: "Objectif ?",
        status: "ANSWERED",
        importance: "DETERMINANT",
        answerSummary: "Comparer cadrage et conception",
      },
    ];
    const t2 = composeInvestigationPartialRestitution({ state: rich });
    expect(t2).toMatch(/Comparer cadrage/);

    const interrupted = createEmptyInvestigation("web");
    interrupted.sources = [
      {
        kind: "WEB",
        ref: "https://nodejs.org/en/download/current/",
        title: "https://nodejs.org/en/download/current/",
        coverage: "PARTIAL",
        notes: "public_web_open_page excerpt:Node.js 24 is the current LTS",
      },
    ];
    const kept = restitutionAfterEmptyInterrupt({
      incoming:
        "Je n’ai pas pu terminer cette réponse et aucun acquis de lecture n’a été consolidé.",
      prior: interrupted,
    });
    const interruptedText = composeInvestigationPartialRestitution({
      state: interrupted,
      suspendReason: "TECHNICAL_SEGMENT_BOUNDARY",
    });
    expect(interruptedText).toMatch(/sans avoir encore consolidé/);
    expect(interruptedText).toMatch(/limite technique de génération/);
    expect(interruptedText).not.toMatch(/Aucun acquis métier consolidé/);
    expect(kept).toMatch(/nodejs.org\/en\/download\/current/);
    expect(kept).toMatch(/current LTS/);
    expect(
      restitutionAfterEmptyInterrupt({
        incoming:
          "Je n’ai pas pu terminer cette réponse et aucun acquis de lecture n’a été consolidé.",
        prior: createEmptyInvestigation("empty"),
      }),
    ).toBeNull();
  });

  it("scales segment char budget without raising global ceilings", () => {
    expect(scaleSegmentCharBudget({ baseChars: 40_000, usedTokens: 10_000 }).reasonCode).toBe(
      "SEGMENT_BUDGET_FULL",
    );
    // Envelope default 2M — reduction starts below 50% remaining headroom.
    expect(
      scaleSegmentCharBudget({ baseChars: 40_000, usedTokens: 1_100_000 }).chars,
    ).toBeLessThan(40_000);
    expect(
      scaleSegmentCharBudget({ baseChars: 40_000, usedTokens: 1_700_000 }).reasonCode,
    ).toBe("SEGMENT_BUDGET_MINIMAL_RESTITUTION");
  });
});

describe("B — ordinary public query", () => {
  it("admits a subject that was never in a catalog", () => {
    const admitted = admitOrdinaryPublicQuery(
      "PostgreSQL version support end dates",
    );
    expect(admitted.ok).toBe(true);
    if (!admitted.ok) throw new Error(admitted.reason);
    expect(admitted.query).toMatch(/PostgreSQL/);
  });

  it("refuses a confidential formulation", () => {
    const admitted = admitOrdinaryPublicQuery(
      "notre budget interne confidentiel du projet",
    );
    expect(admitted.ok).toBe(false);
  });

  it("refuses a query that still contains a private marker", () => {
    const admitted = admitOrdinaryPublicQuery(
      "logiciel d'interventions pour Prototype Alpha Interne",
      ["Prototype Alpha Interne"],
    );
    expect(admitted.ok).toBe(false);
    if (admitted.ok) throw new Error("expected denial");
    expect(admitted.reason).toBe("PRIVATE_MARKER_IN_QUERY");
  });
});

describe("C — WEB P0 URL provenance", () => {
  it("extracts URLs only via assertPublicHttpsUrl (credentials / private fail)", () => {
    expect(assertPublicHttpsUrl("https://user:pass@example.com/a").ok).toBe(false);
    expect(assertPublicHttpsUrl("https://127.0.0.1/x").ok).toBe(false);
    expect(assertPublicHttpsUrl("https://100.64.1.1/x").ok).toBe(false);
    const urls = extractPilotProvidedPublicUrls(
      "voir https://learn.microsoft.com/fr-fr/power-query/power-query-what-is-power-query et https://user:secret@evil.test/x et https://192.168.1.1/y",
    );
    expect(urls).toEqual([
      "https://learn.microsoft.com/fr-fr/power-query/power-query-what-is-power-query",
    ]);
  });

  it("does not invent URLs when the Pilote message has none", () => {
    expect(extractPilotProvidedPublicUrls("compare ces approches")).toEqual([]);
  });
});

describe("D — conserve-only qualification", () => {
  it("projects REVISE documentAct without provider", () => {
    expect(isConserveProposalTransmit(DOC_CONSERVE_PROPOSAL)).toBe(true);
    const q = buildConserveOnlyQualification({ documentId: "doc_abc" });
    const proj = projectStudioEffects(q);
    expect(proj.documentAct.kind).toBe("REVISE");
  });
});
