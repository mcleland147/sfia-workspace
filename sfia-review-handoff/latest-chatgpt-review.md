# Review Pack FULL — régularisation finale du socle contractuel

Date et heure : 29 novembre 2026, 17:25 CET
Cycle : 8 — Delivery / implémentation
Typologie : RUN — consolidation corrective bornée
Profil : Critical
Produit : SFIA Studio Next
Livraison : R5 / ML5 / Livraison 2 / Lot 1 / cycle 1
Version technique : 0.0.0-dev
Classe : NO RELEASE
Lane : DEV uniquement
Verdict proposé : READY FOR REVIEW
Adoption : NOT ADOPTED
CI : NOT RUN — BY MANDATE
Ce verdict n'est pas READY FOR REAL, ni l'acceptation du lot 1, ni l'acceptation de ML5.

Ce pack est réinitialisé. Il ne reprend pas le pack précédent. Il couvre deux périmètres distingués, puis leurs contenus.

Le seuil indicatif de 1200 lignes est dépassé parce que le fichier de tests créé et les diffs des sources d'exécution sont exigés. Les documents de conception non modifiés ne sont pas recopiés. Les lignes de contexte vides des diffs sont marquées `·` pour le contrôle d'espaces ; les lignes ajoutées et retirées restent exactes.

## 1. Git Truth

Dépôt : `mcleland147/sfia-workspace`
Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-20261123`
Branche : `sfia/next-ml5-integrated-delivery-20261123`

Entrée observée, identique au distant :

- HEAD `ebbed5139ef08f80cb187212843044a545a6f40d`
- tree `0d25925b0f3531595f2e6dc88ac694578e1c827e`
- parent `c3f618796ced117008be1d67cb7ec4d6ee07ef2c`
- `origin/main` et base commune `997897fd7cf914771e7d08e8030dc7123fab7d25`
- statut : seuls les répertoires `.tmp-sfia-review/` étaient non suivis
- aucun commit local non publié

Sortie :

- HEAD `3a9fa5cc4be6e148add91f0b80f97a82f8292718`
- tree `24693e031e097fa71dbac134b37646013b684991`
- parent `ebbed5139ef08f80cb187212843044a545a6f40d`
- message : `fix(next): finalize realization authority and continuity guards`
- distant aligné, 0/0
- aucune PR
- aucun run Actions sur ce SHA

Handoff d'entrée : `c22350f1a1e8fa640dbde2c61dfa1b803d23f97f`, blob `6de9a324d54e206a63336c1dddac72016f9b83da`. Ce pack le remplace.

Construction précédente, conservée :

- `0c2c50a014c7cdc46a33494f382990a62dab8ea7`
- `c3f618796ced117008be1d67cb7ec4d6ee07ef2c`
- `ebbed5139ef08f80cb187212843044a545a6f40d`

## 2. Sources

Méthode à `main@997897fd` : routage Next, template v2.6, modèle d'exploitation, garde-fous. Gouvernance Next au même SHA, notamment environnements et versionnement. Conception v0.5 `159ffa76` sur `04c3f579`, sections de continuité et d'autorité, non modifiée. Handoff `c22350f1` confronté au code `ebbed513`.

Code lu : continuité, contrat, qualification serveur, mandat, préparation, autorisation, refus, claim, pont Nora, schéma, migrations 030 et 031, routes de réalisation, trois suites PostgreSQL.

## 3. ENV-01

DEV : `127.0.0.1:3100`, PostgreSQL `127.0.0.1:5433`, bases `sfia_next_dev` et `sfia_next_e2e`, schéma 031 déjà appliqué. Aucune migration dans ce cycle. RECETTE non migrée, non redémarrée, non reconfigurée.

Build disque de ce cycle : `9BWSZgTu9tpWx40rv7JhZ`. Le processus qui écoute 3100 n'a pas été redémarré. Il ne sert pas `3a9fa5cc`.

Version produit : `0.0.0-dev`. Constante déclarative : `031_realization_continuity_operations`. Elle n'observe pas PostgreSQL.

## 4. Écarts et corrections de cette régularisation

### A. Intervention clôturée

Attendu : READY, préparation, autorisation et claim refusent une intervention clôturée, sous le verrou, sans réécrire l'historique. Un contrat sans intervention conserve la compatibilité existante.

Défaut : `writeVersion` refusait déjà `CLOSED`. `commitContractReady` et `prepareCursorExecution` ne le relisaient pas. Un contrat READY restait préparable.

Correction : `assertInterventionAllowsNewEffect` charge l'intervention du projet et du Pilote. Un identifiant nul ne crée rien. Un état autre qu'ouvert lève un conflit avant l'écriture. Le claim retourne vide, donc aucun envoi.

Test : route READY refusée sur un brouillon clôturé, statut inchangé. Préparation refusée sur un READY clôturé, aucune tentative. Le contrat READY reste lisible. Barrière `beforePrepareLock` : la clôture est commise avant le verrou de préparation.

Résultat : BEHAVIOR PROVEN. 14 tests du fichier correctif, PASS.

### B. Version courante sous verrou

Attendu : après le verrou, la préparation relit la version maximale, le propriétaire, le statut et l'empreinte.

Défaut : la relecture contrôlait READY et l'empreinte, pas la version maximale.

Correction : la transaction compare la version relue au maximum. Une version devenue historique n'insère pas de tentative. Le travail de workspace reste avant le verrou.

Test : barrière `beforePrepareLock`, création de V2 pendant l'attente, préparation de V1 refusée, aucune tentative.

Résultat : BEHAVIOR PROVEN.

### C. Autorisation et refus

Attendu : les deux actes prennent le verrou, relisent la tentative, et ne mutent que l'état `PREPARED`. Une seule décision demeure.

Défaut : le refus n'avait pas le verrou. L'autorisation lisait la tentative avant de le prendre.

Correction : les deux fonctions attendent le verrou puis relisent. La mise à jour exige `PREPARED`. Si l'autre acte a déjà gagné, la transaction n'écrit pas une seconde décision. Le rejeu du même acte retrouve la décision existante.

Test : le refus gagne, une décision de refus, statut `CANCELLED`, le dispatch échoue et le statut reste `CANCELLED`. L'autorisation gagne, une décision de mandat, statut `AUTHORIZED`, le refus tardif échoue. Chaque rejeu est idempotent.

Résultat : BEHAVIOR PROVEN.

### D. UNCHANGED

Attendu : avant d'enregistrer un résultat sans nouvelle version, vérifier l'intervention, le prédécesseur et la filiation. Un rejeu connu reste lisible après clôture et n'est pas présenté comme applicable.

Défaut : le retour `UNCHANGED` précédait ces contrôles.

Correction : une intervention, un prédécesseur, un contrat corrigé ou une tentative d'origine différents sont un conflit. Aucune version n'est créée. Le rejeu d'une opération enregistrée après clôture renvoie le contrat d'origine avec `applicable` faux.

Test : intervention étrangère refusée, prédécesseur incohérent refusé, autre tentative d'origine refusée, rejeu après clôture sans version nouvelle. Le rejeu tardif après V2 reste couvert par le test déjà présent.

Résultat : BEHAVIOR PROVEN. Aucune table nouvelle.

### E. Mandat devenu inapplicable

Attendu : un mandat de V1 jamais réservé reste inscrit, ne redevient pas exécutable, et ne bloque pas la préparation ni l'autorisation exacte de V2. Une tentative réservée ou incertaine bloque toujours.

Défaut : toute tentative `AUTHORIZED` de la clé bloquait une nouvelle corrélation, y compris celle de la version courante.

Correction : `postureBlockingNewAttempt` ignore un mandat ou une préparation qui vise une autre version et n'a pas d'envoi. Une tentative `DISPATCHED`, `AMBIGUOUS` ou exécutée bloque toute la clé. Aucun statut n'est réécrit. V2 reçoit son propre acte.

Test : V1 autorisée, V2 créée, dispatch de V1 refusé et statut conservé `AUTHORIZED`, préparation et autorisation de V2, dispatch SCRIPTED de V2 au statut `COMPLETED`, second dispatch de V1 toujours refusé. Une tentative `DISPATCHED` empêche une nouvelle préparation et une nouvelle version.

Résultat : BEHAVIOR PROVEN. Aucune révocation silencieuse.

### F. Dossier

`originDossier = VERIFIED` constate une ligne `realization_handoffs`. Le commentaire du code et cette note le disent. Ce n'est pas une conformité D8. D8 n'est pas reconstruit.

Résultat : KNOWN GAP documenté, hors chantier.

## 5. Invariants transactionnels

Un seul verrou advisory `projet:realization`, pris dans la transaction et relâché à sa fin. Il ordonne version, clôture, READY, préparation, autorisation, refus et claim. Aucun appel scripté n'est fait pendant qu'il est tenu. Les contrôles cognitifs et documentaires antérieurs sont conservés. Ils ne remplacent pas la relecture verrouillée.

## 6. Tests

Depuis `projects/sfia-studio-next/web`, variables `DATABASE_URL`, `NODE_ENV` et `NPM_CONFIG_PRODUCTION` retirées. Base `sfia_next_e2e`, port 5433. Curseur `SCRIPTED`.

- correctif : 14 PASS
- continuité : 5 PASS
- dispatch, claim, fencing, réconciliation, ACK perdu : 9 PASS
- unitaires contrat, readiness, pont, invariants de tentative : 15 PASS
- `tsc --noEmit` : 16 diagnostics historiques, aucun dans les fichiers de ce cycle
- `next build` : PASS, build `9BWSZgTu9tpWx40rv7JhZ`
- `git diff --check` : PASS

NOT RUN : `git-collaboration.pg.test.ts`, toujours figé sur `018`, hors GO. Suite conversationnelle complète et avis Nora C24 : `service.ts` et le pont ne sont pas modifiés dans ce cycle. Nora LIVE, Cursor LIVE, navigateur : hors périmètre.

## 7. Fichiers de ce commit

8 fichiers, +817 / −32. Aucune migration. Aucun schéma.

- `realization-continuity.ts`
- `cursor-attempt-service.ts`
- `cursor-claim.ts`
- `realization-continuity-corrective.pg.test.ts`
- quatre notes documentaires courtes

## 8. Index Git

A. `0c2c50a0` → `ebbed513` : consolidation corrective précédente, contenu régularisé ci-dessous.

B. `ebbed513` → `3a9fa5cc` : régularisation finale, diff ci-dessous.

Consolidé : `0c2c50a0` → `3a9fa5cc`. Le diff A plus le diff B couvrent ce consolidé pour les sources d'exécution. Le fichier de tests est donné dans son état final, pas en deux copies.

## 9. Fake / Real

PostgreSQL e2e réel. Handlers et services réels. Curseur SCRIPTED. DETERMINISTIC PROVEN sur les invariants exercés. Pas READY FOR REAL.

## 10. Réserves

1. Processus DEV non redémarré. Propriétaire : Morris. Impact : le port 3100 ne sert pas `3a9fa5cc`. Sortie : redémarrage DEV explicite.
2. `VERIFIED` n'est pas une conformité D8. Propriétaire : le lot qui qualifie les dossiers. Impact : un dossier présent peut être incomplet. Sortie : ne pas le traiter comme conforme.
3. Cycle 2. Propriétaire : le cycle de production Nora. Impact : sans référence structurée, aucune origine n'est déduite. Sortie : ne pas l'engager ici.
4. `git-collaboration.pg.test.ts` attend `018`. Propriétaire : un cycle autorisé à modifier ce test. Impact : une assertion ancienne reste fausse. Elle ne décrit pas le schéma appliqué.

## 11. Décision Morris

Le correctif est publié pour revue. Aucune acceptation du lot, de ML5, ni ouverture du cycle 2 n'est demandée par ce cycle.

## 12. Instruction pour ChatGPT

Avant de répondre à Morris, lire `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, puis le code au SHA `3a9fa5cc4be6e148add91f0b80f97a82f8292718`.

Vérifier les contrôles d'intervention clôturée, les relectures sous verrou, la course entre Oui et Non, le refus d'une version historique, la validation avant `UNCHANGED`, la poursuite de V2 après un mandat de V1 jamais envoyé, les tests, et le périmètre Git.

Si ce handoff est incomplet : `REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING`. Si le fichier canonique distant n'est pas celui-ci : `REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED`.

Les contenus créés et les diffs utiles suivent.


## 13. Création — projects/sfia-studio-next/web/src/db/migrations/031_realization_continuity_operations.sql, contenu intégral

```sql
-- Operation results for realization continuity, including replays that create no version.
-- Closure of an intervention points at the pilot decision. Historical rows stay untouched.

CREATE TABLE IF NOT EXISTS realization_continuity_operations (
  id text PRIMARY KEY,
  project_id text NOT NULL REFERENCES projects(id),
  pilot_id text NOT NULL REFERENCES pilots(id),
  operation_id text NOT NULL,
  contract_id text NOT NULL REFERENCES technical_contracts(id),
  contract_key text NOT NULL,
  fingerprint text NOT NULL,
  based_on_contract_id text,
  corrects_contract_id text,
  origin_attempt_id text,
  intervention_id text,
  operation_nature text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (project_id, operation_id)
);

ALTER TABLE realization_interventions
  ADD COLUMN IF NOT EXISTS closure_decision_id text REFERENCES human_decisions(id);
```

## 14. Création — tests correctifs, contenu intégral final

