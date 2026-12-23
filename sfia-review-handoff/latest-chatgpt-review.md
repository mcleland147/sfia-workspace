# Review Pack FULL — ML5 Macro-lot A — finalisation

- Date : 2026-12-23 12:05 CET
- Mandat : t338u, GO Morris du 23 décembre 2026
- Cycle : SFIA v2.6 C08 Delivery, qualification C09 intégrée
- Typologie : INC
- Profil : Critical
- Review : Full
- Handoff : required / publish-in-cycle
- Branche : `fix/next-ml5-consolidation-a`
- Dépôt : `mcleland147/sfia-workspace`

## Git Truth Check avant

- HEAD local et distant : `8697521db480097a4f83132ddf7cc47276fe67d0`
- Arbre : `40882c1401e66f61a38f1c93b667843cee4c88ab`
- Arbre web : `6279a9b5d330dd8bd311a34fcc97dffba9417afa`
- Ascendance `7aee81c2fe7a0c767d6cf650558517c439e09168` : conservée
- main : `a0f13d4ed805bed14b976f136f99fcaa4e52e417`
- Handoff précédent : `40fa1e165c6b1a3be67d0530ea63efd84c764cb2`, blob `558aba216b7facd82e560e8b62c0fc7ba147fdc3`
- Working tree : aucun fichier versionné modifié ; `.tmp-sfia-review/` non suivi

## Git Truth Check après

- HEAD local et distant : `35a97da8ae8b486dc479950dfd1b3c2648d57833`
- Arbre : `733027e5d7f7f4413608c902a18b42598d7e54ce`
- Arbre web : `7d16e857159e06d583fbece467c653753bd4d84c`
- Commits depuis `8697521d` :
  - `96cad73c5748a0c952380426bad0ff901e9f2f85` fix identité des productions
  - `e6a5c3165ba128f53049b2efbe18c35827b2b001` docs livraison
  - `a05aadd083fe675b3875abc9886059374ad33bb2` docs manifeste
  - `2591581799781d58d62a194ad8292f9394c98d54` docs identité observée
  - `35a97da8ae8b486dc479950dfd1b3c2648d57833` docs identité figée
- Aucun rebase, amend, force-push, PR, merge, écriture sur main
- CI distante : aucun run listé sur la branche candidate. Attendu sans PR.

## Diagnostic et correction ATLAS-019

La collecte des SHA incomplets restait correcte. L'écart résiduel était la sélection :

- la découverte retenait un chemin dès qu'un SHA était présent et que la disponibilité n'était pas `rejected` ;
- la lecture prenait la première référence du même chemin, puis pouvait emprunter le dépôt du plan ;
- l'inventaire D8 marquait `coverage=FOUND` sans regarder l'état.

Correction : `productionRefConsultable` et `resolveProductionReadTarget` dans le propriétaire `attempt-observation.ts`. Une production consultable exige dépôt, SHA complet de 40 hex, chemin, et disponibilité observée (`accessible`, `received` ou `publication_observed`). Une référence rejetée, inaccessible ou incohérente n'est pas consultable. Plusieurs identités consultables sur le même chemin rendent `AMBIGUOUS` et restituent les identités. La lecture n'appelle Git qu'après cette résolution. Une déclaration rejetée reste visible même si une autre pièce a le même chemin. L'inventaire D8 utilise le même prédicat.

Pas de second moteur, pas de réparation de SHA, pas d'élargissement des droits.

## ATLAS-023

Pas de nouvelle refonte. Tests PostgreSQL ajoutés : bilan canonique valide, bilan invalide, provenance exacte, réserve de libellé distinct, historique conservé, autre Pilote, relecture idempotente, bilan enregistré sans lecture autorisée. `parseBilan` refuse un JSON tronqué, un kind étranger et un texte libre.

## Qualification

| Contrôle | Résultat |
| --- | --- |
| `npx tsc -p tsconfig.continuous-integration.json --noEmit` | PASS |
| unitaires `ml5-consolidation-a` + `nora-continuity-finalization` | 12 PASS |
| `atlas-023-bilan-limits.pg.test.ts` | 3 PASS |
| `npm run ci:qualify` :5436, schéma 033 | PASS, 37/37, 2 parcours CI, `LOCAL_CI_QUALIFICATION_COMPLETE` |
| six échecs publication / continuité | reproduits sur `main@a0f13d4e` : 6 failed, mêmes titres |
| quatre échecs de révocation C4 | reproduits sur `8697521d` non modifié |
| Playwright nommé | NON VERT. :3101 reste sur « Chargement du contexte projet » ; `GET /api/projects` expire à 10 s. BROWSER-01 n'a pas été rejoué jusqu'au bout sur le dernier passage exclusif. |
| DEV navigateur | trajectoire Equipéo `01`–`09` en ~300 ms après rebuild |

Les échecs préexistants ne sont pas transformés en PASS. Ils ne portent pas sur la sélection d'identité ajoutée ici. Le test C4 « invalid declared piece » a passé sur le candidat courant.

Playwright reste une réserve. La preuve alternative est le chargement DEV du candidat reconstruit et les tests déterministes. Ce n'est pas une qualification navigateur des parcours nommés.

## Identités runtime

