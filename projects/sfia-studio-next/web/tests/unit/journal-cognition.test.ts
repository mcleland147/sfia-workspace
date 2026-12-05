import { describe, expect, it } from "vitest";
import {
  assertHonestSynthesisInput,
  scoreLexicalOverlap,
  tokenizeIntent,
} from "@/domains/knowledge/journal-cognition";
import { foldRelationEvents } from "@/domains/knowledge/knowledge-relations";

describe("journal-cognition (J-C04 / J-C06 deterministic)", () => {
  it("tokenizes intent and scores open-point overlap", () => {
    const tokens = tokenizeIntent("Quelle preuve pour la connexion GitHub du dépôt?");
    expect(tokens).toContain("preuve");
    expect(tokens).toContain("connexion");
    expect(tokens).toContain("github");
    const score = scoreLexicalOverlap(
      tokens,
      "Quelle preuve pour la connexion GitHub reste ouverte depuis le sas.",
    );
    expect(score).toBeGreaterThan(0.3);
  });

  it("does not treat shared wording as an admitted contradiction", () => {
    expect(foldRelationEvents([]).size).toBe(0);
    const open = foldRelationEvents([
      {
        eventType: "KNOWLEDGE_RELATION_ASSERTED",
        createdAt: new Date("2026-12-05T06:08:00Z"),
        payloadJson: JSON.stringify({
          v: 1,
          relationId: "krel:a1:a2",
          kind: "MATERIAL_CONTRADICTION",
          disposition: "OPEN",
          leftAcquisId: "a1",
          rightAcquisId: "a2",
          subjectId: "s1",
          projectId: "p1",
          reason: "Les deux règles ne peuvent pas s'appliquer ensemble.",
          scope: "même circuit",
          provenanceJson: "{}",
          operationId: "op-1",
          generationId: "g1",
          resolutionProof: null,
        }),
      },
    ]);
    expect(open.size).toBe(1);
    expect(open.get("krel:a1:a2")?.disposition).toBe("OPEN");
  });

  it("keeps an admitted contradiction when a later event is absent or malformed", () => {
    const asserted = {
      eventType: "KNOWLEDGE_RELATION_ASSERTED",
      createdAt: new Date("2026-12-05T06:08:00Z"),
      payloadJson: JSON.stringify({
        v: 1,
        relationId: "krel:a1:a2",
        kind: "MATERIAL_CONTRADICTION",
        disposition: "OPEN",
        leftAcquisId: "a1",
        rightAcquisId: "a2",
        subjectId: "s1",
        projectId: "p1",
        reason: "Incompatibilité matérielle sur la même règle.",
        scope: null,
        provenanceJson: "{}",
        operationId: "op-1",
        generationId: "g1",
        resolutionProof: null,
      }),
    };
    const kept = foldRelationEvents([
      asserted,
      {
        eventType: "RENAMED",
        createdAt: new Date("2026-12-05T06:09:00Z"),
        payloadJson: "{}",
      },
      {
        eventType: "KNOWLEDGE_RELATION_RESOLVED",
        createdAt: new Date("2026-12-05T06:10:00Z"),
        payloadJson: "{\"v\":1}",
      },
    ]);
    expect(kept.get("krel:a1:a2")?.disposition).toBe("OPEN");
    const resolved = foldRelationEvents([
      asserted,
      {
        eventType: "KNOWLEDGE_RELATION_RESOLVED",
        createdAt: new Date("2026-12-05T07:00:00Z"),
        payloadJson: JSON.stringify({
          v: 1,
          relationId: "krel:a1:a2",
          kind: "MATERIAL_CONTRADICTION",
          disposition: "RESOLVED",
          leftAcquisId: "a1",
          rightAcquisId: "a2",
          subjectId: "s1",
          projectId: "p1",
          reason: "Incompatibilité matérielle sur la même règle.",
          scope: null,
          provenanceJson: "{}",
          operationId: "op-2",
          generationId: "g2",
          resolutionProof: "Le message du Pilote tranche la règle.",
        }),
      },
    ]);
    expect(resolved.get("krel:a1:a2")?.disposition).toBe("RESOLVED");
  });

  it("refuses synthesis that claims established over unresolved contradiction", () => {
    const bad = assertHonestSynthesisInput({
      summaryMarkdown: "Il est établi que la connexion GitHub fonctionne.",
      contradictions: [
        {
          leftAcquisId: "a1",
          rightAcquisId: "a2",
          subjectId: "s1",
          status: "UNRESOLVED",
          leftStatement: "ok",
          rightStatement: "pas ok",
          reason: "test",
        },
      ],
      sources: [{ sourceKind: "message", currentness: "HISTORICAL", detail: "x" }],
    });
    expect(bad.ok).toBe(false);

    const visibleBesideSynthesis = assertHonestSynthesisInput({
      summaryMarkdown: "La situation est claire pour la suite.",
      contradictions: [
        {
          leftAcquisId: "a1",
          rightAcquisId: "a2",
          subjectId: "s1",
          status: "UNRESOLVED",
          leftStatement: "ok",
          rightStatement: "pas ok",
          reason: "test",
        },
      ],
      sources: [],
    });
    expect(visibleBesideSynthesis.ok).toBe(true);

    const ok = assertHonestSynthesisInput({
      summaryMarkdown:
        "Contradiction ouverte sur la connexion GitHub — à clarifier avant toute affirmation.",
      contradictions: [
        {
          leftAcquisId: "a1",
          rightAcquisId: "a2",
          subjectId: "s1",
          status: "UNRESOLVED",
          leftStatement: "ok",
          rightStatement: "pas ok",
          reason: "test",
        },
      ],
      sources: [{ sourceKind: "git", currentness: "CANDIDATE", detail: "branch feature" }],
    });
    expect(ok.ok).toBe(true);
  });

  it("refuses established claim over candidate git source", () => {
    const r = assertHonestSynthesisInput({
      summaryMarkdown: "C'est confirmé sur la branche candidate.",
      contradictions: [],
      sources: [
        {
          sourceKind: "git",
          gitRef: "feature/x",
          gitSha: "abc",
          currentness: "CANDIDATE",
          detail: "candidate≠main",
        },
      ],
    });
    expect(r.ok).toBe(false);
  });

  it("does not treat a business confirmation verb as an epistemic overclaim", () => {
    const r = assertHonestSynthesisInput({
      summaryMarkdown:
        "Le référent destinataire confirme la réception. Les RH transmettent le fichier le lundi et le jeudi.",
      contradictions: [],
      sources: [
        {
          sourceKind: "message",
          currentness: "HISTORICAL",
          epistemic: "hypothesized",
          detail: "message du Pilote",
        },
      ],
    });
    expect(r.ok).toBe(true);
  });

  it("E06-03 — declared main+SHA without remote verify is UNVERIFIED not CURRENT", async () => {
    const { qualifyProvenanceSource } = await import("@/domains/knowledge/journal-cognition");
    const q = await qualifyProvenanceSource("pilot-test", {
      sourceKind: "pilot",
      gitRepo: "org/repo",
      gitRef: "main",
      gitSha: "deadbeef",
    });
    expect(q.currentness).toBe("UNVERIFIED");
    expect(q.currentness).not.toBe("CURRENT");
  });

  it("E06-03 — non-main ref stays CANDIDATE", async () => {
    const { qualifyProvenanceSource } = await import("@/domains/knowledge/journal-cognition");
    const q = await qualifyProvenanceSource("pilot-test", {
      sourceKind: "pilot",
      gitRepo: "org/repo",
      gitRef: "feature/journal",
      gitSha: "abc123",
    });
    expect(q.currentness).toBe("CANDIDATE");
  });
});
