import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  timestamp,
  integer,
  uniqueIndex,
  index,
  boolean,
  jsonb,
  uuid,
  bigint,
  numeric,
  customType,
} from "drizzle-orm/pg-core";

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return "bytea";
  },
});

/** D1 — Studio pilot identity (internal stable id). */
export const pilots = pgTable(
  "pilots",
  {
    id: text("id").primaryKey(),
    githubUserId: text("github_user_id"),
    displayName: text("display_name").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("pilots_github_user_id_uidx").on(t.githubUserId)],
);

/** Better Auth core tables (minimal subset used with drizzle adapter). */
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  githubLogin: text("github_login"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  pilotId: text("pilot_id").references(() => pilots.id),
});

export const sessions = pgTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => users.id),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    authMode: text("auth_mode").notNull().default("unknown"),
  },
  (t) => [index("sessions_user_id_idx").on(t.userId)],
);

export const accounts = pgTable("accounts", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const verifications = pgTable("verifications", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** D2 — durable preparation without project. */
export const preparations = pgTable(
  "preparations",
  {
    id: text("id").primaryKey(),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    status: text("status").notNull().default("OPEN"), // OPEN | ATTACHED
    creationRevision: integer("creation_revision").notNull().default(1),
    previewName: text("preview_name").notNull().default(""),
    previewSummary: text("preview_summary").notNull().default(""),
    title: text("title"),
    titleSource: text("title_source").notNull().default("NONE"),
    titleRevision: integer("title_revision").notNull().default(0),
    titleSourceTurnId: text("title_source_turn_id"),
    titleIntentionKey: text("title_intention_key"),
    /** D2 PreparationProjection v1 JSON snapshot — additive; null = legacy/partial. */
    projectionJson: jsonb("projection_json").$type<Record<string, unknown> | null>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("preparations_owner_idx").on(t.ownerPilotId)],
);

export const projects = pgTable(
  "projects",
  {
    id: text("id").primaryKey(),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    name: text("name").notNull(),
    nameRevision: integer("name_revision").notNull().default(0),
    nameIntentionKey: text("name_intention_key"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("projects_owner_idx").on(t.ownerPilotId)],
);

export const preparationProjectLinks = pgTable(
  "preparation_project_links",
  {
    preparationId: text("preparation_id")
      .primaryKey()
      .references(() => preparations.id),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    attachedAt: timestamp("attached_at", { withTimezone: true }).notNull().defaultNow(),
    /** P0-04 — true only for creates after Ensemble 07 qualification capability. Legacy = false. */
    initialQualificationExpected: boolean("initial_qualification_expected").notNull().default(false),
  },
);

export const createProjectCommands = pgTable(
  "create_project_commands",
  {
    id: text("id").primaryKey(),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    idempotencyKey: text("idempotency_key").notNull(),
    fingerprint: text("fingerprint").notNull(),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    result: text("result").notNull(), // CREATED | ALREADY_CREATED | CONFLICT | ...
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("create_project_commands_pilot_key_uidx").on(t.pilotId, t.idempotencyKey),
  ],
);

/** D3 — conversation / messages. */
export const conversations = pgTable(
  "conversations",
  {
    id: text("id").primaryKey(),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("conversations_prep_idx").on(t.preparationId)],
);

export const messages = pgTable(
  "messages",
  {
    id: text("id").primaryKey(),
    conversationId: text("conversation_id")
      .notNull()
      .references(() => conversations.id),
    role: text("role").notNull(), // user | assistant | system
    content: text("content").notNull(),
    status: text("status").notNull(), // COMPLETE | FAILED | INTERRUPTED | UNKNOWN | PENDING
    generationId: text("generation_id"),
    ordinal: integer("ordinal").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("messages_conversation_idx").on(t.conversationId),
    uniqueIndex("messages_conversation_ordinal_uidx").on(t.conversationId, t.ordinal),
  ],
);

/**
 * D3 — durable turn command for full-turn idempotence.
 * Uniqueness: (conversation_id, client_turn_key). Short lock only around reservation.
 */
export const conversationTurnCommands = pgTable(
  "conversation_turn_commands",
  {
    id: text("id").primaryKey(),
    conversationId: text("conversation_id")
      .notNull()
      .references(() => conversations.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    clientTurnKey: text("client_turn_key").notNull(),
    requestFingerprint: text("request_fingerprint").notNull(),
    operationId: text("operation_id").notNull(),
    status: text("status").notNull(),
    ordinalUser: integer("ordinal_user"),
    ordinalAssistant: integer("ordinal_assistant"),
    userMessageId: text("user_message_id"),
    assistantMessageId: text("assistant_message_id"),
    generationId: text("generation_id"),
    resultJson: text("result_json"),
    errorCategory: text("error_category"),
    /** Ownership fence — invalidated on reconcile; required for terminal CAS / D4 gates. */
    ownerToken: text("owner_token"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("conversation_turn_commands_conv_key_uidx").on(t.conversationId, t.clientTurnKey),
    uniqueIndex("conversation_turn_commands_operation_uidx").on(t.operationId),
    index("conversation_turn_commands_conv_status_idx").on(t.conversationId, t.status),
  ],
);

/** D4 — documents / revisions. */
export const documents = pgTable(
  "documents",
  {
    id: text("id").primaryKey(),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    title: text("title").notNull(),
    creationCorrelationKey: text("creation_correlation_key"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("documents_prep_idx").on(t.preparationId)],
);

export const documentRevisions = pgTable(
  "document_revisions",
  {
    id: text("id").primaryKey(),
    documentId: text("document_id")
      .notNull()
      .references(() => documents.id),
    revisionNumber: integer("revision_number").notNull(),
    contentMarkdown: text("content_markdown").notNull(),
    status: text("status").notNull(), // SAVING | AVAILABLE | FAILED | UNKNOWN
    baseRevisionId: text("base_revision_id"),
    correlationKey: text("correlation_key"),
    provenanceJson: text("provenance_json").notNull().default("{}"),
    scope: text("scope").notNull().default("document"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("document_revisions_doc_rev_uidx").on(t.documentId, t.revisionNumber),
  ],
);

/** D4 — knowledge subjects / acquis / open points (ML2). */
export const knowledgeSubjects = pgTable(
  "knowledge_subjects",
  {
    id: text("id").primaryKey(),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    parentSubjectId: text("parent_subject_id"),
    title: text("title").notNull(),
    status: text("status").notNull().default("ACTIVE"),
    originatedFromSubjectId: text("originated_from_subject_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("knowledge_subjects_prep_idx").on(t.preparationId)],
);

export const knowledgeAcquis = pgTable(
  "knowledge_acquis",
  {
    id: text("id").primaryKey(),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    subjectId: text("subject_id").references(() => knowledgeSubjects.id),
    kind: text("kind").notNull().default("FACT"),
    statement: text("statement").notNull(),
    provenanceJson: text("provenance_json").notNull().default("{}"),
    status: text("status").notNull().default("CURRENT"),
    supersedesAcquisId: text("supersedes_acquis_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("knowledge_acquis_prep_idx").on(t.preparationId)],
);

export const knowledgeOpenPoints = pgTable(
  "knowledge_open_points",
  {
    id: text("id").primaryKey(),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    subjectId: text("subject_id").references(() => knowledgeSubjects.id),
    statement: text("statement").notNull(),
    status: text("status").notNull().default("OPEN"),
    provenanceJson: text("provenance_json").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("knowledge_open_points_prep_idx").on(t.preparationId)],
);

export const knowledgeSubjectEvents = pgTable(
  "knowledge_subject_events",
  {
    id: text("id").primaryKey(),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    subjectId: text("subject_id")
      .notNull()
      .references(() => knowledgeSubjects.id),
    eventType: text("event_type").notNull(),
    payloadJson: text("payload_json").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("knowledge_subject_events_subject_idx").on(t.subjectId)],
);

/** D4 — immutable subject synthesis revisions (Journal §16A). */
export const knowledgeSubjectSummaryRevisions = pgTable(
  "knowledge_subject_summary_revisions",
  {
    id: text("id").primaryKey(),
    subjectId: text("subject_id")
      .notNull()
      .references(() => knowledgeSubjects.id),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    revisionNumber: integer("revision_number").notNull(),
    summaryMarkdown: text("summary_markdown").notNull(),
    provenanceJson: text("provenance_json").notNull().default("{}"),
    operationId: text("operation_id"),
    idempotencyKey: text("idempotency_key"),
    expectedRevision: integer("expected_revision"),
    sourceFingerprint: text("source_fingerprint"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("knowledge_subject_summary_revisions_subj_rev_uidx").on(
      t.subjectId,
      t.revisionNumber,
    ),
    index("knowledge_subject_summary_revisions_subj_idx").on(t.subjectId),
  ],
);

/** D4 — open-point factual lifecycle events. */
export const knowledgeOpenPointEvents = pgTable(
  "knowledge_open_point_events",
  {
    id: text("id").primaryKey(),
    openPointId: text("open_point_id")
      .notNull()
      .references(() => knowledgeOpenPoints.id),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    eventType: text("event_type").notNull(),
    reason: text("reason").notNull().default(""),
    actorKind: text("actor_kind").notNull().default("system"),
    provenanceJson: text("provenance_json").notNull().default("{}"),
    operationId: text("operation_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("knowledge_open_point_events_point_idx").on(t.openPointId)],
);

/** D6 — human decisions (authority). Revisions never delete the prior act. */
export const humanDecisions = pgTable(
  "human_decisions",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    sourceKind: text("source_kind").notNull(),
    sourceRef: text("source_ref").notNull(),
    kind: text("kind").notNull(),
    objectRef: text("object_ref").notNull().default(""),
    scope: text("scope").notNull().default("PROJECT"),
    statement: text("statement").notNull().default(""),
    state: text("state").notNull(), // APPLICABLE | REVISED | REVOKED | SUPERSEDED
    effectConditions: text("effect_conditions"),
    /** Verified excerpts of the pilot message. Null means historical, not false. */
    humanExpressionAnchor: text("human_expression_anchor"),
    supersedesDecisionId: text("supersedes_decision_id"),
    revokesDecisionId: text("revokes_decision_id"),
    liftsRestrictionId: text("lifts_restriction_id"),
    effectiveAt: timestamp("effective_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("human_decisions_project_idx").on(t.projectId)],
);

/** D4 — immutable decision explanation revisions (narrative only; after human_decisions). */
export const knowledgeDecisionExplanationRevisions = pgTable(
  "knowledge_decision_explanation_revisions",
  {
    id: text("id").primaryKey(),
    decisionId: text("decision_id")
      .notNull()
      .references(() => humanDecisions.id),
    preparationId: text("preparation_id").references(() => preparations.id),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    revisionNumber: integer("revision_number").notNull(),
    officialDecisionFingerprint: text("official_decision_fingerprint").notNull(),
    explanationMarkdown: text("explanation_markdown").notNull(),
    provenanceJson: text("provenance_json").notNull().default("{}"),
    operationId: text("operation_id"),
    idempotencyKey: text("idempotency_key"),
    expectedRevision: integer("expected_revision"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("knowledge_decision_explanation_revisions_dec_rev_uidx").on(
      t.decisionId,
      t.revisionNumber,
    ),
    index("knowledge_decision_explanation_revisions_dec_idx").on(t.decisionId),
  ],
);

/** D5 — trajectory revisions. PROPOSED is not authority; RETAINED points at a D6 act. */
export const trajectoryRevisions = pgTable(
  "trajectory_revisions",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    revisionNumber: integer("revision_number").notNull(),
    status: text("status").notNull(), // PROPOSED | RETAINED | SUPERSEDED
    orientation: text("orientation").notNull(),
    sourceKind: text("source_kind").notNull(),
    sourceRef: text("source_ref").notNull().default(""),
    decisionId: text("decision_id").references(() => humanDecisions.id),
    /** Structured sequential cycle forecast (Ensemble 07). */
    forecastJson: jsonb("forecast_json"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("trajectory_revisions_project_rev_uidx").on(t.projectId, t.revisionNumber),
    index("trajectory_revisions_project_idx").on(t.projectId),
  ],
);

/** D5/D3 — one durable initial trajectory qualification per project (Ensemble 07). */
export const trajectoryQualificationOperations = pgTable(
  "trajectory_qualification_operations",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    status: text("status").notNull(),
    phase: text("phase").notNull(),
    version: integer("version").notNull().default(1),
    inputFingerprint: text("input_fingerprint").notNull().default(""),
    trajectoryRevisionId: text("trajectory_revision_id").references(() => trajectoryRevisions.id),
    assistantMessageId: text("assistant_message_id"),
    resultJson: jsonb("result_json"),
    errorCode: text("error_code"),
    ownerToken: text("owner_token"),
    claimedAt: timestamp("claimed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("trajectory_qualification_operations_project_uidx").on(t.projectId),
    index("trajectory_qualification_operations_preparation_idx").on(t.preparationId),
    index("trajectory_qualification_operations_status_idx").on(t.status),
  ],
);

/** D5 — lockable project revision. Missing row means revision 0 (no cycle created with the project). */
export const projectPilotageState = pgTable("project_pilotage_state", {
  projectId: text("project_id")
    .primaryKey()
    .references(() => projects.id),
  revision: integer("revision").notNull().default(0),
  currentTrajectoryRevisionId: text("current_trajectory_revision_id").references(
    () => trajectoryRevisions.id,
  ),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** D5 — cycles. At most one ACTIVE per project (partial unique index). */
export const projectCycles = pgTable(
  "project_cycles",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    cycleType: text("cycle_type").notNull(),
    objective: text("objective").notNull(),
    status: text("status").notNull(), // ACTIVE | CLOSED
    revision: integer("revision").notNull().default(1),
    openedAt: timestamp("opened_at", { withTimezone: true }).notNull().defaultNow(),
    closedAt: timestamp("closed_at", { withTimezone: true }),
    openDecisionId: text("open_decision_id").references(() => humanDecisions.id),
    closeDecisionId: text("close_decision_id").references(() => humanDecisions.id),
    ckiId: text("cki_id"),
    ckiPinnedVersion: text("cki_pinned_version"),
    ckiContentDigest: text("cki_content_digest"),
    ckiManifestRef: text("cki_manifest_ref"),
    ckiPinOrigin: text("cki_pin_origin"),
    balanceNote: text("balance_note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("project_cycles_one_active_uidx").on(t.projectId).where(sql`status = 'ACTIVE'`),
    index("project_cycles_project_idx").on(t.projectId),
  ],
);

/** D5 — method applications. One current row per (project, scope). */
export const methodApplications = pgTable(
  "method_applications",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    methodRef: text("method_ref").notNull(),
    methodVersion: text("method_version").notNull(),
    scope: text("scope").notNull().default("PROJECT"),
    decisionId: text("decision_id")
      .notNull()
      .references(() => humanDecisions.id),
    effectiveFrom: timestamp("effective_from", { withTimezone: true }).notNull().defaultNow(),
    effectiveUntil: timestamp("effective_until", { withTimezone: true }),
    closeReason: text("close_reason"),
    isCurrent: boolean("is_current").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("method_applications_current_uidx")
      .on(t.projectId, t.scope)
      .where(sql`is_current = true`),
    index("method_applications_project_idx").on(t.projectId),
  ],
);

/** D6 — restrictions. Lifting is a distinct act; rows are not deleted. */
export const governanceRestrictions = pgTable(
  "governance_restrictions",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    targetKind: text("target_kind").notNull(),
    targetRef: text("target_ref").notNull().default("*"),
    effect: text("effect").notNull().default("BLOCK"),
    originDecisionId: text("origin_decision_id")
      .notNull()
      .references(() => humanDecisions.id),
    liftDecisionId: text("lift_decision_id").references(() => humanDecisions.id),
    status: text("status").notNull(), // ACTIVE | LIFTED
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    liftedAt: timestamp("lifted_at", { withTimezone: true }),
  },
  (t) => [index("governance_restrictions_project_idx").on(t.projectId, t.status)],
);

/**
 * D5/D6 — business command.
 * Client key and human intent are unique. No PARTIAL status: internal CLOSE+OPEN share one commit.
 */
export const businessCommands = pgTable(
  "business_commands",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    actorPilotId: text("actor_pilot_id")
      .notNull()
      .references(() => pilots.id),
    clientCommandKey: text("client_command_key").notNull(),
    fingerprint: text("fingerprint").notNull(),
    sourceKind: text("source_kind").notNull(),
    sourceRef: text("source_ref").notNull(),
    sourceActionKey: text("source_action_key").notNull(),
    operation: text("operation").notNull(),
    expectedRevision: integer("expected_revision").notNull(),
    stateRevision: integer("state_revision"),
    status: text("status").notNull(), // APPLIED | REJECTED
    resultJson: text("result_json").notNull().default("{}"),
    decisionId: text("decision_id").references(() => humanDecisions.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("business_commands_client_key_uidx").on(
      t.projectId,
      t.actorPilotId,
      t.clientCommandKey,
    ),
    uniqueIndex("business_commands_human_intent_uidx").on(
      t.projectId,
      t.sourceKind,
      t.sourceRef,
      t.sourceActionKey,
    ),
    index("business_commands_project_idx").on(t.projectId),
  ],
);

/** Observable effects of one committed command. A transition stores CLOSE and OPEN together. */
export const businessCommandEffects = pgTable(
  "business_command_effects",
  {
    id: text("id").primaryKey(),
    commandId: text("command_id")
      .notNull()
      .references(() => businessCommands.id),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    effectKind: text("effect_kind").notNull(),
    targetRef: text("target_ref").notNull(),
    outcome: text("outcome").notNull(),
    ordinal: integer("ordinal").notNull(),
    detailJson: text("detail_json").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("business_command_effects_command_ordinal_uidx").on(t.commandId, t.ordinal),
    index("business_command_effects_command_idx").on(t.commandId),
  ],
);

/** D9 — GitHub App / integration authorization (pilot-scoped; not a D6 mandate). */
export const integrationAuthorizations = pgTable(
  "integration_authorizations",
  {
    id: text("id").primaryKey(),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    provider: text("provider").notNull().default("github"),
    status: text("status").notNull(), // CONNECTED | PENDING_APPROVAL | ACCESS_REMOVED | REVOKED | DISCONNECTED | EXPIRED | REQUIRES_REAUTH
    installationId: text("installation_id"),
    /** GitHub App registration that issued this grant. Null on historical rows. */
    appId: text("app_id"),
    accountLogin: text("account_login"),
    /** Stable GitHub user id (not mutable login). */
    githubUserId: text("github_user_id"),
    /** AES-GCM ciphertext of user access token — never plaintext. */
    tokenCiphertext: text("token_ciphertext"),
    tokenNonce: text("token_nonce"),
    tokenKeyVersion: text("token_key_version"),
    refreshCiphertext: text("refresh_ciphertext"),
    refreshNonce: text("refresh_nonce"),
    tokenExpiresAt: timestamp("token_expires_at", { withTimezone: true }),
    /** Short-lived lease for a single in-flight refresh of this authorization generation. */
    refreshLeaseToken: text("refresh_lease_token"),
    refreshLeaseExpiresAt: timestamp("refresh_lease_expires_at", { withTimezone: true }),
    scopesJson: text("scopes_json").notNull().default("[]"),
    lastValidatedAt: timestamp("last_validated_at", { withTimezone: true }),
    metadataJson: text("metadata_json").notNull().default("{}"),
    connectedAt: timestamp("connected_at", { withTimezone: true }),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("integration_authorizations_pilot_idx").on(t.pilotId),
    index("integration_authorizations_pilot_status_idx").on(t.pilotId, t.status),
    index("integration_authorizations_github_user_idx").on(t.githubUserId),
    // C2: at most one CONNECTED per Pilot × provider (cross-process).
    uniqueIndex("integration_authorizations_one_connected_uidx")
      .on(t.pilotId, t.provider)
      .where(sql`status = 'CONNECTED'`),
  ],
);

/** D9 — OAuth/state for GitHub App user-to-server connect (CSRF + PKCE). */
export const integrationOauthStates = pgTable(
  "integration_oauth_states",
  {
    id: text("id").primaryKey(),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    stateToken: text("state_token").notNull(),
    returnPath: text("return_path").notNull().default("/settings/integrations"),
    codeVerifier: text("code_verifier"),
    nonce: text("nonce"),
    codeChallengeMethod: text("code_challenge_method"),
    /** Better Auth / DEV adapter session id — binds state to effective Studio session. */
    studioSessionId: text("studio_session_id"),
    /** Server-chosen flow at start: scripted | github_app_user_oauth — never client-chosen. */
    flow: text("flow"),
    consumedAt: timestamp("consumed_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("integration_oauth_states_token_uidx").on(t.stateToken),
    index("integration_oauth_states_session_idx").on(t.studioSessionId),
  ],
);

/** D9 — repos authorized for the installation (server-truth snapshot). */
export const authorizedRepositories = pgTable(
  "authorized_repositories",
  {
    id: text("id").primaryKey(),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    authorizationId: text("authorization_id")
      .notNull()
      .references(() => integrationAuthorizations.id),
    owner: text("owner").notNull(),
    name: text("name").notNull(),
    fullName: text("full_name").notNull(),
    defaultBranch: text("default_branch"),
    status: text("status").notNull().default("ACTIVE"), // ACTIVE | REMOVED
    permissionsJson: text("permissions_json").notNull().default("{}"),
    syncedAt: timestamp("synced_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("authorized_repositories_pilot_full_uidx").on(t.pilotId, t.fullName),
    index("authorized_repositories_auth_idx").on(t.authorizationId),
  ],
);

/** D9 — voluntary project ↔ repo attachment (distinct from authorization). */
export const projectGitLinks = pgTable(
  "project_git_links",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    repositoryId: text("repository_id")
      .notNull()
      .references(() => authorizedRepositories.id),
    status: text("status").notNull().default("ATTACHED"), // ATTACHED | DETACHED
    attachedAt: timestamp("attached_at", { withTimezone: true }).notNull().defaultNow(),
    detachedAt: timestamp("detached_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("project_git_links_project_idx").on(t.projectId, t.status),
    uniqueIndex("project_git_links_project_repo_uidx").on(t.projectId, t.repositoryId),
  ],
);

/** D4 — link between document revision and observed Git publication. */
export const documentPublicationRefs = pgTable(
  "document_publication_refs",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    documentId: text("document_id")
      .notNull()
      .references(() => documents.id),
    revisionId: text("revision_id")
      .notNull()
      .references(() => documentRevisions.id),
    repositoryId: text("repository_id")
      .notNull()
      .references(() => authorizedRepositories.id),
    targetPath: text("target_path").notNull(),
    targetBranch: text("target_branch").notNull(),
    baseSha: text("base_sha"),
    headSha: text("head_sha"),
    prNumber: integer("pr_number"),
    status: text("status").notNull(),
    effectAttemptId: text("effect_attempt_id"),
    detailJson: text("detail_json").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("document_publication_refs_project_idx").on(t.projectId),
    index("document_publication_refs_doc_rev_idx").on(t.documentId, t.revisionId),
    // Partial UNIQUE: one publicationRef per effect attempt (NULL allowed for detached remediation).
    uniqueIndex("document_publication_refs_effect_attempt_uidx")
      .on(t.effectAttemptId)
      .where(sql`${t.effectAttemptId} IS NOT NULL`),
  ],
);

/** D7 — Git effect attempt (publication / merge). */
export const effectAttempts = pgTable(
  "effect_attempts",
  {
    id: text("id").primaryKey(),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    kind: text("kind").notNull(), // GIT_PUBLICATION | GIT_MERGE | CURSOR_EXECUTION
    status: text("status").notNull(),
    correlationKey: text("correlation_key").notNull(),
    fingerprint: text("fingerprint").notNull(),
    decisionId: text("decision_id").references(() => humanDecisions.id),
    effectConditions: text("effect_conditions"),
    planJson: text("plan_json").notNull().default("{}"),
    resultJson: text("result_json").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("effect_attempts_correlation_uidx").on(
      t.pilotId,
      t.projectId,
      t.correlationKey,
    ),
    index("effect_attempts_project_idx").on(t.projectId),
  ],
);

/** D8/D9 — observed Git facts after remote re-read. */
export const observedGitFacts = pgTable(
  "observed_git_facts",
  {
    id: text("id").primaryKey(),
    attemptId: text("attempt_id")
      .notNull()
      .references(() => effectAttempts.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    factKind: text("fact_kind").notNull(),
    repositoryFullName: text("repository_full_name").notNull(),
    refName: text("ref_name").notNull(),
    sha: text("sha").notNull(),
    prNumber: integer("pr_number"),
    observedAt: timestamp("observed_at", { withTimezone: true }).notNull().defaultNow(),
    detailJson: text("detail_json").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("observed_git_facts_attempt_idx").on(t.attemptId),
    index("observed_git_facts_project_idx").on(t.projectId),
  ],
);

/** D7 — durable realization objective. Several contracts may belong to one intervention. */
export const realizationInterventions = pgTable(
  "realization_interventions",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    title: text("title").notNull(),
    objective: text("objective").notNull(),
    status: text("status").notNull().default("OPEN"),
    closedAt: timestamp("closed_at", { withTimezone: true }),
    closedByPilotId: text("closed_by_pilot_id").references(() => pilots.id),
    closureNote: text("closure_note"),
    closureDecisionId: text("closure_decision_id").references(() => humanDecisions.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("realization_interventions_project_idx").on(t.projectId)],
);

/** D7 — canonical technical contract versions. Distinct from Nora replyDraft. */
export const technicalContracts = pgTable(
  "technical_contracts",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    preparationId: text("preparation_id").references(() => preparations.id),
    contractKey: text("contract_key").notNull(),
    version: integer("version").notNull(),
    fingerprint: text("fingerprint").notNull(),
    status: text("status").notNull(),
    title: text("title").notNull().default(""),
    engagementsJson: text("engagements_json").notNull().default("{}"),
    voletsJson: text("volets_json").notNull().default("{}"),
    instructionText: text("instruction_text").notNull(),
    risksJson: text("risks_json").notNull().default("[]"),
    exclusionsJson: text("exclusions_json").notNull().default("[]"),
    acceptanceJson: text("acceptance_json").notNull().default("{}"),
    executorJson: text("executor_json").notNull().default("{}"),
    stopConditionsJson: text("stop_conditions_json").notNull().default("[]"),
    reversibilityLimitsJson: text("reversibility_limits_json").notNull().default("[]"),
    gitScopeJson: text("git_scope_json"),
    sourceTurnCommandId: text("source_turn_command_id"),
    supersedesContractId: text("supersedes_contract_id"),
    readinessJson: text("readiness_json"),
    /** C17 — filiation to exact cognitive work (additive). */
    cognitiveWorkId: text("cognitive_work_id"),
    cognitiveRevision: integer("cognitive_revision"),
    interventionId: text("intervention_id").references(() => realizationInterventions.id),
    continuityOperationId: text("continuity_operation_id"),
    correctsContractId: text("corrects_contract_id"),
    originAttemptId: text("origin_attempt_id").references(() => effectAttempts.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("technical_contracts_key_version_uidx").on(
      t.projectId,
      t.contractKey,
      t.version,
    ),
    index("technical_contracts_project_idx").on(t.projectId),
    index("technical_contracts_fingerprint_idx").on(t.fingerprint),
    index("technical_contracts_cognitive_work_idx").on(t.cognitiveWorkId),
    index("technical_contracts_intervention_idx").on(t.interventionId),
    uniqueIndex("technical_contracts_continuity_operation_uidx")
      .on(t.projectId, t.continuityOperationId)
      .where(sql`${t.continuityOperationId} IS NOT NULL`),
  ],
);

/**
 * Result of one realization operation, including a replay that created no version.
 * Historical operations without this row keep their contract version and are not backfilled.
 */
export const realizationContinuityOperations = pgTable(
  "realization_continuity_operations",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    operationId: text("operation_id").notNull(),
    contractId: text("contract_id")
      .notNull()
      .references(() => technicalContracts.id),
    contractKey: text("contract_key").notNull(),
    fingerprint: text("fingerprint").notNull(),
    basedOnContractId: text("based_on_contract_id"),
    correctsContractId: text("corrects_contract_id"),
    originAttemptId: text("origin_attempt_id"),
    interventionId: text("intervention_id"),
    operationNature: text("operation_nature").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("realization_continuity_operations_uidx").on(t.projectId, t.operationId),
  ],
);

/** D7 — realization handoff per Cursor attempt (immutable binding). */
export const realizationHandoffs = pgTable(
  "realization_handoffs",
  {
    id: text("id").primaryKey(),
    attemptId: text("attempt_id")
      .notNull()
      .references(() => effectAttempts.id),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    contractId: text("contract_id")
      .notNull()
      .references(() => technicalContracts.id),
    contractVersion: integer("contract_version").notNull(),
    contractFingerprint: text("contract_fingerprint").notNull(),
    status: text("status").notNull(),
    reportMarkdown: text("report_markdown"),
    manifestJson: text("manifest_json").notNull().default("{}"),
    integrityHash: text("integrity_hash"),
    sourceKind: text("source_kind").notNull().default("CURSOR"),
    limitsJson: text("limits_json").notNull().default("[]"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("realization_handoffs_attempt_uidx").on(t.attemptId),
    index("realization_handoffs_project_idx").on(t.projectId),
    index("realization_handoffs_contract_idx").on(t.contractId),
  ],
);

/** D8 — nine-rubric qualification snapshot per attempt. */
export const realizationQualifications = pgTable(
  "realization_qualifications",
  {
    id: text("id").primaryKey(),
    attemptId: text("attempt_id")
      .notNull()
      .references(() => effectAttempts.id),
    handoffId: text("handoff_id").references(() => realizationHandoffs.id),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    pilotId: text("pilot_id")
      .notNull()
      .references(() => pilots.id),
    status: text("status").notNull(),
    rubricsJson: text("rubrics_json").notNull().default("{}"),
    verdict: text("verdict").notNull().default("INDETERMINATE"),
    noraAnalysisMarkdown: text("nora_analysis_markdown"),
    noraAnalysisAt: timestamp("nora_analysis_at", { withTimezone: true }),
    limitsJson: text("limits_json").notNull().default("[]"),
    /** G15 — append-only prior qualification snapshots (JSON array). */
    historyJson: text("history_json").notNull().default("[]"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("realization_qualifications_attempt_uidx").on(t.attemptId),
    index("realization_qualifications_project_idx").on(t.projectId),
  ],
);

/** C1 — functional Nora activity events correlated to a turn (not authority). */
export const noraActivityEvents = pgTable(
  "nora_activity_events",
  {
    id: text("id").primaryKey(),
    conversationId: text("conversation_id")
      .notNull()
      .references(() => conversations.id),
    turnCommandId: text("turn_command_id")
      .notNull()
      .references(() => conversationTurnCommands.id),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    generationId: text("generation_id"),
    sequence: integer("sequence").notNull(),
    phase: text("phase").notNull(),
    nature: text("nature").notNull(),
    status: text("status").notNull(),
    summary: text("summary").notNull().default(""),
    detailJson: text("detail_json").notNull().default("{}"),
    sourceRef: text("source_ref"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("nora_activity_events_turn_seq_uidx").on(t.turnCommandId, t.sequence),
    index("nora_activity_events_turn_idx").on(t.turnCommandId),
    index("nora_activity_events_conv_idx").on(t.conversationId),
  ],
);

/** D3 — cognitive work distinct from conversation turn commands (ML5 C15 Option C). */
export const cognitiveWorks = pgTable(
  "cognitive_works",
  {
    id: text("id").primaryKey(),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    conversationId: text("conversation_id").references(() => conversations.id),
    status: text("status").notNull(),
    revision: integer("revision").notNull().default(1),
    ownerToken: text("owner_token"),
    leaseUntil: timestamp("lease_until", { withTimezone: true }),
    objective: text("objective").notNull().default(""),
    expectedOutcome: text("expected_outcome").notNull().default(""),
    stateJson: text("state_json").notNull().default("{}"),
    resourcesJson: text("resources_json").notNull().default("{}"),
    productionJson: text("production_json").notNull().default("{}"),
    interruptCause: text("interrupt_cause"),
    parentWorkId: text("parent_work_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("cognitive_works_prep_idx").on(t.preparationId),
    index("cognitive_works_pilot_status_idx").on(t.ownerPilotId, t.status),
  ],
);

export const cognitiveWorkCheckpoints = pgTable(
  "cognitive_work_checkpoints",
  {
    id: text("id").primaryKey(),
    workId: text("work_id")
      .notNull()
      .references(() => cognitiveWorks.id),
    revision: integer("revision").notNull(),
    parentRevision: integer("parent_revision"),
    cause: text("cause").notNull(),
    turnCommandId: text("turn_command_id"),
    generationId: text("generation_id"),
    payloadJson: text("payload_json").notNull().default("{}"),
    resourcesJson: text("resources_json").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("cognitive_work_checkpoints_work_rev_uidx").on(t.workId, t.revision),
    index("cognitive_work_checkpoints_work_idx").on(t.workId),
  ],
);

/** E03 — durable FinOps provider usage observations (not cognitive_work operational rollup). */
export const providerUsageObservations = pgTable(
  "provider_usage_observations",
  {
    id: uuid("id").primaryKey(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    lane: text("lane"),
    scopeId: text("scope_id"),
    ownerPilotId: text("owner_pilot_id").references(() => pilots.id),
    projectId: text("project_id").references(() => projects.id),
    preparationId: text("preparation_id").references(() => preparations.id),
    conversationId: text("conversation_id").references(() => conversations.id),
    turnId: text("turn_id").references(() => conversationTurnCommands.id),
    cognitiveWorkId: text("cognitive_work_id").references(() => cognitiveWorks.id),
    segmentIndex: integer("segment_index"),
    generationId: text("generation_id"),
    operation: text("operation"),
    attemptId: text("attempt_id"),
    modelRequested: text("model_requested"),
    modelApplied: text("model_applied"),
    effortRequested: text("effort_requested"),
    effortApplied: text("effort_applied"),
    inputTokens: bigint("input_tokens", { mode: "number" }),
    cachedInputTokens: bigint("cached_input_tokens", { mode: "number" }),
    outputTokens: bigint("output_tokens", { mode: "number" }),
    reasoningTokens: bigint("reasoning_tokens", { mode: "number" }),
    totalTokens: bigint("total_tokens", { mode: "number" }),
    providerRequests: integer("provider_requests"),
    durationMs: integer("duration_ms"),
    tariffVersion: text("tariff_version").notNull(),
    estimatedCostUsd: numeric("estimated_cost_usd", { precision: 20, scale: 10 }).$type<
      string | null
    >(),
    costCoverage: text("cost_coverage").notNull(),
    status: text("status").notNull(),
    granularity: text("granularity").notNull(),
    providerResponseId: text("provider_response_id"),
    idempotencyKey: text("idempotency_key").notNull(),
    errorCategory: text("error_category"),
    limitsJson: jsonb("limits_json").$type<string[]>().notNull().default([]),
    /** TRA-01 — stable run/operation scope. Null on historical rows. */
    accountingScopeId: text("accounting_scope_id"),
    /** CONTRIBUTION is additive. DETAIL is not. Null keeps historical semantics. */
    accountingRole: text("accounting_role"),
    /** Observed consumption instant when known. Never a backfilled createdAt. */
    observedAt: timestamp("observed_at", { withTimezone: true }),
    observationContext: jsonb("observation_context").$type<Record<string, unknown> | null>(),
  },
  (t) => [
    uniqueIndex("provider_usage_observations_idempotency_uidx").on(t.idempotencyKey),
    index("provider_usage_observations_scope_created_idx").on(
      t.lane,
      t.scopeId,
      t.createdAt,
    ),
    index("provider_usage_observations_cognitive_work_idx").on(t.cognitiveWorkId),
    index("provider_usage_observations_project_created_idx").on(t.projectId, t.createdAt),
    index("provider_usage_observations_lane_accounting_scope_idx").on(
      t.lane,
      t.accountingScopeId,
    ),
  ],
);

/** ML1 — Admin Usage/Costs snapshots (reconciliation source; not attribution ledger). */
export const providerAdminCollectionRuns = pgTable("provider_admin_collection_runs", {
  collectionId: text("collection_id").primaryKey(),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
  finishedAt: timestamp("finished_at", { withTimezone: true }),
  status: text("status").notNull(),
  pagesFetched: integer("pages_fetched").notNull().default(0),
  path: text("path").notNull(),
  organizationScope: text("organization_scope").notNull(),
  limitsJson: jsonb("limits_json").$type<string[]>().notNull().default([]),
  lastError: text("last_error"),
  collectionProvenance: text("collection_provenance").notNull().default("UNKNOWN"),
});

export const providerAdminUsageSnapshots = pgTable(
  "provider_admin_usage_snapshots",
  {
    id: uuid("id").primaryKey(),
    collectedAt: timestamp("collected_at", { withTimezone: true }).notNull(),
    collectionId: text("collection_id")
      .notNull()
      .references(() => providerAdminCollectionRuns.collectionId),
    sourceEndpoint: text("source_endpoint").notNull(),
    surfaceObject: text("surface_object").notNull(),
    organizationScope: text("organization_scope").notNull(),
    intervalStartUtc: timestamp("interval_start_utc", {
      withTimezone: true,
    }).notNull(),
    intervalEndUtc: timestamp("interval_end_utc", { withTimezone: true }).notNull(),
    granularity: text("granularity").notNull(),
    projectId: text("project_id"),
    apiKeyId: text("api_key_id"),
    userId: text("user_id"),
    model: text("model"),
    lineItem: text("line_item"),
    apiSource: text("api_source"),
    inputTokens: bigint("input_tokens", { mode: "number" }),
    outputTokens: bigint("output_tokens", { mode: "number" }),
    inputCachedTokens: bigint("input_cached_tokens", { mode: "number" }),
    numModelRequests: integer("num_model_requests"),
    numRequests: integer("num_requests"),
    amount: numeric("amount", { precision: 24, scale: 10 }).$type<string | null>(),
    currency: text("currency"),
    completeness: text("completeness").notNull(),
    schemaVersion: text("schema_version").notNull().default("2"),
    collectionProvenance: text("collection_provenance")
      .notNull()
      .default("UNKNOWN"),
  },
  (t) => [
    index("provider_admin_usage_snapshots_org_interval_idx").on(
      t.organizationScope,
      t.intervalStartUtc,
    ),
    index("provider_admin_usage_snapshots_collection_idx").on(t.collectionId),
    index("provider_admin_usage_snapshots_provenance_idx").on(
      t.collectionProvenance,
      t.organizationScope,
    ),
  ],
);

/** Personal portfolio preferences. Absent row means unset, not a stored default. */
export const pilotPortfolioPreferences = pgTable("pilot_portfolio_preferences", {
  ownerPilotId: text("owner_pilot_id")
    .primaryKey()
    .references(() => pilots.id),
  view: text("view").notNull().default("list"),
  sortMode: text("sort_mode"),
  organizationVersion: integer("organization_version").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Personal organization of an existing project or preparation. Not a business entity. */
export const pilotSpaceOrganization = pgTable(
  "pilot_space_organization",
  {
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    spaceType: text("space_type").notNull(),
    spaceId: text("space_id").notNull(),
    favorite: boolean("favorite").notNull().default(false),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    lastOpenedAt: timestamp("last_opened_at", { withTimezone: true }),
    navigationKey: text("navigation_key"),
    customPosition: integer("custom_position"),
    rowVersion: integer("row_version").notNull().default(0),
  },
  (t) => [
    uniqueIndex("pilot_space_organization_pk").on(t.ownerPilotId, t.spaceType, t.spaceId),
    index("pilot_space_organization_owner_idx").on(t.ownerPilotId),
  ],
);

/** Durable imported sources — metadata only. Original bytes live in imported_source_originals. */
export const importedSources = pgTable(
  "imported_sources",
  {
    id: text("id").primaryKey(),
    ownerPilotId: text("owner_pilot_id")
      .notNull()
      .references(() => pilots.id),
    preparationId: text("preparation_id")
      .notNull()
      .references(() => preparations.id),
    projectId: text("project_id").references(() => projects.id),
    originMessageId: text("origin_message_id").references(() => messages.id),
    originUploadId: text("origin_upload_id"),
    originalFilename: text("original_filename").notNull(),
    detectedMediaType: text("detected_media_type").notNull(),
    detectedFamily: text("detected_family").notNull(),
    byteSize: integer("byte_size").notNull(),
    contentSha256: text("content_sha256").notNull(),
    status: text("status").notNull(),
    coverage: text("coverage").notNull(),
    userStatusLabel: text("user_status_label").notNull(),
    errorCode: text("error_code"),
    errorMessage: text("error_message"),
    provenanceJson: jsonb("provenance_json").notNull().default({}),
    extractionVersion: integer("extraction_version").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("imported_sources_prep_idx").on(t.preparationId, t.createdAt),
    index("imported_sources_project_idx").on(t.projectId, t.createdAt),
  ],
);

export const importedSourceUploads = pgTable("imported_source_uploads", {
  id: text("id").primaryKey(),
  ownerPilotId: text("owner_pilot_id")
    .notNull()
    .references(() => pilots.id),
  preparationId: text("preparation_id")
    .notNull()
    .references(() => preparations.id),
  sessionId: text("session_id").notNull(),
  originalFilename: text("original_filename").notNull(),
  detectedMediaType: text("detected_media_type"),
  byteSize: integer("byte_size").notNull(),
  contentSha256: text("content_sha256").notNull(),
  status: text("status").notNull(),
  refusalCode: text("refusal_code"),
  refusalMessage: text("refusal_message"),
  stagingBytes: bytea("staging_bytes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const importedSourceOriginals = pgTable("imported_source_originals", {
  sourceId: text("source_id")
    .primaryKey()
    .references(() => importedSources.id),
  contentSha256: text("content_sha256").notNull(),
  bytes: bytea("bytes").notNull(),
});

export const importedSourceFragments = pgTable(
  "imported_source_fragments",
  {
    id: text("id").primaryKey(),
    sourceId: text("source_id")
      .notNull()
      .references(() => importedSources.id),
    ordinal: integer("ordinal").notNull(),
    locatorKind: text("locator_kind").notNull(),
    locatorJson: jsonb("locator_json").notNull().default({}),
    contentText: text("content_text").notNull(),
    contentSha256: text("content_sha256").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("imported_source_fragments_ordinal_uidx").on(t.sourceId, t.ordinal)],
);

export const importedSourceJobs = pgTable("imported_source_jobs", {
  id: text("id").primaryKey(),
  sourceId: text("source_id")
    .notNull()
    .references(() => importedSources.id),
  status: text("status").notNull(),
  attemptCount: integer("attempt_count").notNull().default(0),
  leaseOwner: text("lease_owner"),
  leaseExpiresAt: timestamp("lease_expires_at", { withTimezone: true }),
  lastError: text("last_error"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const importedSourceMessageLinks = pgTable(
  "imported_source_message_links",
  {
    messageId: text("message_id")
      .notNull()
      .references(() => messages.id),
    sourceId: text("source_id")
      .notNull()
      .references(() => importedSources.id),
    ordinal: integer("ordinal").notNull(),
  },
  (t) => [uniqueIndex("imported_source_message_links_pk").on(t.messageId, t.sourceId)],
);

export const importedSourceDeletions = pgTable("imported_source_deletions", {
  sourceId: text("source_id").primaryKey(),
  ownerPilotId: text("owner_pilot_id").notNull(),
  preparationId: text("preparation_id").notNull(),
  contentSha256: text("content_sha256").notNull(),
  originUploadId: text("origin_upload_id"),
  deletedAt: timestamp("deleted_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Declarative expected revision. It does not observe a live database. */
export const schemaRevision = "037_github_open_integration";