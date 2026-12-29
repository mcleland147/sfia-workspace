import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  acceptConversationalOutput,
  NoraTurnQualificationLiveOutputSchema,
  prepareLiveStructuredOutput,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
} from "@/domains/conversation/semantic-qualification";
import { bindLiveStructuredOutputGuard } from "@/domains/conversation/nora-adapter";
import {
  draftProjectionFromQualification,
  mergeNoraDraftWithPrior,
} from "@/domains/preparation/projection";
import { interruptionActivityNotice } from "@/domains/conversation/turn-projection";
import { projectActivityPresentation } from "@/domains/conversation/activity-labels";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import { readStampedActivityClock, stampTurnProjectionClock } from "@/domains/conversation/activity-projection";
import { continueAfterTechnicalBoundary } from "@/domains/conversation/run-nora-cognitive-turn";

const openOrResumeCognitiveWork = vi.fn();
const getCognitiveWork = vi.fn();
const heartbeatCognitiveWork = vi.fn();
const checkpointCognitiveWork = vi.fn();
const releaseCognitiveWorkLease = vi.fn();

vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/conversation/cognitive-work")>();
  return {
    ...actual,
    openOrResumeCognitiveWork: (...args: unknown[]) => openOrResumeCognitiveWork(...args),
    getCognitiveWork: (...args: unknown[]) => getCognitiveWork(...args),
    heartbeatCognitiveWork: (...args: unknown[]) => heartbeatCognitiveWork(...args),
    checkpointCognitiveWork: (...args: unknown[]) => checkpointCognitiveWork(...args),
    releaseCognitiveWorkLease: (...args: unknown[]) => releaseCognitiveWorkLease(...args),
  };
});

const root = process.cwd();

function readSrc(rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

function qualified(reply: string) {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED" as const,
    goal: "mission",
    desiredOutcome: "result",
    intents: [],
    workDisposition: "COMPLETE" as const,
    investigationSufficiency: "SUFFICIENT" as const,
    replyDraft: reply,
  };
}