```ts
/**
 * Corrective consolidation of realization continuity.
 * Real PostgreSQL e2e and the real READY route handler. SCRIPTED only.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { mkdirSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, humanDecisions, realizationHandoffs, technicalContracts } from "@/db/schema";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  refuseCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import {
  closeRealizationIntervention,
  continuityTestHooks,
} from "@/domains/execution/realization-continuity";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import { createTechnicalContract, getTechnicalContract } from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { requireStudioSession } from "@/domains/identity/session";
import { POST as postReady } from "@/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route";
import { POST as postClose } from "@/app/api/projects/[projectId]/realization/interventions/[interventionId]/route";

function body(instruction: string, title = "Réalisation"): TechnicalContractBody {
  return {
    title,
    engagements: { willDo: "qualifier", willNotDo: "effet", expectedResult: "version", pilotControl: "D6" },
    volets: { mission: "continuité", perimeter: "sandbox", capabilitiesAuthority: "scripted", stopConditions: "STOP", proofsSources: "empreinte", integrity: "fingerprint" },
    instructionText: instruction,
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["stable"], expectedProofs: ["empreinte"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback automatique"],
    gitScope: null,
  };
}

async function executedAttempt(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  kind?: string;
  status?: string;
}) {
  const id = newId("efx");
  await db.insert(effectAttempts).values({
    id,
    pilotId: input.pilotId,
    projectId: input.projectId,
    kind: input.kind ?? "CURSOR_EXECUTION",
    status: input.status ?? "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: input.fingerprint,
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      contractId: input.contractId,
      contractKey: input.contractKey,
      contractVersion: input.version,
      contractFingerprint: input.fingerprint,
    }),
    resultJson: JSON.stringify({ sendRequestedAt: "2026-11-29T00:00:00.000Z", reportStatus: "DONE" }),
  });
  return id;
}

describe("realization continuity corrective", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const root = mkdtempSync(join(tmpdir(), "sfia-continuity-corrective-"));
    mkdirSync(root, { recursive: true });
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = root;
  });

  afterEach(() => {
    continuityTestHooks.beforeReadyLock = null;
    continuityTestHooks.beforeVersionLock = null;
    continuityTestHooks.beforeCloseLock = null;
    continuityTestHooks.beforePrepareLock = null;
    continuityTestHooks.beforeAuthorityLock = null;
    __resetScriptedCursorRunsForTests();
  });

  it("refuses a historical version on the real READY route and keeps its status", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const before = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("B"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seeded.pilotId,
      displayName: "owner",
      sessionId: "sess",
      authMode: "dev-test-login",
    });
    const response = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
      params: Promise.resolve({ projectId: seeded.projectId, contractId: first.contractId }),
    });
    expect(response.status).toBeGreaterThanOrEqual(400);
    const after = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(after.status).toBe("DRAFT");
    expect(after.readiness).toEqual(before.readiness);

    const current = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("courant"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const promoted = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
      params: Promise.resolve({ projectId: seeded.projectId, contractId: current.contractId }),
    });
    expect(promoted.status).toBe(200);
    const ready = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
    });
    expect(ready.status).toBe("READY");
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: current.contractKey,
      body: body("après ready"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: current.contractId,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const still = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
    });
    expect(still.status).toBe("READY");
    expect(still.readiness).toEqual(ready.readiness);
  });

  it("lets a READY promotion lose to a concurrent new version", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("course ready"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    let release: () => void = () => undefined;
    let entered: () => void = () => undefined;
    const enteredPromise = new Promise<void>((resolve) => {
      entered = resolve;
    });
    continuityTestHooks.beforeReadyLock = () => {
      entered();
      return new Promise<void>((resolve) => {
        release = resolve;
      });
    };
    const pending = qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      preparationId: seeded.preparationId,
    });
    await enteredPromise;
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("version pendant ready"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    release();
    await expect(pending).rejects.toBeInstanceOf(StudioError);
    const stored = await db
      .select({ status: technicalContracts.status })
      .from(technicalContracts)
      .where(eq(technicalContracts.id, first.contractId));
    expect(stored).toEqual([{ status: "DRAFT" }]);
  });

  it("replays an unchanged operation after a later version without creating one", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const operationX = newId("op");
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
    });
    const unchanged = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
      continuityOperationId: operationX,
    });
    expect(unchanged.outcome).toBe("UNCHANGED");
    expect(unchanged.applicable).toBe(true);
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("B"),
      continuityOperationId: newId("op"),
    });
    const late = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
      continuityOperationId: operationX,
    });
    expect(late.outcome).toBe("REPLAYED");
    expect(late.version).toBe(1);
    expect(late.applicable).toBe(false);
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("autre"),
        continuityOperationId: operationX,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: newId("rctr"),
        body: body("A"),
        continuityOperationId: operationX,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const rows = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(rows.map((row) => row.version).sort()).toEqual([1, 2]);
  });

  it("binds a corrective contract to the executed attempt and refuses a foreign one", async () => {
    const owner = await seedPilotProjectWithCognitiveFiliation("owner");
    const other = await seedPilotProjectWithCognitiveFiliation("other");
    const origin = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("exécuté"),
      markReady: true,
      cognitiveWorkId: owner.cognitiveWorkId,
      cognitiveRevision: owner.cognitiveRevision,
    });
    const attemptId = await executedAttempt({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    const missingDossier = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("correctif sans dossier"),
      correctsContractId: origin.contractId,
      originAttemptId: attemptId,
    });
    expect(missingDossier.version).toBe(1);
    expect(missingDossier.interventionId).toBe(origin.interventionId);
    expect(missingDossier.originDossier).toBe("ABSENT");
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: missingDossier.contractKey,
        body: body("correctif changé"),
        correctsContractId: origin.contractId,
        originAttemptId: newId("efx"),
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    const foreign = await executedAttempt({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: missingDossier.contractId,
      contractKey: missingDossier.contractKey,
      version: 1,
      fingerprint: missingDossier.fingerprint,
    });
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: newId("rctr"),
        body: body("mauvaise tentative"),
        correctsContractId: origin.contractId,
        originAttemptId: foreign,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const gitAttempt = await executedAttempt({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      kind: "GIT_PUBLICATION",
    });
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: newId("rctr"),
        body: body("tentative git"),
        correctsContractId: origin.contractId,
        originAttemptId: gitAttempt,
      }),
    ).rejects.toMatchObject({ code: "INVALID_REQUEST" });
    await expect(
      createTechnicalContract({
        pilotId: other.pilotId,
        projectId: other.projectId,
        preparationId: other.preparationId,
        contractKey: newId("rctr"),
        body: body("autre projet"),
        correctsContractId: origin.contractId,
        originAttemptId: attemptId,
      }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });

    await db.insert(realizationHandoffs).values({
      id: newId("rho"),
      attemptId,
      projectId: owner.projectId,
      pilotId: owner.pilotId,
      contractId: origin.contractId,
      contractVersion: origin.version,
      contractFingerprint: origin.fingerprint,
      status: "DELIVERED",
    });
    const verified = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("correctif avec dossier"),
      correctsContractId: origin.contractId,
      originAttemptId: attemptId,
    });
    expect(verified.originDossier).toBe("VERIFIED");
    const dossierCount = await db
      .select({ id: realizationHandoffs.id })
      .from(realizationHandoffs)
      .where(eq(realizationHandoffs.attemptId, attemptId));
    expect(dossierCount).toHaveLength(1);
  });

  it("closes only by a pilot decision and refuses an open attempt", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const created = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("à clôturer"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: created.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await expect(
      closeRealizationIntervention({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        interventionId: created.interventionId!,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: created.fingerprint,
    });
    const [first, second] = await Promise.all([
      closeRealizationIntervention({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        interventionId: created.interventionId!,
        note: "clôture",
      }),
      closeRealizationIntervention({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        interventionId: created.interventionId!,
        note: "clôture",
      }),
    ]);
    expect([first.idempotent, second.idempotent].sort()).toEqual([false, true]);
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.objectRef, created.interventionId!));
    expect(decisions).toHaveLength(1);
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seeded.pilotId,
      displayName: "owner",
      sessionId: "sess",
      authMode: "dev-test-login",
    });
    const other = await seedPilotProjectWithCognitiveFiliation("outsider");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: other.pilotId,
      displayName: "other",
      sessionId: "sess2",
      authMode: "dev-test-login",
    });
    const denied = await postClose(
      new Request("http://127.0.0.1/close", { method: "POST", body: JSON.stringify({ action: "close" }) }),
      { params: Promise.resolve({ projectId: seeded.projectId, interventionId: created.interventionId! }) },
    );
    expect(denied.status).toBe(404);
  });

  it("does not dispatch a version that was replaced after authorization", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const current = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("autorisé"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: current.fingerprint,
      confirmed: true,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("remplace le mandat"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const attempts = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(attempts).toEqual([{ status: "AUTHORIZED" }]);
    const executed = await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
      contractKey: key,
      version: current.version,
      fingerprint: current.fingerprint,
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("substitution après réalisation"),
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const versions = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(versions.map((row) => row.version).sort()).toEqual([1, 2]);
    expect(executed).toBeTruthy();
    const currentVersion = (
      await db
        .select({ id: technicalContracts.id })
        .from(technicalContracts)
        .where(eq(technicalContracts.contractKey, key))
        .orderBy(technicalContracts.version)
    ).at(-1);
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: currentVersion!.id,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toThrow(/seconde réalisation/);
  });

  it("refuses a version whose transaction starts after the intervention is closed", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("avant clôture"),
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforeVersionLock = async () => {
      entered = true;
      await gate;
    };
    const pending = createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("après clôture"),
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: first.interventionId!,
      note: "La mission est close",
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const versions = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(versions.map((row) => row.version)).toEqual([1]);
  });

  it("refuses a new effect on a closed intervention and still returns the contract", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("clos"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("brouillon clos"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: ready.interventionId!,
      note: "clôture",
    });
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: draft.interventionId!,
      note: "clôture",
    });
    const readable = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
    });
    expect(readable.status).toBe("READY");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seeded.pilotId,
      displayName: "owner",
      sessionId: "sess",
      authMode: "dev-test-login",
    });
    const refused = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
      params: Promise.resolve({ projectId: seeded.projectId, contractId: draft.contractId }),
    });
    expect(refused.status).toBeGreaterThanOrEqual(400);
    const stillDraft = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(stillDraft.status).toBe("DRAFT");
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: ready.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("orders closure ahead of a preparation that has not taken the lock", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("course clôture"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforePrepareLock = async () => {
      entered = true;
      await gate;
    };
    const pending = prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: ready.interventionId!,
      note: "clôture pendant la préparation",
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("refuses preparation of a version that became historical before the lock", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("v1"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforePrepareLock = async () => {
      entered = true;
      await gate;
    };
    const pending = prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("v2"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("keeps a single decision when refusal and authorization race", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("oui ou non"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforeAuthorityLock = async () => {
      entered = true;
      await gate;
    };
    const pending = authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    continuityTestHooks.beforeAuthorityLock = null;
    const refused = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: ready.fingerprint,
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const again = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: ready.fingerprint,
    });
    expect(again.decisionId).toBe(refused.decisionId);
    expect(again.idempotent).toBe(true);
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.sourceRef, prepared.attemptId));
    expect(decisions).toHaveLength(1);
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const attempts = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(attempts).toEqual([{ status: "CANCELLED" }]);
  });

  it("keeps the mandate when authorization wins the race", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("le oui gagne"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforeAuthorityLock = async () => {
      entered = true;
      await gate;
    };
    const pending = refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: ready.fingerprint,
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    continuityTestHooks.beforeAuthorityLock = null;
    const authorized = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const replay = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    expect(replay.decisionId).toBe(authorized.decisionId);
    expect(replay.idempotent).toBe(true);
    const decisions = await db
      .select({ kind: humanDecisions.kind })
      .from(humanDecisions)
      .where(eq(humanDecisions.sourceRef, prepared.attemptId));
    expect(decisions.map((row) => row.kind)).toEqual(["CURSOR_EXECUTION_MANDATE"]);
    const attempts = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(attempts).toEqual([{ status: "AUTHORIZED" }]);
  });

  it("rejects an unchanged body when the business references differ", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("identique"),
    });
    const other = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("autre mission"),
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: first.contractKey,
        body: body("identique"),
        interventionId: other.interventionId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: first.contractKey,
        body: body("identique"),
        supersedesContractId: other.contractId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const originAttempt = await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: other.contractId,
      contractKey: other.contractKey,
      version: other.version,
      fingerprint: other.fingerprint,
    });
    const corrective = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("correctif"),
      correctsContractId: other.contractId,
      originAttemptId: originAttempt,
    });
    const foreignAttempt = await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      contractKey: first.contractKey,
      version: first.version,
      fingerprint: first.fingerprint,
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: corrective.contractKey,
        body: body("correctif"),
        originAttemptId: foreignAttempt,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const operationId = newId("rcop");
    const unchanged = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: first.contractKey,
      body: body("identique"),
      continuityOperationId: operationId,
    });
    expect(unchanged.outcome).toBe("UNCHANGED");
    expect(unchanged.applicable).toBe(true);
    expect(unchanged.version).toBe(1);
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: first.interventionId!,
      note: "clôture après identité",
    });
    const replay = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: first.contractKey,
      body: body("identique"),
      continuityOperationId: operationId,
    });
    expect(replay.outcome).toBe("REPLAYED");
    expect(replay.applicable).toBe(false);
    expect(replay.contractId).toBe(first.contractId);
    const versions = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, first.contractKey));
    expect(versions.map((row) => row.version)).toEqual([1]);
    const readable = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(readable.status).toBe("DRAFT");
  });

  it("continues the current version after an obsolete mandate and blocks an uncertain attempt", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("mandat initial"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui, version 1",
      inspectedFingerprint: first.fingerprint,
      confirmed: true,
    });
    const second = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("version suivante"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const next = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: second.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const mandate = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: next.attemptId,
      statement: "Oui, version 2",
      inspectedFingerprint: second.fingerprint,
      confirmed: true,
    });
    expect(mandate.status).toBe("AUTHORIZED");
    const sent = await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: next.attemptId,
    });
    expect(sent.status).toBe("COMPLETED");
    const old = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(old).toEqual([{ status: "AUTHORIZED" }]);
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);

    const blocked = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("effet incertain"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: blocked.contractId,
      contractKey: blocked.contractKey,
      version: blocked.version,
      fingerprint: blocked.fingerprint,
      status: "DISPATCHED",
    });
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: blocked.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: blocked.contractKey,
        body: body("contournement"),
        cognitiveWorkId: seeded.cognitiveWorkId,
        cognitiveRevision: seeded.cognitiveRevision,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });
});
```

