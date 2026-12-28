# Review Pack FULL — ML5 E1-C continuité cognitive et mémoire projet

Date : 2026-12-28 23:45 CET
Cycle : C08 Delivery / Critical / INC+EVOL
Macro-lot : ML5 / E1-C
Verdict candidat : READY FOR MORRIS RECETTE ACCEPTANCE — CANDIDATE PUBLISHED AND DELIVERED IN DEV AND RECETTE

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

## Identité Git

- Dépôt : mcleland147/sfia-workspace
- Worktree construction : /Users/morris/Projects/sfia-wt-next-ml5-e1-a
- Branche : fix/next-ml5-consolidation-e1-a
- HEAD initial du cycle : ecee8f245a40a2c0742dcea235520c8f3b4fa02c
- origin/main : dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
- merge-base : dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
- SHA de construction servi : e7f4c7308dd2a081b9c0c620c664f327770583ce
- HEAD documentaire final : ab35f6e333de824bcaa98dbf0b5f38bbc5ae4ece
- origin/fix/next-ml5-consolidation-e1-a : ab35f6e333de824bcaa98dbf0b5f38bbc5ae4ece
- Arbre web servi : 57254a767b86eaedd30e7dec1eee7794efd4def3
- Worktree propre hors .tmp-sfia-review/
- Handoff E1-B immuable : 6cf4a51c7ccec89cf6ca9410d5ca9f4f44148e17 blob 39f9b5df4d3f44f070aaaa354fd4cb638bb8bbc6

Fast-forward initial ab711211c → ecee8f245, documentaire uniquement. Aucun reset.

## Sources lues

Méthode SFIA v2.6, SEF, roadmap, ENV-01 blob 5d5fa3e50b10060bf9161bac5d22e6650819c477, versioning blob 8bc93e0fafac0f981c446e978a37f5f93d183875, décisions SEM / efficience / exclusivité / recette / restitutions, continuité cognitive, contrats Nora, as-built E1, PV recette-orion-et-sas-e1-20261228.md, handoff E1-B.

## Diagnostic causal

Voir `projects/sfia-studio-next/validation-qualite/e1-c-preuves-20261228.md`. Diagnostic RECETTE en lecture seule. Aucune donnée Morris modifiée. Dernier tour RECETTE toujours `tcmd_1b072b6f-02e9-4495-9360-dff189e620a7` à 21:56:57 UTC.

Causes démontrées :
1. ORION-001 : `PROVIDER_SCHEMA_OR_OUTPUT` / `structured_output_invalid_type` / `sdk_redacted:json_parse` après 2 outils. Ce n'est pas le `replyDraft invalid_type` historique. La réévaluation bornée n'a pas été ouverte parce que le travail repris `cgw_cfb2dfc1` était encore `SUFFICIENT`. Le message courant n'exposait pas son identifiant ; le premier segment d'un tour repris réduisait le fil récent.
2. ORION-013 SAS : ACQUIS/OPEN_POINT citaient l'intent id du SUBJECT co-proposé ; Studio ne résolvait cette forme que pour `parentSubjectId`.
3. ORION-013 Orion : identifiant parent cité incorrect par Nora (`…821f…` au lieu de `…8212…`). Cause distincte. Pas de correspondance approximative d'UUID.
4. ORION-010 : RECORD_DECISION refusé à 516 caractères, plafond 500, puis second plafond propriétaire et troncature silencieuse. Un LIVE DEV ultérieur a encore refusé un énoncé de 507 caractères avant l'alignement propriétaire à 2000.

Hypothèses non démontrées : le payload exact du json_parse ; la phrase UI exacte « périmètre confirmé ».

## Matrice ORION

| ID | E1-C |
| --- | --- |
| ORION-001 | Cause corrigée. LIVE DEV : `tcmd_666080cb` COMPLETE 50 s, gpt-6-luna appliqué, consultation du sujet, pas de recherche du message courant. Rejeu Travail `tcmd_26787f14` COMPLETE 37 s. |
| ORION-002 | Notice unique conservée. |
| ORION-003 | Pas de cascade. Parent Orion RECETTE non rejoué. LIVE a mis à jour le sujet courant du projet de test. |
| ORION-004 | Consolidation initiale conservée. Journal DEV du projet de test montre sujet, synthèse actualisée, acquis et points ouverts. |
| ORION-005 | Non régressé sur le principe. LIVE badges a d'abord demandé une confirmation de nom plus explicite, puis a créé le projet. |
| ORION-006 | Pending et cartes conservés. |
| ORION-007 | Durées terminales observées. |
| ORION-008 | Provenance message courant exposée. Reprise manuelle Morris RECETTE non rejouée. |
| ORION-009 | Effets mixtes toujours distingués. FACT_PROMOTION_REFUSED reste un refus de promotion, l'acquis est conservé. |
| ORION-010 | LIVE : décisions APPLIED sur deux projets de test. Un énoncé de 507 caractères a été refusé avant le correctif propriétaire, sans faux succès. Après correctif, Nora a enregistré des reformulations de 433 puis 452 caractères. La persistance LIVE d'un énoncé encore supérieur à 500 caractères n'a pas été observée, Nora ayant raccourci le message Pilote de 755 caractères. Admission déterministe >500 PROVEN. |
| ORION-011 | Texte intégral conservé. Points ouverts du Journal DEV affichés en entier. |
| ORION-012 | PDF harness DEV : 8 pages, navigation page 1 → 2 PASS. |
| ORION-013 | LIVE SAS : sujet, acquis et point ouvert APPLIED. |
| ORION-014 | Cartes compactes dès l'envoi, SAS et Travail. Un envoi Travail de pièce a demandé une clarification de rattachement (`ATTACHMENT_CLARIFY`, statut UNKNOWN) ; les cartes étaient néanmoins rendues. |
| ORION-015 | Consigne métier ; activité « Capitalisation exécutée ». Pas de filtre lexical. |
| ORION-016 | Consigne de ne pas inventer une confirmation de périmètre. Phrase persistée non retrouvée. |
| ORION-017 | Virgule présente dans l'événement durable REVISED RECETTE ; pas une troncature d'affichage. LIVE DEV a aussi produit un point ouvert temporairement terminé par une virgule, ensuite révisé. Texte manquant non inventé. |

## Simplification

1. Supprimé : texte optimiste des pièces ; réduction du fil au premier segment d'un tour ; héritage de SUFFICIENT d'un tour précédent.
2. Consolidé : résolution des références sujet dans le lot canonique déjà utilisé pour les parents.
3. Simplifié : un seul plafond D6 à 2000, sans troncature.
4. Préservé : Nora seule autorité cognitive, fences, idempotence, refus d'id inconnu, budgets 300000/64000, Luna-first.
5. Résiduel : json_parse fournisseur toujours possible ; une réévaluation bornée reste le filet. Pas de fuzzy match d'UUID.
6. Nouveau mécanisme : aucun moteur, routeur ou retry indépendant.

## Tests

Requalification indépendante du 28/12 23:42–23:44 CET, après le commit D6 `e7f4c7308` :

- DETERMINISTIC PROVEN : CI 66/66, navigateur 13/13, activité 48/48, tsc PASS, tests ciblés E1-C PASS.
- test:unit : 16 échecs / 2254 succès. Fichiers : intent-conduction, ml2-derived-lifecycle-upsert, ml2-journal-hybrid-pg, ml4c-s01-s03-guards, ml5-a6-finops-read-attribution, ml5-c24-d8-safety, native-nora-integrated-limit, native-nora-integrated-long, native-nora-nominal-long, nora-e2e-fixture (4), provider-simulated-level-b, semantic-qualification, visual-reference-access. Identiques à la baseline historique hors CI. Aucun nouvel échec inexpliqué.
- REAL BOUNDARY PROVEN : LIVE DEV isolé gpt-6-luna.
- END-TO-END REAL PROVEN : parcours SAS documents, création, retour arrière, décision, Journal, sur projets de test.
- PDF harness : PASS.

## LIVE

Projets Morris RECETTE non rejoués. Projets DEV isolés uniquement.

- SAS documents `prep_caddfdf2-33dc-4883-b855-03a17c8ace7e` : SUBJECT, deux ACQUIS et OPEN_POINT APPLIED.
- Premier create-project du script LIVE : HTTP 400 INVALID_REQUEST, puis création réussie après confirmation explicite du nom. Projets `proj_7135453d-92b4-43fe-bdb4-ba276ba399ce` et `proj_a5fe6b83-11af-4b54-9ce4-b7e3a8fdcf6d`.
- Tour retour arrière SAS `tcmd_666080cb-2254-4983-a002-3ce44c472fac` : COMPLETE 50 s. RECORD_DECISION non exécuté, honnêtement, faute de projet.
- Travail badges `tcmd_127cb058` : décision `dec_ce2d6d4b` APPLIED, 227 caractères.
- Travail postes `tcmd_5a09e16d` : RECORD_DECISION REJECTED, énoncé 507 caractères, avant alignement propriétaire.
- Travail postes `tcmd_26787f14` : décision `dec_641bef0e` APPLIED, 433 caractères, après correctif propriétaire.
- Requalification 23:43 CET `tcmd_3799378e` : message Pilote 755 caractères, COMPLETE 43 s, gpt-6-luna, consultation du sujet, pas de recherche historique, décision `dec_289a86d1` APPLIED. Énoncé persisté 452 caractères après reformulation Nora. Provenance `USER_MESSAGE` / `msg_1a7baaa4`.
- Journal DEV : deux décisions APPLICABLE de processus de retour arrière, énoncés proches mais distincts. Absence de duplication en reconfirmation : NOT PROVEN.
- Cartes SAS et Travail avant / pendant / après envoi : pas de texte entre crochets.

