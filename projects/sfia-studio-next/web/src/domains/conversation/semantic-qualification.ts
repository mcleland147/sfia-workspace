/**
 * Canonical D3 semantic qualification envelope (ML4C SEM / TV-01…TV-05).
 * Validated structure ≠ authority. Owners still gate every effect.
 */
import { z } from "zod";
import {
  humanActRequired,
  operationAlwaysNeedsExplicitGesture,
} from "@/domains/pilotage/human-act-admission";
import {
  PILOTAGE_OPERATIONS,
  type PilotageOperation,
} from "@/domains/pilotage/types";
import type { ThreadTurnKind } from "@/domains/pilotage/thread-recovery";
import {
  parseVisualComposition,
  VISUAL_COMPOSITION_SCHEMA,
  VISUAL_COMPOSITION_SCHEMA_LEGACY,
  VISUAL_COMPOSITION_SCHEMA_PROJECTION,
  VisualCompositionAgentOutputSchema,
} from "./visual-composition";
import {
  deriveReplyDraftFromCanonicalSections,
  REPLY_DRAFT_MAX_CHARS,
} from "./conversational-composition/derive-text";

/**
 * READ/validate envelope — accepts historical e05 + projection-v1 + canonical-v1.
 * Reuses concrete block union (no empty `{}` JSON Schema). Runtime authority remains
 * parseVisualComposition. LIVE Agent outputType = NoraTurnQualificationAgentSchema.
 */
const VisualCompositionPersistedSchema = z.object({
  schemaVersion: z.enum([
    VISUAL_COMPOSITION_SCHEMA,
    VISUAL_COMPOSITION_SCHEMA_PROJECTION,
    VISUAL_COMPOSITION_SCHEMA_LEGACY,
  ]),
  blocks: VisualCompositionAgentOutputSchema.shape.blocks,
});


export const SEMANTIC_QUALIFICATION_SCHEMA_VERSION = "ml4c-sem-qual-v1" as const;

export const IntentModeSchema = z.enum(["EXPLAIN", "EXPLORE", "PREPARE", "REQUEST_EFFECT"]);
export type IntentMode = z.infer<typeof IntentModeSchema>;

export const QualificationStatusSchema = z.enum([
  "QUALIFIED",
  "NEEDS_CLARIFICATION",
  "UNAVAILABLE",
]);
export type QualificationStatus = z.infer<typeof QualificationStatusSchema>;

/** Capability ids exposed to Nora — catalogue description, not authorization. */
export const StudioCapabilityIdSchema = z.enum([
  "d2.create_project",
  "d3.converse",
  "d4.create_document",
  "d4.revise_document",
  "d4.read_knowledge",
  /** Selective D4 continuity write — not a HumanDecision / not lexical. */
  "d4.record_knowledge",
  "d5.pilotage_command",
  "d6.human_decision",
  "d7.prepare_publication",
  "d7.dispatch_publication",
  /** Documentary merge of an existing Studio publication PR — distinct from publication. */
  "d7.merge_publication",
  /**
   * C14 — prepare a Cursor technical contract DRAFT from investigation (D7).
   * Semantic only: mode PREPARE. Never lexical. Never implies D6 authorize / dispatch.
   */
  "d7.prepare_cursor_contract",
  "d9.git_integration",
]);
export type StudioCapabilityId = z.infer<typeof StudioCapabilityIdSchema>;

export const KnowledgeRecordKindSchema = z.enum(["ACQUIS", "OPEN_POINT", "SUBJECT"]);
export const KnowledgeEpistemicSchema = z.enum([
  "hypothesized",
  "recommended",
  "established",
  "limited",
]);

export const PilotageOperationSchema = z.enum(
  PILOTAGE_OPERATIONS as unknown as [PilotageOperation, ...PilotageOperation[]],
);

/**
 * Hard ceiling for secondary LIVE prose fields (anti-UNKNOWN).
 * Soft editorial targets stay in Nora instructions (former Zod maxes).
 * Do NOT apply to IDs, enums, UI labels, projectName/subjectTitle, replyDraft, knowledgeStatement, document body.
 */
export const LIVE_PROSE_HARD_MAX = 2000;

/**
 * Optional editorial reading. Each contribution stands alone.
 * A missing title does not discard a motivation. The object is not an authority.
 */
export const DecisionPresentationSchema = z
  .object({
    title: z.string().max(80).optional(),
    summary: z.string().max(240).optional(),
    expressedMotivation: z.string().max(2000).optional(),
    contextualAnalysis: z.string().max(2000).optional(),
  })
  .strict();

const PRESENTATION_LIMITS = {
  title: 80,
  summary: 240,
  expressedMotivation: 2000,
  contextualAnalysis: 2000,
} as const;

export const QualifiedIntentItemSchema = z.object({
  id: z.string().min(1).max(64),
  capabilityId: StudioCapabilityIdSchema,
  mode: IntentModeSchema,
  /** Soft target ~500 ; hard max LIVE_PROSE_HARD_MAX. */
  summary: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
  parameters: z
    .object({
      projectName: z.string().max(120).optional(),
      /** Soft target ~200. */
      documentHint: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      /** Soft target ~80. */
      sectionHint: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      /** Soft target ~240. */
      pathHint: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      cycleType: z.string().max(64).optional(),
      /**
       * Business result of the cycle's work. Distinct from the opening
       * statement and from the intent summary. Absent means not yet established.
       */
      cycleObjective: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      toCycleType: z.string().max(64).optional(),
      methodRef: z.string().max(120).optional(),
      methodVersion: z.string().max(64).optional(),
      /** Soft target ~200. */
      decisionHint: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      decisionId: z.string().max(120).optional(),
      objectRef: z.string().max(120).optional(),
      /** Version token Nora explicitly qualified. Studio reads the durable state when it is absent. */
      objectVersion: z.string().max(80).optional(),
      /** Base branch of a publication, when Nora qualified one. Not a sentence extract. */
      baseBranch: z.string().max(200).optional(),
      /** Soft target ~500. */
      statement: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      /** Soft target ~240. */
      publicationPath: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      /** Publication head branch named by Nora. Format is checked against the plan, not the sentence. */
      publicationBranch: z.string().max(200).optional(),
      /** When false, D7 must not plan OPEN_PR. Absent: Studio infers from branches. */
      openPullRequest: z.enum(["true", "false"]).optional(),
      /** Explicit PR number for d7.merge_publication — never invent. */
      prNumber: z.number().int().positive().max(999999).optional(),
      /** owner/name for merge target when the Pilote named a repository. */
      repositoryFullName: z.string().max(200).optional(),
      /**
       * Material condition on an effect (e.g. merge after validation).
       * OPEN / UNVERIFIABLE never authorize immediate D7/D9.
       * SATISFIED alone is never a proof — Studio must not invent satisfaction.
       */
      effectCondition: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      effectConditionStatus: z
        .enum(["NONE", "OPEN", "SATISFIED", "UNVERIFIABLE"])
        .optional(),
      /** Typed D5/D6 operation — never use free-text notes as enum substitute. */
      pilotageOperation: PilotageOperationSchema.optional(),
      restrictionKindHint: z.string().max(64).optional(),
      restrictionTargetRefHint: z.string().max(120).optional(),
      /** Soft target ~500 ; raised 400→2000 (2026-11-19) decision rationale UNKNOWN. */
      notes: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      /**
       * C14 — when capabilityId=d7.prepare_cursor_contract, mark a corrective draft
       * within an existing mandate (A04). Never implies Cursor dispatch.
       * Enum string (not boolean) for Agents SDK JSON Schema compatibility.
       */
      correctiveDraft: z.enum(["true", "false"]).optional(),
      /**
       * Business operation for a realization contract. Studio verifies the
       * references. A model value never creates a contract by itself.
       */
      realizationOperation: z
        .enum([
          "discuss",
          "investigate",
          "first",
          "new_mission",
          "same_intervention",
          "revise",
          "corrective",
          "consult",
          "ambiguous",
        ])
        .optional(),
      contractKey: z.string().max(120).optional(),
      contractId: z.string().max(120).optional(),
      originContractId: z.string().max(120).optional(),
      originAttemptId: z.string().max(120).optional(),
      interventionId: z.string().max(120).optional(),
      /** Typed D4 continuity capitalisation (RG-KNOW-001) — owner still validates. */
      knowledgeKind: KnowledgeRecordKindSchema.optional(),
      /** Raised 500→5000 (2026-11-19): SUBJECT synthesis / rich ACQUIS were failing LIVE schema validation (CampusNova UNKNOWN). */
      knowledgeStatement: z.string().max(5000).optional(),
      epistemic: KnowledgeEpistemicSchema.optional(),
      /**
       * Constitutive message ids for this proposal. Studio keeps only ids
       * that belong to the authorized preparation. Absence is not filled
       * with a generic anchor.
       */
      sourceMessageIds: z.array(z.string().max(120)).max(12).optional(),
      /**
       * Imported sources actually consulted for this proposal.
       * Studio keeps only authorized identities that were read. Absence is not filled.
       */
      sourceImportedSourceIds: z.array(z.string().max(120)).max(8).optional(),
      subjectTitle: z.string().max(120).optional(),
      /**
       * Existing subj_* id, or the intent id / exact title of a SUBJECT
       * co-proposed in this same qualification. Studio resolves; never invents.
       */
      subjectId: z.string().max(120).optional(),
      /**
       * Optional parent for SUBJECT hierarchy (sous-sujet).
       * Accepted forms (Studio resolves, never invents ids):
       * - existing subject id (subj_*) in the same preparation;
       * - intent id of another SUBJECT proposal in the same qualification;
       * - exact subjectTitle of a co-proposed or already ACTIVE parent.
       * Same-turn parent+child is supported when both are proposed together.
       */
      parentSubjectId: z.string().max(120).optional(),
      /** Soft target ~240. */
      continuityReason: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      /** Prefer these existing resources when selecting D4 context (Nora-chosen). */
      relevantAcquisIds: z.array(z.string().max(120)).max(8).optional(),
      relevantOpenPointIds: z.array(z.string().max(120)).max(8).optional(),
      relevantSubjectIds: z.array(z.string().max(120)).max(8).optional(),
      /** When correcting a CURRENT acquis, Nora may point the prior id for D4 supersession. */
      supersedesAcquisId: z.string().max(120).optional(),
      /**
       * Explicit material contradiction between two acquis.
       * Refs are existing acquis ids or intent ids of ACQUIS proposals in this same qualification.
       * Absence does not resolve a contradiction already admitted.
       * Studio rejects unresolved, foreign or cross-project refs and never infers one from wording.
       */
      materialContradiction: z
        .object({
          leftRef: z.string().min(1).max(120),
          rightRef: z.string().min(1).max(120),
          reason: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
          scope: z.string().max(240).optional(),
          disposition: z.enum(["OPEN", "RESOLVED"]),
          resolutionProof: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
          resolutionQualification: z.enum(["FACTUAL", "NOT_RESOLUTIVE", "AUTHORITY"]).optional(),
          resolutionSourceIds: z.array(z.string().max(120)).max(8).optional(),
        })
        .optional(),
      /** When an ACQUIS factually closes an open point, Nora may cite its id. */
      resolvesOpenPointId: z.string().max(120).optional(),
      /** Reformulate an existing open point without closing it. A partial answer stays open. */
      revisesOpenPointId: z.string().max(120).optional(),
      /**
       * E1-REL-04 — short canonical open-point title (métier), distinct from detailed statement.
       * Studio persists it; display must not re-derive via LLM.
       */
      openPointTitle: z.string().max(120).optional(),
      /**
       * E1-REL-01 — organization op on SUBJECT (uses existing D4 merge/split/reparent owners).
       * MERGE: subjectId=target, mergeSourceSubjectId=source.
       * SPLIT: subjectId=source, subjectTitle=new title; optional relevantAcquisIds/openPointIds.
       * DETACH: subjectId existing → parent cleared (root).
       */
      subjectOrganization: z.enum(["MERGE", "SPLIT", "DETACH"]).optional(),
      mergeSourceSubjectId: z.string().max(120).optional(),
      /**
       * Durable métier orientation of a proposed trajectory.
       * Distinct from intent.summary, which describes the request.
       * Nora produces it. Studio stores it without rewriting.
       */
      trajectoryOrientation: z.string().max(2000).optional(),
      /**
       * E1-REL-05 — structured trajectory forecast steps for PROPOSE_TRAJECTORY.
       * Durable qualification only — never invented from free body.
       */
      forecastSteps: z
        .array(
          z
            .object({
              order: z.number().int().min(1).max(24).optional(),
              cycleType: z.string().max(64),
              rationale: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
              certainty: z.enum(["QUALIFIED", "ENVISIONED", "HYPOTHESIS"]).optional(),
            })
            .strict(),
        )
        .max(12)
        .optional(),
      /**
       * C18 — dedicated Cursor technical instruction on prepare_cursor_contract.
       * Prefer this over top-level productionInstruction when emitting the intent.
       */
      productionInstruction: z.string().min(1).max(100_000).optional(),
      /** C18 — specific acceptance criteria for prepare_cursor_contract (≠ remainingWork). */
      acceptanceCriteria: z.array(z.string().min(1).max(LIVE_PROSE_HARD_MAX)).max(40).optional(),
      /**
       * Nora's editorial reading of a human decision. Not an authority field.
       * Studio stores it beside the decision; it does not change the official statement.
       */
      decisionPresentation: DecisionPresentationSchema.optional(),
      /**
       * Nora's relation to an existing acquis. Studio does not infer it from wording.
       * EQUIVALENT requires an existing acquis id. A different wording is not merged.
       */
      knowledgeRelation: z
        .enum(["DISTINCT", "EQUIVALENT", "COMPLEMENT", "CONTRADICTION", "REVISION"])
        .optional(),
      equivalentAcquisId: z.string().max(120).optional(),
    })
    .strict()
    .default({}),
  /** Soft target ~240 per item. */
  constraints: z.array(z.string().max(LIVE_PROSE_HARD_MAX)).max(12).default([]),
  dependsOn: z.array(z.string().min(1).max(64)).max(8).default([]),
  /** Soft target ~240 per item. */
  sourceEvidence: z.array(z.string().max(LIVE_PROSE_HARD_MAX)).max(8).default([]),
});
export type QualifiedIntentItem = z.infer<typeof QualifiedIntentItemSchema>;

