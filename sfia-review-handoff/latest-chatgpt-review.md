# Review Pack FULL — ML5 E1-D finalisation de la réserve R01

Régularisation documentaire du handoff historique du 29/12/2026 04:46 CET.
Cette régularisation joint le contenu manquant. Elle ne réécrit pas les faits connus au moment de la livraison.
Le constat de recette pending de 04:46 est conservé. La réception Morris ultérieure est tracée dans le PV `e05a1dc888cd9a0c575e54f48a9d37b14ff23252`, hors de ce pack historique.
Handoff incomplet d'origine : commit `1f420f0e7fedd85b2b112ca901db9babf61bc61a`, blob `54bf14c928c19e69eb1b98751bd8c680e44c144a`.
Sources de régularisation : commit technique `9e6a5106aa95b07b13f30e6e4b5c6977ea455837` ; commit documentaire `c8561f1deb51f989d0dc569f7771d3b67fcf43f1`.


Date : 2026-12-29 04:46 CET
Cycle : 08 Delivery / Critical / RUN
Macro-lot : ML5 / E1-D
Verdict candidat : READY FOR MORRIS FINAL RECETTE ACCEPTANCE — E1-D FINAL CORRECTIVE CANDIDATE PUBLISHED AND DEPLOYED

MORRIS ACCEPTANCE PENDING.
E1 NOT ACCEPTED.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO MERGE.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

## 1. Objectif et mandat

Finaliser la convergence technique de l'Ensemble 1 en supprimant la dernière incohérence R01 : un énoncé officiel D6 admis doit être conservé intégralement sur tous les chemins de commande ; un dépassement doit être refusé, jamais tronqué silencieusement.

Périmètre borné. R02–R06 non rouvertes. Ensemble 2 non démarré. Décisions historiques Morris non reconstruites.

## 2. Git Truth Check