## 15. Diff utile A — 0c2c50a0 vers ebbed513

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 0c730e33..af0873b7 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 : conception intégrée du conducteur cognitif et de la production Nora
·
+> **Correctif du 29 novembre 2026.** Si le contrat déjà porté par la préparation a été réalisé, réservé ou laissé dans un effet incertain, le pont bloque sans créer de version. Aucune origine n'est déduite du texte. La qualification sémantique complète reste au cycle 2.
+
 > **Raccordement minimal du 29 novembre 2026.** Le pont Nora ne fabrique plus de clé de contrat à partir de l'horloge. Il poursuit la clé déjà portée par la préparation, crée une clé stable pour une finalité nouvelle, ou bloque si plusieurs contrats existent sans référence explicite. Le cycle 2 reste propriétaire de la qualification sémantique des nouvelles demandes.
·
 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 001bac4f..064d1d0c 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor
·
+> **Correctif du 29 novembre 2026.** La filiation corrective vérifie le contrat, la version, la tentative Cursor et distingue un dossier présent d'un dossier absent. Le verrou transactionnel de réalisation est partagé par le versionnement, la clôture, READY, la préparation, l'autorisation et le claim. Il n'est pas tenu pendant un appel externe.
+
 > **Écart traité le 29 novembre 2026, cycle 1.** Le modèle `technical_contracts` est conservé. L'identité logique reste `contractKey`, l'identité de version reste `id`. `supersedesContractId` ne porte que la succession de versions. La filiation corrective utilise `corrects_contract_id` et, si elle est vérifiée, `origin_attempt_id`. Aucune empreinte historique n'est recalculée.
·
 ## Base d'investigation architecture et UX — ML5
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index d3fd1a4f..6fda8b6d 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Préparation cognitive transverse de Nora et réalisation technique gouvernée
·
+> **Correctif du 29 novembre 2026.** Une révision reste possible tant que la réalisation n'a pas commencé. Après une tentative réellement exécutée, la poursuite exige un nouveau contrat. Un refus avant effet ne compte pas comme une réalisation. Le rejeu d'une opération retrouve son résultat initial et ne le présente pas comme la version applicable s'il ne l'est plus.
+
 > **Comportement introduit le 29 novembre 2026, cycle 1.** La première préparation contractuelle d'une finalité nouvelle crée une intervention et un contrat V1. Une modification du contenu canonique crée la version suivante dans la même intervention et référence la version précédente. Le même contenu, la même opération rejouée ou une simple consultation ne créent rien. Un contrat correctif est un nouveau contrat dans l'intervention d'origine, uniquement si l'origine est vérifiée. Un rattachement ambigu bloque sans contrat parasite. Ce document de conception n'est pas réécrit.
·
 ## Contrat fonctionnel consolidé — trajectoire ML5
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index db3b148c..c9ab0ac1 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-CONTINUITY-CORRECTIVE-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — consolidation corrective du socle contractuel
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `0c2c50a014c7cdc46a33494f382990a62dab8ea7`
+- **commit**: `fix(next): enforce realization contract continuity and authority` — SHA exact consigné dans le Review Pack après publication
+- **schema_revision**: migration additive `031_realization_continuity_operations` ; constante déclarative alignée sur ce nom. Elle n'observe pas une base. Le schéma appliqué en DEV et e2e est 031. RECETTE reste non migrée.
+- **scope**: qualification READY sur le chemin serveur réel, rejeu tardif sans version parasite, filiation corrective exacte, clôture par décision du Pilote, verrou de réalisation partagé avec la réservation d'effet
+- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN — BY MANDATE · RECETTE non déployée
+- **reserves**: la qualification sémantique des nouvelles demandes reste au cycle 2 ; le service conversationnel ne reçoit pas encore de référence d'origine structurée, donc un contrat déjà réalisé bloque au lieu d'être deviné
+
 ## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-CONTRACT-CONTINUITY-DEV
·
 - **date_local**: 2026-11-29 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index a7f00edc..05df3497 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
·
+> **Correctif du 29 novembre 2026.** La qualification READY passe par le chemin serveur et refuse une version historique sans la modifier. Une opération inchangée reste identifiable après une version ultérieure. Un contrat déjà réalisé n'est pas révisé : un correctif exige la tentative Cursor de la version d'origine. La clôture est une décision du Pilote et n'annule pas une réalisation active. NO RELEASE. NOT ADOPTED.
+
 > **Cycle 1 — 29 novembre 2026 — socle DEV, non adopté.** Une intervention `realization_interventions` regroupe les contrats de réalisation. Les nouvelles versions exigent une intervention. Les contrats historiques restent explicitement non rattachés. Le contenu canonique inchangé ne crée pas de version. Une version non courante ne peut plus être qualifiée READY ni préparée pour exécution. La production cognitive complète, la visionneuse et l'exécution LIVE restent hors de ce cycle. NO RELEASE.
·
 > **Registre de revue ML5 — contenu validé comme support de suivi par Morris ; Gate C accepté avec réserves et GO de construction ML5 exprimés le 23/11/2026.** Aucun GO implicite de push projet, PR, merge, recette/cutover, release, adoption ou promotion.
diff --git a/projects/sfia-studio-next/web/scripts/db-migrate.sh b/projects/sfia-studio-next/web/scripts/db-migrate.sh
index 4f4f6aab..7390c320 100755
--- a/projects/sfia-studio-next/web/scripts/db-migrate.sh
+++ b/projects/sfia-studio-next/web/scripts/db-migrate.sh
@@ -48,4 +48,5 @@ apply "027_derived_embedding_chunks.sql"
 apply "028_pilot_portfolio_organization.sql"
 apply "029_preparation_title_and_project_name.sql"
 apply "030_realization_interventions.sql"
-echo "db:migrate OK (001→030)"
\ No newline at end of file
+apply "031_realization_continuity_operations.sql"
+echo "db:migrate OK (001→031)"
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/db/schema.ts b/projects/sfia-studio-next/web/src/db/schema.ts
index 1df27db7..aae1dc0f 100644
--- a/projects/sfia-studio-next/web/src/db/schema.ts
+++ b/projects/sfia-studio-next/web/src/db/schema.ts
@@ -936,6 +936,7 @@ export const realizationInterventions = pgTable(
     closedAt: timestamp("closed_at", { withTimezone: true }),
     closedByPilotId: text("closed_by_pilot_id").references(() => pilots.id),
     closureNote: text("closure_note"),
+    closureDecisionId: text("closure_decision_id").references(() => humanDecisions.id),
     createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
     updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
   },
@@ -998,6 +999,38 @@ export const technicalContracts = pgTable(
   ],
 );
·
+/**
+ * Result of one realization operation, including a replay that created no version.
+ * Historical operations without this row keep their contract version and are not backfilled.
+ */
+export const realizationContinuityOperations = pgTable(
+  "realization_continuity_operations",
+  {
+    id: text("id").primaryKey(),
+    projectId: text("project_id")
+      .notNull()
+      .references(() => projects.id),
+    pilotId: text("pilot_id")
+      .notNull()
+      .references(() => pilots.id),
+    operationId: text("operation_id").notNull(),
+    contractId: text("contract_id")
+      .notNull()
+      .references(() => technicalContracts.id),
+    contractKey: text("contract_key").notNull(),
+    fingerprint: text("fingerprint").notNull(),
+    basedOnContractId: text("based_on_contract_id"),
+    correctsContractId: text("corrects_contract_id"),
+    originAttemptId: text("origin_attempt_id"),
+    interventionId: text("intervention_id"),
+    operationNature: text("operation_nature").notNull(),
+    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
+  },
+  (t) => [
+    uniqueIndex("realization_continuity_operations_uidx").on(t.projectId, t.operationId),
+  ],
+);
+
 /** D7 — realization handoff per Cursor attempt (immutable binding). */
 export const realizationHandoffs = pgTable(
   "realization_handoffs",
@@ -1299,4 +1332,5 @@ export const pilotSpaceOrganization = pgTable(
   ],
 );
·
-export const schemaRevision = "028_pilot_portfolio_organization";
\ No newline at end of file
+/** Declarative expected revision. It does not observe a live database. */
+export const schemaRevision = "031_realization_continuity_operations";
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 78ee27b1..d2b321e6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -460,6 +460,37 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   }
+  if (resolved.contractKey && !input.originContractId) {
+    const { contractRealizationPosture } = await import(
+      "@/domains/execution/realization-continuity"
+    );
+    const posture = await contractRealizationPosture({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      contractKey: resolved.contractKey,
+    });
+    if (posture === "UNCERTAIN" || posture === "RESERVED") {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: evaluated,
+        prepared: null,
+        blockedReason: "Effet incertain ou réservé — réconcilier avant une nouvelle réalisation",
+        cursorRedispatch: false,
+      };
+    }
+    if (posture === "EXECUTED") {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: evaluated,
+        prepared: null,
+        blockedReason:
+          "Contrat déjà réalisé — nouveau contrat correctif requis, aucune version ajoutée",
+        cursorRedispatch: false,
+      };
+    }
+  }
   const key = input.originContractId
     ? `rctr_${input.originContractId}`
     : (resolved.contractKey ?? `rctr_${input.preparationId}`);
@@ -510,6 +541,16 @@ export async function bridgeNoraTurnToContractPreparation(
     } catch {
       /* observational */
     }
+    if (created.applicable === false) {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: evaluated,
+        prepared: null,
+        blockedReason: `Opération déjà résolue par ${created.contractId} v${created.version}, qui n'est plus la version applicable`,
+        cursorRedispatch: false,
+      };
+    }
     return {
       intentDetected,
       correctiveIntent,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index ac6649c7..b08046b0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -1,4 +1,4 @@
-import { and, eq } from "drizzle-orm";
+import { and, desc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, projects, technicalContracts } from "@/db/schema";
 import { insertHumanDecision } from "@/domains/decisions/service";
@@ -103,20 +103,6 @@ export async function prepareCursorExecution(input: {
     ensureDir: true,
   });
·
-  const prior = (
-    await db
-      .select()
-      .from(effectAttempts)
-      .where(
-        and(
-          eq(effectAttempts.pilotId, input.pilotId),
-          eq(effectAttempts.projectId, input.projectId),
-          eq(effectAttempts.correlationKey, input.correlationKey),
-        ),
-      )
-      .limit(1)
-  )[0];
-
   const mode = resolveCursorAdapterMode();
   const gitScope = contract.gitScopeJson
     ? (JSON.parse(contract.gitScopeJson) as CursorExecutionPlan["gitScope"])
@@ -197,56 +183,96 @@ export async function prepareCursorExecution(input: {
   };
   const fingerprint = contract.fingerprint;
   const planFp = planFingerprintPayload(plan);
+  const { contractRealizationPosture, lockRealization } = await import("./realization-continuity");
·
-  if (prior) {
-    if (prior.kind !== "CURSOR_EXECUTION") {
-      throw new StudioError("CONFLICT", "correlationKey déjà utilisé par un autre kind");
+  return db.transaction(async (tx) => {
+    await lockRealization(tx, input.projectId);
+    const prior = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(
+          and(
+            eq(effectAttempts.pilotId, input.pilotId),
+            eq(effectAttempts.projectId, input.projectId),
+            eq(effectAttempts.correlationKey, input.correlationKey),
+          ),
+        )
+        .limit(1)
+    )[0];
+    if (prior) {
+      if (prior.kind !== "CURSOR_EXECUTION") {
+        throw new StudioError("CONFLICT", "correlationKey déjà utilisé par un autre kind");
+      }
+      if (prior.fingerprint !== fingerprint) {
+        throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
+          exposeMessage: true,
+        });
+      }
+      const priorPlan = JSON.parse(prior.planJson) as CursorExecutionPlan;
+      if (planFingerprintPayload(priorPlan) !== planFp) {
+        throw new StudioError(
+          "CONFLICT",
+          "PAYLOAD_MISMATCH — même correlationKey, cible/workspace/capacités différents",
+          { exposeMessage: true },
+        );
+      }
+      return {
+        attemptId: prior.id,
+        status: prior.status,
+        idempotent: true as const,
+        fingerprint: prior.fingerprint,
+        plan: priorPlan,
+      };
     }
-    if (prior.fingerprint !== fingerprint) {
-      throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
-        exposeMessage: true,
-      });
+    const posture = await contractRealizationPosture({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      contractKey: contract.contractKey,
+    });
+    if (posture === "UNCERTAIN" || posture === "RESERVED" || posture === "EXECUTED" || posture === "AUTHORIZED") {
+      throw new StudioError(
+        "CONFLICT",
+        "Une nouvelle correlationKey ne crée pas une seconde réalisation de ce contrat",
+        { exposeMessage: true },
+      );
     }
-    const priorPlan = JSON.parse(prior.planJson) as CursorExecutionPlan;
-    if (planFingerprintPayload(priorPlan) !== planFp) {
+    if (posture === "PREPARATORY") {
       throw new StudioError(
         "CONFLICT",
-        "PAYLOAD_MISMATCH — même correlationKey, cible/workspace/capacités différents",
+        "Une tentative préparatoire existe déjà pour ce contrat",
         { exposeMessage: true },
       );
     }
+    const fresh = (
+      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, contract.id)).limit(1)
+    )[0];
+    if (!fresh || fresh.status !== "READY" || fresh.fingerprint !== fingerprint) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat plus applicable à la préparation");
+    }
+    const attemptId = newId("efx");
+    const now = new Date();
+    await tx.insert(effectAttempts).values({
+      id: attemptId,
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "PREPARED",
+      correlationKey: input.correlationKey,
+      fingerprint,
+      planJson: JSON.stringify(plan),
+      resultJson: JSON.stringify({ reportStatus: "EXPECTED" } satisfies CursorLiveProjection),
+      createdAt: now,
+      updatedAt: now,
+    });
     return {
-      attemptId: prior.id,
-      status: prior.status,
-      idempotent: true as const,
-      fingerprint: prior.fingerprint,
-      plan: priorPlan,
+      attemptId,
+      status: "PREPARED" as const,
+      idempotent: false as const,
+      fingerprint,
+      plan,
     };