/** O-03 — typed document payload distinct from replyDraft (max D4 = 100_000). */
export const DocumentProposalSchema = z
  .object({
    /** Soft target ~400. */
    title: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
    contentMarkdown: z.string().min(1).max(100_000),
    /**
     * C22 — semantic merge intent decided by Nora (server enforces integrity).
     * APPEND = mid-work contribution; CORRECT = patch prior; SUPERSEDE = consolidated replacement.
     * Never inferred from heading count or length alone.
     */
    mergeMode: z.enum(["APPEND", "CORRECT", "SUPERSEDE"]).optional(),
  })
  .strict();
/** C-03 — designate a prior assistant proposal by message id (content resolved server-side). */
export const DocumentSourceSchema = z
  .object({
    kind: z.literal("PRIOR_ASSISTANT_MESSAGE"),
    assistantMessageId: z.string().min(1).max(128),
  })
  .strict();

/** Qualitative sas maturation — structured only; never a keyword scrape of replyDraft. */
export const PreparationAssessmentSchema = z.enum([
  "EXPLORING",
  "CLARIFYING",
  "PROPOSAL",
  "BASE_SUFFICIENTE",
]);
export type PreparationAssessment = z.infer<typeof PreparationAssessmentSchema>;

export const NoraTurnQualificationSchema = z.object({
  schemaVersion: z.literal(SEMANTIC_QUALIFICATION_SCHEMA_VERSION),
  status: QualificationStatusSchema,
  /**
   * Compréhension du tour courant (demande immédiate, reformulation locale).
   * Ne pas confondre avec l'intention métier durable du projet.
   * Soft target ~800.
   */
  goal: z.string().max(LIVE_PROSE_HARD_MAX).default(""),
  /**
   * Intention métier durable du projet — distincte de goal / proposedProjectName.
   * Chaîne vide = inchangée ce tour (D2 conserve la valeur antérieure).
   * Renseigner uniquement pour établir ou corriger explicitement l'objectif fondateur.
   * Soft target ~800.
   */
  projectIntention: z.string().max(LIVE_PROSE_HARD_MAX).default(""),
  /** Résultat envisagé lorsque réellement exprimé — ne pas inventer. Soft target ~800. */
  desiredOutcome: z.string().max(LIVE_PROSE_HARD_MAX).default(""),
  /** Périmètre initial lorsque réellement exprimé — ne pas inventer. Soft target ~800. */
  initialScope: z.string().max(LIVE_PROSE_HARD_MAX).default(""),
  /**
   * Nom de travail proposé pour le sas — distinct d'un REQUEST_EFFECT D2.
   * Permet une correction de nom sans second acte d'effet concurrent (S05).
   */
  proposedProjectName: z.string().max(120).default(""),
  /**
   * True only when Nora qualifies that the Pilot explicitly confirmed the
   * current proposed name. Studio never infers this from wording.
   */
  proposedProjectNameConfirmed: z.boolean().optional(),
  /**
   * Autonomous preparation title. Empty or absent means no suggestion.
   * It is not the future official project name. An unusable value is ignored
   * by the owner and must not invalidate the rest of the qualification.
   */
  /**
   * Secondary enrichment. A plain string so the Agents SDK schema stays a ZodObject.
   * A non-string is detached before parse; length is judged by the title owner, not here.
   */
  suggestedPreparationTitle: z.string().optional(),
  intents: z.array(QualifiedIntentItemSchema).max(12).default([]),
  /**
   * Questions encore ouvertes APRÈS ce tour.
   * - tableau non vide = questions courantes connues ;
   * - tableau explicitement vide = aucune question courante après réévaluation fiable ;
   * - champ ABSENT (undefined) = questions non réévaluées — D2 conserve le courant antérieur.
   * Ne pas confondre omission et []. Pas de .default([]) : Zod effacerait la distinction.
   * Soft target ~400 per item.
   */
  clarifications: z.array(z.string().max(LIVE_PROSE_HARD_MAX)).max(8).optional(),
  /**
   * Ensemble 05 / P1-A — propositions de poursuite conversationnelles (≠ clarifications).
   * Additive / optional. Omission or [] = aucun bouton de poursuite.
   * Never derive continueChoices from clarifications[].
   */
  continueChoices: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        /** UI chip — keep short (not LIVE_PROSE_HARD_MAX). */
        label: z.string().min(1).max(160),
        /** Explicit pilot utterance transmitted on click — not a métier command. Soft target ~800. */
        transmitText: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
        /** Server-validated resume. Absent on ordinary conversation offers. */
        forceNewCognitiveWork: z.boolean().optional(),
        /** Work to resume. Studio still checks scope; the label is not an id. */
        cognitiveWorkId: z.string().min(1).max(128).optional(),
      }),
    )
    .max(6)
    .optional(),
  /**
   * Optional consultable references (D4/D9) — not continuation choices; do not expire with §6.8.
   */
  resourceReferences: z
    .array(
      z.object({
        kind: z.enum(["document", "git", "external"]),
        /** UI label — keep short. */
        label: z.string().min(1).max(200),
        resourceId: z.string().max(128).optional(),
        revisionId: z.string().max(128).optional(),
        repositoryId: z.string().max(128).optional(),
        /** Soft target ~400. */
        path: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
        ref: z.string().max(120).optional(),
        commit: z.string().max(64).optional(),
        /** Soft target ~800. */
        href: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
      }),
    )
    .max(8)
    .optional(),
  /** Raised 12000→20000 (2026-11-19): rich consolidation replyDraft near/over prior ceiling → LIVE UNKNOWN. */
  replyDraft: z.string().max(REPLY_DRAFT_MAX_CHARS).default(""),
  /** Appréciation qualitative de préparation (suggestion, jamais une autorité). */
  preparationAssessment: PreparationAssessmentSchema.optional(),
  /** Soft target ~800. */
  preparationAssessmentExplanation: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
  documentProposal: DocumentProposalSchema.optional(),
  documentSource: DocumentSourceSchema.optional(),
  /**
   * Optional visual / canonical composition.
   * READ path accepts e05 + projection-v1 + canonical-v1; Studio re-validates via parseVisualComposition.
   * LIVE WRITE uses NoraTurnQualificationAgentSchema (canonical-v1 only — no empty `{}` schema).
   */
  visualComposition: VisualCompositionPersistedSchema.optional(),
  /**
   * C18 — cognitive work relation proposed by Nora (server validates identity/scope).
   * CONTINUE = same work; INDEPENDENT = new work; CLARIFY = await pilot; MATERIAL_CHANGE = new objective.
   */
  cognitiveWorkRelation: z
    .enum(["CONTINUE", "INDEPENDENT", "CLARIFY", "MATERIAL_CHANGE", "UNRELATED"])
    .optional(),
  /** Proposed cognitive work id when CONTINUE/CLARIFY — never authoritative alone. */
  proposedCognitiveWorkId: z.string().min(1).max(128).optional(),
  /**
   * Disposition of the current cognitive objective after this segment.
   * COMPLETE = objective done; AWAIT_PILOT = explicit wait; CONTINUE = more segments;
   * SUSPEND = technical/honest pause. Independent of Cursor contract readiness.
   */
  workDisposition: z
    .enum(["CONTINUE", "AWAIT_PILOT", "SUSPEND", "COMPLETE"])
    .optional(),
  /** Stable determining questions — ids must be stable across turns when reusing. */
  determiningQuestions: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        text: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
        status: z.enum(["OPEN", "ANSWERED", "BLOCKED", "DEFERRED"]),
        importance: z.enum(["DETERMINANT", "USEFUL", "OPTIONAL"]),
        answerSummary: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
        sourceRefs: z.array(z.string().max(200)).max(8).optional(),
      }),
    )
    .max(16)
    .optional(),
  /** Versioned remaining work — not acceptance criteria. */
  remainingWorkItems: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        text: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
        status: z.enum(["OPEN", "RESOLVED", "REPLACED", "OBSOLETE", "BLOCKED"]),
      }),
    )
    .max(24)
    .optional(),
  contradictions: z
    .array(
      z.object({
        a: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
        b: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
        detail: z.string().min(1).max(LIVE_PROSE_HARD_MAX),
      }),
    )
    .max(8)
    .optional(),
  restrictions: z.array(z.string().min(1).max(LIVE_PROSE_HARD_MAX)).max(12).optional(),
  /**
   * Historical envelope field. It does not admit a contract.
   * The admission is submit_cursor_contract_production.
   */
  productionInstruction: z.string().min(1).max(100_000).optional(),
  /**
   * Acceptance criteria of an admitted D7 production — ≠ remainingWork.
   * Presence alone does not admit a contract.
   * Soft ceiling for schema safety only (not a business rule of 8 or 12).
   */
  acceptanceCriteria: z.array(z.string().min(1).max(LIVE_PROSE_HARD_MAX)).max(40).optional(),
  /** Semantic profile hint for adaptive policy — server may apply; never length-based. */
  cognitiveProfileHint: z.enum(["simple", "analyse", "investigation"]).optional(),
  /**
   * Next-segment cognitive model proposal (Nora). Server admits via catalogue;
   * omission = hold the last admitted model on this work.
   */
  proposedCognitiveModel: z
    .enum(["gpt-6-luna", "gpt-6.1-terra", "gpt-6.2-sol"])
    .optional(),
  /**
   * Next-segment provider effort proposal (Nora). Distinct from profile.
   * Omission = hold the last admitted effort (or profile default on first segment).
   */
  proposedCognitiveEffort: z
    .enum(["none", "low", "medium", "high", "xhigh", "max"])
    .optional(),
  /**
   * Investigation breadth as determined by Nora (semantic) — never by keyword density.
   * TARGETED = finite known set; EXHAUSTIVE = declared perimeter must be covered;
   * OPEN = discover and deepen as needed.
   */
  investigationMode: z.enum(["TARGETED", "EXHAUSTIVE", "OPEN"]).optional(),
  /**
   * Sufficiency of the cognitive objective after this segment (Nora).
   * Server uses this with workDisposition to decide continuation vs restitution.
   */
  investigationSufficiency: z
    .enum(["SUFFICIENT", "INSUFFICIENT", "UNKNOWN"])
    .optional(),
  /**
   * Server-owned admission refusals. Absent from the model output schema.
   * An isolated D5/D6 intent without pilotageOperation stays identifiable
   * and is not dispatched. It does not invalidate the rest of the envelope.
   */
  intentAdmissionRefusals: z
    .array(
      z
        .object({
          intentId: z.string().min(1).max(64),
          reason: z.string().min(1).max(240),
        })
        .strict(),
    )
    .max(12)
    .optional(),
  /**
   * Server-owned reason for a detached documentProposal.
   * Absent from the provider output schemas: a model value is not an
   * admission authority. Studio writes it only after its own structural detach.
   */
  documentProposalIsolation: z.string().min(1).max(160).optional(),
  /**
   * Server record of editorial normalisation. Omitted from provider schemas.
   * A model-supplied value is ignored on the live path.
   */
  editorialProduction: z
    .array(
      z
        .object({
          intentId: z.string().min(1).max(64),
          outcome: z.enum(["ABSENT", "UNUSABLE", "PARTIAL", "USABLE"]),
          droppedFields: z.array(z.string().max(40)).max(4),
        })
        .strict(),
    )
    .max(12)
    .optional(),
});
export type NoraTurnQualification = z.infer<typeof NoraTurnQualificationSchema>;

