# Review Pack FULL — ML5 A — activité LIVE et délai initial

- Date : 2026-12-23 13:26 CET
- Mandat : t343u, GO Morris du 23 décembre 2026
- Cycle : SFIA v2.6 C08, qualification C09 intégrée
- Typologie : INC
- Profil : Critical
- Review : Full
- Handoff : required / publish-in-cycle
- Branche : `fix/next-ml5-consolidation-a`

## Git Truth Check avant

- HEAD : `35a97da8ae8b486dc479950dfd1b3c2648d57833`
- Arbre : `733027e5d7f7f4413608c902a18b42598d7e54ce`
- Arbre web : `7d16e857159e06d583fbece467c653753bd4d84c`
- main : `a0f13d4ed805bed14b976f136f99fcaa4e52e417`
- Handoff précédent : `5139e163bece316c89799203ad21914d175b1e89`, blob `be9b3399cb12250cfd161d708939cf5019fe75b2`
- Working tree : seulement `.tmp-sfia-review/` non suivi

## Git Truth Check après

- HEAD local et distant : `b353fa0bfc35922534a7f612a37e6545eefe0c6c`
- Arbre : `c6aed32f5e2ed6a7362244cf238bb6ad3de54c70`
- Arbre web : `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1`
- SHA de construction : `bcbd83a597e6567f026e9b8b3e3469ba9cf9e3ea`
- Aucun rebase, amend, force-push, PR ou merge

## Sources lues

Méthode SFIA v2.6, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, diagnostic ATLAS-021 du 18/12, code d'activité, traces RECETTE en lecture seule, handoff précédent.

## Sujet 1 — délai initial

Statut : **CAUSE PARTIALLY ESTABLISHED**.

Tour identifié, pas par proximité seule :
- conversation `conv_69fe437e-1820-4546-bb72-31e324109a8e`
- tour `tcmd_d3dfee57-f4e1-43a0-897b-4bcf99437a23`
- opération `op_f385cc57-ef3c-4760-8001-2dba1dd7f0d8`
- génération d'attachement `gen_8bb92802-6d20-4a8a-8250-aec896519e47`
- génération outillée `gen_5408b23b-a5d9-4234-8e3b-3e9b635bf967`
- requête `req_ea42f6a5-b50a-43a9-b485-a8a87458dade`
- travail `cgw_801a718f-3cec-4071-8814-1f774b1215ad`
- tentative fournisseur `att_a608615692fe0e5a`

| Phase | Début | Fin | Durée | Source | Nature |
| --- | --- | --- | --- | --- | --- |
| Acceptation du tour | 11:49:05.157Z | 11:49:05.167Z | 10 ms | DB + log `d3.turn.accepted` | utile |
| Identification client | 11:49:05.104Z | 11:49:05.939Z | 0,8 s | `d3.turn.identity_lookup` found true | le client a le tour |
| Préparation avant premier événement | 11:49:05.167Z | 11:49:28.888Z | 23,7 s | absence d'événement d'activité | découpage NON MESURÉ |
| Objectif provisoire | 11:49:28.888Z | — | — | événement 1, exclu de l'affichage détaillé | annoncé, non affiché comme étape |
| Qualification d'attachement sans outil | 11:49:28.910Z | 11:49:35.261Z | 6,4 s | policy `tools:""` puis usage `duration_ms=6287` | appel fournisseur |
| Premier outil engagé | 11:49:35.318Z | 11:49:38.545Z | 3,2 s | `provider_attempt` puis événement 3 | première étape détaillée |
| Fin du tour | 11:49:05.157Z | 11:50:48.442Z | 103,3 s | `d3.turn.completed` | correspond à 01:43 |

La première activité détaillée serveur est à +33,4 s. L'affichage navigateur des 33 s n'a pas été rejoué par Cursor. Le client avait déjà identifié le tour à +0,8 s : le dépassement ATLAS-021 de 4 s n'est pas reproduit sur ce tour.

Le code prépare messages, contrats, connaissances, documents, pilotage et publications avant l'annonce provisoire. Cette préparation est un travail utile de contexte. Sa durée interne n'est pas instrumentée. Aucune cause évitable locale n'est démontrée. Runtime inchangé. Traitement complémentaire proposé pour le macro-lot C si Morris veut découper ces 23,7 s.

## Sujet 2 — nomenclature

Les six lignes « Bilan Atlas » sont six lectures `read_realization_bilan` de la même tentative `efx_52ba341a-a4cc-489c-addf-d5e06eb467e5` : index, puis synthesis, analysis, gaps, impact, recommendation. Le titre affiché vient de `activityTitle` fourni par Nora, pas du titre de contrat. Le contrat propriétaire `tctr_2ec32c0a` a pour titre `Investigation de la chaîne d’autorité et des effets externes`.

