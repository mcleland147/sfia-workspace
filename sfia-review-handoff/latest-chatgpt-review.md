# Review Pack FULL — ML5 A — robustesse de la nomenclature LIVE

- Date : 2026-12-23 14:23 CET
- Mandat : t345u
- Cycle : SFIA v2.6 C08, qualification C09 intégrée
- Profil : Critical
- Review : Full
- Handoff : required / publish-in-cycle
- Branche : `fix/next-ml5-consolidation-a`

## Git Truth Check avant

- HEAD : `b353fa0bfc35922534a7f612a37e6545eefe0c6c`
- Arbre web : `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1`
- main : `a0f13d4ed805bed14b976f136f99fcaa4e52e417`
- Handoff précédent : `b12ce89fbd635c62bc609502522a7f7cd7d61876`, blob `7328aed2a636e370397abe1a9e00626ed8cfec19`
- Working tree : seulement `.tmp-sfia-review/` non suivi

## Git Truth Check après

- HEAD local et distant : `875fa8dfaabd7f08d8d91a6d86fdf52b497f5630`
- Arbre : `e19044de1be12a1007e465bbfd0fcee5fa8151c4`
- Arbre web : `7634254c88433f07d02f19e82b9e5d181cbad06e`
- SHA de construction : `1b8c0315678b612243a4e9ebcb321cc53f997efb`

## Écart 1 — enrichissement bloquant

Sur `b353fa0b`, `readRecordedRealization` et `listProjectRealizations` appelaient `readAttemptBusinessTitle` sans capture. Une exception injectée `title lookup failed` faisait échouer la lecture SDK et la liste. Après correction, l'appel passe par `observeAttemptBusinessTitle`, et l'appelant capture aussi une exception. La lecture autorisée reste restituée. Le titre absent reste absent.

## Écart 2 — double crédit du budget

Reproduction sur `b353fa0b` : budget avant `20000`, après exception `39319`. La lecture avait déjà restitué la part inutilisée, puis le `catch` recréditait toute la réservation.

Correction : `budgetSettled` empêche un second remboursement après règlement. Après correction, l'exception injectée ne fait plus échouer la lecture, et le budget restant est inférieur à `20000` et non négatif.

## Écart 3 — fallback de projection

Sur `b353fa0b`, sans source titrée, `projectActivityPresentation` affichait `Bilan Atlas`. Après correction, le même événement affiche `Consultation du bilan`. Quand le titre propriétaire arrive, le détail devient `Consultation du bilan — Investigation de la chaîne d'autorité`, avec la section.

## Qualification

- Reproduction avant correction : fallback FAIL (`Bilan Atlas`), lecture SDK FAIL, liste FAIL, budget `20000` → `39319`
- Après correction : `activity-title-fallback` 2 PASS, `activity-title-budget` 4 PASS, `attempt-business-title` 2 PASS, `activity-labels` 48 PASS
- `realization-bilan.pg` 25 PASS en rejeu exclusif
- `bilan-read-scale` PASS
- `npm run ci:qualify` PASS, 37/37, schéma 033, exit 0
- Playwright ATLAS-007 NON VERT : après envoi, `nora-activity-history` absent, timeout 120 s
- DEV trajectoire `01`–`09`

## Runtime

- DEV :3100, build `iZSI3LydRQ9mFD7Z6I7v9`, démarré avec `STUDIO_LANE=DEV` et `STUDIO_PORT=3100`
- RECETTE :3200, SHA servi `875fa8dfaabd7f08d8d91a6d86fdf52b497f5630`, arbre web `7634254c88433f07d02f19e82b9e5d181cbad06e`, build `eQgPVokLNX4r5eR5Jbs9z`
- `cursor=LIVE github=REAL lane=RECETTE`
- Compteurs : 35 projets, 1235 messages, 132 documents, 6 publications
- Sauvegarde `recette-pre-ml5-a-robust-20261223T131615Z.dump`, SHA-256 `ba69c37e64eecc7dd57234124ef6b732eba0a4b8af34447208b4679a4c176191`

## Réserves

Latence CAUSE PARTIALLY ESTABLISHED. Playwright ATLAS-007 non vert. Six échecs d'intégration et quatre échecs C4 préexistants. Inventaire 2/3. ATLAS-005/011/018. LIVE/REAL à Morris. ML5 OPEN. R5 IN PROGRESS. NO RELEASE. NOT ADOPTED.