/** Agents SDK outputType — WRITE canonical-v1 only (A3). */
export const NoraTurnQualificationAgentSchema = NoraTurnQualificationSchema.omit({
  intentAdmissionRefusals: true,
  documentProposalIsolation: true,
  editorialProduction: true,
}).extend({
  visualComposition: VisualCompositionAgentOutputSchema.optional(),
});

/**
 * LIVE Agents SDK `outputType` (E05 freeze).
 * Must remain a plain ZodObject — `z.preprocess` / ZodEffects break Agents SDK
 * JSON Schema conversion (immediate UNKNOWN, fingerprint b7feb141, 0 tools, RECETTE 2026-11-19).
 * Soft truncation cannot live here; raise plain maxes on the persist schema instead.
 */
export const NoraTurnQualificationLiveOutputSchema =
  NoraTurnQualificationSchema.omit({
    visualComposition: true,
    intentAdmissionRefusals: true,
    documentProposalIsolation: true,
    editorialProduction: true,
    contradictions: true,
    restrictions: true,
    acceptanceCriteria: true,
    productionInstruction: true,
    resourceReferences: true,
  }).extend({
    schemaVersion: z.literal(SEMANTIC_QUALIFICATION_SCHEMA_VERSION).optional(),
    status: QualificationStatusSchema.optional(),
    /** LIVE contract: conversational tours must carry pilot-visible substance (soft-trimmed in prepare). */
    replyDraft: z.string().min(1).max(REPLY_DRAFT_MAX_CHARS),
  });

/**
 * A conversational reply survives an invalid secondary object.
 * Invalid intents and document proposals are dropped, not executed.
 * A missing reply is not invented.
 */
function refusalRows(
  refused: Map<string, string>,
): Array<{ intentId: string; reason: string }> {
  return [...refused.entries()]
    .filter(([intentId]) => intentId.trim().length > 0)
    .slice(0, 12)
    .map(([intentId, reason]) => ({ intentId, reason: reason.slice(0, 240) }));
}

/**
 * A truncated diagnostic list must not leave a refused intent executable.
 * Intents whose refusal did not fit, and anything that depends on them, are removed.
 */
export function dropUndiagnosedRefusals(
  q: NoraTurnQualification,
  mustRefuse: Iterable<string>,
): void {
  const diagnosed = new Set((q.intentAdmissionRefusals ?? []).map((row) => row.intentId));
  const missing = new Set<string>();
  for (const id of mustRefuse) {
    if (!diagnosed.has(id)) missing.add(id);
  }
  if (missing.size === 0) return;
  let grew = true;
  while (grew) {
    grew = false;
    for (const intent of q.intents) {
      if (missing.has(intent.id)) continue;
      if (intent.dependsOn.some((dep) => missing.has(dep))) {
        missing.add(intent.id);
        grew = true;
      }
    }
  }
  q.intents = q.intents.filter((intent) => !missing.has(intent.id));
}

/** Drop intents that depend on an already refused or missing intent. Edges of the kept set stay. */
function peelBrokenDependencies(
  intents: QualifiedIntentItem[],
  refused: Map<string, string>,
): QualifiedIntentItem[] {
  let kept = intents.filter((intent) => !refused.has(intent.id));
  let peeling = true;
  while (peeling) {
    peeling = false;
    const ids = new Set(kept.map((intent) => intent.id));
    const next: QualifiedIntentItem[] = [];
    for (const intent of kept) {
      const via = intent.dependsOn.find((dep) => !ids.has(dep) || refused.has(dep));
      if (!via) {
        next.push(intent);
        continue;
      }
      refused.set(
        intent.id,
        refused.has(via)
          ? `ADMISSION_DEPENDENCY_BLOCKED:${intent.id}:depends_on:${via}`
          : `DEPENDENCY_UNKNOWN:${via}`,
      );
      peeling = true;
    }
    kept = next;
  }
  return kept;
}

/** Pilot-visible restitution after validation / canonical section derive. */
export function pilotRestitutionText(q: NoraTurnQualification): string {
  return (q.replyDraft ?? "").trim();
}

/** documentProposal alone is not pilot restitution — D4 admission is separate from conversational COMPLETE. */
export function hasTypedDocumentProposalBody(q: NoraTurnQualification): boolean {
  const proposal = q.documentProposal;
  if (!proposal || typeof proposal !== "object") return false;
  const text = (proposal as { contentMarkdown?: string }).contentMarkdown?.trim() ?? "";
  return text.length > 0;
}

export function pilotRestitutionAdmissible(q: NoraTurnQualification): boolean {
  if (q.status === "UNAVAILABLE") return limitedUnavailableRestitution(q);
  return pilotRestitutionText(q).length > 0;
}

/**
 * Limited but valid: a schema-shaped Nora qualification that reports a blocked
 * consultation and still restitutes. Studio stubs keep an empty goal.
 */
export function limitedUnavailableRestitution(q: NoraTurnQualification): boolean {
  if (q.status !== "UNAVAILABLE") return false;
  if (pilotRestitutionText(q).length === 0) return false;
  return (q.goal ?? "").trim().length > 0;
}

function rejectMissingPilotRestitution(
  q: NoraTurnQualification,
): { ok: true } | { ok: false; reason: string } {
  if (pilotRestitutionText(q).length > 0) return { ok: true };
  const raw = q.replyDraft ?? "";
  if (typeof raw === "string" && raw.length > 0 && raw.trim().length === 0) {
    return { ok: false, reason: "REPLY_WHITESPACE_ONLY" };
  }
  return { ok: false, reason: "REPLY_EMPTY" };
}

/**
 * Recover replyDraft only when the prose is already a string.
 * The only non-string form accepted is an object whose single own property
 * is markdown, text or content, and whose value is a non-empty string.
 * Extra fields, numbers, arrays and multi-field objects are refused.
 */
export function recoverReplyDraftField(value: unknown):
  | { ok: true; text: string; recovered: boolean }
  | { ok: false; reason: "REPLY_ABSENT" | "REPLY_NON_STRING" } {
  if (typeof value === "string") {
    if (value.length > REPLY_DRAFT_MAX_CHARS) return { ok: false, reason: "REPLY_ABSENT" };
    return { ok: true, text: value, recovered: false };
  }
  if (value == null) return { ok: false, reason: "REPLY_ABSENT" };
  if (typeof value === "object" && !Array.isArray(value)) {
    const obj = value as Record<string, unknown>;
    const ownKeys = Object.keys(obj);
    if (ownKeys.length !== 1) return { ok: false, reason: "REPLY_NON_STRING" };
    const key = ownKeys[0]!;
    if (key !== "markdown" && key !== "text" && key !== "content") {
      return { ok: false, reason: "REPLY_NON_STRING" };
    }
    const text = obj[key];
    if (typeof text !== "string" || text.trim().length === 0) {
      return { ok: false, reason: "REPLY_NON_STRING" };
    }
    if (text.length > REPLY_DRAFT_MAX_CHARS) return { ok: false, reason: "REPLY_ABSENT" };
    return { ok: true, text, recovered: true };
  }
  return { ok: false, reason: "REPLY_NON_STRING" };
}

export function acceptConversationalOutput(raw: unknown):
  | { ok: true; value: NoraTurnQualification; droppedEffects: boolean }
  | { ok: false; reason: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, reason: "NOT_OBJECT" };
  }
  const record = { ...(raw as Record<string, unknown>) };
  delete record.visualComposition;
  delete record.editorialProduction;
  delete record.intentAdmissionRefusals;
  delete record.documentProposalIsolation;
  const recoveredReply = recoverReplyDraftField(record.replyDraft);
  if (!recoveredReply.ok) return { ok: false, reason: recoveredReply.reason };
  record.replyDraft = recoveredReply.text;
  const refused = new Map<string, string>();
  if (Array.isArray(record.intents)) {
    const parsed: QualifiedIntentItem[] = [];
    record.intents.forEach((item, index) => {
      const one = QualifiedIntentItemSchema.safeParse(item);
      if (one.success) parsed.push(one.data);
      else {
        const id =
          item && typeof item === "object" && typeof (item as { id?: unknown }).id === "string"
            ? (item as { id: string }).id
            : `unparsed-${index}`;
        refused.set(id, "SCHEMA_INVALID");
      }
    });
    record.intents = peelBrokenDependencies(parsed, refused);
  }
  if ("documentProposal" in record && record.documentProposal != null) {
    const parsed = DocumentProposalSchema.safeParse(record.documentProposal);
    if (!parsed.success) {
      if (record.documentSource != null) {
        return { ok: false, reason: "DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT" };
      }
      delete record.documentProposal;
      refused.set("documentProposal", "DOCUMENT_PROPOSAL_INVALID");
    }
  }
  if (!record.schemaVersion) record.schemaVersion = SEMANTIC_QUALIFICATION_SCHEMA_VERSION;
  if (!record.status) record.status = "QUALIFIED";
  record.intentAdmissionRefusals = refusalRows(refused);
  const validated = validateNoraTurnQualification(record, {
    preserveServerEditorialNotes: true,
  });
  if (!validated.ok && validated.reason === "DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT") {
    return { ok: false, reason: validated.reason };
  }
  if (validated.ok) {
    dropUndiagnosedRefusals(validated.value, refused.keys());
    const restitution = rejectMissingPilotRestitution(validated.value);
    if (!restitution.ok) return { ok: false, reason: restitution.reason };
    return {
      ok: true,
      value: validated.value,
      droppedEffects:
        refused.size > 0 || (validated.value.intentAdmissionRefusals?.length ?? 0) > 0,
    };
  }
  const kept = Array.isArray(record.intents) ? (record.intents as QualifiedIntentItem[]) : [];
  for (const intent of kept) {
    if (!refused.has(intent.id)) refused.set(intent.id, validated.reason);
  }
  record.intentAdmissionRefusals = refusalRows(refused);
  const blocked = NoraTurnQualificationSchema.safeParse(record);
  if (blocked.success) {
    dropUndiagnosedRefusals(blocked.data, refused.keys());
    const restitution = rejectMissingPilotRestitution(blocked.data);
    if (!restitution.ok) return { ok: false, reason: restitution.reason };
    return { ok: true, value: blocked.data, droppedEffects: true };
  }
  const replyOnly = validateNoraTurnQualification({
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    replyDraft: recoveredReply.text,
    intents: [],
    intentAdmissionRefusals: refusalRows(refused),
  });
  if (!replyOnly.ok) return { ok: false, reason: "REPLY_UNUSABLE" };
  const replyRestitution = rejectMissingPilotRestitution(replyOnly.value);
  if (!replyRestitution.ok) return { ok: false, reason: replyRestitution.reason };
  return { ok: true, value: replyOnly.value, droppedEffects: refused.size > 0 };
}