Une exécution LIVE favorable prouve le parcours exercé, pas l'impossibilité d'une erreur fournisseur.

## Livraison

DEV :3100 build efx1szJfIWOeVPvI0a6S2, SHA servi e7f4c7308, cwd worktree construction, HTTP login 200.
RECETTE :3200 build aFXF9n_5AGH83Jmim4utp, worktree sfia-wt-recette-e7f4c7308, HTTP login 200.
Sauvegarde recette-pre-ml5-e1c-20261228T223511Z.dump SHA-256 a00533ab9a883efc751f1bf2a81b1595919d8c76ed7dc4330d4f3b8e76657a76.
Compteurs RECETTE revérifiés après cutover : 38/209/7/1313.
Smoke login 200. Cookies same-host : réserve portée.

## Captures

- .tmp-sfia-review/e1c-live/sas-before-send.png
- .tmp-sfia-review/e1c-live/sas-during-send.png
- .tmp-sfia-review/e1c-live/sas-after-reply.png
- .tmp-sfia-review/e1c-live/travail-before-send.png
- .tmp-sfia-review/e1c-live/travail-during-send.png
- .tmp-sfia-review/e1c-live/travail-after-reply.png

Pendant l'envoi, les cartes affichent nom, type et « envoi en cours », sans croix. Après réponse SAS, « Exploitable ». Après réponse Travail du test de pièce, Nora a demandé une clarification de rattachement ; la carte compacte restait visible.

## Risques et réserves

- json_parse fournisseur non éliminé ; la réévaluation bornée est le filet.
- ORION-003 parent Orion RECETTE non rejoué.
- Persistance LIVE d'un énoncé D6 encore >500 caractères non observée ; admission déterministe PROVEN.
- Reconfirmation LIVE a créé une seconde décision APPLICABLE proche de la première.
- Confirmation naturelle du nom parfois redemandée.
- Tour Travail de pièce de test : clarification de rattachement, statut UNKNOWN.
- 16 unitaires historiques.
- Cookies same-host.
- Restore isolé : 3 GRANT de rôles absents, données restaurées.

## Décisions Morris attendues

Recette E1-C sur RECETTE. Pas d'acceptation déduite. Pas de merge, release, E2.

## Diff stat

```
 .../e1-continuite-cognitive-as-built.md            |  9 +++
 ...lification-semantique-mobilisation-gouvernee.md |  2 +
 .../construction/delivery-history.md               |  6 +-
 .../ml5-e1c-delivery-manifest-20261228.md          | 25 ++++++
 projects/sfia-studio-next/governance/roadmap.md    |  6 +-
 .../validation-qualite/e1-c-preuves-20261228.md    | 59 ++++++++++++++
 .../src/app/preparations/[preparationId]/page.tsx  | 39 +++++-----
 .../web/src/app/projects/[projectId]/page.tsx      | 24 +++---
 .../web/src/components/figma/NoraConversation.tsx  |  4 +-
 .../components/figma/PreparationConversation.tsx   |  4 +-
 .../src/components/figma/imported-source-client.ts | 42 ++++++++++
 .../src/domains/conversation/activity-labels.ts    |  2 +-
 .../domains/conversation/cognitive-conductor.ts    |  7 ++
 .../web/src/domains/conversation/nora-adapter.ts   |  7 +-
 .../conversation/run-nora-cognitive-turn.ts        |  1 +
 .../conversation/segment-context-efficiency.ts     |  9 ++-
 .../domains/conversation/semantic-qualification.ts |  4 +
 .../web/src/domains/conversation/service.ts        |  9 ++-
 .../web/src/domains/knowledge/service.ts           | 15 +++-
 .../domains/knowledge/subject-proposal-batch.ts    | 20 +++++
 .../src/domains/pilotage/conversation-authority.ts | 11 ++-
 .../web/src/domains/pilotage/service.ts            | 11 ++-
 .../web/tests/unit/e1-c-continuity.test.ts         | 58 ++++++++++++++
 .../unit/human-decision-formalization.test.ts      | 11 ++-
 .../unit/knowledge-parent-subject-proposal.test.ts | 23 ++++++
 .../tests/unit/ml5-a4-context-efficiency.test.ts   | 11 +++
 .../web/tests/unit/orion-e1-corrective.test.ts     | 89 ++++++++++++++++++++++
 27 files changed, 460 insertions(+), 48 deletions(-)

```

## Fichiers créés

### projects/sfia-studio-next/web/tests/unit/e1-c-continuity.test.ts

```
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  importedSourceThreadHref,
  pendingThreadImportedSources,
} from "@/components/figma/imported-source-client";

const root = process.cwd();

function readSrc(rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

describe("E1-C current message and pending attachments", () => {
  it("exposes the canonical current Pilot message id in the cognitive context", () => {
    const src = readSrc("src/domains/conversation/service.ts");
    expect(src).toMatch(/Message courant du Pilote/);
    expect(src).toMatch(/reserved\.userMessageId/);
    expect(src).toMatch(/Une recherche historique n'est pas nécessaire pour le retrouver/);
  });

  it("does not append attachment prose to the optimistic Pilot message", () => {
    const sas = readSrc("src/app/preparations/[preparationId]/page.tsx");
    const travail = readSrc("src/app/projects/[projectId]/page.tsx");
    expect(sas).not.toMatch(/Pièces rattachées à ce message/);
    expect(travail).not.toMatch(/Pièces rattachées à ce message/);
    expect(sas).toMatch(/pendingThreadImportedSources/);
    expect(travail).toMatch(/pendingThreadImportedSources/);
  });

  it("builds compact pending chips and opens a document only when the source id exists", () => {
    const chips = pendingThreadImportedSources({
      uploads: [{ uploadId: "upl_1", filename: "perimetre.txt", family: "TEXT" }],
      references: [{ sourceId: "src_abc", filename: "contraintes.txt", family: "TEXT" }],
    });
    expect(chips).toEqual([
      {
        sourceId: "pending:upl_1",
        filename: "perimetre.txt",
        family: "TEXT",
        status: "PENDING",
        userStatusLabel: "envoi en cours",
      },
      {
        sourceId: "src_abc",
        filename: "contraintes.txt",
        family: "TEXT",
        status: "REFERENCED",
        userStatusLabel: "référence conservée",
      },
    ]);
    expect(importedSourceThreadHref("pending:upl_1", "sas")).toBeUndefined();
    expect(importedSourceThreadHref("src_abc", "travail")).toBe(
      "?surface=document&importedSource=src_abc",
    );
  });
});

```
### projects/sfia-studio-next/validation-qualite/e1-c-preuves-20261228.md