describe("ORION-001 structured qualification reliability", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    let revision = 1;
    const baseWork = {
      id: "cgw_orion",
      ownerPilotId: "pilot",
      preparationId: "prep",
      projectId: null as string | null,
      conversationId: null as string | null,
      status: "RUNNING" as const,
      revision: 1,
      ownerToken: "tok",
      leaseUntil: new Date(Date.now() + 60_000),
      objective: "mission",
      expectedOutcome: "result",
      state: createEmptyInvestigation("mission"),
      resources: { segmentCalls: 0 },
      production: { kind: "NONE" as const, status: "IDLE" as const, parts: [] },
      interruptCause: null as string | null,
    };
    getCognitiveWork.mockResolvedValue({
      ...baseWork,
      status: "OPEN",
      interruptCause: null,
    });
    openOrResumeCognitiveWork.mockImplementation(async () => ({
      work: { ...baseWork, revision, interruptCause: null },
      resumed: false,
      ownerToken: "tok",
    }));
    heartbeatCognitiveWork.mockResolvedValue(true);
    checkpointCognitiveWork.mockImplementation(async (input: {
      expectedRevision: number;
      state: unknown;
      resources: unknown;
      production: unknown;
      status?: string;
    }) => {
      revision = input.expectedRevision + 1;
      return {
        ...baseWork,
        revision,
        status: input.status ?? "RUNNING",
        state: input.state,
        resources: input.resources,
        production: input.production,
      };
    });
    releaseCognitiveWorkLease.mockResolvedValue(undefined);
  });

  it("accepts a valid string replyDraft", () => {
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: "Le budget retenu est 220 000 EUR.",
      intents: [],
    });
    expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
  });

  it("recovers an already-admitted single-field replyDraft before LIVE schema validation", () => {
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: { markdown: "Répartition confirmée : 40 000 € pour le pilote." },
      intents: [],
    });
    expect((prepared.value as { replyDraft?: string }).replyDraft).toContain("40 000");
    expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
  });

  it("keeps a non-string non-recoverable replyDraft inadmissible", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: 12,
      intents: [],
    });
    expect(accepted.ok).toBe(false);
    if (accepted.ok) return;
    expect(accepted.reason).toBe("REPLY_NON_STRING");
  });

  it("still recovers a single-field replyDraft at the SDK guard", () => {
    const agent = {
      processFinalOutput(_output: string): unknown {
        throw new Error("Invalid output type");
      },
    };
    bindLiveStructuredOutputGuard(agent);
    const value = agent.processFinalOutput(
      JSON.stringify({
        schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
        status: "QUALIFIED",
        replyDraft: { text: "Le processus de retour arrière reste à confirmer." },
        intents: [],
      }),
    ) as { replyDraft?: string };
    expect(value.replyDraft).toContain("retour arrière");
  });

  it("runs one bounded reevaluation after a recoverable technical boundary", async () => {
    const { runCognitiveConductor } = await import(
      "@/domains/conversation/cognitive-conductor"
    );
    const intents: string[] = [];
    const investigation = {
      ...createEmptyInvestigation("mission"),
      intentSummary: "mission",
      sources: [{ kind: "D4" as const, ref: "note", coverage: "CONSULTED" as const }],
    };
    expect(continueAfterTechnicalBoundary(investigation, null)).toBe("reevaluate");
    const result = await runCognitiveConductor({
      pilotId: "pilot",
      preparationId: "prep",
      objective: "mission",
      maxSegmentsThisInvocation: 3,
      runSegment: async ({ segmentIndex, segmentIntent }) => {
        intents.push(segmentIntent ?? "continue");
        if (segmentIndex === 0) {
          return {
            replyText: "",
            qualification: null,
            investigation,
            continueWork: false,
            technicalBoundary: true,
            boundaryAction: "reevaluate",
            resourcesDelta: {},
          };
        }
        return {
          replyText: "Le budget révisé est 220 000 EUR.",
          qualification: qualified("Le budget révisé est 220 000 EUR.") as never,
          investigation: {
            ...investigation,
            sufficiency: "SUFFICIENT",
            desiredOutcome: "result",
          },
          continueWork: false,
          resourcesDelta: {},
        };
      },
    });
    expect(intents).toEqual(["continue", "reevaluate"]);
    expect(result.segmentsRun).toBe(2);
    expect(result.replyText).toContain("220 000");
    expect(result.qualification?.replyDraft).toContain("220 000");
  });

  it("does not open a second reevaluation or replay a completed segment", async () => {
    const { runCognitiveConductor } = await import(
      "@/domains/conversation/cognitive-conductor"
    );
    let calls = 0;
    const investigation = {
      ...createEmptyInvestigation("mission"),
      intentSummary: "mission",
      sources: [{ kind: "D4" as const, ref: "note", coverage: "CONSULTED" as const }],
    };
    const result = await runCognitiveConductor({
      pilotId: "pilot",
      preparationId: "prep",
      objective: "mission",
      maxSegmentsThisInvocation: 3,
      runSegment: async () => {
        calls += 1;
        return {
          replyText: "",
          qualification: null,
          investigation,
          continueWork: false,
          technicalBoundary: true,
          boundaryAction: "reevaluate",
          resourcesDelta: {},
        };
      },
    });
    expect(calls).toBe(2);
    expect(result.segmentsRun).toBe(2);
    expect(result.qualification).toBeNull();
  });

  it("reevaluates a new Pilot turn even when the resumed work was previously sufficient", async () => {
    const { runCognitiveConductor } = await import(
      "@/domains/conversation/cognitive-conductor"
    );
    const sufficient = {
      ...createEmptyInvestigation("critères"),
      intentSummary: "critères",
      sufficiency: "SUFFICIENT" as const,
      sources: [{ kind: "D4" as const, ref: "note", coverage: "CONSULTED" as const }],
    };
    getCognitiveWork.mockResolvedValue({
      id: "cgw_orion",
      ownerPilotId: "pilot",
      preparationId: "prep",
      projectId: null,
      conversationId: null,
      status: "OPEN",
      revision: 12,
      ownerToken: "tok",
      leaseUntil: new Date(Date.now() + 60_000),
      objective: "critères",
      expectedOutcome: "result",
      state: sufficient,
      resources: { segmentCalls: 1 },
      production: { kind: "REPLY", status: "COMPLETE", parts: [] },
      interruptCause: "CONTINUE",
    });
    openOrResumeCognitiveWork.mockImplementation(async () => ({
      work: {
        id: "cgw_orion",
        ownerPilotId: "pilot",
        preparationId: "prep",
        projectId: null,
        conversationId: null,
        status: "RUNNING",
        revision: 13,
        ownerToken: "tok",
        leaseUntil: new Date(Date.now() + 60_000),
        objective: "critères",
        expectedOutcome: "result",
        state: sufficient,
        resources: { segmentCalls: 1 },
        production: { kind: "REPLY", status: "COMPLETE", parts: [] },
        interruptCause: "CONTINUE",
      },
      resumed: true,
      ownerToken: "tok",
    }));
    const seen: string[] = [];
    const result = await runCognitiveConductor({
      pilotId: "pilot",
      preparationId: "prep",
      workId: "cgw_orion",
      objective: "Nous retenons le processus de retour arrière suivant.",
      turnCommandId: "tcmd_new",
      maxSegmentsThisInvocation: 3,
      runSegment: async ({ work, segmentIntent }) => {
        seen.push(`${work.state.sufficiency}:${segmentIntent ?? "continue"}`);
        if (segmentIntent !== "reevaluate") {
          return {
            replyText: "",
            qualification: null,
            investigation: { ...work.state, sufficiency: "UNKNOWN" },
            continueWork: false,
            technicalBoundary: true,
            boundaryAction: continueAfterTechnicalBoundary(
              { ...work.state, sufficiency: "UNKNOWN" },
              null,
            ),
            resourcesDelta: {},
          };
        }
        return {
          replyText: "Le processus de retour arrière est retenu.",
          qualification: qualified("Le processus de retour arrière est retenu."),
          investigation: {
            ...work.state,
            sufficiency: "SUFFICIENT",
          },
          continueWork: false,
          resourcesDelta: {},
        };
      },
    });
    expect(seen[0]).toBe("UNKNOWN:continue");
    expect(seen).toContain("UNKNOWN:reevaluate");
    expect(result.replyText).toContain("retour arrière");
  });

  it("stops on a definitive technical boundary without another provider segment", async () => {
    const { runCognitiveConductor } = await import(
      "@/domains/conversation/cognitive-conductor"
    );
    let calls = 0;
    const result = await runCognitiveConductor({
      pilotId: "pilot",
      preparationId: "prep",
      objective: "mission",
      maxSegmentsThisInvocation: 3,
      runSegment: async () => {
        calls += 1;
        return {
          replyText: "",
          qualification: null,
          investigation: createEmptyInvestigation("mission"),
          continueWork: false,
          technicalBoundary: true,
          boundaryAction: "stop",
          resourcesDelta: {},
        };
      },
    });
    expect(calls).toBe(1);
    expect(result.segmentsRun).toBe(1);
  });
});