export type QualificationValidation =
  | { ok: true; value: NoraTurnQualification }
  | { ok: false; reason: string };

const EFFECT_CAPABILITIES = new Set<StudioCapabilityId>([
  "d2.create_project",
  "d4.create_document",
  "d4.revise_document",
  "d4.record_knowledge",
  "d5.pilotage_command",
  "d6.human_decision",
  "d7.prepare_publication",
  "d7.dispatch_publication",
  "d7.merge_publication",
  "d9.git_integration",
]);

const PILOTAGE_CAPS = new Set<StudioCapabilityId>([
  "d5.pilotage_command",
  "d6.human_decision",
]);

/** A bad title suggestion must not fail an otherwise valid qualification. */
export function detachUnusablePreparationTitle(raw: unknown): unknown {
  return prepareLiveStructuredOutput(raw).value;
}

/**
 * Apply the existing title contract before Agents SDK validation.
 * A non-string suggestedPreparationTitle is dropped. A preparationAssessment
 * that is null or outside the admitted enum is omitted, with its explanation.
 * No label is invented. This is not a schema relaxation.
 */
export type DocumentProposalIsolation = {
  /** Stable Studio reason. Null when the proposal is kept or was only a null absence. */
  reason: string | null;
  /** True when an invalid proposal was removed so the rest of the envelope can be read. */
  detached: boolean;
};

/**
 * A documentProposal that cannot satisfy DocumentProposalSchema is not repaired.
 * Null is treated as ordinary absence. A proposal kept beside documentSource
 * stays in place so the source/proposal conflict remains visible.
 */
export function isolateInvalidDocumentProposal(
  record: Record<string, unknown>,
): DocumentProposalIsolation {
  if (!("documentProposal" in record)) return { reason: null, detached: false };
  const proposal = record.documentProposal;
  if (proposal === undefined) return { reason: null, detached: false };
  if (proposal === null) {
    delete record.documentProposal;
    return { reason: null, detached: false };
  }
  const parsed = DocumentProposalSchema.safeParse(proposal);
  if (parsed.success) return { reason: null, detached: false };
  if (record.documentSource != null) return { reason: null, detached: false };
  const issue = parsed.error.issues[0];
  const path = (issue?.path ?? []).map((part) => String(part)).join(".") || "shape";
  const code = issue?.code ?? "invalid";
  delete record.documentProposal;
  return { reason: `DOCUMENT_PROPOSAL_INVALID:${path}:${code}`, detached: true };
}

const REMAINING_WORK_STATUS = new Set(["OPEN", "RESOLVED", "REPLACED", "OBSOLETE", "BLOCKED"]);
const QUESTION_STATUS = new Set(["OPEN", "ANSWERED", "BLOCKED", "DEFERRED"]);

/** Drop optional items whose enum is not the contract. Do not invent a status. */
function retainValidLabeledItems(
  value: unknown,
  allowed: Set<string>,
): { items: unknown[] | null; dropped: boolean } {
  if (!Array.isArray(value)) return { items: null, dropped: true };
  const items = value.filter((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return false;
    const status = (item as { status?: unknown }).status;
    return typeof status === "string" && allowed.has(status);
  });
  return { items, dropped: items.length !== value.length };
}

export function prepareLiveStructuredOutput(raw: unknown): {
  value: unknown;
  detachedTitle: boolean;
  detachedAssessment: boolean;
  documentProposalDetachReason: string | null;
  adjusted: boolean;
  editorialProduction: EditorialProductionRecord[];
} {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      value: raw,
      detachedTitle: false,
      detachedAssessment: false,
      documentProposalDetachReason: null,
      adjusted: false,
      editorialProduction: [],
    };
  }
  const record = { ...(raw as Record<string, unknown>) };
  const editorialProduction = collectEditorialProduction(record, [], false);
  const detachedEditorial = detachUnusableDecisionPresentations(record);
  let detachedTitle = false;
  let detachedAssessment = false;
  const title = record.suggestedPreparationTitle;
  if (title !== undefined && typeof title !== "string") {
    delete record.suggestedPreparationTitle;
    detachedTitle = true;
  }
  // The SDK strict schema requires this key and allows null. Studio's optional
  // enum rejects null and any other non-member. Omit both; do not invent a label.
  if (
    "preparationAssessment" in record &&
    !PreparationAssessmentSchema.safeParse(record.preparationAssessment).success
  ) {
    delete record.preparationAssessment;
    delete record.preparationAssessmentExplanation;
    detachedAssessment = true;
  }
  let detachedCollections = false;
  for (const [key, allowed] of [
    ["remainingWorkItems", REMAINING_WORK_STATUS],
    ["determiningQuestions", QUESTION_STATUS],
  ] as const) {
    if (!(key in record)) continue;
    const kept = retainValidLabeledItems(record[key], allowed);
    if (!kept.dropped) continue;
    detachedCollections = true;
    delete record[key];
  }
  const trimmedProse: string[] = [];
  const trimProseString = (value: unknown, maxLen: number): { text: string; cut: boolean } => {
    if (typeof value !== "string") return { text: "", cut: false };
    if (value.length <= maxLen) return { text: value, cut: false };
    return { text: value.slice(0, maxLen), cut: true };
  };
  const MAX_SOURCE_EVIDENCE_ITEMS = 8;
  const normalizeSourceEvidenceArray = (
    value: unknown,
    pathLabel: string,
  ): { items: string[]; adjusted: boolean } => {
    if (!Array.isArray(value)) {
      trimmedProse.push(`${pathLabel}:not_array`);
      return { items: [], adjusted: true };
    }
    let adjusted = value.length > MAX_SOURCE_EVIDENCE_ITEMS;
    const items: string[] = [];
    for (const item of value) {
      if (items.length >= MAX_SOURCE_EVIDENCE_ITEMS) break;
      if (typeof item !== "string") {
        adjusted = true;
        trimmedProse.push(`${pathLabel}:non_string_dropped`);
        continue;
      }
      const trimmed = trimProseString(item, LIVE_PROSE_HARD_MAX);
      if (trimmed.cut) adjusted = true;
      items.push(trimmed.text);
    }
    if (adjusted) trimmedProse.push(pathLabel);
    return { items, adjusted };
  };
  if (Array.isArray(record.sourceEvidence)) {
    const normalized = normalizeSourceEvidenceArray(record.sourceEvidence, "sourceEvidence");
    record.sourceEvidence = normalized.items;
  }
  if (Array.isArray(record.intents)) {
    record.intents = record.intents.map((intent) => {
      if (!intent || typeof intent !== "object" || Array.isArray(intent)) return intent;
      const row = { ...(intent as Record<string, unknown>) };
      const params =
        row.parameters && typeof row.parameters === "object" && !Array.isArray(row.parameters)
          ? { ...(row.parameters as Record<string, unknown>) }
          : null;
      if (params && Array.isArray(params.sourceEvidence)) {
        params.sourceEvidence = normalizeSourceEvidenceArray(
          params.sourceEvidence,
          "intents.parameters.sourceEvidence",
        ).items;
        row.parameters = params;
      }
      if (Array.isArray(row.sourceEvidence)) {
        row.sourceEvidence = normalizeSourceEvidenceArray(
          row.sourceEvidence,
          "intents.sourceEvidence",
        ).items;
      }
      return row;
    });
  }
  if ("resourceReferences" in record) {
    const refs = record.resourceReferences;
    const valid =
      Array.isArray(refs) &&
      refs.every((item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return false;
        const row = item as Record<string, unknown>;
        if (typeof row.label !== "string" || !row.label.trim()) return false;
        if (row.kind !== "document" && row.kind !== "git" && row.kind !== "external") return false;
        return ["revisionId", "resourceId", "repositoryId", "path", "ref", "commit", "href"].every(
          (key) => row[key] === undefined || typeof row[key] === "string",
        );
      });
    if (!valid) {
      delete record.resourceReferences;
      detachedCollections = true;
    }
  }
  const recoveredReply = recoverReplyDraftField(record.replyDraft);
  if (recoveredReply.ok && recoveredReply.recovered) {
    record.replyDraft = recoveredReply.text;
    trimmedProse.push("replyDraft");
  }
  if (typeof record.replyDraft === "string" && record.replyDraft.length > REPLY_DRAFT_MAX_CHARS) {
    record.replyDraft = record.replyDraft.slice(0, REPLY_DRAFT_MAX_CHARS);
    trimmedProse.push("replyDraft");
  }
  const beforeProposal = record.documentProposal;
  const isolated = isolateInvalidDocumentProposal(record);
  const proposalChanged = record.documentProposal !== beforeProposal;
  const adjusted =
    detachedTitle ||
    detachedAssessment ||
    isolated.detached ||
    proposalChanged ||
    detachedEditorial ||
    detachedCollections ||
    trimmedProse.length > 0;
  if (!adjusted) {
    return {
      value: raw,
      detachedTitle: false,
      detachedAssessment: false,
      documentProposalDetachReason: null,
      adjusted: false,
      editorialProduction,
    };
  }
  return {
    value: record,
    detachedTitle,
    detachedAssessment,
    documentProposalDetachReason: isolated.reason,
    adjusted: true,
    editorialProduction,
  };
}

const STRUCTURED_PATH = /^[A-Za-z0-9_.\[\]]{1,160}$/;
const STRUCTURED_RULE = /^[a-z0-9_]{1,40}$/;

export type StructuredOutputInspection = {
  jsonValid: boolean;
  locallyValid: boolean;
  path: string | null;
  rule: string | null;
  detachedTitle: boolean;
  detachedAssessment: boolean;
  documentProposalDetachReason: string | null;
  adjusted: boolean;
};

/** Structural rejection only — never the model payload or issue message. */
export function inspectLiveStructuredOutput(text: string): StructuredOutputInspection {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return {
      jsonValid: false,
      locallyValid: false,
      path: null,
      rule: "json_parse",
      detachedTitle: false,
      detachedAssessment: false,
      documentProposalDetachReason: null,
      adjusted: false,
    };
  }
  const prepared = prepareLiveStructuredOutput(parsed);
  const local = NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value);
  const detachPath = prepared.documentProposalDetachReason
    ?.split(":")
    .slice(1, -1)
    .join(".");
  if (local.success) {
    return {
      jsonValid: true,
      locallyValid: true,
      path: detachPath && STRUCTURED_PATH.test(detachPath) ? detachPath : null,
      rule: prepared.documentProposalDetachReason ? "document_proposal_isolated" : null,
      detachedTitle: prepared.detachedTitle,
      detachedAssessment: prepared.detachedAssessment,
      documentProposalDetachReason: prepared.documentProposalDetachReason,
      adjusted: prepared.adjusted,
    };
  }
  const issue = local.error.issues[0];
  const joined = (issue?.path ?? []).map((part) => String(part)).join(".");
  const path = joined && STRUCTURED_PATH.test(joined) ? joined : "(root)";
  const code = issue?.code ?? "schema";
  const rule = STRUCTURED_RULE.test(code) ? code : "schema";
  return {
    jsonValid: true,
    locallyValid: false,
    path,
    rule,
    detachedTitle: prepared.detachedTitle,
    detachedAssessment: prepared.detachedAssessment,
    documentProposalDetachReason: prepared.documentProposalDetachReason,
    adjusted: prepared.adjusted,
  };
}