Les lignes Rapport SDK, Handoff et Réalisation suivent le même mécanisme : `read_recorded_realization` ou `list_project_realizations`, titre Nora générique, source enregistrée sans titre métier.

Correction : le titre est lu chez `technical_contracts` après contrôle Pilote/projet. Un titre absent ou étranger reste absent. Le nom du projet n'est pas substitué. Les événements historiques ne sont pas réécrits. Une nouvelle consultation affichera par exemple `Consultation du bilan — Investigation de la chaîne d’autorité et des effets externes`, avec la section dans le détail.

| Activité | Identité | Ancien titre | Nouveau titre attendu | Couverture |
| --- | --- | --- | --- | --- |
| index bilan | efx_52ba… | Bilan Atlas | Consultation du bilan — titre du contrat | DISCOVERED |
| synthèse | même tentative | Bilan Atlas | même titre, détail synthèse | CONSULTED |
| rapport SDK | même tentative | Rapport SDK Atlas | Consultation — rapport SDK — titre | CONSULTED |
| Review Handoff | même tentative | Handoff Atlas | Consultation — Review Handoff — titre | CONSULTED |
| titre absent | contrat sans titre | nom de projet possible côté Nora | Consultation du bilan | honnête |
| refus | lecture restreinte | — | Consultation refusée, sans titre | DENIED |

## Qualification

- tsc CI : PASS
- activity-labels : 48 PASS, dont les nouveaux cas
- attempt-business-title.pg : 2 PASS
- atlas-023, activity-project-access, realization-bilan 25/25, bilan-read-scale : PASS
- `npm run ci:qualify` : PASS, 37/37, schéma 033, exit 0
- Playwright ATLAS-007 : NON VERT, `page.goto` :3101 n'atteint pas `load` en 120 s
- DEV : trajectoire Equipéo `01`–`09`, capture jointe au cycle. Ce n'est pas une capture LIVE des nouveaux libellés.
- Aucun appel Nora LIVE ni effet Git REAL déclenché par Cursor en RECETTE

## Runtime

- DEV :3100, build `8_ERFDrgwwH1iEPv25nfX`, SHA de construction `bcbd83a5`
- RECETTE :3200, SHA servi `b353fa0bfc35922534a7f612a37e6545eefe0c6c`, arbre web `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1`, build observé `ZqUIDNFFJICHVQeID1qpF`
- `cursor=LIVE github=REAL lane=RECETTE`
- Compteurs avant/après cutover : 35 projets, 1235 messages, 132 documents, 6 publications
- Sauvegarde `recette-pre-ml5-a-live-20261223T122008Z.dump`, SHA-256 `494543f56f12810c0e1b7791b8788798e1ecabc9c6c81fec4e623a6c24c59d4b`
- Un démarrage DEV a d'abord visé :3200 parce que `STUDIO_PORT=3200` restait dans le shell. Le processus RECETTE `Hpq9tQic` est resté en place. DEV a été relancé sur :3100 avant le cutover. Aucune contamination durable observée.

## Réserves

CAUSE PARTIALLY ESTABLISHED pour le délai. Playwright nommé non vert. Réception LIVE des libellés à Morris. Inventaire 2/3. ATLAS-005/011/018. ML5 OPEN. R5 IN PROGRESS. NO RELEASE. NOT ADOPTED.

## Verdict

READY FOR MORRIS FINAL RECETTE ACCEPTANCE — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

## Fichier créé — attempt-business-title.pg.test.ts

```ts
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, pilots, preparations, realizationInterventions, technicalContracts } from "@/db/schema";
import { newId } from "@/lib/ids";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { readAttemptBusinessTitle } from "@/domains/proofs/realization-bilan";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedLinkedProject(pilotId: string, name: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Titre métier");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Titre métier",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project create failed: ${created.status}`);
  return created.projectId;
}