```
# SFIA Studio Next — Preuves techniques E1-C

Date : 28/12/2026. Candidat `e7f4c7308dd2a081b9c0c620c664f327770583ce`. Arbre web `57254a767b86eaedd30e7dec1eee7794efd4def3`.

E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Diagnostic RECETTE en lecture seule

Projet Orion `proj_ac4359ae-560c-41b1-9937-f17efd6bfdc4`. Projet Renouvellement `proj_606a4b48-c6f4-4f95-beb8-ed79597da008`, préparation `prep_d7b08c17-85ae-44ed-9130-c95261f30e27`. Aucune donnée Morris n'a été modifiée.

### ORION-001 — tour retour arrière du nouveau projet

- Tour `tcmd_1b072b6f-02e9-4495-9360-dff189e620a7`, 21:56:25–21:56:57 UTC, statut UNKNOWN / INTERRUPTED.
- Message courant `msg_1a26f8d5-d8e5-4ac8-b094-b74d3c24390d` persisté COMPLETE. Réponse assistant vide.
- Activité : consultation du sujet à 21:56:32, puis `search_conversation_history` à 21:56:37 avec le motif « Retrouver la référence exacte du message… », puis interruption.
- OBS : `PROVIDER_SCHEMA_OR_OUTPUT` / `structured_output_invalid_type` / `sdk_redacted:json_parse`, 2 outils, modèle appliqué non attesté. Ce n'est pas le `replyDraft invalid_type` historique.
- Checkpoint CLAIM rev 14 : le travail `cgw_cfb2dfc1` était déjà `SUFFICIENT` avec l'intention du tour critères. Après l'échec, rev 21–22 restent `SUFFICIENT`. Une seule génération. La réévaluation bornée n'a pas été ouverte.
- Cause démontrée de l'absence de reprise : `continueAfterTechnicalBoundary` arrête dès que la suffisance héritée du tour précédent est `SUFFICIENT`.
- Cause démontrée de la recherche inutile : le message courant était exclu du fil récent, son identifiant n'était pas exposé, et la continuation ne conservait que les deux derniers extraits de contexte.

### ORION-013 — capitalisation SAS

Tour `tcmd_5ec45f0b-3132-4773-807a-6f3504f93428` : SUBJECT `memo-renouvellement-postes` APPLIED. Deux ACQUIS et un OPEN_POINT FAILED `SUBJECT_FOREIGN_OR_UNKNOWN` parce que `subjectId` valait l'intent id du SUBJECT co-proposé. Studio ne résolvait cette forme que pour `parentSubjectId`.

### ORION-003 / ORION-013 Orion

Reprise `tcmd_57196483-be48-4e34-bb6d-5bbbe7f8ddc2` : acquis et sujet Déploiement APPLIED. Mise à jour du parent FAILED `SUBJECT_FOREIGN_OR_UNKNOWN`. Nora a cité `subj_e948d904-b295-4a35-821f-00a6d8ee0b3f` ; l'identifiant réel est `subj_e948d904-b295-4a35-8212-4576f2660c3f`. Cause distincte du SAS. Pas de correspondance approximative d'identifiant.

### ORION-010

La reprise Orion a émis `RECORD_DECISION`. Refus `RECORD_DECISION_STATEMENT_UNBOUNDED` : l'énoncé faisait 516 caractères, plafond 500. Ce n'était pas un refus pour absence de fait externe. Un second plafond propriétaire et deux troncatures silencieuses à 500 existaient encore.

### ORION-017

Le point ouvert créé à 21:42 a ensuite été révisé. L'événement REVISED de 21:51 conserve un énoncé terminé par une virgule : « … Le responsable support devra valider le résultat, ». L'énoncé durable actuel est complet. Aucune troncature d'affichage n'est démontrée. Le texte manquant n'a pas été reconstruit.

### ORION-016

Le tour de confirmation du nom a répondu « nom de travail confirmé ». Le champ périmètre restait `NEEDS_CONFIRMATION`. La phrase exacte « périmètre confirmé » n'a pas été retrouvée dans les messages persistés. Consigne ajoutée : ne pas affirmer une confirmation de périmètre non observée.

## LIVE DEV isolé

Build DEV après correctif propriétaire D6 : `efx1szJfIWOeVPvI0a6S2`.

- SAS documents `prep_caddfdf2-33dc-4883-b855-03a17c8ace7e` : SUBJECT, deux ACQUIS et OPEN_POINT APPLIED.
- Tour retour arrière `tcmd_666080cb-2254-4983-a002-3ce44c472fac` : COMPLETE en 50 s, gpt-6-luna appliqué, consultation du sujet, pas de recherche du message courant, capitalisation APPLIED.
- Projet A `proj_7135453d-92b4-43fe-bdb4-ba276ba399ce` : décision `dec_641bef0e-6e28-4839-86ce-8dcb3b64d624` APPLIED.
- Projet B `proj_a5fe6b83-11af-4b54-9ce4-b7e3a8fdcf6d` : décision `dec_ce2d6d4b-4316-4342-8bf7-53ae338fad98` APPLIED, formulation distincte.
- Cartes SAS et Travail avant / pendant / après envoi : pas de texte entre crochets. Captures sous `.tmp-sfia-review/e1c-live/`.
- PDF harness DEV : PASS.

Une exécution LIVE favorable prouve le parcours exercé, pas l'impossibilité d'une erreur fournisseur.

## Déterministe

- CI 66/66, navigateur 13/13.
- Activité 48/48.
- TypeScript CI PASS.
- `test:unit` : 16 échecs historiques, 2254 succès après le premier lot ; aucun nouvel échec inexpliqué. Les 16 fichiers en échec sont ceux de la baseline E1-B.

```
### projects/sfia-studio-next/exploitation/manifestes/ml5-e1c-delivery-manifest-20261228.md

```
# Manifeste ENV-01 — ML5 E1-C — 2026-12-28

`delivery_id`: ML5-E1C-20261228

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `e7f4c7308dd2a081b9c0c620c664f327770583ce` | idem |
| `web_tree` | `57254a767b86eaedd30e7dec1eee7794efd4def3` | idem |
| `build_id` | `efx1szJfIWOeVPvI0a6S2` | `aFXF9n_5AGH83Jmim4utp` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e1-a` | `/Users/morris/Projects/sfia-wt-recette-e7f4c7308` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e1c-20261228T223511Z.dump`
SHA-256 : `a00533ab9a883efc751f1bf2a81b1595919d8c76ed7dc4330d4f3b8e76657a76`
Restore isolé `postgres:16` : compteurs 38/209/7/1313. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-092e9e87d`, SHA `ab711211c84835ced0f6e3cd4f7eaa0dafb8f524`, build `1janoHxvRInEbxu7KbH16`.
Compteurs avant/après cutover : 38 projets / 209 préparations / 7 sources / 1313 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E1 NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```


## Diff utile

```
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index 4f3358ab6..817d25b9d 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,6 +3,15 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.

+## Stabilisation E1-C (28/12/2026)
+
+- Un nouveau tour Pilote qui reprend un travail déjà `SUFFICIENT` réévalue l'objectif courant. La suffisance du tour précédent ne place plus ce tour en restitution seule et n'arrête plus la réévaluation bornée après une frontière technique.
+- Le premier segment d'un tour conservé garde le fil récent, y compris les identifiants de messages. Le message courant expose son identifiant canonique. Nora n'a pas à le rechercher dans l'historique. Une recherche historique reste possible pour un message antérieur.
+- Un acquis ou un point ouvert peut citer l'intent id ou le titre exact d'un SUBJECT co-proposé. Studio résout cette référence vers le sujet créé dans le même lot. Un identifiant inconnu reste refusé.
+- Une décision Pilote précise n'est plus refusée au seul motif qu'elle dépasse 500 caractères. Le plafond d'admission et le contrôle propriétaire sont alignés sur 2 000 caractères, sans troncature silencieuse.
+- Dès l'envoi, SAS et Travail affichent les cartes compactes de pièces. Le corps du message Pilote ne reçoit plus de texte technique entre crochets. L'ouverture n'est proposée que lorsque l'identifiant durable `src_*` existe.
+- La restitution d'activité de capitalisation n'expose plus « D4 ». Les consignes demandent un langage métier, sans filtre lexical de réécriture des réponses.
+
 ## Stabilisation E1-B (28/12/2026)

 - `replyDraft` reste la restitution Pilote. Une forme déjà admise (`markdown` / `text` / `content`) est rétablie avant la validation LIVE. Une valeur réellement invalide reste inadmissible. Le SDK, l'adaptateur et le conducteur conservent leurs rôles : validation, récupération bornée, puis au plus une réévaluation.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 8ba5ccf2e..aaed68ff4 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 28/12/2026, E1-C.** `parameters.subjectId` d'un ACQUIS, d'un OPEN_POINT ou d'une révision SUBJECT peut être un `subj_*` existant, l'intent id d'un SUBJECT co-proposé dans la même qualification, ou le titre exact de ce sujet. Studio résout ces références. Un identifiant inconnu reste refusé. Le message courant du Pilote est exposé avec son identifiant canonique. Une décision `RECORD_DECISION` précise n'est pas refusée au seul motif qu'elle dépasse 500 caractères ; le plafond est 2 000, sans troncature.
+
 > **Suivi as-built — 06/12/2026, admission durable D7.** L'opération typée est conservée sur la commande, à part de la qualification conversationnelle. Une qualification UNAVAILABLE n'est pas réécrite. La version n'est écrite que si cette admission et la propriété du tour tiennent dans la même transaction.

 > **Suivi as-built — 06/12/2026, préparation D7.** Pour cette seule responsabilité, l'admission est l'appel `submit_cursor_contract_production`, pas une seconde intention dans l'enveloppe finale. Une enveloppe incomplète peut coexister avec un contrat enregistré. Une intention seule n'enregistre rien. L'identifiant de capacité reste au catalogue et dans les lectures historiques. Les autres capacités de ce contrat ne sont pas réécrites. L'oracle de conception est `contrat-technique-production-contractuelle-native.md`, inchangé.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3fbcb23c7..6bef2a1e0 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — stabilisation E1-B du candidat Orion
+## ÉTAT COURANT — 28/12/2026 — stabilisation E1-C continuité cognitive et mémoire projet
+
+MACRO-LOT E1 NOT ACCEPTED. Candidat E1-C `e7f4c7308dd2a081b9c0c620c664f327770583ce`, arbre web `57254a767b86eaedd30e7dec1eee7794efd4def3`. DEV `http://127.0.0.1:3100` build `efx1szJfIWOeVPvI0a6S2`. RECETTE `http://127.0.0.1:3200` build `aFXF9n_5AGH83Jmim4utp`, worktree `sfia-wt-recette-e7f4c7308`. Schéma 035. Compteurs RECETTE 38/209/7/1313 conservés. Sauvegarde `recette-pre-ml5-e1c-20261228T223511Z.dump` SHA-256 `a00533ab9a883efc751f1bf2a81b1595919d8c76ed7dc4330d4f3b8e76657a76`, restore isolé vérifié. CI 66/66, navigateur 13/13. LIVE DEV isolé : tour retour arrière COMPLETE, capitalisation SAS APPLIED, décisions enregistrées sur deux projets de test. Recette métier Morris pending. Réconciliation E1-B : le runtime réellement servi après essais était DEV `CRXucuEgz6bfdgffZvgLt` et RECETTE `1janoHxvRInEbxu7KbH16` ; l'entrée E1-B ci-dessous conserve les builds du premier cutover. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — stabilisation E1-B du candidat Orion

 MACRO-LOT E1 NOT ACCEPTED. Stabilisation E1-B publiée sur `fix/next-ml5-consolidation-e1-a`. Premier commit candidat `092e9e87d65c0825a6ea56c25706af9ed677fc63`, arbre `6158ddc5683b86c25ab6b0e3ed6ba6f80a342de8`, arbre web `c441868718b21378454f5edb0a5926cdd1e82eb5`. DEV `http://127.0.0.1:3100` build `tiRe3U655hNbhAyK48eII`, digest `aa57d8ed3d160c9c97ef6ea9ea07ffae940fea8f46c007fc14be59e596697397`. RECETTE `http://127.0.0.1:3200` build `n3w62RGoRdDRfqAgYSmlS`, worktree `sfia-wt-recette-092e9e87d`. Schéma 035. Compteurs RECETTE 37/208/5/1298 conservés. Sauvegarde `recette-pre-ml5-e1b-20261228T205108Z.dump` SHA-256 `1c1fe58cc9feb9e0cb777dffeeae02b29512a610602e217a528197066fa7d28f`, restore isolé vérifié. CI 66/66, navigateur 13/13. Suite unitaire hors CI : 16 échecs identiques à la baseline `f21e863e`. LIVE cognitif NOT RUN. Recette métier Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e1c-delivery-manifest-20261228.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e1c-delivery-manifest-20261228.md