/** Keep each valid editorial contribution. Drop the object only when none remains. */
function sanitizeDecisionPresentation(value: unknown): Record<string, string> | null {
  return presentationFieldReport(value).kept;
}

/** A presentation that fails its own schema is dropped. It does not reject the turn. */
function detachUnusableDecisionPresentations(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const intents = (value as { intents?: unknown }).intents;
  if (!Array.isArray(intents)) return false;
  let changed = false;
  for (const intent of intents) {
    if (!intent || typeof intent !== "object") continue;
    const parameters = (intent as { parameters?: unknown }).parameters;
    if (!parameters || typeof parameters !== "object") continue;
    if ("decisionPresentation" in parameters) {
      const kept = sanitizeDecisionPresentation(
        (parameters as { decisionPresentation?: unknown }).decisionPresentation,
      );
      if (!kept) {
        delete (parameters as { decisionPresentation?: unknown }).decisionPresentation;
        changed = true;
      } else {
        (parameters as { decisionPresentation?: unknown }).decisionPresentation = kept;
        changed = true;
      }
    }
    if ("humanAct" in parameters) {
      delete (parameters as { humanAct?: unknown }).humanAct;
      changed = true;
    }
  }
  return changed;
}

const DECISION_PILOTAGE_OPERATIONS = new Set([
  "RETAIN_TRAJECTORY",
  "OPEN_CYCLE",
  "CLOSE_CYCLE",
  "TRANSITION_CYCLE",
  "RECORD_DECISION",
  "REVISE_DECISION",
]);

export type EditorialProductionRecord = {
  intentId: string;
  outcome: "ABSENT" | "UNUSABLE" | "PARTIAL" | "USABLE";
  droppedFields: string[];
};

function presentationFieldReport(value: unknown): {
  kept: Record<string, string> | null;
  droppedFields: string[];
} {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { kept: null, droppedFields: [] };
  }
  const source = value as Record<string, unknown>;
  const kept: Record<string, string> = {};
  const droppedFields: string[] = [];
  for (const key of Object.keys(PRESENTATION_LIMITS) as Array<keyof typeof PRESENTATION_LIMITS>) {
    if (!(key in source)) continue;
    const raw = source[key];
    if (typeof raw !== "string") {
      droppedFields.push(key);
      continue;
    }
    const text = raw.trim();
    if (!text || text.length > PRESENTATION_LIMITS[key]) {
      droppedFields.push(key);
      continue;
    }
    kept[key] = text;
  }
  return { kept: Object.keys(kept).length > 0 ? kept : null, droppedFields };
}

function collectEditorialProduction(
  value: unknown,
  prior: EditorialProductionRecord[],
  preserveUnusable: boolean,
): EditorialProductionRecord[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
  const intents = (value as { intents?: unknown }).intents;
  if (!Array.isArray(intents)) return [];
  const out: EditorialProductionRecord[] = [];
  for (const intent of intents) {
    if (!intent || typeof intent !== "object") continue;
    const intentId = (intent as { id?: unknown }).id;
    if (typeof intentId !== "string" || !intentId.trim()) continue;
    const parameters = (intent as { parameters?: unknown }).parameters;
    if (!parameters || typeof parameters !== "object") continue;
    const operation = (parameters as { pilotageOperation?: unknown }).pilotageOperation;
    if (typeof operation !== "string" || !DECISION_PILOTAGE_OPERATIONS.has(operation)) continue;
    const hasKey = "decisionPresentation" in parameters;
    const report = hasKey
      ? presentationFieldReport(
          (parameters as { decisionPresentation?: unknown }).decisionPresentation,
        )
      : { kept: null, droppedFields: [] as string[] };
    let outcome: EditorialProductionRecord["outcome"] = "ABSENT";
    if (!hasKey) outcome = "ABSENT";
    else if (!report.kept) outcome = "UNUSABLE";
    else if (report.droppedFields.length > 0) outcome = "PARTIAL";
    else outcome = "USABLE";
    out.push({ intentId, outcome, droppedFields: report.droppedFields });
  }
  return out;
}

function presentationForIntent(record: unknown, intentId: string): unknown {
  if (!record || typeof record !== "object" || Array.isArray(record)) return undefined;
  const intents = (record as { intents?: unknown }).intents;
  if (!Array.isArray(intents)) return undefined;
  for (const intent of intents) {
    if (!intent || typeof intent !== "object") continue;
    if ((intent as { id?: unknown }).id !== intentId) continue;
    const parameters = (intent as { parameters?: unknown }).parameters;
    if (!parameters || typeof parameters !== "object") return undefined;
    if (!("decisionPresentation" in parameters)) return undefined;
    return (parameters as { decisionPresentation?: unknown }).decisionPresentation;
  }
  return undefined;
}

function droppedFieldsStillAbsent(presentation: unknown, droppedFields: string[]): boolean {
  if (!presentation || typeof presentation !== "object" || Array.isArray(presentation)) return true;
  const source = presentation as Record<string, unknown>;
  return droppedFields.every((field) => {
    const raw = source[field];
    return typeof raw !== "string" || !raw.trim();
  });
}

/** Keep a server note only when the current object still matches that observation. */
function reconcileStudioEditorialNotes(
  fresh: EditorialProductionRecord[],
  prior: EditorialProductionRecord[],
  record: unknown,
  preservePrior: boolean,
): EditorialProductionRecord[] {
  if (!preservePrior) return fresh;
  return fresh.map((item) => {
    const previous = prior.find((row) => row.intentId === item.intentId);
    if (!previous) return item;
    const presentation = presentationForIntent(record, item.intentId);
    if (
      item.outcome === "ABSENT" &&
      previous.outcome === "UNUSABLE" &&
      presentation == null
    ) {
      return previous;
    }
    if (
      item.outcome === "USABLE" &&
      previous.outcome === "PARTIAL" &&
      previous.droppedFields.length > 0 &&
      droppedFieldsStillAbsent(presentation, previous.droppedFields)
    ) {
      return previous;
    }
    if (
      item.outcome === previous.outcome &&
      item.droppedFields.join("|") === previous.droppedFields.join("|")
    ) {
      return previous;
    }
    return item;
  });
}

function sourceForQualificationParse(
  raw: unknown,
  options?: { preserveServerEditorialNotes?: boolean },
): unknown {
  const prepared = prepareLiveStructuredOutput(raw);
  if (!prepared.value || typeof prepared.value !== "object" || Array.isArray(prepared.value)) {
    return prepared.value;
  }
  const record = { ...(prepared.value as Record<string, unknown>) };
  const prior = Array.isArray(record.editorialProduction)
    ? (record.editorialProduction as EditorialProductionRecord[])
    : [];
  delete record.editorialProduction;
  const notes = reconcileStudioEditorialNotes(
    prepared.editorialProduction,
    prior,
    record,
    options?.preserveServerEditorialNotes === true,
  );
  if (notes.length > 0) record.editorialProduction = notes;
  if (prepared.documentProposalDetachReason) {
    record.documentProposalIsolation = prepared.documentProposalDetachReason;
    delete record.documentProposal;
  } else if (record.documentProposal != null) {
    // A usable proposal and a supplied isolation flag cannot coexist.
    // The flag is not an authority the model may attach to a real proposal.
    delete record.documentProposalIsolation;
  } else if (
    typeof record.documentProposalIsolation !== "string" ||
    !record.documentProposalIsolation.startsWith("DOCUMENT_PROPOSAL_INVALID:")
  ) {
    delete record.documentProposalIsolation;
  }
  return record;
}

export function validateNoraTurnQualification(
  raw: unknown,
  options?: { preserveServerEditorialNotes?: boolean },
): QualificationValidation {
  const parsed = NoraTurnQualificationSchema.safeParse(sourceForQualificationParse(raw, options));
  if (!parsed.success) {
    return { ok: false, reason: `SCHEMA_INVALID:${parsed.error.issues[0]?.message ?? "unknown"}` };
  }
  const q = parsed.data;
  const ids = new Set(q.intents.map((i) => i.id));
  if (ids.size !== q.intents.length) {
    return { ok: false, reason: "DUPLICATE_INTENT_ID" };
  }
  const isolatedRefusals: Array<{ intentId: string; reason: string }> = [];
  for (const intent of q.intents) {
    for (const dep of intent.dependsOn) {
      if (!ids.has(dep)) return { ok: false, reason: `DEPENDENCY_UNKNOWN:${dep}` };
      if (dep === intent.id) return { ok: false, reason: "DEPENDENCY_SELF" };
    }
    if (
      intent.mode === "REQUEST_EFFECT" &&
      PILOTAGE_CAPS.has(intent.capabilityId) &&
      !intent.parameters.pilotageOperation
    ) {
      isolatedRefusals.push({
        intentId: intent.id,
        reason: `PILOTAGE_OPERATION_REQUIRED:${intent.id}`,
      });
      continue;
    }
    if (
      intent.parameters.pilotageOperation &&
      !PILOTAGE_CAPS.has(intent.capabilityId)
    ) {
      return { ok: false, reason: `PILOTAGE_OPERATION_CAPABILITY_MISMATCH:${intent.id}` };
    }
  }
  if (isolatedRefusals.length > 0) {
    const prior = q.intentAdmissionRefusals ?? [];
    const seen = new Set(prior.map((row) => row.intentId));
    q.intentAdmissionRefusals = [
      ...prior,
      ...isolatedRefusals.filter((row) => !seen.has(row.intentId)),
    ];
  }
  // C-03: prior source is authoritative; same-turn proposal must not silently compete.
  if (q.documentSource?.kind === "PRIOR_ASSISTANT_MESSAGE" && q.documentProposal) {
    return { ok: false, reason: "DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT" };
  }
  const graph = new Map(q.intents.map((i) => [i.id, i.dependsOn] as const));
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const dfs = (n: string): boolean => {
    if (visiting.has(n)) return true;
    if (visited.has(n)) return false;
    visiting.add(n);
    for (const d of graph.get(n) ?? []) {
      if (dfs(d)) return true;
    }
    visiting.delete(n);
    visited.add(n);
    return false;
  };
  for (const id of ids) {
    if (dfs(id)) return { ok: false, reason: "DEPENDENCY_CYCLE" };
  }
  // Soft-sanitize visual composition.
  // Strategy A (canonical-v1): declared but unusable → refuse (A7). Never silently
  // fall back to an independent replyDraft as if the composition validated.
  // Legacy (e05 / projection-v1): soft-drop composition; replyDraft remains authority.
  // Omitted visualComposition: narrative-only — leave replyDraft untouched.
  if (q.visualComposition !== undefined) {
    const rawComp = q.visualComposition as { schemaVersion?: string };
    const declaredCanonical = rawComp.schemaVersion === VISUAL_COMPOSITION_SCHEMA;
    const cleaned = parseVisualComposition(q.visualComposition);
    if (cleaned) {
      (q as { visualComposition?: unknown }).visualComposition = cleaned;
      if (cleaned.contentAuthority === "canonical_sections") {
        const derived = deriveReplyDraftFromCanonicalSections(cleaned);
        if (!derived.ok) {
          if (derived.reason === "CV_DERIVE_OVERFLOW") {
            return {
              ok: false,
              reason: `CANONICAL_REPLY_OVERFLOW:${derived.length}>${derived.max}`,
            };
          }
          // CV_DERIVE_EMPTY (anchors-only, whitespace prose, etc.)
          return {
            ok: false,
            reason: `CANONICAL_COMPOSITION_EMPTY:${derived.reason}`,
          };
        }
        (q as { replyDraft: string }).replyDraft = derived.text;
      }
    } else if (declaredCanonical) {
      return { ok: false, reason: "CANONICAL_COMPOSITION_INVALID" };
    } else {
      delete (q as { visualComposition?: unknown }).visualComposition;
    }
  }
  if (q.documentProposalIsolation?.startsWith("DOCUMENT_PROPOSAL_INVALID:")) {
    applyDocumentProposalIsolation(q, q.documentProposalIsolation);
  }
  expandAdmissionDependencyBlocks(q);
  return { ok: true, value: q };
}