- Dépôt : `/Users/morris/Projects/sfia-wt-next-ml5-e1-a`
- Remote : `mcleland147/sfia-workspace`
- Branche : `fix/next-ml5-consolidation-e1-a`
- HEAD initial : `ac5179ef2cc8185e5d061db1bec75f691b12807f`
- origin/main : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- Avance/retard vs origin/main initial : 0 behind / 29 ahead
- Branche distante alignée au départ
- Worktree initial : propre hors `.tmp-sfia-review/`
- Handoff précédent : `6eb24fe8f07150a0a38c6ae92c5dd65fbe5a2d0d`
- Blobs politiques : ENV-01 `5d5fa3e50b10060bf9161bac5d22e6650819c477` ; versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`

Identités runtime au départ :
- DEV `:3100` build `VJGDkaAfvCTFIzZyIVFlT`, login 200
- RECETTE `:3200` build `lac5Z0X-2Eu1z4WvOhgtm`, worktree `sfia-wt-recette-bae2badf4`, SHA `bae2badf41c86cb8731d3a874b501e0442c497b0`
- Compteurs RECETTE : 39 / 210 / 10 / 1336

HEAD final projet : `c8561f1deb51f989d0dc569f7771d3b67fcf43f1`
SHA de construction servi : `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`
Arbre web : `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`

## 3. Diagnostic confirmé

Constat ChatGPT vérifié en code, puis reproduit en runtime avant correction.

Chemins :
1. Qualification conversationnelle : `conversation-authority.ts` refuse déjà > 2 000 via `admissibleRecordDecisionStatement`. `classifyCommand` refusait déjà > 2 000 sur `USER_MESSAGE`.
2. Commande structurée `EXPLICIT_INTERACTION` : `classifyCommand` appliquait `.trim().slice(0, 2000)` avant persistance.
3. API : `POST /api/projects/[projectId]/pilotage` → `executePilotageCommand`.
4. Persistance : `insertHumanDecision` → `durableHumanDecisionStatement`, qui refuse > 2 000 seulement si l'énoncé n'a pas déjà été coupé.

Reproduction runtime DEV, avant correction, projet fictif `proj_fea1406f-420e-4486-8845-69f5f62a1555` :
- énoncé 2 003 caractères (`X`×2000 + `FIN`)
- `RECORD_DECISION` `EXPLICIT_INTERACTION` → HTTP 200 `APPLIED`
- décision `dec_b7ff5ccc-b1e2-44ce-a721-a10b672874f9` persistée à 2 000 caractères, suffixe `FIN` perdu
- `durableHumanDecisionStatement` n'a pas pu détecter le dépassement

Le chemin conversationnel n'était pas le défaut runtime observé. Le défaut runtime prouvé est le chemin structuré.

## 4. Correction

Fichier : `web/src/domains/pilotage/service.ts`

- Réutilisation de `RECORD_DECISION_PERSIST_MAX` (propriétaire du contrat).
- `classifiedCommandStatement` : énoncé D6 seulement `trim()`, sans `slice`.
- Autres opérations : borne historique 500 conservée.
- Refus explicite `INVALID` / `statement-unbounded` si l'énoncé officiel dépasse 2 000, sur `fromClearIntent` et `classifyCommand`.
- `insertHumanDecision` reste le filet de persistance.

Aucun moteur d'autorité concurrent. Responsabilités Pilote / Nora / Studio inchangées.

## 5. Blast radius

Modifié :
- `web/src/domains/pilotage/service.ts`
- `web/tests/unit/e1-d-integrity.test.ts`
- `web/tests/integration/decision-statement-integrity.test.ts` (créé)
- documents as-built listés au mandat

Non modifié : schéma, UX, Journal, doctrine, SEF, décisions Morris, R02–R06.

## 6. Fichier créé — contenu complet

`projects/sfia-studio-next/web/tests/integration/decision-statement-integrity.test.ts`

```ts
/**
 * E1-D R01 — official D6 statement integrity on the real command service.
 * Isolated PG only. Fictional data.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

process.env.STUDIO_LANE = "DEV";
process.env.STUDIO_E2E = "1";
process.env.STUDIO_FORCE_NORA_FIXTURE = "1";
process.env.SFIA_COG_PROFILE_TYPE = "TEST_BOUNDARY";

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversations,
  humanDecisions,
  pilots,
  preparations,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import {
  getPreparationContext,
  openOrCreatePreparation,
  updatePreview,
} from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import {
  reserveTurnCommand,
  stashTurnQualification,
} from "@/domains/conversation/turn-command";
import { SEMANTIC_QUALIFICATION_SCHEMA_VERSION } from "@/domains/conversation/semantic-qualification";
import { applyConversationalAuthority } from "@/domains/pilotage/conversation-authority";
import {
  executePilotageCommand,
  getPilotageProjection,
} from "@/domains/pilotage/service";
import { RECORD_DECISION_PERSIST_MAX } from "@/domains/decisions/service";

function statementOfLength(length: number, marker: string): string {
  const prefix = `${marker} `;
  if (prefix.length >= length) return prefix.slice(0, length);
  return `${prefix}${"x".repeat(length - prefix.length)}`;
}

async function seedOwnedProject(label: string) {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: label,
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, label, "e1d-r01");
  const refreshed = (
    await db.select().from(preparations).where(eq(preparations.id, prep.id))
  )[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed!.creationRevision,
    projectName: label,
    previewSummary: "e1d-r01",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") {
    throw new Error(`SETUP BLOCKED: createProject failed: ${created.status}`);
  }
  const ctx = await getPreparationContext(pilotId, prep.id);
  if (!ctx.project?.id || !ctx.conversation?.id) {
    throw new Error("SETUP BLOCKED: project/conversation missing after create");
  }
  return {
    pilotId,
    preparationId: prep.id,
    projectId: created.projectId!,
    conversationId: ctx.conversation.id,
  };
}

async function projectRevision(pilotId: string, projectId: string): Promise<number> {
  return (await getPilotageProjection(pilotId, projectId)).revision;
}

async function decisionsOf(projectId: string) {
  return db
    .select()
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, projectId));
}

async function seedQualifiedMessage(
  world: { pilotId: string; conversationId: string; projectId: string },
  content: string,
  qual: Record<string, unknown>,
) {
  const reserved = await reserveTurnCommand({
    conversationId: world.conversationId,
    ownerPilotId: world.pilotId,
    clientTurnKey: `e1d-r01-${newId("ctk")}`,
    content,
  });
  if (reserved.kind !== "fresh") {
    throw new Error(`SETUP BLOCKED: expected fresh turn, got ${reserved.kind}`);
  }
  const stashed = await stashTurnQualification({
    commandId: reserved.commandId,
    ownerToken: reserved.ownerToken,
    qualificationJson: JSON.stringify(qual),
  });
  if (!stashed.applied) {
    throw new Error("SETUP BLOCKED: durable qualification stash failed");
  }
  const conv = (
    await db
      .select()
      .from(conversations)
      .where(eq(conversations.id, world.conversationId))
      .limit(1)
  )[0];
  if (conv?.projectId !== world.projectId) {
    throw new Error("SETUP BLOCKED: conversation.projectId mismatch");
  }
  return {
    userMessageId: reserved.userMessageId,
    clientTurnKey: reserved.clientTurnKey,
  };
}

function recordQual(statement: string) {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED" as const,
    goal: "record decision",
    intents: [
      {
        id: "i-record",
        capabilityId: "d6.human_decision" as const,
        mode: "REQUEST_EFFECT" as const,
        summary: "RECORD_DECISION",
        parameters: {
          pilotageOperation: "RECORD_DECISION" as const,
          statement,
        },
        constraints: [] as string[],
        dependsOn: [] as string[],
        sourceEvidence: [] as string[],
      },
    ],
    clarifications: [] as string[],
    replyDraft: "Décision enregistrée.",
  };
}

describe("E1-D R01 decision statement integrity", () => {
  beforeAll(async () => {
    await db.select({ id: pilots.id }).from(pilots).limit(1);
  });

  it("persists an explicit RECORD_DECISION longer than 500 characters without truncation", async () => {
    const world = await seedOwnedProject(`r01-record-long-${Date.now()}`);
    const statement = statementOfLength(640, "Choix long explicite");
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("APPLIED");
    const rows = await decisionsOf(world.projectId);
    expect(rows).toHaveLength(1);
    expect(rows[0]!.statement).toBe(statement);
    expect(rows[0]!.statement.length).toBe(640);
  });

  it("persists an explicit RECORD_DECISION of exactly 2000 characters", async () => {
    const world = await seedOwnedProject(`r01-record-max-${Date.now()}`);
    const statement = statementOfLength(RECORD_DECISION_PERSIST_MAX, "Choix limite");
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("APPLIED");
    const rows = await decisionsOf(world.projectId);
    expect(rows[0]!.statement).toBe(statement);
    expect(rows[0]!.statement.length).toBe(2000);
  });

  it("refuses an explicit RECORD_DECISION of 2001 characters without creating a decision or bumping revision", async () => {
    const world = await seedOwnedProject(`r01-record-over-${Date.now()}`);
    const statement = statementOfLength(RECORD_DECISION_PERSIST_MAX + 1, "Choix trop long");
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("REJECTED");
    expect(result.reason ?? "").toMatch(/sans le tronquer/);
    expect(await decisionsOf(world.projectId)).toHaveLength(0);
    expect(await projectRevision(world.pilotId, world.projectId)).toBe(rev);
  });

  it("revises a long decision and keeps the previous one if the revision is refused", async () => {
    const world = await seedOwnedProject(`r01-revise-${Date.now()}`);
    const original = statementOfLength(80, "Choix initial court");
    const rev0 = await projectRevision(world.pilotId, world.projectId);
    const created = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement: original,
    });
    expect(created.status).toBe("APPLIED");
    const decisionId = created.decisionId!;

    const revised = statementOfLength(720, "Choix revise long");
    const rev1 = await projectRevision(world.pilotId, world.projectId);
    const revision = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev1,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "REVISE_DECISION",
      decisionId,
      statement: revised,
    });
    expect(revision.status).toBe("APPLIED");
    const afterRevise = await decisionsOf(world.projectId);
    const applicable = afterRevise.filter((row) => row.state === "APPLICABLE");
    expect(applicable).toHaveLength(1);
    expect(applicable[0]!.statement).toBe(revised);

    const tooLong = statementOfLength(RECORD_DECISION_PERSIST_MAX + 1, "Revision trop longue");
    const rev2 = await projectRevision(world.pilotId, world.projectId);
    const refused = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev2,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "REVISE_DECISION",
      decisionId: applicable[0]!.id,
      statement: tooLong,
    });
    expect(refused.status).toBe("REJECTED");
    expect(await projectRevision(world.pilotId, world.projectId)).toBe(rev2);
    const afterRefuse = await decisionsOf(world.projectId);
    expect(afterRefuse.filter((row) => row.state === "APPLICABLE")).toHaveLength(1);
    expect(afterRefuse.find((row) => row.state === "APPLICABLE")!.statement).toBe(revised);

    const atLimit = statementOfLength(RECORD_DECISION_PERSIST_MAX, "Revision limite");
    const rev3 = await projectRevision(world.pilotId, world.projectId);
    const maxRevise = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev3,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "REVISE_DECISION",
      decisionId: applicable[0]!.id,
      statement: atLimit,
    });
    expect(maxRevise.status).toBe("APPLIED");
    const afterMax = (await decisionsOf(world.projectId)).filter((row) => row.state === "APPLICABLE");
    expect(afterMax).toHaveLength(1);
    expect(afterMax[0]!.statement).toBe(atLimit);
    expect(afterMax[0]!.statement.length).toBe(2000);
  });

  it("persists a conversational RECORD_DECISION longer than 500 characters and refuses 2001", async () => {
    const world = await seedOwnedProject(`r01-conv-${Date.now()}`);
    const statement = statementOfLength(610, "Choix conversationnel long");
    const msg = await seedQualifiedMessage(world, statement, recordQual(statement));
    const applied = await applyConversationalAuthority({
      pilotId: world.pilotId,
      projectId: world.projectId,
      userMessageId: msg.userMessageId,
      content: statement,
      clientTurnKey: msg.clientTurnKey,
      preQualified: {
        clarity: "CLEAR",
        operation: "RECORD_DECISION",
        statement,
        semanticIntentId: "i-record",
        semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      },
    });
    expect(applied.humanDecisionCreated).toBe(true);
    const stored = (
      await db
        .select()
        .from(humanDecisions)
        .where(
          and(
            eq(humanDecisions.projectId, world.projectId),
            eq(humanDecisions.id, applied.decisionId!),
          ),
        )
    )[0];
    expect(stored?.statement).toBe(statement);

    const replay = await applyConversationalAuthority({
      pilotId: world.pilotId,
      projectId: world.projectId,
      userMessageId: msg.userMessageId,
      content: statement,
      clientTurnKey: msg.clientTurnKey,
      preQualified: {
        clarity: "CLEAR",
        operation: "RECORD_DECISION",
        statement,
        semanticIntentId: "i-record",
        semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      },
    });
    expect(replay.decisionId).toBe(applied.decisionId);
    expect((await decisionsOf(world.projectId)).filter((row) => row.state === "APPLICABLE")).toHaveLength(1);
  });

  it("refuses a conversational RECORD_DECISION of 2001 characters without creating a decision", async () => {
    const world = await seedOwnedProject(`r01-conv-over-${Date.now()}`);
    const over = statementOfLength(RECORD_DECISION_PERSIST_MAX + 1, "Choix conversationnel trop long");
    const overMsg = await seedQualifiedMessage(world, over, recordQual(over));
    const refused = await applyConversationalAuthority({
      pilotId: world.pilotId,
      projectId: world.projectId,
      userMessageId: overMsg.userMessageId,
      content: over,
      clientTurnKey: overMsg.clientTurnKey,
      preQualified: {
        clarity: "CLEAR",
        operation: "RECORD_DECISION",
        statement: over,
        semanticIntentId: "i-record",
        semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      },
    });
    expect(refused.humanDecisionCreated).toBe(false);
    expect(await decisionsOf(world.projectId)).toHaveLength(0);
  });

  it("keeps a short existing decision readable after reload of the projection", async () => {
    const world = await seedOwnedProject(`r01-short-${Date.now()}`);
    const statement = "Le site pilote reste a choisir ulterieurement.";
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("APPLIED");
    const projection = await getPilotageProjection(world.pilotId, world.projectId);
    expect(projection.revision).toBe(rev + 1);
    const rows = await decisionsOf(world.projectId);
    expect(rows[0]!.statement).toBe(statement);
    expect(rows[0]!.pilotId).toBe(world.pilotId);
    expect(rows[0]!.projectId).toBe(world.projectId);
  });
});
```

## 7. Diff utile intégral — service.ts

Source Git : commit `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`.

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
index 0b6f37056..9a95a7cf5 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
@@ -20,6 +20,7 @@ import {
   insertRestriction,
   liftRestrictionRow,
   markDecisionState,
+  RECORD_DECISION_PERSIST_MAX,
 } from "@/domains/decisions/service";
 import { isCycleType, resolveForOpen, resolvePinnedCki, type CycleType } from "@/domains/pilotage/cki-resolve";
 import { loadCkiEditorialForPin } from "@/domains/pilotage/cki-editorial";
@@ -430,6 +431,24 @@ function userMessageAuthorizes(message: {
   );
 }

+const D6_STATEMENT_UNBOUNDED =
+  "Énoncé de décision trop long pour être enregistré sans le tronquer.";
+
+function isOfficialDecisionOperation(operation: string | null | undefined): boolean {
+  return operation === "RECORD_DECISION" || operation === "REVISE_DECISION";
+}
+
+/** Official D6 statements are kept intact. Other operations keep the historical 500 bound. */
+function classifiedCommandStatement(operation: string, raw: string): string {
+  const trimmed = raw.trim();
+  if (isOfficialDecisionOperation(operation)) return trimmed;
+  return trimmed.slice(0, 500);
+}
+
+function officialDecisionStatementTooLong(operation: string, raw: string | null | undefined): boolean {
+  return isOfficialDecisionOperation(operation) && (raw ?? "").trim().length > RECORD_DECISION_PERSIST_MAX;
+}
+
 function fromClearIntent(
   sourceKind: SourceKind,
   sourceRef: string,
@@ -454,6 +473,18 @@ function fromClearIntent(
       sourceActionKey: "REJECT|AMBIGUOUS|revise-target",
     };
   }