new file mode 100644
index 000000000..bd65a02c5
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e1c-delivery-manifest-20261228.md
@@ -0,0 +1,25 @@
+# Manifeste ENV-01 — ML5 E1-C — 2026-12-28
+
+`delivery_id`: ML5-E1C-20261228
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `e7f4c7308dd2a081b9c0c620c664f327770583ce` | idem |
+| `web_tree` | `57254a767b86eaedd30e7dec1eee7794efd4def3` | idem |
+| `build_id` | `efx1szJfIWOeVPvI0a6S2` | `aFXF9n_5AGH83Jmim4utp` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e1-a` | `/Users/morris/Projects/sfia-wt-recette-e7f4c7308` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 035 | 035 |
+| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e1c-20261228T223511Z.dump`
+SHA-256 : `a00533ab9a883efc751f1bf2a81b1595919d8c76ed7dc4330d4f3b8e76657a76`
+Restore isolé `postgres:16` : compteurs 38/209/7/1313. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
+Rollback runtime : worktree `sfia-wt-recette-092e9e87d`, SHA `ab711211c84835ced0f6e3cd4f7eaa0dafb8f524`, build `1janoHxvRInEbxu7KbH16`.
+Compteurs avant/après cutover : 38 projets / 209 préparations / 7 sources / 1313 messages.
+Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
+Réserve cookies same-host portée, non aggravée.
+E1 NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 2e2c98141..36b4b618a 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant sur branche candidate — 28/12/2026 — recette Morris E1-B
+## Checkpoint courant sur branche candidate — 28/12/2026 — candidat E1-C livré DEV et RECETTE
+
+**E1-C CANDIDAT LIVRÉ — E1 NON ACCEPTÉ.** SHA `e7f4c7308dd2a081b9c0c620c664f327770583ce`, arbre web `57254a767b86eaedd30e7dec1eee7794efd4def3`. DEV build `efx1szJfIWOeVPvI0a6S2`. RECETTE build `aFXF9n_5AGH83Jmim4utp`. Causes RECETTE lues sans mutation : suffisance héritée bloquant la réévaluation, message courant sans identifiant, `subjectId` d'intent co-proposé non résolu, plafond D6 à 500 caractères. LIVE DEV isolé favorable sur le reproducteur retour arrière. Recette Morris pending. Pas de promotion ni ouverture E2. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## Checkpoint précédent — 28/12/2026 — recette Morris E1-B

 **E1-B NON ACCEPTÉ — ORION-001 REPRODUIT.** [PV Orion et nouveau SAS du 28/12](../validation-qualite/recettes/recette-orion-et-sas-e1-20261228.md). Candidat essayé `ab711211c84835ced0f6e3cd4f7eaa0dafb8f524`, arbre web `c441868718b21378454f5edb0a5926cdd1e82eb5`, RECETTE build rapporté `1janoHxvRInEbxu7KbH16`. Acquis : confirmation du nom sans répétition, lecture/transfert des deux pièces, consolidation initiale SAS→projet, capitalisation des critères et réduction du point ouvert (48 s), notice unique, acquis dépliables. Blocages : nouveau tour explicite de retour arrière Partiel à 32 s sans réponse, refus de capitalisation SAS et Orion, synthèses parent/Budget obsolètes, nouvelle décision non attestée. Défaut PJ optimistes sous forme de texte (SAS et Travail, identifié en code) et réserves de restitution. Cause nouvelle non corrélée aux logs ; ne pas assimiler à la seule erreur historique `replyDraft`. Prochaine étape proposée : macro-lot de stabilisation E1-C, à mandater puis revoir avant réception Morris ; pas de promotion ni ouverture E2. Consolidation documentaire factuelle sur GO Morris, sans modification de la méthode ou du produit. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/e1-c-preuves-20261228.md b/projects/sfia-studio-next/validation-qualite/e1-c-preuves-20261228.md
