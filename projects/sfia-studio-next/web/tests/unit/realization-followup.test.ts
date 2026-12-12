import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { followupCollects, mandateRestrictionGroups, mandateRestrictionLine, mandateRestrictionsFromContract, observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
import { referenceRestitutions, referenceSource } from "@/components/figma/visual-reference-fixtures";
import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";

const base = {
  status: "DISPATCHED",
  mode: "LIVE",
  sdkAvailability: "not_received",
  handoffAvailability: "not_received",
  productionsAvailability: "not_observed",
};

describe("realization follow-up projection", () => {
  it("keeps the nine supervision states and their applicable actions", () => {
    const cases: Array<{ kind: string; action: string | null; input: Parameters<typeof projectRealizationFollowup>[0] }> = [
      { kind: "launch", action: "stop", input: { ...base, sendRequestedAt: "t" } },
      { kind: "running", action: "stop", input: { ...base, runId: "run-1" } },
      { kind: "blocked", action: "stop", input: { ...base, runId: "run-1", observations: [{ kind: "blockage", summary: "blocage constaté" }] } },
      { kind: "stop_requested", action: null, input: { ...base, runId: "run-1", stopRequestedAt: "t" } },
      { kind: "confirm", action: "reconcile", input: { ...base, status: "AMBIGUOUS", observationState: "unavailable" } },
      { kind: "finished_available", action: "report", input: { ...base, status: "COMPLETED", terminalStatus: "finished", sdkAvailability: "received", handoffAvailability: "accessible", productionsAvailability: "publication_observed", currentAccessAuthorized: true } },
      { kind: "finished_partial", action: "refresh", input: { ...base, status: "COMPLETED", terminalStatus: "finished", sdkAvailability: "received" } },
      { kind: "stopped", action: "refresh", input: { ...base, stopObservedAt: "t2", terminalStatus: "cancelled" } },
      { kind: "failed", action: "refresh", input: { ...base, status: "FAILED", terminalStatus: "error" } },
    ];
    for (const item of cases) {
      const view = projectRealizationFollowup(item.input);
      expect(view.kind).toBe(item.kind);
      expect(view.action).toBe(item.action);
    }
    expect(projectRealizationFollowup(cases[3].input).headline).toBe("Arrêt demandé");
    expect(projectRealizationFollowup(cases[5].input).description).toContain("conformité reste à qualifier");
  });

  it("keeps transmission distinct from observed handling", () => {
    expect(projectRealizationFollowup({ ...base, sendRequestedAt: "2026-11-30T17:00:00Z" }).kind).toBe("launch");
    expect(projectRealizationFollowup({ ...base, runId: "run-1", ackReceivedAt: "2026-11-30T17:01:00Z" }).kind).toBe("running");
    const slow = projectRealizationFollowup({
      ...base,
      status: "DISPATCHED",
      runId: "run-1",
      observationState: "unavailable",
    });
    expect(slow.kind).toBe("running");
    expect(slow.action).toBe("stop");
    expect(slow.reminder).toMatch(/momentanément indisponible/);
  });

  it("projects stop, confirmation, blockage, failure and the two finished forms", () => {
    expect(projectRealizationFollowup({ ...base, runId: "run-1", stopRequestedAt: "t" }).kind).toBe("stop_requested");
    expect(projectRealizationFollowup({ ...base, status: "AMBIGUOUS", observationState: "unavailable" }).kind).toBe("confirm");
    expect(projectRealizationFollowup({
      ...base,
      runId: "run-1",
      observations: [{ kind: "blockage", summary: "Blocage déclaré par la qualification : publication" }],
    }).kind).toBe("blocked");
    expect(projectRealizationFollowup({
      ...base,
      runId: "run-1",
      observations: [
        { kind: "blockage", summary: "Blocage déclaré par la qualification : publication" },
        { kind: "activity", summary: "Le run est toujours en cours." },
      ],
    }).kind).toBe("running");
    expect(projectRealizationFollowup({ ...base, status: "PREPARED" }).action).toBeNull();
    expect(projectRealizationFollowup({ ...base, status: "FAILED", terminalStatus: "error" }).kind).toBe("failed");
    expect(projectRealizationFollowup({
      ...base,
      status: "COMPLETED",
      terminalStatus: "finished",
      sdkAvailability: "received",
      handoffAvailability: "accessible",
      productionsAvailability: "publication_observed",
      interpretation: "variante normalisée",
    }).kind).toBe("finished_available");
    expect(projectRealizationFollowup({
      ...base,
      status: "COMPLETED",
      terminalStatus: "finished",
      sdkAvailability: "received",
      handoffAvailability: "not_received",
      productionsAvailability: "publication_observed",
    }).kind).toBe("finished_partial");
    const readOnly = projectRealizationFollowup({
      ...base,
      status: "COMPLETED",
      terminalStatus: "finished",
      sdkAvailability: "format_incomplete",
      handoffAvailability: "not_received",
      productionsAvailability: "not_observed",
      handoffExpectation: "not_planned",
      productionsExpectation: "not_planned",
    });
    expect(readOnly.description).not.toMatch(/trois/);
    expect(readOnly.description).toMatch(/non prévu/i);
    expect(readOnly.kind).toBe("finished_available");
    const unknown = projectRealizationFollowup({
      ...base,
      status: "COMPLETED",
      terminalStatus: "finished",
      sdkAvailability: "received",
      handoffAvailability: "not_received",
      productionsAvailability: "not_observed",
      handoffExpectation: "unknown",
      productionsExpectation: "not_planned",
    });
    expect(unknown.kind).toBe("finished_partial");
    expect(unknown.reminder).toMatch(/attente n'est pas établie/i);
    expect(projectRealizationFollowup({
      ...base,
      terminalStatus: "cancelled",
      stopRequestedAt: "t",
      stopObservedAt: "t2",
    }).kind).toBe("stopped");
    expect(projectRealizationFollowup({ ...base, status: "AMBIGUOUS", preEffectResume: true }).kind).toBe("pre_effect");
  });

  it("does not invent a duration", () => {
    expect(observedDuration(null, "2026-11-30T17:10:00Z")).toBeNull();
    expect(observedDuration("2026-11-30T17:00:00Z", "2026-11-30T17:05:00Z")).toBe("5 min");
    expect(realizationDuration({ runObservedAt: "2026-11-30T17:00:00Z" })).toBeNull();
    const events = projectFollowupEvents({
      status: "COMPLETED",
      terminalStatus: "finished",
      observations: [{ kind: "failure", summary: "Ancien refus", observedAt: "2026-11-30T16:00:00Z" }],
    });
    expect(events[0]?.summary).toBe("Ancien refus");
    expect(events.at(-1)?.summary.startsWith("Fin du run")).toBe(true);
    expect(mandateRestrictionsFromContract({
      stopConditions: ["Aucune publication au-delà du dépôt autorisé"],
      reversibilityLimits: ["LIVE_SDK"],
    })).toEqual(["Aucune publication au-delà du dépôt autorisé", "LIVE_SDK"]);
    expect(mandateRestrictionLine(mandateRestrictionsFromContract({ stopConditions: ["Aucune publication au-delà du dépôt autorisé"] }))).toBe("Aucune publication au-delà du dépôt autorisé");
    expect(mandateRestrictionLine([])).toBe("Aucune restriction de mandat distincte des diagnostics opérationnels.");
    expect(mandateRestrictionGroups({
      stopConditions: ["Première condition."],
      reversibilityLimits: ["Limite applicable."],
      gitScope: { restitutionFolderRule: "Dossier de restitution imposé." },
    }).map((group) => group.title)).toEqual(["Conditions d'arrêt", "Restrictions Git", "Réversibilité"]);
    expect(followupCollects("running")).toBe(false);
    expect(followupCollects("finished_partial")).toBe(true);
    const led = projectFollowupEvents({
      status: "COMPLETED",
      terminalStatus: "finished",
      observations: [
        { kind: "activity", summary: "Envoi accepté", observedAt: "2026-11-30T17:00:00Z" },
        { kind: "natural_end", summary: "Fin observée. Son instant exact n'est pas établi.", observedAt: "2026-11-30T17:12:00Z" },
      ],
    });
    expect(led[0]?.summary).toBe("Envoi accepté");
    expect(led.at(-1)?.summary.startsWith("Fin observée")).toBe(true);
    expect(realizationDuration({
      runObservedAt: "2026-11-30T17:00:00Z",
      terminalObservedAt: "2026-11-30T17:05:00Z",
      reportReceivedAt: "2026-11-30T17:20:00Z",
    })).toBe("5 min");
    expect(terminalBound({
      status: "COMPLETED",
      terminalStatus: "finished",
      observations: [
        { kind: "failure", summary: "Ancien refus", observedAt: "2026-11-30T17:36:00Z" },
        { kind: "takeover", summary: "Prise en charge", observedAt: "2026-11-30T17:45:00Z" },
      ],
    })).toBeNull();
  });
});

describe("restitution reserves", () => {
  it("treats a Markdown envelope as normalized even when the inner object is native", () => {
    const wrapped = validateSdkReportText(`Synthèse\n\n\`\`\`json\n${JSON.stringify(VALID_SDK_REPORT_EXAMPLE)}\n\`\`\``);
    expect(wrapped.ok).toBe(true);
    if (wrapped.ok) {
      expect(wrapped.conformance).toBe("normalized");
      expect(wrapped.normalizedFields).toContain("envelope");
    }
  });

  it("rejects a duplicated contradictory JSON key and accepts identical fenced copies", () => {
    const duplicated = `{"format":"sfia.cursor.sdk-report","format":"other","version":"v1"}`;
    const rejected = validateSdkReportText(duplicated);
    expect(rejected.ok).toBe(false);
    if (!rejected.ok) expect(rejected.errors).toContain("DUPLICATE_JSON_KEY");
    const body = JSON.stringify(VALID_SDK_REPORT_EXAMPLE);
    const same = validateSdkReportText(`\`\`\`json\n${body}\n\`\`\`\n\`\`\`json\n${body}\n\`\`\``);
    expect(same.ok).toBe(true);
  });

  it("keeps an sdkRunId that merely contains the word absent", () => {
    const markdown = [
      "## Identification",
      "",
      "sdkRunId: run-absent-1",
      "projectId: prj_example",
    ].join("\n");
    expect(readHandoffIdentity(markdown)?.identity.sdkRunId).toBe("run-absent-1");
    const missing = [
      "## Identification",
      "",
      "| sdkRunId | *(non fourni par Studio — absent)* |",
      "| projectId | `prj_example` |",
    ].join("\n");
    expect(readHandoffIdentity(missing)?.identity.sdkRunId).toBeUndefined();
    expect(readHandoffIdentity(missing)?.identity.projectId).toBe("prj_example");
    expect(readHandoffIdentity(missing)?.sdkRunDisposition).toBe("absent_declared");
  });

  it("rejects an escaped duplicate identity and keeps the original octets", () => {
    const escaped = "{\"sdkRunId\":\"run-1\",\"sdkRun\\u0049d\":\"run-2\"}";
    const rejected = validateSdkReportText(escaped);
    expect(rejected.ok).toBe(false);
    if (!rejected.ok) expect(rejected.errors).toContain("DUPLICATE_JSON_KEY");
    const nested = "{\"meta\":{\"attemptId\":\"a\",\"attemptId\":\"b\"}}";
    const nestedRejected = validateSdkReportText(nested);
    expect(nestedRejected.ok).toBe(false);
    if (!nestedRejected.ok) expect(nestedRejected.errors).toContain("DUPLICATE_JSON_KEY");
    const original = `Synthèse\n\n\`\`\`json\n${JSON.stringify(VALID_SDK_REPORT_EXAMPLE)}\n\`\`\``;
    const before = createHash("sha256").update(original, "utf8").digest("hex");
    validateSdkReportText(original);
    expect(createHash("sha256").update(original, "utf8").digest("hex")).toBe(before);
    expect(Buffer.byteLength(original, "utf8")).not.toBe(original.length);
  });
});

describe("reference fixtures follow the simulated state", () => {
  const states = ["12.06a", "12.06b", "12.06c", "12.06d", "12.07c", "12.17", "12.18", "12.19", "12.20"];

  it("gives each state restitutions that match its situation", () => {
    for (const state of states) {
      const source = referenceSource(state);
      const rows = referenceRestitutions(state);
      const view = projectRealizationFollowup(source);
      const consultable = rows.filter((item) => item.consultable).map((item) => item.key);
      if (view.kind === "launch" || view.kind === "running" || view.kind === "blocked" || view.kind === "stop_requested" || view.kind === "confirm") {
        expect(consultable).toEqual([]);
        expect(rows.every((item) => item.currentAccess === "not_collected")).toBe(true);
      }
      if (view.kind === "finished_available") {
        expect(consultable).toEqual(["report", "handoff", "productions"]);
      }
      if (view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed") {
        expect(consultable).toEqual(["report"]);
      }
    }
  });
});