/**
 * An isolated governance refusal stays local. Every intent that depends on it,
 * directly or through another blocked intent, is blocked too. The dependsOn
 * edges are not rewritten. A cyclic graph never reaches this step.
 */
function expandAdmissionDependencyBlocks(q: NoraTurnQualification): void {
  const blocked = new Set((q.intentAdmissionRefusals ?? []).map((row) => row.intentId));
  if (blocked.size === 0) return;
  const extra: Array<{ intentId: string; reason: string }> = [];
  let grew = true;
  while (grew) {
    grew = false;
    for (const intent of q.intents) {
      if (blocked.has(intent.id)) continue;
      const via = intent.dependsOn.find((dep) => blocked.has(dep));
      if (!via) continue;
      blocked.add(intent.id);
      extra.push({
        intentId: intent.id,
        reason: `ADMISSION_DEPENDENCY_BLOCKED:${intent.id}:depends_on:${via}`,
      });
      grew = true;
    }
  }
  if (extra.length > 0) {
    q.intentAdmissionRefusals = [...(q.intentAdmissionRefusals ?? []), ...extra];
  }
}

/**
 * Refuse a human act whose structured posture is absent or not established.
 * The pilot message is not read. Dependencies of a refused act stay blocked.
 */
export function refuseUnestablishedHumanActs(q: NoraTurnQualification): void {
  if (q.status !== "QUALIFIED") return;
  const existing = new Set((q.intentAdmissionRefusals ?? []).map((row) => row.intentId));
  const added: Array<{ intentId: string; reason: string }> = [];
  for (const intent of q.intents) {
    if (existing.has(intent.id)) continue;
    if (intent.mode !== "REQUEST_EFFECT") continue;
    const operation = intent.parameters.pilotageOperation;
    if (!operation || !operationAlwaysNeedsExplicitGesture(operation)) continue;
    if (!humanActRequired(operation)) continue;
    added.push({
      intentId: intent.id,
      reason: `HUMAN_ACT_EXPLICIT:${intent.id}`.slice(0, 240),
    });
  }
  if (added.length === 0) return;
  const intended = new Set([
    ...(q.intentAdmissionRefusals ?? []).map((row) => row.intentId),
    ...added.map((row) => row.intentId),
  ]);
  q.intentAdmissionRefusals = [...(q.intentAdmissionRefusals ?? []), ...added].slice(0, 12);
  expandAdmissionDependencyBlocks(q);
  dropUndiagnosedRefusals(q, intended);
}

/** Studio-owned reason kept on the qualification the service actually executes. */
export function documentProposalIsolationReason(
  q: NoraTurnQualification,
): string | null {
  const stored = q.documentProposalIsolation;
  if (typeof stored === "string" && stored.startsWith("DOCUMENT_PROPOSAL_INVALID:")) {
    return stored;
  }
  return null;
}

/**
 * Attach the detach reason to the qualification Studio executes.
 * Documentary intents that needed the proposal are refused. Their dependents
 * stay blocked. No title, body, or merge mode is invented.
 */
export function applyDocumentProposalIsolation(
  q: NoraTurnQualification,
  reason: string | null | undefined,
): NoraTurnQualification {
  if (!reason || !reason.startsWith("DOCUMENT_PROPOSAL_INVALID:")) return q;
  q.documentProposalIsolation = reason.slice(0, 160);
  delete q.documentProposal;
  const existing = new Set((q.intentAdmissionRefusals ?? []).map((row) => row.intentId));
  const added: Array<{ intentId: string; reason: string }> = [];
  for (const intent of q.intents) {
    if (existing.has(intent.id)) continue;
    if (
      !DOCUMENTARY_CAPS.has(intent.capabilityId) ||
      (intent.mode !== "REQUEST_EFFECT" && intent.mode !== "PREPARE")
    ) {
      continue;
    }
    added.push({
      intentId: intent.id,
      reason: `${reason}:${intent.id}`.slice(0, 240),
    });
  }
  if (added.length > 0) {
    const intended = new Set([
      ...(q.intentAdmissionRefusals ?? []).map((row) => row.intentId),
      ...added.map((row) => row.intentId),
    ]);
    q.intentAdmissionRefusals = [...(q.intentAdmissionRefusals ?? []), ...added].slice(0, 12);
    expandAdmissionDependencyBlocks(q);
    dropUndiagnosedRefusals(q, intended);
  }
  return q;
}

export function admittedIntentByCapability(
  q: NoraTurnQualification,
  capabilityId: StudioCapabilityId,
): QualifiedIntentItem | undefined {
  const blocked = refusedIntentIds(q);
  return q.intents.find((intent) => intent.capabilityId === capabilityId && !blocked.has(intent.id));
}

export function unavailableQualification(reason: string, replyDraft = ""): NoraTurnQualification {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "UNAVAILABLE",
    goal: "",
    projectIntention: "",
    desiredOutcome: "",
    initialScope: "",
    proposedProjectName: "",
    intents: [],
    clarifications: [reason.slice(0, LIVE_PROSE_HARD_MAX)],
    replyDraft,
  };
}

/**
 * Protected write intents only. Never widen to PREPARE — D6/D7/D9/publication
 * must stay REQUEST_EFFECT-gated. Documentary PREPARE is handled separately.
 */
export function refusedIntentIds(q: NoraTurnQualification): Set<string> {
  return new Set((q.intentAdmissionRefusals ?? []).map((row) => row.intentId));
}

export function effectIntents(q: NoraTurnQualification): QualifiedIntentItem[] {
  if (q.status !== "QUALIFIED") return [];
  const refused = refusedIntentIds(q);
  return q.intents.filter((i) => i.mode === "REQUEST_EFFECT" && !refused.has(i.id));
}

const DOCUMENTARY_CAPS = new Set<StudioCapabilityId>([
  "d4.create_document",
  "d4.revise_document",
]);

/**
 * D4 create/revise intents that Studio must materialize (write or inspectable
 * candidate). PREPARE is included here so Nora can prepare a note/revision
 * without the Pilote saying « Crée le document D4 » / REQUEST_EFFECT.
 * Does NOT include D6/D7/D9 — those stay on effectIntents only.
 */
export function documentaryMaterializeIntents(
  q: NoraTurnQualification,
): QualifiedIntentItem[] {
  if (q.status !== "QUALIFIED") return [];
  const blocked = refusedIntentIds(q);
  return q.intents.filter(
    (i) =>
      DOCUMENTARY_CAPS.has(i.capabilityId) &&
      (i.mode === "REQUEST_EFFECT" || i.mode === "PREPARE") &&
      !blocked.has(i.id),
  );
}

/** True when effectConditionStatus=OPEN → inspection before conservation. */
export function documentaryInspectionRequired(intent: QualifiedIntentItem): boolean {
  return intent.parameters.effectConditionStatus === "OPEN";
}

export function wantsCapability(
  q: NoraTurnQualification,
  capabilityId: StudioCapabilityId,
): boolean {
  return effectIntents(q).some((i) => i.capabilityId === capabilityId);
}

