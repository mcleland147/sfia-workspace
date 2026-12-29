import { describe, expect, it } from "vitest";
import { durableHumanDecisionStatement } from "@/domains/decisions/service";
import {
  durableOpenPointStatement,
  editorialCompactKnowledgeStatement,
} from "@/domains/knowledge/journal-editorial";
import { currentTurnAttestedReads } from "@/domains/conversation/investigation-state";
import { composeDecisionChoiceText } from "@/domains/knowledge/journal-editorial";
import { sasPreviewOpenStatements } from "@/domains/preparation/projection";
import { RECORD_DECISION_PERSIST_MAX } from "@/domains/decisions/service";

const LONG_DECISION =
  "Pour le pilote de Lille, les anciens postes seront conservés et leurs configurations sauvegardées avant le déploiement. En cas d’incident bloquant empêchant un utilisateur de travailler, le responsable support décidera du retour arrière. Celui-ci consistera à remettre en service l’ancien poste, restaurer les applications et les données professionnelles, puis vérifier la reprise effective de l’activité. Le responsable support validera également les résultats du pilote après cinq jours ouvrés d’observation.";

const LONG_OPEN_POINT =
  "Quelles références exactes et caractéristiques vérifiées, ainsi que quels critères applicables, permettront de classer chaque poste comme compatible, reconfigurable ou à remplacer ? Il reste notamment à confirmer les capacités réelles TPM 2.0, UEFI et Secure Boot, ainsi que la génération exacte du processeur lorsque l’inventaire ne donne qu’une famille commerciale.";

describe("E1-D integrity of decisions, open points and current-turn reads", () => {
  it("persists a RECORD_DECISION statement longer than 500 characters without truncation", () => {
    expect(LONG_DECISION.length).toBeGreaterThan(500);
    expect(durableHumanDecisionStatement("RECORD_DECISION", LONG_DECISION)).toBe(LONG_DECISION);
    expect(composeDecisionChoiceText(LONG_DECISION)).toBe(LONG_DECISION.replace(/\s+/g, " ").trim());
  });

  it("refuses a RECORD_DECISION statement above 2000 characters instead of slicing it", () => {
    const tooLong = `${"condition ".repeat(220)}finale`;
    expect(tooLong.length).toBeGreaterThan(2000);
    expect(() => durableHumanDecisionStatement("RECORD_DECISION", tooLong)).toThrow(
      /sans le tronquer/,
    );
  });

  it("keeps an official statement of exactly 2000 characters intact", () => {
    const exact = `D${"x".repeat(RECORD_DECISION_PERSIST_MAX - 1)}`;
    expect(exact.length).toBe(RECORD_DECISION_PERSIST_MAX);
    expect(durableHumanDecisionStatement("RECORD_DECISION", exact)).toBe(exact);
    expect(durableHumanDecisionStatement("REVISE_DECISION", exact)).toBe(exact);
  });

  it("stores a complete open point longer than the former 280-character write compact", () => {
    expect(LONG_OPEN_POINT.length).toBeGreaterThan(280);
    const stored = durableOpenPointStatement(LONG_OPEN_POINT);
    expect(stored.ok).toBe(true);
    if (stored.ok) {
      expect(stored.statement).toContain("Secure Boot");
      expect(stored.statement.endsWith("commerciale.")).toBe(true);
      expect(stored.statement.length).toBeGreaterThan(280);
    }
    const compacted = editorialCompactKnowledgeStatement(LONG_OPEN_POINT, 280);
    expect(compacted.length).toBeLessThanOrEqual(280);
    expect(compacted).not.toBe(LONG_OPEN_POINT);
  });

  it("refuses an open point above the storage ceiling instead of cutting it", () => {
    const tooLong = `${"question ouverte ".repeat(140)}fin`;
    expect(tooLong.length).toBeGreaterThan(2000);
    expect(durableOpenPointStatement(tooLong)).toEqual({
      ok: false,
      reason: "OPEN_POINT_STATEMENT_UNBOUNDED",
    });
  });

  it("treats a current-turn web consultation as an attested read, not a discovery", () => {
    const reads = currentTurnAttestedReads([
      {
        kind: "WEB",
        ref: "https://learn.microsoft.com/example",
        title: "FAQ ESU",
        coverage: "CONSULTED",
        executedOperation: "public_web_open_page",
      },
      {
        kind: "WEB",
        ref: "https://learn.microsoft.com/discovered",
        title: "Résultat seulement découvert",
        coverage: "DISCOVERED",
      },
      {
        kind: "OTHER",
        ref: "imported_source:src_1",
        title: "inventaire.txt",
        coverage: "PARTIAL",
        executedOperation: "read_imported_source",
      },
    ]);
    expect(reads.map((row) => row.filename)).toEqual(["FAQ ESU", "inventaire.txt"]);
  });

  it("keeps durable SAS open points visible when the living projection list is empty", () => {
    expect(
      sasPreviewOpenStatements([], [
        { statement: "Quels 12 postes composeront le pilote ?", status: "OPEN" },
        { statement: "Point déjà clos", status: "RESOLVED" },
      ]),
    ).toEqual(["Quels 12 postes composeront le pilote ?"]);
    expect(
      sasPreviewOpenStatements(
        [{ value: "Question encore ouverte dans l'aperçu" }],
        [{ statement: "Point durable distinct", status: "OPEN" }],
      ),
    ).toEqual(["Question encore ouverte dans l'aperçu"]);
  });
});
