import { describe, expect, it } from "vitest";
import {
  technicalSaveInterruptCause,
  technicalSaveStatus,
} from "@/domains/conversation/investigation-persistence";
import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";
import { formatInvestigationContinuationContext } from "@/domains/conversation/investigation-continuation";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import {
  NoraTurnQualificationLiveOutputSchema,
  prepareLiveStructuredOutput,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
} from "@/domains/conversation/semantic-qualification";

describe("technical save keeps the cause captured before claim", () => {
  it("drops the cause only when the durable work is complete", () => {
    expect(technicalSaveInterruptCause("COMPLETE", "AWAIT_PILOT")).toBeNull();
    expect(technicalSaveInterruptCause("OPEN", "AWAIT_PILOT")).toBe("AWAIT_PILOT");
    expect(technicalSaveInterruptCause("OPEN", "CONTINUE")).toBe("CONTINUE");
    expect(technicalSaveInterruptCause("OPEN", null)).toBeNull();
    expect(technicalSaveInterruptCause("SUSPENDED", "PROCESS_OR_LEASE_INTERRUPT")).toBe(
      "PROCESS_OR_LEASE_INTERRUPT",
    );
    expect(technicalSaveInterruptCause("FAILED", "BUDGET")).toBe("BUDGET");
    expect(technicalSaveStatus("SUSPENDED")).toBe("SUSPENDED");
    expect(technicalSaveStatus("ABANDONED")).toBe("ABANDONED");
    expect(technicalSaveStatus("COMPLETE")).toBe("COMPLETE");
    expect(technicalSaveStatus("RUNNING")).toBe("OPEN");
  });

  it("treats only an open null or CONTINUE as a lost pilot wait", () => {
    expect(lostPilotWait("OPEN", null)).toBe(true);
    expect(lostPilotWait("OPEN", "CONTINUE")).toBe(true);
    expect(lostPilotWait("OPEN", "AWAIT_PILOT")).toBe(false);
    expect(lostPilotWait("SUSPENDED", null)).toBe(false);
    expect(lostPilotWait("COMPLETE", null)).toBe(false);
    expect(lostPilotWait("RUNNING", null)).toBe(false);
  });

  it("shows the stable question id to the next segment", () => {
    const state = createEmptyInvestigation("préparer");
    state.desiredOutcome = "un contrat";
    state.questions = [
      {
        id: "target-repository",
        text: "Quel dépôt ?",
        status: "OPEN",
        importance: "DETERMINANT",
      },
    ];
    const block = formatInvestigationContinuationContext(state);
    expect(block).toContain("id=target-repository");
    expect(block).toContain("Quel dépôt ?");
  });

  it("drops an optional remaining-work status outside the contract without rejecting the qualification", () => {
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Préparer le contrat",
      replyDraft: "Le périmètre est limité.",
      intents: [],
      remainingWorkItems: [
        { id: "keep", text: "Relire RM-03", status: "OPEN" },
        { id: "drop", text: "Autre", status: "ANSWERED" },
      ],
    });
    expect(prepared.adjusted).toBe(true);
    expect((prepared.value as { remainingWorkItems?: unknown }).remainingWorkItems).toBeUndefined();
    expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
  });

  it("omits an independent reference whose revision is null without rejecting the qualification", () => {
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "Préparer le contrat",
      replyDraft: "Le périmètre est limité.",
      intents: [],
      resourceReferences: [{ kind: "document", label: "Note", revisionId: null }],
    });
    expect((prepared.value as { resourceReferences?: unknown }).resourceReferences).toBeUndefined();
    expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
  });

  it("accepts a complete contract tool call and rejects a fragment", () => {
    const accepted = canonicalContractProduction({
      productionInstruction: "Construire le composant RM-03 dans le répertoire demandé, sans autre effet.",
      acceptanceCriteria: ["Le refus d'échéance est motivé"],
      desiredOutcome: "Un composant autonome",
      realizationOperation: "revise",
    });
    expect(accepted?.realizationOperation).toBe("revise");
    expect(canonicalContractProduction({ productionInstruction: "court" })).toBeNull();
  });
});