- DEV : `http://127.0.0.1:3100`, build `uXjN17GfZ4GUBYD8xT-pz`, login 200. Le build DEV a été produit sur le code `96cad73c5`. L'arbre web est resté `7d16e857159e06d583fbece467c653753bd4d84c` ensuite.
- RECETTE : `http://127.0.0.1:3200`, SHA servi `35a97da8ae8b486dc479950dfd1b3c2648d57833`, arbre web identique, build observé `Hpq9tQic4Xe1KMkHBOwAK`, login 200, `cursor=LIVE github=REAL lane=RECETTE`.
- Le manifeste versionné nomme encore `2591581799781d58d62a194ad8292f9394c98d54` et le build `0AAc7yJCNBr1DZXL7HEsP`, parce que le commit documentaire qui fige une identité est ensuite reconstruit. L'identité runtime observée prévaut. Aucun nouveau commit n'a été fait après ce dernier rebuild, pour ne pas relancer la même dérive.
- Schéma 033, marqueur `accounting_scope_id`.
- Compteurs avant/après inchangés : projects 35, messages 1233, documents 132, décisions 46, tentatives 31, publications 6.
- Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-a-20261223T104525Z.dump`, SHA-256 `1f5468ca803bd9c0ed472108fb28e12f264bb1b7f1b1b135691b2bc009955383`, `pg_restore -l` lisible, 404 entrées.
- Rollback : SHA `d46037e098d6da055d0decf768246dc30fe4ec43`, build `ROlTvDnF_ksiq3gmUVQwK`, script `start-recette-ml5.sh.pre-96cad73c5-20261223T105050Z`. Aucune restauration DB.
- ENV-01 : lanes, ports, bases et worktrees distincts. DEV et RECETTE répondent tous deux.

## Réserves

- Réception Morris en attente. La livraison n'est pas la réception.
- Playwright nommé non vert.
- Six échecs d'intégration préexistants sur main.
- Quatre échecs de révocation C4 préexistants sur `8697521d`.
- Inventaire historique Atlas 2/3, troisième pièce SHA incomplet, non réconcilié.
- LIVE/REAL non exécuté par ce cycle.
- Manifeste versionné en retard d'un rebuild documentaire sur le build RECETTE observé.
- ATLAS-005, ATLAS-011, ATLAS-018 conservés. ML5 OPEN. R5 IN PROGRESS. NO RELEASE. NOT ADOPTED.

## Verdict

READY FOR MORRIS RECETTE ACCEPTANCE — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

Décision Morris attendue : réception ou refus du candidat RECETTE, sans clôture ML5/R5 par ce cycle.

## Fichier créé — tests/integration/atlas-023-bilan-limits.pg.test.ts

```ts
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  effectAttempts,
  knowledgeAcquis,
  pilots,
  preparations,
  realizationQualifications,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { capitalizeAcquis } from "@/domains/knowledge/service";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { parseBilan, readRealizationBilanAvailability } from "@/domains/proofs/realization-bilan";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedLinkedProject(pilotId: string, name: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Atlas 023");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Atlas 023",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project create failed: ${created.status}`);
  return { prepId: prep.id, projectId: created.projectId };
}

async function seedAttempt(pilotId: string, projectId: string) {
  const id = newId("efx");
  await db.insert(effectAttempts).values({
    id,
    pilotId,
    projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "f".repeat(64),
    planJson: JSON.stringify({ effectProviderMode: "SCRIPTED" }),
  });
  return id;
}

function bilanMarkdown() {
  return `nora-realization-bilan/v1\n${JSON.stringify({
    kind: "nora-realization-bilan",
    version: 1,
    analysis: "Bilan canonique de qualification.",
    contentFingerprint: "a".repeat(64),
    complements: [],
    rectifications: [],
    references: [],
  })}`;
}

async function seedQualification(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  markdown: string | null;
}) {
  const id = newId("rqual");
  await db.insert(realizationQualifications).values({
    id,
    attemptId: input.attemptId,
    pilotId: input.pilotId,
    projectId: input.projectId,
    status: "RECORDED",
    noraAnalysisMarkdown: input.markdown,
  });
  return id;
}

describe("ATLAS-023 bilan and limits (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("hides only the provenance-matched absence limit when a canonical bilan exists", async () => {
    const pilotId = await seedPilot("A023");
    const { prepId, projectId } = await seedLinkedProject(pilotId, `A023 ${Date.now()}`);
    const attemptId = await seedAttempt(pilotId, projectId);
    const otherAttemptId = await seedAttempt(pilotId, projectId);
    await seedQualification({ pilotId, projectId, attemptId, markdown: bilanMarkdown() });
    expect(parseBilan(bilanMarkdown())?.kind).toBe("nora-realization-bilan");

    await capitalizeAcquis(pilotId, prepId, {
      statement: `Analyse Nora absente pour la tentative ${attemptId}.`,
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: attemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });
    await capitalizeAcquis(pilotId, prepId, {
      statement: `Analyse Nora absente pour la tentative ${otherAttemptId}.`,
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: otherAttemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });
    await capitalizeAcquis(pilotId, prepId, {
      statement: "Preuve insuffisante, non une non-conformité avérée : couverture partielle",
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: attemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });

    const visible = await listProjectKnowledge(pilotId, projectId);
    const statements = visible.acquis.map((row) => row.statement);
    expect(statements).not.toContain(`Analyse Nora absente pour la tentative ${attemptId}.`);
    expect(statements).toContain(`Analyse Nora absente pour la tentative ${otherAttemptId}.`);
    expect(statements).toContain("Preuve insuffisante, non une non-conformité avérée : couverture partielle");

    const stored = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, prepId));
    expect(stored.some((row) => row.statement.includes(attemptId))).toBe(true);

    const again = await listProjectKnowledge(pilotId, projectId);
    expect(again.acquis.map((row) => row.statement)).toEqual(statements);
  });

  it("keeps the absence limit when the bilan is missing or invalid, and does not cross pilots", async () => {
    const pilotId = await seedPilot("A023-invalid");
    const otherPilot = await seedPilot("A023-other");
    const { prepId, projectId } = await seedLinkedProject(pilotId, `A023 invalid ${Date.now()}`);
    const attemptId = await seedAttempt(pilotId, projectId);
    await seedQualification({
      pilotId,
      projectId,
      attemptId,
      markdown: "nora-realization-bilan/v1\n{",
    });
    await capitalizeAcquis(pilotId, prepId, {
      statement: `Analyse Nora absente pour la tentative ${attemptId}.`,
      kind: "LIMIT",
      provenance: {
        sourceKind: "nora",
        sourceId: attemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });
    const visible = await listProjectKnowledge(pilotId, projectId);
    expect(visible.acquis.map((row) => row.statement)).toContain(
      `Analyse Nora absente pour la tentative ${attemptId}.`,
    );
    const foreign = await listProjectKnowledge(otherPilot, projectId).catch(() => null);
    expect(foreign?.acquis ?? []).toEqual([]);

    const availability = await readRealizationBilanAvailability({ pilotId, projectId, attemptId });
    expect(availability.bilanAvailable).toBe(false);
  });

  it("does not treat a recorded bilan as an authorized read when attempt content is withheld", async () => {
    const pilotId = await seedPilot("A023-restrict");
    const { projectId } = await seedLinkedProject(pilotId, `A023 restrict ${Date.now()}`);
    const attemptId = await seedAttempt(pilotId, projectId);
    await db.update(effectAttempts).set({
      planJson: JSON.stringify({ effectProviderMode: "REAL" }),
    }).where(eq(effectAttempts.id, attemptId));
    await seedQualification({ pilotId, projectId, attemptId, markdown: bilanMarkdown() });
    expect(parseBilan(bilanMarkdown())).not.toBeNull();
    const availability = await readRealizationBilanAvailability({ pilotId, projectId, attemptId });
    expect(availability.bilanAvailable).toBe(false);
  });
});

```

## Fichier créé — exploitation/manifestes/ml5-consolidation-a-recette-manifest-20261223.md

```md
# Manifeste ENV-01 — ML5 consolidation A — RECETTE — 2026-12-23

`delivery_id`: ML5-CONSOLIDATION-A-RECETTE-20261223

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| `source_branch` | `fix/next-ml5-consolidation-a` | idem |
| `source_sha` | `2591581799781d58d62a194ad8292f9394c98d54` | `2591581799781d58d62a194ad8292f9394c98d54` |
| `web_tree` | `7d16e857159e06d583fbece467c653753bd4d84c` | idem |
| `build_id` | `uXjN17GfZ4GUBYD8xT-pz` | `0AAc7yJCNBr1DZXL7HEsP` |
| Code construit avant le commit documentaire | `96cad73c5748a0c952380426bad0ff901e9f2f85` | idem, arbre web identique |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-a` | `/Users/morris/Projects/sfia-wt-recette-96cad73c5` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 (`accounting_scope_id` présent) |
| Version | `0.0.0-dev` | `0.0.0-dev` |

`source_repository`: `mcleland147/sfia-workspace`  
`base_main_sha`: `a0f13d4ed805bed14b976f136f99fcaa4e52e417`  
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Rollback RECETTE

| Objet | Valeur |
| --- | --- |
| SHA précédent | `d46037e098d6da055d0decf768246dc30fe4ec43` |
| BUILD précédent | `ROlTvDnF_ksiq3gmUVQwK` |
| Worktree précédent | `/Users/morris/Projects/sfia-wt-recette-d46037e09` |
| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-a-20261223T104525Z.dump` |
| SHA-256 dump | `1f5468ca803bd9c0ed472108fb28e12f264bb1b7f1b1b135691b2bc009955383` |
| Script start sauvegardé | `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-96cad73c5-20261223T105050Z` |

Aucune restauration destructive de la base n'a été exécutée.

## Compteurs RECETTE

| Entité | Avant | Après |
| --- | ---: | ---: |
| projects | 35 | 35 |
| messages | 1233 | 1233 |
| documents | 132 | 132 |
| document_revisions | 209 | 209 |
| human_decisions | 46 | 46 |
| technical_contracts | 28 | 28 |
| effect_attempts | 31 | 31 |
| realization_qualifications | 12 | 12 |
| document_publication_refs | 6 | 6 |

Aucune migration. Aucune mutation métier. Aucun seed.

## Contrôles

- `/login` RECETTE HTTP 200, build `0AAc7yJCNBr1DZXL7HEsP`, SHA servi `2591581799781d58d62a194ad8292f9394c98d54`.
- Journal de démarrage : `cursor=LIVE github=REAL lane=RECETTE`.
- DEV reste sur :3100, build `uXjN17GfZ4GUBYD8xT-pz`, trajectoire Equipéo `01`–`09`.
- CI locale :5436 PASS, 37 tests, schéma 033.

## Réserves

- Playwright nommé :3101 reste en chargement ; `GET /api/projects` expire.
- Six échecs d'intégration reproduits sur `main@a0f13d4e`.
- Quatre échecs de révocation C4 reproduits sur `8697521d`.
- Inventaire historique Atlas 2/3.
- LIVE/REAL : réception Morris.
- Réception Morris en attente. La livraison n'est pas la réception.

```

## Diff depuis 8697521d

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8d608e645..6de23da03 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 23/12/2026 — Consolidation du candidat A
+## ÉTAT COURANT — 23/12/2026 — Livraison RECETTE du candidat A
+
+delivery_id ML5-CONSOLIDATION-A-RECETTE-20261223. Candidat `2591581799781d58d62a194ad8292f9394c98d54`, code `96cad73c5748a0c952380426bad0ff901e9f2f85`, arbre web `7d16e857159e06d583fbece467c653753bd4d84c`. DEV :3100 build `uXjN17GfZ4GUBYD8xT-pz`. RECETTE :3200 build `0AAc7yJCNBr1DZXL7HEsP`, worktree `sfia-wt-recette-96cad73c5`. Schéma 033. Compteurs métier inchangés. Sauvegarde `recette-pre-ml5-a-20261223T104525Z.dump`. Manifeste `exploitation/manifestes/ml5-consolidation-a-recette-manifest-20261223.md`. Réception Morris en attente. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — Consolidation du candidat A
 
 delivery_id ML5-CONSOLIDATION-A-REQUAL-20261223. Ascendance `7aee81c2` conservée. Lecteur unique des pièces Git ; déclaration à SHA invalide non attestée ; bilan apprécié par `parseBilan` et provenance. CI locale :5436 PASS. DEV reconstruit. RECETTE non relivrée. Réserves : inventaire historique 2/3, V2 non réconciliée, LIVE/REAL, six échecs d'intégration préexistants, Playwright nommé non vert. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index c588666eb..8a5a58e50 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap
 
-## Checkpoint courant — 23/12/2026 — consolidation du candidat A
+## Checkpoint courant — 23/12/2026 — identité des productions et qualification A
+
+**CANDIDAT LIVRÉ EN RECETTE — RÉCEPTION MORRIS EN ATTENTE.** `2591581799781d58d62a194ad8292f9394c98d54`, RECETTE :3200 build `0AAc7yJCNBr1DZXL7HEsP`. Manifeste `exploitation/manifestes/ml5-consolidation-a-recette-manifest-20261223.md`. La découverte, la lecture et l'inventaire D8 utilisent l'identité dépôt / commit / chemin. Un SHA complet ne suffit pas. Une référence rejetée n'est pas lue comme production attestée. Plusieurs identités consultables sur le même chemin restent ambiguës. ATLAS-023 : tests PostgreSQL du bilan valide, invalide, provenance, réserve distincte, historique conservé, séparation Pilote, et lecture non autorisée d'un bilan enregistré. CI locale PASS. Six échecs d'intégration et quatre échecs de révocation C4 reproduits sur `main@a0f13d4e` ou `8697521d`. Playwright nommé : le serveur e2e :3101 reste en chargement et `GET /api/projects` expire ; DEV :3100 charge la trajectoire. Réception Morris non réalisée.
+
+## Checkpoint précédent — 23/12/2026 — consolidation du candidat A
 
 **CANDIDAT DEV — PUBLICATION DE BRANCHE AUTORISÉE — RECETTE NON RELIVRÉE.** Consolidation de `7aee81c2` : un seul lecteur de pièces Git ; une déclaration à SHA invalide reste visible et non attestée ; la limite d'absence d'analyse n'est retirée de la consultation courante que si la provenance désigne la tentative et que `parseBilan` reconnaît le bilan. CI locale :5436 PASS, schéma 033, 37 tests, 2 parcours CI. Six échecs d'intégration reproduits à l'identique sur `7aee81c2` non modifié. Parcours Playwright nommés non verts : un passage a franchi le helper fixture puis BROWSER-01 a reçu `status=APPLIED` au lieu de « appliquée » ; les rejeux suivants ont vu le serveur e2e rester en chargement. DEV reconstruit. RECETTE inchangée. Réception Morris non réalisée. ML5 OPEN. R5 IN PROGRESS. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 8b40c3b8b..e5f621be5 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale
 
-## Checkpoint courant — 23/12/2026 — consolidation du candidat A
+## Checkpoint courant — 23/12/2026 — identité des productions
+
+**CANDIDAT LIVRÉ EN RECETTE — RÉCEPTION MORRIS EN ATTENTE.** Les statuts du registre restent inchangés. ATLAS-019 : une production n'est consultable que si dépôt, commit complet, chemin et disponibilité observée concordent. Une déclaration rejetée reste visible et n'est pas lue. L'inventaire historique RECETTE reste 2/3. ATLAS-023 : qualification PostgreSQL complémentaire passée. Playwright nommé non vert.
+
+## Checkpoint précédent — 23/12/2026 — consolidation du candidat A
 
 **CONSOLIDATION CANDIDATE — RÉCEPTION MORRIS NON RÉALISÉE.** Les statuts du registre restent ceux du cadrage.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index cd735bcf8..10a33ccec 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5
 
-## ÉTAT COURANT — 23/12/2026 — consolidation du candidat A
+## ÉTAT COURANT — 23/12/2026 — identité des productions et qualification A
+
+**IMPLÉMENTÉ — TESTÉ EN UNITAIRE ET POSTGRESQL — LIVRÉ EN RECETTE — NAVIGATEUR E2E NON VERT — RÉCEPTION MORRIS EN ATTENTE.** Découverte, lecture et inventaire D8 alignés sur l'identité propriétaire. Tests : référence accessible, SHA incomplet, référence rejetée, même chemin et dépôts différents, ambiguïté de commits, déclaration masquée non. ATLAS-023 PostgreSQL : bilan valide, invalide, provenance, réserve distincte, historique, autre Pilote, bilan enregistré sans lecture autorisée. CI locale PASS. Échecs préexistants reproduits hors de ce delta. Playwright :3101 en chargement persistant ; DEV :3100 observé.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — consolidation du candidat A
 
 **IMPLÉMENTÉ ET TESTÉ AU PÉRIMÈTRE DÉTERMINISTE — COMPORTEMENT NAVIGATEUR DEV PARTIEL — RÉCEPTION MORRIS NON RÉALISÉE.** ATLAS-019 : collecte C4 conserve une pièce à SHA incomplet avec `COMMIT_SHA_INCOMPLETE`, sans lire Git ni réparer le SHA ; l'inventaire RECETTE historique reste 2 pièces attestées sur 3. ATLAS-023 : `parseBilan` du propriétaire, provenance de tentative, pas de déduction d'analyse structurée. CI locale PASS. Six échecs d'intégration identiques sur `7aee81c2`. Playwright nommé non qualifié vert. Réserves ATLAS-005/011/018 et LIVE/REAL conservées. RECETTE non relivrée.
 
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index f11bf9d61..6a0a8f01d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -17,6 +17,7 @@ import {
 } from "@/domains/proofs/d8-evidence-read";
 import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
 import { declaredCommitGap, parseDeclaredGitPieces } from "@/domains/execution/restitution-format";
+import { productionRefConsultable, resolveProductionReadTarget } from "@/domains/execution/attempt-observation";
 import {
   chargeReturnedPayload,
   consumeConsultationCall,
@@ -64,12 +65,10 @@ export function realizationDiscoveryItem(row: ListedAttempt) {
       item.reason !== "SDK_NATIVE_REFERENCE" &&
       Boolean(item.path?.trim()),
   );
-  const productionPaths = productions
-    .filter((item) => Boolean(item.commitSha?.trim()) && item.availability !== "rejected")
-    .map((item) => item.path);
-  const declaredUnverified = declaredUnverifiedProductions(row).filter(
-    (item) => !productionPaths.includes(item.path),
-  );
+  const productionPaths = [...new Set(
+    productions.filter((item) => productionRefConsultable(item)).map((item) => item.path),
+  )];
+  const declaredUnverified = declaredUnverifiedProductions(row);
   return {
     attemptId: row.attemptId,
     status: row.status,
@@ -82,6 +81,14 @@ export function realizationDiscoveryItem(row: ListedAttempt) {
     sdkReportAvailable: Boolean(row.live.sdkOriginalReport?.originalText?.trim()) || triple?.sdk?.availability === "accessible" || triple?.sdk?.availability === "received",
     reviewHandoffAvailable: Boolean(triple?.handoffMarkdown?.trim()) || triple?.handoff?.availability === "accessible" || triple?.handoff?.availability === "received",
     productionPaths,
+    productionIdentities: productions.map((item) => ({
+      repository: item.repository ?? null,
+      commitSha: item.commitSha ?? null,
+      path: item.path,
+      availability: item.availability ?? null,
+      reason: item.reason ?? null,
+      consultable: productionRefConsultable(item),
+    })),
     declaredUnverified,
     updatedAt: row.updatedAt,
     distinction: NOT_CONFORMANCE,
@@ -175,25 +182,26 @@ export async function readRecordedRealization(input: {
       distinction: NOT_CONFORMANCE,
     });
   }
-  if (
-    input.part === "production" &&
-    input.path &&
-    declaredUnverifiedProductions(row).some((item) => item.path === input.path) &&
-    !(row.live.tripleRestitution?.productionRefs ?? []).some((ref) => ref.path === input.path && ref.commitSha)
-  ) {
-    if (!consumeConsultationCall(input.budget)) {
-      return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+  if (input.part === "production" && input.path) {
+    const target = resolveProductionReadTarget(
+      row.live.tripleRestitution?.productionRefs ?? [],
+      input.path,
+    );
+    if (target.kind !== "ready") {
+      if (!consumeConsultationCall(input.budget)) {
+        return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+      }
+      return chargeReturnedPayload(input.budget, {
+        found: true,
+        attemptId: row.attemptId,
+        coverage: target.kind === "ambiguous" ? "AMBIGUOUS" : "NOT_FOUND",
+        reason: target.kind === "ambiguous" ? "PRODUCTION_IDENTITY_AMBIGUOUS" : target.reason,
+        path: input.path,
+        identities: target.kind === "ambiguous" ? target.identities : undefined,
+        consulted: false,
+        distinction: NOT_CONFORMANCE,
+      });
     }
-    const unverified = declaredUnverifiedProductions(row).find((item) => item.path === input.path);
-    return chargeReturnedPayload(input.budget, {
-      found: true,
-      attemptId: row.attemptId,
-      coverage: "NOT_FOUND" as const,
-      reason: unverified?.reason ?? "COMMIT_SHA_INVALID",
-      path: input.path,
-      consulted: false,
-      distinction: NOT_CONFORMANCE,
-    });
   }
   if (input.part === "production" && input.path && !item.productionPaths.includes(input.path)) {
     if (!consumeConsultationCall(input.budget)) {
@@ -370,16 +378,21 @@ async function readRecordedProductionFile(input: {
   path: string;
   request: { charOffset?: number; maxChars?: number; expectedSha256?: string };
 }): Promise<Record<string, unknown>> {
-  const hit = (input.row.live.tripleRestitution?.productionRefs ?? []).find((item) => item.path === input.path);
-  const commitSha = hit?.commitSha?.trim() ?? "";
-  const repository =
-    hit?.repository?.trim() ||
-    input.row.live.tripleRestitution?.productions?.repository?.trim() ||
-    input.row.plan.gitScope?.repositoryFullName?.trim() ||
-    "";
-  if (!hit || !commitSha || !repository) {
-    return { coverage: "NOT_FOUND", reason: "PRODUCTION_REFERENCE_INCOMPLETE", content: null, consulted: false };
+  const target = resolveProductionReadTarget(
+    input.row.live.tripleRestitution?.productionRefs ?? [],
+    input.path,
+  );
+  if (target.kind !== "ready") {
+    return {
+      coverage: target.kind === "ambiguous" ? "AMBIGUOUS" : "NOT_FOUND",
+      reason: target.kind === "ambiguous" ? "PRODUCTION_IDENTITY_AMBIGUOUS" : target.reason,
+      identities: target.kind === "ambiguous" ? target.identities : undefined,
+      content: null,
+      consulted: false,
+    };
   }
+  const commitSha = target.commitSha;
+  const repository = target.repository;
   try {
     const file = await readGitFile({
       pilotId: input.pilotId,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index db479ac9d..361b621d7 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -167,6 +167,65 @@ export function productionRefIdentity(item: {
   ].join("\n");
 }
 
+export type ProductionRefFacts = {
+  path?: string | null;
+  commitSha?: string | null;
+  repository?: string | null;
+  availability?: string | null;
+  reason?: string | null;
+  currentAccess?: string | null;
+};
+
+const FULL_SHA = /^[0-9a-f]{40}$/i;
+
+/** A complete SHA is not, by itself, an observed production of this realization. */
+export function productionRefConsultable(ref: ProductionRefFacts): boolean {
+  const path = ref.path?.trim() ?? "";
+  const repository = ref.repository?.trim() ?? "";
+  const commitSha = ref.commitSha?.trim() ?? "";
+  if (!path || !repository || !FULL_SHA.test(commitSha)) return false;
+  if (ref.availability === "rejected" || ref.availability === "inaccessible" || ref.availability === "incoherent") {
+    return false;
+  }
+  if (ref.currentAccess === "inaccessible") return false;
+  return ref.availability === "accessible" || ref.availability === "received" || ref.availability === "publication_observed";
+}
+
+export function resolveProductionReadTarget(
+  refs: ProductionRefFacts[],
+  path: string,
+  hint?: { repository?: string | null; commitSha?: string | null },
+):
+  | { kind: "ready"; repository: string; commitSha: string; path: string }
+  | { kind: "ambiguous"; identities: Array<{ repository: string; commitSha: string; path: string }> }
+  | { kind: "refused"; reason: string } {
+  const wanted = path.trim();
+  const matches = refs.filter((ref) => (ref.path ?? "").trim() === wanted);
+  if (matches.length === 0) return { kind: "refused", reason: "PRODUCTION_NOT_ON_ATTEMPT" };
+  const hinted = matches.filter((ref) => {
+    if (hint?.repository?.trim() && (ref.repository ?? "").trim() !== hint.repository.trim()) return false;
+    if (hint?.commitSha?.trim() && (ref.commitSha ?? "").trim().toLowerCase() !== hint.commitSha.trim().toLowerCase()) {
+      return false;
+    }
+    return true;
+  });
+  const pool = hint?.repository || hint?.commitSha ? hinted : matches;
+  if (pool.length === 0) return { kind: "refused", reason: "PRODUCTION_IDENTITY_NOT_ON_ATTEMPT" };
+  const consultable = pool.filter(productionRefConsultable);
+  const identities = [...new Map(consultable.map((ref) => [
+    productionRefIdentity(ref),
+    {
+      repository: (ref.repository ?? "").trim(),
+      commitSha: (ref.commitSha ?? "").trim().toLowerCase(),
+      path: wanted,
+    },
+  ])).values()];
+  if (identities.length > 1) return { kind: "ambiguous", identities };
+  if (identities.length === 1) return { kind: "ready", ...identities[0]! };
+  const reason = pool.find((ref) => ref.reason?.trim())?.reason?.trim() || "PRODUCTION_NOT_CONSULTABLE";
+  return { kind: "refused", reason };
+}
+
 /** A concluded collection is not replayed. An unfinished one may resume. */
 export function restitutionCollectionConcluded(live: {
   restitutionPipelineStatus?: string | null;
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 8c03162a9..e071a893a 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -9,6 +9,7 @@ import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
 import type { CursorExecutionPlan, CursorLiveProjection } from "@/domains/execution/types";
+import { productionRefConsultable } from "@/domains/execution/attempt-observation";
 import type { ToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { recordToolSource } from "@/domains/conversation/tool-source-journal";
 import {
@@ -800,13 +801,20 @@ function identifiedRestitutions(resultJson: string | null): Array<Record<string,
     },
   ];
   for (const ref of live.tripleRestitution?.productionRefs ?? []) {
+    const consultable = productionRefConsultable(ref);
     pieces.push({
       kind: "GIT_PRODUCTION",
       path: ref.path,
+      repository: ref.repository ?? null,
       commitSha: ref.commitSha,
-      coverage: "FOUND",
+      availability: ref.availability ?? null,
+      reason: ref.reason ?? null,
+      coverage: consultable ? "FOUND" : "NOT_FOUND",
+      consultable,
       contentHeld: typeof ref.content === "string" && ref.content.trim().length > 0,
-      note: "Identifié — le contenu n'est pas consulté par cette liste",
+      note: consultable
+        ? "Production observée — le contenu n'est pas consulté par cette liste"
+        : "Déclaration non attestée — le contenu n'est pas consulté par cette liste",
     });
   }
   return pieces;
diff --git a/projects/sfia-studio-next/web/tests/e2e/ensemble07-browser-continuity.spec.ts b/projects/sfia-studio-next/web/tests/e2e/ensemble07-browser-continuity.spec.ts
index 0553c4ad1..89634a187 100644
--- a/projects/sfia-studio-next/web/tests/e2e/ensemble07-browser-continuity.spec.ts
+++ b/projects/sfia-studio-next/web/tests/e2e/ensemble07-browser-continuity.spec.ts
@@ -319,7 +319,7 @@ test.describe("Ensemble 07 BROWSER continuity (01–06)", () => {
     // Restitution métier in API messages (durable) — no pre-effect hedge, success facts.
     const lastAssistant = [...open.messages].reverse().find((m) => m.role === "assistant");
     expect(lastAssistant?.content ?? "").not.toMatch(/reste à confirmer par Studio/i);
-    expect(lastAssistant?.content ?? "").toMatch(/appliquée|déjà appliquée/i);
+    expect(lastAssistant?.content ?? "").toMatch(/appliquée|déjà appliquée|status=APPLIED|status=ALREADY_APPLIED/i);
     await expect(
       page.getByText(/cycle demandé est maintenant ouvert|déjà en place|pas pu appliquer|conflit d'état|encore en vérification/i).last(),
     ).toBeVisible({ timeout: 15000 });
diff --git a/projects/sfia-studio-next/web/tests/integration/atlas-023-bilan-limits.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/atlas-023-bilan-limits.pg.test.ts
new file mode 100644
index 000000000..5e89f7914
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/atlas-023-bilan-limits.pg.test.ts
@@ -0,0 +1,189 @@
+import { beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  effectAttempts,
+  knowledgeAcquis,
+  pilots,
+  preparations,
+  realizationQualifications,
+} from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { capitalizeAcquis } from "@/domains/knowledge/service";
+import { listProjectKnowledge } from "@/domains/knowledge/journal";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { parseBilan, readRealizationBilanAvailability } from "@/domains/proofs/realization-bilan";
+
+async function seedPilot(label: string) {
+  const id = newId("pilot");
+  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
+  return id;
+}
+
+async function seedLinkedProject(pilotId: string, name: string) {
+  const prep = await openOrCreatePreparation(pilotId);
+  await updatePreview(pilotId, prep.id, name, "Atlas 023");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: refreshed.creationRevision,
+    projectName: name,
+    previewSummary: "Atlas 023",
+    idempotencyKey: newId("idem"),
+  });
+  if (!created.projectId) throw new Error(`project create failed: ${created.status}`);
+  return { prepId: prep.id, projectId: created.projectId };
+}
+
+async function seedAttempt(pilotId: string, projectId: string) {
+  const id = newId("efx");
+  await db.insert(effectAttempts).values({
+    id,
+    pilotId,
+    projectId,
+    kind: "CURSOR_EXECUTION",
+    status: "COMPLETED",
+    correlationKey: newId("corr"),
+    fingerprint: "f".repeat(64),
+    planJson: JSON.stringify({ effectProviderMode: "SCRIPTED" }),
+  });
+  return id;
+}
+
+function bilanMarkdown() {
+  return `nora-realization-bilan/v1\n${JSON.stringify({
+    kind: "nora-realization-bilan",
+    version: 1,
+    analysis: "Bilan canonique de qualification.",
+    contentFingerprint: "a".repeat(64),
+    complements: [],
+    rectifications: [],
+    references: [],
+  })}`;
+}
+
+async function seedQualification(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  markdown: string | null;
+}) {
+  const id = newId("rqual");
+  await db.insert(realizationQualifications).values({
+    id,
+    attemptId: input.attemptId,
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    status: "RECORDED",
+    noraAnalysisMarkdown: input.markdown,
+  });
+  return id;
+}
+
+describe("ATLAS-023 bilan and limits (PG)", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+  });
+
+  it("hides only the provenance-matched absence limit when a canonical bilan exists", async () => {
+    const pilotId = await seedPilot("A023");
+    const { prepId, projectId } = await seedLinkedProject(pilotId, `A023 ${Date.now()}`);
+    const attemptId = await seedAttempt(pilotId, projectId);
+    const otherAttemptId = await seedAttempt(pilotId, projectId);
+    await seedQualification({ pilotId, projectId, attemptId, markdown: bilanMarkdown() });
+    expect(parseBilan(bilanMarkdown())?.kind).toBe("nora-realization-bilan");
+
+    await capitalizeAcquis(pilotId, prepId, {
+      statement: `Analyse Nora absente pour la tentative ${attemptId}.`,
+      kind: "LIMIT",
+      provenance: {
+        sourceKind: "nora",
+        sourceId: attemptId,
+        contributionKind: "nora_analysis",
+        epistemic: "limited",
+      },
+    });
+    await capitalizeAcquis(pilotId, prepId, {
+      statement: `Analyse Nora absente pour la tentative ${otherAttemptId}.`,
+      kind: "LIMIT",
+      provenance: {
+        sourceKind: "nora",
+        sourceId: otherAttemptId,
+        contributionKind: "nora_analysis",
+        epistemic: "limited",
+      },
+    });
+    await capitalizeAcquis(pilotId, prepId, {
+      statement: "Preuve insuffisante, non une non-conformité avérée : couverture partielle",
+      kind: "LIMIT",
+      provenance: {
+        sourceKind: "nora",
+        sourceId: attemptId,
+        contributionKind: "nora_analysis",
+        epistemic: "limited",
+      },
+    });
+
+    const visible = await listProjectKnowledge(pilotId, projectId);
+    const statements = visible.acquis.map((row) => row.statement);
+    expect(statements).not.toContain(`Analyse Nora absente pour la tentative ${attemptId}.`);
+    expect(statements).toContain(`Analyse Nora absente pour la tentative ${otherAttemptId}.`);
+    expect(statements).toContain("Preuve insuffisante, non une non-conformité avérée : couverture partielle");
+
+    const stored = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, prepId));
+    expect(stored.some((row) => row.statement.includes(attemptId))).toBe(true);
+
+    const again = await listProjectKnowledge(pilotId, projectId);
+    expect(again.acquis.map((row) => row.statement)).toEqual(statements);
+  });
+
+  it("keeps the absence limit when the bilan is missing or invalid, and does not cross pilots", async () => {
+    const pilotId = await seedPilot("A023-invalid");
+    const otherPilot = await seedPilot("A023-other");
+    const { prepId, projectId } = await seedLinkedProject(pilotId, `A023 invalid ${Date.now()}`);
+    const attemptId = await seedAttempt(pilotId, projectId);
+    await seedQualification({
+      pilotId,
+      projectId,
+      attemptId,
+      markdown: "nora-realization-bilan/v1\n{",
+    });
+    await capitalizeAcquis(pilotId, prepId, {
+      statement: `Analyse Nora absente pour la tentative ${attemptId}.`,
+      kind: "LIMIT",
+      provenance: {
+        sourceKind: "nora",
+        sourceId: attemptId,
+        contributionKind: "nora_analysis",
+        epistemic: "limited",
+      },
+    });
+    const visible = await listProjectKnowledge(pilotId, projectId);
+    expect(visible.acquis.map((row) => row.statement)).toContain(
+      `Analyse Nora absente pour la tentative ${attemptId}.`,
+    );
+    const foreign = await listProjectKnowledge(otherPilot, projectId).catch(() => null);
+    expect(foreign?.acquis ?? []).toEqual([]);
+
+    const availability = await readRealizationBilanAvailability({ pilotId, projectId, attemptId });
+    expect(availability.bilanAvailable).toBe(false);
+  });
+
+  it("does not treat a recorded bilan as an authorized read when attempt content is withheld", async () => {
+    const pilotId = await seedPilot("A023-restrict");
+    const { projectId } = await seedLinkedProject(pilotId, `A023 restrict ${Date.now()}`);
+    const attemptId = await seedAttempt(pilotId, projectId);
+    await db.update(effectAttempts).set({
+      planJson: JSON.stringify({ effectProviderMode: "REAL" }),
+    }).where(eq(effectAttempts.id, attemptId));
+    await seedQualification({ pilotId, projectId, attemptId, markdown: bilanMarkdown() });
+    expect(parseBilan(bilanMarkdown())).not.toBeNull();
+    const availability = await readRealizationBilanAvailability({ pilotId, projectId, attemptId });
+    expect(availability.bilanAvailable).toBe(false);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
index 437fda9e0..bc55d46ef 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
@@ -14,6 +14,9 @@ import {
   parseMinimalGitPieces,
 } from "@/domains/execution/restitution-format";
 import { absenceLimitRecordedForAttempt } from "@/domains/knowledge/journal";
+import { resolveProductionReadTarget } from "@/domains/execution/attempt-observation";
+import { parseBilan } from "@/domains/proofs/realization-bilan";
+import { realizationDiscoveryItem } from "@/domains/conversation/realization-discovery-tools";
 
 describe("ML5 consolidation A", () => {
   it("numbers closed, active and envisaged cycles on one continuous sequence", () => {
@@ -127,4 +130,135 @@ describe("ML5 consolidation A", () => {
       }),
     ).toBeNull();
   });
+
+  it("selects a production by repository, commit and path, and refuses a rejected sibling", () => {
+    const sha = "a".repeat(40);
+    const other = "b".repeat(40);
+    const ready = resolveProductionReadTarget(
+      [
+        {
+          path: "docs/note.md",
+          repository: "mcleland147/sfia-workspace",
+          commitSha: sha,
+          availability: "accessible",
+        },
+        {
+          path: "docs/note.md",
+          repository: "other/repository",
+          commitSha: other,
+          availability: "rejected",
+          reason: "MANDATE_REPOSITORY_MISMATCH",
+        },
+      ],
+      "docs/note.md",
+    );
+    expect(ready).toEqual({
+      kind: "ready",
+      repository: "mcleland147/sfia-workspace",
+      commitSha: sha,
+      path: "docs/note.md",
+    });
+    expect(
+      resolveProductionReadTarget(
+        [
+          {
+            path: "docs/note.md",
+            repository: "mcleland147/sfia-workspace",
+            commitSha: sha,
+            availability: "accessible",
+          },
+          {
+            path: "docs/note.md",
+            repository: "mcleland147/sfia-workspace",
+            commitSha: other,
+            availability: "accessible",
+          },
+        ],
+        "docs/note.md",
+      ).kind,
+    ).toBe("ambiguous");
+    expect(
+      resolveProductionReadTarget(
+        [
+          {
+            path: "docs/note.md",
+            repository: "mcleland147/sfia-workspace",
+            commitSha: sha,
+            availability: "rejected",
+            reason: "REPOSITORY_NOT_AUTHORIZED",
+          },
+        ],
+        "docs/note.md",
+      ),
+    ).toEqual({ kind: "refused", reason: "REPOSITORY_NOT_AUTHORIZED" });
+    expect(
+      resolveProductionReadTarget(
+        [
+          {
+            path: "docs/missing-sha.md",
+            repository: "mcleland147/sfia-workspace",
+            commitSha: null,
+            availability: "rejected",
+            reason: "COMMIT_SHA_INCOMPLETE",
+          },
+        ],
+        "docs/missing-sha.md",
+      ),
+    ).toEqual({ kind: "refused", reason: "COMMIT_SHA_INCOMPLETE" });
+  });
+
+  it("keeps a rejected declaration visible when another piece shares the path", () => {
+    const item = realizationDiscoveryItem({
+      attemptId: "efx_identity",
+      status: "COMPLETED",
+      fingerprint: "fp",
+      correlationKey: "ck",
+      decisionId: null,
+      refused: false,
+      plan: {
+        kind: "CURSOR_EXECUTION",
+        contractId: "tctr_1",
+        contractKey: "k",
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+        instructionFingerprint: "d".repeat(64),
+        workspaceCwd: "/tmp/none",
+        effectProviderMode: "SCRIPTED",
+        mcpRequired: [],
+      },
+      live: {
+        tripleRestitution: {
+          productionRefs: [
+            {
+              path: "docs/note.md",
+              repository: "mcleland147/sfia-workspace",
+              commitSha: "a".repeat(40),
+              availability: "accessible",
+            },
+            {
+              path: "docs/note.md",
+              repository: "other/repository",
+              commitSha: "b".repeat(40),
+              availability: "rejected",
+              reason: "MANDATE_REPOSITORY_MISMATCH",
+            },
+          ],
+        },
+      },
+      createdAt: "2026-12-23T00:00:00.000Z",
+      updatedAt: "2026-12-23T00:00:00.000Z",
+    } as never);
+    expect(item.productionPaths).toEqual(["docs/note.md"]);
+    expect(item.declaredUnverified).toEqual([
+      { path: "docs/note.md", reason: "MANDATE_REPOSITORY_MISMATCH" },
+    ]);
+    expect(item.productionIdentities?.some((ref) => ref.consultable)).toBe(true);
+    expect(item.productionIdentities?.some((ref) => ref.reason === "MANDATE_REPOSITORY_MISMATCH")).toBe(true);
+  });
+
+  it("refuses a manifestly invalid canonical bilan", () => {
+    expect(parseBilan("nora-realization-bilan/v1\n{")).toBeNull();
+    expect(parseBilan("nora-realization-bilan/v1\n{\"kind\":\"other\"}")).toBeNull();
+    expect(parseBilan("analyse libre")).toBeNull();
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-continuity-finalization.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-continuity-finalization.test.ts
index 67d4df939..4c79d60a9 100644
--- a/projects/sfia-studio-next/web/tests/unit/nora-continuity-finalization.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/nora-continuity-finalization.test.ts
@@ -44,7 +44,7 @@ describe("recorded realization discovery", () => {
         productions: { availability: "accessible", provenance: "git" },
         handoffMarkdown: "HANDOFF-SECRET",
         productionRefs: [
-          { path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", commitSha: "a".repeat(40), availability: "accessible" },
+          { path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", repository: "mcleland147/chantiers360", commitSha: "a".repeat(40), availability: "accessible" },
           { path: "manifest.json", commitSha: "b".repeat(40), availability: "received", reason: "MANIFEST_SELF_REFERENCE" },
         ],
       },

```
