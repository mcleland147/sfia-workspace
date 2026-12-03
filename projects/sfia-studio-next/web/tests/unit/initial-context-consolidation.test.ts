import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  consolidationTrajectorySnippet,
  packPreparationSegments,
  retainAuthorizedSourceIds,
  resolveConsolidationStatus,
  selectPreparationThread,
  TECHNICAL_SEGMENT_CHARS,
} from "@/domains/preparation/initial-context-consolidation";
import { preparationAnnouncement } from "@/lib/project-projection-sync";

describe("initial context consolidation", () => {
  it("keeps a nominal preparation thread complete", () => {
    const selected = selectPreparationThread([
      { id: "m1", role: "user", content: "Trois sites et douze techniciens.", ordinal: 1 },
      { id: "m2", role: "assistant", content: "Je retiens l'organisation multisite.", ordinal: 2 },
      { id: "m3", role: "system", content: "interne", ordinal: 3 },
    ]);
    expect(selected.coverage).toBe("complete");
    expect(selected.omitted).toBe(0);
    expect(selected.text).toContain("Trois sites");
    expect(selected.text).not.toContain("interne");
    expect(selected.anchorMessageId).toBe("m1");
  });

  it("keeps a message beyond 4000 characters, including a fact after that point", () => {
    const marker = "FAIT-APRES-4000";
    const content = `${"a".repeat(4200)}${marker}`;
    const selected = selectPreparationThread([
      { id: "msg_long", role: "user", content, ordinal: 1 },
    ]);
    expect(selected.coverage).toBe("complete");
    expect(selected.omitted).toBe(0);
    expect(selected.text).toContain(marker);
    expect(selected.text).toContain("id=msg_long");
  });

  it("keeps the middle of a thread longer than 24000 characters and a final correction", () => {
    const rows = Array.from({ length: 9 }, (_, index) => ({
      id: `msg_${index}`,
      role: index % 2 === 0 ? "user" : "assistant",
      content: `bloc ${index} ${"détail ".repeat(500)}`,
      ordinal: index + 1,
    }));
    rows[4] = {
      id: "msg_middle",
      role: "user",
      content: `${"contexte ".repeat(400)}FAIT-MILIEU`,
      ordinal: 5,
    };
    rows.push({
      id: "msg_correction",
      role: "user",
      content: "Correction finale: la file commune est abandonnée.",
      ordinal: 10,
    });
    const selected = selectPreparationThread(rows);
    expect(selected.text.length).toBeGreaterThan(24_000);
    expect(selected.coverage).toBe("complete");
    expect(selected.omitted).toBe(0);
    expect(selected.text).toContain("FAIT-MILIEU");
    expect(selected.text).toContain("file commune est abandonnée");
    expect(selected.text).not.toContain("couverture limitée");
  });

  it("segments a long thread by whole messages without dropping one", () => {
    const rows = Array.from({ length: 4 }, (_, index) => ({
      id: `msg_${index}`,
      role: "user" as const,
      content: "x".repeat(Math.floor(TECHNICAL_SEGMENT_CHARS * 0.6)),
      ordinal: index + 1,
    }));
    const segments = packPreparationSegments(rows);
    expect(segments.length).toBeGreaterThan(1);
    expect(segments.flat().map((row) => row.id)).toEqual(rows.map((row) => row.id));
    for (const segment of segments) {
      expect(segment.length).toBeGreaterThan(0);
    }
  });

  it("drops a source id that is outside the authorized thread", () => {
    const allowed = new Set(["msg_old", "msg_late"]);
    expect(retainAuthorizedSourceIds(["msg_old", "msg_foreign", "msg_old"], allowed)).toEqual([
      "msg_old",
    ]);
    expect(retainAuthorizedSourceIds(undefined, allowed)).toEqual([]);
  });

  it("confirms consolidation only after a live durable write on a complete thread", () => {
    expect(
      resolveConsolidationStatus({
        providerMode: "live",
        coverage: "complete",
        proposalCount: 3,
        durableWrites: 2,
      }).status,
    ).toBe("confirmed");
    expect(
      resolveConsolidationStatus({
        providerMode: "live",
        coverage: "complete",
        proposalCount: 2,
        durableWrites: 0,
      }),
    ).toMatchObject({ status: "partial", reason: "NO_DURABLE_WRITES" });
    expect(
      resolveConsolidationStatus({
        providerMode: "substituted",
        coverage: "complete",
        proposalCount: 4,
        durableWrites: 4,
      }).status,
    ).toBe("partial");
    expect(
      resolveConsolidationStatus({
        providerMode: "live",
        coverage: "limited",
        proposalCount: 2,
        durableWrites: 2,
      }).reason,
    ).toBe("COVERAGE_LIMITED");
    expect(
      resolveConsolidationStatus({
        providerMode: "unavailable",
        coverage: "complete",
        proposalCount: 0,
        durableWrites: 0,
      }).status,
    ).toBe("failed");
  });

  it("makes trajectory context depend on a real consolidation brief", () => {
    expect(consolidationTrajectorySnippet("")).toContain("indisponible");
    expect(consolidationTrajectorySnippet("Sujet organisation multisite et volumétrie déjà consolidée.")).toContain(
      "étape 2",
    );
  });

  it("does not announce preparation complete while consolidation is partial", () => {
    const announced = preparationAnnouncement({
      context: "ready",
      qualificationStatus: "PROPOSED",
      dwellComplete: true,
      projectName: "Atelier",
      contextConsolidation: "partial",
    });
    expect(announced.announceComplete).toBe(false);
    expect(announced.title).toContain("partielle");
  });

  it("uses an asymmetric arc for the spinning indicator", () => {
    const svg = readFileSync(resolve(process.cwd(), "public/figma/sas06/focus-halo.svg"), "utf8");
    const css = readFileSync(resolve(process.cwd(), "src/components/figma/tokens.css"), "utf8");
    expect(svg).not.toContain("<circle");
    const match = /d="M([\d.]+) ([\d.]+) A[\d.]+ [\d.]+ 0 1 1 ([\d.]+) ([\d.]+)"/.exec(svg);
    expect(match).not.toBeNull();
    const startX = Number(match?.[1]);
    const startY = Number(match?.[2]);
    const endX = Number(match?.[3]);
    const endY = Number(match?.[4]);
    const gap = Math.hypot(endX - startX, endY - startY);
    expect(gap).toBeGreaterThan(12);

    const center = { x: 17.5, y: 17.5 };
    const radius = 13.3;
    const start = Math.atan2(startY - center.y, startX - center.x);
    const end = Math.atan2(endY - center.y, endX - center.x);
    let sweep = end - start;
    if (sweep < 0) sweep += Math.PI * 2;
    expect(sweep).toBeGreaterThan(Math.PI);
    expect(sweep).toBeLessThan(Math.PI * 2 - 0.4);

    function mask(rotation: number): string {
      const cells: string[] = [];
      for (let y = 0; y < 35; y += 1) {
        for (let x = 0; x < 35; x += 1) {
          const dx = x + 0.5 - center.x;
          const dy = y + 0.5 - center.y;
          const angle = Math.atan2(dy, dx) - rotation;
          let delta = angle - start;
          while (delta < 0) delta += Math.PI * 2;
          while (delta >= Math.PI * 2) delta -= Math.PI * 2;
          const onArc = delta <= sweep && Math.abs(Math.hypot(dx, dy) - radius) <= 1.8;
          cells.push(onArc ? "1" : "0");
        }
      }
      return cells.join("");
    }

    const still = mask(0);
    const turned = mask(Math.PI / 3);
    let different = 0;
    for (let i = 0; i < still.length; i += 1) if (still[i] !== turned[i]) different += 1;
    expect(different).toBeGreaterThan(40);
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain(".fig-sas-progress-ring-spin[data-terminal=\"1\"]");
  });
});