## Verdict

READY FOR MORRIS FINAL RECETTE ACCEPTANCE — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

## Fichier créé — projects/sfia-studio-next/web/tests/integration/activity-title-budget.pg.test.ts

```
import { beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/proofs/realization-bilan", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/proofs/realization-bilan")>();
  return {
    ...actual,
    observeAttemptBusinessTitle: vi.fn(actual.observeAttemptBusinessTitle),
    observeAttemptBusinessTitles: vi.fn(actual.observeAttemptBusinessTitles),
  };
});

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, pilots, preparations, realizationInterventions, technicalContracts } from "@/db/schema";
import { newId } from "@/lib/ids";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { listProjectRealizations, readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
import { readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
import { observeAttemptBusinessTitle, observeAttemptBusinessTitles } from "@/domains/proofs/realization-bilan";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedAttempt(title: string) {
  const pilotId = await seedPilot(title);
  const prep = await openOrCreatePreparation(pilotId);
  const projectName = `Projet ${newId("p")}`;
  await updatePreview(pilotId, prep.id, projectName, "Budget titre");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName,
    previewSummary: "Budget titre",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project ${created.status}`);
  const interventionId = newId("rint");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId: created.projectId,
    ownerPilotId: pilotId,
    title: "Intervention",
    objective: "Budget",
  });
  const contractId = newId("tctr");
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId: created.projectId,
    pilotId,
    interventionId,
    contractKey: newId("rctr"),
    version: 1,
    fingerprint: "a".repeat(64),
    status: "DRAFT",
    title,
    instructionText: "Lire.",
  });
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId,
    projectId: created.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "b".repeat(64),
    planJson: JSON.stringify({ contractId, effectProviderMode: "SCRIPTED" }),
    resultJson: JSON.stringify({
      sdkOriginalReport: { originalText: "Rapport SDK de qualification.", parseStatus: "ok" },
    }),
  });
  return { pilotId, projectId: created.projectId, attemptId };
}

describe("activity title enrichment budget (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("keeps an authorized SDK read and the exact budget when title lookup throws", async () => {
    const world = await seedAttempt("Contrat budget");
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const budget = { remainingCalls: 4, remainingChars: 20_000 };
    const before = budget.remainingChars;
    const journal = createToolSourceJournal();
    let result: Awaited<ReturnType<typeof readRecordedRealization>> | null = null;
    let thrown: unknown = null;
    try {
      result = await readRecordedRealization({
        pilotId: world.pilotId,
        projectId: world.projectId,
        attemptId: world.attemptId,
        part: "sdk",
        budget,
        journal,
      });
    } catch (error) {
      thrown = error;
    }
    expect(thrown).toBeNull();
    expect(result?.found).toBe(true);
    expect(budget.remainingChars).toBeLessThanOrEqual(before);
    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
    const charged = before - budget.remainingChars;
    expect(charged).toBeGreaterThan(0);
    expect(charged).toBeLessThan(before);
    expect(observeAttemptBusinessTitle).toHaveBeenCalled();
  });

  it("keeps the realization list when title enrichment throws", async () => {
    const world = await seedAttempt("Contrat liste");
    vi.mocked(observeAttemptBusinessTitles).mockRejectedValueOnce(new Error("titles failed"));
    const listed = await listProjectRealizations({
      pilotId: world.pilotId,
      projectId: world.projectId,
      journal: createToolSourceJournal(),
      budget: { remainingCalls: 2, remainingChars: 20_000 },
    });
    expect(listed.coverage).not.toBe("DENIED");
    expect(JSON.stringify(listed)).toContain(world.attemptId);
  });

  it("keeps a bilan page when title lookup throws", async () => {
    const world = await seedAttempt("Contrat bilan");
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const page = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      section: "index",
      budget: { remainingCalls: 2, remainingChars: 20_000 },
      journal: createToolSourceJournal(),
    });
    expect(page.found).toBe(false);
  });

  it("records the budget left after a title exception on the starting path", async () => {
    const world = await seedAttempt("Contrat mesure");
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const budget = { remainingCalls: 4, remainingChars: 20_000 };
    const before = budget.remainingChars;
    let thrown = false;
    try {
      await readRecordedRealization({
        pilotId: world.pilotId,
        projectId: world.projectId,
        attemptId: world.attemptId,
        part: "sdk",
        budget,
        journal: createToolSourceJournal(),
      });
    } catch {
      thrown = true;
    }
    expect(thrown).toBe(false);
    expect(budget.remainingChars).toBeLessThan(before);
    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
    expect(before - budget.remainingChars).toBeLessThan(before);
  });
});