describe("attempt business title (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("returns the owner contract title and hides a foreign attempt", async () => {
    const pilotId = await seedPilot("Title-owner");
    const otherPilot = await seedPilot("Title-other");
    const projectId = await seedLinkedProject(pilotId, `Projet ${Date.now()}`);
    const interventionId = newId("rint");
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "Intervention",
      objective: "Titre métier",
    });
    const contractId = newId("tctr");
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: newId("rctr"),
      version: 1,
      fingerprint: "a".repeat(64),
      status: "DRAFT",
      title: "Investigation de la chaîne d'autorité",
      instructionText: "Lire le contrat.",
    });
    const attemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("corr"),
      fingerprint: "b".repeat(64),
      planJson: JSON.stringify({ contractId }),
    });

    await expect(readAttemptBusinessTitle({ pilotId, projectId, attemptId })).resolves.toBe(
      "Investigation de la chaîne d'autorité",
    );
    await expect(readAttemptBusinessTitle({ pilotId: otherPilot, projectId, attemptId })).resolves.toBeNull();
  });

  it("does not substitute the project name when the contract title is blank", async () => {
    const pilotId = await seedPilot("Title-blank");
    const projectId = await seedLinkedProject(pilotId, `Atlas ${Date.now()}`);
    const interventionId = newId("rint");
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "Intervention",
      objective: "Titre vide",
    });
    const contractId = newId("tctr");
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: newId("rctr"),
      version: 1,
      fingerprint: "c".repeat(64),
      status: "DRAFT",
      title: "   ",
      instructionText: "Lire le contrat.",
    });
    const attemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("corr"),
      fingerprint: "d".repeat(64),
      planJson: JSON.stringify({ contractId }),
    });
    await expect(readAttemptBusinessTitle({ pilotId, projectId, attemptId })).resolves.toBeNull();
  });
});

```

## Fichier créé — manifeste

```md
# Manifeste ENV-01 — ML5 A activité LIVE — RECETTE — 2026-12-23

`delivery_id`: ML5-A-LIVE-ACTIVITY-RECETTE-20261223

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| `source_branch` | `fix/next-ml5-consolidation-a` | idem |
| SHA de construction | `bcbd83a597e6567f026e9b8b3e3469ba9cf9e3ea` | idem |
| `web_tree` de construction | `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1` | idem |
| `build_id` observé à cette construction | `8_ERFDrgwwH1iEPv25nfX` | `7UaFZNcIuMpl2N8X38VW0` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-a` | `/Users/morris/Projects/sfia-wt-recette-96cad73c5` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Version | `0.0.0-dev` | `0.0.0-dev` |

`source_repository`: `mcleland147/sfia-workspace`  
`base_main_sha`: `a0f13d4ed805bed14b976f136f99fcaa4e52e417`  
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Le SHA documentaire qui contient ce manifeste peut être servi ensuite. L'arbre web de ce commit documentaire doit rester `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1`. Le Review Handoff constate le SHA et le `build_id` réellement servis après ce rebuild. Un rebuild documentaire peut changer le `build_id` sans changer l'arbre web.

Le manifeste précédent `ml5-consolidation-a-recette-manifest-20261223.md` désignait `25915817` alors que le runtime servi était `35a97da8`. Cette livraison sépare le SHA de construction et le constat runtime.

## Rollback RECETTE

| Objet | Valeur |
| --- | --- |
| SHA précédent | `35a97da8ae8b486dc479950dfd1b3c2648d57833` |
| BUILD précédent | `Hpq9tQic4Xe1KMkHBOwAK` |
| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-a-live-20261223T122008Z.dump` |
| SHA-256 dump | `494543f56f12810c0e1b7791b8788798e1ecabc9c6c81fec4e623a6c24c59d4b` |
| Script start sauvegardé | `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-bcbd83a59-20261223T122414Z` |

Aucune restauration destructive de la base n'a été exécutée.

## Compteurs RECETTE

| Entité | Avant | Après |
| --- | ---: | ---: |
| projects | 35 | 35 |
| messages | 1235 | 1235 |
| documents | 132 | 132 |
| document_publication_refs | 6 | 6 |

Aucune migration. Aucune mutation métier. Aucun seed. Aucun appel Nora LIVE déclenché par Cursor.

## Contrôles

- `/login` RECETTE HTTP 200, build de construction `7UaFZNcIuMpl2N8X38VW0`, SHA `bcbd83a597e6567f026e9b8b3e3469ba9cf9e3ea`.
- Journal de démarrage : `cursor=LIVE github=REAL lane=RECETTE`.
- DEV :3100, build `8_ERFDrgwwH1iEPv25nfX`, trajectoire Equipéo `01`–`09`.
- CI locale :5436 PASS, 37 tests, schéma 033.

## Réserves

- Délai initial : CAUSE PARTIALLY ESTABLISHED. Les 23,7 s avant le premier événement d'activité ne sont pas découpées.
- Playwright nommé non vert.
- Réception LIVE des nouveaux libellés : Morris.
- Inventaire historique Atlas 2/3.
- Réception finale du macro-lot A en attente.