describe("ORION-002 interruption notice", () => {
  it("keeps one pilot-facing interruption without structured-qualification jargon", () => {
    const notice = interruptionActivityNotice("TECHNICAL_SEGMENT_BOUNDARY", false);
    expect(notice).toMatch(/n'a pas pu être achevée/);
    expect(notice).not.toMatch(/qualification structurée/);
    const conversation = readSrc("src/components/figma/PreparationConversation.tsx");
    const travail = readSrc("src/components/figma/NoraConversation.tsx");
    const sas = readSrc("src/app/preparations/[preparationId]/page.tsx");
    expect(conversation).toMatch(/nora-activity-error/);
    expect(travail).toMatch(/nora-activity-error/);
    expect(sas).not.toMatch(/Réponse partielle — reprise possible/);
    expect(sas).not.toMatch(/Réponse non aboutie/);
  });
});

describe("ORION-005 SAS name confirmation", () => {
  it("marks a Nora-qualified Pilot confirmation as expressed", () => {
    const draft = draftProjectionFromQualification({
      preparationId: "prep_test",
      turnKey: "turn-confirm",
      qualificationStatus: "QUALIFIED",
      goal: "confirmer le nom",
      proposedProjectName: "Orion",
      proposedProjectNameConfirmed: true,
    });
    expect(draft?.name?.status).toBe("PILOT_EXPRESSED");
    expect(draft?.name?.value).toBe("Orion");
  });

  it("confirms the current name when the Pilot does not repeat it", () => {
    const prior = mergeNoraDraftWithPrior(null, draftProjectionFromQualification({
      preparationId: "prep_test",
      turnKey: "turn-propose",
      qualificationStatus: "QUALIFIED",
      goal: "proposer un nom",
      proposedProjectName: "Orion",
    })!);
    const confirmed = draftProjectionFromQualification({
      preparationId: "prep_test",
      turnKey: "turn-confirm-implicit",
      qualificationStatus: "QUALIFIED",
      goal: "oui, ce nom convient",
      proposedProjectName: prior.name?.value ?? null,
      proposedProjectNameConfirmed: true,
    });
    const merged = mergeNoraDraftWithPrior(
      { ...prior, revision: 1, observedAt: "2026-12-28T00:00:00.000Z" },
      confirmed!,
    );
    expect(merged.name?.status).toBe("PILOT_EXPRESSED");
    expect(merged.name?.value).toBe("Orion");
  });

  it("keeps an unconfirmed name as a Nora proposal", () => {
    const draft = draftProjectionFromQualification({
      preparationId: "prep_test",
      turnKey: "turn-propose",
      qualificationStatus: "QUALIFIED",
      goal: "proposer un nom",
      proposedProjectName: "Orion",
    });
    expect(draft?.name?.status).toBe("NORA_PROPOSED");
  });
});

describe("ORION-006 composer send contract", () => {
  it("uses the controlled SAS draft and keeps the pending snapshot until ACK", () => {
    const src = readSrc("src/app/preparations/[preparationId]/page.tsx");
    const composer = readSrc("src/components/figma/NoraSharedComposer.tsx");
    expect(src).toMatch(/payload stays until ACK/);
    expect(src).not.toMatch(/querySelectorAll<HTMLTextAreaElement>/);
    expect(src).toMatch(/setDraft\(\(current\) => \(current\.trim\(\) === text \? "" : current\)\)/);
    expect(src).toMatch(/submittedUploadSnapshot/);
    const layout = readSrc("src/app/layout.tsx");
    expect(layout).toMatch(/Chargement de Studio/);
    expect(layout).not.toMatch(/<main className="flex-1 p-4 md:p-8">\{children\}<\/main>/);
    expect(composer).toMatch(/pending snapshot stays until ACK/);
    expect(composer).not.toMatch(/persistComposerUploads\(scopeKey, \[\]\)/);
  });

  it("uses the controlled Travail draft without a DOM fallback", () => {
    const src = readSrc("src/app/projects/[projectId]/page.tsx");
    expect(src).toMatch(/setDraft\(\(current\) => \(current\.trim\(\) === text \? "" : current\)\)/);
    expect(src).toMatch(/current\.trim\(\) \? current : text/);
    expect(src).not.toMatch(/querySelectorAll<HTMLTextAreaElement>/);
  });
});

describe("ORION-007 canonical turn duration", () => {
  it("prefers the stamped terminal clock over a later updatedAt", () => {
    const stamped = stampTurnProjectionClock(
      JSON.stringify({ turnProjection: { schemaVersion: "e05-turn-projection-v1" } }),
      "2026-12-28T16:08:07.000Z",
      "2026-12-28T16:08:31.000Z",
    );
    expect(readStampedActivityClock(stamped).closedAt).toBe("2026-12-28T16:08:31.000Z");
    const src = readSrc("src/domains/conversation/activity-projection.ts");
    expect(src).toMatch(/stamped\.closedAt \?\? turn\.updatedAt/);
  });
});

describe("ORION-008 provenance labels", () => {
  it("does not invert related-message authors", () => {
    const src = readSrc("src/domains/knowledge/journal.ts");
    expect(src).not.toMatch(/nora_analysis" \? "pilot_fact" : "nora_analysis"/);
    const cognition = readSrc("src/domains/knowledge/journal-cognition.ts");
    expect(cognition).toMatch(/row\.role === "assistant"/);
    expect(cognition).toMatch(/\? "nora_analysis"/);
  });
});

describe("ORION-009 capitalization activity", () => {
  it("keeps distinct owner-effect kinds from structured proposalKind", () => {
    const presentation = projectActivityPresentation({
      active: false,
      events: [
        {
          sequence: 1,
          phase: "d4.capitalisation",
          nature: "COMPLETED",
          status: "COMPLETED",
          summary: "Capitalisation D4 exécutée",
          detail: {},
        },
        {
          sequence: 2,
          phase: "nora.effect.knowledge",
          nature: "COMPLETED",
          status: "COMPLETED",
          summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
          detail: {
            ownerRef: "acq_55e47bf0-b69e-440e-a276-0551da7b5d0e",
            subjectTitle: "Déploiement et contraintes opérationnelles",
            proposalKind: "ACQUIS",
          },
        },
        {
          sequence: 3,
          phase: "nora.effect.knowledge",
          nature: "COMPLETED",
          status: "COMPLETED",
          summary: "La mise à jour du sujet a bien été enregistrée dans le Journal.",
          detail: {
            ownerRef: "subj_034c8672-de1a-46d0-836e-0b6a8d15187a",
            subjectTitle: "Déploiement et contraintes opérationnelles",
            proposalKind: "SUBJECT",
          },
        },
        {
          sequence: 4,
          phase: "nora.effect.knowledge",
          nature: "COMPLETED",
          status: "COMPLETED",
          summary: "La question ouverte a bien été enregistrée dans le Journal.",
          detail: {
            ownerRef: "opn_034c8672-de1a-46d0-836e-0b6a8d15187b",
            subjectTitle: "Déploiement et contraintes opérationnelles",
            proposalKind: "OPEN_POINT",
          },
        },
      ],
      startedAt: "2026-12-28T18:11:00.586Z",
    });
    const details = presentation.steps.flatMap((step) => step.details.map((detail) => detail.title));
    expect(details).toContain("Acquis — Déploiement et contraintes opérationnelles");
    expect(details).toContain("Sujet — Déploiement et contraintes opérationnelles");
    expect(details).toContain("Point ouvert — Déploiement et contraintes opérationnelles");
    expect(new Set(details).size).toBe(details.length);
  });
});

describe("ORION-011 journal presentation", () => {
  it("keeps full open-point text accessible and removes D6 jargon from decision copy", () => {
    const src = readSrc("src/components/figma/ProjectJournal.tsx");
    expect(src).toMatch(/\{o\.statement\}/);
    expect(src).not.toMatch(/ne modifie pas l’acte D6/);
    expect(src).toMatch(/ne modifie pas la décision/);
    expect(src).toMatch(/journal-acquis-fold-full/);
  });
});

describe("ORION-012 PDF continuous reading", () => {
  it("renders a nearby page window and keeps navigation commands", () => {
    const src = readSrc("src/components/documents/PdfViewer.tsx");
    expect(src).toMatch(/pdf-viewer-pages/);
    expect(src).toMatch(/frame\.scrollTop/);
    expect(src).toMatch(/Page précédente/);
    expect(src).toMatch(/pdf-page-indicator/);
    expect(src).toMatch(/Math\.abs\(index - page\) <= 2/);
    expect(src).toMatch(/pageSizeRef/);
  });
});
