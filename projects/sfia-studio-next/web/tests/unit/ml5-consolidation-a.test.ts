import { describe, expect, it } from "vitest";
import {
  continuousTrajectoryOrder,
  cycleAcquisKindIsShown,
} from "@/domains/pilotage/cycle-objective-display";
import {
  decisionKindDisplayLabel,
  decisionPresentation,
  publicationDecisionDisplayTitle,
} from "@/domains/knowledge/journal-editorial";
import {
  declaredCommitGap,
  parseDeclaredGitPieces,
  parseMinimalGitPieces,
} from "@/domains/execution/restitution-format";
import { absenceLimitRecordedForAttempt } from "@/domains/knowledge/journal";

describe("ML5 consolidation A", () => {
  it("numbers closed, active and envisaged cycles on one continuous sequence", () => {
    const closed = 0;
    const active = 1;
    const envisaged = 4;
    const orders = Array.from({ length: closed + active + envisaged }, (_, index) =>
      continuousTrajectoryOrder(index),
    );
    expect(orders).toEqual(["01", "02", "03", "04", "05"]);
    expect(continuousTrajectoryOrder(0)).toBe("01");
  });

  it("does not present a limit as an acquis", () => {
    expect(cycleAcquisKindIsShown("FACT")).toBe(true);
    expect(cycleAcquisKindIsShown("LIMIT")).toBe(false);
  });

  it("titles a publication mandate from the attested document only", () => {
    expect(
      publicationDecisionDisplayTitle({
        kind: "GIT_PUBLICATION_MANDATE",
        documentTitle: "Dossier d’architecture fonctionnelle de SFIA Studio Next",
      }),
    ).toBe("Publication documentaire — Dossier d’architecture fonctionnelle de SFIA Studio Next");
    expect(
      publicationDecisionDisplayTitle({
        kind: "GIT_PUBLICATION_MANDATE",
        documentTitle: null,
      }),
    ).toBeNull();
    expect(decisionKindDisplayLabel("GIT_PUBLICATION_MANDATE")).toBe("Mandat de publication");
    expect(
      decisionPresentation({
        kind: "GIT_PUBLICATION_MANDATE",
        state: "APPLICABLE",
        scope: "PROJECT",
        superseded: false,
        attemptStatus: "AMBIGUOUS",
      }).badge,
    ).toBe("PUBLICATION AMBIGUË");
  });

  it("keeps a declared production whose commit is incomplete, without repairing the SHA", () => {
    const report = [
      "```sfia-git-piece",
      "repository: mcleland147/sfia-workspace",
      "commit: 928d4eedac33b9bfcb309b48834de6e43af7479a",
      "path: atlas/architecture/chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md",
      "```",
      "```sfia-git-piece",
      "repository: mcleland147/sfia-workspace",
      "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2",
      "path: atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
      "```",
    ].join("\n");
    expect(parseMinimalGitPieces(report)).toHaveLength(1);
    const declared = parseDeclaredGitPieces(report);
    expect(declared).toHaveLength(2);
    expect(declared[1]?.commit).toBeNull();
    expect(declared[1]?.declaredCommit).toBe("928d4eedac33b9a48a9d2520374eec47a94d4e2");
    expect(declared[1]?.path).toBe(
      "atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
    );
    expect(declaredCommitGap("928d4eedac33b9a48a9d2520374eec47a94d4e2")).toBe("COMMIT_SHA_INCOMPLETE");
    expect(declaredCommitGap("not-a-sha")).toBe("COMMIT_SHA_INVALID");
  });

  it("keeps an exclusively invalid declaration visible without attesting it", () => {
    const report = [
      "```sfia-git-piece",
      "repository: mcleland147/sfia-workspace",
      "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2",
      "path: atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
      "```",
    ].join("\n");
    expect(parseMinimalGitPieces(report)).toEqual([]);
    expect(parseDeclaredGitPieces(report)).toHaveLength(1);
    expect(parseDeclaredGitPieces(report)[0]?.commit).toBeNull();
  });

  it("does not hide a reserve from its label alone", () => {
    const provenance = JSON.stringify({
      sourceKind: "nora",
      sourceId: "efx_52ba341a-a4cc-489c-addf-d5e06eb467e5",
      contributionKind: "nora_analysis",
      epistemic: "limited",
    });
    expect(
      absenceLimitRecordedForAttempt({
        kind: "LIMIT",
        status: "CURRENT",
        statement: "Analyse Nora absente pour la tentative efx_52ba341a-a4cc-489c-addf-d5e06eb467e5.",
        provenanceJson: provenance,
      }),
    ).toBe("efx_52ba341a-a4cc-489c-addf-d5e06eb467e5");
    expect(
      absenceLimitRecordedForAttempt({
        kind: "LIMIT",
        status: "CURRENT",
        statement: "Analyse Nora absente pour la tentative efx_52ba341a-a4cc-489c-addf-d5e06eb467e5.",
        provenanceJson: "{}",
      }),
    ).toBeNull();
    expect(
      absenceLimitRecordedForAttempt({
        kind: "LIMIT",
        status: "CURRENT",
        statement: "Preuve insuffisante, non une non-conformité avérée : couverture partielle",
        provenanceJson: provenance,
      }),
    ).toBeNull();
  });
});