```

## Diff depuis 35a97da8

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 6de23da03..13f77d240 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 23/12/2026 — Livraison RECETTE du candidat A
+## ÉTAT COURANT — 23/12/2026 — Activité LIVE du macro-lot A
+
+delivery_id ML5-A-LIVE-ACTIVITY-RECETTE-20261223. SHA de construction `bcbd83a597e6567f026e9b8b3e3469ba9cf9e3ea`, arbre web `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1`. DEV build `8_ERFDrgwwH1iEPv25nfX`. RECETTE build de construction `7UaFZNcIuMpl2N8X38VW0`. Diagnostic du délai : CAUSE PARTIALLY ESTABLISHED. Manifeste `exploitation/manifestes/ml5-a-live-activity-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — Livraison RECETTE du candidat A
 
 delivery_id ML5-CONSOLIDATION-A-RECETTE-20261223. Candidat `2591581799781d58d62a194ad8292f9394c98d54`, code `96cad73c5748a0c952380426bad0ff901e9f2f85`, arbre web `7d16e857159e06d583fbece467c653753bd4d84c`. DEV :3100 build `uXjN17GfZ4GUBYD8xT-pz`. RECETTE :3200 build `0AAc7yJCNBr1DZXL7HEsP`, worktree `sfia-wt-recette-96cad73c5`. Schéma 033. Compteurs métier inchangés. Sauvegarde `recette-pre-ml5-a-20261223T104525Z.dump`. Manifeste `exploitation/manifestes/ml5-consolidation-a-recette-manifest-20261223.md`. Réception Morris en attente. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 8a5a58e50..71a534479 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap
 
-## Checkpoint courant — 23/12/2026 — identité des productions et qualification A
+## Checkpoint courant — 23/12/2026 — activité LIVE et délai initial
+
+**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Le tour Atlas `tcmd_d3dfee57` a été identifié par `op_f385cc57`. La première activité détaillée est enregistrée 33,4 s après l'acceptation. Le client a identifié le tour en 0,8 s. Les 23,7 s avant le premier événement d'activité restent non découpées. Aucune correction de latence. Les consultations de bilan, rapport SDK et Review Handoff prennent le titre du contrat propriétaire. CI locale PASS. Playwright nommé toujours non vert.
+
+## Checkpoint précédent — 23/12/2026 — identité des productions et qualification A
 
 **CANDIDAT LIVRÉ EN RECETTE — RÉCEPTION MORRIS EN ATTENTE.** `2591581799781d58d62a194ad8292f9394c98d54`, RECETTE :3200 build `0AAc7yJCNBr1DZXL7HEsP`. Manifeste `exploitation/manifestes/ml5-consolidation-a-recette-manifest-20261223.md`. La découverte, la lecture et l'inventaire D8 utilisent l'identité dépôt / commit / chemin. Un SHA complet ne suffit pas. Une référence rejetée n'est pas lue comme production attestée. Plusieurs identités consultables sur le même chemin restent ambiguës. ATLAS-023 : tests PostgreSQL du bilan valide, invalide, provenance, réserve distincte, historique conservé, séparation Pilote, et lecture non autorisée d'un bilan enregistré. CI locale PASS. Six échecs d'intégration et quatre échecs de révocation C4 reproduits sur `main@a0f13d4e` ou `8697521d`. Playwright nommé : le serveur e2e :3101 reste en chargement et `GET /api/projects` expire ; DEV :3100 charge la trajectoire. Réception Morris non réalisée.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index e5f621be5..73be8eb88 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale
 
-## Checkpoint courant — 23/12/2026 — identité des productions
+## Checkpoint courant — 23/12/2026 — activité LIVE
+
+**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Les statuts du registre restent inchangés. Morris a exercé ATLAS-006, 024, 022, 023, 007, 009 et 019 sans validation exhaustive. ATLAS-019 : trois livrables consultés au commit `928d4eed`, inventaire historique 2/3 conservé. Le délai de 33 s est partiellement établi. Les lignes d'activité prennent le titre du contrat, pas le nom du projet.
+
+## Checkpoint précédent — 23/12/2026 — identité des productions
 
 **CANDIDAT LIVRÉ EN RECETTE — RÉCEPTION MORRIS EN ATTENTE.** Les statuts du registre restent inchangés. ATLAS-019 : une production n'est consultable que si dépôt, commit complet, chemin et disponibilité observée concordent. Une déclaration rejetée reste visible et n'est pas lue. L'inventaire historique RECETTE reste 2/3. ATLAS-023 : qualification PostgreSQL complémentaire passée. Playwright nommé non vert.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 10a33ccec..e1b2b5bfc 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5
 
