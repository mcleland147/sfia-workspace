# Review Pack FULL — ML5 E1-D finalisation de la réserve R01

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

## 7. Diff utile — service.ts

Voir commit `9e6a5106a`. Points clés :
- import `RECORD_DECISION_PERSIST_MAX`
- helpers `classifiedCommandStatement` / `officialDecisionStatementTooLong`
- refus avant construction de commande
- suppression des `slice(0, 2000)` sur RECORD/REVISE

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
