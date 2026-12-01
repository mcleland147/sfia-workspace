import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { RealizationBilan, type RealizationAnalysisView } from "@/components/figma/RealizationBilan";
import { interpretRealizationReply } from "@/domains/proofs/realization-analysis";

const analysis: RealizationAnalysisView = {
  opinion: "unfavorable",
  provenance: "NORA_SUBSTITUTE",
  objective: "Rendre le traitement explicite",
  summary: "Le traitement est là, le test n'est qu'annoncé.",
  works: ["Ajout du traitement"],
  appreciation: "L'attendu n'est pas démontré.",
  gaps: [
    {
      title: "Test seulement annoncé",
      nature: "insufficient_proof",
      criterion: "le test est exécuté",
      finding: "PASS est déclaré sans trace.",
      refs: ["d8:read_sdk_original_report:attempt"],
      impact: "On ne peut pas conclure que le test a eu lieu.",
      severity: "significant",
      recommendation: "Produire la trace du test.",
      status: "ouvert",
    },
  ],
  impacts: ["La réception reste ouverte."],
  recommendations: ["Compléter la trace."],
  consultedRefs: ["d8:read_sdk_original_report:attempt"],
  accessLimits: [],
};

describe("realization analysis restitution", () => {
  it("rejects a claim that would turn an opinion into conformity", () => {
    const result = interpretRealizationReply({
      replyText: JSON.stringify({
        opinion: "favorable",
        objective: "objectif",
        summary: "résumé",
        consultedRefs: [],
        conformityProven: true,
      }),
      journal: [],
      snapshotRef: "snap",
      qualificationId: "qual",
      attemptId: "attempt",
      contractFingerprint: "fp",
      provenance: "NORA_SUBSTITUTE",
    });
    expect(result.status).toBe("incomplete");
    expect(result.reason).toBe("COGNITIVE_CLAIM_NOT_AUTHORITY");
  });

  it("renders the four tabs from the same analysis without another call", () => {
    const tabs = ["synthese", "livrables", "git", "ecarts"] as const;
    for (const tab of tabs) {
      const html = renderToStaticMarkup(
        createElement(RealizationBilan, {
          attemptId: "efx_test",
          verdict: "PARTIAL",
          rubrics: [],
          limits: [],
          analysis,
          dossier: {
            attemptId: "efx_test",
            filesCreatedState: "unknown",
            testsDeclaredState: "unknown",
            facts: [
              {
                reference: "src/widget.ts",
                operation: "created",
                source: "git",
                observation: "declared",
                proofLevel: "held",
                limit: null,
              },
            ],
            restitutions: {
              sdk: { availability: "available" },
              handoff: { availability: "available", commitSha: "abc" },
              productions: { availability: "available", bounded: true },
            },
          },
          activeTab: tab,
          onTabChange: () => undefined,
        }),
      );
      expect(html).toContain(`data-tab="${tab}"`);
      expect(html).not.toContain("fetch(");
    }
    const synthese = renderToStaticMarkup(
      createElement(RealizationBilan, {
        attemptId: "efx_test",
        verdict: "PARTIAL",
        rubrics: [],
        limits: [],
        analysis,
        activeTab: "synthese",
        onTabChange: () => undefined,
      }),
    );
    expect(synthese).toContain("Défavorable");
    expect(synthese).toContain("Rendre le traitement explicite");
    const missing = renderToStaticMarkup(
      createElement(RealizationBilan, {
        attemptId: "efx_test",
        verdict: "Qualification en attente",
        rubrics: [],
        limits: [],
        analysis: null,
        dossier: { attemptId: "efx_test", testsDeclaredState: "unknown" },
        activeTab: "synthese",
        onTabChange: () => undefined,
      }),
    );
    expect(missing).toContain("Analyse absente");
    expect(missing).not.toContain("0");
  });
});