-## ÉTAT COURANT — 23/12/2026 — identité des productions et qualification A
+## ÉTAT COURANT — 23/12/2026 — activité LIVE et délai initial
+
+**DIAGNOSTIQUÉ — NOMENCLATURE CORRIGÉE — TESTÉ — RÉCEPTION FINALE MORRIS EN ATTENTE.** Tour `tcmd_d3dfee57`, opération `op_f385cc57`. Première activité détaillée à +33,4 s. Identification client à +0,8 s. Découpage des 23,7 s de préparation non mesuré. Titres de consultation issus du contrat propriétaire. Tests unitaires et PostgreSQL ciblés PASS. CI locale PASS. Playwright ATLAS-007 non vert.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — identité des productions et qualification A
 
 **IMPLÉMENTÉ — TESTÉ EN UNITAIRE ET POSTGRESQL — LIVRÉ EN RECETTE — NAVIGATEUR E2E NON VERT — RÉCEPTION MORRIS EN ATTENTE.** Découverte, lecture et inventaire D8 alignés sur l'identité propriétaire. Tests : référence accessible, SHA incomplet, référence rejetée, même chemin et dépôts différents, ambiguïté de commits, déclaration masquée non. ATLAS-023 PostgreSQL : bilan valide, invalide, provenance, réserve distincte, historique, autre Pilote, bilan enregistré sans lecture autorisée. CI locale PASS. Échecs préexistants reproduits hors de ce delta. Playwright :3101 en chargement persistant ; DEV :3100 observé.
 
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index e96606e7b..c230e0da9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -180,6 +180,19 @@ export function formatSourceActivitySummary(entry: ObservedSourceActivity): stri
     }
   } else if (kind === "HISTORY") {
     human = "Historique conversationnel consulté";
+  } else if (kind === "REPORT") {
+    const operation = trustedExecutedOperation(entry.executedOperation);
+    if (operation === "read_realization_bilan") {
+      human = title ? `Consultation du bilan — ${title}` : "Consultation du bilan";
+    } else if (operation === "read_recorded_realization") {
+      human = title ? `Consultation — ${title}` : "Consultation d'une réalisation";
+    } else if (operation === "list_project_realizations") {
+      human = title ? `Réalisation identifiée — ${title}` : "Réalisation identifiée";
+    } else {
+      human = title || "Consultation de source";
+    }
+    if (cov === "DENIED") human = title ? `Consultation refusée — ${title}` : "Consultation refusée";
+    if (cov === "PARTIAL" && title) human = `${human} — lecture partielle`;
   } else {
     human = title || "Consultation de source";
   }