-  }
-
-  const attemptId = newId("efx");
-  const now = new Date();
-  await db.insert(effectAttempts).values({
-    id: attemptId,
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    kind: "CURSOR_EXECUTION",
-    status: "PREPARED",
-    correlationKey: input.correlationKey,
-    fingerprint,
-    planJson: JSON.stringify(plan),
-    resultJson: JSON.stringify({ reportStatus: "EXPECTED" } satisfies CursorLiveProjection),
-    createdAt: now,
-    updatedAt: now,
   });
-
-  return {
-    attemptId,
-    status: "PREPARED" as const,
-    idempotent: false as const,
-    fingerprint,
-    plan,
-  };
 }
·
 /**
@@ -386,13 +412,36 @@ export async function authorizeCursorExecution(input: {
       );
     }
·
+    const planForLock = JSON.parse(row.planJson) as CursorExecutionPlan;
+    const { lockRealization } = await import("./realization-continuity");
+    await lockRealization(tx, input.projectId);
     const contract = (
       await tx
         .select()
         .from(technicalContracts)
-        .where(eq(technicalContracts.id, (JSON.parse(row.planJson) as CursorExecutionPlan).contractId))
+        .where(eq(technicalContracts.id, planForLock.contractId))
         .limit(1)
     )[0];
+    const currentVersion = (
+      await tx
+        .select({ version: technicalContracts.version })
+        .from(technicalContracts)
+        .where(
+          and(
+            eq(technicalContracts.projectId, input.projectId),
+            eq(technicalContracts.contractKey, planForLock.contractKey),
+          ),
+        )
+        .orderBy(desc(technicalContracts.version))
+        .limit(1)
+    )[0];
+    if (!currentVersion || currentVersion.version !== planForLock.contractVersion) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Version historique — le mandat ne peut plus être donné",
+        { exposeMessage: true },
+      );
+    }
     if (!contract || contract.status !== "READY") {
       throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat non READY au moment D6");
     }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index 4e8ee2d3..06a6cb4b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -2,9 +2,9 @@
  * Atomic Cursor attempt claim — mirrors Git publication fencing (P0-01).
  */
·
-import { and, eq, sql } from "drizzle-orm";
+import { and, desc, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts } from "@/db/schema";
+import { effectAttempts, technicalContracts } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";
 import {
   extendClaim,
@@ -71,12 +71,49 @@ export async function claimCursorAttempt(
 ): Promise<{ claim: EffectClaim; sendRequestedAt: string | null } | null> {
   const now = new Date();
   const stampSend = opts?.stampSendIntent !== false;
-  const row = (
-    await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
-  )[0];
-  if (!row || row.status !== fromStatus) return null;
-  if (row.kind !== "CURSOR_EXECUTION") return null;
-  const prev = readClaim(row.resultJson);
+  const { lockRealization } = await import("./realization-continuity");
+  return db.transaction(async (tx) => {
+    const current = (
+      await tx.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
+    )[0];
+    if (!current || current.status !== fromStatus || current.kind !== "CURSOR_EXECUTION") return null;
+    await lockRealization(tx, current.projectId);
+    const row = (
+      await tx.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
+    )[0];
+    if (!row || row.status !== fromStatus) return null;
+    let plan: { contractId?: string; contractKey?: string } = {};
+    try {
+      plan = JSON.parse(row.planJson) as typeof plan;
+    } catch {
+      return null;
+    }
+    if (!plan.contractId || !plan.contractKey) return null;
+    const contract = (
+      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, plan.contractId)).limit(1)
+    )[0];
+    const latest = (
+      await tx
+        .select({ version: technicalContracts.version })
+        .from(technicalContracts)
+        .where(
+          and(
+            eq(technicalContracts.projectId, row.projectId),
+            eq(technicalContracts.contractKey, plan.contractKey),
+          ),
+        )
+        .orderBy(desc(technicalContracts.version))
+        .limit(1)
+    )[0];
+    if (
+      !contract ||
+      contract.status !== "READY" ||
+      contract.fingerprint !== row.fingerprint ||
+      latest?.version !== contract.version
+    ) {
+      return null;
+    }
+    const prev = readClaim(row.resultJson);
   if (fromStatus === "AMBIGUOUS") {
     if (isClaimActive(prev, now.getTime())) return null;
     // CF-03: never blind-redispatch after a possible external send.
@@ -117,12 +154,13 @@ export async function claimCursorAttempt(
           eq(effectAttempts.status, fromStatus),
           eq(effectAttempts.kind, "CURSOR_EXECUTION"),
         );
-  const claimed = await db
-    .update(effectAttempts)
-    .set({ status: "DISPATCHED", resultJson: nextJson, updatedAt: now })
-    .where(where)
-    .returning({ id: effectAttempts.id });
-  return claimed[0] ? { claim, sendRequestedAt } : null;
+    const claimed = await tx
+      .update(effectAttempts)
+      .set({ status: "DISPATCHED", resultJson: nextJson, updatedAt: now })
+      .where(where)
+      .returning({ id: effectAttempts.id });
+    return claimed[0] ? { claim, sendRequestedAt } : null;
+  });
 }