+  const officialRaw =
+    qualified.operation === "RECORD_DECISION" || qualified.operation === "REVISE_DECISION"
+      ? (qualified.statement ?? (!fromDurable ? body.statement : undefined) ?? "")
+      : "";
+  if (officialDecisionStatementTooLong(qualified.operation, officialRaw)) {
+    return {
+      ok: false,
+      reasonCode: "INVALID",
+      reason: D6_STATEMENT_UNBOUNDED,
+      sourceActionKey: "REJECT|INVALID|statement-unbounded",
+    };
+  }
   // USER_MESSAGE: restrictionId may be server-resolved by applyConversationalAuthority
   // from durable restrictionKindHint / restrictionTargetRefHint (never from raw client HTTP).
   const durableLiftRestrictionId =
@@ -485,20 +516,14 @@ function fromClearIntent(
     targetRef: fromDurable
       ? (qualified.restrictionTargetRefHint ?? "").trim()
       : ((body.targetRef ?? "*").trim() || "*"),
-    statement: (
+    statement: classifiedCommandStatement(
+      qualified.operation,
       qualified.operation === "OPEN_CYCLE" || qualified.operation === "TRANSITION_CYCLE"
         ? (qualified.statement ?? (!fromDurable ? body.statement : undefined) ?? "")
         : qualified.operation === "RECORD_DECISION" || qualified.operation === "REVISE_DECISION"
           ? (qualified.statement ?? (!fromDurable ? body.statement : undefined) ?? "")
-          : (qualified.statement ?? qualified.objective ?? (!fromDurable ? body.statement : undefined) ?? "")
-    )
-      .trim()
-      .slice(
-        0,
-        qualified.operation === "RECORD_DECISION" || qualified.operation === "REVISE_DECISION"
-          ? 2000
-          : 500,
-      ),
+          : (qualified.statement ?? qualified.objective ?? (!fromDurable ? body.statement : undefined) ?? ""),
+    ),
     expressionAnchor: body.expressionAnchor ?? null,
     balanceNote: fromDurable ? "" : (body.balanceNote ?? "").trim(),
     actInstanceId: (body.actInstanceId ?? "").trim() || sourceRef,
@@ -968,6 +993,14 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
   if (operation === "REVISE_DECISION" && (!body.decisionId || !body.statement?.trim())) {
     return { ok: false, reasonCode: "INVALID", reason: "Décision et énoncé de révision requis", sourceActionKey: "REJECT|INVALID|revise" };
   }
+  if (officialDecisionStatementTooLong(operation, body.statement)) {
+    return {
+      ok: false,
+      reasonCode: "INVALID",
+      reason: D6_STATEMENT_UNBOUNDED,
+      sourceActionKey: "REJECT|INVALID|statement-unbounded",
+    };
+  }

   const command: ClassifiedCommand = {
     operation,
@@ -985,11 +1018,12 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
     restrictionId: body.restrictionId ?? null,
     targetKind: (body.targetKind ?? "") as RestrictionTargetKind | "",
     targetRef: (body.targetRef ?? "*").trim() || "*",
-    statement: (
+    statement: classifiedCommandStatement(
+      operation,
       operation === "OPEN_CYCLE" || operation === "TRANSITION_CYCLE"
         ? (body.statement ?? "")
-        : (body.statement ?? body.objective ?? body.orientation ?? "")
-    ).trim().slice(0, operation === "RECORD_DECISION" || operation === "REVISE_DECISION" ? 2000 : 500),
+        : (body.statement ?? body.objective ?? body.orientation ?? ""),
+    ),
     expressionAnchor: null,
     balanceNote: (body.balanceNote ?? "").trim(),
     actInstanceId: (body.actInstanceId ?? "").trim(),
```

## 7b. Diff complet utile — test unitaire

```diff
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-d-integrity.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-d-integrity.test.ts
index 674b5169e..e88774988 100644
--- a/projects/sfia-studio-next/web/tests/unit/e1-d-integrity.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e1-d-integrity.test.ts
@@ -7,6 +7,7 @@ import {
 import { currentTurnAttestedReads } from "@/domains/conversation/investigation-state";
 import { composeDecisionChoiceText } from "@/domains/knowledge/journal-editorial";
 import { sasPreviewOpenStatements } from "@/domains/preparation/projection";
+import { RECORD_DECISION_PERSIST_MAX } from "@/domains/decisions/service";

 const LONG_DECISION =
   "Pour le pilote de Lille, les anciens postes seront conservés et leurs configurations sauvegardées avant le déploiement. En cas d’incident bloquant empêchant un utilisateur de travailler, le responsable support décidera du retour arrière. Celui-ci consistera à remettre en service l’ancien poste, restaurer les applications et les données professionnelles, puis vérifier la reprise effective de l’activité. Le responsable support validera également les résultats du pilote après cinq jours ouvrés d’observation.";
@@ -29,6 +30,13 @@ describe("E1-D integrity of decisions, open points and current-turn reads", () =
     );
   });

+  it("keeps an official statement of exactly 2000 characters intact", () => {
+    const exact = `D${"x".repeat(RECORD_DECISION_PERSIST_MAX - 1)}`;
+    expect(exact.length).toBe(RECORD_DECISION_PERSIST_MAX);
+    expect(durableHumanDecisionStatement("RECORD_DECISION", exact)).toBe(exact);
+    expect(durableHumanDecisionStatement("REVISE_DECISION", exact)).toBe(exact);
+  });
+
   it("stores a complete open point longer than the former 280-character write compact", () => {
     expect(LONG_OPEN_POINT.length).toBeGreaterThan(280);
     const stored = durableOpenPointStatement(LONG_OPEN_POINT);
```

## 8. Matrice des validations

| Niveau | Commande | Résultat |
| --- | --- | --- |
| TypeScript CI | `npx tsc -p tsconfig.continuous-integration.json` | PASS |
| Unitaires ciblés | `e1-d-integrity.test.ts` | 7/7 |
| Intégration PG | `decision-statement-integrity.test.ts` | 7/7 |
| CI canonique | `npm run ci:qualify` | 66/66, navigateur 13/13 |
| Activité | `activity-labels.test.ts` | 48/48 |
| Unitaires complets | `npm run test:unit` environnement propre | 2 263 succès, 14 échecs historiques |
| LIVE DEV | projet `proj_5ba8ea2d-61a1-4314-96a5-e5ac4a056836` | refus 2 003 ; décision 535 ; révision 592 |
| Navigateur Journal | choix retenu 592 caractères intégral | PASS |

Baseline E1-D : 2 260 succès / 16 échecs. Ce run propre : 2 263 / 14. Les 2 tests `native-nora-*-long` historiquement en échec ont réussi ici ; ils ne sont pas déclarés corrigés. Aucun nouvel échec imputable au correctif. Un premier run unitaire contaminé par l'environnement RECETTE a produit 3 échecs hors baseline ; rejoué propre, ces tests passent.

Les 14 échecs historiques restants sont inchangés et non masqués.

## 9. LIVE DEV borné

Build DEV `_N5nSLjJ_T9MSB80WHBDR`, SHA `9e6a5106a`.
- Refus explicite : commande `bcmd_5a390fcc-a155-4c84-9d23-0144b66889e3`, `REJECTED`, aucune décision, révision inchangée à ce moment.
- Décision 535 : `dec_29de9df5-63d7-4a64-b6eb-4bfd9b4a0c6a`
- Révision conversationnelle 592 : `dec_4b5f792c-40da-4cc1-9b47-6928f55aeb87`, Journal « CHOIX RETENU » intégral jusqu'à « restent à déterminer. »

## 10. Identités runtime livrées

DEV : `http://127.0.0.1:3100`, build `_N5nSLjJ_T9MSB80WHBDR`, SHA construction `9e6a5106a`
RECETTE : `http://127.0.0.1:3200`, build `vL9pdzaXZz1lVERHc_YO2`, worktree `sfia-wt-recette-9e6a5106a`, cwd vérifié
Schéma 035. Modes RECETTE : `cursor=LIVE github=REAL lane=RECETTE`
Compteurs avant/après : 39 / 210 / 10 / 1336
Décision Lille historique `dec_4209529c-…` toujours 500 caractères, non reconstruite.

## 11. Sauvegarde, restauration, rollback

Dump : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e1d-r01-20261229T034434Z.dump`
SHA-256 : `714e07497ffca35186cb496badd04db384d09d9d1a7e04183d1b89252d2a2614`
Restore isolé `postgres:16` : compteurs identiques. 3 GRANT vers rôles absents de l'instance isolée.
Rollback : worktree `sfia-wt-recette-bae2badf4`, SHA `bae2badf4`, build `lac5Z0X-2Eu1z4WvOhgtm`.

## 12. Limites et réserves

- Recette métier Morris pending.
- R02–R06 non rejouées.
- Décisions historiques tronquées non reconstruites.
- Réserve cookies same-host portée.
- Tests isolés ≠ recette Morris.
- Base e2e locale a reçu les migrations 034/035 manquantes pour exécuter les tests d'intégration ; aucune migration produit nouvelle.

## 13. Décisions Morris attendues

1. Revue indépendante ChatGPT du handoff distant.
2. Recette finale ciblée Morris de l'Ensemble 1.
3. Arbitrage de sortie E1.
4. Préparation E2 UX sous mandat distinct.

## 14. Verdict

READY FOR MORRIS FINAL RECETTE ACCEPTANCE — E1-D FINAL CORRECTIVE CANDIDATE PUBLISHED AND DEPLOYED

WITH CARRIED RESERVES.

E1 NOT ACCEPTED.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO MERGE.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

**Instruction ChatGPT obligatoire :**

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : `sfia/review-handoff`
fichier : `sfia-review-handoff/latest-chatgpt-review.md`

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment le cycle, la branche projet, le HEAD, la base main, les sources, les validations, les identités runtime et le verdict.

## 15. Contenu complet du manifeste de livraison créé

`projects/sfia-studio-next/exploitation/manifestes/ml5-e1d-r01-delivery-manifest-20261229.md`

```md
# Manifeste ENV-01 — ML5 E1-D R01 — 2026-12-29

`delivery_id`: ML5-E1D-R01-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `9e6a5106aa95b07b13f30e6e4b5c6977ea455837` | idem |
| `web_tree` | `f5c9649a0f5e0d42e756be0870db3e3f6e927b96` | idem |
| `build_id` | `_N5nSLjJ_T9MSB80WHBDR` | `vL9pdzaXZz1lVERHc_YO2` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e1-a` | `/Users/morris/Projects/sfia-wt-recette-9e6a5106a` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e1d-r01-20261229T034434Z.dump`
SHA-256 : `714e07497ffca35186cb496badd04db384d09d9d1a7e04183d1b89252d2a2614`
Restore isolé `postgres:16` : compteurs 39/210/10/1336. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-bae2badf4`, SHA `bae2badf41c86cb8731d3a874b501e0442c497b0`, build `lac5Z0X-2Eu1z4WvOhgtm`.
Compteurs avant/après cutover : 39 projets / 210 préparations / 10 sources / 1336 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E1 NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```

## 16. Sections documentaires modifiées au commit `c8561f1d`

### as-built
- Finalisation R01 : les chemins conversationnel et `EXPLICIT_INTERACTION` ne coupent plus l'énoncé officiel à 2 000 caractères. Un dépassement est refusé avant toute écriture.

### contrat Nora
- Finalisation R01 : le chemin structuré `EXPLICIT_INTERACTION` refuse aussi un énoncé officiel au-delà de 2 000 caractères, sans troncature préalable.

### delivery-history — état courant au moment de la livraison
MACRO-LOT E1 NOT ACCEPTED. Candidat E1-D R01 `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`. DEV build `_N5nSLjJ_T9MSB80WHBDR`. RECETTE build `vL9pdzaXZz1lVERHc_YO2`. Recette métier Morris pending.

### roadmap — checkpoint R01 au moment de la livraison
**E1-D R01 CANDIDAT LIVRÉ — E1 NON ACCEPTÉ.** Recette métier Morris pending. E1 NOT ACCEPTED.

### preuves E1-D — section R01
Voir `validation-qualite/e1-d-preuves-20261229.md` section « Finalisation R01 — 29/12/2026 ». LIVE DEV : refus 2003, décision 535, révision 592. Intégration PG 7/7.

## 17. Sources Git de régularisation

- `9e6a5106aa95b07b13f30e6e4b5c6977ea455837` — `fix(next): enforce decision statement integrity across command paths`
- `c8561f1deb51f989d0dc569f7771d3b67fcf43f1` — `docs(next): record final E1-D corrective delivery and evidence`
- Test d'intégration blob candidat : `6cd085b1cf84ed2e3fe078a769540b893ec80d3d`

Le verdict historique de 04:46 reste : READY FOR MORRIS FINAL RECETTE ACCEPTANCE — E1-D FINAL CORRECTIVE CANDIDATE PUBLISHED AND DEPLOYED. MORRIS ACCEPTANCE PENDING à cette heure.