@@ -1130,6 +1143,9 @@ const ACTION_BY_OPERATION: Record<string, string> = {
   compare_document_proposal: "Comparaison",
   list_project_git_sources: "Identification",
   list_project_contracts: "Identification",
+  list_project_realizations: "Identification",
+  read_realization_bilan: "Consultation du bilan",
+  read_recorded_realization: "Consultation",
   list_git_directory: "Identification",
   public_web_search: "Recherche",
   search_project_resources: "Recherche",
@@ -1139,6 +1155,7 @@ const ACTION_BY_OPERATION: Record<string, string> = {
 type SourceFact = {
   name: string | null;
   path: string | null;
+  ref: string | null;
   coverage: string;
   kind: string;
   operation: string | null;
@@ -1164,6 +1181,7 @@ function sourceFactFrom(event: ActivityLabelInput): SourceFact {
   return {
     name: title || basename,
     path,
+    ref: ref || null,
     coverage: (detailString(event.detail, "coverage") || event.status || "OBSERVED").toUpperCase(),
     kind: (kindFromDetail(event.detail) || "").toUpperCase(),
     operation: detailString(event.detail, "operation"),
@@ -1191,11 +1209,28 @@ function fitObject(value: string): string {
   return `${clean.slice(0, 87).trimEnd()}…`;
 }
 
+function bilanSectionLabel(ref: string): string | null {
+  const match = /^bilan:[^:]+:(synthesis|analysis|gaps|impact|recommendation|complements|rectifications)$/.exec(ref);
+  if (!match) return ref.startsWith("bilan:") ? "index" : null;
+  const labels: Record<string, string> = {
+    synthesis: "synthèse",
+    analysis: "analyse",
+    gaps: "écarts",
+    impact: "impact",
+    recommendation: "recommandation",
+    complements: "compléments",
+    rectifications: "rectifications",
+  };
+  return labels[match[1]!] ?? match[1]!;
+}
+
 function sourceDetailTitle(fact: SourceFact): string {
   const body = fact.path || fact.name || "Source";
   const kind =
     fact.kind === "GIT" ? "Git" : fact.kind === "WEB" ? "Web" : fact.kind === "D4" ? "Document" : null;
-  return kind ? `${kind} — ${body}` : body;
+  const section = fact.kind === "REPORT" ? bilanSectionLabel(fact.ref || "") : null;
+  const titled = kind ? `${kind} — ${body}` : body;
+  return section && fact.name ? `${fact.name} — ${section}` : titled;
 }
 
 function ambiguousSourceNames(facts: SourceFact[]): Set<string> {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index 7b7a227d6..e7f6465c4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -7,7 +7,7 @@ import { z } from "zod";
 import { tool } from "@openai/agents";
 import { defineObservedReadTool } from "./activity-purpose";
 import { createHash } from "node:crypto";
-import { readRealizationBilan, type BilanOrigin, type BilanWrite, type RealizationBilan } from "@/domains/proofs/realization-bilan";
+import { readAttemptBusinessTitle, readRealizationBilan, type BilanOrigin, type BilanWrite, type RealizationBilan } from "@/domains/proofs/realization-bilan";
 import { chargeReturnedPayload, consumeConsultationCall, settleTextConsultation, type ConsultationBudget } from "./consultation-budget";
 import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
 
@@ -122,9 +122,21 @@ export async function readRealizationBilanPage(input: {
           contentFingerprint: read.contentFingerprint,
         });
       }
+      const businessTitle = await readAttemptBusinessTitle({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        attemptId: input.attemptId,
+      });
       const section = input.section ?? "index";
       if (section === "index") {
-        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}`, coverage: "DISCOVERED", notes: "INDEX", executedOperation: "read_realization_bilan" });
+        recordToolSource(input.journal, {
+          kind: "REPORT",
+          ref: `bilan:${input.attemptId}`,
+          coverage: "DISCOVERED",
+          title: businessTitle ?? undefined,
+          notes: "INDEX",
+          executedOperation: "read_realization_bilan",
+        });
         return chargeReturnedPayload(input.budget, {
           found: true,
           section: "index",
@@ -146,7 +158,7 @@ export async function readRealizationBilanPage(input: {
       const text = sectionText(read.bilan, section);
       const fingerprint = createHash("sha256").update(text, "utf8").digest("hex");
       if (input.expectedSha256 && input.expectedSha256 !== fingerprint) {
-        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}:${section}`, coverage: "CONTRADICTORY", notes: "BILAN_CHANGED", executedOperation: "read_realization_bilan" });
+        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}:${section}`, coverage: "CONTRADICTORY", title: businessTitle ?? undefined, notes: "BILAN_CHANGED", executedOperation: "read_realization_bilan" });
         return chargeReturnedPayload(input.budget, {
           found: true,
           section,
@@ -179,6 +191,7 @@ export async function readRealizationBilanPage(input: {
           kind: "REPORT",
           ref: `bilan:${input.attemptId}:${section}`,
           coverage,
+          title: businessTitle ?? undefined,
           versionOrSha: fingerprint,
           ranges: typeof page.charOffset === "number" && typeof page.charsReturned === "number"
             ? [`c:${page.charOffset}-${page.charOffset + page.charsReturned}`]
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index 6a0a8f01d..a7e8b7d08 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -18,6 +18,7 @@ import {
 import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
 import { declaredCommitGap, parseDeclaredGitPieces } from "@/domains/execution/restitution-format";
 import { productionRefConsultable, resolveProductionReadTarget } from "@/domains/execution/attempt-observation";
+import { readAttemptBusinessTitle, readAttemptBusinessTitles } from "@/domains/proofs/realization-bilan";
 import {
   chargeReturnedPayload,
   consumeConsultationCall,
@@ -125,11 +126,17 @@ export async function listProjectRealizations(input: {
     items: slice.map(realizationDiscoveryItem),
   });
   if (charged.coverage !== "DENIED") {
+    const titles = await readAttemptBusinessTitles({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      attemptIds: slice.map((item) => item.attemptId),
+    });
     for (const item of slice) {
       recordToolSource(input.journal, {
         kind: "REPORT",
         ref: item.attemptId,
         coverage: "DISCOVERED",
+        title: titles.get(item.attemptId),
         versionOrSha: item.plan.contractFingerprint,
         notes: "tentative listée, résultat non lu",
         executedOperation: "list_project_realizations",
@@ -340,10 +347,26 @@ export async function readRecordedRealization(input: {
         : readingRecord.coverage === "NOT_FOUND"
           ? "DISCOVERED"
           : "DENIED";
+    const businessTitle = observed === "DENIED"
+      ? null
+      : await readAttemptBusinessTitle({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
+          attemptId: row.attemptId,
+        });
+    const partLabel =
+      input.part === "sdk"
+        ? "rapport SDK"
+        : input.part === "handoff"
+          ? "Review Handoff"
+          : input.path?.trim()
+            ? `production ${input.path.trim()}`
+            : "réalisation";
     recordToolSource(input.journal, {
       kind: "REPORT",
       ref: sourceRef,
       coverage: observed,
+      title: businessTitle ? `${partLabel} — ${businessTitle}` : undefined,
       versionOrSha: readingRecord.contentSha256 ?? item.contractFingerprint,
       ranges: typeof readingRecord.charOffset === "number" && typeof readingRecord.charsReturned === "number"
         ? [`c:${readingRecord.charOffset}-${readingRecord.charOffset + readingRecord.charsReturned}`]
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 8881bfa7d..e04e587c5 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -1683,3 +1683,77 @@ function mergeMarker(limitsJson: string): string[] {
   if (!limits.includes(BILAN_MARKER)) limits.push(BILAN_MARKER);
   return limits;
 }
+
+/**
+ * Owner title of the contract attached to one attempt.
+ * A missing, foreign or blank title stays absent. The project name is not a substitute.
+ */
+export async function readAttemptBusinessTitle(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<string | null> {
+  const titles = await readAttemptBusinessTitles({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptIds: [input.attemptId],
+  });
+  return titles.get(input.attemptId) ?? null;
+}
+
+export async function readAttemptBusinessTitles(input: {
+  pilotId: string;
+  projectId: string;
+  attemptIds: string[];
+}): Promise<Map<string, string>> {
+  const found = new Map<string, string>();
+  const ids = [...new Set(input.attemptIds.map((id) => id.trim()).filter(Boolean))];
+  if (ids.length === 0) return found;
+  const attempts = await db
+    .select({
+      id: effectAttempts.id,
+      planJson: effectAttempts.planJson,
+    })
+    .from(effectAttempts)
+    .where(
+      and(
+        eq(effectAttempts.pilotId, input.pilotId),
+        eq(effectAttempts.projectId, input.projectId),
+        inArray(effectAttempts.id, ids),
+      ),
+    );
+  const contractByAttempt = new Map<string, string>();
+  for (const attempt of attempts) {
+    try {
+      const plan = JSON.parse(attempt.planJson || "{}") as { contractId?: string };
+      if (plan.contractId?.trim()) contractByAttempt.set(attempt.id, plan.contractId.trim());
+    } catch {
+      /* an unreadable plan has no attested title */
+    }
+  }
+  const contractIds = [...new Set(contractByAttempt.values())];
+  if (contractIds.length === 0) return found;
+  const contracts = await db
+    .select({
+      id: technicalContracts.id,
+      title: technicalContracts.title,
+    })
+    .from(technicalContracts)
+    .where(
+      and(
+        eq(technicalContracts.pilotId, input.pilotId),
+        eq(technicalContracts.projectId, input.projectId),
+        inArray(technicalContracts.id, contractIds),
+      ),
+    );
+  const titleByContract = new Map(
+    contracts
+      .map((row) => [row.id, row.title.replace(/\s+/g, " ").trim()] as const)
+      .filter(([, title]) => title.length > 0),
+  );
+  for (const [attemptId, contractId] of contractByAttempt) {
+    const title = titleByContract.get(contractId);
+    if (title) found.set(attemptId, title);
+  }
+  return found;
+}
diff --git a/projects/sfia-studio-next/web/tests/integration/attempt-business-title.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/attempt-business-title.pg.test.ts
new file mode 100644
index 000000000..90f290d9a
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/attempt-business-title.pg.test.ts
@@ -0,0 +1,120 @@
+import { beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, pilots, preparations, realizationInterventions, technicalContracts } from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { readAttemptBusinessTitle } from "@/domains/proofs/realization-bilan";
+
+async function seedPilot(label: string) {
+  const id = newId("pilot");
+  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
+  return id;
+}
+
+async function seedLinkedProject(pilotId: string, name: string) {
+  const prep = await openOrCreatePreparation(pilotId);
+  await updatePreview(pilotId, prep.id, name, "Titre métier");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: refreshed.creationRevision,
+    projectName: name,
+    previewSummary: "Titre métier",
+    idempotencyKey: newId("idem"),
+  });
+  if (!created.projectId) throw new Error(`project create failed: ${created.status}`);
+  return created.projectId;
+}
+
+describe("attempt business title (PG)", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+  });
+
+  it("returns the owner contract title and hides a foreign attempt", async () => {
+    const pilotId = await seedPilot("Title-owner");
+    const otherPilot = await seedPilot("Title-other");
+    const projectId = await seedLinkedProject(pilotId, `Projet ${Date.now()}`);
+    const interventionId = newId("rint");
+    await db.insert(realizationInterventions).values({
+      id: interventionId,
+      projectId,
+      ownerPilotId: pilotId,
+      title: "Intervention",
+      objective: "Titre métier",
+    });
+    const contractId = newId("tctr");
+    await db.insert(technicalContracts).values({
+      id: contractId,
+      projectId,
+      pilotId,
+      interventionId,
+      contractKey: newId("rctr"),
+      version: 1,
+      fingerprint: "a".repeat(64),
+      status: "DRAFT",
+      title: "Investigation de la chaîne d'autorité",
+      instructionText: "Lire le contrat.",
+    });
+    const attemptId = newId("efx");
+    await db.insert(effectAttempts).values({
+      id: attemptId,
+      pilotId,
+      projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "COMPLETED",
+      correlationKey: newId("corr"),
+      fingerprint: "b".repeat(64),
+      planJson: JSON.stringify({ contractId }),
+    });
+
+    await expect(readAttemptBusinessTitle({ pilotId, projectId, attemptId })).resolves.toBe(
+      "Investigation de la chaîne d'autorité",
+    );
+    await expect(readAttemptBusinessTitle({ pilotId: otherPilot, projectId, attemptId })).resolves.toBeNull();
+  });
+
+  it("does not substitute the project name when the contract title is blank", async () => {
+    const pilotId = await seedPilot("Title-blank");
+    const projectId = await seedLinkedProject(pilotId, `Atlas ${Date.now()}`);
+    const interventionId = newId("rint");
+    await db.insert(realizationInterventions).values({
+      id: interventionId,
+      projectId,
+      ownerPilotId: pilotId,
+      title: "Intervention",
+      objective: "Titre vide",
+    });
+    const contractId = newId("tctr");
+    await db.insert(technicalContracts).values({
+      id: contractId,
+      projectId,
+      pilotId,
+      interventionId,
+      contractKey: newId("rctr"),
+      version: 1,
+      fingerprint: "c".repeat(64),
+      status: "DRAFT",
+      title: "   ",
+      instructionText: "Lire le contrat.",
+    });
+    const attemptId = newId("efx");
+    await db.insert(effectAttempts).values({
+      id: attemptId,
+      pilotId,
+      projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "COMPLETED",
+      correlationKey: newId("corr"),
+      fingerprint: "d".repeat(64),
+      planJson: JSON.stringify({ contractId }),
+    });
+    await expect(readAttemptBusinessTitle({ pilotId, projectId, attemptId })).resolves.toBeNull();
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 0b46eeac1..e83594d79 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -1288,4 +1288,86 @@ describe("contextual operation titles", () => {
     expect(html).toContain("Activité de cette réponse");
     expect(html).not.toContain("nora-msg-assistant");
   });
+
+  it("names a bilan consultation from the attested contract title and keeps the section", () => {
+    const title = "Investigation de la chaîne d'autorité";
+    expect(
+      formatSourceActivitySummary({
+        kind: "REPORT",
+        coverage: "CONSULTED",
+        title,
+        ref: "bilan:efx_1:synthesis",
+        executedOperation: "read_realization_bilan",
+      }),
+    ).toBe(`Consultation du bilan — ${title}`);
+    expect(
+      formatSourceActivitySummary({
+        kind: "REPORT",
+        coverage: "CONSULTED",
+        title: null,
+        executedOperation: "read_realization_bilan",
+      }),
+    ).toBe("Consultation du bilan");
+    const view = projectActivityPresentation({
+      active: false,
+      startedAt: "2026-12-23T11:49:05.157Z",
+      events: [
+        {
+          sequence: 1,
+          phase: "nora.operation.engaged",
+          status: "RUNNING",
+          summary: "Relire la synthèse",
+          detail: {
+            operation: "read_realization_bilan",
+            operationId: "op-bilan",
+            activityTitle: "Bilan projet",
+            activityPurpose: "Relire la synthèse",
+          },
+        },
+        {
+          sequence: 2,
+          phase: "nora.source.report",
+          status: "COMPLETED",
+          sourceRef: "bilan:efx_1:synthesis",
+          detail: {
+            operation: "read_realization_bilan",
+            operationId: "op-bilan",
+            kind: "REPORT",
+            coverage: "CONSULTED",
+            title,
+            ref: "bilan:efx_1:synthesis",
+          },
+        },
+      ],
+    });
+    expect(view.steps[0]?.title).toBe(`Consultation du bilan — ${title}`);
+    expect(view.steps[0]?.details[0]?.title).toBe(`${title} — synthèse`);
+  });
+
+  it("keeps SDK and Review Handoff consultations distinct", () => {
+    expect(
+      formatSourceActivitySummary({
+        kind: "REPORT",
+        coverage: "CONSULTED",
+        title: "rapport SDK — Contrat A",
+        executedOperation: "read_recorded_realization",
+      }),
+    ).toBe("Consultation — rapport SDK — Contrat A");
+    expect(
+      formatSourceActivitySummary({
+        kind: "REPORT",
+        coverage: "CONSULTED",
+        title: "Review Handoff — Contrat B",
+        executedOperation: "read_recorded_realization",
+      }),
+    ).toBe("Consultation — Review Handoff — Contrat B");
+    expect(
+      formatSourceActivitySummary({
+        kind: "REPORT",
+        coverage: "DENIED",
+        title: null,
+        executedOperation: "read_realization_bilan",
+      }),
+    ).toBe("Consultation refusée");
+  });
 });

```