·
 export async function persistCursorOwnedResult(input: {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 644153ab..4f128b16 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -8,9 +8,12 @@ import { and, desc, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
   effectAttempts,
+  realizationContinuityOperations,
+  realizationHandoffs,
   realizationInterventions,
   technicalContracts,
 } from "@/db/schema";
+import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "./types";
@@ -18,6 +21,14 @@ import { instructionFingerprint } from "./technical-contract-fingerprint";
 import type { ContractReadiness } from "./technical-contract";
·
 export type ContinuityOutcome = "CREATED" | "UNCHANGED" | "REPLAYED";
+export type OriginDossier = "VERIFIED" | "ABSENT" | "NOT_CORRECTIVE";
+export type RealizationPosture =
+  | "NONE"
+  | "PREPARATORY"
+  | "AUTHORIZED"
+  | "RESERVED"
+  | "UNCERTAIN"
+  | "EXECUTED";
·
 export type PersistedContractVersion = {
   contractId: string;
@@ -33,8 +44,33 @@ export type PersistedContractVersion = {
   correctsContractId: string | null;
   originAttemptId: string | null;
   outcome: ContinuityOutcome;
+  /** False when the operation result is no longer the version that may be qualified or executed. */
+  applicable: boolean;
+  originDossier: OriginDossier;
 };
·
+/**
+ * Deterministic pauses for concurrency tests. Production leaves them unset.
+ * They run before the transaction, never while an external call is in progress.
+ */
+export const continuityTestHooks: {
+  beforeReadyLock: null | (() => Promise<void>);
+  beforeVersionLock: null | (() => Promise<void>);
+  beforeCloseLock: null | (() => Promise<void>);
+} = {
+  beforeReadyLock: null,
+  beforeVersionLock: null,
+  beforeCloseLock: null,
+};
+
+type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
+
+/** One project lock orders versioning, closure, READY, prepare, authorization and claim. */
+export async function lockRealization(tx: Tx, projectId: string) {
+  const key = `${projectId}:realization`;
+  await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${key}))`);
+}
+
 type ContractRow = typeof technicalContracts.$inferSelect;
·
 function isUniqueViolation(error: unknown): boolean {
@@ -58,7 +94,12 @@ function readinessOf(row: ContractRow): ContractReadiness | null {
   }
 }
·
-function toPersisted(row: ContractRow, outcome: ContinuityOutcome): PersistedContractVersion {
+function toPersisted(
+  row: ContractRow,
+  outcome: ContinuityOutcome,
+  applicable: boolean,
+  originDossier: OriginDossier = "NOT_CORRECTIVE",
+): PersistedContractVersion {
   return {
     contractId: row.id,
     contractKey: row.contractKey,
@@ -73,9 +114,297 @@ function toPersisted(row: ContractRow, outcome: ContinuityOutcome): PersistedCon
     correctsContractId: row.correctsContractId ?? null,
     originAttemptId: row.originAttemptId ?? null,
     outcome,
+    applicable,
+    originDossier,
   };
 }
·
+function sameRef(left?: string | null, right?: string | null) {
+  return (left ?? null) === (right ?? null);
+}
+
+function sendMayHaveOccurred(resultJson: string | null | undefined): boolean {
+  try {
+    const live = JSON.parse(resultJson || "{}") as Record<string, unknown>;
+    return Boolean(
+      live.sendRequestedAt || live.ackReceivedAt || live.runObservedAt || live.agentId || live.runId,
+    );
+  } catch {
+    return false;
+  }
+}
+
+const POSTURE_RANK: Record<RealizationPosture, number> = {
+  NONE: 0,
+  PREPARATORY: 1,
+  AUTHORIZED: 2,
+  EXECUTED: 3,
+  RESERVED: 4,
+  UNCERTAIN: 5,
+};
+
+function postureOfAttempt(attempt: {
+  kind: string;
+  status: string;
+  resultJson: string | null;
+}): RealizationPosture {
+  if (attempt.kind !== "CURSOR_EXECUTION") return "NONE";
+  if (attempt.status === "AMBIGUOUS") return "UNCERTAIN";
+  if (attempt.status === "DISPATCHED") return "RESERVED";
+  if (
+    attempt.status === "COMPLETED" ||
+    attempt.status === "FAILED" ||
+    attempt.status === "CONFLICT" ||
+    sendMayHaveOccurred(attempt.resultJson)
+  ) {
+    return "EXECUTED";
+  }
+  if (attempt.status === "AUTHORIZED") return "AUTHORIZED";
+  if (attempt.status === "PREPARED") return "PREPARATORY";
+  return "NONE";
+}
+
+async function postureForContractKey(
+  tx: Pick<typeof db, "select">,
+  projectId: string,
+  pilotId: string,
+  contractKey: string,
+): Promise<RealizationPosture> {
+  const attempts = await tx
+    .select({
+      kind: effectAttempts.kind,
+      status: effectAttempts.status,
+      resultJson: effectAttempts.resultJson,
+      planJson: effectAttempts.planJson,
+    })
+    .from(effectAttempts)
+    .where(and(eq(effectAttempts.projectId, projectId), eq(effectAttempts.pilotId, pilotId)));
+  let posture: RealizationPosture = "NONE";
+  for (const attempt of attempts) {
+    let planKey: string | null = null;
+    try {
+      planKey = (JSON.parse(attempt.planJson) as { contractKey?: string }).contractKey ?? null;
+    } catch {
+      planKey = null;
+    }
+    if (planKey !== contractKey) continue;
+    const next = postureOfAttempt(attempt);
+    if (POSTURE_RANK[next] > POSTURE_RANK[posture]) posture = next;
+  }
+  return posture;
+}
+
+function refuseMutationForPosture(posture: RealizationPosture) {
+  if (posture === "UNCERTAIN") {
+    throw new StudioError(
+      "CONFLICT",
+      "Effet incertain — réconcilier avant toute nouvelle réalisation",
+      { exposeMessage: true },
+    );
+  }
+  if (posture === "RESERVED") {
+    throw new StudioError(
+      "CONFLICT",
+      "Réalisation réservée — une nouvelle version ne peut pas la remplacer",
+      { exposeMessage: true },
+    );
+  }
+  if (posture === "EXECUTED") {
+    throw new StudioError(
+      "CONFLICT",
+      "Contrat déjà réalisé — une nouvelle réalisation exige un nouveau contrat",
+      { exposeMessage: true },
+    );
+  }
+}
+
+async function contractHasOpenAttempt(
+  tx: Tx,
+  projectId: string,
+  pilotId: string,
+  contractKey: string,
+) {
+  const attempts = await tx
+    .select({ status: effectAttempts.status, planJson: effectAttempts.planJson, kind: effectAttempts.kind })
+    .from(effectAttempts)
+    .where(and(eq(effectAttempts.projectId, projectId), eq(effectAttempts.pilotId, pilotId)));
+  return attempts.some((attempt) => {
+    if (attempt.kind !== "CURSOR_EXECUTION") return false;
+    let planKey: string | null = null;
+    try {
+      planKey = (JSON.parse(attempt.planJson) as { contractKey?: string }).contractKey ?? null;
+    } catch {
+      planKey = null;
+    }
+    if (planKey !== contractKey) return false;
+    return ["PREPARED", "AUTHORIZED", "DISPATCHED", "AMBIGUOUS"].includes(attempt.status);
+  });
+}
+
+export async function contractRealizationPosture(input: {
+  pilotId: string;
+  projectId: string;
+  contractKey: string;
+}): Promise<RealizationPosture> {
+  return postureForContractKey(db, input.projectId, input.pilotId, input.contractKey);
+}
+
+function assertSameOperation(
+  stored: {
+    contractKey: string;
+    fingerprint: string;
+    basedOnContractId: string | null;
+    correctsContractId: string | null;
+    originAttemptId: string | null;
+    interventionId: string | null;
+  },
+  input: {
+    contractKey: string;
+    fingerprint: string;
+    basedOnContractId?: string | null;
+    correctsContractId?: string | null;
+    originAttemptId?: string | null;
+    interventionId?: string | null;
+  },
+) {
+  const same =
+    stored.contractKey === input.contractKey &&
+    stored.fingerprint === input.fingerprint &&
+    sameRef(stored.basedOnContractId, input.basedOnContractId) &&
+    sameRef(stored.correctsContractId, input.correctsContractId) &&
+    sameRef(stored.originAttemptId, input.originAttemptId) &&
+    (!input.interventionId || stored.interventionId === input.interventionId);
+  if (!same) {
+    throw new StudioError(
+      "CONFLICT",
+      "Conflit de payload — cette opération a déjà un résultat différent",
+      { exposeMessage: true },
+    );
+  }
+}
+
+async function rememberOperation(
+  tx: Tx,
+  input: {
+    projectId: string;
+    pilotId: string;
+    contractKey: string;
+    fingerprint: string;
+    continuityOperationId?: string | null;
+    basedOnContractId?: string | null;
+    correctsContractId?: string | null;
+    originAttemptId?: string | null;
+  },
+  result: { id: string; interventionId: string | null; correctsContractId: string | null; originAttemptId: string | null },
+  nature: "CREATE" | "REVISE" | "UNCHANGED" | "CORRECTIVE",
+) {
+  if (!input.continuityOperationId) return;
+  await tx.insert(realizationContinuityOperations).values({
+    id: newId("rcop"),
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    operationId: input.continuityOperationId,
+    contractId: result.id,
+    contractKey: input.contractKey,
+    fingerprint: input.fingerprint,
+    basedOnContractId: input.basedOnContractId ?? null,
+    correctsContractId: input.correctsContractId ?? null,
+    originAttemptId: input.originAttemptId ?? null,
+    interventionId: result.interventionId,
+    operationNature: nature,
+    createdAt: new Date(),
+  });
+}
+
+async function assertCorrectiveAttempt(
+  tx: Tx,
+  input: {
+    projectId: string;
+    pilotId: string;
+    origin: ContractRow;
+    originAttemptId: string;
+  },
+): Promise<OriginDossier> {
+  const originPosture = await postureForContractKey(
+    tx,
+    input.projectId,
+    input.pilotId,
+    input.origin.contractKey,
+  );
+  if (originPosture === "UNCERTAIN" || originPosture === "RESERVED") {
+    throw new StudioError(
+      "CONFLICT",
+      "Réalisation d'origine active ou incertaine — réconcilier avant le contrat correctif",
+      { exposeMessage: true },
+    );
+  }
+  const attempt = (
+    await tx
+      .select()
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, input.originAttemptId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!attempt) throw new StudioError("NOT_FOUND", "Tentative d'origine introuvable");
+  if (attempt.kind !== "CURSOR_EXECUTION") {
+    throw new StudioError(
+      "INVALID_REQUEST",
+      "Seule une tentative Cursor de la version d'origine peut fonder un correctif",
+      { exposeMessage: true },
+    );
+  }
+  let plan: { contractId?: string; contractKey?: string; contractVersion?: number; contractFingerprint?: string } = {};
+  try {
+    plan = JSON.parse(attempt.planJson) as typeof plan;
+  } catch {
+    plan = {};
+  }
+  if (plan.contractId !== input.origin.id || plan.contractKey !== input.origin.contractKey) {
+    throw new StudioError(
+      "CONFLICT",
+      "La tentative ne correspond pas au contrat d'origine",
+      { exposeMessage: true },
+    );
+  }
+  if (plan.contractVersion != null && plan.contractVersion !== input.origin.version) {
+    throw new StudioError("CONFLICT", "La tentative vise une autre version du contrat d'origine", {
+      exposeMessage: true,
+    });
+  }
+  if (plan.contractFingerprint && plan.contractFingerprint !== input.origin.fingerprint) {
+    throw new StudioError("CONFLICT", "L'empreinte de la tentative ne correspond pas à l'origine", {
+      exposeMessage: true,
+    });
+  }
+  const attemptPosture = postureOfAttempt(attempt);
+  if (attemptPosture !== "EXECUTED") {
+    throw new StudioError(
+      "CONFLICT",
+      "La tentative d'origine n'est pas une réalisation exécutée",
+      { exposeMessage: true },
+    );
+  }
+  return dossierFor(tx, attempt.id);
+}
+
+async function dossierFor(tx: Tx, attemptId: string | null): Promise<OriginDossier> {
+  if (!attemptId) return "ABSENT";
+  const handoff = (
+    await tx
+      .select({ id: realizationHandoffs.id })
+      .from(realizationHandoffs)
+      .where(eq(realizationHandoffs.attemptId, attemptId))
+      .limit(1)
+  )[0];
+  return handoff ? "VERIFIED" : "ABSENT";
+}
+
 async function latestVersion(
   tx: Pick<typeof db, "select">,
   projectId: string,
@@ -192,12 +521,12 @@ export async function persistRealizationContractVersion(input: {
   correctsContractId?: string | null;
   originAttemptId?: string | null;
 }): Promise<PersistedContractVersion> {
-  const lockKey = `${input.projectId}:${input.contractKey}`;
+  if (continuityTestHooks.beforeVersionLock) await continuityTestHooks.beforeVersionLock();
   try {
-    return await writeVersion(input, lockKey);
+    return await writeVersion(input);
   } catch (error) {
     if (!isUniqueViolation(error)) throw error;
-    return await writeVersion(input, lockKey);
+    return await writeVersion(input);
   }
 }
·
@@ -222,13 +551,41 @@ async function writeVersion(
     correctsContractId?: string | null;
     originAttemptId?: string | null;
   },
-  lockKey: string,
 ): Promise<PersistedContractVersion> {
   return db.transaction(async (tx) => {
-    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${lockKey}))`);
+    await lockRealization(tx, input.projectId);
·
     if (input.continuityOperationId) {
-      const replay = (
+      const recorded = (
+        await tx
+          .select()
+          .from(realizationContinuityOperations)
+          .where(
+            and(
+              eq(realizationContinuityOperations.projectId, input.projectId),
+              eq(realizationContinuityOperations.pilotId, input.pilotId),
+              eq(realizationContinuityOperations.operationId, input.continuityOperationId),
+            ),
+          )
+          .limit(1)
+      )[0];
+      if (recorded) {
+        assertSameOperation(recorded, input);
+        const stored = (
+          await tx
+            .select()
+            .from(technicalContracts)
+            .where(eq(technicalContracts.id, recorded.contractId))
+            .limit(1)
+        )[0];
+        if (!stored) throw new StudioError("INTERNAL", "Résultat d'opération introuvable");
+        const current = await latestVersion(tx, input.projectId, stored.contractKey);
+        const dossier = stored.correctsContractId
+          ? await dossierFor(tx, stored.originAttemptId)
+          : "NOT_CORRECTIVE";
+        return toPersisted(stored, "REPLAYED", current === stored.version, dossier);
+      }
+      const legacy = (
         await tx
           .select()
           .from(technicalContracts)
@@ -241,7 +598,17 @@ async function writeVersion(
           )
           .limit(1)
       )[0];
-      if (replay) return toPersisted(replay, "REPLAYED");
+      if (legacy) {
+        if (legacy.contractKey !== input.contractKey || legacy.fingerprint !== input.fingerprint) {
+          throw new StudioError(
+            "CONFLICT",
+            "Conflit de payload — cette opération a déjà un résultat différent",
+            { exposeMessage: true },
+          );
+        }
+        const current = await latestVersion(tx, input.projectId, legacy.contractKey);
+        return toPersisted(legacy, "REPLAYED", current === legacy.version);
+      }
     }
·
     const latest = (
@@ -263,9 +630,15 @@ async function writeVersion(
     }
·
     if (latest && latest.fingerprint === input.fingerprint) {
-      return toPersisted(latest, "UNCHANGED");
+      await rememberOperation(tx, input, latest, "UNCHANGED");
+      return toPersisted(latest, "UNCHANGED", true);
     }
·
+    const posture = latest
+      ? await postureForContractKey(tx, input.projectId, input.pilotId, input.contractKey)
+      : "NONE";
+    refuseMutationForPosture(posture);
+
     if (latest && input.basedOnContractId && input.basedOnContractId !== latest.id) {
       throw new StudioError(
         "CONFLICT",
@@ -274,9 +647,33 @@ async function writeVersion(
       );
     }
·
+    if (
+      latest?.correctsContractId &&
+      input.correctsContractId &&
+      input.correctsContractId !== latest.correctsContractId
+    ) {
+      throw new StudioError(
+        "CONFLICT",
+        "La filiation corrective ne peut pas changer entre deux versions",
+        { exposeMessage: true },
+      );
+    }
+    if (
+      latest?.originAttemptId &&
+      input.originAttemptId &&
+      input.originAttemptId !== latest.originAttemptId
+    ) {
+      throw new StudioError(
+        "CONFLICT",
+        "La tentative d'origine ne peut pas changer entre deux versions",
+        { exposeMessage: true },
+      );
+    }
+
     let interventionId = input.interventionId ?? latest?.interventionId ?? null;
     let correctsContractId = input.correctsContractId ?? latest?.correctsContractId ?? null;
     const originAttemptId = input.originAttemptId ?? latest?.originAttemptId ?? null;
+    let originDossier: OriginDossier = correctsContractId ? "ABSENT" : "NOT_CORRECTIVE";
·
     if (input.correctsContractId && !latest) {
       const origin = (
@@ -316,6 +713,19 @@ async function writeVersion(
       }
       interventionId = origin.interventionId;
       correctsContractId = origin.id;
+      if (!input.originAttemptId) {
+        throw new StudioError(
+          "AMBIGUOUS",
+          "Tentative d'origine requise pour un contrat correctif — aucune preuve inventée",
+          { exposeMessage: true },
+        );
+      }
+      originDossier = await assertCorrectiveAttempt(tx, {
+        projectId: input.projectId,
+        pilotId: input.pilotId,
+        origin,
+        originAttemptId: input.originAttemptId,
+      });
     }
·
     if (latest && !latest.interventionId) {
@@ -326,21 +736,29 @@ async function writeVersion(
       );
     }
·
-    if (input.originAttemptId) {
-      const attempt = (
-        await tx
-          .select({ id: effectAttempts.id })
-          .from(effectAttempts)
-          .where(
-            and(
-              eq(effectAttempts.id, input.originAttemptId),
-              eq(effectAttempts.projectId, input.projectId),
-              eq(effectAttempts.pilotId, input.pilotId),
-            ),
-          )
-          .limit(1)
-      )[0];
-      if (!attempt) throw new StudioError("NOT_FOUND", "Tentative d'origine introuvable");
+    if (input.originAttemptId && latest) {
+      const originRow = latest.correctsContractId
+        ? (
+            await tx
+              .select()
+              .from(technicalContracts)
+              .where(eq(technicalContracts.id, latest.correctsContractId))
+              .limit(1)
+          )[0]
+        : null;
+      if (!originRow) {
+        throw new StudioError("CONFLICT", "Révision corrective sans contrat d'origine stable", {
+          exposeMessage: true,
+        });
+      }
+      originDossier = await assertCorrectiveAttempt(tx, {
+        projectId: input.projectId,
+        pilotId: input.pilotId,
+        origin: originRow,
+        originAttemptId: input.originAttemptId,
+      });
+    } else if (originAttemptId && correctsContractId) {
+      originDossier = await dossierFor(tx, originAttemptId);
     }
·
     if (!interventionId) {
@@ -433,7 +851,9 @@ async function writeVersion(
       await tx.select().from(technicalContracts).where(eq(technicalContracts.id, id)).limit(1)
     )[0];
     if (!stored) throw new StudioError("INTERNAL", "Version contractuelle non relue");
-    return toPersisted(stored, "CREATED");
+    const nature = input.correctsContractId && !latest ? "CORRECTIVE" : latest ? "REVISE" : "CREATE";
+    await rememberOperation(tx, input, stored, nature);
+    return toPersisted(stored, "CREATED", true, originDossier);
   });
 }
·
@@ -489,33 +909,140 @@ export async function closeRealizationIntervention(input: {
   interventionId: string;
   note?: string | null;
 }) {
-  const current = (
-    await db
-      .select()
-      .from(realizationInterventions)
+  if (continuityTestHooks.beforeCloseLock) await continuityTestHooks.beforeCloseLock();
+  return db.transaction(async (tx) => {
+    await lockRealization(tx, input.projectId);
+    const current = (
+      await tx
+        .select()
+        .from(realizationInterventions)
+        .where(
+          and(
+            eq(realizationInterventions.id, input.interventionId),
+            eq(realizationInterventions.projectId, input.projectId),
+            eq(realizationInterventions.ownerPilotId, input.pilotId),
+          ),
+        )
+        .limit(1)
+    )[0];
+    if (!current) throw new StudioError("NOT_FOUND", "Intervention introuvable");
+    if (current.status === "CLOSED") {
+      return {
+        interventionId: current.id,
+        status: "CLOSED" as const,
+        idempotent: true,
+        decisionId: current.closureDecisionId,
+      };
+    }
+    const contracts = await tx
+      .select({ contractKey: technicalContracts.contractKey })
+      .from(technicalContracts)
+      .where(eq(technicalContracts.interventionId, current.id));
+    for (const contract of contracts) {
+      if (await contractHasOpenAttempt(tx, input.projectId, input.pilotId, contract.contractKey)) {
+        throw new StudioError(
+          "CONFLICT",
+          "Réalisation encore active ou non terminée — la clôture n'annule rien",
+          { exposeMessage: true },
+        );
+      }
+    }
+    const decisionId = await insertHumanDecision(tx, {
+      projectId: input.projectId,
+      pilotId: input.pilotId,
+      sourceKind: "REALIZATION_INTERVENTION",
+      sourceRef: current.id,
+      kind: "REALIZATION_INTERVENTION_CLOSURE",
+      objectRef: current.id,
+      statement: (input.note || "Clôture de l'intervention de réalisation").slice(0, 500),
+    });
+    const now = new Date();
+    await tx
+      .update(realizationInterventions)
+      .set({
+        status: "CLOSED",
+        closedAt: now,
+        closedByPilotId: input.pilotId,
+        closureNote: input.note?.slice(0, 500) ?? null,
+        closureDecisionId: decisionId,
+        updatedAt: now,
+      })
+      .where(and(eq(realizationInterventions.id, current.id), eq(realizationInterventions.status, "OPEN")));
+    return { interventionId: current.id, status: "CLOSED" as const, idempotent: false, decisionId };
+  });
+}
+
+/** READY write under the realization lock. A historical version is refused without mutation. */
+export async function commitContractReady(input: {
+  pilotId: string;
+  projectId: string;
+  contractId: string;
+  expectedFingerprint: string;
+  readinessJson: string;
+  wasReady: boolean;
+}) {
+  if (continuityTestHooks.beforeReadyLock) await continuityTestHooks.beforeReadyLock();
+  return db.transaction(async (tx) => {
+    const row = (
+      await tx
+        .select()
+        .from(technicalContracts)
+        .where(
+          and(
+            eq(technicalContracts.id, input.contractId),
+            eq(technicalContracts.projectId, input.projectId),
+            eq(technicalContracts.pilotId, input.pilotId),
+          ),
+        )
+        .limit(1)
+    )[0];
+    if (!row) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
+    await lockRealization(tx, input.projectId);
+    const fresh = (
+      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, row.id)).limit(1)
+    )[0];
+    if (!fresh) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
+    const current = await latestVersion(tx, input.projectId, fresh.contractKey);
+    if (current !== fresh.version || fresh.fingerprint !== input.expectedFingerprint) {
+      throw new StudioError(
+        "CONFLICT",
+        "Version historique — elle ne peut plus être qualifiée READY",
+        { exposeMessage: true },
+      );
+    }
+    const now = new Date();
+    if (input.wasReady) {
+      if (fresh.status !== "READY") {
+        throw new StudioError("CONFLICT", "Le contrat n'est plus READY", { exposeMessage: true });
+      }
+      await tx
+        .update(technicalContracts)
+        .set({ readinessJson: input.readinessJson, updatedAt: now })
+        .where(
+          and(
+            eq(technicalContracts.id, fresh.id),
+            eq(technicalContracts.status, "READY"),
+            eq(technicalContracts.version, fresh.version),
+          ),
+        );
+      return { contractId: fresh.id, status: "READY" as const, idempotent: true as const, fingerprint: fresh.fingerprint };
+    }
+    const updated = await tx
+      .update(technicalContracts)
+      .set({ status: "READY", readinessJson: input.readinessJson, updatedAt: now })
       .where(
         and(
-          eq(realizationInterventions.id, input.interventionId),
-          eq(realizationInterventions.projectId, input.projectId),
-          eq(realizationInterventions.ownerPilotId, input.pilotId),
+          eq(technicalContracts.id, fresh.id),
+          eq(technicalContracts.projectId, input.projectId),
+          eq(technicalContracts.pilotId, input.pilotId),
+          eq(technicalContracts.status, "DRAFT"),
+          eq(technicalContracts.version, fresh.version),
         ),
       )
-      .limit(1)
-  )[0];
-  if (!current) throw new StudioError("NOT_FOUND", "Intervention introuvable");
-  if (current.status === "CLOSED") {
-    return { interventionId: current.id, status: "CLOSED" as const, idempotent: true };
-  }
-  const now = new Date();
-  await db
-    .update(realizationInterventions)
-    .set({
-      status: "CLOSED",
-      closedAt: now,
-      closedByPilotId: input.pilotId,
-      closureNote: input.note?.slice(0, 500) ?? null,
-      updatedAt: now,
-    })
-    .where(eq(realizationInterventions.id, current.id));
-  return { interventionId: current.id, status: "CLOSED" as const, idempotent: false };
+      .returning({ id: technicalContracts.id });
+    if (!updated[0]) {
+      throw new StudioError("CONFLICT", "Promotion READY concurrente ou statut non DRAFT");
+    }
+    return { contractId: fresh.id, status: "READY" as const, idempotent: false as const, fingerprint: fresh.fingerprint };
+  });
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
index 4e16c7e7..b735f4de 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
@@ -3,9 +3,6 @@
  * Client `sourcesSufficient` / `unknownRestrictions` are never authoritative.
  */
·
-import { and, eq } from "drizzle-orm";
-import { db } from "@/db/client";
-import { technicalContracts } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";
 import {
   evaluateGlobalResourceEnvelope,
@@ -180,57 +177,14 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
     },
   };
·
-  if (wasReady) {
-    // Conditions still hold — refresh readiness proof; keep READY.
-    await db
-      .update(technicalContracts)
-      .set({
-        readinessJson: JSON.stringify(readinessWithFiliation),
-        updatedAt: new Date(),
-      })
-      .where(
-        and(
-          eq(technicalContracts.id, input.contractId),
-          eq(technicalContracts.projectId, input.projectId),
-          eq(technicalContracts.pilotId, input.pilotId),
-          eq(technicalContracts.status, "READY"),
-        ),
-      );
-    return {
-      contractId: input.contractId,
-      status: "READY" as const,
-      idempotent: true as const,
-      fingerprint: row.fingerprint,
-      readiness: readinessWithFiliation,
-    };
-  }
-
-  const updated = await db
-    .update(technicalContracts)
-    .set({
-      status: "READY",
-      readinessJson: JSON.stringify(readinessWithFiliation),
-      updatedAt: new Date(),
-    })
-    .where(
-      and(
-        eq(technicalContracts.id, input.contractId),
-        eq(technicalContracts.projectId, input.projectId),
-        eq(technicalContracts.pilotId, input.pilotId),
-        eq(technicalContracts.status, "DRAFT"),
-      ),
-    )
-    .returning({ id: technicalContracts.id });
-
-  if (!updated[0]) {
-    throw new StudioError("CONFLICT", "Promotion READY concurrente ou statut non DRAFT");
-  }
-
-  return {
+  const { commitContractReady } = await import("./realization-continuity");
+  const committed = await commitContractReady({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
     contractId: input.contractId,
-    status: "READY" as const,
-    idempotent: false as const,
-    fingerprint: row.fingerprint,
-    readiness: readinessWithFiliation,
-  };
+    expectedFingerprint: row.fingerprint,
+    readinessJson: JSON.stringify(readinessWithFiliation),
+    wasReady,
+  });
+  return { ...committed, readiness: readinessWithFiliation };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 377e2c1b..89c8ad4d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -7,10 +7,7 @@ import {
   instructionFingerprint,
   technicalContractFingerprint,
 } from "./technical-contract-fingerprint";
-import {
-  assertCurrentContractVersion,
-  persistRealizationContractVersion,
-} from "./realization-continuity";
+import { persistRealizationContractVersion } from "./realization-continuity";
·
 export {
   instructionFingerprint,
@@ -194,26 +191,15 @@ export async function markTechnicalContractReady(input: {
       { exposeMessage: true },
     );
   }
-  await assertCurrentContractVersion({
+  const { commitContractReady } = await import("./realization-continuity");
+  await commitContractReady({
+    pilotId: input.pilotId,
     projectId: input.projectId,
-    contractKey: row.contractKey,
-    version: row.version,
+    contractId: input.contractId,
+    expectedFingerprint: row.fingerprint,
+    readinessJson: JSON.stringify(readiness),
+    wasReady: false,
   });
-  await db
-    .update(technicalContracts)
-    .set({
-      status: "READY",
-      readinessJson: JSON.stringify(readiness),
-      updatedAt: new Date(),
-    })
-    .where(
-      and(
-        eq(technicalContracts.id, input.contractId),
-        eq(technicalContracts.projectId, input.projectId),
-        eq(technicalContracts.pilotId, input.pilotId),
-        eq(technicalContracts.status, "DRAFT"),
-      ),
-    );
   return { contractId: input.contractId, status: "READY" as const, readiness, fingerprint: row.fingerprint };
 }
·
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
index 209a22f1..aaa8ba9c 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -103,8 +103,11 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
     __resetScriptedCursorRunsForTests();
   });
·
-  it("schema revision includes 019", () => {
-    expect(schemaRevision).toMatch(/022_provider_usage|020_cognitive_work|019_ml5/);
+  it("declares the expected schema revision and this database has that relation", async () => {
+    expect(schemaRevision).toBe("031_realization_continuity_operations");
+    const { sql } = await import("drizzle-orm");
+    await db.execute(sql`select closure_decision_id from realization_interventions limit 0`);
+    await db.execute(sql`select operation_id from realization_continuity_operations limit 0`);
   });
·
   it("persists reversibilityLimits round-trip and DRAFT≠READY without markReady", async () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts
index ac090105..172e1504 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts
@@ -213,18 +213,17 @@ describe("realization contract continuity", () => {
       }),
     ).rejects.toMatchObject({ code: "CONFLICT" });
·
-    const corrective = await createTechnicalContract({
+    const sibling = await createTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
       preparationId: seeded.preparationId,
       contractKey: newId("rctr"),
-      body: body("correctif"),
-      correctsContractId: v2.contractId,
+      body: body("autre contrat"),
+      interventionId: v1.interventionId,
       interventionTitle: "autre titre volontairement proche",
     });
-    expect(corrective.interventionId).toBe(v1.interventionId);
-    expect(corrective.correctsContractId).toBe(v2.contractId);
-    expect(corrective.version).toBe(1);
+    expect(sibling.interventionId).toBe(v1.interventionId);
+    expect(sibling.version).toBe(1);
·
     const unrelated = await createTechnicalContract({
       pilotId: seeded.pilotId,
```

## 16. Diff utile B — ebbed513 vers 3a9fa5cc

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index b08046b0..d2c26368 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -183,7 +183,13 @@ export async function prepareCursorExecution(input: {
   };
   const fingerprint = contract.fingerprint;
   const planFp = planFingerprintPayload(plan);
-  const { contractRealizationPosture, lockRealization } = await import("./realization-continuity");
+  const {
+    assertInterventionAllowsNewEffect,
+    continuityTestHooks,
+    lockRealization,
+    postureBlockingNewAttempt,
+  } = await import("./realization-continuity");
+  if (continuityTestHooks.beforePrepareLock) await continuityTestHooks.beforePrepareLock();
·
   return db.transaction(async (tx) => {
     await lockRealization(tx, input.projectId);
@@ -225,10 +231,43 @@ export async function prepareCursorExecution(input: {
         plan: priorPlan,
       };
     }
-    const posture = await contractRealizationPosture({
+    const fresh = (
+      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, contract.id)).limit(1)
+    )[0];
+    const maxVersion = (
+      await tx
+        .select({ version: technicalContracts.version })
+        .from(technicalContracts)
+        .where(
+          and(
+            eq(technicalContracts.projectId, input.projectId),
+            eq(technicalContracts.contractKey, contract.contractKey),
+          ),
+        )
+        .orderBy(desc(technicalContracts.version))
+        .limit(1)
+    )[0];
+    if (
+      !fresh ||
+      fresh.projectId !== input.projectId ||
+      fresh.pilotId !== input.pilotId ||
+      maxVersion?.version !== fresh.version
+    ) {
+      throw new StudioError("CONFLICT", "Version historique — aucune tentative", { exposeMessage: true });
+    }
+    if (fresh.status !== "READY" || fresh.fingerprint !== fingerprint) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat plus applicable à la préparation");
+    }
+    await assertInterventionAllowsNewEffect(tx, {
+      interventionId: fresh.interventionId,
+      projectId: input.projectId,
+      pilotId: input.pilotId,
+    });
+    const posture = await postureBlockingNewAttempt(tx, {
       pilotId: input.pilotId,
       projectId: input.projectId,
-      contractKey: contract.contractKey,
+      contractKey: fresh.contractKey,
+      contractId: fresh.id,
     });
     if (posture === "UNCERTAIN" || posture === "RESERVED" || posture === "EXECUTED" || posture === "AUTHORIZED") {
       throw new StudioError(
@@ -244,12 +283,6 @@ export async function prepareCursorExecution(input: {
         { exposeMessage: true },
       );
     }
-    const fresh = (
-      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, contract.id)).limit(1)
-    )[0];
-    if (!fresh || fresh.status !== "READY" || fresh.fingerprint !== fingerprint) {
-      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat plus applicable à la préparation");
-    }
     const attemptId = newId("efx");
     const now = new Date();
     await tx.insert(effectAttempts).values({
@@ -287,7 +320,10 @@ export async function refuseCursorExecution(input: {
   statement: string;
   inspectedFingerprint: string;
 }) {
+  const { continuityTestHooks, lockRealization } = await import("./realization-continuity");
+  if (continuityTestHooks.beforeAuthorityLock) await continuityTestHooks.beforeAuthorityLock();
   return db.transaction(async (tx) => {
+    await lockRealization(tx, input.projectId);
     const row = (
       await tx
         .select()
@@ -345,7 +381,7 @@ export async function refuseCursorExecution(input: {
       effectConditions,
     });
     const now = new Date();
-    await tx
+    const cancelled = await tx
       .update(effectAttempts)
       .set({
         status: "CANCELLED",
@@ -353,7 +389,15 @@ export async function refuseCursorExecution(input: {
         effectConditions,
         updatedAt: now,
       })
-      .where(eq(effectAttempts.id, row.id));
+      .where(and(eq(effectAttempts.id, row.id), eq(effectAttempts.status, "PREPARED")))
+      .returning({ id: effectAttempts.id });
+    if (!cancelled[0]) {
+      throw new StudioError(
+        "CONFLICT",
+        "Le mandat est déjà donné — le refus ne l'écrase pas",
+        { exposeMessage: true },
+      );
+    }
     return {
       attemptId: row.id,
       status: "CANCELLED" as const,
@@ -383,7 +427,11 @@ export async function authorizeCursorExecution(input: {
       inspectedFingerprint: input.inspectedFingerprint,
     });
   }
+  const { assertInterventionAllowsNewEffect, continuityTestHooks, lockRealization } =
+    await import("./realization-continuity");
+  if (continuityTestHooks.beforeAuthorityLock) await continuityTestHooks.beforeAuthorityLock();
   return db.transaction(async (tx) => {
+    await lockRealization(tx, input.projectId);
     const row = (
       await tx
         .select()
@@ -401,8 +449,26 @@ export async function authorizeCursorExecution(input: {
     if (row.kind !== "CURSOR_EXECUTION") {
       throw new StudioError("INVALID_REQUEST", "Tentative non Cursor");
     }
-    if (row.status !== "PREPARED" && row.status !== "AUTHORIZED") {
-      throw new StudioError("CONFLICT", `Statut non autorisable: ${row.status}`);
+    if (row.status === "AUTHORIZED" && row.decisionId) {
+      if (input.inspectedFingerprint !== row.fingerprint) {
+        throw new StudioError(
+          "REQUIRES_REQUALIFICATION",
+          "Empreinte inspectée ≠ tentative — relire le contrat",
+          { exposeMessage: true },
+        );
+      }
+      return {
+        attemptId: row.id,
+        status: "AUTHORIZED" as const,
+        decisionId: row.decisionId,
+        idempotent: true as const,
+        fingerprint: row.fingerprint,
+      };
+    }
+    if (row.status !== "PREPARED") {
+      throw new StudioError("CONFLICT", `Statut non autorisable: ${row.status}`, {
+        exposeMessage: true,
+      });
     }
     if (input.inspectedFingerprint !== row.fingerprint) {
       throw new StudioError(
@@ -413,8 +479,6 @@ export async function authorizeCursorExecution(input: {
     }
·
     const planForLock = JSON.parse(row.planJson) as CursorExecutionPlan;
-    const { lockRealization } = await import("./realization-continuity");
-    await lockRealization(tx, input.projectId);
     const contract = (
       await tx
         .select()
@@ -448,6 +512,11 @@ export async function authorizeCursorExecution(input: {
     if (contract.fingerprint !== row.fingerprint) {
       throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat divergé depuis prepare");
     }
+    await assertInterventionAllowsNewEffect(tx, {
+      interventionId: contract.interventionId,
+      projectId: input.projectId,
+      pilotId: input.pilotId,
+    });
     // C19: re-check filiation / investigation currency before HumanDecision.
     const { assertTechnicalContractMandateApplicable } = await import(
       "./mandate-applicability"
@@ -459,16 +528,6 @@ export async function authorizeCursorExecution(input: {
       preparationId: contract.preparationId,
     });
·
-    if (row.status === "AUTHORIZED" && row.decisionId) {
-      return {
-        attemptId: row.id,
-        status: "AUTHORIZED" as const,
-        decisionId: row.decisionId,
-        idempotent: true as const,
-        fingerprint: row.fingerprint,
-      };
-    }
-
     const effectConditions = JSON.stringify({
       fingerprint: row.fingerprint,
       kind: "CURSOR_EXECUTION_MANDATE",
@@ -486,7 +545,7 @@ export async function authorizeCursorExecution(input: {
     });
·
     const now = new Date();
-    await tx
+    const authorized = await tx
       .update(effectAttempts)
       .set({
         status: "AUTHORIZED",
@@ -494,7 +553,13 @@ export async function authorizeCursorExecution(input: {
         effectConditions,
         updatedAt: now,
       })
-      .where(eq(effectAttempts.id, row.id));
+      .where(and(eq(effectAttempts.id, row.id), eq(effectAttempts.status, "PREPARED")))
+      .returning({ id: effectAttempts.id });
+    if (!authorized[0]) {
+      throw new StudioError("CONFLICT", "Refus déjà enregistré — aucun mandat concurrent", {
+        exposeMessage: true,
+      });
+    }
·
     return {
       attemptId: row.id,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index 06a6cb4b..3b9791e8 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -113,6 +113,17 @@ export async function claimCursorAttempt(
     ) {
       return null;
     }
+    const { assertInterventionAllowsNewEffect } = await import("./realization-continuity");
+    try {
+      await assertInterventionAllowsNewEffect(tx, {
+        interventionId: contract.interventionId,
+        projectId: row.projectId,
+        pilotId: row.pilotId,
+      });
+    } catch (error) {
+      if (error instanceof StudioError) return null;
+      throw error;
+    }
     const prev = readClaim(row.resultJson);
   if (fromStatus === "AMBIGUOUS") {
     if (isClaimActive(prev, now.getTime())) return null;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 4f128b16..280c4399 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -44,7 +44,7 @@ export type PersistedContractVersion = {
   correctsContractId: string | null;
   originAttemptId: string | null;
   outcome: ContinuityOutcome;
-  /** False when the operation result is no longer the version that may be qualified or executed. */
+  /** False when the result is historical or its intervention is closed. It stays readable. */
   applicable: boolean;
   originDossier: OriginDossier;
 };
@@ -57,10 +57,14 @@ export const continuityTestHooks: {
   beforeReadyLock: null | (() => Promise<void>);
   beforeVersionLock: null | (() => Promise<void>);
   beforeCloseLock: null | (() => Promise<void>);
+  beforePrepareLock: null | (() => Promise<void>);
+  beforeAuthorityLock: null | (() => Promise<void>);
 } = {
   beforeReadyLock: null,
   beforeVersionLock: null,
   beforeCloseLock: null,
+  beforePrepareLock: null,
+  beforeAuthorityLock: null,
 };
·
 type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
@@ -71,6 +75,56 @@ export async function lockRealization(tx: Tx, projectId: string) {
   await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${key}))`);
 }
·
+async function loadOwnedIntervention(
+  tx: Pick<typeof db, "select">,
+  interventionId: string,
+  projectId: string,
+  pilotId: string,
+) {
+  const intervention = (
+    await tx
+      .select()
+      .from(realizationInterventions)
+      .where(eq(realizationInterventions.id, interventionId))
+      .limit(1)
+  )[0];
+  if (!intervention || intervention.projectId !== projectId || intervention.ownerPilotId !== pilotId) {
+    return null;
+  }
+  return intervention;
+}
+
+/** Historical contracts have no intervention. A closed one refuses a new effect without rewriting history. */
+export async function assertInterventionAllowsNewEffect(
+  tx: Pick<typeof db, "select">,
+  input: { interventionId: string | null; projectId: string; pilotId: string },
+) {
+  if (!input.interventionId) return;
+  const intervention = await loadOwnedIntervention(
+    tx,
+    input.interventionId,
+    input.projectId,
+    input.pilotId,
+  );
+  if (!intervention) throw new StudioError("NOT_FOUND", "Intervention introuvable");
+  if (intervention.status !== "OPEN") {
+    throw new StudioError("CONFLICT", "Intervention clôturée — aucun nouvel effet", {
+      exposeMessage: true,
+    });
+  }
+}
+
+async function interventionClosed(
+  tx: Pick<typeof db, "select">,
+  interventionId: string | null,
+  projectId: string,
+  pilotId: string,
+) {
+  if (!interventionId) return false;
+  const intervention = await loadOwnedIntervention(tx, interventionId, projectId, pilotId);
+  return !intervention || intervention.status !== "OPEN";
+}
+
 type ContractRow = typeof technicalContracts.$inferSelect;
·
 function isUniqueViolation(error: unknown): boolean {
@@ -194,6 +248,41 @@ async function postureForContractKey(
   return posture;
 }
·
+/**
+ * A mandate that was never sent stays recorded on its own version.
+ * It does not block the current version. A reserved, uncertain or executed attempt does.
+ */
+export async function postureBlockingNewAttempt(
+  tx: Pick<typeof db, "select">,
+  input: { projectId: string; pilotId: string; contractKey: string; contractId: string },
+): Promise<RealizationPosture> {
+  const attempts = await tx
+    .select({
+      kind: effectAttempts.kind,
+      status: effectAttempts.status,
+      resultJson: effectAttempts.resultJson,
+      planJson: effectAttempts.planJson,
+    })
+    .from(effectAttempts)
+    .where(and(eq(effectAttempts.projectId, input.projectId), eq(effectAttempts.pilotId, input.pilotId)));
+  let posture: RealizationPosture = "NONE";
+  for (const attempt of attempts) {
+    let plan: { contractKey?: string; contractId?: string } = {};
+    try {
+      plan = JSON.parse(attempt.planJson) as typeof plan;
+    } catch {
+      continue;
+    }
+    if (plan.contractKey !== input.contractKey) continue;
+    const next = postureOfAttempt(attempt);
+    if ((next === "AUTHORIZED" || next === "PREPARATORY") && plan.contractId !== input.contractId) {
+      continue;
+    }
+    if (POSTURE_RANK[next] > POSTURE_RANK[posture]) posture = next;
+  }
+  return posture;
+}
+
 function refuseMutationForPosture(posture: RealizationPosture) {
   if (posture === "UNCERTAIN") {
     throw new StudioError(
@@ -393,6 +482,7 @@ async function assertCorrectiveAttempt(
   return dossierFor(tx, attempt.id);
 }
·
+/** VERIFIED means a handoff row exists. It is not a D8 conformance judgement. */
 async function dossierFor(tx: Tx, attemptId: string | null): Promise<OriginDossier> {
   if (!attemptId) return "ABSENT";
   const handoff = (
@@ -583,7 +673,13 @@ async function writeVersion(
         const dossier = stored.correctsContractId
           ? await dossierFor(tx, stored.originAttemptId)
           : "NOT_CORRECTIVE";
-        return toPersisted(stored, "REPLAYED", current === stored.version, dossier);
+        const closed = await interventionClosed(
+          tx,
+          stored.interventionId,
+          input.projectId,
+          input.pilotId,
+        );
+        return toPersisted(stored, "REPLAYED", current === stored.version && !closed, dossier);
       }
       const legacy = (
         await tx
@@ -607,7 +703,13 @@ async function writeVersion(
           );
         }
         const current = await latestVersion(tx, input.projectId, legacy.contractKey);
-        return toPersisted(legacy, "REPLAYED", current === legacy.version);
+        const closed = await interventionClosed(
+          tx,
+          legacy.interventionId,
+          input.projectId,
+          input.pilotId,
+        );
+        return toPersisted(legacy, "REPLAYED", current === legacy.version && !closed);
       }
     }
·
@@ -630,8 +732,37 @@ async function writeVersion(
     }
·
     if (latest && latest.fingerprint === input.fingerprint) {
+      if (input.interventionId && input.interventionId !== latest.interventionId) {
+        throw new StudioError("CONFLICT", "Même contenu, intervention différente", {
+          exposeMessage: true,
+        });
+      }
+      if (input.basedOnContractId && input.basedOnContractId !== latest.id) {
+        throw new StudioError("CONFLICT", "Même contenu, prédécesseur incohérent", {
+          exposeMessage: true,
+        });
+      }
+      if (
+        input.correctsContractId &&
+        input.correctsContractId !== (latest.correctsContractId ?? null)
+      ) {
+        throw new StudioError("CONFLICT", "Même contenu, filiation corrective différente", {
+          exposeMessage: true,
+        });
+      }
+      if (input.originAttemptId && input.originAttemptId !== (latest.originAttemptId ?? null)) {
+        throw new StudioError("CONFLICT", "Même contenu, tentative d'origine différente", {
+          exposeMessage: true,
+        });
+      }
+      const closed = await interventionClosed(
+        tx,
+        latest.interventionId,
+        input.projectId,
+        input.pilotId,
+      );
       await rememberOperation(tx, input, latest, "UNCHANGED");
-      return toPersisted(latest, "UNCHANGED", true);
+      return toPersisted(latest, "UNCHANGED", !closed);
     }
·
     const posture = latest
@@ -1010,6 +1141,11 @@ export async function commitContractReady(input: {
         { exposeMessage: true },
       );
     }
+    await assertInterventionAllowsNewEffect(tx, {
+      interventionId: fresh.interventionId,
+      projectId: input.projectId,
+      pilotId: input.pilotId,
+    });
     const now = new Date();
     if (input.wasReady) {
       if (fresh.status !== "READY") {
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
index ad5713d1..f40821fe 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
@@ -95,6 +95,8 @@ describe("realization continuity corrective", () => {
     continuityTestHooks.beforeReadyLock = null;
     continuityTestHooks.beforeVersionLock = null;
     continuityTestHooks.beforeCloseLock = null;
+    continuityTestHooks.beforePrepareLock = null;
+    continuityTestHooks.beforeAuthorityLock = null;
     __resetScriptedCursorRunsForTests();
   });
·
@@ -623,7 +625,7 @@ describe("realization continuity corrective", () => {
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
       interventionId: first.interventionId!,
-      statement: "La mission est close",
+      note: "La mission est close",
     });
     release();
     await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
@@ -633,4 +635,557 @@ describe("realization continuity corrective", () => {
       .where(eq(technicalContracts.contractKey, key));
     expect(versions.map((row) => row.version)).toEqual([1]);
   });
+
+  it("refuses a new effect on a closed intervention and still returns the contract", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const ready = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("clos"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("brouillon clos"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await closeRealizationIntervention({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      interventionId: ready.interventionId!,
+      note: "clôture",
+    });
+    await closeRealizationIntervention({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      interventionId: draft.interventionId!,
+      note: "clôture",
+    });
+    const readable = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: ready.contractId,
+    });
+    expect(readable.status).toBe("READY");
+    vi.mocked(requireStudioSession).mockResolvedValue({
+      pilotId: seeded.pilotId,
+      displayName: "owner",
+      sessionId: "sess",
+      authMode: "dev-test-login",
+    });
+    const refused = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
+      params: Promise.resolve({ projectId: seeded.projectId, contractId: draft.contractId }),
+    });
+    expect(refused.status).toBeGreaterThanOrEqual(400);
+    const stillDraft = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+    });
+    expect(stillDraft.status).toBe("DRAFT");
+    await expect(
+      prepareCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: ready.contractId,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      }),
+    ).rejects.toMatchObject({ code: "CONFLICT" });
+    const attempts = await db
+      .select({ id: effectAttempts.id })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.projectId, seeded.projectId));
+    expect(attempts).toEqual([]);
+  });
+
+  it("orders closure ahead of a preparation that has not taken the lock", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const ready = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("course clôture"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    let entered = false;
+    let release = () => {};
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    continuityTestHooks.beforePrepareLock = async () => {
+      entered = true;
+      await gate;
+    };
+    const pending = prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: ready.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    for (let i = 0; i < 50 && !entered; i += 1) {
+      await new Promise((resolve) => setTimeout(resolve, 10));
+    }
+    expect(entered).toBe(true);
+    await closeRealizationIntervention({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      interventionId: ready.interventionId!,
+      note: "clôture pendant la préparation",
+    });
+    release();
+    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
+    const attempts = await db
+      .select({ id: effectAttempts.id })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.projectId, seeded.projectId));
+    expect(attempts).toEqual([]);
+  });
+
+  it("refuses preparation of a version that became historical before the lock", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const key = newId("rctr");
+    const first = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: key,
+      body: body("v1"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    let entered = false;
+    let release = () => {};
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    continuityTestHooks.beforePrepareLock = async () => {
+      entered = true;
+      await gate;
+    };
+    const pending = prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: first.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    for (let i = 0; i < 50 && !entered; i += 1) {
+      await new Promise((resolve) => setTimeout(resolve, 10));
+    }
+    expect(entered).toBe(true);
+    await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: key,
+      body: body("v2"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    release();
+    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
+    const attempts = await db
+      .select({ id: effectAttempts.id })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.projectId, seeded.projectId));
+    expect(attempts).toEqual([]);
+  });
+
+  it("keeps a single decision when refusal and authorization race", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const ready = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("oui ou non"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: ready.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    let entered = false;
+    let release = () => {};
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    continuityTestHooks.beforeAuthorityLock = async () => {
+      entered = true;
+      await gate;
+    };
+    const pending = authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui",
+      inspectedFingerprint: ready.fingerprint,
+      confirmed: true,
+    });
+    for (let i = 0; i < 50 && !entered; i += 1) {
+      await new Promise((resolve) => setTimeout(resolve, 10));
+    }
+    expect(entered).toBe(true);
+    continuityTestHooks.beforeAuthorityLock = null;
+    const refused = await refuseCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Non",
+      inspectedFingerprint: ready.fingerprint,
+    });
+    release();
+    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
+    const again = await refuseCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Non",
+      inspectedFingerprint: ready.fingerprint,
+    });
+    expect(again.decisionId).toBe(refused.decisionId);
+    expect(again.idempotent).toBe(true);
+    const decisions = await db
+      .select({ id: humanDecisions.id })
+      .from(humanDecisions)
+      .where(eq(humanDecisions.sourceRef, prepared.attemptId));
+    expect(decisions).toHaveLength(1);
+    await expect(
+      dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+    ).rejects.toBeInstanceOf(StudioError);
+    const attempts = await db
+      .select({ status: effectAttempts.status })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.id, prepared.attemptId));
+    expect(attempts).toEqual([{ status: "CANCELLED" }]);
+  });
+
+  it("keeps the mandate when authorization wins the race", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const ready = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("le oui gagne"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: ready.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    let entered = false;
+    let release = () => {};
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    continuityTestHooks.beforeAuthorityLock = async () => {
+      entered = true;
+      await gate;
+    };
+    const pending = refuseCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Non",
+      inspectedFingerprint: ready.fingerprint,
+    });
+    for (let i = 0; i < 50 && !entered; i += 1) {
+      await new Promise((resolve) => setTimeout(resolve, 10));
+    }
+    expect(entered).toBe(true);
+    continuityTestHooks.beforeAuthorityLock = null;
+    const authorized = await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui",
+      inspectedFingerprint: ready.fingerprint,
+      confirmed: true,
+    });
+    release();
+    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
+    const replay = await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui",
+      inspectedFingerprint: ready.fingerprint,
+      confirmed: true,
+    });
+    expect(replay.decisionId).toBe(authorized.decisionId);
+    expect(replay.idempotent).toBe(true);
+    const decisions = await db
+      .select({ kind: humanDecisions.kind })
+      .from(humanDecisions)
+      .where(eq(humanDecisions.sourceRef, prepared.attemptId));
+    expect(decisions.map((row) => row.kind)).toEqual(["CURSOR_EXECUTION_MANDATE"]);
+    const attempts = await db
+      .select({ status: effectAttempts.status })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.id, prepared.attemptId));
+    expect(attempts).toEqual([{ status: "AUTHORIZED" }]);
+  });
+
+  it("rejects an unchanged body when the business references differ", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const first = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("identique"),
+    });
+    const other = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("autre mission"),
+    });
+    await expect(
+      createTechnicalContract({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        preparationId: seeded.preparationId,
+        contractKey: first.contractKey,
+        body: body("identique"),
+        interventionId: other.interventionId,
+      }),
+    ).rejects.toMatchObject({ code: "CONFLICT" });
+    await expect(
+      createTechnicalContract({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        preparationId: seeded.preparationId,
+        contractKey: first.contractKey,
+        body: body("identique"),
+        supersedesContractId: other.contractId,
+      }),
+    ).rejects.toMatchObject({ code: "CONFLICT" });
+    const originAttempt = await executedAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: other.contractId,
+      contractKey: other.contractKey,
+      version: other.version,
+      fingerprint: other.fingerprint,
+    });
+    const corrective = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("correctif"),
+      correctsContractId: other.contractId,
+      originAttemptId: originAttempt,
+    });
+    const foreignAttempt = await executedAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: first.contractId,
+      contractKey: first.contractKey,
+      version: first.version,
+      fingerprint: first.fingerprint,
+    });
+    await expect(
+      createTechnicalContract({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        preparationId: seeded.preparationId,
+        contractKey: corrective.contractKey,
+        body: body("correctif"),
+        originAttemptId: foreignAttempt,
+      }),
+    ).rejects.toMatchObject({ code: "CONFLICT" });
+    const operationId = newId("rcop");
+    const unchanged = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: first.contractKey,
+      body: body("identique"),
+      continuityOperationId: operationId,
+    });
+    expect(unchanged.outcome).toBe("UNCHANGED");
+    expect(unchanged.applicable).toBe(true);
+    expect(unchanged.version).toBe(1);
+    await closeRealizationIntervention({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      interventionId: first.interventionId!,
+      note: "clôture après identité",
+    });
+    const replay = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: first.contractKey,
+      body: body("identique"),
+      continuityOperationId: operationId,
+    });
+    expect(replay.outcome).toBe("REPLAYED");
+    expect(replay.applicable).toBe(false);
+    expect(replay.contractId).toBe(first.contractId);
+    const versions = await db
+      .select({ version: technicalContracts.version })
+      .from(technicalContracts)
+      .where(eq(technicalContracts.contractKey, first.contractKey));
+    expect(versions.map((row) => row.version)).toEqual([1]);
+    const readable = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: first.contractId,
+    });
+    expect(readable.status).toBe("DRAFT");
+  });
+
+  it("continues the current version after an obsolete mandate and blocks an uncertain attempt", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const key = newId("rctr");
+    const first = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: key,
+      body: body("mandat initial"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: first.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui, version 1",
+      inspectedFingerprint: first.fingerprint,
+      confirmed: true,
+    });
+    const second = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: key,
+      body: body("version suivante"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await expect(
+      dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+    ).rejects.toBeInstanceOf(StudioError);
+    const next = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: second.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    const mandate = await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: next.attemptId,
+      statement: "Oui, version 2",
+      inspectedFingerprint: second.fingerprint,
+      confirmed: true,
+    });
+    expect(mandate.status).toBe("AUTHORIZED");
+    const sent = await dispatchCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: next.attemptId,
+    });
+    expect(sent.status).toBe("COMPLETED");
+    const old = await db
+      .select({ status: effectAttempts.status })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.id, prepared.attemptId));
+    expect(old).toEqual([{ status: "AUTHORIZED" }]);
+    await expect(
+      dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+    ).rejects.toBeInstanceOf(StudioError);
+
+    const blocked = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("effet incertain"),
+      markReady: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await executedAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: blocked.contractId,
+      contractKey: blocked.contractKey,
+      version: blocked.version,
+      fingerprint: blocked.fingerprint,
+      status: "DISPATCHED",
+    });
+    await expect(
+      prepareCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: blocked.contractId,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      }),
+    ).rejects.toMatchObject({ code: "CONFLICT" });
+    await expect(
+      createTechnicalContract({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        preparationId: seeded.preparationId,
+        contractKey: blocked.contractKey,
+        body: body("contournement"),
+        cognitiveWorkId: seeded.cognitiveWorkId,
+        cognitiveRevision: seeded.cognitiveRevision,
+      }),
+    ).rejects.toMatchObject({ code: "CONFLICT" });
+  });
 });
