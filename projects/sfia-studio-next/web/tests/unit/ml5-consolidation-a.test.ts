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
import { parseDeclaredGitPieces, parseMinimalGitPieces } from "@/domains/execution/restitution-format";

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
  });
});