export function firstEffectParam(
  q: NoraTurnQualification,
  capabilityId: StudioCapabilityId,
  key: keyof QualifiedIntentItem["parameters"],
): string | undefined {
  const hit = effectIntents(q).find((i) => i.capabilityId === capabilityId);
  const v = hit?.parameters?.[key];
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

export function sanitizeProposedLabel(raw: string): string {
  return raw
    .replace(/[*_`#~\[\]()]+/g, " ")
    .replace(/[«»"']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Server-owned S05 turn kind from canonical qualification — not a lexical router. */
export function deriveThreadTurnKind(q: NoraTurnQualification): ThreadTurnKind {
  if (q.status === "UNAVAILABLE") return "INCERTAIN";
  if (q.status === "NEEDS_CLARIFICATION") return "INCERTAIN";
  const effects = effectIntents(q);
  if (effects.length > 0) return "INTENTION_EFFET";
  const cognitive = q.intents.some(
    (i) =>
      i.capabilityId === "d3.converse" ||
      i.capabilityId === "d4.read_knowledge" ||
      i.mode === "EXPLAIN" ||
      i.mode === "EXPLORE",
  );
  if (cognitive && q.intents.length > 0) return "DIALOGUE_INDEPENDANT";
  return "INCERTAIN";
}

export type DurablePilotageBinding = {
  schemaVersion: typeof SEMANTIC_QUALIFICATION_SCHEMA_VERSION;
  intentId: string;
  capabilityId: "d5.pilotage_command" | "d6.human_decision";
  operation: PilotageOperation;
  cycleType?: string;
  toCycleType?: string;
  methodRef?: string;
  methodVersion?: string;
  decisionId?: string;
  objectRef?: string;
  objectVersion?: string;
  statement?: string;
  restrictionKindHint?: string;
  restrictionTargetRefHint?: string;
  objective?: string;
  /** Métier orientation of a proposal. Not the intent summary. */
  trajectoryOrientation?: string;
  /** Structured forecast from durable qualification (PROPOSE_TRAJECTORY). */
  forecastSteps?: Array<{
    order?: number;
    cycleType: string;
    rationale?: string;
    certainty?: "QUALIFIED" | "ENVISIONED" | "HYPOTHESIS";
  }>;
  decisionPresentation?: {
    title?: string;
    summary?: string;
    expressedMotivation?: string;
    contextualAnalysis?: string;
  };
};

function pilotageBindingFromIntent(
  intent: QualifiedIntentItem,
): DurablePilotageBinding | { ambiguous: true; reason: string } {
  const operation = intent.parameters.pilotageOperation;
  if (!operation) {
    return { ambiguous: true, reason: "SEMANTIC_PILOTAGE_OPERATION_MISSING" };
  }
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    intentId: intent.id,
    capabilityId: intent.capabilityId as DurablePilotageBinding["capabilityId"],
    operation,
    cycleType: intent.parameters.cycleType,
    toCycleType: intent.parameters.toCycleType,
    methodRef: intent.parameters.methodRef,
    methodVersion: intent.parameters.methodVersion,
    decisionId: intent.parameters.decisionId,
    objectRef: intent.parameters.objectRef,
    objectVersion: intent.parameters.objectVersion,
    statement: intent.parameters.statement,
    restrictionKindHint: intent.parameters.restrictionKindHint,
    restrictionTargetRefHint: intent.parameters.restrictionTargetRefHint,
    objective:
      operation === "OPEN_CYCLE" || operation === "TRANSITION_CYCLE"
        ? intent.parameters.cycleObjective
        : intent.summary,
    forecastSteps: intent.parameters.forecastSteps,
    trajectoryOrientation:
      operation === "PROPOSE_TRAJECTORY"
        ? intent.parameters.trajectoryOrientation?.trim() || undefined
        : undefined,
    decisionPresentation: intent.parameters.decisionPresentation,
  };
}

/** Stable dependency order among pilotage REQUEST_EFFECT intents (dependsOn within subset). */
export function orderPilotageEffectIntents(
  q: NoraTurnQualification,
  hits: QualifiedIntentItem[],
): QualifiedIntentItem[] {
  const subset = new Set(hits.map((h) => h.id));
  const byId = new Map(q.intents.map((i) => [i.id, i] as const));
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const ordered: string[] = [];
  const visit = (id: string) => {
    if (!subset.has(id) || visited.has(id)) return;
    if (visiting.has(id)) return;
    visiting.add(id);
    for (const dep of byId.get(id)?.dependsOn ?? []) {
      if (subset.has(dep)) visit(dep);
    }
    visiting.delete(id);
    visited.add(id);
    ordered.push(id);
  };
  const stable = [...subset].sort();
  for (const id of stable) visit(id);
  return ordered.map((id) => hits.find((h) => h.id === id)!);
}

/**
 * MP-09 — every admissible pilotage REQUEST_EFFECT intent on the turn, in dependsOn order.
 * Never collapses to fail-closed AMBIGUOUS when multiple D5/D6 intents are present.
 */
export function listPilotageEffectBindings(q: NoraTurnQualification): Array<
  DurablePilotageBinding | { ambiguous: true; reason: string; intentId: string }
> {
  if (q.status !== "QUALIFIED") return [];
  const hits = effectIntents(q).filter((i) => PILOTAGE_CAPS.has(i.capabilityId));
  if (hits.length === 0) return [];
  const ordered = orderPilotageEffectIntents(q, hits);
  return ordered.map((intent) => {
    const binding = pilotageBindingFromIntent(intent);
    if ("ambiguous" in binding) {
      return { ...binding, intentId: intent.id };
    }
    return binding;
  });
}

export function extractPilotageBinding(
  q: NoraTurnQualification,
  select?: { intentId?: string; operation?: string },
): DurablePilotageBinding | { ambiguous: true; reason: string } | null {
  if (q.status !== "QUALIFIED") {
    return { ambiguous: true, reason: `QUALIFICATION_${q.status}` };
  }
  let hits = effectIntents(q).filter((i) => PILOTAGE_CAPS.has(i.capabilityId));
  if (hits.length === 0) return null;
  // Disambiguate multi-intent qualifications by durable intentId / operation.
  if (select?.intentId) {
    hits = hits.filter((i) => i.id === select.intentId);
  }
  if (select?.operation) {
    hits = hits.filter((i) => i.parameters.pilotageOperation === select.operation);
  }
  if (hits.length === 0) {
    return {
      ambiguous: true,
      reason: select?.intentId || select?.operation
        ? "PILOTAGE_INTENT_NOT_IN_QUALIFICATION"
        : "NO_PILOTAGE_EFFECT_INTENTS",
    };
  }
  if (hits.length > 1) {
    return { ambiguous: true, reason: "MULTIPLE_PILOTAGE_EFFECT_INTENTS" };
  }
  const binding = pilotageBindingFromIntent(hits[0]!);
  if ("ambiguous" in binding) return binding;
  return binding;
}

/** Match a requested operation against durable qualification (owner-side). */
export function matchPilotageIntentInQualification(
  q: NoraTurnQualification,
  input: { operation?: string; intentId?: string },
): DurablePilotageBinding | { reject: true; reason: string; reasonCode: string } {
  const binding = extractPilotageBinding(q, {
    intentId: input.intentId,
    operation: input.operation,
  });
  if (binding == null) {
    return {
      reject: true,
      reasonCode: "AMBIGUOUS",
      reason: "Aucune intention pilotage REQUEST_EFFECT dans la qualification durable",
    };
  }
  if ("ambiguous" in binding) {
    return { reject: true, reasonCode: "AMBIGUOUS", reason: binding.reason };
  }
  return binding;
}

/** Projection used by existing D2/D4 mission builders — derived from semantic intents only. */
export type SemanticStudioProjection = {
  wantsProjectCreate: boolean;
  proposedProjectName: string | null;
  wantsFollowOnDocument: boolean;
  pendingDocumentBrief: string | null;
  /**
   * Documentary act projection. `mode` mirrors the Nora intent:
   * - REQUEST_EFFECT → owner write path when authorized
   * - PREPARE → materialize inspectable candidate (revise) or create when
   *   deliverable is clearly requested without OPEN inspection gate
   * Never sourced from D6/D7/D9 PREPARE.
   */
  documentAct:
    | { kind: "NONE" }
    | {
        kind: "CREATE";
        mode: "PREPARE" | "REQUEST_EFFECT";
        inspectionRequired: boolean;
        intentId: string;
      }
    | {
        kind: "REVISE";
        mode: "PREPARE" | "REQUEST_EFFECT";
        inspectionRequired: boolean;
        intentId: string;
        documentHint: string | null;
        sectionHint: string | null;
      };
  publication: {
    wantsPublish: boolean;
    /** Technical plan may be prepared. This is not an authorization to execute. */
    mayPrepare: boolean;
    /** Clear, unconditional REQUEST_EFFECT that the existing conversational path may authorize. */
    mayAuthorize: boolean;
    conditionStatus: StructuredConditionStatus;
    conditionText: string | null;
    needsExplicitPath: boolean;
    path: string | null;
    targetPath: string | null;
    targetBranch: string | null;
    publicationBranch: string | null;
    openPullRequest: boolean | null;
    documentHint: string | null;
    objectRef: string | null;
    repositoryHint: string | null;
    clarify: string | null;
    capabilityId: "d7.prepare_publication" | "d7.dispatch_publication" | "d9.git_integration" | null;
  };
  merge: {
    wantsMerge: boolean;
    prNumber: number | null;
    repositoryHint: string | null;
    clarify: string | null;
    capabilityId: "d7.merge_publication" | null;
    conditionStatus: StructuredConditionStatus;
    conditionText: string | null;
  };
  simpleDialogue: boolean;
};

export type StructuredConditionStatus =
  | "NONE"
  | "OPEN"
  | "SATISFIED"
  | "UNVERIFIABLE"
  | "UNQUALIFIED";

/**
 * Only an explicit NONE is the qualified absence of a condition.
 * A missing status is not that absence. SATISFIED is not a proof.
 */
export function structuredEffectCondition(parameters: {
  effectCondition?: string | null;
  effectConditionStatus?: string | null;
}): { status: StructuredConditionStatus; text: string | null; blocksImmediate: boolean } {
  const text = parameters.effectCondition?.trim() || null;
  const raw = parameters.effectConditionStatus?.trim() || null;
  const known =
    raw === "NONE" || raw === "OPEN" || raw === "SATISFIED" || raw === "UNVERIFIABLE";
  let status: StructuredConditionStatus;
  if (raw == null) status = "UNQUALIFIED";
  else if (!known || (raw === "NONE" && text)) status = "OPEN";
  else status = raw;
  return {
    status,
    text: status === "NONE" ? null : text,
    blocksImmediate: status !== "NONE",
  };
}

export function projectStudioEffects(q: NoraTurnQualification): SemanticStudioProjection {
  const effects = effectIntents(q);
  // Documentary PREPARE|REQUEST_EFFECT — materialize path (not D6/D7/D9).
  const documentary = documentaryMaterializeIntents(q);
  const createProject = effects.find((i) => i.capabilityId === "d2.create_project");
  // Prefer REQUEST_EFFECT over PREPARE when both present; revise over create.
  const reviseDoc =
    documentary.find(
      (i) => i.capabilityId === "d4.revise_document" && i.mode === "REQUEST_EFFECT",
    ) ??
    documentary.find((i) => i.capabilityId === "d4.revise_document");
  const createDoc =
    documentary.find(
      (i) => i.capabilityId === "d4.create_document" && i.mode === "REQUEST_EFFECT",
    ) ??
    documentary.find((i) => i.capabilityId === "d4.create_document");
  // Follow-on create after project: only REQUEST_EFFECT create counts for gate
  // (PREPARE create alone must not defer behind an unresolved D2).
  const createDocEffect = effects.find((i) => i.capabilityId === "d4.create_document");
  const preparePub = effects.find((i) => i.capabilityId === "d7.prepare_publication");
  const dispatchPub = effects.find((i) => i.capabilityId === "d7.dispatch_publication");
  const gitPub = effects.find((i) => i.capabilityId === "d9.git_integration");
  const mergePub = effects.find((i) => i.capabilityId === "d7.merge_publication");
  // Prefer prepare over dispatch over generic git — not interchangeable.
  // Merge is never implied by publication intents.
  const publish = preparePub ?? dispatchPub ?? gitPub ?? null;
  const publishCapability = publish
    ? (publish.capabilityId as SemanticStudioProjection["publication"]["capabilityId"])
    : null;

  const wantsProjectCreate = Boolean(createProject);
  const fromIntent = createProject?.parameters.projectName
    ? sanitizeProposedLabel(createProject.parameters.projectName) || null
    : null;
  const fromEnvelope = q.proposedProjectName?.trim()
    ? sanitizeProposedLabel(q.proposedProjectName) || null
    : null;
  const proposedProjectName = fromIntent || fromEnvelope;

  const wantsFollowOnDocument = Boolean(
    wantsProjectCreate &&
      createDocEffect &&
      createProject &&
      createDocEffect.dependsOn.includes(createProject.id),
  );

  // Follow-on D4 after D2: defer immediate documentAct until Pilot create.
  // Immediate CREATE/REVISE when PREPARE or REQUEST_EFFECT documentary intent.
  let documentAct: SemanticStudioProjection["documentAct"] = { kind: "NONE" };
  if (!wantsFollowOnDocument) {
    if (reviseDoc) {
      const mode = reviseDoc.mode === "REQUEST_EFFECT" ? "REQUEST_EFFECT" : "PREPARE";
      documentAct = {
        kind: "REVISE",
        mode,
        inspectionRequired:
          documentaryInspectionRequired(reviseDoc) || mode === "PREPARE",
        intentId: reviseDoc.id,
        documentHint: reviseDoc.parameters.documentHint ?? null,
        sectionHint: reviseDoc.parameters.sectionHint ?? null,
      };
    } else if (createDoc) {
      const mode = createDoc.mode === "REQUEST_EFFECT" ? "REQUEST_EFFECT" : "PREPARE";
      documentAct = {
        kind: "CREATE",
        mode,
        inspectionRequired: documentaryInspectionRequired(createDoc),
        intentId: createDoc.id,
      };
    }
  }

  const pendingDocumentBrief = wantsFollowOnDocument
    ? (createDocEffect?.summary ||
        createDocEffect?.parameters.notes ||
        createDocEffect?.parameters.documentHint ||
        createDoc?.summary ||
        createDoc?.parameters.documentHint ||
        null)
    : null;

  const path = publish?.parameters.publicationPath?.trim() || publish?.parameters.pathHint?.trim() || null;
  const publicationCondition = structuredEffectCondition(publish?.parameters ?? {});
  const publicationMode = publish?.mode;
  const publicationIsWrite =
    publish?.capabilityId === "d7.prepare_publication" ||
    publish?.capabilityId === "d7.dispatch_publication";
  const mayPrepare = Boolean(
    publicationIsWrite && (publicationMode === "PREPARE" || publicationMode === "REQUEST_EFFECT"),
  );
  const mayAuthorize = Boolean(
    mayPrepare && publicationMode === "REQUEST_EFFECT" && !publicationCondition.blocksImmediate,
  );
  const publication = {
    wantsPublish: mayPrepare,
    mayPrepare,
    mayAuthorize,
    conditionStatus: publicationCondition.status,
    conditionText: publicationCondition.text,
    needsExplicitPath: Boolean(publish) && !path,
    path,
    targetPath: path,
    targetBranch: publish?.parameters.baseBranch?.trim() || null,
    publicationBranch: publish?.parameters.publicationBranch?.trim() || null,
    openPullRequest:
      publish?.parameters.openPullRequest === "true"
        ? true
        : publish?.parameters.openPullRequest === "false"
          ? false
          : null,
    documentHint:
      publish?.parameters.documentHint?.trim() ||
      reviseDoc?.parameters.documentHint?.trim() ||
      null,
    objectRef: publish?.parameters.objectRef?.trim() || null,
    repositoryHint: publish?.parameters.repositoryFullName?.trim() || null,
    clarify: publish && !path ? "Chemin de publication Git manquant." : null,
    capabilityId: publishCapability,
  };

  const mergePrRaw = mergePub?.parameters.prNumber;
  const mergePr =
    typeof mergePrRaw === "number" && Number.isFinite(mergePrRaw) && mergePrRaw > 0
      ? Math.trunc(mergePrRaw)
      : null;
  const mergeRepo = mergePub?.parameters.repositoryFullName?.trim() || null;
  const mergeCondition = structuredEffectCondition(mergePub?.parameters ?? {});
  const conditionText = mergeCondition.text;
  const conditionStatus = mergeCondition.status;
  // Open condition ⇒ no immediate merge effect from projection.
  const mergeWantsImmediate = Boolean(mergePub) && !mergeCondition.blocksImmediate;
  const mergeClarify =
    mergePub && !mergePr
      ? "Numéro de PR documentaire manquant pour le merge."
      : mergePub && conditionStatus === "OPEN"
        ? conditionText || "Condition de merge ouverte — précision ou preuve requise."
        : mergePub && conditionStatus === "UNVERIFIABLE"
          ? conditionText || "Condition de merge non vérifiable — aucun effet."
          : mergePub && conditionStatus === "SATISFIED"
            ? "Condition déclarée satisfaite sans preuve Studio — aucun effet inventé."
            : null;
  const merge = {
    wantsMerge: mergeWantsImmediate,
    prNumber: mergePr,
    repositoryHint: mergeRepo,
    clarify: mergeClarify,
    capabilityId: mergePub ? ("d7.merge_publication" as const) : null,
    conditionStatus,
    conditionText,
  };

  const simpleDialogue =
    !wantsProjectCreate &&
    documentAct.kind === "NONE" &&
    !publication.wantsPublish &&
    !merge.wantsMerge &&
    !effects.some(
      (i) => PILOTAGE_CAPS.has(i.capabilityId) || i.capabilityId === "d4.record_knowledge",
    );

  return {
    wantsProjectCreate,
    proposedProjectName,
    wantsFollowOnDocument,
    pendingDocumentBrief: pendingDocumentBrief?.slice(0, 400) ?? null,
    documentAct,
    publication,
    merge,
    simpleDialogue,
  };
}

export type KnowledgeCapitalisationProposal = {
  intentId: string;
  kind: z.infer<typeof KnowledgeRecordKindSchema> | "RELATION";
  statement: string;
  epistemic: z.infer<typeof KnowledgeEpistemicSchema>;
  subjectTitle?: string;
  subjectId?: string;
  parentSubjectId?: string;
  continuityReason?: string;
  supersedesAcquisId?: string;
  knowledgeRelation?: "DISTINCT" | "EQUIVALENT" | "COMPLEMENT" | "CONTRADICTION" | "REVISION";
  equivalentAcquisId?: string;
  resolvesOpenPointId?: string;
  revisesOpenPointId?: string;
  relevantAcquisIds?: string[];
  relevantOpenPointIds?: string[];
  openPointTitle?: string;
  subjectOrganization?: "MERGE" | "SPLIT" | "DETACH";
  mergeSourceSubjectId?: string;
  sourceMessageIds?: string[];
  sourceImportedSourceIds?: string[];
  materialContradiction?: {
    leftRef: string;
    rightRef: string;
    reason: string;
    scope?: string;
    disposition: "OPEN" | "RESOLVED";
    resolutionProof?: string;
    resolutionQualification?: "FACTUAL" | "NOT_RESOLUTIVE" | "AUTHORITY";
    resolutionSourceIds?: string[];
  };
};

/**
 * Typed D4 continuity proposals from Nora qualification — never HumanDecision.
 *
 * Gate: only QUALIFIED + REQUEST_EFFECT + d4.record_knowledge.
 * EXPLAIN/EXPLORE/PREPARE intents are conversational only (TEMP-05).
 * Document/D6/Git REQUEST_EFFECT paths remain separate; this extractor never
 * loosens those capabilities.
 */
/**
 * Normalize legacy / acquis-kind aliases onto the D4 proposal enum.
 * KnowledgeKind FACT|HYPOTHESIS|… is the *record* kind inside ACQUIS, not the proposal kind.
 */
export function normalizeKnowledgeRecordKind(
  raw: string | undefined | null,
): z.infer<typeof KnowledgeRecordKindSchema> | null {
  if (!raw) return null;
  const u = raw.trim().toUpperCase();
  if (u === "ACQUIS" || u === "OPEN_POINT" || u === "SUBJECT") {
    return u as z.infer<typeof KnowledgeRecordKindSchema>;
  }
  // Legacy / mistaken aliases for record_knowledge acquis proposals.
  if (
    u === "FACT" ||
    u === "HYPOTHESIS" ||
    u === "RECOMMENDATION" ||
    u === "LIMIT" ||
    u === "KNOWLEDGE"
  ) {
    return "ACQUIS";
  }
  return null;
}

function importedSourceIdsFromIntent(intent: NoraTurnQualification["intents"][number]): string[] | undefined {
  const ids = [
    ...(intent.parameters.sourceImportedSourceIds ?? []),
    ...(intent.sourceEvidence ?? []),
  ]
    .map((id) => id.trim())
    .filter((id) => id.startsWith("src_"));
  const unique = [...new Set(ids)];
  return unique.length > 0 ? unique : undefined;
}

export function extractKnowledgeProposals(
  q: NoraTurnQualification,
): KnowledgeCapitalisationProposal[] {
  if (q.status !== "QUALIFIED") return [];
  const out: KnowledgeCapitalisationProposal[] = [];
  for (const intent of effectIntents(q)) {
    if (intent.capabilityId !== "d4.record_knowledge") continue;
    const kind = normalizeKnowledgeRecordKind(intent.parameters.knowledgeKind);
    const statement = (intent.parameters.knowledgeStatement ?? intent.summary ?? "").trim();
    const rawRelation = intent.parameters.materialContradiction;
    const materialContradiction = rawRelation
      ? {
          leftRef: rawRelation.leftRef.trim(),
          rightRef: rawRelation.rightRef.trim(),
          reason: rawRelation.reason.trim(),
          scope: rawRelation.scope?.trim() || undefined,
          disposition: rawRelation.disposition,
          resolutionProof: rawRelation.resolutionProof?.trim() || undefined,
          resolutionQualification: rawRelation.resolutionQualification,
          resolutionSourceIds: rawRelation.resolutionSourceIds?.map((id) => id.trim()).filter(Boolean),
        }
      : undefined;
    if (kind && statement.length >= 12) {
      out.push({
        intentId: intent.id,
        kind,
        statement: statement.slice(0, 5000),
        epistemic: intent.parameters.epistemic ?? "hypothesized",
        subjectTitle: intent.parameters.subjectTitle?.trim() || undefined,
        subjectId: intent.parameters.subjectId?.trim() || undefined,
        parentSubjectId: intent.parameters.parentSubjectId?.trim() || undefined,
        continuityReason: intent.parameters.continuityReason?.trim() || undefined,
        supersedesAcquisId: intent.parameters.supersedesAcquisId?.trim() || undefined,
        knowledgeRelation: intent.parameters.knowledgeRelation,
        equivalentAcquisId: intent.parameters.equivalentAcquisId?.trim() || undefined,
        resolvesOpenPointId: intent.parameters.resolvesOpenPointId?.trim() || undefined,
        revisesOpenPointId: intent.parameters.revisesOpenPointId?.trim() || undefined,
        relevantAcquisIds: intent.parameters.relevantAcquisIds?.filter(Boolean),
        relevantOpenPointIds: intent.parameters.relevantOpenPointIds?.filter(Boolean),
        openPointTitle: intent.parameters.openPointTitle?.trim() || undefined,
        subjectOrganization: intent.parameters.subjectOrganization,
        mergeSourceSubjectId: intent.parameters.mergeSourceSubjectId?.trim() || undefined,
        sourceMessageIds: intent.parameters.sourceMessageIds?.map((id) => id.trim()).filter(Boolean),
        sourceImportedSourceIds: importedSourceIdsFromIntent(intent),
        materialContradiction,
      });
      continue;
    }
    if (!materialContradiction) continue;
    out.push({
      intentId: intent.id,
      kind: "RELATION",
      statement: materialContradiction.reason.slice(0, 5000),
      epistemic: intent.parameters.epistemic ?? "hypothesized",
      subjectId: intent.parameters.subjectId?.trim() || undefined,
      continuityReason: intent.parameters.continuityReason?.trim() || undefined,
      sourceMessageIds: intent.parameters.sourceMessageIds?.map((id) => id.trim()).filter(Boolean),
      sourceImportedSourceIds: importedSourceIdsFromIntent(intent),
      materialContradiction,
    });
  }
  return out;
}

/** Counts for OBS — codes only, never statement bodies. */
export function summarizeKnowledgeProposals(
  proposals: KnowledgeCapitalisationProposal[],
): {
  proposal_present: boolean;
  proposal_count: number;
  subject_count: number;
  acquis_count: number;
  open_point_count: number;
} {
  let subject_count = 0;
  let acquis_count = 0;
  let open_point_count = 0;
  for (const p of proposals) {
    if (p.kind === "SUBJECT") subject_count += 1;
    else if (p.kind === "ACQUIS") acquis_count += 1;
    else if (p.kind === "OPEN_POINT") open_point_count += 1;
  }
  return {
    proposal_present: proposals.length > 0,
    proposal_count: proposals.length,
    subject_count,
    acquis_count,
    open_point_count,
  };
}

/** Nora-preferred resource ids for context selection (non-authoritative). */
export function extractKnowledgeSelectionHints(q: NoraTurnQualification): {
  acquisIds: string[];
  openPointIds: string[];
  subjectIds: string[];
} {
  const acquisIds: string[] = [];
  const openPointIds: string[] = [];
  const subjectIds: string[] = [];
  if (q.status !== "QUALIFIED") return { acquisIds, openPointIds, subjectIds };
  for (const intent of q.intents) {
    for (const id of intent.parameters.relevantAcquisIds ?? []) {
      if (id && !acquisIds.includes(id)) acquisIds.push(id);
    }
    for (const id of intent.parameters.relevantOpenPointIds ?? []) {
      if (id && !openPointIds.includes(id)) openPointIds.push(id);
    }
    for (const id of intent.parameters.relevantSubjectIds ?? []) {
      if (id && !subjectIds.includes(id)) subjectIds.push(id);
    }
  }
  return { acquisIds, openPointIds, subjectIds };
}

export function mergeQualificationIntoResultJson(
  existingJson: string | null | undefined,
  terminalPayload: Record<string, unknown>,
): string {
  let semanticQualification: unknown;
  let semanticQualificationStashedAt: unknown;
  if (existingJson) {
    try {
      const prev = JSON.parse(existingJson) as Record<string, unknown>;
      semanticQualification = prev.semanticQualification;
      semanticQualificationStashedAt = prev.semanticQualificationStashedAt;
    } catch {
      /* ignore */
    }
  }
  const merged = {
    ...terminalPayload,
    ...(semanticQualification !== undefined ? { semanticQualification } : {}),
    ...(semanticQualificationStashedAt !== undefined
      ? { semanticQualificationStashedAt }
      : {}),
  };
  return JSON.stringify(merged);
}