```

### Diffs documentaires exacts — ebbed513 vers 3a9fa5cc

Ces quatre fichiers manquaient du diff B. Leur contenu technique précédent est inchangé.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 064d1d0c..b0e04a04 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor
·
+> **Régularisation du 29 novembre 2026.** Les contrôles d'intervention, de version et d'autorité sont relus dans la transaction verrouillée. Un dossier `VERIFIED` constate une ligne de handoff. Cette existence n'est pas une conformité D8.
+
 > **Correctif du 29 novembre 2026.** La filiation corrective vérifie le contrat, la version, la tentative Cursor et distingue un dossier présent d'un dossier absent. Le verrou transactionnel de réalisation est partagé par le versionnement, la clôture, READY, la préparation, l'autorisation et le claim. Il n'est pas tenu pendant un appel externe.
·
 > **Écart traité le 29 novembre 2026, cycle 1.** Le modèle `technical_contracts` est conservé. L'identité logique reste `contractKey`, l'identité de version reste `id`. `supersedesContractId` ne porte que la succession de versions. La filiation corrective utilise `corrects_contract_id` et, si elle est vérifiée, `origin_attempt_id`. Aucune empreinte historique n'est recalculée.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 6fda8b6d..596adce8 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Préparation cognitive transverse de Nora et réalisation technique gouvernée
·
+> **Régularisation du 29 novembre 2026.** Après un mandat devenu inapplicable parce qu'aucune réservation n'a eu lieu, la version courante peut être préparée et exige sa propre autorisation. L'ancien mandat reste consultable et ne redevient pas exécutable.
+
 > **Correctif du 29 novembre 2026.** Une révision reste possible tant que la réalisation n'a pas commencé. Après une tentative réellement exécutée, la poursuite exige un nouveau contrat. Un refus avant effet ne compte pas comme une réalisation. Le rejeu d'une opération retrouve son résultat initial et ne le présente pas comme la version applicable s'il ne l'est plus.
·
 > **Comportement introduit le 29 novembre 2026, cycle 1.** La première préparation contractuelle d'une finalité nouvelle crée une intervention et un contrat V1. Une modification du contenu canonique crée la version suivante dans la même intervention et référence la version précédente. Le même contenu, la même opération rejouée ou une simple consultation ne créent rien. Un contrat correctif est un nouveau contrat dans l'intervention d'origine, uniquement si l'origine est vérifiée. Un rattachement ambigu bloque sans contrat parasite. Ce document de conception n'est pas réécrit.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c9ab0ac1..58b3a86e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-AUTHORITY-GUARDS-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — régularisation finale des gardes d'autorité et de continuité
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `ebbed5139ef08f80cb187212843044a545a6f40d`
+- **commit**: `fix(next): finalize realization authority and continuity guards` — SHA exact consigné dans le Review Pack après publication
+- **schema_revision**: inchangé, constante déclarative `031_realization_continuity_operations`. Aucune migration. RECETTE non migrée.
+- **scope**: une intervention clôturée ne reçoit plus d'effet ; la version courante est relue sous verrou ; Oui et Non sont sérialisés ; un contenu identique ne change pas le rattachement ; un mandat jamais envoyé ne bloque pas la version courante
+- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN — BY MANDATE · RECETTE non déployée
+- **reserves**: `originDossier = VERIFIED` constate un dossier présent, pas une conformité D8 ; le processus DEV n'est pas redémarré ; le cycle 2 n'est pas engagé
+
 ## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-CONTINUITY-CORRECTIVE-DEV
·
 - **date_local**: 2026-11-29 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 05df3497..28ca7daa 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
·
+> **Régularisation du 29 novembre 2026.** Une intervention clôturée n'accepte plus de qualification ni de tentative. L'autorisation et le refus se relisent sous le même verrou. Un contenu identique avec un autre rattachement est refusé. Un mandat jamais envoyé reste inscrit et n'empêche pas la version courante. `VERIFIED` signifie qu'un dossier existe, pas qu'il est conforme. NO RELEASE. NOT ADOPTED.
+
 > **Correctif du 29 novembre 2026.** La qualification READY passe par le chemin serveur et refuse une version historique sans la modifier. Une opération inchangée reste identifiable après une version ultérieure. Un contrat déjà réalisé n'est pas révisé : un correctif exige la tentative Cursor de la version d'origine. La clôture est une décision du Pilote et n'annule pas une réalisation active. NO RELEASE. NOT ADOPTED.
·
 > **Cycle 1 — 29 novembre 2026 — socle DEV, non adopté.** Une intervention `realization_interventions` regroupe les contrats de réalisation. Les nouvelles versions exigent une intervention. Les contrats historiques restent explicitement non rattachés. Le contenu canonique inchangé ne crée pas de version. Une version non courante ne peut plus être qualifiée READY ni préparée pour exécution. La production cognitive complète, la visionneuse et l'exécution LIVE restent hors de ce cycle. NO RELEASE.
```

## 17. Anti-stub

- created files full content : yes
- modified sections complete : yes
- useful diff included : yes
- synthesis only : no
- review pack verdict : complete
- pack réinitialisé : yes
- pack mono-cycle : yes
- SHA DEV final : 3a9fa5cc4be6e148add91f0b80f97a82f8292718
- tree : 24693e031e097fa71dbac134b37646013b684991
- diffs documentaires B ajoutés : qualification-ecarts, preparation-cognitive, delivery-history, ml5-registre
Les créations, les preuves et les diffs techniques déjà présents sont conservés. Les quatre diffs documentaires de ebbed513 vers 3a9fa5cc sont maintenant dans la section 16. Les lignes de contexte vides sont marquées `·`. Aucune section n'est un réservoir.

FIN DU PACK.