new file mode 100644
index 000000000..2e24f39be
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/e1-c-preuves-20261228.md
@@ -0,0 +1,59 @@
+# SFIA Studio Next — Preuves techniques E1-C
+
+Date : 28/12/2026. Candidat `e7f4c7308dd2a081b9c0c620c664f327770583ce`. Arbre web `57254a767b86eaedd30e7dec1eee7794efd4def3`.
+
+E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
+## Diagnostic RECETTE en lecture seule
+
+Projet Orion `proj_ac4359ae-560c-41b1-9937-f17efd6bfdc4`. Projet Renouvellement `proj_606a4b48-c6f4-4f95-beb8-ed79597da008`, préparation `prep_d7b08c17-85ae-44ed-9130-c95261f30e27`. Aucune donnée Morris n'a été modifiée.
+
+### ORION-001 — tour retour arrière du nouveau projet
+
+- Tour `tcmd_1b072b6f-02e9-4495-9360-dff189e620a7`, 21:56:25–21:56:57 UTC, statut UNKNOWN / INTERRUPTED.
+- Message courant `msg_1a26f8d5-d8e5-4ac8-b094-b74d3c24390d` persisté COMPLETE. Réponse assistant vide.
+- Activité : consultation du sujet à 21:56:32, puis `search_conversation_history` à 21:56:37 avec le motif « Retrouver la référence exacte du message… », puis interruption.
+- OBS : `PROVIDER_SCHEMA_OR_OUTPUT` / `structured_output_invalid_type` / `sdk_redacted:json_parse`, 2 outils, modèle appliqué non attesté. Ce n'est pas le `replyDraft invalid_type` historique.
+- Checkpoint CLAIM rev 14 : le travail `cgw_cfb2dfc1` était déjà `SUFFICIENT` avec l'intention du tour critères. Après l'échec, rev 21–22 restent `SUFFICIENT`. Une seule génération. La réévaluation bornée n'a pas été ouverte.
+- Cause démontrée de l'absence de reprise : `continueAfterTechnicalBoundary` arrête dès que la suffisance héritée du tour précédent est `SUFFICIENT`.
+- Cause démontrée de la recherche inutile : le message courant était exclu du fil récent, son identifiant n'était pas exposé, et la continuation ne conservait que les deux derniers extraits de contexte.
+
+### ORION-013 — capitalisation SAS
+
+Tour `tcmd_5ec45f0b-3132-4773-807a-6f3504f93428` : SUBJECT `memo-renouvellement-postes` APPLIED. Deux ACQUIS et un OPEN_POINT FAILED `SUBJECT_FOREIGN_OR_UNKNOWN` parce que `subjectId` valait l'intent id du SUBJECT co-proposé. Studio ne résolvait cette forme que pour `parentSubjectId`.
+
+### ORION-003 / ORION-013 Orion
+
+Reprise `tcmd_57196483-be48-4e34-bb6d-5bbbe7f8ddc2` : acquis et sujet Déploiement APPLIED. Mise à jour du parent FAILED `SUBJECT_FOREIGN_OR_UNKNOWN`. Nora a cité `subj_e948d904-b295-4a35-821f-00a6d8ee0b3f` ; l'identifiant réel est `subj_e948d904-b295-4a35-8212-4576f2660c3f`. Cause distincte du SAS. Pas de correspondance approximative d'identifiant.
+
+### ORION-010
+
+La reprise Orion a émis `RECORD_DECISION`. Refus `RECORD_DECISION_STATEMENT_UNBOUNDED` : l'énoncé faisait 516 caractères, plafond 500. Ce n'était pas un refus pour absence de fait externe. Un second plafond propriétaire et deux troncatures silencieuses à 500 existaient encore.
+
+### ORION-017
+
+Le point ouvert créé à 21:42 a ensuite été révisé. L'événement REVISED de 21:51 conserve un énoncé terminé par une virgule : « … Le responsable support devra valider le résultat, ». L'énoncé durable actuel est complet. Aucune troncature d'affichage n'est démontrée. Le texte manquant n'a pas été reconstruit.
+
+### ORION-016
+
+Le tour de confirmation du nom a répondu « nom de travail confirmé ». Le champ périmètre restait `NEEDS_CONFIRMATION`. La phrase exacte « périmètre confirmé » n'a pas été retrouvée dans les messages persistés. Consigne ajoutée : ne pas affirmer une confirmation de périmètre non observée.
+
+## LIVE DEV isolé
+
+Build DEV après correctif propriétaire D6 : `efx1szJfIWOeVPvI0a6S2`.
+
+- SAS documents `prep_caddfdf2-33dc-4883-b855-03a17c8ace7e` : SUBJECT, deux ACQUIS et OPEN_POINT APPLIED.
+- Tour retour arrière `tcmd_666080cb-2254-4983-a002-3ce44c472fac` : COMPLETE en 50 s, gpt-6-luna appliqué, consultation du sujet, pas de recherche du message courant, capitalisation APPLIED.
+- Projet A `proj_7135453d-92b4-43fe-bdb4-ba276ba399ce` : décision `dec_641bef0e-6e28-4839-86ce-8dcb3b64d624` APPLIED.
+- Projet B `proj_a5fe6b83-11af-4b54-9ce4-b7e3a8fdcf6d` : décision `dec_ce2d6d4b-4316-4342-8bf7-53ae338fad98` APPLIED, formulation distincte.
+- Cartes SAS et Travail avant / pendant / après envoi : pas de texte entre crochets. Captures sous `.tmp-sfia-review/e1c-live/`.
+- PDF harness DEV : PASS.
+
+Une exécution LIVE favorable prouve le parcours exercé, pas l'impossibilité d'une erreur fournisseur.
+
+## Déterministe
+
+- CI 66/66, navigateur 13/13.
+- Activité 48/48.
+- TypeScript CI PASS.
+- `test:unit` : 16 échecs historiques, 2254 succès après le premier lot ; aucun nouvel échec inexpliqué. Les 16 fichiers en échec sont ceux de la baseline E1-B.
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index 65e109181..168e30250 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -14,6 +14,7 @@ import {
   prepPendingStorageKey,
   restorePendingComposerPayload,
   readComposerUploads,
+  pendingThreadImportedSources,
   type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
 import { ImportedSourcesLibrary } from "@/components/imported-sources/ImportedSourcesLibrary";
@@ -56,6 +57,13 @@ type Msg = {
   activityStartedAt?: string | null;
   activityClosedAt?: string | null;
   turnStatus?: string | null;
+  importedSources?: Array<{
+    sourceId: string;
+    filename: string;
+    family: string;
+    status: string;
+    userStatusLabel: string;
+  }>;
 };
 type Doc = {
   document: { id: string; title: string; projectId: string | null };
@@ -694,29 +702,22 @@ export default function PreparationPage() {
     };
     // Message and attachments leave the composer on a valid send; payload stays until ACK.
     const optimisticId = `local:${clientTurnKey}`;
-    const optimisticUploads = submittedUploadSnapshot.map((item) => ({
-      filename: item.filename,
-      family: item.family || "fichier",
-      userStatusLabel: "envoi en cours",
-    }));
-    const optimisticRefs = submittedRefs.map(
-      (item) => `${item.filename} (${item.family || "fichier"}, référence conservée)`,
-    );
-    const optimisticAttachments = [
-      ...optimisticUploads.map(
-        (source) => `${source.filename} (${source.family}, ${source.userStatusLabel})`,
-      ),
-      ...optimisticRefs,
-    ];
-    const optimisticContent =
-      optimisticAttachments.length > 0
-        ? `${text.trim() || "(aucune instruction textuelle)"}\n[Pièces rattachées à ce message — réception, pas une lecture: ${optimisticAttachments.join(" ; ")}]`
-        : text;
+    const optimisticSources = pendingThreadImportedSources({
+      uploads: submittedUploadSnapshot,
+      references: submittedRefs,
+    });
+    const optimisticContent = text.trim() || (optimisticSources.length > 0 ? "(aucune instruction textuelle)" : text);
     setMessages((prev) => {
       if (prev.some((m) => m.id === optimisticId)) return prev;
       return [
         ...prev,
-        { id: optimisticId, role: "user", content: optimisticContent, status: "PENDING_LOCAL" },
+        {
+          id: optimisticId,
+          role: "user",
+          content: optimisticContent,
+          status: "PENDING_LOCAL",
+          importedSources: optimisticSources,
+        },
       ];
     });
     setDraft((current) => (current.trim() === text ? "" : current));
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index b5c1de4fb..41b52811d 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -16,6 +16,7 @@ import {
   admissionFromHttpResponse,
   restorePendingComposerPayload,
   readComposerUploads,
+  pendingThreadImportedSources,
   type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
 import { LibraryTabs } from "@/components/imported-sources/LibraryTabs";
@@ -154,6 +155,13 @@ type Msg = {
   /** ISO timestamp — used to keep chronological order when hydrating a deep-linked message (E06-04). */
   createdAt?: string;
   systemNotice?: string | null;
+  importedSources?: Array<{
+    sourceId: string;
+    filename: string;
+    family: string;
+    status: string;
+    userStatusLabel: string;
+  }>;
 };
 type Doc = {
   document: { id: string; title: string };
@@ -3513,17 +3521,12 @@ export default function ProjectPage() {
     // UAT-02 — pilot message joins the thread immediately (optimistic; server remains authority).
     // L6.1 — identity is the turn key, never message text equality (duplicate texts OK).
     const optimisticId = `local:${clientTurnKey}`;
-    const optimisticUploads = submittedUploadSnapshot.map(
-      (item) => `${item.filename} (${item.family || "fichier"}, envoi en cours)`,
-    );
-    const optimisticRefs = peekReferencedImportedSources(preparationId).map(
-      (item) => `${item.filename} (${item.family || "fichier"}, référence conservée)`,
-    );
-    const optimisticAttachments = [...optimisticUploads, ...optimisticRefs];
+    const optimisticSources = pendingThreadImportedSources({
+      uploads: submittedUploadSnapshot,
+      references: peekReferencedImportedSources(preparationId),
+    });
     const optimisticContent =
-      optimisticAttachments.length > 0
-        ? `${text.trim() || "(aucune instruction textuelle)"}\n[Pièces rattachées à ce message — réception, pas une lecture: ${optimisticAttachments.join(" ; ")}]`
-        : text;
+      text.trim() || (optimisticSources.length > 0 ? "(aucune instruction textuelle)" : text);
     setMessages((prev) => {
       if (prev.some((m) => m.id === optimisticId)) {
         return prev;
@@ -3536,6 +3539,7 @@ export default function ProjectPage() {
           content: optimisticContent,
           status: "PENDING_LOCAL",
           createdAt: new Date().toISOString(),
+          importedSources: optimisticSources,
         },
       ];
     });
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index e14e86406..a7fd193e7 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -19,6 +19,7 @@ import { drainActivityPages, mergeActivityEvents } from "@/domains/conversation/
 import { interpretActivityHistoryPayload } from "@/domains/conversation/activity-labels";
 import { NoraSharedComposer } from "@/components/figma/NoraSharedComposer";
 import { ImportedSourceChip } from "@/components/imported-sources/ImportedSourceChip";
+import { importedSourceThreadHref } from "@/components/figma/imported-source-client";

 export type NoraMsg = {
   id: string;
@@ -295,7 +296,8 @@ export function NoraConversation(props: {
                         <ImportedSourceChip
                           filename={source.filename}
                           family={source.family}
-                          href={`?surface=document&importedSource=${encodeURIComponent(source.sourceId)}`}
+                          statusLabel={source.userStatusLabel}
+                          href={importedSourceThreadHref(source.sourceId, "travail")}
                         />
                       </li>
                     ))}
diff --git a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
index ea1ec2b51..b97b4918c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
@@ -5,6 +5,7 @@ import { NoraLiveActivity } from "@/components/figma/NoraLiveActivity";
 import { NoraTurnActivityHistory } from "@/components/figma/NoraConversation";
 import { NoraSharedComposer } from "@/components/figma/NoraSharedComposer";
 import { ImportedSourceChip } from "@/components/imported-sources/ImportedSourceChip";
+import { importedSourceThreadHref } from "@/components/figma/imported-source-client";

 export type PrepMessage = {
   id: string;
@@ -145,7 +146,8 @@ export function PreparationConversation(props: {
                         <ImportedSourceChip
                           filename={source.filename}
                           family={source.family}
-                          href={`?importedSource=${encodeURIComponent(source.sourceId)}`}
+                          statusLabel={source.userStatusLabel}
+                          href={importedSourceThreadHref(source.sourceId, "sas")}
                         />
                       </li>
                     ))}
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index 8c1218893..a63eb279f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -288,6 +288,48 @@ export function referencedImportedSourcesPayload(scope: string): Array<{
     }));
 }

+export type ThreadImportedSourceChip = {
+  sourceId: string;
+  filename: string;
+  family: string;
+  status: string;
+  userStatusLabel: string;
+};
+
+/** Compact thread chips for a message that has left the composer and is not yet acknowledged. */
+export function pendingThreadImportedSources(input: {
+  uploads: Array<{ uploadId?: string; filename: string; family?: string }>;
+  references: Array<{ sourceId: string; filename: string; family?: string }>;
+}): ThreadImportedSourceChip[] {
+  return [
+    ...input.uploads.map((item, index) => ({
+      sourceId: item.uploadId ? `pending:${item.uploadId}` : `pending:upload:${index}`,
+      filename: item.filename,
+      family: item.family || "fichier",
+      status: "PENDING",
+      userStatusLabel: "envoi en cours",
+    })),
+    ...input.references.map((item) => ({
+      sourceId: item.sourceId,
+      filename: item.filename,
+      family: item.family || "fichier",
+      status: "REFERENCED",
+      userStatusLabel: "référence conservée",
+    })),
+  ];
+}
+
+export function importedSourceThreadHref(
+  sourceId: string,
+  surface: "sas" | "travail",
+): string | undefined {
+  if (!sourceId.startsWith("src_")) return undefined;
+  const encoded = encodeURIComponent(sourceId);
+  return surface === "travail"
+    ? `?surface=document&importedSource=${encoded}`
+    : `?importedSource=${encoded}`;
+}
+
 export function composerTurnIdentity(input: {
   text: string;
   uploadIds: string[];
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index b740e4fb9..7fd06e26d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1432,7 +1432,7 @@ export function projectActivityPresentation(input: {
           : "knowledge";
       const stepKey = `owner-effect:${family}`;
       const summary = (event.summary || "").trim();
-      const generic = /capitalisation d4 exécutée/i.test(summary);
+      const generic = /capitalisation(?: d4)? exécutée/i.test(summary);
       const ownerRef = detailString(event.detail, "ownerRef");
       const subjectTitle = detailString(event.detail, "subjectTitle");
       const identity = ownerRef || `${phase}:${event.sequence}`;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 33d740a93..c7eb7db8f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -204,6 +204,13 @@ export async function runCognitiveConductor(
   let investigation = evaluateContractReadiness(
     neutralizeSyntheticTechnicalQuestions(work.state),
   );
+  // A new Pilot turn reassesses the current message. Sufficiency from the
+  // previous completed turn must not freeze this turn in restitution or stop
+  // a bounded reevaluation after a technical boundary.
+  if (opened.resumed && pilotAct && investigation.sufficiency === "SUFFICIENT") {
+    investigation = { ...investigation, sufficiency: "UNKNOWN" };
+    work = { ...work, state: { ...work.state, sufficiency: "UNKNOWN" } };
+  }
   let replyText = "";
   let qualification: NoraTurnQualification | null = null;
   let suspended = false;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index ca04c56c9..92124b28f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1834,7 +1834,9 @@ async function runLiveWithToolsInner(
     "- Suffisance : si le contexte ne permet pas encore le travail, poursuis la lecture dans le budget technique. S'il suffit, réponds sans relire tout le projet. Une synthèse antérieure insuffisante pour la question posée n'est pas une connaissance suffisante.",
     "- Quand une lecture révèle un échange utile non rattaché, enrichis le sujet existant (synthèse, acquis ou point ouvert, avec sourceMessageIds) plutôt que de créer un doublon.",
     "- Les faits applicatifs confirmés sont un contexte machine pour la continuité. Utilise leurs identités, versions, empreintes, états et raisons. Dans la réponse au Pilote, formule le résultat en langage métier. N'affiche un identifiant précis que s'il est pertinent ou demandé. N'affirme jamais un effet non confirmé.",
-    "- Ne place aucun diagnostic technique (clientIntentKey, step, capability status, UUID, identifiant interne) dans replyDraft.",
+    "- Ne place aucun diagnostic technique (clientIntentKey, step, capability status, UUID, identifiant interne) dans replyDraft. Dans la réponse au Pilote, parle du Journal, d'un sujet, d'un acquis ou d'un point ouvert. N'emploie pas de vocabulaire interne de capacité.",
+    "- Le message courant du Pilote a un identifiant canonique transmis dans le contexte. Utilise cet identifiant pour la provenance de ce tour. Ne le recherche pas dans l'historique. Une recherche historique reste légitime pour un message antérieur réellement utile, y compris lors d'une reprise.",
+    "- N'affirme pas qu'un champ de préparation est confirmé si le contexte le présente encore comme proposé ou à confirmer. Une confirmation de nom n'est pas une confirmation de périmètre.",
     "- Sas sans projet: si le Pilote demande et autorise un document D4, status=QUALIFIED avec d4.create_document REQUEST_EFFECT + documentProposal ; Studio exécutera l'effet. Ne mets pas UNAVAILABLE pour seule absence de projet ou d'outil d'écriture Nora.",
     "",
     "MÉMOIRE DURABLE / CAPITALISATION SÉLECTIVE (d4.record_knowledge) — même tour, même enveloppe :",
@@ -1843,7 +1845,8 @@ async function runLiveWithToolsInner(
     "- SUBJECT: subjectTitle = titre court ; knowledgeStatement = synthèse durable Markdown concise (sens du sujet, acquis clés, incertitudes), vise ≤220 mots — pas un transcript, pas le premier acquis, pas une concaténation de paragraphes.",
     "- ARBORESCENCE (exigence centrale): lorsqu'un thème s'approfondit naturellement, propose SUBJECT parent et/ou sous-sujet. Pour un sous-sujet: knowledgeKind=SUBJECT + subjectTitle distinct + parentSubjectId = id parent existant (subj_*), OU intent id du SUBJECT parent co-proposé dans le même tour, OU subjectTitle exact du parent (existant ou co-proposé). Parent et enfant peuvent être proposés dans le MÊME travail — Studio ordonne et résout les identités. Pour rattacher un sujet existant: subjectId + parentSubjectId (réorganisation). Ne force pas une profondeur artificielle ; ne crée pas de hiérarchie fictive.",
     "- RÉORGANISATION (E1): merge/split/detach via parameters.subjectOrganization=MERGE|SPLIT|DETACH sur knowledgeKind=SUBJECT avec subjectId existant. MERGE: mergeSourceSubjectId = sujet absorbé, subjectId = cible. SPLIT: subjectId = source, subjectTitle = titre du nouveau sujet, relevantAcquisIds/relevantOpenPointIds = contenus à déplacer. DETACH: subjectId existant sans parent. Ne jamais inventer d'ids ; Studio applique les propriétaires D4 existants.",
-    "- ACQUIS / OPEN_POINT: une idée par intent, phrase utile, sans préambule « Selon le Pilote… » ; provenance via Studio, pas dans le libellé. Rattache-les au sujet/sous-sujet pertinent (subjectId). Une synthèse expose la compréhension du sujet. Un acquis est une connaissance significative, identifiable, réutilisable et révisable : ne le remplace pas par la seule synthèse lorsqu'il est distinct. OPEN_POINT: parameters.openPointTitle = intitulé métier court distinct (ex. « Validation de clôture ») ; knowledgeStatement = question détaillée.",
+    "- ACQUIS / OPEN_POINT: une idée par intent, phrase utile, sans préambule « Selon le Pilote… » ; provenance via Studio, pas dans le libellé. Rattache-les au sujet/sous-sujet pertinent : subjectId = id subj_* existant, OU intent id du SUBJECT co-proposé dans le même tour, OU subjectTitle exact. Studio résout ces références. Une synthèse expose la compréhension du sujet. Un acquis est une connaissance significative, identifiable, réutilisable et révisable : ne le remplace pas par la seule synthèse lorsqu'il est distinct. OPEN_POINT: parameters.openPointTitle = intitulé métier court distinct (ex. « Validation de clôture ») ; knowledgeStatement = question détaillée, phrase complète.",
+    "- RECORD_DECISION : une décision explicitement exprimée par le Pilote est un arbitrage humain, pas un fait externe à vérifier. Ne la refuse pas au seul motif qu'elle n'est pas une source indépendante. Recopie l'identifiant exact du sujet lu ; n'en reconstitue pas un.",
     "- sourceMessageIds: identifiants msg_* réellement constitutifs de CETTE proposition, un ou plusieurs. Ne réutilise pas le dernier message comme source de toutes les connaissances. Si aucune source précise n'est citable, omets le champ.",
     "- sourceImportedSourceIds: identifiants src_* des sources importées réellement lues pour CETTE proposition. N'y place pas un fichier seulement inventorié ou seulement recherché. Une affirmation d'un document reste une déclaration rapportée, pas un fait établi ni une décision.",
     "- Conditions POSITIVES (évaluer une proposition, pas écrire aveuglément): acquis important et assez qualifié ; sujet structurant ; sous-sujet pertinent ; question significative à reprendre ; correction/précision d'une connaissance déjà utile ; consolidation naturelle ou demandée ; évolution qui modifie une synthèse/sujet existant ; apport durable issu d'une analyse ou d'une pièce lue ; divergence significative à conserver comme point ouvert.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 72a1f92cd..3bed080d4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -2185,6 +2185,7 @@ export async function runNoraCognitiveTurn(
         const recentContext = resolveContinuationContextSnippets(input.contextSnippets, {
           useContinuation,
           hasPriorAcquis,
+          keepRecentThread: segmentIndex === 0,
         });
         if (input.conversationId && input.turnCommandId) {
           try {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/segment-context-efficiency.ts b/projects/sfia-studio-next/web/src/domains/conversation/segment-context-efficiency.ts
index 43d1985d4..cf340656f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/segment-context-efficiency.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/segment-context-efficiency.ts
@@ -58,9 +58,16 @@ export function resolveContinuationKnowledgeSnippets(
  */
 export function resolveContinuationContextSnippets(
   baseSnippets: string[],
-  opts: { useContinuation: boolean; hasPriorAcquis: boolean; maxRecent?: number },
+  opts: {
+    useContinuation: boolean;
+    hasPriorAcquis: boolean;
+    maxRecent?: number;
+    /** First segment of a new Pilot turn keeps the recent thread, including message ids. */
+    keepRecentThread?: boolean;
+  },
 ): string[] {
   if (!opts.useContinuation || !opts.hasPriorAcquis) return baseSnippets;
+  if (opts.keepRecentThread) return baseSnippets;
   const max = opts.maxRecent ?? 2;
   return baseSnippets.slice(-Math.max(0, max));
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 541adfeb8..506757977 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -218,6 +218,10 @@ export const QualifiedIntentItemSchema = z.object({
        */
       sourceImportedSourceIds: z.array(z.string().max(120)).max(8).optional(),
       subjectTitle: z.string().max(120).optional(),
+      /**
+       * Existing subj_* id, or the intent id / exact title of a SUBJECT
+       * co-proposed in this same qualification. Studio resolves; never invents.
+       */
       subjectId: z.string().max(120).optional(),
       /**
        * Optional parent for SUBJECT hierarchy (sous-sujet).
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 4c7d2e71c..5d765f9ec 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -2370,6 +2370,11 @@ export async function postUserMessageAndNora(
     referencedExisting: resolvedReferences.length > 0,
   });
   if (currentTurnBlock) contextSnippets.push(currentTurnBlock);
+  if (reserved.userMessageId) {
+    contextSnippets.push(
+      `Message courant du Pilote : ${reserved.userMessageId}. Le texte de ce message est transmis à part. Cet identifiant est la référence canonique de ce tour. Une recherche historique n'est pas nécessaire pour le retrouver. Une consultation historique reste possible lorsqu'un message antérieur est réellement utile.`,
+    );
+  }
   const noraUserText = content.trim()
     ? content
     : currentTurnSources.length > 0
@@ -3933,8 +3938,8 @@ export async function postUserMessageAndNora(
                 status: written > 0 ? "COMPLETED" : "LIMITED",
                 summary:
                   written > 0
-                    ? "Capitalisation D4 exécutée"
-                    : "Proposition D4 sans écriture durable",
+                    ? "Capitalisation exécutée"
+                    : "Proposition de capitalisation sans écriture durable",
                 detail: {
                   version: 1,
                   operationId: reserved.operationId,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
index fcad31839..7c2ac6731 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
@@ -71,6 +71,7 @@ import { editorialCompactKnowledgeStatement } from "./journal-editorial";
 import {
   orderSubjectCreatesByDependency,
   resolveBatchParentRef,
+  resolveBatchSubjectRef,
   type SubjectCreateProposal,
 } from "./subject-proposal-batch";

@@ -2072,7 +2073,12 @@ export async function maybeCapitalizeFromExchange(
       }
       // Prefer explicit subjectId for synthesis revision / reparent / org on an existing subject.
       if (p.subjectId) {
-        const check = await assertSubjectRef(pilotId, preparationId, p.subjectId);
+        const resolvedSubjectId =
+          resolveBatchSubjectRef(p.subjectId, {
+            createdByIntentId: batchSubjects.createdByIntentId,
+            batchTitleToId,
+          }) ?? p.subjectId;
+        const check = await assertSubjectRef(pilotId, preparationId, resolvedSubjectId);
         if (check && "error" in check) {
           results.push({
             kind: "subject",
@@ -2325,7 +2331,12 @@ export async function maybeCapitalizeFromExchange(
     let subjectRefFailed = false;
     let resolvedSubjectTitle: string | undefined;
     if (p.subjectId) {
-      const check = await assertSubjectRef(pilotId, preparationId, p.subjectId);
+      const resolvedSubjectId =
+        resolveBatchSubjectRef(p.subjectId, {
+          createdByIntentId: batchSubjects.createdByIntentId,
+          batchTitleToId,
+        }) ?? p.subjectId;
+      const check = await assertSubjectRef(pilotId, preparationId, resolvedSubjectId);
       if (check && "error" in check) {
         results.push({
           intentId: p.intentId,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/subject-proposal-batch.ts b/projects/sfia-studio-next/web/src/domains/knowledge/subject-proposal-batch.ts
index adcb5b29a..9a1b67cf3 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/subject-proposal-batch.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/subject-proposal-batch.ts
@@ -18,6 +18,26 @@ function looksLikePersistedSubjectId(ref: string): boolean {
   return ref.startsWith("subj_");
 }

+/**
+ * Resolve an ACQUIS/OPEN_POINT/SUBJECT subjectId that may be a persisted id,
+ * a co-proposed SUBJECT intent id, or an exact co-proposed title.
+ * Unknown refs stay unresolved so the owner can refuse them.
+ */
+export function resolveBatchSubjectRef(
+  ref: string,
+  input: {
+    createdByIntentId: ReadonlyMap<string, string>;
+    batchTitleToId: ReadonlyMap<string, string>;
+  },
+): string | null {
+  const trimmed = ref.trim();
+  if (!trimmed) return null;
+  if (looksLikePersistedSubjectId(trimmed)) return trimmed;
+  const fromIntent = input.createdByIntentId.get(trimmed);
+  if (fromIntent) return fromIntent;
+  return input.batchTitleToId.get(normalizeSubjectTitle(trimmed)) ?? null;
+}
+
 export type ParentResolveInput = {
   self: SubjectCreateProposal;
   batch: SubjectCreateProposal[];
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts b/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts
index 7b3eb03c1..beed39b0c 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts
@@ -179,7 +179,8 @@ export async function reconstituteConversationalAuthority(input: {
 }

 const RECORD_DECISION_STATEMENT_MIN = 12;
-const RECORD_DECISION_STATEMENT_MAX = 500;
+/** Aligné sur le plafond de prose durable. Au-delà, refus explicite, jamais de troncature. */
+const RECORD_DECISION_STATEMENT_MAX = 2000;

 /**
  * Documentary D6 statement. The full Pilot message and a free objective
@@ -312,7 +313,9 @@ export async function applyConversationalAuthority(input: {
         humanDecisionCreated: false,
         decisionId: null,
         clarification:
-          "L'énoncé de la révision est absent ou trop long. Aucune décision n'a été modifiée.",
+          statement.reason === "RECORD_DECISION_STATEMENT_UNBOUNDED"
+            ? "L'énoncé de la révision dépasse la longueur admise. Aucune décision n'a été modifiée."
+            : "L'énoncé de la révision est absent. Aucune décision n'a été modifiée.",
         source: "clarification_only",
         operation: "REVISE_DECISION",
         clientCommandKey,
@@ -357,7 +360,9 @@ export async function applyConversationalAuthority(input: {
         humanDecisionCreated: false,
         decisionId: null,
         clarification:
-          "L'énoncé de la décision est absent ou trop indéterminé. Aucune décision n'a été enregistrée.",
+          statement.reason === "RECORD_DECISION_STATEMENT_UNBOUNDED"
+            ? "L'énoncé de la décision dépasse la longueur admise. Aucune décision n'a été enregistrée."
+            : "L'énoncé de la décision est absent. Aucune décision n'a été enregistrée.",
         source: "clarification_only",
         operation: "RECORD_DECISION",
         clientCommandKey,
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
index 6b9f3439f..0b6f37056 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
@@ -493,7 +493,12 @@ function fromClearIntent(
           : (qualified.statement ?? qualified.objective ?? (!fromDurable ? body.statement : undefined) ?? "")
     )
       .trim()
-      .slice(0, 500),
+      .slice(
+        0,
+        qualified.operation === "RECORD_DECISION" || qualified.operation === "REVISE_DECISION"
+          ? 2000
+          : 500,
+      ),
     expressionAnchor: body.expressionAnchor ?? null,
     balanceNote: fromDurable ? "" : (body.balanceNote ?? "").trim(),
     actInstanceId: (body.actInstanceId ?? "").trim() || sourceRef,
@@ -773,7 +778,7 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
     if (humanActRequired(matched.operation)) {
       if (
         (matched.operation === "RECORD_DECISION" || matched.operation === "REVISE_DECISION") &&
-        (matched.statement ?? "").trim().length > 500
+        (matched.statement ?? "").trim().length > 2000
       ) {
         return {
           ok: false,
@@ -984,7 +989,7 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
       operation === "OPEN_CYCLE" || operation === "TRANSITION_CYCLE"
         ? (body.statement ?? "")
         : (body.statement ?? body.objective ?? body.orientation ?? "")
-    ).trim().slice(0, 500),
+    ).trim().slice(0, operation === "RECORD_DECISION" || operation === "REVISE_DECISION" ? 2000 : 500),
     expressionAnchor: null,
     balanceNote: (body.balanceNote ?? "").trim(),
     actInstanceId: (body.actInstanceId ?? "").trim(),
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-c-continuity.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-c-continuity.test.ts
new file mode 100644
index 000000000..1433c7639
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/e1-c-continuity.test.ts
@@ -0,0 +1,58 @@
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { describe, expect, it } from "vitest";
+import {
+  importedSourceThreadHref,
+  pendingThreadImportedSources,
+} from "@/components/figma/imported-source-client";
+
+const root = process.cwd();
+
+function readSrc(rel: string): string {
+  return readFileSync(join(root, rel), "utf8");
+}
+
+describe("E1-C current message and pending attachments", () => {
+  it("exposes the canonical current Pilot message id in the cognitive context", () => {
+    const src = readSrc("src/domains/conversation/service.ts");
+    expect(src).toMatch(/Message courant du Pilote/);
+    expect(src).toMatch(/reserved\.userMessageId/);
+    expect(src).toMatch(/Une recherche historique n'est pas nécessaire pour le retrouver/);
+  });
+
+  it("does not append attachment prose to the optimistic Pilot message", () => {
+    const sas = readSrc("src/app/preparations/[preparationId]/page.tsx");
+    const travail = readSrc("src/app/projects/[projectId]/page.tsx");
+    expect(sas).not.toMatch(/Pièces rattachées à ce message/);
+    expect(travail).not.toMatch(/Pièces rattachées à ce message/);
+    expect(sas).toMatch(/pendingThreadImportedSources/);
+    expect(travail).toMatch(/pendingThreadImportedSources/);
+  });
+
+  it("builds compact pending chips and opens a document only when the source id exists", () => {
+    const chips = pendingThreadImportedSources({
+      uploads: [{ uploadId: "upl_1", filename: "perimetre.txt", family: "TEXT" }],
+      references: [{ sourceId: "src_abc", filename: "contraintes.txt", family: "TEXT" }],
+    });
+    expect(chips).toEqual([
+      {
+        sourceId: "pending:upl_1",
+        filename: "perimetre.txt",
+        family: "TEXT",
+        status: "PENDING",
+        userStatusLabel: "envoi en cours",
+      },
+      {
+        sourceId: "src_abc",
+        filename: "contraintes.txt",
+        family: "TEXT",
+        status: "REFERENCED",
+        userStatusLabel: "référence conservée",
+      },
+    ]);
+    expect(importedSourceThreadHref("pending:upl_1", "sas")).toBeUndefined();
+    expect(importedSourceThreadHref("src_abc", "travail")).toBe(
+      "?surface=document&importedSource=src_abc",
+    );
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts b/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts
index 196bb7a23..0b45e6a4e 100644
--- a/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts
@@ -285,8 +285,17 @@ describe("human decision formalization", () => {
     expect(semanticWantsCursorContractPrepare(parsed.value)).toBe(false);
   });

+  it("admits a precise Pilot decision longer than the former 500-character bound", () => {
+    const statement =
+      "Pour le pilote, avant chaque intervention, la configuration des commutateurs existants sera sauvegardée et les anciens équipements resteront disponibles. En cas d’échec des tests de connectivité ou d’anomalie critique, le responsable infrastructure décidera du retour arrière, qui consistera à réinstaller les équipements précédents, restaurer leur configuration et vérifier le rétablissement du service. À Lyon, le déclenchement devra être anticipé afin de respecter la limite maximale de 20 minutes d’interruption.";
+    expect(statement.length).toBeGreaterThan(500);
+    const admitted = admissibleRecordDecisionStatement(statement);
+    expect(admitted.ok).toBe(true);
+    if (admitted.ok) expect(admitted.statement.length).toBe(statement.length);
+  });
+
   it("refuses a decision statement that would be silently truncated", () => {
-    const tooLong = admissibleRecordDecisionStatement(`${"condition ".repeat(80)}finale`);
+    const tooLong = admissibleRecordDecisionStatement(`${"condition ".repeat(220)}finale`);
     expect(tooLong.ok).toBe(false);
     if (!tooLong.ok) expect(tooLong.reason).toBe("RECORD_DECISION_STATEMENT_UNBOUNDED");
   });
diff --git a/projects/sfia-studio-next/web/tests/unit/knowledge-parent-subject-proposal.test.ts b/projects/sfia-studio-next/web/tests/unit/knowledge-parent-subject-proposal.test.ts
index 93f55aa4e..07005e4bb 100644
--- a/projects/sfia-studio-next/web/tests/unit/knowledge-parent-subject-proposal.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/knowledge-parent-subject-proposal.test.ts
@@ -4,6 +4,7 @@ import type { NoraTurnQualification } from "@/domains/conversation/semantic-qual
 import {
   orderSubjectCreatesByDependency,
   resolveBatchParentRef,
+  resolveBatchSubjectRef,
   type SubjectCreateProposal,
 } from "@/domains/knowledge/subject-proposal-batch";

@@ -105,4 +106,26 @@ describe("B.2 — parentSubjectId on knowledge proposals", () => {
     });
     expect(r).toEqual({ kind: "lookup_title", title: "Parent existant" });
   });
+
+  it("resolves an ACQUIS subjectId that cites a co-proposed SUBJECT intent id", () => {
+    const created = new Map([["memo-renouvellement-postes", "subj_created_1"]]);
+    expect(
+      resolveBatchSubjectRef("memo-renouvellement-postes", {
+        createdByIntentId: created,
+        batchTitleToId: new Map(),
+      }),
+    ).toBe("subj_created_1");
+    expect(
+      resolveBatchSubjectRef("subj_existing", {
+        createdByIntentId: created,
+        batchTitleToId: new Map(),
+      }),
+    ).toBe("subj_existing");
+    expect(
+      resolveBatchSubjectRef("inconnu", {
+        createdByIntentId: created,
+        batchTitleToId: new Map(),
+      }),
+    ).toBeNull();
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-a4-context-efficiency.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-a4-context-efficiency.test.ts
index aa1076096..f974247eb 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-a4-context-efficiency.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-a4-context-efficiency.test.ts
@@ -58,4 +58,15 @@ describe("A.4 — segment context efficiency", () => {
       }),
     ).toEqual(["USER: c", "ASSISTANT: d"]);
   });
+
+  it("keeps the recent thread on the first segment of a continued turn", () => {
+    const recent = ["USER msg_1: a", "ASSISTANT msg_2: b", "Message courant du Pilote : msg_3"];
+    expect(
+      resolveContinuationContextSnippets(recent, {
+        useContinuation: true,
+        hasPriorAcquis: true,
+        keepRecentThread: true,
+      }),
+    ).toEqual(recent);
+  });
 });
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/orion-e1-corrective.test.ts b/projects/sfia-studio-next/web/tests/unit/orion-e1-corrective.test.ts
index f42e00591..38a473a29 100644
--- a/projects/sfia-studio-next/web/tests/unit/orion-e1-corrective.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/orion-e1-corrective.test.ts
@@ -237,6 +237,95 @@ describe("ORION-001 structured qualification reliability", () => {
     expect(result.qualification).toBeNull();
   });

+  it("reevaluates a new Pilot turn even when the resumed work was previously sufficient", async () => {
+    const { runCognitiveConductor } = await import(
+      "@/domains/conversation/cognitive-conductor"
+    );
+    const sufficient = {
+      ...createEmptyInvestigation("critères"),
+      intentSummary: "critères",
+      sufficiency: "SUFFICIENT" as const,
+      sources: [{ kind: "D4" as const, ref: "note", coverage: "CONSULTED" as const }],
+    };
+    getCognitiveWork.mockResolvedValue({
+      id: "cgw_orion",
+      ownerPilotId: "pilot",
+      preparationId: "prep",
+      projectId: null,
+      conversationId: null,
+      status: "OPEN",
+      revision: 12,
+      ownerToken: "tok",
+      leaseUntil: new Date(Date.now() + 60_000),
+      objective: "critères",
+      expectedOutcome: "result",
+      state: sufficient,
+      resources: { segmentCalls: 1 },
+      production: { kind: "REPLY", status: "COMPLETE", parts: [] },
+      interruptCause: "CONTINUE",
+    });
+    openOrResumeCognitiveWork.mockImplementation(async () => ({
+      work: {
+        id: "cgw_orion",
+        ownerPilotId: "pilot",
+        preparationId: "prep",
+        projectId: null,
+        conversationId: null,
+        status: "RUNNING",
+        revision: 13,
+        ownerToken: "tok",
+        leaseUntil: new Date(Date.now() + 60_000),
+        objective: "critères",
+        expectedOutcome: "result",
+        state: sufficient,
+        resources: { segmentCalls: 1 },
+        production: { kind: "REPLY", status: "COMPLETE", parts: [] },
+        interruptCause: "CONTINUE",
+      },
+      resumed: true,
+      ownerToken: "tok",
+    }));
+    const seen: string[] = [];
+    const result = await runCognitiveConductor({
+      pilotId: "pilot",
+      preparationId: "prep",
+      workId: "cgw_orion",
+      objective: "Nous retenons le processus de retour arrière suivant.",
+      turnCommandId: "tcmd_new",
+      maxSegmentsThisInvocation: 3,
+      runSegment: async ({ work, segmentIntent }) => {
+        seen.push(`${work.state.sufficiency}:${segmentIntent ?? "continue"}`);
+        if (segmentIntent !== "reevaluate") {
+          return {
+            replyText: "",
+            qualification: null,
+            investigation: { ...work.state, sufficiency: "UNKNOWN" },
+            continueWork: false,
+            technicalBoundary: true,
+            boundaryAction: continueAfterTechnicalBoundary(
+              { ...work.state, sufficiency: "UNKNOWN" },
+              null,
+            ),
+            resourcesDelta: {},
+          };
+        }
+        return {
+          replyText: "Le processus de retour arrière est retenu.",
+          qualification: qualified("Le processus de retour arrière est retenu."),
+          investigation: {
+            ...work.state,
+            sufficiency: "SUFFICIENT",
+          },
+          continueWork: false,
+          resourcesDelta: {},
+        };
+      },
+    });
+    expect(seen[0]).toBe("UNKNOWN:continue");
+    expect(seen).toContain("UNKNOWN:reevaluate");
+    expect(result.replyText).toContain("retour arrière");
+  });
+
   it("stops on a definitive technical boundary without another provider segment", async () => {
     const { runCognitiveConductor } = await import(
       "@/domains/conversation/cognitive-conductor"

```