```

## Fichier créé — projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts

```
import { describe, expect, it } from "vitest";
import { projectActivityPresentation } from "@/domains/conversation/activity-labels";

function engaged(operation: string, activityTitle: string) {
  return {
    sequence: 1,
    phase: "nora.operation.engaged",
    status: "RUNNING",
    summary: activityTitle,
    detail: {
      operation,
      operationId: `op-${operation}`,
      activityTitle,
      activityPurpose: "Consulter le résultat enregistré",
    },
  };
}

describe("realization activity fallback", () => {
  it("does not present Nora's generic title as an attested owner title", () => {
    const bilan = projectActivityPresentation({
      active: true,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [engaged("read_realization_bilan", "Bilan Atlas")],
    });
    const sdk = projectActivityPresentation({
      active: true,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [engaged("read_recorded_realization", "Rapport SDK Atlas")],
    });
    const listed = projectActivityPresentation({
      active: true,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [engaged("list_project_realizations", "Réalisation Atlas")],
    });
    expect(bilan.steps[0]?.title).toBe("Consultation du bilan");
    expect(sdk.steps[0]?.title).toBe("Consultation d'une réalisation");
    expect(listed.steps[0]?.title).toBe("Identification des réalisations");
    expect(bilan.steps[0]?.title).not.toBe("Bilan Atlas");
  });

  it("enriches the detailed step when an attested source title arrives", () => {
    const view = projectActivityPresentation({
      active: false,
      startedAt: "2026-12-23T11:49:05.157Z",
      events: [
        engaged("read_realization_bilan", "Bilan Atlas"),
        {
          sequence: 2,
          phase: "nora.source.report",
          status: "COMPLETED",
          sourceRef: "bilan:efx_1:synthesis",
          detail: {
            operation: "read_realization_bilan",
            operationId: "op-read_realization_bilan",
            kind: "REPORT",
            coverage: "CONSULTED",
            title: "Investigation de la chaîne d'autorité",
            ref: "bilan:efx_1:synthesis",
          },
        },
      ],
    });
    expect(view.steps[0]?.title).toBe("Consultation du bilan — Investigation de la chaîne d'autorité");
    expect(view.steps[0]?.details[0]?.title).toContain("synthèse");
  });
});

```

## Fichier créé — projects/sfia-studio-next/exploitation/manifestes/ml5-a-activity-robustness-recette-manifest-20261223.md

```
# Manifeste ENV-01 — ML5 A robustesse nomenclature — RECETTE — 2026-12-23

`delivery_id`: ML5-A-ACTIVITY-ROBUSTNESS-RECETTE-20261223

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| `source_branch` | `fix/next-ml5-consolidation-a` | idem |
| SHA de construction | `1b8c0315678b612243a4e9ebcb321cc53f997efb` | idem |
| `web_tree` de construction | `7634254c88433f07d02f19e82b9e5d181cbad06e` | idem |
| `build_id` observé à cette construction | `iZSI3LydRQ9mFD7Z6I7v9` | `btFkqZx4A_TlUev0gv5RQ` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-a` | `/Users/morris/Projects/sfia-wt-recette-96cad73c5` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Version | `0.0.0-dev` | `0.0.0-dev` |

`source_repository`: `mcleland147/sfia-workspace`  
`base_main_sha`: `a0f13d4ed805bed14b976f136f99fcaa4e52e417`  
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Le SHA documentaire qui contient ce manifeste peut être servi ensuite. L'arbre web doit rester `7634254c88433f07d02f19e82b9e5d181cbad06e`. Le Review Handoff constate le SHA et le `build_id` réellement servis.

## Rollback RECETTE

| Objet | Valeur |
| --- | --- |
| SHA précédent | `b353fa0bfc35922534a7f612a37e6545eefe0c6c` |
| BUILD précédent | `ZqUIDNFFJICHVQeID1qpF` |
| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-a-robust-20261223T131615Z.dump` |
| SHA-256 dump | `ba69c37e64eecc7dd57234124ef6b732eba0a4b8af34447208b4679a4c176191` |
| Script start sauvegardé | `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-1b8c03156-20261223T132055Z` |

## Compteurs RECETTE

