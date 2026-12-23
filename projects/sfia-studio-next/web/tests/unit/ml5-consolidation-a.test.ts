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
import { resolveProductionReadTarget } from "@/domains/execution/attempt-observation";
import { parseBilan } from "@/domains/proofs/realization-bilan";
import { realizationDiscoveryItem } from "@/domains/conversation/realization-discovery-tools";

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

  it("selects a production by repository, commit and path, and refuses a rejected sibling", () => {
    const sha = "a".repeat(40);
    const other = "b".repeat(40);
    const ready = resolveProductionReadTarget(
      [
        {
          path: "docs/note.md",
          repository: "mcleland147/sfia-workspace",
          commitSha: sha,
          availability: "accessible",
        },
        {
          path: "docs/note.md",
          repository: "other/repository",
          commitSha: other,
          availability: "rejected",
          reason: "MANDATE_REPOSITORY_MISMATCH",
        },
      ],
      "docs/note.md",
    );
    expect(ready).toEqual({
      kind: "ready",
      repository: "mcleland147/sfia-workspace",
      commitSha: sha,
      path: "docs/note.md",
    });
    expect(
      resolveProductionReadTarget(
        [
          {
            path: "docs/note.md",
            repository: "mcleland147/sfia-workspace",
            commitSha: sha,
            availability: "accessible",
          },
          {
            path: "docs/note.md",
            repository: "mcleland147/sfia-workspace",
            commitSha: other,
            availability: "accessible",
          },
        ],
        "docs/note.md",
      ).kind,
    ).toBe("ambiguous");
    expect(
      resolveProductionReadTarget(
        [
          {
            path: "docs/note.md",
            repository: "mcleland147/sfia-workspace",
            commitSha: sha,
            availability: "rejected",
            reason: "REPOSITORY_NOT_AUTHORIZED",
          },
        ],
        "docs/note.md",
      ),
    ).toEqual({ kind: "refused", reason: "REPOSITORY_NOT_AUTHORIZED" });
    expect(
      resolveProductionReadTarget(
        [
          {
            path: "docs/missing-sha.md",
            repository: "mcleland147/sfia-workspace",
            commitSha: null,
            availability: "rejected",
            reason: "COMMIT_SHA_INCOMPLETE",
          },
        ],
        "docs/missing-sha.md",
      ),
    ).toEqual({ kind: "refused", reason: "COMMIT_SHA_INCOMPLETE" });
  });

  it("keeps a rejected declaration visible when another piece shares the path", () => {
    const item = realizationDiscoveryItem({
      attemptId: "efx_identity",
      status: "COMPLETED",
      fingerprint: "fp",
      correlationKey: "ck",
      decisionId: null,
      refused: false,
      plan: {
        kind: "CURSOR_EXECUTION",
        contractId: "tctr_1",
        contractKey: "k",
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
        instructionFingerprint: "d".repeat(64),
        workspaceCwd: "/tmp/none",
        effectProviderMode: "SCRIPTED",
        mcpRequired: [],
      },
      live: {
        tripleRestitution: {
          productionRefs: [
            {
              path: "docs/note.md",
              repository: "mcleland147/sfia-workspace",
              commitSha: "a".repeat(40),
              availability: "accessible",
            },
            {
              path: "docs/note.md",
              repository: "other/repository",
              commitSha: "b".repeat(40),
              availability: "rejected",
              reason: "MANDATE_REPOSITORY_MISMATCH",
            },
          ],
        },
      },
      createdAt: "2026-12-23T00:00:00.000Z",
      updatedAt: "2026-12-23T00:00:00.000Z",
    } as never);
    expect(item.productionPaths).toEqual(["docs/note.md"]);
    expect(item.declaredUnverified).toEqual([
      { path: "docs/note.md", reason: "MANDATE_REPOSITORY_MISMATCH" },
    ]);
    expect(item.productionIdentities?.some((ref) => ref.consultable)).toBe(true);
    expect(item.productionIdentities?.some((ref) => ref.reason === "MANDATE_REPOSITORY_MISMATCH")).toBe(true);
  });

  it("refuses a manifestly invalid canonical bilan", () => {
    expect(parseBilan("nora-realization-bilan/v1\n{")).toBeNull();
    expect(parseBilan("nora-realization-bilan/v1\n{\"kind\":\"other\"}")).toBeNull();
    expect(parseBilan("analyse libre")).toBeNull();
  });
});