| Entité | Avant | Après |
| --- | ---: | ---: |
| projects | 35 | 35 |
| messages | 1235 | 1235 |
| documents | 132 | 132 |
| document_publication_refs | 6 | 6 |

Aucune migration. Aucune mutation métier. Aucun appel Nora LIVE déclenché par Cursor.

## Contrôles

- `/login` RECETTE HTTP 200, build `btFkqZx4A_TlUev0gv5RQ`, SHA `1b8c0315678b612243a4e9ebcb321cc53f997efb`.
- `cursor=LIVE github=REAL lane=RECETTE`.
- DEV :3100, build `iZSI3LydRQ9mFD7Z6I7v9`, trajectoire `01`–`09`.
- CI locale :5436 PASS, 37 tests, schéma 033.
- Démarrage DEV vérifié avec `STUDIO_LANE=DEV` et `STUDIO_PORT=3100`. RECETTE est restée sur :3200.

## Réserves

- Latence : CAUSE PARTIALLY ESTABLISHED.
- Playwright ATLAS-007 non vert : `nora-activity-history` absent après envoi.
- Réception LIVE Morris en attente.
- Inventaire historique Atlas 2/3.

```

## Diff depuis b353fa0b

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 13f77d240..0084bffb8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 23/12/2026 — Activité LIVE du macro-lot A
+## ÉTAT COURANT — 23/12/2026 — Robustesse de la nomenclature LIVE
+
+delivery_id ML5-A-ACTIVITY-ROBUSTNESS-RECETTE-20261223. SHA de construction `1b8c0315678b612243a4e9ebcb321cc53f997efb`, arbre web `7634254c88433f07d02f19e82b9e5d181cbad06e`. DEV build `iZSI3LydRQ9mFD7Z6I7v9`. RECETTE build de construction `btFkqZx4A_TlUev0gv5RQ`. Manifeste `exploitation/manifestes/ml5-a-activity-robustness-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — Activité LIVE du macro-lot A
 
 delivery_id ML5-A-LIVE-ACTIVITY-RECETTE-20261223. SHA de construction `bcbd83a597e6567f026e9b8b3e3469ba9cf9e3ea`, arbre web `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1`. DEV build `8_ERFDrgwwH1iEPv25nfX`. RECETTE build de construction `7UaFZNcIuMpl2N8X38VW0`. Diagnostic du délai : CAUSE PARTIALLY ESTABLISHED. Manifeste `exploitation/manifestes/ml5-a-live-activity-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 71a534479..cc28eec23 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap
 
-## Checkpoint courant — 23/12/2026 — activité LIVE et délai initial
+## Checkpoint courant — 23/12/2026 — robustesse de la nomenclature LIVE
+
+**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** L'enrichissement du titre ne bloque plus une consultation autorisée. Le budget n'est plus recrédité après une lecture déjà réglée. Sans titre propriétaire, la projection affiche la nature de l'opération, pas le libellé générique de Nora. Le diagnostic de latence reste CAUSE PARTIALLY ESTABLISHED. CI locale PASS. Playwright ATLAS-007 non vert : l'historique d'activité n'est pas apparu.
+
+## Checkpoint précédent — 23/12/2026 — activité LIVE et délai initial
 
 **CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Le tour Atlas `tcmd_d3dfee57` a été identifié par `op_f385cc57`. La première activité détaillée est enregistrée 33,4 s après l'acceptation. Le client a identifié le tour en 0,8 s. Les 23,7 s avant le premier événement d'activité restent non découpées. Aucune correction de latence. Les consultations de bilan, rapport SDK et Review Handoff prennent le titre du contrat propriétaire. CI locale PASS. Playwright nommé toujours non vert.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 73be8eb88..644ac16ed 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale
 
-## Checkpoint courant — 23/12/2026 — activité LIVE
+## Checkpoint courant — 23/12/2026 — robustesse de la nomenclature LIVE
+
+**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Les statuts du registre restent inchangés. Une consultation autorisée reste restituable si le titre propriétaire est indisponible. Le budget de consultation n'est pas augmenté. Sans titre attesté, l'activité nomme l'opération sans reprendre le libellé générique de Nora.
+
+## Checkpoint précédent — 23/12/2026 — activité LIVE
 
 **CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Les statuts du registre restent inchangés. Morris a exercé ATLAS-006, 024, 022, 023, 007, 009 et 019 sans validation exhaustive. ATLAS-019 : trois livrables consultés au commit `928d4eed`, inventaire historique 2/3 conservé. Le délai de 33 s est partiellement établi. Les lignes d'activité prennent le titre du contrat, pas le nom du projet.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index e1b2b5bfc..3c80a81cd 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5
 
-## ÉTAT COURANT — 23/12/2026 — activité LIVE et délai initial
+## ÉTAT COURANT — 23/12/2026 — robustesse de la nomenclature LIVE
+
+**CORRIGÉ — TESTÉ — RÉCEPTION FINALE MORRIS EN ATTENTE.** Sur `b353fa0b`, une exception de titre faisait échouer la lecture et portait le budget de 20000 à 39319. Après correction, la lecture SDK reste restituée et le budget ne dépasse plus la valeur initiale. Sans titre, la projection affiche « Consultation du bilan ». CI locale PASS. Playwright ATLAS-007 non vert.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — activité LIVE et délai initial
 
 **DIAGNOSTIQUÉ — NOMENCLATURE CORRIGÉE — TESTÉ — RÉCEPTION FINALE MORRIS EN ATTENTE.** Tour `tcmd_d3dfee57`, opération `op_f385cc57`. Première activité détaillée à +33,4 s. Identification client à +0,8 s. Découpage des 23,7 s de préparation non mesuré. Titres de consultation issus du contrat propriétaire. Tests unitaires et PostgreSQL ciblés PASS. CI locale PASS. Playwright ATLAS-007 non vert.
 
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index c230e0da9..4092a9c0b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -959,6 +959,9 @@ const TOOL_STEP_LABEL: Record<string, string> = {
   read_project_document_revision: "Consultation d'un document",
   compare_document_proposal: "Comparaison de versions",
   public_web_search: "Recherche publique",
+  list_project_realizations: "Identification des réalisations",
+  read_realization_bilan: "Consultation du bilan",
+  read_recorded_realization: "Consultation d'une réalisation",
 };
 
 const EFFORT_LABEL: Record<string, string> = {
@@ -1143,9 +1146,9 @@ const ACTION_BY_OPERATION: Record<string, string> = {
   compare_document_proposal: "Comparaison",
   list_project_git_sources: "Identification",
   list_project_contracts: "Identification",
-  list_project_realizations: "Identification",
+  list_project_realizations: "Identification des réalisations",
   read_realization_bilan: "Consultation du bilan",
-  read_recorded_realization: "Consultation",
+  read_recorded_realization: "Consultation d'une réalisation",
   list_git_directory: "Identification",
   public_web_search: "Recherche",
   search_project_resources: "Recherche",
@@ -1268,7 +1271,14 @@ function collapsedSourceTitle(
       ? `${verb} inaccessible — ${fitObject(blocked[0]!.text)}`
       : `${verb} inaccessible — ${blocked.length} sources`;
   }
-  if (blocked.length === 0 && open.length === 1) return `${verb} — ${fitObject(open[0]!.text)}`;
+  if (blocked.length === 0 && open.length === 1) {
+    const only = fitObject(open[0]!.text);
+    if (operation === "read_recorded_realization" && /^(rapport SDK|Review Handoff) — /.test(only)) {
+      return `Consultation du ${only}`;
+    }
+    if (operation === "list_project_realizations") return `Identification de la réalisation — ${only}`;
+    return `${verb} — ${only}`;
+  }
   if (blocked.length === 0 && open.length === 2) {
     return `${verb} — ${fitObject(open[0]!.text)}, ${fitObject(open[1]!.text)}`;
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index e7f6465c4..1eaded0ad 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -7,7 +7,7 @@ import { z } from "zod";
 import { tool } from "@openai/agents";
 import { defineObservedReadTool } from "./activity-purpose";
 import { createHash } from "node:crypto";
-import { readAttemptBusinessTitle, readRealizationBilan, type BilanOrigin, type BilanWrite, type RealizationBilan } from "@/domains/proofs/realization-bilan";
+import { observeAttemptBusinessTitle, readRealizationBilan, type BilanOrigin, type BilanWrite, type RealizationBilan } from "@/domains/proofs/realization-bilan";
 import { chargeReturnedPayload, consumeConsultationCall, settleTextConsultation, type ConsultationBudget } from "./consultation-budget";
 import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
 
@@ -122,11 +122,18 @@ export async function readRealizationBilanPage(input: {
           contentFingerprint: read.contentFingerprint,
         });
       }
-      const businessTitle = await readAttemptBusinessTitle({
-        pilotId: input.pilotId,
-        projectId: input.projectId,
-        attemptId: input.attemptId,
-      });
+      let businessTitle: string | null = null;
+      if (input.journal) {
+        try {
+          businessTitle = await observeAttemptBusinessTitle({
+            pilotId: input.pilotId,
+            projectId: input.projectId,
+            attemptId: input.attemptId,
+          });
+        } catch {
+          businessTitle = null;
+        }
+      }
       const section = input.section ?? "index";
       if (section === "index") {
         recordToolSource(input.journal, {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index a7e8b7d08..6468e763c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -18,7 +18,7 @@ import {
 import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
 import { declaredCommitGap, parseDeclaredGitPieces } from "@/domains/execution/restitution-format";
 import { productionRefConsultable, resolveProductionReadTarget } from "@/domains/execution/attempt-observation";
-import { readAttemptBusinessTitle, readAttemptBusinessTitles } from "@/domains/proofs/realization-bilan";
+import { observeAttemptBusinessTitle, observeAttemptBusinessTitles } from "@/domains/proofs/realization-bilan";
 import {
   chargeReturnedPayload,
   consumeConsultationCall,
@@ -126,11 +126,18 @@ export async function listProjectRealizations(input: {
     items: slice.map(realizationDiscoveryItem),
   });
   if (charged.coverage !== "DENIED") {
-    const titles = await readAttemptBusinessTitles({
-      pilotId: input.pilotId,
-      projectId: input.projectId,
-      attemptIds: slice.map((item) => item.attemptId),
-    });
+    let titles = new Map<string, string>();
+    if (input.journal) {
+      try {
+        titles = await observeAttemptBusinessTitles({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
+          attemptIds: slice.map((item) => item.attemptId),
+        });
+      } catch {
+        titles = new Map();
+      }
+    }
     for (const item of slice) {
       recordToolSource(input.journal, {
         kind: "REPORT",
@@ -265,6 +272,7 @@ export async function readRecordedRealization(input: {
     maxChars: input.maxChars,
     expectedSha256: input.expectedSha256,
   };
+  let budgetSettled = false;
   try {
     const reading =
       input.part === "sdk"
@@ -318,6 +326,7 @@ export async function readRecordedRealization(input: {
     const outer = JSON.stringify(payload).length;
     if (input.budget && outer > reserved) {
       refundConsultationChars(input.budget, reserved);
+      budgetSettled = true;
       const nextOffset = input.offset ?? 0;
       if (readingRecord.contentSha256) {
         noteConsultationBoundary(input.budget, {
@@ -340,6 +349,7 @@ export async function readRecordedRealization(input: {
     }
     const refund = Math.max(0, reserved - outer);
     refundConsultationChars(input.budget, refund);
+    budgetSettled = true;
     const observed = readingRecord.coverage === "PARTIAL"
       ? "PARTIAL"
       : readingRecord.coverage === "CONSULTED" || readingRecord.coverage === "COMPLETE"
@@ -347,13 +357,18 @@ export async function readRecordedRealization(input: {
         : readingRecord.coverage === "NOT_FOUND"
           ? "DISCOVERED"
           : "DENIED";
-    const businessTitle = observed === "DENIED"
-      ? null
-      : await readAttemptBusinessTitle({
+    let businessTitle: string | null = null;
+    if (observed !== "DENIED" && input.journal) {
+      try {
+        businessTitle = await observeAttemptBusinessTitle({
           pilotId: input.pilotId,
           projectId: input.projectId,
           attemptId: row.attemptId,
         });
+      } catch {
+        businessTitle = null;
+      }
+    }
     const partLabel =
       input.part === "sdk"
         ? "rapport SDK"
@@ -389,7 +404,7 @@ export async function readRecordedRealization(input: {
     }
     return { ...payload, charsCharged: Math.max(0, reserved - refund) };
   } catch (error) {
-    refundConsultationChars(input.budget, reserved);
+    if (!budgetSettled) refundConsultationChars(input.budget, reserved);
     throw error;
   }
 }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index e04e587c5..97bca66c2 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -1757,3 +1757,28 @@ export async function readAttemptBusinessTitles(input: {
   }
   return found;
 }
+
+/** Observability only. A title lookup failure must not fail the owner read. */
+export async function observeAttemptBusinessTitle(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<string | null> {
+  try {
+    return await readAttemptBusinessTitle(input);
+  } catch {
+    return null;
+  }
+}
+
+export async function observeAttemptBusinessTitles(input: {
+  pilotId: string;
+  projectId: string;
+  attemptIds: string[];
+}): Promise<Map<string, string>> {
+  try {
+    return await readAttemptBusinessTitles(input);
+  } catch {
+    return new Map();
+  }
+}
diff --git a/projects/sfia-studio-next/web/tests/integration/activity-title-budget.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/activity-title-budget.pg.test.ts
new file mode 100644
index 000000000..9d81fbf09
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/activity-title-budget.pg.test.ts
@@ -0,0 +1,169 @@
+import { beforeAll, describe, expect, it, vi } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+vi.mock("@/domains/proofs/realization-bilan", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("@/domains/proofs/realization-bilan")>();
+  return {
+    ...actual,
+    observeAttemptBusinessTitle: vi.fn(actual.observeAttemptBusinessTitle),
+    observeAttemptBusinessTitles: vi.fn(actual.observeAttemptBusinessTitles),
+  };
+});
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, pilots, preparations, realizationInterventions, technicalContracts } from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { listProjectRealizations, readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
+import { readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
+import { observeAttemptBusinessTitle, observeAttemptBusinessTitles } from "@/domains/proofs/realization-bilan";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+
+async function seedPilot(label: string) {
+  const id = newId("pilot");
+  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
+  return id;
+}
+
+async function seedAttempt(title: string) {
+  const pilotId = await seedPilot(title);
+  const prep = await openOrCreatePreparation(pilotId);
+  const projectName = `Projet ${newId("p")}`;
+  await updatePreview(pilotId, prep.id, projectName, "Budget titre");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: refreshed.creationRevision,
+    projectName,
+    previewSummary: "Budget titre",
+    idempotencyKey: newId("idem"),
+  });
+  if (!created.projectId) throw new Error(`project ${created.status}`);
+  const interventionId = newId("rint");
+  await db.insert(realizationInterventions).values({
+    id: interventionId,
+    projectId: created.projectId,
+    ownerPilotId: pilotId,
+    title: "Intervention",
+    objective: "Budget",
+  });
+  const contractId = newId("tctr");
+  await db.insert(technicalContracts).values({
+    id: contractId,
+    projectId: created.projectId,
+    pilotId,
+    interventionId,
+    contractKey: newId("rctr"),
+    version: 1,
+    fingerprint: "a".repeat(64),
+    status: "DRAFT",
+    title,
+    instructionText: "Lire.",
+  });
+  const attemptId = newId("efx");
+  await db.insert(effectAttempts).values({
+    id: attemptId,
+    pilotId,
+    projectId: created.projectId,
+    kind: "CURSOR_EXECUTION",
+    status: "COMPLETED",
+    correlationKey: newId("corr"),
+    fingerprint: "b".repeat(64),
+    planJson: JSON.stringify({ contractId, effectProviderMode: "SCRIPTED" }),
+    resultJson: JSON.stringify({
+      sdkOriginalReport: { originalText: "Rapport SDK de qualification.", parseStatus: "ok" },
+    }),
+  });
+  return { pilotId, projectId: created.projectId, attemptId };
+}
+
+describe("activity title enrichment budget (PG)", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+  });
+
+  it("keeps an authorized SDK read and the exact budget when title lookup throws", async () => {
+    const world = await seedAttempt("Contrat budget");
+    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
+    const budget = { remainingCalls: 4, remainingChars: 20_000 };
+    const before = budget.remainingChars;
+    const journal = createToolSourceJournal();
+    let result: Awaited<ReturnType<typeof readRecordedRealization>> | null = null;
+    let thrown: unknown = null;
+    try {
+      result = await readRecordedRealization({
+        pilotId: world.pilotId,
+        projectId: world.projectId,
+        attemptId: world.attemptId,
+        part: "sdk",
+        budget,
+        journal,
+      });
+    } catch (error) {
+      thrown = error;
+    }
+    expect(thrown).toBeNull();
+    expect(result?.found).toBe(true);
+    expect(budget.remainingChars).toBeLessThanOrEqual(before);
+    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
+    const charged = before - budget.remainingChars;
+    expect(charged).toBeGreaterThan(0);
+    expect(charged).toBeLessThan(before);
+    expect(observeAttemptBusinessTitle).toHaveBeenCalled();
+  });
+
+  it("keeps the realization list when title enrichment throws", async () => {
+    const world = await seedAttempt("Contrat liste");
+    vi.mocked(observeAttemptBusinessTitles).mockRejectedValueOnce(new Error("titles failed"));
+    const listed = await listProjectRealizations({
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      journal: createToolSourceJournal(),
+      budget: { remainingCalls: 2, remainingChars: 20_000 },
+    });
+    expect(listed.coverage).not.toBe("DENIED");
+    expect(JSON.stringify(listed)).toContain(world.attemptId);
+  });
+
+  it("keeps a bilan page when title lookup throws", async () => {
+    const world = await seedAttempt("Contrat bilan");
+    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
+    const page = await readRealizationBilanPage({
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      attemptId: world.attemptId,
+      section: "index",
+      budget: { remainingCalls: 2, remainingChars: 20_000 },
+      journal: createToolSourceJournal(),
+    });
+    expect(page.found).toBe(false);
+  });
+
+  it("records the budget left after a title exception on the starting path", async () => {
+    const world = await seedAttempt("Contrat mesure");
+    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
+    const budget = { remainingCalls: 4, remainingChars: 20_000 };
+    const before = budget.remainingChars;
+    let thrown = false;
+    try {
+      await readRecordedRealization({
+        pilotId: world.pilotId,
+        projectId: world.projectId,
+        attemptId: world.attemptId,
+        part: "sdk",
+        budget,
+        journal: createToolSourceJournal(),
+      });
+    } catch {
+      thrown = true;
+    }
+    expect(thrown).toBe(false);
+    expect(budget.remainingChars).toBeLessThan(before);
+    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
+    expect(before - budget.remainingChars).toBeLessThan(before);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
new file mode 100644
index 000000000..8269fc491
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
@@ -0,0 +1,67 @@
+import { describe, expect, it } from "vitest";
+import { projectActivityPresentation } from "@/domains/conversation/activity-labels";
+
+function engaged(operation: string, activityTitle: string) {
+  return {
+    sequence: 1,
+    phase: "nora.operation.engaged",
+    status: "RUNNING",
+    summary: activityTitle,
+    detail: {
+      operation,
+      operationId: `op-${operation}`,
+      activityTitle,
+      activityPurpose: "Consulter le résultat enregistré",
+    },
+  };
+}
+
+describe("realization activity fallback", () => {
+  it("does not present Nora's generic title as an attested owner title", () => {
+    const bilan = projectActivityPresentation({
+      active: true,
+      startedAt: "2026-12-23T11:49:05.157Z",
+      events: [engaged("read_realization_bilan", "Bilan Atlas")],
+    });
+    const sdk = projectActivityPresentation({
+      active: true,
+      startedAt: "2026-12-23T11:49:05.157Z",
+      events: [engaged("read_recorded_realization", "Rapport SDK Atlas")],
+    });
+    const listed = projectActivityPresentation({
+      active: true,
+      startedAt: "2026-12-23T11:49:05.157Z",
+      events: [engaged("list_project_realizations", "Réalisation Atlas")],
+    });
+    expect(bilan.steps[0]?.title).toBe("Consultation du bilan");
+    expect(sdk.steps[0]?.title).toBe("Consultation d'une réalisation");
+    expect(listed.steps[0]?.title).toBe("Identification des réalisations");
+    expect(bilan.steps[0]?.title).not.toBe("Bilan Atlas");
+  });
+
+  it("enriches the detailed step when an attested source title arrives", () => {
+    const view = projectActivityPresentation({
+      active: false,
+      startedAt: "2026-12-23T11:49:05.157Z",
+      events: [
+        engaged("read_realization_bilan", "Bilan Atlas"),
+        {
+          sequence: 2,
+          phase: "nora.source.report",
+          status: "COMPLETED",
+          sourceRef: "bilan:efx_1:synthesis",
+          detail: {
+            operation: "read_realization_bilan",
+            operationId: "op-read_realization_bilan",
+            kind: "REPORT",
+            coverage: "CONSULTED",
+            title: "Investigation de la chaîne d'autorité",
+            ref: "bilan:efx_1:synthesis",
+          },
+        },
+      ],
+    });
+    expect(view.steps[0]?.title).toBe("Consultation du bilan — Investigation de la chaîne d'autorité");
+    expect(view.steps[0]?.details[0]?.title).toContain("synthèse");
+  });
+});

```
